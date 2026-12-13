// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import {
    getRecaptchaConfig,
    RECAPTCHA_ACTION,
    verifyRecaptchaToken,
} from "./recaptcha";

const config = { minScore: 0.5, secret: "secret" };
const google = (body: object, status = 200) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

describe("reCAPTCHA v3 verification", () => {
    it("is disabled until both keys are set", () => {
        expect(getRecaptchaConfig({})).toBeUndefined();
        expect(
            getRecaptchaConfig({ NEXT_PUBLIC_RECAPTCHA_SITE_KEY: "site" }),
        ).toBeUndefined();
        expect(
            getRecaptchaConfig({ RECAPTCHA_SECRET_KEY: "s" }),
        ).toBeUndefined();
        expect(
            getRecaptchaConfig({
                NEXT_PUBLIC_RECAPTCHA_SITE_KEY: "site",
                RECAPTCHA_SECRET_KEY: " s ",
            }),
        ).toEqual({ minScore: 0.5, secret: "s" });
    });

    it("reads a valid minimum score and ignores invalid ones", () => {
        const keys = {
            NEXT_PUBLIC_RECAPTCHA_SITE_KEY: "site",
            RECAPTCHA_SECRET_KEY: "s",
        };
        expect(
            getRecaptchaConfig({ ...keys, RECAPTCHA_MIN_SCORE: "0.7" })
                ?.minScore,
        ).toBe(0.7);
        for (const value of ["", "abc", "2", "-1"])
            expect(
                getRecaptchaConfig({ ...keys, RECAPTCHA_MIN_SCORE: value })
                    ?.minScore,
            ).toBe(0.5);
    });

    it("accepts a good token and sends secret, token and IP", async () => {
        const fetchImpl = google({
            action: RECAPTCHA_ACTION,
            score: 0.9,
            success: true,
        });
        await expect(
            verifyRecaptchaToken({
                config,
                fetchImpl,
                remoteIP: "1.2.3.4",
                token: "tok",
            }),
        ).resolves.toEqual({ ok: true, score: 0.9 });
        const body = fetchImpl.mock.calls[0]![1].body as URLSearchParams;
        expect(Object.fromEntries(body)).toEqual({
            remoteip: "1.2.3.4",
            response: "tok",
            secret: "secret",
        });
    });

    it.each([
        ["missing-token", undefined, google({})],
        ["rejected", "tok", google({ success: false, "error-codes": ["bad"] })],
        [
            "wrong-action",
            "tok",
            google({ action: "login", score: 0.9, success: true }),
        ],
        [
            "low-score",
            "tok",
            google({ action: RECAPTCHA_ACTION, score: 0.1, success: true }),
        ],
        [
            "low-score",
            "tok",
            google({ action: RECAPTCHA_ACTION, success: true }),
        ],
        ["unreachable", "tok", google({}, 500)],
        ["unreachable", "tok", vi.fn().mockRejectedValue(new Error("down"))],
    ])("fails with %s", async (reason, token, fetchImpl) => {
        await expect(
            verifyRecaptchaToken({ config, fetchImpl, token }),
        ).resolves.toMatchObject({ ok: false, reason });
    });
});

describe("reCAPTCHA configuration warning", () => {
    it("warns once when production runs without keys", async () => {
        vi.resetModules();
        const { getRecaptchaConfig: load } = await import("./recaptcha");
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

        expect(load({ VERCEL_ENV: "preview" })).toBeUndefined();
        expect(warn).not.toHaveBeenCalled();
        expect(load({ VERCEL_ENV: "production" })).toBeUndefined();
        expect(load({ VERCEL_ENV: "production" })).toBeUndefined();
        expect(warn).toHaveBeenCalledTimes(1);
        warn.mockRestore();
    });
});
