import { RECAPTCHA_ACTION } from "./recaptcha";

type Grecaptcha = {
    execute: (siteKey: string, options: { action: string }) => Promise<string>;
    ready: (callback: () => void) => void;
};

declare global {
    interface Window {
        grecaptcha?: Grecaptcha;
    }
}

// Inlined at build time; reCAPTCHA stays off until the key is set.
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
const TOKEN_TIMEOUT_MS = 10_000;

let loading: Promise<void> | undefined;

/** Loads Google's script once, only when a visitor starts using a form. */
export const loadRecaptcha = () => {
    if (!SITE_KEY || typeof window === "undefined") return Promise.resolve();
    loading ??= new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => {
            loading = undefined;
            script.remove();
            reject(new Error("reCAPTCHA script could not be loaded."));
        };
        document.head.appendChild(script);
    });
    return loading;
};

/**
 * Returns a token for a form submission, or undefined when reCAPTCHA is off or
 * unavailable: the form is still sent and the server decides.
 */
export const getRecaptchaToken = async (): Promise<string | undefined> => {
    if (!SITE_KEY) return undefined;
    try {
        await loadRecaptcha();
        const grecaptcha = window.grecaptcha;
        if (!grecaptcha) return undefined;
        const token = new Promise<string>((resolve, reject) =>
            grecaptcha.ready(() =>
                grecaptcha
                    .execute(SITE_KEY, { action: RECAPTCHA_ACTION })
                    .then(resolve, reject),
            ),
        );
        const timeout = new Promise<undefined>((resolve) =>
            setTimeout(() => resolve(undefined), TOKEN_TIMEOUT_MS),
        );
        return await Promise.race([token, timeout]);
    } catch (err) {
        console.warn(err);
        return undefined;
    }
};
