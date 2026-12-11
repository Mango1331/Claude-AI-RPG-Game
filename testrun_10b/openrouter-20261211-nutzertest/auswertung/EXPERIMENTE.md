# Experimentregister – Nutzertest (11.12.2026)

Branch `experiment/287-architecture-simplification`, Startcommit K18 `be606453` (Produktstand K17 `3eb7dc23`). Abschlusskandidat ist N8 = N7 `d676a605` + SURR-01 (Commit `b7dc9559`, 11.12. 06:39 UTC). Phase 3 ist abgeschlossen: drei Teilläufe auf N7 und neun Läufe auf N8, alle zwölf bewertet. Die Einzeländerungen stehen im [Änderungsindex](../../../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md), die Entscheidungen in [D1–D7](../../../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md).

**Quellen:**
- Lauf, Start, Züge, Ende und Kosten: `harness/status.mjs` (nur lesend) und `runs/<Lauf>/*/run.json`.
- Kosten der Gegenproben und Gruppen: `meter/ledger.jsonl`.
- Abbruchgründe: `harness/archive_nu.py` (ABORTED).
- Bewertungen: `eval/<Lauf>.eval.json`, Kennzahlen mit `harness/nu_aggregate.py`.
- Befunde: `eval/REGISTER_N2.md`.

**Befundklassen:** 1 Produkt, 2 Modell mit mechanischer Wirkung, 3 harmlose Erzählung, 4 Spielweise des Testspielers, 5 Metawissen, 6 Runner/Infrastruktur/Anbieter.

**Testspieler:**
- Phase 1: Profil `user_v1`. Der alte Spieler (Vergleich, Leitfäden `*_old`, Läufe GX/TX) hat kein Profil.
- Welle A: `user_v2`.
- Ab Welle B und in Phase 3: `user_v3`.

Die Profile werden getrennt berichtet (PROFIL-v3).

**Spalte „Eingaben“:** bewertete Eingaben laut Bewertungsdatei, als „Eingaben / legitim / sofort erfolgreich“. Für Läufe ohne Bewertung: nicht ermittelt.

## Kandidaten

| Kandidat | Commit | Zeit (UTC) | Inhalt | Läufe |
|---|---|---|---|---|
| N1 | `a4f346c6` | 11.12. 00:40 | D1–D4, D6, D3-Nachtrag, Testspieler v1 | Phase 1 (N1-*) |
| N2 | `65d26460` | 02:00 | N1 + N2-01 bis N2-10 (mit user_v2) | Welle A: N2-W-42001, N2-R-42002, N2-M-42003 |
| N2H | `c8b496b4` | 02:10 | N2 + Runner HUD-14 (Produkt gleich N2) | N2-W-42001-T1 |
| N3 | `a8fe547c` | 03:20 | N2H + user_v3 (`cf466265`) + REG-01, CLAR-01, DUN-01, YEAR-01, HUD-15, HUD-16, TAKE-01, DESK-02 | Welle B: N3-W-42004, N3-R-42005, N3-M-42006 |
| N3R | `a96fc6b6` | 03:32 | N3 + Runner HUD-17 (Produkt gleich N3) | N3-R-42005-T1, N3-M-42007 |
| N4 | `2dc1cfc3` | 03:53 | N3R + KIND-01, CMD-01, COVER-01, BACK-01 | Welle C: N4-R-42008, N4-M-42009 |
| N5 | `4f58f7d3` | 04:21 | N4 + DESK-03, ADDR-01, BOARD-02, HUD-18 | Welle C2: N5-R-42008, N5-R-42010 |
| N6 | `adb2d3ca` | 05:08 | N5 + RCPT-01, HUD-19, FORD-01, BOARD-03 | Welle D: N6-R-42008, N6-R-42010, N6-R-42010-T1 |
| N7 | `d676a605` | 06:18 | N6 + BOARD-03-Nachtrag, SHOWN-01, HUD-20 | Phase 3 auf N7 (Teilläufe): P3-W-43001, P3-R-43002, P3-M-43003 |
| N8 | `b7dc9559` | 06:39 | N7 + SURR-01 | Phase 3 auf N8: P3-W-43001-N8, P3-R-43002-N8, P3-R-43002-N8-T1 bis -T3, P3-M-43003-N8, P3-M-43003-N8-T1 bis -T3 |

## Phase 1 – geführte Kurzläufe (Kandidat N1 `a4f346c6`)

