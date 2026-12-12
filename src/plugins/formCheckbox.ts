import { fields as formFields } from "@payloadcms/plugin-form-builder";
import type { Block, Field } from "payload";
import {
    BoldFeature,
    InlineToolbarFeature,
    ItalicFeature,
    lexicalEditor,
    ParagraphFeature,
} from "@payloadcms/richtext-lexical";

import { pageLinkFeature } from "@/fields/defaultLexical";
import { adminText } from "@/i18n/admin";

// The site shows this text instead of the plain label, so a checkbox label can link
// to a page (e.g. the privacy statement). Emails and admin keep using the plain label.
const richLabel: Field = {
    name: "richLabel",
    type: "richText",
    localized: true,
    label: adminText("csf:plugins:formCheckbox:richLabel:label"),
    admin: {
        description: adminText(
            "csf:plugins:formCheckbox:richLabel:description",
        ),
    },
    editor: lexicalEditor({
        features: [
            ParagraphFeature(),
            BoldFeature(),
            ItalicFeature(),
            InlineToolbarFeature(),
            pageLinkFeature,
        ],
    }),
};

const checkbox = formFields.checkbox as Block;

export const checkboxWithRichLabel: Block = {
    ...checkbox,
    fields: [...checkbox.fields, richLabel],
};
