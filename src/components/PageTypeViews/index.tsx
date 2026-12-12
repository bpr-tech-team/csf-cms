"use client";

import {
    DefaultListView,
    Link,
    NavGroup,
    parseSearchParams,
    useAuth,
    useConfig,
    useListQuery,
    useLocale,
    useNav,
    useTranslation,
} from "@payloadcms/ui";
import type { ListViewClientProps } from "payload";
import { usePathname, useSearchParams } from "next/navigation";
import { formatAdminURL } from "payload/shared";

import type { CsfTranslationKey } from "@/i18n/admin";

import {
    activePageType,
    pageTypeCreateURL,
    pageTypeViews,
    pageTypeWhere,
} from "./views";
import "./styles.css";

export function PageTypeListView(props: ListViewClientProps) {
    const { query } = useListQuery();
    const locale = useLocale();
    return (
        <DefaultListView
            {...props}
            newDocumentURL={pageTypeCreateURL(
                props.newDocumentURL,
                activePageType(query.where),
                locale?.code,
            )}
        />
    );
}

export function PageTypeNav() {
    const { permissions } = useAuth();
    const { config } = useConfig();
    const { navOpen } = useNav();
    const { t } = useTranslation<object, CsfTranslationKey>();
    const locale = useLocale();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const listURL = formatAdminURL({
        adminRoute: config.routes.admin,
        path: "/collections/pages",
    });
    const activeType =
        pathname === listURL
            ? activePageType(parseSearchParams(searchParams).where)
            : undefined;

    const canReadPages = permissions?.collections?.pages?.read;
    if (!canReadPages) return null;

    return (
        <NavGroup label={t("csf:components:pageTypeViews:navGroup")}>
            {pageTypeViews.map(({ value, labelKey }) => {
                const query = new URLSearchParams({
                    "where[and][0][pageType][equals]": value,
                    page: "1",
                });
                if (locale?.code) query.set("locale", locale.code);
                const isActive = value === activeType;

                return (
                    <Link
                        aria-current={isActive ? "page" : undefined}
                        className="nav__link"
                        href={`${listURL}?${query}`}
                        id={`nav-pages-${value}`}
                        key={value}
                        prefetch={false}
                        tabIndex={navOpen ? undefined : -1}
                    >
                        {isActive && <div className="nav__link-indicator" />}
                        <span className="nav__link-label">{t(labelKey)}</span>
                    </Link>
                );
            })}
        </NavGroup>
    );
}

export function PageTypeTabs() {
    const { query, refineListData } = useListQuery();
    const { t } = useTranslation<object, CsfTranslationKey>();
    const activeType = activePageType(query.where);
    const views = [
        { value: undefined, labelKey: "csf:components:pageTypeViews:all" },
        ...pageTypeViews,
    ] as const;

    return (
        <div
            aria-label={t("csf:components:pageTypeViews:groupLabel")}
            className="page-type-views"
            role="group"
        >
            {views.map(({ value, labelKey }) => (
                <button
                    aria-pressed={value === activeType}
                    className="page-type-views__button"
                    key={value ?? "all"}
                    onClick={() => {
                        // Start a fresh view; retain locale, columns and sorting.
                        void refineListData({
                            page: 1,
                            search: undefined,
                            where: value ? pageTypeWhere(value) : undefined,
                        });
                    }}
                    type="button"
                >
                    {t(labelKey)}
                </button>
            ))}
        </div>
    );
}