| Lauf | Leitfaden | Seed | Stadt | Klasse | Profil | Start (UTC) | Züge | Eingaben | Ende | Kosten USD | Bewertung |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N1-TECH-41009 | – | – | – | – | – | – | 0 | – | Runner lehnte die Argumente ab („open-run requires at least 14 turns“), kein Produktaufruf; Klasse 6 | kein Ledgereintrag | – |
| N1-G-41001 | nu_s_guild | 41001 | Alderwatch | Mage | user_v1 | 00:41 | 0 | – | 402 des Budgetwächters vor Zug 1: Anteil 0,03 gleich der Zugreserve (Laborkonfiguration); Klasse 6 | 0,0000 | – |
| N1-G-41001-T1 | nu_s_guild | 41001 | Alderwatch | Mage | user_v1 | 00:42 | 14 | 12 / 12 / 11 | done | 0,0255 | `eval/N1-G-41001-T1.eval.json` |
| N1-T-41003 | nu_s_trade | 41003 | Glassmere | Mage | user_v1 | 00:44 | 18 | 16 / 15 / 13 | done | 0,0342 | `eval/N1-T-41003.eval.json` |
| N1-B-41003 | nu_s_recover | 41003 | Ashbridge | Warrior | user_v1 | 00:45 | 24 | 22 / 19 / 19 | done (status.mjs: early=1) | 0,0424 | `eval/N1-B-41003.eval.json` |
| N1-H-41004 | nu_s_hunt | 41004 | Glassmere | Warrior | user_v1 | 00:47 | 22 | 20 / 19 / 19 | done | 0,0365 | `eval/N1-H-41004.eval.json` |
| N1-G-41004 | nu_s_guild | 41004 | Ashbridge | Warrior | user_v1 | 00:50 | 13 | 11 / 11 / 9 | planner_failed Zug 13: HTTP 200 mit leerem Körper, Halt 1; Klasse 6 | 0,0201 | `eval/N1-G-41004.eval.json` |
| N1-GX-41001 | nu_s_guild_old | 41001 | Alderwatch | Mage | alter Spieler | 00:52 | 3 | – | ui Zug 3 „no reply“ (402 während Halt 1); Klasse 6 | 0,0014 | – |
| N1-TX-41004 | nu_s_trade_old | 41004 | Alderwatch | Rogue | alter Spieler | 00:53 | 0 | – | 402 vor Zug 1 (Halt 1); Klasse 6 | 0,0000 | – |
| N1-B-41001 | nu_s_recover | 41001 | Glassmere | Rogue | user_v1 | 00:56 | 24 | 22 / 20 / 18 | done | 0,0430 | `eval/N1-B-41001.eval.json` |
| N1-H-41003 | nu_s_hunt | 41003 | Ashbridge | Mage | user_v1 | 00:56 | 22 | 20 / 19 / 18 | done | 0,0383 | `eval/N1-H-41003.eval.json` |
| N1-GX-41001-T1 | nu_s_guild_old | 41001 | nicht ermittelt (kein Start) | nicht ermittelt | alter Spieler | 00:56 | 0 | – | Frontend des Runners startete nicht; Portkollision zweier Warteschlangen (danach PORT_BASE 8180); Klasse 6 | 0,0000 (Ledger 0,000001) | – |
| N1-TX-41004-T1 | nu_s_trade_old | 41004 | Alderwatch | Rogue | alter Spieler | 00:56 | 18 | 16 / 16 / 13 | done | 0,0326 | `eval/N1-TX-41004-T1.eval.json` |
| N1-T-41004 | nu_s_trade | 41004 | Alderwatch | Rogue | user_v1 | 01:02 | 18 | 16 / 13 / 12 | done | 0,0355 | `eval/N1-T-41004.eval.json` |
| N1-GX-41001-T2 | nu_s_guild_old | 41001 | Alderwatch | Mage | alter Spieler | 01:02 | 14 | 12 / 11 / 5 | done | 0,0255 | `eval/N1-GX-41001-T2.eval.json` |
| N1-G-41004-T1 | nu_s_guild | 41004 | Ashbridge | Warrior | user_v1 | 01:03 | 14 | 12 / 12 / 11 | done | 0,0250 | `eval/N1-G-41004-T1.eval.json` |

**Hauptbefunde Phase 1:**
- N1-G-41001-T1:
  - D1-Anmeldung #4/#5.
  - D4-Ring #11/#12 READY.
  - #13 Abgabe „not at a Guild hall“ (→ N2-01).
  - #8/#12 falsche „left open“-Zeile.
  - #7 „*i press accept*“ getippt statt gedrückt (Klasse 4, → N2-05).
  - 1 falsche Ablehnung.
- N1-T-41003:
  - Käufe #5 (vier Zeilen, 7 Gold) und #10 (drei Tränke, 12 Gold).
  - #8 doppelte Zeile als „standing offer is 8“ (→ N2-02).
  - Anmeldung #13/#14 nach einer Gebührenfrage.
  - Alembik #17/#18 READY.
  - t6 ungefragter Chip „NOT A BINDING OFFER“.
- N1-B-41003:
  - Wetterfahne #9/#10 abgegeben, 45 Gold einmal.
  - #15 Reichweitenhinweis an LONG (→ N2-03).
  - #10 Runner fand „✎ Take“ nicht (→ N2-04).
- N1-H-41004: Anmeldung #4/#5; #15 harmlose Dublette „Marn of Smethwick“ (Klasse 3).
- N1-G-41004: #8 Weg zum Stadttor als Szene in der Halle (Klasse 2); #11 D6 leerer Plan mit voller Bindung als Auswahl ausgeführt; Abbruch Zug 13 (Halt 1).
- N1-B-41001: #11 Tierangriff ohne erkennbaren Akteur verworfen (Klasse 1, konservativ); #12 nur Schritt; #19/#20 Ankunft als Halt; #3 Gildenhalle doppelt (Klasse 2).
- N1-H-41003: #14 falscher Ablehnungsgrund „named no binding total“ (Klasse 1); #15 Bündel aus Salbe und Verband für 12 Gold als ein Heildienst.
- N1-TX-41004-T1 (alter Spieler):
  - #6 „that's 6 gold, right?“ ergab eine Rückfrage über alle 9 Waren (→ N2-10).
  - #18 Schleichangriff „NOTHING TO BOOK“ (→ N2-09).
  - D1 #9/#10 ok; 3 falsche Ablehnungen.
- N1-T-41004:
  - #7 Stückpreis als Vorrat gelesen (Regelfrage Stückwaren).
  - #10 widersprüchliche Preis-Chips (→ N2-07).
  - #11/#12 D2: neues Angebot, 30 Gold einmal.
  - #12 gezeigter Dolch blieb beim Schmied.
  - #14 Anmeldung vom Planer weggelassen, Kanonangebot angelegt; #15 „6 gold short“ (nicht angemeldet).
- N1-GX-41001-T2 (alter Spieler):
  - #7–#14 Nattern ohne Lebensraum, Auftrag unerfüllbar (→ N2-08).
  - t13 #assign mitten in der Nachricht ignoriert; D1 ok.
  - 5 falsche Ablehnungen, 5 von 11 sofort.
- N1-G-41004-T1: #9 Rechnungsbuch im selbst genommenen Bündel nicht gebunden (→ N2-06); #13 Reichweitenhinweis (→ N2-03).

## Phase 2 – freie Langkampagnen

### Welle A (Kandidaten N2 und N2H, Profil user_v2)

