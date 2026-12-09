import { describe, expect, it, vi } from "vitest";
import {
    buildFormEmailHeaders,
    fillSubjectTemplate,
    isEmailAddress,
} from "./formEmailHeaders";

describe("Form email headers from visitor input", () => {
    it("accepts only one plain address", () => {
        expect(isEmailAddress("john.doe+x@example.co.uk")).toBe(true);
        for (const value of [
            "a@x.cz, victim@y.cz",
            "a@x.cz;b@y.cz",
            '"Name" <a@x.cz>',
            "a@x.cz\r\nBcc: b@y.cz",
            "a b@x.cz",
            "a..b@x.cz",
            "a@x",
            `${"a".repeat(250)}@x.cz`,
        ])
            expect(isEmailAddress(value), value).toBe(false);
    });

    it("never lets placeholders add recipients", () => {
        const onRejected = vi.fn();
        const headers = buildFormEmailHeaders(
            {
                bcc: "{{email}}",
                emailFrom: '"CSF" <noreply@csf.cz>',
                emailTo: "info@csf.cz, {{email}}",
                replyTo: "{{email}}",
                subject: "Nová zpráva od {{jmeno}}",
            },
            [
                { field: "email", value: "a@x.cz, victim@y.cz" },
                { field: "jmeno", value: "John\r\nBcc: victim@y.cz" },
            ],
            onRejected,
        );
        expect(headers).toEqual({
            bcc: "",
            cc: "",
            from: '"CSF" <noreply@csf.cz>',
            replyTo: "",
            subject: "Nová zpráva od John Bcc: victim@y.cz",
            to: "info@csf.cz, ",
        });
        expect(onRejected).toHaveBeenCalledWith("replyTo", "email");
        expect(onRejected).toHaveBeenCalledWith("to", "email");
    });

    it("fills valid addresses and defaults Reply-To to the sender", () => {
        const headers = buildFormEmailHeaders(
            { emailFrom: "noreply@csf.cz", emailTo: "{{email}}" },
            [{ field: "email", value: " john@example.com " }],
            vi.fn(),
        );
        expect(headers).toMatchObject({
            replyTo: "noreply@csf.cz",
            to: "john@example.com",
        });
    });

    it("keeps subjects as plain bounded text", () => {
        expect(
            fillSubjectTemplate("{{a}} & {{unknown}}", [
                { field: "a", value: "<b>A</b>" },
            ]),
        ).toBe("<b>A</b> & {{unknown}}");
        expect(
            fillSubjectTemplate("{{a}}", [
                { field: "a", value: "x".repeat(400) },
            ]),
        ).toHaveLength(250);
    });
});
