import { hasGoogleMeasurementIds } from "@/analytics/googleMeasurement";
import type { AppLocale } from "@/i18n/config";
import type { CookieConsent } from "@/payload-types";

export const CONSENT_COOKIE_NAME = "csf_cookie_consent";
export const CONSENT_DURATION_DAYS = 180;

export type CookieCategory = "necessary" | "analytics" | "external";

export type CookieRecord = {
    category: CookieCategory;
    name: string;
    provider: string;
    purpose: string;
    duration: string;
};

/** Texts editors can change in Payload. */
export type EditableConsentTexts = {
    bannerTitle: string;
    bannerDescription: string;
    preferencesDescription: string;
    necessaryDescription: string;
    analyticsDescription: string;
    externalContentDescription: string;
};

/** Null when the page is not selected or not published. */
export type ConsentLinks = {
    privacy: string | null;
    cookiePolicy: string | null;
};

export type CookieConsentContent = EditableConsentTexts & {
    cookies: CookieRecord[];
    links: ConsentLinks;
};

const defaultTexts: Record<AppLocale, EditableConsentTexts> = {
    cs: {
        bannerTitle: "Cookies na našem webu",
        bannerDescription:
            "Nezbytné cookies zajišťují fungování webu. S vaším souhlasem budeme také měřit návštěvnost a rychlost stránek a zobrazovat mapy a videa od společnosti Google. Souhlas můžete kdykoli změnit nebo odvolat na stránce Zásady cookies.",
        preferencesDescription:
            "Vyberte, které služby můžeme při vaší návštěvě používat. Volitelné služby spustíme až po vašem souhlasu. Svou volbu můžete kdykoli změnit na stránce Zásady cookies.",
        necessaryDescription:
            "Jsou potřeba pro fungování webu: pamatují si vaši volbu cookies a udržují vás přihlášené v přehledu servisních zakázek. Nelze je vypnout.",
        analyticsDescription:
            "Služby Vercel měří návštěvnost a rychlost webu. Každou službu můžete povolit samostatně.",
        externalContentDescription:
            "S vaším souhlasem se mapy Google a videa YouTube načtou automaticky. Google přitom získá údaje o vašem zařízení, například IP adresu, a může ukládat vlastní cookies. Bez souhlasu můžete každou mapu nebo video načíst tlačítkem. Vložený obsah jiných poskytovatelů se vždy načte až po kliknutí.",
    },
    en: {
        bannerTitle: "Cookies on our website",
        bannerDescription:
            "Necessary cookies keep the website working. With your consent, we will also measure traffic and page speed and show maps and videos from Google. You can change or withdraw your consent at any time on the Cookie policy page.",
        preferencesDescription:
            "Choose which services we may use during your visit. Optional services start only after you consent. You can change your choice at any time on the Cookie policy page.",
        necessaryDescription:
            "These are required for the website to work: they remember your cookie choice and keep you signed in to the service orders overview. They cannot be turned off.",
        analyticsDescription:
            "Vercel services measure website traffic and speed. You can allow each service separately.",
        externalContentDescription:
            "With your consent, Google Maps and YouTube videos load automatically. Google then receives data about your device, such as your IP address, and may store its own cookies. Without consent, you can load each map or video with a button. Embedded content from other providers always loads only after a click.",
    },
};

const defaultCookies: Record<AppLocale, CookieRecord[]> = {
    cs: [
        {
            category: "necessary",
            name: CONSENT_COOKIE_NAME,
            provider: "CSF, s.r.o.",
            purpose: "Pamatuje si vaši volbu cookies.",
            duration: `${CONSENT_DURATION_DAYS} dní`,
        },
        {
            category: "necessary",
            name: "csf-service-session",
            provider: "CSF, s.r.o.",
            purpose:
                "Udržuje přihlášení do přehledu servisních zakázek. Ukládá se až po přihlášení.",
            duration: "8 hodin",
        },
        {
            category: "analytics",
            name: "Vercel Web Analytics",
            provider: "Vercel Inc. (USA)",
            purpose: "Měří návštěvnost stránek.",
            duration: "Neukládá cookies",
        },
        {
            category: "analytics",
            name: "Vercel Speed Insights",
            provider: "Vercel Inc. (USA)",
            purpose: "Měří rychlost načítání stránek.",
            duration: "Neukládá cookies",
        },
        {
            category: "external",
            name: "Google Maps",
            provider: "Google Ireland Limited",
            purpose: "Zobrazuje mapy. Google může ukládat vlastní cookies.",
            duration: "Určuje Google",
        },
        {
            category: "external",
            name: "YouTube",
            provider: "Google Ireland Limited",
            purpose: "Přehrává videa. Google může ukládat vlastní cookies.",
            duration: "Určuje Google",
        },
    ],
    en: [
        {
            category: "necessary",
            name: CONSENT_COOKIE_NAME,
            provider: "CSF, s.r.o.",
            purpose: "Remembers your cookie choice.",
            duration: `${CONSENT_DURATION_DAYS} days`,
        },
        {
            category: "necessary",
            name: "csf-service-session",
            provider: "CSF, s.r.o.",
            purpose:
                "Keeps you signed in to the service orders overview. Stored only after you sign in.",
            duration: "8 hours",
        },
        {
            category: "analytics",
            name: "Vercel Web Analytics",
            provider: "Vercel Inc. (USA)",
            purpose: "Measures page traffic.",
            duration: "Stores no cookies",
        },
        {
            category: "analytics",
            name: "Vercel Speed Insights",
            provider: "Vercel Inc. (USA)",
            purpose: "Measures page loading speed.",
            duration: "Stores no cookies",
        },
        {
            category: "external",
            name: "Google Maps",
            provider: "Google Ireland Limited",
            purpose: "Shows maps. Google may store its own cookies.",
            duration: "Set by Google",
        },
        {
            category: "external",
            name: "YouTube",
            provider: "Google Ireland Limited",
            purpose: "Plays videos. Google may store its own cookies.",
            duration: "Set by Google",
        },
    ],
};

