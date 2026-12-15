# Bestand, Laufzeiten und Ausführungsregeln

[Übersicht und Stand](README.md) · [Schutzfälle](02_SCHUTZ_UND_ENTSCHEIDUNGEN.md) · [Replays](03_REPLAYS.md)

## Was wurde gezählt und ausgeführt?

Als Grundgesamtheit dient der versionierte Baum von .293. Von 1.783 Dateien in `avereth-engine` liegen 957 unter `tests/` (49.406.413 Byte), 200 unter `tools/` (2.438.707 Byte) und 24 in `p0_out/` (1.178.066 Byte). Davon sind 640 aktive oder separat aufrufbare `*.test.js` mit 115.073 Zeilen und 8.648.535 Byte. Die restlichen 541 Einträge sind einzeln mit Pfad, Länge, SHA-256-Präfix, Verbraucherhinweis und Maßnahme in [ressourcen.csv](ressourcen.csv) erfasst. Dazu kommen die [27 npm-Skripte](npm.csv). Produktinhalte wie `content/`, Erweiterung, Lore und Presets sind Eingaben der Prüfungen. Die Bestandszahlen erfassen keine installierten Pakete.

Ermittlung über `git ls-files`, den tatsächlichen Baumdurchlauf und `classOf/select` aus `tools/test_profile.mjs` sowie den Node-Testreporter. `fixtures` wird vom Runner beim Suchen übersprungen. Die Zuordnung wurde mit den ausgeführten Dateien und Fallzahlen abgeglichen. Der erste gemeldete Titel und die Einstiegszeile in [bestand.csv](bestand.csv) dienen als Suchanker, die [Familien](familien.csv) bewerten zusammengehörige Fälle. Der Log zählt Änderungen am Pfad in Nicht-Merge-Commits ohne Verfolgung über Umbenennungen. Kurz-SHA für erste und letzte Berührung sind keine Garantie für das ursprüngliche Entstehungsdatum. Titelvergleich über alle Laufereignisse ergab 5.496 verschiedene Titel. Gleich benannte Wiederholungen etwa in `live_0930*` spielen unterschiedliche Daten ab. Semantische Überschneidungen wurden zusätzlich im Code und mit Gegenproben geprüft.

### Messung auf einem festen Checkout

Linux, Node 24.22.1, CPU-Kontingent 4 Kerne, 16 GiB, System-Chromium 156.0.8078.79. Je Klasse ein Prozess `node --test` mit vollständiger sortierter Dateiliste und lokalem Reporter für `test:pass/fail/summary`. Danach beide unveränderten Vergleichsbefehle aus dem Profil. Messung mit monotoner Uhr um den Prozess und Nutzer- plus System-CPU der beendeten Kindprozesse. Separate Klassen, teils konkurrierende Arbeit im Rechner einschließlich ST und UI-Stichprobe, kein kontrollierter Mehrfachbenchmark. `datei_ms` ist die gemeldete Dateidauer, `testkoerper_ms` die Summe gemeldeter Einzeltests. Startaufwand, Wartezeiten und parallele Fälle machen beides ungeeignet zum Addieren zur Gesamtlaufzeit. **Wall** misst verstrichene Sekunden. Die CPU kann parallel mehrere Sekunden pro Sekunde verbrauchen.

