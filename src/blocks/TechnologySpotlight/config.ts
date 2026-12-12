import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const TechnologySpotlight: Block = {
    slug: "technologySpotlight",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/technology-spotlight.webp",
                alt: adminFallbackText(
                    "csf:blocks:technologySpotlight:thumbnailAlt",
                ),
            },
        },
    },
    interfaceName: "TechnologySpotlightBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:technologySpotlight:anchorId:label"),
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:technologySpotlight:heading:label"),
            required: true,
        },
        highlightedTextsField(),
        {
            name: "description",
            type: "textarea",
            label: adminText(
                "csf:blocks:technologySpotlight:descriptionField:label",
            ),
        },
        {
            name: "logos",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:blocks:technologySpotlight:logos:singular",
                ),
                plural: adminText(
                    "csf:blocks:technologySpotlight:logos:plural",
                ),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "logo",
                    type: "upload",
                    label: adminText(
                        "csf:blocks:technologySpotlight:logos:logo:label",
                    ),
                    relationTo: "media",
                    required: true,
                },
                {
                    name: "name",
                    type: "text",
                    label: adminText(
                        "csf:blocks:technologySpotlight:logos:name:label",
                    ),
                    required: true,
                },
            ],
            label: adminText("csf:blocks:technologySpotlight:logos:label"),
            maxRows: 4,
            minRows: 1,
            required: true,
        },
        {
            name: "supportingMedia",
            type: "upload",
            label: adminText(
                "csf:blocks:technologySpotlight:supportingMedia:label",
            ),
            relationTo: "media",
        },
    ],
    labels: {
        plural: adminText("csf:blocks:technologySpotlight:plural"),
        singular: adminText("csf:blocks:technologySpotlight:singular"),
    },
};
