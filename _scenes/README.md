# Scene mockups

The pictures on top of the project cards (`assets/img/scenes/`) are rendered from the pages in this folder.

- One page per project, named like its picture: `hangman-game.html` becomes `hangman-game.jpg`. The chat lines are plain HTML inside each page.
- `overlays/` holds copies of the real OBS overlays from the Hangman (v11.0.0), Battleship (v1.0.0), Blackjack (v16.1.1) and OBS Notes (v1.0.1) releases. The `*_state.json` next to each overlay is the sample game or note list it shows, in the same format the extension writes.
- The chat messages are the extensions' default texts. Viewer names, bets, notes and numbers are made up.
- `scene.css` is the shared stream frame and chat panel; `img/` holds full-size logos for the chat-only scenes and a screenshot of the TwitchSentry settings window (v4.1.0-beta.1).
- `logos/` holds the vector sources of the OBS Notes, Chat Calendar and GameCheck logos (`assets/img/projects/*.png`, 256x256 with a transparent background). `streamerbot.svg` is the official Streamer.bot logo from streamer.bot, built into the Chat Calendar logo. To render one: Edge or Chrome with `--headless=new --window-size=256,256 --force-device-scale-factor=2 --default-background-color=00000000 --screenshot=...` on the SVG, then scale the 512x512 result down to 256x256 (the full size goes to `img/chatcalendar.png` for the scene).
- `get-started/` holds the Streamer.bot screenshots (v1.0.7, importing and setting up Chat Calendar) that steps 2 and 3 of "Get started" play. `node _tools/demo-images.js` turns them into the WebP pictures in `assets/img/get-started/`.
- `apps/` is the one Discord, Stoat and GameVox window every scene with a chat server uses (Better Stream Announcements, SuTo, GameCheck), so they all look the same: see below.
- `og-home.html` is the link preview of the start page (`assets/img/og-home.jpg`, 1200x630), the picture Discord and others show under a shared link. Render it again when a project logo is added: `render.ps1 -Scene og-home`.

## Discord, Stoat and GameVox

A scene that shows what a project posts does not draw the app itself. It puts a `<div class="win" data-channel="…">` where
the window goes, with one `<template data-app="discord">`, `"stoat"` and `"gamevox"` each that holds only the messages,
and loads `apps/window.css`, the CSS of its apps and `apps/apps.js`. The script builds the rest the same way every time:

- the window is Google Chrome on Windows 11 (dark), with the app as a web app in its tab, at 100% zoom (`data-zoom` on the window to change it);
- the server is "aaskjer's Community" with the same channels, members and other servers; `data-channel` picks the open channel, and the member list shows from a width of 1300 px (`data-members="on"` or `"off"`);
- the messages use the classes of `discord.css`, `stoat.css` and `gamevox.css` (`dc-…`, `st-…`, `gv-…`), which follow each app's real look (Discord's dark theme, Stoat's web app, GameVox's "vox" theme).

The page shows Discord, or the app `?app=` names. `render.ps1` renders `<name>@stoat` as `<name>-stoat.jpg`; the project
lists those under `moreScenes` in `assets/js/projects.js`, and its page shows them as a slider with one button per platform.
Write the messages as the project's code sends them on each platform, its quirks included (GameVox shows markdown links in
embed fields as they are, for example).

## Fonts

The Blackjack chat draws its playing cards with Noto Sans Symbols 2, licensed under the SIL Open Font License (see `fonts/OFL.txt`).
