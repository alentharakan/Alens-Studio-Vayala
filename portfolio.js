// Full-size photo preview. Normal image links also work without JavaScript.
const dialog = document.querySelector('.photo-dialog');
const preview = dialog?.querySelector('img');
if (dialog && preview && typeof dialog.showModal === 'function') {
    let lastPhoto;
    document.querySelectorAll('.photo-link').forEach(link => {
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            lastPhoto = link;
            preview.src = link.href;
            preview.alt = link.querySelector('img')?.alt || 'Gallery photo';
            dialog.showModal();
        });
    });
    dialog.querySelector('.photo-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
        preview.removeAttribute('src');
        lastPhoto?.focus();
    });
}

// Lightweight, progressive scroll animation for photo galleries only.
(() => {
    if (!('IntersectionObserver' in window) || !window.matchMedia) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    const targets = [];
    document.querySelectorAll('.portfolio-section').forEach(section => {
        const photos = section.querySelectorAll('.work-grid > figure.work-card');
        if (!photos.length) return;
        const heading = section.querySelector('.portfolio-section-heading');
        if (heading) targets.push(heading);
        targets.push(...photos);
    });
    if (!targets.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) reveal(entry.target, true);
        });
    }, { threshold: 0.04 });

    function reveal(element, animate) {
        observer.unobserve(element);
        element.classList.remove('gallery-reveal-pending');
        if (!animate || motion.matches) return;
        element.classList.add('gallery-reveal-visible');
        element.addEventListener('animationend', () => {
            element.classList.remove('gallery-reveal-visible');
        }, { once: true });
    }

    targets.forEach(element => {
        // Do not hide anything already visible when the page first opens.
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.classList.add('gallery-reveal-pending');
        observer.observe(element);
        // Reveal immediately when someone navigates here with the keyboard.
        element.addEventListener('focusin', () => {
            reveal(element, false);
            element.classList.remove('gallery-reveal-visible');
        }, { once: true });
    });

    motion.addEventListener?.('change', event => {
        if (!event.matches) return;
        observer.disconnect();
        targets.forEach(element => {
            element.classList.remove('gallery-reveal-pending', 'gallery-reveal-visible');
        });
    });
})();
