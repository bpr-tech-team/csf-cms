import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

// Adds the "link" row kind to the footer Contacts block: a site page
// (stored in `footers_rels`) or a custom URL with its own label.

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
   CREATE TYPE "public"."enum_footers_blocks_footer_contacts_items_link_type" AS ENUM('reference', 'custom');
  ALTER TYPE "public"."enum_footers_blocks_footer_contacts_items_kind" ADD VALUE 'link';
  ALTER TABLE "footers_blocks_footer_contacts_items" ADD COLUMN "link_type" "enum_footers_blocks_footer_contacts_items_link_type" DEFAULT 'reference';
  ALTER TABLE "footers_blocks_footer_contacts_items" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "footers_blocks_footer_contacts_items_locales" ADD COLUMN "link_url" varchar;
  ALTER TABLE "footers_blocks_footer_contacts_items_locales" ADD COLUMN "link_label" varchar;`);
}

// Hand-edited: link rows and their page references are removed first,
// otherwise the cast back to the old enum fails on the 'link' value.
export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
  DELETE FROM "footers_rels" WHERE "path" ~ '^layout\\.\\d+\\.content\\.\\d+\\.items\\.\\d+\\.link\\.reference$';
  DELETE FROM "footers_blocks_footer_contacts_items" WHERE "kind" = 'link';
  ALTER TABLE "footers_blocks_footer_contacts_items" ALTER COLUMN "kind" SET DATA TYPE text;
  ALTER TABLE "footers_blocks_footer_contacts_items" ALTER COLUMN "kind" SET DEFAULT 'phone'::text;
  DROP TYPE "public"."enum_footers_blocks_footer_contacts_items_kind";
  CREATE TYPE "public"."enum_footers_blocks_footer_contacts_items_kind" AS ENUM('phone', 'email', 'socialLink', 'dataBox');
  ALTER TABLE "footers_blocks_footer_contacts_items" ALTER COLUMN "kind" SET DEFAULT 'phone'::"public"."enum_footers_blocks_footer_contacts_items_kind";
  ALTER TABLE "footers_blocks_footer_contacts_items" ALTER COLUMN "kind" SET DATA TYPE "public"."enum_footers_blocks_footer_contacts_items_kind" USING "kind"::"public"."enum_footers_blocks_footer_contacts_items_kind";
  ALTER TABLE "footers_blocks_footer_contacts_items" DROP COLUMN "link_type";
  ALTER TABLE "footers_blocks_footer_contacts_items" DROP COLUMN "link_new_tab";
  ALTER TABLE "footers_blocks_footer_contacts_items_locales" DROP COLUMN "link_url";
  ALTER TABLE "footers_blocks_footer_contacts_items_locales" DROP COLUMN "link_label";
  DROP TYPE "public"."enum_footers_blocks_footer_contacts_items_link_type";`);
}
