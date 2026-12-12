import type { Footer } from "@/payload-types";

/** Shared by every cached footer; expired when linked pages change URL. */
export const FOOTERS_CACHE_TAG = "footers";

export const footerCacheTag = (id: Footer["id"]) => `footer_${id}`;
