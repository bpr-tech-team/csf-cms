import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
} from "payload";
import { revalidateTag } from "next/cache";

import type { Footer } from "@/payload-types";
import { footerCacheTag } from "../cacheTags";

// Every route rendering a footer reads it through getCachedFooter, so its tag
// expires the cached data and the prerendered pages that used it, including
// system pages whose footer comes from Site settings.
const expireFooter = (id: Footer["id"]) =>
    revalidateTag(footerCacheTag(id), { expire: 0 });

export const revalidateFooter: CollectionAfterChangeHook<Footer> = ({
    doc,
    req: { payload, context },
}) => {
    if (!context.disableRevalidate) {
        payload.logger.info(`Revalidating footer ${doc.id}`);
        expireFooter(doc.id);
    }

    return doc;
};

export const revalidateFooterAfterDelete: CollectionAfterDeleteHook<Footer> = ({
    doc,
    req: { context },
}) => {
    // The database clears page references; re-rendered pages omit the footer.
    if (!context.disableRevalidate) expireFooter(doc.id);

    return doc;
};
