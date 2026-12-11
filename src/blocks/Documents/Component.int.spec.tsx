import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { Media } from "@/payload-types";

import { DocumentsBlock } from "./Component";

const blobUrl =
    "https://test.public.blob.vercel-storage.com/iso-9001.pdf?version=1";

const pdf: Media = {
    id: 1,
    createdAt: "2026-11-27",
    updatedAt: "2026-11-27",
    mimeType: "application/pdf",
    url: "/api/media/file/iso-9001.pdf",
};

const docx: Media = {
    ...pdf,
    id: 3,
    mimeType:
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    url: "https://test.public.blob.vercel-storage.com/smlouva.docx",
};

const renderBlock = (
    documents: Parameters<typeof DocumentsBlock>[0]["documents"],
    locale?: "cs" | "en",
) =>
    render(
        <DocumentsBlock
            blockType="documents"
            heading="Dokumenty"
            documents={documents}
            locale={locale}
        />,
    );

const expectOpensInNewTab = (link: HTMLElement) => {
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.hasAttribute("download")).toBe(false);
};

const expectDownloads = (link: HTMLElement) => {
    expect(link.hasAttribute("download")).toBe(true);
    expect(link.hasAttribute("target")).toBe(false);
};

describe("DocumentsBlock", () => {
    afterEach(cleanup);

    it("skips missing media and unsupported file types", () => {
        renderBlock([
            { label: "ISO 9001", file: pdf, behavior: "open" },
            { label: "Missing", file: 2, behavior: "open" },
            {
                label: "Video",
                file: { ...pdf, mimeType: "video/mp4" },
                behavior: "open",
            },
            { label: "No URL", file: { ...pdf, url: null }, behavior: "open" },
            {
                label: "Script",
                file: { ...pdf, url: "javascript:alert(1)" },
                behavior: "open",
            },
        ]);

        expect(screen.getByRole("heading", { name: "Dokumenty" })).toBeTruthy();
        const links = screen.getAllByRole("link");
        expect(links).toHaveLength(1);
        expect(links[0].getAttribute("href")).toBe(pdf.url);
    });

    it("opens a Blob PDF in a new tab without forcing a download", () => {
        renderBlock([
            {
                label: "ISO 9001",
                file: { ...pdf, url: blobUrl },
                behavior: "open",
            },
        ]);

        const link = screen.getByRole("link", { name: /ISO 9001/ });
        expect(link.getAttribute("href")).toBe(blobUrl);
        expectOpensInNewTab(link);
        expect(link.textContent).toContain("(otevře se v nové záložce)");
    });

    it("treats documents saved without a behavior as opening in a new tab", () => {
        renderBlock([
            // @ts-expect-error Drafts may hold rows without the required behavior.
            { label: "ISO 9001", file: { ...pdf, url: blobUrl } },
        ]);

        const link = screen.getByRole("link", { name: /ISO 9001/ });
        expect(link.getAttribute("href")).toBe(blobUrl);
        expectOpensInNewTab(link);
    });

    it("requests an attachment from Blob when the editor chose download", () => {
        renderBlock([
            {
                label: "ISO 9001",
                file: { ...pdf, url: blobUrl },
                behavior: "download",
            },
        ]);

        const link = screen.getByRole("link", { name: "ISO 9001" });
        expect(link.getAttribute("href")).toBe(`${blobUrl}&download=1`);
        expectDownloads(link);
    });

    it("keeps local URLs unchanged in both modes", () => {
        renderBlock([
            { label: "Open", file: pdf, behavior: "open" },
            { label: "Download", file: pdf, behavior: "download" },
        ]);

        const open = screen.getByRole("link", { name: /^Open/ });
        const download = screen.getByRole("link", { name: "Download" });
        expect(open.getAttribute("href")).toBe(pdf.url);
        expectOpensInNewTab(open);
        expect(download.getAttribute("href")).toBe(pdf.url);
        expectDownloads(download);
    });

    it("opens images in a new tab", () => {
        renderBlock(
            [
                {
                    label: "Certificate scan",
                    file: {
                        ...pdf,
                        mimeType: "image/png",
                        url: "https://test.public.blob.vercel-storage.com/scan.png",
                    },
                    behavior: "open",
                },
            ],
            "en",
        );

        const link = screen.getByRole("link", { name: /Certificate scan/ });
        expect(link.getAttribute("href")).toBe(
            "https://test.public.blob.vercel-storage.com/scan.png",
        );
        expectOpensInNewTab(link);
        expect(link.textContent).toContain("(opens in a new tab)");
    });

    it("always downloads formats the browser cannot display", () => {
        renderBlock([{ label: "Smlouva", file: docx, behavior: "open" }]);

        const link = screen.getByRole("link", { name: "Smlouva" });
        expect(link.getAttribute("href")).toBe(`${docx.url}?download=1`);
        expectDownloads(link);
    });
});
