import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
} from "payload";
import { revalidateTag } from "next/cache";

import type { Header } from "@/payload-types";
import { headerCacheTag } from "../cacheTags";

// Every route rendering a header reads it through getCachedHeader, so its tag
// expires the cached data and the prerendered pages that used it, including
// system pages whose header comes from Site settings.
const expireHeader = (id: Header["id"]) =>
    revalidateTag(headerCacheTag(id), { expire: 0 });

export const revalidateHeader: CollectionAfterChangeHook<Header> = ({
    doc,
    req: { payload, context },
}) => {
    if (!context.disableRevalidate) {
        payload.logger.info(`Revalidating header ${doc.id}`);
        expireHeader(doc.id);
    }

    return doc;
};

export const revalidateHeaderAfterDelete: CollectionAfterDeleteHook<Header> = ({
    doc,
    req: { context },
}) => {
    // The database clears page references; re-rendered pages omit the header.
    if (!context.disableRevalidate) expireHeader(doc.id);

    return doc;
};
