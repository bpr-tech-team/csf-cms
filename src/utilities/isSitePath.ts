const siteOrigin = new URL("https://site.invalid");

/**
 * Accepts only a path on this site. Rejects protocol-relative ("//host")
 * and backslash ("/\host") forms that browsers treat as another origin.
 */
export const isSitePath = (path: string) => {
    if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\"))
        return false;
    try {
        return new URL(path, siteOrigin).origin === siteOrigin.origin;
    } catch {
        return false;
    }
};
