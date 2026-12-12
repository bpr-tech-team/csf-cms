import type { ArrayField, Condition } from "payload";
import { adminText } from "@/i18n/admin";

type HighlightedTextsFieldOptions = {
    condition?: Condition;
    dbName?: string;
};

export const highlightedTextsField = ({
    condition,
    dbName,
}: HighlightedTextsFieldOptions = {}): ArrayField => ({
    name: "highlightedTexts",
    type: "array",
    dbName,
    admin: {
        condition,
        description: adminText("csf:fields:highlightedTexts:description"),
        initCollapsed: true,
    },
    fields: [
        {
            name: "text",
            type: "text",
            label: adminText("csf:fields:highlightedTexts:text:label"),
            required: true,
        },
    ],
    label: adminText("csf:fields:highlightedTexts:label"),
    labels: {
        plural: adminText("csf:fields:highlightedTexts:plural"),
        singular: adminText("csf:fields:highlightedTexts:singular"),
    },
    maxRows: 8,
});
