import type { CsfTranslationKey } from "@/i18n/admin";
import type { Page } from "@/payload-types";
import type { Where } from "payload";

export const pageTypeViews = [
    { value: "standard", labelKey: "csf:components:pageTypeViews:standard" },
    { value: "service", labelKey: "csf:components:pageTypeViews:service" },
    { value: "computer", labelKey: "csf:components:pageTypeViews:computer" },
    { value: "branch", labelKey: "csf:components:pageTypeViews:branch" },
    { value: "post", labelKey: "csf:components:pageTypeViews:post" },
] as const satisfies { value: Page["pageType"]; labelKey: CsfTranslationKey }[];

export function pageTypeWhere(pageType: Page["pageType"]): Where {
    return { and: [{ pageType: { equals: pageType } }] };
}

export const isPageType = (value: unknown): value is Page["pageType"] =>
    pageTypeViews.some((view) => view.value === value);

export function pageTypeCreateURL(
    url: string,
    type?: Page["pageType"],
    locale?: string,
) {
    if (!type && !locale) return url;
    const target = new URL(url, "http://payload.local");
    if (type) target.searchParams.set("pageType", type);
    if (locale && !target.searchParams.has("locale")) {
        target.searchParams.set("locale", locale);
    }
    return url.startsWith("/")
        ? `${target.pathname}${target.search}${target.hash}`
        : target.href;
}

// Payload's filter editor can wrap conditions in AND / OR groups.
export function activePageType(where: unknown): Page["pageType"] | undefined {
    if (!where || typeof where !== "object") return undefined;

    const filter = where as Where;
    const value = !Array.isArray(filter.pageType)
        ? filter.pageType?.equals
        : undefined;
    if (pageTypeViews.some((view) => view.value === value)) {
        return value as Page["pageType"];
    }

    if (Array.isArray(filter.and)) {
        const types = filter.and.map(activePageType).filter(Boolean);
        if (types.length && types.every((type) => type === types[0])) {
            return types[0];
        }
    }

    if (Array.isArray(filter.or) && filter.or.length) {
        const types = filter.or.map(activePageType);
        if (types.every((type) => type === types[0])) return types[0];
    }

    return undefined;
}
