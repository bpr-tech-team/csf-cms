import type { Block } from "payload";

import { blockSpacingFields } from "@/fields/blockSpacing";
import { galleryFields } from "@/fields/gallery";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const Gallery: Block = {
    slug: "gallery",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/gallery.webp",
                alt: adminFallbackText("csf:blocks:gallery:thumbnailAlt"),
            },
        },
    },
    dbName: "gallery",
    interfaceName: "GalleryBlock",
    labels: {
        singular: adminText("csf:blocks:gallery:singular"),
        plural: adminText("csf:blocks:gallery:plural"),
    },
    fields: [blockSpacingFields(), ...galleryFields()],
};

export const FlexibleGallery: Block = {
    slug: "flexGallery",
    admin: Gallery.admin,
    dbName: "flex_gallery",
    interfaceName: "FlexibleGalleryElement",
    labels: Gallery.labels,
    fields: galleryFields(),
};
