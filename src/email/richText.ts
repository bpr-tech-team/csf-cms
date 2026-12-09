import type { BeforeEmail } from "@payloadcms/plugin-form-builder/types";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import {
    convertLexicalToHTML,
    LinkHTMLConverter,
    TextHTMLConverter,
} from "@payloadcms/richtext-lexical/html";
import { getTextColor } from "@/fields/TextColorFeature/colors";
import {
    defaultLocale,
    isLocale,
    withLocalePrefix,
    type AppLocale,
} from "@/i18n/config";
import type { Page } from "@/payload-types";
import { getPagePath } from "@/utilities/getPagePath";
import { getServerSideURL } from "@/utilities/getURL";
import {
    describeSubmission,
    escapeHTML,
    escapeMultiline,
    renderSubmissionLines,
    renderSubmissionRows,
    type FormFieldBlock,
    type SubmissionEntry,
    type SubmissionValue as Variable,
} from "./submissionFields";
import { buildFormEmailHeaders } from "./formEmailHeaders";

function replaceVariables(
    text: string,
    variables: Variable[],
    entries: SubmissionEntry[],
    html = true,
): string {
    const encode = html
        ? escapeMultiline
        : (value: unknown) => String(value ?? "");
    return text.replace(/\{\{(.+?)\}\}/g, (_, key: string) => {
        if (html && key === "*") return renderSubmissionLines(entries);
        if (html && key === "*:table") return renderSubmissionRows(entries);
        const variable = variables.find(({ field }) => field === key);
        return variable ? encode(variable.value) : key;
    });
}

export function renderFormEmail(
    data: SerializedEditorState,
    variables: Variable[],
    locale: AppLocale = defaultLocale,
    fields: FormFieldBlock[] = [],
): string {
    const entries = describeSubmission(fields, variables);
    const links = LinkHTMLConverter({
        internalDocToHref: ({ linkNode }) => {
            const doc = linkNode.fields.doc;
            if (
                doc?.relationTo !== "pages" ||
                !doc.value ||
                typeof doc.value !== "object"
            )
                return "#";
            const path = getPagePath(doc.value as unknown as Page, locale);
            return `${getServerSideURL()}${withLocalePrefix(path, locale)}`;
        },
    });
    return convertLexicalToHTML({
        data,
        disableContainer: true,
        converters: ({ defaultConverters }) => ({
            ...defaultConverters,
            ...links,
            link: (args) => {
                const converter = links.link;
                if (typeof converter !== "function") return "";
                return converter({
                    ...args,
                    node: {
                        ...args.node,
                        fields: {
                            ...args.node.fields,
                            url: replaceVariables(
                                args.node.fields.url ?? "",
                                variables,
                                entries,
                                false,
                            ),
                        },
                    },
                });
            },
            text: (args) => {
                const converter = TextHTMLConverter.text;
                const content =
                    typeof converter === "function"
                        ? converter(args)
                        : escapeHTML(args.node.text);
                const text = replaceVariables(content, variables, entries);
                const color = getTextColor(args.node.style);
                return color
                    ? `<span style="color: ${color}">${text}</span>`
                    : text;
            },
        }),
    });
}

const isLexicalMessage = (message: unknown): message is SerializedEditorState =>
    typeof message === "object" &&
    message !== null &&
    !Array.isArray(message) &&
    "root" in message;

/** True when the HTML shows nothing: no text and no images. */
const isBlankHTML = (html: string | undefined) =>
    !html ||
    (!/<img\b/i.test(html) &&
        !html
            .replace(/<[^>]*>/g, "")
            .replace(/&nbsp;|&#160;/g, "")
            .trim());

/**
 * Builds every form email: the submitted fields as a table first, then the
 * form's message ("Zpráva") below it when it has content. The plugin's renderer
 * ignores Lexical text colors and prints raw field names, so Lexical messages are
 * rendered here; other message formats keep the plugin's HTML. Headers are rebuilt
 * from the form's templates so visitor input cannot add recipients or break the subject.
 */
export const renderFormEmails: BeforeEmail = async (emails, args) => {
    const { data, req } = args;
    if (!data?.form) return emails;
    const form = await req.payload.findByID({
        collection: "forms",
        id: typeof data.form === "object" ? data.form.id : data.form,
        locale: req.locale,
        req,
    });
    // The plugin currently types this as beforeChange, but invokes it in afterChange.
    const doc = (
        args as typeof args & {
            doc?: { id: string | number; submissionData?: Variable[] | null };
        }
    ).doc;
    // The saved document holds the submission as validated by validateFormSubmission.
    const variables: Variable[] = [
        ...(doc?.submissionData ?? data.submissionData ?? []),
    ];
    if (doc) variables.push({ field: "formSubmissionID", value: doc.id });
    const locale = isLocale(req.locale) ? req.locale : defaultLocale;
    const fields = (form.fields ?? []) as FormFieldBlock[];
    const table = renderSubmissionRows(describeSubmission(fields, variables));
    return emails.map((email, index) => {
        const config = form.emails?.[index];
        const message: unknown = config?.message;
        // The plugin renders a missing message as "<div>undefined</div>", so its
        // HTML is only used for a non-empty legacy (Slate) message.
        const body = isLexicalMessage(message)
            ? renderFormEmail(message, variables, locale, fields)
            : Array.isArray(message) && message.length
              ? email.html
              : undefined;
        const headers = config
            ? buildFormEmailHeaders(config, variables, (header, placeholder) =>
                  req.payload.logger.warn(
                      `Form ${form.id} email ${index + 1}: {{${placeholder}}} is not a single valid address, left out of ${header}.`,
                  ),
              )
            : {};
        return {
            ...email,
            ...headers,
            html: isBlankHTML(body)
                ? `<div>${table}</div>`
                : `<div>${table}<hr />${body}</div>`,
        };
    });
};
