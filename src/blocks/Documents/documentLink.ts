import type { Media } from "@/payload-types";

export type DocumentBehavior = "open" | "download";

export type DocumentLink = {
    href: string;
    behavior: DocumentBehavior;
};

/** MIME types editors may pick in the Documents block. */
export const documentMimeTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/avif",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "application/vnd.oasis.opendocument.text",
    "application/vnd.oasis.opendocument.spreadsheet",
    "application/zip",
] as const;

/** Formats that browsers display themselves; everything else is downloaded. */
const browserViewableMimeTypes = new Set<string>([
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/avif",
]);

const isDocumentMimeType = (mimeType: string) =>
    (documentMimeTypes as readonly string[]).includes(mimeType);

export function getDocumentLink(
    file?: Media | number | null,
    behavior?: DocumentBehavior | null,
): DocumentLink | null {
    if (
        !file ||
        typeof file !== "object" ||
        !file.mimeType ||
        !isDocumentMimeType(file.mimeType)
    )
        return null;

    const url = file.url;
    if (!url) return null;

    const effectiveBehavior: DocumentBehavior =
        behavior !== "download" && browserViewableMimeTypes.has(file.mimeType)
            ? "open"
            : "download";

    if (url.startsWith("/") && !url.startsWith("//"))
        return { href: url, behavior: effectiveBehavior };

    if (!URL.canParse(url)) return null;
    const documentUrl = new URL(url);
    if (!["https:", "http:"].includes(documentUrl.protocol)) return null;

    if (
        effectiveBehavior === "download" &&
        documentUrl.hostname.endsWith(".public.blob.vercel-storage.com")
    ) {
        // The download attribute applies only to same-origin HTTP URLs.
        documentUrl.searchParams.set("download", "1");
    }
    return { href: documentUrl.href, behavior: effectiveBehavior };
}
