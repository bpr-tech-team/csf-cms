// @vitest-environment-options {"url":"https://www.csf.cz/"}
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { resolveConsentContent } from "@/cookie-consent/content";

const gtmEvents: object[] = [];

vi.mock("@next/third-parties/google", () => ({
    GoogleTagManager: ({ gtmId }: { gtmId: string }) => (
        <i data-testid="gtm" data-id={gtmId} />
    ),
    sendGTMEvent: (event: object) => gtmEvents.push(event),
}));
vi.mock("@vercel/analytics/next", () => ({ Analytics: () => null }));
vi.mock("@vercel/speed-insights/next", () => ({ SpeedInsights: () => null }));

const bannerButton = (role: string) =>
    document.querySelector<HTMLButtonElement>(
        `#cc-main .cm button[data-role="${role}"]`,
    )!;

// Consent commands are Arguments objects; other entries are plain events.
const consentCommands = () =>
    (window.dataLayer ?? [])
        .map((entry) => Array.from(entry as ArrayLike<unknown>))
        .filter(([name]) => name === "consent");

const renderSite = async () => {
    const [{ CookieConsentBanner }, { SiteMeasurement }] = await Promise.all([
        import("@/components/CookieConsent"),
        import("@/components/CookieConsent/SiteMeasurement"),
    ]);
    const content = resolveConsentContent({}, "cs", {
        privacy: null,
        cookiePolicy: null,
    });
    render(
        <>
            <CookieConsentBanner content={content} locale="cs" />
            <SiteMeasurement analytics={false} speedInsights={false} google />
        </>,
    );
    await waitFor(() =>
        expect(document.querySelector("#cc-main")).toBeTruthy(),
    );
};

const trackForm = async () => {
    const { trackGoogleFormEvent } = await import("./googleTagManager");
    trackGoogleFormEvent({
        event: "generate_lead",
        form_id: "1",
        site_language: "cs",
    });
};

describe("Google Tag Manager", () => {
    beforeEach(() => {
        vi.resetModules();
        vi.stubEnv("NEXT_PUBLIC_GTM_ID", "GTM-TEST123");
        vi.stubEnv("NEXT_PUBLIC_GA4_ID", "G-TEST456");
        vi.spyOn(window.navigator, "userAgent", "get").mockReturnValue(
            "Mozilla/5.0 Chrome/140",
        );
        delete window.dataLayer;
        gtmEvents.length = 0;
    });

    afterEach(async () => {
        cleanup();
        (await import("vanilla-cookieconsent")).reset(true);
        vi.restoreAllMocks();
        vi.unstubAllEnvs();
    });

    it("sets denied consent first and loads nothing without a choice or after refusal", async () => {
        await renderSite();
        expect(consentCommands()[0]).toEqual([
            "consent",
            "default",
            {
                analytics_storage: "denied",
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied",
            },
        ]);
        expect(screen.queryByTestId("gtm")).toBeNull();

        act(() => bannerButton("necessary").click());
        expect(screen.queryByTestId("gtm")).toBeNull();
        expect(window["ga-disable-G-TEST456"]).toBe(true);
        await trackForm();
        expect(gtmEvents).toEqual([]);
    });

    it("loads GTM and sends form events only after analytics consent", async () => {
        await renderSite();
        act(() => bannerButton("all").click());

        await waitFor(() =>
            expect(screen.getByTestId("gtm").dataset.id).toBe("GTM-TEST123"),
        );
        expect(consentCommands().at(-1)).toEqual([
            "consent",
            "update",
            expect.objectContaining({
                analytics_storage: "granted",
                ad_storage: "denied",
            }),
        ]);
        expect(window["ga-disable-G-TEST456"]).toBe(false);

        await trackForm();
        expect(gtmEvents).toEqual([
            { event: "generate_lead", form_id: "1", site_language: "cs" },
        ]);
    });
});
