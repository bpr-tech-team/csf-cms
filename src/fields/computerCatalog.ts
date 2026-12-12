import type { ArrayField } from "payload";
import { highlightedTextsField } from "./highlightedTexts";
import { adminText } from "@/i18n/admin";

type CatalogTableNames = {
    categories: string;
    highlights: string;
    products: string;
    specs: string;
};

export const computerCategoriesField = (
    names: CatalogTableNames,
): ArrayField => ({
    name: "categories",
    type: "array",
    labels: {
        singular: adminText("csf:fields:computerCatalog:categories:singular"),
        plural: adminText("csf:fields:computerCatalog:categories:plural"),
    },
    dbName: names.categories,
    admin: {
        initCollapsed: true,
    },
    fields: [
        {
            name: "label",
            type: "text",
            label: adminText(
                "csf:fields:computerCatalog:categories:labelField:label",
            ),
            required: true,
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText(
                "csf:fields:computerCatalog:categories:heading:label",
            ),
            required: true,
        },
        highlightedTextsField({
            dbName: names.highlights,
        }),
        {
            name: "products",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:fields:computerCatalog:categories:products:singular",
                ),
                plural: adminText(
                    "csf:fields:computerCatalog:categories:products:plural",
                ),
            },
            dbName: names.products,
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "image",
                    type: "upload",
                    label: adminText(
                        "csf:fields:computerCatalog:categories:products:image:label",
                    ),
                    relationTo: "media",
                    required: true,
                },
                {
                    name: "name",
                    type: "text",
                    label: adminText(
                        "csf:fields:computerCatalog:categories:products:name:label",
                    ),
                    required: true,
                },
                {
                    name: "summary",
                    type: "textarea",
                    label: adminText(
                        "csf:fields:computerCatalog:categories:products:summary:label",
                    ),
                    required: true,
                },
                {
                    name: "specifications",
                    type: "array",
                    labels: {
                        singular: adminText(
                            "csf:fields:computerCatalog:categories:products:specifications:singular",
                        ),
                        plural: adminText(
                            "csf:fields:computerCatalog:categories:products:specifications:plural",
                        ),
                    },
                    dbName: names.specs,
                    admin: {
                        initCollapsed: true,
                    },
                    fields: [
                        {
                            name: "label",
                            type: "text",
                            label: adminText(
                                "csf:fields:computerCatalog:categories:products:specifications:labelField:label",
                            ),
                            required: true,
                        },
                        {
                            name: "value",
                            type: "textarea",
                            label: adminText(
                                "csf:fields:computerCatalog:categories:products:specifications:value:label",
                            ),
                            required: true,
                        },
                    ],
                    label: adminText(
                        "csf:fields:computerCatalog:categories:products:specifications:label",
                    ),
                },
            ],
            label: adminText(
                "csf:fields:computerCatalog:categories:products:label",
            ),
            minRows: 1,
            required: true,
        },
    ],
    label: adminText("csf:fields:computerCatalog:categories:label"),
    minRows: 1,
    required: true,
});
