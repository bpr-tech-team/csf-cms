import { ValidationError, type CollectionBeforeValidateHook } from "payload";
import { isEmailAddress } from "@/email/formEmailHeaders";
import { isChecked } from "@/email/submissionFields";

/** Longest accepted value of one field; the site's longest inputs are free-text messages. */
export const MAX_SUBMISSION_VALUE_LENGTH = 5000;

type FieldBlock = {
    blockType: string;
    name?: string | null;
    required?: boolean | null;
};

type SubmittedValue = { field?: unknown; value?: unknown };

const isEmpty = (block: FieldBlock, value: unknown) =>
    block.blockType === "checkbox"
        ? !isChecked(value)
        : value === undefined || value === null || String(value).trim() === "";

/** Returns the first problem with one submitted value, or undefined when it is valid. */
const checkValue = (block: FieldBlock, value: unknown) => {
    const { name } = block;
    if (
        value !== undefined &&
        value !== null &&
        !["string", "number", "boolean"].includes(typeof value)
    )
        return `Pole "${name}" má neplatnou hodnotu.`;
    if (block.required && isEmpty(block, value))
        return `Pole "${name}" je povinné.`;
    const text = String(value ?? "");
    if (text.length > MAX_SUBMISSION_VALUE_LENGTH)
        return `Pole "${name}" je delší než ${MAX_SUBMISSION_VALUE_LENGTH} znaků.`;
    if (
        block.blockType === "email" &&
        text.trim() &&
        !isEmailAddress(text.trim())
    )
        return `Pole "${name}" neobsahuje platnou e-mailovou adresu.`;
    return undefined;
};

/**
 * The form plugin accepts any submissionData from the public API: the site's
 * client-side checks are easy to skip. On create, keep only the form's own
 * fields and enforce their type, required flag, length and e-mail format.
 */
export const validateFormSubmission: CollectionBeforeValidateHook = async ({
    data,
    operation,
    req,
}) => {
    if (operation !== "create" || !data) return data;
    const formID =
        data.form && typeof data.form === "object" ? data.form.id : data.form;
    if (formID === undefined || formID === null) return data;

    // A missing form is reported by the plugin's own `form` field validation.
    const form = await req.payload
        .findByID({ collection: "forms", depth: 0, id: formID, req })
        .catch(() => undefined);
    if (!form) return data;

    const submitted: unknown[] = Array.isArray(data.submissionData)
        ? data.submissionData
        : [];
    // A null or non-object entry would otherwise crash the lookup below with a 500.
    if (
        !submitted.every(
            (entry): entry is SubmittedValue =>
                typeof entry === "object" &&
                entry !== null &&
                !Array.isArray(entry),
        )
    )
        throw new ValidationError(
            {
                collection: "form-submissions",
                errors: [
                    {
                        message:
                            "Odeslaná data formuláře mají neplatný formát.",
                        path: "submissionData",
                    },
                ],
            },
            req.t,
        );
    const blocks = ((form.fields ?? []) as FieldBlock[]).filter(
        (block): block is FieldBlock & { name: string } => Boolean(block.name),
    );

    const errors = blocks.flatMap((block) => {
        const entry = submitted.find(({ field }) => field === block.name);
        const message = checkValue(block, entry?.value);
        return message ? [{ message, path: "submissionData" }] : [];
    });
    if (errors.length)
        throw new ValidationError(
            { collection: "form-submissions", errors },
            req.t,
        );

    // Unknown and repeated fields are dropped instead of stored and e-mailed.
    const submissionData = blocks.flatMap((block) => {
        const entry = submitted.find(({ field }) => field === block.name);
        return entry && entry.value !== undefined
            ? [{ field: block.name, value: entry.value }]
            : [];
    });
    return { ...data, submissionData };
};