| Klasse oder Vergleich | Dateien | Fälle | bestanden | Wall s | CPU s | Tatsächlicher Schwerpunkt |
|---|---:|---:|---:|---:|---:|---|
| Core | 430 | 4.222 | 4.222 | 194,168 | 617,174 | Regeln, Host in Node, Modelle, historische Adapter und Invarianten |
| UI | 83 | 469 | 469 | 75,563 | 180,245 | Bühne, HUD, Medien, Projektion, teils echte Buchungen |
| Replay | 68 | 429 | 429 | 59,035 | 158,651 | Originalfälle, lange Ketten, Vergleichslogik, 344 kurze Batch-Fälle eingebettet |
| Host | 1 | 8 | 8 | 5,859 | 6,656 | Schutz der ST-Sandbox, kein Spielstart |
| Tools | 46 | 274 | 274 | 62,021 | 67,406 | Testspieler, Simulator, Analyse-, Kosten- und Berichtswerkzeuge |
| Legacy | 12 | 99 | 98 | 2,138 | 7,167 | historische Laufdaten V1–11 über V3 |
| Batch vollständig | 10 Läufe | 2.235 | 2.235 | 156,492 | 175,203 | Vergleich einzelner Records am ursprünglichen Vorzustand |
| Modern vollständig | 32 aktive Arme | 298 | 298 | 43,953 | 39,812 | gespeicherte Aufrufpfade, Ausgabe, Welt und Prompts |

Keiner der 5.501 Node-Tests wurde übersprungen oder abgebrochen. Die Korpuszahlen sind eigene Einheiten. Ein Node-Test kann Hunderte Records prüfen. [messungen.json](messungen.json) enthält alle über den Messwrapper erhobenen Läufe, auch Fehlläufe. `uiok/toolsok` sind die vollständigen Wiederholungen. `ui/tools` fielen zuerst mit 21 bzw. 12 Fehlern in jeweils sieben Dateien aus. Playwright war installiert, sein Standardpfad für das Headless-Shell-Binary fehlte. Neuere Tests werten `AVERETH_CHROMIUM_EXECUTABLE` aus, andere rufen `chromium.launch()` direkt auf. Ein temporärer Browserpfad auf denselben Systembrowser behob dies für die betroffenen Dateien und anschließend für beide ganzen Klassen. `legacyretry` reproduzierte den V2-Fehler. `audit` wiederholte Modern mit Ausgabespur (23,990 s). Diese Streuung begrenzt die Aussagekraft von Einzellaufzeiten. `M*` bezeichnet isolierte Mutationen, ein Fehler ist dort regelmäßig das erwartete Signal. `target`, `targetareas` und `chains` sind Diagnosewerkzeuge, Details im Replay-Kapitel.

### Welche Befehle überschneiden sich?

Die Testklassen seit `57ec9262` sind disjunkt. Innerhalb eines Aufrufs führt der Selektor jede ausgewählte Datei einmal aus. Die folgenden Zeiten sind **Summen der separaten Bausteine**. Die wirkliche Laufzeit einer gemeinsamen Node-Ausführung kann davon abweichen.

| Befehl | Node-Dateien / Tests | Externe Vergleiche | Summe s |
|---|---:|---|---:|
| `npm test` / current | 581 / 5.120 | keine | 328,766 |
| `npm run test:replay` | 68 / 429 | Batch und Modern | 259,480 |
| `npm run test:release` | 582 / 5.128 | Batch und Modern, ST separat | 535,070 |
| `npm run test:all` | 640 / 5.501 | keine, inkl. Tools und rotem Legacy | 398,784 |
| `npm run test:host` | 1 / 8 | keine | 5,859 |
| `replay:check` und `replay:modern` | 0 / 0 | einzeln dieselben beiden Vergleichsbefehle | 200,445 |

Eine dokumentierte echte .293-Abnahme maß für Release 693,6 s mit 5.128 Tests, siehe [Übernahme](../AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md). Unterschiedliche Maschine und Last erlauben keinen Geschwindigkeitsvergleich mit der Summenrechnung.

