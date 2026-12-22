// @vitest-environment node
import { describe, expect, it } from "vitest";
import type { PayloadRequest } from "payload";
import type { Page } from "@/payload-types";
import { getLinkHref } from "./getLinkHref";
import {
    getPagePath,
    getPageRoutePaths,
    getPageTypesByRoutePrefix,
} from "./getPagePath";
import { generatePreviewPath } from "./generatePreviewPath";

const product = { slug: "pocitace", pageType: "computer" } as Page;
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

    it.each(["/pocitace/pocitace", "/en/computers/pocitace"])(
        "does not use the erroneous prefix in %s",
        (url) => {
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
});

describe("page types served by a route prefix", () => {
    it.each([
        ["cs", "", ["standard", "service", "computer"]],
        ["cs", "sluzby", ["standard", "service", "computer"]],
        ["cs", "produkty", ["computer"]],
        ["cs", "kontakt", ["branch"]],
        ["cs", "posts", ["post"]],
        ["en", "", ["standard", "service", "computer"]],
        ["en", "services", ["service"]],
        ["en", "products", ["computer"]],
        ["en", "contact", ["branch"]],
        ["en", "posts", ["post"]],
    ] as const)(
        "finds canonical and legacy types for %s /%s",
        (locale, prefix, types) => {
            expect(getPageTypesByRoutePrefix(prefix, locale)).toEqual(types);
        },
    );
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
});
