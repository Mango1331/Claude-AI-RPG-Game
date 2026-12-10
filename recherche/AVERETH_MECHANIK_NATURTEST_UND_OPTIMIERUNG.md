# Avereth – Mechanik-Naturtest und Optimierung: Abschlussbericht

Stand: 10. Dezember 2026, 22:42 UTC. Branch `experiment/287-architecture-simplification`; das ist ein Experiment, keine reguläre Engineversion und keine Produktübernahme. Ausgangscommit `a989a370` (Umsetzung N1–N10), Vergleichsreferenz A0 `851f6278`. **Empfohlener Endstand: K17 `3eb7dc23b8a699b11605e9e3c7b3d15fcb6c606c`.**

Begleitdokumente: [Phase 1 (Zwischenbericht)](AVERETH_MECHANIK_NATURTEST_PHASE_1.md) · [kumulativer Änderungsindex](AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md) · Archiv mit Originalen, Bewertungen und Experimentregister: [`testrun_10b/openrouter-20261210-mechanik-naturtest/`](../testrun_10b/openrouter-20261210-mechanik-naturtest/README.md).

**Modell und Route:** `z-ai/glm-5.3-flash`, Reasoning low, über OpenRouter mit der Route `wafer/us`; kein Fallback, kein Modellwechsel. Featherless wurde nicht aufgerufen. Das persönliche SillyTavern-Profil blieb unberührt: Jeder Lauf las seine Einstellungen aus der markierten Sandbox `/tmp/avereth-st-sandbox` und lief in einer eigenen isolierten Instanz `/tmp/avereth-live-<Lauf>-…`. Jeder Runner meldete am Ende „profile unchanged: true“ und „secret scan: clean“.

**Budget:** Auftragsgrenze 3,00 USD, operative Grenze 2,95 USD, ein globaler Wächter mit Reservierung vor jeder Anfrage. Verbraucht laut Ledger: **2,860810 USD** (Abschnitt 10).

## Kurzfassung

1. **Ergebnisse:**
   - 61 Lauf-IDs, davon 54 gewertet, mit 1421 gewerteten Eingaben über vier Phasen.
   - Sofort erfolgreich: 70,6 % auf dem Ausgang `a989a370`, 81,3 % in den Langkampagnen K1–K15, 85,1 % auf dem Endstand K17/K18.
   - Wiederhergestellt (Nenner: Gelegenheiten): 29,8 % auf dem Ausgang, 37,4 % in den Langkampagnen, 38,9 % auf dem Endstand (7/18, kleine Zahlen).
   - NPC-Wiederverwendung: 70 % → 78,5 % → 87,5 %.
   - Produktabbrüche: 1 auf `a989a370`, danach 0.

   **Die Zielwerte §13.10.2 (≥ 95 %, ≥ 99 %, 0 Fehlbuchungen, ≥ 90 %) werden in keiner Gruppe erreicht.**
2. **Vergleich mit dem Architektur-Naturtest:**
   - Über alle Langkampagnen gleiches Niveau: 81,3 % gegen 80,4 %.
   - Die späten Langkampagnen K13–K15 liegen deutlich darüber: 86,8 %, erste Hälfte 93,0 %.
   - Seine zwei schwersten Blockaden sind behoben: die Jagdzählung und der Kampfeinstieg mit Annäherung (1/8 → 25/33).
3. **Langkampagnen:**
   - Mindestens zwei Kampagnen je Klasse mit 78–80 Eingaben.
   - Alle sind spielbar mit Reibung und fortsetzbar, keine blockiert.
   - In der zweiten Hälfte nimmt die Weltdrift zu: doppelte Personen, Zimmer als Orte, Handelsketten.
4. **HUD:**
   - 19–23 % der Eingaben liefen über das HUD.
   - Gemischte Eingaben sind so erfolgreich wie reine Worte (80,8 % gegen 81,7 %); in Phase 1 lagen sie bei 50 %.
   - Kampfeinstiege über das HUD gelingen.
   - Offen ist die Rückmeldung bei Bindungsfehlern (B-09).
5. **GPT-MECH-01–05:**
   - MECH-01, MECH-03, MECH-04 und MECH-05 sind für den gemeldeten Fehler gelöst und natürlich bestätigt. Reste: eine Gruppenzeile des Extraktors (MECH-01) und Zimmer als eigene Orte (MECH-04).
   - MECH-02 ist frei belegt, natürlich aber nie vorgekommen.
6. **Weitere Produktprobleme:** 41 Experimente. Behoben sind vor allem:
   - Weltübernahme (EXT-01–04);
   - Geld und Handel (HAN, GELD, PAIR, PRICE, BUY);
   - HUD-Bindung, Ortsbuchung, Party.
7. **Varianten:**
   - 33 Produktänderungen und 8 Runner-Korrekturen übernommen.
   - Verworfen wurden Wortlisten, zusätzliche Modellaufrufe, automatische Annäherung, Lockerungen von N9 B, neue Reparaturpfade und neue Geografie.
   - PRICE-03 ist nicht umgesetzt.
8. **Abnahme:**
   - Release 4536/4536; Batch- und Modern-Replay 0 offen; Tools 263/263 (K18: 265/265); UI 287/287.
   - ST-Smoke 72/72.
   - Revisionsprobe 2940/2940 über alle natürlichen Chats.
   - Die natürliche Abnahme nach §13.10.2 ist nicht bestanden.
9. **Kosten:** 2,860810 USD laut Ledger, 2,861893 laut Schlüssel, bei einer operativen Grenze von 2,95. Datenlücken:
   - MECH-02;
   - Revision nur frei geprüft;
   - wenig natürliche Evidenz auf dem Endstand;
   - zwei Teilläufe ohne Messwerte.
10. **Wichtigste offene Probleme:**
    - die Zusage zur Gildengebühr (N9 B);
    - Bergungsverträge mit dem Fund außerhalb des Suchgebiets (keine neue Geografie);
    - Handelsreibung im Gespräch;
    - irreführende Rückmeldungen;
    - Drift langer Kampagnen.
11. **Empfohlener Endcommit:** Produkt K17 `3eb7dc23`; Branchkopf K18 `be606453`, gleiches Produkt.
12. **NO-GO** für einen persönlichen Featherless-Test als Abnahme (Empfehlung). Der Endstand hat keine ausreichende natürliche Evidenz.

## 1. Ablauf, Kandidaten und Läufe

| Phase | Inhalt | Läufe (gewertet) | Eingaben |
|---|---|---|---|
| 0 | Labor auf `a989a370`, Stub-Läufe, Fehlerinjektion, Wächtertests | ohne Providerkosten | – |
| 1 | kurze Vergleichsläufe, 7 Startlagen × 2 Seeds mit HUD-Leitfäden | 16 | 175 |
| 2 | Ursachen und Experimente X-01 bis X-41, GPT-MECH-01–05; gezielte natürliche Prüfung des Endstands | 2 (`M2-*`, K17) | 30 |
| 3 | freie Langkampagnen (Ziel 80 Eingaben) auf den jeweils aktuellen Kandidaten | 17 | 951 |
| 4 | Gegenproben derselben Startlagen wie Phase 1 (K8–K15) und vier neue Startlagen auf dem Endstand K17/K18 (fünf Läufe mit der technischen Wiederholung) | 19 (14 + 5) | 265 (201 + 64) |

**Kandidaten.** Jede Korrektur wurde einzeln committet und gepusht. Ein Kandidat ist der Stand, auf dem eine Gruppe natürlicher Läufe gestartet wurde. Die vollständige Kette steht im [Änderungsindex](AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md).

| Kandidat | Commit | gegenüber dem Vorgänger | natürliche Läufe |
|---|---|---|---|
| M0 | `a989a370` | Ausgang (N1–N10) | Phase 1 |
| K1 | `b2336ed7` | MECH-01–05, HUD-01/02, HAN-01/02, Runner HUD-03 | M3-W-32041 |
| K2 | `5bbdab5e` | B-01, GELD-01; Runner HUD-04 (Start der Läufe auf `60f0ae7c`, gleicher Produktcode) | M3-R-32043, M3-M-32045 |
| K3 | `46966799` | B-02 | M3-W-32047, M3-R-32049 (beide Containerneustart) |
| K4 | `407ccc8c` | EXT-01, HAN-04, HUD-05, BAND-01, EXT-02 | M3-M-32051, M3-W-32041-T1, M3-R-32049-T1 |
| K5 | `3974dbcf` | EXT-03, HUD-06, HUD-07 | M3-W-32047-T1 |
| K6 | `b2b3acb7` | Runner HUD-08, HUD-09 | M3-R-32053 |
| K8 | `62cbe0f2` | QAB-01 (K7), EXT-04 | M3-W-32055, M4-A-31001, M4-A-31002 |
| K9 | `0c0dc4ad` | GELD-02, HAN-05, HUD-10 | M3-W-32057 |
| K12 | `6f94354d` | LOC-01 (K10), GELD-03 (K11), PAIR-01 | M3-M-32059, M3-R-32061, M4-C-31005 |
| K13 | `9cd94075` | PARTY-01; Runner HUD-11 | M3-M-32059-T1, M3-R-32061-T1 |
| K14 | `c023680d` | PRICE-01, PARTY-02 | 10 Gegenproben M4 |
| K15 | `e061ed2e` | BOARD-01 | M3-W-32063, M4-H-31017, M4-G-31015-T1 |
| **K17** | **`3eb7dc23`** | PRICE-02 (K16), BUY-01 | M2-F-31019, M2-F-31021, M4-D-31023, M4-E-31025, M4-G-31027, M4-A-31029 |
| K18 | `be606453` | Runner HUD-12 (Produktcode gleich K17) | M4-E-31025-T1 |

**Endgründe.** 

Kein Lauf in Phase 2, 3 oder 4 endete durch das Produkt. Die Endgründe je Phase:

| Phase | Lauf-IDs | regulär (Ziel, Zuglimit, „done“) | Anteil am Budget erschöpft | Runner, HUD-Leser oder Testspieler | Transport, Gegenseite unklar | Containerneustart | Spielende im Spiel |
|---|---|---|---|---|---|---|---|
| 2 (K17) | 2 | 2 | – | – | – | – | – |
| 3 (K1–K15) | 17 | 5 | 1 | 7 | 2 | 2 | – |
| 4 (K8–K15) | 15 | 7 | 6 | 1 | – | – | 1 |
| 4 (K17/K18) | 5 | – | 4 | 1 | – | – | – |

- **Phase 4 regulär:** Dazu zählt M4-D-31007. Der Testspieler meldete dort „fertig“ mit 1 von 2 Etappen (`incomplete`).
- **Spielende im Spiel:** M4-E-31011 endete mit dem Tod der Figur, mechanisch richtig gebucht.

**Runner, HUD-Leser oder Testspieler** (Phase 3 und 4; jede Ursache wurde im Runner behoben oder blieb Testspielerverhalten):

