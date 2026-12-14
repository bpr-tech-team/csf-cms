/** GTM runs only on the public site, never on previews or localhost. */
export const GOOGLE_MEASUREMENT_DOMAIN = "csf.cz";
const hostnames = [
    GOOGLE_MEASUREMENT_DOMAIN,
    `www.${GOOGLE_MEASUREMENT_DOMAIN}`,
];

export type GoogleMeasurementConfig = {
    containerId: string;
    measurementId: string;
};

/** Both IDs must be set: GA4 is configured in GTM, its ID stops it on withdrawal. */
export const hasGoogleMeasurementIds = (
    containerId = process.env.NEXT_PUBLIC_GTM_ID,
    measurementId = process.env.NEXT_PUBLIC_GA4_ID,
) =>
    Boolean(
        containerId &&
        /^GTM-[A-Z0-9]+$/.test(containerId) &&
        measurementId &&
        /^G-[A-Z0-9]+$/.test(measurementId),
    );

export function resolveGoogleMeasurementConfig(
    hostname: string,
    containerId = process.env.NEXT_PUBLIC_GTM_ID,
    measurementId = process.env.NEXT_PUBLIC_GA4_ID,
): GoogleMeasurementConfig | undefined {
    if (
        !hostnames.includes(hostname) ||
        !hasGoogleMeasurementIds(containerId, measurementId)
    )
        return;
    return { containerId: containerId!, measurementId: measurementId! };
}
