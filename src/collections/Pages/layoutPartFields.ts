import type { CollectionSlug, Field } from "payload";

type LocalizedText = { cs: string; en: string };

/**
 * Sidebar selection of a shared page part (header, footer) plus a warning shown
 * while nothing is selected. The choice is shared by all languages; an empty
 * one renders the page without that part.
 */
export const layoutPartFields = ({
    description,
    label,
    missingMessage,
    name,
    relationTo,
}: {
    description: LocalizedText;
    label: LocalizedText;
    missingMessage: string;
    name: string;
    relationTo: CollectionSlug;
}): Field[] => [
    {
        name,
        type: "relationship",
        relationTo,
        // Rendering fetches the part by ID through its own cache tag.
        maxDepth: 0,
        label,
        admin: { position: "sidebar", description },
    },
    {
        name: `${name}MissingWarning`,
        type: "ui",
        admin: {
            position: "sidebar",
            condition: (data) => !data?.[name],
            components: {
                Field: {
                    path: "@/collections/Pages/MissingSelectionWarning#MissingSelectionWarning",
                    clientProps: { message: missingMessage },
                },
            },
        },
    },
];
