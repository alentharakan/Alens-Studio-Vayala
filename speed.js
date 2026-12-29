// Prepare only lightweight HTML pages, never photos or videos.
(() => {
    const allowed = new Set(['index.html', 'photography.html', 'videography.html', 'events.html']);
    const connection = navigator.connection;
    const prepared = new Set();
    const current = new URL(location.href);
    const pageName = url => url.pathname.split('/').pop() || 'index.html';
    function canPrefetch() {
        return !connection?.saveData &&
            (!connection?.effectiveType || connection.effectiveType === '4g') &&
            !document.hidden;
    }
    function prepare(link) {
        if (!canPrefetch()) return;
        const url = new URL(link.href, location.href);
        const name = pageName(url);
        if (url.origin !== current.origin || !allowed.has(name) ||
            new URL('.', url).href !== new URL('.', current).href ||
            name === pageName(current) || link.target === '_blank') return;
        url.hash = '';
        if (prepared.has(url.href)) return;
        const hint = document.createElement('link');
        hint.rel = 'prefetch';
        hint.as = 'document';
        hint.href = url.href;
        prepared.add(url.href);
        document.head.appendChild(hint);
    }
    // Prioritize links that a visitor is about to open.
    for (const eventName of ['pointerover', 'focusin', 'touchstart']) {
        document.addEventListener(eventName, event => {
            const link = event.target.closest?.('a[href]');
            if (link) prepare(link);
        }, {passive: true});
    }
    // On a good connection, let the browser fetch the other small pages at idle priority.
    function warmPages() {
        if (!canPrefetch() || !connection || !('requestIdleCallback' in window)) return;
        window.requestIdleCallback(() => {
            if (!canPrefetch()) return;
            document.querySelectorAll('a.service-box[href], .portfolio-tabs a[href], .portfolio-back[href]').forEach(prepare);
        });
    }
    if (document.readyState === 'complete') warmPages();
    else window.addEventListener('load', warmPages, {once: true});
})();

// Back to top: one small, shared control for all four pages.
(() => {
    const whatsapp = document.querySelector('.floating-whatsapp');
    if (!whatsapp || document.querySelector('.back-to-top')) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'back-to-top';
    button.hidden = true;
    button.setAttribute('aria-label', 'Back to top');
    button.title = 'Back to top';
    button.textContent = '↑';
    whatsapp.before(button);

    function updateVisibility() {
        const hidden = window.scrollY <= 250;
        if (button.hidden !== hidden) button.hidden = hidden;
    }
    button.addEventListener('click', event => {
        // Keep keyboard focus useful when the button disappears.
        if (event.detail === 0) {
            const firstHeaderLink = document.querySelector('header a[href]');
            firstHeaderLink?.focus({ preventScroll: true });
        }
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
    });
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('pageshow', updateVisibility);
    updateVisibility();
})();