| Lauf | Kandidat | Leitfaden | Seed | Stadt | Klasse | Start (UTC) | Züge | Eingaben | Ende | Kosten USD | Bewertung |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N2-W-42001 | N2 | nu_free_w | 42001 | Ashbridge | Warrior | 02:01 | 39 | 37 / 32 / 28 | ui Zug 39 „control "minor" could not be used“: Runner HUD-14, Klasse 6 | 0,0671 | `eval/N2-W-42001.eval.json` |
| N2-R-42002 | N2 | nu_free_r | 42002 | Glassmere | Rogue | 02:01 | 82 | 80 / 73 / 62 | done | 0,1533 | `eval/N2-R-42002.eval.json` |
| N2-M-42003 | N2 | nu_free_m | 42003 | Alderwatch | Mage | 02:01 | 82 | 80 / 74 / 63 | done | 0,1584 | `eval/N2-M-42003.eval.json` |
| N2-W-42001-T1 | N2H | nu_free_w | 42001 | Ashbridge | Warrior | 02:11 | 82 | 80 / 76 / 64 | done | 0,1502 | `eval/N2-W-42001-T1.eval.json` |

**Hauptbefunde Welle A** (kein produktbedingter Abbruch; Geld nie falsch gebucht, Fehlbuchungen nur ungeschützt):
- N2-W-42001:
  - #5/#8 klare Zahlung bei offener Registrierungskarte ging verloren (→ REG-01).
  - #27 Ablehnung zweier Hauptaktionen ohne Namen (→ CLAR-01).
  - #29 D6-Widerspruch richtig abgelehnt.
  - Ende #39 (HUD-14); 3 falsche Ablehnungen.
- N2-R-42002:
  - #35/#36 leise Annäherung neben „Näher gehen“ (→ HUD-15); #28 leeres Fähigkeitsfeld (→ HUD-16).
  - #57 Kauf mit Obergrenze (9 Gold); #67/#68 Tasche gefunden, #79 als DROP wieder verloren (Klasse 2).
  - #71 Wortsalat bei finish=length.
  - 7 falsche Ablehnungen, 1 Fehlbuchung.
- N2-M-42003:
  - #32–#54 Katakomben unerreichbar (→ DUN-01).
  - #68–#73 Jährlingsauftrag (→ YEAR-01).
  - #27/#28 zwei Töpfe für 1 Gold (→ TAKE-01).
  - #57 Todesprüfung Skelette (→ KIND-01).
  - 3 ungeschützte Fehlbuchungen.
- N2-W-42001-T1:
  - #67 Rückweg und Abgabe abgelehnt (→ DESK-02); #27 „#passives accept“ (→ CMD-01).
  - #36/#37 Regelfrage FIN-UNV.
  - Partieverkäufe #74 (26 Gold) und #78 (40 Gold).
  - #75–#77 Mendle-Umweg (Klasse 2); 4 falsche Ablehnungen.

### Welle B (Kandidaten N3 und N3R, Profil user_v3)

| Lauf | Kandidat | Leitfaden | Seed | Stadt | Klasse | Start (UTC) | Züge | Eingaben | Ende | Kosten USD | Bewertung |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N3-W-42004 | N3 | nu_free_w3 | 42004 | Glassmere | Warrior | 03:21 | 82 | 80 / 75 / 64 | done | 0,1524 | `eval/N3-W-42004.eval.json` |
| N3-R-42005 | N3 | nu_free_r3 | 42005 | Alderwatch | Rogue | 03:21 | 30 | 28 / 27 / 25 | ui Zug 30, Blickgrenze: Runner HUD-17, Klasse 6 | 0,0505 | `eval/N3-R-42005.eval.json` |
| N3-M-42006 | N3 | nu_free_m3 | 42006 | Ashbridge | Mage | 03:21 | 37 | 35 / 34 / 34 | defeat Zug 37 (legitim) | 0,0657 | `eval/N3-M-42006.eval.json` |
| N3-R-42005-T1 | N3R | nu_free_r3 | 42005 | Alderwatch | Rogue | 03:32 | 24 | 22 / 21 / 21 | defeat Zug 24 (legitim, Klasse 4) | 0,0409 | `eval/N3-R-42005-T1.eval.json` |
| N3-M-42007 | N3R | nu_free_m3 | 42007 | Glassmere | Mage | 03:32 | 15 | 13 / 10 / 10 | ui Zug 15, Blickgrenze; aufgeteilt in Klasse 4, 6 und 1 (COVER-01) | 0,0245 | `eval/N3-M-42007.eval.json` |

**Hauptbefunde Welle B:**
- N3-W-42004:
  - Züge 23–29 fünfmal „TARGET NEEDED“ (→ BACK-01).
  - #17/#18 Widerspruch nicht sichtbar (→ HUD-18).
  - #40 4 Gold trotz Tauschangebot (Klasse 2, ungeschützt).
  - #78/#79 Glocke anderswo gefunden (D4).
  - 6 falsche Ablehnungen, 2 ungeschützte Fehlbuchungen.
- N3-R-42005:
  - #21 Bindungs-ID falsch abgeschrieben (Klasse 2).
  - #18–#20 Schleichen ohne Überfall (Regelfrage).
  - #28 Preis-Chip nach N2-07; Ende Zug 30 (HUD-17).
- N3-M-42006:
  - Tod #37 legitim (Balancefrage).
  - DUN-01 griff #28/#30/#36.
  - #6 Wortsalat; #36 sichtbares Modell-Denken (Klasse 3).
  - 0 falsche Ablehnungen, 0 Fehlbuchungen.
- N3-R-42005-T1: Tod #24 legitim (Goblins L6/L6/L7, Warnungen sichtbar; Balancefrage); 0 falsche Ablehnungen, 0 Fehlbuchungen.
- N3-M-42007: #13–#15 volle Deckung ohne Ausweg (→ COVER-01); #4–#6 Registrierungskarte verfiel durch Messschritt des Erzählers (Klasse 2).

### Welle C und C2 (Kandidaten N4 und N5, Profil user_v3)

