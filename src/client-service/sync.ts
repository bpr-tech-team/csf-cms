import { DrizzleQueryError, eq, sql } from "@payloadcms/db-postgres/drizzle";
import { hasDefinedValues } from "@/utilities/hasDefinedValues";
import { getServiceDatabase } from "./database";
import { hashServicePassword } from "./passwords";
import {
    serviceCustomerLoginIndex,
    serviceCustomers,
    serviceRepairs,
} from "./schema";
import type { CustomerSyncInput, RepairSyncInput } from "./sync-input";

export type SyncOperation = "create" | "update";
export type SyncResult = "saved" | "invalid-input" | "login-conflict";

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
                .select({ id: serviceCustomers.customerId })
                .from(serviceCustomers)
                .where(byId)
                .limit(1);

            if (existing) {
                if (
                    operation === "create" ||
                    !hasDefinedValues({ ...details, password })
                )
                    return "saved";
                const passwordHash =
                    password === undefined
                        ? undefined
                        : await hashServicePassword(password);
                await tx
                    .update(serviceCustomers)
                    .set({ ...details, passwordHash })
                    .where(byId);
                return "saved";
            }

            if (!registration) return "invalid-input";

            const changes = {
                ...details,
                passwordHash: await hashServicePassword(registration.password),
            };
            const insert = tx
                .insert(serviceCustomers)
                .values({ customerId, login: registration.login, ...changes });
            if (operation === "create") {
                await insert.onConflictDoNothing({
                    target: serviceCustomers.customerId,
                });
            } else {
                await insert.onConflictDoUpdate({
                    target: serviceCustomers.customerId,
                    set: changes,
                });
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
    const canInsert = customerId !== undefined && ended !== undefined;
    if (operation === "create" && !canInsert) return "invalid-input";

    const db = await getServiceDatabase();
    if (canInsert) {
        const insert = db
            .insert(serviceRepairs)
            .values({ ...changes, repairId, customerId, ended });
        const target = serviceRepairs.repairId;
        if (operation === "create") {
            await insert.onConflictDoNothing({ target });
        } else {
            await insert.onConflictDoUpdate({ target, set: changes });
        }
        return "saved";
    }

    const byId = eq(serviceRepairs.repairId, repairId);
    const id = { id: serviceRepairs.repairId };
    const [existing] = hasDefinedValues(changes)
        ? await db.update(serviceRepairs).set(changes).where(byId).returning(id)
        : await db.select(id).from(serviceRepairs).where(byId).limit(1);
    return existing ? "saved" : "invalid-input";
}
