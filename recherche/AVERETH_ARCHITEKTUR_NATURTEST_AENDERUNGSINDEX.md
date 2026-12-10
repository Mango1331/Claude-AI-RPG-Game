# Avereth – Architektur-Naturtest: kumulativer Änderungsindex

Stand: 10. Dezember 2026. Alle Änderungen dieses Auftrags auf `experiment/287-architecture-simplification`; keine reguläre Engineversion, keine Produktübernahme. Vergleichsreferenz `0b51b0e1`. Berichte: [Phase 1](AVERETH_ARCHITEKTUR_NATURTEST_PHASE_1.md) · [Abschluss](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md). Das maschinenlesbare Register mit allen 15 Feldern nach Auftrag §18 liegt im Archiv unter [`auswertung/experiments.json`](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/experiments.json).

**Summe am empfohlenen Stand des Experimentbranches `11d7ab1b` (Kandidat K14) gegen `0b51b0e1`:** 12 Quelldateien unter `src/`, +164/−21 Zeilen; ein neuer Testfile `tests/v4/kr2_naturtest.test.js` (29 Tests). Kein neues Modul, kein neuer Fold-Fall, kein zusätzlicher Modellaufruf. Die Prompt-Fingerabdrücke der 298 Modern-Referenzfälle sind unverändert; KR2-10 und KR2-14 ergänzen die Extractor-Anfrage nur in den betroffenen Zügen. Kandidaten in zeitlicher Folge: `7682d321` (KR2-01–11, Phase-2-Vergleichsstand `d75211ce` = dieser Produktstand plus Leitfäden), K13 `2d7332ea` (+KR2-13), K14 `11d7ab1b` (+KR2-14).

## Produkt (Korrekturrunde 2)

