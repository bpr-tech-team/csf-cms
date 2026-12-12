import { blockSpacingFields } from "@/fields/blockSpacing";
import { contentIcon } from "@/fields/contentIcon";
import type { Block } from "payload";

import { homepageSectionIntro } from "@/fields/homepageSection";
import { link } from "@/fields/link";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ServicesGrid: Block = {
    slug: "servicesGrid",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/homepage.services.webp",
                alt: adminFallbackText("csf:blocks:servicesGrid:thumbnailAlt"),
            },
        },
    },
    interfaceName: "ServicesGridBlock",
    fields: [
        blockSpacingFields(),
        ...homepageSectionIntro(),
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText("csf:blocks:servicesGrid:items:singular"),
                plural: adminText("csf:blocks:servicesGrid:items:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                contentIcon({ required: true }),
                {
                    name: "title",
                    type: "text",
                    label: adminText(
                        "csf:blocks:servicesGrid:items:title:label",
                    ),
                    required: true,
                },
                {
                    name: "description",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:servicesGrid:items:descriptionField:label",
                    ),
                    required: true,
                },
                link({ appearances: false, disableLabel: true }),
            ],
            label: adminText("csf:blocks:servicesGrid:items:label"),
            maxRows: 6,
            minRows: 1,
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:servicesGrid:plural"),
        singular: adminText("csf:blocks:servicesGrid:singular"),
    },
};
