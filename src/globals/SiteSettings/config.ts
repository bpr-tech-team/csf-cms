import type { GlobalConfig } from "payload";

import { authenticated } from "@/access/authenticated";
import { footerPart } from "@/collections/Footers/part";
import { headerPart } from "@/collections/Headers/part";
import { adminText } from "@/i18n/admin";
import { layoutPartField } from "@/layoutParts/layoutPartField";
import { revalidateSiteSettings } from "./hooks/revalidateSiteSettings";

export const SiteSettings: GlobalConfig = {
    slug: "site-settings",
    typescript: { interface: "SiteSettings" },
    label: adminText("csf:siteSettings:label"),
    access: { read: () => true, update: authenticated },
    fields: [
        ...layoutPartField(headerPart, {
            placement: "systemSettings",
            label: "csf:siteSettings:systemHeader",
            description: "csf:siteSettings:systemHeaderDescription",
        }),
        ...layoutPartField(footerPart, {
            placement: "systemSettings",
            label: "csf:siteSettings:systemFooter",
            description: "csf:siteSettings:systemFooterDescription",
        }),
    ],
    hooks: {
        afterChange: [revalidateSiteSettings],
    },
};
