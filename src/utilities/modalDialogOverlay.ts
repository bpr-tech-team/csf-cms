/**
 * An open modal `<dialog>` sits in the browser's top layer: it covers every
 * z-index of the page, and the rest of the page becomes inert. Overlays that
 * must stay visible above it, such as the site cursor, are moved into the
 * topmost open modal dialog, and back to `<body>` once no modal dialog is
 * open.
 *
 * Returns a function that stops following the dialogs.
 */
export function keepAboveModalDialogs(overlay: HTMLElement): () => void {
    const place = () => {
        const dialogs = Array.from(
            document.querySelectorAll("dialog[open]"),
        ).filter((dialog) => dialog.matches(":modal"));
        const host = dialogs.at(-1) ?? document.body;
        if (overlay.parentElement !== host) host.append(overlay);
    };
    place();
    // Covers both a dialog that closes and one that React removes while open:
    // the overlay leaves the page with it and is put back here.
    const observer = new MutationObserver(place);
    observer.observe(document.body, {
        subtree: true,
        childList: true,
        attributeFilter: ["open"],
    });
    return () => observer.disconnect();
}
