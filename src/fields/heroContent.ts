import type { Field } from "payload";

import { linkGroup } from "@/fields/linkGroup";
import { adminText } from "@/i18n/admin";

export const heroContentFields = (): Field[] => [
    {
        name: "eyebrow",
        type: "text",
        label: adminText("csf:fields:heroContent:eyebrow:label"),
    },
    {
        name: "heading",
        type: "textarea",
        label: adminText("csf:fields:heroContent:heading:label"),
        required: true,
    },
    {
        name: "description",
        type: "textarea",
        label: adminText("csf:fields:heroContent:descriptionField:label"),
    },
    linkGroup({
        appearances: ["default", "outline"],
        overrides: { label: adminText("csf:fields:heroContent:links:label") },
    }),
];
