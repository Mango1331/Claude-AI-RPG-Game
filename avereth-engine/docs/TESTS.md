# Tests der Avereth Engine: Profile und Abnahmeumfang

Stand: Repository-Konsolidierung 02.12.2026, Build 4.3.0-c.6.6.282; Atmosphäre-Modus und IMM-Tests seit Build .283; Dateizahlen und aktive Replay-Referenz Stand Build .287. Verbindliche Regeln dazu, welche Prüfung zu welcher Änderung gehört, stehen in der Arbeitsweise auf `main` (`01_ARBEITSWEISE_GPT_CODEX.md`, Abschnitt „Abnahmestrategie“). Diese Datei beschreibt die Befehle.

## Profile

Jede Testdatei gehört genau einer Klasse an: `core`, `ui`, `replay`, `host`, `tools` oder `legacy`. Die Zuordnung steht in `tools/test_profile.mjs`; `tests/unit/test_profiles.test.js` prüft sie. Ein Profil fasst Klassen zusammen und führt jede Datei genau einmal aus, in einem einzigen `node --test`-Aufruf.

| Befehl | Inhalt | Dateien | Zweck |
|---|---|---|---|
| `npm run test:quick -- <Filter> …` | Dateien aus core, ui, replay und host, deren Pfad einen Filter enthält | nach Filter | gezielte Tests der geänderten Funktion, Rot/Grün |
| `npm test` | core + ui + replay | 410 | aktueller Produktbestand, ohne Korpusvergleiche, Werkzeuge und Legacy |
| `npm run test:core` | mechanische Produktregressionen, Node-Hostkampagnen | 362 | Mechanik, Zustand, Fold, Save, Revision |
| `npm run test:ui` | HUD, Darstellung, Bedienung, Projektionen | 36 | kosmetische und UI-Änderungen |
| `npm run test:replay` | Replay-Tests, dann Batch- und Modern-Korpus gegen die aktive Referenz | 12 + 2 Vergleiche | Modellvertrag, Fold, Extraktion, Planner |
| `npm run test:host` | Sandbox-Schutztests | 1 | danach gezielt `npm run smoke:st:isolated` |
| `npm run test:release` | core + ui + replay + host, danach beide Korpusvergleiche | 411 + 2 Vergleiche | vollständige aktuelle Abnahme am Abschlussstand |
| `npm run test:tools` | Live-Runner, Simulator, P0-Werkzeuge, Berichts- und Benchmarkwerkzeuge | 37 | nur bei Änderungen an diesen Werkzeugen |
| `npm run test:legacy` | historische V3-Testrun-Fixtures (Testruns 1–11, Runtime V3) | 12 | nur bei Änderungen am V3-Hostpfad (`src/host.js` `prepareGeneration`/`processReply`, `src/engine.js`, `src/intent.js`, `src/commands.js`) |
| `npm run test:all` | alle Klassen | 460 | nur bei konkretem Bedarf |

`npm run test:… -- --list` zeigt die Dateien eines Profils, ohne sie auszuführen. Der Ausgangsstand vor der Konsolidierung: `npm test` führte alle 437 Dateien mit 4.301 Einzeltests in rund 95 s Wandzeit aus (4 Kerne). Korpusvergleiche und Hostläufe kamen jeweils als eigene, oft wiederholte Läufe hinzu.

## Replay

- Aktive Referenz: `tests/replay/reference/` (Produkt .287 mit den GPT-Restkorrekturen, `b4abc8ab`; zuvor .287, `0f3ef322`); Herkunft, Einordnung der Abweichungen (`state:mechanical`, `state:narrative`, `diagnostic`, `protocol`, `structure`), Regeln und `--rebase`: [README](../tests/replay/reference/README.md).
- `npm run replay:check` vergleicht den Batch-Korpus (2.235 Fälle, rund 75 s); `npm run replay:modern` den Modern-Korpus (298 Fälle, rund 15 s).
- Nach einem Patch mit beabsichtigten Änderungen schreibt `--rebase` am Abschlussstand die nächste Referenz. Das geht nur, wenn nichts offen oder veraltet ist. Danach beginnt die Abnahmeliste leer; es entsteht keine Kette.
- Die historische Vollprüfung gegen .126 mit allen Abnahmelisten bleibt am Commit `920d1d7b` verfügbar (Befehl in der README) und ist keine reguläre Pflicht.

## Hostintegration

