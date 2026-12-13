import type { CollectionConfig } from "payload";

import path from "path";
import { fileURLToPath } from "url";

import { anyone } from "../access/anyone";
import { authenticated } from "../access/authenticated";
import { prepareMediaUpload } from "../hooks/prepareMediaUpload";
import { revalidateMedia } from "../hooks/revalidateMedia";
import { storedThumbnailURL } from "../hooks/storedThumbnailURL";
import { adminText } from "@/i18n/admin";
import { documentMimeTypes } from "@/blocks/Documents/documentLink";

// Files the site's blocks can show: documents and images, plus videos for
// FlexibleContent. SVG and HTML are excluded because they can carry scripts.
export const mediaMimeTypes = [...documentMimeTypes, "video/mp4", "video/webm"];

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export const Media: CollectionConfig = {
    slug: "media",
    // What a document that references a media file receives. Pages pass these
    // objects to the browser, so only the fields the site renders are included;
    // reading a media document directly still returns all of its fields.
    defaultPopulate: {
        alt: true,
        url: true,
        mimeType: true,
        width: true,
        height: true,
        // The storage adapter builds url from filename, prefix and _objectKey.
        filename: true,
        prefix: true,
        // Version the image URL: see getImageMediaUrl.
        _objectKey: true,
        updatedAt: true,
        // Social sharing image: see generateMeta.
        sizes: { og: { url: true, filename: true } },
    },
    hooks: {
        afterOperation: [revalidateMedia],
        afterRead: [storedThumbnailURL],
        beforeChange: [prepareMediaUpload],
    },
    access: {
        create: authenticated,
        delete: authenticated,
        read: anyone,
        update: authenticated,
    },
    fields: [
        {
            name: "alt",
            type: "text",
            label: adminText("csf:collections:media:alt:label"),
            localized: true,
            //required: true,
        },
        {
            name: "caption",
            type: "richText",
            label: adminText("csf:collections:media:caption:label"),
            localized: true,
        },
    ],
    labels: {
        plural: adminText("csf:collections:media:plural"),
        singular: adminText("csf:collections:media:singular"),
    },
    upload: {
        // Containers can mount uploads separately from bundled public/media/block assets.
        staticDir:
            process.env.MEDIA_UPLOAD_DIR ||
            path.resolve(dirname, "../../public/media"),
        adminThumbnail: "thumbnail",
        mimeTypes: mediaMimeTypes,
        focalPoint: true,
        imageSizes: [
            {
                name: "thumbnail",
                width: 300,
            },
            {
                name: "square",
                width: 500,
                height: 500,
            },
            {
                name: "small",
                width: 600,
            },
            {
                name: "medium",
                width: 900,
            },
            {
                name: "large",
                width: 1400,
            },
            {
                name: "xlarge",
                width: 1920,
            },
            {
                name: "og",
                width: 1200,
                height: 630,
                crop: "center",
            },
        ],
    },
};
