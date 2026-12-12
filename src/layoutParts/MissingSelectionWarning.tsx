"use client";

import { useTranslation } from "@payloadcms/ui";

import type { CsfTranslationKey } from "@/i18n/admin";

// Shown by a sidebar UI field only while the related selection is empty.
// The `messageKey` comes from the field's `clientProps`.
export function MissingSelectionWarning({
    messageKey,
}: {
    messageKey: CsfTranslationKey;
}) {
    const { t } = useTranslation<object, CsfTranslationKey>();

    return (
        <p
            role="note"
            style={{
                background: "var(--theme-warning-100)",
                border: "1px solid var(--theme-warning-300)",
                borderRadius: "var(--style-radius-s)",
                color: "var(--theme-warning-800)",
                margin: "0 0 var(--base)",
                padding: "calc(var(--base) / 2) calc(var(--base) * 0.75)",
            }}
        >
            {t(messageKey)}
        </p>
    );
}
