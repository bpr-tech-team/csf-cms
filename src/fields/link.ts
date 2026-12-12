import type { Field, GroupField, OptionLabel } from "payload";

import deepMerge from "@/utilities/deepMerge";
import { adminText } from "@/i18n/admin";

export type LinkAppearances = "default" | "outline";

export const appearanceOptions: Record<
    LinkAppearances,
    { label: OptionLabel; value: string }
> = {
    default: {
        label: adminText("csf:fields:link:appearance:options:default"),
        value: "default",
    },
    outline: {
        label: adminText("csf:fields:link:appearance:options:outline"),
        value: "outline",
    },
};

type LinkType = (options?: {
    appearances?: LinkAppearances[] | false;
    disableLabel?: boolean;
    overrides?: Partial<GroupField>;
}) => Field;

export const link: LinkType = ({
    appearances,
    disableLabel = false,
    overrides = {},
} = {}) => {
    const linkResult: GroupField = {
        name: "link",
        type: "group",
        admin: {
            hideGutter: true,
        },
        label: adminText("csf:fields:link:label"),
        fields: [
            {
                type: "row",
                fields: [
                    {
                        name: "type",
                        type: "radio",
                        admin: {
                            layout: "horizontal",
                            width: "50%",
                        },
                        defaultValue: "reference",
                        label: adminText("csf:fields:link:type:label"),
                        options: [
                            {
                                label: adminText(
                                    "csf:fields:link:type:options:reference",
                                ),
                                value: "reference",
                            },
                            {
                                label: adminText(
                                    "csf:fields:link:type:options:custom",
                                ),
                                value: "custom",
                            },
                        ],
                    },
                    {
                        name: "newTab",
                        type: "checkbox",
                        admin: {
                            style: {
                                alignSelf: "flex-end",
                            },
                            width: "50%",
                        },
                        label: adminText("csf:fields:link:newTab:label"),
                    },
                ],
            },
        ],
    };

    const linkTypes: Field[] = [
        {
            name: "reference",
            type: "relationship",
            admin: {
                condition: (_, siblingData) =>
                    siblingData?.type === "reference",
            },
            label: adminText("csf:fields:link:reference:label"),
            // Keep the stored polymorphic shape of existing page links.
            relationTo: ["pages"],
            required: true,
        },
        {
            name: "url",
            type: "text",
            admin: {
                condition: (_, siblingData) => siblingData?.type === "custom",
            },
            label: adminText("csf:fields:link:url:label"),
            localized: true,
            required: true,
        },
    ];

    if (!disableLabel) {
        linkTypes.map((linkType) => ({
            ...linkType,
            admin: {
                ...linkType.admin,
                width: "50%",
            },
        }));

        linkResult.fields.push({
            type: "row",
            fields: [
                ...linkTypes,
                {
                    name: "label",
                    type: "text",
                    admin: {
                        width: "50%",
                    },
                    label: adminText("csf:fields:link:labelField:label"),
                    localized: true,
                    required: true,
                },
            ],
        });
    } else {
        linkResult.fields = [...linkResult.fields, ...linkTypes];
    }

    if (appearances !== false) {
        let appearanceOptionsToUse = [
            appearanceOptions.default,
            appearanceOptions.outline,
        ];

        if (appearances) {
            appearanceOptionsToUse = appearances.map(
                (appearance) => appearanceOptions[appearance],
            );
        }

        linkResult.fields.push({
            name: "appearance",
            type: "select",
            admin: {
                description: adminText(
                    "csf:fields:link:appearance:description",
                ),
            },
            defaultValue: "default",
            label: adminText("csf:fields:link:appearance:label"),
            options: appearanceOptionsToUse,
        });
    }

    return deepMerge(linkResult, overrides);
};
