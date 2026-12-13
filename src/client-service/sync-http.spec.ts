import { randomInt } from "node:crypto";
import { describe, expect, it } from "vitest";
import { serviceOrdersPath, serviceSignInEndpoint } from "./paths";

// Point this suite at a running app with a dedicated test database and key.
const baseUrl = process.env.CSF_SYNC_TEST_BASE_URL;
const testKey = process.env.CSF_SYNC_TEST_KEY;
const customers = "/api/service-sync/customers";
const repairs = "/api/service-sync/repairs";
const password = "synthetic-customer-password";

if (!baseUrl || !testKey) throw new Error("Missing CSF test API settings");

function externalId() {
    return randomInt(1_000_000_000, 2_000_000_000);
}

function syncRequest(method: string, path: string, body?: object) {
    return fetch(new URL(path, baseUrl), {
        method,
        headers: {
            Authorization: `Bearer ${testKey}`,
            "Content-Type": "application/json",
        },
        body: body && JSON.stringify(body),
        redirect: "manual",
    });
}

function signIn(login: string, password: string) {
    return fetch(new URL(serviceSignInEndpoint, baseUrl), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
        redirect: "manual",
    });
}

async function signedInCustomer() {
    const uid = externalId();
    const login = `CSF-${uid}`;
    const created = await syncRequest("POST", customers, {
        uid,
        login,
        code: password,
    });
    expect(created.status).toBe(201);
    const signedIn = await signIn(login, password);
    expect(signedIn.status).toBe(200);
    const cookie = signedIn.headers.get("set-cookie")?.split(";", 1)[0];
    if (!cookie) throw new Error("Missing customer session cookie");
    return { cookie, login, path: `${customers}/${uid}` };
}

async function dashboardStatus(cookie: string) {
    const response = await fetch(new URL(serviceOrdersPath, baseUrl), {
        headers: { Cookie: cookie },
        redirect: "manual",
    });
    return response.status;
}

