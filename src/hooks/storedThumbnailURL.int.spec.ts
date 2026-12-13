import { describe, expect, it } from "vitest";
import { storedThumbnailURL } from "./storedThumbnailURL";

const blob = "https://store.public.blob.vercel-storage.com/key";
const run = (doc: Record<string, unknown>) =>
    storedThumbnailURL({ doc } as never) as Record<string, unknown>;

describe("media admin thumbnail", () => {
    it("uses the stored URL of the thumbnail size", () => {
        expect(
            run({
                mimeType: "image/png",
                url: `${blob}/a.png`,
                thumbnailURL: "/api/media/file/a-300x200.png",
                sizes: { thumbnail: { url: `${blob}/a-300x200.png` } },
            }).thumbnailURL,
        ).toBe(`${blob}/a-300x200.png`);
    });

    it("falls back to the image itself when it has no thumbnail size", () => {
        expect(
            run({
                mimeType: "image/png",
                url: `${blob}/small.png`,
                thumbnailURL: null,
                sizes: { thumbnail: { url: null } },
            }).thumbnailURL,
        ).toBe(`${blob}/small.png`);
    });

    it("drops a stale image thumbnail from a video", () => {
        expect(
            run({
                mimeType: "video/mp4",
                url: `${blob}/clip.mp4`,
                thumbnailURL: "/api/media/file/old-300x221.png",
                sizes: { thumbnail: { url: `${blob}/old-300x221.png` } },
            }).thumbnailURL,
        ).toBeNull();
    });

    it("keeps documents that are not images", () => {
        const doc = {
            mimeType: "application/pdf",
            url: `${blob}/a.pdf`,
            thumbnailURL: null,
        };
        expect(run(doc)).toBe(doc);
    });

    it("adds no thumbnail to a read that did not select it", () => {
        const doc = { mimeType: "image/png", url: `${blob}/a.png` };
        expect(run(doc)).toBe(doc);
    });
});
