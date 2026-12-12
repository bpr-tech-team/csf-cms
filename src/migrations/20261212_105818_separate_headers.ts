import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

import {
    copyTableFamilySQL,
    resetSequencesSQL,
    type Column,
    type FamilyTable,
} from "./lib/copyTableFamily";

// Hand-edited: the generated SQL dropped the Header global with its content.
// The global becomes the first record ("Hlavní") of the headers collection.
// Every existing page and page version, and the system pages via Site settings,
// keep showing it. Field paths are unchanged, so relationship rows (`_rels`)
// are copied with their paths and locales.

// Root columns shared by the global and the collection, except `title`.
const rootColumns: Column[] = [
    "id",
    { name: "customer_zone_type", enum: "customer_zone_type" },
    { name: "customer_zone_link_type", enum: "customer_zone_link_type" },
    "customer_zone_link_new_tab",
    { name: "contact_link_type", enum: "contact_link_type" },
    "contact_link_new_tab",
];

// Array and relationship tables shared by both families, parents first.
const contentTables: FamilyTable[] = [
    [
        "locales",
        [
            "customer_zone_link_url",
            "customer_zone_link_label",
            "customer_zone_menu_label",
            "customer_zone_menu_show_overview_link",
            {
                name: "customer_zone_menu_overview_link_type",
                enum: "customer_zone_menu_overview_link_type",
            },
            "customer_zone_menu_overview_link_new_tab",
            "customer_zone_menu_overview_link_url",
            "customer_zone_menu_overview_link_label",
            "contact_link_url",
            "contact_link_label",
            "id",
            "_locale",
            "_parent_id",
        ],
    ],
    [
        "nav_items",
        [
            "_order",
            "_parent_id",
            "_locale",
            "id",
            { name: "item_type", enum: "nav_items_item_type" },
            { name: "link_type", enum: "nav_items_link_type" },
            "link_new_tab",
            "link_url",
            "link_label",
            "label",
            "show_overview_link",
            {
                name: "overview_link_type",
                enum: "nav_items_overview_link_type",
            },
            "overview_link_new_tab",
            "overview_link_url",
            "overview_link_label",
        ],
    ],
    ...(["nav_items_children", "customer_zone_menu_children"] as const).map(
        (table): FamilyTable => [
            table,
            [
                "_order",
                "_parent_id",
                "_locale",
                "id",
                { name: "link_type", enum: `${table}_link_type` },
                "link_new_tab",
                "link_url",
                "link_label",
                { name: "icon_source", enum: `${table}_icon_source` },
                "icon_image_id",
                "icon_font_awesome",
                { name: "icon_image_color", enum: `${table}_icon_image_color` },
                "icon_scale",
            ],
        ],
    ),
    ["rels", ["id", "order", "parent_id", "path", "locale", "pages_id"]],
];

