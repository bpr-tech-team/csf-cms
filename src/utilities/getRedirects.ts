import configPromise from "@payload-config";
import { getPayload } from "payload";

import { cacheData } from "./dataCache";

export async function getRedirects() {
    const payload = await getPayload({ config: configPromise });

    const { docs: redirects } = await payload.find({
        collection: "redirects",
        depth: 0,
        overrideAccess: false,
        limit: 0,
        pagination: false,
    });

    return redirects;
}

/**
 * Returns a cached function mapped with the cache tag for 'redirects'.
 *
 * Cache rules and target IDs only. Read target documents directly from Payload.
 */
export const getCachedRedirects = () =>
    cacheData(async () => getRedirects(), ["redirect-rules"], {
        tags: ["redirects"],
    });
