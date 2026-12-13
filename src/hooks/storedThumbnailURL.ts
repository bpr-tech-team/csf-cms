import type { CollectionAfterReadHook } from "payload";

/**
 * Payload derives thumbnailURL from its own file route, which cannot serve
 * Blob objects while the Blob adapter disables Payload access control, so the
 * admin shows a file icon. Use the storage URL of the thumbnail size instead,
 * or of the image itself when it is too small to have a thumbnail size.
 * Other files get no thumbnail: a file replaced by a video can keep the sizes
 * of the image it replaced, whose objects no longer exist.
 */
export const storedThumbnailURL: CollectionAfterReadHook = ({ doc }) => {
    // A read that did not select thumbnailURL, such as a media file populated
    // into a page, gets no thumbnail added.
    if (!doc || !("thumbnailURL" in doc)) return doc;
    const isImage =
        typeof doc?.mimeType === "string" && doc.mimeType.startsWith("image/");
    if (!isImage)
        return doc?.thumbnailURL ? { ...doc, thumbnailURL: null } : doc;
    const url = doc.sizes?.thumbnail?.url || doc.url;
    return typeof url === "string" && url ? { ...doc, thumbnailURL: url } : doc;
};
