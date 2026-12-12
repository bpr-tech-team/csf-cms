import type { RadioField } from "payload";
import { adminText } from "@/i18n/admin";

export const sectionDividerField = (
    defaultValue: "none" | "line",
): RadioField => ({
    name: "divider",
    type: "radio",
    defaultValue,
    label: adminText("csf:fields:sectionDivider:divider:label"),
    admin: {
        layout: "horizontal",
        description: adminText("csf:fields:sectionDivider:divider:description"),
    },
    options: [
        {
            label: adminText("csf:fields:sectionDivider:divider:options:none"),
            value: "none",
        },
        {
            label: adminText("csf:fields:sectionDivider:divider:options:line"),
            value: "line",
        },
    ],
});
