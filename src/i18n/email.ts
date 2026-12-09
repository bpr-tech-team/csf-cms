import { defaultLocale, isLocale, type AppLocale } from "./config";

type EmailMessages = {
    undeliveredSubject: (subject: string) => string;
    undeliveredNotice: (recipients: string) => string;
    newSubmissionSubject: (formTitle: string) => string;
    newSubmissionIntro: (formTitle: string, submissionID: string) => string;
    checkboxChecked: string;
    checkboxUnchecked: string;
};

// Texts of emails sent to CSF staff. Values passed in are already HTML-escaped where needed.
export const emailMessages: Record<AppLocale, EmailMessages> = {
    cs: {
        undeliveredSubject: (subject) => `[Nedoručeno] ${subject}`,
        undeliveredNotice: (recipients) =>
            `E-mail se nepodařilo odeslat původním příjemcům: ${recipients}`,
        newSubmissionSubject: (formTitle) =>
            `Nové odeslání formuláře: ${formTitle}`,
        newSubmissionIntro: (formTitle, submissionID) =>
            `Nové odeslání formuláře <strong>${formTitle}</strong> (ID ${submissionID}).`,
        checkboxChecked: "Ano",
        checkboxUnchecked: "Ne",
    },
    en: {
        undeliveredSubject: (subject) => `[Undelivered] ${subject}`,
        undeliveredNotice: (recipients) =>
            `The email could not be sent to the original recipients: ${recipients}`,
        newSubmissionSubject: (formTitle) =>
            `New form submission: ${formTitle}`,
        newSubmissionIntro: (formTitle, submissionID) =>
            `New submission of form <strong>${formTitle}</strong> (ID ${submissionID}).`,
        checkboxChecked: "Yes",
        checkboxUnchecked: "No",
    },
};

/** Staff notifications use EMAIL_LOCALE, falling back to the site's default locale. */
export const getEmailMessages = (
    locale: string | undefined = process.env.EMAIL_LOCALE,
) => emailMessages[isLocale(locale) ? locale : defaultLocale];
