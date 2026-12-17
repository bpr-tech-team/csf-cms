import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block, TextFieldSingleValidation } from "payload";
import { text, textarea } from "payload/shared";
import { adminFallbackText, adminText } from "@/i18n/admin";

const validateEmployeeText: TextFieldSingleValidation = (value, options) =>
    text(typeof value === "string" ? value.trim() : "", options);

export const FormBlock: Block = {
    slug: "formBlock",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/form-simple.webp",
                alt: adminFallbackText("csf:blocks:formBlock:thumbnailAlt"),
            },
        },
    },
    interfaceName: "FormBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:formBlock:anchorId:label"),
            admin: {
                description: adminText(
                    "csf:blocks:formBlock:anchorId:description",
                ),
            },
        },
        {
            name: "appearance",
            type: "select",
            defaultValue: "default",
            label: adminText("csf:blocks:formBlock:appearance:label"),
            options: [
                {
                    label: adminText(
                        "csf:blocks:formBlock:appearance:options:default",
                    ),
                    value: "default",
                },
                {
                    label: adminText(
                        "csf:blocks:formBlock:appearance:options:homepageDark",
                    ),
                    value: "homepageDark",
                },
            ],
        },
        {
            name: "eyebrow",
            type: "text",
            label: adminText("csf:blocks:formBlock:eyebrow:label"),
        },
        {
            name: "largeText",
            type: "checkbox",
            label: adminText("csf:blocks:formBlock:largeText:label"),
            admin: {
                description: adminText(
                    "csf:blocks:formBlock:largeText:description",
                ),
            },
        },
        {
            name: "form",
            type: "relationship",
            label: adminText("csf:blocks:formBlock:form:label"),
            relationTo: "forms",
            required: true,
        },
        {
            name: "enableEmployee",
            type: "checkbox",
            defaultValue: false,
            label: adminText("csf:blocks:formBlock:enableEmployee:label"),
        },
        {
            name: "employee",
            type: "group",
            label: adminText("csf:blocks:formBlock:employee:label"),
            admin: {
                condition: (_, { enableEmployee } = {}) =>
                    Boolean(enableEmployee),
                description: adminText(
                    "csf:blocks:formBlock:employee:description",
                ),
            },
            fields: [
                {
                    name: "photo",
                    type: "upload",
                    relationTo: "media",
                    required: true,
                    filterOptions: {
                        mimeType: { contains: "image/" },
                    },
                    label: adminText(
                        "csf:blocks:formBlock:employee:photo:label",
                    ),
                },
                {
                    name: "name",
                    type: "text",
                    required: true,
                    validate: validateEmployeeText,
                    label: adminText(
                        "csf:blocks:formBlock:employee:name:label",
                    ),
                },
                {
                    name: "position",
                    type: "text",
                    required: true,
                    validate: validateEmployeeText,
                    label: adminText(
                        "csf:blocks:formBlock:employee:position:label",
                    ),
                },
                {
                    name: "phone",
                    type: "text",
                    required: true,
                    validate: validateEmployeeText,
                    label: adminText(
                        "csf:blocks:formBlock:employee:phone:label",
                    ),
                },
                {
                    name: "email",
                    type: "email",
                    required: true,
                    label: adminText(
                        "csf:blocks:formBlock:employee:email:label",
                    ),
                },
                {
                    name: "address",
                    type: "textarea",
                    required: true,
                    validate: (value, options) =>
                        textarea(value?.trim(), options),
                    label: adminText(
                        "csf:blocks:formBlock:employee:address:label",
                    ),
                },
            ],
        },
        {
            name: "enableIntro",
            type: "checkbox",
            label: adminText("csf:blocks:formBlock:enableIntro:label"),
        },
        {
            name: "introContent",
            type: "richText",
            admin: {
                condition: (_, { enableIntro }) => Boolean(enableIntro),
            },
            label: adminText("csf:blocks:formBlock:introContent:label"),
        },
    ],
    graphQL: {
        singularName: "FormBlock",
    },
    labels: {
        plural: adminText("csf:blocks:formBlock:plural"),
        singular: adminText("csf:blocks:formBlock:singular"),
    },
};
