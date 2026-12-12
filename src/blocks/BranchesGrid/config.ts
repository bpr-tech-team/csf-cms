import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";
import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const BranchesGrid: Block = {
    slug: "branchesGrid",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/branches-grid.webp",
                alt: adminFallbackText("csf:blocks:branchesGrid:thumbnailAlt"),
            },
        },
    },
    interfaceName: "BranchesGridBlock",
    labels: {
        singular: adminText("csf:blocks:branchesGrid:singular"),
        plural: adminText("csf:blocks:branchesGrid:plural"),
    },
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:branchesGrid:anchorId:label"),
        },
        {
            name: "heading",
            type: "textarea",
            required: true,
            label: adminText("csf:blocks:branchesGrid:heading:label"),
        },
        highlightedTextsField(),
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText("csf:blocks:branchesGrid:items:singular"),
                plural: adminText("csf:blocks:branchesGrid:items:plural"),
            },
            required: true,
            minRows: 1,
            label: adminText("csf:blocks:branchesGrid:items:label"),
            admin: { initCollapsed: true },
            fields: [
                {
                    name: "branch",
                    type: "relationship",
                    relationTo: "pages",
                    required: true,
                    maxDepth: 0,
                    filterOptions: { pageType: { equals: "branch" } },
                    label: adminText(
                        "csf:blocks:branchesGrid:items:branch:label",
                    ),
                },
                {
                    name: "width",
                    type: "select",
                    defaultValue: "standard",
                    required: true,
                    label: adminText(
                        "csf:blocks:branchesGrid:items:width:label",
                    ),
                    options: [
                        {
                            value: "standard",
                            label: adminText(
                                "csf:blocks:branchesGrid:items:width:options:standard",
                            ),
                        },
                        {
                            value: "wide",
                            label: adminText(
                                "csf:blocks:branchesGrid:items:width:options:wide",
                            ),
                        },
                    ],
                },
                {
                    name: "showOpeningHours",
                    type: "checkbox",
                    defaultValue: true,
                    label: adminText(
                        "csf:blocks:branchesGrid:items:showOpeningHours:label",
                    ),
                },
            ],
        },
    ],
};
