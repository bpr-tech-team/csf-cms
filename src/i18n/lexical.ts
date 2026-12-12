import type { FeatureProviderServer } from "@payloadcms/richtext-lexical";
import { deepMergeSimple } from "payload";

import { adminStaticText, type CsfTranslationKey } from "./admin";

// Lexical registers its feature dictionaries after the global i18n overrides.
// Supply the feature's label through its public i18n configuration instead.
export function withFeatureLabel<Props, ServerProps, ClientProps>(
    provider: FeatureProviderServer<Props, ServerProps, ClientProps>,
    labelKey: CsfTranslationKey,
): FeatureProviderServer<Props, ServerProps, ClientProps> {
    const label = adminStaticText(labelKey);

    return {
        ...provider,
        feature: async (args) => {
            const feature =
                typeof provider.feature === "function"
                    ? await provider.feature(args)
                    : provider.feature;

            return {
                ...feature,
                i18n: deepMergeSimple(feature.i18n ?? {}, {
                    cs: { label: label.cs },
                    en: { label: label.en },
                }),
            };
        },
    };
}
