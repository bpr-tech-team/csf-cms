import type { Block } from "payload";

import { blockSpacingFields } from "@/fields/blockSpacing";

import { documentMimeTypes } from "./documentLink";
import { adminText } from "@/i18n/admin";

export const Documents: Block = {
    slug: "documents",
    interfaceName: "DocumentsBlock",
    labels: {
        singular: adminText("csf:blocks:documents:singular"),
        plural: adminText("csf:blocks:documents:plural"),
    },
    fields: [
        blockSpacingFields(),
        {
            name: "heading",
            type: "text",
            label: adminText("csf:blocks:documents:heading:label"),
            required: true,
        },
        {
            name: "documents",
            type: "array",
            label: adminText("csf:blocks:documents:documents:label"),
            labels: {
                singular: adminText("csf:blocks:documents:documents:singular"),
                plural: adminText("csf:blocks:documents:documents:plural"),
            },
            minRows: 1,
            required: true,
            fields: [
                {
                    name: "label",
                    type: "text",
                    label: adminText(
                        "csf:blocks:documents:documents:labelField:label",
                    ),
                    required: true,
                },
                {
                    name: "file",
                    type: "upload",
                    relationTo: "media",
                    filterOptions: {
                        mimeType: { in: [...documentMimeTypes] },
                    },
                    label: adminText(
                        "csf:blocks:documents:documents:file:label",
                    ),
                    admin: {
                        description: adminText(
                            "csf:blocks:documents:documents:file:description",
                        ),
                    },
                    required: true,
                },
                {
                    name: "behavior",
                    type: "select",
                    label: adminText(
                        "csf:blocks:documents:documents:behavior:label",
                    ),
                    defaultValue: "open",
                    required: true,
                    options: [
                        {
                            value: "open",
                            label: adminText(
                                "csf:blocks:documents:documents:behavior:options:open",
                            ),
                        },
                        {
                            value: "download",
                            label: adminText(
                                "csf:blocks:documents:documents:behavior:options:download",
                            ),
                        },
                    ],
                    admin: {
                        description: adminText(
                            "csf:blocks:documents:documents:behavior:description",
                        ),
                    },
                },
            ],
        },
    ],
};
