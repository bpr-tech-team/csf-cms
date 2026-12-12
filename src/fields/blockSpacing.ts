import type { RowField, SelectField } from "payload";
import { adminText } from "@/i18n/admin";

export const blockSpacingFields = (): RowField => {
    const field = (name: string, label: SelectField["label"]): SelectField => ({
        name,
        type: "select",
        label,
        defaultValue: "auto",
        admin: {
            width: "50%",
            description: adminText("csf:fields:blockSpacing:description"),
        },
        options: [
            {
                label: adminText("csf:fields:blockSpacing:options:auto"),
                value: "auto",
            },
            {
                label: adminText("csf:fields:blockSpacing:options:none"),
                value: "none",
            },
            {
                label: adminText("csf:fields:blockSpacing:options:compact"),
                value: "compact",
            },
            {
                label: adminText("csf:fields:blockSpacing:options:normal"),
                value: "normal",
            },
            {
                label: adminText("csf:fields:blockSpacing:options:large"),
                value: "large",
            },
        ],
    });

    return {
        type: "row",
        fields: [
            field(
                "spacingTop",
                adminText("csf:fields:blockSpacing:spacingTop:label"),
            ),
            field(
                "spacingBottom",
                adminText("csf:fields:blockSpacing:spacingBottom:label"),
            ),
        ],
    };
};
