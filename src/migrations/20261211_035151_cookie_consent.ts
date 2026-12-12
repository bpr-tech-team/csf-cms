import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
   CREATE TYPE "public"."enum_cookie_consent_cookies_category" AS ENUM('necessary', 'analytics');
  CREATE TABLE "cookie_consent_cookies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" "enum_cookie_consent_cookies_category" DEFAULT 'necessary' NOT NULL,
  	"name" varchar NOT NULL,
  	"provider" varchar NOT NULL,
  	"purpose" varchar NOT NULL,
  	"duration" varchar NOT NULL
  );
  
  CREATE TABLE "cookie_consent" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"privacy_page_id" integer,
  	"cookie_policy_page_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "cookie_consent_locales" (
  	"banner_title" varchar,
  	"banner_description" varchar,
  	"preferences_description" varchar,
  	"necessary_description" varchar,
  	"analytics_description" varchar,
  	"external_content_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "cookie_consent_cookies" ADD CONSTRAINT "cookie_consent_cookies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cookie_consent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cookie_consent" ADD CONSTRAINT "cookie_consent_privacy_page_id_pages_id_fk" FOREIGN KEY ("privacy_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cookie_consent" ADD CONSTRAINT "cookie_consent_cookie_policy_page_id_pages_id_fk" FOREIGN KEY ("cookie_policy_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cookie_consent_locales" ADD CONSTRAINT "cookie_consent_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cookie_consent"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "cookie_consent_cookies_order_idx" ON "cookie_consent_cookies" USING btree ("_order");
  CREATE INDEX "cookie_consent_cookies_parent_id_idx" ON "cookie_consent_cookies" USING btree ("_parent_id");
  CREATE INDEX "cookie_consent_cookies_locale_idx" ON "cookie_consent_cookies" USING btree ("_locale");
  CREATE INDEX "cookie_consent_privacy_page_idx" ON "cookie_consent" USING btree ("privacy_page_id");
  CREATE INDEX "cookie_consent_cookie_policy_page_idx" ON "cookie_consent" USING btree ("cookie_policy_page_id");
  CREATE UNIQUE INDEX "cookie_consent_locales_locale_parent_id_unique" ON "cookie_consent_locales" USING btree ("_locale","_parent_id");`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
   DROP TABLE "cookie_consent_cookies" CASCADE;
  DROP TABLE "cookie_consent" CASCADE;
  DROP TABLE "cookie_consent_locales" CASCADE;
  DROP TYPE "public"."enum_cookie_consent_cookies_category";`);
}
