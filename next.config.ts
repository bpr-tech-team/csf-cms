import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(__filename);
import { redirects } from "./redirects";

const vercelHost =
    process.env.VERCEL_ENV === "preview"
        ? process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL
        : process.env.VERCEL_PROJECT_PRODUCTION_URL;

const NEXT_PUBLIC_SERVER_URL =
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (vercelHost
        ? `https://${vercelHost}`
        : process.env.__NEXT_PRIVATE_ORIGIN || "http://localhost:3000");

// Match the Blob adapter's public origin when local development only has a token.
const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.match(
    /^vercel_blob_rw_([a-z\d]+)_[a-z\d]+$/i,
)?.[1]?.toLowerCase();
const blobPublicUrl =
    process.env.BLOB_PUBLIC_URL ||
    (blobStoreId
        ? `https://${blobStoreId}.public.blob.vercel-storage.com`
        : undefined);

const nextConfig: NextConfig = {
    env: { NEXT_PUBLIC_SERVER_URL },
    // Temporarily required on Windows until Next.js fixes Turbopack Sass resolution.
    // See: https://github.com/vercel/next.js/issues/86431
    sassOptions: {
        loadPaths: ["./node_modules/@payloadcms/ui/dist/scss/"],
    },
    images: {
        // AVIF first for browsers that accept it, WebP otherwise. Each format is
        // cached separately; the first AVIF request takes longer to encode.
        formats: ["image/avif", "image/webp"],
        localPatterns: [
            {
                pathname: "/api/media/file/**",
            },
            {
                pathname: "/media/block/**",
            },
        ],
        qualities: [65, 75, 100],
        remotePatterns: [
            ...(blobPublicUrl
                ? [
                      {
                          protocol: "https" as const,
                          hostname: new URL(blobPublicUrl).hostname,
                          port: "",
                          pathname: "/**",
                      },
                  ]
                : []),
            ...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map(
                (item) => {
                    const url = new URL(item);

                    return {
                        hostname: url.hostname,
                        protocol: url.protocol.replace(":", "") as
                            "http" | "https",
                    };
                },
            ),
        ],
    },
    webpack: (webpackConfig) => {
        webpackConfig.resolve.extensionAlias = {
            ".cjs": [".cts", ".cjs"],
            ".js": [".ts", ".tsx", ".js", ".jsx"],
            ".mjs": [".mts", ".mjs"],
        };

        return webpackConfig;
    },
    // Also drops the X-Powered-By header that withPayload adds.
    poweredByHeader: false,
    // SAMEORIGIN rather than DENY: Payload live preview frames the site from the admin on the same origin.
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    {
                        key: "Referrer-Policy",
                        value: "strict-origin-when-cross-origin",
                    },
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    {
                        key: "Content-Security-Policy",
                        value: "frame-ancestors 'self'",
                    },
                ],
            },
            {
                // Config headers override the route's own CSP, so keep the SVG sandbox here.
                source: "/api/content-icons/:path*",
                headers: [
                    {
                        key: "Content-Security-Policy",
                        value: "default-src 'none'; sandbox; frame-ancestors 'self'",
                    },
                ],
            },
        ];
    },
    reactStrictMode: true,
    redirects,
    turbopack: {
        root: path.resolve(dirname),
    },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
