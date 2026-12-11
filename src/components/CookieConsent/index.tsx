"use client";

import { useEffect } from "react";

import "./styles.css";
import {
    initializeConsent,
    showConsentPreferences,
} from "@/cookie-consent/consentState";
import type { CookieConsentContent } from "@/cookie-consent/content";
import {
    COOKIE_SETTINGS_HASH,
    isCookieSettingsClick,
} from "@/cookie-consent/settingsLink";
import type { AppLocale } from "@/i18n/config";

const openSettings = () => {
    showConsentPreferences().catch((error: unknown) => {
        console.error("Cookie settings could not be opened.", error);
    });
};

export function CookieConsentBanner({
    content,
    locale,
}: {
    content: CookieConsentContent;
    locale: AppLocale;
}) {
    useEffect(() => {
        initializeConsent(content, locale).catch((error: unknown) => {
            // Without a banner there is no consent: optional services stay off.
            console.error("Cookie consent could not be initialized.", error);
        });
        if (window.location.hash === COOKIE_SETTINGS_HASH) openSettings();
    }, [content, locale]);

    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if (!isCookieSettingsClick(event)) return;
            // Runs before the link's own handlers, so the page neither
            // navigates nor opens a new tab.
            event.preventDefault();
            event.stopPropagation();
            openSettings();
        };
        window.addEventListener("click", handleClick, true);
        return () => window.removeEventListener("click", handleClick, true);
    }, []);

    return null;
}
