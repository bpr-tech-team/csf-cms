import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
   ALTER TYPE "public"."enum_cookie_consent_cookies_category" ADD VALUE 'external';`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    // The older type cannot hold the rows of the new category.
    await db.execute(sql`
   DELETE FROM "cookie_consent_cookies" WHERE "category" = 'external';
  ALTER TABLE "cookie_consent_cookies" ALTER COLUMN "category" SET DATA TYPE text;
  ALTER TABLE "cookie_consent_cookies" ALTER COLUMN "category" SET DEFAULT 'necessary'::text;
  DROP TYPE "public"."enum_cookie_consent_cookies_category";
  CREATE TYPE "public"."enum_cookie_consent_cookies_category" AS ENUM('necessary', 'analytics');
  ALTER TABLE "cookie_consent_cookies" ALTER COLUMN "category" SET DEFAULT 'necessary'::"public"."enum_cookie_consent_cookies_category";
  ALTER TABLE "cookie_consent_cookies" ALTER COLUMN "category" SET DATA TYPE "public"."enum_cookie_consent_cookies_category" USING "category"::"public"."enum_cookie_consent_cookies_category";`);
}
