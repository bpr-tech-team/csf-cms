import { describe, expect, it, vi, afterEach } from "vitest";

import {
    CONSENT_COOKIE_NAME,
    getDefaultTexts,
    resolveConsentContent,
} from "./content";
import { createConsentConfig } from "./consentConfig";

const noLinks = { privacy: null, cookiePolicy: null };

describe("cookie consent content", () => {
    afterEach(() => vi.unstubAllEnvs());

    it("uses default texts of the same language for empty values", () => {
        const content = resolveConsentContent(
            { bannerTitle: "  ", bannerDescription: "Own text", cookies: [] },
            "en",
            noLinks,
        );
        expect(content.bannerTitle).toBe(getDefaultTexts("en").bannerTitle);
        expect(content.bannerDescription).toBe("Own text");
        expect(content.cookies.map(({ name }) => name)).toContain(
            CONSENT_COOKIE_NAME,
        );
    });

    it("discloses reCAPTCHA only when it is configured", () => {
        const names = () =>
            resolveConsentContent({}, "cs", noLinks).cookies.map(
                ({ name }) => name,
            );
        vi.stubEnv("NEXT_PUBLIC_RECAPTCHA_SITE_KEY", "");
        expect(names()).not.toContain("_GRECAPTCHA");
        vi.stubEnv("NEXT_PUBLIC_RECAPTCHA_SITE_KEY", "key");
        expect(names()).toContain("_GRECAPTCHA");
    });

    it("escapes CMS texts before they are inserted as HTML", () => {
        const config = createConsentConfig(
            resolveConsentContent(
                { bannerDescription: "<img src=x onerror=alert(1)>" },
                "cs",
                {
                    privacy: '/gdpr"onclick="alert(1)',
                    cookiePolicy: "/zasady-cookies",
                },
            ),
            "cs",
        );
        const html = JSON.stringify(config.language.translations.cs);
        expect(html).not.toContain("<img");
        expect(html).toContain("&lt;img");
        expect(html).toContain("/gdpr&quot;onclick");
        expect(html).toContain("/zasady-cookies");
    });

    it("is opt-in with equally weighted choices", () => {
        const config = createConsentConfig(
            resolveConsentContent({}, "cs", noLinks),
            "cs",
        );
        expect(config.mode).toBe("opt-in");
        expect(config.categories.analytics.enabled).toBe(false);
        expect(config.categories.external.enabled).toBe(false);
        expect(config.guiOptions?.consentModal?.equalWeightButtons).toBe(true);
        expect(config.disablePageInteraction).toBe(false);
    });
});
