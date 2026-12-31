import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { highlightedTextsField } from "@/fields/highlightedTexts";
import { sectionDividerField } from "@/fields/sectionDivider";
import { contentIcon } from "@/fields/contentIcon";
import { defaultContentHeadingIcon } from "@/utilities/contentIcon";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const SplitContent: Block = {
    slug: "splitContent",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/split-content.webp",
                alt: adminFallbackText("csf:blocks:splitContent:thumbnailAlt"),
            },
        },
    },
    interfaceName: "SplitContentBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            admin: {
                description: adminText(
                    "csf:blocks:splitContent:anchorId:description",
                ),
            },
            label: adminText("csf:blocks:splitContent:anchorId:label"),
        },
        {
            name: "theme",
            type: "select",
            defaultValue: "light",
            label: adminText("csf:blocks:splitContent:theme:label"),
            options: [
                {
                    label: adminText(
                        "csf:blocks:splitContent:theme:options:light",
                    ),
                    value: "light",
                },
                {
                    label: adminText(
                        "csf:blocks:splitContent:theme:options:dark",
                    ),
                    value: "dark",
                },
            ],
            required: true,
        },
        {
            name: "sectionHeading",
            type: "textarea",
            label: adminText("csf:blocks:splitContent:sectionHeading:label"),
        },
        highlightedTextsField({
            condition: (_, { sectionHeading } = {}) => Boolean(sectionHeading),
        }),
        {
            name: "intro",
            type: "richText",
            admin: {
                condition: (_, { sectionHeading } = {}) =>
                    Boolean(sectionHeading),
            },
            label: adminText("csf:blocks:splitContent:intro:label"),
        },
        sectionDividerField("line"),
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:splitContent:heading:label"),
            required: true,
        },
        contentIcon({
            required: true,
            defaultFontAwesome: defaultContentHeadingIcon,
        }),
        {
            name: "richText",
            type: "richText",
            label: adminText("csf:blocks:splitContent:richText:label"),
            required: true,
        },
        {
            name: "media",
            type: "upload",
            admin: {
                description: adminText(
                    "csf:blocks:splitContent:media:description",
                ),
            },
            label: adminText("csf:blocks:splitContent:media:label"),
            relationTo: "media",
            required: true,
        },
        {
            name: "mediaPosition",
            type: "select",
            defaultValue: "right",
            label: adminText("csf:blocks:splitContent:mediaPosition:label"),
            options: [
                {
                    label: adminText(
                        "csf:blocks:splitContent:mediaPosition:options:left",
                    ),
                    value: "left",
                },
                {
                    label: adminText(
                        "csf:blocks:splitContent:mediaPosition:options:right",
                    ),
                    value: "right",
                },
            ],
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:splitContent:plural"),
        singular: adminText("csf:blocks:splitContent:singular"),
    },
};
