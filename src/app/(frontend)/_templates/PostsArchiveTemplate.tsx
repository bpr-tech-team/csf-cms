import { applyTypography } from "@/utilities/typography";
import type { Metadata } from "next/types";

import { CollectionArchive } from "@/components/CollectionArchive";
import { PageRange } from "@/components/PageRange";
import { Pagination } from "@/components/Pagination";
import { PageFrame } from "@/components/PageFrame";
import type { AppLocale } from "@/i18n/config";
import { defaultLocale, withLocalePrefix } from "@/i18n/config";
import { frontendMessages } from "@/i18n/frontend";
import { postCardSelect } from "@/utilities/postCards";
import { generateMeta } from "@/utilities/generateMeta";
import configPromise from "@payload-config";
import { getPayload } from "payload";
import { notFound } from "next/navigation";
import React from "react";

const postsPerPage = 12;

export async function PostsArchiveTemplate({
    locale,
    pageNumber = 1,
}: {
    locale: AppLocale;
    pageNumber?: number;
}) {
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        notFound();
    }

    const payload = await getPayload({ config: configPromise });
    const messages = frontendMessages[locale];

    const posts = await payload.find({
        collection: "pages",
        where: { pageType: { equals: "post" } },
        depth: 1,
        fallbackLocale: locale === defaultLocale ? false : defaultLocale,
        limit: postsPerPage,
        locale,
        overrideAccess: false,
        page: pageNumber,
        select: postCardSelect,
    });

    // Page numbers past the last page would render an empty archive with 200
    // and add an ISR entry for every guessed URL. Page 1 stays even when empty.
    if (pageNumber > 1 && pageNumber > posts.totalPages) {
        notFound();
    }

    return (
        <PageFrame locale={locale} system>
            <div className="pt-24 pb-24">
                <div className="container mb-16">
                    <div className="prose dark:prose-invert max-w-none">
                        <h1>
                            {applyTypography(messages.postsTitle, { locale })}
                        </h1>
                    </div>
                </div>

                <div className="container mb-8">
                    <PageRange
                        currentPage={posts.page}
                        limit={postsPerPage}
                        locale={locale}
                        totalDocs={posts.totalDocs}
                    />
                </div>

                <CollectionArchive
                    locale={locale}
                    posts={posts.docs}
                    priority
                />

                <div className="container">
                    {posts.totalPages > 1 && posts.page && (
                        <Pagination
                            locale={locale}
                            page={posts.page}
                            totalPages={posts.totalPages}
                        />
                    )}
                </div>
            </div>
        </PageFrame>
    );
}

export async function generatePostsArchiveMetadata({
    locale,
    pageNumber,
}: {
    locale: AppLocale;
    pageNumber?: string;
}): Promise<Metadata> {
    const messages = frontendMessages[locale];
    const path = pageNumber ? `/posts/page/${pageNumber}` : "/posts";
    const title = pageNumber
        ? `${messages.postsTitle} – ${messages.page} ${pageNumber}`
        : messages.postsTitle;

    return {
        ...(await generateMeta({
            doc: { title, meta: { description: messages.postsDescription } },
            locale,
            path: withLocalePrefix(path, locale),
        })),
        robots: pageNumber
            ? {
                  follow: true,
                  index: false,
              }
            : undefined,
    };
}

export async function generatePostsPageStaticParams(locale: AppLocale) {
    const payload = await getPayload({ config: configPromise });
    const { totalDocs } = await payload.count({
        collection: "pages",
        where: { pageType: { equals: "post" } },
        locale,
        overrideAccess: false,
    });

    const totalPages = Math.ceil(totalDocs / postsPerPage);
    const pages: { pageNumber: string }[] = [];

    for (let i = 1; i <= totalPages; i++) {
        pages.push({ pageNumber: String(i) });
    }

    return pages;
}
