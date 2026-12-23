/* Marks the jump link of the section that is currently being read. */
(function () {
    'use strict';
    var nav = document.querySelector('.page-nav');
    if (!nav) return;

    var items = Array.from(nav.querySelectorAll('a')).map(function (link) {
        return { link: link, section: document.getElementById(link.hash.slice(1)) };
    }).filter(function (item) { return item.section; });
    var ticking = false;

    function update() {
        ticking = false;
        // A section counts as current once its heading is in the upper third of the window
        var line = window.innerHeight / 3;
        var root = document.documentElement;
        var atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
        var current = null;
        items.forEach(function (item) {
            if (atEnd || item.section.getBoundingClientRect().top <= line) current = item;
        });
        items.forEach(function (item) {
            if (item === current) item.link.setAttribute('aria-current', 'true');
            else item.link.removeAttribute('aria-current');
        });
    }

    function schedule() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
})();
