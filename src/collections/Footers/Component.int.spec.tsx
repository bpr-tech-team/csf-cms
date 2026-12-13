import { cleanup, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type {
    ContactDetails,
    Footer as FooterData,
    FooterContactsBlock,
    Page,
} from "@/payload-types";
import { renderServerTree } from "@/testing/renderServerTree";

vi.mock("@payload-config", () => ({ default: {} }));

import { Footer } from "./Component";

type ContactItem = NonNullable<FooterContactsBlock["items"]>[number];

const contacts = { id: 1, phone: "+420 123 456 789" } as ContactDetails;
const euPage = { id: 12, slug: "eu-projekty" } as Page;
const icon: ContactItem["icon"] = {
    source: "fontawesome",
    fontAwesome: "solid/flag",
};

const footerWith = (items: ContactItem[]): FooterData => ({
    id: 3,
    title: "O nás",
    layout: [
        {
            id: "column",
            heading: "Kontakty",
            content: [{ blockType: "footerContacts", id: "contacts", items }],
        },
    ],
    createdAt: "2026-12-12",
    updatedAt: "2026-12-12",
});

const renderFooter = (items: ContactItem[], locale: "cs" | "en" = "cs") =>
    renderServerTree(
        <Footer contacts={contacts} data={footerWith(items)} locale={locale} />,
    );

afterEach(cleanup);

describe("Footer contacts link row", () => {
    it("links a site page with its label and icon, without a new tab", async () => {
        await renderFooter([
            {
                id: "phone",
                kind: "phone",
                icon: { source: "fontawesome", fontAwesome: "solid/phone" },
            },
            {
                id: "eu",
                kind: "link",
                icon,
                link: {
                    type: "reference",
                    reference: { relationTo: "pages", value: euPage },
                    label: "Projekty EU",
                },
            },
        ]);

        const link = screen.getByRole("link", { name: "Projekty EU" });
        expect(link.getAttribute("href")).toBe("/eu-projekty");
        expect(link.getAttribute("target")).toBeNull();
        expect(link.className).toBe(
            screen.getByRole("link", { name: /123 456/ }).className,
        );
        // The link row follows the phone inside the same contacts list.
        expect(link.closest("address")?.lastElementChild).toBe(link);
    });

    it("prefixes the page path with the locale", async () => {
        await renderFooter(
            [
                {
                    id: "eu",
                    kind: "link",
                    icon,
                    link: {
                        type: "reference",
                        reference: { relationTo: "pages", value: euPage },
                        label: "EU projects",
                    },
                },
            ],
            "en",
        );

        expect(
            screen
                .getByRole("link", { name: "EU projects" })
                .getAttribute("href"),
        ).toBe("/en/eu-projekty");
    });

    it("opens a custom URL in a new tab only when chosen", async () => {
        await renderFooter([
            {
                id: "external",
                kind: "link",
                icon,
                link: {
                    type: "custom",
                    url: "https://ec.europa.eu",
                    newTab: true,
                    label: "Evropská komise",
                },
            },
            {
                id: "same-tab",
                kind: "link",
                icon,
                link: {
                    type: "custom",
                    url: "https://example.cz",
                    label: "Stejná karta",
                },
            },
        ]);

        const external = screen.getByRole("link", { name: "Evropská komise" });
        expect(external.getAttribute("href")).toBe("https://ec.europa.eu");
        expect(external.getAttribute("target")).toBe("_blank");
        expect(external.getAttribute("rel")).toBe("noopener noreferrer");
        expect(
            screen
                .getByRole("link", { name: "Stejná karta" })
                .getAttribute("target"),
        ).toBeNull();
    });

    it("skips a link row without a valid href or label", async () => {
        await renderFooter([
            {
                id: "unresolved-page",
                kind: "link",
                icon,
                link: {
                    type: "reference",
                    reference: { relationTo: "pages", value: 12 },
                    label: "Nenačtená stránka",
                },
            },
            {
                id: "empty-url",
                kind: "link",
                icon,
                link: { type: "custom", url: "", label: "Bez adresy" },
            },
            {
                id: "no-label",
                kind: "link",
                icon,
                link: { type: "custom", url: "/eu-projekty", label: " " },
            },
        ]);

        expect(screen.queryByRole("link")).toBeNull();
        expect(screen.queryByText("Nenačtená stránka")).toBeNull();
        expect(screen.queryByText("Bez adresy")).toBeNull();
    });
});
