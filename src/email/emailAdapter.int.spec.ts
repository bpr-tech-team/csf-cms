import { describe, expect, it } from "vitest";
import { createEmailAdapter } from "./emailAdapter";

const graph = {
    MS_GRAPH_CLIENT_ID: "client",
    MS_GRAPH_CLIENT_SECRET: "secret",
    MS_GRAPH_TENANT_ID: "tenant",
};

describe("email adapter selection", () => {
    it("refuses to start production without an email adapter", () => {
        expect(() => createEmailAdapter({ VERCEL_ENV: "production" })).toThrow(
            "Email is not configured for production",
        );
    });

    it("leaves preview and local runs without an adapter", () => {
        expect(createEmailAdapter({ VERCEL_ENV: "preview" })).toBeUndefined();
        expect(createEmailAdapter({})).toBeUndefined();
    });

    it("uses Graph or SMTP in production", () => {
        expect(
            createEmailAdapter({ ...graph, VERCEL_ENV: "production" }),
        ).toBeTypeOf("function");
        expect(
            createEmailAdapter({
                SMTP_HOST: "smtp.example.com",
                VERCEL_ENV: "production",
            }),
        ).toBeDefined();
    });

    it("keeps rejecting partial Graph settings", () => {
        expect(() =>
            createEmailAdapter({
                MS_GRAPH_TENANT_ID: "tenant",
                VERCEL_ENV: "production",
            }),
        ).toThrow("configured together");
    });
});
