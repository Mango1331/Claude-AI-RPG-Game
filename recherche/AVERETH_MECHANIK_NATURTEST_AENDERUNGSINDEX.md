# Avereth – Mechanik-Naturtest: kumulativer Änderungsindex

Stand: 10. Dezember 2026, 22:42 UTC (Abschluss). Alle Änderungen dieses Auftrags liegen auf `experiment/287-architecture-simplification`. Es gibt keine reguläre Engineversion und keine Produktübernahme. Ausgangscommit `a989a370` (Umsetzung N1–N10), Vergleichsreferenz A0 `851f6278`. Berichte: [Phase 1](AVERETH_MECHANIK_NATURTEST_PHASE_1.md) · [Abschluss](AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md). Belege und Originale: [`testrun_10b/openrouter-20261210-mechanik-naturtest/`](../testrun_10b/openrouter-20261210-mechanik-naturtest/README.md). Das Experimentregister mit Ursache, Varianten, Rot/Grün und Restrisiko je Eintrag liegt dort unter [`auswertung/EXPERIMENTE.md`](../testrun_10b/openrouter-20261210-mechanik-naturtest/auswertung/EXPERIMENTE.md).

**Summe am Endstand `3eb7dc23` (Kandidat K17) gegen `a989a370`** (K17 = K16 `32524850` + BUY-01 `3eb7dc23`; K16 = K15 `e061ed2e` + PRICE-02 `32524850`; K15 = K14 `c023680d` + BOARD-01 `e061ed2e`; K14 = K13 `9cd94075` + PRICE-01 `37948372` + PARTY-02 `c023680d`; K13 = K12 `6f94354d` + PARTY-01 `87fadd6f` + Runner HUD-11 `9cd94075`; K12 = K11 `0d867543` + PAIR-01 `6f94354d`; K11 = K10 `d9ac3408` + GELD-03; K10 = K9 `0c0dc4ad` + LOC-01; K9 = K8 `62cbe0f2` + GELD-02 `64e48518` + HAN-05 `b10212d0` + HUD-10; K8 = K7 `bb07cb34` + EXT-04; K7 = K6 `b2b3acb7` + QAB-01; K6 = Produktcode K5 `3974dbcf` + Runner HUD-08/HUD-09):
- Produktcode: 18 Quelldateien unter `src/`, +470/−66 Zeilen, dazu `content/deltas.json` mit 2 geänderten Zeilen (Promptregeln B-02 und HAN-04).
- Runner: 4 Dateien unter `tools/st_live/live/` (+112/−16 bis K18 `be606453`), nur Testspieler, Treiber und HUD-Leser, kein Produktpfad.
- **K18 `be606453` = K17 + Runner HUD-12** (`hud.mjs`, `driver.mjs`, +5/−1, dazu `tests/live_runner/hud12_fold.test.js`). Der Produktcode ist mit K17 identisch (0 Zeilen unter `src/` und `content/`). Der Branchkopf ist K18; der empfohlene Produktstand ist K17 `3eb7dc23`.
- Tests: 21 Testdateien `tests/replay/mechnt_*.test.js` (111 Tests) auf 19 natürlichen Reproduktionsfixtures (`tests/replay/fixtures/mechnt/`); `tests/ui/hud01_approach.test.js` (3 Tests), `tests/ui/hud07_rest.test.js` (3 Tests) und `tests/ui/hud10_target.test.js` (2 Tests, 4 Chatausschnitte) mit echtem Composer in Chromium; Runnertests `tests/live_runner/player_completion.test.js`, `hud08_words_send.test.js` (3, seit HUD-10 angepasst), `hud09_board.test.js` (1) mit Originalzuständen, `hud11_settle.test.js` (3, Seite als Stellvertreter), `hud12_fold.test.js` (2, Chromium). Angepasst: `tests/v4/r283_user24.test.js` (LOC-01).
- Neu angenommen im Batch-Replay (`accepted.json`): 52 Fälle mit 3 neuen Ursachen, MECH-02 und MECH-01.
- Neu angenommen im Modern-Replay (`modern_accepted.json`): 5 Promptregeln (HAN-01, B-01, B-02, HAN-04, BAND-01), 5 neue und 5 aktualisierte Einzelfälle (LOC-01: hearth-243#64, rowan-244#62). EXT-02, EXT-03, EXT-04, HUD-06, HUD-07, QAB-01, GELD-02, HAN-05, HUD-10, GELD-03, PAIR-01, PARTY-01, HUD-11, PRICE-01, PARTY-02, BOARD-01, PRICE-02 und BUY-01 änderten kein angenommenes Ergebnis.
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
| EXT-02 (X-19) | `407ccc8c` | `v4/extract.js` (+8) | bekannte Orte und Kreaturen per ID brauchen keinen neuen Namen oder keine neue Art (Vertragstext galt schon so) | 36 von 147 unvollständigen Übernahmen im Korpus; G-31012 #13/#14; natürlicher Gegenfall M3-M-32045 (`d6a56cca`) | übernommen |
| EXT-03 (X-20) | `654c2d83` | `v4/extract.js` (+10/−1) | eine Questzeile für einen bekannten Nicht-Vertrag (Faden, Ziel, Gutschrift) macht die Weltübernahme nicht unvollständig; erfundene Quest-IDs bleiben unvollständig | M3-M-32045 #80 (Lauf im Entwurfshalt), M3-R-32043 #49/#60 | übernommen |
| HUD-06 (X-21) | `18afbfbf` | `action_input.js` (+4/−1) | in einer gewählten Kampfphase ändert ein leeres Feld des gebundenen Planschritts die Auswahl nicht; eine andere Fähigkeit oder ein anderes Ziel wird weiter abgelehnt | M3-R-32049 #11 | übernommen |
| HUD-07 (X-22) | `3974dbcf` | `action_composer.js`, `ui_trade.js` (+12/−3) | Rast- und Handelsbereich tragen Schlüssel nach der Konvention der übrigen Steuerelemente; „Kaufen“ und „Als freien Text vorbereiten“ verweisen auf ihre Grundzeile; kein Verhaltenswechsel | M3-R-32049-T1 #39 (Lauf endete im Rastbereich); Handelstab im Korpus 11× geöffnet, danach Worte | übernommen |
| QAB-01 (X-25) | `bb07cb34` | `v4/agency.js`, `v4/catalog.js` (+21/−1) | ein Vertrag wird nur aufgegeben, wenn die Sätze des Zitats die Aufgabe ausdrücken oder einen Vertrag nennen, wie der Planer es gelehrt bekommt; sonst entfernt der Agency-Guard den Schritt (Regel `unnamed`) | M3-M-32045 #46 (einziger Vertrag für „Strike that one from my name“ aufgegeben) | übernommen |
| EXT-04 (X-26) | `62cbe0f2` | `v4/extract.js` (+6) | `softLine` füllt nur ausgelassene Felder aus dem bekannten Datensatz: eine Objektzeile mit bekanntem ref ohne Namen erhält den Namen des Objekts (daraus `object.mark`), eine Erinnerung ohne Text mit regard.note erhält die Notiz als Text; ein neuer Gegenstand braucht weiter seinen Namen | M3-R-32049-T1 #14 (Stempel auf dem Eintrittsschein verloren), regard-only-Erinnerungen M1-G-31012 #18, M3-M-32045 #56, M3-R-32049-T1 #23 (6 in Phase 3), jeweils Panel „WORLD TAKEOVER INCOMPLETE“ | übernommen |
| GELD-02 (X-27) | `64e48518` | `v4/guild.js`, `v4/trade.js`, `v4/planner.js`, `v4/commands.js` (+28/−4) | bei Kanonangeboten der Gilde gilt als Gegenpartei auch, wer an ihrem Schreibtisch steht (Wort guild, Schreibtischrolle, eine anwesende Schreibtischkraft nach Name, Beruf, Merkmal oder Beschreibung); andere Angebote unverändert | M3-M-32045 #4–#6: Registrierungsgebühr an „the clerk“, dreimal Handelsnachfrage | übernommen |
| HAN-05 (X-28) | `b10212d0` | `v4/trade.js`, `v4/world.js`, `v4/agency.js` (+37/−4) | nur feste Positionen gelten als bestellt; der Preiswächter vergleicht nur mit bindenden festen Preisen und nennt diese Position; ein Handel in eigenen Anführungszeichen in der Vergangenheit (ohne Präsensverb) berichtet und bucht nichts (nur offer.accept, buy, pay, sell) | M3-M-32051 #70–#82: Handelsblockade an einer bedingten Position; aufgedeckt #78 Fehlbuchung „I hired Dowe …“ in Rede | übernommen |
| HUD-10 (X-29) | `0c0dc4ad` | `action_composer.js` (+5/−1) | im Kampf mit einem einzigen Gegner ist er das Ziel einer Aktion gegen einen Gegner; bei mehreren wählt der Spieler wie bisher | M3-W-32047-T1 #11, #22 (Zusatzblick), M3-W-32041-T1 #62 (über HUD-08 Laufende), M3-W-32055 #19 (Laufende nach vier Blicken) | übernommen |
| LOC-01 (X-30) | `d9ac3408` | `v4/world.js` (+5/−1) | eine Ortszeile, die ihn ohne eigenen Weg an einen anderen Ort derselben Siedlung setzt, rastet ein und wird wie ein Reise-Overreach gemeldet (Hinweis und Erzählerkorrektur); ein Ort innerhalb seines Standorts bleibt still | M3-M-32051 #6 (vier Eingaben Erzählung ≠ Stand), M3-M-32045 #38/#39, M3-W-32041 #28; Korpus 8 von 13 Einrastungen still | übernommen |
| GELD-03 (X-31) | `0d867543` | `v4/trade.js`, `v4/world.js` (+13/−2) | eine im selben Kauf wie ein Bett bezahlte Mahlzeit ist Anspruch des Aufenthalts (24 h): PAID HERE, keine Neuanlage in anderen Worten, kein zweiter Kauf ohne „another“ | M3-R-32053 #36–#38: Frühstück doppelt bezahlt | übernommen |
| PAIR-01 (X-32) | `6f94354d` | `v4/world.js` (+36) | eine gemeldete Zeile mehrerer Dinge, von denen eines eine in derselben Nachricht beim selben Verkäufer gekaufte Ware ist, wird nicht angeboten (keine Doppelberechnung, keine Engine-Arithmetik; der Verkäufer nennt die Summe des Unbezahlten); eine Leistung an der Ware oder „another …“ bleibt ein Angebot | M4-A-31002 #13: Paarpreis Eintopf + Cider, Cider doppelt bezahlt | übernommen |
| PARTY-01 (X-33) | `87fadd6f` | `v4/party_actions.js` (+9/−2) | eine Gruppenanfrage, die eine anwesende Kreatur nennt, sagt den Grund („… is a creature, not a person: only people join the party. Nothing changed.“); Personen wie bisher; kein Zustandseffekt | M3-W-32057 #75–#82: fünfmal „Select one identified companion or current offer.“ für den Wolfswelpen | übernommen |
| PRICE-01 (X-35) | `37948372` | `v4/world.js` (+10/−1) | der Wächter „kein höherer Preis in derselben Begegnung“ hält ein Paket mehrerer Dinge nicht beim Preis einer Einzelposition (Bett, Eintopf und Frühstück gegen das Zimmer); eine erhöhte Position selbst bleibt gehalten | M3-M-32059 #28 (12 → 4 Gold erzwungen, fünf Eingaben), M3-R-32049-T1 #35, M1-A-31001 #10: 3 von 4 PRICE-STANDS-Fällen im Korpus | übernommen |
| PARTY-02 (X-36) | `c023680d` | `v4/party_actions.js` (+12/−8) | Gruppenzeilen nennen eine Person ohne Namen bei ihrer Bezeichnung („The adventurer joined the party.“) statt „null“ | M3-R-32061 #32 | übernommen |
| BOARD-01 (X-37) | `e061ed2e` | `action_input.js` (+7) | eine HUD-Bindung, die die Planreparatur zusätzlich im gebundenen Kommando wiederholt (gleich der Wurzelbindung), fällt weg, statt den Zug mit „Unbekannte Felder in der Auswahlbindung“ abzulehnen; eine abweichende Bindung bleibt abgelehnt | M3-M-32059-T1 #81 (Annahme der Glimmerdeep-Karte erst mit #82) | übernommen |
| PRICE-02 (X-38) | `32524850` | `v4/world.js` (+11/−1) | der Wächter „kein höherer Preis in derselben Begegnung“ vergleicht eine neue Zeile nur mit der nächsten stehenden Position (die meisten gemeinsamen Schlüsselwörter), nicht mit jeder, die ein Wort teilt (Wyvernhaut und Salbe gegen die Luchshaut, „hide“) | M4-F-31013 #11 (drei Eingaben, ein erzählter, nie gebuchter Kauf zu 9 Gold) | übernommen |
| BUY-01 (X-39) | `3eb7dc23` | `v4/world.js` (+9) | eine Übergabe aus fremder Hand, deren Ding zu einem Kauf oder einer Zahlung gehört, die der Bericht selbst als ungebucht meldet, ist kein Geschenk (`purchase_unbooked`); Geschenke neben einem gebuchten Kauf oder einem anderen Overreach bleiben | M4-F-31010 #10 (Ware ohne Bezahlung) | übernommen |
| HAN-03 (X-11) | – | (`finance_evidence.js`) | Münzen im Satz des zitierten Schritts | M1-A-31001 #8 | **verworfen** (N9 B friert den Finanzleser ein) |

## Labor und Runner (kein Produktpfad)

| ID | Commit | Inhalt |
|---|---|---|
| HUD-02 (X-05) | `1c04632f` | Testspieler stoppt nicht mehr an einer unbekannten HUD-Taste (Treiber, Spieler, HUD-Leser) |
| HUD-03 (X-09) | `b2336ed7` | Testspieler liest den Auswahlchip über „Aktion senden“ wie ein Mensch auf dem Bildschirm |
| HUD-04 (X-14) | `5bbdab5e` | nach dreimal ungültigem JSON des Testspielers mit einem klaren Zug in Worten wird dieser gesendet, statt den Lauf zu beenden |
| GELD-01-Gegenfall | `7ead7dc0` | nur Test: natürlicher Gegenfall M3-W-32041 Zug 19 |
| EXT-02-Gegenfall | `d6a56cca` | nur Test: natürlicher Gegenfall M3-M-32045 |
| HUD-07 (X-22) | `3974dbcf` | HUD-Leser liest den Grund eines geschlossenen Elements auch aus `aria-describedby` |
| HUD-08 (X-23) | `8de12790` | Worte allein gehen bei eingeschaltetem HUD über den echten Klick (`driver.act`), nicht über den jQuery-Trigger, der die Prüfung der Seite umging; Zeitmessung ab dem Klick |
| HUD-09 (X-24) | `b2b3acb7` | HUD-Leser listet die Knöpfe des neuesten Gildenbretts im Chat (`quest:<id>`) |
| HUD-11 (X-34) | `9cd94075` | Treiber wartet auf einen Weltabgleich oder eine Speicherung, die die Seite selbst führt („… läuft“, höchstens 120 s), bevor er sendet oder einen Blick liest; jeder andere Block beendet den Lauf wie bisher (M3-R-32061 Zug 45) |
| HUD-12 (X-40) | `be606453` | „open:<Abschnitt>“ auf einem schon offenen Abschnitt klickt nichts (vorher faltete der Klick das Kampfpanel zu, und die Blicke wechselten bis zur Blickgrenze; M4-E-31025 Zug 10, K17; derselbe Klick kostete vorher 29 Blicke in 12 Läufen). Ein geschlossener Abschnitt öffnet sich weiter per echtem Klick |

Laborwerkzeuge außerhalb des Repositorys liegen im Archiv unter `werkzeuge/`: Budgetwächter, Transportwarteschlange, Verfügbarkeitstor, Plan- und Startskripte, Digest v4 mit Bedienweg je Eingabe, `via_from_log.py` für abgebrochene Läufe ohne `run.json`, Revisionsprobe und Archivskript.

## Beobachtungen ohne Eingriff

| ID | Befund | Warum kein Eingriff |
|---|---|---|
| B-03 | andere Münzwörter in der Erzählung (other_currency) | keine belegte Folge für Buchung oder Spielfluss; Einzelwährung Gold bleibt gewahrt |
| B-04 | Münzen als Inventargegenstand (M3-W-32041 #19) | durch GELD-01 bereits behoben, natürlicher Gegenfall als Test |
| B-05 | Gebührenzusage „Twenty gold works.“ mit Münzübergabe im nächsten Satz bleibt offen; der Erzähler erzählt die Registrierung als vollzogen; Folgekette mit einem nicht kanonischen Kauf (M3-R-32049-T1 #4, #11) | die Lesart liegt im eingefrorenen Finanzleser (N9 B), derselbe Typ wie HAN-03; eine Erkennung umbenannter Registrierungsangebote wäre eine Wortliste |
| B-06 | Karte eines Gildenbretts vom Vortag bleibt im Verlauf anklickbar; das HUD lehnt sie vor dem Senden mit „the listing expired“ ab, der Text geht allein (M3-M-32059-T1 #80) | richtige Ablehnung mit Grund; die Bewertung zählte sie als falsch; ein Ausblenden alter Karten wäre eine HUD-Änderung ohne Fehlbuchung |
| B-07 | LOC-01 hält ihn an der Straße, wenn die Erzählung ihn nach einer Bestellung an der Tür ohne eigenen Schritt ins Gasthaus führt; Bett und Mahlzeit werden richtig gebucht, Statuszeile und Erzählung weichen bis zur Abreise ab (M4-C-31005 #12, K12) | Regel von LOC-01 (kein Ortswechsel ohne seinen Schritt), Overreach gemeldet; keine geschützte Folge betroffen; ein Eintritt mit dem Kauf eines Bettes wäre eine neue Ortsregel |
| B-08 | Lohn als Verkaufsangebot gelesen: Bradford hält „One gold“ für die Arbeit hin, der Extraktor meldet ein Angebot Bradfords (Richtung verkehrt), beide Zeilen werden verworfen, der Spieler sieht „PRICE OPEN … ask for the total price“; „I take the gold“ bucht nichts, die Erzählung steckt die Münze ein (M4-H-31017 #14/#15, K15; Gold 50 statt 51) | ein Fall; Modellfehler des Extraktors; eine Erkennung der Richtung bräuchte Wortheuristik („pay for“), der Geldempfang über die Quittungskarte (MECH-05) funktioniert, wenn die Übergabe gemeldet ist (M3-R-32061-T1 #68); keine Fehlbuchung, eine fehlende Gutschrift von 1 Gold |
| B-09 | HUD-Auswahl und Worte passen nicht zusammen, der Spieler sieht nur die interne Zeile: „Ausweichen“ gewählt, Heavy Slash getippt („Unbekannte Felder in der Auswahlbindung“, M3-W-32063 #17, K15; „Die ausgewählte Aktion … bleibt im Gesamtplan nicht erhalten“, M4-E-31008 #17); HUD-Kapitulation ohne Ziel, der Planer trägt den einzigen Verhandlungspartner oder eine Bedingung ein („Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert“, M4-G-31015-T1 #15/#16) | die Ablehnung selbst ist nach der Bindungsregel richtig, gebucht wird nichts; es gibt den Ausweg „Ungebuchte Eingabe: nur Auswahl mit Rollenspiel ausführen“; eine verständliche Meldung (welche Auswahl, welche Worte, was tun) ändert Texte, die mehrere Tests prüfen, und hätte keine natürliche Prüfung mehr bekommen (HUD-B09, zur Nutzerentscheidung) |
| B-10 | Antwort auf ein Kapitulationsangebot nicht übernehmbar: der Erzähler lässt Tam Beutel, Ring und 30 Gold nehmen; „Identify the addressed speaker and their exact decision.“, Weltübernahme unvollständig, „Erneut übernehmen“ scheitert zweimal; im Zustand bleibt alles beim Spieler, der Kampf läuft weiter (M4-G-31015-T1 #17–#20, K15) | nichts falsch gebucht; der Erzähler widersprach dem Zustand schon ab #12 (Kampf erzählt beendet); Ursache im Zusammenspiel Erzähler/Extraktor bei der Kapitulation, ein Fall |
| B-11 | Arbeitsnotizen des Erzählermodells in der sichtbaren Antwort („Craft the response …“, „wait — coin didn't change hands … Fix.“): 3 von 1291 Erzählerantworten (M3-R-32053 #60, K6; M4-G-31027 #12/#14, K17) | modellseitig und selten, keine Buchungsfolge; ein Filter wäre ein neuer Validator am Erzählerausgang (§8) ohne natürliche Prüfung |

## Natürliche Belege je Änderung

Frei belegt ist jede Änderung am natürlichen Original (Basis rot, Kandidat grün, Wächter grün). Natürlich belegt ist sie erst, wenn ein späterer Lauf auf einem Kandidaten mit der Änderung dieselbe Lage wieder hervorbrachte. Gezählt aus den Beobachtungspunkten der Bewertung (`auswertung/WATCH.md`, Tabelle in `auswertung/TABELLEN.md`, Werkzeug `werkzeuge/watch_table.py`).

| Änderung | wieder aufgetreten auf | Ergebnis |
|---|---|---|
| MECH-01 (X-03) | K1–K17, 43 Läufe mit Jagden | Zählregel genannt und gezählt; Rest Extraktor (M3-R-32061 #39) |
| MECH-02 (X-01) | – | nicht vorgekommen |
| MECH-03 (X-08) | K1–K15 | 40 gehalten, 3 Befunde ohne Buchungsfolge |
| MECH-04 (X-04) | K1–K17 | überwiegend richtig; Einzelfälle K1/K4 und Zimmer als Orte |
| MECH-05 (X-02) | K1–K17 | keine Doppelbuchung einer Gutschrift; Quittungskarte (M3-R-32061-T1 #68) |
| HUD-01/05/06 | K1–K15 | Phase „Näher gehen + Angriff“ gelang (z. B. M3-W-32063 t10, t43, t65, t77) |
| HUD-10 (X-29) | K9–K15 | einziger Gegner als Ziel (M3-W-32063 t19–t21) |
| B-01 (X-10) | K2–K17 | erzählte gegen gebuchte Reisezeit seltener (5 → 3 Fälle); Dungeon-Entfernung bleibt (M4-E-31025 t8) |
| B-02 (X-13) | K3–K17 | 55 gehalten, 3 Befunde (Dungeon M4-E-31025: Späher Stufe 1/5/4) |
| HAN-01/02/04/05 | K1–K17 | Schlafpreis aus der Antwort auf K8–K15 13 gehalten, 12 Befunde; HAN-04 griff nicht in M4-A-31002 #15 (Preis nur als Fakt) und M4-F-31010 #16 (Antwort ohne Betrag); Gebührenzusage wieder auf K17/K18 (3 von 5 Anmeldungen, B-05, N9 B) |
| GELD-01/02/03 | K2–K17 | keine Münze als Gegenstand, keine Doppelbuchung des Frühstücks |
| PAIR-01, PRICE-01, PRICE-02 | K12–K17 | kein Paar doppelt bezahlt; PRICE-02 unvollständig (M2-F-31021 #5, PRICE-03) |
| BUY-01 (X-39) | K17 | jede Übergabe bezahlt (M2-F-31019, M2-F-31021); Lage selbst nicht wieder aufgetreten |
| EXT-01–04 | K4–K17 | Notpfad seltener: M0 14 (8,6 je 100 legitime Eingaben), K1–K6 48 (9,9), K8–K15 15 (2,6), K17/K18 3 (3,4) |
| BAND-01 (X-18) | K4–K17 | vier Fälle danach auf K4–K6 (M3-W-32041-T1 #58, M3-W-32047-T1 #17, M3-R-32053 #23/#63), ab K8 keiner |
| LOC-01 (X-30) | K10–K17 | kein stilles Einrasten; Folge B-07 (M4-C-31005 #12) |
| QAB-01 (X-25) | K7–K17 | keine ungewollte Aufgabe |
| PARTY-01/02 | K13–K17 | Grund genannt; Lage selten |
| BOARD-01 (X-37) | K15–K17 | nicht wieder aufgetreten |
| HUD-12 (Runner, X-40) | K18 | nicht wieder aufgetreten (0 Schritte „already open“) |

## Nicht umgesetzt, zur Nutzerentscheidung

Jeder Punkt ist am Original kostenlos nachgestellt; Ursache und Varianten stehen in `auswertung/EXPERIMENTE.md`.

| Befund | Natürliche Fälle | Warum nicht umgesetzt | Mögliche Entscheidung |
|---|---|---|---|
| Gebührenzusage mit Münzübergabe im nächsten Satz bleibt offen (B-05, HAN-03) | M1-A-31001 #8, M3-R-32049-T1 #4 (Folgekette bis #20, nicht kanonischer Kauf #11); auf dem Endstand K17/K18 3 von 5 Anmeldungen mit Zusatzeingaben: M4-E-31025-T1 #5, M4-G-31027 #6/#7, M4-A-31029 #7 („Here's twenty gold“ und „Yes … twenty gold“ gelten nicht als Zusage) | die Lesart liegt im eingefrorenen Finanzleser (N9 B) | N9 B lockern für „Betrag im einen Satz, Übergabe im nächsten“ bei einer offenen Gebühr, oder eine sichtbare Gebührenkarte „Bezahlen“ für die offene Registrierung |
| Umbenanntes Registrierungsangebot („entry in the master roll“) an der Gildenpreis-Wache vorbei | M3-R-32049-T1 #11 (50 Gold) | Erkennung wäre eine Wortliste (kein vorsorglicher Ausbau) | mit B-05 zusammen entscheiden: Registrierung nur über die kanonische Gebühr |
| Gegenstand eines Vertrags knapp außerhalb seines Suchgebiets erzählt: ein Doppel entsteht, die Abgabe scheitert | M1-G-31012 #10, M3-M-32045 #30/#37, M3-M-32051; auf K8–K15 15 Befunde in M3-R-32061, M3-R-32061-T1 und M4-G-31012 (häufigste wiederkehrende Blockade) | Lösung verlangt eine Regel zum Suchgebiet (neue Ortsnähe) oder einen Bindungsweg für erzählte Funde; beides Geografie, kein vorsorglicher Ausbau | Suchgebiet umfasst Orte, die vom Suchgebiet aus betreten werden; oder die Abgabe-Ablehnung nennt den Grund; die Questmeldung „erledigt“ ohne Bindung zurückweisen |
| Bündelpreis („stew and bread and the room … the whole of it“, 2 Gold) als verbotene Erhöhung der Zimmerzeile (1 Gold) gewertet | M3-R-32049-T1 #35 | kein Gold bewegt, zugunsten des Spielers; die vorhandene Bündelregel (OR282-C01) gilt nur für eine Bestellung mit Preisgrenze, eine Ausweitung bräuchte neue Wortheuristik | Bündel ohne Bestellung als eigene Position führen |
| Angebotszeile wegen eines Tippfehlers im Preiszitat verworfen („as we sayd“), `said` stand wörtlich da | M3-W-32041-T1 #45 (Folge: fünf Eingaben bis zur Zahlung) | ein einziger Fall; wäre ein neuer Reparaturpfad (§8) | Preiszitat aus `said` lesen, wenn das Preiszitat fehlt |
| Range Band aus erzählter Entfernung trotz BAND-01 | nach BAND-01 (K4) vier Fälle auf K4–K6: M3-W-32041-T1 #58, M3-W-32047-T1 #17, M3-R-32053 #23/#63; ab K8 keiner (vorher 2 im Seed von M3-W-32041) | BAND-01 ist eine Vertragsänderung; eine Engine-Sperre bräuchte Bewegungswörter | Bandänderungen außerhalb eines Kampfes nur mit erzählter Bewegung im Zitat |
| Party-Panel und Ziel-Suchfeld ohne Schlüssel | im Korpus nie versucht | kein vorsorglicher Ausbau | IDs nach der Konvention von HUD-07 |
| Zeitbuchung: Nachtwache als Warten mit Obergrenze 120 Minuten, Rast an einer Furt gegen die erzählte Strecke | M3-R-32043 #56, #71 | Zeit ist keine geschützte Folge; Reisezeiten 15/60 sind gesetzt | Wache bis zum Morgen als Rast buchen |
| Preiswächter hält eine neue Ware am Preis einer stehenden mit gemeinsamen Gattungswörtern (PRICE-03, X-41): Marschwurz-Salbe 20 Gold als „the offer stands“ bei 15 Gold der Schmerzsalbe („jar“, „salve“) | M2-F-31021 #5 (K17; kein Gold bewegt, Kauf zu 25 Gold in #8 richtig) | kein Budget für eine natürliche Prüfung; eine weitere Heuristik am Preiswächter könnte eine verbotene Erhöhung mit beschreibender Zusatzangabe durchlassen | PRICE-01/02/03 als eine Regel „dieselbe Ware“ entscheiden: verschieden, wenn beide Seiten ein eigenes Schlüsselwort tragen |
