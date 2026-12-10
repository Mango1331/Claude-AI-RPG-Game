# Avereth – Mechanik-Naturtest: kumulativer Änderungsindex

Stand: 10. Dezember 2026. Alle Änderungen dieses Auftrags liegen auf `experiment/287-architecture-simplification`. Es gibt keine reguläre Engineversion und keine Produktübernahme. Ausgangscommit `a989a370` (Umsetzung N1–N10), Vergleichsreferenz A0 `851f6278`. Berichte: [Phase 1](AVERETH_MECHANIK_NATURTEST_PHASE_1.md) · [Abschluss](AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md). Belege und Originale: `testrun_10b/openrouter-20261210-mechanik-naturtest/`. Das Experimentregister mit Ursache, Varianten, Rot/Grün und Restrisiko je Eintrag liegt dort unter `auswertung/EXPERIMENTE.md`.

**Summe am Endstand `407ccc8c` (Kandidat K4) gegen `a989a370`:**
- Produktcode: 14 Quelldateien unter `src/`, +238/−39 Zeilen, dazu `content/deltas.json` mit 2 geänderten Zeilen (Promptregeln B-02 und HAN-04).
- Runner: 5 Dateien unter `tools/st_live/live/`, nur Testspieler und Treiber, kein Produktpfad.
- Tests: 12 neue Testdateien `tests/replay/mechnt_*.test.js` mit 52 Tests auf 7 natürlichen Reproduktionsfixtures (`tests/replay/fixtures/mechnt/`); dazu `tests/ui/hud01_approach.test.js` mit 3 Tests und 2 UI-Fixtures sowie 2 Runnertests.
- Neu angenommen im Batch-Replay (`accepted.json`): 52 Fälle mit 3 neuen Ursachen, MECH-02 und MECH-01.
- Neu angenommen im Modern-Replay (`modern_accepted.json`): 5 Promptregeln (HAN-01, B-01, B-02, HAN-04, BAND-01), 3 neue und 5 aktualisierte Einzelfälle.
- Nicht geändert: kein neues Modul, kein neuer Fold-Fall, kein Spielstandformat, keine Migration. Der Finanzleser `finance_evidence.js` ist unverändert (N9 B, SHA-Test grün). Die Reisezeiten 15/60 und festen Wege sind unverändert, ebenso die Einzelwährung Gold.

**Annahme jedes Produktcommits:**
- Batch-Replay: 0 nicht angenommen.
- Modern-Replay: 0 offen.
- `npm test` und `test:tools` sind vollständig grün.
- Rot/Grün: Der neue Test war auf der Basis rot und auf dem Kandidaten grün, die Schutzfälle auf beiden grün.

## Produkt

