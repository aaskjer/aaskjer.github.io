// The German pages under de/ are the English pages with their texts swapped: this file does the
// swapping for _tools/update-pages.js, which writes every German page next to its English one.
// On its own it rewrites the three pages that are written by hand (the start page, the privacy
// page and go/), without asking GitHub for anything:
//
//   node _tools/german.js          writes de/index.html, de/privacy.html and de/go/index.html
//   node _tools/german.js --left   also lists the texts of those pages and of the templates that
//                                  stayed English, to check that nothing was forgotten
//
// The German texts are in assets/js/de.js (what the scripts say, and the projects) and
// _tools/de-pages.js (what the pages say): the English text on the left, its German on the right.
// What gets swapped in a page:
//
// - a text that stands alone between two tags: <h2>Stream tools</h2>, the Help of <a …>Help</a>
// - a text with markup inside, when its element is marked data-t: <p data-t>Click <b>Import</b></p>
//   is looked up whole, as "Click <b>Import</b>". Without a German text it stays English, and the
//   run says so
// - the attributes aria-label, title, alt and placeholder, the page's <title> and the
//   descriptions in its <head>
// - nothing inside an element marked translate="no" (the made-up GitHub page in "Get started")
//
// A German page sits one folder deeper, so its links to assets/ and feed.xml get one more ../,
// and links between pages stay as they are: they lead to the German pages. The language switch
// in the header is turned round, and the page loads assets/js/de.js.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://aaskjer.github.io/';

// Both lists of German texts as one, with what the scripts' I18N has: t, has and pick.
function translator() {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/js/de.js'), 'utf8'), ctx);
  delete require.cache[require.resolve('./de-pages.js')];
  const words = { ...ctx.window.I18N_DE, ...require('./de-pages.js') };
  const has = text => Object.prototype.hasOwnProperty.call(words, text);
  const t = (text, values) => {
    const out = has(text) ? words[text] : text;
    return values ? out.replace(/\{(\w+)\}/g, (all, key) => key in values ? values[key] : all) : out;
  };
  // the German of `text`, or else of `fallback` (see pick in assets/js/i18n.js)
  const pick = (text, fallback) => has(text) || !fallback || !has(fallback) ? t(text) : t(fallback);
  return { t, has, pick, lang: 'de' };
}

// For the English pages: every text as it is.
const ENGLISH = {
  t: (text, values) => values ? text.replace(/\{(\w+)\}/g, (all, key) => key in values ? values[key] : all) : text,
  has: () => false,
  pick: text => text,
  lang: 'en',
};

// Where the element ends whose opening tag ends at `from`: [end of its content, end of its closing tag].
function elementEnd(html, from, tag) {
  const tags = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  tags.lastIndex = from;
  let depth = 1;
  let m;
  while ((m = tags.exec(html))) {
    if (m[1]) depth--;
    else if (!m[0].endsWith('/>')) depth++;
    if (!depth) return [m.index, m.index + m[0].length];
  }
  throw new Error(`<${tag}> is never closed: ${html.slice(from, from + 60)}`);
}

