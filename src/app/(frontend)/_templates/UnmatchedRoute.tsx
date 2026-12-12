import { PayloadRedirects } from "@/components/PayloadRedirects";
import type { AppLocale } from "@/i18n/config";
import { withLocalePrefix } from "@/i18n/config";

export type UnmatchedRouteParams = Promise<{ path: string[] }>;

/**
 * Catch-all for URLs no other route matches, e.g. `/en/sluzby/x` or deeper
 * paths. Without it Next.js has no root layout to render them in (the app has
 * one per locale) and serves its bare built-in 404. Here a redirect from the
 * CMS still applies; otherwise the locale's own `not-found` page is shown.
 */
export async function UnmatchedRoute({
    locale,
    params,
}: {
    locale: AppLocale;
    params: UnmatchedRouteParams;
}) {
    const { path } = await params;
    // Next.js already decodes route params; encode once like other routes.
    const url = withLocalePrefix(
        `/${path.map(encodeURIComponent).join("/")}`,
        locale,
    );

    return <PayloadRedirects locale={locale} url={url} />;
}
