// Runs while HTML is parsed, independently of React hydration. The observer also
// handles images inserted/replaced by client navigation and live preview.
export const heroRevealScript = `
(function () {
    var selector = 'img[data-hero-image]';
    var watched = new WeakMap();

    function watch(image) {
        var section = image.closest('[data-hero-reveal]');
        if (!section) return;

        var source = image.getAttribute('src') + '|' + image.getAttribute('srcset');
        var previous = watched.get(image);
        if (previous && previous.source === source) return;
        if (previous) previous.cancel();

        var settled = false;
        var decoding = false;
        var timer;
        var state = { source: source, cancel: cancel };
        watched.set(image, state);
        section.setAttribute('data-hero-reveal', 'pending');

        function cancel() {
            settled = true;
            clearTimeout(timer);
            image.removeEventListener('load', loaded);
            image.removeEventListener('error', failed);
            document.removeEventListener('visibilitychange', visibilityChanged);
        }

        function finish(status) {
            if (settled || watched.get(image) !== state) return;
            cancel();
            section.setAttribute('data-hero-reveal', status);
        }

        function failed() {
            finish('error');
        }

        function ready() {
            finish('ready');
        }

        function loaded() {
            if (settled || decoding) return;
            if (!image.naturalWidth) return failed();
            // A hidden document may postpone decode() until it is shown,
            // and nobody sees the reveal yet, so do not wait for it.
            if (document.hidden || typeof image.decode !== 'function') return ready();
            decoding = true;
            image.decode().then(ready, failed);
        }

        // A stalled photo must not leave the hero text inaccessible: show the
        // text, keep the photo hidden and fade it in once it is ready.
        function timedOut() {
            if (settled || watched.get(image) !== state) return;
            section.setAttribute('data-hero-reveal', 'timeout');
        }

        // Count the delay only while the page is visible.
        function arm() {
            clearTimeout(timer);
            if (settled || document.hidden) return;
            if (section.getAttribute('data-hero-reveal') !== 'pending') return;
            timer = setTimeout(timedOut, 8000);
        }

        function visibilityChanged() {
            if (document.hidden) clearTimeout(timer);
            else arm();
        }

        image.addEventListener('load', loaded);
        image.addEventListener('error', failed);
        document.addEventListener('visibilitychange', visibilityChanged);
        arm();
        if (image.complete) loaded();
    }

    function scan(node) {
        if (node.nodeType !== 1) return;
        if (node.matches(selector)) watch(node);
        node.querySelectorAll(selector).forEach(watch);
    }

    var observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
            if (record.type === 'attributes') {
                if (record.target.matches(selector)) watch(record.target);
            } else {
                record.addedNodes.forEach(scan);
            }
        });
    });
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src', 'srcset']
    });
    document.querySelectorAll(selector).forEach(watch);
    document.documentElement.setAttribute('data-hero-reveal-enabled', '');
})();
`;

export const InitHeroReveal = () => (
    <script
        dangerouslySetInnerHTML={{ __html: heroRevealScript }}
        id="hero-reveal-script"
    />
);
