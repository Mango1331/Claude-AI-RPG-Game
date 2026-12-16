# Phase II-A · Testarchitektur auf A0

**16.12.2026 · Technisch integriert. Release offen.** [A0 `d65ae3c3c8e7a3999c6f3940003e2405cd3af5f6`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d65ae3c3c8e7a3999c6f3940003e2405cd3af5f6) führt [Phase I-B](09_PHASE_I_B.md) und `experiment/test-modernisierung` (`3bfbed87eb2ac71c24ed8d6c1aa5a1b576b5a430`) zusammen. [Produkt .297 und Ausgangsstände](../AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md). Die Testlinie selbst blieb auf ihrem Ausgangsstand. [Messdaten](phase_ii_a.json) · [Profilanleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d65ae3c3/avereth-engine/docs/TESTS.md)

## Integration

- Die Profile verwenden gemeinsame Dateiauswahl, Filterprüfung, Browserinitialisierung und kompakte Berichte. Im Konflikt um `tests/v4/campaign_current.test.js` gilt das Engine-Brett. Bei `golden_v12` bleiben zwei Prüfungen der bezahlten Registrierung im kurzen Einstieg erhalten. Die zentralen Versions- und Vertragsprüfungen liegen in `tests/unit/contracts.test.js`. Das Brett hat `board-engine-1`, der Narrator bleibt auf .295.
- Der isolierte Host baut die Aushänge ohne Modellantwort auf. `tools/st_live/campaign_base_smoke.mjs` und `campaign_current_smoke.mjs` prüfen u. a. fünf lokale Angebote, Annahme der Einstiegsjagd über die Karte, das Vertragsbuch, den Dungeonvertrag und Revisionen. Der ehemalige Stub für die Brettantwort und das frühere Aufsuchen entfallen. `campaign_calls.mjs` weist `board` als kostenpflichtige Rolle zurück.
- `location264` und `tools/replay/user16_scene.mjs` verwenden den gültigen aufgezeichneten Einstieg bis M14 vor dem Aufbruch. In `naturtest_chains` startet K13-R mit der aufgezeichneten Quest, die Ortszuordnung bei M5 wird nur in der Arbeitskopie korrigiert. Annahme, Kampf, Vergütung und Revision bleiben prüfbar. Das testet diese Kette ab dem vorbereiteten Einstieg. Die ursprüngliche Erzeugung durch ein Brettmodell ist damit nicht reproduziert. `nutzertest_young_title` prüft Erwachsene am heutigen Brett.
- Originale, Korpora, Referenzen, Akzeptanzdateien und UI-Szenarien blieben unverändert. Kein Eingriff in alte Spielstände. Die frühere [Checkliste](08_ABSCHLUSS_PHASE_I.md) ist als Ausgangsstand zu lesen.

## Messungen

Node 24.22.1, Desktop-Chromium 156, isoliertes SillyTavern 1.19.1. Laufzeiten sind Einzelmessungen. Die Profile überschneiden sich. Verschiedene Rechner, Parallelität und geänderte Auswahl lassen aus diesen Zahlen keine belastbare Beschleunigung gegenüber Phase I ableiten.

| Prüfung | Umfang | Ergebnis | Dauer |
|---|---:|---:|---:|
| `npm test` auf sauberem Abschlusscommit | 580 Dateien | 4.970/4.970 | 289,05 s |
| `test:host` auf Abschlusscommit | 1 | 8/8 | 10,33 s |
| `test:quick` ohne Filter | 22 | 207/207 | 13,77 s |
| `test:tools` | 47 | 282/282 | 59,91 s |
| Zusammengeführte Vertrags- und Kampagnenfälle | gezielt | 18/18 | 25,31 s |
| Registrierung und Kampagnenwerkzeug nach letzter Rollenprüfung | gezielt | 10/10 | 3,40 s |
| `location264`, `naturtest_chains`, `nutzertest_young_title` | 3 | 13/13 | separat ohne Zeitmessung |
| `smoke:st:isolated` | Standardkampagne | 77/77 | 156 s |
| `test:history` | 3 | **27/30** | 14,20 s |

Quick, Tools, die gezielten Läufe, History und der Host-Smoke entstanden während der Zusammenführung vor dem Merge-Commit. Die zusätzliche Rollenprüfung kam nach dem Tools-Lauf. Die betroffene Datei wurde gezielt erneut geprüft. Im aktuellen Gesamtlauf gab es weder Abbrüche noch übersprungene oder ausstehende Tests.

## Was bedeutet grün?

640 Testdateien verteilen sich auf Core 427, UI 85, Replay 68, Host 1, Tools 47 und Legacy 12. `npm test` nimmt die ersten drei Gruppen. Für Änderungen an den Quests zuerst `npm run test:quick -- quest_field quest_families stage_guild`. Für Aufnahme, Budget oder Runner zusätzlich `test:tools`. Die drei strengen historischen Sollvergleiche sind in `tests/replay/reference_test.js` über `referenceTest` markiert. `current` und `quick` registrieren sie nicht. Die aktuellen Prüfungen derselben Dateien bleiben aktiv. Der Bericht weist `replayScope` aus. `test:history`, `test:replay`, `test:release`, `test:deep`, `test:all` und direkte Node-Läufe prüfen die exakten Erwartungen weiter.

