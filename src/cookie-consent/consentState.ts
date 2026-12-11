"use client";

import { useSyncExternalStore } from "react";
import * as CookieConsent from "vanilla-cookieconsent";

import type { AppLocale } from "@/i18n/config";
import { createConsentConfig } from "./consentConfig";
import type { CookieCategory, CookieConsentContent } from "./content";

const serviceCategories = {
    vercelAnalytics: "analytics",
    speedInsights: "analytics",
    googleMaps: "external",
    youtube: "external",
} satisfies Record<string, CookieCategory>;

export type ConsentService = keyof typeof serviceCategories;

let initialization: Promise<void> | undefined;

/** The library owns one banner per document, also across Strict Mode effects. */
export const initializeConsent = (
    content: CookieConsentContent,
    locale: AppLocale,
) =>
    (initialization ??= CookieConsent.run(
        createConsentConfig(content, locale),
    ));

export async function showConsentPreferences() {
    await initialization;
    CookieConsent.showPreferences();
}

export const hasServiceConsent = (service: ConsentService) =>
    typeof window !== "undefined" &&
    CookieConsent.validConsent() &&
    CookieConsent.acceptedService(service, serviceCategories[service]);

const subscribe = (notify: () => void) => {
    window.addEventListener("cc:onConsent", notify);
    window.addEventListener("cc:onChange", notify);
    return () => {
        window.removeEventListener("cc:onConsent", notify);
        window.removeEventListener("cc:onChange", notify);
    };
};

export const useServiceConsent = (service: ConsentService) =>
    useSyncExternalStore(
        subscribe,
        () => hasServiceConsent(service),
        () => false,
    );
