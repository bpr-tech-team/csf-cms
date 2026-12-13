// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { find } = vi.hoisted(() => ({ find: vi.fn() }));
vi.mock("payload", () => ({ getPayload: async () => ({ find }) }));
vi.mock("@payload-config", () => ({ default: {} }));

import {
    getPageRoutes,
    PAGE_ROUTES_RETRY_MS,
    PAGE_ROUTES_TTL_MS,
    resetPageRoutesCache,
    resolvePagePath,
    type PageRoute,
} from "./pageRoutes";

const routes: PageRoute[] = [
    { pageType: "standard", slug: { cs: "o-nas", en: "about-us" } },
    { pageType: "service", slug: { cs: "it-sluzby", en: "it-services" } },
    { pageType: "computer", slug: { cs: "pocitace", en: null } },
    { pageType: "branch", slug: { cs: "praha", en: "prague" } },
    { pageType: "standard", slug: { cs: "kariera" } },
];

describe("resolvePagePath", () => {
    it("returns the canonical path of a page found by its own slug", () => {
        expect(
            resolvePagePath(routes, {
                locale: "cs",
                slug: "o-nas",
                pageTypes: ["standard", "service", "computer"],
            }),
        ).toBe("/o-nas");
        expect(
            resolvePagePath(routes, {
                locale: "en",
                slug: "prague",
                pageTypes: ["branch"],
            }),
        ).toBe("/en/contact/prague");
    });

    it("points a legacy prefix to the page type's canonical prefix", () => {
        // `/it-sluzby` is a legacy entry point of a service page.
        expect(
            resolvePagePath(routes, {
                locale: "cs",
                slug: "it-sluzby",
                pageTypes: ["standard", "service", "computer"],
            }),
        ).toBe("/sluzby/it-sluzby");
    });

    it("only considers the page types allowed by the prefix", () => {
        expect(
            resolvePagePath(routes, {
                locale: "cs",
                slug: "o-nas",
                pageTypes: ["service"],
            }),
        ).toBeNull();
    });

    it("maps a default-locale slug to the localized slug", () => {
        expect(
            resolvePagePath(routes, {
                locale: "en",
                slug: "it-sluzby",
                pageTypes: ["service"],
            }),
        ).toBe("/en/services/it-services");
    });

    it("keeps the default-locale slug when the page has no localized one", () => {
        expect(
            resolvePagePath(routes, {
                locale: "en",
                slug: "pocitace",
                pageTypes: ["computer"],
            }),
        ).toBe("/en/products/pocitace");
        expect(
            resolvePagePath(routes, {
                locale: "en",
                slug: "kariera",
                pageTypes: ["standard"],
            }),
        ).toBe("/en/kariera");
    });

    it("does not fall back from the default locale and returns null for unknown slugs", () => {
        expect(
            resolvePagePath(routes, {
                locale: "cs",
                slug: "about-us",
                pageTypes: ["standard"],
            }),
        ).toBeNull();
        expect(
            resolvePagePath(routes, {
                locale: "en",
                slug: "missing",
                pageTypes: ["standard"],
            }),
        ).toBeNull();
    });

    it("prefers the first matching page, like a find with limit 1", () => {
        const duplicates: PageRoute[] = [
            { pageType: "service", slug: { cs: "tisk" } },
            { pageType: "computer", slug: { cs: "tisk" } },
        ];
        expect(
            resolvePagePath(duplicates, {
                locale: "cs",
                slug: "tisk",
                pageTypes: ["service", "computer"],
            }),
        ).toBe("/sluzby/tisk");
    });

    it("encodes the slug in the canonical path", () => {
        expect(
            resolvePagePath([{ pageType: "standard", slug: { cs: "čš ř" } }], {
                locale: "cs",
                slug: "čš ř",
                pageTypes: ["standard"],
            }),
        ).toBe(`/${encodeURIComponent("čš ř")}`);
    });
});

