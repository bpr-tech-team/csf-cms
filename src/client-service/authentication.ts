import { sql } from "@payloadcms/db-postgres/drizzle";
import { getServiceDatabase } from "./database";
import { verifyServicePassword } from "./passwords";
import { serviceCustomers } from "./schema";
import { createServiceSession } from "./session";

export async function signInServiceCustomer(login: string, password: string) {
    const db = await getServiceDatabase();
    const [customer] = await db
        .select({
            customerId: serviceCustomers.customerId,
            passwordHash: serviceCustomers.passwordHash,
            sessionVersion: serviceCustomers.sessionVersion,
        })
        .from(serviceCustomers)
        .where(sql`lower(${serviceCustomers.login}) = lower(${login})`)
        .limit(1);
    const valid = await verifyServicePassword(customer?.passwordHash, password);
    if (!valid || !customer) return null;

    return createServiceSession(customer);
}
