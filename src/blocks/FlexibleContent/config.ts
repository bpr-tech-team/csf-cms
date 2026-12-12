import { blockSpacingFields } from "@/fields/blockSpacing";
import type { Block } from "payload";

import { link } from "@/fields/link";
import { sectionDividerField } from "@/fields/sectionDivider";
import type { FlexibleContentBlock } from "@/payload-types";
import { FlexibleGallery } from "@/blocks/Gallery/config";
import { contentIcon } from "@/fields/contentIcon";
import { defaultContentHeadingIcon } from "@/utilities/contentIcon";
import { adminFallbackText, adminText, translateCsf } from "@/i18n/admin";

const Heading: Block = {
    slug: "flexHeading",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/flex-heading.webp",
                alt: adminFallbackText("csf:blocks:flexHeading:thumbnailAlt"),
            },
        },
    },
    dbName: "flex_heading",
    interfaceName: "FlexibleHeadingElement",
    labels: {
        singular: adminText("csf:blocks:flexHeading:singular"),
        plural: adminText("csf:blocks:flexHeading:plural"),
    },
    fields: [
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:flexHeading:heading:label"),
            required: true,
        },
        contentIcon({
            required: true,
            defaultFontAwesome: defaultContentHeadingIcon,
        }),
    ],
};

const Text: Block = {
    slug: "flexText",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/flex-text.webp",
                alt: adminFallbackText("csf:blocks:flexText:thumbnailAlt"),
            },
        },
    },
    dbName: "flex_text",
    interfaceName: "FlexibleTextElement",
    labels: {
        singular: adminText("csf:blocks:flexText:singular"),
        plural: adminText("csf:blocks:flexText:plural"),
    },
    fields: [
        {
            name: "richText",
            type: "richText",
            label: adminText("csf:blocks:flexText:richText:label"),
            required: true,
        },
    ],
};

const Button: Block = {
    slug: "flexButton",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/flex-button.webp",
                alt: adminFallbackText("csf:blocks:flexButton:thumbnailAlt"),
            },
        },
    },
    dbName: "flex_button",
    interfaceName: "FlexibleButtonElement",
    labels: {
        singular: adminText("csf:blocks:flexButton:singular"),
        plural: adminText("csf:blocks:flexButton:plural"),
    },
    fields: [link({ appearances: ["default", "outline"] })],
};

const Media: Block = {
    slug: "flexMedia",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/flex-media.webp",
                alt: adminFallbackText("csf:blocks:flexMedia:thumbnailAlt"),
            },
        },
    },
    dbName: "flex_media",
    interfaceName: "FlexibleMediaElement",
    labels: {
        singular: adminText("csf:blocks:flexMedia:singular"),
        plural: adminText("csf:blocks:flexMedia:plural"),
    },
    fields: [
        {
            name: "media",
            type: "upload",
            relationTo: "media",
            filterOptions: {
                or: [
                    { mimeType: { contains: "image/" } },
                    { mimeType: { contains: "video/" } },
                ],
            },
            label: adminText("csf:blocks:flexMedia:media:label"),
            required: true,
        },
        {
            name: "aspectRatio",
            type: "select",
            defaultValue: "original",
            label: adminText("csf:blocks:flexMedia:aspectRatio:label"),
            options: [
                {
                    label: adminText(
                        "csf:blocks:flexMedia:aspectRatio:options:original",
                    ),
                    value: "original",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:aspectRatio:options:square",
                    ),
                    value: "square",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:aspectRatio:options:landscape",
                    ),
                    value: "landscape",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:aspectRatio:options:wide",
                    ),
                    value: "wide",
                },
            ],
            required: true,
        },
        {
            name: "fit",
            type: "select",
            defaultValue: "cover",
            label: adminText("csf:blocks:flexMedia:fit:label"),
            admin: {
                condition: (_, siblingData) =>
                    siblingData?.aspectRatio !== "original",
            },
            options: [
                {
                    label: adminText("csf:blocks:flexMedia:fit:options:cover"),
                    value: "cover",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:fit:options:contain",
                    ),
                    value: "contain",
                },
            ],
        },
        {
            name: "position",
            type: "select",
            defaultValue: "center",
            label: adminText("csf:blocks:flexMedia:position:label"),
            admin: {
                condition: (_, siblingData) =>
                    siblingData?.aspectRatio !== "original",
            },
            options: [
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:topLeft",
                    ),
                    value: "topLeft",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:top",
                    ),
                    value: "top",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:topRight",
                    ),
                    value: "topRight",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:left",
                    ),
                    value: "left",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:center",
                    ),
                    value: "center",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:right",
                    ),
                    value: "right",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:bottomLeft",
                    ),
                    value: "bottomLeft",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:bottom",
                    ),
                    value: "bottom",
                },
                {
                    label: adminText(
                        "csf:blocks:flexMedia:position:options:bottomRight",
                    ),
                    value: "bottomRight",
                },
            ],
        },
    ],
};