// reCAPTCHA loads with the forms when its key is set, so it must be disclosed.
const recaptchaCookie: Record<AppLocale, CookieRecord> = {
    cs: {
        category: "necessary",
        name: "_GRECAPTCHA",
        provider: "Google Ireland Limited",
        purpose:
            "Chrání formuláře před roboty. Načte se, až když začnete vyplňovat formulář.",
        duration: "180 dní",
    },
    en: {
        category: "necessary",
        name: "_GRECAPTCHA",
        provider: "Google Ireland Limited",
        purpose:
            "Protects forms from bots. Loads only when you start filling in a form.",
        duration: "180 days",
    },
};

// GTM with GA4 loads only when its IDs are set, so it is disclosed only then.
const googleAnalyticsDescription: Record<AppLocale, string> = {
    cs: "Služby Vercel a Google Analytics 4 měří návštěvnost a rychlost webu. Google Analytics se načítá přes Google Tag Manager a ukládá vlastní cookies. Každou službu můžete povolit samostatně.",
    en: "Vercel services and Google Analytics 4 measure website traffic and speed. Google Analytics loads through Google Tag Manager and stores its own cookies. You can allow each service separately.",
};

const googleAnalyticsCookies: Record<AppLocale, CookieRecord[]> = {
    cs: [
        {
            category: "analytics",
            name: "_ga",
            provider: "Google Ireland Limited",
            purpose: "Google Analytics 4: rozlišuje návštěvníky.",
            duration: "2 roky",
        },
        {
            category: "analytics",
            name: "_ga_<ID>",
            provider: "Google Ireland Limited",
            purpose: "Google Analytics 4: uchovává stav relace.",
            duration: "2 roky",
        },
    ],
    en: [
        {
            category: "analytics",
            name: "_ga",
            provider: "Google Ireland Limited",
            purpose: "Google Analytics 4: distinguishes visitors.",
            duration: "2 years",
        },
        {
            category: "analytics",
            name: "_ga_<ID>",
            provider: "Google Ireland Limited",
            purpose: "Google Analytics 4: keeps the session state.",
            duration: "2 years",
        },
    ],
};

export const getDefaultTexts = (locale: AppLocale): EditableConsentTexts =>
    hasGoogleMeasurementIds()
        ? {
              ...defaultTexts[locale],
              analyticsDescription: googleAnalyticsDescription[locale],
          }
        : defaultTexts[locale];

export const getDefaultCookies = (locale: AppLocale): CookieRecord[] => [
    ...defaultCookies[locale],
    ...(hasGoogleMeasurementIds() ? googleAnalyticsCookies[locale] : []),
    ...(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim()
        ? [recaptchaCookie[locale]]
        : []),
];

type StoredContent = Partial<
    Pick<CookieConsent, keyof EditableConsentTexts | "cookies">
>;

/** Anything left empty in Payload uses the default text of the same language. */
export function resolveConsentContent(
    stored: StoredContent,
    locale: AppLocale,
    links: ConsentLinks,
): CookieConsentContent {
    const defaults = getDefaultTexts(locale);
    const text = (key: keyof EditableConsentTexts) =>
        stored[key]?.trim() || defaults[key];

    return {
        bannerTitle: text("bannerTitle"),
        bannerDescription: text("bannerDescription"),
        preferencesDescription: text("preferencesDescription"),
        necessaryDescription: text("necessaryDescription"),
        analyticsDescription: text("analyticsDescription"),
        externalContentDescription: text("externalContentDescription"),
        cookies: stored.cookies?.length
            ? stored.cookies.map(
                  ({ category, name, provider, purpose, duration }) => ({
                      category,
                      name,
                      provider,
                      purpose,
                      duration,
                  }),
              )
            : getDefaultCookies(locale),
        links,
    };
}
