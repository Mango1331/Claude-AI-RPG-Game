# Avereth – Nutzertest: Designvereinfachungen D1–D7, nutzerorientierter Testspieler und Abschlusskandidat N8

Stand: 11. Dezember 2026, 08:27 UTC. Branch `experiment/287-architecture-simplification`. Das ist ein Experiment, keine reguläre Engineversion und keine Produktübernahme; A0 `851f6278` bleibt der reguläre Stand. Startcommit K18 `be606453` (Produktstand K17 `3eb7dc23`). **Empfohlener Endstand des Experiments: N8 `b7dc955981df9ede03a1774e5bde36ca20a7c2e7`.** Es gibt keine automatische Freigabe.

Begleitdokumente:
- [Nutzerentscheidungen D1–D7](AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md): welche alten Regeln ersetzt sind, Umsetzung und natürliche Belege je Entscheidung.
- [Testspielerprofil](AVERETH_NUTZERTEST_SPIELERPROFIL.md): Herleitung aus den persönlichen Tests, Originale, Hold-outs, Grenzen und Wiederverwendung.
- [Änderungsindex](AVERETH_NUTZERTEST_AENDERUNGSINDEX.md): jede Änderung mit Original, Ursache, Varianten, Rot/Grün, Gegenprobe, Kosten, Commit und Restrisiko.
- [Experimentregister](../testrun_10b/openrouter-20261211-nutzertest/auswertung/EXPERIMENTE.md): Läufe, Gegenproben, Kosten und Kennzahlen je Kandidat.
- Archiv mit Originalen, Bewertungen, Experimentregister und Abrechnung: [`testrun_10b/openrouter-20261211-nutzertest/`](../testrun_10b/openrouter-20261211-nutzertest/README.md).

**Modell und Route:** Spiel und Testspieler über OpenRouter mit `z-ai/glm-5.3-flash`, Reasoning low, Route `wafer/us`, kein Fallback, kein Modellwechsel. Featherless wurde nicht aufgerufen. Das persönliche SillyTavern-Profil blieb unberührt: Jeder Lauf lief in einer eigenen isolierten Instanz aus der markierten Sandbox `/tmp/avereth-st-sandbox`. Der Schlüssel wurde nur vom Proxy und vom Budgetwächter eingesetzt und nirgends gespeichert.

**Budget:** Auftragsgrenze 3,00 USD, operative Grenze 2,95 USD, ein globaler Wächter mit Reservierung vor jeder Anfrage, höchstens drei parallele Anfragen. Verbraucht laut Ledger: **2,7717 USD** (Abschnitt 10).

## Kurzfassung

1. **Umfang:** 43 Läufe mit Spielstand und 4 Gegenproben; 37 Läufe bewertet mit 1378 Eingaben. Profile getrennt: `user_v1` (151 Eingaben), alter Spieler (28), `user_v2` (277), `user_v3` (438 in Phase 2, 484 in Phase 3). Kosten 2,7717 von 2,95 USD.
2. **Endstand N8 `b7dc9559`, alle neun Läufe:** 89,2 % der legitimen Eingaben sofort erfolgreich, 93,9 % spätestens mit der nächsten Eingabe; NPC-Wiederverwendung 97,5 %; 0 produktbedingte Abbrüche; kein Gold falsch bewegt; 3 kleine Besitzfehler.
3. **Drei Langkampagnen auf N8:** Warrior 80 Eingaben (91,9 %), Rogue 75 (93,9 %), Mage 64 (85,9 %); alle spielbar mit Reibung, keine vom Produkt beendet, 0 geschützte Fehlbuchungen. Rogue und Mage endeten durch Budgetanteil bzw. Anbieterlimit vor 80 Eingaben.
4. **Technische Abnahme N8:** Release 4647/4647, Batch-Replay 0 nicht angenommen, Modern 0 offen, ST isoliert 72/72, Revisionsprobe über 42 natürliche Läufe 3059/3059.
5. **Kriterien persönlicher Entwicklungsspieltest (D7, §10.2):** sechs von acht erfüllt, Langkampagne Mage mit Einschränkung (64 Eingaben), Blockaden weitgehend (keine Kampagne blockiert, zwei wiederkehrende Fehlerfamilien). **N8 ist danach für einen persönlichen Entwicklungsspieltest geeignet, mit bekannten Fehlern.** Die langfristigen Produktziele (§10.3: 95 % / 99 % / keine geschützten Fehlbuchungen) sind nicht erreicht; NPC-Wiederverwendung (≥ 90 %) und technische Integrität sind erreicht.
6. **D1–D6:** D1 (Gildengebühr) und D4 (Bergung) beseitigten die zwei häufigsten Blockaden des Mechanik-Naturtests; D2 machte den Preiswächter überflüssig ohne Mehrabbuchung; D3 bucht klare Geschäfte direkt; D5 hielt die NPC-Wiederverwendung ohne neue Architektur; D6 erklärt HUD-Widersprüche mit Ausweg. Keine entfernte Schutzregel führte zu einer geschützten Fehlbuchung.
7. **Testspieler:** Stil und Ablauf nahe am Nutzer, kein Metawissen. Er schreibt etwa doppelt so lang (16 statt 9 Wörter) und nutzt das HUD seltener (35 % statt 60 %), meist mit Worten. Der alte Spieler schrieb dreimal so lang und kombinierte Handlungen; in derselben Gildenlage gelangen ihm 5 von 11 Eingaben sofort, dem Profil 11 von 12.
8. **Übernommen:** D1–D6 und 33 weitere Produktkorrekturen (N1–N8), jede mit Rot/Grün am natürlichen Original. **Nicht übernommen:** COND-01 (ändert den eingefrorenen Finanzleser).
9. **Nach dem Einfrieren gefunden, offen:** RETURN-01 (Bossgegnerin nach Rückkehr verschwunden, blockierend), Bindung eines aufgehobenen Auftragsgegenstands (Variante N2-06), WAGE-01 (5 Gold Lohn verworfen), OFFER-PAID, verfallende Zahlungskarten, HUD-Annäherung beim Kampfbeginn, Ortsdrift.
10. **Nutzerentscheidungen:** COND-01/FIN-UNV, GIVE-DESK (A/B/C), Kampfbalance auf niedrigen Stufen, Schleichen/Überfall, Stückwaren, Listenpreis der F-Ausrüstung, Anzahlungen, HUD-Grundregeln (Abschnitt 13).
11. **Empfehlung:** N8 `b7dc955981df9ede03a1774e5bde36ca20a7c2e7` als Endstand des Experiments. Keine reguläre Version, keine Produktübernahme, keine automatische Freigabe.

## 1. Ablauf, Kandidaten und Testspieler

**Ablauf:**
1. **D0:** Remote-Stände geprüft, Labor `nutzertest` aufgebaut, neue Abrechnung.
2. **D1–D6 umgesetzt** (D7 ist ein Bewertungsverfahren ohne Produktänderung), jeweils mit Rot/Grün an Originalfällen, Schutzfällen und Replayabgleich.
3. **Testspielerprofil** `user_v1` aus den persönlichen Usertests abgeleitet, später `user_v2` und `user_v3`.
4. **Phase 1:** gezielte Kurzläufe zu Gilde, Handel, Bergung und Jagd auf N1, dazu Vergleichsläufe des alten Testspielers.
5. **Phase 2:** freie Langkampagnen in vier Wellen (A–D) mit paralleler Produktverbesserung (N2–N7).
6. **Phase 3:** eingefrorener Abschlusskandidat, drei Langkampagnen W/R/M auf demselben Stand, danach technische Abnahme. N7 wurde nach dem Befund SURR-01 (Tod nach abgelehnter Kapitulation mit Gold) durch N8 = N7 + SURR-01 ersetzt; die drei N7-Läufe sind als Teilläufe archiviert.

**Kandidatenkette:** N1 `a4f346c6` → N2 `65d26460` → N2H `c8b496b4` (nur Runner) → `cf466265` (Profil v3) → N3 `a8fe547c` → N3R `a96fc6b6` (nur Runner) → N4 `2dc1cfc3` → N5 `4f58f7d3` → N6 `adb2d3ca` → N7 `d676a605` → **N8 `b7dc9559`**. Inhalt je Kandidat: [Änderungsindex](AVERETH_NUTZERTEST_AENDERUNGSINDEX.md).

**Summe N8 gegen K18 `be606453`** (`git diff --stat`): 109 Dateien, +4600/−316.
- Produktcode `src/`: 27 Dateien, +1044/−153 (davon `src/v4` 21 Dateien, +796/−121). Neu nur `src/v4/recovery.js` (D4).
- `content/`: keine Änderung (kein Promptdelta).
- Runner und Testspieler (`tools/st_live`, kein Produktpfad): 6 Dateien, +442/−14.
- Replaywerkzeug: 2 Dateien, +9/−3.
- Tests, Fixtures und Replayreferenzen: 74 Dateien, +3105/−146.
- Kein Spielstandformat, keine Migration. Reisezeiten 15/60, Einheitswährung Gold, N7 (ENT-423), T10 und die mechanische Spielerhoheit unverändert.

**Testspieler (getrennt berichtet):**

| Profil | Einsatz | Kern |
|---|---|---|
| alter Spieler | Phase 1, Vergleich (GX/TX) | bisheriger LLM-Testspieler ohne Nutzerprofil: lange Sätze, mehrere Handlungen, wenig HUD |
| `user_v1` | Phase 1 | erstes Nutzerprofil aus User08–User25 (Hold-outs User16, User24, User26) |
| `user_v2` | Welle A (N2) | v1 + Bedienung und Längenvorgabe nachgeschärft |
| `user_v3` | Wellen B–D, Phase 3 | v2 + kürzer, wortlose Bedienung; ab Welle B unverändert, damit Profil- und Produktänderungen nicht vermischt werden |

Der Spielerprompt enthielt kein Wissen aus Originaldaten, Produktinterna oder anderen Kampagnen; das prüft `tests/live_runner/player_profile.test.js`. Testleitung und Bewerter kannten alle Originale und Produktinformationen.

## 2. Ergebnisse je Produktstand und Profil (§10.1)