const ATTRIBUTES = /(\s(?:aria-label|title|alt|placeholder)=")([^"]*)(")/g;
const META = /^<meta\s+(?:name="description"|property="og:(?:title|description|image:alt)")/i;
const attr = text => text.replace(/"/g, '&quot;');

// The German page of an English page or template. `page` is the page's address below the site's
// root ('', 'commands/', 'privacy.html', '{{page}}' in the template of the project pages) and `at`
// an address as deep as it, where `page` is not one itself ('projects/x/'). `report` collects the
// data-t texts without a German one (`missing`) and, when it has a list `left`, every other text
// that stayed English.
function toGerman(html, T, { page, at = page, source = page || 'index.html' }, report = { missing: [] }) {
  const depth = at.split('/').length - 1;
  const dir = at.slice(0, at.lastIndexOf('/') + 1);

  // 1. The elements marked data-t or translate="no", set aside so step 2 leaves them alone.
  const kept = [];
  let out = '';
  let from = 0;
  const marked = /<([a-z][a-z0-9]*)\b[^>]*\s(?:data-t|translate="no")(?=[\s>])[^>]*>/gi;
  let m;
  while ((m = marked.exec(html))) {
    const start = m.index + m[0].length;
    const [innerEnd, end] = elementEnd(html, start, m[1]);
    let open = m[0];
    let inner = html.slice(start, innerEnd);
    if (/\sdata-t(?=[\s>])/.test(open)) {
      const key = inner.replace(/\s+/g, ' ').trim();
      if (T.has(key)) inner = T.t(key);
      else report.missing.push(`${source}: ${key}`);
      open = open.replace(/\sdata-t(?=[\s>])/, '');
    }
    kept.push(open + inner + html.slice(innerEnd, end));
    out += `${html.slice(from, m.index)}\u0000${kept.length - 1}\u0000`;
    from = marked.lastIndex = end;
  }
  out += html.slice(from);

  // 2. Every text between two tags, and the attributes people read or hear.
  const left = text => { if (report.left && /\p{L}{2}/u.test(text) && !/^\{\{\w+\}\}$/.test(text)) report.left.push(`${source}: ${text}`); };
  out = out.replace(/(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|\u0000\d+\u0000)|<[^>]+>|[^<\u0000]+/gi, (all, skip) => {
    if (skip) return all;
    if (all[0] !== '<') {
      const [, before, text, after] = all.match(/^(\s*)([\s\S]*?)(\s*)$/);
      const key = text.replace(/\s+/g, ' ');
      if (!T.has(key)) { left(key); return all; }
      return before + T.t(key) + after;
    }
    const tag = all.replace(ATTRIBUTES, (whole, name, value, quote) => {
      if (!T.has(value)) { left(value); return whole; }
      return name + attr(T.t(value)) + quote;
    });
    return META.test(tag) ? tag.replace(/(\scontent=")([^"]*)(")/, (whole, name, value, quote) => {
      if (!T.has(value)) { left(value); return whole; }
      return name + attr(T.t(value)) + quote;
    }) : tag;
  });
  out = out.replace(/\u0000(\d+)\u0000/g, (all, n) => kept[n]);

  // 3. The page's language and its own address.
  out = out.replace(/<html lang="en"/, '<html lang="de"')
    .replace(/(<link rel="canonical" href="|<meta property="og:url" content=")https:\/\/aaskjer\.github\.io\//g, `$1${SITE}de/`)
    .replace('<meta property="og:locale" content="en_US">', '<meta property="og:locale" content="de_DE">')
    .replace('<meta property="og:locale:alternate" content="de_DE">', '<meta property="og:locale:alternate" content="en_US">')
    .replace(/^(<!doctype html>\s*)(?:<!--[\s\S]*?-->\s*)?/i, (all, doctype) =>
      `${doctype}<!-- The German of ${source === page || !page ? `/${source}` : source}, written by _tools/update-pages.js with the texts in assets/js/de.js and\n     _tools/de-pages.js: change those, never this file. -->\n`);

  // 4. Links: one folder deeper, assets/ and feed.xml are one more ../ away; pages keep their links.
  out = out.replace(/(\s(?:src|href)=")([^"]*)(")/g, (whole, name, url, quote) => {
    if (!url || /^(#|\?|[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return whole;
    if (url[0] === '/') return /^\/(assets\/|feed\.xml)/.test(url) ? whole : `${name}/de${url}${quote}`;
    const target = new URL(url, `https://site/${dir}`).pathname.slice(1);
    return /^(assets\/|feed\.xml$)/.test(target) ? `${name}../${url}${quote}` : whole;
  });

  // 5. The German texts for the scripts, and the language switch the other way round.
  const up = '../'.repeat(depth + 1);
  out = out.replace(/(<script src="([^"]*)assets\/js\/i18n\.js"><\/script>)/, '$1\n  <script src="$2assets/js/de.js" defer></script>')
    .replace(/<a\b[^>]*\sdata-lang-switch="de"[^>]*>DE<\/a>/g, link =>
      `<a class="icon-btn lang-switch" href="${up}${page}" hreflang="en" lang="en" data-lang-switch="en" aria-label="English" title="English"${/data-track=/.test(link) ? ' data-track="language"' : ''}>EN</a>`);
  return out;
}

// The pages written by hand: their file, and their address below the site's root.
const STATIC = [['index.html', ''], ['privacy.html', 'privacy.html'], ['go/index.html', 'go/']];

// Writes their German pages and returns the addresses, for the sitemap.
function writeStatic(T, report) {
  for (const [file, page] of STATIC) {
    const german = toGerman(fs.readFileSync(path.join(ROOT, file), 'utf8'), T, { page, source: file }, report);
    fs.mkdirSync(path.dirname(path.join(ROOT, 'de', file)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'de', file), german);
  }
  return STATIC.map(([, page]) => page);
}

module.exports = { translator, toGerman, writeStatic, ENGLISH };

if (require.main === module) {
  const T = translator();
  const report = { missing: [], left: process.argv.includes('--left') ? [] : null };
  writeStatic(T, report);
  if (report.left) {
    // the templates too, which update-pages.js fills in
    for (const [name, page, at] of [['project', '{{page}}', 'projects/x/'], ['commands', 'commands/'], ['help', 'help/']]) {
      toGerman(fs.readFileSync(path.join(__dirname, `${name}-page.html`), 'utf8'), T, { page, at, source: `_tools/${name}-page.html` }, report);
    }
    console.log(`Stayed English (names and the like are meant to):\n${[...new Set(report.left)].map(x => `  ${x}`).join('\n')}`);
  }
  if (report.missing.length) console.warn(`No German text for:\n${[...new Set(report.missing)].map(x => `  ${x}`).join('\n')}`);
  console.log(`Wrote ${STATIC.map(([file]) => `de/${file}`).join(', ')}.`);
}
