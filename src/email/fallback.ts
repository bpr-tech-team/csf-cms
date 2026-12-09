import type { BeforeEmail } from "@payloadcms/plugin-form-builder/types";
import type {
    CollectionAfterChangeHook,
    Payload,
    SendEmailOptions,
} from "payload";
import { getEmailMessages } from "@/i18n/email";
import { parseAddresses } from "./graph";

type FallbackEnvironment = {
    EMAIL_FROM_FALLBACK?: string;
    EMAIL_TO_FALLBACK?: string;
};

export type EmailFallbacks = { from: string; to: string };

export const getEmailFallbacks = (
    environment: FallbackEnvironment = process.env,
): EmailFallbacks => ({
    from: environment.EMAIL_FROM_FALLBACK?.trim() || "noreply@csf.cz",
    to: environment.EMAIL_TO_FALLBACK?.trim() || "info@csf.cz",
});

type FormEmail = Parameters<BeforeEmail>[0][number];

const escapeHTML = (value: unknown) =>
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

const hasAddress = (value: unknown) =>
    parseAddresses(value as Parameters<typeof parseAddresses>[0]).length > 0;

const sameAddress = (value: unknown, address: string) => {
    const parsed = parseAddresses(
        value as Parameters<typeof parseAddresses>[0],
    );
    return (
        parsed.length === 1 &&
        parsed[0]!.address.toLowerCase() === address.toLowerCase()
    );
};

const describeRecipients = (email: FormEmail) =>
    [email.to, email.cc, email.bcc]
        .filter((value) => typeof value === "string" && value.trim())
        .join(", ");

/**
 * Builds the delivery attempts for one form email:
 * 1. as configured, with empty sender/recipient replaced by the fallbacks;
 * 2. the same recipients from the fallback sender, if the sender differs;
 * 3. the fallback recipient from the fallback sender, if the recipient differs.
 */
export const buildDeliveryAttempts = (
    email: FormEmail,
    fallbacks: EmailFallbacks,
): SendEmailOptions[] => {
    const from = hasAddress(email.from) ? email.from : fallbacks.from;
    const to = hasAddress(email.to) ? email.to : fallbacks.to;
    const replyTo = hasAddress(email.replyTo) ? email.replyTo : undefined;
    const base: SendEmailOptions = {
        bcc: email.bcc || undefined,
        cc: email.cc || undefined,
        from,
        html: email.html,
        replyTo,
        subject: email.subject,
        to,
    };
    const attempts: SendEmailOptions[] = [base];

    if (!sameAddress(from, fallbacks.from))
        attempts.push({ ...base, from: fallbacks.from });

    const onlyFallbackRecipient =
        sameAddress(to, fallbacks.to) &&
        !hasAddress(email.cc) &&
        !hasAddress(email.bcc);
    if (!onlyFallbackRecipient) {
        const messages = getEmailMessages();
        const original = describeRecipients({ ...email, to: String(to) });
        attempts.push({
            from: fallbacks.from,
            html: `<p><strong>${messages.undeliveredNotice(escapeHTML(original))}</strong></p>${email.html ?? ""}`,
            replyTo,
            subject: messages.undeliveredSubject(email.subject ?? ""),
            to: fallbacks.to,
        });
    }
    return attempts;
};

export const deliverWithFallback = async (
    payload: Pick<Payload, "logger" | "sendEmail">,
    email: FormEmail,
    fallbacks: EmailFallbacks = getEmailFallbacks(),
) => {
    const attempts = buildDeliveryAttempts(email, fallbacks);
    for (const [index, attempt] of attempts.entries()) {
        try {
            await payload.sendEmail(attempt);
            return attempt;
        } catch (err) {
            payload.logger.error({
                err,
                msg: `Form email attempt ${index + 1}/${attempts.length} failed (from: ${String(attempt.from)}, to: ${String(attempt.to)}).`,
            });
        }
    }
    throw new Error("Form email could not be sent, including fallbacks.");
};

/**
 * Wraps a form-builder beforeEmail hook: sends every email itself with
 * fallbacks and returns no emails, so the plugin does not send them again.
 */
export const withEmailFallback =
    (beforeEmail?: BeforeEmail): BeforeEmail =>
    async (emails, args) => {
        const prepared = beforeEmail ? await beforeEmail(emails, args) : emails;
        const { payload } = args.req;
        await Promise.all(
            prepared.map((email) =>
                deliverWithFallback(payload, email).catch((err) =>
                    payload.logger.error({ err, msg: String(err.message) }),
                ),
            ),
        );
        return [];
    };

type SubmissionValue = { field: string; value: unknown };

export const renderSubmissionTable = (
    formTitle: string,
    submissionData: SubmissionValue[],
    submissionID: string | number,
) =>
    `<p>${getEmailMessages().newSubmissionIntro(escapeHTML(formTitle), escapeHTML(submissionID))}</p>` +
    `<table>${submissionData
        .map(
            ({ field, value }) =>
                `<tr><td>${escapeHTML(field)}</td><td>${escapeHTML(value)}</td></tr>`,
        )
        .join("")}</table>`;

/**
 * Forms without any configured email would otherwise send nothing:
 * notify the fallback recipient instead.
 */
export const notifyFallbackForFormsWithoutEmails: CollectionAfterChangeHook =
    async ({ doc, operation, req }) => {
        if (operation !== "create") return doc;
        const { payload } = req;
        try {
            const formID =
                typeof doc.form === "object" && doc.form
                    ? doc.form.id
                    : doc.form;
            const form = await payload.findByID({
                collection: "forms",
                id: formID,
                locale: req.locale,
                req,
            });
            if (form.emails?.length) return doc;
            const submissionData: SubmissionValue[] = doc.submissionData ?? [];
            const replyTo = submissionData.find(
                ({ field, value }) =>
                    /e-?mail/i.test(field) && hasAddress(String(value ?? "")),
            )?.value as string | undefined;
            const fallbacks = getEmailFallbacks();
            await payload.sendEmail({
                from: fallbacks.from,
                html: renderSubmissionTable(form.title, submissionData, doc.id),
                replyTo,
                subject: getEmailMessages().newSubmissionSubject(form.title),
                to: fallbacks.to,
            });
        } catch (err) {
            payload.logger.error({
                err,
                msg: `Fallback email for form submission ${doc.id} could not be sent.`,
            });
        }
        return doc;
    };