Zählung mit `harness/nu_aggregate.py` über die Bewertungen `eval/<Lauf>.eval.json` (Raster `RUBRIC.md` mit Nutzertest-Erweiterung). „Sofort“ = unmittelbarer legitimer Erfolg je legitimer Eingabe; unklar und null zählen nie als Erfolg. „Wiederherstellung“ (alte Definition) = Erfolg nach einer Fehlschlaggelegenheit; „echte Wiederholung“ = nur Gelegenheiten, bei denen der Spieler denselben Zweck tatsächlich erneut versuchte. Die reine Produktquote lässt Eingaben weg, die der Runner nachweislich nicht gesendet hat.

| Gruppe | Kandidat | Profil | bewertete Läufe | Eingaben | legitim | sofort | Wiederherst. (alt) | echte Wiederholung | falsche Ablehnungen | geschützte Fehlbuchungen | NPC-Wiederverwendung | zweite Hälfte (> 40) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Phase 1 | N1 | `user_v1` | 9 | 151 | 140 | 130 = 92,9 % | 5/10 | 5/5 | 4 | 0 | 38/39 | – |
| Phase 1, Vergleich | N1 | alter Spieler | 2 | 28 | 27 | 18 = 66,7 % | 2/10 | 1/4 | 8 | 0 | 13/13 | – |
| Welle A | N2/N2H | `user_v2` | 4 | 277 | 255 | 217 = 85,1 % | 21/43 | 16/23 | 16 | 4 | 91/94 | 98/113 = 86,7 % |
| Wellen B–D | N3–N6 | `user_v3` | 10 | 438 | 408 | 372 = 91,2 % | 7/37 | 3/10 | 16 | 3 | 182/184 | 109/125 = 87,2 % |
| Phase 3, verworfen | N7 | `user_v3` | 3 | 85 | 82 | 69 = 84,1 % | 5/12 | 5/9 | 8 | 2 | 42/44 | – |
| **Phase 3, Endstand** | **N8** | `user_v3` | 9 | 399 | 379 | 338 = 89,2 % | 23/40 | 4/8 | 12 | 3 | 115/118 | 99/116 = 85,3 % |
| **davon Langkampagnen** | **N8** | `user_v3` | 3 | 219 | 204 | **185 = 90,7 %** | 14/22 | 2/6 | 7 | **0** | 67/67 | 78/90 = 86,7 % |

Weitere Kennzahlen je Gruppe:

| Gruppe | rein (ohne Runner) | nicht gesendet | Erfolg ≤ 1 Eingabe | freiwillig geändert / aufgegeben | Fehlbuchungen Zeit/Ort | Abweichung erzählt / gebucht | Erfolg Text / HUD / gemischt | wiederkehrende Blockaden | Produktabbrüche | Metawissen | Profilbrüche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Phase 1 `user_v1` | 92,9 % | 0 | 96,4 % | 4 / 0 | 0 | 11 / 5 | 92,4 / – / 94,3 % | 1 | 0 | 0 | 11 |
| Phase 1 alter Spieler | 66,7 % | 0 | 70,4 % | 1 / 1 | 0 | 2 / 1 | 73,9 / – / 25,0 % | 1 | 0 | 0 | 0 |
| Welle A `user_v2` | 85,1 % | 1 | 91,0 % | 8 / 7 | 0 | 8 / 9 | 83,3 / 100 / 87,5 % | 6 | 0 | 0 | 14 |
| Wellen B–D `user_v3` | 91,4 % | 1 | 91,9 % | 23 / 3 | 0 | 11 / 18 | 90,0 / 97,1 / 92,4 % | 6 | 0 | 0 | 5 |
| Phase 3 N7 | 84,1 % | 0 | 90,2 % | 2 / 0 | 0 | 4 / 0 | 85,4 / 100 / 77,8 % | 3 | **1** (SURR-01) | 0 | 0 |
| **Phase 3 N8, alle** | 89,7 % | 2 | 93,9 % | 7 / 3 | 0 | 2 / 1 | 89,8 / 90,9 / 87,4 % | 3 | **0** | 0 | 0 |
| **Phase 3 N8, Langkampagnen** | 90,7 % | 0 | 95,6 % | 3 / 2 | 0 | 0 / 1 | 91,5 / 92,3 / 88,5 % | 2 | **0** | 0 | 0 |

