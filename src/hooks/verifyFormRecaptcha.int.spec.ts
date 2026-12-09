// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { APIError } from "payload";
import { verifyFormRecaptcha } from "./verifyFormRecaptcha";
import { RECAPTCHA_ACTION, RECAPTCHA_HEADER } from "@/security/recaptcha";

const data = { form: 1, submissionData: [] };
const run = ({
    headers = {},
    operation = "create",
    user,
}: {
    headers?: Record<string, string>;
    operation?: string;
    user?: object;
} = {}) => {
    const warn = vi.fn();
    const promise = verifyFormRecaptcha({
        data,
        operation,
        req: {
            headers: new Headers(headers),
            payload: { logger: { warn } },
            user,
        },
    } as unknown as Parameters<typeof verifyFormRecaptcha>[0]);
    return { promise, warn };
};

const enable = () => {
    vi.stubEnv("NEXT_PUBLIC_RECAPTCHA_SITE_KEY", "site");
    vi.stubEnv("RECAPTCHA_SECRET_KEY", "secret");
};

describe("reCAPTCHA check on form submissions", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
    });

    it("lets submissions through while reCAPTCHA is not configured", async () => {
        vi.stubEnv("NEXT_PUBLIC_RECAPTCHA_SITE_KEY", "");
        vi.stubEnv("RECAPTCHA_SECRET_KEY", "");
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);
        await expect(run().promise).resolves.toBe(data);
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it("skips signed-in users and updates", async () => {
        enable();
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);
        await expect(run({ user: { id: 1 } }).promise).resolves.toBe(data);
        await expect(run({ operation: "update" }).promise).resolves.toBe(data);
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it("accepts a passing token", async () => {
        enable();
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(
                new Response(
                    JSON.stringify({
                        action: RECAPTCHA_ACTION,
                        score: 0.9,
                        success: true,
                    }),
                ),
            ),
        );
        await expect(
            run({ headers: { [RECAPTCHA_HEADER]: "tok" } }).promise,
        ).resolves.toBe(data);
    });

    it("rejects a missing token with 400 and logs why", async () => {
        enable();
        const { promise, warn } = run();
        await expect(promise).rejects.toMatchObject({ status: 400 });
        await expect(promise).rejects.toBeInstanceOf(APIError);
        expect(warn).toHaveBeenCalledWith(
            expect.stringContaining("missing-token"),
        );
    });

    it("lets submissions through and logs when Google is unreachable", async () => {
        enable();
        vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
        const { promise, warn } = run({
            headers: { [RECAPTCHA_HEADER]: "tok" },
        });
        await expect(promise).resolves.toBe(data);
        expect(warn).toHaveBeenCalledWith(
            expect.stringContaining("unreachable"),
        );
    });

    it("still rejects a low score", async () => {
        enable();
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(
                new Response(
                    JSON.stringify({
                        action: RECAPTCHA_ACTION,
                        score: 0.1,
                        success: true,
                    }),
                ),
            ),
        );
        await expect(
            run({ headers: { [RECAPTCHA_HEADER]: "tok" } }).promise,
        ).rejects.toMatchObject({ status: 400 });
    });
});
