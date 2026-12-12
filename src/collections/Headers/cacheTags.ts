import type { Header } from "@/payload-types";

/** Shared by every cached header; expired when linked pages change URL. */
export const HEADERS_CACHE_TAG = "headers";

export const headerCacheTag = (id: Header["id"]) => `header_${id}`;
