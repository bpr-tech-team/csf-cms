import { DrizzleQueryError, eq, sql } from "@payloadcms/db-postgres/drizzle";
import { hasDefinedValues } from "@/utilities/hasDefinedValues";
import { getServiceDatabase } from "./database";
import { hashServicePassword, verifyServicePassword } from "./passwords";
import {
    serviceCustomerLoginIndex,
    serviceCustomers,
    serviceRepairs,
} from "./schema";
import type {
    CustomerSyncInput,
    RepairSyncInput,
    SyncOperation,
} from "./sync-input";

export type SyncResult =
    "created" | "saved" | "invalid-input" | "not-found" | "login-conflict";

function isLoginConflict(error: unknown) {
    const cause = error instanceof DrizzleQueryError ? error.cause : error;
    return (
        cause instanceof Error &&
        "code" in cause &&
        cause.code === "23505" &&
        "constraint" in cause &&
        cause.constraint === serviceCustomerLoginIndex
    );
}

export async function syncCustomer(
    { customerId, login, password, ...details }: CustomerSyncInput,
    operation: SyncOperation,
): Promise<SyncResult> {
    const registration = login && password ? { login, password } : undefined;
    if (operation === "create" && !registration) return "invalid-input";

    const db = await getServiceDatabase();
    const byId = eq(serviceCustomers.customerId, customerId);
    try {
        return await db.transaction(async (tx) => {
            // Decide whether to create or update while holding the customer ID lock.
            await tx.execute(sql`select pg_advisory_xact_lock(
                hashtext('csf-service-customer'), ${customerId}
            )`);
            const [existing] = await tx
                .select({
                    id: serviceCustomers.customerId,
                    passwordHash: serviceCustomers.passwordHash,
                })
                .from(serviceCustomers)
                .where(byId)
                .limit(1);

            let passwordHash: string | undefined;
            if (!existing) {
                if (!registration) return "not-found";
                passwordHash = await hashServicePassword(registration.password);
                const [created] = await tx
                    .insert(serviceCustomers)
                    .values({
                        customerId,
                        login: registration.login,
                        ...details,
                        passwordHash,
                    })
                    .onConflictDoNothing({
                        target: serviceCustomers.customerId,
                    })
                    .returning({ id: serviceCustomers.customerId });
                if (created) return "created";
            }

            if (
                operation === "update" &&
                hasDefinedValues({ ...details, password })
            ) {
                if (password !== undefined && passwordHash === undefined) {
                    passwordHash = await hashServicePassword(password);
                }
                // A new password signs the customer out on all devices.
                const passwordChanged =
                    password !== undefined &&
                    !(await verifyServicePassword(
                        existing?.passwordHash,
                        password,
                    ));
                await tx
                    .update(serviceCustomers)
                    .set({
                        ...details,
                        passwordHash,
                        ...(passwordChanged && {
                            sessionVersion: sql`${serviceCustomers.sessionVersion} + 1`,
                        }),
                    })
                    .where(byId);
            }
            return "saved";
        });
    } catch (error) {
        if (isLoginConflict(error)) return "login-conflict";
        throw error;
    }
}

export async function syncRepair(
    { repairId, ...changes }: RepairSyncInput,
    operation: SyncOperation,
): Promise<SyncResult> {
    const { customerId, ended } = changes;
    const newRepair =
        customerId !== undefined && ended !== undefined
            ? { ...changes, repairId, customerId, ended }
            : undefined;
    if (operation === "create" && !newRepair) return "invalid-input";

    const db = await getServiceDatabase();
    const byId = eq(serviceRepairs.repairId, repairId);
    const selectedId = { id: serviceRepairs.repairId };
    async function updateExisting(
        database: Pick<typeof db, "update" | "select">,
    ): Promise<SyncResult> {
        const [existing] = hasDefinedValues(changes)
            ? await database
                  .update(serviceRepairs)
                  .set(changes)
                  .where(byId)
                  .returning(selectedId)
            : await database
                  .select(selectedId)
                  .from(serviceRepairs)
                  .where(byId)
                  .limit(1);
        return existing ? "saved" : "not-found";
    }

    if (!newRepair) return updateExisting(db);

    const insertRepair = async (database: Pick<typeof db, "insert">) => {
        const [created] = await database
            .insert(serviceRepairs)
            .values(newRepair)
            .onConflictDoNothing({ target: serviceRepairs.repairId })
            .returning(selectedId);
        return created !== undefined;
    };

    if (operation === "create") {
        return (await insertRepair(db)) ? "created" : "saved";
    }

    return db.transaction(async (tx) => {
        if (await insertRepair(tx)) return "created";
        return updateExisting(tx);
    });
}
