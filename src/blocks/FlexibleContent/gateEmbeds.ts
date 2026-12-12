import {
    embedNotice,
    embedNoticeClassNames,
} from "@/components/ExternalEmbed/notice";
import type { ConsentService } from "@/cookie-consent/consentState";
import type { AppLocale } from "@/i18n/config";

import { embedHost, isYouTubeHost } from "./embedHost";

// sanitizeFlexibleHTML always closes iframes and escapes attribute values.
const iframePattern = /<iframe\b([^>]*)>[\s\S]*?<\/iframe>/g;

const attribute = (attributes: string, name: string) =>
    attributes.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

const pixels = (value?: string) =>
    value && /^\d+$/.test(value) ? `${value}px` : undefined;

const googleMapsPattern =
    /^https:\/\/(?:(?:www\.)?google\.com\/maps|maps\.google\.com)(?:[/?#]|$)/;

/** Other providers are not named in the consent and always need a click. */
const embedService = (
    src: string,
    provider: string,
): ConsentService | undefined => {
    if (isYouTubeHost(provider)) return "youtube";
    if (googleMapsPattern.test(src)) return "googleMaps";
};

/**
 * Replaces third-party iframes in sanitized HTML with a notice and a button.
 * The iframe waits in an inert <template>, so nothing loads before GatedHTML
 * finds consent to its service or handles the click.
 */
export const gateEmbeds = (sanitizedHTML: string, locale: AppLocale): string =>
    sanitizedHTML.replace(iframePattern, (iframe, attributes: string) => {
        const src = attribute(attributes, "src");
        const provider = src && embedHost(src);
        if (!provider) return iframe;

        const notice = embedNotice[locale];
        const service = embedService(src, provider);
        const width = pixels(attribute(attributes, "width"));
        const height = pixels(attribute(attributes, "height"));
        const style = [
            width && `width:${width}`,
            height && `min-height:${height}`,
            attribute(attributes, "style"),
            // A fixed iframe height must not cut off the notice.
            "height:auto",
            "max-width:100%",
        ]
            .filter(Boolean)
            .join(";");

        return [
            `<div data-embed-notice${service ? `="${service}"` : ""} class="${embedNoticeClassNames.panel}" style="${style}">`,
            `<p class="${embedNoticeClassNames.text}">${notice.text(provider)}</p>`,
            `<button type="button" data-embed-load class="${embedNoticeClassNames.button}">${notice.loadContent}</button>`,
            `<template>${iframe}</template>`,
            "</div>",
        ].join("");
    });
