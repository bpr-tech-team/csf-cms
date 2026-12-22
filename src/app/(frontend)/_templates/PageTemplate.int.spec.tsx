import { cleanup, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ContactDetails, Footer, Header, Page } from "@/payload-types";
import {
    renderServerTree as renderTree,
    zeroHeaderHeightWrapper as zeroHeaderHeight,
} from "@/testing/renderServerTree";

const mocks = vi.hoisted(() => ({
    findPageBySlug: vi.fn(),
    getCachedFooter: vi.fn(),
    getCachedHeader: vi.fn(),
}));

vi.mock("next/headers", () => ({
    draftMode: async () => ({ isEnabled: false }),
}));
vi.mock("next/navigation", () => ({
    permanentRedirect: (path: string) => {
        throw new Error(`308 ${path}`);
    },
}));
vi.mock("@payload-config", () => ({ default: {} }));
vi.mock("@/utilities/findPageBySlug", () => ({
    findPageBySlug: mocks.findPageBySlug,
}));
vi.mock("@/blocks/RenderBlocks", () => ({
    RenderBlocks: () => <section>Page content</section>,
}));
vi.mock("@/components/PayloadRedirects", () => ({
    PayloadRedirects: () => null,
}));
vi.mock("@/components/LivePreviewListener", () => ({
    LivePreviewListener: () => null,
}));
vi.mock("@/utilities/postCards", () => ({ getRelatedPostCards: () => [] }));
vi.mock("@/collections/Footers/part", async (importOriginal) => {
    const { footerPart } =
        await importOriginal<typeof import("@/collections/Footers/part")>();
    return {
        footerPart: { ...footerPart, getCached: mocks.getCachedFooter },
    };
});
vi.mock("@/collections/Headers/part", async (importOriginal) => {
    const { headerPart } =
        await importOriginal<typeof import("@/collections/Headers/part")>();
    return {
        headerPart: { ...headerPart, getCached: mocks.getCachedHeader },
    };
});
// The interactive header is covered in the browser; here only its placement.
vi.mock("@/collections/Headers/Component.client", () => ({
    HeaderClient: ({ data, locale }: { data: Header; locale: string }) => (
        <header>
            {data.title} ({locale})
        </header>
    ),
}));
vi.mock("@/globals/ContactDetails/cache", () => ({
    contactDetailsGlobal: { getCached: async () => contacts },
}));

import { PageTemplate } from "./PageTemplate";

const contacts = {
    id: 1,
    phone: "+420 123 456 789",
} as ContactDetails;

const footer: Footer = {
    id: 7,
    title: "O nás",
    layout: [
        {
            id: "column",
            heading: "Kontakty",
            content: [
                {
                    blockType: "footerContacts",
                    id: "contacts",
                    items: [
                        {
                            id: "phone",
                            kind: "phone",
                            icon: { source: "fontawesome" },
                        },
                    ],
                },
            ],
        },
    ],
    createdAt: "2026-12-12",
    updatedAt: "2026-12-12",
};

const header: Header = {
    id: 3,
    title: "Hlavní",
    customerZoneType: "link",
    contactLink: { label: "Kontakt" },
    createdAt: "2026-12-12",
    updatedAt: "2026-12-12",
};

const page = (footerRef: Page["footer"], headerRef: Page["header"] = null) =>
    ({
        id: 1,
        title: "O nás",
        slug: "o-nas",
        pageType: "standard",
        layout: [],
        footer: footerRef,
        header: headerRef,
    }) as unknown as Page;

const renderPage = (locale: "cs" | "en" = "cs") =>
    renderTree(
        PageTemplate({
            locale,
            params: Promise.resolve({ slug: "o-nas" }),
        }),
    );

beforeEach(() => {
    mocks.getCachedFooter.mockResolvedValue(footer);
    mocks.getCachedHeader.mockResolvedValue(header);
});
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