const HTML: Block = {
    slug: "flexHtml",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/flex-html.webp",
                alt: adminFallbackText("csf:blocks:flexHtml:thumbnailAlt"),
            },
        },
    },
    dbName: "flex_html",
    interfaceName: "FlexibleHtmlElement",
    labels: {
        singular: adminText("csf:blocks:flexHtml:singular"),
        plural: adminText("csf:blocks:flexHtml:plural"),
    },
    fields: [
        {
            name: "html",
            type: "code",
            label: adminText("csf:blocks:flexHtml:html:label"),
            required: true,
            admin: {
                language: "html",
                description: adminText("csf:blocks:flexHtml:html:description"),
            },
        },
    ],
};

export const FlexibleContent: Block = {
    slug: "flexibleContent",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/flexible-content.webp",
                alt: adminFallbackText(
                    "csf:blocks:flexibleContent:thumbnailAlt",
                ),
            },
        },
    },
    dbName: "flex",
    interfaceName: "FlexibleContentBlock",
    labels: {
        singular: adminText("csf:blocks:flexibleContent:singular"),
        plural: adminText("csf:blocks:flexibleContent:plural"),
    },
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:flexibleContent:anchorId:label"),
        },
        {
            name: "theme",
            type: "radio",
            defaultValue: "light",
            required: true,
            admin: { layout: "horizontal" },
            label: adminText("csf:blocks:flexibleContent:theme:label"),
            options: [
                {
                    label: adminText(
                        "csf:blocks:flexibleContent:theme:options:light",
                    ),
                    value: "light",
                },
                {
                    label: adminText(
                        "csf:blocks:flexibleContent:theme:options:dark",
                    ),
                    value: "dark",
                },
            ],
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:blocks:flexibleContent:heading:label"),
        },
        {
            name: "intro",
            type: "richText",
            label: adminText("csf:blocks:flexibleContent:intro:label"),
        },
        sectionDividerField("none"),
        {
            type: "collapsible",
            label: adminText(
                "csf:blocks:flexibleContent:sections:mobileLayout",
            ),
            admin: {
                initCollapsed: true,
                condition: (_, siblingData) =>
                    siblingData.columns?.length === 2,
            },
            fields: [
                {
                    name: "mobileColumnOrder",
                    type: "radio",
                    defaultValue: "default",
                    label: adminText(
                        "csf:blocks:flexibleContent:mobileColumnOrder:label",
                    ),
                    admin: {
                        layout: "horizontal",
                        description: adminText(
                            "csf:blocks:flexibleContent:mobileColumnOrder:description",
                        ),
                    },
                    options: [
                        {
                            label: adminText(
                                "csf:blocks:flexibleContent:mobileColumnOrder:options:default",
                            ),
                            value: "default",
                        },
                        {
                            label: adminText(
                                "csf:blocks:flexibleContent:mobileColumnOrder:options:reverse",
                            ),
                            value: "reverse",
                        },
                    ],
                },
            ],
        },
        {
            name: "columns",
            dbName: "cols",
            type: "array",
            minRows: 0,
            maxRows: 2,
            validate: (value, { req, siblingData }) => {
                const content = siblingData as Partial<FlexibleContentBlock>;
                return (
                    Boolean(
                        value?.length ||
                        content?.heading?.trim() ||
                        content?.intro,
                    ) ||
                    translateCsf(
                        req.t,
                        "csf:blocks:flexibleContent:columns:required",
                    )
                );
            },
            label: adminText("csf:blocks:flexibleContent:columns:label"),
            labels: {
                singular: adminText(
                    "csf:blocks:flexibleContent:columns:singular",
                ),
                plural: adminText("csf:blocks:flexibleContent:columns:plural"),
            },
            admin: {
                description: adminText(
                    "csf:blocks:flexibleContent:columns:description",
                ),
            },
            fields: [
                {
                    type: "row",
                    fields: [
                        {
                            name: "horizontalAlign",
                            type: "select",
                            defaultValue: "left",
                            label: adminText(
                                "csf:blocks:flexibleContent:columns:horizontalAlign:label",
                            ),
                            options: [
                                {
                                    label: adminText(
                                        "csf:blocks:flexibleContent:columns:horizontalAlign:options:left",
                                    ),
                                    value: "left",
                                },
                                {
                                    label: adminText(
                                        "csf:blocks:flexibleContent:columns:horizontalAlign:options:center",
                                    ),
                                    value: "center",
                                },
                                {
                                    label: adminText(
                                        "csf:blocks:flexibleContent:columns:horizontalAlign:options:right",
                                    ),
                                    value: "right",
                                },
                            ],
                            required: true,
                        },
                        {
                            name: "verticalAlign",
                            type: "select",
                            defaultValue: "top",
                            label: adminText(
                                "csf:blocks:flexibleContent:columns:verticalAlign:label",
                            ),
                            options: [
                                {
                                    label: adminText(
                                        "csf:blocks:flexibleContent:columns:verticalAlign:options:top",
                                    ),
                                    value: "top",
                                },
                                {
                                    label: adminText(
                                        "csf:blocks:flexibleContent:columns:verticalAlign:options:center",
                                    ),
                                    value: "center",
                                },
                                {
                                    label: adminText(
                                        "csf:blocks:flexibleContent:columns:verticalAlign:options:bottom",
                                    ),
                                    value: "bottom",
                                },
                            ],
                            required: true,
                        },
                    ],
                },
                {
                    name: "mobileHorizontalAlign",
                    type: "select",
                    defaultValue: "inherit",
                    label: adminText(
                        "csf:blocks:flexibleContent:columns:mobileHorizontalAlign:label",
                    ),
                    admin: {
                        description: adminText(
                            "csf:blocks:flexibleContent:columns:mobileHorizontalAlign:description",
                        ),
                    },
                    options: [
                        {
                            label: adminText(
                                "csf:blocks:flexibleContent:columns:mobileHorizontalAlign:options:inherit",
                            ),
                            value: "inherit",
                        },
                        {
                            label: adminText(
                                "csf:blocks:flexibleContent:columns:mobileHorizontalAlign:options:left",
                            ),
                            value: "left",
                        },
                        {
                            label: adminText(
                                "csf:blocks:flexibleContent:columns:mobileHorizontalAlign:options:center",
                            ),
                            value: "center",
                        },
                        {
                            label: adminText(
                                "csf:blocks:flexibleContent:columns:mobileHorizontalAlign:options:right",
                            ),
                            value: "right",
                        },
                    ],
                },
                {
                    name: "elements",
                    type: "blocks",
                    labels: {
                        singular: adminText(
                            "csf:blocks:flexibleContent:columns:elements:singular",
                        ),
                        plural: adminText(
                            "csf:blocks:flexibleContent:columns:elements:plural",
                        ),
                    },
                    blocks: [
                        Heading,
                        Text,
                        Button,
                        Media,
                        FlexibleGallery,
                        HTML,
                    ],
                    minRows: 1,
                    required: true,
                    label: adminText(
                        "csf:blocks:flexibleContent:columns:elements:label",
                    ),
                    admin: { initCollapsed: true },
                },
            ],
        },
    ],
};
