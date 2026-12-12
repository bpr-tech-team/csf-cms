import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";
import { sectionDividerField } from "@/fields/sectionDivider";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ServiceSectionIntro: Block = {
    slug: "serviceSectionIntro",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/heading-description.png",
                alt: adminFallbackText(
                    "csf:blocks:serviceSectionIntro:thumbnailAlt",
                ),
            },
        },
    },
    interfaceName: "ServiceSectionIntroBlock",
    fields: [
        blockSpacingFields(),
        sectionDividerField("line"),
        {
            name: "anchorId",
            type: "text",
            admin: {
                description: adminText(
                    "csf:blocks:serviceSectionIntro:anchorId:description",
                ),
            },
            label: adminText("csf:blocks:serviceSectionIntro:anchorId:label"),
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:serviceSectionIntro:heading:label"),
            required: true,
        },
        {
            name: "description",
            type: "textarea",
            label: adminText(
                "csf:blocks:serviceSectionIntro:descriptionField:label",
            ),
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:serviceSectionIntro:plural"),
        singular: adminText("csf:blocks:serviceSectionIntro:singular"),
    },
};
