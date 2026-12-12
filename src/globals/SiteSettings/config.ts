import type { GlobalConfig } from "payload";

import { authenticated } from "@/access/authenticated";
import { revalidateSiteSettings } from "./hooks/revalidateSiteSettings";

export const SiteSettings: GlobalConfig = {
    slug: "site-settings",
    typescript: { interface: "SiteSettings" },
    label: { cs: "Nastavení webu", en: "Site settings" },
    access: { read: () => true, update: authenticated },
    fields: [
        {
            name: "systemHeader",
            type: "relationship",
            relationTo: "headers",
            // Rendering fetches the header by ID through its own cache tag.
            maxDepth: 0,
            label: {
                cs: "Hlavička systémových stránek",
                en: "System pages header",
            },
            admin: {
                description: {
                    cs: "Použije se na stránkách, které nejsou spravované v sekci Stránky: seznam článků, stránka 404 a zákaznická zóna servisu. Bez výběru se tyto stránky zobrazí bez hlavičky.",
                    en: "Used on pages not managed in Pages: the post list, the 404 page and the service customer zone. Without a selection these pages have no header.",
                },
            },
        },
        {
            name: "systemFooter",
            type: "relationship",
            relationTo: "footers",
            // Rendering fetches the footer by ID through its own cache tag.
            maxDepth: 0,
            label: {
                cs: "Patička systémových stránek",
                en: "System pages footer",
            },
            admin: {
                description: {
                    cs: "Použije se na stránkách, které nejsou spravované v sekci Stránky: seznam článků, stránka 404 a zákaznická zóna servisu. Bez výběru se tyto stránky zobrazí bez patičky.",
                    en: "Used on pages not managed in Pages: the post list, the 404 page and the service customer zone. Without a selection these pages have no footer.",
                },
            },
        },
    ],
    hooks: {
        afterChange: [revalidateSiteSettings],
    },
};
