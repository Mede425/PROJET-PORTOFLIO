/* Charge les iframes (vidéos YouTube) seulement quand leur fenêtre est ouverte,
   et les décharge à la fermeture (ce qui coupe la lecture et le son).
   Usage : mettre data-src au lieu de src sur l'iframe, dans un .project-overlay, .pdf-overlay ou #piano-modal. */
(function () {
    var CONTAINERS = '.project-overlay, .pdf-overlay, #piano-modal';
    var seen = new Set();

    function isOpen(el) {
        return el.classList.contains('active') || el.classList.contains('open');
    }

    function sync(el) {
        var open = isOpen(el);
        el.querySelectorAll('iframe[data-src]').forEach(function (f) {
            if (open) {
                if (f.getAttribute('src') !== f.dataset.src) f.setAttribute('src', f.dataset.src);
            } else if (f.hasAttribute('src')) {
                f.removeAttribute('src');
            }
        });
    }

    function init() {
        document.querySelectorAll('iframe[data-src]').forEach(function (f) {
            var box = f.closest(CONTAINERS);
            if (!box || seen.has(box)) return;
            seen.add(box);
            new MutationObserver(function () { sync(box); })
                .observe(box, { attributes: true, attributeFilter: ['class'] });
            sync(box);
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
