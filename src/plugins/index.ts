import { formBuilderPlugin } from "@payloadcms/plugin-form-builder";
import { redirectsPlugin } from "@payloadcms/plugin-redirects";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { Plugin } from "payload";
import { revalidateRedirects } from "@/hooks/revalidateRedirects";
import { GenerateTitle, GenerateURL } from "@payloadcms/plugin-seo/types";

import { Page } from "@/payload-types";
import { defaultLocale, isLocale, withLocalePrefix } from "@/i18n/config";
import { getCanonicalUrl } from "@/seo/config";
import { getSeoTitle } from "@/seo/getSeoTitle";
import { getPagePath } from "@/utilities/getPagePath";
import { renderFormEmails } from "@/email/richText";
import { revalidateForms } from "@/hooks/revalidateForms";
import { validateFormSubmission } from "@/hooks/validateFormSubmission";
import { verifyFormRecaptcha } from "@/hooks/verifyFormRecaptcha";
import {
    getEmailFallbacks,
    notifyFallbackForFormsWithoutEmails,
    withEmailFallback,
} from "@/email/fallback";
import { checkboxWithRichLabel } from "./formCheckbox";
import { formLabels, formSubmissionLabels } from "./formLabels";
import { limitAnonymousQueries } from "./limitAnonymousQueries";
import { adminText } from "@/i18n/admin";

const generateTitle: GenerateTitle<Page> = ({ doc, locale }) =>
    getSeoTitle(doc?.title, isLocale(locale) ? locale : defaultLocale);

const generateURL: GenerateURL<Page> = ({ doc, locale: incomingLocale }) => {
    if (!doc?.slug) {
        const locale = isLocale(incomingLocale)
            ? incomingLocale
            : defaultLocale;

        return getCanonicalUrl(withLocalePrefix("/", locale));
    }

    const locale = isLocale(incomingLocale) ? incomingLocale : defaultLocale;
    const path = getPagePath(doc as Page, locale);

    return getCanonicalUrl(withLocalePrefix(path, locale));
};

// plugin-seo authorizes its generate endpoints only for listed collections, but
// listing one also appends a second `meta` group. Pages define their SEO tab with
// seoFields(), so keep the collections unchanged and take the endpoints only.
export const seoGenerateEndpoints =
    (collections: string[]): Plugin =>
    async (config) => ({
        ...(await seoPlugin({ collections, generateTitle, generateURL })(
            config,
        )),
        collections: config.collections,
    });

export const plugins: Plugin[] = [
    // The pinned Blob adapter patch reserves a new object key before each upload,
    // including replacements, so duplicate names cannot overwrite other originals.
    vercelBlobStorage({
        alwaysInsertFields: true,
        // Media is public: serve files from Blob's CDN without the Payload proxy.
        collections: { media: { disablePayloadAccessControl: true } },
        token: process.env.BLOB_READ_WRITE_TOKEN,
        clientUploads: true,
    }),
    redirectsPlugin({
        collections: ["pages"],
        redirectTypes: ["307", "308"],
        redirectTypeFieldOverride: { defaultValue: "307" },
        overrides: {
            labels: {
                plural: adminText("csf:plugins:redirects:plural"),
                singular: adminText("csf:plugins:redirects:singular"),
            },
            admin: {
                defaultColumns: ["from", "type", "to.type", "createdAt"],
            },
            hooks: {
                afterChange: [revalidateRedirects],
                afterDelete: [revalidateRedirects],
            },
        },
    }),
    seoGenerateEndpoints(["pages"]),
    formBuilderPlugin({
        // Sends form emails itself so failed deliveries can fall back to EMAIL_*_FALLBACK.
        beforeEmail: withEmailFallback(renderFormEmails),
        defaultToEmail: getEmailFallbacks().to,
        fields: {
            checkbox: checkboxWithRichLabel,
            payment: false,
        },
        formOverrides: {
            fields: formLabels,
            hooks: {
                afterChange: [revalidateForms],
            },
            labels: {
                plural: adminText("csf:plugins:forms:plural"),
                singular: adminText("csf:plugins:forms:singular"),
            },
        },
        formSubmissionOverrides: {
            fields: formSubmissionLabels,
            hooks: {
                afterChange: [notifyFallbackForFormsWithoutEmails],
                beforeValidate: [verifyFormRecaptcha, validateFormSubmission],
            },
            labels: {
                plural: adminText("csf:plugins:formSubmissions:plural"),
                singular: adminText("csf:plugins:formSubmissions:singular"),
            },
        },
    }),
    // Must stay last: it wraps the collections added by the plugins above.
    limitAnonymousQueries(),
];
