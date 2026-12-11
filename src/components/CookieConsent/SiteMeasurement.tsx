"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
}: {
    analytics: boolean;
    speedInsights: boolean;
}) {
    const analyticsAllowed = useServiceConsent("vercelAnalytics");
    const speedInsightsAllowed = useServiceConsent("speedInsights");

    return (
        <>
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
