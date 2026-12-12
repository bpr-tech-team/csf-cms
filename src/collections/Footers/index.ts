import type { CollectionConfig } from "payload";

import { authenticated } from "@/access/authenticated";
import { disableFallbackLocaleOnUpdate } from "@/hooks/disableFallbackLocaleOnUpdate";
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
        // Must match the globals nav label (src/i18n/admin.ts and Payload's English default) to share its section.
        group: { cs: "Globální obsah", en: "Globals" },
        defaultColumns: ["title", "updatedAt"],
        description: {
            cs: "Stránka zobrazí patičku vybranou v jejím nastavení. Systémové stránky (seznam článků, 404, zákaznická zóna) používají patičku z Nastavení webu. Po smazání patičky se stránky, které ji používaly, zobrazí bez patičky.",
            en: "A page shows the footer selected in its settings. System pages (post list, 404, customer zone) use the footer from Site settings. Pages using a deleted footer are shown without a footer.",
        },
        useAsTitle: "title",
    },
    fields: [
        {
            name: "title",
            type: "text",
            required: true,
            label: { cs: "Název", en: "Title" },
            admin: {
                description: {
                    cs: "Interní název pro výběr patičky na stránkách. Na webu se nezobrazuje.",
                    en: "Internal name used to pick the footer on pages. Not shown on the website.",
                },
            },
        },
        {
            name: "layout",
            type: "array",
            label: { cs: "Sloupce patičky", en: "Footer columns" },
            labels: {
                singular: { cs: "Sloupec", en: "Column" },
                plural: { cs: "Sloupce", en: "Columns" },
            },
            admin: {
                initCollapsed: true,
                description: {
                    cs: "Pořadí sloupců a bloků můžete měnit přetažením. Na mobilu se sloupce zobrazí pod sebou v opačném pořadí. Prázdný sloupec rezervuje místo pouze na široké obrazovce.",
                    en: "Drag to reorder columns and their blocks. Columns stack in reverse order on mobile. An empty column reserves space only on wide screens.",
                },
                components: {
                    RowLabel: "@/collections/Footers/RowLabel#ColumnRowLabel",
                },
            },
            fields: [
                {
                    name: "heading",
                    type: "text",
                    localized: true,
                    label: { cs: "Nadpis sloupce", en: "Column heading" },
                },
                {
                    name: "content",
                    type: "blocks",
                    label: { cs: "Obsah sloupce", en: "Column content" },
                    blocks: footerBlocks,
                    admin: { initCollapsed: true },
                },
            ],
        },
        {
            name: "usedBy",
            type: "join",
            collection: "pages",
            on: "footer",
            label: { cs: "Použito na stránkách", en: "Used on pages" },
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
        singular: { cs: "Patička", en: "Footer" },
        plural: { cs: "Patičky", en: "Footers" },
    },
};
