import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    getCachedRedirects: vi.fn(),
    notFound: vi.fn(() => {
        throw new Error("NEXT_NOT_FOUND");
    }),
    permanentRedirect: vi.fn((url: string) => {
        throw new Error(`NEXT_REDIRECT 308 ${url}`);
    }),
    redirect: vi.fn((url: string) => {
        throw new Error(`NEXT_REDIRECT 307 ${url}`);
    }),
}));

vi.mock("next/navigation", () => ({
    notFound: mocks.notFound,
    permanentRedirect: mocks.permanentRedirect,
    redirect: mocks.redirect,
}));
vi.mock("@/utilities/getRedirects", () => ({
    getCachedRedirects: () => mocks.getCachedRedirects,
}));
vi.mock("@/utilities/getDocument", () => ({ getDocument: vi.fn() }));

import { renderServerTree } from "@/testing/renderServerTree";
import { UnmatchedRoute } from "./UnmatchedRoute";

const visit = (locale: "cs" | "en", path: string[]) =>
    renderServerTree(
        UnmatchedRoute({ locale, params: Promise.resolve({ path }) }),
    );

const customRedirect = (from: string, url: string, type = "308") => ({
    from,
    to: { type: "custom", url },
    type,
});

afterEach(() => {
    vi.clearAllMocks();
});

describe("unmatched route", () => {
    it("shows the 404 page when no redirect matches", async () => {
        mocks.getCachedRedirects.mockResolvedValue([]);

        await expect(visit("cs", ["a", "b", "c"])).rejects.toThrow(
            "NEXT_NOT_FOUND",
        );
    });

    it("applies a CMS redirect for a multi-segment Czech path", async () => {
        mocks.getCachedRedirects.mockResolvedValue([
            customRedirect("/stary-web/servis", "/servis"),
        ]);

        await expect(visit("cs", ["stary-web", "servis"])).rejects.toThrow(
            "NEXT_REDIRECT 308 /servis",
        );
    });

    it("matches English paths with the locale prefix", async () => {
        mocks.getCachedRedirects.mockResolvedValue([
            customRedirect(
                "/en/sluzby/it-sluzby",
                "/services/it-sluzby",
                "307",
            ),
        ]);

        await expect(visit("en", ["sluzby", "it-sluzby"])).rejects.toThrow(
            "NEXT_REDIRECT 307 /en/services/it-sluzby",
        );
    });

    it("encodes decoded params once, like the other routes", async () => {
        mocks.getCachedRedirects.mockResolvedValue([
            customRedirect("/kontakt/%C5%BEil%C3%ADna/x", "/kontakt"),
        ]);

        await expect(visit("cs", ["kontakt", "žilína", "x"])).rejects.toThrow(
            "NEXT_REDIRECT 308 /kontakt",
        );
    });
});
