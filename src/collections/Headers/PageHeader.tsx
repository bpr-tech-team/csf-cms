import type { CSSProperties, ReactNode } from "react";

import type { AppLocale } from "@/i18n/config";
import { getCachedSiteSettings } from "@/globals/SiteSettings/getCachedSiteSettings";
import { HeaderClient } from "./Component.client";
import {
    getCachedHeader,
    getHeaderId,
    type HeaderReference,
} from "./getCachedHeader";

// Heroes pull up under the header and anchors offset by its height; without a
// header both must start at the top. `contents` keeps the wrapper out of layout.
const withoutHeaderStyle = { "--site-header-height": "0px" } as CSSProperties;

/**
 * Renders the selected header before the page content. A page without one has
 * no header, and its content is laid out as if the header had zero height.
 */
export async function PageHeader({
    children,
    header,
    locale,
}: {
    children: ReactNode;
    header: HeaderReference;
    locale: AppLocale;
}) {
    const id = getHeaderId(header);
    const data = id === null ? null : await getCachedHeader(id, locale);

    if (!data) {
        return (
            <div className="contents" style={withoutHeaderStyle}>
                {children}
            </div>
        );
    }

    return (
        <>
            <HeaderClient data={data} locale={locale} />
            {children}
        </>
    );
}

/** Header for routes not backed by a page: post list, 404, customer zone. */
export async function SystemHeader({
    children,
    locale,
}: {
    children: ReactNode;
    locale: AppLocale;
}) {
    const settings = await getCachedSiteSettings();

    return (
        <PageHeader header={settings.systemHeader} locale={locale}>
            {children}
        </PageHeader>
    );
}
