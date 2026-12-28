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
