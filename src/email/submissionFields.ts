import { getEmailMessages } from "@/i18n/email";

export type SubmissionValue = { field: string; value: unknown };

/** The subset of a form-builder field block needed to describe a submitted value. */
export type FormFieldBlock = {
    blockType: string;
    label?: string | null;
    name?: string | null;
};

export type SubmissionEntry = { label?: string; name: string; value: string };

/** Variables the plugin adds for `{{name}}` placeholders that are not form fields. */
const SERVICE_FIELDS = new Set(["formSubmissionID"]);

const CHECKED_VALUES = new Set(["true", "on"]);

export const escapeHTML = (value: unknown) =>
    String(value ?? "").replace(
        /[&<>"']/g,
        (char) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[char]!,
    );

/** Escaped value with its line breaks kept (addresses, long messages). */
export const escapeMultiline = (value: unknown) =>
    escapeHTML(value).replace(/\r\n|\r|\n/g, "<br />");

const ENTITIES: Record<string, string> = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&nbsp;": " ",
};

/** Labels are edited as text but may hold markup (e.g. a link in the consent checkbox). */
const toPlainText = (value: string) =>
    value
        .replace(/<[^>]*>/g, "")
        .replace(
            /&(?:amp|lt|gt|quot|#39|nbsp);/g,
            (entity) => ENTITIES[entity]!,
        )
        .replace(/\s+/g, " ")
        .trim();

/** How browsers and the site's form send a ticked checkbox. */
export const isChecked = (value: unknown) =>
    value === true || CHECKED_VALUES.has(String(value ?? "").toLowerCase());

const formatCheckbox = (value: unknown) => {
    const messages = getEmailMessages();
    return isChecked(value)
        ? messages.checkboxChecked
        : messages.checkboxUnchecked;
};

/** Pairs submitted values with their form field labels, without service variables. */
export const describeSubmission = (
    fields: FormFieldBlock[] | null | undefined,
    submissionData: SubmissionValue[],
): SubmissionEntry[] =>
    submissionData
        .filter(({ field }) => !SERVICE_FIELDS.has(field))
        .map(({ field, value }) => {
            const block = fields?.find(({ name }) => name === field);
            const label = block?.label ? toPlainText(block.label) : "";
            return {
                label: label && label !== field ? label : undefined,
                name: field,
                value:
                    block?.blockType === "checkbox"
                        ? formatCheckbox(value)
                        : String(value ?? ""),
            };
        });

/** "Label (name)", or just the name when the field has no label of its own. */
const entryTitle = ({ label, name }: SubmissionEntry) =>
    escapeHTML(label ? `${label} (${name})` : name);

/** The submitted fields as lines, used for the plugin's `{{*}}` placeholder. */
export const renderSubmissionLines = (entries: SubmissionEntry[]) =>
    entries
        .map((entry) => `${entryTitle(entry)}: ${escapeMultiline(entry.value)}`)
        .join("<br />");

/** The submitted fields as a table, also used for `{{*:table}}`. */
export const renderSubmissionRows = (entries: SubmissionEntry[]) =>
    `<table>${entries
        .map(
            (entry) =>
                `<tr><td><strong>${entryTitle(entry)}:</strong></td><td>${escapeMultiline(entry.value)}</td></tr>`,
        )
        .join("")}</table>`;