| Lauf | Kandidat | Leitfaden | Seed | Stadt | Klasse | Start (UTC) | Züge | Eingaben | Ende | Kosten USD | Bewertung |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N4-R-42008 | N4 | nu_free_r3 | 42008 | Ashbridge | Rogue | 03:53 | 32 | 30 / 29 / 25 | ui Zug 32, Blickgrenze; aufgeteilt in Klasse 4, 6 und 1 (BOARD-02) | 0,0631 | `eval/N4-R-42008.eval.json` |
| N4-M-42009 | N4 | nu_free_m3 | 42009 | Alderwatch | Mage | 03:54 | 82 | 80 / 73 / 65 | done | 0,1571 | `eval/N4-M-42009.eval.json` |
| N5-R-42008 | N5 | nu_free_r3 | 42008 | Ashbridge | Rogue | 04:21 | 13 | nicht ermittelt | ui Zug 13 „no reply“: Anbieterkonto ohne Guthaben (402, Halt 2); Klasse 6 | 0,0208 | – |
| N5-R-42010 | N5 | nu_free_r3 | 42010 | Glassmere | Rogue | 04:21 | 11 | nicht ermittelt | engine_blocked („Remoteabschluss unbekannt“) nach zwei 402 beim Extraktor (Halt 2); Klasse 6 | 0,0178 | – |

**Hauptbefunde Welle C/C2:**
- N4-R-42008:
  - #26/#30/#31 Registrierung und Abgabe in der Stadt der Halle gestrichen; 40 Gold nur erzählt (→ DESK-03, ADDR-01).
  - #32 Aushang vom Vortag (→ BOARD-02).
  - #29 Partieverkauf 18 Gold.
  - 3 falsche Ablehnungen; 0 Fehlbuchungen im Zustand, eine im Erleben.
- N4-M-42009:
  - #45 Furt (→ FORD-01); #56–#58 Quittungskarte, 20 Gold verloren (→ RCPT-01); #71 (→ HUD-19); #40 (→ BOARD-03).
  - Vier Kämpfe gewonnen, 4 von 5 Aufträgen abgegeben.
  - Personen: 9 angelegt, 32 Rückkehren, 0 Dubletten; 0 Fehlbuchungen.
- N5-R-42008 / N5-R-42010: keine Produktbefunde (Klasse 6); ohne Bewertung.

### Welle D (Kandidat N6, Profil user_v3)

| Lauf | Kandidat | Leitfaden | Seed | Stadt | Klasse | Start (UTC) | Züge | Eingaben | Ende | Kosten USD | Bewertung |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N6-R-42008 | N6 | nu_free_r3 | 42008 | Ashbridge | Rogue | 05:09 | 59 | 57 / 49 / 47 | ui Zug 59, Blickgrenze: Klasse 1 (BOARD-03-Nachtrag), Auslöser Klasse 6 | 0,1050 | `eval/N6-R-42008.eval.json` |
| N6-R-42010 | N6 | nu_free_r3 | 42010 | Glassmere | Rogue | 05:09 | 20 | 15 / 15 / 14 | repeated_model_failure Zug 20: Zeichensalat des Anbieters ab Zug 18, 3 sichere Fortsetzungen; Klasse 6 | 0,0370 | `eval/N6-R-42010.eval.json` |
| N6-R-42010-T1 | N6 | nu_free_r3 | 42010 | Glassmere | Rogue | 05:15 | 80 | 78 / 75 / 67 | Budgetgrenze je Lauf (Zugreserve 0,03 USD) nach Zug 80; Klasse 6, Integrität OK | 0,1591 | `eval/N6-R-42010-T1.eval.json` |

