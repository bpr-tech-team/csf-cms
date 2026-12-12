import type {
    TabsField,
    TextareaFieldValidation,
    UploadFieldSingleValidation,
    Where,
} from "payload";
import type { Page } from "@/payload-types";
import { textarea, upload } from "payload/shared";
import { adminText } from "@/i18n/admin";

const validateImage: UploadFieldSingleValidation = (value, options) =>
    (options.data as Partial<Page>)?.pageType === "post"
        ? upload(value, options)
        : true;
const validateExcerpt: TextareaFieldValidation = (value, options) =>
    (options.data as Partial<Page>)?.pageType === "post"
        ? textarea(value?.trim(), options)
        : true;

// Article-specific fields remain at the document root; other page types use
// the same layout and SEO fields without requiring article preview data.
export const postTabs: TabsField["tabs"] = [
    {
        label: adminText("csf:fields:postTabs:sections:preview"),
        admin: { condition: (data) => data?.pageType === "post" },
        fields: [
            {
                name: "heroImage",
                type: "upload",
                relationTo: "media",
                filterOptions: { mimeType: { contains: "image/" } },
                required: true,
                validate: validateImage,
                label: adminText("csf:fields:postTabs:heroImage:label"),
                admin: {
                    description: adminText(
                        "csf:fields:postTabs:heroImage:description",
                    ),
                },
            },
            {
                name: "excerpt",
                type: "textarea",
                localized: true,
                required: true,
                validate: validateExcerpt,
                label: adminText("csf:fields:postTabs:excerpt:label"),
                admin: {
                    description: adminText(
                        "csf:fields:postTabs:excerpt:description",
                    ),
                },
            },
        ],
    },
    {
        label: adminText("csf:fields:postTabs:sections:meta"),
        admin: { condition: (data) => data?.pageType === "post" },
        fields: [
            {
                name: "relatedPosts",
                type: "relationship",
                relationTo: "pages",
                hasMany: true,
                label: adminText("csf:fields:postTabs:relatedPosts:label"),
                filterOptions: ({ id }): Where => ({
                    and: [
                        { pageType: { equals: "post" } },
                        ...(id ? [{ id: { not_equals: id } }] : []),
                    ],
                }),
            },
            {
                name: "authors",
                type: "relationship",
                relationTo: "users",
                hasMany: true,
                label: adminText("csf:fields:postTabs:authors:label"),
            },
            {
                name: "populatedAuthors",
                type: "array",
                access: { update: () => false },
                admin: { disabled: true, readOnly: true },
                label: adminText("csf:fields:postTabs:populatedAuthors:label"),
                fields: [
                    { name: "id", type: "text" },
                    {
                        name: "name",
                        type: "text",
                        label: adminText(
                            "csf:fields:postTabs:populatedAuthors:name:label",
                        ),
                    },
                ],
            },
        ],
    },
];
