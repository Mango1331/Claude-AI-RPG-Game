# 12 · Questarchitektur .296 auf A0

**16.12.2026 · Technische Integration durch Codex.** Der reguläre Produktbranch `experiment/211-openrouter-helper-single-runner` wurde per Fast-Forward von [`c7958ede`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c7958ede8960a07794b1c5d13a6504baf937d4d3) über Claudes sechs Commits bis [`11075d98`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/11075d985eff97238528fed7477e8bc4307485e7) auf [`511b81e8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/511b81e841f44dc546cf47d658a5e0723a97e562) gebracht. Der Korrekturcommit ist zugleich der Integrationsstand. Der Forschungsbranch bleibt als Referenz erhalten. [Produktdiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/c7958ede...511b81e8) · [Korrekturen](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/11075d98...511b81e8)

Dies ist der Entwicklungsstandard. Eine persönliche Spieltest- oder Installationsfreigabe steht aus. Es gab keine kostenpflichtigen Modellaufrufe und keine Änderung einer persönlichen Installation.

## Grundlage und Urteil

Geprüft wurden [Fachplan 09](09_FACHPLAN_QUESTARCHITEKTUR.md), [Umsetzung 10](10_UMSETZUNG_QUESTARCHITEKTUR.md), [Anleitung 11](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md) und die Produktänderungen gegenüber .295. Die historischen Testentscheidungen aus 10 bleiben Arbeitsgrundlage. Ihre Einzelprüfung und eine Migration waren ausdrücklich ausgeklammert.

Die lokale Brettplanung ist tragfähig. Die Engine bindet Weltidentitäten und legt die Beträge beim Aushang fest. Das Urteil liest den gefalteten Weltzustand. Die Gilde zahlt erst bei der beauftragten Abgabe. Die Registrierungen für Familien und Bausteine sowie die vorhandenen Wege für private Arbeit und alte Verträge bleiben bestehen. Die Veröffentlichung verlangt keinen Generator, Parser oder Reparaturaufruf. Historische Diagnosefelder wie `LLM.board` lösen selbst keinen Aufruf aus.

| Revision | In .296 |
|---|---|
| Produkt | `4.3.0-c.6.6.296` in Manifest, Paket und `src/util.js` |
| Gildenbrett | `board-engine-1` aus dem Architekturbranch ersetzt `board-5.9`. Der gespeicherte Gildenvertrag behält `terms_v: 2`. |
| Unveränderte Modellverträge | Planner `plan-c1.0-atlas`, Erzählerkarte `4.3.0-c.6.6.295`, Extractor `extract-6.3-atlas`, Deltas `delta-2.3-atlas`. Systemtexte, Karte und Deltaformat wurden gegenüber A0 nicht geändert. |

## Sechs Gegenproben

### Q01 · Mehrere Ziele desselben Typs

**Begrenzung beibehalten, Durchsetzung korrigiert.** Die Jagd liest eine Population aus `q.hunt`. `huntAllocation` ordnet einen Abschuss höchstens einem Vertrag zu. Eine Räumung hat eine Ebene und eine erste, dauerhafte Gutschrift in `q.clear_credit`. Auch das Einzelziel hat genau einen Platz in `q.target`. Die vorhandenen Felder können kein zweites unabhängiges Ziel desselben Typs abbilden. Die Untergrenze der Stufe, die Region und der eigene Kampf bleiben maßgeblich.

Die Einschränkung griff nur in `combine`. Direkte Angebote konnten Felder überschreiben. Jetzt prüfen Planung, Buchung und Vertragsvalidierung die Einmaligkeit. Widersprüchliche Zählwerte oder Fristen für dasselbe Ziel werden beim Kombinieren abgewiesen. Ziele mit eigenen Daten wie REACH und RECOVER können mehrfach vorkommen. Für mehrere unabhängige Jagden oder Ebenen in einem Vertrag wäre eine Gutschrift je Ziel-ID mitsamt eindeutiger Zuordnung erforderlich. Dafür besteht im aktuellen Umfang kein Bedarf.

### Q02 · Suchort und Reise

**Bestätigt und korrigiert.** `w.recover` markiert seinen Suchhinweis mit `searchOnly: true`. `w.reach` verlangt die Reise. Bei einer Kombination mit gleichem Ort gewinnt in beiden Reihenfolgen die ausdrückliche Pflicht. Ein anderer Reiseort wird der Sache nicht als Suchbereich zugewiesen. Vollziel, Teilstufe, Zieltext, Übersicht und Zielnavigation unterscheiden beide Rollen. Ein Fund irgendwo erfüllt die Bergung, während eine verlangte Reise offen bleibt.

Der erste Prüflauf zeigte einen zusätzlichen D4-Fehler. Bei älteren zweiteiligen Verträgen der Familie `recover` fehlte das neue Kennzeichen. Für genau diese Form gilt die bisherige Suchortregel, solange keine explizite Rolle vorliegt. Das bestehende Replay mit dem im Bündel gefundenen Buch läuft wieder grün. Kein Spielstand wurde umgeschrieben.

### Q03 · Auswahl auf dem Brett und Einzelziel

**E1 gemäß Option a umgesetzt.** Auf 600 geeigneten Brettern des Architekturstands erschien kein Einzelziel. Ein Dungeonplatz konkurriert jetzt über die registrierten Gewichte, derzeit zwei für Räumung und eins für den Kopf. Beide belegen dieselbe Ebene. Die Engine berücksichtigt weiter aushängende Angebote und blockiert die konkurrierende Annahme. Der leichte erste F-Auftrag bleibt bei verfügbarer Population garantiert. Die zusätzliche Kampfregel aus 09 bleibt bestehen, solange es einen freien Kandidaten und Platz oder einen austauschbaren Aushang gibt. Die Auswahl der übrigen Angebote bleibt gewichtet. Es gibt keine neue Familienquote.

Die Prüfung reichte vom Brett bis zur tatsächlichen Gutschrift. Die Zielnavigation erfasst den Dungeon und die bestehende Befreiung von der Eintrittsgebühr gilt an Toren mit `contract_free` auch für das Einzelziel. Bei einer Formation entscheidet der Anführer. Ein lebender Begleiter macht den bereits ausgeschiedenen Kopf nicht erneut verfügbar. Der eigene Kampferfolg nach Annahme rastet als `quest.objective` ein. Die Instanz steckt im Leistungsschlüssel. Frühere Erledigung, anderer Platz und bloß erzählter Tod genügen nicht. Das Ergebnis übersteht den Wegfall der alten Gegneridentität.

### Q04 · Zeitfenster

**Bestätigt und korrigiert.** Eine Entscheidung nur am Antwortende konnte zugleich einen zu späten Erfolg zulassen und einen rechtzeitigen Erfolg übersehen. Befehle, Kampf und Welt melden ihre vorhandenen Ereignisse an die Prüfung offener Fenster. Die Engine prüft weder Sekunden noch einzelne Minuten. Ein Sprung um 10.000 Minuten braucht eine Zeitbuchung. Bei den Ankünften wird die nach dem Ortswechsel gebuchte Wegzeit mitgerechnet. Eine spätere Wartezeit verschiebt die frühere Ankunft nicht.

| Regel | Geprüfte Grenze |
|---|---|
| `by` | Der erste belegte Erfolg zählt bis einschließlich der Endminute. Der echte Weg aus der Halle dauert 15 Minuten. Bei 14 Minuten scheitert der Auftrag, bei 15 Minuten zählt die Ankunft, auch nach erneutem Einlesen. |
| `at` | Nur der Zustand am Stichtag zählt. Eine vorherige behebbare Störung ist erlaubt. Spätere Änderungen schreiben das Ergebnis nicht um. |
| `hold` | Durchgehende Bedingung ab Annahme. Auch ein innerhalb derselben Antwort wieder behobener Bruch bleibt wirksam. |

Eine endgültige Unmöglichkeit bleibt je Ziel gespeichert. Die bestehenden Vertragsregeln entscheiden über eine noch mögliche Alternative, eine erreichte Teilstufe oder den Fehlschlag. Bei einer Warenübergabe prüft die Engine den gegenwärtigen Besitz weiterhin. Maßgeblich sind belegte Weltereignisse. Reiner Erzähltext ohne Weltänderung liefert keinen Zeitnachweis.

### Q05 · Erweiterbarkeit

**Im Grundsatz bestätigt, Lücken geschlossen.** Die Annahme behandelte vorher jeden Objektanker wie eine Bergung. Jetzt kann der Baustein über `acceptWhy` eine inzwischen ungültige Anzeige zurückziehen. READY und Abgabe greifen für Übergaben auf dieselbe erfüllte Zielalternative zu. Die Buchung veröffentlicht Orte und Anker erst nach erfolgreichem Abschluss aller Teile. Fehlerhafte Angebotslisten einer Familie blockieren das übrige Brett nicht.

Ein nur im Test registrierter Baustein belegt die Kette vom Rückzug eines ungültigen Angebots über Annahme, Besitz, READY und Übergabe bis zu Gold, XP und abgewiesener Zweitabgabe. Ein weiterer verweigert die Buchung nach einem vorbereiteten Ort. Weder Ort noch Anker gelangen in die Welt. Die Fachlogik für die vorhandenen Zählverfahren, Dungeonplätze und Bergungsobjekte bleibt bestehen. Neue Welttatsachen verlangen weiterhin eigene Weltarbeit.

### Q06 · Habitat und Erzählerkontext

**Kein Produktfehler im geprüften Fall.** Eine echte Jagd aus dem zweiten Ring führt von Alderwatch an die Petitioner’s Bank in Crownmeet. Bereits vor einer Begegnung nennt der Erzählerkontext die Population mit Art, Körperbau und festem Stufenbereich. Dabei entsteht kein Tier. Die Übernahme am Fundort ordnet das Tier dem Teilgebiet zu. Die übergeordnete Landschaft zählt als Jagdregion. Derselbe Typ außerhalb dieser Region zählt nicht. Der Test schützt beide Regeln ohne Änderung am Populationssystem.

## Messungen

Die Offline-Probe verwendete die Kampagnenhilfen beider Stände mit lokalen Antworten. Dieselben vier Schritte führten zur Halle, zur Registrierung, zum Lesen und zur Annahme einer einfachen Jagd. Die Summe misst die Zeichen der Nachrichteninhalte pro Anfrage. Ein früheres Skript `contracts.mjs` war für den Vergleich nicht nötig.

| Aufruf | A0 .295 | .296 |
|---|---:|---:|
| Brett | 1 × 13.403 Zeichen, davon 11.831 System und 1.572 Nutzer, Antwort 2.676, Limit 3.000 Tokens | entfällt |
| Planner | 4 × zusammen 230.246 Zeichen | 4 × zusammen 232.128 Zeichen |
| Extractor | 4 × zusammen 187.991 Zeichen | 4 × zusammen 189.627 Zeichen |
| Systemtext Planner / Extractor | 52.034 / 38.199 | 52.034 / 38.199 |

Der Brettwert aus 10 ist reproduzierbar. Die übrigen Summen weichen mit konkreter Jagd und Wortlaut leicht ab. Insgesamt sinkt die Eingabe in dieser Probe um 9.885 Zeichen. Das ist weder eine Tokenabrechnung noch eine gemessene Wartezeit im Livebetrieb.

Mit `node tools/quests/board.mjs --seeds 300` in Alderwatch ließ sich die Verdrängung reproduzieren. Auf `11075d98` erhielten Novice und Proven jeweils 300 Räumungen und kein Einzelziel. Auf .296 entstanden **je Rang 205 Räumungen und 95 Einzelziele** neben je 1.200 Jagden. Alle 300 Novice-Bretter hatten die Anfängerjagd. Bei beiden Rängen gab es weder Doppelbelegungen noch zu kurze Bretter. Ab Veteran gab es an dieser Halle weiter keine erreichbaren Angebote.

| Rang | Kandidaten | Planung Median / p95 in ms auf `11075d98` | Planung Median / p95 auf .296 | Buchung Median auf .296 |
|---|---:|---:|---:|---:|
| Novice | 22 | 2,00 / 11,09 | 5,43 / 58,55 | 0,88 |
| Proven | 11 | 1,21 / 4,27 | 1,53 / 26,00 | 0,67 |

Die .296-Messung lief unter paralleler Last. Die Verteilung der Angebote ist mit den Seeds reproduzierbar. Die absoluten Laufzeiten aus 10 und die Zeitdifferenz der beiden hiesigen Läufe lassen sich unter diesen Bedingungen nicht als Geschwindigkeitseffekt der Änderung auslegen.

## Technische Verifikation

Die breiten Profile liefen jeweils auf einer unveränderten Arbeitskopie. Der Replaylauf begann vor der D4-Korrektur. Die Läufe für Kern und Oberfläche enthielten die D4-Korrektur, aber noch nicht die letzten Ergänzungen zu Einzelziel und Navigation. Die abschließenden gezielten Nachläufe erfolgten mit dem Integrationscode. Die Zahlen werden deshalb getrennt ausgewiesen.

| Offline-Prüfung | Ergebnis |
|---|---|
| Architektur und D4 | 18 Architekturtests einschließlich der übernommenen Fälle und acht zusätzlicher Prüfungen, beide D4-Tests grün (20/20, 29,6 s). Hinzu kam in der aktiven Schutzprüfung zum Erzählerkontext eine Korrektur an Claudes neuer Textannahme aus 09. Der Ort des Siegels bleibt in Fortschritt und Teilstufe sichtbar und entfällt im Pflichtziel. |
| Kern und Nachprüfung | `npm run test:core` 4.040/4.044 in 2.061,4 s. Die oben beschriebene Kontextprüfung ist im Nachlauf grün. Zwei Laufzeitgrenzen wurden unter Last überschritten (Kontext 1.935 statt höchstens 1.500 ms, Invarianten 11.918 statt höchstens 5.000 ms). Im Host-Doppelstart fehlte dem Testkontext beim zeitversetzten Hintergrundaufruf `getRequestHeaders`. Host-Einstieg und betreffender Test sind gegenüber A0 unverändert. Diese drei Fälle wurden nach Eingrenzung des Auftrags nicht erneut ausgeführt. |
| Oberfläche und Nachprüfung | `npm run test:ui` zunächst 450/474 in 747,6 s. 21 Fälle ohne das erwartete Chromium, zwei Zeitüberschreitungen auf der Bühne und ein überschrittener Grenzwert bei 5.000 Nachrichten. Beim begrenzten Nachlauf mit System-Chromium bestanden 22 Tests einschließlich Gildenbuch, Reise, Abgabe und persönlichem Konto. Sechs weitere Dateien wurden mit der Eingrenzung des Auftrags abgebrochen. Keine komplette UI-Abnahme. |
| Host | `npm run test:host` 8/8 (91,5 s). Isolierte Probe unten. |
| Abschlusslauf | 36/36 in 171,9 s mit `node --test --test-concurrency=1` für `quest_families`, `r281_contract_v2`, `r281_contract_settle`, `r281_dungeon_lifecycle`, `campaign_current` und das Replay `nutzertest_d4_take`. |

### Isolierte SillyTavern-Probe

SillyTavern 1.19.1 (`82b64a4`), System-Chromium und lokaler Mock. Die erste Kompilierung überschritt das Startlimit. Danach störte die voreingestellte Statusabfrage von SillyTavern den Browserstart. Mit vorkompilierter Oberfläche und lokalem Mock bereits beim Start bestand der gezielte Lauf über `stage_smoke.runPlaytest` in einer markierten Sandbox. Eine separate frühere Hostprobe auf ST 1.19.0 war vor dem Questteil beim Senden nach einem Swipe abgebrochen. Sie ist keine bestandene Host-Gesamtabnahme.

Für die erfolgreiche Probe wurde eine lokal erzeugte Kampagne nach der Registrierung und dem ersten Brettlesen im Gildenhaus geladen. Im Gildenbuch wurde „The Gallery Warden“ ausgewählt und über „Annehmen“ gebucht. Der Wechsel von `listed` zu `active` brauchte genau einen Zug. Nach Speichern und Neuladen blieben Dungeon, Ebene, Rolle und Zielplatz gleich. Alle fünf Kontrollen bestanden, einschließlich fehlender Brettanfrage, fehlender Schlüssel im Browser und ausbleibender Seitenfehler.

### Replay-Stichprobe

- `npm run test:replay` blieb rot. Im Testteil waren zunächst 407 von 423 Fällen grün (207,1 s). Die zusätzliche Abweichung D4 ist behoben und separat nachgetestet. Die 15 bekannten Abweichungen bleiben offen. Die Fallgruppen aus 10 ergeben nach Zählung des Laufs sieben Referenzfälle, drei alte Import- oder Textannahmen und fünf Bewegungsfälle. Es gab keinen zweiten Gesamtlauf.
- Bei `fold_integrity` A2 stimmen der intakte und der wiederhergestellte Verlauf überein. Das alte Vergleichsbild weicht u. a. bei den vorab angelegten Orten ab. Eine Bewegungsprobe zählt 28 statt 23 Orte und erwartet noch den früheren Brettaufruf. Die K1-07-Prüfung gegen erneute Auszahlung besteht. Diese Stichproben zeigen keine zusätzliche Produktregression. Sie ersetzen keine Einzelabnahme der 15 Fälle.
- Der eigene Korpusvergleich mit der Goldreferenz `2d6d393d` zählt andere Einheiten als die 423 Tests. In Batch blieben 110 von 2.235 Vergleichen offen (95 mechanische Unterschiede und 15 Diagnoseunterschiede, 1.304,6 s). Alle zehn Läufe meldeten jeweils null Replay- und Faltfehler. Von den ersten 50 ausgegebenen Unterschieden betreffen 41 direkt `guild.boards`. In Modern waren 219 von 298 Vergleichen offen, davon 212 ausschließlich wegen Prompt-Prüfsummen. Gesamtdauer beider Korpora und Testteil zusammen 1.889,5 s. Die 110 Batch-Abweichungen und 212 Textfälle wurden nicht einzeln aufgearbeitet.
- Es wurde keine Abweichung freigegeben. Referenzen, Regeln und Akzeptanzlisten blieben unverändert. Die Empfehlung aus 10, bei der Übernahme eine neue Referenz zu setzen, ist durch den Auftrag ausdrücklich zurückgestellt.

### Die sieben Modern-Fälle mit geändertem Ergebnis und Weltzustand

Für jeden Fall wurde die archivierte Einzelaktion auf demselben gespeicherten Präfix mit A0 und dem korrigierten Stand wiederholt. Verglichen wurden Aktionen, aufgerufene Zwecke, Ereignisse und gefaltete Zustände einschließlich JSON-Neuladen. Alle sieben Ausgangszustände waren paarweise gleich. Die A0-Ergebnisse reproduzierten für diese Felder die Referenz. Auf .296 gab es in den sieben Fällen keine unerwartete Modellanforderung.

| Fall | Ursächliche Änderung und mechanisches Urteil |
|---|---|
| `heron-250#115` | Die lokale Veröffentlichung ersetzt die aufgezeichnete Brettantwort. Die Gilde erneuert die Aushänge und legt Orte an. Die Aktion bleibt erfolgreich. Nur Gilde, Orte, Questbestand und letzte Ausgabe ändern sich. |
| `rowan-244#69` | Beim erneuten Lesen bleiben alle vier Auftrags-IDs und alle Spielwerte identisch. Nur die Ausgabetexte in `last.outcome` ändern sich. Auf dem historischen Brett entfällt der zusätzliche Zähl- und Gruppenhinweis im Kopf. Die Zahl steht weiter im Auftragstext. Die aktuelle Jagd zeigt Menge, Zählregel und Gruppenwarnung über `DEFEAT.desk`. |
| `sage-248#97`, `#99`, `#101`, `#105` | A0 forderte beim Tageswechsel eine nicht aufgezeichnete Brettantwort an und verbuchte `board.failed`. .296 erneuert das Brett lokal. Lediglich Gilde, Orte und Quests ändern sich. Je vier bisher nur ausgehängte Angebote laufen ab. Zeit, Erholung, Lernen, Position und Dungeonfortschritt stimmen überein. |
| `sage-248#109` | Gleiche Erneuerung. Die aufgezeichnete Antwort für `forge` erreicht jetzt den vorgesehenen Aufruf. A0 lief wegen des zusätzlichen Brettaufrufs in den Ersatzpfad. „Binding Mend“ heißt jetzt „Binding Mend Reknit“. Name, Beschreibung und Herkunftstext ändern sich. Fertigkeits-ID `dyn.binding_mend`, Effekt, Kosten, Lernmaterial und Abschluss in Zug 47 bei Minute 3.480 sind gleich. |

Keiner der sieben Vergleiche belegt eine mechanische Regression. Die auf alten Aufzeichnungen fehlenden Antworten in anderen Fällen bleiben von diesem begrenzten Befund unberührt.

## Offene Arbeiten

- Der nächste getrennte Auftrag behandelt die zehn Familien und W1–W5 nach [11](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md). Bergung und Kombination mit Bergung sind gemäß N9-04 weiter pausiert.
- Die höheren Ränge benötigen geeignete Weltziele. Für die spätere Auswahl mit mehr kampffreien Angeboten sind die zweite Kampfregel und die Lohnbänder anhand echter Spielverläufe neu zu bewerten.
- Die Neukonzeption der Questtests gehört in Phase I-B nach Integration der Familien. Die Testmodernisierung auf `experiment/test-modernisierung` wurde nicht übernommen. Historische Replay-Referenzen bleiben bis zu einer eigenen geprüften Entscheidung unverändert.
- Eine persönliche Spielprobe, die Installation und die Abnahme des Spielgefühls stehen getrennt aus.
