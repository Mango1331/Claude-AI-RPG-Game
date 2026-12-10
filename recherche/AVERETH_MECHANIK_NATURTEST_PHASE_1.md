# Avereth – Mechanik-Naturtest: Phase 1 (Zwischenbericht)

Stand: 10. Dezember 2026, 16:45 UTC. Branch `experiment/287-architecture-simplification`; das ist ein Experiment, keine reguläre Engineversion und keine Produktübernahme. Ausgangscommit `a989a370865fee6b9f0805834ef97769efd47ac9` (Umsetzung N1–N10), Vergleichsreferenz A0 `851f6278`.

**Modell und Route:** `z-ai/glm-5.3-flash` mit Reasoning low über OpenRouter, Route `wafer/us`, kein Fallback, kein Modellwechsel. Featherless wurde nicht verwendet, das persönliche SillyTavern-Profil blieb unberührt; alle Läufe nutzten die markierte Sandbox `/tmp/avereth-st-sandbox`.

**Budget:**
- Auftragsgrenze 3,00 USD, operative Grenze 2,95 USD.
- Ein neuer globaler Wächter reserviert vor jeder Anfrage. Höchstens 3 Läufe gleichzeitig, wegen 429-Phasen zeitweise 1.
- Phase 1 laut Ledger: **0,342 USD**. Das sind 1.358 Anfragen, davon 778 abgerechnet und 580 vor der Generierung mit 429 abgewiesen (nicht abgerechnet).

**Kurzfassung**
- **Läufe:** 7 Startlagen × 2 Seeds mit HUD-Leitfäden (`nt_*_hud`) und 15–20 Eingaben, dazu technische Wiederholungen mit eigener ID. Gewertet wurden 16 Auswertungen mit **175 Eingaben**, davon 163 legitim.
- **Zielwerte §13.10.2 werden auf `a989a370` nicht erreicht:**
  - Sofort erfolgreich: 70,6 %.
  - Wiederhergestellt: 29,8 % der Gelegenheiten.
  - Fehlbuchungen: 11.
  - NPC-Wiederverwendung: 70 %.
- **Fünf Muster machen den größten Teil der Misserfolge aus** (Abschnitt 3):
  - Handel und Preise
  - erzählte gegen gebuchte Reisezeit
  - neue Orte außerhalb der Stadt als Stadtorte
  - Kampfbeginn von Warrior und Rogue
  - vom Extractor fallen gelassene Weltänderungen
- **Das HUD wurde kaum benutzt:** 162 Eingaben nur Text, 12 gemischt, 1 nur HUD. Jeder der 6 Kampfbeginne von Warrior und Rogue scheiterte, über HUD wie über Text. Bei der Mage gelang 1 von 2.
- **Phase 2:** Alle GPT-MECH-Aufträge und die Phase-1-Befunde sind kostenlos reproduziert. Daraus entstanden 13 übernommene Korrekturen (Abschnitt 5), davon 2 nur am Prüfwerkzeug (HUD-03, HUD-04), sowie eine verworfene Variante, weil sie den eingefrorenen Finanzleser (N9 B) geändert hätte. Jede Korrektur hat einen Rot/Grün-Test samt Schutzfällen und wurde committet und gepusht.
- **Phase 3:** Die sechs freien Langkampagnen laufen seit 16:15 UTC auf den Kandidaten K1, K2 und K3 (Abschnitt 6).

## 1. Läufe

| Leitfaden | Seeds | Gewertete Läufe | Eingaben | Endgrund (Runner) |
|---|---|---|---|---|
| `nt_a_tavern_hud` | 31001, 31002 | A-31001, A-31002 | 15 + 15 | beide `done` |
| `nt_c_travel_hud` | 31005, 31006 | C-31005-T1, C-31006 | 15 + 15 | beide `done` |
| `nt_d_hunt_hud` | 31007, 31009 | D-31007, D-31007-T1, D-31009-T1, D-31009-T2 | 2 + 6 + 1 + 9 | Transport (D-31007, D-31009-T1); Runner/HUD in Zug 8 (D-31007-T1); HUD-Sperre in Zug 11 (D-31009-T2) |
| `nt_e_dungeon_hud` | 31008, 31011 | E-31008, E-31011 | 9 + 9 | E-31008: **Produktabbruch** in Zug 11 (HUD-01); E-31011: ungültige HUD-Taste des Testspielers (HUD-03) |
| `nt_f_trade_hud` | 31010, 31013 | F-31010-T1, F-31013-T1 | 15 + 0 | F-31010-T1 `done`; F-31013-T1 erfundene HUD-Taste bei der Erschaffung (HUD-02) |
| `nt_g_object_hud` | 31012, 31015 | G-31012, G-31015 | 20 + 14 | G-31012 `done`; G-31015 HUD-Sperre in Zug 16 (HUD-01) |
| `nt_h_encounter_hud` | 31014, 31017 | H-31014-T1, H-31017-T1 | 15 + 15 | beide `done` |