// Tables whose serial IDs are copied explicitly.
const serialTables = ["", "locales", "rels"];

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
  CREATE TYPE "public"."enum_headers_nav_items_children_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_headers_nav_items_children_icon_source" AS ENUM('image', 'fontawesome');
  CREATE TYPE "public"."enum_headers_nav_items_children_icon_image_color" AS ENUM('original', 'monochrome');
  CREATE TYPE "public"."enum_headers_nav_items_item_type" AS ENUM('link', 'dropdown');
  CREATE TYPE "public"."enum_headers_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_headers_nav_items_overview_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_headers_customer_zone_menu_children_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_headers_customer_zone_menu_children_icon_source" AS ENUM('image', 'fontawesome');
  CREATE TYPE "public"."enum_headers_customer_zone_menu_children_icon_image_color" AS ENUM('original', 'monochrome');
  CREATE TYPE "public"."enum_headers_customer_zone_type" AS ENUM('link', 'dropdown');
  CREATE TYPE "public"."enum_headers_customer_zone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_headers_contact_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_headers_customer_zone_menu_overview_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "headers_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_headers_nav_items_children_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"icon_source" "enum_headers_nav_items_children_icon_source" DEFAULT 'image',
  	"icon_image_id" integer,
  	"icon_font_awesome" varchar,
  	"icon_image_color" "enum_headers_nav_items_children_icon_image_color" DEFAULT 'original',
  	"icon_scale" numeric DEFAULT 100
  );
  
  CREATE TABLE "headers_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item_type" "enum_headers_nav_items_item_type" DEFAULT 'link' NOT NULL,
  	"link_type" "enum_headers_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"label" varchar,
  	"show_overview_link" boolean DEFAULT false,
  	"overview_link_type" "enum_headers_nav_items_overview_link_type" DEFAULT 'reference',
  	"overview_link_new_tab" boolean,
  	"overview_link_url" varchar,
  	"overview_link_label" varchar
  );
  
  CREATE TABLE "headers_customer_zone_menu_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_headers_customer_zone_menu_children_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"icon_source" "enum_headers_customer_zone_menu_children_icon_source" DEFAULT 'image',
  	"icon_image_id" integer,
  	"icon_font_awesome" varchar,
  	"icon_image_color" "enum_headers_customer_zone_menu_children_icon_image_color" DEFAULT 'original',
  	"icon_scale" numeric DEFAULT 100
  );
  
  CREATE TABLE "headers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"customer_zone_type" "enum_headers_customer_zone_type" DEFAULT 'link' NOT NULL,
  	"customer_zone_link_type" "enum_headers_customer_zone_link_type" DEFAULT 'reference',
  	"customer_zone_link_new_tab" boolean,
  	"contact_link_type" "enum_headers_contact_link_type" DEFAULT 'reference',
  	"contact_link_new_tab" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "headers_locales" (
  	"customer_zone_link_url" varchar,
  	"customer_zone_link_label" varchar,
  	"customer_zone_menu_label" varchar,
  	"customer_zone_menu_show_overview_link" boolean DEFAULT false,
  	"customer_zone_menu_overview_link_type" "enum_headers_customer_zone_menu_overview_link_type" DEFAULT 'reference',
  	"customer_zone_menu_overview_link_new_tab" boolean,
  	"customer_zone_menu_overview_link_url" varchar,
  	"customer_zone_menu_overview_link_label" varchar,
  	"contact_link_url" varchar,
  	"contact_link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "headers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer
  );
  `);

    await db.execute(
        sql.raw(`
