// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

const { find, findByID } = vi.hoisted(() => ({
    find: vi.fn(),
    findByID: vi.fn(),
}));
vi.mock("payload", () => ({ getPayload: async () => ({ find, findByID }) }));
vi.mock("@payload-config", () => ({ default: {} }));

import { findPageBySlug } from "./findPageBySlug";

const pageTypes = ["service" as const];
const page = { id: 1, slug: "it-services" };

beforeEach(() => {
    vi.resetAllMocks();
});

describe("findPageBySlug", () => {
    it("returns the page found by its own slug among the given types", async () => {
        find.mockResolvedValueOnce({ docs: [page] });

        expect(
            await findPageBySlug({
                locale: "en",
                slug: "it-services",
                pageTypes,
            }),
        ).toBe(page);
        expect(find).toHaveBeenCalledOnce();
        expect(find).toHaveBeenCalledWith(
            expect.objectContaining({
                locale: "en",
                overrideAccess: false,
                where: {
                    pageType: { in: pageTypes },
                    slug: { equals: "it-services" },
                },
            }),
        );
    });

    it("maps a default-locale slug to the localized page", async () => {
        find.mockResolvedValueOnce({ docs: [] }).mockResolvedValueOnce({
            docs: [{ id: 1, slug: "it-sluzby" }],
        });
        findByID.mockResolvedValue(page);

        expect(
            await findPageBySlug({
                locale: "en",
                slug: "it-sluzby",
                pageTypes,
            }),
        ).toBe(page);
        expect(find).toHaveBeenLastCalledWith(
            expect.objectContaining({ locale: "cs", fallbackLocale: false }),
        );
        expect(findByID).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 1,
                locale: "en",
                fallbackLocale: "cs",
            }),
        );
    });

    it("does not fall back from the default locale", async () => {
        find.mockResolvedValue({ docs: [] });

        expect(
            await findPageBySlug({
                locale: "cs",
                slug: "it-services",
                pageTypes,
            }),
        ).toBeNull();
        expect(find).toHaveBeenCalledOnce();
    });

    it("returns null for an unknown slug", async () => {
        find.mockResolvedValue({ docs: [] });

        expect(
            await findPageBySlug({ locale: "en", slug: "missing", pageTypes }),
        ).toBeNull();
    });
});
