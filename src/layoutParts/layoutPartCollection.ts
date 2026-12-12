import type { CollectionConfig, Field } from "payload";

import { authenticated } from "@/access/authenticated";
import { disableFallbackLocaleOnUpdate } from "@/hooks/disableFallbackLocaleOnUpdate";
import {
    adminText,
    globalsNavGroup,
    type CsfTranslationKey,
} from "@/i18n/admin";
import type {
    LayoutPart,
    LayoutPartSlug,
    LayoutPartTexts,
} from "./defineLayoutPart";
import type { SystemPagesNoticeProps } from "./SystemPagesNotice";

/**
 * Collection of a layout part: public read, internal title, the notice about
 * Site settings, the reverse list of pages using a record, and revalidation.
 * Only the part's own content fields differ between parts.
 */
export const layoutPartCollection = <TSlug extends LayoutPartSlug>(
    part: LayoutPart<TSlug>,
    { fields }: { fields: Field[] },
): CollectionConfig<TSlug> => {
    // `LayoutPartSlug` guarantees these keys exist under the part's slug.
    const text = (key: keyof LayoutPartTexts) =>
        `csf:${part.slug}:${key}` as CsfTranslationKey;
    const noticeProps: SystemPagesNoticeProps = {
        noticeKey: text("systemPagesNotice"),
        systemSettingField: part.systemSettingField,
    };

    return {
        slug: part.slug,
        access: {
            create: authenticated,
            delete: authenticated,
            read: () => true,
            update: authenticated,
        },
        admin: {
            group: globalsNavGroup,
            defaultColumns: ["title", "updatedAt"],
            description: adminText(text("description")),
            useAsTitle: "title",
        },
        fields: [
            {
                name: "title",
                type: "text",
                required: true,
                label: adminText(text("title")),
                admin: {
                    description: adminText(text("titleDescription")),
                },
            },
            ...fields,
            {
                name: "systemPagesNotice",
                type: "ui",
                admin: {
                    position: "sidebar",
                    components: {
                        Field: {
                            path: "@/layoutParts/SystemPagesNotice#SystemPagesNotice",
                            serverProps: noticeProps,
                        },
                    },
                },
            },
            {
                name: "usedBy",
                type: "join",
                collection: "pages",
                on: part.pageField,
                label: adminText(text("usedBy")),
                admin: {
                    allowCreate: false,
                    defaultColumns: ["title", "pageType", "slug", "_status"],
                    position: "sidebar",
                },
            },
        ],
        hooks: {
            beforeOperation: [disableFallbackLocaleOnUpdate],
            afterChange: [part.revalidateAfterChange],
            afterDelete: [part.revalidateAfterDelete],
        },
        labels: {
            singular: adminText(text("singular")),
            plural: adminText(text("plural")),
        },
    };
};