| ID | Commit | Dateien (src, Zeilen +/−) | Kurz | Anlass (natürlich) | Entscheidung |
|---|---|---|---|---|---|
| MECH-02 (X-01) | `4268586d` | `combat.js` (+19/−1) | N5 B gilt auch für Flächenangriffe um ihn (Cleave, Arcane Burst): eine erklärte Annäherung im selben Zug bringt ihn in Reichweite | GPT-MECH-02; Ablehnung trotz erklärter Annäherung | übernommen |
| MECH-05 (X-02) | `fbedbb2b` | `v4/world.js` (+19/−2) | von der Engine gutgeschriebene Münzen sind keine zweite Übergabe und keine Bestätigungskarte; Geld ohne erzählten Betrag bleibt ungebucht | GPT-MECH-05; Doppelbuchung | übernommen |
| MECH-01 (X-03) | `af18150d` | `v4/guild.js`, `context.js`, `v4/catalog.js`, `v4/commands.js`, `commands.js` (+29/−9) | Weltjagden nennen ihre Zählregel (Art, Gebiet) als Bedingung; ein Aushang ohne unterstützten Typ wird nur als Fundmeldung geführt, nicht als durchgesetzter Vertrag | GPT-MECH-01; Versprechen ohne Durchsetzung | übernommen |
| HUD-01 (X-05) | `1c04632f` | `action_composer.js` (+22/−3) | „Näher gehen“ und ein Angriff, nacheinander gewählt, ergeben eine Phase statt sich zu ersetzen | M1-E-31008 #11, M1-G-31015 #16 | übernommen |
| MECH-04 (X-04) | `38e63059` | `v4/movement.js`, `v4/world.js` (+45/−6) | ein neuer Ort auf einem Weg aus der Siedlung hinaus liegt im Umland, nicht in der Stadt; Reiseauswertung nach dem gemeinten Ziel (Werkzeug, Vergleichbarkeit gewahrt) | GPT-MECH-04 | übernommen |
| HAN-01/02 (X-06, X-07) | `6db4eb8a` | `v4/commands.js`, `v4/extract.js`, `v4/planner.js` (+15/−4) | unverbindlicher Preis endet als NOT AGREED statt Rückfrageschleife; „I pay the fee“ neben dem genannten Betrag zahlt die Gildengebühr | M1-C-31006, M1-G-31012 (F2, wiederkehrend) | übernommen |
| MECH-03 (X-08) | `c95578c1` | `v4/planner.js` (+11/−3) | ein Wort, das die eigene Angriffstechnik nennt (Charge, Lunge), ist Technik und Annäherung zugleich; keine Wortlistenerweiterung | M1-E-31008 #10 | übernommen |
| B-01 (X-10) | `6011bc0b` | `context.js` (+22) | der Erzähler erfährt die Zeit, die die Welt für den Weg bucht (Zeile WAY TIME, nur Erzählerkontext) | C-31005-T1, C-31006, G-31012, E-31008 (travel_time_flat) | übernommen |
| GELD-01 (X-12) | `60f0ae7c` | `v4/domain.js` (+6/−3) | ein Goldstück, das auf etwas eines anderen liegt, ist Geld für seine Börse, kein Gegenstand | M1-A-31001 #15; natürlicher Gegenfall M3-W-32041 #19 (`7ead7dc0`) | übernommen |
| B-02 (X-13) | `46966799` | `content/deltas.json` (1 Zeile) | Rang E der Kreaturzeile nur für ein ausdrücklich außergewöhnliches Einzelwesen | M1-D-31009-T2 #10 | übernommen |
| EXT-01 (X-15) | `0003d476` | `v4/extract.js` (+5/−2) | Antwortzeilen für nicht gefragte Schritte machen die Weltübernahme nicht unvollständig | extractor_dropped, Korpusscan Phase 1 | übernommen |
| HAN-04 (X-16) | `d6db5818` | `content/deltas.json` (1 Zeile) | ein genannter Kaufpreis ist die Angebotszeile des Verkäufers, nicht nur ein Fakt | M1-F-31010-T1 #16/#17 | übernommen |
| HUD-05 (X-17) | `38f885dc` | `action_input.js`, `v4/planner.js` (+26/−5) | die Phasenauswahl bindet alle Schritte der Auswahl („Auswahlbindung fehlt“ bei näher + Angriff) | M3-W-32041 #33/#34 | übernommen |
| BAND-01 (X-18) | `49b8a38f` | `v4/catalog.js`, `context_sources.js` (+11/−1) | der Extractor sieht die Range Bands der Szene außerhalb eines Kampfes und setzt sie nicht aus einer bloß genannten Entfernung zurück | M3-W-32041 #36/#38; TV-BAND01 | übernommen |
| EXT-02 (X-19) | `407ccc8c` | `v4/extract.js` (+8) | bekannte Orte und Kreaturen per ID brauchen keinen neuen Namen oder keine neue Art (Vertragstext galt schon so) | 36 von 147 unvollständigen Übernahmen im Korpus; G-31012 #13/#14 | übernommen |
| HAN-03 (X-11) | – | (`finance_evidence.js`) | Münzen im Satz des zitierten Schritts | M1-A-31001 #8 | **verworfen** (N9 B friert den Finanzleser ein) |

## Labor und Runner (kein Produktpfad)

| ID | Commit | Inhalt |
|---|---|---|
| HUD-02 (X-05) | `1c04632f` | Testspieler stoppt nicht mehr an einer unbekannten HUD-Taste (Treiber, Spieler, HUD-Leser) |
| HUD-03 (X-09) | `b2336ed7` | Testspieler liest den Auswahlchip über „Aktion senden“ wie ein Mensch auf dem Bildschirm |
| HUD-04 (X-14) | `5bbdab5e` | nach dreimal ungültigem JSON des Testspielers mit einem klaren Zug in Worten wird dieser gesendet, statt den Lauf zu beenden |
| GELD-01-Gegenfall | `7ead7dc0` | nur Test: natürlicher Gegenfall M3-W-32041 Zug 19 |

Laborwerkzeuge außerhalb des Repositorys liegen im Archiv unter `werkzeuge/`: Budgetwächter, Transportwarteschlange, Verfügbarkeitstor, Plan- und Startskripte, Digest v4 mit Bedienweg je Eingabe, `via_from_log.py` für abgebrochene Läufe ohne `run.json`, Revisionsprobe und Archivskript.

## Beobachtungen ohne Eingriff

| ID | Befund | Warum kein Eingriff |
|---|---|---|
| B-03 | andere Münzwörter in der Erzählung (other_currency) | keine belegte Folge für Buchung oder Spielfluss; Einzelwährung Gold bleibt gewahrt |
| B-04 | Münzen als Inventargegenstand (M3-W-32041 #19) | durch GELD-01 bereits behoben, natürlicher Gegenfall als Test |

## Natürliche Belege je Änderung

[wird nach Phase 3 und 4 ergänzt]

## Nicht umgesetzt, zur Nutzerentscheidung

[wird nach Phase 3 und 4 ergänzt]
