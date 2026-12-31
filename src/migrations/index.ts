import * as migration_20260908_222040_initial from "./20260908_222040_initial";
import * as migration_20260914_094542_hero_background from "./20260914_094542_hero_background";
import * as migration_20260914_133628_form_employee from "./20260914_133628_form_employee";
import * as migration_20260920_135809_contact_and_branch_blocks from "./20260920_135809_contact_and_branch_blocks";
import * as migration_20260921_082638_unified_hero from "./20260921_082638_unified_hero";
import * as migration_20260922_103148_remove_legacy_cta from "./20260922_103148_remove_legacy_cta";
import * as migration_20260922_110836_remove_content_media_archive from "./20260922_110836_remove_content_media_archive";
import * as migration_20260922_144732_flexible_content from "./20260922_144732_flexible_content";
import * as migration_20260922_154825_flexible_content_theme from "./20260922_154825_flexible_content_theme";
import * as migration_20260922_160319_flexible_content_mobile from "./20260922_160319_flexible_content_mobile";
import * as migration_20260924_145734_vercel_blob from "./20260924_145734_vercel_blob";
import * as migration_20260924_163153_content_icons from "./20260924_163153_content_icons";
import * as migration_20260924_172116_header_navigation from "./20260924_172116_header_navigation";
import * as migration_20260925_064813_client_service from "./20260925_064813_client_service";
import * as migration_20260925_090044_remove_search from "./20260925_090044_remove_search";
import * as migration_20260925_110000_enable_unaccent from "./20260925_110000_enable_unaccent";
import * as migration_20260925_120000_payload_3_90_2 from "./20260925_120000_payload_3_90_2";
import * as migration_20260928_103729_merge_computer_blocks from "./20260928_103729_merge_computer_blocks";
import * as migration_20260928_125607_section_dividers from "./20260928_125607_section_dividers";
import * as migration_20261001_085725_metrics_decimal_display from "./20261001_085725_metrics_decimal_display";
import * as migration_20261002_064047_block_spacing from "./20261002_064047_block_spacing";
import * as migration_20261002_093715_gallery from "./20261002_093715_gallery";
import * as migration_20261015_164458_content_heading_icons from "./20261015_164458_content_heading_icons";
import * as migration_20261015_185846_flexible_footer from "./20261015_185846_flexible_footer";
import * as migration_20261015_191306_shared_contact_details from "./20261015_191306_shared_contact_details";
import * as migration_20261015_194748_footer_branches_map from "./20261015_194748_footer_branches_map";
import * as migration_20261015_230402_pages_post_type_remove_legacy_collections from "./20261015_230402_pages_post_type_remove_legacy_collections";
import * as migration_20261016_123611_posts_grid from "./20261016_123611_posts_grid";
import * as migration_20261022_102111_services_grid_card_links from "./20261022_102111_services_grid_card_links";
import * as migration_20261025_082441_branch_hero_map_position from "./20261025_082441_branch_hero_map_position";
import * as migration_20261025_090452_canonical_branch_map from "./20261025_090452_canonical_branch_map";
import * as migration_20261025_094728_branch_images from "./20261025_094728_branch_images";
import * as migration_20261025_100759_gallery_controls from "./20261025_100759_gallery_controls";
import * as migration_20261026_072055_process_steps_auto from "./20261026_072055_process_steps_auto";
import * as migration_20261026_144752_header_customer_zone_menu from "./20261026_144752_header_customer_zone_menu";
import * as migration_20261127_133245_pdf_downloads from "./20261127_133245_pdf_downloads";
import * as migration_20261127_190026_form_large_text from "./20261127_190026_form_large_text";
import * as migration_20261127_213801_centered_cta_theme from "./20261127_213801_centered_cta_theme";
import * as migration_20261128_074638_redirect_http_status from "./20261128_074638_redirect_http_status";
import * as migration_20261203_062658_client_service from "./20261203_062658_client_service";
import * as migration_20261203_073840_service_customer_login_index from "./20261203_073840_service_customer_login_index";
import * as migration_20261209_111124_form_checkbox_rich_label from "./20261209_111124_form_checkbox_rich_label";
import * as migration_20261211_021506_documents_block from "./20261211_021506_documents_block";
import * as migration_20261211_035151_cookie_consent from "./20261211_035151_cookie_consent";
import * as migration_20261211_042908_cookie_consent_maps_videos from "./20261211_042908_cookie_consent_maps_videos";
import * as migration_20261212_100404_separate_footers from "./20261212_100404_separate_footers";
import * as migration_20261212_105818_separate_headers from "./20261212_105818_separate_headers";
import * as migration_20261212_180052_footer_contact_link from "./20261212_180052_footer_contact_link";
import * as migration_20261213_083551_customer_session_version from "./20261213_083551_customer_session_version";
import * as migration_20261213_090543_payload_3_96_0 from "./20261213_090543_payload_3_96_0";
import * as migration_20261213_114839_disable_media_folders from "./20261213_114839_disable_media_folders";
import * as migration_20261217_152206_form_anchor_id from "./20261217_152206_form_anchor_id";
import * as migration_20261217_152954_logo_marquee_static_row from "./20261217_152954_logo_marquee_static_row";
import * as migration_20261231_085444_split_content_intro from "./20261231_085444_split_content_intro";

