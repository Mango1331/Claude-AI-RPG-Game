# World Explorer – wiederverwendbare Runner-Vorbereitung
20.12.2026 · vorbereitet durch GPT während U40. Keine Produktänderung, kein Provideraufruf und keine automatische Test-/Budgetfreigabe. Referenz: A0 .334, `af46ae90d007f8c9f2d65d8cf49f69744f0efb4c` (Remote-Stand der geprüften Runnerdateien, nicht die endgültige U40-Abnahme).

## Verwendung nach U40
- [Spielerprofil](world_explorer.json) enthält die tatsächlichen Spieleranweisungen, getrennt von Narrator und Engine. Keine Kenntnis interner Daten, keine Gildenarbeit. Drei auswählbare Spielerpersönlichkeiten für Warrior, Mage, Rogue. `user_v3` und die fünf alten Bühnenspieler bleiben erhalten. Der Patch enthält eine identische Kopie der Profil-JSON an ihrem benötigten Runnerpfad.
- [Runner-Overlay](world_explorer.patch): opt-in auf dem bestätigten, fixierten Produktcommit in einem **separaten Testcheckout** anwenden. Nur Runner-/Testdateien unter `tools/st_live/live` und eine neue einzelne Offline-Prüfdatei, kein Produktcode. Kein extra Remote-Entwicklungsbranch, keine konkurrierende A0-Änderung. Das Overlay ist der vorbereitete Teststand und wird nicht automatisch in A0 integriert.
- Im Checkout von A0 (nach .334 Gegenreview bzw. dessen freigegebenem Nachfolger) aus dem Repository-Wurzelverzeichnis:

```sh
R=/absoluter/pfad/zu/testrun_10b/vorbereitung-world-explorer
git apply --check "$R/world_explorer.patch"
git apply "$R/world_explorer.patch"
cd avereth-engine
node --test tests/live_runner/world_explorer.test.js
```

Wenn die Kontextzeilen nach dem U40-Abschluss abweichen, nur die Runner-Anpassungen anhand des Diffs mit dem aktuellen Stand abgleichen und gezielt prüfen. Nicht Produktdateien zurücksetzen. Kein unbesehenes Anwenden früherer kompletter adapter307k.patch-Overlays zusätzlich (überlappende lokale Spieler-/Abrechnungsänderungen). Andere benötigte reine Testwerkzeugbelege wie Providerführung, Rohchat-Export und Sandbox-Stabilisierung aus jüngsten archivierten Naturtests gezielt abgleichen. Reproduzierbaren endgültigen Runner-Diff und Runner-Hash im Runarchiv festhalten.

## Was sich am Runner tatsächlich ändert
- Die opt-in IDs `Mara-world-explorer`, `Ivo-world-explorer`, `Linn-world-explorer` aktivieren das neue Profil. Keine Änderung der alten Persona-Prompts. Der allgemeine Gildenimpuls und die Aufforderung, Questboard zu nutzen, fallen für diese IDs komplett weg. Stattdessen freie Entdeckungen, lebendige Wildnis, echtes Ressourcenmanagement, neue Siedlungen, Ländergrenzen, Wiederbesuche, organische NPC-Interaktionen. Kein vorgegebenes Weltziel, keine künstliche Debug-/Testaufgabe. Aktive UI hat Vorrang, Freitext wenn sachlich nötig.
- Codex (oder je Kampagne ein unabhängiger Codex-Agent) ist der tatsächliche Spieler und entscheidet lokal. Neue IDs erfordern `localPlayer:true` und eine **eigene private Mailbox**. `models.player` muss bei diesem Modus fehlen. Spieler-Tape-Einträge haben Modell `local/codex`, exakt null Tokens und USD; ein lokaler Spielerauftrag wird nicht an Provider oder Stub geschickt. Die Abrechnung und Replay-Validierung unterscheiden nur diesen ausdrücklich gewählten Modus. Alte Läufe verwenden weiterhin den alten Pfad. Die echte Kampf-Kommentarrolle ist anhand ihres tatsächlichen Systemprompt-Präfixes ebenfalls buchbar; unbekannte Rollen bleiben gesperrt.
- Der vollständige normale Screen-Request (nur sichtbare Spielerinformationen und Erinnerungsnotizen) erscheint atomar in `$AVERETH_EXPLORER_MAILBOX/view.json`. [choose.mjs](choose.mjs) liest und beantwortet die Mailbox mit exakt dem angezeigten Request-ID. Die Antwort wird mit actual UI und gespeichertem Zustand vom bestehenden Runner geprüft. Max. 20 Minuten Wartezeit pro Entscheidung, keine automatische Wiederholung; stale oder defekte Antwort stoppt mit erhaltenen Diagnosedaten.
- Agenten niemals interne Content-/Spawnlisten, Enginezustand oder GPT-Bugberichte als Spielwissen geben. Auch ein wissender Haupt-Codex darf den separaten Spieleragenten nicht zu einem bestimmten Fehler oder vorbereiteten Ort lotsen. Jeder darf sich als Spieler Notizen zu Eindrücken und erlebten Orten machen. Analyse nach den Läufen separat.

