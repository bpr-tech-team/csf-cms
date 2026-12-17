"use client";
import { trackGoogleFormEvent } from "@/analytics/googleTagManager";
import { BlockSection } from "@/components/BlockSection";
import type { BlockSpacingProps } from "@/utilities/blockSpacing";
import { defaultLocale, type AppLocale } from "@/i18n/config";
import { frontendMessages } from "@/i18n/frontend";

import { applyTypography } from "@/utilities/typography";

import type {
    Form as FormType,
    FormBlock as GeneratedFormBlock,
} from "@/payload-types";

import { Eyebrow } from "@/components/Eyebrow";
import RichText from "@/components/RichText";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { getClientSideURL } from "@/utilities/getURL";
import { cn } from "@/utilities/ui";
import { CircleAlert, LoaderCircle, RotateCw } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import type { FieldValues } from "react-hook-form";
import { useForm } from "react-hook-form";

import { LocaleProvider } from "@/providers/Locale";
import { RECAPTCHA_HEADER } from "@/security/recaptcha";
import { getRecaptchaToken, loadRecaptcha } from "@/security/recaptchaClient";

import { FormConfirmation } from "./Confirmation";
import { fields } from "./fields";
import { EmployeeCard } from "./EmployeeCard";
import styles from "./styles.module.css";

export type FormBlockType = Omit<GeneratedFormBlock, "form"> & {
    form: FormType;
};

type FormFieldConfig = NonNullable<FormType["fields"]>[number];
type NamedFormField = Extract<FormFieldConfig, { name: string }>;

const isNamedField = (field: FormFieldConfig): field is NamedFormField =>
    "name" in field && Boolean(field.name);

// Explicit per-field defaults let `reset()` restore a clean form when the
// visitor wants to send another message.
const getDefaultValues = (formFields: FormType["fields"]): FieldValues =>
    Object.fromEntries(
        (formFields ?? []).filter(isNamedField).map((field) => {
            const fallback = field.blockType === "checkbox" ? false : "";
            const defaultValue =
                "defaultValue" in field ? field.defaultValue : undefined;

            return [field.name, defaultValue ?? fallback];
        }),
    );

export const FormBlock: React.FC<
    {
        id?: null | string;
        locale?: AppLocale;
    } & FormBlockType &
        BlockSpacingProps