| Offener Vergleich | Weiterhin grün | Vor einer Release-Entscheidung klären |
|---|---|---|
| `area_k_chain` K1-07 | Alle Paare abspielbar, Gesamtsummen wie `ca87eeba`, keine doppelte Vergütung | Abweichende Einzelbuchungen je Zug, zuerst `b17-mage#67`. Gleiche Summe schließt eine falsche Zuordnung nicht aus. |
| `fold_integrity` A2 | Beschädigte Aufzeichnung blockiert, nach Wiederherstellung identischer Ablauf zur intakten aktuellen Eingabe | Ereignisse und Ausgabe am ehemaligen Brettmodell gegenüber dem abgenommenen Stand prüfen. |
| `replay` vier Kurzläufe | Abdeckung, gültiger Fold und Erkennung absichtlicher Mutationen | Einzelabweichungen gegen genehmigte Fingerabdrücke und Regeln bewerten. |

Im Vorgänger blieben 110 von 2.235 Batch- und 219 von 298 Modern-Vergleichen offen. Diese Zahlen sind nicht mit der Anzahl fehlgeschlagener Node-Tests gleichzusetzen.

Der Auftrag beschränkt den Abschluss auf die modernisierte Suite und gezielte Prüfungen. Die Zahlen aus [dem .296-Vollvergleich](../AVERETH_QUESTFORSCHUNG/12_GEGENREVIEW_INTEGRATION.md) sind keine .297-Messung. Es gab keinen erneuten Batch- oder Modern-Vollvergleich, keine Freigabe der Abweichungen und keine Release-Abnahme. Die drei offenen Prüfungen sperren sie weiterhin.

## Ergänzende Gegenproben am Abschlusscommit

Zwei lokale Varianten liefen außerhalb des Repositories. Die Originaldaten blieben unverändert.

1. In den zehn Erfolgspfaden aus `quest_field` die Angebote des Rangs `Proven` buchen, für die Beschaffung Stapel mit einer und 13 Einheiten erzeugen. Nach Ablieferung von zwölf bleiben zwei. **10/10 in 0,88 s**, einschließlich Gold, XP, zweiter Abgabe und erneutem Fold. Das prüft die E-Konditionen direkt. Einen Charakter bis E hochzuspielen war kein Teil der Probe.
2. In einer Arbeitskopie des Ablaufs `combat_1021` vor Nachricht 45 den aktiven `interrupt`-Vertrag aus `quest_field` mit bereits um eine Minute überschrittener Frist ergänzen. Den normalen Kampfzug bis zur Kapitulation ausführen. **Bestanden**. Keine Kampf-XP, der Auftrag scheitert mit genau einem `quest.impossible`. Zusammen mit dem dauerhaften Gegenangebotsfall prüft das beide Wege der Fristauswertung.

## Bühnenspieler und Grenzen

Die gezielten Offline-Proben verwenden zwei verschiedene vorbereitete Verläufe aus `tests/ui/fixtures/scenarios.json.gz`. `guild` nimmt einen Jagdauftrag aus dem vorhandenen Brett an und prüft den Schein. `payout` reist mit einem erfüllten Räumungsauftrag zur Gilde und prüft 90 Gold, 450 XP und einen Abschluss. Beide prüfen das Speichern und erneute Laden. Die tatsächliche Erzeugung des heutigen Bretts und die Kartenannahme schützt zusätzlich der isolierte Standardlauf. Die zusammenhängenden fachlichen Wege durch die neuen Familien prüfen die Engine-Tests. Diese Trennung lässt die natürliche Bedienbarkeit über eine komplette erzählte Kampagne offen.

Zur Wiederholung für jeden Modus eine frische Datei außerhalb des Repositories anlegen lassen. In der isolierten Testumgebung `npm run campaign -- guild <Datei>` bzw. `npm run campaign -- payout <Datei>` ausführen. Dieselbe Datei danach zuerst mit `engine` und dann mit `replay` anstelle des Aufnahmemodus prüfen. Nur die simulierten Rollen verwenden. Die Arbeitsaufnahmen sind keine neuen Referenzen.

**Ergebnis auf `d65ae3c3`** · Beide Aufnahmen bestanden den Engine- und Desktopvergleich. Bei `guild` drei Schritte mit einer Eingabe, bei `payout` vier Schritte mit zwei Eingaben und einer Antwort. Die Zustandsprüfsummen stimmen in allen drei Durchläufen überein. Aufnahme und Browser-Replay haben jeweils auch dieselbe gespeicherte Revision. Die [Messdaten](phase_ii_a.json) enthalten beide Prüfsummen.

## Ausstehend

Vor einem späteren Pilot die aktuellen Bedienwege einschließlich längerem Lernen und Gruppeneinladungen nachprüfen. Die sechs weiteren Offline-Proben aus Phase I wurden hier nicht wiederholt. Kampagnen, Modelle, Kostenobergrenzen und Abrechnungsprüfung benötigen einen eigenen Auftrag. Keine Phase II-B, kein OpenRouter-Lauf, keine persönliche Spieltest- oder Installationsfreigabe.
