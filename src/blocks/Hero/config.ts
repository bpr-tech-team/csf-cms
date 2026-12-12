import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { heroBackgroundField } from "@/fields/heroBackground";
import { heroContentFields } from "@/fields/heroContent";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const Hero: Block = {
    slug: "hero",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/hero.webp",
                alt: adminFallbackText("csf:blocks:hero:thumbnailAlt"),
            },
        },
    },
    interfaceName: "HeroBlock",
    labels: {
        singular: adminText("csf:blocks:hero:singular"),
        plural: adminText("csf:blocks:hero:plural"),
    },
    fields: [
        blockSpacingFields(),
        ...heroContentFields(),
        heroBackgroundField(true, { excludeBranches: true }),
    ],
};
