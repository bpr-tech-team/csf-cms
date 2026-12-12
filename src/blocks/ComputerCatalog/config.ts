import { blockSpacingFields } from "@/fields/blockSpacing";
import type { ArrayField, Block } from "payload";

import { ComputerAudience } from "@/blocks/ComputerAudience/config";
import { computerCategoriesField } from "@/fields/computerCatalog";
import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminFallbackText, adminText } from "@/i18n/admin";

const audienceFields = (
    ComputerAudience.fields.find(
        (field) => "name" in field && field.name === "items",
    ) as ArrayField
).fields;

export const ComputerCatalog: Block = {
    slug: "computerCatalog",
    interfaceName: "ComputerCatalogBlock",
    labels: {
        singular: adminText("csf:blocks:computerCatalog:singular"),
        plural: adminText("csf:blocks:computerCatalog:plural"),
    },
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/computer-product-catalog.webp",
                alt: adminFallbackText(
                    "csf:blocks:computerCatalog:thumbnailAlt",
                ),
            },
        },
    },
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:computerCatalog:anchorId:label"),
        },
        {
            name: "navigationHeading",
            type: "textarea",
            required: true,
            defaultValue: "Čemu se věnujete?",
            label: adminText(
                "csf:blocks:computerCatalog:navigationHeading:label",
            ),
        },
        highlightedTextsField({ dbName: "pc_heading_highlights" }),
        {
            name: "audiences",
            type: "array",
            dbName: "pc_audiences",
            required: true,
            minRows: 1,
            maxRows: 8,
            admin: {
                initCollapsed: true,
                description: adminText(
                    "csf:blocks:computerCatalog:audiences:description",
                ),
            },
            label: adminText("csf:blocks:computerCatalog:audiences:label"),
            labels: {
                singular: adminText(
                    "csf:blocks:computerCatalog:audiences:singular",
                ),
                plural: adminText(
                    "csf:blocks:computerCatalog:audiences:plural",
                ),
            },
            fields: [
                ...audienceFields.map((field) =>
                    "name" in field && field.name === "highlightedTexts"
                        ? highlightedTextsField({
                              dbName: "pc_audience_highlights",
                          })
                        : field,
                ),
                computerCategoriesField({
                    categories: "pc_categories",
                    highlights: "pc_category_highlights",
                    products: "pc_products",
                    specs: "pc_specs",
                }),
            ],
        },
    ],
};
