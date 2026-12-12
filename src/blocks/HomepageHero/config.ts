import { blockSpacingFields } from "@/fields/blockSpacing";
import { contentIcon } from "@/fields/contentIcon";
import type { Block } from "payload";
import { highlightedTextsField } from "@/fields/highlightedTexts";
import { heroBackgroundField } from "@/fields/heroBackground";
import { heroContentFields } from "@/fields/heroContent";
import { linkGroup } from "@/fields/linkGroup";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const HomepageHero: Block = {
    slug: "homepageHero",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/homepage.hero.webp",
                alt: adminFallbackText("csf:blocks:homepageHero:thumbnailAlt"),
            },
        },
    },
    interfaceName: "HomepageHeroBlock",
    labels: {
        singular: adminText("csf:blocks:homepageHero:singular"),
        plural: adminText("csf:blocks:homepageHero:plural"),
    },
    fields: [
        blockSpacingFields(),
        heroBackgroundField(false),
        {
            name: "slides",
            type: "array",
            labels: {
                singular: adminText("csf:blocks:homepageHero:slides:singular"),
                plural: adminText("csf:blocks:homepageHero:slides:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: heroContentFields(),
            label: adminText("csf:blocks:homepageHero:slides:label"),
            maxRows: 5,
            minRows: 1,
        },
        {
            name: "autoplay",
            type: "checkbox",
            defaultValue: true,
            label: adminText("csf:blocks:homepageHero:autoplay:label"),
        },
        {
            name: "autoplayInterval",
            type: "number",
            admin: {
                condition: (_, { autoplay } = {}) => Boolean(autoplay),
                description: adminText(
                    "csf:blocks:homepageHero:autoplayInterval:description",
                ),
            },
            defaultValue: 7000,
            label: adminText("csf:blocks:homepageHero:autoplayInterval:label"),
            max: 20000,
            min: 3000,
        },
        {
            name: "intro",
            type: "group",
            fields: [
                {
                    name: "eyebrow",
                    type: "text",
                    label: adminText(
                        "csf:blocks:homepageHero:intro:eyebrow:label",
                    ),
                },
                {
                    name: "heading",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:homepageHero:intro:heading:label",
                    ),
                    required: true,
                },
                highlightedTextsField(),
                {
                    name: "description",
                    type: "textarea",
                    label: adminText(
                        "csf:blocks:homepageHero:intro:descriptionField:label",
                    ),
                    required: true,
                },
            ],
            label: adminText("csf:blocks:homepageHero:intro:label"),
        },
        {
            name: "quickLinks",
            type: "array",
            labels: {
                singular: adminText(
                    "csf:blocks:homepageHero:quickLinks:singular",
                ),
                plural: adminText("csf:blocks:homepageHero:quickLinks:plural"),
            },
            admin: {
                initCollapsed: true,
            },
            fields: [
                {
                    name: "image",
                    type: "upload",
                    label: adminText(
                        "csf:blocks:homepageHero:quickLinks:image:label",
                    ),
                    relationTo: "media",
                    required: true,
                },
                contentIcon({ required: true }),
                {
                    name: "title",
                    type: "text",
                    label: adminText(
                        "csf:blocks:homepageHero:quickLinks:title:label",
                    ),
                    required: true,
                },
                linkGroup({
                    appearances: false,
                    overrides: {
                        maxRows: 1,
                    },
                }),
            ],
            label: adminText("csf:blocks:homepageHero:quickLinks:label"),
            maxRows: 3,
            minRows: 3,
        },
    ],
};
