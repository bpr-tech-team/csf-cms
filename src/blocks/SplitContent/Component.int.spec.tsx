import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { SplitContentBlock as SplitContentProps } from "@/payload-types";

import { SplitContentBlock } from "./Component";

vi.mock("@/components/ContentReveal/lazy", () => ({
    ContentReveal: ({ children }: { children: React.ReactNode }) => (
        <div>{children}</div>
    ),
}));

const richText = (text: string): SplitContentProps["richText"] => ({
    root: {
        type: "root",
        children: [
            {
                type: "paragraph",
                version: 1,
                children: [{ type: "text", version: 1, text }],
            },
        ],
        direction: null,
        format: "",
        indent: 0,
        version: 1,
    },
});

const renderBlock = (props: Partial<SplitContentProps>) =>
    render(
        <SplitContentBlock
            blockType="splitContent"
            theme="light"
            sectionHeading="GateGuard."
            divider="line"
            heading="Benefits"
            icon={{ source: "fontawesome", fontAwesome: "fas:shield" }}
            richText={richText("Content")}
            media={1}
            mediaPosition="left"
            {...props}
        />,
    );

const follows = (first: Element, second: Element) =>
    Boolean(
        first.compareDocumentPosition(second) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    );

describe("SplitContentBlock intro", () => {
    afterEach(cleanup);

    it("renders between the section heading and the divider", () => {
        const { container } = renderBlock({ intro: richText("Intro") });
        const intro = screen.getByText("Intro");
        const divider = container.querySelector("[data-section-divider]")!;

        expect(follows(screen.getByRole("heading", { level: 2 }), intro)).toBe(
            true,
        );
        expect(follows(intro, divider)).toBe(true);
    });

    it("adds no extra rich text when empty", () => {
        const { container } = renderBlock({ intro: null });

        expect(container.querySelectorAll(".payload-richtext")).toHaveLength(1);
    });

    it("keeps the intro when the divider is turned off", () => {
        const { container } = renderBlock({
            intro: richText("Intro"),
            divider: "none",
        });

        expect(screen.getByText("Intro")).toBeTruthy();
        expect(container.querySelector("[data-section-divider]")).toBeNull();
    });
});
