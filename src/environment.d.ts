declare global {
    namespace NodeJS {
        interface ProcessEnv {
            PAYLOAD_SECRET: string;
            DATABASE_URL: string;
            NEXT_PUBLIC_SERVER_URL: string;
            VERCEL_PROJECT_PRODUCTION_URL: string;
            CSF_SERVICE_SYNC_KEY?: string;
            BLOB_READ_WRITE_TOKEN?: string;
            BLOB_PUBLIC_URL?: string;
            EMAIL_FROM_FALLBACK?: string;
            EMAIL_FROM_NAME?: string;
            EMAIL_LOCALE?: string;
            EMAIL_TO_FALLBACK?: string;
            MS_GRAPH_CLIENT_ID?: string;
            MS_GRAPH_CLIENT_SECRET?: string;
            MS_GRAPH_TENANT_ID?: string;
            NEXT_PUBLIC_RECAPTCHA_SITE_KEY?: string;
            RECAPTCHA_MIN_SCORE?: string;
            RECAPTCHA_SECRET_KEY?: string;
            SMTP_FROM_ADDRESS?: string;
            SMTP_FROM_NAME?: string;
            SMTP_HOST?: string;
            SMTP_PASS?: string;
            SMTP_PORT?: string;
            SMTP_SECURE?: string;
            SMTP_SKIP_VERIFY?: string;
            SMTP_USER?: string;
        }
    }
}

// If this file has no import/export statements (i.e. is a script)
// convert it into a module by adding an empty export statement.
export {};
