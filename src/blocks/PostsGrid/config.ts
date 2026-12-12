import type { Block } from "payload";

import { blockSpacingFields } from "@/fields/blockSpacing";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const PostsGrid: Block = {
    slug: "postsGrid",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/posts-grid.webp",
                alt: adminFallbackText("csf:blocks:postsGrid:thumbnailAlt"),
            },
        },
    },
    interfaceName: "PostsGridBlock",
    labels: {
        singular: adminText("csf:blocks:postsGrid:singular"),
        plural: adminText("csf:blocks:postsGrid:plural"),
    },
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:postsGrid:anchorId:label"),
        },
        {
            name: "theme",
            type: "radio",
            defaultValue: "light",
            required: true,
            label: adminText("csf:blocks:postsGrid:theme:label"),
            options: [
                {
                    label: adminText(
                        "csf:blocks:postsGrid:theme:options:light",
                    ),
                    value: "light",
                },
                {
                    label: adminText("csf:blocks:postsGrid:theme:options:dark"),
                    value: "dark",
                },
            ],
        },
        {
            name: "heading",
            type: "text",
            label: adminText("csf:blocks:postsGrid:heading:label"),
        },
        {
            name: "pageSize",
            type: "select",
            defaultValue: "12",
            required: true,
            label: adminText("csf:blocks:postsGrid:pageSize:label"),
            options: ["6", "12", "24"],
        },
    ],
};
