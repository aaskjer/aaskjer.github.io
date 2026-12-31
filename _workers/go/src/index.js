// Link previews for GameCheck's store links: https://go.twitchsentry.workers.dev/?steam=<appid> or
// /?epic=p/<slug>. A chat app that shows a link's preview reads the HTML of the address and runs no
// script, and aaskjer.github.io/go/ is one static page for every game. So GameCheck links here: this
// Worker asks the store for the game's name, text and picture, answers with a page that carries them
// as Open Graph tags, and that page sends a person on to aaskjer.github.io/go/, which opens the
// launcher. Only the two forms of that page are accepted (assets/js/go.js), each checked against the
// same strict pattern, so nobody can make this address preview or open anything else.
//
// It stores nothing and logs nothing (wrangler.toml), and tells the stores only which game is asked
// for. Cloudflare keeps the finished pages in the Worker's cache (wrangler.toml), which is what keeps
// the stores from being asked on every click.

const PUBLIC_URL = 'https://go.twitchsentry.workers.dev';
const LAUNCHER_PAGE = 'https://aaskjer.github.io/go/';
// shown where the store does not know the game or does not answer
const FALLBACK_IMAGE = 'https://aaskjer.github.io/assets/img/scenes/gamecheck.jpg';
const ICON = 'https://aaskjer.github.io/assets/img/avatar.png';
const USER_AGENT = 'GameCheck-LinkPreview/1.0';
const STORE_TIMEOUT_MS = 4000;
const TEXT_MAX = 240;

// how long a page is kept: a game's for half a day (and a week more while a new one is fetched), an
// unknown game's for an hour, and a page made while the store did not answer for five minutes.
// Without "stale-if-error" Cloudflare goes on serving a kept page for as long as this Worker fails,
// so it is set: no page is kept for more than eight days, which is what privacy.html says.
const STALE_IF_ERROR = ', stale-if-error=604800';
const CACHE_FOUND = 'public, max-age=43200, stale-while-revalidate=604800' + STALE_IF_ERROR;
const CACHE_UNKNOWN = 'public, max-age=3600' + STALE_IF_ERROR;
const CACHE_FAILED = 'public, max-age=300' + STALE_IF_ERROR;
const CACHE_REDIRECT = 'public, max-age=86400' + STALE_IF_ERROR;

const STORES = {
  steam: {
    name: 'Steam',
    open: 'Open in Steam',
    pattern: /^[1-9][0-9]{0,9}$/,
    info: steamInfo
  },
  epic: {
    name: 'Epic Games Launcher',
    open: 'Open in the Epic Games Launcher',
    pattern: /^(p|bundles)\/[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/,
    info: epicInfo
  }
};

// The store and id from the address, or null.
function target(params) {
  for (const key in STORES) {
    const id = params.get(key);
    if (id !== null && STORES[key].pattern.test(id)) return { key, id, store: STORES[key] };
  }
  return null;
}

function query(found) { return '?' + found.key + '=' + found.id; }

/* ---------- the stores ---------- */

// Thrown where a store answers that it has no such game; any other failure is the store not answering.
class Unknown extends Error {}

async function storeJson(url) {
  const answer = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
    signal: AbortSignal.timeout(STORE_TIMEOUT_MS)
  });
  if (answer.status === 404) throw new Unknown();
  if (!answer.ok) throw new Error('HTTP ' + answer.status);
  return answer.json();
}

async function steamInfo(id) {
  const all = await storeJson('https://store.steampowered.com/api/appdetails?appids=' + id + '&l=english&cc=us');
  const entry = all && all[id];
  if (!entry || !entry.success || !entry.data) throw new Unknown();
  const data = entry.data;
  const descriptors = (data.content_descriptors && data.content_descriptors.ids) || [];
  return {
    title: data.name,
    text: data.short_description,
    // no picture of a game Steam marks as adults only (descriptor 3)
    image: descriptors.indexOf(3) === -1 ? data.header_image : '',
    facts: [
      (data.genres || []).slice(0, 3).map(function (genre) { return genre.description; }).join(', '),
      (data.developers || [])[0],
      data.release_date && !data.release_date.coming_soon ? data.release_date.date : ''
    ]
  };
}

