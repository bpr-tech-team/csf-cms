import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

// Hand-edited: the generated SQL dropped the Footer global with its content.
// The global becomes the first record ("Hlavní") of the footers collection.
// Every existing page and page version, and the system pages via Site settings,
// keep showing it. The hidden legacy fields (tagline, columns, navItems) were
// not rendered anywhere and are not carried over.

type Column = string | { name: string; enum: string };

// Block and array tables shared by the global and the collection, parents first.
const contentTables: [suffix: string, columns: Column[]][] = [
    ["layout", ["_order", "_parent_id", "id"]],
    ["layout_locales", ["heading", "id", "_locale", "_parent_id"]],
    [
        "blocks_footer_branches_map",
        ["_order", "_parent_id", "_path", "id", "block_name"],
    ],
    [
        "blocks_footer_branches_map_points",
        ["_order", "_parent_id", "id", "branch_id"],
    ],
    [
        "blocks_footer_brand",
        ["_order", "_parent_id", "_path", "id", "logo_id", "block_name"],
    ],
    [
        "blocks_footer_brand_locales",
        ["description", "id", "_locale", "_parent_id"],
    ],
    [
        "blocks_footer_contacts",
        ["_order", "_parent_id", "_path", "id", "block_name"],
    ],
    [
        "blocks_footer_contacts_items",
        [
            "_order",
            "_parent_id",
            "id",
            { name: "kind", enum: "blocks_footer_contacts_items_kind" },
            "social_link_id",
            {
                name: "icon_source",
                enum: "blocks_footer_contacts_items_icon_source",
            },
            "icon_image_id",
            "icon_font_awesome",
            {
                name: "icon_image_color",
                enum: "blocks_footer_contacts_items_icon_image_color",
            },
            "icon_scale",
        ],
    ],
    [
        "blocks_footer_contacts_items_locales",
        ["label", "id", "_locale", "_parent_id"],
    ],
    [
        "blocks_footer_text",
        ["_order", "_parent_id", "_path", "id", "block_name"],
    ],
    ["blocks_footer_text_locales", ["text", "id", "_locale", "_parent_id"]],
    [
        "blocks_footer_links",
        ["_order", "_parent_id", "_path", "id", "block_name"],
    ],
    [
        "blocks_footer_links_links",
        [
            "_order",
            "_parent_id",
            "id",
            { name: "link_type", enum: "blocks_footer_links_links_link_type" },
            "link_new_tab",
        ],
    ],
    [
        "blocks_footer_links_links_locales",
        ["link_url", "link_label", "id", "_locale", "_parent_id"],
    ],
];

// Tables whose serial IDs are copied explicitly.
const serialTables = [
    "",
    "_layout_locales",
    "_blocks_footer_brand_locales",
    "_blocks_footer_contacts_items_locales",
    "_blocks_footer_text_locales",
    "_blocks_footer_links_links_locales",
    "_rels",
];

const quote = (name: string) => `"${name}"`;

/** Copies footer content between table families, keeping IDs and order. */
const copyContentSQL = (from: string, to: string) =>
    contentTables
        .map(([suffix, columns]) => {
            const names = columns.map((column) =>
                quote(typeof column === "string" ? column : column.name),
            );
            const values = columns.map((column) =>
                typeof column === "string"
                    ? quote(column)
                    : `${quote(column.name)}::text::${quote(`enum_${to}_${column.enum}`)}`,
            );
            return `  INSERT INTO ${quote(`${to}_${suffix}`)} (${names.join(", ")})
  SELECT ${values.join(", ")} FROM ${quote(`${from}_${suffix}`)};`;
        })
        .join("\n");

