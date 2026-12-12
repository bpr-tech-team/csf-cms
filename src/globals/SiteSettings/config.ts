import type { GlobalConfig } from "payload";

import { authenticated } from "@/access/authenticated";
import { adminText } from "@/i18n/admin";
import { revalidateSiteSettings } from "./hooks/revalidateSiteSettings";

export const SiteSettings: GlobalConfig = {
    slug: "site-settings",
    typescript: { interface: "SiteSettings" },
    label: adminText("csf:siteSettings:label"),
    access: { read: () => true, update: authenticated },
    fields: [
        {
            name: "systemHeader",
            type: "relationship",
            relationTo: "headers",
            // Rendering fetches the header by ID through its own cache tag.
            maxDepth: 0,
            label: adminText("csf:siteSettings:systemHeader"),
            admin: {
                description: adminText(
                    "csf:siteSettings:systemHeaderDescription",
                ),
            },
        },
        {
            name: "systemFooter",
            type: "relationship",
            relationTo: "footers",
            // Rendering fetches the footer by ID through its own cache tag.
            maxDepth: 0,
            label: adminText("csf:siteSettings:systemFooter"),
            admin: {
                description: adminText(
                    "csf:siteSettings:systemFooterDescription",
                ),
            },
        },
    ],
    hooks: {
        afterChange: [revalidateSiteSettings],
    },
};
