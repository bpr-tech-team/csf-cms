import { BlockSection } from "@/components/BlockSection";
import type { BlockSpacingProps } from "@/utilities/blockSpacing";
import { defaultLocale, type AppLocale } from "@/i18n/config";
import { applyTypography } from "@/utilities/typography";
import type { SplitContentBlock as SplitContentBlockProps } from "@/payload-types";

import { MediaAsset } from "@/components/MediaAsset";
import { SectionDivider } from "@/components/SectionDivider";
import { ContentHeading } from "@/components/ContentHeading";
import { ContentReveal } from "@/components/ContentReveal/lazy";
import { HighlightedText } from "@/components/SectionHeading";
import RichText from "@/components/RichText";
import { cn } from "@/utilities/ui";
import React from "react";

export const SplitContentBlock = ({
    sectionSpacing,
    spacingTop,
    spacingBottom,
    locale = defaultLocale,
    anchorId,
    heading,
    icon,
    intro,
    highlightedTexts,
    media,
    mediaPosition,
    richText,
    sectionHeading,
    divider,
    theme,
}: SplitContentBlockProps & BlockSpacingProps & { locale?: AppLocale }) => {
    const isDark = theme === "dark";
    const isMediaLeft = mediaPosition === "left";

    return (
        <BlockSection
            blockType="splitContent"
            theme={theme}
            spacing={
                sectionSpacing ?? { top: spacingTop, bottom: spacingBottom }
            }
            className={cn(
                "scroll-mt-24 [container-type:inline-size]",
                isDark ? "text-paper-0" : "text-ink-950",
            )}
            data-theme={isDark ? "dark" : undefined}
            id={anchorId || undefined}
        >
            <div className="container">
                {sectionHeading ? (
                    <div className="mb-12 md:mb-16">
                        <h2 className="text-4xl leading-tight font-bold tracking-normal whitespace-pre-line md:text-heading-xl">
                            <HighlightedText
                                locale={locale}
                                highlightedTexts={highlightedTexts}
                                text={sectionHeading}
                            />
                        </h2>
                        {intro ? (
                            <RichText
                                locale={locale}
                                className={cn(
                                    "mx-0 mt-6 max-w-3xl text-body-md leading-7 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0",
                                    isDark
                                        ? "text-paper-0/85 [&_a]:text-paper-0"
                                        : "text-neutral-secondary [&_a]:text-ink-950",
                                )}
                                data={intro}
                                enableGutter={false}
                            />
                        ) : null}
                        {divider !== "none" ? (
                            <SectionDivider className="mt-8" />
                        ) : null}
                    </div>
                ) : null}

                <ContentReveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-24">
                    <div
                        className={cn(
                            isMediaLeft ? "lg:order-2" : "lg:order-1",
                        )}
                    >
                        {heading.trim() ? (
                            <ContentHeading
                                icon={icon}
                                className="[--content-heading-size:var(--text-heading-lg)]"
                            >
                                {applyTypography(heading, { locale })}
                            </ContentHeading>
                        ) : null}
                        <RichText
                            locale={locale}
                            className={cn(
                                "mt-6 text-body-md leading-7 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_li]:my-2 [&_ul]:my-0",
                                isDark
                                    ? "text-paper-0/85 [&_a]:text-paper-0"
                                    : "text-neutral-secondary [&_a]:text-ink-950",
                            )}
                            data={richText}
                            contentListLabels
                            data-reveal="text"
                            enableGutter={false}
                        />
                    </div>

                    <div
                        data-reveal={
                            typeof media === "object" &&
                            media?.mimeType?.startsWith("video/")
                                ? "media"
                                : "image"
                        }
                        className={cn(
                            "relative aspect-[4/3] overflow-hidden rounded-lg border bg-paper-50 lg:aspect-square",
                            isDark
                                ? "border-border-dark bg-olive-900"
                                : "border-border-light",
                            isMediaLeft ? "lg:order-1" : "lg:order-2",
                        )}
                    >
                        <MediaAsset
                            className="absolute inset-0 size-full object-cover object-center"
                            fill
                            resource={media}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </div>
                </ContentReveal>
            </div>
        </BlockSection>
    );
};
