import type { CSSProperties, ReactNode } from "react";

import { Footer } from "@/collections/Footers/Component";
import { footerPart } from "@/collections/Footers/part";
import { HeaderClient } from "@/collections/Headers/Component.client";
import { headerPart } from "@/collections/Headers/part";
import { getCachedSiteSettings } from "@/globals/SiteSettings/getCachedSiteSettings";
import { defaultLocale, type AppLocale } from "@/i18n/config";
import type {
    LayoutPart,
    LayoutPartReference,
    LayoutPartSlug,
} from "@/layoutParts/defineLayoutPart";
import { getCachedGlobal } from "@/utilities/getGlobals";

// Heroes pull up under the header and anchors offset by its height; without a
// header both must start at the top. `contents` keeps the wrapper out of layout.
const withoutHeaderStyle = { "--site-header-height": "0px" } as CSSProperties;

type PageFrameProps = {
    children: ReactNode;
    locale: AppLocale;
} & (
    | {
          /** Parts selected on the page. */
          header: LayoutPartReference<"headers">;
          footer: LayoutPartReference<"footers">;
          system?: never;
      }
    | {
          /** Routes not backed by a page (post list, 404, customer zone) use
           * the parts selected in Site settings. */
          system: true;
          header?: never;
          footer?: never;
      }
);

const loadPart = <TSlug extends LayoutPartSlug>(
    part: LayoutPart<TSlug>,
    reference: LayoutPartReference<TSlug>,
    locale: AppLocale,
) => {
    const id = part.relationId(reference);
    return id === null ? null : part.getCached(id, locale);
};

/**
 * Renders a route between its header and footer. A missing or deleted part is
 * left out; without a header the content is laid out as if it had zero height.
 */
export async function PageFrame(props: PageFrameProps) {
    const { children, locale } = props;
    const references = props.system
        ? await getCachedSiteSettings().then((settings) => ({
              header: settings[headerPart.systemSettingField],
              footer: settings[footerPart.systemSettingField],
          }))
        : { header: props.header, footer: props.footer };

    const footerLoad = loadPart(footerPart, references.footer, locale);
    const [header, footer, contacts] = await Promise.all([
        loadPart(headerPart, references.header, locale),
        footerLoad,
        // Same cache entry as the layout's structured data; only a footer
        // shows the contacts.
        footerLoad &&
            getCachedGlobal(
                "contact-details",
                1,
                defaultLocale,
                "head-office-v1",
            )(),
    ]);

    const content = (
        <>
            {children}
            {footer && contacts && (
                <Footer contacts={contacts} data={footer} locale={locale} />
            )}
        </>
    );

    if (!header) {
        return (
            <div className="contents" style={withoutHeaderStyle}>
                {content}
            </div>
        );
    }

    return (
        <>
            <HeaderClient data={header} locale={locale} />
            {content}
        </>
    );
}
