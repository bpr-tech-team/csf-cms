import type {
    Field,
    RelationshipFieldSingleValidation,
    TextareaFieldValidation,
} from "payload";

import { adminStaticText, adminText, translateCsf } from "@/i18n/admin";

type FieldsOverride = (args: { defaultFields: Field[] }) => Field[];

const placeholders: Record<string, Record<string, string>> = {
    emailTo: adminStaticText("csf:plugins:forms:placeholders:emailTo"),
    replyTo: adminStaticText("csf:plugins:forms:placeholders:replyTo"),
    emailFrom: adminStaticText("csf:plugins:forms:placeholders:emailFrom"),
};

// Keep the plugin's fields, components and validation; only supply missing UI text.
const localizeFormField = (field: Field): Field => {
    if ("fields" in field) {
        field = { ...field, fields: field.fields.map(localizeFormField) };
    }
    if (field.type === "blocks") {
        field = {
            ...field,
            blocks: field.blocks.map((block) => ({
                ...block,
                fields: block.fields.map(localizeFormField),
            })),
        };
    }
    if (!("name" in field)) return field;

    if (field.type === "array" && field.name === "emails") {
        return {
            ...field,
            label: adminText("csf:plugins:forms:emails:label"),
            labels: {
                singular: adminText("csf:plugins:forms:emails:singular"),
                plural: adminText("csf:plugins:forms:emails:plural"),
            },
        };
    }
    if (field.type === "richText" && field.name === "message") {
        return {
            ...field,
            label: adminText("csf:plugins:forms:message:label"),
        };
    }
    if (field.type === "text" && placeholders[field.name]) {
        return {
            ...field,
            admin: { ...field.admin, placeholder: placeholders[field.name] },
        };
    }
    if (field.type === "text" && field.name === "subject") {
        return {
            ...field,
            defaultValue: ({ locale }) =>
                adminStaticText("csf:plugins:forms:subject:defaultValue")[
                    locale === "en" ? "en" : "cs"
                ],
        };
    }
    return field;
};

export const formLabels: FieldsOverride = ({ defaultFields }) =>
    defaultFields.map(localizeFormField);

export const formSubmissionLabels: FieldsOverride = ({ defaultFields }) =>
    defaultFields.map((field): Field => {
        if (
            field.type === "relationship" &&
            field.name === "form" &&
            !field.hasMany
        ) {
            const validate = field.validate;
            return {
                ...field,
                label: adminText("csf:plugins:formSubmissions:form:label"),
                validate: validate
                    ? ((async (value, options) => {
                          const result = await validate(value, options);
                          return typeof result === "string"
                              ? translateCsf(
                                    options.req.t,
                                    "csf:plugins:formSubmissions:form:missing",
                                )
                              : result;
                      }) satisfies RelationshipFieldSingleValidation)
                    : undefined,
            };
        }
        if (field.type === "array" && field.name === "submissionData") {
            return {
                ...field,
                label: adminText(
                    "csf:plugins:formSubmissions:submissionData:label",
                ),
                labels: {
                    singular: adminText(
                        "csf:plugins:formSubmissions:submissionData:singular",
                    ),
                    plural: adminText(
                        "csf:plugins:formSubmissions:submissionData:plural",
                    ),
                },
                fields: field.fields.map((child): Field => {
                    if (child.type === "text" && child.name === "field") {
                        return {
                            ...child,
                            label: adminText(
                                "csf:plugins:formSubmissions:submissionData:field:label",
                            ),
                        };
                    }
                    if (child.type === "textarea" && child.name === "value") {
                        return {
                            ...child,
                            label: adminText(
                                "csf:plugins:formSubmissions:submissionData:value:label",
                            ),
                            validate: ((value, { req }) =>
                                value !== undefined ||
                                req.t(
                                    "validation:required",
                                )) satisfies TextareaFieldValidation,
                        };
                    }
                    return child;
                }),
            };
        }
        return field;
    });
