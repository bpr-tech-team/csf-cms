import { createGraphEmailAdapter } from "./graph";
import { createSMTPEmailAdapter } from "./smtp";

type EmailEnvironment = NonNullable<
    Parameters<typeof createGraphEmailAdapter>[0]
> &
    NonNullable<Parameters<typeof createSMTPEmailAdapter>[0]> & {
        VERCEL_ENV?: string;
    };

/**
 * Microsoft Graph is preferred; SMTP remains available when Graph is not configured.
 * Without an adapter Payload only logs emails to the console, so a production
 * deployment fails to start instead of silently dropping form emails.
 */
export const createEmailAdapter = (
    environment: EmailEnvironment = process.env,
) => {
    const adapter =
        createGraphEmailAdapter(environment) ??
        createSMTPEmailAdapter(environment);
    if (!adapter && environment.VERCEL_ENV === "production")
        throw new Error(
            "Email is not configured for production: set MS_GRAPH_TENANT_ID, MS_GRAPH_CLIENT_ID and MS_GRAPH_CLIENT_SECRET, or SMTP_HOST.",
        );
    return adapter;
};
