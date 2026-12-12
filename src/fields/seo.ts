import type { Field } from "payload";
import {
    MetaDescriptionField,
    MetaImageField,
    MetaTitleField,
    OverviewField,
    PreviewField,
} from "@payloadcms/plugin-seo/fields";
import { adminStaticText, adminText } from "@/i18n/admin";

export const seoFields = (): Field[] => {
    const image = MetaImageField({
        relationTo: "media",
        overrides: { label: adminText("csf:fields:seo:metaImage:label") },
    });
    image.admin = {
        ...image.admin,
        description: adminText("csf:fields:seo:metaImage:description"),
    };

    return [
        OverviewField({
            titlePath: "meta.title",
            descriptionPath: "meta.description",
            imagePath: "meta.image",
            overrides: {
                label: adminStaticText("csf:fields:seo:overview:label"),
            },
        }),
        MetaTitleField({
            hasGenerateFn: true,
            overrides: { label: adminText("csf:fields:seo:metaTitle:label") },
        }),
        image,
        MetaDescriptionField({
            overrides: {
                label: adminText("csf:fields:seo:metaDescription:label"),
            },
        }),
        PreviewField({
            hasGenerateFn: true,
            titlePath: "meta.title",
            descriptionPath: "meta.description",
            overrides: {
                label: adminStaticText("csf:fields:seo:preview:label"),
            },
        }),
    ];
};
