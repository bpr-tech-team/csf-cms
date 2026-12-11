const youtubeHosts = [
    "www.youtube.com",
    "youtube.com",
    "www.youtube-nocookie.com",
];

/**
 * Returns the host of an absolute HTTPS address. The slashes are required:
 * browsers resolve "https:host/path" against the current site.
 */
export const embedHost = (src: string): string | undefined => {
    const url = src.trim();
    if (!/^https:\/\//i.test(url) || !URL.canParse(url)) return;
    return new URL(url).hostname;
};

export const isYouTubeHost = (host?: string): boolean =>
    host !== undefined && youtubeHosts.includes(host);
