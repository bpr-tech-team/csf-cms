"use client";
import RichText from "@/components/RichText";
import { Button } from "@/components/ui/button";
import { type AppLocale, withLocalePrefix } from "@/i18n/config";
import { frontendMessages } from "@/i18n/frontend";
import type { Form as FormType } from "@/payload-types";
import { applyTypography } from "@/utilities/typography";
import { Check } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useId, useRef } from "react";

type FormConfirmationProps = {
    confirmationMessage?: FormType["confirmationMessage"];
    locale: AppLocale;
    onSendAnother: () => void;
    showHomeLink: boolean;
};

const hasRichTextContent = (
    data: FormType["confirmationMessage"],
): data is NonNullable<FormType["confirmationMessage"]> =>
    Boolean(data?.root?.children?.length);

export const FormConfirmation: React.FC<FormConfirmationProps> = ({
    confirmationMessage,
    locale,
    onSendAnother,
    showHomeLink,
}) => {
    const messages = frontendMessages[locale].form;
    const headingId = useId();
    const headingRef = useRef<HTMLHeadingElement>(null);
    const sectionRef = useRef<HTMLElement>(null);

    // The form is replaced in place, so move focus and the viewport to the
    // confirmation; otherwise it can end up above the fold, unannounced.
    // The scroll margin also clears the form panel's padding (p-6 md:p-10
    // lg:p-6), so the fixed header does not cover the panel's top edge.
    useEffect(() => {
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        headingRef.current?.focus({ preventScroll: true });
        sectionRef.current?.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "nearest",
        });
    }, []);

    return (
        <section
            aria-labelledby={headingId}
            className="flex scroll-mt-[calc(var(--site-header-height)+2.5rem)] flex-col md:scroll-mt-[calc(var(--site-header-height)+3.5rem)] lg:scroll-mt-[calc(var(--site-header-height)+2.5rem)] items-center gap-5 py-6 text-center md:py-10"
            data-slot="form-confirmation"
            ref={sectionRef}
        >
            <span
                aria-hidden
                className="flex size-18 items-center justify-center rounded-pill bg-primary text-primary-foreground"
            >
                <Check className="size-9" strokeWidth={2.4} />
            </span>
            <h2
                className="text-2xl leading-tight font-bold text-balance focus:outline-none md:text-3xl"
                id={headingId}
                ref={headingRef}
                tabIndex={-1}
            >
                {applyTypography(messages.successTitle, { locale })}
            </h2>
            <div className="max-w-prose text-base leading-relaxed text-muted-foreground">
                {hasRichTextContent(confirmationMessage) ? (
                    <RichText
                        data={confirmationMessage}
                        enableGutter={false}
                        locale={locale}
                    />
                ) : (
                    <p>
                        {applyTypography(messages.successDescription, {
                            locale,
                        })}
                    </p>
                )}
            </div>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
                {showHomeLink && (
                    <Button asChild>
                        <Link href={withLocalePrefix("/", locale)}>
                            {messages.backHome}
                        </Link>
                    </Button>
                )}
                <Button onClick={onSendAnother} type="button" variant="outline">
                    {messages.sendAnother}
                </Button>
            </div>
        </section>
    );
};