export const migrations = [
    {
        up: migration_20260908_222040_initial.up,
        down: migration_20260908_222040_initial.down,
        name: "20260908_222040_initial",
    },
    {
        up: migration_20260914_094542_hero_background.up,
        down: migration_20260914_094542_hero_background.down,
        name: "20260914_094542_hero_background",
    },
    {
        up: migration_20260914_133628_form_employee.up,
        down: migration_20260914_133628_form_employee.down,
        name: "20260914_133628_form_employee",
    },
    {
        up: migration_20260920_135809_contact_and_branch_blocks.up,
        down: migration_20260920_135809_contact_and_branch_blocks.down,
        name: "20260920_135809_contact_and_branch_blocks",
    },
    {
        up: migration_20260921_082638_unified_hero.up,
        down: migration_20260921_082638_unified_hero.down,
        name: "20260921_082638_unified_hero",
    },
    {
        up: migration_20260922_103148_remove_legacy_cta.up,
        down: migration_20260922_103148_remove_legacy_cta.down,
        name: "20260922_103148_remove_legacy_cta",
    },
    {
        up: migration_20260922_110836_remove_content_media_archive.up,
        down: migration_20260922_110836_remove_content_media_archive.down,
        name: "20260922_110836_remove_content_media_archive",
    },
    {
        up: migration_20260922_144732_flexible_content.up,
        down: migration_20260922_144732_flexible_content.down,
        name: "20260922_144732_flexible_content",
    },
    {
        up: migration_20260922_154825_flexible_content_theme.up,
        down: migration_20260922_154825_flexible_content_theme.down,
        name: "20260922_154825_flexible_content_theme",
    },
    {
        up: migration_20260922_160319_flexible_content_mobile.up,
        down: migration_20260922_160319_flexible_content_mobile.down,
        name: "20260922_160319_flexible_content_mobile",
    },
    {
        up: migration_20260924_145734_vercel_blob.up,
        down: migration_20260924_145734_vercel_blob.down,
        name: "20260924_145734_vercel_blob",
    },
    {
        up: migration_20260924_163153_content_icons.up,
        down: migration_20260924_163153_content_icons.down,
        name: "20260924_163153_content_icons",
    },
    {
        up: migration_20260924_172116_header_navigation.up,
        down: migration_20260924_172116_header_navigation.down,
        name: "20260924_172116_header_navigation",
    },
    {
        up: migration_20260925_064813_client_service.up,
        down: migration_20260925_064813_client_service.down,
        name: "20260925_064813_client_service",
    },
    {
        up: migration_20260925_090044_remove_search.up,
        down: migration_20260925_090044_remove_search.down,
        name: "20260925_090044_remove_search",
    },
    {
        up: migration_20260925_110000_enable_unaccent.up,
        down: migration_20260925_110000_enable_unaccent.down,
        name: "20260925_110000_enable_unaccent",
    },
    {
        up: migration_20260925_120000_payload_3_90_2.up,
        down: migration_20260925_120000_payload_3_90_2.down,
        name: "20260925_120000_payload_3_90_2",
    },
    {
        up: migration_20260928_103729_merge_computer_blocks.up,
        down: migration_20260928_103729_merge_computer_blocks.down,
        name: "20260928_103729_merge_computer_blocks",
    },
    {
        up: migration_20260928_125607_section_dividers.up,
        down: migration_20260928_125607_section_dividers.down,
        name: "20260928_125607_section_dividers",
    },
    {
        up: migration_20261001_085725_metrics_decimal_display.up,
        down: migration_20261001_085725_metrics_decimal_display.down,
        name: "20261001_085725_metrics_decimal_display",
    },
    {
        up: migration_20261002_064047_block_spacing.up,
        down: migration_20261002_064047_block_spacing.down,
        name: "20261002_064047_block_spacing",
    },
    {
        up: migration_20261002_093715_gallery.up,
        down: migration_20261002_093715_gallery.down,
        name: "20261002_093715_gallery",
    },
    {
        up: migration_20261015_164458_content_heading_icons.up,
        down: migration_20261015_164458_content_heading_icons.down,
        name: "20261015_164458_content_heading_icons",
    },
    {
        up: migration_20261015_185846_flexible_footer.up,
        down: migration_20261015_185846_flexible_footer.down,
        name: "20261015_185846_flexible_footer",
    },
    {
        up: migration_20261015_191306_shared_contact_details.up,
        down: migration_20261015_191306_shared_contact_details.down,
        name: "20261015_191306_shared_contact_details",
    },
    {
        up: migration_20261015_194748_footer_branches_map.up,
        down: migration_20261015_194748_footer_branches_map.down,
        name: "20261015_194748_footer_branches_map",
    },
    {
        up: migration_20261015_230402_pages_post_type_remove_legacy_collections.up,
        down: migration_20261015_230402_pages_post_type_remove_legacy_collections.down,
        name: "20261015_230402_pages_post_type_remove_legacy_collections",
    },
    {
        up: migration_20261016_123611_posts_grid.up,
        down: migration_20261016_123611_posts_grid.down,
        name: "20261016_123611_posts_grid",
    },
    {
        up: migration_20261022_102111_services_grid_card_links.up,
        down: migration_20261022_102111_services_grid_card_links.down,
        name: "20261022_102111_services_grid_card_links",
    },
    {
        up: migration_20261025_082441_branch_hero_map_position.up,
        down: migration_20261025_082441_branch_hero_map_position.down,
        name: "20261025_082441_branch_hero_map_position",
    },
    {
        up: migration_20261025_090452_canonical_branch_map.up,
        down: migration_20261025_090452_canonical_branch_map.down,
        name: "20261025_090452_canonical_branch_map",
    },
    {
        up: migration_20261025_094728_branch_images.up,
        down: migration_20261025_094728_branch_images.down,
        name: "20261025_094728_branch_images",
    },
    {
        up: migration_20261025_100759_gallery_controls.up,
        down: migration_20261025_100759_gallery_controls.down,
        name: "20261025_100759_gallery_controls",
    },
    {
        up: migration_20261026_072055_process_steps_auto.up,
        down: migration_20261026_072055_process_steps_auto.down,
        name: "20261026_072055_process_steps_auto",
    },
    {
        up: migration_20261026_144752_header_customer_zone_menu.up,
        down: migration_20261026_144752_header_customer_zone_menu.down,
        name: "20261026_144752_header_customer_zone_menu",
    },
    {
        up: migration_20261127_133245_pdf_downloads.up,
        down: migration_20261127_133245_pdf_downloads.down,
        name: "20261127_133245_pdf_downloads",
    },
    {
        up: migration_20261127_190026_form_large_text.up,
        down: migration_20261127_190026_form_large_text.down,
        name: "20261127_190026_form_large_text",
    },
    {
        up: migration_20261127_213801_centered_cta_theme.up,
        down: migration_20261127_213801_centered_cta_theme.down,
        name: "20261127_213801_centered_cta_theme",
    },
    {
        up: migration_20261128_074638_redirect_http_status.up,
        down: migration_20261128_074638_redirect_http_status.down,
        name: "20261128_074638_redirect_http_status",
    },
    {
        up: migration_20261203_062658_client_service.up,
        down: migration_20261203_062658_client_service.down,
        name: "20261203_062658_client_service",
    },
    {
        up: migration_20261203_073840_service_customer_login_index.up,
        down: migration_20261203_073840_service_customer_login_index.down,
        name: "20261203_073840_service_customer_login_index",
    },
    {
        up: migration_20261209_111124_form_checkbox_rich_label.up,
        down: migration_20261209_111124_form_checkbox_rich_label.down,
        name: "20261209_111124_form_checkbox_rich_label",
    },
    {
        up: migration_20261211_021506_documents_block.up,
        down: migration_20261211_021506_documents_block.down,
        name: "20261211_021506_documents_block",
    },
    {
        up: migration_20261211_035151_cookie_consent.up,
        down: migration_20261211_035151_cookie_consent.down,
        name: "20261211_035151_cookie_consent",
    },
    {
        up: migration_20261211_042908_cookie_consent_maps_videos.up,
        down: migration_20261211_042908_cookie_consent_maps_videos.down,
        name: "20261211_042908_cookie_consent_maps_videos",
    },
    {
        up: migration_20261212_100404_separate_footers.up,
        down: migration_20261212_100404_separate_footers.down,
        name: "20261212_100404_separate_footers",
    },
    {
        up: migration_20261212_105818_separate_headers.up,
        down: migration_20261212_105818_separate_headers.down,
        name: "20261212_105818_separate_headers",
    },
    {
        up: migration_20261212_180052_footer_contact_link.up,
        down: migration_20261212_180052_footer_contact_link.down,
        name: "20261212_180052_footer_contact_link",
    },
    {
        up: migration_20261213_083551_customer_session_version.up,
        down: migration_20261213_083551_customer_session_version.down,
        name: "20261213_083551_customer_session_version",
    },
    {
        up: migration_20261213_090543_payload_3_96_0.up,
        down: migration_20261213_090543_payload_3_96_0.down,
        name: "20261213_090543_payload_3_96_0",
    },
    {
        up: migration_20261213_114839_disable_media_folders.up,
        down: migration_20261213_114839_disable_media_folders.down,
        name: "20261213_114839_disable_media_folders",
    },
    {
        up: migration_20261217_152206_form_anchor_id.up,
        down: migration_20261217_152206_form_anchor_id.down,
        name: "20261217_152206_form_anchor_id",
    },
    {
        up: migration_20261217_152954_logo_marquee_static_row.up,
        down: migration_20261217_152954_logo_marquee_static_row.down,
        name: "20261217_152954_logo_marquee_static_row",
    },
    {
        up: migration_20261231_085444_split_content_intro.up,
        down: migration_20261231_085444_split_content_intro.down,
        name: "20261231_085444_split_content_intro",
    },
];
