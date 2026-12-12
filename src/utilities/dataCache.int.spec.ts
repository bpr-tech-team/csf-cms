// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

const unstableCache = vi.hoisted(() => vi.fn((callback: unknown) => callback));

vi.mock("next/cache", () => ({ unstable_cache: unstableCache }));

const loadDataCache = async () => {
    vi.resetModules();
    return import("./dataCache");
};

afterEach(() => {
    vi.unstubAllEnvs();
    unstableCache.mockClear();
});

describe("data cache keys", () => {
    it("are scoped to the Vercel deployment", async () => {
        vi.stubEnv("VERCEL_DEPLOYMENT_ID", "dpl_123");
        const { cacheData } = await loadDataCache();
        const callback = async () => 1;

        expect(cacheData(callback, ["entry", "cs"], { tags: ["t"] })).toBe(
            callback,
        );
        expect(unstableCache).toHaveBeenCalledWith(
            callback,
            ["dpl_123", "entry", "cs"],
            { tags: ["t"] },
        );
    });

    it("share the local namespace outside Vercel", async () => {
        vi.stubEnv("VERCEL_DEPLOYMENT_ID", "");
        const { DATA_CACHE_NAMESPACE } = await loadDataCache();

        expect(DATA_CACHE_NAMESPACE).toBe("local");
    });
});