describe("page address", () => {
    const service = {
        ...page(null),
        slug: "it-sluzby",
        pageType: "service",
    } as Page;
    const renderAt = (
        locale: "cs" | "en",
        slug: string,
        pageType?: Page["pageType"],
    ) =>
        renderTree(
            PageTemplate({
                locale,
                params: Promise.resolve({ slug }),
                pageType,
            }),
        );

    it("redirects a legacy address to the canonical one", async () => {
        mocks.findPageBySlug.mockResolvedValue(service);

        await expect(renderAt("cs", "it-sluzby")).rejects.toThrow(
            "308 /sluzby/it-sluzby",
        );
        expect(mocks.findPageBySlug).toHaveBeenCalledWith(
            expect.objectContaining({
                pageTypes: ["standard", "service", "computer"],
            }),
        );
    });

    it("redirects a default-locale slug to the localized one", async () => {
        mocks.findPageBySlug.mockResolvedValue({
            ...service,
            slug: "it-services",
        });

        await expect(renderAt("en", "it-sluzby", "service")).rejects.toThrow(
            "308 /en/services/it-services",
        );
    });

    it("renders the canonical address, also with an encoded slug", async () => {
        mocks.findPageBySlug.mockResolvedValue({ ...service, slug: "čš ř" });

        await renderAt("cs", "čš ř", "service");

        expect(screen.getByText("Page content")).toBeTruthy();
    });
});

describe("page footer", () => {
    it("renders the footer selected on the page after the content", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(7));

        await renderTree(
            PageTemplate({
                locale: "cs",
                params: Promise.resolve({ slug: "o-nas" }),
            }),
        );

        expect(mocks.getCachedFooter).toHaveBeenCalledWith(7, "cs");
        const contentInfo = screen.getByRole("contentinfo");
        expect(contentInfo.textContent).toContain("Kontakty");
        expect(contentInfo.textContent).toContain("+420 123 456 789");
        expect(
            screen
                .getByText("Page content")
                .compareDocumentPosition(contentInfo) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
    });

    it("renders the page without a footer when none is selected", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(null));

        await renderTree(
            PageTemplate({
                locale: "cs",
                params: Promise.resolve({ slug: "o-nas" }),
            }),
        );

        expect(screen.getByText("Page content")).toBeTruthy();
        expect(screen.queryByRole("contentinfo")).toBeNull();
        expect(mocks.getCachedFooter).not.toHaveBeenCalled();
    });

    it("omits a footer that was deleted after the page was cached", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(7));
        mocks.getCachedFooter.mockResolvedValue(null);

        await renderTree(
            PageTemplate({
                locale: "cs",
                params: Promise.resolve({ slug: "o-nas" }),
            }),
        );

        expect(screen.getByText("Page content")).toBeTruthy();
        expect(screen.queryByRole("contentinfo")).toBeNull();
    });
});

describe("page header", () => {
    it("renders the header selected on the page before the content", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(7, 3));

        await renderPage();

        expect(mocks.getCachedHeader).toHaveBeenCalledWith(3, "cs");
        const banner = screen.getByRole("banner");
        expect(banner.textContent).toBe("Hlavní (cs)");
        expect(
            banner.compareDocumentPosition(screen.getByText("Page content")) &
                Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
        expect(screen.getByRole("contentinfo")).toBeTruthy();
        // Heroes keep pulling up under the header.
        expect(zeroHeaderHeight()).toBeUndefined();
    });

    it("lays the page out without a header when none is selected", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(7, null));

        await renderPage();

        expect(mocks.getCachedHeader).not.toHaveBeenCalled();
        expect(screen.queryByRole("banner")).toBeNull();
        // Heroes and form anchors must not leave room for a missing header.
        const wrapper = zeroHeaderHeight();
        expect(wrapper?.className).toBe("contents");
        expect(wrapper?.contains(screen.getByText("Page content"))).toBe(true);
        expect(wrapper?.contains(screen.getByRole("contentinfo"))).toBe(true);
    });

    it("renders only the content when neither header nor footer is selected", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(null, null));

        await renderPage();

        expect(screen.getByText("Page content")).toBeTruthy();
        expect(screen.queryByRole("banner")).toBeNull();
        expect(screen.queryByRole("contentinfo")).toBeNull();
        expect(zeroHeaderHeight()).toBeDefined();
    });

    it("omits a header that was deleted after the page was cached", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(7, 3));
        mocks.getCachedHeader.mockResolvedValue(null);

        await renderPage();

        expect(screen.queryByRole("banner")).toBeNull();
        expect(zeroHeaderHeight()).toBeDefined();
    });

    it("reads the header in the page locale", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(7, 3));

        await renderPage("en");

        expect(mocks.getCachedHeader).toHaveBeenCalledWith(3, "en");
        expect(screen.getByRole("banner").textContent).toBe("Hlavní (en)");
    });

    it("accepts a populated header reference", async () => {
        mocks.findPageBySlug.mockResolvedValue(page(7, header));

        await renderPage();

        expect(mocks.getCachedHeader).toHaveBeenCalledWith(3, "cs");
    });
});