- `current` vor Release auf unverändertem Stand wiederholt 581 Dateien, rechnerisch 329 von 864 s (38 %). Core + UI + vollständiges Replay vor Release wiederholt 581 Dateien **und** beide Korpora, etwa 529 s. `all` und Release teilen 582 Dateien. Nach `test:replay` kosten die beiden separaten Vergleichsskripte weitere rund 200 s. Diese Szenarien schließen einander aus.
- Innerhalb Release stecken 344 von 2.235 Batch-Vergleichen bereits in `replay/replay`. Gemessen 12,22 s für diesen Einzeltest bzw. 16,37 s für einen weiteren Aufruf der ganzen Datei. Beim Vollvergleich dessen vier Laufresultate auf dieselben Regeln prüfen, nur die erneute Berechnung einsparen. Metadaten-, Fehlerklassen-, Manipulations- und Akzeptanztests der Datei bleiben. Bei Quick ohne Vollvergleich den kurzen Satz direkt ausführen.
- Spätere Auslagerung beider Vollvergleiche würde vor Ersatzkosten rechnerisch bis zu 200 s aus dieser Release-Zusammensetzung verlagern. Historische Vergleiche fallen weiter in Deep und bei entsprechenden Änderungen an. Neue Kampagnen haben noch keine gemessenen Kosten. Diese Verlagerung ist **kein heutiger Einsparungsnachweis**.
- Der Filter arbeitet als ODER über enthaltene Pfadteile. `trade` trifft 20, `hud` 12, `host` 9, `pulse` 11, `atlas` 3, `stage_` 43 und `r282_k1` sogar fünf Dateien. `quick` schließt Tools und Legacy aus. Filter bei `replay` und `release` kürzen die Dateiliste, lassen die Vergleichsbefehle aktiv. Einen gefilterten Lauf nie als vollständige Abnahme ausweisen.

### Konkrete Proben für die Auswahl

`node tools/test_profile.mjs quick --list -- tests/v4/stage_trade_routine.test.js tests/ui/stage_atelier.test.js` zeigt die Auswahl vor dem Lauf. Für die Ausführung `npm run test:quick -- tests/v4/stage_trade_routine.test.js tests/ui/stage_atelier.test.js`. Vollständige Pfade verhindern die meisten unbeabsichtigten Treffer. Für die Pilotlisten in [messungen.json](messungen.json) die Kurzform um `tests/` und `.test.js` ergänzen.

| Versuch | Ergebnis | Interpretation |
|---|---|---|
| `schutz`, 13 Dateien aus Core, Replay und UI | 124/124 in 9,142 s | Erfasst einen großen Teil der gezielt provozierten Fehler. Für die Freigabe fehlen weitere Kontrollen. |
| Dieselbe Liste mit `--test-concurrency=1` und `=4` | 19,713 gegen 9,711 s, CPU 26,554 gegen 30,710 s | 51 % kürzere Wall-Zeit in dieser Stichprobe bei höherem CPU-Verbrauch. Standard-Quick war schon parallel. |
| `handel`, vier Dateien einschließlich Bühnenbrowser | 39/39 in 22,686 s | Echte Bedienung zusätzlich zur schnellen Mechanik. Unter Last dauerte allein dieselbe Gildendatei 40,63 s. |

Die Schnittmenge der Pilotliste mit den roten Dateien aus [gegenproben.csv](gegenproben.csv) umfasst **14 von 18** Proben. M6 und M12 überlebten, M15 erfordert zusätzlich `v4/native_actions_212`, M18 zum Beispiel `v4/pulse_a`. Das ist zunächst ein Abgleich der Dateinamen. Die [auf 15 Dateien ergänzte Auswahl](05_NACHPROBE_295.md) wurde anschließend gegen alle 18 Fehler ausgeführt. Als künftiges Quick die fehlenden Schutzfälle, `unit/rules`, `unit/combat_start` sowie je Diff betroffene Dateien ergänzen.

**Kritischer Befund am Runner.** `tools/test_profile.mjs` wertet nur `spawnSync(...).status` und anschließend den Wahrheitswert von `code` aus. In einer lokalen Node-Vorladung wurde ausschließlich die Antwort des Prozessstarters durch `{status:null, signal:'SIGTERM', stdout:'', stderr:''}` ersetzt und der eingebaute ESM-Export synchronisiert. Sowohl Quick für `tests/unit/rules.test.js` als auch Release meldeten `OK` mit Exit 0, obwohl dabei kein Kind lief. Dies belegt die Behandlung eines simulierten Abbruchs. Es gibt keinen Beleg dafür, dass ein früherer echter Lauf abgebrochen ist. Künftig pro Phase Fehlerobjekt, Signal, Status exakt 0 und vollständige Ergebniszahlen verlangen. Auch Startfehler, leere Reportergebnisse, fehlende oder unerwartet übersprungene Browserfälle und abgebrochene Vergleiche im Selbsttest des Runners rot machen. `tests/unit/test_profiles.test.js` sichert Zuordnung und Befehle, seine Schwelle `>400` erkennt keine einzelne verschwundene Datei. Einen nachvollziehbaren Inventardiff und Pflichtfälle je Schutzbereich ergänzen.

