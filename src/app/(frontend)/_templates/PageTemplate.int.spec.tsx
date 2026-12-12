import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ContactDetails, Footer, Header, Page } from "@/payload-types";

const mocks = vi.hoisted(() => ({
    findPageBySlug: vi.fn(),
    getCachedFooter: vi.fn(),
    getCachedHeader: vi.fn(),
    settings: {
        systemFooter: null as number | null,
        systemHeader: null as number | null,
    },
}));

vi.mock("next/headers", () => ({
    draftMode: async () => ({ isEnabled: false }),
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
vi.mock("@/collections/Footers/getCachedFooter", async (importOriginal) => ({
    ...(await importOriginal<
        typeof import("@/collections/Footers/getCachedFooter")
    >()),
    getCachedFooter: mocks.getCachedFooter,
}));
vi.mock("@/collections/Headers/getCachedHeader", async (importOriginal) => ({
    ...(await importOriginal<
        typeof import("@/collections/Headers/getCachedHeader")
    >()),
    getCachedHeader: mocks.getCachedHeader,
}));
// The interactive header is covered in the browser; here only its placement.
vi.mock("@/collections/Headers/Component.client", () => ({
    HeaderClient: ({ data, locale }: { data: Header; locale: string }) => (
        <header>
            {data.title} ({locale})
        </header>
    ),
}));
vi.mock("@/utilities/getGlobals", () => ({
    getCachedGlobal: (slug: string) => async () =>
        slug === "site-settings" ? mocks.settings : contacts,
}));

import { SystemFooter } from "@/collections/Footers/PageFooter";
import { SystemHeader } from "@/collections/Headers/PageHeader";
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

// The wrapper that lays content out as if the header had zero height.
const zeroHeaderHeight = () =>
    Array.from(document.querySelectorAll<HTMLElement>("div")).find(
        (element) =>
            element.style.getPropertyValue("--site-header-height") === "0px",
    );

const renderTree = async (element: Promise<React.ReactNode>) => {
    // Resolve nested async server components before handing them to the DOM.
    const resolve = async (node: React.ReactNode): Promise<React.ReactNode> => {
        if (Array.isArray(node)) return Promise.all(node.map(resolve));
        if (!node || typeof node !== "object" || !("type" in node)) return node;
        const { type, props } = node as React.ReactElement<{
            children?: React.ReactNode;
        }>;
        // Hook-based client components stay with React; only await server ones.
        if (
            typeof type === "function" &&
            type.constructor.name === "AsyncFunction"
        ) {
            return resolve(
                await (type as (p: unknown) => Promise<React.ReactNode>)(props),
            );
        }
        const children = await Promise.all(
            ([] as React.ReactNode[])
                .concat(props.children ?? [])
                .map((child) => resolve(child)),
        );
        return { ...node, props: { ...props, children } } as React.ReactNode;
    };
    return render(<>{await resolve(await element)}</>);
};

beforeEach(() => {
    mocks.getCachedFooter.mockResolvedValue(footer);
    mocks.getCachedHeader.mockResolvedValue(header);
    mocks.settings.systemFooter = null;
    mocks.settings.systemHeader = null;
});
afterEach(() => {
    cleanup();
    vi.clearAllMocks();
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

describe("system pages footer", () => {
    it("uses the footer chosen in Site settings", async () => {
        mocks.settings.systemFooter = 7;

        await renderTree(SystemFooter({ locale: "en" }));

        expect(mocks.getCachedFooter).toHaveBeenCalledWith(7, "en");
        expect(screen.getByRole("contentinfo")).toBeTruthy();
    });

    it("renders nothing without a configured footer", async () => {
        await renderTree(SystemFooter({ locale: "cs" }));

        expect(screen.queryByRole("contentinfo")).toBeNull();
        expect(mocks.getCachedFooter).not.toHaveBeenCalled();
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

describe("system pages header", () => {
    it("uses the header chosen in Site settings", async () => {
        mocks.settings.systemHeader = 3;

        await renderTree(
            SystemHeader({ children: <main>404</main>, locale: "en" }),
        );

        expect(mocks.getCachedHeader).toHaveBeenCalledWith(3, "en");
        expect(screen.getByRole("banner")).toBeTruthy();
        expect(screen.getByRole("main")).toBeTruthy();
        expect(zeroHeaderHeight()).toBeUndefined();
    });

    it("renders the route without a header when none is configured", async () => {
        await renderTree(
            SystemHeader({ children: <main>404</main>, locale: "cs" }),
        );

        expect(mocks.getCachedHeader).not.toHaveBeenCalled();
        expect(screen.queryByRole("banner")).toBeNull();
        expect(zeroHeaderHeight()?.contains(screen.getByRole("main"))).toBe(
            true,
        );
    });
});
