import { defaultLocale, type AppLocale } from "@/i18n/config";
import { getCachedSiteSettings } from "@/globals/SiteSettings/getCachedSiteSettings";
import { getCachedGlobal } from "@/utilities/getGlobals";
import { Footer } from "./Component";
import {
    getCachedFooter,
    getFooterId,
    type FooterReference,
} from "./getCachedFooter";

/** Renders the selected footer; a page without one has no footer. */
export async function PageFooter({
    footer,
    locale,
}: {
    footer: FooterReference;
    locale: AppLocale;
}) {
    const id = getFooterId(footer);
    if (id === null) return null;

    const [data, contacts] = await Promise.all([
        getCachedFooter(id, locale),
        // Same cache entry as the layout's structured data.
        getCachedGlobal(
            "contact-details",
            1,
            defaultLocale,
            "head-office-v1",
        )(),
    ]);
    if (!data) return null;

    return <Footer contacts={contacts} data={data} locale={locale} />;
}

/** Footer for routes not backed by a page: post list, 404, customer zone. */
export async function SystemFooter({ locale }: { locale: AppLocale }) {
    const settings = await getCachedSiteSettings();

    return <PageFooter footer={settings.systemFooter} locale={locale} />;
}
