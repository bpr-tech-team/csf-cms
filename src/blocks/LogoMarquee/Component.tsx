import { BlockSection } from "@/components/BlockSection";
import type { BlockSpacingProps } from "@/utilities/blockSpacing";
import { defaultLocale, type AppLocale } from "@/i18n/config";
import type { CSSProperties } from "react";
import type { LogoMarqueeBlock as LogoMarqueeBlockProps } from "@/payload-types";

import { MediaAsset } from "@/components/MediaAsset";
import { Eyebrow } from "@/components/Eyebrow";
import { cn } from "@/utilities/ui";
import React from "react";

import styles from "./styles.module.css";

type LogoItem = LogoMarqueeBlockProps["items"][number];

// One logo takes at most 256px (176px slot + 80px gap), so 12 logos cover a
// 3000px+ wide screen. Shorter lists are repeated inside each group so the
// strip never ends inside the viewport.
const MIN_LOGOS_PER_GROUP = 12;

export const getLogoRepeats = (itemCount: number) =>
    itemCount > 0 ? Math.ceil(MIN_LOGOS_PER_GROUP / itemCount) : 1;

export const LogoMarqueeBlock = ({
    sectionSpacing,
    spacingTop,
    spacingBottom,
    locale = defaultLocale,
    duration,
    eyebrow,
    items,
    pauseOnHover,
    staticRow,
}: LogoMarqueeBlockProps & BlockSpacingProps & { locale?: AppLocale }) => {
    const repeats = getLogoRepeats(items.length);
    // `duration` is one pass over the editor's list; keep that speed.
    const animationStyle = {
        "--homepage-marquee-duration": `${(duration ?? 40) * repeats}s`,
    } as CSSProperties;

    return (
        <BlockSection
            blockType="logoMarquee"
            spacing={
                sectionSpacing ?? { top: spacingTop, bottom: spacingBottom }
            }
            aria-label={eyebrow}
            className="overflow-hidden border-b border-brand-500 text-paper-0"
            data-theme="dark"
        >
            <Eyebrow
                locale={locale}
                align="center"
                className="mb-9"
                tone="brand"
            >
                {eyebrow}
            </Eyebrow>
            {staticRow ? (
                <div
                    className={cn(
                        styles.staticRow,
                        "container flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-20",
                    )}
                >
                    <LogoItems items={items} />
                </div>
            ) : (
                <div className="relative overflow-hidden">
                    <div
                        className={cn(
                            styles.marquee,
                            "flex w-max items-center",
                            pauseOnHover &&
                                "hover:[animation-play-state:paused]",
                        )}
                        style={animationStyle}
                    >
                        <LogoGroup items={items} repeats={repeats} />
                        <LogoGroup ariaHidden items={items} repeats={repeats} />
                    </div>
                </div>
            )}
        </BlockSection>
    );
};

const LogoGroup = ({
    ariaHidden = false,
    items,
    repeats,
}: {
    ariaHidden?: boolean;
    items: LogoItem[];
    repeats: number;
}) => (
    <div
        aria-hidden={ariaHidden || undefined}
        className={cn(
            styles.logoGroup,
            "flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20",
        )}
    >
        {Array.from({ length: repeats }, (_, repeat) => (
            <LogoItems
                // Only the first list is announced and linked.
                copy={ariaHidden || repeat > 0}
                items={items}
                key={repeat}
            />
        ))}
    </div>
);

const LogoItems = ({
    copy = false,
    items,
}: {
    copy?: boolean;
    items: LogoItem[];
}) =>
    items.map((item, index) => {
        const logo = (
            <MediaAsset
                alt={copy ? "" : item.name}
                className="h-10 w-32 object-contain md:w-40"
                resource={item.logo}
                sizes="(min-width: 768px) 160px, 128px"
            />
        );

        return item.url && !copy ? (
            <a
                aria-label={item.name}
                className="flex h-12 w-40 items-center justify-center opacity-90 transition-opacity hover:opacity-100 md:w-44"
                href={item.url}
                key={item.id ?? index}
                rel="noopener noreferrer"
                target="_blank"
            >
                {logo}
            </a>
        ) : (
            <span
                aria-hidden={copy || undefined}
                className="flex h-12 w-40 items-center justify-center opacity-90 md:w-44"
                data-logo-copy={copy || undefined}
                key={item.id ?? index}
            >
                {logo}
            </span>
        );
    });
