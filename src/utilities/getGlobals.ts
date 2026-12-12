import type {
    DataFromGlobalSlug,
    GlobalAfterChangeHook,
    GlobalSlug,
} from "payload";
import { getPayload } from "payload";
import { revalidateTag } from "next/cache";

import type { AppLocale } from "@/i18n/config";
import { defaultLocale } from "@/i18n/config";
import { cacheData } from "./dataCache";

/** Tag of every cached read of a global, in all locales. */
export const globalCacheTag = (slug: GlobalSlug) => `global_${slug}`;

export type CachedGlobal<TSlug extends GlobalSlug> = {
    slug: TSlug;
    tag: string;
    /** The global as public visitors see it. */
    getCached: (locale?: AppLocale) => Promise<DataFromGlobalSlug<TSlug>>;
    /** Expires every cached read of the global; register it on the global. */
    revalidateAfterChange: GlobalAfterChangeHook;
};

/**
 * Describes a global read through the data cache. Readers and the global's
 * revalidation hook share the tag, so no route spells it out by hand.
 */
export const defineCachedGlobal = <TSlug extends GlobalSlug>(
    slug: TSlug,
    { depth }: { depth: number },
): CachedGlobal<TSlug> => {
    const tag = globalCacheTag(slug);

    return {
        slug,
        tag,
        getCached: (locale = defaultLocale) =>
            cacheData(
                async () => {
                    // Loaded lazily: global configs import their definition and
                    // are themselves imported by the Payload config.
                    const { default: config } = await import("@payload-config");
                    const payload = await getPayload({ config });

                    return payload.findGlobal({
                        slug,
                        depth,
                        locale,
                        draft: false,
                        // Navigation must only resolve documents available to
                        // public visitors.
                        overrideAccess: false,
                    });
                },
                ["public-global", slug, String(depth), locale],
                { tags: [tag] },
            )(),
        revalidateAfterChange: ({ doc, req: { context } }) => {
            if (!context.disableRevalidate) revalidateTag(tag, { expire: 0 });
            return doc;
        },
    };
};
