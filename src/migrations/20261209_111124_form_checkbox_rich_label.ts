import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

// Only the new checkbox column. The generator also proposed unrelated drift
// (_pages_v.autosave, forms_emails_locales.subject default); it is left untouched.
export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
  ALTER TABLE "forms_blocks_checkbox_locales" ADD COLUMN "rich_label" jsonb;`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
  ALTER TABLE "forms_blocks_checkbox_locales" DROP COLUMN "rich_label";`);
}
