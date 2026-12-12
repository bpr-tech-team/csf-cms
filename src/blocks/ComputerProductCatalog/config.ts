import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { computerCategoriesField } from "@/fields/computerCatalog";

import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ComputerProductCatalog: Block = {
    slug: "computerProductCatalog",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/computer-product-catalog.webp",
                alt: adminFallbackText(
                    "csf:blocks:computerProductCatalog:thumbnailAlt",
                ),
            },
        },
    },
    interfaceName: "ComputerProductCatalogBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            admin: {
                description: adminText(
                    "csf:blocks:computerProductCatalog:anchorId:description",
                ),
            },
            label: adminText(
                "csf:blocks:computerProductCatalog:anchorId:label",
            ),
        },
        {
            name: "navigationHeading",
            type: "textarea",
            label: adminText(
                "csf:blocks:computerProductCatalog:navigationHeading:label",
            ),
            required: true,
        },
        highlightedTextsField(),
        computerCategoriesField({
            categories: "pages_computer_catalog_categories",
            highlights: "pages_computer_catalog_category_highlights",
            products: "pages_computer_catalog_products",
            specs: "pages_computer_catalog_specs",
        }),
    ],
    labels: {
        plural: adminText("csf:blocks:computerProductCatalog:plural"),
        singular: adminText("csf:blocks:computerProductCatalog:singular"),
    },
};
