import { afterEach, describe, expect, it, vi } from "vitest";

import { isInViewport } from "./isInViewport";

const element = (top: number, height: number, width = 100) => {
    const node = document.createElement("div");
    vi.spyOn(node, "getBoundingClientRect").mockReturnValue({
        top,
        bottom: top + height,
        left: 0,
        right: width,
        width,
        height,
        x: 0,
        y: top,
        toJSON: () => ({}),
    });
    return node;
};

afterEach(() => {
    vi.restoreAllMocks();
});

describe("isInViewport", () => {
    it("is true when any part of the element is on screen", () => {
        expect(isInViewport(element(0, 10))).toBe(true);
        expect(isInViewport(element(-50, 60))).toBe(true);
        expect(isInViewport(element(window.innerHeight - 1, 200))).toBe(true);
    });

    it("is false above, below, or for an element that is not laid out", () => {
        expect(isInViewport(element(-60, 60))).toBe(false);
        expect(isInViewport(element(window.innerHeight, 200))).toBe(false);
        expect(isInViewport(element(10, 0, 0))).toBe(false);
    });
});
