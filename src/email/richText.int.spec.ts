import { describe, expect, it, vi } from "vitest";
import type { DefaultTypedEditorState } from "@payloadcms/richtext-lexical";
import { renderFormEmails, renderFormEmail } from "./richText";

const message = (
    text: string,
    style = "color: #123456;",
): DefaultTypedEditorState =>
    ({
        root: {
            type: "root",
            version: 1,
            direction: null,
            format: "",
            indent: 0,
            children: [
                {
                    type: "heading",
                    tag: "h2",
                    version: 1,
                    direction: null,
                    format: "",
                    indent: 0,
                    children: [
                        {
                            type: "text",
                            version: 1,
                            text,
                            style,
                            format: 1,
                            mode: "normal",
                            detail: 0,
                        },
                    ],
                },
            ],
        },
    }) as DefaultTypedEditorState;

describe("Colored form emails", () => {
    it("preserves heading, bold and color while escaping submitted values", () => {
        const html = renderFormEmail(message("Hello {{name}}"), [
            { field: "name", value: "<img src=x onerror=alert(1)>" },
        ]);
        expect(html).toContain("<h2");
        expect(html).toContain(
            '<span style="color: #123456"><strong>Hello &lt;img',
        );
        expect(html).not.toContain("<img");
    });

    it("renders all-fields placeholders with labels and keeps single-field ones", () => {
        const html = renderFormEmail(
            message("Hi {{jmeno}} {{*}} {{*:table}} #{{formSubmissionID}}"),
            [
                { field: "jmeno", value: "A & B" },
                { field: "poznamka", value: "x" },
                { field: "formSubmissionID", value: 7 },
            ],
            "cs",
            [{ blockType: "text", label: "Jméno", name: "jmeno" }],
        );
        expect(html).toContain(
            "Hi A &amp; B Jméno (jmeno): A &amp; B<br />poznamka: x",
        );
        expect(html).toContain(
            "<tr><td><strong>Jméno (jmeno):</strong></td><td>A &amp; B</td></tr>",
        );
        expect(html).not.toContain("formSubmissionID");
        expect(html).toContain("</table> #7");
    });

    it("puts the submission table first and the message below it", async () => {
        const email = {
            from: "from@example.invalid",
            to: "to@example.invalid",
            cc: "cc@example.invalid",
            bcc: "bcc@example.invalid",
            replyTo: "reply@example.invalid",
            subject: "Subject",
            html: "<div>Plugin HTML</div>",
        };
        const config = {
            bcc: email.bcc,
            cc: email.cc,
            emailFrom: email.from,
            emailTo: email.to,
            replyTo: email.replyTo,
            subject: email.subject,
        };
        const findByID = vi.fn().mockResolvedValue({
            emails: [
                { ...config, message: message("ID: {{formSubmissionID}}") },
                { ...config, message: message("{{*:table}}", "") },
                { ...config, message: null },
                { ...config, message: [{ children: [{ text: "Legacy" }] }] },
            ],
            fields: [
                { blockType: "checkbox", label: "Souhlas", name: "souhlas" },
            ],
        });
        const args = {
            data: {
                form: 4,
                submissionData: [{ field: "souhlas", value: true }],
            },
            doc: { id: 7 },
            req: { locale: "cs", payload: { findByID } },
        } as unknown as Parameters<typeof renderFormEmails>[1];
        const result = await renderFormEmails(
            [email, email, { ...email, html: "<div></div>" }, email],
            args,
        );
        const table =
            "<table><tr><td><strong>Souhlas (souhlas):</strong></td><td>Ano</td></tr></table>";

        // Lexical message: table, divider, rendered message; headers untouched.
        expect(result[0]).toMatchObject({ ...email, html: expect.any(String) });
        expect(result[0].html.startsWith(`<div>${table}<hr />`)).toBe(true);
        expect(result[0].html).toContain("color: #123456");
        expect(result[0].html).toContain("ID: 7");
        expect(result[0].html).not.toContain("formSubmissionID");
        // {{*:table}} in the message repeats the table below the divider.
        expect(result[1].html.startsWith(`<div>${table}<hr />`)).toBe(true);
        expect(result[1].html.split(table)).toHaveLength(3);
        // No message at all: only the table.
        expect(result[2].html).toBe(`<div>${table}</div>`);
        // Non-Lexical message keeps the plugin's HTML below the table.
        expect(result[3].html).toBe(
            `<div>${table}<hr /><div>Plugin HTML</div></div>`,
        );
        expect(findByID).toHaveBeenCalledWith(
            expect.objectContaining({
                collection: "forms",
                id: 4,
                req: args.req,
            }),
        );
    });

    it("rebuilds headers from raw values and drops injected recipients", async () => {
        const warn = vi.fn();
        const findByID = vi.fn().mockResolvedValue({
            id: 4,
            emails: [
                {
                    emailFrom: "noreply@csf.cz",
                    emailTo: "info@csf.cz",
                    message: null,
                    replyTo: "{{email}}",
                    subject: "Zpráva od {{jmeno}}",
                },
            ],
            fields: [],
        });
        const args = {
            data: { form: 4, submissionData: [] },
            doc: {
                id: 7,
                submissionData: [
                    { field: "email", value: "a@x.cz, victim@y.cz" },
                    { field: "jmeno", value: "A & B" },
                ],
            },
            req: { locale: "cs", payload: { findByID, logger: { warn } } },
        } as unknown as Parameters<typeof renderFormEmails>[1];
        const [result] = await renderFormEmails(
            [
                {
                    from: "noreply@csf.cz",
                    html: "",
                    replyTo: "a@x.cz, victim@y.cz",
                    subject: "Zpráva od A &amp; B",
                    to: "info@csf.cz",
                },
            ],
            args,
        );
        expect(result).toMatchObject({
            replyTo: "",
            subject: "Zpráva od A & B",
            to: "info@csf.cz",
        });
        expect(warn).toHaveBeenCalledOnce();
    });

    it("neutralizes script URLs built from submitted values", () => {
        const html = renderFormEmail(
            {
                root: {
                    type: "root",
                    version: 1,
                    direction: null,
                    format: "",
                    indent: 0,
                    children: [
                        {
                            type: "link",
                            version: 3,
                            direction: null,
                            format: "",
                            indent: 0,
                            fields: { linkType: "custom", url: "{{web}}" },
                            children: [
                                {
                                    type: "text",
                                    version: 1,
                                    text: "web",
                                    format: 0,
                                    style: "",
                                    mode: "normal",
                                    detail: 0,
                                },
                            ],
                        },
                    ],
                },
            } as unknown as DefaultTypedEditorState,
            [{ field: "web", value: 'javascript:alert("x")' }],
        );
        expect(html).toContain('href="#"');
        expect(html).not.toContain("javascript:");
    });

    it("adds no message block for a missing or empty message", async () => {
        const findByID = vi.fn().mockResolvedValue({
            id: 4,
            emails: [
                { emailTo: "info@csf.cz", message: null },
                {
                    emailTo: "info@csf.cz",
                    message: {
                        root: {
                            type: "root",
                            version: 1,
                            direction: null,
                            format: "",
                            indent: 0,
                            children: [],
                        },
                    },
                },
            ],
            fields: [
                { blockType: "textarea", label: "Adresa", name: "adresa" },
            ],
        });
        const args = {
            data: { form: 4, submissionData: [] },
            doc: {
                id: 7,
                submissionData: [
                    { field: "adresa", value: "Ulice 1\r\nPraha" },
                ],
            },
            req: {
                locale: "cs",
                payload: { findByID, logger: { warn: vi.fn() } },
            },
        } as unknown as Parameters<typeof renderFormEmails>[1];
        // The plugin's own HTML for a missing message.
        const pluginEmail = {
            from: "noreply@csf.cz",
            html: "<div>undefined</div>",
            replyTo: "",
            subject: "S",
            to: "info@csf.cz",
        };
        const result = await renderFormEmails([pluginEmail, pluginEmail], args);
        const table =
            "<table><tr><td><strong>Adresa (adresa):</strong></td><td>Ulice 1<br />Praha</td></tr></table>";
        for (const email of result)
            expect(email.html).toBe(`<div>${table}</div>`);
    });

    it("keeps line breaks of a single field in the message", () => {
        const html = renderFormEmail(message("{{zprava}}", ""), [
            { field: "zprava", value: "a <b>\nb" },
        ]);
        expect(html).toContain("a &lt;b&gt;<br />b");
    });
});
