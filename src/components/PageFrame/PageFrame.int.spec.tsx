import { cleanup, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ContactDetails, Footer, Header } from "@/payload-types";
import {
    renderServerTree,
    zeroHeaderHeightWrapper,
} from "@/testing/renderServerTree";

const mocks = vi.hoisted(() => ({
    getCachedFooter: vi.fn(),
    getCachedHeader: vi.fn(),
    getContactDetails: vi.fn(),
    getSiteSettings: vi.fn(),
    settings: {
        systemFooter: null as number | null,
        systemHeader: null as number | null,
    },
}));

vi.mock("@payload-config", () => ({ default: {} }));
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
vi.mock("@/globals/ContactDetails/cache", async (importOriginal) => {
    const { contactDetailsGlobal } =
        await importOriginal<typeof import("@/globals/ContactDetails/cache")>();
    return {
        contactDetailsGlobal: {
            ...contactDetailsGlobal,
            getCached: mocks.getContactDetails,
        },
    };
});
vi.mock("@/globals/SiteSettings/cache", async (importOriginal) => {
    const { siteSettingsGlobal } =
        await importOriginal<typeof import("@/globals/SiteSettings/cache")>();
    return {
        siteSettingsGlobal: {
            ...siteSettingsGlobal,
            getCached: mocks.getSiteSettings,
        },
    };
});

import { PageFrame } from ".";

const contacts = { id: 1, phone: "+420 123 456 789" } as ContactDetails;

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

const content = <main>Obsah</main>;
const follows = (first: Node, second: Node) =>
    Boolean(
        first.compareDocumentPosition(second) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    );

beforeEach(() => {
    mocks.getContactDetails.mockResolvedValue(contacts);
    mocks.getSiteSettings.mockImplementation(async () => mocks.settings);
    mocks.getCachedFooter.mockResolvedValue(footer);
    mocks.getCachedHeader.mockResolvedValue(header);
    mocks.settings.systemFooter = null;
    mocks.settings.systemHeader = null;
});
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
});

