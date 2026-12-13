// Smooth scrolling starts only after the page has loaded. The browser restores
// a saved scroll position, or jumps to the URL anchor, during the load; with
// smooth scrolling already on, that restoration is animated from the top and
// content passes through the viewport after scripts have checked what is visible.
const smoothScrollScript = `
(function () {
    var enable = function () {
        requestAnimationFrame(function () {
            document.documentElement.setAttribute('data-smooth-scroll', '');
        });
    };
    if (document.readyState === 'complete') enable();
    else window.addEventListener('load', enable, { once: true });
})();
`;

export const InitSmoothScroll = () => (
    <script
        dangerouslySetInnerHTML={{ __html: smoothScrollScript }}
        id="smooth-scroll-script"
    />
);
