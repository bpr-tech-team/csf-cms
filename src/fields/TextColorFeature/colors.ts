import type { CsfTranslationKey } from "@/i18n/admin";

export const textColorPalette = [
    { labelKey: "csf:components:textColor:colors:csfGreen", value: "#afcb08" },
    { labelKey: "csf:components:textColor:colors:black", value: "#111111" },
    { labelKey: "csf:components:textColor:colors:gray", value: "#5f605b" },
    { labelKey: "csf:components:textColor:colors:white", value: "#ffffff" },
    { labelKey: "csf:components:textColor:colors:red", value: "#dc2626" },
    { labelKey: "csf:components:textColor:colors:orange", value: "#ea580c" },
    { labelKey: "csf:components:textColor:colors:yellow", value: "#ca8a04" },
    { labelKey: "csf:components:textColor:colors:green", value: "#15803d" },
    { labelKey: "csf:components:textColor:colors:blue", value: "#2563eb" },
    { labelKey: "csf:components:textColor:colors:purple", value: "#9333ea" },
    { labelKey: "csf:components:textColor:colors:pink", value: "#db2777" },
] as const satisfies { labelKey: CsfTranslationKey; value: string }[];

export function normalizeHexColor(value: string): string | null {
    const hex = value.trim().replace(/^#/, "");
    if (/^[\da-f]{3}$/i.test(hex)) {
        return `#${[...hex]
            .map((char) => char + char)
            .join("")
            .toLowerCase()}`;
    }
    return /^[\da-f]{6}$/i.test(hex) ? `#${hex.toLowerCase()}` : null;
}

// Read only a valid text color; never forward arbitrary editor CSS to the site.
export function getTextColor(style?: string | null): string | null {
    const value = style?.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i)?.[1]?.trim();
    if (!value) return null;
    const hex = normalizeHexColor(value);
    if (hex) return hex;
    // Browsers may normalize a pasted/copied HEX color to rgb().
    const rgb = value.match(
        /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i,
    );
    if (!rgb) return null;
    const channels = rgb.slice(1).map(Number);
    if (channels.some((channel) => channel > 255)) return null;
    return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}
