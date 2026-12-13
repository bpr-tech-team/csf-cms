import { and, eq, sql } from "@payloadcms/db-postgres/drizzle";
import { getServiceDatabase } from "./database";
import { serviceCustomers } from "./schema";
import { readServiceSession } from "./session-token";

/**
 * Ends every session of the token's customer, on all devices.
 * Returns false when the token is no longer valid, so there is nothing to revoke.
 */
export async function revokeServiceSessions(token: string | undefined) {
    const session = readServiceSession(token);
    if (!session) return false;
    const db = await getServiceDatabase();
    const revoked = await db
        .update(serviceCustomers)
        .set({ sessionVersion: sql`${serviceCustomers.sessionVersion} + 1` })
        .where(
            and(
                eq(serviceCustomers.customerId, session.customerId),
                eq(serviceCustomers.sessionVersion, session.sessionVersion),
            ),
        )
        .returning({ id: serviceCustomers.customerId });
    return revoked.length > 0;
}
