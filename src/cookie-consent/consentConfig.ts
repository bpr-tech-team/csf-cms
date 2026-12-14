import type { CookieConsentConfig, Section } from "vanilla-cookieconsent";

import { GOOGLE_MEASUREMENT_DOMAIN } from "@/analytics/googleMeasurement";
import type { AppLocale } from "@/i18n/config";
import {
    CONSENT_COOKIE_NAME,
    CONSENT_DURATION_DAYS,
    type CookieCategory,
    type CookieConsentContent,
} from "./content";

/**
 * Increase when purposes, services or recipients change: visitors are then
 * asked for consent again.
 */
const CONSENT_REVISION = 3;

// Buttons and categories stay in code so that an edit in the CMS cannot make
// refusing harder than accepting or disconnect a category from its services.
const labels = {
    cs: {
        acceptAll: "Povolit vše",
        necessaryOnly: "Pouze nezbytné",
        customize: "Nastavení",
        save: "Uložit nastavení",
        close: "Zavřít",
        privacy: "Ochrana osobních údajů",
        cookiePolicy: "Zásady cookies",
        preferencesTitle: "Nastavení cookies",
        necessary: "Nezbytné",
        analytics: "Analytické",
        external: "Externí obsah",
        name: "Název",
        provider: "Poskytovatel",
        purpose: "Účel",
        duration: "Doba uložení",
        tableCaption: "Seznam cookies a služeb",
        services: "služba|služby",
    },
    en: {
        acceptAll: "Accept all",
        necessaryOnly: "Necessary only",
        customize: "Settings",
        save: "Save settings",
        close: "Close",
        privacy: "Privacy policy",
        cookiePolicy: "Cookie policy",
        preferencesTitle: "Cookie settings",
        necessary: "Necessary",
        analytics: "Analytics",
        external: "External content",
        name: "Name",
        provider: "Provider",
        purpose: "Purpose",
        duration: "Storage period",
        tableCaption: "List of cookies and services",
        services: "service|services",
    },
} satisfies Record<AppLocale, Record<string, string>>;

const htmlEntities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
};

// The library inserts every text as HTML; CMS values are plain text.
const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (character) => htmlEntities[character]);

export function createConsentConfig(
    content: CookieConsentContent,
    locale: AppLocale,
): CookieConsentConfig {
    const t = labels[locale];
    const policyLinks = [
        { href: content.links.privacy, label: t.privacy },
        { href: content.links.cookiePolicy, label: t.cookiePolicy },
    ]
        .filter(({ href }) => href)
        .map(({ href, label }) => `<a href="${escapeHtml(href!)}">${label}</a>`)
        .join(" ");

    const cookieTable = (
        category: CookieCategory,
    ): Pick<Section, "cookieTable"> => {
        const body = content.cookies
            .filter((cookie) => cookie.category === category)
            .map(({ name, provider, purpose, duration }) => ({
                name: escapeHtml(name),
                provider: escapeHtml(provider),
                purpose: escapeHtml(purpose),
                duration: escapeHtml(duration),
            }));
        return body.length
            ? {
                  cookieTable: {
                      caption: t.tableCaption,
                      headers: {
                          name: t.name,
                          provider: t.provider,
                          purpose: t.purpose,
                          duration: t.duration,
                      },
                      body,
                  },
              }
            : {};
    };

    return {
        mode: "opt-in",
        revision: CONSENT_REVISION,
        // The page, including the privacy policy, stays readable before a choice.
        disablePageInteraction: false,
        cookie: {
            name: CONSENT_COOKIE_NAME,
            path: "/",
            sameSite: "Lax",
            expiresAfterDays: CONSENT_DURATION_DAYS,
        },
        guiOptions: {
            consentModal: {
                layout: "box",
                position: "bottom right",
                equalWeightButtons: true,
            },
            preferencesModal: { layout: "box", equalWeightButtons: true },
        },
        categories: {
            necessary: { enabled: true, readOnly: true },
            analytics: {
                enabled: false,
                services: {
                    vercelAnalytics: { label: "Vercel Web Analytics" },
                    speedInsights: { label: "Vercel Speed Insights" },
                    googleAnalytics: {
                        label: "Google Analytics 4",
                        // GA sets its cookies on the registrable domain.
                        cookies: [
                            { name: /^_ga(?:_|$)/, path: "/" },
                            {
                                name: /^_ga(?:_|$)/,
                                path: "/",
                                domain: GOOGLE_MEASUREMENT_DOMAIN,
                            },
                        ],
                    },
                },
            },
            external: {
                enabled: false,
                services: {
                    googleMaps: { label: "Google Maps" },
                    youtube: { label: "YouTube" },
                },
            },
        },
        language: {
            default: locale,
            translations: {
                [locale]: {
                    consentModal: {
                        title: escapeHtml(content.bannerTitle),
                        description: escapeHtml(content.bannerDescription),
                        acceptAllBtn: t.acceptAll,
                        acceptNecessaryBtn: t.necessaryOnly,
                        showPreferencesBtn: t.customize,
                        ...(policyLinks ? { footer: policyLinks } : {}),
                    },
                    preferencesModal: {
                        title: t.preferencesTitle,
                        acceptAllBtn: t.acceptAll,
                        acceptNecessaryBtn: t.necessaryOnly,
                        savePreferencesBtn: t.save,
                        closeIconLabel: t.close,
                        serviceCounterLabel: t.services,
                        sections: [
                            {
                                description:
                                    escapeHtml(content.preferencesDescription) +
                                    (policyLinks
                                        ? `<span class="pm__policy-links">${policyLinks}</span>`
                                        : ""),
                            },
                            {
                                title: t.necessary,
                                description: escapeHtml(
                                    content.necessaryDescription,
                                ),
                                linkedCategory: "necessary",
                                ...cookieTable("necessary"),
                            },
                            {
                                title: t.analytics,
                                description: escapeHtml(
                                    content.analyticsDescription,
                                ),
                                linkedCategory: "analytics",
                                ...cookieTable("analytics"),
                            },
                            {
                                title: t.external,
                                description: escapeHtml(
                                    content.externalContentDescription,
                                ),
                                linkedCategory: "external",
                                ...cookieTable("external"),
                            },
                        ],
                    },
                },
            },
        },
    };
}
