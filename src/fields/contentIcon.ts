import type { GroupField, TextFieldSingleValidation } from "payload";
import { hasFontAwesomeIcon } from "@/utilities/fontAwesome.server";
import { adminStaticText, adminText, translateCsf } from "@/i18n/admin";

export const contentIcon = ({
    required = false,
    label = adminText("csf:fields:contentIcon:label"),
    defaultFontAwesome,
}: {
    required?: boolean;
    label?: GroupField["label"];
    defaultFontAwesome?: string;
} = {}): GroupField => ({
    name: "icon",
    type: "group",
    interfaceName: "ContentIcon",
    label,
    fields: [
        {
            name: "source",
            type: "select",
            defaultValue: defaultFontAwesome ? "fontawesome" : "image",
            required: true,
            label: adminText("csf:fields:contentIcon:icon:source:label"),
            options: [
                {
                    label: adminText(
                        "csf:fields:contentIcon:icon:source:options:image",
                    ),
                    value: "image",
                },
                {
                    label: adminText(
                        "csf:fields:contentIcon:icon:source:options:fontawesome",
                    ),
                    value: "fontawesome",
                },
            ],
        },
        {
            name: "image",
            type: "upload",
            relationTo: "media",
            required,
            label: adminText("csf:fields:contentIcon:icon:image:label"),
            filterOptions: { mimeType: { contains: "image/" } },
            admin: {
                condition: (_, siblingData) => siblingData?.source === "image",
                description: adminText(
                    "csf:fields:contentIcon:icon:image:description",
                ),
            },
        },
        {
            name: "fontAwesome",
            type: "text",
            defaultValue: defaultFontAwesome,
            required,
            label: adminText("csf:fields:contentIcon:icon:fontAwesome:label"),
            admin: {
                condition: (_, siblingData) =>
                    siblingData?.source === "fontawesome",
                components: {
                    Field: "@/fields/ContentIcon/FontAwesomePicker#FontAwesomePicker",
                },
            },
            validate: ((value, { req, siblingData }) => {
                if (
                    (siblingData as { source?: string })?.source !==
                    "fontawesome"
                )
                    return true;
                if (!value)
                    return (
                        !required ||
                        translateCsf(
                            req.t,
                            "csf:fields:contentIcon:icon:fontAwesome:required",
                        )
                    );
                return (
                    hasFontAwesomeIcon(value) ||
                    translateCsf(
                        req.t,
                        "csf:fields:contentIcon:icon:fontAwesome:invalid",
                    )
                );
            }) as TextFieldSingleValidation,
        },
        {
            name: "imageColor",
            type: "select",
            defaultValue: "original",
            label: adminText("csf:fields:contentIcon:icon:imageColor:label"),
            admin: {
                condition: (_, siblingData) => siblingData?.source === "image",
            },
            options: [
                {
                    label: adminText(
                        "csf:fields:contentIcon:icon:imageColor:options:original",
                    ),
                    value: "original",
                },
                {
                    label: adminText(
                        "csf:fields:contentIcon:icon:imageColor:options:monochrome",
                    ),
                    value: "monochrome",
                },
            ],
        },
        {
            type: "collapsible",
            label: adminText(
                "csf:fields:contentIcon:icon:sections:advancedSettings",
            ),
            admin: { initCollapsed: true },
            fields: [
                {
                    name: "scale",
                    type: "number",
                    defaultValue: 100,
                    min: 75,
                    max: 125,
                    label: adminText("csf:fields:contentIcon:icon:scale:label"),
                    admin: {
                        description: adminText(
                            "csf:fields:contentIcon:icon:scale:description",
                        ),
                    },
                },
            ],
        },
        {
            name: "preview",
            type: "ui",
            label: adminStaticText("csf:fields:contentIcon:icon:preview:label"),
            admin: {
                components: {
                    Field: "@/fields/ContentIcon/Preview#IconPreview",
                },
            },
        },
    ],
});
