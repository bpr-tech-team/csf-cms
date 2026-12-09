import type { DefaultTypedEditorState } from "@payloadcms/richtext-lexical";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { afterEach, describe, expect, it } from "vitest";

import { Form } from "@/components/ui/form";

import { Checkbox } from "./index";

const text = (value: string) => ({
    type: "text",
    text: value,
    format: 0,
    style: "",
    mode: "normal",
    detail: 0,
    version: 1,
});

const consentLabel = {
    root: {
        type: "root",
        format: "",
        indent: 0,
        version: 1,
        direction: null,
        children: [
            {
                type: "paragraph",
                format: "",
                indent: 0,
                version: 1,
                direction: null,
                textFormat: 0,
                children: [
                    text("Souhlasím se "),
                    {
                        type: "link",
                        format: "",
                        indent: 0,
                        version: 3,
                        direction: null,
                        fields: {
                            linkType: "internal",
                            newTab: false,
                            doc: {
                                relationTo: "pages",
                                value: {
                                    id: 38,
                                    slug: "prohlaseni-osobni-udaje",
                                    pageType: "standard",
                                },
                            },
                        },
                        children: [text("zpracováním osobních údajů")],
                    },
                ],
            },
        ],
    },
} as unknown as DefaultTypedEditorState;

const CheckboxForm = (props: {
    label: string;
    richLabel?: DefaultTypedEditorState | null;
}) => {
    const form = useForm();
    return (
        <Form {...form}>
            <Checkbox
                blockType="checkbox"
                control={form.control}
                name="souhlas"
                required
                {...props}
            />
        </Form>
    );
};

describe("Checkbox", () => {
    afterEach(cleanup);

    it("shows the rich label with a page link that does not tick the box", () => {
        render(<CheckboxForm label="Souhlas" richLabel={consentLabel} />);

        const link = screen.getByRole("link", {
            name: "zpracováním osobních údajů",
        });
        expect(link.getAttribute("href")).toBe("/prohlaseni-osobni-udaje");
        expect(screen.queryByText("Souhlas")).toBeNull();

        // Inline content only, so the required mark stays on the text's line.
        const label = link.closest("label")!;
        expect(label.querySelector("p, div, .block")).toBeNull();
        expect(label.lastElementChild?.textContent).toBe("*");

        const checkbox = screen.getByRole("checkbox", {
            name: /Souhlasím se zpracováním osobních údajů/,
        });
        fireEvent.click(link);
        expect(checkbox.getAttribute("aria-checked")).toBe("false");
    });

    it("falls back to the plain label", () => {
        render(<CheckboxForm label="Souhlasím" richLabel={null} />);

        expect(
            screen.getByRole("checkbox", { name: /Souhlasím/ }),
        ).toBeTruthy();
        expect(screen.queryByRole("link")).toBeNull();
    });
});
