import type { CollectionConfig } from "payload";

import { authenticated } from "../../access/authenticated";
import { adminText } from "@/i18n/admin";

export const Users: CollectionConfig = {
    slug: "users",
    access: {
        admin: authenticated,
        create: authenticated,
        delete: authenticated,
        read: authenticated,
        update: authenticated,
    },
    admin: {
        defaultColumns: ["name", "email"],
        useAsTitle: "name",
    },
    auth: true,
    fields: [
        {
            name: "name",
            type: "text",
            label: adminText("csf:collections:users:name:label"),
        },
    ],
    labels: {
        plural: adminText("csf:collections:users:plural"),
        singular: adminText("csf:collections:users:singular"),
    },
    timestamps: true,
};
