# Avereth – Nutzertest: kumulativer Änderungsindex

Stand: 11. Dezember 2026 (Phase 3 abgeschlossen; Abschlusskandidat N8 `b7dc9559`). Alle Änderungen dieses Auftrags liegen auf `experiment/287-architecture-simplification`. Es gibt keine reguläre Engineversion und keine Produktübernahme. Startcommit K18 `be606453` (Produktstand K17 `3eb7dc23`), Vergleichsreferenz A0 `851f6278`. Entscheidungen: [D1–D7](AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md). Läufe, Gegenproben und Kosten je Lauf: [Experimentregister](../testrun_10b/openrouter-20261211-nutzertest/auswertung/EXPERIMENTE.md). Arbeitsgrundlage ist das Laborregister `eval/REGISTER_N2.md` mit den Notizen zu D1–D3, D4 und D6.

**Abschlusskandidat.** N7 `d676a605` war als Abschlusskandidat eingefroren. Phase 3 auf N7 fand SURR-01: P3-W-43001 starb in Zug 25 nach drei abgelehnten Kapitulationen mit Gold. Die beiden anderen N7-Läufe hielt das Labor an, und alle drei sind als Teilläufe archiviert (`kampagnen/abgebrochen`). Neuer Abschlusskandidat ist **N8 = N7 + SURR-01** (Commit `b7dc9559`, 11.12. 06:39 UTC). Phase 3 lief danach auf dem eingefrorenen N8: neun Läufe, davon drei Langkampagnen (Warrior P3-W-43001-N8, Rogue P3-R-43002-N8-T3, Mage P3-M-43003-N8-T1). Läufe und Kennzahlen stehen im Experimentregister. Befunde auf N8 wurden nicht mehr geändert (Abschnitt „Nach dem Einfrieren beobachtet, nicht geändert“ am Ende).

**Kandidatenkette:**
- N8 `b7dc9559` = N7 `d676a605` + SURR-01.
- N7 = N6 `adb2d3ca` + BOARD-03-Nachtrag, SHOWN-01, HUD-20.
- N6 = N5 `4f58f7d3` + RCPT-01, HUD-19, FORD-01, BOARD-03.
- N5 = N4 `2dc1cfc3` + DESK-03, ADDR-01, BOARD-02, HUD-18.
- N4 = N3R `a96fc6b6` + KIND-01, CMD-01, COVER-01, BACK-01.
- N3R = N3 `a8fe547c` + Runner HUD-17.
- N3 = `cf466265` (Profil user_v3) + REG-01, CLAR-01, DUN-01, YEAR-01, HUD-15, HUD-16, TAKE-01, DESK-02.
- `cf466265` = N2H `c8b496b4` + Profil user_v3.
- N2H = N2 `65d26460` + Runner HUD-14.
- N2 = N1 `a4f346c6` + N2-01 bis N2-10.
- N1 = D3 `694ec6fc` + D3-Nachtrag + Testspieler user_v1.
- D3 baut auf `7d7046c7` (Merge D4 `74c12d66`) auf, das auf `315f6773` (Merge D6 `f28ad574`), das auf `f15fd527` (D1/D2), das auf K18 `be606453`.

**Summe am Endstand `b7dc9559` (N8) gegen `be606453`** (`git diff --stat`):
- Insgesamt 109 Dateien, +4600/−316. Bis N7 `d676a605` waren es 106 Dateien, +4485/−313.
- N8 gegen N7: 4 Dateien, +115/−3 (`action_input.js` +19/−3, `v4/surrender.js` +34, `tests/replay/nutzertest_ford_toll.test.js` +62 neu, Fixture `tests/replay/fixtures/nutzertest/P3-W-43001.json.gz` neu).
- **Produktcode:** 27 Dateien unter `src/`, +1044/−153, davon `src/v4` 21 Dateien, +796/−121. Neu ist nur `src/v4/recovery.js` (D4). Die Summe der Einzelcommits ergibt +1059/−168 (bis N7 +1006/−165, N8 +53/−3), weil spätere Commits einige Zeilen erneut geändert haben.
- **`content/`:** 0 Änderungen. Kein Promptdelta, keine Inhaltsdatei.
- **Runner und Testspieler** (`tools/st_live`, kein Produktpfad): 6 Dateien, +442/−14:
  - `players.mjs` 77/12, `driver.mjs` 20/1, `hud.mjs` 7/1;
  - Profile `user_v1.json` 59, `user_v2.json` 132, `user_v3.json` 147.
- **Replaywerkzeug** (`tools/replay`): 2 Dateien, +9/−3 (`mechanical_invariants.mjs` 6/1 für D4, `naturtest.mjs` 3/2 für DUN-01: `replayTurn` nimmt `extracted`).
- **Tests:** 54 Testdateien, +2682/−75. 32 sind neu (23 `tests/replay/nutzertest_*`, 5 `tests/v4`, 4 `tests/live_runner`), 22 angepasst.
- **Fixtures:** 18 natürliche Reproduktionsfixtures (15 unter `tests/replay/fixtures/nutzertest/`, 3 unter `mechnt/` für D6).
- Mit Fixtures und Replayreferenzen umfasst `tests/` 74 Dateien, +3105/−146.
- **Batch-Replay (`accepted.json`):** +187/−17; Fälle 231 → 258 (27 neu, 6 geändert). Je Commit benannt: N1 24 Fälle, N2 3, N3 5, N4 1, zusammen 33 = 27 + 6. N8 änderte die Datei nicht.
- **Modern-Replay (`modern_accepted.json`):** +236/−54; Fälle 22 → 25 (17 geändert). N8 änderte die Datei nicht.
  - Neu sind rowan-244#76, s-232#118 und oriole-251#74.
  - Geändert sind quill-244#86 sowie 16 Fälle, bei denen sich nur der Fingerabdruck änderte (13 durch N2-09, 3 durch DUN-01).
- **Nicht geändert:** kein Spielstandformat, keine Migration. Reisezeiten 15/60 und die Einheitswährung Gold sind unverändert. Der Finanzleser `finance_evidence.js` ist einmal durch D3 (ENT-430) geändert und danach wieder eingefroren (N9 B, SHA im Wächtertest auf D3-Stand). Deshalb wurde COND-01 nicht übernommen.

**Annahme jedes Produktcommits:**
- Der neue Test ist auf der Basis rot und auf dem Kandidaten grün; die Schutzfälle sind auf beiden grün.
- Batch-Replay: 0 nicht angenommen. Jede Abweichung ist einzeln am Antworttext geprüft und mit Ursache in `accepted.json` eingetragen.
- Modern-Replay: 0 offen.
- `test:core`, `test:ui`, `test:replay` und `test:tools` sind grün.

Dokumentierte Zahlen je Commit (wo ein Commit keine nennt: nicht ermittelt):

| Commit | Prüfzahlen |
|---|---|
| D6 `f28ad574` | core 3905/3905, ui 287/287; Batch 2235 Fälle, 231 abweichend, alle angenommen; Modern 298/0; Rot/Grün Basis 9 rot und 4 Wächter grün, Kandidat 13/13 |
| D1/D2 `f15fd527` | nicht ermittelt |
| D4 `74c12d66` | core 3910/3910, replay 336/336, keine Replayabweichung gegen `be606453` |
| D3 `694ec6fc` | nicht ermittelt (laut D1–D3-Notizen Originaltests vor D3 rot) |
| N1 `a4f346c6` | Batch 24 offene Fälle angenommen, Modern 3 |
| N2 `65d26460` | Batch 3 Fälle angenommen, Modern 14 Einträge; sonst nicht ermittelt |
| N3 `a8fe547c` | Batch 2235 Fälle, 257 abweichend, alle angenommen; Modern 298/0 |
| N4 `2dc1cfc3`, N5 `4f58f7d3` | Batch 2235 Fälle, 0 offen; Modern 298, 0 offen |
| N6 `adb2d3ca` | nicht ermittelt |
| N7 `d676a605` | core 3935/0, ui 287/0, tools 274/0, replay 413/0; Batch 2235 Fälle, 258 abweichend, alle akzeptiert; Modern 298/0 offen |
| N8 `b7dc9559` | core 3935/0, ui 287/0, tools 274/0, replay 417/0; Batch 2235 Fälle, 258 abweichend, 258 angenommen, 0 nicht angenommen (Referenz `b7e4dc9a`); Modern 298, 0 offen; ST isoliert OK 72/72; Rot/Grün SURR-01: auf N7 Tests 1 und 2 rot, Schutzfälle 3 und 4 grün, auf N8 4/4; `npm run test:release` 496 Testdateien, 4647/4647, 0 Fehler, 325,6 s; Revisionsprobe (`eval/REVISIONSPROBE_N8.md`) 42 Läufe, 3059/3059, 0 Fehler, 129 nicht messbar, Kalibrierung 12/12 |

**Kosten:** Einem Eintrag zurechenbar sind nur Gegenproben mit echten Modellaufrufen (Ledger, Gruppe x). Rot/Grün- und Korpusprüfungen laufen auf aufgezeichneten Antworten; ihre Kosten sind nicht gesondert ermittelt („–“).

## Commits und Zahlen