async function epicInfo(id) {
  const slash = id.indexOf('/');
  const kind = id.slice(0, slash) === 'p' ? 'products' : 'bundles';
  const slug = id.slice(slash + 1);
  let all;
  try {
    all = await storeJson('https://store-content.ak.epicgames.com/api/en-US/content/' + kind + '/' + slug);
  } catch (error) {
    if (!(error instanceof Unknown)) throw error;
    return epicFreeGame(slug);
  }
  // a product has pages (the game's own is "home"); a bundle is one page itself
  const pages = Array.isArray(all.pages) && all.pages.length ? all.pages : [all];
  const page = pages.find(function (one) { return one._slug === 'home'; }) || pages[0];
  const data = page.data || {};
  const about = data.about || {};
  const hero = data.hero || {};
  const title = data.navTitle || page.productName || all.productName || (kind === 'bundles' ? all._title : '') || about.title;
  if (!title) throw new Unknown();
  const released = data.meta && data.meta.releaseDate ? new Date(data.meta.releaseDate) : null;
  return {
    title: title,
    text: about.shortDescription,
    image: epicImage(hero.backgroundImageUrl || (about.image && about.image.src) || (page._images_ || [])[0]),
    facts: [
      about.developerAttribution,
      released && !isNaN(released) && released <= new Date()
        ? released.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
        : ''
    ]
  };
}

// Epic's content pages do not know every game: newer ones are missing. The list of its current free
// games knows the ones it names, and those are the links GameCheck posts most.
async function epicFreeGame(slug) {
  const all = await storeJson('https://store-site-backend-static-ipv4.ak.epicgames.com/freeGamesPromotions?locale=en-US&country=US&allowCountries=US');
  const games = (all && all.data && all.data.Catalog && all.data.Catalog.searchStore && all.data.Catalog.searchStore.elements) || [];
  const game = games.find(function (one) {
    const mappings = (one.offerMappings || []).concat((one.catalogNs && one.catalogNs.mappings) || []);
    return [one.productSlug].concat(mappings.map(function (mapping) { return mapping.pageSlug; })).some(function (name) {
      return typeof name === 'string' && name.replace(/\/home$/, '') === slug;
    });
  });
  if (!game || !game.title) throw new Unknown();
  const images = game.keyImages || [];
  const wide = images.find(function (image) { return image.type === 'OfferImageWide'; }) ||
    images.find(function (image) { return image.type === 'DieselStoreFrontWide'; });
  return {
    title: game.title,
    // the list repeats the name where it has no text
    text: game.description === game.title ? '' : game.description,
    image: epicImage(wide && wide.url),
    facts: []
  };
}

// Epic's pictures are up to 2560 pixels wide; its image servers scale one down on request.
function epicImage(url) {
  const parsed = httpsUrl(url);
  if (!parsed) return '';
  if (/(^|\.)(unrealengine|epicgames)\.com$/.test(parsed.hostname) && !parsed.search) parsed.search = '?w=1200&resize=1';
  return parsed.href;
}

/* ---------- text ---------- */

function httpsUrl(value) {
  if (typeof value !== 'string' || !value) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' ? parsed : null;
  } catch (e) {
    return null;
  }
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

// A store's text as plain text: no tags, no entities, no Markdown emphasis, one line.
function plain(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, function (whole, name) {
      if (name[0] !== '#') return Object.prototype.hasOwnProperty.call(ENTITIES, name.toLowerCase()) ? ENTITIES[name.toLowerCase()] : whole;
      const code = name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return code > 31 && code <= 0x10ffff ? String.fromCodePoint(code) : ' ';
    })
    .replace(/\*\*|__/g, '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    // the gap a tag left in front of a punctuation mark
    .replace(/ ([.,;:!?])/g, '$1')
    .trim();
}

function clip(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s.,;:!?-]+$/, '') + '…';
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, function (char) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
  });
}

/* ---------- the page ---------- */

const STYLE = [
  ':root{color-scheme:dark light}',
  'body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f0f10;color:#f4f4f2;',
  "font:1rem/1.5 ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;text-align:center}",
  'main{max-width:36rem;padding:2rem 1.25rem}',
  '.kicker{margin:0;color:#a1a1a6;font-size:.75rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase}',
  'h1{margin:.5rem 0 0;font-size:clamp(1.6rem,1.2rem + 2vw,2.4rem);line-height:1.15}',
  '.lead{margin:1rem 0 0;color:#a1a1a6}',
  '.btn{display:inline-block;margin-top:1.5rem;padding:.7rem 1.2rem;border-radius:6px;background:#ffe100;color:#111112;font-weight:700;text-decoration:none}',
  '.btn:focus-visible{outline:2px solid #f4f4f2;outline-offset:3px}',
  '@media (prefers-color-scheme:light){body{background:#ececea;color:#111112}.kicker,.lead{color:#45454a}.btn:focus-visible{outline-color:#111112}}'
].join('');

