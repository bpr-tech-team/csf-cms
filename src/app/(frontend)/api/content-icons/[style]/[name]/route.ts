import { fontAwesomeSVG } from "@/utilities/fontAwesome.server";

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ style: string; name: string }> },
) {
    const { style, name } = await params;
    const svg = fontAwesomeSVG(`${style}/${name}`);
    if (!svg) return new Response("Not found", { status: 404 });
    return new Response(svg, {
        headers: {
            "Content-Type": "image/svg+xml; charset=utf-8",
            // Icons change only with a deployment, which starts with an empty
            // CDN cache, so the CDN may keep them longer than browsers.
            "Cache-Control": "public, max-age=86400, s-maxage=31536000",
            "X-Content-Type-Options": "nosniff",
            "Content-Security-Policy": "default-src 'none'; sandbox",
        },
    });
}
