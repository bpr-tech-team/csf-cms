import configPromise from "@payload-config";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";

import type { AppLocale } from "@/i18n/config";
import type { CookieConsent } from "@/payload-types";
import { getLinkHref } from "@/utilities/getLinkHref";
import { resolveConsentContent } from "./content";

const COOKIE_CONSENT_CACHE_TAG = "global_cookie-consent";

const pageHref = (page: CookieConsent["privacyPage"], locale: AppLocale) =>
    page && typeof page === "object"
        ? getLinkHref(
              {
                  type: "reference",
                  reference: { relationTo: "pages", value: page },
              },
              locale,
          )
        : null;

export const getConsentContent = (locale: AppLocale) =>
    unstable_cache(
        async () => {
            const payload = await getPayload({ config: configPromise });
            const query = {
                slug: "cookie-consent",
                depth: 1,
                locale,
                overrideAccess: false,
            } as const;
            const [texts, { privacyPage, cookiePolicyPage }] =
                await Promise.all([
                    // A missing translation must use the default text of its
                    // own language, not the Czech one.
                    payload.findGlobal({ ...query, fallbackLocale: false }),
                    // Links, as everywhere on the site, may lead to a page that
                    // exists only in Czech.
                    payload.findGlobal(query),
                ]);

            return resolveConsentContent(texts, locale, {
                privacy: pageHref(privacyPage, locale),
                cookiePolicy: pageHref(cookiePolicyPage, locale),
            });
        },
        ["cookie-consent", locale],
        { tags: [COOKIE_CONSENT_CACHE_TAG] },
    )();
