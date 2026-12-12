import type { Field } from "payload";

import { highlightedTextsField } from "@/fields/highlightedTexts";
import { adminText } from "@/i18n/admin";

type HomepageSectionIntroOptions = {
    includeDescription?: boolean;
};

export const homepageSectionIntro = ({
    includeDescription = false,
}: HomepageSectionIntroOptions = {}): Field[] => {
    const fields: Field[] = [
        {
            name: "eyebrow",
            type: "text",
            label: adminText("csf:fields:homepageSection:eyebrow:label"),
        },
        {
            name: "heading",
            type: "textarea",
            label: adminText("csf:fields:homepageSection:heading:label"),
            required: true,
        },
        highlightedTextsField(),
    ];

    if (includeDescription) {
        fields.push({
            name: "description",
            type: "textarea",
            label: adminText(
                "csf:fields:homepageSection:descriptionField:label",
            ),
        });
    }

    return fields;
};