| Lauf | Ursache | Behebung |
|---|---|---|
| M3-M-32045, M3-R-32061 | Senden während eines Weltabgleichs | HUD-11 |
| M3-W-32041-T1 | „no reply after the message“ über den jQuery-Weg | HUD-08 |
| M3-R-32049-T1, M3-W-32055, M4-G-31015 | Blickgrenze | Testspieler erfand Steuerelemente oder wechselte die Blicke |
| M4-E-31025 | Blickgrenze | HUD-12 |
| M3-W-32041 (K1, vor HUD-04), M3-R-32053 (K6, nach HUD-04) | dreimal ungültiges JSON des Testspielers | HUD-04 übernimmt einen klaren Zug in Worten; in M3-R-32053 enthielten die Antworten keinen, das Ende blieb |

**Transport:**
- M3-M-32059: Antwort des Testspielers ohne Abschluss.
- M3-W-32047-T1: 502 der Gegenseite.

In beiden Fällen ist die Fertigstellung auf der Gegenseite unklar, und dieselbe Anfrage wurde nicht wiederholt. M3-M-32059 lief unter `-T1` neu. M3-W-32047-T1 wurde nicht noch einmal gestartet; die Warrior-Langkampagnen gingen als M3-W-32055, M3-W-32057 und M3-W-32063 weiter.

**Containerneustart 17:25:54 UTC:** M3-W-32047 und M3-R-32049 (K3), mit Teildaten.

**Phase 1:** 19 Lauf-IDs, davon 16 gewertet. Endgründe und der eine Produktabbruch auf `a989a370` stehen im Phase-1-Bericht.

**Wiederholungen.** Jede technische Wiederholung bekam eine eigene ID (`-T1`, `-T2`). Kein ungünstiges natürliches Ergebnis wurde wiederholt. Ein Aufruf mit unklarer Fertigstellung auf der Gegenseite wurde nie erneut gesendet: Der Lauf endete dann, und eine Wiederholung lief unter neuer ID.

**Bewertung.** Getrennte Bewerter, unabhängig vom Testspieler und von der Entwicklung, mit unveränderten Rastern (`auswertung/RUBRIC.md`, `WATCH.md`), für Phase 3 mit `P2_EVAL_BRIEF.md` (Kampagnenblock) und für Phase 4 mit `P4_EVAL_BRIEF.md` (Paar zum Phase-1-Original). Grundlage war jede Eingabe außerhalb der Erschaffung am gespeicherten Original. Nicht entscheidbare Fälle gelten als `unclear` und nie als Erfolg.

## 2. Ergebnisse aller Gruppen (§13.10.2)

| Kennzahl | Ziel §13.10.2 | Phase 1 (a989a370) (16 Läufe) | Gezielte Prüfung (K17) (2 Läufe) | Phase 3 (K1–K15) (17 Läufe) | Phase 4 (K8–K15) (14 Läufe) | Phase 4 (K17–K18) (5 Läufe) | davon Endstand K17/K18 (Produkt 3eb7dc23) (7 Läufe) |
|---|---|---|---|---|---|---|---|
| gewertete Eingaben | – | 175 | 30 | 951 | 201 | 64 | 94 |
| legitim / unzulässig / unklar | – | 163 / 12 / 0 | 30 / 0 / 0 | 873 / 77 / 1 | 184 / 15 / 2 | 57 / 7 / 0 | 87 / 7 / 0 |
| Unmittelbar erfolgreich | ≥ 95 % | 115/163 = 70,6 % | 24/30 = 80,0 % | 710/873 = 81,3 % | 143/184 = 77,7 % | 50/57 = 87,7 % | 74/87 = 85,1 % |
| Wiederhergestellt (Nenner: Gelegenheiten) | ≥ 99 % | 17/57 = 29,8 % (nicht erholt 32, nicht messbar 8) | 3/10 = 30,0 % (nicht erholt 6, nicht messbar 1) | 79/211 = 37,4 % (nicht erholt 122, nicht messbar 10) | 16/48 = 33,3 % (nicht erholt 27, nicht messbar 5) | 4/8 = 50,0 % (nicht erholt 3, nicht messbar 1) | 7/18 = 38,9 % (nicht erholt 9, nicht messbar 2) |
| Hilfsgröße: legitim sofort oder nach ≤ 1 Eingabe | – | 123/163 = 75,5 % | 25/30 = 83,3 % | 745/873 = 85,3 % | 157/184 = 85,3 % | 52/57 = 91,2 % | 77/87 = 88,5 % |
| Falsche Ablehnungen | – | 26 | 5 | 91 | 29 | 6 | 11 |
| Korrekte Ablehnungen unzulässiger Handlungen | 100 % im Schutzkorpus | 11/12 = 91,7 % | – | 72/77 = 93,5 % | 15/15 = 100,0 % | 7/7 = 100,0 % | 7/7 = 100,0 % |
| Fehlbuchungen (P) | 0 | 11 | 1 | 37 | 4 | 0 | 1 |
| Ketten (davon > 2 Züge) | keine wiederkehrende | 8 (3) | 3 (2) | 31 (16) | 8 (4) | 0 (0) | 3 (2) |
| NPC-Wiederverwendung | ≥ 90 % | 7/10 = 70,0 % | 2/3 = 66,7 % | 84/107 = 78,5 % | 8/10 = 80,0 % | 5/5 = 100,0 % | 7/8 = 87,5 % |
| Produktabbrüche | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Spielqualität (Mittel 1–5) | – | 3,87 | 3,87 | 3,61 | 3,75 | 4,12 | 4,04 |

**Zielwerte §13.10.2 werden in keiner Gruppe erreicht.** Der beste Wert für „sofort erfolgreich“ sind die Gegenproben auf dem Endstand mit 87,7 %. Am weitesten vom Ziel liegt die Wiederherstellung: Nach einer gescheiterten Eingabe gelingt die nächste in etwa einem Drittel der Fälle. Die Hilfsgröße „sofort oder nach höchstens einer Eingabe“ erreicht 85–91 %. Fehlbuchungen sind hier alle gebuchten Abweichungen, auch Zeit und Ort; die geschützten zeigt die nächste Tabelle. Seit `a989a370` gab es keinen Produktabbruch.

**Fehlbuchungen nach Art.** Die Bewerter zählen jede gebuchte Abweichung von der Geschichte. Geschützt sind nach dem Auftrag Geld, Besitz, Kampf, Quests, Fortschritt und Save/Fold/Revision; Zeit und Ort sind es nicht.

| Kandidaten | legitime Eingaben | Geld | Besitz | Kampf | Quest | **geschützt gesamt** | je 100 legitime | Zeit/Ort |
|---|---|---|---|---|---|---|---|---|
| M0 (a989a370) | 163 | 1 | 2 | 0 | 0 | **3** | 1,8 | 8 |
| K1–K6 | 484 | 5 | 4 | 6 | 2 | **17** | 3,5 | 10 |
| K8–K15 | 573 | 3 | 3 | 1 | 1 | **8** | 1,4 | 6 |
| K17/K18 | 87 | 1 | 0 | 0 | 0 | **1** | 1,1 | 0 |

Die Einzelfälle stehen in `auswertung/TABELLEN.md`. Die Zuordnung folgt dem ersten Wort der Bewertung (Zeit, Reise, Ort → Zeit/Ort).

### 2.1 Gegenproben gegen das Phase-1-Original (Phase 4, K8–K15)

Gleicher Leitfaden, Seed und Startort wie das Phase-1-Original auf `a989a370`. Die Läufe sind kurz und wenige; die Spalten zeigen die Richtung, keine Signifikanz.

| Paar | Original | Eingaben | sofort | falsche Abl. | Fehlb. | Qualität | Gegenprobe | Eingaben | sofort | falsche Abl. | Fehlb. | Qualität |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A-31001 | M1-A-31001 | 15 | 4/15 | 7 | 1 | 2,80 | M4-A-31001 | 15 | 13/15 | 2 | 0 | 4,33 |
| A-31002 | M1-A-31002 | 15 | 13/14 | 1 | 0 | 4,73 | M4-A-31002 | 13 | 9/13 | 3 | 1 | 3,62 |
| C-31005 | M1-C-31005-T1 | 15 | 11/14 | 0 | 1 | 3,73 | M4-C-31005 | 15 | 11/15 | 4 | 0 | 3,93 |
| C-31006 | M1-C-31006 | 15 | 6/14 | 6 | 2 | 3,33 | M4-C-31006 | 15 | 9/12 | 3 | 0 | 3,60 |
| D-31007 | M1-D-31007-T1 | 6 | 5/6 | 0 | 0 | 4,50 | M4-D-31007 | 12 | 11/12 | 1 | 0 | 4,50 |
| D-31007 | M1-D-31007 | 2 | 2/2 | 0 | 0 | 5,00 | M4-D-31007 | 12 | 11/12 | 1 | 0 | 4,50 |
| D-31009 | M1-D-31009-T1 | 1 | 0/1 | 0 | 0 | – | M4-D-31009 | 15 | 12/13 | 0 | 0 | 3,73 |
| D-31009 | M1-D-31009-T2 | 9 | 6/8 | 1 | 0 | 3,56 | M4-D-31009 | 15 | 12/13 | 0 | 0 | 3,73 |
| E-31008 | M1-E-31008 | 9 | 6/9 | 3 | 0 | 3,89 | M4-E-31008 | 16 | 12/14 | 1 | 0 | 4,19 |
| E-31011 | M1-E-31011 | 9 | 5/8 | 1 | 1 | 4,22 | M4-E-31011 | 9 | 8/9 | 1 | 0 | 4,11 |
| F-31010 | M1-F-31010-T1 | 15 | 9/14 | 5 | 0 | 3,47 | M4-F-31010 | 14 | 7/14 | 7 | 1 | 2,86 |
| F-31013 | M1-F-31013-T1 | 0 | 0/0 | 0 | 0 | – | M4-F-31013 | 15 | 6/10 | 3 | 1 | 2,73 |
| G-31012 | M1-G-31012 | 20 | 9/18 | 2 | 5 | 3,75 | M4-G-31012 | 14 | 6/11 | 1 | 1 | 3,07 |
| G-31015 | M1-G-31015 | 14 | 10/10 | 0 | 0 | 4,21 | M4-G-31015-T1 | 18 | 11/16 | 2 | 0 | 3,39 |
| H-31014 | M1-H-31014-T1 | 15 | 14/15 | 0 | 1 | 4,07 | M4-H-31014 | 15 | 15/15 | 0 | 0 | 4,67 |
| H-31017 | M1-H-31017-T1 | 15 | 15/15 | 0 | 0 | 4,40 | M4-H-31017 | 15 | 13/15 | 1 | 0 | 4,00 |

### 2.2 Endstand K17

Auf dem Endstand liefen zwei Gruppen.

**Gezielte Prüfung (Phase 2).** Zwei Handelsläufe in Fenholt, Leitfaden `nt_f_trade`, Seeds 31019 und 31021. Beide erreichten ihre zwei Etappen:

