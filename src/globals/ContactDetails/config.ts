import type { GlobalConfig, PayloadRequest } from "payload";

import { authenticated } from "@/access/authenticated";
import { revalidateContactDetails } from "./hooks/revalidateContactDetails";
import { adminStaticText, adminText, translateCsf } from "@/i18n/admin";

export const ContactDetails: GlobalConfig = {
    slug: "contact-details",
    typescript: { interface: "ContactDetails" },
    label: adminText("csf:globals:contactDetails:label"),
    access: { read: () => true, update: authenticated },
    admin: {
        description: adminStaticText("csf:globals:contactDetails:description"),
    },
    fields: [
        {
            name: "headOffice",
            type: "relationship",
            relationTo: "pages",
            maxDepth: 0,
            filterOptions: { pageType: { equals: "branch" } },
            label: adminText("csf:globals:contactDetails:headOffice:label"),
            admin: {
                description: adminText(
                    "csf:globals:contactDetails:headOffice:description",
                ),
            },
        },
        {
            name: "phone",
            type: "text",
            label: adminText("csf:globals:contactDetails:phone:label"),
        },
        {
            name: "email",
            type: "email",
            label: adminText("csf:globals:contactDetails:email:label"),
        },
        {
            name: "dataBoxId",
            type: "text",
            label: adminText("csf:globals:contactDetails:dataBoxId:label"),
        },
        {
            name: "socialLinks",
            type: "array",
            label: adminText("csf:globals:contactDetails:socialLinks:label"),
            labels: {
                singular: adminText(
                    "csf:globals:contactDetails:socialLinks:singular",
                ),
                plural: adminText(
                    "csf:globals:contactDetails:socialLinks:plural",
                ),
            },
            admin: {
                initCollapsed: true,
                components: {
                    RowLabel: "@/globals/ContactDetails/RowLabel#RowLabel",
                },
                description: adminText(
                    "csf:globals:contactDetails:socialLinks:description",
                ),
            },
            fields: [
                {
                    name: "label",
                    type: "text",
                    required: true,
                    label: adminText(
                        "csf:globals:contactDetails:socialLinks:labelField:label",
                    ),
                },
                {
                    name: "url",
                    type: "text",
                    required: true,
                    label: adminText(
                        "csf:globals:contactDetails:socialLinks:url:label",
                    ),
                    validate: (
                        value: unknown,
                        { req }: { req: PayloadRequest },
                    ) => {
                        if (!value)
                            return translateCsf(
                                req.t,
                                "csf:globals:contactDetails:socialLinks:url:required",
                            );
                        try {
                            const url = new URL(String(value));
                            return (
                                (["https:", "http:"].includes(url.protocol) &&
                                    !url.username &&
                                    !url.password) ||
                                translateCsf(
                                    req.t,
                                    "csf:globals:contactDetails:socialLinks:url:invalid",
                                )
                            );
                        } catch {
                            return translateCsf(
                                req.t,
                                "csf:globals:contactDetails:socialLinks:url:invalid",
                            );
                        }
                    },
                },
            ],
        },
    ],
    hooks: { afterChange: [revalidateContactDetails] },
};
