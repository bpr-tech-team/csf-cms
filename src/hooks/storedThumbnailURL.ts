import type { CollectionAfterReadHook } from "payload";

/**
 * Payload derives thumbnailURL from its own file route, which cannot serve
 * Blob objects while the Blob adapter disables Payload access control, so the
 * admin shows a file icon. Use the storage URL of the thumbnail size instead,
 * or of the image itself when it is too small to have a thumbnail size.
 */
export const storedThumbnailURL: CollectionAfterReadHook = ({ doc }) => {
    const thumbnail = doc?.sizes?.thumbnail?.url;
    const image =
        typeof doc?.mimeType === "string" && doc.mimeType.startsWith("image/")
            ? doc.url
            : undefined;
    const url = thumbnail || image;
    return typeof url === "string" && url ? { ...doc, thumbnailURL: url } : doc;
};