${copyTableFamilySQL(
    [
        [
            "",
            [
                ...rootColumns,
                { name: "title", value: "'Hlavní'" },
                { name: "updated_at", value: 'COALESCE("updated_at", now())' },
                { name: "created_at", value: 'COALESCE("created_at", now())' },
            ],
        ],
        ...contentTables,
    ],
    "header",
    "headers",
)}
${resetSequencesSQL("headers", serialTables)}
  `),
    );

    await db.execute(sql`
  ALTER TABLE "pages" ADD COLUMN "header_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_header_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "headers_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "system_header_id" integer;
  ALTER TABLE "headers_nav_items_children" ADD CONSTRAINT "headers_nav_items_children_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "headers_nav_items_children" ADD CONSTRAINT "headers_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "headers_nav_items" ADD CONSTRAINT "headers_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "headers_customer_zone_menu_children" ADD CONSTRAINT "headers_customer_zone_menu_children_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "headers_customer_zone_menu_children" ADD CONSTRAINT "headers_customer_zone_menu_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "headers_locales" ADD CONSTRAINT "headers_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "headers_rels" ADD CONSTRAINT "headers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "headers_rels" ADD CONSTRAINT "headers_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "headers_nav_items_children_order_idx" ON "headers_nav_items_children" USING btree ("_order");
  CREATE INDEX "headers_nav_items_children_parent_id_idx" ON "headers_nav_items_children" USING btree ("_parent_id");
  CREATE INDEX "headers_nav_items_children_locale_idx" ON "headers_nav_items_children" USING btree ("_locale");
  CREATE INDEX "headers_nav_items_children_icon_icon_image_idx" ON "headers_nav_items_children" USING btree ("icon_image_id");
  CREATE INDEX "headers_nav_items_order_idx" ON "headers_nav_items" USING btree ("_order");
  CREATE INDEX "headers_nav_items_parent_id_idx" ON "headers_nav_items" USING btree ("_parent_id");
  CREATE INDEX "headers_nav_items_locale_idx" ON "headers_nav_items" USING btree ("_locale");
  CREATE INDEX "headers_customer_zone_menu_children_order_idx" ON "headers_customer_zone_menu_children" USING btree ("_order");
  CREATE INDEX "headers_customer_zone_menu_children_parent_id_idx" ON "headers_customer_zone_menu_children" USING btree ("_parent_id");
  CREATE INDEX "headers_customer_zone_menu_children_locale_idx" ON "headers_customer_zone_menu_children" USING btree ("_locale");
  CREATE INDEX "headers_customer_zone_menu_children_icon_icon_image_idx" ON "headers_customer_zone_menu_children" USING btree ("icon_image_id");
  CREATE INDEX "headers_updated_at_idx" ON "headers" USING btree ("updated_at");
  CREATE INDEX "headers_created_at_idx" ON "headers" USING btree ("created_at");
  CREATE UNIQUE INDEX "headers_locales_locale_parent_id_unique" ON "headers_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "headers_rels_order_idx" ON "headers_rels" USING btree ("order");
  CREATE INDEX "headers_rels_parent_idx" ON "headers_rels" USING btree ("parent_id");
  CREATE INDEX "headers_rels_path_idx" ON "headers_rels" USING btree ("path");
  CREATE INDEX "headers_rels_locale_idx" ON "headers_rels" USING btree ("locale");
  CREATE INDEX "headers_rels_pages_id_idx" ON "headers_rels" USING btree ("pages_id","locale");
  ALTER TABLE "pages" ADD CONSTRAINT "pages_header_id_headers_id_fk" FOREIGN KEY ("header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_header_id_headers_id_fk" FOREIGN KEY ("version_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_headers_fk" FOREIGN KEY ("headers_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_system_header_id_headers_id_fk" FOREIGN KEY ("system_header_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_header_idx" ON "pages" USING btree ("header_id");
  CREATE INDEX "_pages_v_version_version_header_idx" ON "_pages_v" USING btree ("version_header_id");
  CREATE INDEX "payload_locked_documents_rels_headers_id_idx" ON "payload_locked_documents_rels" USING btree ("headers_id");
  CREATE INDEX "site_settings_system_header_idx" ON "site_settings" USING btree ("system_header_id");

  UPDATE "pages" SET "header_id" = (SELECT MIN("id") FROM "headers");
  UPDATE "_pages_v" SET "version_header_id" = (SELECT MIN("id") FROM "headers");
  INSERT INTO "site_settings" ("updated_at", "created_at")
  SELECT now(), now() WHERE NOT EXISTS (SELECT 1 FROM "site_settings");
  UPDATE "site_settings" SET "system_header_id" = (SELECT MIN("id") FROM "headers");
  DELETE FROM "payload_locked_documents" WHERE "global_slug" = 'header';

  ALTER TABLE "header_nav_items_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_customer_zone_menu_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "header_nav_items_children" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header_customer_zone_menu_children" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_locales" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TYPE "public"."enum_header_nav_items_children_link_type";
  DROP TYPE "public"."enum_header_nav_items_children_icon_source";
  DROP TYPE "public"."enum_header_nav_items_children_icon_image_color";
  DROP TYPE "public"."enum_header_nav_items_item_type";
  DROP TYPE "public"."enum_header_nav_items_link_type";
  DROP TYPE "public"."enum_header_nav_items_overview_link_type";
  DROP TYPE "public"."enum_header_customer_zone_menu_children_link_type";
  DROP TYPE "public"."enum_header_customer_zone_menu_children_icon_source";
  DROP TYPE "public"."enum_header_customer_zone_menu_children_icon_image_color";
  DROP TYPE "public"."enum_header_customer_zone_type";
  DROP TYPE "public"."enum_header_customer_zone_link_type";
  DROP TYPE "public"."enum_header_contact_link_type";
  DROP TYPE "public"."enum_header_customer_zone_menu_overview_link_type";
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
  CREATE TYPE "public"."enum_header_nav_items_children_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_children_icon_source" AS ENUM('image', 'fontawesome');
  CREATE TYPE "public"."enum_header_nav_items_children_icon_image_color" AS ENUM('original', 'monochrome');
  CREATE TYPE "public"."enum_header_nav_items_item_type" AS ENUM('link', 'dropdown');
  CREATE TYPE "public"."enum_header_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_overview_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_customer_zone_menu_children_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_customer_zone_menu_children_icon_source" AS ENUM('image', 'fontawesome');
  CREATE TYPE "public"."enum_header_customer_zone_menu_children_icon_image_color" AS ENUM('original', 'monochrome');
  CREATE TYPE "public"."enum_header_customer_zone_type" AS ENUM('link', 'dropdown');
  CREATE TYPE "public"."enum_header_customer_zone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_contact_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_customer_zone_menu_overview_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "header_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_header_nav_items_children_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"icon_source" "enum_header_nav_items_children_icon_source" DEFAULT 'image',
  	"icon_image_id" integer,
  	"icon_font_awesome" varchar,
  	"icon_image_color" "enum_header_nav_items_children_icon_image_color" DEFAULT 'original',
  	"icon_scale" numeric DEFAULT 100
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item_type" "enum_header_nav_items_item_type" DEFAULT 'link' NOT NULL,
  	"link_type" "enum_header_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"label" varchar,
  	"show_overview_link" boolean DEFAULT false,
  	"overview_link_type" "enum_header_nav_items_overview_link_type" DEFAULT 'reference',
  	"overview_link_new_tab" boolean,
  	"overview_link_url" varchar,
  	"overview_link_label" varchar
  );
  
  CREATE TABLE "header_customer_zone_menu_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_header_customer_zone_menu_children_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"icon_source" "enum_header_customer_zone_menu_children_icon_source" DEFAULT 'image',
  	"icon_image_id" integer,
  	"icon_font_awesome" varchar,
  	"icon_image_color" "enum_header_customer_zone_menu_children_icon_image_color" DEFAULT 'original',
  	"icon_scale" numeric DEFAULT 100
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer_zone_type" "enum_header_customer_zone_type" DEFAULT 'link' NOT NULL,
  	"customer_zone_link_type" "enum_header_customer_zone_link_type" DEFAULT 'reference',
  	"customer_zone_link_new_tab" boolean,
  	"contact_link_type" "enum_header_contact_link_type" DEFAULT 'reference',
  	"contact_link_new_tab" boolean,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_locales" (
  	"customer_zone_link_url" varchar,
  	"customer_zone_link_label" varchar,
  	"customer_zone_menu_label" varchar,
  	"customer_zone_menu_show_overview_link" boolean DEFAULT false,
  	"customer_zone_menu_overview_link_type" "enum_header_customer_zone_menu_overview_link_type" DEFAULT 'reference',
  	"customer_zone_menu_overview_link_new_tab" boolean,
  	"customer_zone_menu_overview_link_url" varchar,
  	"customer_zone_menu_overview_link_label" varchar,
  	"contact_link_url" varchar,
  	"contact_link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer
  );
  `);

    // A global holds one header: keep the system pages header, else the first.
    await db.execute(
        sql.raw(`
  DELETE FROM "headers" WHERE "id" <> COALESCE(
    (SELECT "system_header_id" FROM "site_settings" ORDER BY "id" LIMIT 1),
    (SELECT MIN("id") FROM "headers")
  );
${copyTableFamilySQL(
    [["", [...rootColumns, "updated_at", "created_at"]], ...contentTables],
    "headers",
    "header",
)}
${resetSequencesSQL("header", serialTables)}
  DELETE FROM "payload_locked_documents" WHERE "id" IN (
    SELECT "parent_id" FROM "payload_locked_documents_rels" WHERE "headers_id" IS NOT NULL
  );
  `),
    );

    await db.execute(sql`
  ALTER TABLE "headers_nav_items_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers_nav_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers_customer_zone_menu_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "headers_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "headers_nav_items_children" CASCADE;
  DROP TABLE "headers_nav_items" CASCADE;
  DROP TABLE "headers_customer_zone_menu_children" CASCADE;
  DROP TABLE "headers" CASCADE;
  DROP TABLE "headers_locales" CASCADE;
  DROP TABLE "headers_rels" CASCADE;
  ALTER TABLE "pages" DROP CONSTRAINT IF EXISTS "pages_header_id_headers_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT IF EXISTS "_pages_v_version_header_id_headers_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_headers_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT IF EXISTS "site_settings_system_header_id_headers_id_fk";
  
  DROP INDEX IF EXISTS "pages_header_idx";
  DROP INDEX IF EXISTS "_pages_v_version_version_header_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_headers_id_idx";
  DROP INDEX IF EXISTS "site_settings_system_header_idx";
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_customer_zone_menu_children" ADD CONSTRAINT "header_customer_zone_menu_children_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_customer_zone_menu_children" ADD CONSTRAINT "header_customer_zone_menu_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "header_nav_items_children_order_idx" ON "header_nav_items_children" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_parent_id_idx" ON "header_nav_items_children" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_children_locale_idx" ON "header_nav_items_children" USING btree ("_locale");
  CREATE INDEX "header_nav_items_children_icon_icon_image_idx" ON "header_nav_items_children" USING btree ("icon_image_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_locale_idx" ON "header_nav_items" USING btree ("_locale");
  CREATE INDEX "header_customer_zone_menu_children_order_idx" ON "header_customer_zone_menu_children" USING btree ("_order");
  CREATE INDEX "header_customer_zone_menu_children_parent_id_idx" ON "header_customer_zone_menu_children" USING btree ("_parent_id");
  CREATE INDEX "header_customer_zone_menu_children_locale_idx" ON "header_customer_zone_menu_children" USING btree ("_locale");
  CREATE INDEX "header_customer_zone_menu_children_icon_icon_image_idx" ON "header_customer_zone_menu_children" USING btree ("icon_image_id");
  CREATE UNIQUE INDEX "header_locales_locale_parent_id_unique" ON "header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_locale_idx" ON "header_rels" USING btree ("locale");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id","locale");
  ALTER TABLE "pages" DROP COLUMN "header_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_header_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "headers_id";
  ALTER TABLE "site_settings" DROP COLUMN "system_header_id";
  DROP TYPE "public"."enum_headers_nav_items_children_link_type";
  DROP TYPE "public"."enum_headers_nav_items_children_icon_source";
  DROP TYPE "public"."enum_headers_nav_items_children_icon_image_color";
  DROP TYPE "public"."enum_headers_nav_items_item_type";
  DROP TYPE "public"."enum_headers_nav_items_link_type";
  DROP TYPE "public"."enum_headers_nav_items_overview_link_type";
  DROP TYPE "public"."enum_headers_customer_zone_menu_children_link_type";
  DROP TYPE "public"."enum_headers_customer_zone_menu_children_icon_source";
  DROP TYPE "public"."enum_headers_customer_zone_menu_children_icon_image_color";
  DROP TYPE "public"."enum_headers_customer_zone_type";
  DROP TYPE "public"."enum_headers_customer_zone_link_type";
  DROP TYPE "public"."enum_headers_contact_link_type";
  DROP TYPE "public"."enum_headers_customer_zone_menu_overview_link_type";
  `);
}
