import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const LogoMarquee: Block = {
    slug: "logoMarquee",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/partners-carousel.webp",
                alt: adminFallbackText("csf:blocks:logoMarquee:thumbnailAlt"),
            },
        },
    },
    interfaceName: "LogoMarqueeBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "eyebrow",
            type: "text",
            label: adminText("csf:blocks:logoMarquee:eyebrow:label"),
            required: true,
        },
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText("csf:blocks:logoMarquee:items:singular"),
                plural: adminText("csf:blocks:logoMarquee:items:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "logo",
                    type: "upload",
                    label: adminText("csf:blocks:logoMarquee:items:logo:label"),
                    relationTo: "media",
                    required: true,
                },
                {
                    name: "name",
                    type: "text",
                    label: adminText("csf:blocks:logoMarquee:items:name:label"),
                    required: true,
                },
                {
                    name: "url",
                    type: "text",
                    label: adminText("csf:blocks:logoMarquee:items:url:label"),
                },
            ],
            label: adminText("csf:blocks:logoMarquee:items:label"),
            maxRows: 20,
            minRows: 1,
            required: true,
        },
        {
            name: "staticRow",
            type: "checkbox",
            defaultValue: false,
            label: adminText("csf:blocks:logoMarquee:staticRow:label"),
            admin: {
                description: adminText(
                    "csf:blocks:logoMarquee:staticRow:description",
                ),
            },
        },
        {
            name: "duration",
            type: "number",
            admin: {
                condition: (_, siblingData) => !siblingData?.staticRow,
                description: adminText(
                    "csf:blocks:logoMarquee:duration:description",
                ),
            },
            defaultValue: 40,
            label: adminText("csf:blocks:logoMarquee:duration:label"),
            max: 120,
            min: 10,
            required: true,
        },
        {
            name: "pauseOnHover",
            type: "checkbox",
            defaultValue: true,
            label: adminText("csf:blocks:logoMarquee:pauseOnHover:label"),
            admin: {
                condition: (_, siblingData) => !siblingData?.staticRow,
            },
        },
    ],
    labels: {
        plural: adminText("csf:blocks:logoMarquee:plural"),
        singular: adminText("csf:blocks:logoMarquee:singular"),
    },
};