## Teure Arbeit und gemeinsame Testdaten

| Bereich | Messpunkte pro Datei in Sekunden | Vertretbarer Umbau |
|---|---|---|
| Core | `v4/gen35_ir` 9,32 · `patch7` 9,17 · `user30_gpt_rest_trade` 8,75 · `user30_ap3_trade` 7,31 · `user31_minipatch` 7,04 · `gen35_envelope` rund 7 | Alte Parser-Parität in eigene Gruppe. Gemeinsame, unveränderte Handelspräfixe einmal falten, vor jedem Fall unabhängig klonen. Gegenteilige Eigentums- und Mengenfälle einzeln zählen. |
| UI | `ui/stage_guild` 40,63 · `hud01_approach` 15,70 · `u28_area_anchor` 14,38 · `u28_trade_qty` 13,45 · `hud07_rest` 12,38 | In `stage_guild` sechs Browserstarts in einer Datei. Ein Browser pro Worker und frischer Kontext mit eigener Seite, Speicher, Uhr und Netzregeln je Test. Bei Absturz Datei kenntlich neu starten. Zuerst hier fünf Starts einsparen und danach neu messen. |
| Replay | `replay/movement_chain` 24,44 · `replay/replay` 15,75 · `naturtest_hud_matrix` 6,24 · `naturtest_chains` 5,06 | Dekompression und Präfixberechnung teilen, bei Zweigwechsel ab letztem gemeinsamen Ereignis neu aufbauen. Den unabhängigen Voll-Fold als Kontrolle erhalten. |
| Tools | `live_runner/hud_runner` 47,57 · `hud08_words_send` 20,44 · `hud13_ground` 11,62 | Runner-Start und simulierte Wartezeiten messen. Scanner lokal an DOM-Beispielen testen, Versand und Stabilisierung im Browser belassen. |

`tests/helpers.js` hält zwei Modul-Caches. Getrennte Node-Dateiprozesse teilen sie nicht. Die Kennzeichen in `bestand.csv` sind überlappende Texttreffer, keine Aufrufzähler. P steht für `loadProductContent(` (402 Dateien), L für `loadContent(` (107, davon 88 Core), R für `offeringRecover(` (15), A für `./adapted/` (152), F für `finance_legacy` (22), B für `launch(` (23) und S für `readFileSync` mit Quellen-, Index- oder CSS-Bezug in derselben Zeile (13). Die S-Liste beginnt die Prüfung auf Implementierungsbindung. Schutz vor verbotenen Importen kann einen Quelltest rechtfertigen.

L lädt die alte Welt aus `tests/legacy_world.json`, sechs Attribute auf je 5 und Ruleset 1. R bietet den aktuell pausierten Recover-Auftrag künstlich an. Auch `v4/campaign_current` macht diese Ausnahme. Sie ist mit `v4/n9_recover_paused` und der echten ST-Kampagne abzugleichen. Die reguläre Node-Kampagne später auf öffentlich erreichbare Angebote umstellen, Recover separat mit bewusst markiertem Inhalt prüfen. Keine globale Wiederverwendung mutierbarer Chats, Würfel, `pulse.force`, Mocks oder Einstellungen. Der Ownership-Prüfer im Helfer muss aktiv bleiben. Vor jeder gemeinsamen Fixture Vergleich mit uncached Start, zwei Reihenfolgen, zwei Kampagnen und Wiederholungsbuchung. Cache nur für unveränderliche Daten, Schlüssel aus Inhalts-, Regel-, Adapter-, Präfix- und Revisionshash. Die Prozessisolation beibehalten.

