// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { ValidationError } from "payload";
import {
    MAX_SUBMISSION_VALUE_LENGTH,
    validateFormSubmission,
} from "./validateFormSubmission";

const form = {
    id: 1,
    fields: [
        { blockType: "text", name: "jmeno", required: true },
        { blockType: "email", name: "email", required: true },
        { blockType: "textarea", name: "zprava" },
        { blockType: "checkbox", name: "souhlas", required: true },
        { blockType: "message" },
    ],
};

const run = (submissionData: unknown, operation = "create") => {
    const findByID = vi.fn().mockResolvedValue(form);
    return validateFormSubmission({
        data: { form: 1, submissionData },
        operation,
        req: { payload: { findByID }, t: (key: string) => key },
    } as unknown as Parameters<typeof validateFormSubmission>[0]);
};

const valid = [
    { field: "jmeno", value: "John Doe" },
    { field: "email", value: "john@example.com" },
    { field: "zprava", value: "<script>alert(1)</script>" },
    { field: "souhlas", value: true },
];

describe("Form submission validation", () => {
    it("keeps the form's fields and drops unknown or repeated ones", async () => {
        const result = await run([
            ...valid,
            { field: "jmeno", value: "Second" },
            { field: "0", value: { blockType: "text" } },
            { field: "admin", value: "x" },
        ]);
        expect(result?.submissionData).toEqual(valid);
    });

    it.each([
        ["a missing required field", valid.slice(1)],
        [
            "an unticked required checkbox",
            [...valid.slice(0, 3), { field: "souhlas", value: "false" }],
        ],
        [
            "an invalid e-mail address",
            [
                valid[0],
                { field: "email", value: "a@x.cz, b@y.cz" },
                ...valid.slice(2),
            ],
        ],
        [
            "a too long value",
            [
                ...valid.slice(0, 2),
                {
                    field: "zprava",
                    value: "x".repeat(MAX_SUBMISSION_VALUE_LENGTH + 1),
                },
                valid[3],
            ],
        ],
        [
            "an object value",
            [{ field: "jmeno", value: { $ne: "" } }, ...valid.slice(1)],
        ],
    ])("rejects %s", async (_, submissionData) => {
        await expect(run(submissionData)).rejects.toBeInstanceOf(
            ValidationError,
        );
    });

    it.each([[[null]], [[...valid, "jmeno"]], [[[]]]])(
        "rejects malformed entries with a validation error (%j)",
        async (submissionData) => {
            await expect(run(submissionData)).rejects.toBeInstanceOf(
                ValidationError,
            );
        },
    );

    it("leaves updates alone", async () => {
        const result = await run([{ field: "x", value: "y" }], "update");
        expect(result?.submissionData).toEqual([{ field: "x", value: "y" }]);
    });
});
