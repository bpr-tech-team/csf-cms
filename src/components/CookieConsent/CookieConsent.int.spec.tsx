import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { gateEmbeds } from "@/blocks/FlexibleContent/gateEmbeds";
import { resolveConsentContent } from "@/cookie-consent/content";

type BeforeSend = (event: object) => object | null;
const beforeSend: { analytics?: BeforeSend; speedInsights?: BeforeSend } = {};

vi.mock("@vercel/analytics/next", () => ({
    Analytics: (props: { beforeSend: BeforeSend }) => {
        beforeSend.analytics = props.beforeSend;
        return <i data-testid="analytics" />;
    },
}));
vi.mock("@vercel/speed-insights/next", () => ({
    SpeedInsights: (props: { beforeSend: BeforeSend }) => {
        beforeSend.speedInsights = props.beforeSend;
        return <i data-testid="speed-insights" />;
    },
}));

const content = resolveConsentContent({}, "cs", {
    privacy: "/ochrana-osobnich-udaju",
    cookiePolicy: null,
});
const bannerButton = (role: string) =>
    document.querySelector<HTMLButtonElement>(
        `#cc-main .cm button[data-role="${role}"]`,
    )!;

const renderSite = async () => {
    const [{ CookieConsentBanner }, { SiteMeasurement }] = await Promise.all([
        import("./index"),
        import("./SiteMeasurement"),
    ]);
    render(
        <>
            <CookieConsentBanner content={content} locale="cs" />
            <SiteMeasurement analytics speedInsights />
            <a href="#nastaveni-cookies" target="_blank">
                <b>Změnit souhlas</b>
            </a>
            <a href="#kontakt">Kontakt</a>
        </>,
    );
    await waitFor(() =>
        expect(document.querySelector("#cc-main")).toBeTruthy(),
    );
};

const mapTitle = "Mapa pobočky";
const videoHtml = gateEmbeds(
    '<iframe src="https://www.youtube.com/embed/a" title="Video"></iframe>' +
        '<iframe src="https://player.vimeo.com/video/1" title="Vimeo"></iframe>',
    "cs",
);

const settingsAreOpen = () =>
    document.documentElement.classList.contains("show--preferences");

describe("cookie consent", () => {
    beforeEach(() => {
        vi.resetModules();
        // The library hides the banner from automated browsers.
        vi.spyOn(window.navigator, "userAgent", "get").mockReturnValue(
            "Mozilla/5.0 Chrome/140",
        );
    });

    afterEach(async () => {
        cleanup();
        (await import("vanilla-cookieconsent")).reset(true);
        vi.restoreAllMocks();
        window.history.replaceState(null, "", "/");
        delete beforeSend.analytics;
        delete beforeSend.speedInsights;
    });

    it("measures nothing before a choice or after refusal", async () => {
        await renderSite();
        expect(screen.queryByTestId("analytics")).toBeNull();
        expect(screen.queryByTestId("speed-insights")).toBeNull();

        act(() => bannerButton("necessary").click());
        expect(document.cookie).toContain("csf_cookie_consent=");
        expect(screen.queryByTestId("analytics")).toBeNull();
        expect(screen.queryByTestId("speed-insights")).toBeNull();
    });

    it("stops measurement when consent is withdrawn in the settings", async () => {
        await renderSite();
        act(() => bannerButton("all").click());
        await waitFor(() => screen.getByTestId("analytics"));
        screen.getByTestId("speed-insights");
        const event = { url: "/" };
        expect(beforeSend.analytics?.(event)).toBe(event);

        act(() => screen.getByText("Změnit souhlas").click());
        const reject = await waitFor(() => {
            const button = document.querySelector<HTMLButtonElement>(
                '#cc-main .pm button[data-role="necessary"]',
            );
            expect(button).toBeTruthy();
            return button!;
        });
        act(() => reject.click());

        await waitFor(() =>
            expect(screen.queryByTestId("analytics")).toBeNull(),
        );
        expect(screen.queryByTestId("speed-insights")).toBeNull();
        // Scripts already in the page keep calling these.
        expect(beforeSend.analytics?.(event)).toBeNull();
        expect(beforeSend.speedInsights?.(event)).toBeNull();
    });

    it("opens the settings from a link and keeps the visitor on the page", async () => {
        await renderSite();
        const click = (text: string, init?: MouseEventInit) => {
            const event = new MouseEvent("click", {
                bubbles: true,
                cancelable: true,
                ...init,
            });
            act(() => void screen.getByText(text).dispatchEvent(event));
            return event;
        };

        // Other links and a new tab requested by the visitor stay untouched.
        expect(click("Kontakt").defaultPrevented).toBe(false);
        expect(
            click("Změnit souhlas", { ctrlKey: true }).defaultPrevented,
        ).toBe(false);
        expect(settingsAreOpen()).toBe(false);

        expect(click("Změnit souhlas").defaultPrevented).toBe(true);
        await waitFor(() => expect(settingsAreOpen()).toBe(true));
    });

    it("opens the settings when the address already contains the link", async () => {
        window.history.replaceState(null, "", "/#nastaveni-cookies");
        await renderSite();
        await waitFor(() => expect(settingsAreOpen()).toBe(true));
    });

    it("shows maps and videos while the visitor consents to them", async () => {
        await renderSite();
        const [{ GoogleMapEmbed }, { GatedHTML }] = await Promise.all([
            import("@/components/ExternalEmbed/GoogleMapEmbed"),
            import("@/blocks/FlexibleContent/GatedHTML"),
        ]);
        render(
            <>
                <GoogleMapEmbed
                    locale="cs"
                    src="https://www.google.com/maps?output=embed"
                    title={mapTitle}
                />
                <GatedHTML html={videoHtml} />
            </>,
        );
        expect(document.querySelector("iframe")).toBeNull();

        act(() => bannerButton("all").click());
        await waitFor(() => screen.getByTitle("Video"));
        expect(screen.getByTitle(mapTitle).tagName).toBe("IFRAME");
        // The page must not jump to a map the visitor did not ask for.
        expect(document.activeElement?.tagName).not.toBe("IFRAME");
        // Not named in the consent, so it still needs a click.
        expect(screen.queryByTitle("Vimeo")).toBeNull();

        act(() => screen.getByText("Změnit souhlas").click());
        const reject = await waitFor(() => {
            const button = document.querySelector<HTMLButtonElement>(
                '#cc-main .pm button[data-role="necessary"]',
            );
            expect(button).toBeTruthy();
            return button!;
        });
        act(() => reject.click());
        await waitFor(() =>
            expect(document.querySelector("iframe")).toBeNull(),
        );
        screen.getByRole("button", { name: "Načíst mapu" });
        expect(
            screen.getAllByRole("button", { name: "Načíst obsah" }),
        ).toHaveLength(2);
    });
});