// Sends a person on; a preview's reader runs no script and stays with the tags above it.
const SCRIPT = "location.replace(document.getElementById('go').href);";

let scriptHash;
async function contentSecurityPolicy() {
  if (!scriptHash) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(SCRIPT));
    scriptHash = btoa(String.fromCharCode.apply(null, new Uint8Array(digest)));
  }
  return "default-src 'none'; script-src 'sha256-" + scriptHash + "'; style-src 'unsafe-inline'; img-src https://aaskjer.github.io; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
}

// info: what the store said about the game, or null where it said nothing.
function page(found, info) {
  const store = found.store;
  const address = PUBLIC_URL + '/' + query(found);
  const onward = LAUNCHER_PAGE + query(found);
  const title = clip(plain(info && info.title), 120) || store.open;
  const facts = info ? info.facts.map(plain).filter(Boolean).join(' · ') : '';
  const text = info
    ? clip(plain(info.text), TEXT_MAX) || 'A game from GameCheck. The link opens it in ' + store.name + '.'
    : 'A game from GameCheck. The link opens its store page in ' + store.name + '.';
  const preview = facts ? text + '\n' + facts : text;
  const image = (info && httpsUrl(info.image) ? httpsUrl(info.image).href : '') || FALLBACK_IMAGE;
  const e = escapeHtml;
  return '<!doctype html>\n' +
    '<html lang="en">\n<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<meta name="robots" content="noindex">\n' +
    '<meta name="referrer" content="no-referrer">\n' +
    '<title>' + e(info ? title + ' · ' + store.open : store.open + ' · GameCheck') + '</title>\n' +
    '<meta name="description" content="' + e(text) + '">\n' +
    '<meta property="og:type" content="website">\n' +
    '<meta property="og:site_name" content="' + e('GameCheck · opens in ' + store.name) + '">\n' +
    '<meta property="og:url" content="' + e(address) + '">\n' +
    '<meta property="og:title" content="' + e(title) + '">\n' +
    '<meta property="og:description" content="' + e(preview) + '">\n' +
    '<meta property="og:image" content="' + e(image) + '">\n' +
    '<meta property="og:image:alt" content="' + e(info ? title : 'GameCheck') + '">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="theme-color" content="#ffe100">\n' +
    '<link rel="icon" href="' + ICON + '" type="image/png">\n' +
    '<style>' + STYLE + '</style>\n' +
    '</head>\n<body>\n<main>\n' +
    '<p class="kicker">GameCheck</p>\n' +
    '<h1>' + e(title) + '</h1>\n' +
    '<p class="lead">' + e(info ? 'The game opens in ' + store.name + ' on your computer.' : text) + '</p>\n' +
    '<a class="btn" id="go" href="' + e(onward) + '">' + e(store.open) + '</a>\n' +
    '</main>\n' +
    '<script>' + SCRIPT + '</script>\n' +
    '</body>\n</html>\n';
}

/* ---------- requests ---------- */

function redirect(location) {
  return new Response(null, { status: 302, headers: { Location: location, 'Cache-Control': CACHE_REDIRECT, 'Referrer-Policy': 'no-referrer' } });
}

function plainText(text, status, extra) {
  return new Response(text, { status: status, headers: Object.assign({ 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' }, extra) });
}

export default {
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return plainText('Method not allowed\n', 405, { Allow: 'GET, HEAD' });
    const url = new URL(request.url);
    // previews are read by crawlers, so they may come in; the pages themselves say "noindex"
    if (url.pathname === '/robots.txt') return plainText('User-agent: *\nAllow: /\n', 200, { 'Cache-Control': CACHE_REDIRECT });
    if (url.pathname !== '/') return plainText('Not found\n', 404, { 'Cache-Control': CACHE_UNKNOWN });

    const found = target(url.searchParams);
    // no game in the address: the launcher page says so
    if (!found) return redirect(LAUNCHER_PAGE);
    // one address per game, so that one game is one entry in the cache
    if (url.search !== query(found)) return redirect(PUBLIC_URL + '/' + query(found));

    let info = null;
    let cache = CACHE_FOUND;
    try {
      info = await found.store.info(found.id);
    } catch (error) {
      cache = error instanceof Unknown ? CACHE_UNKNOWN : CACHE_FAILED;
    }
    return new Response(page(found, info), {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': cache,
        'Content-Security-Policy': await contentSecurityPolicy(),
        'Referrer-Policy': 'no-referrer',
        'X-Content-Type-Options': 'nosniff'
      }
    });
  }
};
