import {
    act,
    cleanup,
    fireEvent,
    render,
    screen,
} from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { frontendMessages } from "@/i18n/frontend";
import type { Header } from "@/payload-types";

const navigation = vi.hoisted(() => ({ pathname: "/o-nas" }));

vi.mock("next/navigation", () => ({
    usePathname: () => navigation.pathname,
}));

import { HeaderClient } from "./Component.client";

const header: Header = {
    id: 3,
    title: "Hlavní",
    customerZoneType: "link",
    contactLink: { label: "Kontakt" },
    createdAt: "2026-12-12",
    updatedAt: "2026-12-12",
};

const menuButton = () =>
    screen.getByRole("button", { name: frontendMessages.cs.menuOpen });

// jsdom implements neither modal dialogs nor media queries.
beforeAll(() => {
    HTMLDialogElement.prototype.showModal = function () {
        this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
        this.open = false;
    };
    window.matchMedia = (query: string) =>
        ({
            matches: false,
            media: query,
            addEventListener: () => {},
            removeEventListener: () => {},
        }) as unknown as MediaQueryList;
});

afterEach(() => {
    cleanup();
    navigation.pathname = "/o-nas";
});

describe("header navigation state", () => {
    it("starts a new route with the menu closed, without a link click", () => {
        const { rerender } = render(<HeaderClient data={header} locale="cs" />);
        fireEvent.click(menuButton());
        expect(menuButton().getAttribute("aria-expanded")).toBe("true");

        // Browser back/forward changes the path without clicking a menu link.
        navigation.pathname = "/kontakt";
        act(() => rerender(<HeaderClient data={header} locale="cs" />));

        expect(menuButton().getAttribute("aria-expanded")).toBe("false");
    });

    it("keeps the menu open while the route stays the same", () => {
        const { rerender } = render(<HeaderClient data={header} locale="cs" />);
        fireEvent.click(menuButton());

        act(() => rerender(<HeaderClient data={header} locale="cs" />));

        expect(menuButton().getAttribute("aria-expanded")).toBe("true");
    });
});
