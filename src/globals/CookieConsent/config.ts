import type { GlobalConfig, TextareaField, TextField } from "payload";

import { authenticated } from "@/access/authenticated";
import {
    getDefaultCookies,
    getDefaultTexts,
    type EditableConsentTexts,
} from "@/cookie-consent/content";
import { COOKIE_SETTINGS_HASH } from "@/cookie-consent/settingsLink";
import { defaultLocale, isLocale } from "@/i18n/config";
import { revalidateCookieConsent } from "./hooks/revalidateCookieConsent";
import { adminStaticText, adminText } from "@/i18n/admin";

const contentLocale = (locale?: string) =>
    isLocale(locale) ? locale : defaultLocale;

const consentText = (
    name: keyof EditableConsentTexts,
    type: "text" | "textarea",
    label: TextField["label"],
) =>
    ({
        name,
        type,
        localized: true,
        label,
        defaultValue: ({ locale }: { locale?: string }) =>
            getDefaultTexts(contentLocale(locale))[name],
    }) as TextareaField | TextField;

export const CookieConsent: GlobalConfig = {
    slug: "cookie-consent",
    typescript: { interface: "CookieConsent" },
    label: adminText("csf:globals:cookieConsent:label"),
    access: { read: () => true, update: authenticated },
    admin: {
        description: adminStaticText("csf:globals:cookieConsent:description"),
    },
    fields: [
        {
            name: "privacyPage",
            type: "relationship",
            relationTo: "pages",
            label: adminText("csf:globals:cookieConsent:privacyPage:label"),
            admin: {
                description: adminText(
                    "csf:globals:cookieConsent:privacyPage:description",
                ),
            },
        },
        {
            name: "cookiePolicyPage",
            type: "relationship",
            relationTo: "pages",
            label: adminText(
                "csf:globals:cookieConsent:cookiePolicyPage:label",
            ),
            admin: {
                description: adminText(
                    "csf:globals:cookieConsent:cookiePolicyPage:description",
                    { hash: COOKIE_SETTINGS_HASH },
                ),
            },
        },
        consentText(
            "bannerTitle",
            "text",
            adminText("csf:globals:cookieConsent:bannerTitle:label"),
        ),
        consentText(
            "bannerDescription",
            "textarea",
            adminText("csf:globals:cookieConsent:bannerDescription:label"),
        ),
        consentText(
            "preferencesDescription",
            "textarea",
            adminText("csf:globals:cookieConsent:preferencesDescription:label"),
        ),
        consentText(
            "necessaryDescription",
            "textarea",
            adminText("csf:globals:cookieConsent:necessaryDescription:label"),
        ),
        consentText(
            "analyticsDescription",
            "textarea",
            adminText("csf:globals:cookieConsent:analyticsDescription:label"),
        ),
        consentText(
            "externalContentDescription",
            "textarea",
            adminText(
                "csf:globals:cookieConsent:externalContentDescription:label",
            ),
        ),
        {
            name: "cookies",
            type: "array",
            localized: true,
            label: adminText("csf:globals:cookieConsent:cookies:label"),
            labels: {
                singular: adminText(
                    "csf:globals:cookieConsent:cookies:singular",
                ),
                plural: adminText("csf:globals:cookieConsent:cookies:plural"),
            },
            admin: {
                description: adminText(
                    "csf:globals:cookieConsent:cookies:description",
                ),
            },
            defaultValue: ({ locale }: { locale?: string }) =>
                getDefaultCookies(contentLocale(locale)),
            fields: [
                {
                    name: "category",
                    type: "select",
                    required: true,
                    defaultValue: "necessary",
                    label: adminText(
                        "csf:globals:cookieConsent:cookies:category:label",
                    ),
                    options: [
                        {
                            value: "necessary",
                            label: adminText(
                                "csf:globals:cookieConsent:cookies:category:options:necessary",
                            ),
                        },
                        {
                            value: "analytics",
                            label: adminText(
                                "csf:globals:cookieConsent:cookies:category:options:analytics",
                            ),
                        },
                        {
                            value: "external",
                            label: adminText(
                                "csf:globals:cookieConsent:cookies:category:options:external",
                            ),
                        },
                    ],
                },
                {
                    name: "name",
                    type: "text",
                    required: true,
                    label: adminText(
                        "csf:globals:cookieConsent:cookies:name:label",
                    ),
                },
                {
                    name: "provider",
                    type: "text",
                    required: true,
                    label: adminText(
                        "csf:globals:cookieConsent:cookies:provider:label",
                    ),
                },
                {
                    name: "purpose",
                    type: "text",
                    required: true,
                    label: adminText(
                        "csf:globals:cookieConsent:cookies:purpose:label",
                    ),
                },
                {
                    name: "duration",
                    type: "text",
                    required: true,
                    label: adminText(
                        "csf:globals:cookieConsent:cookies:duration:label",
                    ),
                },
            ],
        },
    ],
    hooks: { afterChange: [revalidateCookieConsent] },
};
