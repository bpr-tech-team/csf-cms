import type { PayloadRequest } from "payload";

/** Saving a translation must not duplicate fallback-language array IDs. */
export const disableFallbackLocaleOnUpdate = ({
    operation,
    req,
}: {
    operation: string;
    req: PayloadRequest;
}): void => {
    // Same object as the operation's `args.req`; returning nothing keeps args.
    if (operation === "update") req.fallbackLocale = false;
};
