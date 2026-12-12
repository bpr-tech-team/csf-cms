import configPromise from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import type { AppLocale } from "@/i18n/config";
import type { Header } from "@/payload-types";
import { HEADERS_CACHE_TAG, headerCacheTag } from "./cacheTags";

export type HeaderReference = Header["id"] | Header | null | undefined;

export const getHeaderId = (header: HeaderReference): Header["id"] | null =>
    typeof header === "object" ? (header?.id ?? null) : (header ?? null);

/**
 * Returns a header visible to public visitors, or null when it was deleted.
 * Tagged per header so editing one expires only the routes that render it.
 */
export const getCachedHeader = (id: Header["id"], locale: AppLocale) =>
    unstable_cache(
        async (): Promise<Header | null> => {
            const payload = await getPayload({ config: configPromise });

            return payload.findByID({
                collection: "headers",
                id,
                depth: 1,
                disableErrors: true,
                draft: false,
                // The reverse page list is an admin aid, not header content.
                joins: false,
                locale,
                overrideAccess: false,
            });
        },
        ["public-header", String(id), locale, "v1"],
        { tags: [HEADERS_CACHE_TAG, headerCacheTag(id)] },
    )();
