import { sql } from "@payloadcms/db-postgres/drizzle";
import {
    boolean,
    date,
    index,
    integer,
    pgTable,
    text,
    uniqueIndex,
    varchar,
} from "@payloadcms/db-postgres/drizzle/pg-core";

export const serviceCustomerLoginIndex = "service_customers_lower_login_idx";

export const serviceCustomers = pgTable(
    "service_customers",
    {
        customerId: integer("customer_id").primaryKey(),
        login: varchar("login").notNull(),
        passwordHash: text("password_hash").notNull(),
        company: varchar("company"),
        contactName: varchar("contact_name"),
        // Incremented on logout and password change to revoke issued sessions.
        sessionVersion: integer("session_version").notNull().default(0),
    },
    (table) => [
        uniqueIndex(serviceCustomerLoginIndex).on(sql`lower(${table.login})`),
    ],
);

export const serviceRepairs = pgTable(
    "service_repairs",
    {
        repairId: integer("repair_id").primaryKey(),
        // A repair can arrive before the corresponding customer.
        customerId: integer("customer_id").notNull(),
        repairType: varchar("repair_type"),
        deviceName: varchar("device_name"),
        serialNumber: varchar("serial_number"),
        status: varchar("status"),
        receivedOn: date("received_on"),
        completedOn: date("completed_on"),
        ended: boolean("ended").notNull(),
    },
    (table) => [index("service_repairs_customer_idx").on(table.customerId)],
);

export const clientServiceTables = {
    service_customers: serviceCustomers,
    service_repairs: serviceRepairs,
};