```sh
export AVERETH_EXPLORER_MAILBOX=/absoluter/pfad/zu/test-mailbox/mara
# Je Kampagne exklusiv neue, leere Mailbox und eigene markierte ST-Sandbox.
node "$R/choose.mjs" "$AVERETH_EXPLORER_MAILBOX" read
# ID und Entscheidung im folgenden Muster immer aus der tatsächlich angezeigten view.json einsetzen:
# node "$R/choose.mjs" "$AVERETH_EXPLORER_MAILBOX" AKTUELLE_ID '{"text":"*i follow the path*","note":"curious about the ruins"}'
```

## Gesperrte Laufplanung und Budget
[Kampagnenplan](KAMPAGNENPLAN.json): drei unabhängige frische Level-1-Kampagnen an unterschiedlichen verfügbaren Startorten; bis 180 tatsächlich bestätigte Eingaben pro Kampagne und 1.200 Spielerentscheidungen inkl. UI-Navigation. Das ist ein Vorschlag, kein Zwang zur Mindestdauer bei Tod/echtem Blocker. Keine normalen Gildenquests; keine Gegenstände, XP, Rang, Teleports oder Ziele künstlich vorbuchen. Unterschiede zwischen Reisen, echten Neu-Entdeckungen und bereits vorbereiteten Orten später im Analystenbericht belegen.

Plan ist absichtlich kein ausführbarer Live-Config: `approved:false`, Budget offen. Vor Start den bestätigten Gesamtdeckel auf die Kampagnen als disjunkte `maxUsd`-Teilbudgets aufteilen (Summe <= genehmigter Deckel, keine automatische Überschreitung; offener Request/ausstehende Reserve zählt voll). Separat auch ein Anbieter-Schlüssellimit, soweit verfügbar. Konfigurationen gemäß `docs/KAMPAGNEN.md` erstellen; `localPlayer:true`, keine Rolle `player`, übrige tatsächlich gebrauchte Produktrollen (narrator, plan, interpret, extract, forge, forge_repair, party_decision, comment) mit überprüften Preisen/Token- und Kostengrenzen. Kein Board-/unbekannter Provideraufruf. `maxCalls` zählt konservativ auch die kostenlosen Spielerentscheidungen. `approved:true` erst nach ausdrücklicher Nutzerfreigabe. Keine Schlüssel in Config, Log, Mailbox oder Repository.

Vor einem bezahlten Start:
1. HEAD, Engine-/Vertragsversion, Overlay-Hash und Sandbox prüfen.
2. Offline-Unit-Test erneut ausführen und `npm run campaign -- preflight CONFIG` je fertiggestellter Config mit `approved:false`; kein API-Key.
3. Bezahlfreie echte Bühnen-/Mailbox-Probe mit Stub auf finalem isoliertem Checkout: Start, sichtbare Auswahl, Text, lokale Entscheidung, eine simulierte Produktantwort, Save/Reload, verify und soweit passend engine/replay. Die vorliegende Vorbereitung hat noch keinen vollständigen ST-Browserlauf gemacht.
4. Übergreifende Budget-/Provider-/Archivführung analog zu früheren Runs verifizieren, erst danach live nach Freigabe. Bei Offline-Prüf- oder Werkzeugfehler nur Testwerkzeug korrigieren, Produktbefunde festhalten.

## Erkundungsserie – Auswertung
Codex spielt aus Sicht normaler Spieler, nicht als adversarialer Tester. Keine Checkliste während der Kampagne. Analyse danach: tatsächliche Reisen zwischen Regionen und Ländern; sichtbare Entdeckungen vs. vorbereitete Orte; neu erzählte dauerhaft gespeicherte Orte/Dungeons und Wiederbesuche; freie Jagd, Vorräte, Ruhe, Überleben, Handel und Upgrades, Charakterentwicklung ohne Gilde; erlebte Leere, Wiederholungen und Momente echter Entdeckungsfreude. Kein Fortschrittsbonus erzwingen, keine Produktkorrekturen während der Runs. Bei technischen Fehlern, soweit möglich normal weiterspielen; Sicherheit, Save-Integrität oder harter Blocker können abbrechen. Originalbelege, Rohchat/Eventexport, Tape inkl. lokaler Spielerentscheidungen, Kosten, Rollen, tatsächliche Dauer, Sichtungsnotizen und gemeinsame Review auf main. Präfixe nicht doppelt zählen; kein Gesamt-GO aus dem Test.

## Tatsächliche Vorbereitung
Offline auf den byte-geprüften relevanten Runnerdateien am genannten .334-Stand: **4/4 gezielte Node-Tests bestanden**, inklusive 3 neuer Profile, localPlayer-Budget und Provider-Sperre, Mailbox-Zugriff ohne fetch/reserve, null Kosten, Wiedergabe der lokalen Entscheidung, fehlende/stale Mailbox und Timeout. **15** direkte Vergleiche der alten Prompts mit Originalmodul identisch (5 Personas × 3 Screen-/Memory-Kontexte). Syntaxprüfung aller geänderten JS-Module, `git diff --check` und `git apply --check` gegen die geprüften Basisdateien bestanden. Agentenhelfer: Lesen, einmalige Auswahl, doppelte und veraltete Auswahl zurückgewiesen. Keine Browser-/ST-Laufzeitabnahme und keine Provideraufrufe; abschließende echte Offline-Probe wie oben vor einem Start notwendig. 
