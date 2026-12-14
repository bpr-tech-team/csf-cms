"use client";

import { sendGTMEvent } from "@next/third-parties/google";

import { resolveGoogleMeasurementConfig } from "./googleMeasurement";

type ConsentState = {
    analytics_storage: "granted" | "denied";
    ad_storage: "denied";
    ad_user_data: "denied";
    ad_personalization: "denied";
};

export type FormAnalyticsEvent = {
    event: "generate_lead";
    form_id: string;
    site_language: string;
};

declare global {
    interface Window {
        [key: `ga-disable-${string}`]: boolean | undefined;
    }
}

export function getGoogleMeasurementConfig() {
    if (typeof window === "undefined" || !window.location) return;
    return resolveGoogleMeasurementConfig(window.location.hostname);
}

const consentState = (accepted: boolean): ConsentState => ({
    analytics_storage: accepted ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
});

let initialized = false;
let accepted = false;

// Consent commands use Google's Arguments protocol; a plain array is ignored.
const command: (
    name: "consent",
    action: "default" | "update",
    state: ConsentState,
) => void = function () {
    // eslint-disable-next-line prefer-rest-params -- Google expects an Arguments object.
    window.dataLayer!.push(arguments);
};

/** Connects the cookie banner's analytics choice to Google consent mode. */
export function synchronizeGoogleConsent(next: boolean) {
    const config = getGoogleMeasurementConfig();
    if (!config) return;
    window.dataLayer ??= [];
    window[`ga-disable-${config.measurementId}`] = !next;
    if (!initialized) {
        command("consent", "default", consentState(false));
        initialized = true;
    }
    if (accepted === next) return;
    accepted = next;
    command("consent", "update", consentState(next));
    // The banner has saved the choice and cleared _ga cookies before calling
    // us. Reload to unload the scripts and listeners GTM already injected.
    if (!next) window.location.reload();
}

export function trackGoogleFormEvent(event: FormAnalyticsEvent) {
    // Measurement must never turn a successful submission into a failure,
    // even when an extension or a container replaces dataLayer.push.
    try {
        const config = getGoogleMeasurementConfig();
        if (
            !config ||
            !accepted ||
            window[`ga-disable-${config.measurementId}`]
        )
            return;
        sendGTMEvent(event);
    } catch {
        // Optional analytics may fail silently.
    }
}
