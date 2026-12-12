import { defaultLocale } from "@/i18n/config";
import { getCachedGlobal } from "@/utilities/getGlobals";

// Bump when fields are added: entries cached before a deployment would lack
// them until Site settings are saved again (v2 added `systemHeader`).
const SITE_SETTINGS_CACHE_VERSION = "v2";

/** Site settings shared by all system routes; tagged `global_site-settings`. */
export const getCachedSiteSettings = () =>
    getCachedGlobal(
        "site-settings",
        0,
        defaultLocale,
        SITE_SETTINGS_CACHE_VERSION,
    )();
