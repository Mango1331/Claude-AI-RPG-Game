# Replay-Prüfung vor dem Heldenatelier · 15.12.2026

**Ergebnis.** Die seit .291 offenen Fälle bilden die freigegebenen Handelsregeln ab. Kein neuer Fehler bei Geld, Eigentum oder Mehrfachbuchung in den untersuchten Fällen. Keine Balanceänderung, zusätzliche Ausnahme oder neue Freigaberegel. Die zwei bekannten Fehlerklassen bleiben bestehen.

## Vorgehen

Vor dem ersten neuen Ausrüstungsbefehl verglichen wir die gespeicherten Batch16–19- und Modern-Kampagnen samt aufgezeichneten Antworten. Basis war die Goldreferenz `70ccd880`, Gegenstand der unveränderte Atlasstand `2d6d393d`. Für Modern wurde auch der alte Produktcode erneut ausgeführt und gegen die alte Referenz verifiziert. Verglichen wurden die Ausgaben, tatsächlichen Ereignisse, Weltzustände und Promptinhalte. Laufzeitmessungen zählen wie bisher nicht zur Spielmechanik. Jeder Batch-Datensatz beginnt am archivierten Vorzustand.

| Batch · 2.235 Vergleiche | Befund |
|---|---|
| 19 Käufe | 21 Objektbelege mit `source.offer` und `paid_each` für die Rückverkaufsgrenze. Angebotssummen mit Positionen und je einem passenden Goldabzug abgeglichen. In drei Fällen mit zusätzlichem Verkauf blieb auch die separate Gutschrift unverändert. |
| 17 Angebote | Ausschließlich `creative: true` an 33 Positionen. Der Tresen kann erzählte Einzelstücke vom Standardsortiment unterscheiden. Werte und Preise identisch. |
| `b19-warrior#112` | Schmied `npc.npcsmith`, dieselbe Schmiede, derselbe „Common Longsword“ und dieselbe Menge. Das offene Angebot `offer.t86.5/l1` über 80 wird durch die belegten 10 Gold ersetzt. Fünf andere Positionen bleiben offen. Profilwert 80, ATK 10. Zwei weitere Positionen erhalten die Kreativkennzeichnung. Keine Zahlung. |
| `b18-warrior#293` | Bereits abgenommener Kampfbeleg P03 zu `started.joined_after`. Kein Handelsfall. |

**Doppelbuchung geprüft.** In `b17-warrior#69` und `#75` erscheint zweimal `offer.t68.4` für Bad und Handtuch. Im Original führen #69, #71 und #73 zu Rückfragen ohne Abzug. Vor #75 sind die 30 Gold noch vorhanden. Beim einzelnen Replay kann schon #69 die beiden Positionen für 3 Gold buchen. Wird dessen Ergebnis vor #75 eingesetzt, erzeugt #75 weder eine zweite Transaktion noch einen erneuten Abzug. Die beiden übrigen Positionen halten das Gesamtangebot offen.

**Gegenprobe zum Schwert.** Die Neupreisregel aus `tests/v4/d133_gear.test.js` betrifft ein bestehendes Angebot. Die Erstpreisprobe aus `arch5_gpt_p34.test.js` bleibt gültig. Im archivierten Folgefall #113 wird eine andere Position gekauft, das feinere Schwert l2 für 80 Gold. Beim zusätzlichen Verketten mit einem neu erzeugten #112 kostet l2 in beiden Vergleichsversionen 14 Gold. Dann führt #113 in beiden Varianten ohne Buchung zur Systemantwort. Diese ältere Differenz zwischen Original und Neuberechnung erklärt keinen neuen Kauf oder Verlust durch .291.

| Modern · 298 Vergleiche | Befund |
|---|---|
| 109 reguläre Fälle sowie `vale-242#24` und `#34` | Nur der Extraktionsvertrag nennt nun F/E/D/C/B/A/S anstelle von F/E. Bei beiden bekannten Fehlerfällen blieben Ausgabe, Welt und Aufrufpfad identisch. Jeweils gesondert geprüft. |
| 34 Fälle | Einzige Weltdifferenz ist `sold_minute` in sechs bereits verkauften Angebotspositionen, jeweils 1 von 1. Gleiche Position in mehreren Folgeständen. Elm, Heron und Juniper je 3, Oriole 5, Quill 4 und Sage 16. Kein zweiter Verkauf. 16 Fälle enthalten auch die Promptänderung. |
| `rook-250#8` | Kreativkennzeichen in einem Angebot und im Weltzustand, außerdem die geänderte Rangliste im Prompt. |

Die 130 geänderten Extraktionsprompts wurden vollständig mit genau dieser Textersetzung verglichen. Die Verkaufsminute ist Grundlage der bisherigen Wiederauffüllung. Teilbestände und Handelssätze bleiben unverändert.

## Prüfspur

- [Einzelbelege vor Fortschreibung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/920c5d148/avereth-engine/tests/replay/reference) mit Grund und exaktem Fingerabdruck. Batch 38 einschließlich des vorhandenen P03-Belegs. Modern 144 reguläre und beide bekannten Fehlerfälle.
- [Geprüfte Fortschreibung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/93aa9046b) auf `2d6d393d` mit den regulären Prüfwerkzeugen. Jeweils 0 offene und 0 veraltete Einträge vor dem Schreiben. Beide aktiven Annahmelisten sind wieder leer.
- [Abschlussstand und Installationsprüfung](UEBERNAHME.md). Der abschließende Vergleich gegen .292 prüft die Atelierintegration unabhängig vom Handel.

**Grenze der Aussage.** Die neun unvollständigen physischen Pfade, 37 ungenutzten aufgezeichneten Folgeantworten, die zwei bekannten Fehlerklassen und die historische Kennzeichnung von 293 älteren Beobachtungsständen bleiben erhalten. Ein exakter Wiederholungslauf belegt keine rückwirkende fachliche Abnahme dieser historischen Inhalte. Keine kostenpflichtigen Modellaufrufe.
