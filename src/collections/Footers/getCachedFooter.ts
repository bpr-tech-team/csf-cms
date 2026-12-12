import configPromise from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import type { AppLocale } from "@/i18n/config";
import type { Footer } from "@/payload-types";
import { FOOTERS_CACHE_TAG, footerCacheTag } from "./cacheTags";

export type FooterReference = Footer["id"] | Footer | null | undefined;

export const getFooterId = (footer: FooterReference): Footer["id"] | null =>
    typeof footer === "object" ? (footer?.id ?? null) : (footer ?? null);

/**
 * Returns a footer visible to public visitors, or null when it was deleted.
 * Tagged per footer so editing one expires only the routes that render it.
 */
export const getCachedFooter = (id: Footer["id"], locale: AppLocale) =>
    unstable_cache(
        async (): Promise<Footer | null> => {
            const payload = await getPayload({ config: configPromise });

            return payload.findByID({
                collection: "footers",
                id,
                depth: 1,
                disableErrors: true,
                draft: false,
                // The reverse page list is an admin aid, not footer content.
                joins: false,
                locale,
                overrideAccess: false,
            });
        },
        ["public-footer", String(id), locale, "v1"],
        { tags: [FOOTERS_CACHE_TAG, footerCacheTag(id)] },
    )();
