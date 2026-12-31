// node --test test/*.test.mjs  -  the Worker against invented store answers; nothing leaves the machine.
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';

const HOST = 'https://go.twitchsentry.workers.dev';
const realFetch = globalThis.fetch;

// answers: address (or its start) -> body, status or a function that throws
function stores(answers) {
  const asked = [];
  globalThis.fetch = async function (address, options) {
    asked.push({ address: String(address), options: options });
    for (const start in answers) {
      if (String(address).indexOf(start) !== 0) continue;
      const answer = answers[start];
      if (typeof answer === 'function') return answer();
      if (typeof answer === 'number') return new Response('{}', { status: answer });
      return new Response(JSON.stringify(answer), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    throw new Error('unexpected request to ' + address);
  };
  return asked;
}

test.afterEach(function () { globalThis.fetch = realFetch; });

function get(path, init) { return worker.fetch(new Request(HOST + path, init)); }

function meta(html, name) {
  const match = html.match(new RegExp('<meta (?:property|name)="' + name + '" content="([^"]*)">'));
  return match ? match[1] : null;
}

const STEAM = 'https://store.steampowered.com/api/appdetails?appids=';
const EPIC = 'https://store-content.ak.epicgames.com/api/en-US/content/';
const EPIC_FREE = 'https://store-site-backend-static-ipv4.ak.epicgames.com/freeGamesPromotions';

const steamGame = {
  620: {
    success: true,
    data: {
      name: 'Portal 2',
      short_description: 'The &quot;Perpetual Testing Initiative&quot; has been expanded &amp; improved.',
      header_image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/header.jpg?t=1',
      genres: [{ description: 'Action' }, { description: 'Adventure' }],
      developers: ['Valve'],
      release_date: { coming_soon: false, date: 'Apr 18, 2011' },
      content_descriptors: { ids: [] }
    }
  }
};

test('a Steam game: its name, text, facts and picture, and the way on', async function () {
  const asked = stores({ [STEAM + '620']: steamGame });
  const answer = await get('/?steam=620');
  const html = await answer.text();
  assert.equal(answer.status, 200);
  assert.match(answer.headers.get('Content-Type'), /^text\/html/);
  assert.match(answer.headers.get('Cache-Control'), /^public, max-age=43200, stale-while-revalidate=604800, stale-if-error=604800$/);
  assert.equal(meta(html, 'og:title'), 'Portal 2');
  assert.equal(meta(html, 'og:description'), 'The &quot;Perpetual Testing Initiative&quot; has been expanded &amp; improved.\nAction, Adventure · Valve · Apr 18, 2011');
  assert.equal(meta(html, 'og:image'), 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/620/header.jpg?t=1');
  assert.equal(meta(html, 'og:url'), HOST + '/?steam=620');
  assert.equal(meta(html, 'og:site_name'), 'GameCheck · opens in Steam');
  assert.equal(meta(html, 'twitter:card'), 'summary_large_image');
  assert.ok(html.includes('<a class="btn" id="go" href="https://aaskjer.github.io/go/?steam=620">Open in Steam</a>'));
  // the store learns the game and nothing about who asked
  assert.equal(asked.length, 1);
  assert.equal(asked[0].address, STEAM + '620&l=english&cc=us');
  assert.deepEqual(Object.keys(asked[0].options.headers), ['User-Agent', 'Accept']);
});

test('the script that sends a person on is the one the policy allows', async function () {
  stores({ [STEAM + '620']: steamGame });
  const answer = await get('/?steam=620');
  const html = await answer.text();
  const script = html.match(/<script>([^<]*)<\/script>/)[1];
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(script));
  const hash = Buffer.from(digest).toString('base64');
  assert.ok(answer.headers.get('Content-Security-Policy').includes("script-src 'sha256-" + hash + "'"));
  assert.equal((html.match(/<script/g) || []).length, 1);
});

test('an Epic game: the name of its page, a smaller picture', async function () {
  const asked = stores({
    [EPIC + 'products/payday-3']: {
      _title: 'payday-3',
      pages: [
        { _slug: 'year-1-edition', type: 'offer', data: { navTitle: 'Year 1' } },
        {
          _slug: 'home',
          data: {
            navTitle: 'PAYDAY 3',
            about: { title: '**PAYDAY 3** - THE HEIST', shortDescription: 'Step out of <b>retirement</b>.', developerAttribution: 'Starbreeze' },
            hero: { backgroundImageUrl: 'https://cdn2.unrealengine.com/egs-payday3-2560x1440.jpg' },
            meta: { releaseDate: '2023-09-21T00:00:00.000Z' }
          }
        }
      ]
    }
  });
  const html = await (await get('/?epic=p/payday-3')).text();
  assert.equal(asked[0].address, EPIC + 'products/payday-3');
  assert.equal(meta(html, 'og:title'), 'PAYDAY 3');
  assert.equal(meta(html, 'og:description'), 'Step out of retirement.\nStarbreeze · Sep 21, 2023');
  assert.equal(meta(html, 'og:image'), 'https://cdn2.unrealengine.com/egs-payday3-2560x1440.jpg?w=1200&amp;resize=1');
  assert.equal(meta(html, 'og:site_name'), 'GameCheck · opens in Epic Games Launcher');
  assert.ok(html.includes('href="https://aaskjer.github.io/go/?epic=p/payday-3">Open in the Epic Games Launcher</a>'));
});

test('an Epic bundle is one page itself', async function () {
  const asked = stores({
    [EPIC + 'bundles/the-collection']: {
      _title: 'The Collection',
      _images_: ['https://cdn2.unrealengine.com/collection.jpg'],
      data: { about: { title: 'ALL OF IT', shortDescription: 'Three games.', developerAttribution: 'Studio' }, meta: {} }
    }
  });
  const html = await (await get('/?epic=bundles/the-collection')).text();
  assert.equal(asked[0].address, EPIC + 'bundles/the-collection');
  assert.equal(meta(html, 'og:title'), 'The Collection');
  assert.equal(meta(html, 'og:description'), 'Three games.\nStudio');
  assert.equal(meta(html, 'og:image'), 'https://cdn2.unrealengine.com/collection.jpg?w=1200&amp;resize=1');
});

test('an Epic game its content pages do not know, from the list of free games', async function () {
  const asked = stores({
    [EPIC + 'products/new-game-1a2b3c']: 404,
    [EPIC_FREE]: {
      data: {
        Catalog: {
          searchStore: {
            elements: [
              { title: 'Other', productSlug: 'other', offerMappings: [], keyImages: [] },
              {
                title: 'New Game',
                description: 'New Game',
                productSlug: null,
                offerMappings: [{ pageSlug: 'new-game-1a2b3c', pageType: 'productHome' }],
                catalogNs: { mappings: [] },
                keyImages: [
                  { type: 'OfferImageTall', url: 'https://cdn1.epicgames.com/tall.jpg' },
                  { type: 'OfferImageWide', url: 'https://cdn1.epicgames.com/wide.jpg' }
                ]
              }
            ]
          }
        }
      }
    }
  });
  const answer = await get('/?epic=p/new-game-1a2b3c');
  const html = await answer.text();
  assert.equal(asked.length, 2);
  assert.match(answer.headers.get('Cache-Control'), /^public, max-age=43200, stale-while-revalidate=604800, stale-if-error=604800$/);
  assert.equal(meta(html, 'og:title'), 'New Game');
  assert.equal(meta(html, 'og:description'), 'A game from GameCheck. The link opens it in Epic Games Launcher.');
  assert.equal(meta(html, 'og:image'), 'https://cdn1.epicgames.com/wide.jpg?w=1200&amp;resize=1');
});

test('a game the store does not know: the general preview, kept for an hour', async function () {
  stores({ [STEAM + '999']: { 999: { success: false } }, [EPIC + 'products/gone']: 404, [EPIC_FREE]: { data: { Catalog: { searchStore: { elements: [] } } } } });
  const steam = await get('/?steam=999');
  const html = await steam.text();
  assert.equal(steam.status, 200);
  assert.equal(steam.headers.get('Cache-Control'), 'public, max-age=3600, stale-if-error=604800');
  assert.equal(meta(html, 'og:title'), 'Open in Steam');
  assert.equal(meta(html, 'og:image'), 'https://aaskjer.github.io/assets/img/scenes/gamecheck.jpg');
  assert.ok(html.includes('href="https://aaskjer.github.io/go/?steam=999"'));
  const epic = await get('/?epic=p/gone');
  assert.equal(epic.headers.get('Cache-Control'), 'public, max-age=3600, stale-if-error=604800');
  assert.equal(meta(await epic.text(), 'og:title'), 'Open in the Epic Games Launcher');
});

test('a store that does not answer: the general preview, kept for five minutes, and the link still works', async function () {
  stores({ [STEAM + '620']: 429, [STEAM + '621']: function () { throw new Error('timeout'); }, [STEAM + '622']: function () { return new Response('<html>', { status: 200 }); } });
  for (const id of ['620', '621', '622']) {
    const answer = await get('/?steam=' + id);
    const html = await answer.text();
    assert.equal(answer.status, 200);
    assert.equal(answer.headers.get('Cache-Control'), 'public, max-age=300, stale-if-error=604800');
    assert.equal(meta(html, 'og:title'), 'Open in Steam');
    assert.ok(html.includes('href="https://aaskjer.github.io/go/?steam=' + id + '"'));
  }
});

test('nothing of a store\'s text gets into the page as HTML', async function () {
  stores({
    [STEAM + '620']: {
      620: {
        success: true,
        data: {
          name: 'A "game" <script>alert(1)</script>',
          short_description: '&lt;img src=x onerror=alert(1)&gt; &#60;b&#62; "quoted" \'single\'',
          header_image: 'javascript:alert(1)',
          genres: [{ description: '"><script>x</script>' }],
          developers: ['<i>Dev</i>'],
          release_date: { coming_soon: true, date: 'Soon' }
        }
      }
    }
  });
  const html = await (await get('/?steam=620')).text();
  assert.equal((html.match(/<script/g) || []).length, 1);
  assert.ok(!/<img|<b>|<i>|onerror=alert\(1\)>/.test(html));
  assert.ok(!html.includes('javascript:'));
  assert.equal(meta(html, 'og:image'), 'https://aaskjer.github.io/assets/img/scenes/gamecheck.jpg');
  assert.equal(meta(html, 'og:title'), 'A &quot;game&quot; alert(1)');
});

test('no picture of a game Steam marks as adults only', async function () {
  const game = JSON.parse(JSON.stringify(steamGame));
  game[620].data.content_descriptors.ids = [1, 3];
  stores({ [STEAM + '620']: game });
  const html = await (await get('/?steam=620')).text();
  assert.equal(meta(html, 'og:title'), 'Portal 2');
  assert.equal(meta(html, 'og:image'), 'https://aaskjer.github.io/assets/img/scenes/gamecheck.jpg');
});

test('a long text is cut at a word', async function () {
  const game = JSON.parse(JSON.stringify(steamGame));
  game[620].data.short_description = 'word '.repeat(100);
  game[620].data.genres = [];
  game[620].data.developers = [];
  game[620].data.release_date = null;
  stores({ [STEAM + '620']: game });
  const text = meta(await (await get('/?steam=620')).text(), 'og:description');
  assert.ok(text.length <= 240);
  assert.match(text, /word…$/);
});

test('an address that names no game goes to the launcher page, and no store is asked', async function () {
  const asked = stores({});
  for (const path of ['/', '/?steam=0', '/?steam=12345678901', '/?steam=620abc', '/?epic=payday-3', '/?epic=p/../x', '/?epic=p/a%20b',
    '/?epic=https://evil.example/', '/?gog=1', '/?steam=', '/?epic=p/' + 'a'.repeat(129)]) {
    const answer = await get(path);
    assert.equal(answer.status, 302, path);
    assert.equal(answer.headers.get('Location'), 'https://aaskjer.github.io/go/', path);
  }
  assert.equal(asked.length, 0);
});

test('one address per game: anything else in it is dropped first', async function () {
  const asked = stores({});
  const cases = {
    '/?steam=620&utm_source=x': '/?steam=620',
    '/?x=1&steam=620': '/?steam=620',
    '/?epic=p%2Fpayday-3': '/?epic=p/payday-3',
    '/?steam=620&epic=p/payday-3': '/?steam=620',
    '/?steam=620&steam=621': '/?steam=620'
  };
  for (const path in cases) {
    const answer = await get(path);
    assert.equal(answer.status, 302, path);
    assert.equal(answer.headers.get('Location'), HOST + cases[path], path);
  }
  assert.equal(asked.length, 0);
});

test('other paths and methods', async function () {
  const asked = stores({});
  assert.equal((await get('/robots.txt')).status, 200);
  assert.equal((await get('/favicon.ico')).status, 404);
  assert.equal((await get('/go/?steam=620')).status, 404);
  const post = await get('/?steam=620', { method: 'POST' });
  assert.equal(post.status, 405);
  assert.equal(post.headers.get('Allow'), 'GET, HEAD');
  assert.equal(asked.length, 0);
});
