/*
 * The site in two languages: English at the root and German under /de/, the same pages in the same
 * folders (/help/ and /de/help/). The German pages are written by _tools/update-pages.js from the
 * English ones; their texts are in assets/js/de.js (what the scripts say) and _tools/de-pages.js
 * (what the pages say).
 *
 * This file is loaded in the <head> of every page, before the first paint, like theme.js:
 *
 * - A first visit with a German browser goes on to the German page. A click on the language
 *   switch in the header is remembered (localStorage "lang") and wins from then on.
 * - window.I18N gives the scripts the page's language, the site's root for pictures and scripts
 *   (`root`), the start page of the language for links (`home`) and `t`, which turns an English
 *   text into the page's language: t('{n} of {total} projects', { n: 3, total: 17 }). A text
 *   without a German one stays English.
 * - 404.html is one page for both languages (GitHub Pages has only one), marked data-t-live: its
 *   texts are swapped here.
 */
(function () {
  'use strict';

  var html = document.documentElement;
  // the site's root, from where this file sits (assets/js/)
  var root = new URL('../../', document.currentScript.src).href;
  var here = location.href.split(/[?#]/)[0];
  // this page's address below the root: 'de/help/' → 'help/'
  var path = here.indexOf(root) === 0 ? here.slice(root.length) : '';
  var underDe = /^de(\/|$)/.test(path);
  var page = underDe ? path.replace(/^de\/?/, '') : path;
  var live = html.hasAttribute('data-t-live');

  var chosen = null;
  try { chosen = localStorage.getItem('lang'); } catch (e) { /* no storage */ }
  if (chosen !== 'de' && chosen !== 'en') chosen = null;
  var browser = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  var wantsGerman = chosen ? chosen === 'de' : /^de\b/i.test(browser);

  // English page, German reader: on to the German page, unless the reader just came from it
  // (the language switch, where the browser keeps no choice).
  var fromGerman = document.referrer.indexOf(root + 'de/') === 0;
  var hasGerman = !!document.querySelector('link[rel="alternate"][hreflang="de"]');
  if (html.lang !== 'de' && !live && hasGerman && wantsGerman && !(fromGerman && !chosen)) {
    location.replace(root + 'de/' + page + location.search + location.hash);
    return;
  }

  var lang = html.lang === 'de' || live && (underDe || wantsGerman) ? 'de' : 'en';
  if (live) html.lang = lang;
  var words = function () { return lang === 'de' && window.I18N_DE || {}; };
  var has = function (text) { return Object.prototype.hasOwnProperty.call(words(), text); };

  function t(text, values) {
    var out = has(text) ? words()[text] : text;
    return values ? String(out).replace(/\{(\w+)\}/g, function (all, key) { return key in values ? values[key] : all; }) : out;
  }

  window.I18N = {
    lang: lang,
    root: root,
    home: lang === 'de' ? root + 'de/' : root,
    t: t,
    has: has,
    // the German of `text`, or else of `fallback`: a project's About text from GitHub, which
    // may be newer than its German one, and its tagline in projects.js
    pick: function (text, fallback) { return has(text) || !fallback || !has(fallback) ? t(text) : t(fallback); },
  };

  document.addEventListener('DOMContentLoaded', function () {
    // the language switch: remembers the choice and keeps the tab and heading that are open
    var links = document.querySelectorAll('[data-lang-switch]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (event) {
        var to = event.currentTarget.dataset.langSwitch;
        try { localStorage.setItem('lang', to); } catch (e) { /* ignore */ }
        if (!live) event.currentTarget.href = root + (to === 'de' ? 'de/' : '') + page + location.search + location.hash;
      });
    }
    if (!live || lang !== 'de') return;
    var marked = document.querySelectorAll('[data-t]');
    for (var j = 0; j < marked.length; j++) marked[j].innerHTML = t(marked[j].innerHTML.replace(/\s+/g, ' ').trim());
    document.title = t(document.title);
    var home = document.querySelectorAll('a[href="/"]');
    for (var k = 0; k < home.length; k++) home[k].href = root + 'de/';
  });
})();