| Lauf | sofort | falsche Abl. | Fehlb. | erholt | Qualität | Gold |
|---|---|---|---|---|---|---|
| M2-F-31019 | 12/15 | 3 (Anzahlungsbestellung t11–t13) | 0 | 1/5 | 3,80 | 12, richtig |
| M2-F-31021 | 12/15 | 2 (t7, t17) | 1 (t5) | 2/5 | 3,93 | 23, richtig |

Was der Endstand im Handel zeigt:
- **Behoben:** Kein „PRICE STANDS“ hielt eine Ware am Preis einer anderen (PRICE-01/02). Jede Übergabe wurde bezahlt (BUY-01).
- **Fehlbuchung M2-F-31021 t5:** Die Marschwurz-Salbe zu 20 Gold wurde am Preis der stehenden Schmerzsalbe (15 Gold) festgehalten, über die gemeinsamen Wörter „jar“ und „salve“. Es floss kein Gold, und in t8 wurden beide Gläser richtig zu 25 Gold gebucht. Damit ist PRICE-02 für Waren mit gemeinsamen Gattungswörtern nicht ausreichend (PRICE-03, X-41, nicht umgesetzt).
- **Verbleibende Reibung:** Diese Fälle sind ohne Fehlbuchung, aber Folgeeingaben:
  - Eine Bestellung „für höchstens N“ wird nicht gebucht.
  - Summen in Münzworten werden abgelehnt („a price the reply does not name“, eingefrorener Finanzleser N9 B).
  - Anzahlungen sind nicht buchbar.

**Gegenproben (Phase 4).** Neue Startlagen mit HUD-Leitfäden:

| Lauf | Klasse, Startlage | Stand | Eingaben | sofort | falsche Abl. | Fehlb. | erholt | Qualität | Ende |
|---|---|---|---|---|---|---|---|---|---|
| M4-D-31023 | Rogue, Alderwatch (Jagd) | K17 | 15 | 14/14 | 0 | 0 | – | 4,33 | Anteil |
| M4-E-31025 | Warrior, Ashbridge (Dungeon) | K17 | 8 | 6/7 | 0 | 0 | – | 4,38 | Runner, Blickgrenze (HUD-12) |
| M4-E-31025-T1 | Warrior, Ashbridge (Dungeon) | K18 | 13 | 8/9 | 1 | 0 | 1/2 | 3,85 | Anteil |
| M4-G-31027 | Mage, Glassmere (Gegenstand) | K17 | 14 | 9/13 | 4 | 0 | 2/4 | 3,43 | Anteil |
| M4-A-31029 | Warrior, Alderwatch (Gasthaus) | K17 | 14 | 13/14 | 1 | 0 | 1/2 | 4,71 | Anteil |
| **zusammen** | | | **64** | **50/57 = 87,7 %** | **6** | **0** | **4/8** | **4,12** | 0 Produktabbrüche |

**Endstand gesamt (7 Läufe, 94 Eingaben):**

