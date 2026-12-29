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

// Arrange photo galleries into alternating large/small collage groups.
// Keep the original figures, image URLs, alt text, order, and lightbox links.
(() => {
    const gap = 10;
    function ratio(figure) {
        const image = figure.querySelector('img');
        const w = Number(image?.getAttribute('width'));
        const h = Number(image?.getAttribute('height'));
        return Number.isFinite(w / h) && w > 0 && h > 0 ? w / h : 1.5;
    }
    function columns(left, right) {
        return 'minmax(0, ' + left.toFixed(5) + 'fr) minmax(0, ' + right.toFixed(5) + 'fr)';
    }
    document.querySelectorAll('.work-grid.editorial-gallery').forEach(grid => {
        if (grid.classList.contains('collage-ready')) return;
        const cards = Array.from(grid.children).filter(el => el.matches('figure.work-card'));
        if (!cards.length) return;
        const groupFragment = document.createDocumentFragment();
        for (let i = 0; i < cards.length; i += 3) {
            const group = document.createElement('div');
            group.className = 'gallery-collage-group';
            const items = cards.slice(i, i + 3);
            if (items.length === 3) {
                const bigFirst = (i / 3) % 2 === 0;
                const feature = items[bigFirst ? 0 : 2];
                const pair = bigFirst ? items.slice(1) : items.slice(0, 2);
                const a = ratio(pair[0]), b = ratio(pair[1]), r = ratio(feature);
                const share = 1 / (1 + r * (1/a + 1/b));
                const offset = gap * (1 + r) * share;
                group.classList.add(bigFirst ? 'stack-right' : 'stack-left');
                group.style.setProperty('--stack-width', 'calc(' + (share * 100).toFixed(5) + '% - ' + offset.toFixed(5) + 'px)');
                group.style.setProperty('--stack-pair-columns', columns(a, b));
                const stack = document.createElement('div');
                stack.className = 'gallery-collage-stack';
                pair.forEach(photo => stack.appendChild(photo));
                if (bigFirst) group.append(feature, stack);
                else group.append(stack, feature);
            } else if (items.length === 2) {
                group.classList.add('gallery-collage-pair');
                group.style.setProperty('--pair-columns', columns(ratio(items[0]), ratio(items[1])));
                group.append(...items);
            } else {
                group.classList.add('gallery-collage-single');
                group.style.setProperty('--single-width', ratio(items[0]) < 1 ? '65%' : '85%');
                group.appendChild(items[0]);
            }
            groupFragment.appendChild(group);
        }
        grid.appendChild(groupFragment);
        grid.classList.add('collage-ready');
    });
})();

// Lightweight, progressive scroll animation for photo galleries only.
(() => {
    if (!('IntersectionObserver' in window) || !window.matchMedia) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    const targets = [];
    document.querySelectorAll('.portfolio-section').forEach(section => {
        const photos = section.querySelectorAll('.work-grid figure.work-card');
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