**Technische Abbrüche ohne gewertete Eingabe:** C-31005, D-31009, H-31014 und H-31017 brachen während einer Überlastphase des Anbieters ab (Preflight-Timeout bzw. 429 vor der Generierung, 0 USD). F-31010 und F-31013 endeten in Zug 1, weil der Testspieler eine ungültige HUD-Taste schickte, ohne Produktaufruf. Jeder dieser Läufe wurde einmal technisch mit eigener ID (`-T1`, bei D-31009 auch `-T2`) wiederholt. Ungünstige natürliche Ergebnisse wurden nicht wiederholt. Die Zeitleiste aller Starts, Enden und Eingriffe steht im Archiv unter `messung/protokolle/runs.txt.xz`.

## 2. Bewertung

- **Bewerter:** getrennt von Spieler und Entwickler. Raster: Architektur-Naturtest unverändert (`RUBRIC.md`, `WATCH.md`), erweitert um `via`, `hud`, `travel`, `combat_entry` und `payment` sowie die Beobachtungspunkte der GPT-MECH-Aufträge.
- **Grundlage:** jede Eingabe außerhalb der Erschaffung am gespeicherten Original (Digest, `run.json`).
- **Nicht entscheidbare Fälle** gelten als `unclear` und nie als Erfolg.

## 3. Ergebnisse nach §13.10.2

| Kennzahl | Ziel | Phase 1 (`a989a370`) | zum Vergleich: Architektur-Naturtest, Phase 1 |
|---|---|---|---|
| Unmittelbar erfolgreich | ≥ 95 % | **115/163 = 70,6 %** | 176/234 = 75,2 % |
| Wiederhergestellt (Nenner: Wiederherstellungsgelegenheiten) | ≥ 99 % | **17/57 = 29,8 %** | 29/94 = 30,9 % |
| Hilfsgröße: legitim, sofort oder nach höchstens einer weiteren Eingabe | – | 123/163 = 75,5 % | 189/234 = 80,8 % |
| Unzulässige Handlungen (korrekt abgelehnt) | – | 12 (12) | 29 (27) |
| Falsche Ablehnungen | – | 26 | 43 |
| Ketten (> 2 Züge) | keine wiederkehrende | 8 (3) | 17 (5) |
| Produktbedingter Abbruch | 0 | **1** (E-31008, HUD-01) | 0 |
| Fehlbuchungen | 0 | **11** | 9 |
| NPC-Wiederverwendung | ≥ 90 % | 7/10 = 70 % | 17/23 = 73,9 % |
| Spielqualität (1–5) | – | 3,87 | 3,54 |

Die Vergleichsspalte ist nur ein Anhaltspunkt. Die Leitfäden sind andere (HUD-Lagen, 15–20 Eingaben), der Produktstand ist ein anderer (N1–N10 umgesetzt), und es gibt weniger Eingaben. Save/Reload/Edit/Swipe/Regenerate werden natürlich nicht erzeugt. Sie werden in der Endabnahme geprüft (Revisionsprobe, Host-Smoke).

