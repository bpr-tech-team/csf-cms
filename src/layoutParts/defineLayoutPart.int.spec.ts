// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    findByID: vi.fn(),
    revalidateTag: vi.fn(),
    unstableCache: vi.fn(),
}));

vi.mock("payload", () => ({
    getPayload: async () => ({ findByID: mocks.findByID }),
}));
vi.mock("@payload-config", () => ({ default: {} }));
vi.mock("next/cache", () => ({
    revalidatePath: vi.fn(),
    revalidateTag: mocks.revalidateTag,
    unstable_cache: (fn: () => unknown, key: string[], options: unknown) => {
        mocks.unstableCache(key, options);
        return fn;
    },
}));

import { footerPart } from "@/collections/Footers/part";
import { headerPart } from "@/collections/Headers/part";
import { siteSettingsGlobal } from "@/globals/SiteSettings/cache";
import { revalidateMedia } from "@/hooks/revalidateMedia";
import {
    revalidateNavigation,
    revalidateNavigationAfterDelete,
} from "@/hooks/revalidateNavigation";
import {
    defineLayoutPart,
    type PageField,
    type SystemSettingField,
} from "./defineLayoutPart";

const revalidateSiteSettings = siteSettingsGlobal.revalidateAfterChange;

type ChangeArgs = Parameters<typeof headerPart.revalidateAfterChange>[0];
type DeleteArgs = Parameters<typeof headerPart.revalidateAfterDelete>[0];
type NavigationArgs = Parameters<typeof revalidateNavigation>[0];
type NavigationDeleteArgs = Parameters<
    typeof revalidateNavigationAfterDelete
>[0];
type SettingsArgs = Parameters<typeof revalidateSiteSettings>[0];

const header = { id: 3, title: "Hlavní", createdAt: "", updatedAt: "" };
const footer = { id: 5, title: "O nás", createdAt: "", updatedAt: "" };
const req = (context = {}) => ({
    context,
    payload: { logger: { info: vi.fn() } },
});

beforeEach(() => vi.clearAllMocks());

describe("layout part definition", () => {
    it("keeps the cache tags of headers and footers", () => {
        expect(headerPart.collectionTag).toBe("headers");
        expect(headerPart.tag(3)).toBe("header_3");
        expect(footerPart.collectionTag).toBe("footers");
        expect(footerPart.tag(5)).toBe("footer_5");
    });

    it("names the page and Site settings fields", () => {
        expect(headerPart).toMatchObject({
            slug: "headers",
            pageField: "header",
            systemSettingField: "systemHeader",
        });
        expect(footerPart).toMatchObject({
            slug: "footers",
            pageField: "footer",
            systemSettingField: "systemFooter",
        });
    });

    it.each([
        [3, 3],
        [header, 3],
        [null, null],
        [undefined, null],
    ])("reads the related ID from %o", (value, id) => {
        expect(headerPart.relationId(value as never)).toBe(id);
    });

    it("reads a public record by ID in the given locale", async () => {
        mocks.findByID.mockResolvedValue(header);

        await expect(headerPart.getCached(3, "en")).resolves.toBe(header);
        expect(mocks.findByID).toHaveBeenCalledWith({
            collection: "headers",
            id: 3,
            depth: 1,
            disableErrors: true,
            draft: false,
            joins: false,
            locale: "en",
            overrideAccess: false,
        });
    });

    it("caches per deployment, record and locale under both tags", async () => {
        mocks.findByID.mockResolvedValue(footer);

        await footerPart.getCached(5, "cs");

        // Outside Vercel the deployment namespace is `local`.
        expect(mocks.unstableCache).toHaveBeenCalledWith(
            ["local", "public-footer", "5", "cs"],
            { tags: ["footers", "footer_5"] },
        );
    });

    it("returns null for a deleted record", async () => {
        mocks.findByID.mockResolvedValue(null);

        await expect(headerPart.getCached(9, "cs")).resolves.toBeNull();
    });

    it("accepts only fields that select records of the part's collection", () => {
        const fields: [PageField<"headers">, SystemSettingField<"footers">] = [
            "header",
            "systemFooter",
        ];
        // @ts-expect-error a footer field cannot select headers
        const otherPart: PageField<"headers"> = "footer";
        // @ts-expect-error a text field selects no record
        const notRelationship: PageField<"headers"> = "title";
        const mismatched = () =>
            defineLayoutPart({
                slug: "headers",
                pageField: "header",
                // @ts-expect-error the Site settings field selects footers
                systemSettingField: "systemFooter",
            });

        expect([fields, otherPart, notRelationship, mismatched]).toHaveLength(
            4,
        );
    });
});

describe("layout part revalidation", () => {
    it("expires only routes rendering the changed record", () => {
        const args = { doc: header, req: req() };

        expect(
            headerPart.revalidateAfterChange(args as unknown as ChangeArgs),
        ).toBe(header);
        expect(mocks.revalidateTag).toHaveBeenCalledTimes(1);
        expect(mocks.revalidateTag).toHaveBeenCalledWith("header_3", {
            expire: 0,
        });
        expect(args.req.payload.logger.info).toHaveBeenCalledWith(
            "Revalidating header 3",
        );
    });

    it("expires routes of a deleted record so they render without it", () => {
        expect(
            footerPart.revalidateAfterDelete({
                doc: footer,
                req: req(),
            } as unknown as DeleteArgs),
        ).toBe(footer);
        expect(mocks.revalidateTag).toHaveBeenCalledWith("footer_5", {
            expire: 0,
        });
    });

    it("respects disabled revalidation", () => {
        const args = { doc: header, req: req({ disableRevalidate: true }) };

        headerPart.revalidateAfterChange(args as unknown as ChangeArgs);
        headerPart.revalidateAfterDelete(args as unknown as DeleteArgs);
        revalidateSiteSettings(args as unknown as SettingsArgs);
        expect(mocks.revalidateTag).not.toHaveBeenCalled();
    });

    it("expires every header and footer when a linked page changes its URL", () => {
        revalidateNavigation({
            doc: { id: 1, slug: "nove", _status: "published" },
            previousDoc: { id: 1, slug: "stare", _status: "published" },
            req: req(),
        } as unknown as NavigationArgs);
        revalidateNavigationAfterDelete({
            doc: { id: 1 },
            req: req(),
        } as unknown as NavigationDeleteArgs);

        for (const tag of ["headers", "footers"]) {
            expect(
                mocks.revalidateTag.mock.calls.filter(([t]) => t === tag),
            ).toHaveLength(2);
        }
    });

    it("expires every header and footer when media changes", () => {
        revalidateMedia({
            operation: "updateByID",
            req: req(),
            result: {},
        } as unknown as Parameters<typeof revalidateMedia>[0]);

        expect(mocks.revalidateTag).toHaveBeenCalledWith("headers", {
            expire: 0,
        });
        expect(mocks.revalidateTag).toHaveBeenCalledWith("footers", {
            expire: 0,
        });
    });

    it("expires system routes when Site settings change", () => {
        revalidateSiteSettings({
            doc: {},
            req: req(),
        } as unknown as SettingsArgs);
        expect(mocks.revalidateTag).toHaveBeenCalledWith(
            "global_site-settings",
            { expire: 0 },
        );
    });
});
