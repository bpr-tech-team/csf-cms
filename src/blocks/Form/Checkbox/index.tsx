import { frontendMessages } from "@/i18n/frontend";
import { useLocale } from "@/providers/Locale";
import type { CheckboxField } from "@payloadcms/plugin-form-builder/types";
import type {
    DefaultNodeTypes,
    DefaultTypedEditorState,
} from "@payloadcms/richtext-lexical";
import {
    RichText,
    type JSXConvertersFunction,
} from "@payloadcms/richtext-lexical/react";
import type { Control, FieldValues } from "react-hook-form";

import { Checkbox as CheckboxUi } from "@/components/ui/checkbox";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    RequiredMark,
} from "@/components/ui/form";
import { jsxConverters } from "@/components/RichText";
import type { AppLocale } from "@/i18n/config";
import React from "react";

export const Checkbox: React.FC<
    CheckboxField & {
        control: Control<FieldValues>;
        richLabel?: DefaultTypedEditorState | null;
    }
> = ({ name, defaultValue, label, richLabel, control, required }) => {
    const locale = useLocale();
    const messages = frontendMessages[locale].form;

    return (
        <FormField
            control={control}
            defaultValue={defaultValue ?? false}
            name={name}
            render={({ field }) => (
                <FormItem>
                    <div className="flex items-center gap-2">
                        <FormControl>
                            <CheckboxUi
                                checked={field.value === true}
                                name={field.name}
                                onBlur={field.onBlur}
                                onCheckedChange={field.onChange}
                                ref={field.ref}
                            />
                        </FormControl>
                        <FormLabel className="leading-snug">
                            {hasContent(richLabel) ? (
                                <span className={richLabelLinks}>
                                    <RichText
                                        converters={labelConverters(locale)}
                                        data={richLabel}
                                        disableContainer
                                    />
                                </span>
                            ) : (
                                label
                            )}
                            {required && <RequiredMark />}
                        </FormLabel>
                    </div>
                    <FormMessage />
                </FormItem>
            )}
            rules={{ required: required ? messages.required : false }}
        />
    );
};

const hasContent = (
    data: DefaultTypedEditorState | null | undefined,
): data is DefaultTypedEditorState =>
    data?.root?.children?.some(
        (node) =>
            "children" in node &&
            Array.isArray(node.children) &&
            node.children.length > 0,
    ) ?? false;

// Same link look as other rich text on the site (see SplitContent, BranchDetails).
const richLabelLinks =
    "[&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-brand-600 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:focus-visible:outline-ring";

// A label holds phrasing content only: paragraphs become inline spans, so the
// required mark stays on the same line as the text.
const labelConverters =
    (locale: AppLocale): JSXConvertersFunction<DefaultNodeTypes> =>
    (args) => ({
        ...jsxConverters(locale)(args),
        paragraph: ({ node, nodesToJSX }) => (
            <span>{nodesToJSX({ nodes: node.children })}</span>
        ),
    });
