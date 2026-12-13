"use client";

import { useState } from "react";

import { useServiceConsent } from "@/cookie-consent/consentState";
import type { AppLocale } from "@/i18n/config";
import { cn } from "@/utilities/ui";
import { embedNotice, embedNoticeClassNames } from "./notice";

// The activated button is gone; keep the keyboard position.
const focusMap = (iframe: HTMLIFrameElement | null) =>
    iframe?.focus({ preventScroll: true });

/**
 * Contacts Google only with consent or after the visitor asks for this map.
 * Fills its container.
 */
export function GoogleMapEmbed({
    className,
    locale,
    src,
    title,
}: {
    /** Adjusts the notice, e.g. to clear controls drawn over the map. */
    className?: string;
    locale: AppLocale;
    src: string;
    title: string;
}) {
    const [requested, setRequested] = useState(false);
    const allowed = useServiceConsent("googleMaps");

    if (requested || allowed) {
        return (
            <iframe
                allowFullScreen
                className="absolute inset-0 size-full border-0"
                // With consent already given, a map below the fold loads on approach.
                loading="lazy"
                ref={requested ? focusMap : undefined}
                referrerPolicy="strict-origin-when-cross-origin"
                src={src}
                title={title}
            />
        );
    }

    const notice = embedNotice[locale];
    return (
        <div
            aria-label={title}
            className={cn(
                embedNoticeClassNames.panel,
                "absolute inset-0 overflow-y-auto",
                className,
            )}
            data-embed-notice
            role="group"
        >
            <p className={embedNoticeClassNames.text}>
                {notice.text("Google Maps")}
            </p>
            <button
                className={embedNoticeClassNames.button}
                onClick={() => setRequested(true)}
                type="button"
            >
                {notice.loadMap}
            </button>
        </div>
    );
}
