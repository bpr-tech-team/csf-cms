import type { Field } from "payload";

import { blockSpacingFields } from "@/fields/blockSpacing";
import { homepageSectionIntro } from "@/fields/homepageSection";
import { adminText } from "@/i18n/admin";

export const processStepsFields = (): Field[] => [
    blockSpacingFields(),
    ...homepageSectionIntro({ includeDescription: true }),
    {
        name: "items",
        type: "array",
        labels: {
            singular: adminText("csf:blocks:processSteps:items:singular"),
            plural: adminText("csf:blocks:processSteps:items:plural"),
        },
        admin: {
            initCollapsed: true,
        },
        fields: [
            {
                name: "title",
                type: "text",
                label: adminText("csf:blocks:processSteps:items:title:label"),
                required: true,
            },
            {
                name: "description",
                type: "textarea",
                label: adminText(
                    "csf:blocks:processSteps:items:descriptionField:label",
                ),
            },
        ],
        label: adminText("csf:blocks:processSteps:items:label"),
        maxRows: 6,
        minRows: 1,
        required: true,
    },
];