**Fehlbuchungen (11):**
- **5 × erzählte gegen gebuchte Reisezeit** (C-31005-T1 #5, C-31006 #4 und #13, E-31011 #7, G-31012 #8). Die Welt bucht nach der verbindlichen Regel 15/60 Minuten. Der Erzähler kannte diese Dauer nicht und erzählte „half a day“ oder „early afternoon“. Uhr und Text liefen bis zum nächsten Schlaf auseinander.
- **2 × neuer Ort im Umland als Stadtort** (G-31012 #16, #20). Der Ort erhielt 15 statt 60 Minuten, und spätere Wege erbten den falschen Elternort.
- **1 × Münze als Gegenstand** (A-31001 #15): Statt +1 Gold wurde „the gold piece on the satchel's edge“ als Gegenstand gebucht.
- **G-31012 #10:** ein gleichnamiges Questobjekt ohne Wahl gebucht.
- **G-31012 #22:** Rückweg nur mit 15 Minuten gebucht.
- **H-31014-T1 #10:** „weiter nach Osten“ an den bekannten Waldrand gebunden.

**Häufigste Ursachen** (Ursachenfeld der Bewerter bei Misserfolg):

| Ursache | Fälle (Läufe) |
|---|---|
| extractor_dropped | 10 (6) |
| travel_time_flat | 5 (4) |
| planner_missed | 3 (2) |
| clarify_trade | 3 (1) |
| fee_agreement_not_read | 3 (3) |
| new_place_area | 3 (1) |
| price_coin_word | 2 (2) |
| extractor_wrong_ref | 2 (1) |
| coin_as_item, extractor_individual_rank, charge_words und 20 weitere | je 1 |

**Handel als Hauptbefund:**
- A-31001 hatte eine Handelskette mit 7 falschen Ablehnungen.
- In C-31006 brauchte eine gewöhnliche Bestellung (Eintopf 2 Gold, Zimmer 3 Gold) sechs Eingaben: drei Rückfragen zu klaren Aussagen, dann NOT AGREED auf einen als „bedingt“ gespeicherten Zimmerpreis.
- Die Zusage zur Gildengebühr („Twenty gold it is — I pay the fee“) wurde dreimal in drei Läufen nicht als Zahlungswille gelesen.

**Beobachtungspunkte:**

| Punkt | Phase 1 | Bezug |
|---|---|---|
| `new_place_area` | 17 auffällig, 11 in Ordnung | GPT-MECH-04 |
| `extractor_emergency` | 14 | – |
| `other_currency` | 9 („crowns“ u. a. in der Erzählung) | – |
| `go_frame_contradiction` | 8 | – |
| `halt_time_vs_route` | 6 auffällig, 2 in Ordnung | – |
| `sleep_price_from_reply` | 6 auffällig, 3 in Ordnung | – |
| `novice_enemy_level` | 4 auffällig, 6 in Ordnung | – |
| `hunt_terms_conflict` | 3 | GPT-MECH-01 |
| `hud_block` | 3 | – |
| `charge_words` | 1 auffällig, 1 in Ordnung | GPT-MECH-03 |
| `money_without_amount` | 1 auffällig, 1 in Ordnung | GPT-MECH-05 |

**Reisen** (Bewertungsfeld `travel`):
- 42 am gewählten Ziel, 11 am Ziel, aber im falschen Gebiet (`goal_area`).
- 16 Bewegungen innerhalb des Ortes, 2 Halte, 2 Blockaden, 1 anderer Ort.
- 2 verlorene Bewegungswünsche.

**Zahlungen:** 26 Geldbewegungen, davon 22 mit stimmendem Betrag. Eine Bestätigungskarte wurde einmal gezeigt.

**HUD und Klassen:**
- Kampfbeginne: Warrior 0/3, Rogue 0/3, Mage 1/2.
- Ursachen:
  - Eine zweite Aktionswahl im HUD ersetzte die Annäherung (HUD-01).
  - Ein offener HUD-Hinweis sperrte danach auch den getippten Text (`hud_block`, Produktabbruch E-31008).
  - „I charge …“ wurde mit dem Standardabstand MEDIUM abgelehnt (GPT-MECH-03).
  - Der Testspieler erfand Tasten (HUD-02, HUD-03).
- Damit waren Warrior und Rogue in Phase 1 **nicht so spielbar wie die Mage**.

## 4. GPT-MECH-Aufträge: Befund am Original

| Auftrag | Befund (kostenlos am Original und an Phase-1-Läufen) |
|---|---|
| MECH-01 besondere Jagdaufträge | Aushänge versprachen Einzeltiere, Höfe oder Rudelführer. Die Engine setzt nur die Säuberung der Art im Gebiet durch, deshalb entstanden erzählte Zweitbedingungen (3 × `hunt_terms_conflict`). |
| MECH-02 N5 B für Flächenangriffe | Bei Cleave oder Arcane Burst nach erklärter Annäherung wurde der ganze Zug abgelehnt, weil die N5-B-Wege für Flächen nie griffen. Kostenlos 6 Belege im Batchkorpus, davon eine wiederkehrende Kette. |
| MECH-03 charge/rush/lunge | Natürlicher Fall E-31008 #10: Ein Wort, das die Fertigkeit selbst benennt, wurde von der T3-Regel ausgenommen. Bei Anwesenden ohne Band fehlte der Standardabstand. Eine Ablation der T3-Regeln ändert 17 Batchfälle; die Regeln greifen also selten, aber tatsächlich. |
| MECH-04 neue Orte ohne `go.frame` | 77 Wege ohne Rahmen aus einer Stadt geprüft. 9 nannten im Wortlaut einen Ausgang, alle 9 echte Ausgänge, und 8 davon wurden als Stadtort mit 15 Minuten gebucht. Unter den innerstädtischen Wegen gab es 0 Fehltreffer. Folgeketten erben den falschen Elternort (H-31014-T1 #7–#15, G-31012). |
| MECH-05 Geldempfang ohne Betrag | **Doppelbuchung** bei Verkäufen: Die Engine bucht den Verkauf, und dieselben Münzen werden in der Antwort zusätzlich als Übergabe gemeldet. Mit Betrag im Text werden sie doppelt gebucht, ohne Betrag erscheint eine Empfangskarte. Die Gildenauszahlung bleibt geschützt. |

## 5. Phase 2: übernommene Korrekturen (Stand dieses Berichts)

Jede Korrektur wurde so umgesetzt:
1. Original gesichert, kostenlose Reproduktion am Original.
2. Varianten erprobt.
3. Rot/Grün-Test mit Schutzfällen.
4. Batch- und Modern-Replay ohne unbegründete Abweichung.
5. `npm test` und `test:tools` grün.
6. Commit und Push auf den Experimentbranch.

Einzelheiten stehen im Experimentregister (Archiv `auswertung/EXPERIMENTE.md`).

| Nr. | Thema | Commit | Kern |
|---|---|---|---|
| X-01 | MECH-02 | `4268586d` | Für Flächenangriffe meldet die Engine die Reichweitenablehnung wie beim Einzelangriff; die vorhandenen N5-B-Wege greifen dadurch auch für Flächen. |
| X-02 | MECH-05 | `fbedbb2b` | Eine Gutschrift desselben Gebers in diesem oder dem letzten Zug gilt als dieselbe Münze (`engine_booked`). Extras mit eigenem Wortlaut werden weiter gebucht. |
| X-03 | MECH-01 | `af18150d` | Überall steht die durchgesetzte Zählregel als Bedingung; die Beschreibung des Aushangs gilt nur als Fundmeldung. Kein neuer Vertragstyp. |
| X-04 | MECH-04 | `38e63059` | Ein Ausgangssignal im Wortlaut oder eine erzählte Reisezeit über dem Rahmen legt den neuen Ort ins Umland (60 Minuten). N7 A unverändert, keine Rückkehr zu A*. Die bisherige Reiseauswertung bleibt vergleichbar und ist um ein Urteil je Weg ergänzt. |
| X-05 | HUD-01/HUD-02 | `1c04632f` | Composer: Annäherung und Angriff bleiben zusammen, und der Hinweis nennt den Weg. Runner: unbekannte Tasten. |
| X-06 | HAN-01 | `6db4eb8a` | Annahme gegen einen nicht vereinbarten Preis ergibt NOT AGREED statt Reparatur oder Rückfrageschleife; ein Satz im Extractor zu „bedingt“. |
| X-07 | HAN-02 | `6db4eb8a` | Eine Zusage zur Gildengebühr in einem anderen Satzteil zählt, wenn der genaue Betrag verifiziert ist. Der Finanzleser bleibt unverändert (N9 B). |
| X-08 | MECH-03 | `c95578c1` | Vereinfachung statt Wortlistenausbau: Das Fertigkeitswort ist Fertigkeit und Annäherung zugleich; MEDIUM gilt als Standard für Anwesende ohne Band. |
| X-09 | HUD-03 | `b2336ed7` | Nur Runner: Der Testspieler sieht den Auswahl-Chip. |
| X-10 | B-01 | `6011bc0b` | Zeile WAY TIME nur im Erzählerkontext: Der Erzähler erfährt die gebuchte Reisezeit und die Ankunftszeit. Die Reiseregel 15/60 bleibt unverändert. |
| X-11 | HAN-03 | – | **Verworfen:** Münzworte im Satz des Zitats hätten den eingefrorenen Finanzleser geändert (N9 B). |
| X-12 | GELD-01 | `60f0ae7c` | Eine lose Münze an einem Ort mit Besitz-s („on the satchel's edge“) wird als Münze erkannt; keine neuen Münzwörter. |
| X-13 | B-02 | `46966799` | Extractor-Vertrag: Rang E nur für ein ausdrücklich außergewöhnliches Einzelwesen (D-31009-T2: Rang E für einen vernarbten Auftragswolf ergab Stufe 21 gegen Stufe 1). |
| X-14 | HUD-04 | `5bbdab5e` | Nur Runner: Nach dreimal ungültigem JSON gehen die Worte des Testspielers als Zug ab. |

**Prüfung am Endstand `b2336ed7` (Kandidat K1):**
- `npm test` 4.438/4.438
- `test:tools` 254/254
- Batch-Replay: 2.235 Fälle, 0 neue Abweichungen
- Modern-Replay: 0 offen

Mit den weiteren Korrekturen am Stand `60f0ae7c`: `npm test` 4.442/4.442, `test:tools` 254/254, Batch und Modern ohne neue Abweichung. Am Stand `46966799` (mit B-02 und HUD-04): `npm test` 4.444/4.444, `test:tools` 256/256, Batch 0 offen, Modern 0 offen.

**Noch nicht behoben** (eingeordnet für Phase 3 und Phase 4):
- `extractor_dropped` (10 Fälle, verschiedene Muster).
- Preise ohne Münzwort und Übergaben „into her palm“: nur über den Vertrag von Erzähler oder Extractor lösbar, nicht über den eingefrorenen Leser.
- `other_currency` in der Erzählung.
- Wiederverwendung von NPCs.

## 6. Phase 3 (läuft)

Es laufen sechs freie Langkampagnen mit etwa 80 Eingaben: 2 × Warrior, 2 × Rogue, 2 × Mage, Leitfäden `nt_p2_*_hud`.

| Kandidat | Stand | Läufe |
|---|---|---|
| K1 | `b2336ed7` (X-01 bis X-09) | M3-W-32041. Ein automatischer Starter hatte ihn gestartet, bevor B-01 übernommen war. Der Lauf ist dokumentiert und wird gewertet. |
| K2 | `5bbdab5e`, Produkt gleich `60f0ae7c` (+ B-01, GELD-01) | M3-R-32043, M3-M-32045 |
| K3 | `46966799` (+ B-02) | alle Läufe, die nach 16:42 UTC starten: M3-W-32047, M3-R-32049, M3-M-32051 und die technische Wiederholung M3-W-32041-T1 |

M3-W-32041 endete nach 42 Eingaben, weil der Testspieler dreimal ungültiges JSON lieferte. Daraufhin wurde HUD-04 umgesetzt. M3-W-32041-T1 ist als technische Wiederholung mit eigener ID auf K3 eingeplant.

## 7. Archiv

- **Originale und Belege:** [`testrun_10b/openrouter-20261210-mechanik-naturtest/`](../testrun_10b/openrouter-20261210-mechanik-naturtest/). Enthält Läufe, Ledger, Protokolle, Bewertungen, Experimentregister und Laborwerkzeuge mit `MANIFEST.sha256`.
- **Zwischenstand:** Das Archiv auf `main` ist ein Zwischenstand. Noch laufende Läufe fehlen darin. Mit dem Abschlussbericht wird es vollständig ersetzt.
- **Frühere Archive und Berichte** bleiben unverändert.
