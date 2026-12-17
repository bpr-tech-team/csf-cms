import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_logo_marquee" ADD COLUMN "static_row" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_logo_marquee" ADD COLUMN "static_row" boolean DEFAULT false;`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_logo_marquee" DROP COLUMN "static_row";
  ALTER TABLE "_pages_v_blocks_logo_marquee" DROP COLUMN "static_row";`);
}
