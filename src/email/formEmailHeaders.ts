import type { SubmissionValue } from "./submissionFields";

/** The admin-configured header templates of one form email row. */
export type FormEmailConfig = {
    bcc?: string | null;
    cc?: string | null;
    emailFrom?: string | null;
    emailTo?: string | null;
    replyTo?: string | null;
    subject?: string | null;
};

export type FormEmailHeaders = {
    bcc: string;
    cc: string;
    from: string;
    replyTo: string;
    subject: string;
    to: string;
};

const PLACEHOLDER = /\{\{(.+?)\}\}/g;
const MAX_ADDRESS_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 250;

// One plain address: no display name, list separators, quotes, brackets or whitespace.
const EMAIL_ADDRESS =
    /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

export const isEmailAddress = (value: unknown): value is string =>
    typeof value === "string" &&
    value.length <= MAX_ADDRESS_LENGTH &&
    !value.includes("..") &&
    EMAIL_ADDRESS.test(value);

const findValue = (variables: SubmissionValue[], key: string) =>
    variables.find(({ field }) => field === key)?.value;

/**
 * Fills an address template. Admin-typed text is kept as is, but every
 * placeholder must resolve to exactly one valid address: visitor input must
 * never add recipients (e.g. "a@x.cz, b@y.cz") or a display name.
 */
export const fillAddressTemplate = (
    template: string | null | undefined,
    variables: SubmissionValue[],
    onRejected: (placeholder: string) => void,
) =>
    (template ?? "").replace(PLACEHOLDER, (_, key: string) => {
        const value = String(findValue(variables, key) ?? "").trim();
        if (isEmailAddress(value)) return value;
        onRejected(key);
        return "";
    });

/** Plain-text subject: no line breaks or control characters, bounded length. */
export const fillSubjectTemplate = (
    template: string | null | undefined,
    variables: SubmissionValue[],
) =>
    (template ?? "")
        .replace(PLACEHOLDER, (match, key: string) => {
            const value = findValue(variables, key);
            return value === undefined ? match : String(value ?? "");
        })
        .replace(/[\x00-\x1f\x7f]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, MAX_SUBJECT_LENGTH);

/**
 * Rebuilds the headers the form plugin derives from a form email row, using raw
 * submitted values (the plugin HTML-escapes them and accepts any text as an address).
 */
export const buildFormEmailHeaders = (
    config: FormEmailConfig,
    variables: SubmissionValue[],
    onRejected: (header: string, placeholder: string) => void,
): FormEmailHeaders => {
    const address = (header: string, template?: string | null) =>
        fillAddressTemplate(template, variables, (placeholder) =>
            onRejected(header, placeholder),
        );
    return {
        bcc: address("bcc", config.bcc),
        cc: address("cc", config.cc),
        from: address("from", config.emailFrom),
        // Same default as the plugin: replies go to the sender when unset.
        replyTo: address("replyTo", config.replyTo || config.emailFrom),
        subject: fillSubjectTemplate(config.subject, variables),
        to: address("to", config.emailTo),
    };
};
