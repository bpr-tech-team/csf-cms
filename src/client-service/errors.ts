import { DrizzleQueryError } from "@payloadcms/db-postgres/drizzle";

/**
 * Drizzle query errors repeat the SQL parameters, which can include logins
 * and password hashes; log only the database error behind them.
 */
export const loggableServiceError = (error: unknown) =>
    error instanceof DrizzleQueryError ? error.cause : error;
