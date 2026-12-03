// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { serviceSessionCustomerId, signServiceSession } from "./session-token";

describe("Signed CSF session cookie", () => {
    beforeEach(() => {
        vi.stubEnv("PAYLOAD_SECRET", "synthetic-session-signing-key");
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("returns the customer ID from a valid cookie, including zero", () => {
        const token = signServiceSession(0, new Date(Date.now() + 60_000));
        expect(serviceSessionCustomerId(token)).toBe(0);
    });

    it("rejects a changed customer ID even if the token still has a valid shape", () => {
        const token = signServiceSession(900001, new Date(Date.now() + 60_000));
        expect(
            serviceSessionCustomerId(token.replace(/^900001\./, "900002.")),
        ).toBeUndefined();
    });

    it("rejects an expired or missing cookie", () => {
        const expired = signServiceSession(
            900001,
            new Date(Date.now() - 60_000),
        );
        expect(serviceSessionCustomerId(expired)).toBeUndefined();
        expect(serviceSessionCustomerId(undefined)).toBeUndefined();
    });
});