const resetSequencesSQL = (prefix: string) =>
    serialTables
        .map((suffix) => {
            const table = `${prefix}${suffix}`;
            return `  SELECT setval(pg_get_serial_sequence('${table}', 'id'), COALESCE(MAX("id"), 0) + 1, false) FROM ${quote(table)};`;
        })
        .join("\n");

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
  CREATE TYPE "public"."enum_footers_blocks_footer_contacts_items_kind" AS ENUM('phone', 'email', 'socialLink', 'dataBox');
  CREATE TYPE "public"."enum_footers_blocks_footer_contacts_items_icon_source" AS ENUM('image', 'fontawesome');
  CREATE TYPE "public"."enum_footers_blocks_footer_contacts_items_icon_image_color" AS ENUM('original', 'monochrome');
  CREATE TYPE "public"."enum_footers_blocks_footer_links_links_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "footers_blocks_footer_branches_map_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"branch_id" integer
  );
  
  CREATE TABLE "footers_blocks_footer_branches_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footers_blocks_footer_brand" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "footers_blocks_footer_brand_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footers_blocks_footer_contacts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_footers_blocks_footer_contacts_items_kind" DEFAULT 'phone' NOT NULL,
  	"social_link_id" varchar,
  	"icon_source" "enum_footers_blocks_footer_contacts_items_icon_source" DEFAULT 'fontawesome' NOT NULL,
  	"icon_image_id" integer,
  	"icon_font_awesome" varchar DEFAULT 'solid/phone',
  	"icon_image_color" "enum_footers_blocks_footer_contacts_items_icon_image_color" DEFAULT 'original',
  	"icon_scale" numeric DEFAULT 100
  );
  
  CREATE TABLE "footers_blocks_footer_contacts_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footers_blocks_footer_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footers_blocks_footer_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footers_blocks_footer_text_locales" (
  	"text" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footers_blocks_footer_links_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footers_blocks_footer_links_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean
  );
  
  CREATE TABLE "footers_blocks_footer_links_links_locales" (
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footers_blocks_footer_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footers_layout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footers_layout_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "footers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"system_footer_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  `);

    await db.execute(
        sql.raw(`
  INSERT INTO "footers" ("id", "title", "updated_at", "created_at")
  SELECT "id", 'Hlavní', COALESCE("updated_at", now()), COALESCE("created_at", now())
  FROM "footer";
${copyContentSQL("footer", "footers")}
  INSERT INTO "footers_rels" ("id", "order", "parent_id", "path", "pages_id")
  SELECT "id", "order", "parent_id", "path", "pages_id" FROM "footer_rels"
  WHERE "path" NOT LIKE 'columns.%' AND "path" NOT LIKE 'navItems.%';
${resetSequencesSQL("footers")}
  `),
    );

    await db.execute(sql`
  ALTER TABLE "pages" ADD COLUMN "footer_id" integer;
  ALTER TABLE "_pages_v" ADD COLUMN "version_footer_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "footers_id" integer;
  ALTER TABLE "footers_blocks_footer_branches_map_points" ADD CONSTRAINT "footers_blocks_footer_branches_map_points_branch_id_pages_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_branches_map_points" ADD CONSTRAINT "footers_blocks_footer_branches_map_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_blocks_footer_branches_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_branches_map" ADD CONSTRAINT "footers_blocks_footer_branches_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_brand" ADD CONSTRAINT "footers_blocks_footer_brand_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_brand" ADD CONSTRAINT "footers_blocks_footer_brand_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_brand_locales" ADD CONSTRAINT "footers_blocks_footer_brand_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_blocks_footer_brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_contacts_items" ADD CONSTRAINT "footers_blocks_footer_contacts_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_contacts_items" ADD CONSTRAINT "footers_blocks_footer_contacts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_blocks_footer_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_contacts_items_locales" ADD CONSTRAINT "footers_blocks_footer_contacts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_blocks_footer_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_contacts" ADD CONSTRAINT "footers_blocks_footer_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_text" ADD CONSTRAINT "footers_blocks_footer_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_text_locales" ADD CONSTRAINT "footers_blocks_footer_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_blocks_footer_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_links_links" ADD CONSTRAINT "footers_blocks_footer_links_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_blocks_footer_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_links_links_locales" ADD CONSTRAINT "footers_blocks_footer_links_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_blocks_footer_links_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_blocks_footer_links" ADD CONSTRAINT "footers_blocks_footer_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_layout" ADD CONSTRAINT "footers_layout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_layout_locales" ADD CONSTRAINT "footers_layout_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_rels" ADD CONSTRAINT "footers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footers_rels" ADD CONSTRAINT "footers_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_system_footer_id_footers_id_fk" FOREIGN KEY ("system_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "footers_blocks_footer_branches_map_points_order_idx" ON "footers_blocks_footer_branches_map_points" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_branches_map_points_parent_id_idx" ON "footers_blocks_footer_branches_map_points" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_branches_map_points_branch_idx" ON "footers_blocks_footer_branches_map_points" USING btree ("branch_id");
  CREATE INDEX "footers_blocks_footer_branches_map_order_idx" ON "footers_blocks_footer_branches_map" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_branches_map_parent_id_idx" ON "footers_blocks_footer_branches_map" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_branches_map_path_idx" ON "footers_blocks_footer_branches_map" USING btree ("_path");
  CREATE INDEX "footers_blocks_footer_brand_order_idx" ON "footers_blocks_footer_brand" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_brand_parent_id_idx" ON "footers_blocks_footer_brand" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_brand_path_idx" ON "footers_blocks_footer_brand" USING btree ("_path");
  CREATE INDEX "footers_blocks_footer_brand_logo_idx" ON "footers_blocks_footer_brand" USING btree ("logo_id");
  CREATE UNIQUE INDEX "footers_blocks_footer_brand_locales_locale_parent_id_unique" ON "footers_blocks_footer_brand_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footers_blocks_footer_contacts_items_order_idx" ON "footers_blocks_footer_contacts_items" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_contacts_items_parent_id_idx" ON "footers_blocks_footer_contacts_items" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_contacts_items_icon_icon_image_idx" ON "footers_blocks_footer_contacts_items" USING btree ("icon_image_id");
  CREATE UNIQUE INDEX "footers_blocks_footer_contacts_items_locales_locale_parent_i" ON "footers_blocks_footer_contacts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footers_blocks_footer_contacts_order_idx" ON "footers_blocks_footer_contacts" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_contacts_parent_id_idx" ON "footers_blocks_footer_contacts" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_contacts_path_idx" ON "footers_blocks_footer_contacts" USING btree ("_path");
  CREATE INDEX "footers_blocks_footer_text_order_idx" ON "footers_blocks_footer_text" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_text_parent_id_idx" ON "footers_blocks_footer_text" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_text_path_idx" ON "footers_blocks_footer_text" USING btree ("_path");
  CREATE UNIQUE INDEX "footers_blocks_footer_text_locales_locale_parent_id_unique" ON "footers_blocks_footer_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footers_blocks_footer_links_links_order_idx" ON "footers_blocks_footer_links_links" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_links_links_parent_id_idx" ON "footers_blocks_footer_links_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footers_blocks_footer_links_links_locales_locale_parent_id_u" ON "footers_blocks_footer_links_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footers_blocks_footer_links_order_idx" ON "footers_blocks_footer_links" USING btree ("_order");
  CREATE INDEX "footers_blocks_footer_links_parent_id_idx" ON "footers_blocks_footer_links" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_links_path_idx" ON "footers_blocks_footer_links" USING btree ("_path");
  CREATE INDEX "footers_layout_order_idx" ON "footers_layout" USING btree ("_order");
  CREATE INDEX "footers_layout_parent_id_idx" ON "footers_layout" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footers_layout_locales_locale_parent_id_unique" ON "footers_layout_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footers_updated_at_idx" ON "footers" USING btree ("updated_at");
  CREATE INDEX "footers_created_at_idx" ON "footers" USING btree ("created_at");
  CREATE INDEX "footers_rels_order_idx" ON "footers_rels" USING btree ("order");
  CREATE INDEX "footers_rels_parent_idx" ON "footers_rels" USING btree ("parent_id");
  CREATE INDEX "footers_rels_path_idx" ON "footers_rels" USING btree ("path");
  CREATE INDEX "footers_rels_pages_id_idx" ON "footers_rels" USING btree ("pages_id");
  CREATE INDEX "site_settings_system_footer_idx" ON "site_settings" USING btree ("system_footer_id");
  ALTER TABLE "pages" ADD CONSTRAINT "pages_footer_id_footers_id_fk" FOREIGN KEY ("footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_footer_id_footers_id_fk" FOREIGN KEY ("version_footer_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_footers_fk" FOREIGN KEY ("footers_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_footer_idx" ON "pages" USING btree ("footer_id");
  CREATE INDEX "_pages_v_version_version_footer_idx" ON "_pages_v" USING btree ("version_footer_id");
  CREATE INDEX "payload_locked_documents_rels_footers_id_idx" ON "payload_locked_documents_rels" USING btree ("footers_id");

  UPDATE "pages" SET "footer_id" = (SELECT MIN("id") FROM "footers");
  UPDATE "_pages_v" SET "version_footer_id" = (SELECT MIN("id") FROM "footers");
  INSERT INTO "site_settings" ("system_footer_id", "updated_at", "created_at")
  SELECT MIN("id"), now(), now() FROM "footers" HAVING COUNT(*) > 0;
  DELETE FROM "payload_locked_documents" WHERE "global_slug" = 'footer';

  ALTER TABLE "footer_blocks_footer_branches_map_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_branches_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_brand" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_brand_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_contacts_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_contacts_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_contacts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_links_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_links_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_blocks_footer_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_layout" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_layout_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_nav_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "footer_blocks_footer_branches_map_points" CASCADE;
  DROP TABLE "footer_blocks_footer_branches_map" CASCADE;
  DROP TABLE "footer_blocks_footer_brand" CASCADE;
  DROP TABLE "footer_blocks_footer_brand_locales" CASCADE;
  DROP TABLE "footer_blocks_footer_contacts_items" CASCADE;
  DROP TABLE "footer_blocks_footer_contacts_items_locales" CASCADE;
  DROP TABLE "footer_blocks_footer_contacts" CASCADE;
  DROP TABLE "footer_blocks_footer_text" CASCADE;
  DROP TABLE "footer_blocks_footer_text_locales" CASCADE;
  DROP TABLE "footer_blocks_footer_links_links" CASCADE;
  DROP TABLE "footer_blocks_footer_links_links_locales" CASCADE;
  DROP TABLE "footer_blocks_footer_links" CASCADE;
  DROP TABLE "footer_layout" CASCADE;
  DROP TABLE "footer_layout_locales" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_nav_items" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TYPE "public"."enum_footer_blocks_footer_contacts_items_kind";
  DROP TYPE "public"."enum_footer_blocks_footer_contacts_items_icon_source";
  DROP TYPE "public"."enum_footer_blocks_footer_contacts_items_icon_image_color";
  DROP TYPE "public"."enum_footer_blocks_footer_links_links_link_type";
  DROP TYPE "public"."enum_footer_columns_links_link_type";
  DROP TYPE "public"."enum_footer_nav_items_link_type";
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
  CREATE TYPE "public"."enum_footer_blocks_footer_contacts_items_kind" AS ENUM('phone', 'email', 'socialLink', 'dataBox');
  CREATE TYPE "public"."enum_footer_blocks_footer_contacts_items_icon_source" AS ENUM('image', 'fontawesome');
  CREATE TYPE "public"."enum_footer_blocks_footer_contacts_items_icon_image_color" AS ENUM('original', 'monochrome');
  CREATE TYPE "public"."enum_footer_blocks_footer_links_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_columns_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "footer_blocks_footer_branches_map_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"branch_id" integer
  );
  
  CREATE TABLE "footer_blocks_footer_branches_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_blocks_footer_brand" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_blocks_footer_brand_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_blocks_footer_contacts_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_footer_blocks_footer_contacts_items_kind" DEFAULT 'phone' NOT NULL,
  	"social_link_id" varchar,
  	"icon_source" "enum_footer_blocks_footer_contacts_items_icon_source" DEFAULT 'fontawesome' NOT NULL,
  	"icon_image_id" integer,
  	"icon_font_awesome" varchar DEFAULT 'solid/phone',
  	"icon_image_color" "enum_footer_blocks_footer_contacts_items_icon_image_color" DEFAULT 'original',
  	"icon_scale" numeric DEFAULT 100
  );
  
  CREATE TABLE "footer_blocks_footer_contacts_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_blocks_footer_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_blocks_footer_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_blocks_footer_text_locales" (
  	"text" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_blocks_footer_links_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_blocks_footer_links_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean
  );
  
  CREATE TABLE "footer_blocks_footer_links_links_locales" (
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_blocks_footer_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_layout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_layout_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_columns_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_locales" (
  	"tagline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"pages_id" integer
  );
  `);

    // A global holds one footer: keep the system pages footer, else the first.
    // Legacy fields dropped by up() cannot be restored.
    await db.execute(
        sql.raw(`
  DELETE FROM "footers" WHERE "id" <> COALESCE(
    (SELECT "system_footer_id" FROM "site_settings" ORDER BY "id" LIMIT 1),
    (SELECT MIN("id") FROM "footers")
  );
  INSERT INTO "footer" ("id", "updated_at", "created_at")
  SELECT "id", "updated_at", "created_at" FROM "footers";
${copyContentSQL("footers", "footer")}
  INSERT INTO "footer_rels" ("id", "order", "parent_id", "path", "pages_id")
  SELECT "id", "order", "parent_id", "path", "pages_id" FROM "footers_rels";
${resetSequencesSQL("footer")}
  `),
    );

    await db.execute(sql`
  ALTER TABLE "footers_blocks_footer_branches_map_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_branches_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_brand" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_brand_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_contacts_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_contacts_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_contacts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_text_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_links_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_links_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_blocks_footer_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_layout" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_layout_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footers_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "footers_blocks_footer_branches_map_points" CASCADE;
  DROP TABLE "footers_blocks_footer_branches_map" CASCADE;
  DROP TABLE "footers_blocks_footer_brand" CASCADE;
  DROP TABLE "footers_blocks_footer_brand_locales" CASCADE;
  DROP TABLE "footers_blocks_footer_contacts_items" CASCADE;
  DROP TABLE "footers_blocks_footer_contacts_items_locales" CASCADE;
  DROP TABLE "footers_blocks_footer_contacts" CASCADE;
  DROP TABLE "footers_blocks_footer_text" CASCADE;
  DROP TABLE "footers_blocks_footer_text_locales" CASCADE;
  DROP TABLE "footers_blocks_footer_links_links" CASCADE;
  DROP TABLE "footers_blocks_footer_links_links_locales" CASCADE;
  DROP TABLE "footers_blocks_footer_links" CASCADE;
  DROP TABLE "footers_layout" CASCADE;
  DROP TABLE "footers_layout_locales" CASCADE;
  DROP TABLE "footers" CASCADE;
  DROP TABLE "footers_rels" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  ALTER TABLE "pages" DROP CONSTRAINT IF EXISTS "pages_footer_id_footers_id_fk";
  
  ALTER TABLE "_pages_v" DROP CONSTRAINT IF EXISTS "_pages_v_version_footer_id_footers_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_footers_fk";
  
  DROP INDEX IF EXISTS "pages_footer_idx";
  DROP INDEX IF EXISTS "_pages_v_version_version_footer_idx";
  DROP INDEX IF EXISTS "payload_locked_documents_rels_footers_id_idx";
  ALTER TABLE "footer_blocks_footer_branches_map_points" ADD CONSTRAINT "footer_blocks_footer_branches_map_points_branch_id_pages_id_fk" FOREIGN KEY ("branch_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_branches_map_points" ADD CONSTRAINT "footer_blocks_footer_branches_map_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_footer_branches_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_branches_map" ADD CONSTRAINT "footer_blocks_footer_branches_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_brand" ADD CONSTRAINT "footer_blocks_footer_brand_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_brand" ADD CONSTRAINT "footer_blocks_footer_brand_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_brand_locales" ADD CONSTRAINT "footer_blocks_footer_brand_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_footer_brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_contacts_items" ADD CONSTRAINT "footer_blocks_footer_contacts_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_contacts_items" ADD CONSTRAINT "footer_blocks_footer_contacts_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_footer_contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_contacts_items_locales" ADD CONSTRAINT "footer_blocks_footer_contacts_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_footer_contacts_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_contacts" ADD CONSTRAINT "footer_blocks_footer_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_text" ADD CONSTRAINT "footer_blocks_footer_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_text_locales" ADD CONSTRAINT "footer_blocks_footer_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_footer_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_links_links" ADD CONSTRAINT "footer_blocks_footer_links_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_footer_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_links_links_locales" ADD CONSTRAINT "footer_blocks_footer_links_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_blocks_footer_links_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_blocks_footer_links" ADD CONSTRAINT "footer_blocks_footer_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_layout" ADD CONSTRAINT "footer_layout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_layout_locales" ADD CONSTRAINT "footer_layout_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_layout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items" ADD CONSTRAINT "footer_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "footer_blocks_footer_branches_map_points_order_idx" ON "footer_blocks_footer_branches_map_points" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_branches_map_points_parent_id_idx" ON "footer_blocks_footer_branches_map_points" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_footer_branches_map_points_branch_idx" ON "footer_blocks_footer_branches_map_points" USING btree ("branch_id");
  CREATE INDEX "footer_blocks_footer_branches_map_order_idx" ON "footer_blocks_footer_branches_map" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_branches_map_parent_id_idx" ON "footer_blocks_footer_branches_map" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_footer_branches_map_path_idx" ON "footer_blocks_footer_branches_map" USING btree ("_path");
  CREATE INDEX "footer_blocks_footer_brand_order_idx" ON "footer_blocks_footer_brand" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_brand_parent_id_idx" ON "footer_blocks_footer_brand" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_footer_brand_path_idx" ON "footer_blocks_footer_brand" USING btree ("_path");
  CREATE INDEX "footer_blocks_footer_brand_logo_idx" ON "footer_blocks_footer_brand" USING btree ("logo_id");
  CREATE UNIQUE INDEX "footer_blocks_footer_brand_locales_locale_parent_id_unique" ON "footer_blocks_footer_brand_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_blocks_footer_contacts_items_order_idx" ON "footer_blocks_footer_contacts_items" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_contacts_items_parent_id_idx" ON "footer_blocks_footer_contacts_items" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_footer_contacts_items_icon_icon_image_idx" ON "footer_blocks_footer_contacts_items" USING btree ("icon_image_id");
  CREATE UNIQUE INDEX "footer_blocks_footer_contacts_items_locales_locale_parent_id" ON "footer_blocks_footer_contacts_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_blocks_footer_contacts_order_idx" ON "footer_blocks_footer_contacts" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_contacts_parent_id_idx" ON "footer_blocks_footer_contacts" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_footer_contacts_path_idx" ON "footer_blocks_footer_contacts" USING btree ("_path");
  CREATE INDEX "footer_blocks_footer_text_order_idx" ON "footer_blocks_footer_text" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_text_parent_id_idx" ON "footer_blocks_footer_text" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_footer_text_path_idx" ON "footer_blocks_footer_text" USING btree ("_path");
  CREATE UNIQUE INDEX "footer_blocks_footer_text_locales_locale_parent_id_unique" ON "footer_blocks_footer_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_blocks_footer_links_links_order_idx" ON "footer_blocks_footer_links_links" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_links_links_parent_id_idx" ON "footer_blocks_footer_links_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_blocks_footer_links_links_locales_locale_parent_id_un" ON "footer_blocks_footer_links_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_blocks_footer_links_order_idx" ON "footer_blocks_footer_links" USING btree ("_order");
  CREATE INDEX "footer_blocks_footer_links_parent_id_idx" ON "footer_blocks_footer_links" USING btree ("_parent_id");
  CREATE INDEX "footer_blocks_footer_links_path_idx" ON "footer_blocks_footer_links" USING btree ("_path");
  CREATE INDEX "footer_layout_order_idx" ON "footer_layout" USING btree ("_order");
  CREATE INDEX "footer_layout_parent_id_idx" ON "footer_layout" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_layout_locales_locale_parent_id_unique" ON "footer_layout_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_locale_idx" ON "footer_columns_links" USING btree ("_locale");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_locale_idx" ON "footer_columns" USING btree ("_locale");
  CREATE INDEX "footer_nav_items_order_idx" ON "footer_nav_items" USING btree ("_order");
  CREATE INDEX "footer_nav_items_parent_id_idx" ON "footer_nav_items" USING btree ("_parent_id");
  CREATE INDEX "footer_nav_items_locale_idx" ON "footer_nav_items" USING btree ("_locale");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_locale_idx" ON "footer_rels" USING btree ("locale");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id","locale");
  ALTER TABLE "pages" DROP COLUMN "footer_id";
  ALTER TABLE "_pages_v" DROP COLUMN "version_footer_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "footers_id";
  DROP TYPE "public"."enum_footers_blocks_footer_contacts_items_kind";
  DROP TYPE "public"."enum_footers_blocks_footer_contacts_items_icon_source";
  DROP TYPE "public"."enum_footers_blocks_footer_contacts_items_icon_image_color";
  DROP TYPE "public"."enum_footers_blocks_footer_links_links_link_type";
  `);
}
