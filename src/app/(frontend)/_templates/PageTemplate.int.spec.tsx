import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ContactDetails, Footer, Page } from "@/payload-types";

const mocks = vi.hoisted(() => ({
    findPageBySlug: vi.fn(),
    getCachedFooter: vi.fn(),
    settings: { systemFooter: null as number | null },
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
vi.mock("@/components/SetHeaderTheme", () => ({ SetHeaderTheme: () => null }));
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
vi.mock("@/utilities/getGlobals", () => ({
    getCachedGlobal: (slug: string) => async () =>
        slug === "site-settings" ? mocks.settings : contacts,
}));

import { SystemFooter } from "@/collections/Footers/PageFooter";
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

const page = (footerRef: Page["footer"]) =>
    ({
        id: 1,
        title: "O nás",
        slug: "o-nas",
        pageType: "standard",
        layout: [],
        footer: footerRef,
    }) as unknown as Page;

const renderTree = async (element: Promise<React.ReactNode>) => {
    // Resolve nested async server components before handing them to the DOM.
    const resolve = async (node: React.ReactNode): Promise<React.ReactNode> => {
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
    mocks.settings.systemFooter = null;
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
