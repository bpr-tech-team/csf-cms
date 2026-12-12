import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const EditorialColumns: Block = {
    slug: "editorialColumns",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/editorial-columns.webp",
                alt: adminFallbackText(
                    "csf:blocks:editorialColumns:thumbnailAlt",
                ),
            },
        },
    },
    interfaceName: "EditorialColumnsBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:editorialColumns:anchorId:label"),
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:editorialColumns:heading:label"),
            required: true,
        },
        highlightedTextsField(),
        {
            name: "columns",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:blocks:editorialColumns:columns:singular",
                ),
                plural: adminText("csf:blocks:editorialColumns:columns:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "richText",
                    type: "richText",
                    label: adminText(
                        "csf:blocks:editorialColumns:columns:richText:label",
                    ),
                    required: true,
                },
            ],
            label: adminText("csf:blocks:editorialColumns:columns:label"),
            maxRows: 3,
            minRows: 1,
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:editorialColumns:plural"),
        singular: adminText("csf:blocks:editorialColumns:singular"),
    },
};
