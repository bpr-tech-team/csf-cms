import { contentIcon } from "@/fields/contentIcon";
import { galleryImagesField } from "@/fields/gallery";
import type { GroupField, TextFieldSingleValidation } from "payload";
import { text, textarea } from "payload/shared";

import { branchMapPositions } from "@/components/BranchesMap/positions";
import { isGoogleMapsEmbedURL } from "@/utilities/branchData";
import { adminText, translateCsf } from "@/i18n/admin";

const validateText: TextFieldSingleValidation = (value, options) =>
    text(value?.trim(), options);
const validateMapURL: TextFieldSingleValidation = (value, { req }) =>
    !value ||
    isGoogleMapsEmbedURL(value) ||
    translateCsf(req.t, "csf:fields:branchInfo:mapEmbedUrl:invalid");

export const branchInfo: GroupField = {
    name: "branchInfo",
    type: "group",
    label: adminText("csf:fields:branchInfo:label"),
    admin: {
        condition: (data) => data?.pageType === "branch",
        description: adminText("csf:fields:branchInfo:description"),
    },
    fields: [
        {
            name: "mapPosition",
            type: "select",
            label: adminText("csf:fields:branchInfo:mapPosition:label"),
            options: Object.entries(branchMapPositions).map(
                ([value, { label }]) => ({ value, label }),
            ),
            admin: {
                description: adminText(
                    "csf:fields:branchInfo:mapPosition:description",
                ),
            },
        },
        {
            name: "address",
            type: "textarea",
            localized: true,
            required: true,
            validate: (value, options) => textarea(value?.trim(), options),
            label: adminText("csf:fields:branchInfo:address:label"),
        },
        {
            name: "phones",
            type: "array",
            labels: {
                singular: adminText("csf:fields:branchInfo:phones:singular"),
                plural: adminText("csf:fields:branchInfo:phones:plural"),
            },
            minRows: 1,
            required: true,
            label: adminText("csf:fields:branchInfo:phones:label"),
            fields: [
                {
                    name: "number",
                    type: "text",
                    required: true,
                    validate: validateText,
                    label: adminText(
                        "csf:fields:branchInfo:phones:number:label",
                    ),
                },
            ],
        },
        {
            name: "email",
            type: "email",
            required: true,
            label: adminText("csf:fields:branchInfo:email:label"),
        },
        {
            name: "companyName",
            type: "text",
            label: adminText("csf:fields:branchInfo:companyName:label"),
        },
        {
            type: "row",
            fields: [
                {
                    name: "companyId",
                    type: "text",
                    label: adminText("csf:fields:branchInfo:companyId:label"),
                },
                {
                    name: "vatId",
                    type: "text",
                    label: adminText("csf:fields:branchInfo:vatId:label"),
                },
            ],
        },
        {
            name: "openingHours",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:fields:branchInfo:openingHours:singular",
                ),
                plural: adminText("csf:fields:branchInfo:openingHours:plural"),
            },
            label: adminText("csf:fields:branchInfo:openingHours:label"),
            admin: {
                description: adminText(
                    "csf:fields:branchInfo:openingHours:description",
                ),
            },
            fields: [
                {
                    name: "days",
                    type: "text",
                    localized: true,
                    required: true,
                    label: adminText(
                        "csf:fields:branchInfo:openingHours:days:label",
                    ),
                },
                {
                    name: "hours",
                    type: "text",
                    localized: true,
                    required: true,
                    label: adminText(
                        "csf:fields:branchInfo:openingHours:hours:label",
                    ),
                },
            ],
        },
        {
            ...galleryImagesField({ required: false, minRows: 0 }),
            admin: {
                description: adminText(
                    "csf:fields:branchInfo:images:description",
                ),
            },
        },
        {
            name: "mapEmbedUrl",
            type: "text",
            label: adminText("csf:fields:branchInfo:mapEmbedUrl:label"),
            admin: {
                description: adminText(
                    "csf:fields:branchInfo:mapEmbedUrl:description",
                ),
            },
            validate: validateMapURL,
        },
        contentIcon({
            label: adminText("csf:fields:branchInfo:icon:label"),
        }),
    ],
};
