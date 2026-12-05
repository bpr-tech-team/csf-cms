// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as createCustomer } from "@/app/(frontend)/api/service-sync/customers/route";
import { PATCH as updateCustomer } from "@/app/(frontend)/api/service-sync/customers/[id]/route";
import { POST as createRepair } from "@/app/(frontend)/api/service-sync/repairs/route";
import { getServiceDatabase } from "./database";
import { hashServicePassword, verifyServicePassword } from "./passwords";
import { isSameOriginServiceRequest } from "./request";

vi.mock("./database", () => ({ getServiceDatabase: vi.fn() }));

const testKey = "synthetic-test-key";

function request(path: string, init?: RequestInit) {
    return new Request(`http://localhost/api/service-sync/${path}`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${testKey}`,
            "Content-Type": "application/json",
        },
        ...init,
    });
}

describe("CSF synchronization request validation", () => {
    beforeEach(() => {
        vi.stubEnv("CSF_SERVICE_SYNC_KEY", testKey);
        vi.mocked(getServiceDatabase).mockClear();
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it.each([
        ["missing", undefined],
        ["invalid", "Bearer different-test-key"],
        ["wrong scheme", `Basic ${testKey}`],
        ["combined", `Bearer ${testKey}, Bearer ${testKey}`],
    ] as const)(
        "rejects a %s Bearer key even when a key is supplied in the URL",
        async (_, authorization) => {
            const response = await createCustomer(
                request(`customers?auth=${testKey}`, {
                    headers: authorization
                        ? { Authorization: authorization }
                        : {},
                    body: "{",
                }),
            );
            expect(response.status).toBe(401);
            expect(response.headers.get("www-authenticate")).toBe("Bearer");
            expect(response.headers.get("cache-control")).toBe("no-store");
            expect(await response.json()).toEqual({
                ok: false,
                code: "UNAUTHORIZED",
            });
            expect(getServiceDatabase).not.toHaveBeenCalled();
        },
    );

    it("returns a service error when a key hasn't been configured", async () => {
        vi.stubEnv("CSF_SERVICE_SYNC_KEY", "");
        const response = await createCustomer(request("customers"));
        expect(response.status).toBe(503);
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });

    it("rejects query parameters even with a valid Bearer key", async () => {
        const response = await createCustomer(
            request("customers?uid=900001", { body: "{}" }),
        );
        expect(response.status).toBe(400);
        expect(await response.json()).toEqual({
            ok: false,
            code: "INVALID_INPUT",
        });
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });

    it("requires a JSON content type", async () => {
        const response = await createCustomer(
            request("customers", {
                headers: { Authorization: `Bearer ${testKey}` },
                body: "{}",
            }),
        );
        expect(response.status).toBe(415);
        expect(await response.json()).toEqual({
            ok: false,
            code: "UNSUPPORTED_MEDIA_TYPE",
        });
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });

    it.each([
        ["impossible date", { startdate: "29.02.2026" }],
        ["year zero", { enddate: "01.01.0000" }],
        ["invalid completion flag", { success: "0" }],
        ["out-of-range identifier", { repid: 2147483648 }],
        ["missing required link", { uid: undefined }],
        ["a string identifier", { uid: "900001" }],
        ["a null field", { state: null }],
        ["a NUL character", { dname: "device\0name" }],
        ["an unknown field", { action: "create" }],
        ["a prototype key", { ["__proto__"]: {} }],
    ])("rejects %s before accessing the database", async (_, values) => {
        const response = await createRepair(
            request("repairs", {
                body: JSON.stringify({
                    repid: 990001,
                    uid: 900001,
                    success: 0,
                    ...values,
                }),
            }),
        );
        expect(response.status).toBe(400);
        expect(await response.json()).toEqual({
            ok: false,
            code: "INVALID_INPUT",
        });
        expect(getServiceDatabase).not.toHaveBeenCalled();
    });

    it.each(["{", "[]", "null"])(
        "rejects a malformed or non-object JSON body (%s)",
        async (body) => {
            const response = await createCustomer(
                request("customers", { body }),
            );
            expect(response.status).toBe(400);
            expect(getServiceDatabase).not.toHaveBeenCalled();
        },
    );

    it.each([
        ["an invalid path identifier", "2147483648", {}],
        ["a second identifier in the body", "900001", { uid: 900002 }],
    ])("rejects %s on PATCH", async (_, id, body) => {
        const response = await updateCustomer(
            request(`customers/${id}`, {
                method: "PATCH",
                body: JSON.stringify(body),
            }),
            { params: Promise.resolve({ id }) },
        );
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
