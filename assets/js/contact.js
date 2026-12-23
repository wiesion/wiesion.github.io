/* Assembles phone and email links in the browser, so they are not in the HTML for scrapers. */
(function () {
    'use strict';
    document.querySelectorAll('[data-contact]').forEach(function (link) {
        var isMail = link.dataset.contact === 'mail';
        var text = link.dataset.parts.split('|').join(isMail ? '@' : ' ');
        link.href = isMail ? 'mailto:' + text : 'tel:' + text.replace(/ /g, '');
        link.textContent = text;
    });
    document.querySelectorAll('.contact-links').forEach(function (el) { el.hidden = false; });
})();
