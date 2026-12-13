/** reCAPTCHA v3 (score based) for the public form submissions. */

/** The action the site's forms request tokens for; Google echoes it back on verify. */
export const RECAPTCHA_ACTION = "form_submit";
/** Request header that carries the token to POST /api/form-submissions. */
export const RECAPTCHA_HEADER = "x-recaptcha-token";

const VERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";
const DEFAULT_MIN_SCORE = 0.5;
const VERIFY_TIMEOUT_MS = 5000;

type RecaptchaEnvironment = {
    NEXT_PUBLIC_RECAPTCHA_SITE_KEY?: string;
    RECAPTCHA_MIN_SCORE?: string;
    RECAPTCHA_SECRET_KEY?: string;
    VERCEL_ENV?: string;
};

export type RecaptchaConfig = { minScore: number; secret: string };

let warnedDisabledInProduction = false;

/** Enabled only when both keys are set; otherwise forms work without reCAPTCHA. */
export const getRecaptchaConfig = (
    environment: RecaptchaEnvironment = process.env,
): RecaptchaConfig | undefined => {
    const siteKey = environment.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
    const secret = environment.RECAPTCHA_SECRET_KEY?.trim();
    if (!siteKey || !secret) {
        // Warn once per server instance: production forms then run without bot protection.
        if (
            environment.VERCEL_ENV === "production" &&
            !warnedDisabledInProduction
        ) {
            warnedDisabledInProduction = true;
            console.warn(
                "reCAPTCHA is disabled in production: set NEXT_PUBLIC_RECAPTCHA_SITE_KEY and RECAPTCHA_SECRET_KEY.",
            );
        }
        return undefined;
    }
    const minScore = Number(environment.RECAPTCHA_MIN_SCORE);
    return {
        minScore:
            environment.RECAPTCHA_MIN_SCORE?.trim() &&
            minScore >= 0 &&
            minScore <= 1
                ? minScore
                : DEFAULT_MIN_SCORE,
        secret,
    };
};

export type RecaptchaResult =
    | { ok: true; score: number }
    | {
          ok: false;
          reason:
              | "missing-token"
              | "unreachable"
              | "rejected"
              | "wrong-action"
              | "low-score";
          detail?: string;
          score?: number;
      };

type SiteVerifyResponse = {
    action?: string;
    "error-codes"?: string[];
    score?: number;
    success?: boolean;
};

export const verifyRecaptchaToken = async ({
    config,
    fetchImpl = fetch,
    remoteIP,
    token,
}: {
    config: RecaptchaConfig;
    fetchImpl?: typeof fetch;
    remoteIP?: string;
    token?: string | null;
}): Promise<RecaptchaResult> => {
    if (!token?.trim()) return { ok: false, reason: "missing-token" };

    let result: SiteVerifyResponse;
    try {
        const response = await fetchImpl(VERIFY_URL, {
            body: new URLSearchParams({
                response: token.trim(),
                secret: config.secret,
                ...(remoteIP ? { remoteip: remoteIP } : {}),
            }),
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            method: "POST",
            signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
        });
        if (!response.ok)
            return {
                ok: false,
                reason: "unreachable",
                detail: `HTTP ${response.status}`,
            };
        result = (await response.json()) as SiteVerifyResponse;
    } catch (err) {
        return {
            ok: false,
            reason: "unreachable",
            detail: err instanceof Error ? err.message : String(err),
        };
    }

    if (!result.success)
        return {
            ok: false,
            reason: "rejected",
            detail: result["error-codes"]?.join(", "),
        };
    if (result.action !== RECAPTCHA_ACTION)
        return {
            ok: false,
            reason: "wrong-action",
            detail: String(result.action),
        };
    const score = Number(result.score);
    if (!(score >= config.minScore))
        return { ok: false, reason: "low-score", score };
    return { ok: true, score };
};
