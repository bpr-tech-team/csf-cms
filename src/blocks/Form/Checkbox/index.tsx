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
                        <FormLabel>
                            {hasContent(richLabel) ? (
                                <RichText
                                    converters={labelConverters(locale)}
                                    data={richLabel}
                                    disableContainer
                                />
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

// A label holds phrasing content only: paragraphs become spans, links stay links.
const labelConverters =
    (locale: AppLocale): JSXConvertersFunction<DefaultNodeTypes> =>
    (args) => ({
        ...jsxConverters(locale)(args),
        paragraph: ({ node, nodesToJSX }) => (
            <span className="block">
                {nodesToJSX({ nodes: node.children })}
            </span>
        ),
    });
