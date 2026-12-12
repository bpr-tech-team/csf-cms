import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ComputerAudience: Block = {
    slug: "computerAudience",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/computer-audience.webp",
                alt: adminFallbackText(
                    "csf:blocks:computerAudience:thumbnailAlt",
                ),
            },
        },
    },
    interfaceName: "ComputerAudienceBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            admin: {
                description: adminText(
                    "csf:blocks:computerAudience:anchorId:description",
                ),
            },
            label: adminText("csf:blocks:computerAudience:anchorId:label"),
        },
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:blocks:computerAudience:items:singular",
                ),
                plural: adminText("csf:blocks:computerAudience:items:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "title",
                    type: "text",
                    label: adminText(
                        "csf:blocks:computerAudience:items:title:label",
                    ),
                    required: true,
                },
                {
                    name: "summary",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:computerAudience:items:summary:label",
                    ),
                    required: true,
                },
                {
                    name: "heading",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:computerAudience:items:heading:label",
                    ),
                    required: true,
                },
                highlightedTextsField(),
                {
                    name: "description",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:computerAudience:items:descriptionField:label",
                    ),
                    required: true,
                },
            ],
            label: adminText("csf:blocks:computerAudience:items:label"),
            maxRows: 8,
            minRows: 1,
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:computerAudience:plural"),
        singular: adminText("csf:blocks:computerAudience:singular"),
    },
};
