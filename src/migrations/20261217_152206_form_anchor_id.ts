import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_form_block" ADD COLUMN "anchor_id" varchar;
  ALTER TABLE "_pages_v_blocks_form_block" ADD COLUMN "anchor_id" varchar;`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_form_block" DROP COLUMN "anchor_id";
  ALTER TABLE "_pages_v_blocks_form_block" DROP COLUMN "anchor_id";`);
}
