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
