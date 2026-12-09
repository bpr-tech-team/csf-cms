import { afterEach, describe, expect, it, vi } from "vitest";
import {
    describeSubmission,
    renderSubmissionLines,
    renderSubmissionRows,
} from "./submissionFields";

const consentLabel =
    'Souhlasím se <a href="https://www.csf.cz/prohlaseni-osobni-udaje" target="_blank">zpracováním&nbsp;osobních údajů</a>';
const fields = [
    { blockType: "text", label: "Jméno a příjmení", name: "jmeno" },
    { blockType: "checkbox", label: consentLabel, name: "souhlas" },
    { blockType: "checkbox", label: "Newsletter", name: "newsletter" },
    { blockType: "message" },
];

describe("Submitted form fields in emails", () => {
    afterEach(() => vi.unstubAllEnvs());

    it("pairs values with plain-text labels and hides service variables", () => {
        expect(
            describeSubmission(fields, [
                { field: "jmeno", value: "John <Doe>" },
                { field: "souhlas", value: "on" },
                { field: "newsletter", value: "" },
                { field: "extra", value: 3 },
                { field: "formSubmissionID", value: "9" },
            ]),
        ).toEqual([
            { label: "Jméno a příjmení", name: "jmeno", value: "John <Doe>" },
            {
                label: "Souhlasím se zpracováním osobních údajů",
                name: "souhlas",
                value: "Ano",
            },
            { label: "Newsletter", name: "newsletter", value: "Ne" },
            { label: undefined, name: "extra", value: "3" },
        ]);
    });

    it("treats true values as checked and translates by EMAIL_LOCALE", () => {
        vi.stubEnv("EMAIL_LOCALE", "en");
        const entries = describeSubmission(fields, [
            { field: "souhlas", value: true },
            { field: "newsletter", value: "false" },
        ]);
        expect(entries.map(({ value }) => value)).toEqual(["Yes", "No"]);
    });

    it("renders escaped lines and table rows", () => {
        const entries = describeSubmission(fields, [
            { field: "jmeno", value: "A & B" },
            { field: "extra", value: "<i>x</i>" },
        ]);
        expect(renderSubmissionLines(entries)).toBe(
            "Jméno a příjmení (jmeno): A &amp; B<br />extra: &lt;i&gt;x&lt;/i&gt;",
        );
        expect(renderSubmissionRows(entries)).toBe(
            "<table>" +
                "<tr><td><strong>Jméno a příjmení (jmeno):</strong></td><td>A &amp; B</td></tr>" +
                "<tr><td><strong>extra:</strong></td><td>&lt;i&gt;x&lt;/i&gt;</td></tr>" +
                "</table>",
        );
    });

    it("keeps line breaks in values after escaping them", () => {
        const entries = describeSubmission(fields, [
            { field: "jmeno", value: "<b>A</b>\r\nB\nC" },
        ]);
        expect(renderSubmissionLines(entries)).toBe(
            "Jméno a příjmení (jmeno): &lt;b&gt;A&lt;/b&gt;<br />B<br />C",
        );
        expect(renderSubmissionRows(entries)).toContain(
            "<td>&lt;b&gt;A&lt;/b&gt;<br />B<br />C</td>",
        );
    });
});
