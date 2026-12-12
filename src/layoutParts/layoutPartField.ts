import type { Field } from "payload";

import { adminText, type CsfTranslationKey } from "@/i18n/admin";
import type { LayoutPart, LayoutPartSlug } from "./defineLayoutPart";

type Placement = "page" | "systemSettings";

/**
 * Selection of a layout part record on a page (sidebar) or in Site settings.
 * The choice is shared by all languages; an empty one renders the route
 * without that part. With `missingMessage`, a warning is shown while nothing
 * is selected.
 */
export const layoutPartField = <TSlug extends LayoutPartSlug>(
    part: LayoutPart<TSlug>,
    {
        description,
        label,
        missingMessage,
        placement,
    }: {
        placement: Placement;
        label: CsfTranslationKey;
        description: CsfTranslationKey;
        missingMessage?: CsfTranslationKey;
    },
): Field[] => {
    const name =
        placement === "page" ? part.pageField : part.systemSettingField;
    const position = placement === "page" ? "sidebar" : undefined;

    const relationship: Field = {
        name,
        type: "relationship",
        relationTo: part.slug,
        // Rendering fetches the part by ID through its own cache tag.
        maxDepth: 0,
        label: adminText(label),
        admin: {
            ...(position && { position }),
            description: adminText(description),
        },
    };

    if (!missingMessage) return [relationship];

    return [
        relationship,
        {
            name: `${name}MissingWarning`,
            type: "ui",
            admin: {
                ...(position && { position }),
                condition: (data) => !data?.[name],
                components: {
                    Field: {
                        path: "@/layoutParts/MissingSelectionWarning#MissingSelectionWarning",
                        clientProps: { messageKey: missingMessage },
                    },
                },
            },
        },
    ];
};
