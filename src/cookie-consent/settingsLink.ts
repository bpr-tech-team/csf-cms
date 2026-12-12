/**
 * A link to this anchor opens the cookie settings. Editors put it on the cookie
 * policy page as a text link or a button; it is the same in all languages.
 */
export const COOKIE_SETTINGS_HASH = "#nastaveni-cookies";

/** Lets clicks that open a new tab or window through: settings open there. */
export const isCookieSettingsClick = (event: MouseEvent) => {
    if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
    ) {
        return false;
    }
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    return (
        link?.hash === COOKIE_SETTINGS_HASH &&
        link.origin === window.location.origin
    );
};