> = (props) => {
    const {
        anchorId,
        sectionSpacing,
        spacingTop,
        spacingBottom,
        appearance,
        locale = defaultLocale,
        employee,
        enableEmployee,
        enableIntro,
        eyebrow,
        form: formFromProps,
        introContent,
        largeText,
    } = props;
    const {
        confirmationMessage,
        confirmationType,
        redirect,
        submitButtonLabel,
    } = formFromProps;
    const formID = String(formFromProps.id);
    const messages = frontendMessages[locale].form;

    const formMethods = useForm({
        defaultValues: getDefaultValues(formFromProps.fields),
    });
    const {
        control,
        formState: { errors, isSubmitting, submitCount },
        handleSubmit,
        reset,
        setFocus,
    } = formMethods;

    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [error, setError] = useState<string>();
    const errorRef = useRef<HTMLDivElement>(null);
    const submitButtonRef = useRef<HTMLButtonElement>(null);
    const focusFirstFieldRef = useRef(false);
    const router = useRouter();
    const isHomepageDark = appearance === "homepageDark";
    const showEmployee = Boolean(enableEmployee && employee);
    const showConfirmation = hasSubmitted && confirmationType !== "redirect";
    const showValidationSummary =
        !error &&
        !isSubmitting &&
        submitCount > 0 &&
        Object.keys(errors).length > 0;
    const firstFieldName = formFromProps.fields?.find(isNamedField)?.name;

    // Submitting disables the fieldset, which drops focus from the button.
    // Put it on the error next to the button so it is read and in view.
    useEffect(() => {
        if (!error) return;

        errorRef.current?.focus({ preventScroll: true });
        // Keep the retry button in view together with the message.
        submitButtonRef.current?.scrollIntoView({ block: "nearest" });
    }, [error]);

    useEffect(() => {
        if (hasSubmitted || !focusFirstFieldRef.current) return;

        focusFirstFieldRef.current = false;
        if (firstFieldName) setFocus(firstFieldName);
    }, [firstFieldName, hasSubmitted, setFocus]);

    const handleSendAnother = useCallback(() => {
        reset();
        setError(undefined);
        focusFirstFieldRef.current = true;
        setHasSubmitted(false);
    }, [reset]);

    const onSubmit = useCallback(
        async (data: FieldValues) => {
            setError(undefined);

            const dataToSend = Object.entries(data).map(([name, value]) => ({
                field: name,
                value,
            }));

            try {
                const recaptchaToken = await getRecaptchaToken();
                const response = await fetch(
                    `${getClientSideURL()}/api/form-submissions`,
                    {
                        body: JSON.stringify({
                            form: formID,
                            submissionData: dataToSend,
                        }),
                        headers: {
                            "Content-Type": "application/json",
                            ...(recaptchaToken
                                ? { [RECAPTCHA_HEADER]: recaptchaToken }
                                : {}),
                        },
                        method: "POST",
                    },
                );

                if (!response.ok) {
                    setError(messages.submissionError);
                    return;
                }

                setHasSubmitted(true);
                // No form values: only which form succeeded and in which language.
                trackGoogleFormEvent({
                    event: "generate_lead",
                    form_id: formID,
                    site_language: locale,
                });

                if (confirmationType === "redirect" && redirect?.url) {
                    router.push(redirect.url);
                }
            } catch (submissionError) {
                console.warn(submissionError);
                setError(messages.networkError);
            }
        },
        [router, formID, redirect, confirmationType, messages, locale],
    );

    return (
        <LocaleProvider locale={locale}>
            <BlockSection
                blockType="formBlock"
                appearance={appearance}
                spacing={
                    sectionSpacing ?? { top: spacingTop, bottom: spacingBottom }
                }
                className={cn(
                    styles.root,
                    largeText && styles.largeText,
                    isHomepageDark ? "text-paper-0" : "text-foreground",
                )}
                data-theme={isHomepageDark ? "dark" : "light"}
                id={anchorId || undefined}
            >
                <div
                    className={cn(
                        "container",
                        !showEmployee && "lg:max-w-[46rem]!",
                    )}
                >
                    {eyebrow &&
                        !hasSubmitted &&
                        (largeText ? (
                            <h2 className="mb-5 text-center text-2xl leading-tight font-bold text-balance md:text-3xl">
                                {applyTypography(eyebrow, { locale })}
                            </h2>
                        ) : (
                            <Eyebrow
                                locale={locale}
                                align="center"
                                className="mb-5"
                                tone={isHomepageDark ? "inverse" : "neutral"}
                            >
                                {eyebrow}
                            </Eyebrow>
                        ))}
                    {enableIntro && introContent && !hasSubmitted && (
                        <RichText
                            locale={locale}
                            className="mb-8 text-center [&_h1]:text-heading-xl [&_h1]:font-bold [&_h2]:text-heading-xl [&_h2]:font-bold lg:mb-12"
                            data={introContent}
                            enableGutter={false}
                        />
                    )}
                    <div
                        className={cn(
                            styles.panel,
                            "rounded-md border p-6 md:p-10 lg:p-6 [&_label]:text-eyebrow [&_label]:font-medium [&_label]:uppercase",
                            showEmployee &&
                                "grid items-start gap-8 md:gap-10 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
                        )}
                    >
                        {showEmployee && employee && (
                            <EmployeeCard
                                employee={employee}
                                inverse={isHomepageDark}
                                locale={locale}
                            />
                        )}
                        <div
                            className={cn(
                                "min-w-0",
                                showEmployee && "xl:col-start-1 xl:row-start-1",
                            )}
                        >
                            <Form {...formMethods}>
                                {showConfirmation && (
                                    <FormConfirmation
                                        confirmationMessage={
                                            confirmationMessage
                                        }
                                        locale={locale}
                                        onSendAnother={handleSendAnother}
                                        showHomeLink={!isHomepageDark}
                                    />
                                )}
                                {!hasSubmitted && (
                                    <form
                                        aria-busy={isSubmitting}
                                        id={formID}
                                        noValidate
                                        onFocusCapture={() =>
                                            void loadRecaptcha().catch(
                                                console.warn,
                                            )
                                        }
                                        onSubmit={handleSubmit(onSubmit, () =>
                                            setError(undefined),
                                        )}
                                    >
                                        <fieldset
                                            className="m-0 min-w-0 border-0 p-0"
                                            disabled={isSubmitting}
                                        >
                                            <div className="-mx-2 -mb-6 flex flex-wrap">
                                                {formFromProps.fields?.map(
                                                    (field, index) => {
                                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                        const Field: React.FC<any> =
                                                            fields?.[
                                                                field.blockType as keyof typeof fields
                                                            ];
                                                        if (Field) {
                                                            const width =
                                                                "width" in
                                                                    field &&
                                                                field.width
                                                                    ? field.width
                                                                    : 100;

                                                            return (
                                                                <div
                                                                    className="mb-6 w-full px-2 sm:w-[var(--form-field-width)]"
                                                                    key={index}
                                                                    style={
                                                                        {
                                                                            "--form-field-width": `${width}%`,
                                                                        } as React.CSSProperties
                                                                    }
                                                                >
                                                                    <Field
                                                                        form={
                                                                            formFromProps
                                                                        }
                                                                        {...field}
                                                                        {...formMethods}
                                                                        control={
                                                                            control
                                                                        }
                                                                    />
                                                                </div>
                                                            );
                                                        }
                                                        return null;
                                                    },
                                                )}
                                            </div>

                                            {error && (
                                                <Alert
                                                    className="mt-8 scroll-mb-4 px-5 py-4 outline-none text-base has-[>svg]:grid-cols-[calc(var(--spacing)*5)_1fr] [&>svg]:size-5"
                                                    ref={errorRef}
                                                    role="alert"
                                                    tabIndex={-1}
                                                    variant="destructive"
                                                >
                                                    <CircleAlert aria-hidden />
                                                    <AlertTitle className="font-semibold">
                                                        {messages.errorTitle}
                                                    </AlertTitle>
                                                    <AlertDescription className="text-foreground">
                                                        {applyTypography(
                                                            error,
                                                            { locale },
                                                        )}
                                                    </AlertDescription>
                                                </Alert>
                                            )}
                                            {showValidationSummary && (
                                                <p
                                                    className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-destructive"
                                                    data-slot="form-error-summary"
                                                >
                                                    <CircleAlert
                                                        aria-hidden
                                                        className="size-4 shrink-0"
                                                    />
                                                    {applyTypography(
                                                        messages.validationSummary,
                                                        { locale },
                                                    )}
                                                </p>
                                            )}
                                            <Button
                                                ref={submitButtonRef}
                                                className={cn(
                                                    "w-full",
                                                    error ||
                                                        showValidationSummary
                                                        ? "mt-4"
                                                        : "mt-8",
                                                )}
                                                type="submit"
                                                variant="default"
                                            >
                                                {isSubmitting ? (
                                                    <LoaderCircle
                                                        aria-hidden
                                                        className="animate-spin"
                                                    />
                                                ) : (
                                                    error && (
                                                        <RotateCw aria-hidden />
                                                    )
                                                )}
                                                {isSubmitting
                                                    ? messages.submitting
                                                    : error
                                                      ? messages.retry
                                                      : submitButtonLabel ||
                                                        messages.submit}
                                            </Button>
                                        </fieldset>
                                    </form>
                                )}
                            </Form>
                        </div>
                    </div>
                </div>
            </BlockSection>
        </LocaleProvider>
    );
};
