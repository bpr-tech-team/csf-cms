import config from "@payload-config";
import { getPayload } from "payload";
import { defaultLocale, type AppLocale } from "@/i18n/config";
import { getPagePath, type PageType } from "./getPagePath";

export type PageRoute = {
    pageType: PageType;
    slug: Partial<Record<AppLocale, string | null>>;
};

/**
 * Canonical path of a published page, resolved like `findPageBySlug`: the
 * page's own slug in `locale` first, then the default-locale slug, which
 * links to the localized slug (or the default one when there is none).
 */
export function resolvePagePath(
    routes: readonly PageRoute[],
    {
        locale,
        slug,
        pageTypes,
    }: { locale: AppLocale; slug: string; pageTypes: PageType[] },
): string | null {
    const candidates = routes.filter((route) =>
        pageTypes.includes(route.pageType),
    );
    const direct = candidates.find((route) => route.slug[locale] === slug);
    if (direct) return getPagePath({ ...direct, slug }, locale);
    if (locale === defaultLocale) return null;

    const fallback = candidates.find(
        (route) => route.slug[defaultLocale] === slug,
    );
    if (!fallback) return null;
    return getPagePath(
        {
            pageType: fallback.pageType,
            slug: fallback.slug[locale] || fallback.slug[defaultLocale],
        },
        locale,
    );
}

/**
 * Proxy runs before the ISR cache on every page request, so it reads this
 * small table instead of querying the database each time. Within one instance
 * it is refreshed at most once per TTL; a stale table is served meanwhile.
 * Staleness only delays new alias redirects: canonical URLs still render.
 */
export const PAGE_ROUTES_TTL_MS = 60_000;
/** After a failed refresh the stale table is kept this long before the next try. */
export const PAGE_ROUTES_RETRY_MS = 5_000;
// Pooled connections can be dead after the instance sat idle. The pool drops a
// connection when a query fails on it, so the next attempt uses another one.
const LOAD_ATTEMPTS = 3;

let cached: { routes: PageRoute[]; loadedAt: number } | undefined;
let loading: Promise<PageRoute[]> | undefined;

async function queryPageRoutes(): Promise<PageRoute[]> {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
        collection: "pages",
        depth: 0,
        draft: false,
        locale: "all",
        overrideAccess: false,
        pagination: false,
        select: { slug: true, pageType: true },
    });

    return docs.map(({ pageType, slug }) => ({
        pageType: pageType ?? "standard",
        // With locale "all" a localized field holds a value per locale.
        slug:
            typeof slug === "string"
                ? { [defaultLocale]: slug }
                : ((slug as PageRoute["slug"] | null) ?? {}),
    }));
}

async function loadPageRoutes(): Promise<PageRoute[]> {
    for (let attempt = 1; ; attempt++) {
        try {
            return await queryPageRoutes();
        } catch (error) {
            if (attempt === LOAD_ATTEMPTS) throw error;
        }
    }
}

/**
 * `keepAlive` receives the refresh that continues after a stale table has been
 * returned. Proxy passes `event.waitUntil`: without it the platform may
 * suspend the instance once the response is sent, and the unfinished query
 * fails when the instance resumes on a closed connection.
 */
export async function getPageRoutes(
    keepAlive?: (work: Promise<unknown>) => void,
): Promise<PageRoute[]> {
    const expired =
        !cached || Date.now() - cached.loadedAt >= PAGE_ROUTES_TTL_MS;
    if (expired && !loading) {
        const request: Promise<PageRoute[]> = loadPageRoutes()
            .then((routes) => {
                cached = { routes, loadedAt: Date.now() };
                return routes;
            })
            .catch((error: unknown) => {
                console.error("Page routes could not be loaded.", error);
                // Keep serving the stale table and wait before the next try.
                if (cached)
                    cached.loadedAt =
                        Date.now() - PAGE_ROUTES_TTL_MS + PAGE_ROUTES_RETRY_MS;
                throw error;
            })
            .finally(() => {
                if (loading === request) loading = undefined;
            });
        loading = request;
        // The stale table is returned below; the failure is already logged.
        const settled = request.then(
            () => undefined,
            () => undefined,
        );
        if (cached) keepAlive?.(settled);
    }

    return cached ? cached.routes : loading!;
}

/** Test helper: forget the table of this instance. */
export function resetPageRoutesCache() {
    cached = undefined;
    loading = undefined;
}
