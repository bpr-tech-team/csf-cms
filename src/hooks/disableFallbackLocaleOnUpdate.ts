import type { CollectionBeforeOperationHook, CollectionSlug } from "payload";

/** Saving a translation must not duplicate fallback-language array IDs. */
export const disableFallbackLocaleOnUpdate = <TSlug extends CollectionSlug>({
    operation,
    req,
}: Parameters<CollectionBeforeOperationHook<TSlug>>[0]): void => {
    // Same object as the operation's `args.req`; returning nothing keeps args.
    if (operation === "update") req.fallbackLocale = false;
};