describe("PageFrame with parts selected on the page", () => {
    it("renders header, content and footer in order", async () => {
        await renderServerTree(
            PageFrame({
                children: content,
                footer: 7,
                header: 3,
                locale: "cs",
            }),
        );

        expect(mocks.getCachedHeader).toHaveBeenCalledWith(3, "cs");
        expect(mocks.getCachedFooter).toHaveBeenCalledWith(7, "cs");
        const banner = screen.getByRole("banner");
        const main = screen.getByRole("main");
        const contentInfo = screen.getByRole("contentinfo");
        expect(banner.textContent).toBe("Hlavní (cs)");
        expect(follows(banner, main)).toBe(true);
        expect(follows(main, contentInfo)).toBe(true);
        expect(contentInfo.textContent).toContain("Kontakty");
        expect(contentInfo.textContent).toContain("+420 123 456 789");
        // Heroes keep pulling up under the header.
        expect(zeroHeaderHeightWrapper()).toBeUndefined();
    });

    it("lays content and footer out with zero header height without a header", async () => {
        await renderServerTree(
            PageFrame({
                children: content,
                footer: 7,
                header: null,
                locale: "cs",
            }),
        );

        expect(mocks.getCachedHeader).not.toHaveBeenCalled();
        expect(screen.queryByRole("banner")).toBeNull();
        const wrapper = zeroHeaderHeightWrapper();
        expect(wrapper?.className).toBe("contents");
        expect(wrapper?.contains(screen.getByRole("main"))).toBe(true);
        expect(wrapper?.contains(screen.getByRole("contentinfo"))).toBe(true);
    });

    it("renders no footer and skips contacts without a footer", async () => {
        await renderServerTree(
            PageFrame({
                children: content,
                footer: undefined,
                header: 3,
                locale: "cs",
            }),
        );

        expect(screen.getByRole("banner")).toBeTruthy();
        expect(screen.getByRole("main")).toBeTruthy();
        expect(screen.queryByRole("contentinfo")).toBeNull();
        expect(mocks.getCachedFooter).not.toHaveBeenCalled();
        expect(mocks.getContactDetails).not.toHaveBeenCalled();
        expect(zeroHeaderHeightWrapper()).toBeUndefined();
    });

    it("renders only the content without either part", async () => {
        await renderServerTree(
            PageFrame({
                children: content,
                footer: null,
                header: null,
                locale: "en",
            }),
        );

        expect(screen.getByRole("main")).toBeTruthy();
        expect(screen.queryByRole("banner")).toBeNull();
        expect(screen.queryByRole("contentinfo")).toBeNull();
        expect(
            zeroHeaderHeightWrapper()?.contains(screen.getByRole("main")),
        ).toBe(true);
    });

    it("omits parts deleted after the page was cached", async () => {
        mocks.getCachedHeader.mockResolvedValue(null);
        mocks.getCachedFooter.mockResolvedValue(null);

        await renderServerTree(
            PageFrame({
                children: content,
                footer: 7,
                header: 3,
                locale: "cs",
            }),
        );

        expect(screen.queryByRole("banner")).toBeNull();
        expect(screen.queryByRole("contentinfo")).toBeNull();
        expect(zeroHeaderHeightWrapper()).toBeDefined();
    });

    it("accepts populated references and reads parts in the route locale", async () => {
        await renderServerTree(
            PageFrame({
                children: content,
                footer,
                header,
                locale: "en",
            }),
        );

        expect(mocks.getCachedHeader).toHaveBeenCalledWith(3, "en");
        expect(mocks.getCachedFooter).toHaveBeenCalledWith(7, "en");
        expect(screen.getByRole("banner").textContent).toBe("Hlavní (en)");
    });

    it("reads contacts from the cache entry shared with the layout", async () => {
        await renderServerTree(
            PageFrame({
                children: content,
                footer: 7,
                header: 3,
                locale: "en",
            }),
        );

        // Without a locale: the layout reads the same default-locale entry.
        expect(mocks.getContactDetails).toHaveBeenCalledWith();
    });
});

describe("PageFrame for system routes", () => {
    it("uses the parts chosen in Site settings", async () => {
        mocks.settings.systemHeader = 3;
        mocks.settings.systemFooter = 7;

        await renderServerTree(
            PageFrame({ children: content, locale: "en", system: true }),
        );

        expect(mocks.getCachedHeader).toHaveBeenCalledWith(3, "en");
        expect(mocks.getCachedFooter).toHaveBeenCalledWith(7, "en");
        expect(screen.getByRole("banner")).toBeTruthy();
        expect(screen.getByRole("contentinfo")).toBeTruthy();
        expect(zeroHeaderHeightWrapper()).toBeUndefined();
    });

    it("renders the route without parts when Site settings select none", async () => {
        await renderServerTree(
            PageFrame({ children: content, locale: "cs", system: true }),
        );

        expect(mocks.getSiteSettings).toHaveBeenCalledWith();
        expect(mocks.getCachedHeader).not.toHaveBeenCalled();
        expect(mocks.getCachedFooter).not.toHaveBeenCalled();
        expect(screen.queryByRole("banner")).toBeNull();
        expect(screen.queryByRole("contentinfo")).toBeNull();
        expect(
            zeroHeaderHeightWrapper()?.contains(screen.getByRole("main")),
        ).toBe(true);
    });

    it("combines a configured footer with a missing header", async () => {
        mocks.settings.systemFooter = 7;

        await renderServerTree(
            PageFrame({ children: content, locale: "cs", system: true }),
        );

        expect(screen.queryByRole("banner")).toBeNull();
        expect(
            zeroHeaderHeightWrapper()?.contains(
                screen.getByRole("contentinfo"),
            ),
        ).toBe(true);
    });
});
