<!--
  The German of _tools/problems.md, for the German help page (de/help/index.html): the same
  problems in the same order and format. Keep the two in step. The names of buttons, tabs and
  menus in Streamer.bot and OBS stay as those programs show them. Links are relative to the help
  page, so they lead to the German pages.
-->

## Ein Befehl bekommt im Chat keine Antwort
For: jedes Projekt mit Chat-Befehlen

- **Ausgeschaltet.** Die Befehle jedes Projekts werden ausgeschaltet importiert. Öffne in Streamer.bot den Tab **Commands**, klicke mit rechts auf die Gruppe des Projekts und dann auf **Enable All**. Schritt 3 von [Erste Schritte](../#start) zeigt es.
- **Nicht für alle.** Manche Befehle sind nur für Moderatoren oder VIPs. Auf der [Befehlsseite](../commands/) steht, wer welchen benutzen darf.
- **Plattform ausgelassen.** Eine Plattform, die in den **Sources** des Befehls nicht angehakt ist, bekommt dort keine Antwort, und Streamer.bot muss mit dem Chat dieser Plattform verbunden sein.
- **Cooldown.** Viele Befehle warten ein paar Sekunden, bevor sie demselben Zuschauer wieder antworten.

## Fehler wegen fehlender Verweise nach einem Import
For: alles, was aus Streamer.bot 1.0.7 exportiert wurde, egal von wem

Streamer.bot zeigt Compilerfehler wie *The type or namespace name … could not be found* oder *are you missing an assembly reference?*, und **Find Refs** behebt sie nicht.

Ein Export aus Streamer.bot 1.0.7 speichert seine .NET-Verweise relativ zu dem Ordner, in dem Streamer.bot auf dem PC lag, der ihn erstellt hat. Liegt Streamer.bot woanders, zeigen diese Verweise ins Leere. [SBRefFix](../projects/sbreffix/) schreibt sie so um, dass sie auf jedem PC stimmen: Lass es über die `.sb`-Datei oder den Import-String laufen, bevor du importierst, oder bitte den, der sie geteilt hat, darum. Passiert es bei einem der Projekte hier, melde es bitte auf der GitHub-Seite des Projekts.

## Das OBS-Overlay bleibt leer
For: Blackjack, Battleship, Hangman, Trivia, RhymeTime, OBS Notes

- **Die richtige Datei.** Die Browserquelle muss die Overlay-Datei zeigen, die die Einrichtungsanleitung des Projekts nennt, aus dem Ordner, den sein Einstellungsfenster anzeigt.
- **Noch nichts zu zeigen.** Die meisten Spiel-Overlays zeichnen nur, während ein Spiel läuft, und sind dazwischen unsichtbar.
- **Die Verbindung.** Je nach Projekt erreicht Streamer.bot das Overlay über seine Verbindung zu OBS oder über seinen eigenen WebSocket-Server. Die Einrichtungsanleitung sagt, welche; prüfe in Streamer.bot, ob sie verbunden bzw. gestartet ist.
- **Nach einem Update.** OBS behält die Seite, die es geladen hat. Rechtsklick auf die Browserquelle, **Eigenschaften**, **Cache der aktuellen Seite aktualisieren**.

Die FAQ jedes Spiels hat dazu einen Abschnitt *OBS Overlay* mit mehr.

## Zuschauer gewinnen oder verlieren keine Punkte
For: die Chat-Spiele

- **Die Punkte-Variable.** Die Spiele zahlen in die Variable aus, die dein Punktesystem benutzt. Ihr Name in den Einstellungen des Spiels muss genau stimmen.
- **Gratis-Modus.** Ist ein Gratis-Modus an, zahlt und gewinnt niemand; das Einstellungsfenster zeigt, wann er an ist.
- **Kanalpunkte.** Wo ein Spiel Twitch-Kanalpunkte nimmt, ziehen manche Modi bei einer Niederlage absichtlich keine Punkte ab.

Der Abschnitt *Points* in der FAQ des Spiels listet seine eigenen Einstellungen: [Blackjack](../projects/blackjack-game/?tab=faq), [Classic Chat Gamble](../projects/classic-chat-gamble/?tab=faq), [Slot Machine](../projects/slot-machine-game/?tab=faq), [Trivia](../projects/trivia-game/?tab=faq), [Hangman](../projects/hangman-game/?tab=faq), [Battleship](../projects/battleship-game/?tab=faq), [RhymeTime](../projects/rhymetime/?tab=faq).

## Wo sind die Einstellungen?
For: jedes Projekt mit Einstellungsfenster

Jedes Projekt hat eine Aktion, die sein Einstellungsfenster öffnet. Öffne in Streamer.bot **Actions**, such die Gruppe des Projekts und darin seine Settings-Aktion, klicke mit rechts auf ihren Trigger und dann auf **Test Trigger**. Schritt 3 von [Erste Schritte](../#start) zeigt es. Die Einstellungen selbst sind Dateien in deinem Streamer.bot-Ordner, du kannst sie also mit ihm sichern.

## Woher weiß ich, dass es eine neue Version gibt, und wie aktualisiere ich?

- **Das Einstellungsfenster sagt es dir.** Die meisten Projekte fragen GitHub nach dem neuesten Release, sobald sich ihr Einstellungsfenster öffnet, und zeigen darin einen **Update**-Hinweis.
- **Der Release-Feed.** Der [Release-Feed](../../feed.xml) listet jede neue Version jedes Projekts, für jeden Feed-Reader.
- **Aktualisieren.** Lade das neue Release herunter und importiere es wie beim ersten Mal, über das alte. Die Einstellungen sind eigene Dateien und bleiben. Der Changelog des Projekts sagt, wenn eine Version mehr braucht.

## Der Kick- oder YouTube-Chat bekommt keine Antwort
For: Projekte, die nicht nur auf Twitch laufen

Streamer.bot muss mit der Plattform verbunden sein, und die Plattform muss in den **Sources** des Befehls angehakt sein. Manche Funktionen gibt es nur auf Twitch, zum Beispiel `/me`-Nachrichten; die Seite jedes Projekts zeigt, mit welchen Plattformen es läuft.

## Posts an Discord, Stoat oder GameVox kommen nicht an
For: Suggestions To, Better Stream Announcements, TwitchSentry

- **Die ganze Webhook-URL.** Kopiere sie noch einmal aus den Webhook-Einstellungen des Kanals; eine abgeschnittene URL oder ein gelöschter Webhook lässt nichts durch.
- **Die richtige Einstellung.** Jeder Dienst hat seine eigene Einstellung für seinen Webhook. Die Einrichtungsanleitung des Projekts nennt sie.
- **Das Log.** Im Log von Streamer.bot steht, was der Dienst geantwortet hat, und das nennt meist das Problem.
