import { afterEach, beforeAll, describe, expect, it } from "vitest";

import { keepAboveModalDialogs } from "./modalDialogOverlay";

const flushMutations = () => new Promise((resolve) => setTimeout(resolve));

// jsdom has neither the dialog methods nor the :modal selector.
const modalDialogs = new WeakSet<Element>();

beforeAll(() => {
    const dialog = HTMLDialogElement.prototype;
    const matches = Element.prototype.matches;
    dialog.show = function (this: HTMLDialogElement) {
        this.setAttribute("open", "");
    };
    dialog.showModal = function (this: HTMLDialogElement) {
        modalDialogs.add(this);
        this.setAttribute("open", "");
    };
    dialog.close = function (this: HTMLDialogElement) {
        modalDialogs.delete(this);
        this.removeAttribute("open");
    };
    Element.prototype.matches = function (this: Element, selector: string) {
        if (selector === ":modal") return modalDialogs.has(this);
        return matches.call(this, selector);
    };
});

describe("keepAboveModalDialogs", () => {
    let stop: (() => void) | undefined;

    afterEach(() => {
        stop?.();
        document.body.replaceChildren();
    });

    it("moves the overlay into an open modal dialog and back", async () => {
        const overlay = document.createElement("div");
        const dialog = document.createElement("dialog");
        document.body.append(dialog);
        stop = keepAboveModalDialogs(overlay);
        expect(overlay.parentElement).toBe(document.body);

        dialog.showModal();
        await flushMutations();
        expect(overlay.parentElement).toBe(dialog);

        dialog.close();
        await flushMutations();
        expect(overlay.parentElement).toBe(document.body);
    });

    it("ignores a dialog opened without being modal", async () => {
        const overlay = document.createElement("div");
        const dialog = document.createElement("dialog");
        document.body.append(dialog);
        stop = keepAboveModalDialogs(overlay);

        dialog.show();
        await flushMutations();
        expect(overlay.parentElement).toBe(document.body);
    });

    it("puts the overlay back when the open dialog is removed", async () => {
        const overlay = document.createElement("div");
        const dialog = document.createElement("dialog");
        document.body.append(dialog);
        stop = keepAboveModalDialogs(overlay);
        dialog.showModal();
        await flushMutations();

        dialog.remove();
        await flushMutations();
        expect(overlay.parentElement).toBe(document.body);
    });
});
