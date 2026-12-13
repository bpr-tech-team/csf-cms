// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest, type NextFetchEvent } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import type { PayloadRequest } from "payload";
import type { Page } from "@/payload-types";
import { config, proxy as runProxy } from "@/proxy";
import { getPageRoutes, type PageRoute } from "./pageRoutes";
import { getLinkHref } from "./getLinkHref";
import { getPagePath, getPageRoutePaths } from "./getPagePath";
import { generatePreviewPath } from "./generatePreviewPath";

const waitUntil = vi.fn();
const proxy = (request: NextRequest) =>
    runProxy(request, { waitUntil } as unknown as NextFetchEvent);

vi.mock("./pageRoutes", async (importOriginal) => ({
    ...(await importOriginal<typeof import("./pageRoutes")>()),
    getPageRoutes: vi.fn(),
}));

const product = { slug: "pocitace", pageType: "computer" } as Page;
const productRoute: PageRoute = {
    pageType: "computer",
    slug: { cs: "pocitace", en: "pocitace" },
};

beforeEach(() => {
    vi.resetAllMocks();
});

describe("product URLs", () => {
    it.each([
        ["cs", "/produkty/pocitace"],
        ["en", "/en/products/pocitace"],
    ] as const)(
        "uses the same %s URL for links, previews and invalidation",
        (locale, expected) => {
            expect(getPagePath(product, locale)).toBe(expected);
            expect(
                getLinkHref(
                    {
                        type: "reference",
                        reference: { relationTo: "pages", value: product },
                    },
                    locale,
                ),
            ).toBe(expected);
            const preview = generatePreviewPath({
                collection: "pages",
                slug: product.slug!,
                pageType: product.pageType,
                req: { locale } as PayloadRequest,
            });
            expect(
                new URL(preview!, "https://example.test").searchParams.get(
                    "path",
                ),
            ).toBe(expected);
            expect(getPageRoutePaths(product, locale)).toContain(expected);
        },
    );

    it.each(["/produkty/pocitace", "/en/products/pocitace"])(
        "matches the product route %s",
        (url) => {
            expect(unstable_doesMiddlewareMatch({ config, url })).toBe(true);
        },
    );

    it.each(["/pocitace/pocitace", "/en/computers/pocitace"])(
        "does not recognize the erroneous prefix in %s",
        (url) => {
            expect(unstable_doesMiddlewareMatch({ config, url })).toBe(false);
            for (const pageType of [
                "standard",
                "service",
                "computer",
                "branch",
            ] as const) {
                for (const locale of ["cs", "en"] as const) {
                    expect(
                        getPageRoutePaths(
                            { slug: "pocitace", pageType },
                            locale,
                        ),
                    ).not.toContain(url);
                }
            }
        },
    );

    it.each([
        ["cs", "/pocitace", "/produkty/pocitace"],
        ["en", "/en/pocitace", "/en/products/pocitace"],
    ] as const)(
        "redirects the former flat %s URL and retains the query",
        async (_, source, destination) => {
            vi.mocked(getPageRoutes).mockResolvedValue([productRoute]);
            const response = await proxy(
                new NextRequest(`https://example.test${source}?ref=home`),
            );
            expect(response.status).toBe(308);
            expect(response.headers.get("location")).toBe(
                `https://example.test${destination}?ref=home`,
            );
        },
    );

    it("serves the canonical product route without redirecting", async () => {
        vi.mocked(getPageRoutes).mockResolvedValue([productRoute]);
        const response = await proxy(
            new NextRequest("https://example.test/produkty/pocitace"),
        );
        expect(getPageRoutes).toHaveBeenCalledOnce();
        expect(response.headers.get("location")).toBeNull();
    });

    it("does not redirect an unpublished or missing product", async () => {
        vi.mocked(getPageRoutes).mockResolvedValue([
            { pageType: "computer", slug: { cs: "jina" } },
        ]);
        const response = await proxy(
            new NextRequest("https://example.test/produkty/missing"),
        );
        expect(response.headers.get("location")).toBeNull();
    });

    it("keeps a background refresh of the route table alive after the response", async () => {
        const refresh = Promise.resolve();
        vi.mocked(getPageRoutes).mockImplementation(async (keepAlive) => {
            keepAlive?.(refresh);
            return [productRoute];
        });
        await proxy(new NextRequest("https://example.test/produkty/pocitace"));
        expect(waitUntil).toHaveBeenCalledWith(refresh);
    });

    it("lets the page render when the route table cannot be loaded", async () => {
        vi.mocked(getPageRoutes).mockRejectedValue(new Error("database down"));
        const response = await proxy(
            new NextRequest("https://example.test/pocitace"),
        );
        expect(response.status).toBe(200);
        expect(response.headers.get("location")).toBeNull();
    });
});

describe("article pages", () => {
    it.each([
        ["cs", "/posts/novinka"],
        ["en", "/en/posts/novinka"],
    ] as const)(
        "resolves %s article links, preview and invalidation through pages",
        (locale, expected) => {
            const article = { slug: "novinka", pageType: "post" } as Page;
            expect(getPagePath(article, locale)).toBe(expected);
            expect(
                getLinkHref(
                    {
                        type: "reference",
                        reference: { relationTo: "pages", value: article },
                    },
                    locale,
                ),
            ).toBe(expected);
            const preview = generatePreviewPath({
                collection: "pages",
                slug: article.slug!,
                pageType: "post",
                req: { locale } as PayloadRequest,
            });
            expect(
                new URL(preview!, "https://example.test").searchParams.get(
                    "path",
                ),
            ).toBe(expected);
            expect(getPageRoutePaths(article, locale)).toEqual([expected]);
        },
    );

    it("redirects the Czech fallback slug to the translated article slug", async () => {
        expect(
            unstable_doesMiddlewareMatch({ config, url: "/en/posts/novinka" }),
        ).toBe(true);
        vi.mocked(getPageRoutes).mockResolvedValue([
            // Only page types allowed by the `posts` prefix are considered.
            { pageType: "standard", slug: { cs: "novinka", en: "other" } },
            { pageType: "post", slug: { cs: "novinka", en: "news" } },
        ]);
        const response = await proxy(
            new NextRequest(
                "https://example.test/en/posts/novinka?ref=archive",
            ),
        );
        expect(response.status).toBe(308);
        expect(response.headers.get("location")).toBe(
            "https://example.test/en/posts/news?ref=archive",
        );
    });
});
