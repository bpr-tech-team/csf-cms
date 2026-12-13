import canUseDOM from "./canUseDOM";

export const getServerSideURL = () => {
    return (
        process.env.NEXT_PUBLIC_SERVER_URL ||
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
            : "http://localhost:3000")
    );
};

// Vercel aliases that keep serving production after a custom domain takes over
// VERCEL_PROJECT_PRODUCTION_URL.
const PRODUCTION_ALIAS_ORIGINS = [
    "https://csf-cms.vercel.app",
    "https://csf-cms-bpr-tech.vercel.app",
];

const toOrigin = (url: string | undefined) => {
    if (!url) return null;

    try {
        return new URL(url.includes("://") ? url : `https://${url}`).origin;
    } catch {
        return null;
    }
};

// Origins the admin panel is served from. Payload accepts its auth cookie
// only from these origins, which blocks cross-site requests that carry it.
export const getAdminOrigins = () => {
    const origins = [
        getServerSideURL(),
        process.env.NEXT_PUBLIC_SERVER_URL,
        process.env.VERCEL_PROJECT_PRODUCTION_URL,
        process.env.VERCEL_BRANCH_URL,
        process.env.VERCEL_URL,
        ...(process.env.VERCEL ? PRODUCTION_ALIAS_ORIGINS : []),
    ].map(toOrigin);

    return [...new Set(origins.filter((origin): origin is string => !!origin))];
};

export const getClientSideURL = () => {
    if (canUseDOM) {
        const protocol = window.location.protocol;
        const domain = window.location.hostname;
        const port = window.location.port;

        return `${protocol}//${domain}${port ? `:${port}` : ""}`;
    }

    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
        return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
    }

    return process.env.NEXT_PUBLIC_SERVER_URL || "";
};
