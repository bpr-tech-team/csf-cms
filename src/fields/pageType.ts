import type { SelectField } from "payload";
import { ValidationError } from "payload";
import { isPageType } from "@/components/PageTypeViews/views";
import { adminText, translateCsf } from "@/i18n/admin";

export const pageType: SelectField = {
    name: "pageType",
    type: "select",
    access: {
        // Payload also uses this permission to render the existing field read-only.
        update: () => false,
    },
    admin: {
        description: adminText("csf:fields:pageType:description"),
        position: "sidebar",
    },
    defaultValue: ({ req }) =>
        isPageType(req.query?.pageType) ? req.query.pageType : "standard",
    hooks: {
        beforeChange: [
            // Access control strips the incoming value. Keep the current type
            // before validation, including when restoring a version as a draft.
            ({ operation, previousValue, value }) =>
                operation === "update" ? previousValue : value,
        ],
        beforeValidate: [
            ({ operation, previousValue, req, value }) => {
                if (operation !== "update") return value;

                // Runs before field access strips changes, including draft saves,
                // version restores and Local API calls with overrideAccess=true.
                if (value !== undefined && value !== previousValue) {
                    throw new ValidationError(
                        {
                            collection: "pages",
                            errors: [
                                {
                                    message: translateCsf(
                                        req.t,
                                        "csf:fields:pageType:locked",
                                    ),
                                    path: "pageType",
                                },
                            ],
                        },
                        req.t,
                    );
                }

                // Older versions may omit the field; keep the current type.
                return previousValue;
            },
        ],
    },
    label: adminText("csf:fields:pageType:label"),
    options: [
        {
            label: adminText("csf:fields:pageType:options:post"),
            value: "post",
        },
        {
            label: adminText("csf:fields:pageType:options:branch"),
            value: "branch",
        },
        {
            label: adminText("csf:fields:pageType:options:standard"),
            value: "standard",
        },
        {
            label: adminText("csf:fields:pageType:options:service"),
            value: "service",
        },
        {
            label: adminText("csf:fields:pageType:options:computer"),
            value: "computer",
        },
    ],
    required: true,
};
