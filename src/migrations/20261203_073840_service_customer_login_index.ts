import {
    type MigrateDownArgs,
    type MigrateUpArgs,
    sql,
} from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
        CREATE UNIQUE INDEX "service_customers_lower_login_idx"
        ON "service_customers" (lower("login"));
    `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`DROP INDEX "service_customers_lower_login_idx";`);
}
