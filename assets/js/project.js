/*
 * A project's own page. The header comes from projects.js; the documents below it
 * (README, setup guide, manual, FAQ, changelog) are in the page already, as HTML that
 * _tools/update-pages.js made from the project's GitHub repository, and so is what its
 * import string adds to Streamer.bot. A page that has not been rebuilt yet loads the
 * documents from GitHub and turns them into HTML here, and so does a page written before the
 * newest release, until the next rebuild. A game with a `playground` in projects.js
 * gets a "Try it" tab, which loads assets/js/playground.js and the game's rules.
 *
 * The German page (/de/projects/<folder>/) shows a document's German file where the repository
 * has one, named like the English one with .de before .md (README.de.md, Setup-Guide.de.md), and
 * the English one with a note otherwise. Every text of the page itself goes through t().
 */
(() => {
  'use strict';

  const { user, stats, projects } = window.SITE;
  const repo = document.body.dataset.repo;
  const p = projects.find(x => x.repo === repo);
  // ROOT: the site's root, where pictures and scripts are; HOME: the start page of this language
  const { t, lang, pick, root: ROOT, home: HOME } = window.I18N;
  const OWN_TAGLINE = p && p.tagline;
  // the project's description in the page's language, as on the start page (see main.js)
  const tagline = () => p.tagline ? pick(p.tagline, OWN_TAGLINE) : '';
  // "See the {a}releases on GitHub{/a}." with its link
  const linked = (text, href) => esc(text).replace('{a}', `<a href="${esc(href)}">`).replace('{/a}', '</a>');
  const API = 'https://api.github.com';
  const RAW = `https://raw.githubusercontent.com/${user}/${repo}/main/`;
  const REPO_URL = `https://github.com/${user}/${encodeURIComponent(repo)}`;
  // the downloads and stars of every repository once a day, recorded by .github/workflows/download-counts.yml
  const HISTORY_URL = `https://raw.githubusercontent.com/${user}/${user}.github.io/stats/downloads.json`;
  // the start page's answers from the GitHub API, used for as long as the start page uses them
  const CACHE_KEY = 'github-live-v5';
  const CACHE_TTL = 60 * 60 * 1000;
  // the same fingerprint of projects.js as on the start page: answers kept before a change to it are not used
  const SITE_STAMP = (text => {
    let hash = 0;
    for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) | 0;
    return hash.toString(36);
  })(JSON.stringify(window.SITE));
  const DOCS = [
    { id: 'overview', label: 'Overview', file: 'README.md' },
    { id: 'setup', label: 'Setup guide', file: 'Setup-Guide.md' },
    { id: 'manual', label: 'Manual', file: 'Manual.md' },
    { id: 'faq', label: 'FAQ', file: 'FAQ.md' },
    { id: 'changelog', label: 'Changelog', file: 'CHANGELOG.md' },
    ...(p && p.moreDocs || []),
  ];
  // Where a document may be: the path the project's `docs` in projects.js names, then the usual one.
  // The first that exists is shown, and links to either open its tab (update-pages.js does the same).
  const placesOf = doc => [p && p.docs && p.docs[doc.id], doc.file].filter(Boolean);
  const IMPORT_FILE = p && p.importString || 'Import-String.md';
  // The documents the repository has, as _tools/update-pages.js found them (lower case → real name),
  // so no request goes to a file that is not there. A page not rebuilt yet has no list and asks for all.
  const FILES = document.body.dataset.files != null
    ? new Map(document.body.dataset.files.split('|').filter(Boolean).map(f => [f.toLowerCase(), f]))
    : null;
  // the file's name in the repository, or null when it has no such file
  const fileIn = file => FILES ? FILES.get(file.toLowerCase()) || null : file;
  // The German file of a document, README.de.md for README.md, where the repository has one.
  const germanOf = file => lang === 'de' && FILES && FILES.get(file.toLowerCase().replace(/\.md$/, '.de.md')) || null;
  // the file the page shows for each place of a document, the one to use first
  const filesOf = doc => placesOf(doc).map(file => germanOf(file) || fileIn(file)).filter(Boolean);
  const isGerman = file => /\.de\.md$/i.test(file || '');
  // a document's name whatever its language, so a link to Manual.md finds the tab that shows Manual.de.md
  const anyLanguage = file => file.toLowerCase().replace(/\.de\.md$/, '.md');

  // The newest release when update-pages.js wrote the page ('' for none); undefined on a page
  // written before it recorded that.
  const BUILT_RELEASE = document.body.dataset.release;
  // The documents as update-pages.js wrote them: one [data-doc] per tab. With JavaScript on, a
  // <noscript> holds its HTML as plain text, so nothing in it loads until a tab shows it.
  const PRERENDERED = (() => {
    const box = document.getElementById('docs');
    if (!box) return [];
    const tpl = document.createElement('template');
    tpl.innerHTML = box.textContent;
    return [...tpl.content.querySelectorAll('[data-doc]')].map(el => ({
      id: el.dataset.doc, label: el.dataset.label, file: el.dataset.file, lang: el.dataset.lang || 'en',
      html: el.querySelector('.doc-body').innerHTML,
    }));
  })();
  // What the import string adds (commands, actions, web services), read from it by update-pages.js.
  const FACTS = (() => {
    try { return JSON.parse(document.getElementById('import-facts').textContent); } catch (e) { return null; }
  })();

  const $ = sel => document.querySelector(sel);
  const numberFormat = new Intl.NumberFormat(lang);
  const dateFormat = new Intl.DateTimeFormat(lang, { dateStyle: 'long' });
  const relativeFormat = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  const esc = text => String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const icon = name => `<svg class="i" aria-hidden="true"><use href="${ROOT}assets/img/icons.svg#i-${name}"/></svg>`;
  const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  if (!p) {
    $('#main').innerHTML = `<p class="wrap doc-status">${esc(t('This project is not on the list.'))} <a href="${esc(HOME)}">${esc(t('Back to all projects'))}</a></p>`;
    return;
  }

  function timeAgo(iso) {
    const seconds = (new Date(iso) - Date.now()) / 1000;
    const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [unit, size] of units) {
      if (Math.abs(seconds) >= size) return relativeFormat.format(Math.round(seconds / size), unit);
    }
    return t('just now');
  }

  /* ---------- header ---------- */

  const STATUS = {
    dev: { label: 'In development', note: 'Actively worked on: new features and changes are still coming.' },
    // a project is either in development or has no label: finished, apart from fixes
    done: { label: 'Done', note: 'Finished: no more updates planned, apart from fixes if something breaks.', hidden: true },
  };

  // Same "New" badge as on the start page: a release since the visitor's previous visit.
  const previousVisit = (() => {
    try {
      const now = Date.now();
      const visit = JSON.parse(localStorage.getItem('visit')) || {};
      if (!visit.current || now - visit.current > 30 * 60 * 1000) visit.previous = visit.current || null;
      visit.current = now;
      localStorage.setItem('visit', JSON.stringify(visit));
      return visit.previous;
    } catch (e) { return null; }
  })();

  function badges() {
    const status = STATUS[p.status];
    const label = status && !status.hidden ? `<span class="badge badge--${p.status}" title="${esc(t(status.note))}">${esc(t(status.label))}</span>` : '';
    // a pre-release newer than the latest stable version, e.g. "v2.0.0 Pre-release"
    const pre = p.pre
      ? `<span class="badge badge--pre" title="${esc(t('{version}, out {when}: a test version of what comes next, not finished yet', { version: p.pre.version, when: timeAgo(p.pre.released) }))}">${esc(t('{version} Pre-release', { version: p.pre.version.replace(/-.*/, '') }))}</span>` : '';
    // since the last visit: "New" when the first release came out, "Updated" for a later one (a pre-release too)
    const latest = p.pre ? p.pre.released : p.released;
    let fresh = '';
    if (latest && previousVisit && new Date(latest) > previousVisit) {
      const what = p.pre ? t('Pre-release {version}', { version: p.pre.version }) : p.version || t('A new version');
      fresh = p.firstReleased && new Date(p.firstReleased) > previousVisit
        ? `<span class="badge badge--new" title="${esc(t('First released {when}, since your last visit', { when: timeAgo(p.firstReleased) }))}">${esc(t('New'))}</span>`
        : `<span class="badge badge--updated" title="${esc(t('{what} released {when}, since your last visit', { what, when: timeAgo(latest) }))}">${esc(t('Updated'))}</span>`;
    }
    return `<span class="badges"><span class="badge"${p.version ? '' : ' hidden'}>${esc(p.version || '')}</span>${pre}${fresh}${label}</span>`;
  }

  function metaRow() {
    const items = [`<span class="meta" title="${esc(t('GitHub stars'))}" data-meta="stars">${icon('star')}${numberFormat.format(p.stars || 0)}<span class="sr-only"> ${esc(t('stars'))}</span></span>`];
    if (p.downloads != null) items.push(`<span class="meta" title="${esc(t('Downloads'))}" data-meta="downloads">${icon('download')}${numberFormat.format(p.downloads)}<span class="sr-only"> ${esc(t('downloads'))}</span></span>`);
    if (p.updated) items.push(`<span class="meta" title="${esc(t('Last update'))}">${icon('clock')}<span class="sr-only">${esc(t('updated'))} </span>${timeAgo(p.updated)}</span>`);
    return items.join('');
  }

  function chips() {
    const items = (p.platforms || []).map(name => `<li class="chip chip--${slug(name)}">${esc(t(name))}</li>`);
    for (const tag of p.tags || []) items.push(`<li class="chip chip--tag">${esc(t(tag))}</li>`);
    return items.length ? `<ul class="chips" aria-label="${esc(t('Works with'))}">${items.join('')}</ul>` : '';
  }

  function header() {
    const logo = p.logo
      ? `<div class="tile"><img src="${ROOT + esc(p.logo)}" alt="" width="84" height="84"></div>`
      : `<div class="tile tile--mono"><span class="grad">${esc(p.mono || p.name.slice(0, 2))}</span></div>`;
    const picture = p.scene || p.screenshot;
    const full = p.scene || p.screenshotFull || p.screenshot;
    return `
      <section class="project-hero">
        <div class="wrap">
          <a class="back-link" href="${esc(HOME)}#${esc(p.section || 'tools')}">${icon('back')}${esc(t('All projects'))}</a>
          <div class="project-hero__grid">
            <div>
              <div class="card__head">
                ${logo}
                <div class="card__heading">
                  <h1>${esc(p.name || p.repo)}</h1>
                  ${badges()}
                </div>
              </div>
              <p class="project-hero__lead">${esc(tagline())}</p>
              ${chips()}
              <div class="meta-row" id="meta">${metaRow()}</div>
              <div class="project-hero__links">
                <a href="${REPO_URL}" data-track="github">${icon('github')}${esc(t('Source on GitHub'))}</a>
                <a href="${REPO_URL}/issues/new/choose" data-track="report">${icon('flag')}${esc(t('Report a problem'))}</a>${p.playground ? `
                <a href="?tab=try" data-tab="try" data-track="playground-link">${icon('play')}${esc(t('Try it in your browser'))}</a>` : ''}
              </div>
            </div>
            ${p.scene && p.moreScenes ? scenes() : picture ? `
            <button class="card__shot project-shot" type="button" data-track="scene" data-full="${ROOT + esc(full)}"
                    data-caption="${esc(p.scene ? t('{name} · example scene with sample chat', { name: p.name }) : p.name)}" aria-label="${esc(t('Show a larger picture of {name}', { name: p.name }))}">
              <img src="${ROOT + esc(picture.replace(/(\.\w+)$/, p.scene ? '-thumb$1' : '$1'))}" alt="${esc(t(p.sceneAlt || p.name))}" width="960" height="540">
              <span class="zoom">${icon('expand')}</span>
            </button>` : ''}
          </div>
        </div>
      </section>
      ${install()}
      <div class="tabs-bar">
        <div class="wrap"><nav class="tabs" role="tablist" aria-label="${esc(t('Documents'))}" id="tabs"></nav></div>
      </div>
      <div class="wrap project-doc">
        <article class="md" id="doc" role="tabpanel"><p class="doc-status">${esc(t('Loading the documents from GitHub…'))}</p></article>
        <aside class="toc" id="toc" aria-label="${esc(t('On this page'))}"></aside>
      </div>`;
  }

  // A project that posts to several platforms shows its scene on each of them, one button per platform
  // (moreScenes in projects.js); setupScenes() switches between them.
  function scenes() {
    const list = [{ label: p.sceneLabel || 'Discord', scene: p.scene, sceneAlt: p.sceneAlt }, ...p.moreScenes];
    const slides = list.map((s, i) => `
              <button class="card__shot project-shot scenes__slide" type="button" data-track="scene" data-full="${ROOT + esc(s.scene)}"${i ? ' aria-hidden="true" tabindex="-1"' : ''}
                      data-caption="${esc(t('{name} on {platform} · example scene with sample chat', { name: p.name, platform: s.label }))}"
                      aria-label="${esc(t('Show a larger picture of {name} on {platform}', { name: p.name, platform: s.label }))}">
                <img src="${ROOT + esc(s.scene.replace(/(\.\w+)$/, '-thumb$1'))}" alt="${esc(t(s.sceneAlt || p.name))}" width="960" height="540"${i ? ' loading="lazy"' : ''}>
                <span class="zoom">${icon('expand')}</span>
              </button>`).join('');
    const buttons = list.map((s, i) => `
                <button class="scenes__tab chip chip--${slug(s.label)}" type="button" aria-pressed="${i ? 'false' : 'true'}" data-track="scene-${slug(s.label)}">${esc(s.label)}</button>`).join('');
    return `
            <div class="scenes" id="scenes">
              <div class="scenes__stage">${slides}
                <button class="scenes__arrow scenes__arrow--prev" type="button" aria-label="${esc(t('Previous platform'))}">${icon('back')}</button>
                <button class="scenes__arrow scenes__arrow--next" type="button" aria-label="${esc(t('Next platform'))}">${icon('arrow')}</button>
              </div>
              <div class="scenes__tabs" role="group" aria-label="${esc(t('Platform'))}">${buttons}
              </div>
            </div>`;
  }

  /* ---------- install ---------- */

  const STREAMING = ['Twitch', 'YouTube', 'Kick', 'Owncast', 'Rumble', 'Picarto', 'TikTok'];
  const SENDS_TO = ['Discord', 'Stoat', 'GameVox', 'ntfy', 'Windows'];
  const orList = list => list.length < 2 ? list.join('') : t('{list} or {last}', { list: list.slice(0, -1).join(', '), last: list[list.length - 1] });
  // "1 action", "12 actions"
  const count = (n, one, many) => esc(t(n === 1 ? one : many, { n: numberFormat.format(n) }));
  // "1.0.0-alpha.1" → "1.0": the release line, without a test build's suffix
  const versionLine = v => v.replace(/-.*/, '').replace(/^(\d+\.\d+)(\.0)+$/, '$1');
  // The tab of the project's guide: the setup guide, or a manual like TwitchSentry's.
  const GUIDE_TABS = { 'setup-guide.md': 'setup', 'manual.md': 'manual' };
  // On a phone the box would push the documents a screen down, so its lists fold away there.
  const FOLD = window.matchMedia('(max-width: 640px)').matches;
  const group = (title, body) => FOLD
    ? `<details class="install__group"><summary><h3>${title}</h3></summary>${body}</details>`
    : `<div class="install__group"><h3>${title}</h3>${body}</div>`;

  function needs() {
    const rows = [];
    // the oldest Streamer.bot it runs in: projects.js knows, the import string only carries the version Streamer.bot wrote into it
    const min = p.streamerbot || (FACTS && FACTS.min);
    const version = min && versionLine(min);
    if (p.streamerbot !== false && (min || FACTS)) {
      rows.push(['Streamer.bot', !min ? '' : FACTS && FACTS.made
        ? t('{version} or newer, made with {made}', { version, made: FACTS.made }) : t('{version} or newer', { version })]);
    }
    const streaming = (p.platforms || []).filter(name => STREAMING.includes(name));
    if (streaming.length) rows.push([t('Platform'), t('{list}, connected in Streamer.bot', { list: orList(streaming) })]);
    if ((p.tags || []).includes('OBS overlay')) rows.push(['OBS Studio', t('for the overlay, as a browser source')]);
    const sends = (p.tags || []).filter(name => SENDS_TO.includes(name));
    if (p.streamerbot !== false && sends.length) rows.push([t('Sends to'), orList(sends)]);
    for (const need of p.needs || []) rows.push([t(need.name), t(need.what)]);
    if (!FACTS && (p.platforms || []).includes('Windows')) rows.push(['Windows', (p.tags || []).includes('PowerShell') ? t('with PowerShell') : '']);
    return rows.map(([name, value]) => `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join('');
  }

  function adds() {
    if (!FACTS) return '';
    const items = [];
    const code = list => list.map(c => `<code>${esc(c)}</code>`).join(' ');
    if (FACTS.commands.length) {
      const first = FACTS.commands.slice(0, 8);
      const rest = FACTS.commands.slice(first.length);
      items.push(['terminal', `<b>${count(FACTS.commands.length, '{n} chat command', '{n} chat commands')}</b> <span class="install__list">${code(first)}${rest.length
        ? ` <details class="install__more"><summary>${esc(t('and {n} more', { n: rest.length }))}</summary>${code(rest)}</details>` : ''}</span>`
        + (FACTS.words.length ? `<span class="install__words">${esc(t('In the game: {words}', { words: FACTS.words.join(', ') }))}</span>` : '')]);
    } else if (FACTS.words.length) {
      items.push(['terminal', `<b>${esc(t('Chat words'))}</b> <span class="install__list">${code(FACTS.words)}</span>`]);
    }
    const withCode = FACTS.code !== FACTS.actions ? t('{n} with C# code, which you can read in Streamer.bot', { n: numberFormat.format(FACTS.code) })
      : t(FACTS.code === 1 ? 'with C# code, which you can read in Streamer.bot' : 'each with C# code, which you can read in Streamer.bot');
    items.push(['code', `<b>${count(FACTS.actions, '{n} action', '{n} actions')}</b> <span>${esc(withCode)}</span>`]);
    if (FACTS.timers) items.push(['clock', `<b>${count(FACTS.timers, '{n} timer', '{n} timers')}</b>`]);
    const online = FACTS.sites.length
      ? FACTS.updateCheck ? t('{sites}, and GitHub to look for updates', { sites: FACTS.sites.join(', ') }) : FACTS.sites.join(', ')
      : t(FACTS.updateCheck ? 'Only GitHub, to look for updates' : 'None');
    items.push(['globe', `<b>${esc(t('Online services'))}</b> <span>${esc(online)}</span>`]);
    const read = FACTS.version
      ? t('Read from the import string (v{version}). The services are the web addresses its C# code calls, found automatically.', { version: FACTS.version })
      : t('Read from the import string. The services are the web addresses its C# code calls, found automatically.');
    return group(esc(t('What this import adds')), `
            <ul class="install__adds">${items.map(([name, html]) => `<li>${icon(name)}<div>${html}</div></li>`).join('')}</ul>
            <p class="install__note">${esc(read)}</p>`);
  }

  // The version the copy button gives, where it is not the one the download button gives.
  function importNote() {
    if (!FACTS || !FACTS.version || !p.version || FACTS.version === p.version.replace(/^v/i, '')) return '';
    return esc(t('The import string is v{string}, the download {download}.', { string: FACTS.version, download: p.version }));
  }

  function install() {
    const guide = p.guide && GUIDE_TABS[p.guide.href.toLowerCase()];
    const hasGuide = guide && filesOf(DOCS.find(doc => doc.id === guide)).length > 0;
    // "Follow the setup guide.", with a link to its tab where the page has one
    const follow = esc(t(guide === 'manual' ? 'Follow the {a}manual{/a}.' : 'Follow the {a}setup guide{/a}.'))
      .replace('{a}', hasGuide ? `<a href="?tab=${guide}" data-tab="${guide}" data-track="install-guide">` : '')
      .replace('{/a}', hasGuide ? '</a>' : '');
    const download = p.download === false ? ''
      : `<a class="btn btn--primary" href="${esc(p.download || `${REPO_URL}/releases/latest`)}" data-track="download">${icon('download')}${esc(t(p.downloadLabel || 'Download'))}</a>`;
    const steps = FACTS || fileIn(IMPORT_FILE)
      ? [esc(t('Download the file or copy the import string.')), esc(t('In Streamer.bot click Import, then drop in the file or paste the string.')), follow]
      : [esc(t('Download it.')), follow];
    return `
      <section class="wrap install" aria-labelledby="install-title">
        <div class="install__box">
          <div class="install__start">
            <h2 class="install__title" id="install-title">${esc(t('Install'))}</h2>
            <div class="install__actions">
              ${download}
              <button class="btn btn--ghost" type="button" data-copy-import data-track="import-string" hidden>${icon('copy')}${esc(t('Copy import string'))}</button>
            </div>
            <p class="install__note" id="import-note">${importNote()}</p>
            <ol class="install__steps">${steps.map(step => `<li>${step}</li>`).join('')}</ol>
          </div>
          ${group(esc(t('What you need')), `<dl class="install__needs">${needs()}</dl>`)}${adds()}
        </div>
      </section>`;
  }

  /* ---------- live numbers ---------- */

  // Asked for once, used by the numbers in the header and by the Changelog tab.
  let releasesRequest = null;
  const releases = () => releasesRequest || (releasesRequest =
    fetch(`${API}/repos/${user}/${repo}/releases?per_page=100`).then(res => res.ok ? res.json() : Promise.reject(res.status)));

  async function refreshNumbers() {
    let live = null;
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (cached && cached.site === SITE_STAMP && Date.now() - cached.time < CACHE_TTL) live = cached.live.find(l => l.name.toLowerCase() === repo.toLowerCase());
    } catch (e) { /* no cache */ }
    if (!live) {
      try {
        const [r, list] = await Promise.all([
          fetch(`${API}/repos/${user}/${repo}`).then(res => res.ok ? res.json() : Promise.reject(res.status)),
          releases().catch(() => null),
        ]);
        const stable = list && list.find(rel => !rel.draft && !rel.prerelease);
        const newest = list && list.find(rel => !rel.draft);
        const published = list ? list.filter(rel => !rel.draft).map(rel => rel.published_at).sort() : [];
        live = {
          description: r.description,
          stars: r.stargazers_count,
          pushed: r.pushed_at,
          version: stable ? stable.tag_name : null,
          released: stable ? stable.published_at : null,
          firstReleased: published[0] || null,
          pre: newest && newest.prerelease ? { version: newest.tag_name, released: newest.published_at } : null,
          downloads: list && list.reduce((sum, rel) => sum + rel.assets.reduce((n, a) => n + a.download_count, 0), 0),
        };
      } catch (e) { return null; }
    }
    if (live.description) {
      p.tagline = live.description;
      $('.project-hero__lead').textContent = tagline();
    }
    p.stars = live.stars;
    p.updated = live.pushed;
    if (live.downloads != null) p.downloads = live.downloads;
    if (live.version) p.version = live.version;
    p.released = live.released;
    p.firstReleased = live.firstReleased;
    p.pre = live.pre;
    // only pre-releases so far: GitHub's "latest" link would find nothing
    const button = $('.install [data-track="download"]');
    if (live.pre && !live.version && !p.download && button) button.href = `${REPO_URL}/releases/tag/${encodeURIComponent(live.pre.version)}`;
    $('#meta').innerHTML = metaRow();
    $('.project-hero .badges').outerHTML = badges();
    $('#import-note').innerHTML = importNote();
    return live;
  }

  // A release published after update-pages.js wrote this page. The job runs every hour, but GitHub
  // starts it hours late at times, and until then the page would show the changelog from before.
  function newerRelease(live) {
    if (BUILT_RELEASE == null || !live || !PRERENDERED.length) return false;
    const newest = live.pre ? live.pre.version : live.version;
    return newest != null && newest !== BUILT_RELEASE;
  }

  // 🎉 when this project's downloads or stars pass a round number (milestones.js)
  async function celebrate() {
    if (!window.Milestones) return;
    const history = await fetch(HISTORY_URL).then(res => res.ok ? res.json() : Promise.reject(res.status));
    const name = repo.toLowerCase();
    for (const kind of ['downloads', 'stars']) {
      const meta = $(`#meta [data-meta="${kind}"]`);
      if (!meta) continue;
      window.Milestones.celebrate({
        id: name,
        kind,
        days: kind === 'stars' ? history.stars : history.days,
        pick: day => day[name],
        now: p[kind],
        place: chip => meta.after(chip),
      });
    }
  }

  /* ---------- import string ---------- */

  async function importString() {
    const text = await fetch(RAW + (fileIn(IMPORT_FILE) || IMPORT_FILE)).then(res => res.ok ? res.text() : Promise.reject(res.status));
    const block = text.match(/```[^\n]*\n([\s\S]*?)```/);
    const value = block ? block[1].replace(/\s+/g, '') : '';
    if (!value.startsWith('U0JBR')) throw new Error('no import string');
    return value;
  }

  function toast(message) {
    let box = $('.toast');
    if (!box) {
      box = document.createElement('div');
      box.className = 'toast';
      box.setAttribute('role', 'status');
      document.body.appendChild(box);
    }
    box.textContent = message;
    box.classList.add('is-on');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => box.classList.remove('is-on'), 4000);
  }

  async function setupImportString() {
    const button = $('[data-copy-import]');
    const file = fileIn(IMPORT_FILE);
    if (!file) return;
    if (!FILES) {
      const head = await fetch(RAW + file, { method: 'HEAD' }).catch(() => null);
      if (!head || !head.ok) return;
    }
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        // Safari only allows the clipboard during the click, so the text is handed over as a promise.
        if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
          const blob = importString().then(text => new Blob([text], { type: 'text/plain' }));
          await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
        } else {
          await navigator.clipboard.writeText(await importString());
        }
        toast(t('Import string copied. In Streamer.bot click Import and paste it.'));
      } catch (e) {
        toast(t('Copying did not work here. The import string is in the repository on GitHub.'));
      }
    });
  }

  /* ---------- documents ---------- */

  // every tab: { id, label, file } and its markdown `text` or ready `html`
  let available = [];
  // A line `<!-- tab: Setup -->` in a document starts the tab "Setup" there; GitHub does not show
  // the line. Sections with the same name share a tab, and the document's own name (Overview for
  // the README) leads back to its first one.
  const TAB_MARKER = /^<!--[ \t]*tab:[ \t]*(.+?)[ \t]*-->[ \t]*\r?$/gim;

  function dirOf(file) {
    return file.includes('/') ? file.slice(0, file.lastIndexOf('/') + 1) : '';
  }

  // GitHub's heading anchors: lower case, punctuation and emoji dropped, each space a hyphen.
  function anchorFor(text, used) {
    let id = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const base = id;
    for (let n = 1; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  }

  // `path` is relative to the folder of the document it appears in, so ../FAQ.md works too.
  function docForPath(path, from) {
    const file = anyLanguage(decodeURIComponent(new URL(path || 'README.md', `https://repo/${dirOf(from)}`).pathname.slice(1)));
    const places = DOCS.map(doc => placesOf(doc).map(anyLanguage)).find(list => list.includes(file)) || [file];
    return available.find(d => places.includes(anyLanguage(d.file)));
  }

  // The tab of a split document that holds the heading `anchor`; `doc` itself otherwise.
  function partWith(doc, anchor) {
    if (!anchor || !doc.anchors) return doc;
    try { anchor = decodeURIComponent(anchor); } catch (e) { /* keep it as it is */ }
    return available.find(d => d.file === doc.file && d.anchors && d.anchors.has(anchor)) || doc;
  }

  function headingsOf(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = window.DOMPurify.sanitize(html);
    return [...tpl.content.querySelectorAll('h1, h2, h3, h4')].map(h => h.textContent);
  }

  // Cuts a document at its tab markers (update-pages.js does the same for the pages it writes).
  function splitDoc(doc, text, taken) {
    const pieces = text.split(TAB_MARKER);
    const parts = [{ ...doc, text: pieces[0] }];
    for (let i = 1; i < pieces.length; i += 2) {
      const label = pieces[i];
      // "Overview" in an English document, "Übersicht" in a German one
      let part = parts.find(x => [x.label, t(x.label)].some(name => name.toLowerCase() === label.toLowerCase()));
      if (!part) {
        const base = label.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'tab';
        let id = base;
        for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
        taken.add(id);
        parts.push(part = { ...doc, id, label, text: '' });
      }
      part.text += '\n\n' + pieces[i + 1];
    }
    return parts;
  }

  // The tabs of a document cut in several know their heading anchors, numbered across the whole
  // document as on GitHub, so links to them open the right tab.
  function withAnchors(parts) {
    for (const file of new Set(parts.map(part => part.file))) {
      const same = parts.filter(part => part.file === file);
      if (same.length < 2) continue;
      const used = new Set();
      for (const part of same) {
        part.usedBefore = new Set(used);
        part.anchors = new Set(headingsOf(part.html).map(h => anchorFor(h, used)));
      }
    }
    return parts;
  }

  function removeIfEmpty(el) {
    while (el && el !== null && el.parentNode && !el.textContent.trim() && !el.querySelector('img, table, pre, hr')) {
      const parent = el.parentNode;
      el.remove();
      el = parent.nodeType === 1 && parent.tagName !== 'TEMPLATE' ? parent : null;
    }
  }

  // Without a CHANGELOG.md the Changelog tab shows the release notes from GitHub, and for a
  // project without releases its commit history.
  async function changelogFromGitHub() {
    const fallback = `<p>${linked(t('The changelog could not be loaded right now. See the {a}releases on GitHub{/a}.'), `${REPO_URL}/releases`)}</p>`;
    const list = await releases().catch(() => null);
    if (!list) return fallback;
    const published = list.filter(r => !r.draft);
    if (published.length) {
      // headings inside the notes move down two levels, below the version headings
      const demote = token => { if (token.type === 'heading') token.depth = Math.min(token.depth + 2, 6); };
      return `<p>${linked(t('From the {a}releases on GitHub{/a}.'), `${REPO_URL}/releases`)}</p>` + published.map(r => {
        let name = (r.name || '').trim();
        if (name.toLowerCase().startsWith(r.tag_name.toLowerCase())) name = name.slice(r.tag_name.length).replace(/^\s*[-–—:|]\s*/, '');
        return `<h2${r.prerelease ? ' data-prerelease' : ''}>${esc(r.tag_name)}${name ? ` — ${esc(name)}` : ''}</h2>`
          + `<p class="release__date">${dateFormat.format(new Date(r.published_at))}${r.prerelease ? ` · ${esc(t('pre-release'))}` : ''}</p>`
          + window.marked.parse(r.body || '', { gfm: true, walkTokens: demote });
      }).join('');
    }
    const commits = await fetch(`${API}/repos/${user}/${repo}/commits?per_page=100`).then(res => res.ok ? res.json() : null).catch(() => null);
    if (!commits) return fallback;
    const days = new Map();
    for (const c of commits) {
      if (c.parents.length > 1) continue; // a merge only repeats the commits it brings in
      const day = dateFormat.format(new Date(c.commit.author.date));
      if (!days.has(day)) days.set(day, []);
      days.get(day).push(`<li><a href="${esc(c.html_url)}">${esc(c.commit.message.split('\n')[0])}</a></li>`);
    }
    return `<p>${linked(t('{name} has no releases, so this is its {a}commit history{/a} on GitHub.', { name: p.name }), `${REPO_URL}/commits/main`)}</p>`
      + [...days].map(([day, items]) => `<h2>${day}</h2><ul>${items.join('')}</ul>`).join('');
  }

  // Changelogs: every version folds away under its heading, except the newest one
  // (and anything unreleased or pre-release above it).
  function foldVersions(root) {
    let latest = true;
    for (const h of [...root.children].filter(el => el.tagName === 'H2')) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      details.className = 'release';
      h.replaceWith(details);
      summary.appendChild(h);
      details.appendChild(summary);
      while (details.nextSibling && details.nextSibling.nodeName !== 'H2') details.appendChild(details.nextSibling);
      while (details.lastElementChild && details.lastElementChild.tagName === 'HR') details.lastElementChild.remove();
      if (!latest) continue;
      details.open = true;
      // GitHub's pre-release tick for release notes, the usual names in a CHANGELOG.md
      if (h.hasAttribute('data-prerelease') || /unreleased|-(alpha|beta|rc|pre)\b/i.test(h.textContent)) continue;
      summary.insertAdjacentHTML('beforeend', `<span class="badge">${esc(t('Latest'))}</span>`);
      latest = false;
    }
  }

  // Opens the folded version a link or address points into.
  function reveal(target) {
    const details = target.closest('details');
    if (details) details.open = true;
  }

  function render(doc) {
    const html = window.DOMPurify.sanitize(doc.html, { ADD_ATTR: ['align'] });
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const root = tpl.content;
    const base = RAW + dirOf(doc.file);

    // Pictures: badges go (the header already shows version and downloads), GitHub
    // "blob" links become direct file links, relative paths point into the repository.
    let firstHeadingSeen = false;
    for (const el of root.querySelectorAll('h1, h2, img')) {
      if (el.tagName !== 'IMG') { firstHeadingSeen = true; continue; }
      let src = el.getAttribute('src') || '';
      if (/^https?:\/\/img\.shields\.io\//i.test(src)) {
        const parent = el.parentNode;
        el.remove();
        removeIfEmpty(parent);
        continue;
      }
      const blob = src.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/([^/]+)\/([^?#]+)/i);
      if (blob) src = `https://raw.githubusercontent.com/${blob[1]}/${blob[2]}/${blob[3]}/${blob[4]}`;
      else if (!/^(https?:|data:)/i.test(src)) src = new URL(src, base).href;
      // the big logo at the top of a README repeats the header
      if (doc.id === 'overview' && !firstHeadingSeen && src.startsWith('https://raw.githubusercontent.com/')) {
        const parent = el.parentNode;
        el.remove();
        removeIfEmpty(parent);
        continue;
      }
      el.setAttribute('src', src);
      el.setAttribute('loading', 'lazy');
      el.setAttribute('decoding', 'async');
    }

    // Links: other documents of this page open as tabs, other repository files on GitHub.
    for (const a of root.querySelectorAll('a[href]')) {
      const href = a.getAttribute('href');
      if (href.startsWith('#')) {
        // a heading in another tab of the same document
        const part = partWith(doc, href.slice(1));
        if (part !== doc) {
          a.setAttribute('href', `?tab=${part.id}${href}`);
          a.dataset.tab = part.id;
          a.dataset.anchor = href.slice(1);
        }
        continue;
      }
      let path = null;
      let from = doc.file;
      let hash = '';
      // links to a file of this repository on GitHub (an empty path after /tree/main is the README)
      const own = href.match(new RegExp(`^https://github\\.com/${user}/${repo}/(?:blob|tree)/[^/]+/?([^#?]*)(#.*)?$`, 'i'));
      if (own) { path = own[1]; hash = own[2] || ''; from = ''; }
      else if (!/^[a-z][a-z0-9+.-]*:/i.test(href)) { [path, hash = ''] = href.split(/(?=#)/); }
      if (path === null) continue;
      const file = docForPath(path, from);
      if (own && !file) continue;
      if (file) {
        const target = partWith(file, hash.slice(1));
        a.setAttribute('href', `?tab=${target.id}${hash}`);
        a.dataset.tab = target.id;
        a.dataset.anchor = hash.slice(1);
      } else {
        a.setAttribute('href', `${REPO_URL}/blob/main/${dirOf(doc.file)}${path}${hash}`);
      }
    }

    // Anchors on headings, so links like Manual.md#link-filter land in the right place.
    const used = new Set(doc.usedBefore);
    for (const h of root.querySelectorAll('h1, h2, h3, h4')) h.id = anchorFor(h.textContent, used);

    // Tables scroll sideways on small screens instead of widening the page.
    for (const table of root.querySelectorAll('table')) {
      const wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      table.replaceWith(wrap);
      wrap.appendChild(table);
    }

    if (doc.id === 'changelog') foldVersions(root);

    // A README often opens with rules and empty space once the logo and badges are gone,
    // and with the project's name, which the header above already shows.
    const leading = el => el.tagName === 'HR' || !el.textContent.trim() && !el.querySelector('img')
      || doc.id === 'overview' && el.tagName === 'H1';
    while (root.firstElementChild && leading(root.firstElementChild)) root.firstElementChild.remove();
    // a tab of a split document ends with the rule before the next one
    while (root.lastElementChild && root.lastElementChild.tagName === 'HR') root.lastElementChild.remove();

    const article = $('#doc');
    article.replaceChildren(root);
    article.setAttribute('aria-labelledby', `tab-${doc.id}`);
    // on the German page, a document its repository has in English only is marked as English
    if (lang === 'de' && doc.lang !== 'de') article.lang = 'en';
    else article.removeAttribute('lang');
    buildToc(article);
  }

  function buildToc(article) {
    const headings = [...article.querySelectorAll('h1, h2')];
    const toc = $('#toc');
    if (headings.length < 3) { toc.innerHTML = ''; return; }
    toc.innerHTML = `<p class="toc__title">${esc(t('On this page'))}</p>` + headings.map(h =>
      `<a class="toc__${h.tagName.toLowerCase()}" href="#${esc(h.id)}">${esc(h.textContent.trim())}</a>`).join('');
  }

  // The "Try it" tab: the playground and the game's rules load the first time it opens, and the
  // table stays as it was while another tab shows, so a hand in play is still there on the way back.
  let playground = null;
  const loadScript = src => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });

  function showPlayground(article) {
    if (!playground) {
      playground = document.createElement('div');
      playground.innerHTML = `<p class="doc-status">${esc(t('Setting up the game…'))}</p>`;
      // the game's overlay sits beside the English page; the German page shows the same one
      const overlay = p.playground.overlay ? `${ROOT}${p.page}playground.html` : null;
      loadScript(`${ROOT}assets/js/playground.js`)
        .then(() => loadScript(`${ROOT}assets/js/playground/${p.page.split('/')[1]}.js`))
        .then(() => window.Playground.mount(playground, { game: window.PlaygroundGames[repo], overlay, name: p.name, track: repo }))
        .catch(() => { playground.innerHTML = `<p class="doc-status">${esc(t('The playground could not be loaded. Please try again later.'))}</p>`; });
    }
    article.classList.remove('md');
    article.removeAttribute('lang');
    article.replaceChildren(playground);
    $('#toc').innerHTML = '';
  }

  let current = null;

  function selectTab(id) {
    const bar = $('#tabs');
    for (const tab of bar.querySelectorAll('.tab')) {
      const on = tab.dataset.tab === id;
      tab.setAttribute('aria-selected', on);
      tab.tabIndex = on ? 0 : -1;
      // on a narrow screen the row scrolls sideways; keep the chosen tab in view
      if (on) {
        const t = tab.getBoundingClientRect();
        const b = bar.getBoundingClientRect();
        bar.scrollLeft += t.left - b.left - (b.width - t.width) / 2;
      }
    }
  }

  function showTab(id, anchor, push) {
    if (!available.length) return;
    // an address like /#-setup from before a document was split still finds its heading
    const doc = partWith(available.find(d => d.id === id) || available[0], anchor);
    current = doc.id;
    selectTab(doc.id);
    const article = $('#doc');
    if (doc.playground) {
      showPlayground(article);
    } else {
      article.classList.add('md');
      render(doc);
    }
    article.setAttribute('aria-labelledby', `tab-${doc.id}`);
    const url = (doc.id === 'overview' ? location.pathname : `?tab=${doc.id}`) + (anchor ? `#${anchor}` : '');
    history[push ? 'pushState' : 'replaceState'](null, '', url);
    let heading = anchor;
    try { heading = decodeURIComponent(anchor); } catch (e) { /* keep it as it is */ }
    const target = heading && document.getElementById(heading);
    if (target) { reveal(target); target.scrollIntoView(); }
    else if (push) $('.tabs-bar').scrollIntoView();
  }

  // From the page where update-pages.js put them, from GitHub otherwise or when `fromGitHub`.
  async function loadDocs(fromGitHub = false) {
    let found;
    if (PRERENDERED.length && !fromGitHub) {
      found = PRERENDERED;
      // no changelog and no releases when the page was written: the commit history, live
      if (!found.some(doc => doc.id === 'changelog')) found.push({ ...DOCS.find(doc => doc.id === 'changelog'), html: await changelogFromGitHub() });
    } else {
      let failed = false;
      const loaded = (await Promise.all(DOCS.map(async doc => {
        let file = null;
        let res = null;
        for (file of filesOf(doc)) {
          res = await fetch(RAW + file).catch(() => null);
          // not at this place: the next one
          if (!res || res.status !== 404) break;
        }
        if (res && res.ok) return { ...doc, file, lang: isGerman(file) ? 'de' : 'en', text: await res.text() };
        if (file) failed = true;
        if (doc.id === 'changelog') return { ...doc, html: await changelogFromGitHub() };
        return null;
      }))).filter(Boolean);
      // the documents on the page are better than some of them
      if (fromGitHub && failed) return;
      const taken = new Set(loaded.map(doc => doc.id));
      found = loaded.flatMap(doc => doc.text != null ? splitDoc(doc, doc.text, taken) : [doc]);
      for (const doc of found) if (doc.html == null) doc.html = window.marked.parse(doc.text, { gfm: true });
    }
    available = withAnchors(found);
    // the playground of a game, right after its overview
    if (p.playground && available.length) available.splice(1, 0, { id: 'try', label: 'Try it', file: '', playground: true });
    if (!available.length) {
      $('#doc').innerHTML = `<p class="doc-status">${linked(t('The documents could not be loaded. {a}Read them on GitHub{/a}.'), REPO_URL)}</p>`;
      return;
    }
    // a tab's name in the page's language; the German page was written with German names already
    $('#tabs').innerHTML = available.map(doc =>
      `<button class="tab" type="button" role="tab" id="tab-${doc.id}" data-tab="${doc.id}" data-track="tab-${doc.id}" aria-controls="doc">${esc(t(doc.label))}</button>`).join('');
    if (!fromGitHub) {
      const params = new URLSearchParams(location.search);
      showTab(params.get('tab') || 'overview', location.hash.slice(1), false);
    } else if (current === 'try') {
      // a game in the playground goes on
      selectTab(current);
    } else {
      // the tab in front again, where the reader is
      const y = scrollY;
      showTab(current, location.hash.slice(1), false);
      scrollTo({ top: y, behavior: 'instant' });
    }
  }

  /* ---------- page chrome ---------- */

  function setupEvents() {
    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-tab], .tab');
      if (!link) return;
      event.preventDefault();
      showTab(link.dataset.tab, link.dataset.anchor, true);
    });
    $('#tabs').addEventListener('keydown', event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      const tabs = [...document.querySelectorAll('.tab')];
      const next = tabs[(tabs.indexOf(document.activeElement) + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      showTab(next.dataset.tab, '', true);
    });
    // Back and forward switch tabs again; jumps within the same document need no re-render.
    window.addEventListener('popstate', () => {
      const id = new URLSearchParams(location.search).get('tab') || 'overview';
      if (id !== current) showTab(id, location.hash.slice(1), false);
    });
    // a link to a heading inside a folded version opens that version first
    window.addEventListener('hashchange', () => {
      const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target && target.closest('details:not([open])')) { reveal(target); target.scrollIntoView(); }
    });
  }

  function setupTheme() {
    const toggle = $('#theme-toggle');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const apply = (theme, save) => {
      document.documentElement.dataset.theme = theme;
      toggle.setAttribute('aria-label', t(theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'));
      if (themeColor) themeColor.content = theme === 'dark' ? '#0f0f10' : '#ececea';
      if (save) {
        try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
      }
    };
    apply(document.documentElement.dataset.theme, false);
    toggle.addEventListener('click', () => apply(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));
  }

  function setupLightbox() {
    const dialog = $('#lightbox');
    const img = dialog.querySelector('img');
    const caption = dialog.querySelector('.lightbox__caption');
    document.addEventListener('click', event => {
      const trigger = event.target.closest('[data-full]');
      if (!trigger) return;
      img.style.width = img.style.height = '';
      img.src = trigger.dataset.full;
      img.alt = trigger.querySelector('img')?.alt || '';
      caption.textContent = trigger.dataset.caption || '';
      dialog.showModal();
    });
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => img.removeAttribute('src'));
  }

  // The platform slider of scenes(): the buttons and arrows switch, and until someone does, it moves on
  // by itself every few seconds (not with reduced motion, and not while the pointer or focus is on it).
  function setupScenes() {
    const box = $('#scenes');
    if (!box) return;
    const slides = [...box.querySelectorAll('.scenes__slide')];
    const tabs = [...box.querySelectorAll('.scenes__tab')];
    let current = 0;
    let timer = null;
    const show = i => {
      current = (i + slides.length) % slides.length;
      slides.forEach((slide, n) => {
        const on = n === current;
        slide.classList.toggle('is-on', on);
        slide.toggleAttribute('aria-hidden', !on);
        slide.tabIndex = on ? 0 : -1;
        if (on) slide.querySelector('img').loading = 'eager';
      });
      tabs.forEach((tab, n) => tab.setAttribute('aria-pressed', String(n === current)));
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const pick = i => { stop(); show(i); };
    tabs.forEach((tab, n) => tab.addEventListener('click', () => pick(n)));
    box.querySelector('.scenes__arrow--prev').addEventListener('click', () => pick(current - 1));
    box.querySelector('.scenes__arrow--next').addEventListener('click', () => pick(current + 1));
    box.querySelector('.scenes__tabs').addEventListener('keydown', event => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      event.preventDefault();
      pick(current + step);
      tabs[current].focus();
    });
    show(0);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let paused = false;
    box.addEventListener('pointerenter', () => { paused = true; });
    box.addEventListener('pointerleave', () => { paused = false; });
    box.addEventListener('focusin', () => { paused = true; });
    box.addEventListener('focusout', () => { paused = false; });
    timer = setInterval(() => { if (!paused && !document.hidden) show(current + 1); }, 5000);
  }

  // Same statistics as the start page (see privacy.html), with the project on every click.
  function setupStats() {
    if (!stats || !stats.websiteId) return;
    const script = document.createElement('script');
    script.defer = true;
    script.src = stats.script;
    script.dataset.websiteId = stats.websiteId;
    if (stats.domain) script.dataset.domains = stats.domain;
    document.head.appendChild(script);
    document.addEventListener('click', event => {
      const el = event.target.closest('[data-track]');
      if (el && window.umami) window.umami.track(el.dataset.track, { project: repo });
    });
  }

  $('#main').innerHTML = header();
  document.title = `${p.name} · aaskjer`;
  setupTheme();
  setupLightbox();
  setupScenes();
  setupEvents();
  setupStats();
  $('#year').textContent = new Date().getFullYear();
  const numbers = refreshNumbers();
  numbers.then(celebrate).catch(() => { /* no daily counts: nothing to celebrate */ });
  setupImportString();
  Promise.all([numbers, loadDocs()]).then(([live]) => { if (newerRelease(live)) return loadDocs(true); })
    .catch(() => { /* the documents on the page stay */ });
})();
