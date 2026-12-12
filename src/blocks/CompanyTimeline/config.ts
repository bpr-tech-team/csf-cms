import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { homepageSectionIntro } from "@/fields/homepageSection";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const CompanyTimeline: Block = {
    slug: "companyTimeline",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/company-timeline.webp",
                alt: adminFallbackText(
                    "csf:blocks:companyTimeline:thumbnailAlt",
                ),
            },
        },
    },
    interfaceName: "CompanyTimelineBlock",
    fields: [
        blockSpacingFields(),
        ...homepageSectionIntro(),
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:blocks:companyTimeline:items:singular",
                ),
                plural: adminText("csf:blocks:companyTimeline:items:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "year",
                    type: "text",
                    label: adminText(
                        "csf:blocks:companyTimeline:items:year:label",
                    ),
                    required: true,
                },
                {
                    name: "title",
                    type: "text",
                    label: adminText(
                        "csf:blocks:companyTimeline:items:title:label",
                    ),
                    required: true,
                },
                {
                    name: "description",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:companyTimeline:items:descriptionField:label",
                    ),
                    required: true,
                },
            ],
            label: adminText("csf:blocks:companyTimeline:items:label"),
            maxRows: 12,
            minRows: 2,
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:companyTimeline:plural"),
        singular: adminText("csf:blocks:companyTimeline:singular"),
    },
};
