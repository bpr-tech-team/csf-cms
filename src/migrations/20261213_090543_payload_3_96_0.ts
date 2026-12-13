import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_homepage_hero_quick_links" DROP CONSTRAINT "pages_blocks_homepage_hero_quick_links_icon_image_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_computer_audience_items_highlighted_texts" DROP CONSTRAINT "pages_blocks_computer_audience_items_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "pages_blocks_computer_product_catalog_highlighted_texts" DROP CONSTRAINT "pages_blocks_computer_product_catalog_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "pages_blocks_technology_spotlight_highlighted_texts" DROP CONSTRAINT "pages_blocks_technology_spotlight_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "pages_blocks_technology_spotlight" DROP CONSTRAINT "pages_blocks_technology_spotlight_supporting_media_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_homepage_hero_intro_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_homepage_hero_intro_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "_pages_v_blocks_homepage_hero_quick_links" DROP CONSTRAINT "_pages_v_blocks_homepage_hero_quick_links_icon_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_computer_audience_items_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_computer_audience_items_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "_pages_v_blocks_computer_product_catalog_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_computer_product_catalog_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "_pages_v_blocks_media_feature_grid_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_media_feature_grid_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "_pages_v_blocks_technology_spotlight_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_technology_spotlight_highlighted_texts_parent_id_fk";
  
  ALTER TABLE "_pages_v_blocks_technology_spotlight" DROP CONSTRAINT "_pages_v_blocks_technology_spotlight_supporting_media_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_editorial_columns_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_editorial_columns_highlighted_texts_parent_id_fk";
  
  DROP INDEX "pages_blocks_homepage_hero_intro_highlighted_texts_parent_id_idx";
  DROP INDEX "pages_blocks_computer_audience_items_highlighted_texts_order_idx";
  DROP INDEX "pages_blocks_computer_audience_items_highlighted_texts_parent_id_idx";
  DROP INDEX "pages_blocks_computer_audience_items_highlighted_texts_locale_idx";
  DROP INDEX "pages_blocks_computer_product_catalog_highlighted_texts_order_idx";
  DROP INDEX "pages_blocks_computer_product_catalog_highlighted_texts_parent_id_idx";
  DROP INDEX "pages_blocks_computer_product_catalog_highlighted_texts_locale_idx";
  DROP INDEX "pages_blocks_technology_spotlight_highlighted_texts_parent_id_idx";
  DROP INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_texts_parent_id_idx";
  DROP INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_texts_locale_idx";
  DROP INDEX "_pages_v_blocks_company_timeline_highlighted_texts_parent_id_idx";
  DROP INDEX "_pages_v_blocks_computer_audience_items_highlighted_texts_order_idx";
  DROP INDEX "_pages_v_blocks_computer_audience_items_highlighted_texts_parent_id_idx";
  DROP INDEX "_pages_v_blocks_computer_audience_items_highlighted_texts_locale_idx";
  DROP INDEX "_pages_v_blocks_computer_product_catalog_highlighted_texts_order_idx";
  DROP INDEX "_pages_v_blocks_computer_product_catalog_highlighted_texts_parent_id_idx";
  DROP INDEX "_pages_v_blocks_computer_product_catalog_highlighted_texts_locale_idx";
  DROP INDEX "_pages_v_blocks_media_feature_grid_highlighted_texts_parent_id_idx";
  DROP INDEX "_pages_v_blocks_technology_spotlight_highlighted_texts_order_idx";
  DROP INDEX "_pages_v_blocks_technology_spotlight_highlighted_texts_parent_id_idx";
  DROP INDEX "_pages_v_blocks_technology_spotlight_highlighted_texts_locale_idx";
  DROP INDEX "_pages_v_blocks_editorial_columns_highlighted_texts_parent_id_idx";
  ALTER TABLE "pages_blocks_homepage_hero_quick_links" ADD CONSTRAINT "pages_blocks_homepage_hero_quick_links_icon_image_i_c0361e59_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_computer_audience_items_highlighted_texts" ADD CONSTRAINT "pages_blocks_computer_audience_items_highlighted_te_0d66d6ba_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_computer_audience_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_computer_product_catalog_highlighted_texts" ADD CONSTRAINT "pages_blocks_computer_product_catalog_highlighted_t_f2708c3e_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_computer_product_catalog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_technology_spotlight_highlighted_texts" ADD CONSTRAINT "pages_blocks_technology_spotlight_highlighted_texts_4cc89926_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_technology_spotlight"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_technology_spotlight" ADD CONSTRAINT "pages_blocks_technology_spotlight_supporting_media__5a81b00a_fk" FOREIGN KEY ("supporting_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_homepage_hero_intro_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_homepage_hero_intro_highlighted_tex_86dbf82b_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_homepage_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_homepage_hero_quick_links" ADD CONSTRAINT "_pages_v_blocks_homepage_hero_quick_links_icon_imag_f3ce7c75_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_computer_audience_items_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_computer_audience_items_highlighted_72697c5e_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_computer_audience_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_computer_product_catalog_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_computer_product_catalog_highlighte_e7e624ca_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_computer_product_catalog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_feature_grid_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_media_feature_grid_highlighted_text_56c7ac07_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_media_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_technology_spotlight_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_technology_spotlight_highlighted_te_6feb0732_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_technology_spotlight"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_technology_spotlight" ADD CONSTRAINT "_pages_v_blocks_technology_spotlight_supporting_med_14ad5846_fk" FOREIGN KEY ("supporting_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_editorial_columns_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_editorial_columns_highlighted_texts_e2fe4504_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_editorial_columns"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_homepage_hero_intro_highlighted_texts_24c560cb_idx" ON "pages_blocks_homepage_hero_intro_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_computer_audience_items_highlighted_t_05726f44_idx" ON "pages_blocks_computer_audience_items_highlighted_texts" USING btree ("_order");
  CREATE INDEX "pages_blocks_computer_audience_items_highlighted_t_4d9ae1b4_idx" ON "pages_blocks_computer_audience_items_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_computer_audience_items_highlighted_t_4868717a_idx" ON "pages_blocks_computer_audience_items_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "pages_blocks_computer_product_catalog_highlighted__117873d0_idx" ON "pages_blocks_computer_product_catalog_highlighted_texts" USING btree ("_order");
  CREATE INDEX "pages_blocks_computer_product_catalog_highlighted__e75c8070_idx" ON "pages_blocks_computer_product_catalog_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_computer_product_catalog_highlighted__73f4d076_idx" ON "pages_blocks_computer_product_catalog_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "pages_blocks_technology_spotlight_highlighted_text_07c86378_idx" ON "pages_blocks_technology_spotlight_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "pages_branch_info_opening_hours_locales_parent_id_idx" ON "pages_branch_info_opening_hours_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_te_ebcf9a8f_idx" ON "_pages_v_blocks_homepage_hero_intro_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_te_82c583ab_idx" ON "_pages_v_blocks_homepage_hero_intro_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_company_timeline_highlighted_texts_7a6ba692_idx" ON "_pages_v_blocks_company_timeline_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_computer_audience_items_highlighte_dda92a30_idx" ON "_pages_v_blocks_computer_audience_items_highlighted_texts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_computer_audience_items_highlighte_39c3b510_idx" ON "_pages_v_blocks_computer_audience_items_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_computer_audience_items_highlighte_6dab9a56_idx" ON "_pages_v_blocks_computer_audience_items_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_computer_product_catalog_highlight_29632394_idx" ON "_pages_v_blocks_computer_product_catalog_highlighted_texts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_computer_product_catalog_highlight_3225fa44_idx" ON "_pages_v_blocks_computer_product_catalog_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_computer_product_catalog_highlight_89cf996a_idx" ON "_pages_v_blocks_computer_product_catalog_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_media_feature_grid_highlighted_tex_bdc01e13_idx" ON "_pages_v_blocks_media_feature_grid_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_technology_spotlight_highlighted_t_f851fe3c_idx" ON "_pages_v_blocks_technology_spotlight_highlighted_texts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_technology_spotlight_highlighted_t_1c32206c_idx" ON "_pages_v_blocks_technology_spotlight_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_technology_spotlight_highlighted_t_bfb28002_idx" ON "_pages_v_blocks_technology_spotlight_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_editorial_columns_highlighted_text_27a893aa_idx" ON "_pages_v_blocks_editorial_columns_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_branch_info_opening_hours_locales_paren_idx" ON "_pages_v_version_branch_info_opening_hours_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "headers_locales_parent_id_idx" ON "headers_locales" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_brand_locales_parent_id_idx" ON "footers_blocks_footer_brand_locales" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_contacts_items_locales_parent_id_idx" ON "footers_blocks_footer_contacts_items_locales" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_text_locales_parent_id_idx" ON "footers_blocks_footer_text_locales" USING btree ("_parent_id");
  CREATE INDEX "footers_blocks_footer_links_links_locales_parent_id_idx" ON "footers_blocks_footer_links_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footers_layout_locales_parent_id_idx" ON "footers_layout_locales" USING btree ("_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_locales_parent_id_idx" ON "forms_blocks_checkbox_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_country_locales_parent_id_idx" ON "forms_blocks_country_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_locales_parent_id_idx" ON "forms_blocks_email_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_locales_parent_id_idx" ON "forms_blocks_message_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_locales_parent_id_idx" ON "forms_blocks_number_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_options_locales_parent_id_idx" ON "forms_blocks_select_options_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_locales_parent_id_idx" ON "forms_blocks_select_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_state_locales_parent_id_idx" ON "forms_blocks_state_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_locales_parent_id_idx" ON "forms_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_locales_parent_id_idx" ON "forms_blocks_textarea_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_emails_locales_parent_id_idx" ON "forms_emails_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_locales_parent_id_idx" ON "forms_locales" USING btree ("_parent_id");
  CREATE INDEX "cookie_consent_locales_parent_id_idx" ON "cookie_consent_locales" USING btree ("_parent_id");`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
    await db.execute(sql`
   ALTER TABLE "pages_blocks_homepage_hero_quick_links" DROP CONSTRAINT "pages_blocks_homepage_hero_quick_links_icon_image_i_c0361e59_fk";
  
  ALTER TABLE "pages_blocks_computer_audience_items_highlighted_texts" DROP CONSTRAINT "pages_blocks_computer_audience_items_highlighted_te_0d66d6ba_fk";
  
  ALTER TABLE "pages_blocks_computer_product_catalog_highlighted_texts" DROP CONSTRAINT "pages_blocks_computer_product_catalog_highlighted_t_f2708c3e_fk";
  
  ALTER TABLE "pages_blocks_technology_spotlight_highlighted_texts" DROP CONSTRAINT "pages_blocks_technology_spotlight_highlighted_texts_4cc89926_fk";
  
  ALTER TABLE "pages_blocks_technology_spotlight" DROP CONSTRAINT "pages_blocks_technology_spotlight_supporting_media__5a81b00a_fk";
  
  ALTER TABLE "_pages_v_blocks_homepage_hero_intro_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_homepage_hero_intro_highlighted_tex_86dbf82b_fk";
  
  ALTER TABLE "_pages_v_blocks_homepage_hero_quick_links" DROP CONSTRAINT "_pages_v_blocks_homepage_hero_quick_links_icon_imag_f3ce7c75_fk";
  
  ALTER TABLE "_pages_v_blocks_computer_audience_items_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_computer_audience_items_highlighted_72697c5e_fk";
  
  ALTER TABLE "_pages_v_blocks_computer_product_catalog_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_computer_product_catalog_highlighte_e7e624ca_fk";
  
  ALTER TABLE "_pages_v_blocks_media_feature_grid_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_media_feature_grid_highlighted_text_56c7ac07_fk";
  
  ALTER TABLE "_pages_v_blocks_technology_spotlight_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_technology_spotlight_highlighted_te_6feb0732_fk";
  
  ALTER TABLE "_pages_v_blocks_technology_spotlight" DROP CONSTRAINT "_pages_v_blocks_technology_spotlight_supporting_med_14ad5846_fk";
  
  ALTER TABLE "_pages_v_blocks_editorial_columns_highlighted_texts" DROP CONSTRAINT "_pages_v_blocks_editorial_columns_highlighted_texts_e2fe4504_fk";
  
  DROP INDEX "pages_blocks_homepage_hero_intro_highlighted_texts_24c560cb_idx";
  DROP INDEX "pages_blocks_computer_audience_items_highlighted_t_05726f44_idx";
  DROP INDEX "pages_blocks_computer_audience_items_highlighted_t_4d9ae1b4_idx";
  DROP INDEX "pages_blocks_computer_audience_items_highlighted_t_4868717a_idx";
  DROP INDEX "pages_blocks_computer_product_catalog_highlighted__117873d0_idx";
  DROP INDEX "pages_blocks_computer_product_catalog_highlighted__e75c8070_idx";
  DROP INDEX "pages_blocks_computer_product_catalog_highlighted__73f4d076_idx";
  DROP INDEX "pages_blocks_technology_spotlight_highlighted_text_07c86378_idx";
  DROP INDEX "pages_branch_info_opening_hours_locales_parent_id_idx";
  DROP INDEX "pages_locales_parent_id_idx";
  DROP INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_te_ebcf9a8f_idx";
  DROP INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_te_82c583ab_idx";
  DROP INDEX "_pages_v_blocks_company_timeline_highlighted_texts_7a6ba692_idx";
  DROP INDEX "_pages_v_blocks_computer_audience_items_highlighte_dda92a30_idx";
  DROP INDEX "_pages_v_blocks_computer_audience_items_highlighte_39c3b510_idx";
  DROP INDEX "_pages_v_blocks_computer_audience_items_highlighte_6dab9a56_idx";
  DROP INDEX "_pages_v_blocks_computer_product_catalog_highlight_29632394_idx";
  DROP INDEX "_pages_v_blocks_computer_product_catalog_highlight_3225fa44_idx";
  DROP INDEX "_pages_v_blocks_computer_product_catalog_highlight_89cf996a_idx";
  DROP INDEX "_pages_v_blocks_media_feature_grid_highlighted_tex_bdc01e13_idx";
  DROP INDEX "_pages_v_blocks_technology_spotlight_highlighted_t_f851fe3c_idx";
  DROP INDEX "_pages_v_blocks_technology_spotlight_highlighted_t_1c32206c_idx";
  DROP INDEX "_pages_v_blocks_technology_spotlight_highlighted_t_bfb28002_idx";
  DROP INDEX "_pages_v_blocks_editorial_columns_highlighted_text_27a893aa_idx";
  DROP INDEX "_pages_v_version_branch_info_opening_hours_locales_paren_idx";
  DROP INDEX "_pages_v_locales_parent_id_idx";
  DROP INDEX "headers_locales_parent_id_idx";
  DROP INDEX "footers_blocks_footer_brand_locales_parent_id_idx";
  DROP INDEX "footers_blocks_footer_contacts_items_locales_parent_id_idx";
  DROP INDEX "footers_blocks_footer_text_locales_parent_id_idx";
  DROP INDEX "footers_blocks_footer_links_links_locales_parent_id_idx";
  DROP INDEX "footers_layout_locales_parent_id_idx";
  DROP INDEX "media_locales_parent_id_idx";
  DROP INDEX "forms_blocks_checkbox_locales_parent_id_idx";
  DROP INDEX "forms_blocks_country_locales_parent_id_idx";
  DROP INDEX "forms_blocks_email_locales_parent_id_idx";
  DROP INDEX "forms_blocks_message_locales_parent_id_idx";
  DROP INDEX "forms_blocks_number_locales_parent_id_idx";
  DROP INDEX "forms_blocks_select_options_locales_parent_id_idx";
  DROP INDEX "forms_blocks_select_locales_parent_id_idx";
  DROP INDEX "forms_blocks_state_locales_parent_id_idx";
  DROP INDEX "forms_blocks_text_locales_parent_id_idx";
  DROP INDEX "forms_blocks_textarea_locales_parent_id_idx";
  DROP INDEX "forms_emails_locales_parent_id_idx";
  DROP INDEX "forms_locales_parent_id_idx";
  DROP INDEX "cookie_consent_locales_parent_id_idx";
  ALTER TABLE "pages_blocks_homepage_hero_quick_links" ADD CONSTRAINT "pages_blocks_homepage_hero_quick_links_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_computer_audience_items_highlighted_texts" ADD CONSTRAINT "pages_blocks_computer_audience_items_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_computer_audience_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_computer_product_catalog_highlighted_texts" ADD CONSTRAINT "pages_blocks_computer_product_catalog_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_computer_product_catalog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_technology_spotlight_highlighted_texts" ADD CONSTRAINT "pages_blocks_technology_spotlight_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_technology_spotlight"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_technology_spotlight" ADD CONSTRAINT "pages_blocks_technology_spotlight_supporting_media_id_media_id_fk" FOREIGN KEY ("supporting_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_homepage_hero_intro_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_homepage_hero_intro_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_homepage_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_homepage_hero_quick_links" ADD CONSTRAINT "_pages_v_blocks_homepage_hero_quick_links_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_computer_audience_items_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_computer_audience_items_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_computer_audience_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_computer_product_catalog_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_computer_product_catalog_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_computer_product_catalog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_feature_grid_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_media_feature_grid_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_media_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_technology_spotlight_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_technology_spotlight_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_technology_spotlight"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_technology_spotlight" ADD CONSTRAINT "_pages_v_blocks_technology_spotlight_supporting_media_id_media_id_fk" FOREIGN KEY ("supporting_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_editorial_columns_highlighted_texts" ADD CONSTRAINT "_pages_v_blocks_editorial_columns_highlighted_texts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_editorial_columns"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_homepage_hero_intro_highlighted_texts_parent_id_idx" ON "pages_blocks_homepage_hero_intro_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_computer_audience_items_highlighted_texts_order_idx" ON "pages_blocks_computer_audience_items_highlighted_texts" USING btree ("_order");
  CREATE INDEX "pages_blocks_computer_audience_items_highlighted_texts_parent_id_idx" ON "pages_blocks_computer_audience_items_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_computer_audience_items_highlighted_texts_locale_idx" ON "pages_blocks_computer_audience_items_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "pages_blocks_computer_product_catalog_highlighted_texts_order_idx" ON "pages_blocks_computer_product_catalog_highlighted_texts" USING btree ("_order");
  CREATE INDEX "pages_blocks_computer_product_catalog_highlighted_texts_parent_id_idx" ON "pages_blocks_computer_product_catalog_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_computer_product_catalog_highlighted_texts_locale_idx" ON "pages_blocks_computer_product_catalog_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "pages_blocks_technology_spotlight_highlighted_texts_parent_id_idx" ON "pages_blocks_technology_spotlight_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_texts_parent_id_idx" ON "_pages_v_blocks_homepage_hero_intro_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_homepage_hero_intro_highlighted_texts_locale_idx" ON "_pages_v_blocks_homepage_hero_intro_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_company_timeline_highlighted_texts_parent_id_idx" ON "_pages_v_blocks_company_timeline_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_computer_audience_items_highlighted_texts_order_idx" ON "_pages_v_blocks_computer_audience_items_highlighted_texts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_computer_audience_items_highlighted_texts_parent_id_idx" ON "_pages_v_blocks_computer_audience_items_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_computer_audience_items_highlighted_texts_locale_idx" ON "_pages_v_blocks_computer_audience_items_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_computer_product_catalog_highlighted_texts_order_idx" ON "_pages_v_blocks_computer_product_catalog_highlighted_texts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_computer_product_catalog_highlighted_texts_parent_id_idx" ON "_pages_v_blocks_computer_product_catalog_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_computer_product_catalog_highlighted_texts_locale_idx" ON "_pages_v_blocks_computer_product_catalog_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_media_feature_grid_highlighted_texts_parent_id_idx" ON "_pages_v_blocks_media_feature_grid_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_technology_spotlight_highlighted_texts_order_idx" ON "_pages_v_blocks_technology_spotlight_highlighted_texts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_technology_spotlight_highlighted_texts_parent_id_idx" ON "_pages_v_blocks_technology_spotlight_highlighted_texts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_technology_spotlight_highlighted_texts_locale_idx" ON "_pages_v_blocks_technology_spotlight_highlighted_texts" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_editorial_columns_highlighted_texts_parent_id_idx" ON "_pages_v_blocks_editorial_columns_highlighted_texts" USING btree ("_parent_id");`);
}
