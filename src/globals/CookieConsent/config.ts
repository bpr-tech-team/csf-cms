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

const contentLocale = (locale?: string) =>
    isLocale(locale) ? locale : defaultLocale;

const consentText = (
    name: keyof EditableConsentTexts,
    type: "text" | "textarea",
    label: { cs: string; en: string },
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
    label: { cs: "Cookies", en: "Cookies" },
    access: { read: () => true, update: authenticated },
    admin: {
        description: {
            cs: "Texty cookie lišty a seznam používaných cookies. Prázdné pole použije výchozí text. Tlačítka a kategorie se nastavují v kódu. Při přidání nové služby kontaktujte vývojáře: služba se musí zapojit do souhlasu a návštěvníci musí být požádáni o nový souhlas.",
            en: "Cookie banner texts and the list of cookies in use. An empty field uses the default text. Buttons and categories are set in code. Contact a developer when adding a service: it must be connected to the consent and visitors must be asked again.",
        },
    },
    fields: [
        {
            name: "privacyPage",
            type: "relationship",
            relationTo: "pages",
            label: {
                cs: "Stránka o ochraně osobních údajů",
                en: "Privacy policy page",
            },
            admin: {
                description: {
                    cs: "Odkaz se zobrazí v cookie liště i v nastavení. Bez vybrané stránky se odkaz nezobrazí.",
                    en: "Linked from the banner and the settings. No link is shown until a page is selected.",
                },
            },
        },
        {
            name: "cookiePolicyPage",
            type: "relationship",
            relationTo: "pages",
            label: { cs: "Stránka Zásady cookies", en: "Cookie policy page" },
            admin: {
                description: {
                    cs: `Na stránku vložte odkaz nebo tlačítko s vlastní URL ${COOKIE_SETTINGS_HASH}: otevře nastavení cookies. Bez něj návštěvníci nemohou souhlas odvolat. Obsah stránky musí odpovídat seznamu cookies níže.`,
                    en: `Add a link or button with the custom URL ${COOKIE_SETTINGS_HASH} to the page: it opens the cookie settings. Without it, visitors cannot withdraw consent. The page must match the list of cookies below.`,
                },
            },
        },
        consentText("bannerTitle", "text", {
            cs: "Nadpis lišty",
            en: "Banner title",
        }),
        consentText("bannerDescription", "textarea", {
            cs: "Text lišty",
            en: "Banner text",
        }),
        consentText("preferencesDescription", "textarea", {
            cs: "Úvod v nastavení",
            en: "Settings introduction",
        }),
        consentText("necessaryDescription", "textarea", {
            cs: "Popis nezbytných cookies",
            en: "Necessary cookies description",
        }),
        consentText("analyticsDescription", "textarea", {
            cs: "Popis analytických služeb",
            en: "Analytics description",
        }),
        consentText("externalContentDescription", "textarea", {
            cs: "Popis externího obsahu",
            en: "External content description",
        }),
        {
            name: "cookies",
            type: "array",
            localized: true,
            label: {
                cs: "Seznam cookies a služeb",
                en: "Cookies and services",
            },
            labels: {
                singular: { cs: "Položka", en: "Item" },
                plural: { cs: "Položky", en: "Items" },
            },
            admin: {
                description: {
                    cs: "Každý jazyk má vlastní seznam.",
                    en: "Each language has its own list.",
                },
            },
            defaultValue: ({ locale }: { locale?: string }) =>
                getDefaultCookies(contentLocale(locale)),
            fields: [
                {
                    name: "category",
                    type: "select",
                    required: true,
                    defaultValue: "necessary",
                    label: { cs: "Kategorie", en: "Category" },
                    options: [
                        {
                            value: "necessary",
                            label: { cs: "Nezbytné", en: "Necessary" },
                        },
                        {
                            value: "analytics",
                            label: { cs: "Analytické", en: "Analytics" },
                        },
                        {
                            value: "external",
                            label: {
                                cs: "Externí obsah",
                                en: "External content",
                            },
                        },
                    ],
                },
                {
                    name: "name",
                    type: "text",
                    required: true,
                    label: { cs: "Název", en: "Name" },
                },
                {
                    name: "provider",
                    type: "text",
                    required: true,
                    label: { cs: "Poskytovatel", en: "Provider" },
                },
                {
                    name: "purpose",
                    type: "text",
                    required: true,
                    label: { cs: "Účel", en: "Purpose" },
                },
                {
                    name: "duration",
                    type: "text",
                    required: true,
                    label: { cs: "Doba uložení", en: "Storage period" },
                },
            ],
        },
    ],
    hooks: { afterChange: [revalidateCookieConsent] },
};
