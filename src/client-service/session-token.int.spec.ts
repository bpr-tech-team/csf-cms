// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readServiceSession, signServiceSession } from "./session-token";

const inAMinute = () => new Date(Date.now() + 60_000);

describe("Signed CSF session cookie", () => {
    beforeEach(() => {
        vi.stubEnv("PAYLOAD_SECRET", "synthetic-session-signing-key");
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("returns the customer ID and session version, including zero", () => {
        const token = signServiceSession(
            { customerId: 0, sessionVersion: 0 },
            inAMinute(),
        );
        expect(readServiceSession(token)).toEqual({
            customerId: 0,
            sessionVersion: 0,
        });
    });

    it("rejects a changed customer ID even if the token still has a valid shape", () => {
        const token = signServiceSession(
            { customerId: 900001, sessionVersion: 0 },
            inAMinute(),
        );
        expect(
            readServiceSession(token.replace(/^900001\./, "900002.")),
        ).toBeUndefined();
    });

    it("rejects a changed session version", () => {
        const token = signServiceSession(
            { customerId: 900001, sessionVersion: 3 },
            inAMinute(),
        );
        expect(
            readServiceSession(token.replace(/^900001\.3\./, "900001.2.")),
        ).toBeUndefined();
    });

    it("rejects tokens issued before sessions carried a version", () => {
        const expiry = inAMinute().getTime();
        const legacy = signServiceSession(
            { customerId: 900001, sessionVersion: 0 },
            new Date(expiry),
        ).replace(/^900001\.0\./, "900001.");
        expect(readServiceSession(legacy)).toBeUndefined();
    });

    it("rejects an expired or missing cookie", () => {
        const expired = signServiceSession(
            { customerId: 900001, sessionVersion: 0 },
            new Date(Date.now() - 60_000),
        );
        expect(readServiceSession(expired)).toBeUndefined();
        expect(readServiceSession(undefined)).toBeUndefined();
    });
});
