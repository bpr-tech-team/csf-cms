import type { CollectionConfig, Field } from "payload";

import { authenticated } from "@/access/authenticated";
import { disableFallbackLocaleOnUpdate } from "@/hooks/disableFallbackLocaleOnUpdate";
import { link } from "@/fields/link";
import { contentIcon } from "@/fields/contentIcon";
import {
    revalidateHeader,
    revalidateHeaderAfterDelete,
} from "./hooks/revalidateHeader";

const dropdownFields = (standalone = false): Field[] => [
    {
        name: "label",
        type: "text",
        required: true,
        label: { cs: "Název menu", en: "Menu label" },
        admin: {
            condition: (_, siblingData) =>
                standalone || siblingData?.itemType === "dropdown",
        },
    },
    {
        name: "children",
        type: "array",
        labels: {
            singular: { cs: "Odkaz", en: "link" },
            plural: { cs: "Odkazy", en: "Links" },
        },
        label: { cs: "Odkazy v menu", en: "Submenu links" },
        minRows: 1,
        required: true,
        admin: {
            condition: (_, siblingData) =>
                standalone || siblingData?.itemType === "dropdown",
            initCollapsed: true,
            components: {
                RowLabel: "@/collections/Headers/RowLabel#RowLabel",
            },
        },
        fields: [link({ appearances: false }), contentIcon()],
    },
    {
        name: "showOverviewLink",
        type: "checkbox",
        label: {
            cs: "Zobrazit odkaz na celý přehled",
            en: "Show overview link",
        },
        defaultValue: false,
        admin: {
            condition: (_, siblingData) =>
                standalone || siblingData?.itemType === "dropdown",
        },
    },
    link({
        appearances: false,
        overrides: {
            name: "overviewLink",
            label: {
                cs: "Odkaz na celý přehled",
                en: "Overview link",
            },
            admin: {
                condition: (_, siblingData) =>
                    (standalone || siblingData?.itemType === "dropdown") &&
                    siblingData?.showOverviewLink,
            },
        },
    }),
];

export const Headers: CollectionConfig<"headers"> = {
    slug: "headers",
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
            cs: "Stránka zobrazí hlavičku vybranou v jejím nastavení. Systémové stránky (seznam článků, 404, zákaznická zóna) používají hlavičku z Nastavení webu. Po smazání hlavičky se stránky, které ji používaly, zobrazí bez hlavičky.",
            en: "A page shows the header selected in its settings. System pages (post list, 404, customer zone) use the header from Site settings. Pages using a deleted header are shown without a header.",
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
                    cs: "Interní název pro výběr hlavičky na stránkách. Na webu se nezobrazuje.",
                    en: "Internal name used to pick the header on pages. Not shown on the website.",
                },
            },
        },
        {
            name: "navItems",
            type: "array",
            labels: {
                singular: { cs: "Položka navigace", en: "navigation item" },
                plural: { cs: "Položky navigace", en: "Navigation items" },
            },
            fields: [
                {
                    name: "itemType",
                    type: "select",
                    defaultValue: "link",
                    required: true,
                    label: { cs: "Typ položky", en: "Item type" },
                    options: [
                        { label: { cs: "Odkaz", en: "Link" }, value: "link" },
                        {
                            label: {
                                cs: "Rozbalovací menu",
                                en: "Dropdown menu",
                            },
                            value: "dropdown",
                        },
                    ],
                },
                link({
                    appearances: false,
                    overrides: {
                        admin: {
                            condition: (_, siblingData) =>
                                siblingData?.itemType !== "dropdown",
                        },
                    },
                }),
                ...dropdownFields(),
            ],
            label: {
                cs: "Položky navigace",
                en: "Navigation items",
            },
            localized: true,
            maxRows: 6,
            admin: {
                initCollapsed: true,
                components: {
                    RowLabel: "@/collections/Headers/RowLabel#RowLabel",
                },
            },
        },
        {
            name: "customerZoneType",
            type: "select",
            defaultValue: "link",
            required: true,
            label: { cs: "Typ zákaznické zóny", en: "Customer zone type" },
            options: [
                { label: { cs: "Odkaz", en: "Link" }, value: "link" },
                {
                    label: { cs: "Rozbalovací menu", en: "Dropdown menu" },
                    value: "dropdown",
                },
            ],
        },
        link({
            appearances: false,
            overrides: {
                name: "customerZoneLink",
                admin: {
                    condition: (_, siblingData) =>
                        siblingData?.customerZoneType !== "dropdown",
                },
                label: {
                    cs: "Odkaz do zákaznické zóny",
                    en: "Customer zone link",
                },
            },
        }),
        {
            name: "customerZoneMenu",
            type: "group",
            label: { cs: "Menu zákaznické zóny", en: "Customer zone menu" },
            localized: true,
            admin: {
                condition: (_, siblingData) =>
                    siblingData?.customerZoneType === "dropdown",
            },
            fields: dropdownFields(true),
        },
        link({
            appearances: false,
            overrides: {
                name: "contactLink",
                label: {
                    cs: "Kontaktní tlačítko",
                    en: "Contact button",
                },
            },
        }),
        {
            name: "usedBy",
            type: "join",
            collection: "pages",
            on: "header",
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
        afterChange: [revalidateHeader],
        afterDelete: [revalidateHeaderAfterDelete],
    },
    labels: {
        singular: { cs: "Hlavička", en: "Header" },
        plural: { cs: "Hlavičky", en: "Headers" },
    },
};
