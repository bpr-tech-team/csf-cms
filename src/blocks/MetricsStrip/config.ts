import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const MetricsStrip: Block = {
    slug: "metricsStrip",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/metrics-strip.webp",
                alt: adminFallbackText("csf:blocks:metricsStrip:thumbnailAlt"),
            },
        },
    },
    interfaceName: "MetricsStripBlock",
    fields: [
        blockSpacingFields(),
        {
            name: "heading",
            type: "text",
            label: adminText("csf:blocks:metricsStrip:heading:label"),
            required: true,
        },
        {
            name: "items",
            type: "array",
            labels: {
                singular: adminText("csf:blocks:metricsStrip:items:singular"),
                plural: adminText("csf:blocks:metricsStrip:items:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "prefix",
                    type: "text",
                    label: adminText(
                        "csf:blocks:metricsStrip:items:prefix:label",
                    ),
                },
                {
                    name: "value",
                    type: "number",
                    label: adminText(
                        "csf:blocks:metricsStrip:items:value:label",
                    ),
                    required: true,
                },
                {
                    name: "showDecimals",
                    type: "checkbox",
                    label: adminText(
                        "csf:blocks:metricsStrip:items:showDecimals:label",
                    ),
                    defaultValue: false,
                    admin: {
                        description: adminText(
                            "csf:blocks:metricsStrip:items:showDecimals:description",
                        ),
                    },
                },
                {
                    name: "suffix",
                    type: "text",
                    label: adminText(
                        "csf:blocks:metricsStrip:items:suffix:label",
                    ),
                },
                {
                    name: "label",
                    type: "text",
                    label: adminText(
                        "csf:blocks:metricsStrip:items:labelField:label",
                    ),
                    required: true,
                },
            ],
            label: adminText("csf:blocks:metricsStrip:items:label"),
            maxRows: 4,
            minRows: 1,
            required: true,
        },
    ],
    labels: {
        plural: adminText("csf:blocks:metricsStrip:plural"),
        singular: adminText("csf:blocks:metricsStrip:singular"),
    },
};
