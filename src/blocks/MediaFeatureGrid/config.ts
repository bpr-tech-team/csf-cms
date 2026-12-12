import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const MediaFeatureGrid: Block = {
    slug: "mediaFeatureGrid",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/media-feature-grid.webp",
                alt: adminFallbackText(
                    "csf:blocks:mediaFeatureGrid:thumbnailAlt",
                ),
            },
        },
    },
    interfaceName: "MediaFeatureGridBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:mediaFeatureGrid:anchorId:label"),
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:mediaFeatureGrid:heading:label"),
            required: true,
        },
        highlightedTextsField(),
        {
            name: "description",
            type: "textarea",
            label: adminText(
                "csf:blocks:mediaFeatureGrid:descriptionField:label",
            ),
        },
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:blocks:mediaFeatureGrid:items:singular",
                ),
                plural: adminText("csf:blocks:mediaFeatureGrid:items:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "media",
                    type: "upload",
                    admin: {
                        description: adminText(
                            "csf:blocks:mediaFeatureGrid:items:media:description",
                        ),
                    },
                    label: adminText(
                        "csf:blocks:mediaFeatureGrid:items:media:label",
                    ),
                    relationTo: "media",
                    required: true,
                },
                {
                    name: "title",
                    type: "text",
                    label: adminText(
                        "csf:blocks:mediaFeatureGrid:items:title:label",
                    ),
                    required: true,
                },
                {
                    name: "description",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:mediaFeatureGrid:items:descriptionField:label",
                    ),
                    required: true,
                },
            ],
            label: adminText("csf:blocks:mediaFeatureGrid:items:label"),
            maxRows: 4,
            minRows: 1,
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:mediaFeatureGrid:plural"),
        singular: adminText("csf:blocks:mediaFeatureGrid:singular"),
    },
};
