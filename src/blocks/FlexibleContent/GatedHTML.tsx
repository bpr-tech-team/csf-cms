"use client";

import { useEffect, useRef, type MouseEvent, type RefObject } from "react";

import {
    useServiceConsent,
    type ConsentService,
} from "@/cookie-consent/consentState";

const showEmbed = (notice: Element) => {
    const iframe = notice
        .querySelector("template")
        ?.content.firstElementChild?.cloneNode(true);
    if (!(iframe instanceof HTMLElement)) return;

    notice.replaceWith(iframe);
    return iframe;
};

const loadRequestedEmbed = (event: MouseEvent<HTMLDivElement>) => {
    const notice = (event.target as Element)
        .closest("[data-embed-load]")
        ?.closest("[data-embed-notice]");
    if (notice) showEmbed(notice)?.focus({ preventScroll: true });
};

/** Shows the embeds of a service while the visitor consents to it. */
const useConsentedEmbeds = (
    container: RefObject<HTMLDivElement | null>,
    html: string,
    service: ConsentService,
) => {
    const allowed = useServiceConsent(service);

    useEffect(() => {
        if (!allowed) return;
        const notices = container.current?.querySelectorAll(
            `[data-embed-notice="${service}"]`,
        );
        const shown = Array.from(notices ?? [], (notice) => ({
            notice,
            iframe: showEmbed(notice),
        }));
        return () => {
            for (const { notice, iframe } of shown) iframe?.replaceWith(notice);
        };
    }, [allowed, container, html, service]);
};

/** Renders the output of gateEmbeds and loads embeds with consent or a click. */
export const GatedHTML = ({ html }: { html: string }) => {
    const container = useRef<HTMLDivElement>(null);
    useConsentedEmbeds(container, html, "googleMaps");
    useConsentedEmbeds(container, html, "youtube");

    return (
        <div
            className="w-full overflow-x-auto [&_iframe]:max-w-full [&_img]:max-w-full"
            dangerouslySetInnerHTML={{ __html: html }}
            data-reveal="embed"
            onClick={loadRequestedEmbed}
            ref={container}
        />
    );
};
