import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_split_content" ADD COLUMN "intro" jsonb;
  ALTER TABLE "_pages_v_blocks_split_content" ADD COLUMN "intro" jsonb;`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_split_content" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_split_content" DROP COLUMN "intro";`);
}
