import { blockSpacingFields } from "@/fields/blockSpacing";
import { contentIcon } from "@/fields/contentIcon";
import type { Block } from "payload";

import { homepageSectionIntro } from "@/fields/homepageSection";
import { link } from "@/fields/link";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ProductsGrid: Block = {
    slug: "productsGrid",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/homepage.products.webp",
                alt: adminFallbackText("csf:blocks:productsGrid:thumbnailAlt"),
            },
        },
    },
    interfaceName: "ProductsGridBlock",
    fields: [
        blockSpacingFields(),
        ...homepageSectionIntro(),
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText("csf:blocks:productsGrid:items:singular"),
                plural: adminText("csf:blocks:productsGrid:items:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "image",
                    type: "upload",
                    label: adminText(
                        "csf:blocks:productsGrid:items:image:label",
                    ),
                    relationTo: "media",
                },
                contentIcon({ required: true }),
                {
                    name: "title",
                    type: "text",
                    label: adminText(
                        "csf:blocks:productsGrid:items:title:label",
                    ),
                    required: true,
                },
                {
                    name: "description",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:productsGrid:items:descriptionField:label",
                    ),
                    required: true,
                },
                link({ appearances: false, disableLabel: true }),
            ],
            label: adminText("csf:blocks:productsGrid:items:label"),
            maxRows: 6,
            minRows: 1,
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:productsGrid:plural"),
        singular: adminText("csf:blocks:productsGrid:singular"),
    },
};