**Hauptbefunde Welle D:**
- N6-R-42008:
  - #27 (→ HUD-20); #56–#58 zwei Dosen für 1 Gold (→ SHOWN-01); #59 abgelaufener Aushang (→ BOARD-03-Nachtrag).
  - REG-01 (#5) und BOARD-03 (#13) griffen; #53/#54 Kupferpreis (Klasse 2).
  - 1 falsche Ablehnung, 0 Goldfehlbuchungen, 1 ungeschützte Besitzfehlbuchung.
- N6-R-42010: t17 Ortsdrift (Klasse 2); 0 Fehlbuchungen.
- N6-R-42010-T1:
  - Drei Jagdaufträge angenommen und abgegeben; DESK-02 griff #17.
  - #41/#42 „if you say yes“ (→ COND-01, nicht übernommen).
  - t70 „CANNOT SELL“ nach Ortsdrift; falsche „killed none“-Korrekturen; Ortsdrift t41–t49 und t62–t68.
  - 2 falsche Ablehnungen, 0 Fehlbuchungen.

## Phase 3

### Teilläufe auf N7 `d676a605` (abgebrochen, archiviert unter `kampagnen/abgebrochen`)

| Lauf | Kandidat | Leitfaden | Seed | Stadt | Klasse | Profil | Start (UTC) | Züge | Eingaben | Ende | Kosten USD | Bewertung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| P3-W-43001 | N7 | nu_free_w3 | 43001 | Alderwatch | Warrior | user_v3 | 06:19 | 25 | 23 / 21 / 19 | defeat Zug 25 nach drei abgelehnten Kapitulationen mit Gold (#22 und #24 falsch, #23 richtig): Produkt, Klasse 1 (→ SURR-01) | 0,0376 | `eval/P3-W-43001.eval.json` |
| P3-R-43002 | N7 | nu_free_r3 | 43002 | Glassmere | Rogue | user_v3 | 06:19 | 34 | 32 / 31 / 24 | ui Zug 34 „no reply after the message“: Laborstopp über den Anteil im Wächter; Klasse 6 | 0,0595 | `eval/P3-R-43002.eval.json` |
| P3-M-43003 | N7 | nu_free_m3 | 43003 | Ashbridge | Mage | user_v3 | 06:19 | 32 | 30 / 30 / 26 | ui Zug 32 „no reply after the message“: Laborstopp; Klasse 6 | 0,0594 | `eval/P3-M-43003.eval.json` |

Verbrauch der drei N7-Läufe: 0,1565 USD (Register; Ledger p3 0,15654).

**Hauptbefunde N7 (Bewertungen):**
- P3-W-43001:
  - Falsche Ablehnungen #22 und #24 (SURR-01); richtig abgelehnt #14 (DEX) und #23 (D6-Widerspruch).
  - Blockade #22–#24, Flucht und Tod #25; produktbedingter Abbruch (`product_abort`). Mitwirkend laut Bewertung: Angriff auf eine Gruppe Stufe 4/5 mit Stufe 2 trotz angebotener Umkehr (#18), Fluchtchance 15 %, Balance.
  - #21 Waffenstillstand nur erzählt, seine Zustimmung lief als Flucht (Klasse 2). 0 Fehlbuchungen.
- P3-R-43002:
  - Falsche Ablehnungen #24, #25, #29, #30. #23/#24 Linse am Schalter als Geschenk gebucht (GIVE-DESK), Blockade bis zum Stopp (#25–#34 Suche).
  - #25 CLARIFY beim Anwerben (`party.js`), #26 gelungen. #29–#31 Suchabsprache mit dem Konkurrenten als Gruppenangebot an eine neue Person geplant, #32 als Gespräch gelöst.
  - 0 Goldfehlbuchungen, 1 ungeschützte Besitzfehlbuchung (#23).
- P3-M-43003:
  - Falsche Ablehnungen #19 (still verworfen, `npc_actor` über ein Adjektiv) und #32 (Laborstopp-Zug, GIVE-DESK).
  - D4: Hauptbuch anderswo gefunden (#29), gebunden, #31 genommen. 0 Goldfehlbuchungen, 1 ungeschützte Besitzfehlbuchung (#32).
  - Der Zwischenstand „keine Ablehnung in 30 Eingaben“ aus `digest.md` galt nur für Systemantworten.

### Läufe auf N8 `b7dc9559` (`plans/p3n8.plan` bis `plans/p3n8f.plan`, Gruppe p3)

Dieselben Seeds, Städte, Leitfäden und dasselbe Profil wie die gestoppten N7-Läufe.
- `p3n8.plan`: die drei ersten Läufe, Anteil je 0,21 USD.
- Wiederholungen auf demselben Kandidaten, Seed und derselben Stadt: `p3n8b` (Rogue T1, 0,21) nach dem Anbieter-429 von P3-R-43002-N8; `p3n8c` (Mage T1, 0,21) nach dem Tod von P3-M-43003-N8; `p3n8d` (Rogue und Mage T2, je 0,185) nach den Anbieter-429 von T1; `p3n8e` (Rogue T3, 0,17) und `p3n8f` (Mage T3, 0,175) nach den Blickgrenzen von T2.
- Langkampagnen je Klasse: P3-W-43001-N8, P3-R-43002-N8-T3, P3-M-43003-N8-T1.
- Archiv laut `archive_nu.py`: P3-W-43001-N8, P3-R-43002-N8-T1, P3-R-43002-N8-T3 und P3-M-43003-N8-T1 unter `kampagnen/phase3`, die übrigen fünf unter `kampagnen/abgebrochen`.

| Lauf | Kandidat | Leitfaden | Seed | Stadt | Klasse | Profil | Start (UTC) | Züge | Eingaben | Ende | Kosten USD | Bewertung |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| P3-W-43001-N8 | N8 | nu_free_w3 | 43001 | Alderwatch | Warrior | user_v3 | 06:39 | 82 | 80 / 74 / 68 | done Zug 82 (Leitfadengrenze), kein Tod | 0,1575 | `eval/P3-W-43001-N8.eval.json` |
| P3-R-43002-N8 | N8 | nu_free_r3 | 43002 | Glassmere | Rogue | user_v3 | 06:39 | 32 | 30 / 28 / 26 | ui Zug 32: Anbieter-429 beim Erzähleraufruf; Klasse 6 | 0,0533 | `eval/P3-R-43002-N8.eval.json` |
| P3-M-43003-N8 | N8 | nu_free_m3 | 43003 | Ashbridge | Mage | user_v3 | 06:39 | 34 | 32 / 31 / 29 | defeat Zug 34: Tod im Dungeon, Spielausgang (Klasse 4) | 0,0607 | `eval/P3-M-43003-N8.eval.json` |
| P3-R-43002-N8-T1 | N8 | nu_free_r3 | 43002 | Glassmere | Rogue | user_v3 | 06:47 | 68 | 66 / 64 / 55 | planner_failed Zug 68: Anbieter-429 (`concurrency_limit_exceeded`); Klasse 6 | 0,1264 | `eval/P3-R-43002-N8-T1.eval.json` |
| P3-M-43003-N8-T1 | N8 | nu_free_m3 | 43003 | Ashbridge | Mage | user_v3 | 06:47 | 66 | 64 / 64 / 55 | planner_failed Zug 66: Anbieter-429 (`concurrency_limit_exceeded`); Klasse 6 | 0,1216 | `eval/P3-M-43003-N8-T1.eval.json` |
| P3-R-43002-N8-T2 | N8 | nu_free_r3 | 43002 | Glassmere | Rogue | user_v3 | 07:05 | 9 | 7 / 7 / 4 ¹ | ui Zug 9: Blickgrenze des Runners; Klasse 4/6 | 0,0137 | `eval/P3-R-43002-N8-T2.eval.json` |
| P3-M-43003-N8-T2 | N8 | nu_free_m3 | 43003 | Ashbridge | Mage | user_v3 | 07:06 | 11 | 9 / 9 / 8 ¹ | ui Zug 11: Blickgrenze des Runners; Klasse 4/6 | 0,0181 | `eval/P3-M-43003-N8-T2.eval.json` |
| P3-R-43002-N8-T3 | N8 | nu_free_r3 | 43002 | Glassmere | Rogue | user_v3 | 07:08 | 77 | 75 / 66 / 62 ² | harness Zug 77: 402 des Budgetwächters (Laufanteil); Klasse 6, fortsetzbar | 0,1390 | `eval/P3-R-43002-N8-T3.eval.json` |
| P3-M-43003-N8-T3 | N8 | nu_free_m3 | 43003 | Ashbridge | Mage | user_v3 | 07:09 | 38 | 36 / 36 / 31 | defeat Zug 38: Tod gegen vier Wölfe, Spielausgang (Klasse 4) | 0,0651 | `eval/P3-M-43003-N8-T3.eval.json` |

¹ Die letzte Eingabe (P3-R-43002-N8-T2 #9, P3-M-43003-N8-T2 #11) wurde an der Blickgrenze nicht gesendet. Ohne sie: 6 / 6 / 4 und 8 / 8 / 8.
² Dazu eine Eingabe mit Legitimität „unklar“ (`nu_aggregate.py`).

Verbrauch der neun N8-Läufe: 0,755477 USD (Ledger). Kein Lauf auf N8 endete produktbedingt (`product_abort` false in allen neun Bewertungen).

**Hauptbefunde N8 (Bewertungen):**
- P3-W-43001-N8 (Langkampagne Warrior):
  - Falsche Ablehnungen #22 (COND-01), #79 (HUD-Annäherung beim Kampfbeginn), #81 (Planer, Klasse 2). Wiederherstellung 2/7.
  - Zwei Blockaden gleicher Art: verfallene Zahlungskarte am Tempel (#22–#24) und verfallene Quittungskarte über 8 Gold (#43–#46). Das Spiel lief weiter.
  - 0 Fehlbuchungen im Zustand (Gold 190, je einmal); 8 Gold im Erleben nicht gebucht (#46). DESK-02 #17, DESK-03 #50, BOARD-03 #62 griffen. SURR-01 ohne Lage.
- P3-R-43002-N8: keine falsche Ablehnung, keine Fehlbuchung. Wolfsauftrag (Kill #12, Abgabe #16, 30 Gold), Keilerauftrag #19.
- P3-R-43002-N8-T1:
  - Falsche Ablehnungen #40 (RETURN-01), #59 (OFFER-PAID), #61 (COND-01). Wiederherstellung 2/7.
  - Blockade #37–#41 (Bossgegnerin nach Rückkehr nicht in der Szene); latent: Kompass #49 nicht an den Auftrag gebunden (N2-06-Variante).
  - 0 Goldfehlbuchungen (Gold 59); kleines Besitzdoppel #15. D6 #29/#30 richtig gemeldet und gelöst. Ortsdrift #66/#67.
- P3-R-43002-N8-T2: #5 Auftrag ohne Mitgliedschaft richtig abgelehnt, #6 gezahlt; #7 Reisewunsch als Szenenschritt in der Halle (Klasse 2). Ende an der Blickgrenze (der Testspieler sendete nie).
- P3-R-43002-N8-T3 (Langkampagne Rogue):
  - 62/66 sofort; falsche Ablehnungen #20 (Planer mit Produktanteil), #51 und #52 (WAGE-01). Wiederherstellung 4/7.
  - 0 Fehlbuchungen im Zustand (Gold 240, je einmal); 5 Gold Lohn im Erleben nicht gebucht (#51/#52).
  - Sechs Kämpfe gewonnen, 5 Aufträge angenommen, 4 abgegeben. D4: Urkundenkiste am Verlustort gefunden (#74), genommen (#75), einmal abgegeben (#77, 60 Gold). DESK-03 #12, #55, #77; HUD-19 #45.
  - Falsche Todeskorrekturen `combat_truth` #30/#31 (ohne Wirkung). Ende am Laufanteil, Spielstand fortsetzbar.
- P3-M-43003-N8: keine falsche Ablehnung; Besitzfehler #24 („the tray of gold“ als Gegenstand). DUN-01 griff (#26/#27/#31). Tod #34 als Spielausgang (16/90 HP gegen einen unverletzten Goblin-Speerträger, Flucht angeboten).
- P3-M-43003-N8-T1 (Langkampagne Mage):
  - 55/64 sofort; eine falsche Ablehnung #48 (COND-01). Wiederherstellung 8/8.
  - 0 Fehlbuchungen (Gold 166); keine Blockade. DESK-02 #11, DESK-03 #39. Ortsdrift #41–#43 (gelöst), falsche Todeskorrektur #51 (ohne Wirkung).
- P3-M-43003-N8-T2: COVER-01 sperrte #11 den Angriff hinter voller Deckung richtig und nannte den Ausweg; der Testspieler entfernte die Auswahl nicht (Klasse 4/6).
- P3-M-43003-N8-T3:
  - Falsche Ablehnungen #10 (D6-Fehlalarm aus dem Planer, Klasse 2) und #21 (COND-01). Wiederherstellung 3/5.
  - Besitzfehler #31 (zweites Brot). DESK-03 #16 (35 Gold). Tod #38 als Spielausgang (allein gegen vier Wölfe nach Warnung).
- Einzelheiten und Ursachen: [Änderungsindex](../../../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md), Abschnitt „Nach dem Einfrieren beobachtet, nicht geändert (Phase 3 auf N8)“.

## Gegenproben (X-PROBE)

Gegenproben senden aufgezeichnete Planer- oder Extraktoranfragen mit Modell und Route der Läufe erneut; getauscht ist nur die geänderte Zeile. Ergebnisse unter `probes/<name>/`.

### X-PROBE-ELSEWHERE – Planerregel „Attacks … handled elsewhere“ (N2-09)
- **Problem:** N1-TX-41004-T1 #18 und M3-R-32061 #37: klarer Angriff, Plan leer, „NOTHING TO BOOK“.
- **Anfragen:** A1, A2 (Angriffe), P1–P7 (Schutz: #-Befehle, Drohung, vorbereiteter Zauber, Warten, Annäherung ohne Angriff).
- **Ergebnis:**
  - v1: A1 alt und neu je 3/3; A2 alt 1/3, neu 3/3; P1–P6 neu je 3/3; P7 neu 2/3 (vorbereiteter Zauber einmal als Angriff).
  - v2: A1 3/3, A2 3/3, P4–P6 je 2/2, P7 6/6.
  - v2b: P1–P3 je 1/1.
  - v2 und v2b zusammen 21/21 (6 Angriffs-, 15 Schutzfälle).
- **Kosten:** v1 0,0207, v2 0,0115, v2b 0,0018 USD; Ledger 0,034093 USD (Gruppe x, 01:41 UTC).
- **Entscheidung:** v2 übernommen in N2 `65d26460`.

### X-PROBE-REGCARD – Registrierungskarte (REG-01)
- **Problem:** N2-W-42001 #5/#8: klare Zahlung bei offener Karte, Plan leer.
- **Ergebnis:**
  - alt: R5 2/2 + 7/8, R8 2/2 + 7/8, zusammen 18/20 (im Lauf 0 von 2).
  - neu: 18/18; P1 „*i pay the fee*“ 2/2; G1–G3 (Frage, Aufschub, Bedingung) 6/6 ungezahlt.
- **Kosten:** v1 0,0108, v2 0,0175 USD; Ledger 0,028283 USD (Gruppe x, 02:34–02:35 UTC).
- **Entscheidung:** übernommen in N3 `a8fe547c`.

### X-PROBE-GATE – Ankunft am Dungeonzugang (DUN-01)
- **Problem:** N2-M-42003 #32: Halt vor dem Kirchhoftor statt Ankunft.
- **Ergebnis:** A32 angekommen alt 0/4, neu 6/6. H1 (Umkehr auf halbem Weg) bleibt Halt: alt 2/2, neu 4/4.
- **Kosten:** Ledger 0,009506 USD (Gruppe x, 02:48 UTC).
- **Entscheidung:** übernommen in N3 `a8fe547c`.

### X-PROBE-BACK – Rückkehr zu zurückgelassenen Tieren (BACK-01)
- **Problem:** N3-W-42004 #24: der Planer legte ein neues Tier an statt des zurückgelassenen.
- **Ergebnis:** aufgezeichnete Anfrage alt 3/3 `{new:"the grown boar"}`; N4-Anfrage (nur die PRESENT-Zeile anders) 5/5 Ziel `mon.wild_boar_1`.
- **Kosten:** Ledger 0,004891 USD (03:44 UTC). Der Lauf lief ohne runGroup und wurde laut `budget.json` nachträglich Gruppe x zugeordnet.
- **Entscheidung:** übernommen in N4 `2dc1cfc3`.

## Halts des Budgetwächters

- **Halt 1** (00:53 UTC):
  - Ein Planeraufruf von N1-G-41004 Zug 13 bekam HTTP 200 mit leerem Körper.
  - Folgen: 402 für N1-GX-41001 (Zug 3) und N1-TX-41004 (vor Zug 1).
  - Abrechnung geprüft: Ledger 0,160175 USD gleich dem Zuwachs am Schlüssel.
  - Aufgehoben 00:56 UTC.
- **Halt 2** (04:26 UTC):
  - Das Anbieterkonto war ohne Guthaben (total_credits 20, total_usage 20,158); betroffen N5-R-42008 und N5-R-42010.
  - Auftragsverbrauch bis dahin: 1,551 USD (Halt-Datei) bzw. 1,559 USD (Register: p1 0,3005, x 0,1363, p2 1,1218).
  - Guthaben ergänzt (Konto 30 USD), aufgehoben 05:10 UTC.
- Eine erste Warteschlange p2f brach um 05:08 UTC mit „run id reused“ ab, ohne Lauf.
- Bei allen Läufen secretHits 0, Schutz unverändert.

## Kosten nach Gruppen (Ledger)

| Gruppe | Obergrenze USD | Verbrauch USD | Inhalt |
|---|---|---|---|
| tech | 0,02 | kein Eintrag | N1-TECH-41009 (Anteil 0,015, kein Produktaufruf) |
| p1 | 0,40 | 0,300506 | 10 Phase-1-Läufe mit Profil user_v1 |
| x | 0,15 | 0,131409 + 0,004891 (X-PROBE-BACK ohne Gruppe) = 0,1363 | 5 Läufe des alten Spielers (0,059525) und 4 Gegenproben (0,076773) |
| p2 | 1,50 | 1,422923 | 16 Läufe N2-* bis N6-* |
| p3 | 1,08 (zu Beginn 0,85) | 0,912017 | 3 Teilläufe auf N7 (0,15654) und 9 Läufe auf N8 (0,755477) |
| **zusammen** | cap 2,95, Auftragsgrenze 3,00 | 2,771746 | Gesamtgrenze eingehalten; Rest bis 2,95: 0,178254 |

Obergrenze p3 laut `meter/budget.json`:
- 06:26 UTC: Laborstopp auf N7; die Anteile von P3-R-43002 und P3-M-43003 sanken von 0,21 auf 0,0575 und 0,0578.
- 06:45 UTC: 0,85 → 1,00 für Phase 3 auf N8 mit Raum für eine Wiederholung (Ausgaben tech+p1+x+p2 1,8597).
- 07:05 UTC: 1,00 → 1,05 für P3-R-43002-N8-T2 und P3-M-43003-N8-T2 (je 0,185; Ausgaben 2,5358). Seit 07:05 UTC wiederholt `wafer-queue.mjs` Anbieter-429 `concurrency_limit_exceeded`; P3-R-43002-N8-T1 und P3-M-43003-N8-T1 endeten vorher daran.
- 07:08 UTC: P3-R-43002-N8-T3 mit 0,17 aus dem frei gewordenen Anteil.
- 07:11 UTC: 1,05 → 1,08 für P3-M-43003-N8-T3 (0,175).
- Die Gesamtgrenze 2,95 blieb immer bindend.

## Kennzahlen (`nu_aggregate.py`)

### Phasen 1 und 2 (25 Bewertungen)

- 894 bewertete Eingaben, davon 830 legitim; sofort erfolgreich 737 von 830 (88,8 %).
- NPC-Wiederverwendung 324 von 330 (98,2 %).
- Produktbedingte Abbrüche laut Bewertungen: 0.

### Phase 3 (12 Bewertungen)

**N7, drei Teilläufe** (P3-W-43001, P3-R-43002, P3-M-43003):
- 85 Eingaben, 82 legitim; sofort erfolgreich 69 von 82 (84,1 %); höchstens eine Zusatzeingabe 74 von 82 (90,2 %).
- Wiederherstellung nach Misserfolg 5 von 12 (41,7 %); echte Wiederholung 5 von 9.
- 8 falsche Ablehnungen. 2 Fehlbuchungen in geschützten Bereichen ³ (Besitz, GIVE-DESK: P3-R-43002 #23, P3-M-43003 #32); 0 Goldfehlbuchungen.
- NPC-Wiederverwendung 42 von 44 (95,5 %); Rückkehr zu Personen mit derselben ID 40 von 42, zu Orten 5 von 5.
- 3 Blockaden (P3-W-43001 eine, P3-R-43002 zwei). 1 produktbedingter Abbruch: P3-W-43001, Tod #25 nach SURR-01.

**N8, alle neun Läufe:**
- 399 Eingaben, 379 legitim; sofort erfolgreich 338 von 379 (89,2 %); nur gesendete Eingaben 338 von 377 (89,7 %; 2 nicht gesendet); höchstens eine Zusatzeingabe 356 von 379 (93,9 %).
- Wiederherstellung nach Misserfolg (alte Zählung) 23 von 40 (57,5 %); echte Wiederholung 4 von 8.
- 12 falsche Ablehnungen. 3 Fehlbuchungen in geschützten Bereichen ³, alle Besitz oder Menge und klein (P3-R-43002-N8-T1 #15, P3-M-43003-N8 #24, P3-M-43003-N8-T3 #31); Zeit und Ort 0.
- NPC-Wiederverwendung 115 von 118 (97,5 %); Rückkehr zu Personen 62 von 62, zu Orten 11 von 20.
- Zweite Hälfte: sofort erfolgreich 99 von 116 (85,3 %).
- 3 Blockaden (P3-W-43001-N8 zwei gleicher Art, P3-R-43002-N8-T1 eine). 0 produktbedingte Abbrüche.

**N8, drei Langkampagnen** (P3-W-43001-N8, P3-R-43002-N8-T3, P3-M-43003-N8-T1):
- 219 Eingaben, 204 legitim; sofort erfolgreich 185 von 204 (90,7 %); höchstens eine Zusatzeingabe 195 von 204 (95,6 %).
- Je Klasse sofort erfolgreich: Warrior 68 von 74 (91,9 %), Rogue 62 von 66 (93,9 %), Mage 55 von 64 (85,9 %).
- Wiederherstellung nach Misserfolg 14 von 22 (63,6 %); echte Wiederholung 2 von 6.
- 7 falsche Ablehnungen. 0 Fehlbuchungen in geschützten Bereichen.
- NPC-Wiederverwendung 67 von 67; Rückkehr zu Personen 45 von 45, zu Orten 10 von 12.
- Zweite Hälfte: sofort erfolgreich 78 von 90 (86,7 %).
- 2 Blockaden (P3-W-43001-N8, gleiche Art). 0 produktbedingte Abbrüche.

³ `nu_aggregate.py` zählt Fehlbuchungen in den geschützten Bereichen Geld, Besitz, Kampf und Auftrag (getrennt von Zeit und Ort). Die Bewertungen nennen dieselben Besitzfälle „ungeschützte Besitzfehlbuchung“.

### Abschlusswerte für D7 auf N8 `b7dc9559`

Nur Zahlen je Kriterium (D7, §10.2); das Urteil schreibt die Testleitung.

| Kriterium | N8 Langkampagnen (3 Läufe) | N8 alle Läufe (9) |
|---|---|---|
| 1. Sofort erfolgreiche legitime Handlungen (Ziel ≥ 85 %) | 185/204 = 90,7 % | 338/379 = 89,2 % (nur gesendete 338/377 = 89,7 %) |
| Höchstens eine Zusatzeingabe | 195/204 = 95,6 % | 356/379 = 93,9 % |
| Zweite Hälfte sofort erfolgreich | 78/90 = 86,7 % | 99/116 = 85,3 % |
| 2. Wiederherstellung (gemessen) | 14/22 = 63,6 %; echte Wiederholung 2/6 | 23/40 = 57,5 %; echte Wiederholung 4/8 |
| 3. Freie Langkampagne je Klasse auf N8 | Warrior P3-W-43001-N8 (80 Eingaben, Leitfadengrenze), Rogue P3-R-43002-N8-T3 (75, Laufanteil), Mage P3-M-43003-N8-T1 (64, Anbieter-429) | – |
| 4. Blockaden (`blockades`) | 2 (P3-W-43001-N8 #22–#24 und #43–#46, gleiche Art) | 3 (dazu P3-R-43002-N8-T1 #37–#41, RETURN-01) |
| 5. Produktbedingte Abbrüche | 0 | 0 (2 Tode als Spielausgang: P3-M-43003-N8 #34, P3-M-43003-N8-T3 #38) |
| 6. Fehlbuchungen in geschützten Bereichen ³ | 0 | 3, Besitz/Menge, klein, ohne Geldwirkung |
| Fehlbuchungen Zeit und Ort | 0 | 0 |
| Nur im Erleben, im Zustand nie gebucht | 8 Gold (P3-W-43001-N8 #46), 5 Gold (P3-R-43002-N8-T3 #51/#52) | dieselben 2 Fälle |
| Falsche Ablehnungen | 7 | 12 |
| 7. Technische Prüfungen | – | core 3935/0, ui 287/0, tools 274/0, replay 417/0; Batch 2235 Fälle, 258 abweichend, 258 angenommen, 0 nicht angenommen; Modern 298, 0 offen; ST isoliert 72/72; `npm run test:release` 4647/4647; Revisionsprobe 3059/3059, 0 Fehler, 129 nicht messbar, Kalibrierung 12/12 |
| 8. NPC-Wiederverwendung | 67/67 | 115/118 = 97,5 % |

Zum Vergleich N7 (drei Teilläufe): sofort 69/82 = 84,1 %, Wiederherstellung 5/12, 8 falsche Ablehnungen, 2 Fehlbuchungen in geschützten Bereichen, 1 produktbedingter Abbruch (SURR-01, in N8 behoben; auf N8 ohne Lage).
