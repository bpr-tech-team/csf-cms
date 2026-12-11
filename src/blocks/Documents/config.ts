import type { Block } from "payload";

import { blockSpacingFields } from "@/fields/blockSpacing";

import { documentMimeTypes } from "./documentLink";

export const Documents: Block = {
    slug: "documents",
    interfaceName: "DocumentsBlock",
    labels: {
        singular: { cs: "Dokumenty", en: "Documents" },
        plural: { cs: "Bloky dokumentů", en: "Document blocks" },
    },
    fields: [
        blockSpacingFields(),
        {
            name: "heading",
            type: "text",
            label: { cs: "Nadpis", en: "Heading" },
            required: true,
        },
        {
            name: "documents",
            type: "array",
            label: { cs: "Dokumenty", en: "Documents" },
            labels: {
                singular: { cs: "Dokument", en: "Document" },
                plural: { cs: "Dokumenty", en: "Documents" },
            },
            minRows: 1,
            required: true,
            fields: [
                {
                    name: "label",
                    type: "text",
                    label: { cs: "Název odkazu", en: "Link label" },
                    required: true,
                },
                {
                    name: "file",
                    type: "upload",
                    relationTo: "media",
                    filterOptions: {
                        mimeType: { in: [...documentMimeTypes] },
                    },
                    label: { cs: "Soubor", en: "File" },
                    admin: {
                        description: {
                            cs: "PDF, obrázek nebo dokument Office.",
                            en: "PDF, image or Office document.",
                        },
                    },
                    required: true,
                },
                {
                    name: "behavior",
                    type: "select",
                    label: { cs: "Po kliknutí", en: "On click" },
                    defaultValue: "open",
                    required: true,
                    options: [
                        {
                            value: "open",
                            label: {
                                cs: "Otevřít v nové záložce",
                                en: "Open in a new tab",
                            },
                        },
                        {
                            value: "download",
                            label: { cs: "Stáhnout", en: "Download" },
                        },
                    ],
                    admin: {
                        description: {
                            cs: "V nové záložce lze otevřít jen PDF a obrázky. Ostatní formáty (DOCX, XLSX…) se vždy stáhnou.",
                            en: "Only PDFs and images can open in a new tab. Other formats (DOCX, XLSX…) are always downloaded.",
                        },
                    },
                },
            ],
        },
    ],
};
