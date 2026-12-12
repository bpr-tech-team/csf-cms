import { getServerSideSitemap } from "next-sitemap";

import { getSitemapEntries } from "@/seo/getSitemapEntries";
import { cacheData } from "@/utilities/dataCache";

const getPagesSitemap = cacheData(
    () => getSitemapEntries("pages"),
    ["pages-sitemap"],
    {
        tags: ["pages-sitemap"],
    },
);

export async function GET() {
    const sitemap = await getPagesSitemap();

    return getServerSideSitemap(sitemap);
}
