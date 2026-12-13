import { afterEach, describe, expect, it, vi } from "vitest";
import { deliverWithFallback } from "./fallback";
import {
    buildGraphMessage,
    createGraphEmailAdapter,
    GRAPH_REQUEST_TIMEOUT_MS,
    parseAddresses,
} from "./graph";

const env = {
    EMAIL_FROM_FALLBACK: "noreply@csf.cz",
    MS_GRAPH_CLIENT_ID: "client",
    MS_GRAPH_CLIENT_SECRET: "secret",
    MS_GRAPH_TENANT_ID: "tenant",
};

/** A fetch that never answers and rejects only when its signal aborts. */
const hangingFetch = () =>
    vi.fn(
        (_input: RequestInfo | URL, init?: RequestInit) =>
            new Promise<Response>((_resolve, reject) => {
                init?.signal?.addEventListener("abort", () =>
                    reject(init.signal?.reason),
                );
            }),
    );

afterEach(() => {
    vi.restoreAllMocks();
});

const tokenResponse = () =>
    new Response(JSON.stringify({ access_token: "token", expires_in: 3600 }));

describe("Microsoft Graph email adapter", () => {
    it("never keeps line breaks in addresses", () => {
        const [first] = parseAddresses("a@x.cz\r\nBcc: b@y.cz");
        expect(first?.address).not.toMatch(/[\r\n]/);
    });

    it("parses header-style address lists", () => {
        expect(
            parseAddresses(
                '"Novák, Jan" <jan@csf.cz>; info@csf.cz, B <b@x.cz>',
            ),
        ).toEqual([
            { address: "jan@csf.cz", name: "Novák, Jan" },
            { address: "info@csf.cz" },
            { address: "b@x.cz", name: "B" },
        ]);
        expect(parseAddresses([{ address: "a@x.cz", name: "" }])).toEqual([
            { address: "a@x.cz" },
        ]);
        expect(parseAddresses("")).toEqual([]);
    });

    it("uses the default sender when from is empty", () => {
        const { body, mailbox } = buildGraphMessage(
            {
                html: "<p>Hi</p>",
                subject: "S",
                to: "info@csf.cz",
                replyTo: "v@x.cz",
            },
            { fromAddress: "noreply@csf.cz", fromName: "CSF" },
        );
        expect(mailbox).toBe("noreply@csf.cz");
        expect(body.message.from).toEqual({
            emailAddress: { address: "noreply@csf.cz", name: "CSF" },
        });
        expect(body.message.body).toEqual({
            contentType: "HTML",
            content: "<p>Hi</p>",
        });
        expect(body.message.replyTo).toEqual([
            { emailAddress: { address: "v@x.cz" } },
        ]);
    });

    it("rejects messages without recipients", () => {
        expect(() =>
            buildGraphMessage(
                { subject: "S", text: "x" },
                { fromAddress: "noreply@csf.cz", fromName: "CSF" },
            ),
        ).toThrow("no recipients");
    });

    it("is disabled without Graph settings and rejects partial settings", () => {
        expect(createGraphEmailAdapter({})).toBeUndefined();
        expect(() =>
            createGraphEmailAdapter({ MS_GRAPH_TENANT_ID: "tenant" }),
        ).toThrow("configured together");
    });

    it("requests a token once and posts to the sender's mailbox", async () => {
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce(tokenResponse())
            .mockResolvedValue(new Response(null, { status: 202 }));
        const adapter = createGraphEmailAdapter(env, fetchMock)!({
            payload: {} as never,
        });
        await adapter.sendEmail({ subject: "A", text: "x", to: "info@csf.cz" });
        await adapter.sendEmail({ subject: "B", text: "y", to: "info@csf.cz" });

        expect(fetchMock).toHaveBeenCalledTimes(3);
        expect(fetchMock.mock.calls[0]![0]).toBe(
            "https://login.microsoftonline.com/tenant/oauth2/v2.0/token",
        );
        expect(fetchMock.mock.calls[1]![0]).toBe(
            "https://graph.microsoft.com/v1.0/users/noreply%40csf.cz/sendMail",
        );
        expect(fetchMock.mock.calls[1]![1].headers.Authorization).toBe(
            "Bearer token",
        );
    });

    it("surfaces Graph errors", async () => {
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce(tokenResponse())
            .mockResolvedValue(
                new Response(
                    JSON.stringify({
                        error: { code: "ErrorAccessDenied", message: "Denied" },
                    }),
                    { status: 403 },
                ),
            );
        const adapter = createGraphEmailAdapter(env, fetchMock)!({
            payload: {} as never,
        });
        await expect(
            adapter.sendEmail({ from: "info@csf.cz", text: "x", to: "a@x.cz" }),
        ).rejects.toThrow(
            "from info@csf.cz failed (403): ErrorAccessDenied: Denied",
        );
    });

    it("bounds every Microsoft request with a timeout", async () => {
        const timeout = vi.spyOn(AbortSignal, "timeout");
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce(tokenResponse())
            .mockResolvedValue(new Response(null, { status: 202 }));
        const adapter = createGraphEmailAdapter(env, fetchMock)!({
            payload: {} as never,
        });
        await adapter.sendEmail({ text: "x", to: "info@csf.cz" });

        expect(timeout).toHaveBeenCalledTimes(2);
        expect(timeout).toHaveBeenCalledWith(GRAPH_REQUEST_TIMEOUT_MS);
        for (const [, init] of fetchMock.mock.calls)
            expect(init.signal).toBeInstanceOf(AbortSignal);
    });

    it("fails a hanging request and lets the form fallbacks retry it", async () => {
        const timeout = AbortSignal.timeout.bind(AbortSignal);
        vi.spyOn(AbortSignal, "timeout").mockImplementation(() => timeout(5));
        const fetchMock = hangingFetch();
        const adapter = createGraphEmailAdapter(env, fetchMock)!({
            payload: {} as never,
        });
        const logger = { error: vi.fn() };

        await expect(
            deliverWithFallback(
                { logger: logger as never, sendEmail: adapter.sendEmail },
                {
                    from: "info@csf.cz",
                    html: "<p>Body</p>",
                    replyTo: "",
                    subject: "S",
                    to: "obchod@csf.cz",
                },
                { from: "noreply@csf.cz", to: "fallback@csf.cz" },
            ),
        ).rejects.toThrow("Form email could not be sent, including fallbacks.");

        expect(logger.error).toHaveBeenCalledTimes(3);
        expect(logger.error.mock.calls[0]![0].err.name).toBe("TimeoutError");
        expect(fetchMock).toHaveBeenCalledTimes(3);
    });
});
