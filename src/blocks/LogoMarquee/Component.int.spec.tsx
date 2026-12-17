import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { LogoMarqueeBlock as LogoMarqueeBlockProps } from "@/payload-types";

import { getLogoRepeats, LogoMarqueeBlock } from "./Component";

vi.mock("@/components/MediaAsset", () => ({
    MediaAsset: ({ alt }: { alt: string }) => (
        <span role="img" aria-label={alt} />
    ),
}));

const items = ["HP", "Lenovo", "Dell"].map((name) => ({
    id: name,
    logo: 1,
    name,
    url: `https://${name.toLowerCase()}.example`,
}));

const renderBlock = (props: Partial<LogoMarqueeBlockProps> = {}) =>
    render(
        <LogoMarqueeBlock
            blockType="logoMarquee"
            duration={40}
            eyebrow="Partneři"
            items={items as LogoMarqueeBlockProps["items"]}
            {...props}
        />,
    );

afterEach(cleanup);

describe("LogoMarqueeBlock", () => {
    it("repeats short lists so the strip is wider than the screen", () => {
        expect(getLogoRepeats(3)).toBe(4);
        expect(getLogoRepeats(12)).toBe(1);
        expect(getLogoRepeats(20)).toBe(1);

        const { container } = renderBlock();
        // 2 groups x 4 repeats x 3 logos; only the first list is announced.
        expect(container.querySelectorAll("[role=img]")).toHaveLength(24);
        expect(screen.getAllByRole("link")).toHaveLength(3);
        expect(screen.getAllByRole("img")).toHaveLength(3);
        const strip = container.querySelector<HTMLElement>("[style]");
        expect(
            strip?.style.getPropertyValue("--homepage-marquee-duration"),
        ).toBe("160s");
    });

    it("renders each logo once in a static row", () => {
        const { container } = renderBlock({ staticRow: true });
        expect(container.querySelectorAll("[role=img]")).toHaveLength(3);
        expect(screen.getAllByRole("link")).toHaveLength(3);
        expect(container.querySelector("[style]")).toBe(null);
    });
});
