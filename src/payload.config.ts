import sharp from "sharp";
import path from "path";
import { buildConfig, PayloadRequest } from "payload";
import { cs } from "payload/i18n/cs";
import { adminFallbackText, adminTranslations } from "@/i18n/admin";
import { fileURLToPath } from "url";

import { Media } from "./collections/Media";
import { Pages } from "./collections/Pages";
import { Users } from "./collections/Users";
import { Footers } from "./collections/Footers";
import { Headers } from "./collections/Headers";
import { ContactDetails } from "./globals/ContactDetails/config";
import { CookieConsent } from "./globals/CookieConsent/config";
import { SiteSettings } from "./globals/SiteSettings/config";
import { plugins } from "./plugins";
import { defaultLexical } from "@/fields/defaultLexical";
import { getAdminOrigins, getServerSideURL } from "./utilities/getURL";
import { defaultLocale, localeLabels, locales } from "@/i18n/config";
import { createGraphEmailAdapter } from "@/email/graph";
import { createSMTPEmailAdapter } from "@/email/smtp";
import { accentInsensitivePostgresAdapter } from "./db/accentInsensitivePostgresAdapter";
import { clientServiceTables } from "./client-service/schema";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
// Microsoft Graph is preferred; SMTP remains available when Graph is not configured.
const email = createGraphEmailAdapter() ?? createSMTPEmailAdapter();

export default buildConfig({
    admin: {
        theme: "dark",
        meta: {
            titleSuffix: "- CSF",
            icons: [
                {
                    rel: "icon",
                    url: "/favicon.ico",
                    type: "image/x-icon",
                    sizes: "any",
                },
            ],
        },
        components: {
            graphics: {
                Logo: "@/components/Logo/AdminLogo#AdminLogo",
            },
            beforeNavLinks: ["@/components/PageTypeViews#PageTypeNav"],
            // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
            // Feel free to delete this at any time. Simply remove the line below.
            beforeLogin: ["@/components/BeforeLogin"],
            // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
            // Feel free to delete this at any time. Simply remove the line below.
            beforeDashboard: ["@/components/BeforeDashboard"],
        },
        importMap: {
            baseDir: path.resolve(dirname),
        },
        user: Users.slug,
        livePreview: {
            breakpoints: [
                {
                    label: adminFallbackText("csf:livePreview:mobile"),
                    name: "mobile",
                    width: 375,
                    height: 667,
                },
                {
                    label: adminFallbackText("csf:livePreview:tablet"),
                    name: "tablet",
                    width: 768,
                    height: 1024,
                },
                {
                    label: adminFallbackText("csf:livePreview:desktop"),
                    name: "desktop",
                    width: 1440,
                    height: 900,
                },
            ],
        },
    },
    // This config helps us configure global or default features that the other editors can inherit
    editor: defaultLexical,
    i18n: {
        fallbackLanguage: defaultLocale,
        supportedLanguages: { cs },
        translations: adminTranslations,
    },
    localization: {
        defaultLocale,
        fallback: true,
        locales: locales.map((locale) => ({
            code: locale,
            label: localeLabels[locale],
        })),
    },
    db: accentInsensitivePostgresAdapter({
        beforeSchemaInit: [
            ({ schema }) => ({
                ...schema,
                tables: { ...schema.tables, ...clientServiceTables },
            }),
        ],
        migrationDir: path.resolve(dirname, "migrations"),
        pool: {
            connectionString: process.env.DATABASE_URL || "",
            max: 5,
        },
        // Use migrations locally too, so schema push cannot bypass data migrations.
        push: false,
    }),
    ...(email ? { email } : {}),
    collections: [Pages, Headers, Footers, Media, Users],
    cors: [getServerSideURL()].filter(Boolean),
    csrf: getAdminOrigins(),
    folders: {
        browseByFolder: false,
    },
    globals: [ContactDetails, CookieConsent, SiteSettings],
    plugins,
    secret: process.env.PAYLOAD_SECRET,
    sharp,
    typescript: {
        outputFile: path.resolve(dirname, "payload-types.ts"),
    },
    jobs: {
        access: {
            run: ({ req }: { req: PayloadRequest }): boolean => {
                // Allow logged in users to execute this endpoint (default)
                if (req.user) return true;

                const secret = process.env.CRON_SECRET;
                if (!secret) return false;

                // If there is no logged in user, then check
                // for the Vercel Cron secret to be present as an
                // Authorization header:
                const authHeader = req.headers.get("authorization");
                return authHeader === `Bearer ${secret}`;
            },
        },
        tasks: [],
    },
});