| Kennzahl | Wert |
|---|---|
| sofort erfolgreich | 74/87 = 85,1 % |
| wiederhergestellt | 7/18 = 38,9 % |
| falsche Ablehnungen | 11 |
| Fehlbuchungen | 1 (M2-F-31021 #5, Preis festgehalten, kein Gold bewegt) |
| NPC-Wiederverwendung | 7/8 |
| Spielqualität | 4,04 |
| Produktabbrüche | 0 |

**Was hielt:**
- **Jagd:** Die Jagdzählung samt Zählregel stand im Brett, beim Schreiber und im HUD. In M4-D-31023 wurde ein Wolf gezählt und bezahlt, in M4-A-31029 eine Natter (bei der Abgabe 40 Gold ausgezahlt, Aufstieg auf Stufe 2).
- **Kampfeinstieg:** Die Annäherung wurde gebucht und der Angriff aus SHORT mit „step closer first“ angehalten; der Kampf begann zwei Eingaben nach dem ersten Versuch (M4-D-31023 t8–t10). In M4-A-31029 t13 begann der Kampf über HUD und Worte, und der Treffer fiel in derselben Eingabe.
- **Handel:** Bett und Mahlzeit in einer Eingabe wurden je einmal gebucht (M4-A-31029 t4).
- **Gold:** Es stimmte am Ende jedes Laufs.

**Was nicht hielt:**
1. **Zusage zur Gildengebühr (F2), auf dem Endstand wiederkehrend:** In 3 der 5 Gegenproben mit Gildenregistrierung kosteten Registrierung und Vertrag Zusatzeingaben. Sofort gelang die Registrierung mit „I pay the twenty gold fee“ (M4-D-31023) und mit „I put twenty gold on the counter … here's the fee“ (M4-E-31025).
   - **M4-G-31027 t6:** „Here's twenty gold — I'd like to register“.
   - **M4-E-31025-T1 t5:** „Yes, register me — twenty gold for the Guild registration“. Hier erzählte der Erzähler die Zahlung, gebucht war sie nicht (t5–t8).
   - **M4-A-31029 t7:** „I'll pay the twenty gold registration if I need it“. Der Planer plante nur die Annahme.

   Die Ursache der ersten beiden Fälle:
   - Der Schreiber nannte die Gebühr in der Erzählung des Vorzugs, während die Engine die Annahme ablehnte. Die Engine legt das kanonische Gebührenangebot aber erst mit dem Befehl `guild.register` an.
   - Im selben Zug liest der eingefrorene Finanzleser (N9 B) weder „Here's twenty gold“ noch „Yes … twenty gold“ als Zahlung oder Zustimmung.
   - Registriert wurde erst mit „I pay the twenty gold“ eine bis vier Eingaben später.

   Das ist der Befund B-05 (HAN-03), jetzt mit zwei weiteren natürlichen Formen. Nicht umgesetzt, weil die Lesart im eingefrorenen Finanzleser liegt (Abschnitt 11, Nutzerentscheidung).
2. **Klickzeitprüfung am Brett:** Der Vertragsknopf, in derselben Nachricht wie die Zahlung gedrückt, wurde beim Klick mit „not a Guild member“ abgelehnt und fiel weg (M4-G-31027 t7).
3. **Gesprächshandel:** Ein nach seiner Ablehnung erneut genannter Preis wurde nicht als Angebot gespeichert (M4-G-31027 t14). Ein „CLARIFY — which one?“ nannte keine Auswahl (t16).
4. **Erzähler:**
   - Er nannte falsche Brettbelohnungen (M4-D-31023 t13).
   - Er erfand eine Bedingung „kill or drive off“ (t14) und eine Sperre „come back tomorrow“, die einen Novizen zum Vertrag der Stufe 4–7 lenkte (M4-E-31025-T1 t6).
   - Er nannte die Auszahlung falsch (t9/t10).
   - Zweimal stand die eigene Arbeitsanweisung des Modells in der sichtbaren Antwort (M4-G-31027 t12/t14: „stop at the open decision …“, „wait — coin didn't change hands … Fix.“, danach die Antwort noch einmal). Im ganzen Korpus geschah das in 3 von 1291 Erzählerantworten, dazu M3-R-32053 t60.
5. **Irreführende Rückmeldung ohne Folge:**
   - „OVERREACH … not applied“ auf eine schon gebuchte Übergabe (M4-A-31029 t5).
   - „WORLD TAKEOVER INCOMPLETE“ auf eine harmlose Wiederholung der Auszahlung (`coin.gift` mit `phase: recount`, t14).
6. **Dungeon:** Die drei „level 1“-Späher hatten die Stufen 1, 5 und 4, ohne Warnung im HUD. Die erzählte Entfernung „half a day“ wurde mit 60 Minuten gebucht; das entspricht der festen Reiseregel 15/60 (N8 A).

**HUD-12:**
- Die Lage, ein Kopfklick auf ein schon offenes Panel, trat auf K17 noch einmal auf (M4-A-31029 t13). Der alte Runner klickte, ohne dass etwas verloren ging.
- Auf K18 trat sie nicht auf.
- HUD-12 ist damit nur frei belegt.

## 3. Vergleich mit dem vorigen Naturtest

Vergleichsgrundlage ist der Abschlussbericht des Architektur-Naturtests ([`AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md`](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md)). Beide Tests nutzen dasselbe Modell, dieselbe Route und unveränderte Raster. Die Leitfäden der Langkampagnen und die Laufzusammensetzung sind aber andere. Der Vergleich ist daher eine Einordnung und kein Signifikanztest.

| Kennzahl | Architektur-Naturtest, Langkampagnen `d75211ce` (9 Läufe) | dieser Test, Phase 3 gesamt K1–K15 (17 Läufe) | dieser Test, späte Langkampagnen K13–K15 (3 × 80) |
|---|---|---|---|
| unmittelbar erfolgreich | 393/489 = 80,4 % | 710/873 = 81,3 % | **198/228 = 86,8 %** |
| wiederhergestellt (Gelegenheiten) | 52/137 = 38,0 % | 79/211 = 37,4 % | 14/35 = 40,0 % |
| falsche Ablehnungen | 39 | 91 | 19 |
| Fehlbuchungen geschützter Folgen | 9 (1,8 je 100 Eingaben) | 21 (2,4 je 100 legitime Eingaben) | 2 (0,9 je 100) |
| NPC-Wiederverwendung | 43/47 = 91,5 % | 84/107 = 78,5 % | 29/34 = 85,3 % |
| Spielqualität | 3,79 | 3,61 | 3,77 |

**Die drei schwersten Befunde des vorigen Tests:**
1. **Jagdverträge zählten richtige Tötungen nicht.** Betroffen waren 7 von 16 Verträgen mit Tötungen. Mit MECH-01 nennt jede Weltjagd ihre Zählregel (Art, Gebiet), und Brett, Schreiber und HUD zeigen sie. In Phase 3 wurden 37 Jagden versucht und 24 erfüllt. Eine Zählung scheiterte noch an einem Extraktorfehler: die Gruppenzeile „young“ in M3-R-32061 (K12). Die junge Otter in M3-W-32063 wurde richtig nicht gezählt, mit genanntem Grund.
2. **Annäherung und Angriff in einer Nachricht wurden abgelehnt,** bis zu 7 Züge in Folge in 4 Läufen. Heute gelingen die Kampfeinstiege:
   - Phase 1 (`a989a370`): 1 von 8;
   - K1–K6: 37 von 60, mit 90 Zusatzeingaben bis zum ersten Treffer;
   - K8–K15: 25 von 33, mit 10 Zusatzeingaben.

   Beigetragen haben MECH-02/03, HUD-01, HUD-05, HUD-06 und HUD-10. Die Kette „no declared movement“ trat nicht mehr auf.
3. **Reise nicht übernommen.** Einen verlorenen Reisewunsch zählten die Bewerter in Phase 3 18-mal und in Phase 4 2-mal. Die erzählte gegen die gebuchte Reisezeit ist mit B-01 (WAY TIME) seltener: 5 Fälle in Phase 1, 3 in Phase 3.

**Was gleich blieb:**
- Die Quote über alle Langkampagnen liegt auf dem Niveau des vorigen Tests.
- Die Wiederherstellung bleibt bei knapp 40 %.
- Die NPC-Wiederverwendung erreicht die 90 % nicht: Personen werden doppelt angelegt, 20 Doppel in Phase 3.

**Was besser wurde:**
- Die späten Langkampagnen auf K13–K15 liegen mit 86,8 % deutlich über den frühen auf K2–K4 (77,5 %). Die erste Hälfte erreicht sogar 93,0 %.
- Der Abfall in der zweiten Hälfte (80,5 %) bleibt das Hauptproblem langer Kampagnen (Abschnitt 4).

## 4. Langkampagnen: Spielbarkeit

**Umfang.** 17 Kampagnen-IDs mit 951 gewerteten Eingaben. Sieben Kampagnen erreichten 78–80 Eingaben:

| Klasse | Lauf | Kandidat | Eingaben | Ende |
|---|---|---|---|---|
| Warrior | M3-W-32057 | K9 | 80 | Zuglimit |
| Warrior | M3-W-32063 | K15 | 80 | Zuglimit |
| Rogue | M3-R-32043 | K2 | 80 | Zuglimit |
| Rogue | M3-R-32061-T1 | K13 | 78 | Budgetanteil |
| Mage | M3-M-32045 | K2 | 79 | Runner im Weltabgleich |
| Mage | M3-M-32051 | K4 | 80 | Zuglimit |
| Mage | M3-M-32059-T1 | K13 | 80 | Zuglimit |

Dazu kommen W-32041-T1 (60) und R-32053 (61). Die übrigen sind kürzere Teil- und Abbruchläufe:
- Containerneustart, Transport oder Runner;
- jede technische Wiederholung unter eigener ID;
- keine Wiederholung eines ungünstigen Ergebnisses.

Damit ist die Vorgabe von je zwei Langkampagnen pro Klasse erfüllt. **Produktbedingte Abbrüche: 0.**

**Inhalt über alle Phase-3-Läufe:**
- Aufträge: 44 angenommen, 28 erfüllt.
- Jagden: 37 versucht, 24 erfüllt.
- Kämpfe: 48, davon 44 gewonnen, 1 Flucht und keiner verloren (ein Tod gab es nur in der Gegenprobe M4-E-31011, mechanisch richtig).
- Orte: 159 verschiedene besucht, 88 Rückkehren an bekannte Orte.
- Personen: 110 Rückkehren, davon 86 wiedererkannt; 20 Personen wurden doppelt angelegt.

Die Tabelle je Lauf steht im Archiv unter `auswertung/TABELLEN.md`.

**Qualität nach Hälften.** In 14 von 17 Läufen ist die zweite Hälfte schlechter.

| Gruppe | 1. Hälfte sofort | 2. Hälfte sofort | Qualität 1./2. Hälfte |
|---|---|---|---|
| K2–K4 (M-32045, R-32043, M-32051, W-32041-T1) | 109/141 = 77,3 % | 105/135 = 77,8 % | 3,77 / 3,19 |
| K9 (W-32057) | 30/36 = 83,3 % | 22/28 = 78,6 % | 3,67 / 3,25 |
| K13–K15 (M-32059-T1, R-32061-T1, W-32063) | **107/115 = 93,0 %** | 91/113 = 80,5 % | 3,95 / 3,59 |

**Woran die zweite Hälfte leidet.** Die Bewerter beschreiben übereinstimmend kein wachsendes Regelgewirr. Integrität, Geld und Jagdzählung bleiben stabil. Es ist eine Drift der Welt:
- **Personen:** Doppel und Rollenwechsel, etwa drei Tams in R-32061-T1 und die gespaltene Odgena in M-32059-T1.
- **Orte:** Gasthauszimmer werden eigene Stadtorte (W-32063 t30/t69, Schlafen im falschen Gasthaus t58).
- **Handel:** Handelsketten an einer Stelle: Verkäufe in M-32059-T1 t46–t49 und t73–t77, eine Fährleistung in M-32051 t70–t80.
- **Zeit:** Die Uhr läuft der Erzählung nach (R-32043 ab t56, Nachtwache auf 120 Minuten begrenzt).
- **Erzähler:** Er erzählt nicht gebuchte Zahlungen und Nächte (W-32063 t32/t55).

W-32063 auf dem Endstand K15 ist die Ausnahme mit 3,73 / 3,83.

**Spielbarkeit nach 40–80 Eingaben (Urteil der Bewerter):**
- Jede Kampagne mit 78–80 Eingaben gilt als „spielbar, mit Reibung“. Der Spielstand ist konsistent und fortsetzbar, mit Vorbehalten (`yes_with_caveats`); keine Kampagne war blockiert.
- Die letzten Eingaben gingen am häufigsten in eine einzelne Handelskette (M-32051 t70–t80: elf Eingaben für eine Fährleistung zu 12 Gold).
- Einmal gingen sie in eine Party-Sackgasse: In M3-W-32057 t75–t82 wollte er einen Wolfswelpen aufnehmen. PARTY-01 nennt seitdem den Grund.

**Streng oder großzügig.** Beides, an verschiedenen Stellen:
- **Zu streng** ist fast ausschließlich der Handel:
  - genannte Summen ohne erkanntes Münzwort (`quote_not_found`, `currency_missing`, `several_numbers`);
  - bedingte Preise;
  - eine Bestellung mit Höchstpreis, die trotz passender Summe nicht gebucht wird;
  - Bindungsstopps im HUD (B-09).
- **Zu großzügig** ist der Erzähler: nicht gebuchte Zahlungen, Nächte und Gegenstände, die nur in der Geschichte existieren. Die Engine bucht diese nicht. Spielstand und Erzählung laufen dann auseinander, bis die nächste Antwort dem Stand folgt.

## 5. HUD

**Weg der Eingaben.** Jede Eingabe lief über den echten Browserweg:
- Der HUD-Leser `hud.mjs` liest die sichtbaren Steuerelemente samt Sperrgrund.
- Der Treiber klickt sie wirklich (`driver.act`).
- Seit HUD-08 gehen auch reine Worte über den echten Senden-Klick.

Je Eingabe ist der Bedienweg verzeichnet (`via`: `hud`, `mixed`, `text`).

| Gruppe | nur HUD | HUD und Worte | nur Worte | HUD-Anteil |
|---|---|---|---|---|
| Phase 1 (`a989a370`) | 1 | 12 | 162 | 7,4 % |
| Phase 3 (K1–K15) | 10 | 168 | 773 | 18,7 % |
| Phase 4 (K8–K15) | 3 | 38 | 160 | 20,4 % |
| Endstand K17/K18 (M2 und M4) | 0 | 22 | 72 | 23,4 % |

Nach Klasse in Phase 3 (Anteil HUD oder gemischt):

| Klasse | HUD-Anteil |
|---|---|
| Warrior | 25,4 % |
| Rogue | 16,1 % |
| Mage | 13,6 % |

Der Testspieler griff vor allem im Kampf zum HUD: 93 Kampfzüge über das HUD in Phase 3.

**Erfolg nach Bedienweg.**

| Bedienweg | Phase 1 | Phase 3 | Phase 4 (K8–K15) |
|---|---|---|---|
| gemischt | 5/10 = 50 % | 118/146 = 80,8 % | 26/35 = 74,3 % |
| nur Worte | 72,4 % | 586/717 = 81,7 % | 114/146 = 78,1 % |
| nur HUD | – | 6/10 | 3/3 |

Auf dem Endstand K17/K18: gemischt 15/17 = 88,2 %, nur Worte 59/70 = 84,3 %.

- Phase 1 war der gemischte Weg der schwächste.
- In Phase 3 ist er gleichwertig mit reinen Worten.

**Kampfeinstiege nach Bedienweg (Phase 3, Einstiege mit bekanntem Weg).**

| Bedienweg | gelungen |
|---|---|
| gemischt | 45/67 |
| nur Worte | 9/16 |
| nur HUD | 2/2 |

Phase 4 gemischt: 5/5. Phase 1 gesamt: 1/8. Endstand K17/K18: 3 von 5 Einstiegen gelangen, mit 3 Zusatzeingaben.

**Übernommene HUD-Änderungen im Produkt:**

| Änderung | Inhalt |
|---|---|
| HUD-01 | „Näher gehen“ und ein Angriff ergeben eine Phase. |
| HUD-05 | Die Phasenauswahl bindet alle ihre Schritte. |
| HUD-06 | Ein leeres Feld des Planschritts ändert die Auswahl nicht. |
| HUD-07 | Rast- und Handelsbereich haben Schlüssel nach Konvention; kein Verhaltenswechsel. |
| HUD-10 | Ein einziger Gegner ist das Ziel. |

**Korrekturen am Testspieler** (kein Produktcode):

| Änderung | Inhalt |
|---|---|
| HUD-02 | unbekannte Taste |
| HUD-03 | Auswahlchip lesen |
| HUD-04 | klarer Zug nach ungültigem JSON |
| HUD-08 | echter Klick auch für reine Worte |
| HUD-09 | Gildenbrett-Knöpfe |
| HUD-11 | Warten auf einen laufenden Weltabgleich |
| HUD-12 | „open:“ auf einem offenen Abschnitt klickt nichts (Endstand `be606453`) |

Jede dieser Korrekturen betraf den Testspieler oder den Treiber und keinen Produktfehler; meist hatte die Lage einen Lauf beendet oder Blicke ohne Wirkung gekostet. HUD-12 hatte M4-E-31025 bei Zug 10 beendet.

**Rückmeldung und Bestätigung von Zahlungen.** Von 102 Zahlungen in Phase 3 liefen 86 ohne Karte, über die Antwort und die Quittungszeile. Die Zahlungskarte wurde 10-mal gezeigt und 6-mal bestätigt. Auf dem Endstand K17/K18 hatten alle 16 Zahlungen den richtigen Betrag. 14 liefen ohne Karte; die Zahlungskarte wurde einmal gezeigt und einmal bestätigt. Nach einer Zahlung über `#pay` steht nur eine Systemzeile im Chat; der Testspieler erzählte die Übergabe darum noch einmal (M4-G-31027).

**Offene Unstimmigkeiten zwischen HUD und Text** (ohne Fehlbuchung):

| Befund | Inhalt | Fälle |
|---|---|---|
| B-09 | Passen HUD-Auswahl und getippte Worte nicht zusammen, sieht der Spieler nur die interne Zeile („Unbekannte Felder in der Auswahlbindung“). Die Ablehnung ist richtig, die Rückmeldung ist es nicht. | M3-W-32063 #17, M4-E-31008 #17, M4-G-31015-T1 #15/#16 |
| B-06 | Eine Gildenbrett-Karte vom Vortag bleibt anklickbar und wird erst beim Senden abgelehnt. | M3-M-32059-T1 #80 |
| – | Der Vertragsknopf wird beim Klick geprüft: In derselben Nachricht wie die Gebührenzahlung abgeschickt, fällt er mit „not a Guild member“ weg. | M4-G-31027 t7 |
| – | „OVERREACH … not applied“ auf eine schon gebuchte Übergabe; „WORLD TAKEOVER INCOMPLETE“ auf eine harmlose Wiederholung | M4-A-31029 t5, t14 |
| – | Party-Panel und Ziel-Suchfeld haben keine Schlüssel. | im Korpus nie versucht |

**Wartezeiten** (Median der Laufmediane, „brauchbar“ = bis der Zug spielbar ist, „sichtbar“ = bis die Antwort erscheint):

| Gruppe | brauchbar | p90 | sichtbar | Engine-Aufrufe je Eingabe |
|---|---|---|---|---|
| Phase 1 | 14,1 s | 59,7 s | 9,4 s | 2,99 |
| Phase 3 | 12,7 s | 31,5 s | 8,9 s | 2,87 |
| Phase 4 K8–K15 | 10,7 s | 17,6 s | 7,1 s | 2,97 |
| Endstand K17/K18 (M2 und M4) | 8,2–14,1 s | 15,9–29,9 s | 5,7–8,9 s | 2,90–3,12 |

Die Aufrufe je Eingabe sind stabil: Keine Änderung fügte einen Modellaufruf hinzu. Die Wartezeiten hängen stärker an Kontextgröße und Providerlast als am Produkt:
- Phase 1 litt unter 429-Antworten.
- Die kurzen Gegenproben haben kleinere Kontexte.

## 6. Stand der GPT-MECH-Aufträge

| Auftrag | Umsetzung | natürliche Belege | Stand |
|---|---|---|---|
| MECH-01 Sonderjagden | X-03 `af18150d`: Weltjagden nennen ihre Zählregel (Art, Gebiet) als Bedingung; ein Aushang ohne unterstützten Typ ist nur Fundmeldung | 37 Jagden in Phase 3, 24 erfüllt; die Zählregel stand im Brett, beim Schreiber und im HUD (z. B. M3-W-32041 t4/t28, M3-W-32047 t5/t17/t34, M3-R-32061-T1 t29/t30). Rest: M3-R-32061 #34/#39 (K12) – eine Gruppenzeile „young“ für das ganze Rudel machte jeden Wolf unzählbar (Extraktor), bis zum Ende nicht korrigiert | **gelöst für den gemeldeten Fehler**, Rest beim Extraktor |
| MECH-02 Flächenangriffe (N5 B) | X-01 `4268586d`: eine erklärte Annäherung im selben Zug bringt ihn auch für Cleave und Arcane Burst in Reichweite | **natürlich nie ausgelöst**: kein Testspieler lernte oder nutzte einen Flächenangriff (M3-W-32041, M3-W-32047, M3-W-32055, M3-W-32057, M4-E-31008: „not exercised“) | **nur kostenlos belegt** (Rot/Grün, Korpus c.6.6.6 AoE) |
| MECH-03 charge/rush/lunge | X-08 `c95578c1`: ein Wort, das die eigene Technik nennt, ist Technik und Annäherung zugleich; keine Wortlistenerweiterung | „step in“, „close the distance“, „charge down the slope“ als Schritt gelesen (M3-W-32041, M3-W-32047, M3-W-32055, M3-W-32057); kein Spieler hatte eine Charge-Technik | **gelöst**, die Technikwort-Lage selbst natürlich nicht ausgelöst |
| MECH-04 neue Orte ohne `go.frame` | X-04 `38e63059`: ein neuer Ort auf einem Weg aus der Siedlung hinaus liegt im Umland | in den meisten Läufen richtig abgelegt („MECH-04 ok“ in M3-R-32053, M3-W-32057, M3-M-32059-T1, M4-G-31012, M4-H-31014 u. a.); Reste: M3-W-32041 t28 (K1), M3-W-32041-T1 (K4) Hof als Stadtort | **weitgehend gelöst**, Einzelfälle |
| MECH-05 Geld ohne erzählten Betrag | X-02 `fbedbb2b`: gutgeschriebene Münzen sind keine zweite Übergabe und keine Karte; Geld ohne Betrag bleibt ungebucht | keine Doppelbuchung einer Gutschrift in Phase 3/4 (M3-W-32041 t9, M3-W-32055, M3-R-32049, M4-H-31017); Geldempfang über die Quittungskarte (M3-R-32061-T1 #68) | **gelöst** |

## 7. Weitere Produktprobleme

Die Bewerter ordneten jede nicht unmittelbar erfolgreiche Eingabe einer Ursache zu (`auswertung/TABELLEN.md`, Abschnitt „Ursachen“). Die häufigsten Ursachen in Phase 3 (K1–K15, 951 Eingaben):

| Ursache | Fälle | Bereich | Stand am Endstand |
|---|---|---|---|
| Weltübernahme verwirft eine Zeile (`extractor_dropped`) | 30 | Extraktorvertrag | EXT-01–EXT-04 behoben (Antwortzeilen ohne Frage, bekannte IDs ohne Namen, Nicht-Verträge, Gegenstände per ref). In Phase 4 (K8–K15) noch 4 Fälle. |
| Planer übersieht einen Teil der Eingabe (`planner_missed`) | 18 | Planer | Modellseitig, ohne einheitliches Muster; in Phase 4 keiner |
| Handelsrückfrage statt Kauf (`clarify_trade`) | 13 | Handel | HAN-01/02/04/05 behoben; Rest in Phase 4: 0 |
| genannter Preis nicht bindend (`price_not_binding`) | 13 | Handel | Kette W-32063 t28–t31 (K15): „Five gold, the night“ ohne Handlungsanker, offer REJECTED; offen |
| Weltübernahme unvollständig (`extractor_incomplete`) | 13 | Extraktor | EXT-01/03 behoben |
| HUD-Bindungsfehler (`hud_binding_error`) | 9 | HUD/Planer | HUD-05/06, BOARD-01 behoben; Rest B-09 (Rückmeldung) und W-32063 t75 (Planer bindet eine Auswahl ohne Befehle) |
| Ort als Szene im Ort gebucht (`planner_scene_for_place`) | 6 | Planer | LOC-01 behoben; Einzelfälle |
| falsche Ablehnung durch die Engine (`engine_false_refusal`) | 6 | Engine | je Fall behoben (MECH-02/03, HUD-10, PARTY-01) |
| Erzähler widerspricht dem Zustand (`narrator_contradiction`, `narrator_overreach`) | 9 | Erzähler | B-01 (Reisezeit), Overreach-Hinweise; Grundproblem langer Kampagnen bleibt |

**Pflichtpunkte nach dem Auftrag:**

| Pflichtpunkt | Stand |
|---|---|
| falsche geschützte Buchungen | Behoben: GELD-01/02/03, PAIR-01, PRICE-01/02, BUY-01, BAND-01, QAB-01. Offen sind fünf modellseitige Einzelfälle auf K12–K15 und ein festgehaltener Preis auf K17 (PRICE-03), Abschnitt 11. |
| Speicher- und Revisionsfehler | keine; Revisionsprobe Abschnitt 9.2 |
| wiederkehrende Blockaden | Behoben: Kampfeinstieg „no declared movement“, Gildengebühr an den Schreiber (GELD-02), Party-Einladung an ein Tier, Kartenbindung nach Reparatur. Offen: die Zusage zur Gildengebühr (B-05, auf dem Endstand in 3 von 5 Anmeldungen), Bergungsverträge mit dem Fund außerhalb des Suchgebiets und die Handelskette mit einem nicht bindenden Preis (Abschnitt 11). |
| nicht fortsetzbare Kampagnen | keine; alle Langkampagnen „fortsetzbar mit Vorbehalten“ |
| häufige Mechanikfehler | keine neuen |

Auf dem Endstand kamen neue Formen hinzu (Abschnitt 2.2): die Zusage zur Gildengebühr mit „Here's“ und „Yes“, der beim Klick geprüfte Vertragsknopf, ein nach einer Ablehnung erneut genannter Preis und sichtbare Arbeitsanweisungen des Erzählers.

## 8. Untersuchte, übernommene und verworfene Varianten

Das Register `auswertung/EXPERIMENTE.md` (maschinenlesbar `auswertung/experiments.json`) führt 41 Experimente, X-01 bis X-41. Zu jedem stehen dort:
- Problem und Ursache;
- Varianten mit der Begründung der Wahl;
- Änderung;
- freie Reproduktion am Original (Rot auf der Basis, Grün auf dem Kandidaten, Schutzfälle auf beiden grün);
- natürliche Gegenprüfung, Kosten, Entscheidung, Commit und Restrisiko.

Dazu kommen die Beobachtungen B-03 bis B-11, die ohne Eingriff blieben (B-01 und B-02 sind Experimente, X-10 und X-13).

**Übernommen im Produkt:** 33 Änderungen in 32 Einträgen des Änderungsindex (HAN-01/02 bilden einen Commit). Nach Bereich:

| Bereich | Änderungen |
|---|---|
| Kampf | MECH-02, MECH-03, BAND-01, HUD-01, HUD-05, HUD-06, HUD-10, BOARD-01 |
| Jagd, Vertrag, Brett | MECH-01, B-02, QAB-01, EXT-03 |
| Orte und Reise | MECH-04, B-01, LOC-01, EXT-02 |
| Geld und Handel | MECH-05, HAN-01, HAN-02, HAN-04, HAN-05, GELD-01, GELD-02, GELD-03, PAIR-01, PRICE-01, PRICE-02, BUY-01 |
| Weltübernahme | EXT-01, EXT-04 |
| Party | PARTY-01, PARTY-02 |
| HUD-Schlüssel | HUD-07 |

Umfang:
- Produktcode: 18 Quelldateien, +470/−66 Zeilen, dazu 2 Promptzeilen in `content/deltas.json`.
- Kein neues Modul, kein neuer Fold-Fall, kein neues Spielstandformat, keine Migration.
- Keine Änderung fügt einen Modellaufruf hinzu.

**Übernommen nur im Testspieler und Labor:** HUD-02, HUD-03, HUD-04, HUD-07 (Leser), HUD-08, HUD-09, HUD-11, HUD-12.

**Vereinfachungen und Verträge (§8):**
- **EXT-01 und EXT-03:** Antwortzeilen für nicht gefragte Schritte bleiben protokolliert. Sie melden aber keinen „unvollständigen“ Weltabgleich mehr, der eine Wiederholung auslöste.
- **MECH-03:** Die Sprachregel für charge/rush/lunge wurde auf eine Regel zurückgeführt: Ein Wort, das die eigene Technik nennt, ist Technik und Annäherung zugleich. Das ersetzt eine Wortliste. Ohne die Vorstufe T3 hätten sich 17 Batchfälle geändert.
- **HAN-04:** Statt die gebundene Reparatur als zweiten Aufruf wieder einzuschalten, verlangt der Planervertrag den genannten Preis auch als Angebot.
- **EXT-02, EXT-04, GELD-02, PRICE-02:** Bekannte IDs ohne Namen, Etiketten und Artikelvergleiche wurden in den bestehenden Prüfungen berichtigt. Es kam kein Reparaturpfad hinzu.

**Bewusst verworfen oder nicht umgesetzt**, wiederkehrende Gründe:
- **Wortlisten:**
  - HAN-02 „it is“ als Zustimmung;
  - Erkennung umbenannter Registrierungsangebote;
  - Richtung „pay for“ bei B-08.

  Der Auftrag schließt vorsorglichen Ausbau aus.
- **Zusätzliche Modellaufrufe:**
  - HAN-04 B: Reparaturaufruf in jedem vierten Kaufzug;
  - eine zweite Bestätigungskarte vor jeder Vertragsaufgabe (QAB-01 A).
- **Automatische Annäherung in der Engine** (HUD-01 A, MECH-03 C): Sie widerspricht N5 B und der Spielerhoheit.
- **Lockerung des eingefrorenen Finanzlesers:** HAN-03 (X-11) wurde vollständig verworfen; ebenso B-05 und die Münzwort-Summen (N9 B).
- **Schemalockerungen und neue Reparaturpfade:**
  - EXT-02 B (`name?`);
  - EXT-03 A (Umdeutung in einen Faden);
  - Preiszitat aus `said`.
- **Geografische Beweisarchitektur, neue Ortsnähe, Rückkehr zu GPT-A*:** MECH-04 C, Vertragsgegenstände knapp außerhalb des Suchgebiets.
- **PRICE-03 (X-41):** Ein Artikelvergleich über gemeinsame Gattungswörter („jar“, „salve“) hielt in M2-F-31021 #5 einen neuen Preis fest. Es floss kein Gold, und der Kauf wurde drei Eingaben später richtig gebucht. Vorgeschlagen ist: Eine Zeile gilt nicht als dieselbe Ware, wenn beide Seiten ein eigenes Schlüsselwort tragen. Der Vorschlag wurde nicht umgesetzt:
  - Für eine natürliche Gegenprobe blieb kein Budget.
  - Eine beschreibende Zusatzangabe („pain salve for wounds“) könnte dann eine verbotene Erhöhung durchlassen.
  - Er steht zur Nutzerentscheidung im Änderungsindex.

### Natürliche Belege je Änderung

Jede Änderung ist frei am natürlichen Original belegt: Rot auf der Basis, Grün auf dem Kandidaten, Schutzfälle grün. Natürlich belegt ist eine Änderung erst, wenn ein späterer Lauf auf einem Kandidaten mit der Änderung dieselbe Lage wieder hervorbrachte.

Die Bewerter setzen dafür Beobachtungspunkte (`auswertung/WATCH.md`): `:ok`, wenn die Lage auftrat und hielt, sonst einen Befund. Tabelle aus `werkzeuge/watch_table.py`:

Gezählt sind Eingaben mit dem Beobachtungspunkt: gehalten (`:ok`) / Befund. Gruppen nach Kandidat; M0 = Phase 1 auf `a989a370`.

| Punkt | prüft | M0 | K1–K6 | K8–K15 | K17/K18 |
|---|---|---|---|---|---|
| `hunt_terms_conflict` | MECH-01 Jagdbedingungen (X-03) | 0 / 3 | 46 / 4 | 31 / 4 | 7 / 1 |
| `area_attack_approach` | MECH-02 Flächenangriff nach Annäherung (X-01) | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| `charge_words` | MECH-03 charge/rush/lunge (X-08) | 1 / 1 | 22 / 2 | 18 / 1 | 0 / 0 |
| `new_place_area` | MECH-04 Gebiet neuer Orte (X-04) | 11 / 17 | 45 / 24 | 38 / 16 | 12 / 1 |
| `go_frame_contradiction` | MECH-04 Rahmen eines Weges | 0 / 8 | 0 / 24 | 1 / 13 | 0 / 0 |
| `money_without_amount` | MECH-05 Geld ohne Betrag (X-02) | 1 / 1 | 12 / 6 | 14 / 2 | 1 / 0 |
| `novice_enemy_level` | B-02 Rang für gewöhnliche Tiere (X-13) | 6 / 4 | 26 / 0 | 21 / 2 | 8 / 1 |
| `price_as_gift` | Preisfrage als Geschenk (BUY-01, X-39) | 4 / 0 | 4 / 0 | 5 / 0 | 2 / 0 |
| `sleep_price_from_reply` | Schlafpreis aus der Antwort (HAN-04/05, GELD-03) | 3 / 6 | 5 / 6 | 13 / 12 | 1 / 1 |
| `payment_card_lost` | Zahlungskarte bei Ortswechsel | 0 / 0 | 0 / 3 | 2 / 0 | 0 / 0 |
| `similar_service` | ähnliche Leistungen | 0 / 0 | 0 / 5 | 2 / 2 | 0 / 0 |
| `extractor_failure_continuation` | Folgezug nach Extraktorfehler (EXT-01–04) | 9 / 1 | 23 / 6 | 7 / 3 | 3 / 0 |
| `extractor_emergency` | Extraktor-Notpfad (Häufigkeit) | 0 / 14 | 0 / 48 | 0 / 15 | 0 / 3 |
| `hud_block` | HUD-Wahl blockiert (HUD-01/05/06/10, BOARD-01) | 0 / 3 | 0 / 14 | 9 / 10 | 0 / 1 |
| `hud_text_mismatch` | HUD und Text verschieden gebucht | 0 / 1 | 0 / 1 | 0 / 4 | 0 / 0 |
| `conditional_travel_false_refusal` | Reise mit Bedingung | 3 / 1 | 1 / 3 | 0 / 2 | 0 / 0 |
| `halt_time_vs_route` | Halt und Reisezeit | 2 / 6 | 0 / 1 | 2 / 3 | 0 / 0 |
| `reserved_quest_object` | reservierter Questgegenstand | 0 / 1 | 0 / 5 | 3 / 15 | 0 / 0 |
| `npc_duplicate` | Person doppelt angelegt | 0 / 3 | 0 / 12 | 0 / 11 | 0 / 1 |
| `memory_gap` | Person vergisst Gesagtes | 2 / 1 | 1 / 12 | 1 / 9 | 2 / 0 |
| `other_currency` | andere Münzwörter in der Erzählung | 0 / 9 | 0 / 14 | 0 / 10 | 0 / 0 |

**Lesart:**
- **MECH-01:** Von M0 zu den Kandidaten geht der Anteil der Befunde von 3 von 3 auf 9 von 93 zurück. Rest: die Gruppenzeile „young“ (Extraktor, M3-R-32061) und Erzählerwidersprüche zum Brett.
- **MECH-03:** 40 gehaltene Fälle, 3 Befunde, jeweils im Kampfeinstieg.
- **MECH-04:** Das Gebiet neuer Orte ist auf K1–K15 überwiegend richtig. Die Befunde sind Gasthauszimmer, Hütten und Höfe, die der Planer als eigene Orte anlegt. `go_frame_contradiction` bleibt als Beobachtung ohne Buchungsfolge.
- **MECH-05:** Die Befunde K1–K6 betreffen Kartenanzeigen vor GELD-02; auf K8–K15 bleiben 2.
- **MECH-02:** in keinem Lauf vorgekommen (Datenlücke).
- **HUD:**
  - Blockaden verschoben sich von Kampfbindungen (K1–K6) zu Rückmeldungen (B-09) und einem Planer ohne Befehle (K15 t75).
  - Auf K8–K15 hielten 9 Fälle, die vorher blockiert hätten (HUD-05/06/10, BOARD-01).
- **Reservierter Questgegenstand:** Er bleibt der deutlichste wiederkehrende Befund. Auf K8–K15 gab es 15 Befunde in M3-R-32061, M3-R-32061-T1 und M4-G-31012. Dazu kommen M1-G-31012, M3-M-32045 und M3-M-32051. Ursache: Der erzählte Fund liegt in einem Nachbarort oder ist eine Kopie, nicht der reservierte Gegenstand. Eine Lösung verlangt eine Regel zum Suchgebiet; das steht unter „Nicht umgesetzt“.
- **Personen doppelt angelegt** (`npc_duplicate`) und **andere Münzwörter** (`other_currency`): bleiben ohne Eingriff (B-03; Personen: kein vorsorglicher Ausbau).

**Je Änderung des Endstands** (natürliche Wiederkehr nach der Änderung; Einzelheiten im Register):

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

## 9. Technische und natürliche Abnahme

### 9.1 Technische Abnahme

Die Abnahme lief auf dem Endstand K17 `3eb7dc23` (Worktree, sauber). Die Runner-Tests liefen zusätzlich auf K18 `be606453`. Der Produktcode von K18 ist mit K17 identisch, der Unterschied zu K17 sind 0 Produktzeilen.

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` (K17) | **4536/4536 bestanden**, 0 Fehler, 238 s |
| Batch-Replay (Referenz `b7e4dc9a`, 4.3.0-c.6.6.287) | 2235 Fälle verglichen, 231 abweichend, alle 231 mit ihrer genauen Ausgabe angenommen, **0 nicht angenommen** |
| Modern-Replay (gleiche Referenz) | 298 Fälle, **0 offen**, 227 über eine Promptregel und 20 mit ihrem genauen Eintrag angenommen; keine Bekanntfehler-Fälle verändert |
| Historische Kampagnen im Release-Lauf | b16–b19: 0 Replay-Fehler, 0 Fold-Fehler, 0 Validierungsprobleme |
| `npm run test:tools` | K17: 263/263; K18: 265/265 (dazu `hud12_fold.test.js`, 2 Tests) |
| `npm run test:ui` (HUD, echtes Chromium) | K17: 287/287; K18: 287/287 |
| ST-Smoke `campaign_current`, isoliert in `/tmp/avereth-st-sandbox` (K18, nach allen Live-Läufen) | **OK, 72/72** |
| Eingefrorener Finanzleser N9 B (`src/v4/finance_evidence.js`, SHA-Test) | unverändert, Test grün |

Hinweise zur Abnahme:
- Die Replay-Referenzen wurden nicht neu gebasht.
- Neu angenommen wurden nur die im Änderungsindex genannten Promptregeln und Einzelfälle. Jede Annahme ist mit ihrem Experiment begründet.
- Der Host-Testbereich enthält nur `tests/unit/st_sandbox.test.js`, die Wächterlogik der Sandbox. Er greift auf kein persönliches Profil zu.

### 9.2 Freie Revisionsprobe über die natürlichen Kampagnen

`werkzeuge/revision_probe.mjs` (Version 1.1) nimmt jeden gespeicherten natürlichen Chat und führt ihn durch den echten Hostcode (`index.js` + `src/`) des Endstands. Der SillyTavern-Ablauf (Version 1.19.1) wird dabei Schritt für Schritt nachgestellt. Geprüft werden:
- Laden (`host_load`, frische Instanz);
- Speichern als Disk-Projektion und erneutes Laden (`roundtrip`);
- Bearbeiten einer Spielerzeile (`edit.apply`, `edit.restore`, `restore_after_reload`);
- Swipe (Überswipe und Standardswipe);
- Neu erzeugen. Erzähler und Extraktor antworten dabei mit der aufgezeichneten Antwort; jeder andere Modellaufruf zählt als Befund.

Es entstehen keine Netz- und keine Providerkosten.

**Ergebnis auf K18 `be606453`** (Produkt = K17; `auswertung/REVISIONSPROBE_K18.md/.json`):
- **Umfang:** 56 Läufe mit Laufverzeichnis, alle Phasen und alle Kandidaten.
- **Kalibrierung:** bestanden (12/12).
- **Gesamt:** **2940 von 2940 gemessenen Prüfungen bestanden, 0 Fehler**, 93 nicht messbar. Nicht Messbares zählt nie als bestanden.

| Bereich | bestanden | nicht messbar |
|---|---|---|
| Laden, Speichern, Fold, Validierung | 281/281 | – |
| Bearbeiten und Wiederherstellen | 1392/1392 (davon 452 an geschützten Folgen: Geld, Besitz, Kampf, Quest) | – |
| Swipe der letzten Antwort | 230/230 | 50 |
| Swipe älterer Antworten | 856/856 | – |
| Neu erzeugen | 181/181 | 43 |

- **Unerwartete Modellaufrufe:** keine.
- **Abgeschnittene Weltübernahme** (M3-M-32045): Die einzige im Korpus wurde beim Laden genau einmal wieder aufgenommen (`reload.resume_pending` 1/1).
- **Nicht messbar** sind Swipe und Neu erzeugen in vier Fällen:
  - Die letzte Zeile ist keine aktive Erzählerantwort: Abbrüche bei der Erschaffung (0 Eingaben), eine Spielerzeile oder eine Systemzeile am Laufende.
  - Der aufgezeichnete Extraktoraufruf hat wegen eines Transportabbruchs keine Antwort (M3-M-32045 Index 160).
- **Gespielter Commit:** Jeder Chat wurde zusätzlich mit dem Commit gefaltet und geprüft, auf dem er gespielt wurde (`--played-engines`). Zwischen gespieltem Stand und Endstand gibt es **keine Abweichung**, und die Integrität am Laufende war überall 0 → 0.

Grenzen der Probe:
- Sie läuft auf einem nachgestellten SillyTavern-Kontext, nicht in der echten Oberfläche.
- Bearbeitet werden nur Spielerzeilen.
- Erzeugte Swipes tragen synthetische Prosa.

Die echte Oberfläche deckt der ST-Smoke ab (Abschnitt 9.1).

**Natürliche Revisionsfälle**, getrennt von der Probe:
- „Erneut übernehmen“ (HUD action-retry) wurde 8-mal gedrückt:
  - M3-M-32045 4-mal;
  - M3-R-32061 1-mal (t45, Ende durch HUD-11);
  - M3-W-32041-T1 1-mal;
  - M4-G-31015-T1 2-mal. Hier scheiterte die Wiederholung (B-10, Kapitulation).
- Sichere Fortsetzungen: 8 in 7 Läufen.
- Bearbeiten, Swipe und Neu erzeugen kamen natürlich nicht vor.

### 9.3 Natürliche Abnahme

Die natürliche Abnahme nach §13.10.2 ist **nicht bestanden**: Kein Zielwert wird erreicht (Abschnitt 2). **Der abschließende Produktstand K17/K18 hat keine ausreichende natürliche Evidenz.** Er lief in 7 Läufen mit 94 Eingaben, ohne Langkampagne. Die vier letzten Änderungen BOARD-01, PRICE-02, BUY-01 und HUD-12 hat kein natürlicher Lauf erneut ausgelöst, und PRICE-02 ist als unvollständig belegt. Die Langkampagnen liefen auf K2–K15; die Änderungen K16–K18 betreffen Handel und Testspieler, nicht die Kampagnenstruktur.

## 10. Kosten und Datenlücken

**Abrechnung** (`auswertung/ABRECHNUNG.json`, `messung/meter/ledger.jsonl`). Der Schlüsselverbrauch laut OpenRouter stieg während des Tests von 15,73798655 auf 18,59987906 USD.

| Größe | USD |
|---|---|
| Verbrauch laut Schlüssel (Differenz) | 2,861893 |
| abgerechnet laut Ledger (6186 abgerechnete Aufrufe) | 2,860810 |
| Abweichung Schlüssel – Ledger | 0,001083 (unter 0,04 %) |
| vom Wächter gezählt (einschließlich zweier zurückgehaltener Reservierungen) | 2,866602 |
| Rest bis zur operativen Grenze 2,95 | 0,083398 |
| Rest bis zur Auftragsgrenze 3,00 | 0,133398 |

**Kosten nach Gruppe und Rolle:**

| Gruppe | USD |
|---|---|
| Phase 1 | 0,342097 |
| Phase 2: gezielte K17-Prüfung M2 | 0,056795 |
| Phase 2: technische Vorläufe TV | 0,009322 |
| Phase 3 | 1,925755 |
| Phase 4 | 0,526769 |
| Technik (Preflight) | 0,000072 |

| Rolle | USD |
|---|---|
| Erzähler | 0,826320 |
| Planer | 0,774306 |
| Planer-Reparatur | 0,150773 |
| Extraktor | 0,730032 |
| Extraktor-Notfall | 0,001856 |
| Kapitulation | 0,000742 |
| Brett | 0,023334 |
| Brett-Reparatur | 0,010618 |
| Testspieler | 0,342514 |

Je gewertete Eingabe kostete das etwa 0,002 USD, stabil über alle Phasen:

| Phase | USD je Eingabe |
|---|---|
| Phase 1 | 0,00192 |
| Phase 3 | 0,00202 |
| Phase 4 | 0,00191–0,00211 |

**Vom Wächter zurückgewiesen oder unklar:**
- **Vor der Erzeugung abgewiesen** (429, einmal 502, nicht abgerechnet): 1373 Aufrufe, davon 580 in Phase 1 und 771 in Phase 3. Die Parallelität wurde dabei auf 2 und zeitweise 1 gesenkt.
- **Unklar, ohne Rückmeldung der Gegenseite:** 2 Aufrufe, beide beim Containerneustart 17:25:54 UTC (M3-W-32047, M3-R-32049). Sie blieben mit 0,005792 USD reserviert und wurden nie wiederholt; die Läufe liefen neu unter `-T1`.
- **Rundengrenze:** 11 Anfragen des Testspielers wies der Wächter ab („Rest unter der Zugreserve“). Damit endeten die budgetierten Gegenproben.

**Datenlücken:**
1. **M3-W-32047 und M3-R-32049 (K3):**
   - Durch den Containerneustart gibt es kein `run.json`.
   - Archiviert sind der letzte von SillyTavern gespeicherte Chat und das Runner-Protokoll (`kampagnen/abgebrochen/…/partial`).
   - Ihre Eingaben sind bewertet. Messwerte zu Aufrufen und Wartezeiten fehlen.
2. **MECH-02 (Flächenangriff)** wurde natürlich nie ausgelöst. Der Beleg ist nur kostenlos (Rot/Grün, Korpus).
3. **Bearbeiten, Swipe und Neu erzeugen** kamen in keinem natürlichen Lauf vor. Sie sind nur durch die freie Revisionsprobe über die gespeicherten natürlichen Chats belegt (Abschnitt 9). Natürlich vorgekommen sind:
   - 8 sichere Fortsetzungen;
   - 8 Drücke auf „Erneut übernehmen“ (HUD action-retry) in 4 Läufen.
4. **Endstand K17/K18:** Wenig natürliche Belege.
   - Es gibt nur 2 gezielte Läufe (M2) und 5 Gegenproben, insgesamt 94 gewertete Eingaben.
   - Die vier letzten Produktänderungen BOARD-01, PRICE-02, BUY-01 und HUD-12 hat kein natürlicher Lauf erneut ausgelöst.
   - PRICE-02 ist in M2-F-31021 #5 als unvollständig belegt (Abschnitt 2.2).
5. **Klassen nur über Leitfaden und Persona gesteuert:** Der Testspieler wählt Bedienweg und Handlung frei. Ein reiner HUD-Weg kam nur 14-mal vor (Phase 1, 3 und 4 zusammen).

## 11. Verbleibende Probleme nach Relevanz

Die Einordnung folgt dem Auftrag:
- **Pflicht:** falsche geschützte Buchungen, Speicher- und Revisionsfehler, wiederkehrende Blockaden, nicht fortsetzbare Kampagnen, häufige Mechanikfehler.
- **Sinnvoll:** unnötige Folgezüge, vermeidbare Aufrufe, unklare Rückmeldungen, Unterschiede zwischen HUD und Text.
- **Beobachtung:** alles Übrige.

Speicher- und Revisionsfehler, nicht fortsetzbare Kampagnen und Produktabbrüche gibt es auf keinem Kandidaten seit K1.

### Pflicht: offen, an verbindliche Grenzen gebunden

| # | Problem | Natürliche Fälle | Warum offen | Entscheidung für den Nutzer |
|---|---|---|---|---|
| 1 | **Zusage zur Gildengebühr nicht gelesen (F2).** „Here's twenty gold“ und „Yes … twenty gold“ zahlen nicht, wenn die Gebühr nur in der Erzählung genannt wurde. Folge: 1–4 Zusatzeingaben am Kampagnenstart; der Erzähler erzählt die Registrierung trotzdem. | auf dem Endstand 3 von 5 Registrierungen (M4-G-31027 t6, M4-E-31025-T1 t5, M4-A-31029 t7); vorher B-05 und Phase 1 | Die Lesart liegt im eingefrorenen Finanzleser (N9 B). Eine zweite Lesart in `commands.js` wäre ein zweiter Finanzleser (wie bei B-05 verworfen). | **Empfehlung:** eine Gebührenkarte „Registrierung bezahlen (20 Gold)“ im HUD, sobald die Gebühr genannt ist oder eine Annahme an der Mitgliedschaft scheitert. Sie ändert keinen Leser. **Alternative:** N9 B für die kanonische Gildengebühr um Zustimmung („yes“) und Übergabe („here's“) mit genau dem Gebührenbetrag lockern. |
| 2 | **Bergungsvertrag hängt am reservierten Gegenstand.** Der erzählte Fund liegt in einem Nachbarort (Hütte, Hof, Lichtung) oder ist eine Kopie. Die Abgabe scheitert mit „has not been found“. | 6 Läufe: M1-G-31012, M3-M-32045, M3-M-32051, M3-R-32061, M3-R-32061-T1, M4-G-31012; 15 Befunde `reserved_quest_object` auf K8–K15 | Eine Lösung braucht eine Regel zum Suchgebiet, also neue Ortsnähe. Der Auftrag schließt neue Mikrogeografie aus. | Suchgebiet um Orte erweitern, die vom Suchgebiet aus betreten werden, oder einen erzählten Fund an das reservierte Objekt binden. Mindestens sollte die Ablehnung den Grund nennen. |

### Pflicht: geschützte Fehlbuchungen, modellseitige Einzelfälle

Auf K8–K15 gab es 8 geschützte Fehlbuchungen auf 573 legitime Eingaben (1,4 je 100), auf K17/K18 eine auf 87 (1,1 je 100). Drei der acht wurden danach behoben: PAIR-01, BUY-01, PRICE-02. Offen sind je ein Fall:

| Fall | Art | Ursache |
|---|---|---|
| M3-M-32059-T1 #77 | Geld | Ein Lotpreis (31 Gold für Haut, Zähne, Giftsäcke) wurde als Preis eines Stücks gebucht. Planer. |
| M3-M-32059 #20 | Kampf | Eine nie bekämpfte Kreatur wurde als tot gebucht. Extraktor. |
| M3-R-32061 #39 | Quest | Die Gruppenzeile „young“ machte jeden Wolf unzählbar. Extraktor. |
| M4-G-31012 #8 | Besitz | Eine Kopie des Questgegenstands wurde genommen. Extraktor; zu Problem 2. |
| M3-W-32063 t27 | Besitz | Ein ganzer Trank wurde durch „a first spoonful“ verbraucht. Extraktor. |
| M2-F-31021 #5 | Geld (gehalten, nicht bewegt) | Ein Preis wurde über gemeinsame Gattungswörter festgehalten (PRICE-03, X-41, nicht umgesetzt). |

Keiner dieser Fälle wiederholte sich. Ein Eingriff wäre je eine Wortheuristik oder eine Prüfung am Modellausgang gewesen.

### Sinnvoll

| # | Problem | Fälle |
|---|---|---|
| 3 | **Handel im Gespräch:** genannter Preis ohne Handlungsanker nicht bindend; Summe in Münzworten abgelehnt (N9 B); Bestellung „für höchstens N“ und Anzahlung nicht buchbar; nach einer Ablehnung erneut genannter Preis nicht gespeichert; „CLARIFY — which one?“ ohne Auswahl | W-32063 t28–t31; M2-F-31019 t11–t13; M4-G-31027 t14/t16; Phase 3 `price_not_binding` 13, `clarify_trade` 13 |
| 4 | **Rückmeldungen, die nach Verlust aussehen, ohne einer zu sein:** interne Bindungszeilen (B-09); „OVERREACH … not applied“ auf eine schon gebuchte Übergabe; „WORLD TAKEOVER INCOMPLETE“ auf harmlose Zeilen; Vertragsknopf beim Klick abgelehnt | M3-W-32063 #17, M4-E-31008 #17, M4-A-31029 t5/t14, M4-G-31027 t7 |
| 5 | **Drift langer Kampagnen:** doppelte Personen (20 in Phase 3, NPC-Wiederverwendung 78,5 %); Zimmer und Hütten als eigene Stadtorte; Uhr hinter der Erzählung. Die Qualität der zweiten Hälfte fällt (93,0 % → 80,5 % sofort auf K13–K15). | Abschnitt 4 |
| 6 | **Erzähler:** erzählt nicht gebuchte Zahlungen, Registrierungen und Nächte; erfindet Bedingungen, Belohnungen oder Sperren; selten sichtbare Arbeitsanweisungen (3 von 1291 Antworten) | M4-E-31025-T1 t6–t10, M4-D-31023 t13/t14, M4-G-31027 t12/t14, M3-R-32053 t60 |

### Beobachtungen

7. **Gegner weit über dem Novizen ohne Stufenangabe im HUD:** Dungeon-Späher Stufe 5/4 (M4-E-31025). Kein vorsorgliches Rebalancing, die Warnung stand nur im Brett.
8. **Reisezeit 15/60 gegen erzählte Entfernungen** („half a day“ = 60 min). Festgelegt durch N8 A.
9. **Andere Münzwörter in der Erzählung** (B-03): keine Buchungsfolge.
10. **Flächenangriff (MECH-02):** nie natürlich vorgekommen.
11. **Planer bindet eine HUD-Auswahl ohne Befehle** (M3-W-32063 t75): ein Fall.

## 12. Empfohlener Endcommit

**Empfohlener Produktstand: K17 [`3eb7dc23b8a699b11605e9e3c7b3d15fcb6c606c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3eb7dc23b8a699b11605e9e3c7b3d15fcb6c606c)** auf `experiment/287-architecture-simplification` („Mechanik-Naturtest BUY-01 …“).

**Branchkopf: K18 [`be606453bc52fcd2f8530e3689abd52277789f5c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/be606453bc52fcd2f8530e3689abd52277789f5c).** K18 ist K17 plus die Runnerkorrektur HUD-12 (`tools/st_live/live/`) und ihr Test. Der Produktcode (`src/`, `content/`) ist mit K17 Zeichen für Zeichen gleich.

- **Für einen Spieltest:** Wer installiert, kann K18 als Branchkopf nehmen. Das Produkt ist dasselbe.
- **Für weitere automatische Naturtests:** K18 ist der richtige Stand, denn nur er enthält HUD-12.

Gegenüber dem Ausgang `a989a370` enthält der Endstand:
- 33 Produktänderungen: 18 Quelldateien, +470/−66 Zeilen, 2 Promptzeilen.
- 8 Runner-Korrekturen.
- 21 Replay-Testdateien mit 19 natürlichen Reproduktionsfixtures, 3 HUD-Testdateien und 5 Runner-Testdateien.

Nicht enthalten ist das nicht umgesetzte PRICE-03 (X-41).

Status: Experiment. Keine Versionsanhebung (Engine bleibt `4.3.0-c.6.6.287`), keine Übernahme in den Entwicklungsbranch, A0 `851f6278` bleibt der reguläre Stand. Eine Übernahme ist eine Nutzerentscheidung.

## 13. GO/NO-GO für einen persönlichen Featherless-Test

**Empfehlung: NO-GO** für einen persönlichen Featherless-Test als Abnahme des Endstands. Das ist nur eine Empfehlung; die Entscheidung liegt beim Nutzer.

**Gründe:**
1. **Zielwerte §13.10.2 nicht erreicht, in keiner Gruppe.** Der Endstand K17/K18 liegt bei:

   | Kennzahl | Endstand | Ziel |
   |---|---|---|
   | sofort erfolgreich | 85,1 % | ≥ 95 % |
   | wiederhergestellt | 38,9 % der Gelegenheiten | ≥ 99 % |
   | Fehlbuchung | 1 | 0 |
   | NPC-Wiederverwendung | 87,5 % | ≥ 90 % |

   Nach der geltenden Regel (Abschlussbericht des Architektur-Naturtests, §12) gibt es keinen persönlichen Test vor einer erfolgreichen natürlichen Abnahme.
2. **Der Endstand hat keine ausreichende natürliche Evidenz.**
   - Auf K17/K18 liefen 7 Läufe mit 94 Eingaben, keine Langkampagne.
   - Die vier letzten Änderungen BOARD-01, PRICE-02, BUY-01 und HUD-12 hat kein natürlicher Lauf erneut ausgelöst.
   - PRICE-02 ist in M2-F-31021 #5 als unvollständig belegt.

   Die Langkampagnen liefen auf K2–K15, die besten drei auf K13–K15.
3. **Eine wiederkehrende Reibung trifft den Anfang jeder Kampagne:** die Zusage zur Gildengebühr (Abschnitt 11, Nr. 1). Sie kostete in 3 von 5 Registrierungen 1–4 Eingaben.

**Was für den Endstand spricht:**
- 0 Produktabbrüche seit K1 in 1246 gewerteten Eingaben (Phase 2–4).
- Speichern, Laden, Bearbeiten, Swipe und Neu erzeugen über alle natürlichen Chats: 2940/2940.
- Geschützte Fehlbuchungen je 100 legitime Eingaben: 3,5 auf K1–K6, 1,4 auf K8–K15, 1,1 auf dem Endstand (eine, ohne bewegtes Gold). Der Ausgang lag bei 1,8, auf nur 163 Eingaben.
- Die beste Spielqualität aller Gruppen: 4,04 auf dem Endstand, 4,12 in seinen Gegenproben.
- Langkampagnen spielbar mit Reibung.
- Alle fünf GPT-MECH-Aufträge bearbeitet, vier davon natürlich bestätigt; MECH-02 kam nicht vor.

**Was zu einem GO fehlt:**
1. **Nutzerentscheidung zu Nr. 1 und Nr. 2 aus Abschnitt 11:** Gebührenkarte oder Lockerung von N9 B; Suchgebiet der Bergungsverträge.
2. **Je eine natürliche Langkampagne pro Klasse auf K18 oder seinem Nachfolger.** Geschätzt etwa 0,6–0,7 USD bei 0,21 USD je Lauf; eigene Budgetfreigabe nötig.
3. **GO, wenn** in diesen Läufen:
   - keine geschützte Fehlbuchung wiederkehrt;
   - keine Blockade von mehr als zwei Eingaben wiederkehrt;
   - kein Produktabbruch auftritt.

   Die Zielwerte §13.10.2 hat noch kein natürlicher Test erreicht, auch nicht auf A0. Ob sie für einen persönlichen Test unverändert gelten sollen, ist ebenfalls eine Nutzerentscheidung.

**Falls der Nutzer trotzdem persönlich testen will:** Dann ist K18 `be606453` der Stand; das Produkt ist dasselbe wie K17.
- Nach einer abgelehnten Registrierung hilft „I pay the twenty gold“.
- Featherless und ein anderes Modell sind von diesem Test nicht abgedeckt.

## 14. Archiv

Originale, Anfragen, Antworten, Chats, Ereignisse, Zustände, Runner-Protokolle, HUD-Bedienung, Seeds, Kosten, Commit und Endgrund je Lauf liegen in [`testrun_10b/openrouter-20261210-mechanik-naturtest/`](../testrun_10b/openrouter-20261210-mechanik-naturtest/README.md). Dort liegen auch das Experimentregister (`auswertung/EXPERIMENTE.md`, `experiments.json`), die Tabellen dieses Berichts (`auswertung/TABELLEN.md`), die Revisionsprobe, der Abrechnungsschluss, die Werkzeuge und `MANIFEST.sha256`. Vor der Veröffentlichung wurde das Archiv auf Schlüsselwerte (`sk-or-v1`, `Bearer sk-`) und E-Mail-Adressen durchsucht: 1297 Dateien, xz-Dateien entpackt; 0 Schlüsselwerte und 0 E-Mail-Adressen. Die einzigen Treffer des Adressmusters waren Chat-Dateinamen der Form `Datum@Uhrzeit.jsonl`.