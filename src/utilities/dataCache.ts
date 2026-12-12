// The only module allowed to import `unstable_cache` (see eslint.config.mjs).
import { unstable_cache } from "next/cache";

/**
 * Prefix of every data cache key. The Data Cache outlives deployments, so an
 * entry written by an older build could lack fields the current code reads.
 * Scoping keys to the deployment gives every release entries of its own shape
 * without per-entry versions to bump; tags still expire entries within it.
 * Outside Vercel all builds share the `local` namespace.
 */
export const DATA_CACHE_NAMESPACE = process.env.VERCEL_DEPLOYMENT_ID || "local";

type CacheCallback = Parameters<typeof unstable_cache>[0];
type CacheOptions = Parameters<typeof unstable_cache>[2];

/** `unstable_cache` with keys scoped to the current deployment. */
export const cacheData = <T extends CacheCallback>(
    callback: T,
    keyParts: string[],
    options?: CacheOptions,
): T => unstable_cache(callback, [DATA_CACHE_NAMESPACE, ...keyParts], options);
