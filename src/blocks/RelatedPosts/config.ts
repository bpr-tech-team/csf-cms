import type { Block } from "payload";

import { blockSpacingFields } from "@/fields/blockSpacing";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const RelatedPosts: Block = {
    slug: "relatedPosts",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/related-posts.webp",
                alt: adminFallbackText("csf:blocks:relatedPosts:thumbnailAlt"),
            },
        },
    },
    interfaceName: "RelatedPostsBlock",
    labels: {
        singular: adminText("csf:blocks:relatedPosts:singular"),
        plural: adminText("csf:blocks:relatedPosts:plural"),
    },
    fields: [
        blockSpacingFields(),
        {
            name: "heading",
            type: "text",
            label: adminText("csf:blocks:relatedPosts:heading:label"),
            admin: {
                description: adminText(
                    "csf:blocks:relatedPosts:heading:description",
                ),
            },
        },
    ],
};
