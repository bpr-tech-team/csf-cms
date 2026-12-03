// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getServiceDatabase } from "./database";
import { hashServicePassword, verifyServicePassword } from "./passwords";
import { isSameOriginServiceRequest } from "./request";
import { rejectServiceSyncHead, serviceSyncRoute } from "./sync-route";

vi.mock("./database", () => ({ getServiceDatabase: vi.fn() }));

function request(parameters: Record<string, string> = {}) {
    const query = new URLSearchParams({
        auth: "synthetic-test-key",
        ...parameters,
    });
    return new Request(`http://localhost/api/service-sync?${query}`);
}

describe("CSF synchronization request validation", () => {
    beforeEach(() => {
        vi.stubEnv("CSF_SERVICE_SYNC_KEY", "synthetic-test-key");
        vi.mocked(getServiceDatabase).mockClear();
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("rejects an invalid or repeated key without accessing the database", async () => {
        const handler = serviceSyncRoute("customer", "create");
        const invalid = await handler(request({ auth: "different-test-key" }));
        const repeated = await handler(
            new Request(`${request().url}&auth=synthetic-test-key`),
        );
        expect(invalid.status).toBe(401);
        expect(repeated.status).toBe(401);
        expect(invalid.headers.get("cache-control")).toBe("no-store");
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });

    it("returns a service error when a key hasn't been configured", async () => {
        vi.stubEnv("CSF_SERVICE_SYNC_KEY", "");
        const response = await serviceSyncRoute(
            "customer",
            "create",
        )(request());
        expect(response.status).toBe(503);
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });

    it("rejects HEAD without writing a record", () => {
        const response = rejectServiceSyncHead();
        expect(response.status).toBe(405);
        expect(response.headers.get("allow")).toContain("GET");
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });

    it.each([
        ["impossible date", { startdate: "29.02.2026" }],
        ["invalid completion flag", { success: "true" }],
        ["out-of-range identifier", { repid: "2147483648" }],
        ["missing required link", { uid: "" }],
    ])("rejects %s before accessing the database", async (_, values) => {
        const response = await serviceSyncRoute(
            "repair",
            "create",
        )(request({ repid: "990001", uid: "900001", success: "0", ...values }));
        expect(response.status).toBe(400);
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });
});

describe("CSF password storage", () => {
    it("stores scrypt hashes with different salts and checks the exact password", async () => {
        const password = "synthetic-heslo-č+&";
        const first = await hashServicePassword(password);
        const second = await hashServicePassword(password);
        expect(first).toMatch(/^scrypt:32768:8:3:[a-f0-9]{32}:[a-f0-9]{64}$/);
        expect(first.split(":")[4]).not.toBe(second.split(":")[4]);
        expect(await verifyServicePassword(first, password)).toBe(true);
        expect(await verifyServicePassword(first, password + " ")).toBe(false);
    });

    it("verifies hashes written with the original scrypt profile", async () => {
        const storedHash =
            "scrypt:32768:8:3:000102030405060708090a0b0c0d0e0f:f050f3337b51877f8abcb23a4d1822f07710eb824ce1a8cfd7de71b1c2c9a727";
        const password = "synthetic-compatibility-password";

        expect(await verifyServicePassword(storedHash, password)).toBe(true);
        expect(
            await verifyServicePassword(
                storedHash.replace(":32768:", ":65536:"),
                password,
            ),
        ).toBe(false);
    });

    it.each([undefined, "scrypt:32768:8:3:bad-salt:bad-hash"])(
        "rejects an absent or malformed hash (%s)",
        async (passwordHash) => {
            expect(await verifyServicePassword(passwordHash, "synthetic")).toBe(
                false,
            );
        },
    );
});

describe("CSF browser request origin", () => {
    it("uses the requested host when Next normalizes the URL", () => {
        const request = new Request(
            "http://localhost:3216/api/client-service",
            {
                headers: {
                    Host: "127.0.0.1:3216",
                    Origin: "http://127.0.0.1:3216",
                },
            },
        );
        expect(isSameOriginServiceRequest(request)).toBe(true);
    });

    it("rejects requests from another origin", () => {
        const request = new Request("https://csf.example/api/client-service", {
            headers: { Host: "csf.example", Origin: "https://other.example" },
        });
        expect(isSameOriginServiceRequest(request)).toBe(false);
    });
});