## Browser, Host, Medien und lange Läufe

**Echtes ST mit lokalem Mock.** Eigene markierte Sandbox, ST 1.19.1 bei `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, getrennte Ports 18231/18232, lokaler Browser, keine persönlichen Chats. Installation zunächst wegen npm-Cache abgebrochen, dann temporären Cache verwendet. `smoke:st:check` für die Umgebung, `smoke:st:isolated` für die aktuelle Kampagne. Einziger vorgesehener Hostweg über den isolierten Starter. Die älteren `smoke:st`, `smoke:st:c`, `smoke:st:v4` und direkte Starts von `run_c.mjs` aus der normalen Bedienoberfläche herausnehmen oder auf Isolation führen. Ein ungeschützter Hostlauf kann Testchats im verbundenen Profil löschen.

| Isolierter Versuch | Befund | Nächster Schritt |
|---|---|---|
| `campaign_current` unter Last, 189 s | 77/78. `noPageErrors` scheiterte mit `Unexpected token 'I', "Internal S"... is not valid JSON`. Im Browser war ein HTTP 500 sichtbar. | Endpunkt und Ursache bleiben offen. Getrennt von dem früher dokumentierten veralteten Save untersuchen. Kein pauschales Ausblenden des Fehlers. |
| Diagnose mit temporärem Playwright-Response-Listener, `stage`, 144 s | 51/51. Navigation, echte ST-Eingabe, Stop, Swipe, Edit, Reload, Atlas, lange Fixture und schmale Ansicht. Erwarteter „Clicked stop button“ wird gezielt gefiltert (`stage_smoke.mjs` um Z. 120). | Erlaubte Stop-Fehler an den bewussten Abbruch binden. Weitere Seitenfehler und fehlende Antworten einzeln melden. |
| Danach `campaign_current`, 167 s | 78/78, keine Seitenfehler. | Weitere Wiederholungen mit und ohne Last bei Hostarbeit. Beim ersten Fehler Route ohne Parameter, Status, Schritt, Save-Revision und Zeitpunkt sichern. |

Das ST-Kampagnengerüst `campaign_base` und die aktuelle Kampagne decken eine echte Sitzung ab. Node kann isoliert mehr ungünstige Reihenfolgen erzwingen. Beides behalten. [st_modi.csv](st_modi.csv) enthält 44 Modusschlüssel plus `both`. `standard` enthält 22 historische Module und `reread`, `failsoft` setzt zusätzlich den Fehlerpfad. `both` startet beide nacheinander. `action_saves` enthält die Schalter von `action_review`, `action_host` und `action_finance`. `scene221` enthält `trade_hud`. `base` hat keine Zusatzschalter. Gleiche Schalter garantieren keine identischen Vorbedingungen, Reihenfolgen oder Wirkungen. Vor Zusammenlegung auch Step-IDs und Endzustand vergleichen. `campaign276/277/278` und breite Doppelläufe nur bei tiefen Hoständerungen. `stage_*`-Hilfen mit Callback sind nicht automatisch eigene Modi.

**Separater Browser-Smoke.** `npm run smoke:browser` scheiterte nach 11,095 s. Die vier Ablehnungsindikatoren für alte Kampagnen waren wahr, der verkürzte ST-Kontext meldete `ctx(...).getRequestHeaders is not a function`. Die zweite Seite wählt absichtlich `planner:false` (`tools/browser_smoke.mjs` Z. 141–142). Sechs erwarteten Requests standen zwölf beobachtete gegenüber, darunter wiederholte Brett- und Extraktionsaufrufe. `playerActions`, `barrier`, `worldShown`, `generateRawPath`, `world` und `requests` blieben falsch. Das alte Skript taugt in diesem Zustand nicht als Produkturteil. Aufteilen in minimale sichere Ablehnung und echten aktuellen V4-C-Start. CSRF, fehlende Schlüssel im Body, richtige Aufrufrolle, ausstehende Antwort, Sperre und sichtbares Ergebnis gegen Fold separat prüfen. Bestehende ST-Modi `host_contract`, `extractor261`, `reread` und `campaign_current` bieten Bausteine. Vollständige Ersatzabdeckung ist noch offen.

**Medien.** Neun `ui/e11_atmosphere_*`-Dateien mit 68 Tests sichern Katalog, Auswahl, Audiozustand, Installation, Ausfall und Reinheit. 97 Bilder, 15 Musiktitel und 11 Atmosphären im Installationsmanifest. Die Zahl und Byte-Summe prüfen die Lieferung, kein Nachweis echter Wiedergabe. `tools/media/` enthält Manifest, Installer und Klangbau. Echte Medien wurden nicht installiert. `atmosphere` nutzt künstliche Miniaturmedien. Bei Medienwechsel Manifestprüfung, lokaler Ausfall und ST-Audio gezielt, Galerie, Rig-Bildserien, Film und manuelle Bild-/Hörprüfung getrennt. `tools/stage_gallery/` ist auch für Sichtkontrolle nützlich. Screenshots allein belegen keine Buchung.

**Laufende Kampagne.** `ui/e11_atmosphere_perf` T10 brauchte 10,81 s bei 5.000 Nachrichten. Der Test fordert Median für Refresh <5, Anhängen <50, Revision <100 ms, Rekonstruktion <30 s und einzelne Abschnitte <200 ms. `scenarios/progression` prüft 12.000 Ereignisse. `v4/r281_invariants` brauchte 5,73 s für die Datei mit 44 Chats, über 3.500 Records und über 2.000 Zustandsgrenzen. Nur der intern gemessene Prüfabschnitt hat die 5-s-Schranke. `r281_mutations` prüft absichtlich defekte Records. Kurze Integritätsprüfungen ständig, vollständige lange Rekonstruktion mit Edit, frühem Swipe, Reload, Save-Größe, Blockierungsdauer und Speicherentwicklung nach Fold-/Hoständerungen und im Deep-Lauf. Vergleich mit den Laboren `falten_pruefen`, `editprobe` und `rekonstruktion_probe` im [Performance-Fachplan](../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/) vor Ausbau. Kein neuer Langzeitnachweis über mehrere Tage.

**Kampf und Balance.** `tools/sim/combat.mjs` mit 218 Basisszenarien, Smoke mit vier Kämpfen in 0,358 s, fehlerfrei. `tests/sim/combat.test.js` sichert Wiederholbarkeit und Werkzeugschnittstelle. Reale Engine, feste Seeds und einfache Taktiken, asymmetrische Gegnersteuerung, Abbruch nach 100 Runden, teils synthetische Entwicklung. Eine ausgeglichene Karriere oder korrekte Einzelrechnung folgt daraus nicht. Bei Regeländerungen identische Seeds vorher/nachher, nach Klasse, Stufe, Distanz, Gruppengröße und Ressourcen auswerten. Neben Siegquote auch Runden, Treffer, Überhang, MP/STA, Verbrauch, Fehler und Abbrüche berichten. Die vollständige Matrix und historische Balance-Labore wurden hier nicht erneut ausgeführt.

## Werkzeuge und Archivgrenze

[archivgruppen.csv](archivgruppen.csv) gruppiert den rekursiven Git-Baum von main unter `recherche`, `testrun_10b`, `tools`, `archiv` und `patch_plans_10b` auf zweiter Ebene. `/*` steht für direkt dort liegende Dateien. 221 Gruppen, 15.500 Dateien einschließlich Berichten und Belegen, 1.993 skriptartige Dateien (JS/MJS/CJS/TS/Python/Shell/PowerShell), über alle Gruppen 1.753 verschiedene Git-Blobs. Nur 28 Endungen `.test.js`, davon 26 unter `recherche/gegenreview_275` und zwei unter `testrun_10b/openrouter-20261207-claude-k1-abschluss`. Das ist ein Herkunftsindex. Es wurden weder alle Archivprogramme ausgeführt noch alle eingebetteten ZIP-Dateien entpackt. Historische Prototypen nur zusammen mit dem zugehörigen Stand und den damaligen Parametern verwenden. Änderungen im Archiv sind kein Mittel zur Beschleunigung von npm.

- `tools/replay/` baut und liest Korpora, adaptiert Aufrufe, prüft Invarianten und rekonstruiert Ketten. Builder und Arch5-Abgleich von reinen Leseprüfungen trennen. `tools/corpus/` und `tools/context_measure.mjs` messen gezielte Abweichungen bzw. Kontext, `tools/gold/` übersetzt historische Werte. Quellen, unveränderte Quelldaten und jeweilige Adapterversion gemeinsam erhalten.
- `tools/location_report.mjs`, `lorebook_*`, `wi_sim`, `atlas/`, `names/`, `counter_lab` und `counter_player` sind Spezialdiagnosen für Ort, Inhalt, ST-Wissen und Handelseingabe. Bei jeweiliger Änderung prüfen. `v4_diff` und `c_flag_off_diff` als frühere Architekturvergleiche kennzeichnen. `run_report`, `model_budget_report`, `tests/eval/` und `p0_out/` getrennt von Abnahmen führen. Die Namenssuche in `ressourcen.csv` zählt Dateien mit demselben Basenamen in JS/MJS/Python und package.json. Dynamische Loader und Namensgleichheit erlauben keine Löschentscheidung.
- Für `tools/p0/`, `bench_extract` (kann alte Daten erneut senden), `narrator_ab` und `tools/st_live/live/` vor jedem Einsatz Datenfluss und Provider prüfen. `live:st*` einschließlich vermeintlicher Vorprüfungen nicht automatisch an Offline-Profile hängen. Dieser Auftrag nutzte lokale Tests, gespeicherte Antworten und Mocks.

## Zielprofile und knappe Rückmeldung

| Profilvorschlag | Auslöser und Inhalt |
|---|---|
| Quick | Exakte Auswahl aus Diff, Schutzliste und akutem Fehler. Vor Änderung Rotnachweis, danach Grün. Bei unklarer Zuordnung betroffene Klasse vollständig. |
| Core | Fold, Geld, Eigentum, Quest, Kampf, Welt, Modellgrenzen und kurze Integrationsfälle. Mechanische Assertions in UI-Dateien per zusätzlichem Merkmal einschließen. |
| UI Desktop | Sichtbarkeit, Tastatur, Maus, Resultate und Medien mit gemeinsamen Browsern. UI-Geschäftsvorfälle auch in Integration. |
| Integration | Autorität, Host-/Revisionsketten, relevante Originalfehler, Sandboxschutz und ausgewählter isolierter ST-Weg. Bei Bühnen-/Hostübergängen `stage` bzw. gezielter Modus. |
| Release | Unveränderlicher Abschlussstand, Vereinigung der Pflichtfälle, vollständige Fehler- und Skip-Prüfung, aktuelle Referenzen und historische kritische Fälle, isoliertes `campaign_current` und betroffene ST-Modi. Bis zur neuen Entscheidung gelten beide heutigen Vollvergleiche. |
| Deep | Vollständige Historie, alte Varianten, lange Sitzungen, Stress, Balance und visuelle Serien. Bei Fold, Datenformat, Adapter, Welt-, Quest- oder Modellarchitektur die betroffenen Tiefenprüfungen verpflichtend zum Release hinzunehmen. |
| Werkzeuge / Archiv | Tooltests bei Änderungen am Runner, Simulator, Provider oder Recorder. Legacy bei Arbeiten am Altpfad. Natürliche Modelle nur mit eigenem Auftrag. |

Profile als Mengen über eine Ausführungs-ID aus Test, Variante, Umgebung, Input und Revision planen. Pro Stand jede identische Prüfung einmal. Geänderte Quelle, Referenz, Konfiguration, isolierte Umgebung oder andere Reihenfolge mit eigener Schutzwirkung hebt die Wiederverwendung auf. Fehler, Flakes und unvollständige Läufe nie als Erfolg übernehmen. Auf vier Kernen zunächst vier Node-Worker und begrenzte Browserzahl messen, ST mit eigener Sandbox und Ports außerhalb der Lastphase. Fünf vergleichbare Wiederholungen mit kaltem und warmem Start, Median und Spannweite sowie CPU und Speicher angeben. Erst dann über Parallelität oder Zeitgrenzen entscheiden.

**Produktdatei → Prüfung.** [auswahl.csv](auswahl.csv) erfasst wörtliche Import- und URL-Pfade für 178 von 244 JS-Modulen unter `src/`. Seiten-Skripte und Texttreffer können enthalten sein. Transitive Nutzung, dynamische Imports, HTML, CSS, `index.js` und Inhaltsdaten separat verfolgen. Bei `host.js`, `state.js`, Revision und Speichern H1–H5, R1/R3 und echtes ST. Bei `guild.js` F1–F3, Q1/Q2, R3 und U1. Bei `pulse.js` W2, Q1, F1, R4/R5. Bei Atlas U1, W1/W4, R7. Bei `combat.js` C1/C2, R4/R5, U2 und Simulator. Änderungen an gemeinsamem Inhalt, Nachrichtenformat oder Runner erfordern eine breite Auswahl. Selektor später mit transitiven Imports, expliziten Datenverbrauchern und einem Bericht über unzugeordnete Änderungen ergänzen.

**Modellaufwand.** Die echte Quick-Ausgabe `schutz` belegte 14.928 Byte. Dieselbe Erfolgsmeldung passt als Kurzansicht in 68 ASCII-Byte ohne Zeilenumbruch.

```json
{"profil":"schutz","dateien":13,"ok":124,"rot":0,"skip":0,"s":9.142}
```

Das reduziert die an einen Entwickler oder ein Modell übergebene Textmenge um rund 99,5 %. Lokale CPU, Modellkosten pro Spielzug und tatsächliche Tokenzahl sind getrennte Größen. Der vollständige Bericht bleibt lokal mit SHA, Werkzeugversionen, Inputs, Seed, Status pro Phase, Exit, Fehlern, Abbrüchen, unerwarteten Skips und Wiederholungen. Bei Rot nur erster abweichender Schritt, Datei/Zeile, Testtitel, knapper Soll-/Ist-Unterschied, betroffene IDs, reproduzierbarer Einzelaufruf und Link zur Detailspur. Gleichartige Folgefehler gruppieren, Anzahl erhalten. Diagnosen zu bekannten Abweichungen an Fall-ID, Referenz- und beobachteten Hash binden. Bei neuer Ausgabe, Verschwinden oder geändertem Vertrag erneut entscheiden. Keine vollständigen erfolgreichen Chats oder Prompts im Arbeitskontext.

**Dokumentation.** [01](../../01_ARBEITSWEISE_GPT_CODEX.md) legt bereits gezielte Auswahl und eine Abschlussabnahme nahe. Künftig explizit Signal-/Skip-Regeln, Desktop, isolierte Modi, Einmal-Ausführung und Deep-Auslöser ergänzen. `docs/TESTS.md` mischt historische Tabellen (386 Core, 36 UI, 21 Replay), eine .287-Einleitung, .290-Gold und frühere Phasenregeln mit späteren Abschnitten. Aktive Zahl und Referenz aus Runner und Manifest erzeugen. In 01 nur Auswahlregeln, in der Produktdoku nur Bedienung, pro historischer Ausnahme eine verlinkte Prüfung. Für `both` 22 historische Module plus Reread ausweisen. Kein automatischer Umbau dieser Vorgaben im Forschungsauftrag.
