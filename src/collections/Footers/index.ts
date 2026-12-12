import { layoutPartCollection } from "@/layoutParts/layoutPartCollection";
import { adminText } from "@/i18n/admin";
import { footerBlocks } from "./blocks";
import { footerPart } from "./part";

export const Footers = layoutPartCollection(footerPart, {
    fields: [
        {
            name: "layout",
            type: "array",
            label: adminText("csf:footers:columns"),
            labels: {
                singular: adminText("csf:footers:column"),
                plural: adminText("csf:footers:columnsPlural"),
            },
            admin: {
                initCollapsed: true,
                description: adminText("csf:footers:columnsDescription"),
                components: {
                    RowLabel: "@/collections/Footers/RowLabel#ColumnRowLabel",
                },
            },
            fields: [
                {
                    name: "heading",
                    type: "text",
                    localized: true,
                    label: adminText("csf:footers:columnHeading"),
                },
                {
                    name: "content",
                    type: "blocks",
                    label: adminText("csf:footers:columnContent"),
                    blocks: footerBlocks,
                    admin: { initCollapsed: true },
                },
            ],
        },
    ],
});
