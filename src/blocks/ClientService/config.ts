import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { clientServiceDefaults } from "./defaults";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ClientService: Block = {
    slug: "clientService",
    interfaceName: "ClientServiceBlock",
    labels: {
        singular: adminText("csf:blocks:clientService:singular"),
        plural: adminText("csf:blocks:clientService:plural"),
    },
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/client-service.webp",
                alt: adminFallbackText("csf:blocks:clientService:thumbnailAlt"),
            },
        },
    },
    fields: [
        blockSpacingFields(),
        {
            name: "eyebrow",
            type: "text",
            label: adminText("csf:blocks:clientService:eyebrow:label"),
            defaultValue: clientServiceDefaults.eyebrow,
        },
        {
            name: "heading",
            type: "text",
            label: adminText("csf:blocks:clientService:heading:label"),
            defaultValue: clientServiceDefaults.heading,
            required: true,
        },
        {
            name: "description",
            type: "textarea",
            label: adminText("csf:blocks:clientService:descriptionField:label"),
            defaultValue: clientServiceDefaults.description,
        },
        {
            name: "loginLabel",
            type: "text",
            label: adminText("csf:blocks:clientService:loginLabel:label"),
            defaultValue: clientServiceDefaults.loginLabel,
            required: true,
        },
        {
            name: "loginPlaceholder",
            type: "text",
            label: adminText("csf:blocks:clientService:loginPlaceholder:label"),
            defaultValue: clientServiceDefaults.loginPlaceholder,
        },
        {
            name: "passwordLabel",
            type: "text",
            label: adminText("csf:blocks:clientService:passwordLabel:label"),
            defaultValue: clientServiceDefaults.passwordLabel,
            required: true,
        },
        {
            name: "passwordPlaceholder",
            type: "text",
            label: adminText(
                "csf:blocks:clientService:passwordPlaceholder:label",
            ),
            defaultValue: clientServiceDefaults.passwordPlaceholder,
        },
        {
            name: "submitButtonLabel",
            type: "text",
            label: adminText(
                "csf:blocks:clientService:submitButtonLabel:label",
            ),
            defaultValue: clientServiceDefaults.submitButtonLabel,
            required: true,
        },
    ],
};