- `npm run smoke:st:isolated` (Sandbox, Mockprovider, kein API-Schlüssel, nie persönliche Daten) spielt standardmäßig die fortlaufend gepflegte Standardkampagne `campaign_current` (`tools/st_live/campaign_current_smoke.mjs` auf der Basis `campaign_base_smoke.mjs`). Abgedeckt sind Kampagnenstart und Charakter, Gilde, Startbrett, Vertrag, Party, Reise, Kampf über das Panel, Speichern, Neuladen, Fortsetzung, Swipe, Regenerate und Edit.
- Eine neue Hostfunktion bekommt einen kurzen Haken in `campaign_current_smoke.mjs` oder einen gezielten Modus (`--mode <Modus>`), keine weitere Vollkampagne.
- Atmosphäre (Build .283, Fachplan IMM): gezielter Modus `node tools/st_live/isolated.mjs --mode atmosphere` (`tools/st_live/atmosphere_smoke.mjs`) mit Kleinstdateien in der Sandbox (8×8-PNG, 1-s-WAV): Bild, Musik und Umgebung nach Ort, Kampf und Rückkehr, fehlende Datei, Dynamic Audio an/aus, Aus, schnelle Wechsel, Autoplay vor dem ersten Klick, Chatwechsel. Die Node-Schutzfälle T1–T11 stehen in `tests/ui/e11_atmosphere_*.test.js` (Profil `ui`).
- Die Node-Gegenstücke ohne SillyTavern: `tests/v4/campaign_current.test.js` (fortlaufend gepflegt) und `tests/v4/r281_campaign.test.js` laufen in `core`.
- Historische Vollkampagnen `campaign276` (in `fix276_smoke.mjs`), `campaign277`, `campaign278` und die 22 Modul-Smokes (`--mode both`) bleiben als ausdrückliche Modi erhalten. Ihre einzigartigen Hostprüfanteile sind im Konsolidierungsbericht aufgeführt.
- Nur `smoke:st:isolated`, `smoke:st:check` und `smoke:st:clean` sind für Abnahmen zugelassen. `smoke:st`, `smoke:st:v4` und `smoke:st:c` laufen gegen ein konfiguriertes SillyTavern und löschen dort Testchats.

## Fixtures und Korpora

- `tests/replay/corpus` (Batch16–19), `tests/replay/modern` (OpenRouter .232–.251), `tests/replay/{g23,location,user18,user19}` und `tests/v4/fixtures` sind Testquellen mit festen Pfaden.
- `p0_out/` ist trotz `.gitignore` eingecheckt; `tests/unit/v4_agency.test.js`, `tests/unit/v4_firewall.test.js` und die P0-Werkzeugtests lesen daraus.
- `tests/eval/` enthält Auswertungsdaten der P0-/S2-Messungen ohne eigene Tests.

## Einheitswährung Gold (Experiment, Architekturtransformation Paket 1C)

- Seit Paket 1C kennt die Engine nur Gold (ganzzahlig, 1 cp des bisherigen Systems = 1 Gold). Historische Aufzeichnungen bleiben unverändert: Batch- und Modern-Korpus, Replay-Referenz, Zielkorpus und `p0_out/` werden beim Laden wertgleich angepasst (`tools/gold/convert.mjs`: `recording()`, `adaptedTo()`, `json()`), nie zurückgeschrieben.
- Die Testfixtures (138 Dateien unter `tests/v4/fixtures`, `tests/eval`, `tests/testrun_*`, `tests/ui/fixtures` u. a.) sind in einem gesondert gekennzeichneten Commit einmal angepasst. Jede ist genau `fixtureText(<Original am Ausgangsstand A0 851f6278>)`, also aus dem Original reproduzierbar (`node tools/gold/convert.mjs --fixtures <Datei>` nur auf ein Original anwenden; die Anpassung ist nicht idempotent).
- Regeln des Konverters: Jede Summe mit ihrem Münzwort wird „<n> gold“. Unverändert bleiben Material („a silver ring“, „two copper pots“), Summen ohne ganzes Kupfer und Summen, die schon der alte Leser nicht lesen konnte („one silver ten“). Grenze: Eine elliptische Zahl ohne Münzwort („I have three silver—I'll give two“) behält ihre Zahl.
- Abweichungen des Replays gegen die Referenz .287 stehen begründet mit Fingerabdruck in `tests/replay/reference/accepted.json`: Beispielwörter, an fester Länge geschnittene Texte, Belegbereiche und beabsichtigte Änderungen. Beabsichtigt ist vor allem: Ohne zweite Münze gibt es keine Umrechnung zu korrigieren; eine gemeldete Zahl, die ihren Preiswörtern widerspricht, ergibt keinen Preis.
- **Modern-Korpus unter Gold ist nur ein Pfadvergleich (verbindlich bis Paket 5, GPT-P1-04).** Die aktive Modern-Referenz enthält die Ausgaben und Welten der alten Münzen nur als Hashes. Eine Gold-Engine wird mit ihr deshalb nur auf dem Pfad durch die aufgezeichneten Antworten verglichen (Zwecke, unbenutzte Folgeantworten, unerwartete Aufrufe; Ausgabe `PATH ONLY`). Hinzu kommen die Integritätsprüfungen jedes Falls: Fold, `validateState`, persistierter JSON-Zustand, Eingabebeleg, mechanische Invarianten. Ein grüner `replay:modern` ist damit **keine Zustandsregression**: Geänderte Ausgaben, Welten oder Prompts bleiben unbemerkt, solange die Pfade gleich sind. Vor einer Produktübernahme legt Paket 5 die erste Gold-Referenz an: `node tools/replay/modern.mjs --rebase --sha <Produktcommit> --gold-reference` an einem sauberen Produktcommit mit Pfadvergleich ohne offene Fälle. Sie schreibt die vollen Einträge mit `gold: true`; jeder spätere Lauf vergleicht dann wieder Ausgabe, Welt und Prompts. Den Inhalt dieser ersten Gold-Referenz prüft Paket 5 gegen die Abnahme; die Referenz selbst bestätigt ihn nicht.
