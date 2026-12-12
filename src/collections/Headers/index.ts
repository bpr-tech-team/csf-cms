import type { CollectionConfig, Field } from "payload";

import { authenticated } from "@/access/authenticated";
import { disableFallbackLocaleOnUpdate } from "@/hooks/disableFallbackLocaleOnUpdate";
import { link } from "@/fields/link";
import { contentIcon } from "@/fields/contentIcon";
import { adminText, globalsNavGroup } from "@/i18n/admin";
import {
    revalidateHeader,
    revalidateHeaderAfterDelete,
} from "./hooks/revalidateHeader";

const dropdownFields = (standalone = false): Field[] => [
    {
        name: "label",
        type: "text",
        required: true,
        label: adminText("csf:headers:menuLabel"),
        admin: {
            condition: (_, siblingData) =>
                standalone || siblingData?.itemType === "dropdown",
        },
    },
    {
        name: "children",
        type: "array",
        labels: {
            singular: adminText("csf:headers:submenuLink"),
            plural: adminText("csf:headers:submenuLinks"),
        },
        label: adminText("csf:headers:submenuLinksLabel"),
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
        label: adminText("csf:headers:showOverviewLink"),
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
            label: adminText("csf:headers:overviewLink"),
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
        group: globalsNavGroup,
        defaultColumns: ["title", "updatedAt"],
        description: adminText("csf:headers:description"),
        useAsTitle: "title",
    },
    fields: [
        {
            name: "title",
            type: "text",
            required: true,
            label: adminText("csf:headers:title"),
            admin: {
                description: adminText("csf:headers:titleDescription"),
            },
        },
        {
            name: "navItems",
            type: "array",
            labels: {
                singular: adminText("csf:headers:navItem"),
                plural: adminText("csf:headers:navItems"),
            },
            fields: [
                {
                    name: "itemType",
                    type: "select",
                    defaultValue: "link",
                    required: true,
                    label: adminText("csf:headers:itemType"),
                    options: [
                        {
                            label: adminText("csf:headers:itemTypeLink"),
                            value: "link",
                        },
                        {
                            label: adminText("csf:headers:itemTypeDropdown"),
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
            label: adminText("csf:headers:navItems"),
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
            label: adminText("csf:headers:customerZoneType"),
            options: [
                {
                    label: adminText("csf:headers:itemTypeLink"),
                    value: "link",
                },
                {
                    label: adminText("csf:headers:itemTypeDropdown"),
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
                label: adminText("csf:headers:customerZoneLink"),
            },
        }),
        {
            name: "customerZoneMenu",
            type: "group",
            label: adminText("csf:headers:customerZoneMenu"),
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
                label: adminText("csf:headers:contactLink"),
            },
        }),
        {
            name: "systemPagesNotice",
            type: "ui",
            admin: {
                position: "sidebar",
                components: {
                    Field: {
                        path: "@/globals/SiteSettings/SystemPagesNotice#SystemPagesNotice",
                        serverProps: { part: "header" },
                    },
                },
            },
        },
        {
            name: "usedBy",
            type: "join",
            collection: "pages",
            on: "header",
            label: adminText("csf:headers:usedBy"),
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
        singular: adminText("csf:headers:singular"),
        plural: adminText("csf:headers:plural"),
    },
};
