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

// The site shows this text instead of the plain label, so a checkbox label can link
// to a page (e.g. the privacy statement). Emails and admin keep using the plain label.
const richLabel: Field = {
    name: "richLabel",
    type: "richText",
    localized: true,
    label: { cs: "Popisek s odkazy", en: "Label with links" },
    admin: {
        description: {
            cs: "Nepovinné. Na webu se zobrazí místo popisku; e-maily používají popisek.",
            en: "Optional. Shown on the site instead of the label; emails use the label.",
        },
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