| Kandidat | Commit (UTC) | Einträge | `src` (Dateien, +/−) | Tests (+/−) | Fixtures | `accepted` / `modern_accepted` |
|---|---|---|---|---|---|---|
| – | `f28ad574` 10.12. 23:53, Merge `315f6773` | D6 | 2, +169/−25 (`action_input.js` 146/20, `v4/runtime.js` 23/5) | `nutzertest_d6_hud` 142 neu; `mechnt_hud` 3/3, `e8_growth` 7/4 | mechnt M3-W-32063, M4-E-31008, M4-G-31015-T1 | – |
| – | `f15fd527` 23:54 | D1, D2 | 8, +120/−54 (`v4/commands.js` 75/1, `v4/native_pay.js` 21/2, `v4/world.js` 13/45 u. a.) | `d1_registration` 155, `d2_prices` 68 neu; 8 angepasst | – | – |
| – | `74c12d66` 23:58, Merge `7d7046c7` | D4 | 8, +183/−15 (`v4/recovery.js` 97 neu) | `d4_recovery` 252 neu; 4 `r281_*` angepasst | – | – |
| – | `694ec6fc` 11.12. 00:12 | D3 | 7, +151/−12 (`v4/finance_evidence.js` 84/1) | `d3_trade` 213 neu; `fix142_finance` 4/1, `golden_v12` 5/3 | – | – |
| N1 | `a4f346c6` 00:40 | D3-Nachtrag, user_v1 | 2, +24/−6 | `player_profile` 73 neu; `naturtest_finance` 33/8, `d3_trade` 16 | – | +130/−12 (D1-card 13, D3-price 9, D2-price 1, D3-lot 1) / +34/−4 (quill-244#86, rowan-244#76, s-232#118) |
| N2 | `65d26460` 02:00 | N2-01 bis N2-10 | 9, +146/−18 | 12 Dateien, +568/−11 | N1-G-41001-T1, N1-G-41004-T1, N1-GX-41001-T2, N1-T-41004, N1-TX-41004-T1 | +21/−2 (D4-desk b17-mage #201/#205/#209) / +193/−41 (N2-09 13 Fingerabdrücke, oriole-251#74) |
| N2H | `c8b496b4` 02:10 | HUD-14 | 0 | `hud14_select` 60 | – | – |
| – | `cf466265` 02:21 | PROFIL-v3 | 0 | `player_profile` 16/5 | – | – |
| N3 | `a8fe547c` 03:20 | REG-01 bis DESK-02 | 6, +77/−8 | 9 Dateien, +379/−3 | N2-W-42001, N2-W-42001-T1, N2-R-42002, N2-M-42003 | +32/−6 (N3-YEAR-01 1, N3-DESK-02 4) / 9/9 (aa-234#43, flint-243#44, slate-242#44) |
| N3R | `a96fc6b6` 03:32 | HUD-17 | 0 | `hud17_clear_input` 68 | – | – |
| N4 | `2dc1cfc3` 03:53 | KIND-01, CMD-01, COVER-01, BACK-01 | 5, +37/−13 | 4 neu (+150), `patch5` 21/4 | N3-M-42007, N3-W-42004 | +9/−2 (b18-warrior#392 N4-BACK-01) / – |
| N5 | `4f58f7d3` 04:21 | DESK-03, ADDR-01, BOARD-02, HUD-18 | 4, +38/−7 | `nutzertest_desk_here` 93, `nutzertest_conflict_words` 38, `mechnt_board` 2/1 | N4-R-42008 | – |
| N6 | `adb2d3ca` 05:08 | RCPT-01, HUD-19, FORD-01, BOARD-03 | 3, +30/−5 | `nutzertest_mill_road` 89 | N4-M-42009 | – |
| N7 | `d676a605` 06:18 | BOARD-03-Nachtrag, SHOWN-01, HUD-20 | 2, +31/−2 | `nutzertest_board_expired` 30, `nutzertest_cobbler` 69 | N6-R-42008 | – |
| N8 | `b7dc9559` 06:39 | SURR-01 | 2, +53/−3 (`action_input.js` 19/3, `v4/surrender.js` 34) | `nutzertest_ford_toll` 62 neu | P3-W-43001 | – |
| N9 | `62ab7868` (`8a34bd0b`–`670d8bfb`) | N9-01 RETURN-01, N9-02 HUD-Annäherung, N9-03 Ortswiederverwendung, N9-04 Bergung pausiert | 6, +52/−9 (`v4/guild.js` 26, `v4/place_book.js` 17, `combat.js` 7, `v4/arrival.js` 6, `v4/living.js` 3, `content/rules.json` 2) | 4 neu (`nutzertest_n9_return`, `nutzertest_n9_approach`, `nutzertest_n9_places`, `n9_recover_paused`); 14 Bergungstestdateien nur Inhaltsschalter (`offeringRecover`); HUD-Matrix-Werkzeug | P3-R-43002-N8-T1, P3-W-43001-N8 | +117/−2 (N9-01-RETURN 19) / +132/−4 (martin-251#16, heron-250#115, sage-248 ×5) |
| N10 | `ad27c757` (`7d692727`, `fe8ee839`) | N10-01 Jagdsuche ohne Probe, N10-02 Initiative, N10-03 PER-Skalierung | 16 (`v4/commands.js`, `v4/pulse.js`, `v4/quarry.js`, `context.js`, `display.js`, `ui/model/turn_changes.js`, `derived.js`, `skills.js`, `skill_composer.js`, `commands.js`, `engine.js`, `combat.js` Kommentar, `content/rules.json`, `content/rules_text.json`, `content/classes.json`, `schemas/classes.schema.json`) | 2 neu (`n10_hunt_search` 7, `n10_per` 10); 13 angepasst (`ADAPTED N10-0x`); HUD-Matrix-Werkzeug | Nutzertest 27 (N9, Wolfsjagd) | +2 Schnelllauffälle (N10-02-INIT); voller Batch/Modern nicht gelaufen |
| N10.1 | `d257bf64` | Suche ohne Würfel, PER-Probe nur für Verborgenes (ENT-446) | 10, +93/−79 (`v4/commands.js`, `v4/pulse.js`, `v4/quarry.js`, `v4/recovery.js`, `v4/camp.js`, `v4/world.js`, `state.js`, `context.js`, `display.js`, `ui/model/turn_changes.js`) | 1 neu (`n10_1_search` 5); 9 angepasst (`ADAPTED N10.1`) | Nutzerentscheidung N10.1 | keine; Replays mit gewöhnlichen Suchen zeigen künftig „no roll“ (nicht gelaufen) |

Zeilen je Eintrag sind nicht getrennt erfasst. Die Tabelle nennt die Zeilen je Commit; die Produkttabelle nennt die Dateien je Eintrag, soweit das Register sie benennt.

## Produkt

| ID | Commit | Dateien | Kurz | Anlass (natürlich) | Entscheidung |
|---|---|---|---|---|---|
| D6 | `f28ad574` / `315f6773` | `action_input.js`, `v4/runtime.js` | ein echter Widerspruch zwischen HUD und Text wird mit Auswahl, Widerspruch und Korrekturweg abgelehnt; Planerrauschen (leere Zusatzfelder, offener Kapitulationsadressat, leerer Plan mit vollständiger Bindung) blockiert nicht | M3-W-32063 Zug 17 und #150, M4-E-31008 Zug 17, M4-G-31015-T1 Zug 15/16 (Mechanik-Naturtest) | übernommen (ENT-433) |
| D1 | `f15fd527` | `v4/commands.js`, `v4/native_pay.js`, `v4/agency.js`, `v4/planner.js` u. a. | eine klare Zustimmung zur bekannten Gildengebühr meldet an (`feeConsent`); alles andere am Schalter wird zur Registrierungskarte | M4-G-31027 #6, M4-E-31025-T1 #5, M4-A-31029 #7 | übernommen (ENT-428) |
| D2 | `f15fd527` | u. a. `v4/world.js` | Händler dürfen Angebot und Preis ändern; geschützt ist der angenommene Kauf; „PRICE STANDS“, PRICE-01, PRICE-02 und HAN-05 entfernt | ENT-376/383, PRICE-01/02/03 | übernommen (ENT-429) |
| D4 | `74c12d66` / `7d7046c7` | `v4/anchors.js`, `v4/recovery.js` (neu), `v4/world.js`, `v4/objectives.js`, `v4/guild.js`, `v4/turn.js`, `v4/unlisted.js`, `panes.js` | Bergung: der Gegenstand zählt, nicht der Ort; REACH fällt aus dem vollen Ziel; Fund anderswo bindet die reservierte Identität | M4-G-31012 #7–#9, M3-R-32061-T1, M3-R-32061; QUEST-15 | übernommen (ENT-431) |
| D3 | `694ec6fc` | `v4/finance_evidence.js`, `v4/world.js`, `v4/commands.js`, `v4/native_pay.js`, `v4/turn.js`, `v4/trade.js`, `v4/domain.js` | ein gemeldeter Preis gilt durch die eigenen Worte (`reportedPrice`); Verkaufskarte für die ganze Partie; klare Zahlung ist Zustimmung (`plainPay`); TAKE einer angebotenen Ware ergibt „NOT TAKEN“ und eine Kaufkarte | M3-W-32063 #28/#31, M3-M-32059-T1 #73–#77, M4-G-31027 #16 | übernommen (ENT-430) |
| D3-Nachtrag | `a4f346c6` | `v4/commands.js`, `v4/world.js` | klare Zahlung genau in Höhe der offenen Zeilen kauft sie (`exactPicks`, mit Mengenprüfung); eigens bepreiste Verkäufe bleiben getrennte Karten | Replay K14-R #68, b18-rogue #196; Gegenfall P34-02 (Core-Lauf) | übernommen |
| N2-01 | `65d26460` | `v4/commands.js` (`deskWay`), `v4/runtime.js` | ein Schreibtischschritt in der Siedlung der Halle bucht vorher den Weg zur Halle | N1-G-41001-T1 #13 | übernommen |
| N2-02 | `65d26460` | `v4/trade.js`, `v4/planner.js` | wiederholte Angebotszeilen zählen als weitere Lose | N1-T-41003 #8 | übernommen |
| N2-03 | `65d26460` | `action_composer.js` | der Reichweitenhinweis unterscheidet „nur der Schritt“ von „Schritt und Angriff zusammen“ | N1-B-41003 #15, N1-G-41004-T1 #13 | übernommen |
| N2-06 | `65d26460` | `v4/world.js`, Firewall-Kontext | sein eigener TAKE eines Dings hier zählt als Zugriff auf den Auftragsgegenstand darin | N1-G-41004-T1 #9 | übernommen |
| N2-07 | `65d26460` | `v4/world.js` | „PRICE CONFIRMED“ nur für feste Zeilen | N1-T-41004 #10 | übernommen |
| N2-08 | `65d26460` | `v4/population.js` | eine Siedlung ohne eigenes Umland liegt im Gebiet um sie (Lebensraum) | N1-GX-41001-T2 #7–#14 | übernommen |
| N2-09 | `65d26460` | Planer-Story-Prompt (Regelwerk ≥ 2) | Regel „Attacks … handled elsewhere“ präzisiert: ein Angriff, den er jetzt macht, ist ein Befehl | N1-TX-41004-T1 #18, M3-R-32061 #37 | übernommen |
| N2-10 | `65d26460` | `v4/trade.js`, `v4/planner.js`, `v4/agency.js`, `v4/commands.js` | eine Bestellung als Frage ergibt eine Karte für genau diese Zeilen zum gespeicherten Preis | N1-TX-41004-T1 #6 | übernommen |
| REG-01 | `a8fe547c` | `v4/catalog.js` | bei offener Registrierungskarte zahlen seine eigenen klaren Zahlworte die Gebühr | N2-W-42001 #5/#8 | übernommen |
| CLAR-01 | `a8fe547c` | `v4/planner.js` | die Ablehnung zweier Hauptaktionen nennt beide | N2-W-42001 #27 | übernommen |
| DUN-01 | `a8fe547c` | `v4/movement.js` (nur Extraktorzeile) | Ankunft an Tor, Hof oder Wächtern des Zugangs ist Ankunft, kein Halt | N2-M-42003 #32–#54 | übernommen |
| YEAR-01 | `a8fe547c` | `v4/guild.js` | ein Jagdauftrag auf Erwachsene darf die Art im Titel nicht jung nennen | N2-M-42003 #68–#73 | übernommen |
| HUD-15 | `a8fe547c` | `action_input.js`, `v4/commands.js` | ein leises go zu einem Fleck dieser Szene neben „Näher gehen“ ist dieser Schritt | N2-R-42002 #35/#36 | übernommen |
| HUD-16 | `a8fe547c` | `action_input.js` | ein vom Plan leer gelassenes Feld widerspricht der Auswahl nicht | N2-R-42002 #28 | übernommen |
| TAKE-01 | `a8fe547c` | `v4/commands.js` | was er in derselben Nachricht kauft, wird nicht zusätzlich genommen | N2-M-42003 #27/#28 | übernommen |
| DESK-02 | `a8fe547c` | `v4/commands.js` | nach seinem Weg in die Stadt geht ein Schreibtischschritt weiter zur Halle | N2-W-42001-T1 #67 | übernommen |
| KIND-01 | `2dc1cfc3` | `v4/combat_truth.js` | die Todesprüfung erkennt die Art am Kopfwort der Aliasse des Ankers | N2-M-42003 #57 | übernommen |
| CMD-01 | `2dc1cfc3` | nicht im Register benannt (Commit: `commands.js`, `display.js`) | „#passives accept“ meldet „NOTHING BOOKED“ und nennt den Weg | N2-W-42001-T1 #27 | übernommen |
| COVER-01 | `2dc1cfc3` | `combat.js` | volle Deckung: die Ablehnung nennt den Ausweg | N3-M-42007 #13–#15 | übernommen |
| BACK-01 | `2dc1cfc3` | `v4/world.js` | weniger Tiere als kürzlich zurückgelassen sind welche von ihnen | N3-W-42004 Zug 23–29 | übernommen |
| DESK-03 | `4f58f7d3` | `v4/agency.js`, `v4/catalog.js`, `v4/commands.js` | „I'm here to …“ in der Stadt der Halle ist der Schritt jetzt; ein Szenenschritt ist kein Weg; `board.read` ist ein Schreibtischschritt | N4-R-42008 #26/#30/#31 | übernommen |
| ADDR-01 | `4f58f7d3` | `v4/agency.js` | ein Name am Satzanfang mit Satzzeichen ist eine Anrede | N4-R-42008 #30 | übernommen |
| BOARD-02 | `4f58f7d3` | `action_input.js` | Aushang vom Vortag: die Ablehnung nennt das heutige Brett | N4-R-42008 #32 | übernommen |
| HUD-18 | `4f58f7d3` | `action_input.js` | spiegelt der Plan bei conflict nur die Auswahl, zeigt „Dein Text“ seine Worte | N3-W-42004 #17/#18 | übernommen |
| RCPT-01 | `adb2d3ca` | `v4/world.js` | klar erzählte Geldworte im selben Absatz wie `said` gehören zu dieser Übergabe | N4-M-42009 #56–#58 | übernommen |
| HUD-19 | `adb2d3ca` | `action_input.js` | „Dein Text“ zeigt den ersten abweichenden Planschritt | N4-M-42009 #71 | übernommen |
| FORD-01 | `adb2d3ca` | `v4/commands.js` | Vorbeikommen an einem Hindernis am Standort ist der Weg selbst | N4-M-42009 #43–#48 | übernommen |
| BOARD-03 | `adb2d3ca` | `action_input.js` | veralteter „Annehmen“-Knopf nennt den bekannten Grund | N4-M-42009 #40 | übernommen |
| BOARD-03-Nachtrag | `d676a605` | `action_input.js` | abgelaufener Aushang nennt Grund und heutiges Brett | N6-R-42008 #59 | übernommen |
| SHOWN-01 | `d676a605` | `v4/trade.js` | eine Warenzeile ohne Objekt kauft das in derselben Antwort gezeigte Ding | N6-R-42008 #56–#58 | übernommen |
| HUD-20 | `d676a605` | `action_input.js` | „Zurückweichen“ mit Worten über das einzige Wesen ist der gewählte Schritt | N6-R-42008 #27 | übernommen |
| SURR-01 | `b7dc9559` | `action_input.js`, `v4/surrender.js` | Kapitulation mit Gold: Zitat über Sternchen hinweg, Angebotsworte sind ein Angebot, Gründe auf Deutsch mit Ausweg | P3-W-43001 #22–#25 (Phase 3 auf N7) | übernommen in N8 |
| COND-01 | – | (`v4/finance_evidence.js`) | „if you say yes“ als sein eigenes Ja | N6-R-42010-T1 #41/#42 | **nicht übernommen** (N9 B, Finanzleser eingefroren) |

## Labor und Runner (kein Produktpfad)

| ID | Commit | Inhalt |
|---|---|---|
| user_v1 | `a4f346c6` | Testspieler mit Profil `user_v1.json` (59), aus den persönlichen Usertests abgeleitet, Wissensgrenze geprüft; `players.mjs` 73/12; `tests/live_runner/player_profile.test.js` 73. Der alte Spieler (Leitfäden GX/TX) bleibt ohne Profil. |
| N2-04 (HUD-13) | `65d26460` | `hud.mjs` liest die Bodenliste („✎ Take“, Schlüssel `draft:<Worte>`), `driver.mjs` sendet den Entwurf; `tests/live_runner/hud13_ground.test.js` 87. Anlass: N1-B-41003 #10. |
| N2-05 (user_v2) | `65d26460` | `user_v2.json` (132): 4–10 Wörter, Bedienelemente „meist“ gedrückt; Bedienhinweis mit zweitem JSON-Beispiel in `players.mjs`. Anlass: Profiltreue Phase 1 (`eval/fidelity_N1.json`: Median 72,5 Zeichen, Bedienanteil etwa 0,25). |
| HUD-14 | `c8b496b4` | `driver.mjs` +10: ein Auswahlwert ohne Listeneintrag ist ein Blick mit den Werten, nichts wird gesendet; `tests/live_runner/hud14_select.test.js` 60 (rot ohne Änderung). Anlass: Laufende N2-W-42001 Zug 39. Produktcode gleich N2. |
| PROFIL-v3 | `cf466265` | `user_v3.json` (147): 3–8 Wörter, Bedienung meist ohne Worte, drei wortlose Bedienbeispiele, maxChars 160; `player_profile.test.js` 16/5. Welle A (v2) und Welle B/Phase 3 (v3) werden getrennt berichtet. |
| HUD-17 | `a96fc6b6` | `driver.mjs` +6: ein Blick ohne Worte leert ein gefülltes Eingabefeld; `tests/live_runner/hud17_clear_input.test.js` 68 (rot ohne Änderung); alle 206 Runner-Tests grün. Anlass: Laufende N3-R-42005 Zug 30. |

## Nicht übernommen / verworfene Varianten

| ID / Bereich | Variante | Grund |
|---|---|---|
| **COND-01** | `CONDITIONAL_IF` in `finance_evidence.js`: eine Bedingung, die nur sein eigenes Ja ist („if you say yes/aye“, „if you agree“), ist mit seiner Zustimmung erfüllt. Replay #41→#42 rot auf N6 und grün mit dem Entwurf; Schutz („if the appraiser says yes“, „if the hides are dry“, „if you can bring the claws“) bleibt offen; Batch und Modern unverändert | **Nicht übernommen.** Im vollen Prüflauf war der Schutztest „N9 B: the finance reader is frozen“ rot. Der Finanzleser ist eingefroren; D3 (ENT-430) hat ihn einmal geöffnet, und jede weitere Änderung braucht eine eigene Entscheidung. Der Fall gehört zur offenen Regelfrage FIN-UNV. Entwurf, Test und Fixture liegen unter `eval/proposals/COND-01/` (`finance_evidence.diff`, `nutzertest_glassmere.test.js`, `N6-R-42010-T1.json.gz`). Frage an den Nutzer. Folge im Lauf: nicht blockierend, #43 ging durch (39 Gold genau einmal). |
| D3 `reportedPrice` | erste Fassung: Preis in der ganzen Antwort gesucht | 10 Kernfehler (Geld im Beutel, Rede anderer, Zahlen zu anderen Waren); gesucht wird jetzt nur in den von `said` wiedergegebenen Stellen |
| D3 Verkaufskarte | erste Fassung zog eigens bepreiste Verkaufsschritte in die Partie | Replay b18-rogue #196: die Klauen (15 Gold) wären in der Partie der Platten (138) verloren gegangen; korrigiert, mit Schutztest |
| D3 `exactPicks` | Direktkauf ohne Mengenprüfung | Gegenfall P34-02 im Core-Lauf (eine Suppe statt der genannten zwei); Mengenprüfung ergänzt |
| D3 | Anzahlungen auf Bestellungen (M2-F-31019 t11–t13) | nicht in D3: neuer Mechanismus, Frage an den Nutzer |
| D4 | A: Suchgebiet weiten (Nachbarorte, Hütten) | verworfen: wäre ein Nähe- und Mikrogeografiesystem |
| D4 | B: Auftrag ohne Ort, nur Abgabe zählt | verworfen: ohne gebundene Identität Kopien und Doppelabgaben, eine Erwähnung wäre schon ein Fund |
| D4 | erste Fassung des Zweigs in `unlisted.js` | `arch4_unlisted.test.js:221` rot (Anker ohne Vertrag); im Code auf Gegenstände aktiver Verträge beschränkt |
| D6 | V1: nur Texte verbessern | verworfen: Fehlalarme blockieren weiter |
| D6 | V2: Auswahl gewinnt immer | verworfen: die Engine entschiede selbst (widerspricht D6) |
| D6 | V3: Nebenaktion und getippten Angriff automatisch kombinieren | nicht umgesetzt: neue Grundregel, Frage an den Nutzer |
| N2-01 | (a) Planerprompt schärfen; (c) Abgabe ortsunabhängig | (a) unzuverlässig; (c) widerspricht der Gildenregel |
| N2-06 | (a) Extraktor soll „in“ melden; (b) Wortregeln für Behälter | (a) unzuverlässig (fehlte im Original); (b) Heuristik |
| N2-09 | (a) Regel streichen; (b) Wortheuristik für Angriffe; erster Wortlaut v1 | (a) #-Befehle verlören ihren Hinweis; (b) Heuristik; v1 machte einen vorbereiteten Zauber einmal von drei zum Angriff, ersetzt durch v2 |
| N2-10 | (a) Frageform als Zustimmung buchen; (b) „count out“ als Zahlung lesen | (a) zu weit; (b) Wortliste |
| REG-01 | (a) pay-Zusammenfassung in `content/commands.json` ändern; (c) Engine bucht jede Zahlungsabsicht bei offener Karte | (a) wirkt auf alle Regelwerke und Prompts; (c) Wortleser |
| DUN-01 | (a) Engine liest Tornamen im Haltgrund; (c) Schema nimmt Ortszeilen mit fremdem kind | (a) Wortabgleich; (c) Folgeschaden, nicht nötig |
| YEAR-01 | erste, breitere Fassung: jedes Jungtierwort im Titel | brach `tests/v4/user09_10_daily.test.js` („Cull the Reedsnake Brood“); verengt |
| DESK-02 | erste Fassung: jeder eigene Weg vor dem Schreibtischschritt | brach den Phase-1-Schutzfall „deskWay … after his own go“; verengt auf den Weg zur Stadt selbst |
| KIND-01 | erste Fassung: `monsters.json` kinds um „skeleton“ ergänzt | brach drei Auftragstests (namesKind); auf die Todesprüfung beschränkt |
| RCPT-01 | erster Entwurf ohne Bedingung „Satzteil übergibt selbst Geld“ | fiel in `tests/v4/fix143_finance` Q1/Q2 durch |
| Stückwaren | qty 1 ohne verknüpftes Objekt als Stückpreis ohne Vorratsgrenze | nicht umgesetzt: Grundregel des Handels (ENT-360), Frage an den Nutzer |
| Todeskorrektur „killed none“ | Lockerung in `combat_truth.js` | nicht geändert: schwächte den Schutz gegen erfundene Kills (D5: nur bei Spielproblemen) |

## Beobachtet, nicht geändert

| Fall | Klasse | Befund | Stand |
|---|---|---|---|
| N1-G-41004 #8 | 2 | Weg zum Stadttor als Szene in der Gildenhalle, nächster Zug glich aus | Einzelfall, beobachten |
| N1-T-41003 t6 | 1 | ungefragter Chip „NOT A BINDING OFFER“; „two doors along“ mit 30 min gebucht | klein |
| N1-B-41001 #11 | 1 | Tierangriff zählt nur mit erkennbarem Akteur; 1 Eingabe verloren | konservativ gewollt |
| N1-B-41001 #3, #12, #19/#20 | 2 | Gildenhalle doppelt (+15 min); nur Schritt geplant; Ankunft als Halt 0 min | beobachten |
| N1-H-41003 #14, #15 | 1 / 2 | falscher Ablehnungsgrund „named no binding total“ (Nichtbuchung richtig); Paket als ein Heildienst | klein |
| N1-T-41004 #12 | 1 | Kauf legt neues Objekt an, das gezeigte bleibt beim Schmied (Geld und Ware richtig) | später verwandt: SHOWN-01 (anderer Pfad) |
| N1-TX-41004-T1 t14, t17 | Design / 3 | „one kind of action per message“; Steinbruch unter den Eberhainen | unverändert |
| N1-GX-41001-T2 t7, t13 | Design | zweite +60 in den Weiler (Reiseregel 15/60); #assign mitten in der Nachricht ignoriert | unverändert |
| N2-R-42002 #12 | 2 | Planer meldete selbst „conflict“ | nicht geändert |
| N2-R-42002 #71, N3-M-42006 #6 | 1 | Erzählerausgabe bei finish=length als Wortsalat ungefiltert | Schutz läge im Host-Streaming, nur live prüfbar |
| N2-R-42002 #67 ff. | 1 | HUD „Here:“ zeigt eine Spur der Gegend | Anzeige |
| N2-R-42002 #14/#48, N3-R-42005 #18–#20 | 2 | gelungenes Schleichen ohne Überfall (Extraktor bucht „aware“) | Grundregel, Frage an den Nutzer |
| N2-R-42002 #79 | 2 | Auftragstasche als DROP gebucht, RECOVER fiel auf offen zurück | bis Laufende unbemerkt |
| N2-M-42003 #13/#23, N2-R-42002 #60/#63 | 2 | neue nahe Orte auf Reichsebene mit +60 | wiederkehrend, beobachten |
| N2-M-42003 #39 | 1 | Rast „just a few minutes“ zweimal zurückgefragt | wäre eine Planerzeile mit Gegenprobe; nicht umgesetzt |
| N2-M-42003 #51 | Regelfrage | Einladung und Angriff (eine Art je Nachricht) | unverändert |
| N2-W-42001-T1 #36/#37 | Regelfrage FIN-UNV | „if you can stand up at the table“ machte das Abendessen unverbindlich, Kauf für 5 Gold abgelehnt | Frage an den Nutzer (mit COND-01) |
| N2-W-42001-T1 #53, #75–#77 | 1 / 2 | Bad und Abendessen verwechselt; Mendle-Umweg | beobachten |
| N3-R-42005 #21 | 2 | Bindungs-ID der Auswahl falsch abgeschrieben, #22 wiederhergestellt | einmalig |
| N3-M-42006 #8, #17/#29, #24, #34, #36 | 2 / 1 / 3 | Schafweide auf Reichsebene; Bodenliste „✎ Take“ für Dinge des Ortes; Bitte nie geschlossen; Panel vor Stufenaufstieg; sichtbares Modell-Denken (1 von 751 Erzählerantworten) | geringe Wirkung |
| N3-W-42004 #40 | 2 | 4 Gold für Loft und Abendessen trotz Tauschangebot (ungeschützte Fehlbuchung) | einmalig |
| N3-W-42004 #71, #75 | 1 / gering | skillHint las „aiming past its guard“ als Guard; Holztäfelchen trotz Korrektur | einmalig |
| N3-M-42007 #4–#6, #14 | 2 | Registrierungskarte verfiel durch Messschritt des Erzählers; „he could see it proper now“ trotz voller Deckung | #7 gelöst |
| N3-R-42005-T1 | 1 | nach dem Tod noch Kampfknöpfe | Anzeige |
| Tode N3-M-42006 #37, N3-R-42005-T1 #24 | Balance | Gruppen mehrerer schnellerer Gegner; Novizenbrett mit Gruppenjagden Stufe 4–7 | Frage an den Nutzer (nicht Teil von D1–D7) |
| N4-R-42008 #25, N4-M-42009 #15/#18, #20, #52, #76/#77 | 2 | Schreiber in die Stadt verlegt; Heilerhütte unter dem Mühlhof; Heilung ohne HP; Nehmen weggelassen; Schankraum als neuer Stadtort | beobachten |
| N6-R-42008 #53/#54 | 2 | Kupferpreis des Erzählers, zwei Eingaben verloren | beobachten |
| N6-R-42010-T1 t15, t28, t77; N6-R-42010 t17 | 1 | falsche Todeskorrektur „killed none“ ohne mechanische Folge | nicht geändert (s. o.) |
| N6-R-42010-T1 t55–t58, t70 | 1/2 | Phantomware nach Verkauf; „CANNOT SELL — the material house is not here“ nach Ortsdrift | einmalig, beobachten |
| N6-R-42010-T1 t41–t49, t62–t68 | 2 | Ortsdrift ohne Schritt, Buchung am wirklichen Ort | Kanonentwurf: Ortsangabe im Erzählerprompt |
| P3-R-43002 #25, #29–#32 (N7) | 1/2 | Suchabsprache mit einem Konkurrenten als Gruppenangebot an eine neue Person geplant; drei Eingaben verloren | beobachten |
| P3-M-43003 #19 (N7) | 1 | „aye adder small jar please“ still verworfen (`npc_actor`): `agency.js` nahm „small“ aus der Beschreibung der Händlerin als Namenswort; #20 zahlte 5 Gold einmal | nicht blockierend, beobachten |
| P3-W-43001 #21 (N7) | 2 | „Last chance to walk“ und „Sixty gold and you walk“ nur erzählt; seine Zustimmung lief als Flucht (15 %) | beobachten |
| GIVE-DESK: P3-R-43002 #23/#24, P3-M-43003 #32 (N7) | 1 | Vertragsgegenstand am Schalter als Geschenk an den Schreiber gebucht, Abgabe „not in his hands“; Blockade | offene Nutzerentscheidung, nicht in N8 (siehe unten) |
| Phase 3 auf N8 | 1/2 | RETURN-01, N2-06-Variante, OFFER-PAID, WAGE-01, COND-01-Wiederkehr, verfallene Zahlungs- und Quittungskarten, HUD-Annäherung beim Kampfbeginn, Ortsdrift, falsche Todeskorrekturen, Tode als Spielausgang | offen, siehe „Nach dem Einfrieren beobachtet, nicht geändert“ |
| SURR-01, Umfeld | Balance | Wucht der Kämpfe gegen Gruppen für Stufe 2 | Frage an den Nutzer |

## Entfernte oder vereinfachte Regeln

Grundlage ist das D1–D7-Dokument, ergänzt um Regeln, die das Register als ersetzt nennt.

| Alte Regel | Neu | Wodurch |
|---|---|---|
| ENT-376 (S13-B) „PRICE STANDS“ (`.282 K6 S13`) | ersetzt | D2 |
| ENT-383, Teil „keine willkürliche Neubepreisung“ | geändert (Persönlichkeitsteil bleibt) | D2 |
| PRICE-01 `listsMore`, PRICE-02 `closest`, Hinweis HAN-05 | entfernt | D2 |
| HANDEL-11 (PRICE-03) | gegenstandslos | D2 |
| N9 B / ENT-425, Finanzleser eingefroren | geändert durch `reportedPrice`, `plainPay`, `feeConsent`; neuer SHA-Stand, danach wieder eingefroren | D1/D3 |
| KR2-02 `agreesToAmount`, P1-HAN-02 `feeStated`, `payArgument will` | ersetzt nur im Planerpfad der Gildengebühr | D1 |
| Planerregel „information question, not registration consent“; Agency verwirft `guild.register` als Frage | ersetzt (Registrierungskarte) | D1 |
| HANDEL-10 | umgesetzt | D1 |
| Bergung: `inScope` bei Story-Funden, Pflicht-REACH des Fundorts | ersetzt für gewöhnliche Bergungsaufträge | D4 |
| QUEST-15 | umgesetzt | D4 |
| ENT-119 (O3-B) | überholt für gewöhnliche Bergung | D4 |
| HUD-Abgleich: jedes Zusatzfeld, exakter Kapitulationsadressat, leerer Plan mit Bindung („Auswahlbindung fehlt“), interne Kurztexte als Rückmeldung | vereinfacht (leere Felder sind Rauschen; offener Adressat gleich; leerer Plan mit voller Bindung ist die Auswahl; erklärte Meldung, interner Text als `code`) | D6 |
| UI-29 | umgesetzt | D6 |
| §13.10.2 als Voraussetzung jeder Spieltestfreigabe | geändert: langfristiges Produktziel; eigene Kriterien für den persönlichen Entwicklungsspieltest | D7 |
| Patch 5 „group_unclear“ (Rückkehr zu zurückgelassenen Tieren abgelehnt) | ersetzt: weniger Tiere sind welche von ihnen | BACK-01 (D5) |
| Planerregel „Attacks, sneaking and # commands are handled elsewhere“ | präzisiert für Regelwerk ≥ 2 | N2-09 |
| Vokabular „A PAYMENT CARD … is paid only by "#pay <id>"“ | Ausnahme bei offener Registrierungskarte | REG-01 |

Nicht berührt: ENT-360, ENT-417, ENT-418–424, ENT-426, Fold- und Speicherregeln, Kampf- und Reiseregeln.

---

# Einträge im Einzelnen

Für jeden Eintrag: Original, Ursache, Bedeutung für den persönlichen Spieler, Varianten, Lösung, Rot/Grün, natürliche Gegenprobe (`candidate_changes` der Bewertungen), Kosten, Commit, Restrisiko. Phase 3 steht getrennt nach den drei N7-Läufen (P3-W-43001, P3-R-43002, P3-M-43003; dort ist alles außer SURR-01 enthalten) und den neun N8-Läufen; Quelle sind die `candidate_changes` aller zwölf P3-Bewertungen. „Nicht ausgelöst“ heißt: keine Lage im Lauf. Das ist kein Wirkungsbeleg; andere Bretter und Lagen belegen keine Wirkung.

## Welle 0 – Nutzerentscheidungen D1–D6 (vor Phase 1)

### D6 HUD und Freitext (ENT-433)
- **Original und Ursache:** M3-W-32063 Zug 17 und M4-E-31008 Zug 17: echter Widerspruch, aber nur interne Meldung. M4-G-31015-T1 Zug 15 und M3-W-32063 #150: Fehlalarm aus Planerrauschen. Archivzählung (61 Läufe): 8 HUD-Ablehnungen, davon 2 Fehlalarme und 3 echte Widersprüche mit rein technischer Meldung.
- **Bedeutung:** Der Spieler bekam Meldungen wie „Unbekannte Felder in der Auswahlbindung“ ohne Ausweg, bei Fehlalarmen auch ohne eigenen Fehler.
- **Varianten:** V1, V2 verworfen; V3 nicht umgesetzt; V4 übernommen (siehe oben).
- **Rot/Grün:** `tests/replay/nutzertest_d6_hud.test.js`, 13 Fälle. Auf der Basis 9 rot und 4 Wächter grün, auf dem Kandidaten 13/13.
- **Natürliche Gegenprobe:**
  - Phase 1: 44 Eingaben mit HUD-Schritt und Text, kein Fehlalarm; N1-G-41004 #11 leerer Plan mit voller Bindung, die Auswahl allein ausgeführt.
  - Phase 2: 8 echte Widersprüche richtig abgelehnt, 0 Fehlbuchungen, 5 falsche Ablehnungen.
  - Lücken in der Erklärung führten zu HUD-18 und HUD-19.
  - Phase 3 auf N7: P3-W-43001 #23 echter Widerspruch (HUD „Kapitulieren · ohne Gegenleistung“, Gold im Text) richtig abgelehnt, mit Planschritt, seinen Worten und drei Lösungen. Keine falsche HUD-Ablehnung in den drei Läufen.
  - Phase 3 auf N8: zwei echte Widersprüche richtig gemeldet und gelöst (P3-R-43002-N8-T1 #29 → #30, P3-R-43002-N8-T3 #45 → #47). Ein Fehlalarm aus Planerrauschen: P3-M-43003-N8-T3 #10, der Planer meldete conflict für Rollenspielworte neben dem HUD-Angriff (Klasse 2); gelöst #11 mit „Text ist nur Rollenspiel“. 0 Fehlbuchungen. Die beiden anderen falschen Ablehnungen mit HUD (P3-W-43001-N8 #79, P3-R-43002-N8-T3 #20) waren keine D6-Meldungen.
- **Kosten:** –. **Commit:** `f28ad574`, Merge `315f6773`.
- **Restrisiko:** Eine Kampfhandlung, die als `other` geplant ist, fällt weiter durch. Die Kapitulation mit fallengelassener Waffe bleibt eine (erklärte) Ablehnung. Die mehrzeiligen Meldungen wurden nicht im Browser geprüft.

### D1 Gildenregistrierung (ENT-428)
- **Original und Ursache:** Finanzleser lasen die Zusage nicht (M4-G-31027 #6, M4-E-31025-T1 #5); ein Planerschritt fehlte oder wurde als Frage verworfen (M4-A-31029 #7).
- **Bedeutung:** Der gewohnte Ablauf (fragen, Gebühr hören, „*i pay and finish the registration*“) ist der Kernablauf des Nutzers.
- **Lösung:** `feeConsent` bei bekannter Gebühr; sonst Registrierungskarte (`#pay <id>`). Bei falscher Gebühr in der Erzählung öffnet die Engine das Kanonangebot.
- **Rot/Grün:** `tests/v4/d1_registration.test.js` (8 Tests).
- **Natürliche Gegenprobe:** Phase 1: angemeldet in 10 von 11 Läufen. Phase 2: 12 von 12, genau einmal 20 Gold, 0 Fehlbuchungen. Der Fehlschlag N2-W-42001 #5/#8 führte zu REG-01. Phase 3: angemeldet in 12 von 12 Läufen (N7 3/3, N8 9/9), immer über die Registrierungskarte, je genau einmal 20 Gold, 0 Fehlbuchungen. P3-R-43002-N8-T2 #5: Annahme eines Auftrags ohne Mitgliedschaft richtig abgelehnt, mit Karte und Gebühr; #6 gezahlt.
- **Kosten:** –. **Commit:** `f15fd527`.
- **Restrisiko:** Nicht vorgekommen sind eine abweichende Gebühr in der Erzählung und eine vorausgesetzte, nie genannte Gebühr.

### D2 Händlerpreise (ENT-429)
- **Original:** PRICE-01/02/03 (Wortähnlichkeitsreparaturen), ENT-376.
- **Lösung:** Ein neues Angebot ersetzt das alte (`repriced`). Gebucht wird nur, was er annimmt.
- **Rot/Grün:** `tests/v4/d2_prices.test.js`; angepasst sind `r282_k6`, `r282_or282`, `r282_review`, `campaign_current` §6 und `arch5_gegenproben` D.
- **Natürliche Gegenprobe:**
  - Angebot ersetzt und zum angenommenen Preis gekauft: N1-T-41004 #11/#12 (30 Gold), N2-M-42003 #28 (1 Gold), N4-M-42009 #37 (1 Gold).
  - Fehlschlag N3-W-42004 #38–#40: 1 ungeschützte Fehlbuchung (Klasse 2 mit Produktanteil).
  - Phase 3 auf N7: nicht ausgelöst (Kauf P3-M-43003 #20 zum genannten Preis, 5 Gold).
  - Phase 3 auf N8: Angebot ersetzt in P3-W-43001-N8 #23. Der Priester nannte nach dem bedingten Angebot ein festes (1 Gold, `repriced`). Gekauft wurde nicht, weil die Zahlungskarte verfallen war (#24 richtig abgelehnt, #25 aufgegeben; Ursache COND-01, nicht D2). Keine Fehlbuchung.
- **Kosten:** –. **Commit:** `f15fd527`.
- **Restrisiko:** Offene Regelfrage zum Listenpreis gewöhnlicher F-Ausrüstung (Beil 6 → 80).

### D4 Bergungsaufträge (ENT-431)
- **Original und Ursache:** `bindAnchorEvents` verlangte `inScope` und volles Ziel REACH; Funde neben dem Suchgebiet blieben ungebunden; jede weitere Meldung erzeugte eine Kopie (M4-G-31012, M3-R-32061-T1, M3-R-32061).
- **Bedeutung:** Ein glaubwürdig anderswo gefundener Gegenstand zählte nicht.
- **Varianten:** A und B verworfen, C (Nutzerpräzisierung) übernommen.
- **Rot/Grün:** `tests/v4/d4_recovery.test.js`, 5 Tests. Auf `be606453` 4 rot und 1 Schutzfall grün, auf `74c12d66` 5/5. Dazu `tests/replay/nutzertest_d4_take.test.js` (N2-06).
- **Natürliche Gegenprobe:**
  - Phase 1: vier Bergungsaufträge.
  - Phase 2: vier, davon ein Fund anderswo (N3-W-42004 #78/#79).
  - 0 geschützte Fehlbuchungen; 1 ungeschützte (N2-R-42002 #79); 40 Gold nur erzählt (N4-R-42008 #26, führte zu DESK-03).
  - Phase 3 auf N7: zwei Bergungsaufträge. P3-M-43003: Fund anderswo (#29 im Graben am Mühlbach statt am Wegrand), glaubwürdig nach Suche, gebunden, #31 genommen. P3-R-43002: Fund am Ort #19, gebunden. In beiden Läufen wurde der Gegenstand danach am Schalter als Geben an den Schreiber gebucht (P3-R-43002 #23/#24, P3-M-43003 #32): GIVE-DESK, 2 ungeschützte Besitzfehlbuchungen, keine Auszahlung (siehe unten).
  - Phase 3 auf N8: zwei Bergungsaufträge. P3-R-43002-N8-T3: Urkundenkiste am Verlustort gesucht und gefunden (#74), mit Besitz gebunden (#75), einmal abgegeben (#77, 60 Gold), keine Kopie. P3-R-43002-N8-T1 #49: Kompass am Ort aufgehoben, aber nicht gebunden (N2-06-Variante), Auftrag latent nicht abgebbar. Kein Fund anderswo, keine bloße Erwähnung als Fund, keine doppelte Auszahlung. Keine GIVE-DESK-Lage auf N8.
- **Kosten:** –. **Commit:** `74c12d66`, Merge `7d7046c7`.
- **Restrisiko** (D4-Notizen):
  - Gekaufte Gegenstände binden nicht über Besitz.
  - `give` an den Schreiber ist keine Abgabe (in Phase 3 auf N7 zweimal eingetreten: GIVE-DESK).
  - Eine gescheiterte Suche sperrt den Story-Fund desselben Zugs.
  - Der Namensabgleich (Kopfwort plus ein Wort) hat keine Herkunftsprüfung.
  - Verträge vor D4 werden zur Lesezeit über `fullTiers` beurteilt.

### D3 Allgemeiner Handel (ENT-430) und Nachtrag
- **Original:** M3-W-32063 #28/#31, M3-M-32059-T1 #73–#77, M4-G-31027 #16.
- **Lösung:** `reportedPrice`, Verkaufskarte für die Partie, `plainPay`, Empfänger des Planers, Rückfragezeile, TAKE einer angebotenen Ware. Nachtrag `a4f346c6`: `exactPicks` mit Mengenprüfung, getrennte Verkaufskarten.
- **Verworfen:** siehe Tabelle (erste `reportedPrice`-Fassung, erste Verkaufskarte, Direktkauf ohne Mengenprüfung).
- **Rot/Grün:** `tests/v4/d3_trade.test.js` (10 Tests). `tests/replay/naturtest_finance.test.js`: K14-R #68 als Kauf mit Obergrenze, Partie b16-rogue-sale #80 als eine Karte, Hash des Finanzlesers.
- **Korpus (N1):** Batch 24 Fälle (D1-card 13, davon 4 schon früher angenommen; D3-price 9; D2-price 1; D3-lot 1). Modern 3 Fälle.
- **Natürliche Gegenprobe:**
  - Phase 1: 7 Käufe direkt gebucht, je einmal.
  - Phase 2: 16 Handelsbuchungen in 12 Läufen, Betrag bei 15 richtig; 3 ungeschützte Fehlbuchungen; Geld nie doppelt gebucht.
  - Folgekorrekturen: N2-02, N2-10, TAKE-01, RCPT-01.
  - Phase 3 auf N7: P3-M-43003 #20 Salbe 5 Gold einmal; die klare Annahme #19 wurde still verworfen (`npc_actor` über ein Adjektiv der Beschreibung, Klasse 1).
  - Phase 3 auf N8: 7 Käufe und 1 Verkauf gebucht, Betrag jeweils richtig, je einmal (P3-R-43002-N8-T1 #58/#62/#64, P3-R-43002-N8-T3 #41 und Verkauf #51, P3-M-43003-N8-T1 #42/#49, P3-M-43003-N8-T3 #22). Geld nie doppelt gebucht, Kupfer nie als Gold. Nicht gebucht, obwohl klar: COND-01/FIN-UNV in vier Eingaben, WAGE-01 (5 Gold), eine verfallene Quittungskarte (8 Gold). OFFER-PAID zeigte einen gebuchten Kauf als abgelehnt. Alles unter „Nach dem Einfrieren beobachtet“.
- **Kosten:** –. **Commit:** `694ec6fc`, Nachtrag `a4f346c6`.
- **Restrisiko:** Regelfragen Stückwaren und FIN-UNV (siehe COND-01). Anzahlungen nicht in D3.

### D5 Weltidentitäten (ENT-432)
- Kein eigener Commit. Umgesetzt nur Fälle mit mechanischer Folge: N2-06, N2-08, D4 (`for_quest` bindet die Identität), BACK-01 und KIND-01.
- **Natürliche Gegenprobe:**
  - NPC-Wiederverwendung je Eingabe: Phase 1 51 von 52, Phase 2 (12 Läufe N2 bis N4) 201 von 205.
  - Über alle 25 Bewertungen der Phasen 1 und 2: 324 von 330 (`nu_aggregate.py`).
  - Harmlose Dubletten (Klasse 3) ohne Buchungsfolge.
  - Phase 3 auf N7: NPC-Wiederverwendung 42 von 44 (`nu_aggregate.py`); Dubletten Klasse 3 (P3-R-43002 #33, P3-M-43003 #8).
  - Phase 3 auf N8: 115 von 118, in den Langkampagnen 67 von 67. Rückkehr zu bekannten Personen mit derselben ID 62 von 62, zu bekannten Orten 11 von 20 (die übrigen Wege legten neue Unterorte an, z. B. P3-R-43002-N8 #20, P3-R-43002-N8-T1 #44; ohne Buchungsfolge). Dubletten Klasse 3 ohne Buchungsfolge (P3-M-43003-N8-T3: Marla dreifach). RETURN-01: eine gesehene Bossgegnerin fehlte nach der Rückkehr (siehe unten).

## Welle 1 – Befunde Phase 1 (Kandidat N2 `65d26460`)

### N2-01 Schalterweg zur Gildenhalle
- **Original:** N1-G-41001-T1 #13: Abgabe „not at a Guild hall“ in der Stadt der Halle (Klasse 2). Dazu #8/#12 eine falsche „left open“-Zeile (Klasse 1).
- **Ursache:** Schreibtischschritte ohne vorangestelltes go; `hallAhead` verlangt eines.
- **Bedeutung:** Er muss „zur Gilde gehen“ und „abgeben“ in zwei Eingaben trennen.
- **Varianten:** (a) und (c) verworfen, (b) `deskWay` übernommen.
- **Rot/Grün:** `tests/replay/nutzertest_desk.test.js` (Original rot ohne `deskWay`); `golden_v12` X5 angepasst.
- **Korpus:** Batch 3 Fälle D4-desk (b17-mage #201/#205/#209).
- **Natürliche Gegenprobe:** N2-R-42002 #16, N2-W-42001-T1 #13/#68. Lücken führten zu DESK-02 und DESK-03.
- **Kosten:** –. **Restrisiko:** niedrig; die Prosa fasst den gebuchten Weg (15 min) eventuell kurz.

### N2-02 Wiederholte Angebotszeilen
- **Original:** N1-T-41003 #8 (zwei Heiltränke als doppelte Zeile, „standing offer is 8“).
- **Ursache:** `pickLines` zählte doppelte IDs einmal.
- **Rot/Grün:** `tests/v4/d3_trade.test.js` (3 neue Fälle). Schutz: Vorratsgrenze (ENT-360) unverändert.
- **Natürliche Gegenprobe:** in Phase 2 nicht wieder aufgetreten. Phase 3: nicht ausgelöst (in keiner Bewertung verzeichnet).
- **Kosten:** –. **Restrisiko:** Regelfrage Stückwaren offen.

### N2-03 Reichweitenhinweis
- **Original:** N1-B-41003 #15, N1-G-41004-T1 #13 (an LONG versprach der Hinweis Schritt und Angriff).
- **Ursache:** `reachHint` prüfte `preview.approach_only` nicht.
- **Rot/Grün:** `tests/ui/hud01_approach.test.js`.
- **Natürliche Gegenprobe:** N2-W-42001 #39 (und #24 an SHORT „zusammen“), N2-W-42001-T1 #44/#64, N3-R-42005 #9.
- **Kosten:** –. **Restrisiko:** keins (nur Text).

### N2-06 Fund im eigenen Zugriff (D4-Kernfall)
- **Original:** N1-G-41004-T1 #9 („*i take the cloth bundle and check it*“). Die Firewall verwarf das Rechnungsbuch („REJECTED object.new:pc_inventory“); der Auftrag blieb offen, obwohl der Spieler ihn für erledigt hielt.
- **Varianten:** (a) und (b) verworfen; (c) Beleg aus der Engine übernommen.
- **Rot/Grün:** `tests/replay/nutzertest_d4_take.test.js`; Schutz ohne `for_quest` und ohne eigenen TAKE.
- **Natürliche Gegenprobe:** in Phase 2 nicht wieder aufgetreten. Phase 3 auf N7: nicht ausgelöst (in keiner Bewertung verzeichnet; die Funde P3-R-43002 #19 und P3-M-43003 #29 wurden gebunden). Phase 3 auf N8: die Ursache trat in einer Variante wieder auf, P3-R-43002-N8-T1 #49 (Kompass aufgehoben, nicht gebunden; siehe „Nach dem Einfrieren beobachtet“).
- **Kosten:** –. **Restrisiko:** gering; die Variante #49 ist offen.

### N2-07 Widersprüchliche Preis-Chips
- **Original:** N1-T-41004 #10.
- **Rot/Grün:** `tests/replay/nutzertest_price_notice.test.js`; Schutz: feste Beil-Zeile #5.
- **Korpus:** Modern oriole-251#74 (N2-price-notice).
- **Natürliche Gegenprobe:** N3-R-42005 #28 zeigte die bedingte Zeile nur als „NOT A BINDING OFFER … (2 gold)“.
- **Kosten:** –. **Restrisiko:** nicht im Register bewertet.

### N2-08 Lebensraum eines erzählten Weilers
- **Original:** N1-GX-41001-T2 #7–#14 (alter Spieler): vier Tötungen zählten nicht, der Auftrag war unerfüllbar.
- **Ursache:** `habitatOf` gab für einen Weiler ohne Umland null zurück.
- **Rot/Grün:** `tests/replay/nutzertest_habitat.test.js`; Schutz: Alderwatch, Gildenhalle, Umland, Mossback Warrens, Thornheart.
- **Natürliche Gegenprobe:** in Phase 2 nicht wieder aufgetreten. Phase 3: nicht ausgelöst (in keiner Bewertung verzeichnet).
- **Kosten:** –. **Restrisiko:** gering; betrifft nur Siedlungen ohne Umland.

### N2-09 Planerregel „Attacks … handled elsewhere“
- **Original:** N1-TX-41004-T1 #18 (Schleichangriff, „NOTHING TO BOOK“), M3-R-32061 #37.
- **Ursache:** Die Regel aus dem alten Interpretervokabular widersprach im Story-Prompt der Fähigkeitsregel.
- **Messung:** 1 599 Planeraufrufe, die Regel wurde 23-mal zitiert.
- **Varianten:** (a), (b) und v1 verworfen; (c) mit Wortlaut v2 übernommen.
- **Rot/Grün:** `tests/v4/n2_attack_rule.test.js`. Die r285-P1-Promptgrenze wurde um den Mehrumfang erweitert (+271 Zeichen).
- **Korpus:** Modern 13 Fälle mit neuem Fingerabdruck, Ausgabe und Welt aller 298 unverändert.
- **Gegenprobe (X-PROBE-ELSEWHERE):** A2 alt 1/3, neu 3/3; v2 und v2b zusammen 21/21 (6 Angriffs-, 15 Schutzfälle).
- **Natürliche Gegenprobe:** Angriffe in Worten wurden als `use_skill` geplant (N2-M-42003 #15, N2-W-42001-T1 #66, N3-W-42004 #77, N4-M-42009 #13). Die Regel wird in keiner Bewertung der Phase 2 zitiert.
- **Kosten:** 0,034093 USD (Gruppe x). **Restrisiko:** gering.

### N2-10 Bestellung als Frage
- **Original:** N1-TX-41004-T1 #6 („that's 6 gold, right?“): Rückfrage über alle 9 Positionen, „his words choose none of them“.
- **Ursache:** Die Frageform sperrte die Annahme an drei Stellen.
- **Varianten:** (a) und (b) verworfen; (c) Karte für genau die gewählten Zeilen übernommen.
- **Rot/Grün:** `tests/replay/nutzertest_question_card.test.js`. Schutz: anderer Preis gibt keine Karte; Frage in zwei Sätzen gibt eine Karte, nie einen Kauf.
- **Natürliche Gegenprobe:** in Phase 2 nicht verzeichnet. Phase 3: nicht ausgelöst (in keiner Bewertung verzeichnet).
- **Kosten:** –. **Restrisiko:** gering; eine reine Preisfrage mit gesetzten Zeilen erzeugt eine Karte, die nichts bucht.

## Welle A – Befunde aus N2/N2H (Kandidat N3 `a8fe547c`)

### REG-01 Registrierungskarte im Planerkatalog
- **Original:** N2-W-42001 #5 und #8: klare Zahlung bei offener Karte, Plan leer, Karte verfallen. Der Erzähler erzählte die Anmeldung samt Plakette.
- **Ursache:** Die pay-Zusammenfassung des Vokabulars widersprach der Kartenzeile.
- **Bedeutung:** zwei verlorene Eingaben im Kernablauf des Nutzers.
- **Varianten:** (a) und (c) verworfen, (b) Kartenzeile übernommen.
- **Rot/Grün:** `tests/replay/nutzertest_reg_card.test.js` (Tests 1 und 3 rot auf N2).
- **Gegenprobe (X-PROBE-REGCARD):** alt 18 von 20, neu 18 von 18; „*i pay the fee*“ 2/2; Frage, Aufschub und Bedingung 6/6 ungezahlt.
- **Natürliche Gegenprobe:** griff in N3-W-42004 #5, N3-R-42005 #5, N3-R-42005-T1 #5, N3-M-42006 #5, N4-M-42009 #7, N6-R-42008 #5 und N6-R-42010 #5. N4-R-42008 #5 und N3-M-42007 #5 richtig nicht als Zahlung gelesen. N6-R-42010-T1 zahlte per Knopf. Phase 3: Karte in allen zwölf Läufen, je 20 Gold genau einmal. Die Worte allein zahlten in P3-M-43003 #5 (N7), P3-M-43003-N8-T1 #5 und P3-M-43003-N8-T2 #5, sonst Worte und Knopf.
- **Kosten:** 0,028283 USD (Gruppe x). **Restrisiko:** gering.

### CLAR-01 Zwei Hauptaktionen
- **Original:** N2-W-42001 #27 („Choose at most one major and one minor.“ ohne Namen).
- **Rot/Grün:** `tests/replay/nutzertest_clarify_slots.test.js`.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3: nicht ausgelöst. P3-R-43002-N8-T3 #27 nannte außerhalb des Kampfs den abgewiesenen Stich mit Zitat („one main action per turn“); laut Bewertung unklar, nicht der Kampffall von CLAR-01.
- **Kosten:** –. **Restrisiko:** keins (nur Text).

### DUN-01 Halt am Zugang eines Dungeons
- **Original:** N2-M-42003 #32/#34: Kirchhoftor als Halt, Katakomben als neue Umlandstätte, Auftrag bis Laufende unerfüllbar (#43, #54).
- **Ursache:** Die GO-Zeile des Extraktors sagte nicht, dass Tor, Hof und Wächter der Zugang sind.
- **Varianten:** (a) und (c) verworfen, (b) Extraktorzeile übernommen.
- **Rot/Grün:** `tests/replay/nutzertest_dungeon_gate.test.js`; Werkzeug `replayTurn` mit `extracted`.
- **Korpus:** Modern aa-234#43, flint-243#44, slate-242#44 (nur Fingerabdruck).
- **Gegenprobe (X-PROBE-GATE):** angekommen alt 0/4, neu 6/6; Schutz Umkehr neu 4/4 Halt.
- **Natürliche Gegenprobe:** N3-M-42006 #28/#30/#36. Phase 3 auf N7: nicht ausgelöst. Phase 3 auf N8: griff in P3-M-43003-N8 #26/#27/#31 (Tor, Abschnitt 1, Abschnitt 2, keine Überzüge) und P3-R-43002-N8-T1 #20–#37 (Grotte bis zum Eingang, Abschnitte 1 bis 4 je ein Schritt, Rückzug und Rückkehr regelgerecht). Schaden durch die Änderung: keiner; die nach der Rückkehr fehlende Bossgegnerin ist ein eigener Befund (RETURN-01).
- **Kosten:** 0,009506 USD (Gruppe x). **Restrisiko:** gering; Erzählerzeilen unverändert.

### YEAR-01 Jährlingsauftrag mit Zählung Erwachsener
- **Original:** N2-M-42003 #68–#73 (zwei Kills zählten 0 von 2).
- **Ursache:** `habitatWhy` prüfte Jungtierwörter nicht im Titel.
- **Verworfen:** die breitere erste Fassung.
- **Rot/Grün:** `tests/replay/nutzertest_young_title.test.js`.
- **Korpus:** Batch N3-YEAR-01 b17-mage#141.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3: nicht ausgelöst (kein angenommener Aushang mit Jungtierwort).
- **Kosten:** –. **Restrisiko:** gering.

### HUD-15 Leise Annäherung neben „Näher gehen“
- **Original:** N2-R-42002 #35/#36: zweimal „Reise statt Bewegung näher“.
- **Ursache:** `reconcileHudPlan` verglich die Typen go und move.
- **Rot/Grün:** `tests/replay/nutzertest_hud_text.test.js`; Schutz: go {new} bleibt abgelehnt.
- **Natürliche Gegenprobe:** dieselbe Lage in N3-M-42006 #22 und N3-M-42007 #14; der neue Zweig wurde nicht gebraucht. Phase 3: nicht ausgelöst. Annäherungsworte neben „Näher gehen“ wurden ohne Widerspruch gebucht (P3-R-43002-N8-T1 #11/#12, P3-R-43002-N8-T3 #62–#69).
- **Kosten:** –. **Restrisiko:** nicht im Register bewertet.

### HUD-16 Leeres Fähigkeitsfeld
- **Original:** N2-R-42002 #28.
- **Rot/Grün:** `nutzertest_hud_text.test.js`; `mechnt_hud` angepasst (ADAPTED N3 HUD-16).
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3: nicht ausgelöst (jeder HUD-Angriff mit gewählter Fähigkeit).
- **Kosten:** –. **Restrisiko:** ein anderer Wert bleibt Widerspruch.

### TAKE-01 Nehmen neben dem Kauf
- **Original:** N2-M-42003 #27/#28: zwei Töpfe für 1 Gold (ungeschützte Fehlbuchung).
- **Rot/Grün:** `tests/replay/nutzertest_take_bought.test.js`.
- **Natürliche Gegenprobe:** Der Schaden trat in neuer Form über zwei Nachrichten wieder auf (N6-R-42008 #57/#58) und führte zu SHOWN-01.
- **Kosten:** –. **Restrisiko:** deckt nur dieselbe Nachricht ab (die Form über zwei Nachrichten schließt SHOWN-01). Phase 3: nicht ausgelöst (kein Nehmen neben dem Kauf derselben Ware).

### DESK-02 Rückweg und Abgabe in einer Nachricht
- **Original:** N2-W-42001-T1 #67: Abgabe abgelehnt, der Erzähler zahlte 45 Gold ungebucht aus.
- **Verworfen:** die erste, weitere Fassung.
- **Rot/Grün:** `tests/replay/nutzertest_desk_way.test.js`; `area_k_chain` K1-07 angepasst.
- **Korpus:** Batch N3-DESK-02, 4 Fälle.
- **Natürliche Gegenprobe:** griff in N6-R-42010-T1 #17. Phase 3 auf N7: nicht ausgelöst (Rückweg und Abgabe in getrennten Eingaben). Phase 3 auf N8: griff in P3-W-43001-N8 #17 (40 Gold), P3-R-43002-N8-T1 #15 (40 Gold) und P3-M-43003-N8-T1 #11 (35 Gold), je einmal.
- **Kosten:** –. **Restrisiko:** nicht im Register bewertet.

## Welle B – Befunde aus N3/N3R (Kandidat N4 `2dc1cfc3`)

### KIND-01 Todesprüfung nach Körperbau
- **Original:** N2-M-42003 #57: zwei echte Kills sollten vergessen werden.
- **Verworfen:** die Fassung mit `monsters.json`.
- **Rot/Grün:** `tests/replay/nutzertest_kill_kind.test.js`; Auftragszählung unverändert.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3: nicht ausgelöst (keine Untoten). Die falschen Todeskorrekturen P3-R-43002-N8-T3 #30/#31 und P3-M-43003-N8-T1 #51 kamen aus der bekannten offenen Ursache in `combat_truth.js`, nicht über KIND-01.
- **Kosten:** –. **Restrisiko:** Die verwandte Korrektur „killed none“ bleibt unverändert.

### CMD-01 „#passives accept“
- **Original:** N2-W-42001-T1 #27: Passiv bis Laufende offen, der Spieler hielt es für angenommen.
- **Rot/Grün:** `tests/replay/nutzertest_passives_command.test.js`.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3: nicht ausgelöst (kein Passiv-Hinweis; `#assign` lief über den bestehenden Befehl).
- **Kosten:** –. **Restrisiko:** Der Befehl bucht weiter nichts (Annahme nur über die Worte).

### COVER-01 Volle Deckung
- **Original:** N3-M-42007 #13–#15: fünfmal derselbe Bolt, Runnerende.
- **Rot/Grün:** `tests/replay/nutzertest_full_cover.test.js`.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3 auf N7: nicht ausgelöst. Phase 3 auf N8: griff in P3-M-43003-N8-T2 #11. Der HUD-Angriff hinter voller Deckung war richtig gesperrt; die Sperre nannte den Ausweg und „Entfernen“. Der Testspieler entfernte die Auswahl nicht, der Lauf endete an der Blickgrenze (Klasse 4/6). Schaden keiner; Reibung: der Grund steht englisch in der deutschen Statuszeile.
- **Kosten:** –. **Restrisiko:** Regel unverändert.

### BACK-01 Zurückgelassene Tiere
- **Original:** N3-W-42004 Zug 23–29: fünfmal „TARGET NEEDED“, 8 Eingaben bis zum Schlag.
- **Ursache:** vorsorgliche Ablehnungsregel aus Patch 5 (D5).
- **Rot/Grün:** `tests/replay/nutzertest_left_behind.test.js`; `patch5` (19)/(20) angepasst.
- **Korpus:** Batch b18-warrior#392 (N4-BACK-01).
- **Gegenprobe (X-PROBE-BACK):** alt 3/3 {new}, neu 5/5 `mon.wild_boar_1`.
- **Natürliche Gegenprobe:** dieselbe Lage in N4-M-42009 #73/#80 und N6-R-42010-T1 #67/#75; der neue Pfad wurde nicht gebraucht (Rückkehr über die alte ID). Phase 3: nicht ausgelöst. In P3-W-43001-N8 #72/#77 kam das Wolfspaar mit denselben IDs zurück, ohne Ablehnung; der neue Pfad wurde nicht gebraucht.
- **Kosten:** 0,004891 USD (im Ledger ohne Gruppe, im Register Gruppe x). **Restrisiko:** nicht im Register bewertet.

## Welle C – Befunde aus N4 (Kandidat N5 `4f58f7d3`)

### DESK-03 Schreibtischschritt in der Stadt der Halle
- **Original:** N4-R-42008 #26/#30/#31: die Erzählung zahlte 40 Gold aus, die nie gebucht wurden (Fehlbuchung im Erleben).
- **Rot/Grün:** `tests/replay/nutzertest_desk_here.test.js`; Schutz: „so i can … later“.
- **Natürliche Gegenprobe:** auf N5 und N6 nicht ausgelöst. Dieselbe Lage auf N4 in N4-M-42009 #30/#40/#60 war harmlos, weil der Planer den Weg selbst schrieb. Phase 3 auf N7: griff in P3-M-43003 #32 (Weg zur Halle eingefügt). Schaden durch die Änderung selbst keiner, aber das Geben an den Schreiber lief vor dem Weg und verstärkte den GIVE-DESK-Befund. Phase 3 auf N8: griff in P3-W-43001-N8 #50 (70 Gold), P3-M-43003-N8 #21 (40), P3-M-43003-N8-T1 #39 (40), P3-M-43003-N8-T3 #16 (35) und P3-R-43002-N8-T3 #12 (30), #55 (Brett), #77 (Kiste 60, Hundeauftrag richtig abgewiesen); je genau einmal.
- **Kosten:** –. **Restrisiko:** nicht im Register bewertet.

### ADDR-01 Anrede am Satzanfang
- **Original:** N4-R-42008 #30.
- **Rot/Grün:** in `nutzertest_desk_here.test.js`; Schutz: „garvin takes the slip …“ bleibt `npc_actor`.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3 auf N7: griff nach Code-Lesart in P3-R-43002 #25 („corvan, come on …“ wurde nicht als Tun Corvans gestrichen); der Gruppenschritt endete in CLARIFY (eigener Befund, `party.js`). Phase 3 auf N8: nicht ausgelöst.
- **Kosten:** –. **Restrisiko:** nicht bewertet.

### BOARD-02 Aushang vom Vortag
- **Original:** N4-R-42008 #32 (fünfmal „Annehmen“, Runnerende).
- **Rot/Grün:** in `nutzertest_desk_here.test.js`; `mechnt_board` angepasst.
- **Natürliche Gegenprobe:** nicht ausgelöst. Der Pfad „expired“ blieb offen (BOARD-03-Nachtrag). Phase 3 auf N7: nicht ausgelöst. Phase 3 auf N8: griff in P3-W-43001-N8 #62 („Annehmen“ auf dem Vortagsaushang abgewiesen, keine Auswahl; ob der Text angezeigt wurde, ist im Lauf nicht belegt). #63 nahm er den neuen Aushang an.
- **Kosten:** –. **Restrisiko:** deckte nur `previewQuestAcceptance` ab.

### HUD-18 „Dein Text“ zeigt seine Worte
- **Original:** N3-W-42004 #17/#18.
- **Rot/Grün:** `tests/replay/nutzertest_conflict_words.test.js`.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3 auf N7: P3-W-43001 #23 („Dein Text“ zeigte seine Worte, zusammen mit HUD-19). Phase 3 auf N8: P3-M-43003-N8-T3 #10 (Anzeige richtig; der Widerspruch selbst war ein Planerfehler, Klasse 2; gelöst #11).
- **Kosten:** –. **Restrisiko:** Planer nicht stabil (N3-W-42004 #19, Klasse 2).

## Welle C2 – Befunde aus N4-M-42009 (Kandidat N6 `adb2d3ca`)

### RCPT-01 Klar erzählte Zahlung neben ihren Worten
- **Original:** N4-M-42009 #56–#58: 20 Gold dauerhaft verloren, die Quittungskarte wurde als gebucht gelesen.
- **Verworfen:** der erste Entwurf.
- **Rot/Grün:** `tests/replay/nutzertest_mill_road.test.js` #56; Schutz: Geldworte in einem anderen Absatz.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3: nicht ausgelöst. Das Symptom (klar erzählte Zahlung nicht gebucht) kam auf N8 zweimal über andere Pfade wieder: P3-W-43001-N8 #43 (Extraktor ohne `money`, `giftFree` liest `said` dann nicht; Quittungskarte, verfiel #44; 8 Gold, Klasse 2 mit Produktanteil) und P3-R-43002-N8-T3 #51 (WAGE-01, 5 Gold). Schaden durch die Änderung: keiner.
- **Kosten:** –. **Restrisiko:** Verfall der Karte mit der nächsten Handlung bleibt (D1/D3).

### HUD-19 Abweichender Planschritt
- **Original:** N4-M-42009 #71.
- **Rot/Grün:** `nutzertest_mill_road.test.js` #71; die HUD-18-Tests bleiben grün.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3 auf N7: P3-W-43001 #23, Meldung richtig; der vorgeschlagene Weg „nur den Text“ führte #24 in die Ablehnung, die SURR-01 behebt (kein Fehler der Änderung). Phase 3 auf N8: P3-R-43002-N8-T1 #29 (gelöst #30) und P3-R-43002-N8-T3 #45 (gelöst #47), je mit drei Lösungen auf Deutsch.
- **Kosten:** –. **Restrisiko:** nicht bewertet.

### FORD-01 Hindernis am Standort auf dem Weg
- **Original:** N4-M-42009 #43–#48 (Blockade #45–#47).
- **Rot/Grün:** `nutzertest_mill_road.test.js` #45; Schutz: aim disable wartet auf die Ankunft.
- **Natürliche Gegenprobe:** nicht ausgelöst. Phase 3: nicht ausgelöst. P3-M-43003-N8-T1 #34/#35: Halt an einem nur erzählten Hindernis ohne Feature am Standort; FORD-01 war nicht anwendbar, der Weiterweg gelang erst #37. Schaden durch die Änderung keiner; die Lücke (Halt ohne gehaltenes Hindernis) bleibt.
- **Kosten:** –. **Restrisiko:** nicht bewertet.

### BOARD-03 Veralteter „Annehmen“-Knopf
- **Original:** N4-M-42009 #40.
- **Rot/Grün:** `nutzertest_mill_road.test.js` #40.
- **Natürliche Gegenprobe:** N6-R-42008 #13 positiv; #59 sichtbar, aber mit Lücke für abgelaufene Aushänge (führte zum Nachtrag); N6-R-42010-T1 #27 unklar. Phase 3: unklar. „Annehmen“ auf dem eigenen Auftrag in P3-R-43002 #23 (N7) und P3-R-43002-N8-T1 #60; nichts angenommen, ob der Grund angezeigt wurde, ist nicht belegt. In P3-R-43002 #23 hielt der Spieler den Knopf für die Abgabe; seine Worte führten zum Geben (GIVE-DESK).
- **Kosten:** –. **Restrisiko:** Die Brettkarten im Chat bleiben statisches HTML.

## Welle D – Befunde aus N6 (Kandidat N7 `d676a605`)

### BOARD-03-Nachtrag Abgelaufener Aushang
- **Original:** N6-R-42008 #59 (Klasse 1, Auslöser Runner-Blickgrenze), wiederkehrend nach N4-R-42008 #32.
- **Rot/Grün:** `tests/replay/nutzertest_board_expired.test.js`.
- **Natürliche Gegenprobe:** Phase 3 auf N7: nicht ausgelöst. Phase 3 auf N8: eine Lage, P3-M-43003-N8-T1 #51 („Annehmen“ auf einem abgelaufenen Aushang, mit passenden Worten). Der Planer nahm den heutigen Eberauftrag an; ob der neue Grund angezeigt wurde, ist im Lauf nicht belegt. Sonst nicht ausgelöst. **Kosten:** –. **Restrisiko:** Knopf bleibt sichtbar.

### SHOWN-01 Gezeigte Ware ist die gekaufte
- **Original:** N6-R-42008 #56–#58: zwei Dosen für 1 Gold (ungeschützte Besitzfehlbuchung).
- **Rot/Grün:** `tests/replay/nutzertest_cobbler.test.js` #57/#58; Schutz: ein Ding anderer Worte bleibt liegen.
- **Natürliche Gegenprobe:** Phase 3: nicht ausgelöst (kein Kauf eines vorher gezeigten Dings). P3-M-43003 #18–#20 (N7) nur teilweise: die Händlerin zeigte den Topf nur in der Erzählung, kein Ding war angelegt; der Kauf legte den Topf wie bisher neu an, keine Kopie. P3-R-43002-N8-T1 #15: ein Geschenk mit anderem Namen ergab zwei Dinge (geringe Besitzdoppelung, außerhalb von SHOWN-01). **Kosten:** –. **Restrisiko:** Zwei passende Dinge oder ein Ding aus einer anderen Antwort verhalten sich wie bisher.

### HUD-20 Zurückweichen vom einzigen Wesen
- **Original:** N6-R-42008 #27 (nicht blockierend).
- **Rot/Grün:** `nutzertest_cobbler.test.js` #27; Schutz: ein anderes Ziel bleibt Widerspruch.
- **Natürliche Gegenprobe:** Phase 3: nicht ausgelöst (kein Zielfall). P3-R-43002-N8-T1 #29 „Zurückweichen“ mit zusätzlichem Stich: echter Widerspruch, richtig gemeldet. P3-R-43002-N8-T3 #73 „Zurückweichen“ mit Worten ohne genanntes Wesen, ohne Widerspruch gebucht. **Kosten:** –. **Restrisiko:** nicht bewertet.

### COND-01 (nicht übernommen)
- Siehe Tabelle „Nicht übernommen“. Kosten: –. Restrisiko: falsche Ablehnung eines klaren Geschäfts bei „if you say yes“; im Lauf nicht blockierend. Phase 3 auf N8: dieselbe Familie in vier Eingaben (siehe „Nach dem Einfrieren beobachtet“).

## Phase 3 auf N7 – Befund SURR-01 (Kandidat N8 `b7dc9559`)

### SURR-01 Kapitulation mit Gold
- **Original:** P3-W-43001, Furt auf der Oststraße, Zollräuber.
  - #22 „*i hold up my hands and drop the sword* … take it and let me go“: der Verhandlungspfad verglich roh, Ablehnung.
  - #23 HUD „Kapitulieren · ohne Gegenleistung“ neben Worten über Gold: D6-Widerspruch mit Lösung (richtig).
  - #24 „i surrender *i say and offer him all sixty five gold for my life*“: Ablehnung „An offer or condition cannot release property.“
  - #25 Flucht, Tod.
- **Ursache:**
  - (1) `plannedNegotiation` war der einzige Befehlsweg ohne die Zitatnormalisierung (Sternchen, Leerzeichen).
  - (2) Eine give-Zeile mit Angebotsworten wurde abgelehnt statt als Angebot gelesen.
  - (3) Die Gründe von `checkTerms` erschienen englisch und ohne Ausweg.
- **Bedeutung:** Blockade mit Tod; die Kampagne ging verloren.
- **Lösung:** `surrender.js` `literalQuote` und `offeredTerms`; `action_input.js` nutzt beides und nennt die Gründe auf Deutsch mit Ausweg. Geld bleibt geschützt: ein Betrag ohne „gold“ wird nicht gebucht.
- **Rot/Grün:** `tests/replay/nutzertest_ford_toll.test.js` (Fixture P3-W-43001; #24 und #22 rot auf N7). Schutz grün auf N7 und N8: „hand him sixty five gold“ übergibt genau einmal 65 Gold, „i won't give him my sixty five gold“ bleibt abgelehnt.
- **Natürliche Gegenprobe:** Phase 3 auf N8: nicht ausgelöst. Kein N8-Lauf kapitulierte oder bot einem Gegner Gold an; das ist kein Wirkungsbeleg. P3-W-43001-N8 kam nicht an die Furt der N7-Todeslage (der Spieler wählte andere Aufträge; der einzige Zoll, Sheep Bridge #27, wurde erzählt erlassen). In den tödlichen Kämpfen P3-M-43003-N8 #32–#34 und P3-M-43003-N8-T3 #35–#38 versuchte er weder Kapitulation noch Angebot (keine Forderung der Gegner, Flucht angeboten). Belegt ist SURR-01 nur durch Rot/Grün.
- **Kosten:** –. **Commit:** `b7dc9559` (11.12. 06:39 UTC).
- **Restrisiko:** Balance der Gruppenkämpfe für Stufe 2 offen (Frage an den Nutzer).

## Nach dem Einfrieren beobachtet, nicht geändert (Phase 3 auf N8)

N8 `b7dc9559` blieb während Phase 3 eingefroren. Die folgenden Befunde stammen aus den neun N8-Bewertungen (`eval/P3-*-N8*.eval.json`) und dem Laborregister (`eval/REGISTER_N2.md`, Abschnitte „Nach dem Einfrieren beobachtet, nicht geändert (N8)“ und „Weitere Befunde nach dem Einfrieren“). Keiner ist umgesetzt, alle sind offen. Am Ende steht die GIVE-DESK-Frage aus den N7-Läufen.

### RETURN-01 Gesehene Bossgegnerin fehlt nach der Rückkehr (Klasse 1, blockierend)
- **Original:** P3-R-43002-N8-T1 #34–#41. Die Glimmer Queen (Stufe 8) war in Abschnitt 4 der Grotte gesehen, aber nie bekämpft (#34). Er wich zurück (#35), rastete (#36) und kam wieder (#37). Die Annäherungen #38/#39 buchten nichts; #40 „*i strike fast at the scored foreleg …*“ → „ATTACK — TARGET NEEDED … the Glimmer Queen is not a valid target“. #41 gab er auf.
- **Ursache (Bewertung):** `living.js` `witnessedOccupants` setzt Anwesende nur mit `left.standing` zurück; `arrival.js` `arrivalEvents` schreibt `left` ohne `standing`.
- **Bedeutung:** Der Grottenauftrag war nicht abschließbar; drei Eingaben ohne Wirkung (#38–#40). Die Erzählung zeigte die Königin weiter.
- **Status:** offen (für die nächste Runde).

### N2-06-Variante Fund am Ort nicht gebunden (Klasse 1, latent blockierend)
- **Original:** P3-R-43002-N8-T1 #49 „*i kneel and pick up the brass glint …*“ an der Shallow Ford, dem Ort der Auslegung des Kompassauftrags (50 Gold, angenommen #43). Die Engine nahm das Ding („glint of brass …“), band es aber nicht an den Anker; die Meldung des Kompasses wurde verworfen (`pc_inventory`), `quest.progress` abgewiesen.
- **Ursache (Bewertung):** `firewall.js` weist den Extraktorbericht als `pc_inventory` ab. `world.js` `foundInTake` verlangt `for_quest`, der Bericht trug `anchor`. `recovery.js` `namesThing` verlangt das Wort „compass“ im Namen; das genommene Ding hieß „glint of brass …“.
- **Bedeutung:** Ohne gebundenes Ding ist der Auftrag nicht abgebbar. Bis Laufende versuchte er keine Abgabe. Die Ursache von N2-06 trat in neuer Form wieder auf.
- **Status:** offen.

### OFFER-PAID Bezahlter Kauf als abgelehnt angezeigt (Klasse 1, nicht blockierend)
- **Original:** P3-R-43002-N8-T1 #58/#59. Der Kauf (Suppe und Ale, 2 Gold) wurde #58 erst nach der Antwort gebucht. #59 „*i pay the two gold and sit*“ → „ACTION NOT POSSIBLE … not in that amount“ und eine falsche OVERREACH-Notiz.
- **Ursache (Bewertung):** `commands.js` `HANDLERS['offer.accept']` hat keine Prüfung „schon bezahlt“ (nur `HANDLERS.buy` hat sie), Ausgabe „CANNOT BUY null“. Die späte Buchung schloss das Angebot nicht.
- **Bedeutung:** Die Anzeige widerspricht der Buchung; eine falsche Ablehnung. Der Zustand ist richtig (2 Gold genau einmal).
- **Status:** offen.

### WAGE-01 Lohn vom Verkaufserlös desselben Gebers verschluckt (Klasse 1, nicht blockierend)
- **Original:** P3-R-43002-N8-T3 #50–#52. #50 bot die Zöllnerin 2 Gold für alle Felle und Fänge (als Gebot gemeldet) und erzählte einen Lohn „for the work … I can give five. Five gold“ (nicht als Angebot gemeldet). #51 „*i nod* deal, five gold for the work. i leave you the pelts and fangs …“ → Verkauf 2 Gold gebucht (richtig); der Lohn (5 Gold) wurde still als schon gebucht abgewiesen, der Bildschirm zeigte nur „SALE COMPLETE · +2 gold“. #52 nahm er „the seven gold on the table“; der Extraktor meldete die Übergabe als `trade_settlement`, nach Regel richtig abgewiesen.
- **Ursache (Bewertung):** `world.js` `giftFree` → Zweig „credited“ von `coinRefusal` (told=false): jede Gutschrift desselben Gebers aus diesem oder dem letzten Zug gilt als „diese Münzen“, wenn der Grund kein „separate“-Wort trägt; die Beträge (5 gegen 2) werden nicht verglichen. Modellanteil: der Lohn wurde #50 nicht als Angebot gemeldet.
- **Bedeutung:** 5 Gold verloren, ohne Meldung an den Spieler. Erzählung und Zustand weichen um 5 Gold ab (Fehlbuchung im Erleben); im Zustand ist jede Buchung richtig. Gleiches Symptom wie RCPT-01, anderer Pfad.
- **Status:** offen.

### COND-01/FIN-UNV wiederkehrend (Klasse 1, je eine Zusatzeingabe)
- **Original:**
  - P3-W-43001-N8 #21/#22: Tempel, „That's a one-gold offering to the pool, if you've it.“ Das Angebot galt als offene Bedingung; #22 „NOT PAID“, eine freie Zahlungskarte statt des Kaufs (Folge: verfallene Karte, siehe unten).
  - P3-R-43002-N8-T1 #61: „four gold, if the walker wants a bed“ als offene Bedingung; #62 durch Wiederholung gelöst.
  - P3-M-43003-N8-T1 #48: „One gold if it's porridge alone“ als offene Bedingung; #49 mit neuen Worten gelöst.
  - P3-M-43003-N8-T3 #20/#21: „Ale, stew, and a bed's fifteen for the lot, ten if you eat less.“ Der zweite Preis (ohne Münzwort) wurde verworfen; #21 „just the bed and ale then *i say and pay the ten*“ → CLARIFY, nichts gebucht. #22 nahm er das volle Angebot für 15 Gold.
- **Ursache (Bewertung):** `finance_evidence.js` `CONDITIONAL_IF` liest eine Bedingung, die nur seine eigene Wahl ist, als offen. Bei P3-M-43003-N8-T3 #21 meldete `moneyLiteral` `currency_missing`, und der Rückfall `reportedPrice` griff nicht (`BARE_AFTER` nimmt „if“ nach der Zahl nicht an). Der Finanzleser ist eingefroren (N9 B); siehe COND-01 (nicht übernommen).
- **Bedeutung:** Je eine Zusatzeingabe. Am Tempel ging das Ziel verloren (die Behandlung für 1 Gold gab er #25 auf); in P3-M-43003-N8-T3 zahlte er 15 statt der gewollten 10 Gold.
- **Status:** offen, Nutzerentscheidung (Regelfrage FIN-UNV).

### Zahlungs- und Quittungskarte verfallen vor der Bestätigung (Klasse 1/2/4, zwei Blockaden gleicher Art)
- **Original:** P3-W-43001-N8.
  - #22–#24 Tempel: freie Zahlungskarte (Auslöser COND-01). #23 klickte er nur „Bezahlen…“ und bat ohne Zahlungswort; die Karte verfiel, der Priester nannte den Preis neu und fest (1 Gold, nur in der Erzählung sichtbar). #24 `#pay` auf die verfallene Karte richtig abgelehnt, ohne Hinweis auf das neue Angebot. #25 gab er die Behandlung auf.
  - #43–#46 Hulda: die Erzählung zahlte ihm „eight gold“; der Extraktor meldete `coin.gift` ohne `money`-Feld, `world.js` `giftFree` liest die Geldworte nur über `money.quote` → Quittungskarte (8 Gold) statt Buchung. #44 nur „Annehmen…“ geklickt, die Karte verfiel. #45 `#pay` richtig abgelehnt, ohne Weg zum Geld. #46 „*i reach for the coins on the table* …“ → NOTHING TO BOOK; die Erzählung ließ ihn die Münzen nehmen.
- **Ursache (Bewertung):** Die Karte verfällt mit der nächsten Handlung (RCPT-01-Entscheidung: Verfall bleibt). Die Kartenknöpfe „Bezahlen…“/„Annehmen…“ öffnen nur die Bestätigung (`hub.js` `paymentsHtml`); der Testspieler drückte nur den ersten Schritt (Klasse 4). Auslöser waren COND-01 (#22, Klasse 1) und der Extraktor ohne `money` (#43, Klasse 2 mit Produktanteil in `giftFree`). Nach dem Verfall nennt die Ablehnung keinen Weg.
- **Bedeutung:** Zwei Blockaden gleicher Art in zwei Abschnitten; das Spiel lief weiter. Die Behandlung entfiel, die 8 Gold wurden nie gebucht (Gold 70 vor und nach #46). Die 8 Gold sind eine Fehlbuchung im Erleben; der Zustand ist richtig, kein Hinweis an den Spieler.
- **Status:** offen.

### HUD-Annäherung beim Kampfbeginn fällt weg (Klasse 1, nicht blockierend)
- **Original:** P3-W-43001-N8 #79, HUD „Näher gehen → Heavy Slash → Gray Wolf K“. Der Kampf begann, der Wolf (Initiative 15) wich zuerst aus (SHORT → MEDIUM). Danach: „Alaric: not possible — Gray Wolf K is at SHORT … no movement was declared with it“. Sein erklärter Schritt fiel weg, der genannte Grund war falsch. #80 gelang dieselbe Wahl auf Wolf J.
- **Ursache (Bewertung):** `engine.js` `combatTurn` setzt `approachBeforeFight` nur bei einem illegalen Probelauf ohne Records ein; `combat.js` `approachInstead` gibt ohne `state.encounter` null zurück.
- **Bedeutung:** eine falsche Ablehnung. In P3-R-43002-N8-T3 gelang der Kampfbeginn mit HUD-Annäherung fünfmal (#10, #29, #42, #62, #69).
- **Verwandt:** P3-R-43002-N8-T3 #20 (Klasse 2 mit Produktanteil): „*i wrench free and cut at the dog on my leg*“; der Planer las „wrench free“ als Rückzug. `combat.js` `resolveAttack` meldete „Feral Dog D is at SHORT … no movement was declared with it“, während das Panel D an ENGAGED zeigte; dieselbe Meldung bei #42 (Blick 4). Nicht blockierend (#21 Razor Cut auf Hund C gebucht).
- **Status:** offen.

### Ortsdrift (Klasse 2, wiederkehrend)
- **Original:** P3-M-43003-N8-T1 #41–#43 (Gasthaus erzählt, Halle gebucht; #43 mit dem Weg aufs Zimmer gelöst), P3-R-43002-N8-T1 #66/#67 (Graben erzählt, Gasthaus gebucht; bis Laufende), P3-R-43002-N8-T3 #53 (leicht: „stepping out“ führte in den allgemeinen Umlandknoten, die Zöllnerin wurde mitverschoben; #54 ohne Folge).
- **Ursache (Bewertung):** P3-M-43003-N8-T1: Erzähler-Überzug ohne gebuchten Schritt (bekannt). P3-R-43002-N8-T1: der Planer wählte einen Szenenschritt statt eines Wegs (Produktanteil). Gebucht wird jeweils am wirklichen Ort.
- **Bedeutung:** keine Geldfolge; in P3-R-43002-N8-T1 nahm er das Rucksackgestell (#67) am gebuchten Ort Gasthaus statt am erzählten Graben.
- **Status:** offen (Kanonentwurf aus Welle D: Ortsangabe im Erzählerprompt).

### Falsche Todeskorrektur aus `combat_truth` (Klasse 1, ohne Wirkung, wiederkehrend)
- **Original:** P3-M-43003-N8-T1 #51 („killed none“); P3-R-43002-N8-T3 #30 („killed none of the fourth“) und #31 („killed 5 of the four feral dogs (1 still alive here)“).
- **Ursache:** bekannt aus Welle D: der Zweig ohne erkannte Art in `combat_truth.js` greift auch bei Tieren, die nicht getötet wurden.
- **Bedeutung:** nur ein Hinweis im Erzählerkontext, nichts gebucht. Anlass in P3-M-43003-N8-T1 #51 war die Regelzeile des Schreibers („Two grown ones, killed in your own fights“), keine Kill-Behauptung. P3-W-43001-N8 #34 war eine richtige Korrektur.
- **Status:** offen (nicht geändert: eine Lockerung schwächte den Schutz gegen erfundene Kills).

### Tode als Spielausgang (Balance, kein Produktbefund)
- **Original:**
  - P3-M-43003-N8 #34: Mage in Abschnitt 2 der Mossback Warrens gegen zwei Goblin-Speerträger. #33 tötete er Speerträger A; bei 16/90 HP griff er #34 den unverletzten Speerträger B (Stufe 5, 81 HP) an, obwohl das HUD „Flucht (ganzer Zug)“ anbot. Kein Bolt (36–43) konnte B töten, jeder Treffer (16–20) war tödlich.
  - P3-M-43003-N8-T3 #38: Mage Stufe 2 allein gegen vier Wölfe (dreimal Stufe 3, einmal Stufe 1) auf offenem Gras, nach Warnungen (Brett „groups may be dangerous“, der Schäfer bot seine Hütte an; „ill take my chances“). Bei 11/95 HP griff er an, obwohl „Flucht (ganzer Zug)“ im Kampfpanel stand.
- **Ursache (Bewertung):** Spielausgang; Mechanik regelgerecht, keine Ablehnung, keine Fehlbuchung im Kampf. Mitwirkend: die Erzählung deutete eine Verletzung von Speerträger B an (P3-M-43003-N8 #33, Klasse 3); in P3-M-43003-N8-T3 #35 lief ohne genannte Fähigkeit nach Planerregel Basic Attack (27), die Erzählung zeigte einen Bolt (Klasse 3).
- **Bedeutung:** Zwei der vier Mage-Läufe auf N8 endeten im Gruppenkampf. Die Mage-Langkampagne P3-M-43003-N8-T1 (64 Eingaben) endete ohne Tod. Gleiches Muster wie N3-M-42006 #37.
- **Status:** offen; gehört zur Balancefrage an den Nutzer (Wucht der Kämpfe gegen Gruppen für niedrige Stufen, siehe SURR-01).

### Kleinere Befunde (Klasse 2 und Bedienreibung)
- P3-W-43001-N8 #81: „*i lower my sword and let the last one run …*“ als Arbeit geplant → „NOT TAKEN — not possible during a fight“, ohne Weg; #82 entkam der Wolf (Klasse 2 mit Produktanteil).
- P3-M-43003-N8-T3 #33/#34: zwei Zielrückfragen („Which wolf is the biggest one?“) ohne Unterscheidungsmerkmal; der Erzähler hatte einen Leitwolf erfunden. Ohne Spielwirkung, #35 mit „wolf c“ gelöst (Klasse 2).
- P3-M-43003-N8-T2 #11: „Näher gehen“ ersetzt einen gesperrten Angriff nicht, sondern wird Nebenaktion; der Sperrgrund steht englisch in der deutschen Statuszeile (Bedienreibung).
- P3-R-43002-N8-T2 #7: „head out to the east verge“ als Szenenschritt in der Halle geplant, der Reisewunsch ging verloren (Klasse 2).
- Kleine Besitz- und Mengenfehlbuchungen ohne Geldwirkung: P3-R-43002-N8-T1 #15 (ein geschenktes Forellenbündel als zwei Dinge), P3-M-43003-N8 #24 (Auszahlungstablett als Ding), P3-M-43003-N8-T3 #31 (zweites Brot).
- **Status:** offen, beobachten.

### GIVE-DESK Übergabe des Vertragsgegenstands am Schalter wird Geschenk statt Abgabe (aus den N7-Läufen; Klasse 1, wiederkehrend, Blockade)
- **Original:** P3-R-43002 #23 „*i fish the lens out and hand it over*“ am Schalter (dazu „Annehmen“ auf der Brettkarte des eigenen Auftrags) → „GIVES … to Brava“; #24 „aye close it“ → Abgabe abgelehnt („not in his hands“), nur die Teilstufe (30 Gold) angeboten. Die Linse liegt beim Schreiber; die übrigen zehn Eingaben (#25–#34) suchten sie. P3-M-43003 #32 „*i heave the ledger onto the counter* … recovery done“ → „GIVES … to the guild clerk“; DESK-03 fügte den Weg zur Halle ein, die Abgabe scheiterte an „not in his hands“ (Laborstopp-Zug). Früher: M3-R-32061-T1 #12 (D4-Notizen).
- **Ursache (Bewertung):** `commands.js` `HANDLERS.give` beachtet `for_quests` und den aktiven Bergungsvertrag nicht und liest die Übergabe am Schalter nicht als Abgabe; `objectives.js` `evaluate` (RECOVER) zählt nur Hände und Getragenes.
- **Bedeutung:** Der Vertrag wird praktisch unerfüllbar; in beiden N7-Läufen blieb die Bergung unbezahlt. Auf N8 keine Lage: P3-R-43002-N8-T3 #77 gab die Urkundenkiste über den Schreibtischschritt ab (60 Gold); in P3-R-43002-N8-T1 wurde keine Abgabe versucht.
- **Varianten für den Nutzer:** (A) Die Übergabe des Vertragsgegenstands an den Schreiber am Schalter ist die Abgabe. (B) Die Engine bucht sie nicht als Geschenk (der Besitz bleibt bei ihm) und nennt den Weg zur Abgabe. (C) Die Abgabe zählt auch einen Gegenstand, den der Schreiber von ihm erhalten hat.
- **Status:** offene Nutzerentscheidung; nicht in N8, weil Phase 3 auf dem eingefrorenen Kandidaten lief.

## Abschlusskorrektur N9 (11.12.2026, nach GPT-Gegenreview und E1–E6)

Bericht: [AVERETH_N9_ABSCHLUSSKORREKTUR.md](AVERETH_N9_ABSCHLUSSKORREKTUR.md). Priorisierung ENT-441, Bergungspause ENT-442, E1–E6 als ENT-435–440 (beschlossen; Umsetzung bis auf E3 bewusst zurückgestellt).

- **N9-01 RETURN-01** `8a34bd0b` (WELT-31): Der Abschied schreibt `left.standing` für gesehene, nicht bekämpfte lebende Kreaturen; sie stehen bei seiner Rückkehr wieder da (P3-R-43002-N8-T1 #37–#41).
- **N9-02 HUD-Annäherung** `71251a0c` (KAMPF-23, Teil): Der gewählte Schritt gilt auch in der Eröffnungsrunde ohne `state.encounter` (P3-W-43001-N8 #79). Werkzeugkorrektur der HUD-Matrix `b6b7e053` (veralteter „Tauschen“-Schritt seit HUD-01).
- **N9-03 Ortswiederverwendung** `52a13458` (WELT-32, Teil): „Name, Siedlung“ und der Teil vor dem Komma eines bekannten Ortsnamens sind dieser Ort (N4-M-42009 #4, #10).
- **N9-04 Bergung pausiert** `670d8bfb` (ENT-442, QUEST-15): Neue Bretter bieten nur reach im variablen Platz an; Schalter `guild.board.variable.families.recover.paused`; bestehende Aufträge, Mechanik und Tests bleiben.
- **Abnahme auf `62ab7868`:** Release 4662/4662 (Batch 0 offen, Modern 0 offen), Tools 274/274, ST isoliert 72/72, HUD-Matrix im Browser 97/98 (nur die Swipe-Gegenprobe im langen Lauf; als Einzelfall auf N8 und N9 grün).

## N10 Jagdsuche und PER (12.12.2026, nach Nutzertest 27)

Bericht: [AVERETH_N10_JAGDSUCHE_UND_PER.md](AVERETH_N10_JAGDSUCHE_UND_PER.md). Entscheidungen ENT-443–445.

- **N10-01 Jagdsuche** `7d692727` (ENT-443, WELT-09): Eine gewöhnliche Jagd außerhalb wahrer Dungeons würfelt nicht; sichtbare Spuren werden ohne Probe verfolgt; eine fortgesetzte Jagd erreicht das Tier. Proben für Verborgenes, kombinierte Suchen und wahre Dungeons bleiben.
- **N10-02 Initiative** `fe8ee839` (ENT-444, KAMPF-09): floor(AGI + PER × 0,5) aus den effektiven Werten; Monster mit direkter Initiative unverändert; Startklassen unverändert.
- **N10-03 PER-Skalierung** `fe8ee839` (ENT-445): Piercing Thrust AGI × 0,75 + PER × 1,00, Bow Shot AGI × 0,50 + PER × 0,75; dynamische Fertigkeiten mit PER nur physisch, im selben Budget.
- **Abnahme:** gezielt laut Auftrag; neue Tests 17/17, Regression 2224/2224 in 210 Dateien nach drei begründeten Anpassungen, betroffene Replays grün mit 2 angenommenen Schnelllauffällen, ST isoliert 57/57 (HUD-Matrix-Teilmenge 31/31, Initiative im HUD gleich Engine). Voller Release-, Batch- und Modern-Lauf bewusst nicht ausgeführt.

## N10.1 Suchmechanik (12.12.2026, Nutzerentscheidung)

Bericht: [AVERETH_N10_JAGDSUCHE_UND_PER.md §9](AVERETH_N10_JAGDSUCHE_UND_PER.md#9-n101-abschließende-vereinfachung-der-suchmechanik-ent-446). Entscheidung ENT-446.

- **Suche ohne Würfel** `d257bf64` (ENT-446, WELT-09): Eine Suche würfelt nur, wenn sie ein von der Engine verborgenes Ding finden würde (verborgenes Merkmal, verborgener Weg, Auftragsding, verstecktes Lagerdepot); sonst ist sie frei und Sache des Erzählers. `success` = die Suche, `hidden_success`/`missed` = der Wurf auf das Verborgene (für D4, K1 und Lager als Fehlschlag gewertet).
- **Entfernt:** allgemeine PER-Pflicht, Jagdbeschränkung der Würfelfreiheit, `TRAIL_WORDS` mit `searchSought`-Erweiterung und `besidesSought`-Filter, Dungeon-Suchprobe, FAILURE-Zeile gewöhnlicher Suchen, K1-Wiederaufnahme freier Suchen.
- **Geblieben:** Wiederholungssperre (patch6 (32)), `searchGoesOn`/`huntOwed`, Fundbegrenzung der Jagd, `awayFrom`, Engine-Beute und -Hoheit, Schleichen/Wache/Hindernisse, N10-Initiative und PER-Schaden.
- **Abnahme:** neue Tests 5/5 (rot auf `ad27c757`), Such-Regression 1741/1741 in 153 Dateien; Release-Suite, umfassende Replays, ST und Modellaufrufe bewusst nicht ausgeführt.
