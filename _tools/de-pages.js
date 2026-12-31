// The German of what the pages themselves say: the English text on the left, its German on the
// right. _tools/german.js puts it into the pages under de/ (see there for what gets looked up),
// together with assets/js/de.js, which has what the scripts say and the projects' texts.
// A text without an entry stays English. A text with markup inside is the whole content of its
// element marked data-t, exactly as it stands in the page (line breaks and indents count as one
// space); when the English changes, the run of _tools/update-pages.js names it as missing.
// The descriptions of the projects (`description` and `preview` in assets/js/projects.js) are at
// the end; the common problems of the help page are in _tools/problems.de.md.
module.exports = {
  /* ---------- every page ---------- */
  'Skip to content': 'Zum Inhalt springen',
  'Sections': 'Bereiche',
  'Search (Ctrl+K)': 'Suche (Strg+K)',
  'aaskjer on GitHub': 'aaskjer auf GitHub',
  'aaskjer · new releases': 'aaskjer · neue Releases',
  "Free, open-source extensions for Streamer.bot. Found a bug or have an idea? Open an issue on the project's GitHub page.":
    'Kostenlose Open-Source-Erweiterungen für Streamer.bot. Fehler gefunden oder eine Idee? Öffne ein Issue auf der GitHub-Seite des Projekts.',
  'Not affiliated with Streamer.bot, OBS Studio, Twitch, YouTube, Kick, Owncast, Rumble, Picarto, TikTok, Discord, Stoat, GameVox, ntfy, Microsoft or the Open Trivia Database. All names and trademarks belong to their respective owners.':
    'Keine Verbindung zu Streamer.bot, OBS Studio, Twitch, YouTube, Kick, Owncast, Rumble, Picarto, TikTok, Discord, Stoat, GameVox, ntfy, Microsoft oder der Open Trivia Database. Alle Namen und Marken gehören ihren jeweiligen Inhabern.',
  'Picture': 'Bild',
  'Close': 'Schließen',

  /* ---------- the start page ---------- */
  'aaskjer · Streamer.bot extensions': 'aaskjer · Streamer.bot-Erweiterungen',
  'Free, open-source Streamer.bot extensions by aaskjer: moderation, go-live announcements, chat suggestions, OBS overlays and a whole arcade of chat games for Twitch, YouTube and Kick.':
    'Kostenlose Open-Source-Erweiterungen für Streamer.bot von aaskjer: Moderation, Live-Ankündigungen, Vorschläge aus dem Chat, OBS-Overlays und eine ganze Spielhalle voller Chat-Spiele für Twitch, YouTube und Kick.',
  'Moderation, go-live announcements, chat suggestions, OBS overlays and a whole arcade of chat games for Twitch, YouTube and Kick. Free and open source.':
    'Moderation, Live-Ankündigungen, Vorschläge aus dem Chat, OBS-Overlays und eine ganze Spielhalle voller Chat-Spiele für Twitch, YouTube und Kick. Kostenlos und Open Source.',
  "Chat games and stream tools for Streamer.bot, with the logos of aaskjer's projects.":
    'Chat-Spiele und Stream-Tools für Streamer.bot, mit den Logos der Projekte von aaskjer.',
  'Chat games and stream tools for <span class="grad">Streamer.bot</span>':
    'Chat-Spiele und Stream-Tools für <span class="grad">Streamer.bot</span>',
  'Browse projects': 'Projekte ansehen',
  'GitHub profile': 'GitHub-Profil',
  'Featured': 'Im Fokus',
  'Show only projects that work with': 'Nur Projekte zeigen für',
  'Stream tools': 'Stream-Tools',
  'More on GitHub': 'Mehr auf GitHub',
  'The project list needs JavaScript. All projects are also on <a href="https://github.com/aaskjer?tab=repositories">GitHub</a>.':
    'Die Projektliste braucht JavaScript. Alle Projekte findest du auch auf <a href="https://github.com/aaskjer?tab=repositories">GitHub</a>.',
  // "Get started": the names of buttons and tabs in Streamer.bot stay as Streamer.bot shows them
  'See how': 'So geht’s',
  'Grab it': 'Hol es dir',
  "Download the <code>.sb</code> file from the project's latest release, or copy its import string.":
    'Lade die <code>.sb</code>-Datei aus dem neuesten Release des Projekts herunter oder kopiere seinen Import-String.',
  'Download the <code>.sb</code> from the latest release': 'Lade die <code>.sb</code> aus dem neuesten Release',
  '… or copy the import string': '… oder kopiere den Import-String',
  'Import it': 'Importiere es',
  'Click <strong>Import</strong> in <a href="https://streamer.bot/" data-track="streamerbot">Streamer.bot</a>, drop the file in or paste the string, and confirm.':
    'Klicke in <a href="https://streamer.bot/" data-track="streamerbot">Streamer.bot</a> auf <strong>Import</strong>, zieh die Datei hinein oder füge den String ein und bestätige.',
  'Click <b>Import</b>': 'Klicke auf <b>Import</b>',
  'Drop the <code>.sb</code> in, or paste the import string': 'Zieh die <code>.sb</code> hinein oder füge den Import-String ein',
  'Click <b>Import</b>, then <b>Yes</b> and <b>Ok</b>': 'Klicke auf <b>Import</b>, dann auf <b>Yes</b> und <b>Ok</b>',
  'The actions are in, the commands still switched off': 'Die Aktionen sind drin, die Befehle noch ausgeschaltet',
  'Make it yours': 'Richte es ein',
  "Enable the commands, open the settings window and follow the project's setup guide.":
    'Schalte die Befehle ein, öffne das Einstellungsfenster und folge der Einrichtungsanleitung des Projekts.',
  'Right-click the group, then <b>Enable All</b>': 'Rechtsklick auf die Gruppe, dann <b>Enable All</b>',
  'Open <b>Actions</b> and click <b>[CC] - .Settings</b>': 'Öffne <b>Actions</b> und klicke auf <b>[CC] - .Settings</b>',
  'Right-click its trigger, then <b>Test Trigger</b>': 'Rechtsklick auf den Trigger, dann <b>Test Trigger</b>',
  'Pick your country on the <b>Calendar</b> page': 'Wähle auf der Seite <b>Calendar</b> dein Land',
  '<b>Save and download now</b> fetches its holidays': '<b>Save and download now</b> lädt die Feiertage',
  'Something broke? Common problems and fixes': 'Etwas klappt nicht? Häufige Probleme und Lösungen',
  'Which Streamer.bot version do I need?': 'Welche Streamer.bot-Version brauche ich?',
  'Every chat command, and a Twitch panel for them': 'Alle Chat-Befehle und ein Twitch-Panel dazu',

  /* ---------- the project pages ---------- */
  'The documents load with JavaScript. You can also read them on {a}GitHub{/a}.':
    'Die Dokumente werden mit JavaScript geladen. Du kannst sie auch auf {a}GitHub{/a} lesen.',

  /* ---------- the commands page ---------- */
  'Chat commands · aaskjer': 'Chat-Befehle · aaskjer',
  "Every chat command of aaskjer's Streamer.bot extensions on one page, with who may use it, and a ready-made Twitch panel that tells your viewers how to play.":
    'Alle Chat-Befehle der Streamer.bot-Erweiterungen von aaskjer auf einer Seite, mit der Angabe, wer sie benutzen darf, und ein fertiges Twitch-Panel, das deinen Zuschauern zeigt, wie man mitspielt.',
  'Every chat command, on one page': 'Alle Chat-Befehle auf einer Seite',
  'Look up what a command does, or tick the projects you run and get a ready-made Twitch panel for your viewers.':
    'Schlag nach, was ein Befehl macht, oder hake die Projekte an, die du nutzt, und bekomm ein fertiges Twitch-Panel für deine Zuschauer.',
  'Look up what a command does and who may use it, or tick the projects you run and get a ready-made Twitch panel that tells your viewers how to play.':
    'Schlag nach, was ein Befehl macht und wer ihn benutzen darf, oder hake die Projekte an, die du nutzt, und bekomm ein fertiges Twitch-Panel, das deinen Zuschauern zeigt, wie man mitspielt.',
  'Go to the panel builder': 'Zum Panel-Baukasten',
  'Command reference': 'Befehlsübersicht',
  'Filter the {{count}} commands': 'Die {{count}} Befehle filtern',
  // the descriptions are English, so the examples are words that find something
  'e.g. !note, birthday, duel': 'z. B. !note, birthday, duel',
  // German only: shown above the list while a project's documents, where the descriptions come from, are English
  '[note: the descriptions are English]': 'Die Beschreibungen der Befehle stammen aus den Dokumenten der Projekte und sind bisher nur auf Englisch.',
  'See the guide': 'Siehe Anleitung',
  'also {list}': 'auch {list}',
  'Everyone': 'Alle',
  'Chosen viewers': 'Ausgewählte Zuschauer',
  'Typed in chat during a game': 'Im Spiel in den Chat getippt',

  /* ---------- the help page ---------- */
  'Help · aaskjer': 'Hilfe · aaskjer',
  "Common problems with aaskjer's Streamer.bot extensions and how to fix them, and which Streamer.bot version each project needs.":
    'Häufige Probleme mit den Streamer.bot-Erweiterungen von aaskjer und wie du sie löst, und welche Streamer.bot-Version jedes Projekt braucht.',
  "Common problems across aaskjer's Streamer.bot extensions, and which Streamer.bot version each one needs.":
    'Häufige Probleme bei den Streamer.bot-Erweiterungen von aaskjer, und welche Streamer.bot-Version jede braucht.',
  'Something broke?': 'Etwas klappt nicht?',
  "The problems that come up across the projects, and how to fix them. Each project's own FAQ goes deeper.":
    'Die Probleme, die bei allen Projekten vorkommen, und wie du sie löst. Die FAQ jedes Projekts geht tiefer.',
  'Common problems': 'Häufige Probleme',
  'Streamer.bot versions': 'Streamer.bot-Versionen',
  'Still stuck?': 'Kommst du nicht weiter?',
  'Which Streamer.bot version each project needs': 'Welche Streamer.bot-Version jedes Projekt braucht',
  'Project': 'Projekt',
  'Latest release': 'Neuestes Release',
  'Last exported from Streamer.bot': 'Zuletzt exportiert aus Streamer.bot',
  'Needs Streamer.bot': 'Braucht Streamer.bot',
  "Every project is an import string exported from Streamer.bot. <b>Last exported from</b> is the Streamer.bot version the project was last built and tested in, and <b>Needs</b> is the oldest version it runs in: Streamer.bot compiles the project's C# code on import, and a version older than that cannot compile it. Any version from <b>Needs</b> on imports it fine.":
    'Jedes Projekt ist ein Import-String, der aus Streamer.bot exportiert wurde. <b>Zuletzt exportiert aus</b> ist die Streamer.bot-Version, in der das Projekt zuletzt gebaut und getestet wurde, und <b>Braucht</b> die älteste Version, in der es läuft: Streamer.bot kompiliert den C#-Code des Projekts beim Import, und eine ältere Version kann ihn nicht kompilieren. Jede Version ab <b>Braucht</b> importiert es problemlos.',
  "The releases and export dates are read from each project's import string and its history on GitHub, every hour.":
    'Die Releases und Exportdaten werden stündlich aus dem Import-String jedes Projekts und seinem Verlauf auf GitHub gelesen.',
  'Every project has its own FAQ with the questions that come up for it alone:':
    'Jedes Projekt hat eine eigene FAQ mit den Fragen, die nur dort aufkommen:',
  "Not in there either? Open an issue on the project's GitHub page: <b>Report a problem</b> on its page here leads there. Say which version of the project and of Streamer.bot you use, and what the Streamer.bot log says.":
    'Auch dort nichts gefunden? Öffne ein Issue auf der GitHub-Seite des Projekts: <b>Problem melden</b> auf seiner Seite hier führt dorthin. Schreib dazu, welche Version des Projekts und von Streamer.bot du nutzt und was im Streamer.bot-Log steht.',
  'Runs on its own, outside Streamer.bot': 'Läuft eigenständig, außerhalb von Streamer.bot',
  '{version} or newer': '{version} oder neuer',
  // where the search says a result is from
  'Help › Common problems': 'Hilfe › Häufige Probleme',
  'Help › Compatibility': 'Hilfe › Kompatibilität',

  /* ---------- the privacy page ---------- */
  'Privacy · aaskjer': 'Datenschutz · aaskjer',
  'What happens to your data when you visit aaskjer.github.io.': 'Was mit deinen Daten passiert, wenn du aaskjer.github.io besuchst.',
  'Back': 'Zurück',
  'What happens to your data here': 'Was hier mit deinen Daten passiert',
  'This site shows my Streamer.bot extensions. It has no accounts, no forms, no ads and no cookies. This page explains which services see your visit and what they keep.':
    'Diese Website zeigt meine Streamer.bot-Erweiterungen. Sie hat keine Konten, keine Formulare, keine Werbung und keine Cookies. Diese Datenschutzerklärung erläutert, welche Dienste deinen Besuch sehen und was sie speichern.',
  'Who is responsible': 'Verantwortlicher',
  'aaskjer (<a href="https://github.com/aaskjer">github.com/aaskjer</a>), email: <a href="mailto:milianoids@zoho.eu">milianoids@zoho.eu</a>. For questions about this page or your data, write to that address or open an issue in the <a href="https://github.com/aaskjer/aaskjer.github.io/issues">repository of this site</a>.':
    'Verantwortlich im Sinne der DSGVO ist aaskjer (<a href="https://github.com/aaskjer">github.com/aaskjer</a>), E-Mail: <a href="mailto:milianoids@zoho.eu">milianoids@zoho.eu</a>. Bei Fragen zu dieser Seite oder zu deinen Daten schreib an diese Adresse oder eröffne ein Issue im <a href="https://github.com/aaskjer/aaskjer.github.io/issues">Repository dieser Website</a>.',
  'The site is hosted by GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (in the EU: GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Netherlands). To deliver the pages, GitHub receives your IP address and the usual request data (page, time, browser), and logs the IP address for security purposes. GitHub is responsible for these logs itself: I cannot see them, and GitHub decides how long they are kept. Your data can reach the USA in the process; GitHub is certified under the EU–U.S. Data Privacy Framework (adequacy decision of the European Commission of 10 July 2023) and also uses the EU Standard Contractual Clauses. Details are in <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub\'s privacy statement</a>.':
    'Die Website wird bei GitHub Pages gehostet, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (in der EU: GitHub B.V., Prins Bernhardplein 200, 1097 JB Amsterdam, Niederlande). Um die Seiten auszuliefern, erhält GitHub deine IP-Adresse und die üblichen Daten der Anfrage (Seite, Zeitpunkt, Browser) und protokolliert die IP-Adresse zu Sicherheitszwecken. Für diese Protokolle ist GitHub selbst verantwortlich: Ich kann sie nicht einsehen, und GitHub bestimmt, wie lange sie aufbewahrt werden. Dabei können deine Daten in die USA gelangen; GitHub ist nach dem EU-U.S. Data Privacy Framework zertifiziert (Angemessenheitsbeschluss der Europäischen Kommission vom 10. Juli 2023) und verwendet zusätzlich die EU-Standardvertragsklauseln. Näheres steht in der <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.',
  'Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in publishing this site reliably and securely.':
    'Rechtsgrundlage: Art. 6 Abs. 1 Buchst. f DSGVO; mein berechtigtes Interesse ist, diese Website zuverlässig und sicher bereitzustellen.',
  'Visitor statistics: Umami': 'Besucherstatistik: Umami',
  'To see how many people visit and what they use, the site counts visits with <a href="https://umami.is">Umami Cloud</a>, a service of Umami Software, Inc., 28 Geary St, Suite 650 #243, San Francisco, CA, USA. Umami processes the data on my behalf under its <a href="https://umami.is/dpa">data processing agreement</a> (Art. 28 GDPR). The statistics are stored in Umami\'s EU data region. Umami uses further service providers, among them Hetzner (EU), ClickHouse (EU/USA), Amazon Web Services, Vercel and Cloudflare (USA); the <a href="https://umami.is/subprocessors">full list</a> is on Umami\'s site. Where data reaches a country outside the EU, the transfer is covered by the EU Standard Contractual Clauses in that agreement.':
    'Um zu sehen, wie viele Menschen die Website besuchen und was sie nutzen, zählt sie die Besuche mit <a href="https://umami.is">Umami Cloud</a>, einem Dienst der Umami Software, Inc., 28 Geary St, Suite 650 #243, San Francisco, CA, USA. Umami verarbeitet die Daten in meinem Auftrag auf Grundlage seines <a href="https://umami.is/dpa">Auftragsverarbeitungsvertrags</a> (Art. 28 DSGVO). Die Statistik wird in der EU-Datenregion von Umami gespeichert. Umami setzt weitere Dienstleister ein, darunter Hetzner (EU), ClickHouse (EU/USA), Amazon Web Services, Vercel und Cloudflare (USA); die <a href="https://umami.is/subprocessors">vollständige Liste</a> steht auf der Website von Umami. Soweit Daten in ein Land außerhalb der EU gelangen, ist die Übermittlung durch die EU-Standardvertragsklauseln in diesem Vertrag abgesichert.',
  'When a page opens, or when you click one of the buttons or links on it (for example a project\'s Download button), your browser sends Umami:':
    'Wenn eine Seite geöffnet wird oder du darauf einen Button oder Link anklickst (zum Beispiel den Download-Button eines Projekts), sendet dein Browser an Umami:',
  'the address and title of the page, or the name of the button you clicked and the project it belongs to,':
    'die Adresse und den Titel der Seite oder den Namen des angeklickten Buttons und das Projekt, zu dem er gehört,',
  'the page you came from (referrer),': 'die Seite, von der du gekommen bist (Referrer),',
  'your screen size and browser language.': 'deine Bildschirmgröße und die Sprache deines Browsers.',
  'From the request Umami works out your browser, operating system, device type and approximate location (country, region, city). To group several page views into one visit, it computes a visit ID from your IP address, your browser details and a random value that changes every month, without cookies. The IP address is not stored with the statistics; Umami and its service providers may record it in their operational and security logs. I only see <strong>totals</strong>, such as “12 visits from Discord today” or “30 clicks on Download for Trivia Game”, and cannot tell who you are. No cookies and no other storage in your browser are used. The statistics are kept for six months. See <a href="https://umami.is/privacy">Umami\'s privacy policy</a>.':
    'Aus der Anfrage ermittelt Umami deinen Browser, dein Betriebssystem, den Gerätetyp und deinen ungefähren Standort (Land, Region, Stadt). Um mehrere Seitenaufrufe zu einem Besuch zusammenzufassen, berechnet Umami aus deiner IP-Adresse, den Angaben deines Browsers und einem monatlich wechselnden Zufallswert eine Besuchs-ID, ohne Cookies. Die IP-Adresse wird nicht mit der Statistik gespeichert; Umami und seine Dienstleister können sie aber in ihren Betriebs- und Sicherheitsprotokollen festhalten. Ich sehe nur <strong>Summen</strong>, etwa „12 Besuche von Discord heute“ oder „30 Klicks auf Download bei Trivia Game“, und kann nicht erkennen, wer du bist. Es werden weder Cookies gesetzt noch wird anderer Speicher in deinem Browser genutzt. Die Statistik wird sechs Monate aufbewahrt. Mehr dazu steht in der <a href="https://umami.is/privacy">Datenschutzerklärung von Umami</a>.',
  'Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in knowing how the site is used, so I can improve it. You can object to this counting at any time (see “Your rights”).':
    'Rechtsgrundlage: Art. 6 Abs. 1 Buchst. f DSGVO; mein berechtigtes Interesse ist zu erfahren, wie die Website genutzt wird, um sie zu verbessern. Du kannst dieser Zählung jederzeit widersprechen (siehe „Deine Rechte“).',
  'Project numbers and documents from GitHub': 'Projektzahlen und Dokumente von GitHub',
  'The stars, downloads, version numbers and update dates on the project cards and project pages are loaded live by your browser from GitHub\'s public API (api.github.com), so GitHub also receives your IP address for these requests. To pick the projects in the Featured box, and to celebrate when a number passes a milestone such as 1,000 downloads, the start page and the project pages also load the daily download and star counts of the projects from this site\'s own repository on GitHub (raw.githubusercontent.com).':
    'Die Sterne, Downloads, Versionsnummern und Aktualisierungsdaten auf den Projektkarten und Projektseiten lädt dein Browser direkt von der öffentlichen API von GitHub (api.github.com); GitHub erhält dabei ebenfalls deine IP-Adresse. Um die Projekte für den Kasten „Im Fokus“ auszuwählen und zu feiern, wenn eine Zahl einen Meilenstein wie 1.000 Downloads überschreitet, laden die Startseite und die Projektseiten außerdem die täglichen Download- und Sternezahlen der Projekte aus dem Repository dieser Website auf GitHub (raw.githubusercontent.com).',
  'Each project\'s own page (for example <a href="projects/blackjack-game/">Blackjack Game</a>) shows the documents from that project\'s GitHub repository, such as its README, setup guide and FAQ. Your browser loads them, and any pictures in them, straight from GitHub (raw.githubusercontent.com, github.com and GitHub\'s image storage, which runs on Amazon Web Services), so GitHub receives your IP address for these requests too. GitHub\'s <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacy statement</a> applies.':
    'Die Seite jedes Projekts (zum Beispiel <a href="projects/blackjack-game/">Blackjack Game</a>) zeigt die Dokumente aus dem GitHub-Repository des Projekts, etwa README, Einrichtungsanleitung und FAQ. Dein Browser lädt sie und die darin enthaltenen Bilder direkt von GitHub (raw.githubusercontent.com, github.com und der Bildspeicher von GitHub, der bei Amazon Web Services liegt); auch dabei erhält GitHub deine IP-Adresse. Es gilt die <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.',
  'Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in showing current numbers and the projects\' current documentation.':
    'Rechtsgrundlage: Art. 6 Abs. 1 Buchst. f DSGVO; mein berechtigtes Interesse ist, aktuelle Zahlen und die aktuelle Dokumentation der Projekte zu zeigen.',
  'What your browser remembers': 'Was sich dein Browser merkt',
  'The site sets no cookies. It keeps a few things in your browser\'s local storage: the answer from GitHub\'s API for one hour, so a reload does not ask GitHub again; whether you picked the light or dark theme; which language you picked with the switch in the header (until you pick one, the site goes by your browser\'s language, which it reads in your browser only); when you last opened the site, so releases published since then can be marked “New”; which milestones you have already seen the confetti for; and which commands you ticked for a Twitch panel on the commands page. The panel\'s text and picture are made in your browser. All of this stays in your browser and is never sent anywhere; you can delete it at any time in your browser settings.':
    'Die Website setzt keine Cookies. Im lokalen Speicher deines Browsers (Local Storage) legt sie nur wenige Dinge ab: die Antwort der GitHub-API für eine Stunde, damit ein Neuladen GitHub nicht erneut abfragt; ob du das helle oder das dunkle Design gewählt hast; welche Sprache du mit dem Umschalter oben auf der Seite gewählt hast (bis dahin richtet sich die Website nach der Sprache deines Browsers, die sie nur in deinem Browser ausliest); wann du die Website zuletzt geöffnet hast, damit seitdem erschienene Releases als „Neu“ markiert werden können; für welche Meilensteine du das Konfetti schon gesehen hast; und welche Befehle du auf der Befehlsseite für ein Twitch-Panel angehakt hast. Text und Bild des Panels entstehen in deinem Browser. All das bleibt in deinem Browser und wird nirgendwohin übertragen; du kannst es jederzeit in den Einstellungen deines Browsers löschen.',
  'Legal basis: § 25(2) no. 2 of the German TDDDG; the entries are needed for the site to offer these functions. As none of it leaves your browser, I process no personal data with it.':
    'Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG; die Einträge sind erforderlich, damit die Website diese Funktionen bieten kann. Da nichts davon deinen Browser verlässt, verarbeite ich damit keine personenbezogenen Daten.',
  'Store links from GameCheck': 'Store-Links von GameCheck',
  'The Discord messages of GameCheck can link a game through <code>go.twitchsentry.workers.dev</code> and <code>aaskjer.github.io/go/</code>, because Discord only opens web links. The first address is a small program of mine on Cloudflare Workers, a service of Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA (in the EU: Cloudflare Germany GmbH, Rosenheimer Straße 143C, 81671 München, Germany). It lets a link that is passed on show the game\'s name, description and picture: it asks Steam or Epic Games for them, telling the store which game and nothing about you, and then sends your browser on to the second address. To deliver it, Cloudflare receives your IP address and the usual request data (page, time, browser). My program stores nothing about you and writes no logs; I only see <strong>totals</strong>, such as how many requests there were in a day and which of Cloudflare\'s data centres answered them. Cloudflare keeps the finished previews, which say nothing about who asked, for up to eight days and is responsible for its own operational and security logs itself: I cannot see them, and Cloudflare decides how long they are kept. Your data can reach the USA in the process; Cloudflare is certified under the EU–U.S. Data Privacy Framework (adequacy decision of the European Commission of 10 July 2023) and otherwise uses the EU Standard Contractual Clauses. Details are in <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare\'s privacy policy</a>.':
    'Die Discord-Nachrichten von GameCheck können ein Spiel über <code>go.twitchsentry.workers.dev</code> und <code>aaskjer.github.io/go/</code> verlinken, weil Discord nur Weblinks öffnet. Die erste Adresse ist ein kleines Programm von mir bei Cloudflare Workers, einem Dienst der Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA (in der EU: Cloudflare Germany GmbH, Rosenheimer Straße 143C, 81671 München, Deutschland). Es sorgt dafür, dass ein weitergegebener Link den Namen, die Beschreibung und das Bild des Spiels zeigt: Es fragt Steam oder Epic Games danach, nennt dem Store dabei nur das Spiel, nichts über dich, und schickt deinen Browser dann zur zweiten Adresse weiter. Um es auszuliefern, erhält Cloudflare deine IP-Adresse und die üblichen Daten der Anfrage (Seite, Zeitpunkt, Browser). Mein Programm speichert nichts über dich und schreibt keine Protokolle; ich sehe nur <strong>Summen</strong>, etwa wie viele Anfragen es an einem Tag gab und welche Rechenzentren von Cloudflare sie beantwortet haben. Cloudflare hält die fertigen Vorschauen, die nichts darüber aussagen, wer gefragt hat, bis zu acht Tage vor und ist für seine eigenen Betriebs- und Sicherheitsprotokolle selbst verantwortlich: Ich kann sie nicht einsehen, und Cloudflare bestimmt, wie lange sie aufbewahrt werden. Dabei können deine Daten in die USA gelangen; Cloudflare ist nach dem EU-U.S. Data Privacy Framework zertifiziert (Angemessenheitsbeschluss der Europäischen Kommission vom 10. Juli 2023) und verwendet andernfalls die EU-Standardvertragsklauseln. Näheres steht in der <a href="https://www.cloudflare.com/privacypolicy/">Datenschutzerklärung von Cloudflare</a>.',
  'The page <code>aaskjer.github.io/go/</code> reads the store and the game from its own address and opens the game in Steam or the Epic Games Launcher on your computer. It counts nothing, stores nothing and sends nothing anywhere; Umami is not loaded on it. GitHub Pages delivers it like every page here (see “Hosting” above).':
    'Die Seite <code>aaskjer.github.io/go/</code> liest den Store und das Spiel aus ihrer eigenen Adresse und öffnet das Spiel in Steam oder im Epic Games Launcher auf deinem Computer. Sie zählt nichts, speichert nichts und überträgt nichts; Umami wird dort nicht geladen. GitHub Pages liefert sie aus wie jede andere Seite hier (siehe „Hosting“ oben).',
  'Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in links that show what they lead to and open the game in its launcher.':
    'Rechtsgrundlage: Art. 6 Abs. 1 Buchst. f DSGVO; mein berechtigtes Interesse ist, dass Links zeigen, wohin sie führen, und das Spiel in seinem Launcher öffnen.',
  'Links to other sites': 'Links zu anderen Websites',
  'The site links to GitHub, Twitch, Discord and Streamer.bot. Once you follow such a link, the privacy policy of that site applies.':
    'Die Website verlinkt auf GitHub, Twitch, Discord und Streamer.bot. Wenn du einem solchen Link folgst, gilt die Datenschutzerklärung der jeweiligen Website.',
  'Your rights': 'Deine Rechte',
  'Under the GDPR you have the right of access to the data about you (Art. 15), to its correction (Art. 16) and deletion (Art. 17), and to the restriction of its processing (Art. 18). You can also complain to a data protection supervisory authority (Art. 77), for example the one where you live. Neither this site nor its statistics keep data by which I could recognise you, so there is usually nothing to look up, but feel free to ask.':
    'Nach der DSGVO hast du das Recht auf Auskunft über die dich betreffenden Daten (Art. 15), auf ihre Berichtigung (Art. 16) und Löschung (Art. 17) sowie auf Einschränkung ihrer Verarbeitung (Art. 18). Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77), zum Beispiel bei der an deinem Wohnort. Weder diese Website noch ihre Statistik speichern Daten, anhand derer ich dich erkennen könnte; meist gibt es deshalb nichts nachzuschlagen, aber frag gern.',
  '<strong>Right to object (Art. 21 GDPR):</strong> where I process data on the basis of my legitimate interests (Art. 6(1)(f) GDPR), you can object at any time on grounds relating to your particular situation. As I cannot recognise you in the statistics, the simplest way to end the counting is your own: block <code>cloud.umami.is</code> in your browser, for example with a content blocker; the site works the same without it.':
    '<strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Soweit ich Daten auf Grundlage meiner berechtigten Interessen verarbeite (Art. 6 Abs. 1 Buchst. f DSGVO), kannst du dem jederzeit aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben. Da ich dich in der Statistik nicht erkennen kann, beendest du die Zählung am einfachsten selbst: Blockiere <code>cloud.umami.is</code> in deinem Browser, zum Beispiel mit einem Inhaltsblocker; die Website funktioniert ohne den Dienst genauso.',
  'You are not obliged to provide any data. Without your IP address, though, your browser cannot load the site. No automated decision-making and no profiling take place.':
    'Du bist nicht verpflichtet, Daten bereitzustellen. Ohne deine IP-Adresse kann dein Browser die Website allerdings nicht laden. Eine automatisierte Entscheidungsfindung und ein Profiling finden nicht statt.',
  'Last updated: December 2026': 'Stand: Dezember 2026',

  /* ---------- go/, where GameCheck's store links lead ---------- */
  'Open in launcher · aaskjer': 'Im Launcher öffnen · aaskjer',
  'Opening the <span class="grad">store</span>': 'Der <span class="grad">Store</span> wird geöffnet',
  'This page hands a store link from Discord on to the launcher on your computer.':
    'Diese Seite gibt einen Store-Link aus Discord an den Launcher auf deinem Computer weiter.',
  'Open in the launcher': 'Im Launcher öffnen',
  'A store link from GameCheck: it opens the game in Steam or the Epic Games Launcher on your computer.':
    'Ein Store-Link von GameCheck: Er öffnet das Spiel in Steam oder im Epic Games Launcher auf deinem Computer.',
  'Open in the browser': 'Im Browser öffnen',
  'Nothing happened? Your browser may be asking whether to open the launcher, or the launcher is not installed. The browser link always works.':
    'Nichts passiert? Vielleicht fragt dein Browser, ob er den Launcher öffnen darf, oder der Launcher ist nicht installiert. Der Browser-Link funktioniert immer.',
  'This page counts nothing, stores nothing and sends nothing anywhere: it only hands the link on to the launcher on your computer.':
    'Diese Seite zählt nichts, speichert nichts und schickt nichts irgendwohin: Sie gibt nur den Link an den Launcher auf deinem Computer weiter.',
  '· Not affiliated with Valve or Epic Games.': '· Keine Verbindung zu Valve oder Epic Games.',

  /* ---------- the projects: `description` (for search engines) and `preview` (under a shared link) ---------- */
  // TwitchSentry
  'A moderation suite for Streamer.bot: deletes fake gift links, sketchy URLs and copy-paste scams in Twitch chat, guards against raids and follow waves, and tells you what was removed and why.':
    'Eine Moderations-Suite für Streamer.bot: löscht gefälschte Geschenk-Links, dubiose URLs und Copy-Paste-Scams im Twitch-Chat, schützt vor Raids und Follow-Wellen und sagt dir, was entfernt wurde und warum.',
  'Your smart chat bodyguard for Twitch: scam links, spam and hate raids handled. A free Streamer.bot extension.':
    'Dein smarter Chat-Bodyguard für Twitch: Scam-Links, Spam und Hate-Raids erledigt. Eine kostenlose Streamer.bot-Erweiterung.',
  // Better Stream Announcements
  'Go-live and stream-ended announcements in Discord, Stoat or GameVox for your own channel and your streamer friends, with slash commands and a settings window. A Streamer.bot extension for Twitch, YouTube, Kick, Owncast, Rumble, Picarto and TikTok.':
    'Ankündigungen zum Streamstart und Streamende in Discord, Stoat oder GameVox für deinen eigenen Kanal und befreundete Streamer, mit Slash-Befehlen und einem Einstellungsfenster. Eine Streamer.bot-Erweiterung für Twitch, YouTube, Kick, Owncast, Rumble, Picarto und TikTok.',
  'Go-live and stream-ended embeds in Discord, Stoat or GameVox, for you and your streamer friends. A free Streamer.bot extension.':
    'Embeds zum Streamstart und Streamende in Discord, Stoat oder GameVox, für dich und befreundete Streamer. Eine kostenlose Streamer.bot-Erweiterung.',
  // SBRefFix
  'Fixes the .NET references in a Streamer.bot export, so the import compiles on every PC, wherever Streamer.bot is installed. A small PowerShell tool for Windows.':
    'Repariert die .NET-Verweise in einem Streamer.bot-Export, damit der Import auf jedem PC kompiliert, egal wo Streamer.bot installiert ist. Ein kleines PowerShell-Tool für Windows.',
  'Fixes the .NET references in Streamer.bot exports, so imports compile on every PC. A free PowerShell tool.':
    'Repariert die .NET-Verweise in Streamer.bot-Exporten, damit Importe auf jedem PC kompilieren. Ein kostenloses PowerShell-Tool.',
  // UIFramework
  'UIFramework gives a Streamer.bot extension a full settings window from one table in its C# code: pages, validation, a chat preview, a log reader, a customise mode, a tour of itself, and updates that install themselves. The window of every chat game on this site.':
    'UIFramework gibt einer Streamer.bot-Erweiterung ein komplettes Einstellungsfenster aus einer einzigen Tabelle in ihrem C#-Code: Seiten, Validierung, eine Chat-Vorschau, einen Log-Leser, einen Anpassungsmodus, eine Tour durch sich selbst und Updates, die sich selbst installieren. Das Fenster jedes Chat-Spiels auf dieser Seite.',
  'One settings window for every Streamer.bot chat game: declared in one table, with a tour, a log reader and self-updates.':
    'Ein Einstellungsfenster für jedes Streamer.bot-Chat-Spiel: in einer Tabelle deklariert, mit Tour, Log-Leser und Selbst-Updates.',
  // Suggestions To
  'SuTo for Streamer.bot: viewers type !suggestion in Twitch, YouTube or Kick chat, and the idea lands in your Discord, Stoat or GameVox server with their name, platform and the time.':
    'SuTo für Streamer.bot: Zuschauer tippen !suggestion in den Twitch-, YouTube- oder Kick-Chat, und die Idee landet mit Name, Plattform und Uhrzeit auf deinem Discord-, Stoat- oder GameVox-Server.',
  'Chat suggestions from Twitch, YouTube and Kick, straight to your Discord, Stoat or GameVox server. A free Streamer.bot import.':
    'Vorschläge aus dem Twitch-, YouTube- und Kick-Chat, direkt auf deinen Discord-, Stoat- oder GameVox-Server. Ein kostenloser Streamer.bot-Import.',
  // OBS Notes
  'OBS Notes for Streamer.bot: viewers write codes, quest hints and names into Twitch, YouTube or Kick chat with !note, and each note sticks on stream as a post-it, one list per game.':
    'OBS Notes für Streamer.bot: Zuschauer schreiben mit !note Codes, Quest-Hinweise und Namen in den Twitch-, YouTube- oder Kick-Chat, und jede Notiz klebt als Post-it im Stream, eine Liste pro Spiel.',
  'Chat writes it down, OBS shows it as a post-it: notes from Twitch, YouTube and Kick chat, one list per game. A free Streamer.bot import.':
    'Der Chat schreibt es auf, OBS zeigt es als Post-it: Notizen aus dem Twitch-, YouTube- und Kick-Chat, eine Liste pro Spiel. Ein kostenloser Streamer.bot-Import.',
  // GameCheck
  'GameCheck for Streamer.bot: free games, DLC, loot and demos from Steam, Epic, GOG, Prime Gaming and more, plus the running store sales and the top deals per store, in Discord messages that keep themselves up to date.':
    'GameCheck für Streamer.bot: kostenlose Spiele, DLCs, Loot und Demos von Steam, Epic, GOG, Prime Gaming und mehr, dazu die laufenden Store-Sales und die besten Angebote pro Store, in Discord-Nachrichten, die sich selbst aktuell halten.',
  'Free games and the best game deals in your Discord, kept up to date on their own. A free Streamer.bot import.':
    'Kostenlose Spiele und die besten Spiele-Angebote in deinem Discord, von selbst aktuell gehalten. Ein kostenloser Streamer.bot-Import.',
  // Chat Calendar
  'Chat Calendar for Streamer.bot: greets your Twitch, YouTube and Kick chat on public holidays of 100+ countries, birthdays and your own special days, and posts them to Discord, Stoat or GameVox.':
    'Chat Calendar für Streamer.bot: begrüßt deinen Twitch-, YouTube- und Kick-Chat an gesetzlichen Feiertagen aus über 100 Ländern, an Geburtstagen und an deinen eigenen besonderen Tagen und postet sie in Discord, Stoat oder GameVox.',
  'Holidays, birthdays and your own special days in your Twitch, YouTube and Kick chat, posted to Discord, Stoat or GameVox too. A free Streamer.bot import.':
    'Feiertage, Geburtstage und deine eigenen besonderen Tage in deinem Twitch-, YouTube- und Kick-Chat, auch als Post in Discord, Stoat oder GameVox. Ein kostenloser Streamer.bot-Import.',
  // AutoBotCheck
  'AutoBotCheck for Streamer.bot: bans the accounts on the TwitchInsights, TwitchBots.info and ISDS bot lists in your Twitch channel. Later runs only ban the new ones, and mods, VIPs, service bots and your whitelist are never banned.':
    'AutoBotCheck für Streamer.bot: bannt in deinem Twitch-Kanal die Konten von den Bot-Listen von TwitchInsights, TwitchBots.info und ISDS. Spätere Läufe bannen nur die neuen, und Mods, VIPs, Service-Bots und deine Whitelist werden nie gebannt.',
  'Bans the bots from three public bot lists in your Twitch channel, and later runs only the new ones. A free Streamer.bot import.':
    'Bannt die Bots von drei öffentlichen Bot-Listen in deinem Twitch-Kanal, bei späteren Läufen nur die neuen. Ein kostenloser Streamer.bot-Import.',
  // Blackjack Game
  'A real hand of Blackjack against the dealer in chat, with splits, double downs and insurance, or a duel between two chatters. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'Eine echte Runde Blackjack gegen den Dealer im Chat, mit Split, Double Down und Insurance, oder ein Duell zwischen zwei Chattern. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'Blackjack against the dealer or another chatter, with an OBS overlay. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Blackjack gegen den Dealer oder einen anderen Chatter, mit OBS-Overlay. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  // Classic Chat Gamble
  'The classic chat gamble: bet with numbers, keywords or percentages, chase jackpots, or run it on Twitch channel points. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'Der klassische Chat-Gamble: Setze mit Zahlen, Schlüsselwörtern oder Prozenten, jage Jackpots oder spiele mit Twitch-Kanalpunkten. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'Gamble points in chat with numbers, keywords or percentages and chase jackpots. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Verzocke Punkte im Chat mit Zahlen, Schlüsselwörtern oder Prozenten und jage Jackpots. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  // Trivia Game
  'Quiz rounds straight in chat, with questions from the Open Trivia Database, your own list or both, plus blitz rounds and viewer suggestions. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'Quizrunden direkt im Chat, mit Fragen aus der Open Trivia Database, deiner eigenen Liste oder beidem, dazu Blitzrunden und Vorschläge von Zuschauern. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'Quiz rounds in chat, with blitz rounds and viewer suggestions. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Quizrunden im Chat, mit Blitzrunden und Vorschlägen von Zuschauern. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  // Slot Machine Game
  'Chat spins the reels with emotes: adjustable odds, three to six reels, rare emotes pay more, and an optional jackpot pool. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'Der Chat dreht die Walzen mit Emotes: einstellbare Gewinnchancen, drei bis sechs Walzen, seltene Emotes zahlen mehr, und ein optionaler Jackpot-Pool. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'A slot machine in chat, with emote reels and a jackpot pool. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Ein Spielautomat im Chat, mit Emote-Walzen und Jackpot-Pool. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  // Hangman Game
  'Hangman for the whole chat: one word, a row of blanks and everyone guessing at once, while the OBS overlay draws the gallows. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'Galgenmännchen für den ganzen Chat: ein Wort, eine Reihe Lücken und alle raten gleichzeitig, während das OBS-Overlay den Galgen zeichnet. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'Hangman for the whole chat, with an OBS overlay. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Galgenmännchen für den ganzen Chat, mit OBS-Overlay. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  // Battleship Game
  'Battleship on stream: chat commands a fleet against the Admiral, a CPU opponent that never sees your board, on a grid drawn live in OBS. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'Schiffe versenken im Stream: Der Chat befehligt eine Flotte gegen den Admiral, einen CPU-Gegner, der euer Spielfeld nie sieht, auf einem Raster, das live in OBS gezeichnet wird. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'Chat plays Battleship against a CPU Admiral on an OBS overlay. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Der Chat spielt Schiffe versenken gegen einen CPU-Admiral auf einem OBS-Overlay. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  // RhymeTime
  'A word to rhyme with, a clock and a few attempts: chat stakes points and answers in ordinary chat, rhymes nobody listed count too, and the OBS overlay carries the word, the clock and the rhyme that won it. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'Ein Wort zum Reimen, eine Uhr und ein paar Versuche: Der Chat setzt Punkte und antwortet im normalen Chat, auch Reime, die niemand aufgelistet hat, zählen, und das OBS-Overlay zeigt das Wort, die Uhr und den Reim, der gewonnen hat. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'Chat races the clock to rhyme for points, solo or in a battle, with an OBS overlay. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Der Chat reimt gegen die Uhr um Punkte, solo oder im Battle, mit OBS-Overlay. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  // High-Low Game
  'High-Low for Streamer.bot: chat guesses whether the next number from 1 to 100 is higher, lower or the same, with chat commands or Twitch channel points, and keeps session and all-time scoreboards. A Streamer.bot extension for Twitch, YouTube and Kick.':
    'High-Low für Streamer.bot: Der Chat rät, ob die nächste Zahl von 1 bis 100 höher, niedriger oder gleich ist, per Chat-Befehl oder mit Twitch-Kanalpunkten, und führt Ranglisten für die Session und für alle Zeiten. Eine Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
  'Higher, lower or the same: a quick guessing game for chat, with channel points and scoreboards. A free Streamer.bot extension for Twitch, YouTube and Kick.':
    'Höher, niedriger oder gleich: ein schnelles Ratespiel für den Chat, mit Kanalpunkten und Ranglisten. Eine kostenlose Streamer.bot-Erweiterung für Twitch, YouTube und Kick.',
};
