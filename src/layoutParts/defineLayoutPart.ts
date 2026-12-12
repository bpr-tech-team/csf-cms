import type {
    CollectionAfterChangeHook,
    CollectionAfterDeleteHook,
    CollectionSlug,
    DataFromCollectionSlug,
} from "payload";
import { getPayload } from "payload";
import { revalidateTag } from "next/cache";

import type { CsfAdminTexts } from "@/i18n/adminTexts/cs";
import type { AppLocale } from "@/i18n/config";
import type { Page, SiteSettings } from "@/payload-types";
import { cacheData } from "@/utilities/dataCache";

/** Admin texts every layout part collection needs under `csf:{slug}`. */
export type LayoutPartTexts = Record<
    | "singular"
    | "plural"
    | "description"
    | "title"
    | "titleDescription"
    | "usedBy"
    | "systemPagesNotice",
    string
>;

/**
 * Collections that hold a shared page part (header, footer). The slug doubles
 * as the `csf` admin text namespace, so the texts are checked here.
 */
export type LayoutPartSlug = {
    [K in keyof CsfAdminTexts]: CsfAdminTexts[K] extends LayoutPartTexts
        ? K
        : never;
}[keyof CsfAdminTexts] &
    CollectionSlug;

/** Keys of `TSlug`'s admin texts, e.g. `csf:headers:usedBy`. */
export type LayoutPartTextKey<TSlug extends LayoutPartSlug = LayoutPartSlug> =
    `csf:${TSlug}:${keyof LayoutPartTexts}`;

export type LayoutPartDoc<TSlug extends LayoutPartSlug> =
    DataFromCollectionSlug<TSlug>;

/** A relationship value as Payload returns it at any depth. */
export type LayoutPartReference<TSlug extends LayoutPartSlug> =
    LayoutPartDoc<TSlug>["id"] | LayoutPartDoc<TSlug> | null | undefined;

/** Exact type equality; mutual assignability would let structurally
 * compatible parts (a header and a footer) stand in for each other. */
type Equals<A, B> =
    (<G>() => G extends A ? 1 : 2) extends <G>() => G extends B ? 1 : 2
        ? true
        : false;

/** Fields of `T` that hold a single relationship to `TSlug` records. */
type ReferenceFields<T, TSlug extends LayoutPartSlug> = {
    [K in keyof T & string]-?: Equals<
        NonNullable<T[K]>,
        NonNullable<LayoutPartReference<TSlug>>
    > extends true
        ? K
        : never;
}[keyof T & string];

/** Page fields that select a `TSlug` record. */
export type PageField<TSlug extends LayoutPartSlug = LayoutPartSlug> =
    ReferenceFields<Page, TSlug>;
/** Site settings fields that select a `TSlug` record. */
export type SystemSettingField<TSlug extends LayoutPartSlug = LayoutPartSlug> =
    ReferenceFields<SiteSettings, TSlug>;

export type LayoutPart<
    TSlug extends LayoutPartSlug,
    TPageField extends PageField<TSlug> = PageField<TSlug>,
    TSystemSettingField extends SystemSettingField<TSlug> =
        SystemSettingField<TSlug>,
> = {
    slug: TSlug;
    /** Relationship field on pages; also names the part in tags and logs. */
    pageField: TPageField;
    /** Relationship field in Site settings used by system routes. */
    systemSettingField: TSystemSettingField;
    /** Shared by every cached record; expired when linked pages change URL. */
    collectionTag: TSlug;
    tag: (id: LayoutPartDoc<TSlug>["id"]) => string;
    relationId: (
        value: LayoutPartReference<TSlug>,
    ) => LayoutPartDoc<TSlug>["id"] | null;
    /** The record visible to public visitors, or null once it was deleted. */
    getCached: (
        id: LayoutPartDoc<TSlug>["id"],
        locale: AppLocale,
    ) => Promise<LayoutPartDoc<TSlug> | null>;
    revalidateAfterChange: CollectionAfterChangeHook<LayoutPartDoc<TSlug>>;
    revalidateAfterDelete: CollectionAfterDeleteHook<LayoutPartDoc<TSlug>>;
};

/**
 * Describes a shared page part kept as records of its own collection. Pages
 * and Site settings reference a record; routes read it by ID through a cache
 * entry tagged per record, so editing one expires only the routes using it.
 */
export const defineLayoutPart = <
    TSlug extends LayoutPartSlug,
    TPageField extends PageField<TSlug>,
    TSystemSettingField extends SystemSettingField<TSlug>,
>({
    pageField,
    slug,
    systemSettingField,
}: {
    slug: TSlug;
    pageField: TPageField;
    systemSettingField: TSystemSettingField;
}): LayoutPart<TSlug, TPageField, TSystemSettingField> => {
    type Doc = LayoutPartDoc<TSlug>;

    const tag = (id: Doc["id"]) => `${pageField}_${id}`;

    // Every route rendering the part reads it through `getCached`, so its tag
    // expires the cached data and the prerendered routes that used it,
    // including system routes whose part comes from Site settings.
    const expire = (id: Doc["id"]) => revalidateTag(tag(id), { expire: 0 });

    return {
        slug,
        pageField,
        systemSettingField,
        collectionTag: slug,
        tag,
        relationId: (value) =>
            typeof value === "object" ? (value?.id ?? null) : (value ?? null),
        getCached: (id, locale) =>
            cacheData(
                async (): Promise<Doc | null> => {
                    // Loaded lazily: collection configs import this module and
                    // are themselves imported by the Payload config.
                    const { default: config } = await import("@payload-config");
                    const payload = await getPayload({ config });

                    return (await payload.findByID({
                        // Widened: Payload's join options do not resolve
                        // for a generic slug.
                        collection: slug as LayoutPartSlug,
                        id,
                        depth: 1,
                        disableErrors: true,
                        draft: false,
                        // The reverse page list is an admin aid, not content.
                        joins: false,
                        locale,
                        overrideAccess: false,
                    })) as Doc | null;
                },
                [`public-${pageField}`, String(id), locale],
                { tags: [slug, tag(id)] },
            )(),
        revalidateAfterChange: ({ doc, req: { payload, context } }) => {
            if (!context.disableRevalidate) {
                payload.logger.info(`Revalidating ${pageField} ${doc.id}`);
                expire(doc.id);
            }

            return doc;
        },
        revalidateAfterDelete: ({ doc, req: { context } }) => {
            // The database clears references; re-rendered routes omit the part.
            if (!context.disableRevalidate) expire(doc.id);

            return doc;
        },
    };
};
