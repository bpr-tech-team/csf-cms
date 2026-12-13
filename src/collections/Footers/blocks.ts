import type { Block } from "payload";

import { link } from "@/fields/link";
import { contentIcon } from "@/fields/contentIcon";
import { adminText } from "@/i18n/admin";
import { FooterBranchesMap } from "./BranchesMap/config";

export const footerBlocks: Block[] = [
    FooterBranchesMap,
    {
        slug: "footerBrand",
        interfaceName: "FooterBrandBlock",
        labels: {
            singular: adminText("csf:footers:brand:singular"),
            plural: adminText("csf:footers:brand:plural"),
        },
        fields: [
            {
                name: "logo",
                type: "upload",
                relationTo: "media",
                label: adminText("csf:footers:brand:logo"),
                filterOptions: { mimeType: { contains: "image/" } },
                admin: {
                    description: adminText("csf:footers:brand:logoDescription"),
                },
            },
            {
                name: "description",
                type: "textarea",
                localized: true,
                label: adminText("csf:footers:brand:description"),
            },
        ],
    },
    {
        slug: "footerContacts",
        interfaceName: "FooterContactsBlock",
        labels: {
            singular: adminText("csf:footers:contacts:singular"),
            plural: adminText("csf:footers:contacts:plural"),
        },
        fields: [
            {
                name: "items",
                type: "array",
                label: adminText("csf:footers:contacts:items"),
                labels: {
                    singular: adminText("csf:footers:contacts:item"),
                    plural: adminText("csf:footers:contacts:itemsPlural"),
                },
                defaultValue: [
                    {
                        kind: "phone",
                        icon: {
                            source: "fontawesome",
                            fontAwesome: "solid/phone",
                        },
                    },
                    {
                        kind: "email",
                        icon: {
                            source: "fontawesome",
                            fontAwesome: "solid/envelope",
                        },
                    },
                    {
                        kind: "dataBox",
                        icon: {
                            source: "fontawesome",
                            fontAwesome: "solid/inbox",
                        },
                    },
                ],
                admin: {
                    description: adminText(
                        "csf:footers:contacts:itemsDescription",
                    ),
                },
                fields: [
                    {
                        name: "kind",
                        type: "select",
                        required: true,
                        defaultValue: "phone",
                        label: adminText("csf:footers:contacts:kind"),
                        options: [
                            {
                                label: adminText(
                                    "csf:footers:contacts:kindPhone",
                                ),
                                value: "phone",
                            },
                            {
                                label: adminText(
                                    "csf:footers:contacts:kindEmail",
                                ),
                                value: "email",
                            },
                            {
                                label: adminText(
                                    "csf:footers:contacts:kindSocialLink",
                                ),
                                value: "socialLink",
                            },
                            {
                                label: adminText(
                                    "csf:footers:contacts:kindDataBox",
                                ),
                                value: "dataBox",
                            },
                            {
                                label: adminText(
                                    "csf:footers:contacts:kindLink",
                                ),
                                value: "link",
                            },
                        ],
                    },
                    link({
                        appearances: false,
                        overrides: {
                            admin: {
                                condition: (_, siblingData) =>
                                    siblingData?.kind === "link",
                                description: adminText(
                                    "csf:footers:contacts:linkDescription",
                                ),
                            },
                        },
                    }),
                    {
                        name: "socialLinkId",
                        type: "text",
                        required: true,
                        label: adminText("csf:footers:contacts:socialLink"),
                        admin: {
                            condition: (_, siblingData) =>
                                siblingData.kind === "socialLink",
                            components: {
                                Field: "@/collections/Footers/SocialLinkField#SocialLinkField",
                            },
                            description: adminText(
                                "csf:footers:contacts:socialLinkDescription",
                            ),
                        },
                    },
                    {
                        name: "label",
                        type: "text",
                        localized: true,
                        label: adminText("csf:footers:contacts:label"),
                        admin: {
                            // A link row takes its text from the link label.
                            condition: (_, siblingData) =>
                                siblingData?.kind !== "link",
                            description: adminText(
                                "csf:footers:contacts:labelDescription",
                            ),
                        },
                    },
                    contentIcon({ defaultFontAwesome: "solid/phone" }),
                ],
            },
        ],
    },
    {
        slug: "footerText",
        interfaceName: "FooterTextBlock",
        labels: {
            singular: adminText("csf:footers:text:singular"),
            plural: adminText("csf:footers:text:plural"),
        },
        fields: [
            {
                name: "text",
                type: "richText",
                localized: true,
                required: true,
                label: adminText("csf:footers:text:text"),
            },
        ],
    },
    {
        slug: "footerLinks",
        interfaceName: "FooterLinksBlock",
        labels: {
            singular: adminText("csf:footers:links:singular"),
            plural: adminText("csf:footers:links:plural"),
        },
        fields: [
            {
                name: "links",
                type: "array",
                label: adminText("csf:footers:links:links"),
                labels: {
                    singular: adminText("csf:footers:links:link"),
                    plural: adminText("csf:footers:links:linksPlural"),
                },
                fields: [link({ appearances: false })],
            },
        ],
    },
];
