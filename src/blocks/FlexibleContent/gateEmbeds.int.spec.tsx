import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { GatedHTML } from "./GatedHTML";
import { gateEmbeds } from "./gateEmbeds";
import { sanitizeFlexibleHTML } from "./sanitizeHTML";

const gate = (html: string) => gateEmbeds(sanitizeFlexibleHTML(html), "cs");
const video =
    '<p>Text</p><iframe src="https://www.youtube.com/embed/example?a=1&amp;b=2" title="Video" width="560" height="315"></iframe>';

describe("embeds in flexible HTML", () => {
    afterEach(cleanup);

    it("loads an embed only after the visitor asks for it", () => {
        const { container } = render(<GatedHTML html={gate(video + video)} />);
        expect(container.querySelector("iframe")).toBeNull();
        expect(container.textContent).toContain("www.youtube.com");

        fireEvent.click(
            screen.getAllByRole("button", { name: "Načíst obsah" })[0],
        );
        const iframes = container.querySelectorAll("iframe");
        expect(iframes).toHaveLength(1);
        expect(iframes[0].src).toBe(
            "https://www.youtube.com/embed/example?a=1&b=2",
        );
        expect(iframes[0].getAttribute("sandbox")).toBe(
            "allow-scripts allow-presentation allow-same-origin",
        );
        expect(screen.getAllByRole("button")).toHaveLength(1);
    });

    it.each([
        ["HTTPS://WWW.YOUTUBE.COM/embed/a", "youtube"],
        ["https://www.youtube.com:x@example.com/embed/a", ""],
    ])("recognizes the provider of %s", (src, service) => {
        const container = document.createElement("div");
        container.innerHTML = gate(`<iframe src="${src}"></iframe>`);
        expect(container.querySelector("iframe")).toBeNull();
        expect(
            container
                .querySelector("[data-embed-notice]")
                ?.getAttribute("data-embed-notice"),
        ).toBe(service);
    });

    it("leaves HTML without third-party embeds unchanged", () => {
        const html = sanitizeFlexibleHTML('<p>Text</p><img src="/a.webp">');
        expect(gateEmbeds(html, "cs")).toBe(html);
    });
});