describe("CSF synchronization over HTTP", { timeout: 20_000 }, () => {
    it("creates a customer and accepts a repeated POST without changing the login", async () => {
        const uid = externalId();
        const login = `CSF-${uid}`;
        const created = await syncRequest("POST", customers, {
            uid,
            login,
            code: password,
        });
        expect(created.status).toBe(201);
        expect(created.headers.get("location")).toBe(`${customers}/${uid}`);
        expect(created.headers.get("cache-control")).toBe("no-store");
        expect(await created.json()).toEqual({ ok: true });

        const repeated = await syncRequest("POST", customers, {
            uid,
            login: `${login}-replay`,
            code: password,
        });
        expect(repeated.status).toBe(200);
        const conflict = await syncRequest("POST", customers, {
            uid: externalId(),
            login: login.toLowerCase(),
            code: password,
        });
        expect(conflict.status).toBe(409);
        expect(await conflict.json()).toEqual({
            ok: false,
            code: "LOGIN_CONFLICT",
        });
    });

    it("updates a customer's password and keeps the existing login", async () => {
        const uid = externalId();
        const login = `CSF-${uid}`;
        const created = await syncRequest("POST", customers, {
            uid,
            login: ` ${login} `,
            code: password,
        });
        expect(created.status).toBe(201);

        const newPassword = " synthetic-replacement-password ";
        const updated = await syncRequest("PATCH", `${customers}/${uid}`, {
            login: `${login}-ignored`,
            code: newPassword,
        });
        expect(updated.status).toBe(200);
        expect(await updated.json()).toEqual({ ok: true });

        expect((await signIn(login, newPassword)).status).toBe(200);
    });

    it("returns 404 for a partial PATCH to a missing customer and creates it when credentials arrive", async () => {
        const uid = externalId();
        const path = `${customers}/${uid}`;
        const missing = await syncRequest("PATCH", path, {
            uname: "Testovací kontakt",
        });
        expect(missing.status).toBe(404);
        expect(await missing.json()).toEqual({
            ok: false,
            code: "NOT_FOUND",
        });
        expect(missing.headers.get("cache-control")).toBe("no-store");

        const body = { login: `CSF-${uid}`, code: password };
        const created = await syncRequest("PATCH", path, body);
        expect(created.status).toBe(201);
        expect(created.headers.get("location")).toBe(path);
        expect(await created.json()).toEqual({ ok: true });
        expect((await syncRequest("PATCH", path, body)).status).toBe(200);
    });

    it("creates a repair before its owner arrives and accepts a partial update", async () => {
        const repid = externalId();
        const uid = externalId();
        const body = {
            repid,
            uid,
            success: 0,
            startdate: "29.02.2024",
        };
        const created = await syncRequest("POST", repairs, body);
        expect(created.status).toBe(201);
        const path = `${repairs}/${repid}`;
        expect(created.headers.get("location")).toBe(path);
        expect(await created.json()).toEqual({ ok: true });
        expect((await syncRequest("POST", repairs, body)).status).toBe(200);

        const updated = await syncRequest("PATCH", path, {
            success: 1,
            startdate: "",
        });
        expect(updated.status).toBe(200);
        expect(await updated.json()).toEqual({ ok: true });

        const login = `CSF-${uid}`;
        const owner = await syncRequest("POST", customers, {
            uid,
            login,
            code: password,
        });
        expect(owner.status).toBe(201);
        const signedIn = await signIn(login, password);
        expect(signedIn.status).toBe(200);
        const cookie = signedIn.headers.get("set-cookie")?.split(";", 1)[0];
        if (!cookie) throw new Error("Missing customer session cookie");

        const dashboard = await fetch(new URL(serviceOrdersPath, baseUrl), {
            headers: { Cookie: cookie },
            redirect: "manual",
        });
        expect(dashboard.status).toBe(200);
        const page = new DOMParser().parseFromString(
            await dashboard.text(),
            "text/html",
        );
        const history = page.querySelector(
            'section[aria-labelledby="historie"]',
        );
        expect(history?.textContent).toContain(String(repid));
        expect(
            history?.querySelector('time[datetime="2024-02-29"]'),
        ).toBeTruthy();
    });

    it("returns 404 for a partial PATCH to a missing repair and creates it when required fields arrive", async () => {
        const path = `${repairs}/${externalId()}`;
        const missing = await syncRequest("PATCH", path, { uid: externalId() });
        expect(missing.status).toBe(404);
        expect(await missing.json()).toEqual({
            ok: false,
            code: "NOT_FOUND",
        });

        const body = { uid: externalId(), success: 0 };
        const created = await syncRequest("PATCH", path, body);
        expect(created.status).toBe(201);
        expect(created.headers.get("location")).toBe(path);
        expect(await created.json()).toEqual({ ok: true });
        expect((await syncRequest("PATCH", path, body)).status).toBe(200);
    });

    it("reports one 201 when two PATCH requests arrive for the same new repair", async () => {
        const path = `${repairs}/${externalId()}`;
        const body = { uid: externalId(), success: 0 };
        const results = await Promise.all([
            syncRequest("PATCH", path, body),
            syncRequest("PATCH", path, body),
        ]);
        expect(results.map(({ status }) => status).sort()).toEqual([200, 201]);
    });

    it("rejects a combined Authorization value before parsing JSON", async () => {
        const response = await fetch(new URL(customers, baseUrl), {
            method: "POST",
            headers: {
                Authorization: `Bearer ${testKey}, Bearer ${testKey}`,
                "Content-Type": "application/json",
            },
            body: "{",
        });
        expect(response.status).toBe(401);
        expect(response.headers.get("www-authenticate")).toBe("Bearer");
        expect(await response.json()).toEqual({
            ok: false,
            code: "UNAUTHORIZED",
        });
    });

    it.each([
        ["POST", customers, { uid: 900001, login: "test", code: "" }],
        ["PATCH", `${customers}/900001`, { uid: 900001 }],
        ["POST", repairs, { repid: 990001, uid: 900001, success: 2 }],
        ["PATCH", `${repairs}/990001`, { repid: 990001 }],
    ] as const)(
        "%s %s returns the public validation error",
        async (method, path, body) => {
            const response = await syncRequest(method, path, body);
            expect(response.status).toBe(400);
            expect(response.headers.get("cache-control")).toBe("no-store");
            expect(await response.json()).toEqual({
                ok: false,
                code: "INVALID_INPUT",
            });
        },
    );

    it.each([customers, repairs])(
        "advertises allowed methods for %s on every 405",
        async (collection) => {
            for (const [path, writeMethod] of [
                [collection, "POST"],
                [`${collection}/900001`, "PATCH"],
            ] as const) {
                const allow = `${writeMethod}, OPTIONS`;
                for (const method of [
                    "GET",
                    "HEAD",
                    "PUT",
                    "DELETE",
                    "POST",
                    "PATCH",
                ]) {
                    if (method === writeMethod) continue;
                    const denied = await syncRequest(method, path);
                    expect(denied.status).toBe(405);
                    expect(denied.headers.get("allow")).toBe(allow);
                }
                const options = await syncRequest("OPTIONS", path);
                expect(options.status).toBe(204);
                expect(options.headers.get("allow")).toBe(allow);
                expect(options.headers.get("accept-patch")).toBe(
                    writeMethod === "PATCH" ? "application/json" : null,
                );
            }

            for (const operation of ["create", "update"]) {
                const retired = await syncRequest(
                    "GET",
                    `${collection}/${operation}?auth=legacy-example`,
                );
                expect([404, 405]).toContain(retired.status);
                expect(retired.headers.has("location")).toBe(false);
            }
        },
    );

    it("revokes the session on logout, on every device", async () => {
        const { cookie, login } = await signedInCustomer();
        const otherDevice = (await signIn(login, password)).headers
            .get("set-cookie")
            ?.split(";", 1)[0];
        expect(await dashboardStatus(cookie)).toBe(200);

        const loggedOut = await fetch(
            new URL("/api/client-service/logout", baseUrl),
            { method: "POST", headers: { Cookie: cookie }, redirect: "manual" },
        );
        expect(loggedOut.status).toBe(303);
        expect(await dashboardStatus(cookie)).toBe(307);
        expect(await dashboardStatus(otherDevice!)).toBe(307);
    });

    it("revokes sessions when the synchronized password changes", async () => {
        const { cookie, path } = await signedInCustomer();
        const updated = await syncRequest("PATCH", path, {
            code: "synthetic-replacement-password",
        });
        expect(updated.status).toBe(200);
        expect(await dashboardStatus(cookie)).toBe(307);
    });

    it("keeps sessions when a sync leaves the password unchanged", async () => {
        const { cookie, path } = await signedInCustomer();
        for (const body of [{ uname: "Testovací kontakt" }, { code: password }])
            expect((await syncRequest("PATCH", path, body)).status).toBe(200);
        expect(await dashboardStatus(cookie)).toBe(200);
    });
});