| ID | Commit | Dateien | Kurz | Anlass | Entscheidung |
|---|---|---|---|---|---|
| KR2-01 | `371949c2` | `trade.js`, `validate.js` | eine Lesart der Portionsregel für Kaufgrenze und Integritätsprüfung | 6 Fehlalarme `integrity_failed` | übernommen |
| KR2-02 | `371949c2` | `finance_evidence.js`, `commands.js` | Zustimmung zu genau der genannten Gebühr wählt die Registrierungszahlung | falsche Ablehnungen (3 Läufe) | übernommen |
| KR2-03 | `c2ec5bf5` | `interpret.js`, `planner.js`, `runtime.js` | Preisbelegfehler nach der Reparatur → offene Kaufbitte, Rest des Plans läuft | Planerausfall | übernommen |
| KR2-04 | `e7563511` | `world.js` | wer im selben Block „here“ kam, geht mit | Personen vor der Ortszeile | **ersetzt** (Replay-Abweichung), im Verlauf belassen |
| KR2-04b/c | `9fde4917`, `e0e6923b` | `world.js` | Mitnahme nur, wer nach dem Ortswechsel mit ihm handelt oder `relevant` ist | dito, 10 Fälle / 4 Läufe | übernommen |
| KR2-05 | `7b3de23e` | `finance_evidence.js` | gekürztes Verkaufszitat, dessen Teil das Preiszitat ist, verankert das Angebot | Angebot abgewiesen | übernommen |
| KR2-06 | `583eea33` | `finance_evidence.js` | Münzen mit einem Ding übergeben; „jetzt“ der Zahlung | falsche Ablehnung, Folgefehlbuchung | übernommen |
| KR2-07 | `3c35747a` | `extract.js` | „seen“ bei bekanntem Ort; fehlender Text eines bekannten Fadens | 5 Schemaabweisungen | übernommen |
| KR2-08 | `99950616` | `finance_evidence.js` | Münze im Zitat eines Gebeverbs | Fehlbuchung | übernommen |
| KR2-09 | `371a6871` | `trade.js` | „innkeep“ als Parteiwort | falsche Ablehnung | übernommen |
| KR2-10 | `0158f8ef` | `runtime.js` | Extractorhinweis für Suchwege ins unbekannte Freiland | Reise kam nicht an (Kette) | übernommen, bezahlt bestätigt |
| KR2-11 | `7682d321` | `agency.js` | Wegstecken/Umhängen der Waffe ist kein Ablegen | Fehlbuchung | übernommen |
| KR2-13 | `2d7332ea` | `domain.js` | Münzbetrag in den gemeinsamen Zahlwörtern (dreizehn bis neunzehn, Dutzend, Bindestrich) ist lose Münze | P-Fehlbuchung Phase 2 (P2-R-24046 #63) | übernommen, Kandidat K13, gekennzeichnete Gegenproben |
| KR2-14 | `11d7ab1b` | `arrival.js`, `runtime.js` | Extractorhinweis auch für Suchwege zu einem neuen Ort in der Nähe, wenn er draußen im Land steht (nicht in Siedlung oder Dungeon) | Kette „Ziel nie angekommen“, 2 Fälle in P2-R-24053-T1, Scan 31 Züge / 8 Läufe | übernommen, Kandidat K14, gekennzeichnete Gegenproben |
| KR2-12 | – | (`population.js`, `unlisted.js`) | spezifischerer Tiername als Mitglied der Population | Jagdzählung | **verworfen** vor Commit (Schutzzusicherung Run21 i62/i74), Diff archiviert |

## Labor und Werkzeuge (kein Produktcode)

| Commit | Inhalt |
|---|---|
| `875d765e` | Runner für die natürliche Abnahme: Leitfäden der acht Startlagen A–H, Spielerpersona, Treiberanpassungen, Test `openrouter_single` |
| `90c59755` | Transportfreigabe und vorzeitiges „done“ im offenen Lauf |
| `d75211ce` | Leitfäden der freien Langkampagnen je Klasse (`nt_p2_*`) |

Laborwerkzeuge außerhalb des Repositorys liegen im Archiv unter `werkzeuge/`: Budgetwächter, Transportwarteschlange, Startskripte, Digest, Auswertung, Revisionsprobe und Abrechnung. In Phase 2 kamen hinzu: Transportwarteschlange mit bis zu 9 Wiederholungen nur bei ausdrücklichem 429 vor der Generierung (ab 03:39:55 UTC), Budgetgruppen je Kandidat, Startsperre nach 429-Wellen und bei knappem Rest, Tabellenwerkzeug `p2_tables.py`.

## Nicht umgesetzt, zur Nutzerentscheidung

| Befund | Fälle | Warum nicht in diesem Auftrag |
|---|---|---|
| Jagdvertrag zählt richtige Tötungen nicht: erzähltes Tier mit Zusatznamen („reed serpent“ für „serpent“, „grey she-wolf“ für „grey wolf“) oder Tötung außerhalb des Vertragsgebiets | Art: 5 Läufe (X-D-31103, P2-R-24046, P2-W-24057-T1, P2-K14-M-24069, P2-K14-R-24067); Gebiet: 3 Läufe (P2-M-24059, P2-K13-W-24063, P2-M-24051-T1) | Eine Korrektur über Namensnähe widerspricht §13.4.5 und §13.1 Nr. 3 sowie der Zusicherung Run21 i62/i74. Varianten im [Abschlussbericht, Abschnitt 5.1](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md#51-jagdverträge-schwerster-befund) |
| Annäherung und Angriff in einer Nachricht vor dem Kampf: Ablehnung „no declared movement“ trotz erklärter Bewegung | 4 Läufe, Kette bis 7 Züge (P2-K14-R-24067 #48–#54) | Gefunden nach dem Ende aller bezahlten Läufe; Ursache eingegrenzt, Gegenprobe nicht mehr möglich ([Abschnitt 5.2](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md#52-annäherung-und-angriff-vor-dem-kampf-neu-wiederkehrend)) |
| Besitzfehlbuchung aus Planer-Fehllesung: „touch“, „drink“, „grab“, „drag“ als TAKES | 5 Fälle in 3 Läufen | Planerregel (Fingerabdruck) oder neue Engineprüfung; beide brauchen eine bezahlte Gegenprobe |
| Planer schreibt `sprint: false` (Reparaturaufruf) | 7 in 5 Läufen | Reparatur gelingt; keine Zielverfehlung |
| weitere zurückgestellte Befunde | 26 Einträge | Register `deferred` und [Abschlussbericht, Abschnitt 5](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md#5-verbleibende-fehlerklassen) |
