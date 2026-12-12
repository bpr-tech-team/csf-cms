import type { CollectionConfig } from "payload";

import { authenticated } from "@/access/authenticated";
import { disableFallbackLocaleOnUpdate } from "@/hooks/disableFallbackLocaleOnUpdate";
import { adminText, globalsNavGroup } from "@/i18n/admin";
import { footerBlocks } from "./blocks";
import {
    revalidateFooter,
    revalidateFooterAfterDelete,
} from "./hooks/revalidateFooter";

export const Footers: CollectionConfig<"footers"> = {
    slug: "footers",
    access: {
        create: authenticated,
        delete: authenticated,
        read: () => true,
        update: authenticated,
    },
    admin: {
        group: globalsNavGroup,
        defaultColumns: ["title", "updatedAt"],
        description: adminText("csf:footers:description"),
        useAsTitle: "title",
    },
    fields: [
        {
            name: "title",
            type: "text",
            required: true,
            label: adminText("csf:footers:title"),
            admin: {
                description: adminText("csf:footers:titleDescription"),
            },
        },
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
        {
            name: "systemPagesNotice",
            type: "ui",
            admin: {
                position: "sidebar",
                components: {
                    Field: {
                        path: "@/globals/SiteSettings/SystemPagesNotice#SystemPagesNotice",
                        serverProps: { part: "footer" },
                    },
                },
            },
        },
        {
            name: "usedBy",
            type: "join",
            collection: "pages",
            on: "footer",
            label: adminText("csf:footers:usedBy"),
            admin: {
                allowCreate: false,
                defaultColumns: ["title", "pageType", "slug", "_status"],
                position: "sidebar",
            },
        },
    ],
    hooks: {
        beforeOperation: [disableFallbackLocaleOnUpdate],
        afterChange: [revalidateFooter],
        afterDelete: [revalidateFooterAfterDelete],
    },
    labels: {
        singular: adminText("csf:footers:singular"),
        plural: adminText("csf:footers:plural"),
    },
};
