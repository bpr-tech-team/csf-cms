import type { GlobalAfterChangeHook } from "payload";
import { revalidateTag } from "next/cache";

export const revalidateSiteSettings: GlobalAfterChangeHook = ({
    doc,
    req: { context },
}) => {
    // System pages read these settings through getCachedGlobal.
    if (!context.disableRevalidate) {
        revalidateTag("global_site-settings", { expire: 0 });
    }
    return doc;
};
