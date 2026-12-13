import { and, asc, desc, eq, sql } from "@payloadcms/db-postgres/drizzle";
import { getServiceDatabase } from "./database";
import { serviceCustomers, serviceRepairs } from "./schema";
import { readServiceSession } from "./session-token";

export async function getServiceDashboard(token: string | undefined) {
    const session = readServiceSession(token);
    if (!session) return null;
    const { customerId, sessionVersion } = session;
    const db = await getServiceDatabase();
    const [customer] = await db
        .select({
            company: serviceCustomers.company,
            contactName: serviceCustomers.contactName,
        })
        .from(serviceCustomers)
        .where(
            and(
                eq(serviceCustomers.customerId, customerId),
                // A revoked session no longer matches the customer's version.
                eq(serviceCustomers.sessionVersion, sessionVersion),
            ),
        )
        .limit(1);
    if (!customer) return null;

    const repairs = await db
        .select({
            repairId: serviceRepairs.repairId,
            deviceName: serviceRepairs.deviceName,
            serialNumber: serviceRepairs.serialNumber,
            repairType: serviceRepairs.repairType,
            receivedOn: serviceRepairs.receivedOn,
            completedOn: serviceRepairs.completedOn,
            status: serviceRepairs.status,
            ended: serviceRepairs.ended,
        })
        .from(serviceRepairs)
        .where(eq(serviceRepairs.customerId, customerId))
        .orderBy(
            asc(serviceRepairs.ended),
            sql`case when ${serviceRepairs.ended} then ${serviceRepairs.completedOn} else ${serviceRepairs.receivedOn} end desc nulls last`,
            desc(serviceRepairs.repairId),
        );
    return { ...customer, repairs };
}

export type DashboardRepair = NonNullable<
    Awaited<ReturnType<typeof getServiceDashboard>>
>["repairs"][number];
