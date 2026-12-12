import type { GlobalAfterChangeHook } from "payload";
import { revalidateTag } from "next/cache";

export const revalidateCookieConsent: GlobalAfterChangeHook = ({
    doc,
    req,
}) => {
    if (!req.context.disableRevalidate) {
        revalidateTag("global_cookie-consent", { expire: 0 });
    }
    return doc;
};