- „Abweichung erzählt / gebucht“: Zeit- oder Ortsdrift zwischen Erzählung und Mechanik, nur erzählt (Klasse 3) bzw. mit Buchungsfolge (Klasse 2).
- Ortskontinuität bei Rückkehr (`npc_place` Ort): Phase 1 10/11, Phase 2 44/46, N8 11/20. Der Wert der Phase 3 ist niedrig: In neun Fällen legte die Engine statt eines vorhandenen Orts einen neuen Unterort an (Straßen, Tore, Zimmer, Hütten, ein Gasthaus), einmal im falschen Gebiet (der Steinbruchweg als Unterort der Stadt, P3-M-43003-N8 #25). Klasse 2, nach D5 eine harmlose Ungenauigkeit, solange nichts davon abhängt.
- Personenkontinuität (`npc_place` Person): N8 62/62.
- Kosten, Anfragen und Wartezeiten: Abschnitt 10; je Lauf im Experimentregister.
- Alle Einzelwerte: `auswertung/KENNZAHLEN_NUTZERTEST.md`.

**Keine Scheinverbesserung durch Testbedingungen:** Die Gruppen unterscheiden sich in Profil, Leitfaden und Spielsituation. Phase 1 bestand aus geführten Kurzläufen (Gilde, Handel, Bergung, Jagd, je 12–22 Eingaben), die Phasen 2 und 3 aus freien Kampagnen mit 80 Eingaben als Ziel. Die Quoten sind deshalb nicht als Verlauf eines Produkts zu lesen: Ein Kandidat wird nur mit Läufen desselben Profils und derselben Laufart verglichen. Zwischen v2 und v3 änderten sich Profil und Produkt gleichzeitig (Welle B); ab Welle B blieb das Profil fest.

## 3. Profiltreue und Metawissen

Gemessen mit `profil/scripts/fidelity.py` (Merkmale der Profilanalyse, ohne Charaktererstellung); Einzelwerte in [Testspielerprofil §7](AVERETH_NUTZERTEST_SPIELERPROFIL.md#7-profiltreue).

| Merkmal | Mensch HUD-Ära | Hold-out HUD-Ära | v1 (Phase 1) | v2 (Welle A) | v3 (Welle B) | v3 (Welle C) | v3 Phase 3 N8 (Langkampagnen) |
|---|---|---|---|---|---|---|---|
| Prosa-Median Zeichen | 43,5 | 38 | 72,5 | 76 | 81 | 87 | 75 |
| Wörter (Median) | 9 | 9 | 15 | 16 | 16 | 18 | 16 |
| Sternchen-Anteil | 0,68 | 0,93 | 1,00 | 0,98 | 0,98 | 1,00 | 0,99 |
| Planerakte je Prosaeingabe | 0,55 | 0,93 | 1,14 | 1,03 | 1,00 | 1,16 | 1,12 |
| Bedienzüge (Anteil) | 0,60 | – | 0,26 | 0,35 | 0,38 | 0,29 | 0,35 |
| davon ohne Worte | 0,80 | – | 0,00 | 0,08 | 0,21 | 0,16 | 0,17 |

**Treu:** Ritual (Gilde zuerst, Gebühr nach Nennung zahlen, Brett, Knopf „Annehmen“, Aufbruch), Sternchen, Kleinschreibung, weggelassene Apostrophe, eine Handlung je Eingabe, Reise und Kampf meist über Knöpfe, Nebenhaken liegen lassen, nach einer Ablehnung umformulieren oder ein anderes Ziel wählen.

**Nicht treu:**
- Länge: Median 16 Wörter statt 9 trotz der Vorgabe „3 bis 8 Wörter“ in v3; der Testspieler schreibt also mehr in eine Eingabe als der Mensch. Das macht ihn eher strenger.
- Bedienung: 0,35 der Züge mit Bedienelement statt 0,60; wortlose Bedienung 0,17 statt 0,80. Je Lauf schwankt die Bedienung zwischen 0,23 (Magier) und 0,51 (Schurke).
- Wertnamen aus anderen Spielen: In 12 Läufen der Phasen 2 und 3 (17 Eingaben, davon 9 in Phase 3) versuchte er Werte, die es nicht gibt (`#assign DEX`, `#assign mag`). Das ist Wissen aus anderen Spielen, kein Produktwissen; die Engine lehnte richtig ab.
- Profilbrüche (Eingabe passt nicht zum Profil, laut Bewertung): Phase 1 11, Welle A 14, Wellen B–D 5, Phase 3 0. Die Bewerter zählten unterschiedlich streng; der Wert ist nur als Größenordnung belastbar.

**Metawissen:** Jede bewertete Eingabe wurde darauf geprüft, ob der Spieler einen Preis, eine Gebühr, einen Namen, einen Ort oder eine Lösung vor dem ersten sichtbaren Auftreten verwendete. Ergebnis: **0 Fälle** in Phase 1 (179 Eingaben), Phase 2 (715) und Phase 3 (484 bewertete Eingaben, N7 und N8). Die Bewertungsdateien der Phase 3 führen 5 Einträge im Feld „meta“; das sind die genannten Wertnamen aus anderen Spielen (DEX, MAG), kein Wissen über Avereth. Die Wissensgrenze des Prompts prüft `tests/live_runner/player_profile.test.js`.

## 4. Unterschiede zum alten Testspieler

**Spielweise** (Profilanalyse, [Testspielerprofil §3 und §7](AVERETH_NUTZERTEST_SPIELERPROFIL.md)):

| Merkmal | Mensch HUD-Ära | alter Spieler (M3) | `user_v3` Phase 3 (N8, Langkampagnen) |
|---|---|---|---|
| Prosa-Median Zeichen (P90) | 43,5 (98) | 139 (229) | 75 (119) |
| Wörter (Median) | 9 | 26 | 16 |
| Sternchen / beginnt klein | 0,68 / 0,88 | 0,00 / 0,00 | 0,99 / 1,00 |
| Planerakte je Prosaeingabe | 0,55 | 1,30 | 1,12 |
| Bedienzüge (Anteil) | 0,60 | 0,10 | 0,35 |
| Rede in Anführungszeichen | 0 % | 28 % | 3,5–5 % |

Der alte Spieler schrieb ganze Absätze mit zwei bis drei Handlungen, fragte viel (Info 19 %, Handel 14 %, Erkunden 15 % gegen 4/2/4 % beim Menschen) und nutzte das HUD kaum. Das neue Profil folgt dem Ritual des Nutzers (Stadt → Gilde → anmelden → Brett → Auftrag → Aufbruch), schreibt eine Handlung je Eingabe in Sternchen und bedient Reise, Kampf und Auftragsannahme meist über Knöpfe.

**Gleiche Lage, zwei Spieler** (Phase 1, gleicher Seed, gleiche Stadt, gleiche Klasse, gleicher Produktstand N1):

| Leitfaden | Seed | `user_v1` (Eingaben / legitim / sofort) | alter Spieler |
|---|---|---|---|
| Gilde, Alderwatch, Mage | 41001 | N1-G-41001-T1: 12 / 12 / 11 | N1-GX-41001-T2: 12 / 11 / 5 (5 falsche Ablehnungen) |
| Handel, Alderwatch, Rogue | 41004 | N1-T-41004: 16 / 13 / 12 | N1-TX-41004-T1: 16 / 16 / 13 (3 falsche Ablehnungen) |

Im Gildenleitfaden scheiterte der alte Spieler an Dingen, die der Nutzer nie tut: eine Jagd in einem erzählten Weiler ohne eigenes Umland (N2-08), `#assign` mitten in einem Absatz, ein zweiter Weg mit +60 Minuten. Im Handel war er ähnlich erfolgreich, löste aber zwei andere Fehler aus: eine Bestellung als Frage („that's 6 gold, right?“ → Rückfrage über alle 9 Waren, N2-10) und einen Schleichangriff, den der Planer als „handled elsewhere“ fallen ließ (N2-09). Beide Fehler betreffen auch den Menschen, wenn er so spielt; sie wurden in N2 behoben.

**Bedeutung:** Mit dem alten Spieler (Mechanik-Naturtest) lag der unmittelbare Erfolg bei 70,6–85,1 %, mit den Nutzerprofilen in vergleichbaren freien Kampagnen bei 85–91 %. Ein Teil dieses Unterschieds ist die Spielweise, nicht das Produkt. Deshalb wird kein Vergleich zwischen den Berichten als Produktverbesserung gewertet. Die Stichprobe des alten Spielers in diesem Auftrag ist klein (2 bewertete Läufe, 27 legitime Eingaben).

## 5. Wirkung von D1–D6

Je Entscheidung mit allen Belegen: [D1–D7](AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md). Kurz, mit Phase 3 auf N8:

| Entscheidung | Wirkung im natürlichen Spiel | Rest |
|---|---|---|
| **D1** Gildenregistrierung (Zustimmung oder Karte) | Phase 1 10 von 11, Phase 2 12 von 12, N8 9 von 9 Läufen angemeldet, jeweils genau einmal 20 Gold, im Ablauf des Nutzers (fragen → Gebühr hören → „*i pay the twenty gold*“). Der Kernfehler des Mechanik-Naturtests (Zusage nicht gelesen) kam nicht mehr vor; ein Planerwiderspruch (N2-W-42001 #5/#8) führte zu REG-01. 0 Fehlbuchungen. | Erzähler schiebt gelegentlich einen Schritt vor die Zahlung, die Karte verfällt (N3-M-42007, Klasse 2). |
| **D2** Händler dürfen Preise ändern | Neu genannte Preise wurden zum neuen Preis gekauft (N2-M-42003 #28, N4-M-42009 #37); auf N8 wurde ein Angebot neu bepreist (P3-W-43001-N8 #23, 1 Gold fest). Keine höhere Abbuchung als angenommen, kein Preiswächter mehr nötig. | Listenpreis gewöhnlicher F-Ausrüstung ersetzt den erzählten Preis (Wirtschaftsregel, Abschnitt 13). |
| **D3** Handel: Planer und Extraktor vertrauen, Karten nur bei Unklarem | N8: 7 Käufe und 1 Verkauf gebucht, Betrag jeweils richtig; Phase 2: 16 Handelsbuchungen, 15 mit richtigem Betrag; Geld nie doppelt gebucht. | Bedingte Formulierungen („if you've it“, „ten if you eat less“) machen ein klares Geschäft unverbindlich (COND-01/FIN-UNV, auf N8 viermal je eine Zusatzeingabe, einmal 5 Gold mehr bezahlt); Zahlungs- und Quittungskarten verfallen, wenn der Spieler nicht über die Karte bestätigt (P3-W-43001-N8, 1 und 8 Gold nicht gebucht); WAGE-01 (5 Gold Lohn still verworfen). |
| **D4** Bergung: der Gegenstand zählt, nicht der Ort | Fund anderswo gebunden (N3-W-42004 #78/#79); Funde am Verlustort ohne REACH-Pflicht abgegeben (N4-M-42009, P3-R-43002-N8-T3 #74–#77, 60 Gold einmal). Keine bloße Erwähnung als Fund, keine Kopie, keine doppelte Auszahlung. | Fund in einem selbst genommenen Bündel (N2-06) behoben; eine Variante blieb (P3-R-43002-N8-T1 #49: Kompass aufgehoben, nicht gebunden, Auftrag nicht abgebbar). GIVE-DESK: „give“ an den Schreiber ist keine Abgabe (N7-Läufe, Abschnitt 13). |
| **D5** vorhandene IDs nutzen, keine neue Identitätsarchitektur | NPC-Wiederverwendung Phase 1 51/52, Phase 2 273/278, N8 115/118 (Langkampagnen 67/67). Die vorsorgliche Ablehnung bei Rückkehr zu Tieren entfiel (BACK-01). Harmlose Dubletten blieben Klasse 3. | Ortskontinuität auf N8 nur 11/20 (Ortsdrift, Klasse 2); RETURN-01: eine gesehene Bossgegnerin fehlte nach Rückzug und Rückkehr in der Szene (blockierend, einmal). |
| **D6** HUD-Widerspruch: Engine erklärt mit einfachem Ausweg | Echte Widersprüche wurden abgelehnt, mit Auswahl, Textzitat und drei Auswegen; die Engine wählte nie selbst; 0 Fehlbuchungen. Planerrauschen blockierte nicht mehr. Erklärungslücken führten zu HUD-18/HUD-19; auf N8 zeigte die Meldung den abweichenden Schritt richtig (P3-R-43002-N8-T1 #29, P3-R-43002-N8-T3 #45). | Planer meldet gelegentlich selbst einen Widerspruch mit leerem Plan (P3-M-43003-N8-T3 #10, Klasse 2); Rollenspielworte neben einer HUD-Annäherung beim Kampfbeginn (P3-W-43001-N8 #79, eigener Befund). |

D7 ist das Bewertungsverfahren dieses Berichts (Abschnitt 12).

## 6. Entfallene Schutzregeln und weitere übernommene Verbesserungen

**Entfallene oder vereinfachte Schutzregeln** (vollständig mit Registerbezug: [D1–D7, Übersicht](AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md#übersicht-welche-alten-regeln-ersetzt-oder-geändert-werden)):

| Regel | Neu | Folge in den natürlichen Läufen |
|---|---|---|
| „PRICE STANDS“: Händlerangebot je Begegnung verbindlich (ENT-376), Teil von ENT-383 | ersetzt durch D2 | Neu genannte Preise wurden zum neuen Preis gekauft; keine höhere Abbuchung als angenommen (auf N8 ein Fall: P3-W-43001-N8 #23) |
| Wortähnlichkeitsreparaturen PRICE-01 `listsMore`, PRICE-02 `closest`, Hinweis HAN-05; offene Frage PRICE-03/HANDEL-11 | entfernt bzw. gegenstandslos (D2) | keine Fehlbuchung durch das Fehlen |
| Lesarten der Gildengebühr aus englischen Wendungen (KR2-02 `agreesToAmount`, P1-HAN-02 `feeStated`, `payArgument will`); Planerregel „information question, not registration consent“ | ersetzt durch `feeConsent` und die Registrierungskarte (D1) | keine Anmeldung ohne Zustimmung, keine doppelte Gebühr |
| Finanzleser N9 B eingefroren | einmal geändert durch D3 (`reportedPrice`, `plainPay`, `feeConsent`), danach wieder eingefroren (neuer SHA im Wächtertest) | COND-01 deshalb nicht übernommen (Abschnitt 13) |
| Bergung: Suchgebietsprüfung `inScope` für Story-Funde, Pflicht-REACH des Fundorts; ENT-119 für gewöhnliche Bergung | ersetzt durch D4 | Fund anderswo gebunden (N3-W-42004 #78/#79), keine bloße Erwähnung als Fund, keine Kopie, keine doppelte Auszahlung ; auf N8 Fund am Verlustort einmal abgegeben (P3-R-43002-N8-T3 #74–#77) |
| HUD-Abgleich: jedes Zusatzfeld, exakter Kapitulationsadressat, leerer Plan mit Bindung → Ablehnung mit interner Meldung | vereinfacht (D6) | kein Fehlalarm durch Planerrauschen; echte Widersprüche weiter abgelehnt, die Engine wählte nie selbst |
| Rückkehr zu zurückgelassenen Tieren „welches ist unklar“ (vorsorgliche Ablehnung) | entfernt (BACK-01, D5) | Blockade von sechs Eingaben (N3-W-42004) beseitigt; Gegenprobe 5/5 statt 0/3 |
| §13.10.2 als Voraussetzung jeder Spieltestfreigabe | geändert (D7): langfristiges Ziel, eigene Kriterien für den persönlichen Entwicklungsspieltest | Abschnitt 12 |

Keine entfernte Regel führte in den bewerteten Läufen zu einer geschützten Fehlbuchung. Die geschützten Fehlbuchungen der Phasen 2 und 3 (zusammen Phase 2: 7, N7: 2, N8: 3) betreffen Besitz und Mengen in Lagen, die keine dieser Regeln abgedeckt hätte (Abschnitt 7).

**Weitere übernommene Verbesserungen:** 33 Produkteinträge nach D1–D6 in N1–N8, je mit Rot/Grün am natürlichen Original und Schutzfällen ([Änderungsindex](AVERETH_NUTZERTEST_AENDERUNGSINDEX.md#produkt)):
- **Gilde und Schalter:** REG-01 (eigene Zahlworte bei offener Registrierungskarte), N2-01/DESK-02/DESK-03 (Schreibtischschritt in der Stadt der Halle bucht den Weg dorthin), BOARD-02/BOARD-03/BOARD-03-Nachtrag (veraltete Brettknöpfe nennen den Grund), YEAR-01 (Jagdtitel nennt Erwachsene nicht jung).
- **Handel:** D3-Nachtrag (`exactPicks`), N2-02 (wiederholte Zeilen sind weitere Lose), N2-07 („PRICE CONFIRMED“ nur für feste Zeilen), N2-10 (Bestellung als Frage → Karte), TAKE-01, RCPT-01 (klar erzählte Geldübergabe), SHOWN-01 (gezeigte Ware wird gekauft, keine Kopie).
- **Bergung und Welt:** N2-06 (Fund im selbst genommenen Behälter), N2-08 (Lebensraum eines erzählten Weilers), DUN-01 (Ankunft am Dungeonzugang), FORD-01 (Hindernis am Standort), KIND-01, BACK-01.
- **Kampf und HUD:** N2-03, N2-09, CLAR-01, COVER-01, CMD-01, HUD-15, HUD-16, HUD-18, HUD-19, HUD-20, ADDR-01, SURR-01.
- **Runner** (kein Produktpfad): HUD-13, HUD-14, HUD-17, Transportwiederholung bei 429.

**Nicht übernommen:** COND-01 („if you say yes“ als eigenes Ja): ändert den eingefrorenen Finanzleser; als Vorschlag mit Tests archiviert (`auswertung/proposals/COND-01/`).

## 7. Spielbereiche

**Gilde und Brett.** Die Anmeldung gelang in jedem Lauf mit `user_v3` genau einmal (D1, REG-01). Abgaben aus der Stadt der Halle buchten den Weg zur Halle selbst (DESK-02/DESK-03; auf N8 u. a. P3-W-43001-N8 #50, P3-M-43003-N8-T1 #39, P3-R-43002-N8-T3 #12/#55/#77). Veraltete Brettknöpfe nennen ihren Grund (BOARD-02/03); ob der Grund auf dem Bildschirm stand, ist in drei Fällen nicht belegt. Offen: GIVE-DESK (Abschnitt 13).

**Handel.** Direkte Käufe und Verkäufe sind auf N8 ohne Ausnahme richtig gebucht (7 Käufe, 1 Verkauf, Betrag je richtig). Verloren gingen Geschäfte an drei Stellen: bedingte Formulierungen (COND-01/FIN-UNV, vier Fälle auf N8), verfallene Zahlungs- und Quittungskarten (P3-W-43001-N8 #22–#24 Tempel 1 Gold, #43–#46 Huldas 8 Gold, Ziel jeweils aufgegeben) und WAGE-01 (P3-R-43002-N8-T3 #51: 5 Gold Lohn neben einem Verkauf über 2 Gold still als „schon gebucht“ verworfen). Kein Gold wurde doppelt oder ohne Zustimmung abgebucht.

**Bergung.** D4 wirkt: Funde am Verlustort und anderswo zählen ohne REACH, ohne Kopie, ohne doppelte Auszahlung. Zwei Lücken blieben: ein aufgehobener Gegenstand, dessen Extraktorbericht als `pc_inventory` verworfen wurde (P3-R-43002-N8-T1 #49, Auftrag nicht abgebbar), und die Übergabe am Schalter als Geschenk (GIVE-DESK, N7-Läufe).

**Kampf.**
- Kampfeinstiege auf N8: 22 von 30 gelangen sofort (Phase 2 mit v3: 30 von 44).
- Falsch abgelehnt wurden ein HUD-„Näher gehen“ beim Kampfbeginn, der Schritt fiel weg (P3-W-43001-N8 #79), und „wrench free“ als Rückzug mit irreführender Meldung „no movement was declared“ (P3-R-43002-N8-T3 #20).
- RETURN-01 (P3-R-43002-N8-T1 #37–#41): eine gesehene, nicht bekämpfte Bossgegnerin fehlte nach Rückzug und Rückkehr in der Szene; der Auftrag war nicht abschließbar.
- Tode: Phase 2 zwei (N3-M-42006 #37, N3-R-42005-T1 #24), N7 einer durch das Produkt (SURR-01, behoben), N8 zwei als Spielausgang (P3-M-43003-N8 #34: weitergekämpft bei 16/90 HP gegen einen unverletzten Goblin-Speerträger; P3-M-43003-N8-T3 #38: Stufe 2 allein gegen vier Wölfe nach Warnung). Flucht wurde in jedem Kampfbild angeboten, Schaden und Initiative waren regelgerecht. Die Häufung bei niedrigen Stufen ist eine Balancefrage (Abschnitt 13).
- combat_truth korrigiert gelegentlich erzählte Tötungen falsch, ohne Buchungsfolge (P3-M-43003-N8-T1 #51, P3-R-43002-N8-T3 #30/#31).

**Reise.** Auf N8 waren 96 Eingaben Reisen oder Wege: 72 kamen am Ziel bzw. im Zielgebiet an, 17 waren Schritte innerhalb der Szene, je einmal blieb er stehen bzw. hielt an einem Hindernis, 5 sonstige. Reisezeiten 15/60 und die Standardankunft (N7, ENT-423) unverändert. Der Testspieler tippte Reisen fast immer (71 Text, 24 gemischt, 1 nur HUD); der Mensch nutzte ab .276 für 36 von 40 Ortswechseln die Reiseknöpfe. Ein Reisewunsch ging als Szenenschritt verloren (P3-R-43002-N8-T2 #7, Klasse 2).

**Kontinuität.**
- Personen werden fast immer wiedererkannt: NPC-Wiederverwendung N8 115/118, Langkampagnen 67/67; harmlose Dubletten bleiben Klasse 3.
- Orte sind schwächer: Rückkehr zu einem bekannten Ort mit derselben Identität N8 11/20; Zimmer, Hütten und Höfe entstehen weiter als neue Orte (Klasse 2).
- Zweite Hälfte der Langkampagnen 78/90 = 86,7 % gegen 107/114 = 93,9 % in der ersten Hälfte: die Reibung nimmt mit der Kampagnenlänge zu (mehr Orte, Personen und offene Aufträge), blockiert aber keine der drei Kampagnen.

## 8. HUD-Nutzung im Vergleich zur Person

| | Mensch (HUD-Ära, .276–.286) | Testspieler `user_v3`, N8 |
|---|---|---|
| Eingaben mit Bedienelement | 60 % (81 von 134) | 35 % (77 von 219 in den Langkampagnen) |
| davon ohne eigene Worte | 80 % | 17 % |
| Reisen über Knöpfe | 36 von 40 | 1 von 96 nur HUD, 24 gemischt |
| Kampf und Auftragsannahme | praktisch nur Knöpfe | Kampfzüge mit HUD: Warrior 8, Rogue 17, Mage 4; „Annehmen“ meist per Knopf |
| Erfolg nach Weg (N8, alle) | – | Text 89,8 %, nur HUD 90,9 %, gemischt 87,4 % |

- Der Testspieler nutzt das HUD seltener und anders als der Mensch: Er klickt den Knopf und schreibt trotzdem Worte dazu. Gemischte Eingaben sind damit der häufigste HUD-Weg und haben die meisten Reibungen (D6-Widersprüche, Planer-„conflict“).
- Wo nur das HUD bedient wurde, gelang die Eingabe in 20 von 22 Fällen.
- Zwei N8-Läufe endeten an der Blickgrenze des Runners: Der Testspieler wählte viermal dasselbe Reiseziel, ohne zu senden (P3-R-43002-N8-T2), bzw. ließ eine gesperrte Angriffsauswahl stehen, obwohl die Engine den Ausweg und „Entfernen“ nannte (P3-M-43003-N8-T2). Das sind Spielweisen des Testspielers (Klasse 4/6), keine Produktfehler. Reibung bleibt: „Näher gehen“ ersetzt einen gesperrten Angriff nicht, und der Grund steht englisch in einer deutschen Statuszeile.
- Klicks auf Reiter ohne Wirkung und nicht vorhandene Schlüssel („action-send“) fing der Runner ab; nichts wurde gesendet.

## 9. Technische Abnahme des Endstands N8

Alle Prüfungen auf dem eingefrorenen Endstand N8 `b7dc9559` (eigener Worktree, Produktcode unverändert; einziger nicht versionierter Eintrag ist der Verweis `node_modules`). Keine Prüfung lief parallel zu einem Live-Lauf.

| Prüfung | Ergebnis |
|---|---|
| `npm run -s test:core` | 3935/3935 bestanden |
| `npm run -s test:ui` | 287/287 |
| `npm run -s test:tools` | 274/274 |
| `npm run -s test:replay` | 417/417 (darunter `nutzertest_ford_toll`, Rot/Grün SURR-01) |
| `npm run test:release` (core, ui, replay, host, beide Korpusvergleiche; 496 Testdateien) | **4647/4647 bestanden**, 0 Fehler, Batch und Modern wie unten, 325,6 s |
| Batch-Replay (Referenz `b7e4dc9a`, 4.3.0-c.6.6.287) | 2235 Fälle, 258 abweichend, alle 258 mit genauer Ausgabe und Ursache in `accepted.json` angenommen, **0 nicht angenommen** |
| Modern-Replay (Referenz `b7e4dc9a`) | 298 Fälle, **0 offen** (224 über eine Promptregel, 23 mit genauem Eintrag angenommen) |
| ST isoliert (`npm run smoke:st:isolated`, SillyTavern 1.19.1, Sandbox `/tmp/avereth-st-sandbox`, Mock-Anbieter) | **OK 72/72**, 0 Seitenfehler, 118 s |
| Freie Revisionsprobe über alle natürlichen Läufe (Abschnitt 9.1) | **3059/3059 bestanden**, 0 Fehler, 129 nicht messbar, 42 abgeschlossene Läufe |
| Finanzleser eingefroren (SHA im Wächtertest `naturtest_finance`) | unverändert seit D3 |
| Spielerprofil-Wissensgrenze (`player_profile.test.js`) | grün |

Rot/Grün je Produktcommit: der neue Test ist auf der Basis rot und auf dem Kandidaten grün, Schutzfälle auf beiden grün (N8: auf N7 zwei Tests rot, zwei Schutzfälle grün; auf N8 4/4).

### 9.1 Freie Revisionsprobe

`harness/revision_probe.mjs` (revision-probe 1.1): ohne Netz, ohne Anbieteraufruf, ohne Schlüssel. Jeder gespeicherte natürliche Chat wird mit dem echten Hostcode von N8 auf einem minimalen SillyTavern-Kontext geladen, gespeichert, neu geladen und gefaltet; Edit, Swipe und Regenerate werden nach der Choreografie von SillyTavern 1.19.1 nachgespielt; Regenerate antwortet mit den aufgezeichneten Erzähler- und Extraktorantworten. Zusätzlich wird jeder Chat mit dem Engine-Commit gefaltet, auf dem er gespielt wurde (Drift als Information).

Ergebnis (`auswertung/REVISIONSPROBE_N8.md`, erzeugt 07:39 UTC, Engine `b7dc9559`, 42 abgeschlossene Läufe aller Phasen; Kalibrierung 12/12):

| Bereich | bestanden / gemessen | Fehler | nicht messbar |
|---|---|---|---|
| Reload/Fold (ganz falten, validieren, Swipe-Abgleich, Hostladen, Rundreise) | 210/210 | 0 | 0 |
| Edit und Wiederherstellen (davon geschützte Nachrichten 920/920) | 1696/1696 | 0 | 0 |
| Swipe der letzten Antwort | 140/140 | 0 | 70 |
| Swipe älterer Antworten | 904/904 | 0 | 0 |
| Regenerate (kein Planeraufruf, gleicher Zustand, gleicher Datensatz, Reload) | 109/109 | 0 | 59 |
| **zusammen** | **3059/3059** | **0** | **129** |

- Unerwartete Modellaufrufe: keine.
- Engine-Drift: Jeder Chat wurde zusätzlich mit dem Commit gefaltet, auf dem er gespielt wurde (N1 bis N8); kein Unterschied.
- Nicht messbar (nie als bestanden gezählt): 126 Swipe-/Regenerate-Prüfungen, weil die letzte Nachricht keine aktive Erzählantwort ist (Lauf endete auf einer Spielernachricht, einer Systemzeile oder vor Zug 1); 3 Regenerate-Prüfungen in N5-R-42010, weil der aufgezeichnete Extraktoraufruf keine Antwort hat (Anbieterfehler).
- Abgedeckt sind alle Phase-3-Läufe auf N7 und N8, auch die Teil- und Todesläufe.

## 10. Kosten und Datenlücken

Ledger `meter/ledger.jsonl` (6146 Einträge), Gruppen laut `budget.json`:

| Gruppe | Obergrenze | verbraucht USD | Inhalt |
|---|---|---|---|
| tech | 0,02 | 0 | kein Providerlauf nötig |
| p1 | 0,40 | 0,3005 | Phase 1, Kurzläufe `user_v1` |
| x | 0,15 | 0,1363 | 5 Läufe des alten Spielers (0,0595), 4 Gegenproben mit echten Modellaufrufen (0,0768; X-PROBE-BACK 0,0049 lief ohne Gruppeneintrag und ist nachträglich x zugeordnet) |
| p2 | 1,50 | 1,4229 | 16 Läufe der Wellen A–D |
| p3 | 1,08 | 0,9120 | N7-Teilläufe 0,1565, N8-Läufe 0,7555 |
| **zusammen** | cap 2,95 (Auftrag 3,00) | **2,7717** | |

Eine freie Langkampagne mit 80 Eingaben kostete 0,150–0,159 USD. Der Rest bis 2,95 (0,178 USD) reichte nicht für einen weiteren vollen Mage-Lauf mit Zugreserve; er wurde nicht ausgegeben.

**Unterbrechungen (alle Klasse 6, archiviert):**
- Halt 1 (00:41–00:56): Laborkonfiguration, Anteil je Lauf gleich der Zugreserve → 402 des Wächters vor Zug 1 (N1-G-41001, N1-TX-41004, N1-GX-41001).
- Halt 2 (ab etwa 04:21): Anbieterkonto ohne Guthaben (N5-R-42008, N5-R-42010). Der Nutzer ergänzte das Guthaben, Fortsetzung 05:10.
- Anbieter-429 `concurrency_limit_exceeded`: P3-R-43002-N8 (Erzähler), P3-R-43002-N8-T1 und P3-M-43003-N8-T1 (Planer). Die Transportwarteschlange wiederholt diesen Code seit 07:05 UTC wie `server_overloaded`.
- Blickgrenze des Runners (vier HUD-Blicke ohne Senden): N3-M-42007, N3-R-42005, N4-R-42008, N6-R-42008, P3-R-43002-N8-T2, P3-M-43003-N8-T2.

**Datenlücken:**
- Eingabezahlen: Bewertung und Runner zählen in vier Läufen um eine Eingabe verschieden (N2-W-42001 37/38, N3-R-42005 28/27/29, N3-M-42007 13/12, N1-G-41004 11/12); die Tabellen folgen der Bewertung.
- Prüfzahlen fehlen für die Commits `f15fd527`, `694ec6fc` und `adb2d3ca` (nur „grün“ belegt); N7 und N8 sind vollständig belegt.
- Ob die Gründe von BOARD-02/BOARD-03 auf dem Bildschirm standen, ist in drei Läufen nicht belegt (Runner protokolliert die Zeile nicht).
- Halt 2: Die Halt-Datei nennt 1,551 USD Auftragsverbrauch, das Laborregister 1,559 USD (Gruppensumme p1 + x + p2 zum selben Zeitpunkt). Die Ursache der 0,008 USD ist nicht geklärt (vermutlich Anfragen, die zum Haltzeitpunkt noch liefen). Die Endsumme 2,7717 USD stammt aus dem vollständigen Ledger.

## 11. Spielbarkeit der Langkampagnen auf N8

| Kampagne | Eingaben | sofort | zweite Hälfte | Gold (Ende) | Aufträge | Ende | Befunde Klasse 1 |
|---|---|---|---|---|---|---|---|
| P3-W-43001-N8 (Warrior, Alderwatch) | 80 | 68/74 = 91,9 % | 32/36 = 88,9 % | 190, jede Änderung genau einmal | 3 abgegeben (Natter, Wölfe, Hütte), Stufe 5 | regulär nach 80 Eingaben | #22 COND-01; #79 HUD-Annäherung beim Kampfbeginn; zwei verfallene Karten (Ziele aufgegeben) |
| P3-R-43002-N8-T3 (Rogue, Glassmere) | 75 | 62/66 = 93,9 % | 27/30 = 90,0 % | 240, je einmal | 5 angenommen, 4 abgegeben, Stufe 7 | Budgetanteil des Laufs (402 des Wächters, Klasse 6), Spielstand fortsetzbar | #51 WAGE-01 (5 Gold); #20 irreführende Kampfmeldung |
| P3-M-43003-N8-T1 (Mage, Ashbridge) | 64 | 55/64 = 85,9 % | 19/23 = 82,6 % | 166, je einmal | Stufe 6, keine Blockade | Anbieter-429 auf den Planeraufruf (Klasse 6) | #48 COND-01 |

Alle drei Kampagnen sind **spielbar mit Reibung**, keine wurde vom Produkt beendet, der Spielstand blieb in allen konsistent (Revisionsprobe, Integrität 0 → 0). Rogue und Mage erreichten die angestrebten 80 Eingaben nicht, aus Gründen außerhalb des Produkts (Budgetanteil, Anbieterlimit); für einen weiteren vollen Mage-Lauf reichte das Budget nicht.

Die übrigen N8-Läufe ergänzen das Bild: P3-R-43002-N8-T1 (66 Eingaben, 85,9 % sofort) war spielbar, aber beide offenen Aufträge waren durch Produktfehler blockiert (RETURN-01, Kompass); zwei Mage-Läufe endeten mit dem Tod des Helden als Spielausgang; drei endeten durch Anbieter oder Runner.

## 12. Kriterien persönlicher Entwicklungsspieltest (§10.2) und Produktqualität (§10.3)

Die Kriterien stammen aus D7 (ENT-434). Gemessen auf dem Endstand N8 mit dem Profil `user_v3`. Eine Stichprobe von neun Läufen, darunter drei Langkampagnen, ist klein; die Werte sind Größenordnungen.

**§10.2 Persönlicher Entwicklungsspieltest**

| # | Kriterium | Messung auf N8 | Urteil |
|---|---|---|---|
| 1 | ≥ 85 % unmittelbar erfolgreiche legitime Handlungen | alle Läufe 89,2 % (338/379), Langkampagnen 90,7 % (Warrior 91,9, Rogue 93,9, Mage 85,9) | erfüllt (Mage knapp) |
| 2 | Wiederherstellung gemessen, ohne starre Grenze | alte Definition 23/40 = 57,5 %, echte Wiederholung 4/8; Erfolg spätestens mit der nächsten Eingabe 93,9 % | gemessen; niedrig |
| 3 | ≥ 1 freie Langkampagne je Klasse auf demselben Abschlussprodukt | Warrior 80, Rogue 75, Mage 64 Eingaben, alle auf `b7dc9559`; Rogue und Mage endeten aus Gründen außerhalb des Produkts vor 80 | erfüllt mit Einschränkung (Mage 64) |
| 4 | keine wiederkehrenden schwerwiegenden Blockaden | keine Kampagne blockiert. Blockaden einzelner Ziele: RETURN-01 einmal (Auftrag unerfüllbar), Kompass (Variante des behobenen N2-06), zwei verfallene Zahlungskarten in einer Kampagne (Ziele aufgegeben) | weitgehend erfüllt; zwei wiederkehrende Familien (Bergungsbindung, Kartenverfall) bleiben |
| 5 | keine produktbedingten Kampagnenabbrüche | 0 auf N8 (zwei Tode als Spielausgang, Enden durch Anbieter, Budgetanteil und Runner). Auf N7 einer (SURR-01), in N8 behoben | erfüllt |
| 6 | keine relevanten geschützten Fehlbuchungen in der abschließenden Stichprobe | Langkampagnen 0; alle N8-Läufe 3 kleine Besitzfehler (Fisch doppelt, Tablett als Gegenstand, zweites Brot), kein Gold falsch bewegt. Nicht gebucht, obwohl erzählt: 5 Gold Lohn (WAGE-01), 8 und 1 Gold (verfallene Karten) | erfüllt für Geld und Langkampagnen; Nichtbuchungen erzählter Zahlungen offen |
| 7 | alle messbaren technischen Speicher- und Revisionsprüfungen bestanden | Release 4647/4647, Batch 0 nicht angenommen, Modern 0 offen, ST isoliert 72/72, Revisionsprobe 3059/3059 | erfüllt |
| 8 | harmlose Dubletten und Erzählfehler tolerierbar | NPC-Wiederverwendung 97,5 %, Dubletten Klasse 3 ohne Buchungsfolge | erfüllt |

**Ergebnis §10.2:** Sechs Kriterien sind erfüllt, Kriterium 3 mit Einschränkung (Mage 64 Eingaben), Kriterium 4 weitgehend. Die 85 % allein tragen das Urteil nicht: entscheidend ist, dass in keiner N8-Kampagne das Produkt den Lauf beendete, kein Gold falsch bewegt wurde und alle Speicher- und Revisionsprüfungen bestanden sind. **N8 ist nach diesen Kriterien für einen persönlichen Entwicklungsspieltest geeignet, mit den in Abschnitt 13 genannten bekannten Fehlern.** Das ist eine Einschätzung, keine Freigabe; die Entscheidung liegt beim Nutzer.

**§10.3 Langfristige Produktqualität (unverändert aus §13.10.2)**

| Ziel | N8 | erreicht |
|---|---|---|
| ≥ 95 % unmittelbarer Erfolg | 89,2 % (Langkampagnen 90,7 %) | nein |
| ≥ 99 % Wiederherstellung | 57,5 % | nein |
| keine wiederkehrenden längeren Blockaden | zwei Familien offen | nein |
| keine geschützten Fehlbuchungen | 3 kleine Besitzfehler | nein |
| ≥ 90 % NPC-Wiederverwendung | 97,5 % | ja |
| vollständige technische Integrität | alle Prüfungen bestanden | ja |

**Ergebnis §10.3:** nicht erreicht. N8 ist kein Kandidat für eine Produkt- oder Beta-Abnahme.

## 13. Offene Probleme und Nutzerentscheidungen

### Nutzerentscheidungen (nicht ohne Entscheidung zu ändern)

1. **COND-01 / FIN-UNV – bedingte Formulierungen im Handel.** „if you've it“, „if the walker wants a bed“, „ten if you eat less“ machen ein klares Geschäft unverbindlich. Auf N8 viermal (P3-W-43001-N8 #22, P3-R-43002-N8-T1 #61, P3-M-43003-N8-T1 #48, P3-M-43003-N8-T3 #21), davor N6-R-42010-T1 #41/#42 und N2-W-42001-T1 #36. Folge: je eine Zusatzeingabe, einmal 5 Gold mehr bezahlt, nie eine Fehlbuchung. Die Lösung ändert den eingefrorenen Finanzleser (N9 B, ENT-425). Ein Vorschlag mit Rot/Grün liegt bei (`auswertung/proposals/COND-01/`). **Frage:** Darf der Finanzleser für diesen Fall geändert werden?
2. **GIVE-DESK – Übergabe des Auftragsgegenstands am Schalter.** „*i hand it over*“ wird zum Geschenk an den Schreiber; danach ist die Abgabe „not in his hands“ und der Auftrag praktisch unerfüllbar (P3-R-43002 #23/#24, P3-M-43003 #32 auf N7; früher M3-R-32061-T1 #12). Varianten: (A) die Übergabe an den Schreiber am Schalter ist die Abgabe; (B) die Engine bucht sie nicht als Geschenk und nennt den Weg zur Abgabe; (C) die Abgabe zählt auch einen Gegenstand, den der Schreiber von ihm erhalten hat. **Frage:** A, B oder C?
3. **Kampfbalance auf niedrigen Stufen.** Fünf Tode in Phase 2 und 3 (Mage dreimal, Rogue und Warrior je einmal), alle auf Stufe 2–4, meist gegen Gruppen; einer produktbedingt (SURR-01, behoben), die übrigen Spielausgänge mit angebotener Flucht. **Frage:** Sollen Gruppen auf niedrigen Stufen deutlicher gewarnt, schwächer oder seltener sein, oder bleibt es beim Risiko des Spielers?
4. **Schleichen und Überfall.** Wann ein gelungenes Schleichen einen Überfall ergibt (N2-R-42002 #14/#48), ist eine Grundregel.
5. **Stückwaren.** Der Extraktor liest „qty 1 zum Stückpreis“ als Vorrat 1 („rope by the fathom“, N1-T-41004 #7). Variante: qty 1 ohne verknüpftes Objekt ist ein Stückpreis ohne Vorratsgrenze.
6. **Listenpreis gewöhnlicher F-Ausrüstung** ersetzt den erzählten Preis (Beil 6 → 80). Bleibt diese Engine-Preisbindung neben D2?
7. **Anzahlungen auf Bestellungen** (D3, M2-F-31019) und **gekaufte Bergungsgegenstände** (D4: bindet ein Rückkauf beim Hehler über Besitz?).
8. **HUD-Grundregeln aus D6:** HUD-Nebenaktion plus getippter Angriff automatisch kombinieren? Gesten bei einer HUD-Kapitulation („I drop my knife“) als Rollenspiel? Einladung und Angriff in einer Nachricht (N2-M-42003 #51)?

### Produktfehler für eine nächste Runde (ohne neue Grundregel behebbar)

| ID | Befund | Wirkung | Herkunft |
|---|---|---|---|
| RETURN-01 | gesehene, nicht bekämpfte Anwesende fehlen nach Rückzug und Rückkehr (living.js `witnessedOccupants` braucht `left.standing`, arrival.js schreibt es nicht) | Auftrag unerfüllbar | P3-R-43002-N8-T1 #37–#41 |
| N2-06-Variante | aufgehobener Auftragsgegenstand nicht gebunden (Firewall `pc_inventory`; `foundInTake` verlangt `for_quest`, der Bericht trug `anchor`; `namesThing` verlangt das Wort im Namen) | Auftrag nicht abgebbar | P3-R-43002-N8-T1 #49 |
| WAGE-01 | Lohn neben einem Verkauf desselben Gebers als „schon gebucht“ verworfen (`coinRefusal` vergleicht die Beträge nicht) | 5 Gold verloren | P3-R-43002-N8-T3 #51 |
| OFFER-PAID | `offer.accept` ohne „schon bezahlt“-Prüfung, Ausgabe „CANNOT BUY null“ | falsche Ablehnung, Zustand richtig | P3-R-43002-N8-T1 #59 |
| Kartenverfall | Zahlungs- und Quittungskarten verfallen, wenn er mit Worten statt über die Karte bestätigt; Quittungskarte ohne Betrag | 1 und 8 Gold nicht gebucht, Ziele aufgegeben | P3-W-43001-N8 #22–#24, #43–#46 |
| HUD-Annäherung beim Kampfbeginn | „Näher gehen → Heavy Slash“ beim ersten Kampfzug: Schritt fällt weg, falscher Grund (`approachInstead` ohne `state.encounter`) | eine Zusatzeingabe | P3-W-43001-N8 #79 |
| Kampfmeldung | „no movement was declared“, obwohl ENGAGED angezeigt wird | Verwirrung | P3-R-43002-N8-T3 #20, #42 |
| Ortsdrift | bekannte Orte als neue Orte, Zimmer und Höfe als Orte | Ortskontinuität 11/20 | mehrere Läufe |
| combat_truth | falsche „killed none“-Korrekturen | ohne Buchungsfolge | P3-M-43003-N8-T1 #51, P3-R-43002-N8-T3 #30 |
| Erzähler | durchgesickertes Modelldenken bei `finish=length` (~17 000 Zeichen) | Lesbarkeit | P3-M-43003-N8 #10 |

### Beobachtungen ohne Handlungsbedarf
- Testspieler: Werte aus anderen Spielen (`DEX`, `mag`), Blickgrenze durch wiederholtes Wählen ohne Senden.
- Anbieter: 429 `concurrency_limit_exceeded` beendete drei Läufe (Transportwiederholung seit 07:05 UTC ergänzt).

## 14. Antworten auf die 14 Fragen des Auftrags

1. **Wie genau bildet das Profil die Person ab?** Stil und Ablauf sehr nahe (Sternchen 0,99, Kleinschreibung 1,00, eine Handlung je Eingabe, Ritual Gilde → Brett → Auftrag). Nicht getroffen: Länge (16 statt 9 Wörter) und Bedienung (35 % statt 60 % der Eingaben mit HUD, 17 % statt 80 % davon ohne Worte). Kein Metawissen in 1378 Eingaben. Einzelheiten: Abschnitt 3 und [Testspielerprofil](AVERETH_NUTZERTEST_SPIELERPROFIL.md).
2. **Unterschiede zum alten Spieler?** Der alte Spieler schrieb 139 statt 75 Zeichen, 1,3 statt 1,1 Handlungen, keine Sternchen, viel Rede in Anführungszeichen, wenig HUD, und fragte und erkundete viel mehr. In derselben Gildenlage gelangen ihm 5 von 11 Eingaben sofort, dem Profil 11 von 12; im Handel waren beide ähnlich (13/16 gegen 12/13). Abschnitt 4.
3. **Welche alten Fehler löste auch der neue Spieler aus?** Gildengebühr nicht gelesen (HANDEL-10; neu als Planerwiderspruch N2-W-42001 #5/#8 → REG-01), Bergungsfund nicht gebunden (QUEST-15-Familie: N1-G-41004-T1 #9 → N2-06, Variante P3-R-43002-N8-T1 #49), Bindungsmeldungen ohne Ausweg (UI-29 → D6, HUD-18/19), bedingte Formulierungen im Handel (FIN-UNV/COND-01, wiederkehrend), verfallende Zahlungskarten, Ortsdrift (Rest von ENT-423) und falsche Tötungskorrekturen. Nicht mehr aufgetreten: Preiswächter derselben Ware (PRICE-03, mit D2 gegenstandslos), Jagdzählung und Kampfeinstieg mit Annäherung in der alten Form.
4. **Welche Probleme entstanden vor allem durch komplexes LLM-Spiel?** Mehrere Handlungen in einem Absatz (eine Art je Nachricht, CLAR-01), `#assign` mitten im Absatz, Bestellungen als Frage (N2-10), ein Schleichangriff in langer Prosa (N2-09), Jagd in einem erzählten Weiler (N2-08): die letzten drei kamen nur beim alten Spieler vor, wurden aber behoben, weil auch der Mensch so spielen kann. Typisch für den neuen Testspieler sind dagegen Werte aus anderen Spielen (`DEX`) und die Blickgrenze (Auswahl ohne Senden). Viele Klasse-2-Befunde (Extraktor, Erzähler, Planer) treten unabhängig vom Spieler auf.
5. **Metawissen?** Keines: 0 Fälle in 1378 bewerteten Eingaben. Der Spielerprompt enthielt nur Sichtbares, eigene Erlebnisse und das abstrahierte Profil; geprüft von `player_profile.test.js`.
6. **Wirkung von D1–D6?** D1 und D4 lösten die zwei häufigsten Blockaden des Mechanik-Naturtests (Gebühr, Bergung außerhalb des Suchgebiets); D2 machte den Preiswächter überflüssig ohne Mehrabbuchung; D3 bucht klare Geschäfte direkt, bedingte bleiben eine Schwäche; D5 hielt die NPC-Wiederverwendung bei 97–100 % ohne neue Architektur; D6 ersetzt interne Bindungsmeldungen durch erklärte Ablehnungen mit Ausweg. Abschnitt 5.
7. **Welche Schutzregeln entfielen, mit welcher Folge?** „PRICE STANDS“ und die Preisreparaturen, die englischen Lesarten der Gebührenzusage, die Planerregel „Frage ist keine Zustimmung“, die Suchgebiets- und REACH-Pflicht der Bergung, die strenge HUD-Bindung und die vorsorgliche Rückkehrablehnung. Keine entfernte Regel führte zu einer geschützten Fehlbuchung. Abschnitt 6.
8. **Welche weiteren Verbesserungen wurden übernommen?** 33 Produkteinträge (N1–N8) und vier Runner-Korrekturen, jede mit Rot/Grün am natürlichen Original; COND-01 nicht übernommen. Abschnitt 6 und [Änderungsindex](AVERETH_NUTZERTEST_AENDERUNGSINDEX.md).
9. **Handel, Gilde, Bergung, Kampf, Reise, Kontinuität?** Gilde stabil; Handel ohne falsche Geldbewegung, aber mit Verlusten durch bedingte Worte, verfallene Karten und WAGE-01; Bergung nach D4 mit zwei Lücken (Bindung beim Aufheben, GIVE-DESK); Kampf regelgerecht, mit RETURN-01, einer falschen HUD-Annäherung und einer Balancefrage auf niedrigen Stufen; Reise zuverlässig (72 von 96 am Ziel, Rest Szenenschritte), meist getippt; Personen fast immer wiedererkannt, Orte nicht. Abschnitt 7.
10. **HUD-Nutzung im Vergleich zur Person?** Die Person nutzte das HUD in 60 % der Eingaben, meist ohne Worte, und reiste fast nur über Knöpfe; der Testspieler in 35 %, meist mit Worten, Reisen fast immer getippt. Wo der Testspieler nur das HUD bediente, gelangen 20 von 22 Eingaben. Abschnitt 8.
11. **Spielbarkeit der Langkampagnen auf dem Endstand?** Alle drei spielbar mit Reibung (91,9 / 93,9 / 85,9 % sofort), keine vom Produkt beendet, Gold je genau einmal gebucht; in der zweiten Hälfte etwas mehr Reibung (86,7 % gegen 93,9 %). Abschnitt 11.
12. **Sind die Kriterien des Entwicklungsspieltests erfüllt?** Sechs von acht erfüllt, Kriterium 3 mit Einschränkung (Mage 64 Eingaben), Kriterium 4 weitgehend. N8 ist nach §10.2 für einen persönlichen Entwicklungsspieltest geeignet, mit bekannten Fehlern; §10.3 (Produktqualität) ist nicht erreicht. Abschnitt 12.
13. **Offene Probleme und Nutzerentscheidungen?** Entscheidungen: COND-01 (Finanzleser), GIVE-DESK (A/B/C), Kampfbalance, Schleichen/Überfall, Stückwaren, F-Listenpreis, Anzahlungen und gekaufte Bergungsgegenstände, HUD-Grundregeln. Produktfehler: RETURN-01, N2-06-Variante, WAGE-01, OFFER-PAID, Kartenverfall, HUD-Annäherung beim Kampfbeginn, Ortsdrift. Abschnitt 13.
14. **Welcher Commit wird empfohlen?** N8 `b7dc955981df9ede03a1774e5bde36ca20a7c2e7` auf `experiment/287-architecture-simplification` als Endstand dieses Experiments. Abschnitt 15.

## 15. Empfohlener Endcommit

**N8 `b7dc955981df9ede03a1774e5bde36ca20a7c2e7`** („Nutzertest N8: Kapitulation mit Gold – seine Worte über die Sternchen hinweg, Angebotsworte sind ein Angebot“), Branch `experiment/287-architecture-simplification`, Remote geprüft.

Begründung:
- einziger Stand, auf dem alle drei Langkampagnen gespielt und alle technischen Prüfungen ausgeführt wurden (Abschnitt 9);
- enthält D1–D6 und alle 33 übernommenen Korrekturen; der Produktcode von N8 ist eingefroren seit 06:39 UTC, alle Phase-3-Läufe auf N8 liefen auf genau diesem Stand;
- N7 `d676a605` ist wegen SURR-01 (Tod nach abgelehnter Kapitulation mit Gold) nicht zu empfehlen.

Nicht enthalten und bewusst offen: COND-01 (Nutzerentscheidung), alle Befunde nach dem Einfrieren (Abschnitt 13). Keine reguläre Engineversion, keine Versionsanhebung, keine Übernahme in einen regulären Stand, keine automatische Freigabe. A0 `851f6278` bleibt der reguläre Stand; ob und wie N8 persönlich gespielt wird, entscheidet der Nutzer.

## 16. Archiv

[`testrun_10b/openrouter-20261211-nutzertest/`](../testrun_10b/openrouter-20261211-nutzertest/README.md) mit SHA-256-Manifest (`MANIFEST.sha256`):
- `kampagnen/phase1_nutzerprofil`, `phase1_vergleichsspieler`, `phase2`, `phase3`: jeder Lauf mit Chat, Completion-Log (Anfragen und Antworten), Spielerentscheidungen, Zuständen (`run.json`, `evaluation.json`), HUD-Wegen, Bildschirmen, Digest und Runner-Protokoll.
- `kampagnen/abgebrochen`: alle abgebrochenen und Teilläufe mit `ABBRUCH.md` (Grund), auch die drei N7-Läufe der Phase 3.
- `auswertung/`: alle Bewertungen (`*.eval.json`), Rubrik und Bewerterauftrag, Laborregister `REGISTER_N2.md`, Kennzahlen (`KENNZAHLEN_NUTZERTEST.md`), Profiltreue, Revisionsprobe N8, ST-Smoke- und Release-Protokoll N8 (`st_smoke_N8/`), Vorschlag COND-01 (`proposals/`), Experimentregister.
- `experimente/probes/`: Gegenproben mit Anfragen und Ergebnissen.
- `messung/`: Ledger, Budget, Halte, Transport, Anfrage- und Antwortkörper abgeschlossener Läufe und Proben, Protokolle.
- `profil/`: Profilanalyse der persönlichen Usertests (Bericht, Kennzahlen, Few-Shot-Kandidaten, Skripte, Annotationen).
- `werkzeuge/`: Labor-Werkzeuge, Leitfäden und Laufpläne.

Kein Schlüssel, keine E-Mail-Adresse und keine persönlichen SillyTavern-Daten; die Archivskripte brechen bei schlüsselähnlichen Werten und E-Mail-Adressen ab.

## 17. GPT-Gegenreview und nachfolgende Nutzerentscheidungen E1–E6 (11.12.2026)

**Eigenständiger Gegenreview, kein Ersatz des Claude-Originalberichts.** Prüfgrundlage main `117fc83b`, Experiment N8 `b7dc955981df9ede03a1774e5bde36ca20a7c2e7`, K18 `be606453`, A0 unverändert `851f6278`. Geprüft: Remote-HEADs, Commitvergleich (17 Commits, 109 Dateien, davon 27 Produktdateien), wesentliche Abschnitte der vier Berichte, ausgewählte tatsächliche Implementierungen (u. a. recovery, anchors, objectives, native_pay, finance_evidence, Spielerprofil und dessen Wissensgrenzentest), alle neun N8-Bewertungsdateien, ausgewählte Originalverläufe und Revisionsprotokoll. Keine eigene dynamische Suite, keine Provideranfragen; keine Vollprüfung aller 33 Einzelkorrekturen, 258 Replayabweichungen, Archivprüfsummen oder Rohabrechnung. Die Prüfzahlen sind daher teilweise berichtete, nicht unabhängig neu ausgeführte Nachweise.

### 17.1 Befund und Abnahmewiderspruch

- N8: 338/379 = 89,2 % unmittelbar erfolgreich; längste drei Läufe 185/204 = 90,7 % (W 80, R 75, M 64 Eingaben). Wiederherstellung alt 23/40, tatsächlich wiederholt 4/8, in diesen drei Läufen 2/6. NPC-Wiederverwendung 115/118, Ortsidentität bei Rückkehr nur 11/20.
- Das Nutzerprofil ist gegenüber dem alten Spieler ein Fortschritt, aber kein hinreichend treues Abbild der HUD-Ära: Median 16 statt 9 Wörter, Bedienzüge 35 statt 60 %, wortlose Bedienung 17 statt 80 %. Mensch: 36/40 Ortswechsel per Reiseknopf; N8: 71/96 Wege Text, 24 gemischt, 1 ausschließlich HUD. Unterschiedliche Nenner und Bedientypen beachten. Vergleich alter/neuer Spieler auf N1 nur 27 legitime Eingaben des alten Spielers, keine isolierte kausale Produktverbesserung ableitbar. Kein konkretes Avereth-Metawissen nachgewiesen; keine Garantie seiner Abwesenheit. DEX/MAG-Versuche und Blickgrenzen sind weitere Profil-/Runnerprobleme.
- D1/D2/D6 grundsätzlich gelungen; D3/D4/D5 mit Restproblemen. D4 lockert die Fundortbindung tatsächlich. `fullTiers()` entfernt REACH bei Vorhandensein eines RECOVER-Ziels; prüfen, dass nur redundante Fundortbedingungen gewöhnlicher Bergungsaufträge betroffen sind, nicht etwa unabhängige Ziele künftiger Mischaufträge. Keine neue Geografie.
- Technisch laut Protokoll Release 4647/4647, Smoke 72/72, Revision 3059/3059, 129 nicht messbar, Batch 258 Abweichungen angenommen und 0 offen, Modern 0 offen. Kein Anlass zu einer neuen Speicherarchitektur.
- **Abnahme nach D7:** 85-%-Ziel erfüllt, Wiederherstellung gemessen, Langkampagnen mit Einschränkung (Mage 64); kein als produktbedingt klassifizierter N8-Laufabbruch. Aber wiederkehrende schwere Zielblockaden sind NICHT ausreichend beseitigt, insbesondere der zusätzliche Rogue-Lauf mit 66 Eingaben und zwei blockierten Aufträgen. Fehlender Lohn ist ein relevanter Finanzfehler, auch wenn keine falsche Abbuchung stattfand; drei Besitzfehler sind getrennt zu bewerten. Toleranz harmloser Dubletten bedeutet nicht Toleranz verschwundener Gegner oder verlorenen Questfortschritts.
- **GPT-Urteil:** GO für N8 als Entwicklungsgrundlage, NO-GO für eine uneingeschränkte persönliche Abnahme nach den vereinbarten Kriterien bis zur gezielten Korrektur und erneuten Prüfung. Keine allgemeine Architekturüberarbeitung, kein Produktmerge, keine Installationsfreigabe. Die langfristigen Ziele bleiben unerreicht. Das abweichende Claude-Urteil in §12 bleibt als Original unverändert.

### 17.2 Priorisierte Korrekturgrundlage

| GPT-ID | Befund | Original / Konsequenz |
|---|---|---|
| GPT-NU-01 | Spielerprofil v4 | Zielentscheidung von Bedienwahl trennen; passende sichtbare HUD-Aktion, insbesondere Reise, bevorzugt tatsächlich anklicken und absenden. Freitext wenn keine passende Aktion oder Rollenspiel gewünscht. Keine erzwungene Quote, kein Einbau versteckten Wissens. Mehr Prompttext allein hat bislang nicht genügt. Testbedingte Blickgrenzen untersuchen; Profiltreue getrennt vom Produkt messen. |
| GPT-NU-02 | RETURN-01 | P3-R-43002-N8-T1 #37–41: Bossgegnerin erzählt anwesend, mechanisch keine anwesenden Gegner; Angriff #40 nicht möglich. Ursache living/arrival nachprüfen, etablierte lebende Identität erhalten. |
| GPT-NU-03 | N2-06-Variante | P3-R-43002-N8-T1 #49: tatsächlich aufgehobener Kompass nicht gebunden; Firewall-Ausnahme erwartet for_quest, Bericht meldet anchor. Eindeutige Referenz statt weiterer Orts-/Namensheuristik, Schutz von Besitz und Suchhindernissen bewahren. |
| GPT-NU-04 | GIVE-DESK | P3-R-43002 (N7) #23–24: Linse an zuständige Schreiberin übergeben, als Geschenk gebucht, anschließend nicht mehr im Besitz. E2 A unten. |
| GPT-NU-05 | WAGE-01 | P3-R-43002-N8-T3 #51–52: 5 Gold Lohn und 2 Gold Verkauf erzählt, nur 2 gebucht; erneutes Einstecken erfolglos. Doppelbuchungsschutz nach Transaktion unterscheiden, keine pauschale Sperre desselben Gebers. |
| GPT-NU-06 | Kartenverfall | P3-W-43001-N8 #22–24 und #43–46: klare Zahlung bzw. Empfang nicht gebucht, anschließende Kartenbestätigung verfallen. native_pay bindet Karte an s.turn. Empfehlung: Karte solange zugrunde liegendes Angebot aktuell und erfüllbar ist; bei Bestätigung Empfänger, Ort, Betrag, Besitz, Guthaben, Angebotsstatus und bereits erfolgte Buchung revalidieren. Keine pauschale Lockerung der Spielerhoheit. |

Weitere gezielte Restfehler: OFFER-PAID (CANNOT BUY null), HUD-Annäherung beim ersten Kampfzug, irreführende Kampfmeldung, relevante Ortsdrift. Kleine Besitzdubletten und Narrator-Arbeitsnotizen nach praktischer Bedeutung priorisieren; nicht jeder seltene Sonderfall erfordert einen neuen Validator.

Der archivierte COND-01-Vorschlag ergänzt in CONDITIONAL_IF lediglich agree/say yes/aye. Er deckt die ganze Fehlerfamilie nicht ab. Der Nutzer hat eine gezielte Vereinfachung des Finanzlesers inzwischen ausdrücklich freigegeben (E1 C); eine technische SHA-Sperre ist nicht selbst das Designziel.

### 17.3 Nutzerentscheidungen nach diesem Gegenreview (verbindliche Planungsgrundlage, noch nicht implementiert)

Die folgenden lokalen E-Kennungen bezeichnen die Entscheidungen zu diesem Nutzertest, nicht ältere gleichnamige Fachplankennungen. Nutzerwortlaut der Ergänzung: „Die Stückwaren sind wieder so ein spezieller fall wo ich nicht weiß wo ich den nutzen würde.“

| Entscheidung | Nutzerwahl | Festlegung / Grenzen |
|---|---|---|
| E1 Finanzleser | C | Finanzleser für gezielte Vereinfachungen freigeben. Echte offene Bedingungen von bereits erfüllten Bedingungen und bloßen sprachlichen Wendungen unterscheiden; D3 (direkte klare Geschäfte, Karte bei echter Unklarheit) umsetzen. Keine Pflicht, den alten SHA oder eine Phrasensammlung zu erhalten. Schutz vor ungewollten Abbuchungen und Doppelbuchungen bleibt. |
| E2 Questabgabe | A | Eindeutige Übergabe des zugehörigen aktiven Questgegenstands an den zuständigen Gildenschreiber als Abgabe behandeln, sofern nicht ausdrücklich anders beabsichtigt. Normale mechanische Abgabe-/Auszahlungsprüfung und Einmaligkeit bleiben. |
| E3 Kampfbalance | A | Bisherige Schwierigkeit beibehalten; keine Absenkung der Gegnerstärke oder neue Balanceüberarbeitung allein aufgrund dieser LLM-Läufe. Tatsächliche Kampf-/Fluchtfehler bleiben korrigierbar. |
| E4 Stückwaren | B | Gewöhnliche Stückwaren ohne ausdrückliche Mengenbeschränkung als ausreichend verfügbar behandeln. Einzelstücke und ausdrücklich begrenzter Vorrat bleiben begrenzt. Wegen geringer praktischer Relevanz kein eigenes Warenwirtschaftssystem und keine umfangreiche Sonderfallentwicklung; nur kleine allgemeine Vereinfachung, sonst zurückstellen. |
| E5 Ausrüstungspreise | B | Listenpreis als Orientierung, nicht zwingende Ersetzung eines glaubwürdigen konkreten Händlerpreises. D2 und Schutz des akzeptierten Preises gelten; keine allgemeine Ökonomie-Neubalance. |
| E6 Questgegenstände kaufen | B | Tatsächlicher zugehöriger Questgegenstand darf auch rechtmäßig gekauft/zurückgekauft werden. Nicht irgendein ähnlich benannter Gegenstand; eindeutige Questidentität, tatsächlicher Besitz, einmalige Abgabe/Auszahlung bleiben. |

Die zuletzt erwähnten weiteren Grundregeln (Schleichen/Überfall, Anzahlungen, zusätzliche HUD-Kombinationen) werden zunächst zurückgestellt. D1–D7 und sonstige unveränderte Entscheidungen gelten weiter. Keine neue Produktimplementierung durch diesen Eintrag.

**Nächster Schritt:** ausdrücklich beauftragter unabhängiger GPT-Work-Gegenreview des N8-Runs auf Originalen und Produktcode einschließlich kritischer Prüfung dieses GPT-Reviews. Danach zusammenhängender gezielter Korrekturplan, Registerzuordnung und Spielerprofil v4, anschließend auf einem eingefrorenen Endstand drei freie nutzerorientierte Langkampagnen je eine pro Klasse. Neue Providerkosten bedürfen gesonderter Freigabe. E1–E6 hier als Entscheidungsquelle gesichert; kanonische Registerzuordnung und generierte Ansichten beim nächsten gebündelten Dokumentations-/Fachplanauftrag nachziehen. Kein neuer Fachplan oder Produktcommit in diesem reinen Berichts-Nachtrag.

**Nachtrag (11.12.2026):** Auf Grundlage dieses Abschnitts beauftragte der Nutzer die gezielte Abschlusskorrektur N9 (RETURN-01, HUD-Annäherung, Ortswiederverwendung, Pause der Bergungsaufträge). Die E-Entscheidungen stehen als ENT-435–440 im Register; implementiert ist davon nur E3 (keine Balanceänderung), die übrigen sind bewusst zurückgestellt. Siehe [Abschlusskorrektur N9](AVERETH_N9_ABSCHLUSSKORREKTUR.md).
