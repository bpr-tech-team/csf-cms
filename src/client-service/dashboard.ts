import { asc, desc, eq, sql } from "@payloadcms/db-postgres/drizzle";
import { getServiceDatabase } from "./database";
import { serviceCustomers, serviceRepairs } from "./schema";
import { serviceSessionCustomerId } from "./session-token";

export async function getServiceDashboard(token: string | undefined) {
    const customerId = serviceSessionCustomerId(token);
    if (customerId === undefined) return null;
    const db = await getServiceDatabase();
    const [customer] = await db
        .select({
            company: serviceCustomers.company,
            contactName: serviceCustomers.contactName,
        })
        .from(serviceCustomers)
        .where(eq(serviceCustomers.customerId, customerId))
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
