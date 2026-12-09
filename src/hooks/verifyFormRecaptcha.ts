import { APIError, type CollectionBeforeValidateHook } from "payload";
import {
    getRecaptchaConfig,
    RECAPTCHA_HEADER,
    verifyRecaptchaToken,
} from "@/security/recaptcha";

/**
 * Rejects public form submissions without a passing reCAPTCHA v3 token.
 * Does nothing until both reCAPTCHA keys are configured, and skips signed-in
 * users (e.g. a submission created in the admin panel).
 */
export const verifyFormRecaptcha: CollectionBeforeValidateHook = async ({
    data,
    operation,
    req,
}) => {
    if (operation !== "create" || req.user) return data;
    const config = getRecaptchaConfig();
    if (!config) return data;

    const forwardedFor = req.headers.get("x-forwarded-for");
    const result = await verifyRecaptchaToken({
        config,
        remoteIP: forwardedFor?.split(",")[0]?.trim() || undefined,
        token: req.headers.get(RECAPTCHA_HEADER),
    });
    if (result.ok) return data;

    const { detail, reason, score } = result;
    const why = `${reason}${score === undefined ? "" : ` (score ${score})`}${detail ? ` - ${detail}` : ""}`;
    // Fails open: an outage at Google must not block real visitors.
    if (reason === "unreachable") {
        req.payload.logger.warn(
            `reCAPTCHA verification unavailable, form submission accepted without it: ${why}.`,
        );
        return data;
    }
    req.payload.logger.warn(`Form submission rejected by reCAPTCHA: ${why}.`);
    throw new APIError(
        "Odeslání formuláře se nepodařilo ověřit.",
        400,
        null,
        true,
    );
};
