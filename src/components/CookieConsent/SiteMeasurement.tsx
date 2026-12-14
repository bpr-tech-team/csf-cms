"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { getGoogleMeasurementConfig } from "@/analytics/googleTagManager";
import {
    hasServiceConsent,
    useServiceConsent,
} from "@/cookie-consent/consentState";

/**
 * Loads each service only with its consent. A loaded script stays in the page
 * after consent is withdrawn, so beforeSend also stops its events.
 */
export function SiteMeasurement({
    analytics,
    speedInsights,
    google = false,
}: {
    analytics: boolean;
    speedInsights: boolean;
    google?: boolean;
}) {
    const analyticsAllowed = useServiceConsent("vercelAnalytics");
    const speedInsightsAllowed = useServiceConsent("speedInsights");
    const googleAllowed = useServiceConsent("googleAnalytics");
    const googleConfig =
        google && googleAllowed ? getGoogleMeasurementConfig() : undefined;

    return (
        <>
            {googleConfig && (
                <GoogleTagManager gtmId={googleConfig.containerId} />
            )}
            {analytics && analyticsAllowed && (
                <Analytics
                    beforeSend={(event) =>
                        hasServiceConsent("vercelAnalytics") ? event : null
                    }
                />
            )}
            {speedInsights && speedInsightsAllowed && (
                <SpeedInsights
                    beforeSend={(event) =>
                        hasServiceConsent("speedInsights") ? event : null
                    }
                />
            )}
        </>
    );
}
