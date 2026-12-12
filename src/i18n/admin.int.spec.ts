import { describe, expect, it, vi } from "vitest";

import {
    adminFallbackText,
    adminStaticText,
    adminText,
    adminTranslations,
} from "./admin";

type Texts = { [key: string]: string | Texts };

const leafKeys = (texts: Texts, prefix = ""): string[] =>
    Object.entries(texts).flatMap(([key, value]) =>
        typeof value === "string"
            ? [`${prefix}${key}`]
            : leafKeys(value, `${prefix}${key}:`),
    );

const leafValues = (texts: Texts): string[] =>
    Object.values(texts).flatMap((value) =>
        typeof value === "string" ? [value] : leafValues(value),
    );

describe("csf admin texts", () => {
    const cs = adminTranslations.cs.csf as Texts;
    const en = adminTranslations.en.csf as Texts;

    it("defines the same keys in Czech and English", () => {
        expect(leafKeys(en)).toEqual(leafKeys(cs));
    });

    it("has no empty texts", () => {
        expect(leafValues(cs).filter((text) => !text.trim())).toEqual([]);
        expect(leafValues(en).filter((text) => !text.trim())).toEqual([]);
    });

    it("resolves a config label through Payload's t with variables", () => {
        const t = vi.fn((key: string) => `translated ${key}`);
        const label = adminText(
            "csf:globals:cookieConsent:cookiePolicyPage:description",
            {
                hash: "#cookie-settings",
            },
        );

        expect(label({ t: t as never })).toBe(
            "translated csf:globals:cookieConsent:cookiePolicyPage:description",
        );
        expect(t).toHaveBeenCalledWith(
            "csf:globals:cookieConsent:cookiePolicyPage:description",
            { hash: "#cookie-settings" },
        );
    });

    it("reads static texts from the dictionaries by key", () => {
        expect(adminStaticText("csf:fields:link:label")).toEqual({
            cs: "Odkaz",
            en: "Link",
        });
        expect(adminFallbackText("csf:livePreview:desktop")).toBe("Počítač");
    });
});
