/**
 * Whether any part of the element is inside the viewport right now.
 *
 * Entrance animations call this when they start on the client. Server-rendered
 * content that is already on screen has been seen, so hiding it to play an
 * entrance animation would make it flicker.
 */
export const isInViewport = (element: Element) => {
    const { bottom, height, top, width } = element.getBoundingClientRect();
    if (width === 0 && height === 0) return false;
    return bottom > 0 && top < window.innerHeight;
};
