import {
    type MigrateDownArgs,
    type MigrateUpArgs,
    sql,
} from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
        CREATE TABLE "service_customers" (
            "customer_id" integer PRIMARY KEY,
            "login" varchar NOT NULL,
            "password_hash" text NOT NULL,
            "company" varchar,
            "contact_name" varchar
        );

        CREATE TABLE "service_repairs" (
            "repair_id" integer PRIMARY KEY,
            "customer_id" integer NOT NULL,
            "repair_type" varchar,
            "device_name" varchar,
            "serial_number" varchar,
            "status" varchar,
            "received_on" date,
            "completed_on" date,
            "ended" boolean NOT NULL
        );

        CREATE INDEX "service_repairs_customer_idx" ON "service_repairs" ("customer_id");
    `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
        DROP TABLE "service_repairs";
        DROP TABLE "service_customers";
    `);
}
