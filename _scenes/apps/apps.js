/*
 * The browser window and the chat app every chat scene shares, so that Discord, Stoat and GameVox
 * look the same in every picture and only the messages change.
 *
 * A scene holds one element per window:
 *
 *   <div class="win" data-channel="live-now" style="left: 28px; top: 28px; width: 1544px; height: 844px">
 *     <template data-app="discord"> the messages, in Discord's markup (apps/discord.css) </template>
 *     <template data-app="stoat"> ... </template>
 *     <template data-app="gamevox"> ... </template>
 *   </div>
 *
 * ?app=stoat picks the template (Discord without one); render.ps1 asks for it with a scene named
 * "suto@stoat". The server, its channels and members, the window's tabs and toolbar come from
 * here. data-members="on" or "off" shows or hides the member list (by default it shows from
 * 1300px up); data-zoom scales the window like Windows' display scaling (1 by default).
 */
(function () {
  'use strict';

  const wanted = new URLSearchParams(location.search).get('app');
  const ROOT = '../';
  const AVATAR = ROOT + 'assets/img/avatar.png';

  const SERVER = "aaskjer's Community";
  const CHANNELS = [
    ['Streams', [
      ['live-now', 'Go-live announcements'],
      ['stream-friends', 'When our streamer friends go live'],
    ]],
    ['Community', [
      ['general', 'Hang out and chat'],
      ['clips', 'The best moments from the streams'],
      ['suggestions', 'Ideas from chat, straight from the stream'],
      ['free-games', 'Free games and deals, kept up to date by GameCheck'],
    ]],
  ];
  // the viewers of the scenes' chats, with their name colours
  const MEMBERS = [
    ['CozyKoala', '#1e90ff'], ['LunaByte', '#da70d6'], ['MossyMoth', '#9acd32'],
    ['NovaRush', '#2e9b27'], ['PixelPanda', '#ff7f50'], ['RustyRaccoon', '#c9a227'],
  ];
  // other servers in the server list
  const GUILDS = [['GN', '#3f8f5f'], ['TL', '#a2563a'], ['PX', '#46629b']];

  const topic = name => (CHANNELS.flatMap(g => g[1]).find(c => c[0] === name) || [name, ''])[1];
  const face = (name, colour, cls) => `<i class="${cls}" style="--a:${colour}">${name[0]}</i>`;

  /* ---------- icons ---------- */

  const svg = (body, size = 20, view = 24) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 ${view} ${view}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const fill = (body, size = 20, view = 24) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 ${view} ${view}" fill="currentColor" aria-hidden="true">${body}</svg>`;

  const I = {
    back: s => svg('<path d="M19 12H5M11 6l-6 6 6 6"/>', s),
    forward: s => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', s),
    reload: s => svg('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', s),
    tune: s => svg('<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>', s),
    star: s => svg('<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>', s),
    puzzle: s => svg('<path d="M9 4h4v2a2 2 0 1 0 4 0V4h3v6h-2a2 2 0 1 0 0 4h2v6h-6v-2a2 2 0 1 0-4 0v2H4v-6h2a2 2 0 1 0 0-4H4V4z"/>', s),
    kebab: s => fill('<circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/>', s),
    chevDown: s => svg('<path d="m6 9 6 6 6-6"/>', s),
    chevRight: s => svg('<path d="m9 6 6 6-6 6"/>', s),
    x: s => svg('<path d="M7 7l10 10M17 7 7 17"/>', s),
    plus: s => svg('<path d="M12 5v14M5 12h14"/>', s),
    hash: s => svg('<path d="M10 4 8 20M16 4l-2 16M5 9h15M4 15h15"/>', s),
    bell: s => svg('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', s),
    pin: s => svg('<path d="M15 3 21 9l-3 1-4 4 1 5-2 1-9-9 1-2 5 1 4-4z"/><path d="m3 21 5-5"/>', s),
    people: s => svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>', s),
    threads: s => svg('<path d="M4 5h16v10H9l-5 4zM9 9h7M9 12h4"/>', s),
    search: s => svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>', s),
    inbox: s => svg('<path d="M3 13h5l1.5 3h5L16 13h5M5 5h14l2 8v6H3v-6z"/>', s),
    help: s => svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.5v.01"/>', s),
    mic: s => svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', s),
    headset: s => svg('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>', s),
    cog: s => svg('<circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.7M12 18.8v2.7M4.7 4.7l1.9 1.9M17.4 17.4l1.9 1.9M2.5 12h2.7M18.8 12h2.7M4.7 19.3l1.9-1.9M17.4 6.6l1.9-1.9"/>', s),
    plusCircle: s => fill('<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 11v4h-2v-4H7v-2h4V7h2v4h4v2z"/>', s),
    gift: s => svg('<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8C9 8 7.5 6.5 8 5s3-1.5 4 3c1-4.5 3.5-4.5 4-3s-1 3-4 3"/>', s),
    gif: s => svg('<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 10H8a1.5 1.5 0 0 0-1.5 1.5v1A1.5 1.5 0 0 0 8 14h2v-2H9M13 10v4M16 14v-4h2.5M16 12h2"/>', s),
    sticker: s => svg('<path d="M20 13V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h6zM13 20v-4a3 3 0 0 1 3-3h4"/>', s),
    smile: s => svg('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5v.01M15 9.5v.01"/>', s),
    compass: s => svg('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>', s),
    home: s => svg('<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', s),
    cloud: s => fill('<path d="M7 19a5 5 0 0 1-.6-10A6.5 6.5 0 0 1 19 9.5 4.8 4.8 0 0 1 18.5 19z"/>', s),
    send: s => fill('<path d="M3 20.5V14l8-2-8-2V3.5L22 12z"/>', s),
    link: s => svg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>', s),
    doc: s => fill('<path d="M6 2h8l5 5v15H6zm7 1.5V8h4.5zM8.5 11h8v1.5h-8zm0 3.5h8V16h-8zm0 3.5h5v1.5h-5z"/>', s),
    folder: s => svg('<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>', s),
    bars: s => svg('<rect x="4" y="5" width="4" height="14" rx="1"/><rect x="10" y="9" width="4" height="10" rx="1"/><rect x="16" y="5" width="4" height="14" rx="1"/>', s),
    calendar: s => svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', s),
    pulse: s => svg('<path d="M3 12h4l3-7 4 14 3-7h4"/>', s),
    apps: s => svg('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>', s),
    megaphone: s => svg('<path d="M4 10v4h3l7 4V6L7 10zM18 9a4 4 0 0 1 0 6"/>', s),
    speaker: s => svg('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7"/>', s),
    book: s => svg('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><circle cx="12" cy="10" r="2"/><path d="M9 15.5a3 3 0 0 1 6 0"/>', s),
    dice: s => svg('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9v.01M15 9v.01M12 12v.01M9 15v.01M15 15v.01"/>', s),
    note: s => svg('<path d="M10 18V5l8-2v12"/><circle cx="7.5" cy="18" r="2.5"/><circle cx="15.5" cy="15" r="2.5"/>', s),
    bulb: s => svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>', s),
    chevrons: s => svg('<path d="m7 7 5 5-5 5M13 7l5 5-5 5"/>', s),
    heart: s => fill('<path d="M12 20.5 4.4 13a4.8 4.8 0 0 1 7.6-6 4.8 4.8 0 0 1 7.6 6z"/>', s),
  };

  /* ---------- favicons ---------- */

  const FAV = {
    discord: '<svg class="fav" viewBox="0 0 24 24"><path fill="#5865f2" d="M19.3 5.3A17 17 0 0 0 15 4l-.5 1a15.8 15.8 0 0 0-5 0L9 4a17 17 0 0 0-4.3 1.3C2 9.4 1.3 13.4 1.6 17.3a17 17 0 0 0 5.3 2.7l1.1-1.8-1.7-.8.4-.3a12 12 0 0 0 10.6 0l.4.3-1.7.8 1.1 1.8a17 17 0 0 0 5.3-2.7c.4-4.5-.7-8.5-3.1-12zM8.5 14.9c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm7 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>',
    stoat: '<svg class="fav" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#fff"/><path fill="#1b1b21" d="M3.2 9.6c.6-2.9 3-4.4 5.6-4 2 .3 3.6 1.7 4 3.6-1.4-.8-2.6-.6-3.4.3-.7.8-2 1.1-3.2.6-1-.4-2-.6-3 .1z"/><circle cx="10.6" cy="7.4" r=".8" fill="#fff"/></svg>',
    gamevox: '<svg class="fav" viewBox="0 0 16 16"><path fill="#eb7538" d="M1.5 2h13v9.5H8.6L5.5 14v-2.5h-4z"/><path d="M10.8 5H5.2v3.8h5.6V7.2H8.4" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
    twitch: '<svg class="fav" viewBox="0 0 16 16"><path fill="#9146ff" d="M3 1 1.5 4v9.5h3.5V15h2l1.5-1.5H11l3.5-3.5V1zm10 8.5-2 2H8l-1.5 1.5V11.5H4V2.5h9z"/><path fill="#9146ff" d="M10 4.5h1.5v4H10zm-3.5 0H8v4H6.5z"/></svg>',
  };

  /* ---------- the window ---------- */

  const TABS = {
    discord: ch => ({ title: `Discord | #${ch} | ${SERVER}`, url: `discord.com<em>/channels/1186373919264907314/${ch === 'live-now' ? '1186374270596313088' : ch === 'suggestions' ? '1186374589803044864' : '1186374795521064991'}</em>` }),
    stoat: ch => ({ title: `#${ch} | Stoat`, url: 'stoat.chat<em>/app/server/01KCX5P2A1R7M3E9Y4ZQ6BH8TN/channel/01KCX5Q0F4J2W8N6D3V7S5KCRA</em>' }),
    gamevox: () => ({ title: 'GameVox', url: 'app.gamevox.com' }),
  };

  function chrome(app, channel, page) {
    const tab = TABS[app](channel);
    return `
      <div class="win__tabs">
        <i class="win__search">${I.chevDown(16)}</i>
        <div class="win__tab on">${FAV[app]}<span>${tab.title}</span><i class="x">${I.x(16)}</i></div>
        <div class="win__tab">${FAV.twitch}<span>aaskjer - Twitch</span><i class="x">${I.x(16)}</i></div>
        <i class="win__new">${I.plus(18)}</i>
        <div class="win__caption"><i>&#xE921;</i><i>&#xE922;</i><i>&#xE8BB;</i></div>
      </div>
      <div class="win__bar">
        <i class="win__btn">${I.back(18)}</i><i class="win__btn off">${I.forward(18)}</i><i class="win__btn">${I.reload(18)}</i>
        <div class="win__url"><i class="tune">${I.tune(15)}</i><span>${tab.url}</span><i class="star">${I.star(17)}</i></div>
        <i class="win__btn">${I.puzzle(18)}</i><i class="win__me"></i><i class="win__btn">${I.kebab(18)}</i>
      </div>
      <div class="win__page">${page}</div>`;
  }

  /* ---------- Discord (web, dark theme) ---------- */

  function discord(channel, body, members) {
    const groups = CHANNELS.map(([group, list]) => `
      <div class="dc-cat">${group}${I.chevDown(12)}</div>
      ${list.map(([name]) => `<div class="dc-chan${name === channel ? ' on' : ''}">${I.hash(20)}<span>${name}</span></div>`).join('')}`).join('');
    const memberList = !members ? '' : `
      <aside class="dc-members">
        <h4>Online — ${MEMBERS.length + 1}</h4>
        <div class="dc-member"><i class="dc-face me"></i><b style="color:#b69cff">aaskjer</b><span class="crown">👑</span></div>
        ${MEMBERS.map(([n, c]) => `<div class="dc-member">${face(n, c, 'dc-face')}<b>${n}</b></div>`).join('')}
      </aside>`;
    return `
      <div class="dc">
        <div class="dc-top"><span class="dc-top__title"><img src="${AVATAR}" alt="">${SERVER}</span>
          <span class="dc-top__tools">${I.inbox(20)}${I.help(20)}</span></div>
        <div class="dc-body">
          <nav class="dc-rail">
            <i class="dc-guild dc-guild--home">${FAV.discord.replace('class="fav"', 'width="24" height="24"').replace('#5865f2', '#dbdee1')}</i>
            <hr>
            <i class="dc-guild on" style="background-image:url('${AVATAR}')"></i>
            ${GUILDS.map(([n, c]) => `<i class="dc-guild" style="--g:${c}">${n}</i>`).join('')}
            <i class="dc-guild dc-guild--tool">${I.plus(22)}</i>
            <i class="dc-guild dc-guild--tool">${I.compass(22)}</i>
          </nav>
          <aside class="dc-side">
            <div class="dc-side__head">${SERVER}${I.chevDown(18)}</div>
            <div class="dc-side__list">${groups}</div>
          </aside>
          <main class="dc-main">
            <header class="dc-head">${I.hash(22)}<b>${channel}</b><span>${topic(channel)}</span>
              <div class="dc-head__tools">${I.threads(22)}${I.bell(22)}${I.pin(22)}<i class="${members ? 'on' : ''}">${I.people(22)}</i>
                <div class="dc-search">Search ${SERVER}${I.search(16)}</div></div></header>
            <div class="dc-row">
              <div class="dc-chat">
                <div class="dc-feed">${body}</div>
                <div class="dc-compose"><i class="add">${I.plusCircle(24)}</i><span>Message #${channel}</span>
                  ${I.gift(22)}${I.gif(22)}${I.sticker(22)}${I.smile(22)}</div>
              </div>${memberList}
            </div>
          </main>
        </div>
        <div class="dc-user"><i class="dc-face me"><b></b></i><div><b>aaskjer</b><span>Online</span></div>
          ${I.mic(20)}${I.headset(20)}${I.cog(20)}</div>
      </div>`;
  }

  /* ---------- Stoat (web app, default dark theme) ---------- */

  function stoat(channel, body, members) {
    const groups = CHANNELS.map(([group, list]) => `
      <div class="st-cat">${group}${I.chevDown(12)}</div>
      ${list.map(([name]) => `<div class="st-chan${name === channel ? ' on' : ''}">${I.hash(22)}<span>${name}</span></div>`).join('')}`).join('');
    const memberList = !members ? '' : `
      <aside class="st-members">
        <p>${MEMBERS.length + 1} members online</p>
        <h4>Owner – 1</h4>
        <div class="st-member"><i class="st-face me"></i><b>aaskjer</b></div>
        <h4>Online – ${MEMBERS.length}</h4>
        ${MEMBERS.map(([n, c]) => `<div class="st-member">${face(n, c, 'st-face')}<b>${n}</b></div>`).join('')}
      </aside>`;
    return `
      <div class="st">
        <nav class="st-rail">
          <i class="st-srv st-srv--tool">${I.home(24)}</i>
          <i class="st-srv me"></i>
          <hr>
          <i class="st-srv on" style="background-image:url('${AVATAR}')"></i>
          ${GUILDS.map(([n]) => `<i class="st-srv">${n}</i>`).join('')}
          <i class="st-srv st-srv--tool">${I.plus(24)}</i>
          <i class="st-srv st-srv--tool">${I.compass(24)}</i>
          <i class="st-srv st-srv--tool st-srv--end">${I.cog(24)}</i>
        </nav>
        <aside class="st-side">
          <div class="st-side__head"><span>${SERVER}</span>${I.cog(20)}</div>
          <div class="st-side__list">${groups}</div>
        </aside>
        <main class="st-main">
          <header class="st-head">${I.chevRight(20)}${I.hash(24)}<b>${channel}</b><hr><span>${topic(channel)}</span>
            <div class="st-head__tools"><i>${I.cog(22)}</i><i>${I.pin(22)}</i><i class="${members ? 'on' : ''}">${I.people(22)}</i>
              <div class="st-search">Search messages...</div></div></header>
          <div class="st-row">
            <div class="st-chat">
              <div class="st-feed">${body}</div>
              <div class="st-compose"><div class="st-input"><i>${I.plus(24)}</i><span>Message ${channel}</span><i>${I.smile(24)}</i></div>
                <i class="st-send">${I.send(22)}</i></div>
            </div>${memberList}
          </div>
        </main>
      </div>`;
  }

  /* ---------- GameVox (web app) ---------- */

  function gamevox(channel, body) {
    const groups = CHANNELS.map(([group, list]) => `
      <div class="gv-cat">${I.chevDown(12)}<span>${group}</span><i>+</i></div>
      ${list.map(([name]) => `<div class="gv-chan${name === channel ? ' on' : ''}">${I.hash(16)}<span>${name}</span></div>`).join('')}`).join('');
    return `
      <div class="gv">
        <nav class="gv-rail">
          <i class="gv-srv gv-srv--fav">${I.heart(20)}</i>
          <hr>
          <i class="gv-srv on" style="background-image:url('${AVATAR}')"></i>
          ${GUILDS.map(([n, c]) => `<i class="gv-srv gv-srv--letters" style="--g:${c}">${n}</i>`).join('')}
          <i class="gv-srv gv-srv--tool gv-srv--end">${I.plus(20)}</i>
        </nav>
        <aside class="gv-left">
          <div class="gv-banner"><span>${SERVER}</span>${I.chevDown(16)}</div>
          <div class="gv-list">${groups}
            <div class="gv-cat">${I.chevDown(12)}<span>Voice</span><i>+</i></div>
            <div class="gv-chan">${I.speaker(16)}<span>Lounge</span></div>
          </div>
        </aside>
        <main class="gv-center">
          <div class="gv-toolbar">${[I.home, I.folder, I.bars, I.calendar, I.pulse, I.apps, I.megaphone, I.search, I.people].map(f => `<i>${f(18)}</i>`).join('')}
            <span class="gv-invite">${I.people(14)} Invite</span><i>${I.cog(18)}</i></div>
          <div class="gv-desc">${topic(channel)}</div>
          <div class="gv-tabs"><b>${I.threads(16)} Messages</b><span>${I.doc(16)} Files</span><span>${I.pin(16)} Pins</span></div>
          <div class="gv-playing">${I.chevRight(14)}<b>Who's playing?</b></div>
          <div class="gv-feed">${body}</div>
          <div class="gv-compose">
            <div class="gv-hint"><b>**bold**</b><i>*italic*</i><u>__underline__</u><span>~~<s>strike</s>~~</span><code>\`code\`</code><span>[Link](URL)</span><span>&gt; Quote</span><span>- List</span></div>
            <div class="gv-input"><i>${I.plusCircle(20)}</i><span>Write a message or paste an image ...</span>
              ${[I.gif, I.book, I.dice, I.bars, I.note, I.smile].map(f => `<i>${f(20)}</i>`).join('')}<i class="gv-send">${I.send(18)}</i></div>
          </div>
        </main>
        <aside class="gv-right">
          <div class="gv-logo"><i>${I.bell(18)}</i>${FAV.gamevox.replace('class="fav"', 'width="30" height="30"')}</div>
          <div class="gv-people"><b>Friends</b><span>Messages</span></div>
          <div class="gv-friends">No friends online</div>
          <div class="gv-members">
            <h4>${channel}</h4>
            <div class="gv-group">${I.chevDown(12)} ★ Server owner</div>
            <div class="gv-member"><i class="gv-hex me"></i><div><b>aaskjer</b><span>Online</span></div></div>
            <div class="gv-group">${I.chevDown(12)} Online — ${MEMBERS.length}</div>
            ${MEMBERS.map(([n, c]) => `<div class="gv-member">${face(n, c, 'gv-hex')}<div><b>${n}</b><span>Online</span></div></div>`).join('')}
          </div>
          <div class="gv-user"><i class="gv-hex me"></i><div><b>aaskjer</b><span>Online</span></div>
            <div class="gv-controls">${[I.mic, I.speaker, I.bulb, I.cog, I.chevrons].map(f => `<i>${f(16)}</i>`).join('')}</div></div>
        </aside>
      </div>`;
  }

  const APPS = { discord, stoat, gamevox };

  for (const win of document.querySelectorAll('.win[data-channel]')) {
    const templates = [...win.querySelectorAll('template[data-app]')];
    const template = templates.find(t => t.dataset.app === wanted) || templates.find(t => t.dataset.app === 'discord') || templates[0];
    const app = template ? template.dataset.app : 'discord';
    const zoom = parseFloat(win.dataset.zoom) || 1;
    const width = win.clientWidth / zoom;
    const members = win.dataset.members ? win.dataset.members === 'on' : width >= 1300;
    const frame = document.createElement('div');
    frame.className = 'win__frame';
    frame.style.cssText = `zoom:${zoom};width:${width}px;height:${win.clientHeight / zoom}px`;
    frame.innerHTML = chrome(app, win.dataset.channel, APPS[app](win.dataset.channel, template ? template.innerHTML : '', members));
    // <i data-icon="cloud" data-size="16"></i> in a scene's messages: one of the icons above
    for (const el of frame.querySelectorAll('[data-icon]')) el.innerHTML = I[el.dataset.icon](+el.dataset.size || 16);
    win.replaceChildren(frame);
    document.documentElement.dataset.app = app;
  }
})();
