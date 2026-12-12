import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { link } from "@/fields/link";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const CenteredCTA: Block = {
    slug: "centeredCta",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/cta.webp",
                alt: adminFallbackText("csf:blocks:centeredCta:thumbnailAlt"),
            },
        },
    },
    interfaceName: "CenteredCtaBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "theme",
            type: "radio",
            defaultValue: "dark",
            admin: { layout: "horizontal" },
            label: adminText("csf:blocks:centeredCta:theme:label"),
            options: [
                {
                    label: adminText(
                        "csf:blocks:centeredCta:theme:options:light",
                    ),
                    value: "light",
                },
                {
                    label: adminText(
                        "csf:blocks:centeredCta:theme:options:dark",
                    ),
                    value: "dark",
                },
            ],
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:centeredCta:heading:label"),
            required: true,
        },
        link({ appearances: ["default"] }),
        {
            name: "backgroundMedia",
            type: "upload",
            admin: {
                description: adminText(
                    "csf:blocks:centeredCta:backgroundMedia:description",
                ),
            },
            label: adminText("csf:blocks:centeredCta:backgroundMedia:label"),
            relationTo: "media",
        },
    ],
    labels: {
        plural: adminText("csf:blocks:centeredCta:plural"),
        singular: adminText("csf:blocks:centeredCta:singular"),
    },
};
