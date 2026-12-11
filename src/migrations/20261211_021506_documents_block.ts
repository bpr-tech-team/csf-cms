import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

// Hand-written: the generated SQL dropped the pdfDownloads tables with their data.
// Renaming keeps the rows and matches the names generated for the documents slug.
export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
  ALTER TABLE "pages_blocks_pdf_downloads" RENAME TO "pages_blocks_documents";
  ALTER TABLE "pages_blocks_pdf_downloads_documents" RENAME TO "pages_blocks_documents_documents";
  ALTER TABLE "_pages_v_blocks_pdf_downloads" RENAME TO "_pages_v_blocks_documents";
  ALTER TABLE "_pages_v_blocks_pdf_downloads_documents" RENAME TO "_pages_v_blocks_documents_documents";

  ALTER TYPE "public"."enum_pages_blocks_pdf_downloads_spacing_top" RENAME TO "enum_pages_blocks_documents_spacing_top";
  ALTER TYPE "public"."enum_pages_blocks_pdf_downloads_spacing_bottom" RENAME TO "enum_pages_blocks_documents_spacing_bottom";
  ALTER TYPE "public"."enum__pages_v_blocks_pdf_downloads_spacing_top" RENAME TO "enum__pages_v_blocks_documents_spacing_top";
  ALTER TYPE "public"."enum__pages_v_blocks_pdf_downloads_spacing_bottom" RENAME TO "enum__pages_v_blocks_documents_spacing_bottom";

  ALTER TABLE "pages_blocks_documents" RENAME CONSTRAINT "pages_blocks_pdf_downloads_pkey" TO "pages_blocks_documents_pkey";
  ALTER TABLE "pages_blocks_documents" RENAME CONSTRAINT "pages_blocks_pdf_downloads_parent_id_fk" TO "pages_blocks_documents_parent_id_fk";
  ALTER TABLE "pages_blocks_documents_documents" RENAME CONSTRAINT "pages_blocks_pdf_downloads_documents_pkey" TO "pages_blocks_documents_documents_pkey";
  ALTER TABLE "pages_blocks_documents_documents" RENAME CONSTRAINT "pages_blocks_pdf_downloads_documents_file_id_media_id_fk" TO "pages_blocks_documents_documents_file_id_media_id_fk";
  ALTER TABLE "pages_blocks_documents_documents" RENAME CONSTRAINT "pages_blocks_pdf_downloads_documents_parent_id_fk" TO "pages_blocks_documents_documents_parent_id_fk";
  ALTER TABLE "_pages_v_blocks_documents" RENAME CONSTRAINT "_pages_v_blocks_pdf_downloads_pkey" TO "_pages_v_blocks_documents_pkey";
  ALTER TABLE "_pages_v_blocks_documents" RENAME CONSTRAINT "_pages_v_blocks_pdf_downloads_parent_id_fk" TO "_pages_v_blocks_documents_parent_id_fk";
  ALTER TABLE "_pages_v_blocks_documents_documents" RENAME CONSTRAINT "_pages_v_blocks_pdf_downloads_documents_pkey" TO "_pages_v_blocks_documents_documents_pkey";
  ALTER TABLE "_pages_v_blocks_documents_documents" RENAME CONSTRAINT "_pages_v_blocks_pdf_downloads_documents_file_id_media_id_fk" TO "_pages_v_blocks_documents_documents_file_id_media_id_fk";
  ALTER TABLE "_pages_v_blocks_documents_documents" RENAME CONSTRAINT "_pages_v_blocks_pdf_downloads_documents_parent_id_fk" TO "_pages_v_blocks_documents_documents_parent_id_fk";

  ALTER INDEX "pages_blocks_pdf_downloads_order_idx" RENAME TO "pages_blocks_documents_order_idx";
  ALTER INDEX "pages_blocks_pdf_downloads_parent_id_idx" RENAME TO "pages_blocks_documents_parent_id_idx";
  ALTER INDEX "pages_blocks_pdf_downloads_path_idx" RENAME TO "pages_blocks_documents_path_idx";
  ALTER INDEX "pages_blocks_pdf_downloads_locale_idx" RENAME TO "pages_blocks_documents_locale_idx";
  ALTER INDEX "pages_blocks_pdf_downloads_documents_order_idx" RENAME TO "pages_blocks_documents_documents_order_idx";
  ALTER INDEX "pages_blocks_pdf_downloads_documents_parent_id_idx" RENAME TO "pages_blocks_documents_documents_parent_id_idx";
  ALTER INDEX "pages_blocks_pdf_downloads_documents_locale_idx" RENAME TO "pages_blocks_documents_documents_locale_idx";
  ALTER INDEX "pages_blocks_pdf_downloads_documents_file_idx" RENAME TO "pages_blocks_documents_documents_file_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_order_idx" RENAME TO "_pages_v_blocks_documents_order_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_parent_id_idx" RENAME TO "_pages_v_blocks_documents_parent_id_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_path_idx" RENAME TO "_pages_v_blocks_documents_path_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_locale_idx" RENAME TO "_pages_v_blocks_documents_locale_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_documents_order_idx" RENAME TO "_pages_v_blocks_documents_documents_order_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_documents_parent_id_idx" RENAME TO "_pages_v_blocks_documents_documents_parent_id_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_documents_locale_idx" RENAME TO "_pages_v_blocks_documents_documents_locale_idx";
  ALTER INDEX "_pages_v_blocks_pdf_downloads_documents_file_idx" RENAME TO "_pages_v_blocks_documents_documents_file_idx";

  ALTER SEQUENCE "_pages_v_blocks_pdf_downloads_id_seq" RENAME TO "_pages_v_blocks_documents_id_seq";
  ALTER SEQUENCE "_pages_v_blocks_pdf_downloads_documents_id_seq" RENAME TO "_pages_v_blocks_documents_documents_id_seq";

  CREATE TYPE "public"."enum_pages_blocks_documents_documents_behavior" AS ENUM('open', 'download');
  CREATE TYPE "public"."enum__pages_v_blocks_documents_documents_behavior" AS ENUM('open', 'download');
  ALTER TABLE "pages_blocks_documents_documents" ADD COLUMN "behavior" "enum_pages_blocks_documents_documents_behavior" DEFAULT 'open';
  ALTER TABLE "_pages_v_blocks_documents_documents" ADD COLUMN "behavior" "enum__pages_v_blocks_documents_documents_behavior" DEFAULT 'open';`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
  ALTER TABLE "pages_blocks_documents_documents" DROP COLUMN "behavior";
  ALTER TABLE "_pages_v_blocks_documents_documents" DROP COLUMN "behavior";
  DROP TYPE "public"."enum_pages_blocks_documents_documents_behavior";
  DROP TYPE "public"."enum__pages_v_blocks_documents_documents_behavior";

  ALTER TABLE "pages_blocks_documents" RENAME TO "pages_blocks_pdf_downloads";
  ALTER TABLE "pages_blocks_documents_documents" RENAME TO "pages_blocks_pdf_downloads_documents";
  ALTER TABLE "_pages_v_blocks_documents" RENAME TO "_pages_v_blocks_pdf_downloads";
  ALTER TABLE "_pages_v_blocks_documents_documents" RENAME TO "_pages_v_blocks_pdf_downloads_documents";

  ALTER TYPE "public"."enum_pages_blocks_documents_spacing_top" RENAME TO "enum_pages_blocks_pdf_downloads_spacing_top";
  ALTER TYPE "public"."enum_pages_blocks_documents_spacing_bottom" RENAME TO "enum_pages_blocks_pdf_downloads_spacing_bottom";
  ALTER TYPE "public"."enum__pages_v_blocks_documents_spacing_top" RENAME TO "enum__pages_v_blocks_pdf_downloads_spacing_top";
  ALTER TYPE "public"."enum__pages_v_blocks_documents_spacing_bottom" RENAME TO "enum__pages_v_blocks_pdf_downloads_spacing_bottom";

  ALTER TABLE "pages_blocks_pdf_downloads" RENAME CONSTRAINT "pages_blocks_documents_pkey" TO "pages_blocks_pdf_downloads_pkey";
  ALTER TABLE "pages_blocks_pdf_downloads" RENAME CONSTRAINT "pages_blocks_documents_parent_id_fk" TO "pages_blocks_pdf_downloads_parent_id_fk";
  ALTER TABLE "pages_blocks_pdf_downloads_documents" RENAME CONSTRAINT "pages_blocks_documents_documents_pkey" TO "pages_blocks_pdf_downloads_documents_pkey";
  ALTER TABLE "pages_blocks_pdf_downloads_documents" RENAME CONSTRAINT "pages_blocks_documents_documents_file_id_media_id_fk" TO "pages_blocks_pdf_downloads_documents_file_id_media_id_fk";
  ALTER TABLE "pages_blocks_pdf_downloads_documents" RENAME CONSTRAINT "pages_blocks_documents_documents_parent_id_fk" TO "pages_blocks_pdf_downloads_documents_parent_id_fk";
  ALTER TABLE "_pages_v_blocks_pdf_downloads" RENAME CONSTRAINT "_pages_v_blocks_documents_pkey" TO "_pages_v_blocks_pdf_downloads_pkey";
  ALTER TABLE "_pages_v_blocks_pdf_downloads" RENAME CONSTRAINT "_pages_v_blocks_documents_parent_id_fk" TO "_pages_v_blocks_pdf_downloads_parent_id_fk";
  ALTER TABLE "_pages_v_blocks_pdf_downloads_documents" RENAME CONSTRAINT "_pages_v_blocks_documents_documents_pkey" TO "_pages_v_blocks_pdf_downloads_documents_pkey";
  ALTER TABLE "_pages_v_blocks_pdf_downloads_documents" RENAME CONSTRAINT "_pages_v_blocks_documents_documents_file_id_media_id_fk" TO "_pages_v_blocks_pdf_downloads_documents_file_id_media_id_fk";
  ALTER TABLE "_pages_v_blocks_pdf_downloads_documents" RENAME CONSTRAINT "_pages_v_blocks_documents_documents_parent_id_fk" TO "_pages_v_blocks_pdf_downloads_documents_parent_id_fk";

  ALTER INDEX "pages_blocks_documents_order_idx" RENAME TO "pages_blocks_pdf_downloads_order_idx";
  ALTER INDEX "pages_blocks_documents_parent_id_idx" RENAME TO "pages_blocks_pdf_downloads_parent_id_idx";
  ALTER INDEX "pages_blocks_documents_path_idx" RENAME TO "pages_blocks_pdf_downloads_path_idx";
  ALTER INDEX "pages_blocks_documents_locale_idx" RENAME TO "pages_blocks_pdf_downloads_locale_idx";
  ALTER INDEX "pages_blocks_documents_documents_order_idx" RENAME TO "pages_blocks_pdf_downloads_documents_order_idx";
  ALTER INDEX "pages_blocks_documents_documents_parent_id_idx" RENAME TO "pages_blocks_pdf_downloads_documents_parent_id_idx";
  ALTER INDEX "pages_blocks_documents_documents_locale_idx" RENAME TO "pages_blocks_pdf_downloads_documents_locale_idx";
  ALTER INDEX "pages_blocks_documents_documents_file_idx" RENAME TO "pages_blocks_pdf_downloads_documents_file_idx";
  ALTER INDEX "_pages_v_blocks_documents_order_idx" RENAME TO "_pages_v_blocks_pdf_downloads_order_idx";
  ALTER INDEX "_pages_v_blocks_documents_parent_id_idx" RENAME TO "_pages_v_blocks_pdf_downloads_parent_id_idx";
  ALTER INDEX "_pages_v_blocks_documents_path_idx" RENAME TO "_pages_v_blocks_pdf_downloads_path_idx";
  ALTER INDEX "_pages_v_blocks_documents_locale_idx" RENAME TO "_pages_v_blocks_pdf_downloads_locale_idx";
  ALTER INDEX "_pages_v_blocks_documents_documents_order_idx" RENAME TO "_pages_v_blocks_pdf_downloads_documents_order_idx";
  ALTER INDEX "_pages_v_blocks_documents_documents_parent_id_idx" RENAME TO "_pages_v_blocks_pdf_downloads_documents_parent_id_idx";
  ALTER INDEX "_pages_v_blocks_documents_documents_locale_idx" RENAME TO "_pages_v_blocks_pdf_downloads_documents_locale_idx";
  ALTER INDEX "_pages_v_blocks_documents_documents_file_idx" RENAME TO "_pages_v_blocks_pdf_downloads_documents_file_idx";

  ALTER SEQUENCE "_pages_v_blocks_documents_id_seq" RENAME TO "_pages_v_blocks_pdf_downloads_id_seq";
  ALTER SEQUENCE "_pages_v_blocks_documents_documents_id_seq" RENAME TO "_pages_v_blocks_pdf_downloads_documents_id_seq";`);
}