describe("getPageRoutes", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        resetPageRoutesCache();
        find.mockReset();
        vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it("loads published slugs of all locales with public access", async () => {
        find.mockResolvedValue({
            docs: [
                { pageType: "service", slug: { cs: "it-sluzby", en: "it" } },
                { pageType: null, slug: "legacy" },
            ],
        });
        await expect(getPageRoutes()).resolves.toEqual([
            { pageType: "service", slug: { cs: "it-sluzby", en: "it" } },
            { pageType: "standard", slug: { cs: "legacy" } },
        ]);
        expect(find).toHaveBeenCalledWith({
            collection: "pages",
            depth: 0,
            draft: false,
            locale: "all",
            overrideAccess: false,
            pagination: false,
            select: { slug: true, pageType: true },
        });
    });

    it("queries once per TTL and shares a pending load", async () => {
        find.mockResolvedValue({ docs: [] });
        await Promise.all([getPageRoutes(), getPageRoutes()]);
        await getPageRoutes();
        expect(find).toHaveBeenCalledOnce();

        vi.advanceTimersByTime(PAGE_ROUTES_TTL_MS - 1);
        await getPageRoutes();
        expect(find).toHaveBeenCalledOnce();
    });

    it("serves the stale table while refreshing after the TTL", async () => {
        const stale = [{ pageType: "standard", slug: { cs: "old" } }];
        const fresh = [{ pageType: "standard", slug: { cs: "new" } }];
        find.mockResolvedValueOnce({ docs: stale });
        await getPageRoutes();

        let release!: (value: unknown) => void;
        find.mockReturnValueOnce(new Promise((resolve) => (release = resolve)));
        vi.advanceTimersByTime(PAGE_ROUTES_TTL_MS);
        await expect(getPageRoutes()).resolves.toEqual(stale);
        await vi.waitFor(() => expect(find).toHaveBeenCalledTimes(2));

        release({ docs: fresh });
        await vi.waitFor(async () =>
            expect(await getPageRoutes()).toEqual(fresh),
        );
        expect(find).toHaveBeenCalledTimes(2);
    });

    it("retries a failed query on another connection without logging", async () => {
        find.mockRejectedValueOnce(
            new Error("Connection terminated unexpectedly"),
        ).mockResolvedValueOnce({ docs: [] });
        await expect(getPageRoutes()).resolves.toEqual([]);
        expect(find).toHaveBeenCalledTimes(2);
        expect(console.error).not.toHaveBeenCalled();
    });

    it("keeps the last table when a refresh fails and waits before the next try", async () => {
        const table = [{ pageType: "standard", slug: { cs: "kept" } }];
        find.mockResolvedValueOnce({ docs: table });
        await getPageRoutes();

        find.mockRejectedValue(new Error("database down"));
        vi.advanceTimersByTime(PAGE_ROUTES_TTL_MS);
        await expect(getPageRoutes()).resolves.toEqual(table);
        // Let every attempt fail without moving the clock.
        await vi.advanceTimersByTimeAsync(0);
        expect(console.error).toHaveBeenCalledOnce();
        expect(find).toHaveBeenCalledTimes(4);

        // No new query, and no new log line, until the retry delay has passed.
        vi.advanceTimersByTime(PAGE_ROUTES_RETRY_MS - 1);
        await expect(getPageRoutes()).resolves.toEqual(table);
        expect(find).toHaveBeenCalledTimes(4);

        find.mockReset();
        find.mockResolvedValue({ docs: [] });
        vi.advanceTimersByTime(1);
        await expect(getPageRoutes()).resolves.toEqual(table);
        await vi.waitFor(async () => expect(await getPageRoutes()).toEqual([]));
    });

    it("hands a refresh that outlives the response to keepAlive", async () => {
        const keepAlive = vi.fn();
        find.mockResolvedValue({ docs: [] });
        // The first load is awaited by the caller, so it needs no keep-alive.
        await getPageRoutes(keepAlive);
        expect(keepAlive).not.toHaveBeenCalled();

        find.mockRejectedValue(new Error("database down"));
        vi.advanceTimersByTime(PAGE_ROUTES_TTL_MS);
        await getPageRoutes(keepAlive);
        expect(keepAlive).toHaveBeenCalledOnce();
        // The handed promise settles without rejecting, even on failure.
        await expect(keepAlive.mock.calls[0][0]).resolves.toBeUndefined();
    });

    it("rejects when the first load fails, then retries on the next request", async () => {
        find.mockRejectedValue(new Error("database down"));
        await expect(getPageRoutes()).rejects.toThrow("database down");
        find.mockReset();
        find.mockResolvedValueOnce({ docs: [] });
        await expect(getPageRoutes()).resolves.toEqual([]);
    });
});
