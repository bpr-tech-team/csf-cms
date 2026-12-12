import { getServerSideSitemap } from "next-sitemap";

import { getSitemapEntries } from "@/seo/getSitemapEntries";
import { cacheData } from "@/utilities/dataCache";

const getPostsSitemap = cacheData(
    () => getSitemapEntries("posts"),
    ["posts-sitemap"],
    {
        tags: ["posts-sitemap"],
    },
);

export async function GET() {
    const sitemap = await getPostsSitemap();

    return getServerSideSitemap(sitemap);
}
