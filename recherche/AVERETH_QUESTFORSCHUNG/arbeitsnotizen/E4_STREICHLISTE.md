# E4 Streichliste: Gegenprobe der Bestandseinstufungen (V1, V2)

Grundlage: Produkt .295 (A0 c7958ede, `<A0-Checkout .295>`, nur gelesen), Bestand `bestand_result.json` (V1 60, V2 78 Einträge), E1, E3, Nutzerbrief und Nutzerergänzung. Abkürzungen: G = src/v4/guild.js, W = src/v4/world.js, F = src/v4/firewall.js, C = src/context.js, P = src/v4/planner.js, I = src/v4/interpret.js, V = content/narrator/Avereth_Narrator_Contract_v4.txt, LB = lorebook/Avereth_World_Lore_v0.15.json. Zeichen sind gemessen mit e4_len.mjs, e4_code.py und e4_neu.py (alle drei im Ordner `verein`). Ein ≈ markiert eine Schätzung.

## 0. Rahmen und Kategorien

**Unterstützter Pfad.** V4, Pfad c, Ruleset 2, `private_quests: false`, Start ab CONTRACT_SINCE `4.3.0-c.6.6.132` (runtime.js:103-125). Neue Bretter verwenden dort immer COUNT_BOARD_PROFILE oder VARIABLE_BOARD_PROFILE (runtime.js:857). Damit gilt `noDelivery` (G:1357). Auf neue Bretter kommen also nur:
- count_rule-Jagden (G:2218-2225),
- Räumungen (G:1406-1413),
- v2/reach (G:2119-2136; RECOVER ist pausiert, content/rules.json:559).

contractReady (G:901-959) wertet Erfüllung so aus:
- v2 über goalState (:905-910),
- Räumung über clearDone (:912-914),
- count_rule über die Engine-Zählung (:918-923).

quest.ready, Beweis und Waren greifen nur bei Verträgen ohne count_rule und ohne Räumung (:924-958). Solche Verträge entstehen im unterstützten Pfad nicht mehr. Mit der Pre-Beta-Regel (main `01_ARBEITSWEISE_GPT_CODEX.md`:113-120) ist alles, was nur sie bedient, sofort streichbar.

**Kategorien**

| Kürzel | Bedeutung |
|---|---|
| S0 | entfällt sofort. Kompatibilitäts- oder Totcode im unterstützten Pfad, unabhängig von Stufe 1 |
| S1 | entfällt mit Stufe 1 (Engine-Planer, ERLEGEN/RÄUMEN/STELLEN, kein reach) |
| S1-N/O, S1-K | hängt von der Modellvariante ab |
| Sx | entfällt erst mit Stufe x bzw. mit dem genannten Baustein |
| B | bleibt (Begründung) |
| W | Bestandseinstufung widerlegt oder korrigiert |

**Fälle, die die Gegenprobe tragen (aus dem Code)**

- Jagdziele können aus der Erzählung stammen:
  - Der Kopf von pulse.js:1-4 sagt: „PULSE entscheidet das Fenster, die Geschichte formt es“.
  - takeOver übernimmt die Kreatur (world.js:1401-1417, population.js:106-110).
  - huntWhyNot (G:368-401) verlangt keinen Engine-Ursprung. Geprüft werden nur Familie, Region, Stadium, Fenster, Engine-Kampfende, Parteianteil und „nach der Annahme“.
  - Folge: Die Engine entscheidet die Erfüllung, aber sie besitzt die Ziele nicht allein.
- Das RECOVER des Produkts ist ein erzählter Fund: Der Extractor meldet `object.new anchor:` (catalog.js:684-686, recovery.js:1-20, anchors.js:253-270).
- `listing.gone` wird weiter angewandt, mit 'withdrawn' und taken_by_other auf älteren Brettern (W:2924-2966).
- Daten für D+ fehlen. welt295 hat 218 F- und 12 E-Populationen, 0 D, 9 F- und 7 E-Etagen; monsters.json outdoor hat Fenster nur für F und E.

## 1. Brettgenerator (V1 #0–#59; V2 B1–B12 = #64–#75 spiegeln dieselben Prompttexte)

### 1a. Prompt je Brettaufruf (Alderwatch Novice 13.403 Zeichen = System 11.831 + User 1.572; G:1426-1568)

| Bestand | Inhalt (Ort) | Zeichen | Bestand sagt | E4-Urteil | Begründung / Ersatz |
|---|---|---|---|---|---|
| V1#0, B1 | S07 Jagd/Räumung = Ausgang, proof [] (G:1483) | 1.019 | entfällt | S1 | Ersetzt durch count_rule und clearDone (G:2218-2225, :912). Der Legacy-Beweistext G:1484 (706) ist S0 und wird im Pfad c nicht gesendet. Der Satz „people are no hunt“ fehlt danach; zum Ersatz siehe W16. |
| V1#1, B11 | S42 JSON-Form (G:1537) | 808 | vereinfachen | S1-N/O; K: in R2 | Bei K ersetzt das 4-Felder-JSON in R2 diesen Block. |
| V1#2, #5, B12 | U04 KNOWN DUNGEONS, U05 PLACES (G:1555, :1557) | 813 + 460 | vereinfachen / entfällt | S1 | Der Planer liest die Daten direkt. Neu nötig sind L1 (Atlas-Ortszeile) und L2 (regionale Dungeons sichtbar), siehe §8. |
| V1#3, #4, #12, #13, B6 | S19 Körperpläne, S17 Habitat, S20 Stadium, S21 Populationen bindend | 527 + 460 + 334 + 331 | entfällt | S1 für F, teils für E; D+ siehe W15 | Der Planer wählt aus Populationen; huntWhyNot prüft Stadium und Fenster. |
| V1#6, #10, #18, #19, B8 | S23/S24/S26/S27 variabler reach-Vertrag, fallback_hunt (G:1447-1451) | 442 + 360 + 271 + 249 | vereinfachen / entfällt | S1 | Stufe 1 hat keinen reach-Aushang; der Aufsuchauftrag gilt als langweilig (Nutzerbrief). |
| V1#7 | S36 Benennung Kull/Räumung (G:1530) | 416 | vereinfachen | S1 | Mit X3 (Kull-Pfad) entfällt der ganze Block. |
| V1#8 | S38 proof 0–2 (G:1532) | 416 | entfällt | S1 (im Pfad c schon tot: G:1377 lehnt proof ab) | |
| V1#9, B7 | S22 FIXED BOARD 3+0+1 (G:1515) | 383 | entfällt | S1 | Ersetzt durch Planerregel R4 (etwa 5 Aushänge). |
| V1#11, B2 | S04 keine doppelten Zähljagden (G:1490) | 352 | entfällt | S1, W11 | Die Mechanik existiert schon: huntAllocation G:432-465, acceptContract G:214, Kartenhinweis G:554. activeHuntConflict wird als Planerfilter genutzt. Eine neue Regel braucht es nicht. |
| V1#14, #17, B9 | rules.json outdoor_boards open (319), payout (288) | 607 | entfällt | S1 als Prosa | Die Zahlenbänder wandern als Daten in die Lohnformel (L4, neu). |
| V1#15, #16, B10 | S39 kein GO als Reiseliste, S41 countOnly | 317 + 300 | entfällt | S1 | |
| V1#20, B5 | S13–S15 Strukturbeispiele, Kopierverbot | 615 | entfällt | S1-N/O; K: in R2 | |
| V1#21 | S18/S31 Intro-Anker, Startbrett (G:1509) | 311 | entfällt | S1 | Ersetzt durch R1 (Einstieg L1–4). |
| V1#22, B4 | S08/S29 Lieferungen (G:1496, :1517) | 437 | entfällt | **S0** | Wird heute trotz `noDelivery` gesendet (G:1496 ist nicht an noDelivery gebunden). Der Text ist tot und widersprüchlich. |
| V1#23 | S33/S35 rank, level, qtype, Lohnspanne | 233 | entfällt | S1 | Neu: Regel für Questlevel und qtype bei ERLEGEN, siehe §8. |
| V1#24 | S12/S40 aus der Umgebung; client und Titel (G:1500) | 310 | bleibt | **W13: nur K** | Bei N gibt R3 dem Erzähler die Stimme; bei O schreibt der Autor offline. |
| V1#25, #26 | U03 Jagdorte (85), U08 ON THE BOARD (30) | 115 | entfällt / redundant | S1 | |
| B3 | Engine schreibt Aufgabe und Endzustand (G:1491) | 190 | entfällt | S1 | |
| — | NOVICE TEST PROFILE (G:1472-1479) | ≈1.560 | fehlt im Bestand | **S0, X4** (0 je Aufruf; nur bei `!profile`) | |

**Summe Brettprompt je Aufruf**
- Heute: 13.403, davon S0 437.
- Mit Stufe 1, Variante N oder O: 0, es gibt keinen Brettaufruf mehr.
- Mit Stufe 1, Variante K: R2 (429) plus Faktenzeilen (≈5 × 100) ≈ 930.
- Reparaturaufruf (V1#55): S1, entfällt auch bei K wegen des totalen Parsers.

### 1b. Felder (V1 #27–#37)

| Bestand | Feld | E4 |
|---|---|---|
| #27–#30, #32–#36 | rank, level, qtype, payout, objectives, proof, habitat, variable.* | S1. Der Planer setzt sie. Für level und qtype braucht es eine neue Regel, für payout neue Lohnbänder (§8). |
| #31 | title, client | B, je nach Variante: K = Modell (R2), N = Erzählerstimme (R3, ohne Speicherung), O = Autor |
| #37 | variable title/task/anchors.name | S1 (kein reach) |

### 1c. Validatoren und Code (V1 #38–#59)

| Bestand | Code (Ort) | Zeichen Code | Bestand | E4 |
|---|---|---|---|---|
| #38–#40 | listingSchema, normalizeListing (G:1132-1144, :1671-1694) | 902 + 2.218 | entfällt / vereinfachen | S1. Bei K ersetzt durch den totalen Parser (neu, ≈30 Zeilen). |
| #41–#44, #46 | habitatWhy-Block (G:1279-1332) | 5.414 | entfällt | S1 für F, teils für E (W15) |
| #45 | huntGround und Ortsparser (G:1162-1255) | 7.543 | entfällt | S1, ≈. Offen ist, ob hunt.at für bookBoard Teile davon braucht (§10). |
| #47 | Duplikat aktiver Jagd (G:1740-1744; activeHuntConflict G:170-209) | 2.849 | bleibt | B bestätigt (W11). Die Funktion bleibt als Planerfilter; die Parse-Prüfung fällt mit parseBoard. |
| #48 | Kull→Räumung-Umdeutung, dungeonPartWhy, noCullWhy (G:1631-1658) | 2.008 | entfällt | S1, zusammen mit X3 |
| #49 | widersprüchliche Paare, Familienüberschuss (G:1762-1773) | in parseBoard | vereinfachen | **W12: S1.** Durch die Konstruktion ausgeschlossen; wird keine Planerregel. |
| #50 | variableListingWhy (contract_terms.js:148-227) | 6.162 | vereinfachen | S1 (kein reach) |
| #51–#55 | variabler Platz, introSubstitute, boardQuotaError, boardSlotRepair, Umankerung, Reparaturschleife, boardRepairGuidance | 3.794 + 1.354 + 1.497 + 2.027 + 3.759 + 1.577 | entfällt | S1 |
| — | parseBoard (G:1696-1824), simpleListingWhy samt Lieferzweig (G:1371-1420), boardRequest (G:1426-1568) | 11.225 + 4.202 + 27.948 | — | S1. Der Lieferzweig samt Altform-Pfad G:1384 ist S0. |
| #56 | Hash-Wiederverwendung (runtime.js:871-877) | 482 | bleibt | **W13: nur K**; bei N und O ohne Aufruf, also S1 |
| #57 | bookBoard legt ein Wildnisgebiet an (G:2160-2196) | 3.211 | vereinfachen | B in Stufe 1. Liefert die Ziel-ID hunt.at (catalog.js:203, ENT-420). Der Ort kommt künftig aus der Population bzw. dem Atlas (L1). |
| #58 | clearReference beim Buchen (G:2197-2210) | 1.070 | bleibt | B bestätigt (RÄUMEN) |
| #59 | Legacy-boardNeed (G:1113-1130) | 989 | entfällt | **S0** |
| X1 | board_availability (F:338-348), board.failed, guild.tried (domain.js:517-521), manualRetry (runtime.js:939-949), boardFailed (W:155) | 1.147 + ≈ | fehlt | S1. Ohne Modellaufruf kann das Brett nicht scheitern. |
| X3 | Kull-Pfad im Dungeon (cullTask, cullEndState, noCullWhy, dungeonCull, levelsNamed) | nicht gemessen | fehlt | S1 |
| X4 | HUNT_BOARD_PROFILE (G:46), outdoor_boards.legacy und legacy_required_levels | — | fehlt | S0 |

**Summe Brett-Code**
- Entfällt: ≈82.619 Zeichen in 16 Abschnitten (e4_code.py). Darin sind die S0-Anteile enthalten: Legacy-boardNeed 989 und Lieferzweig.
- Dazu kommen X1 (≥1.147) und X3.
- Es bleiben bzw. werden wiederverwendet: 2.849 + 3.211 + 1.070, bei K zusätzlich 482.

## 2. Planner (V2 P1–P19 = #0–#18; P.js, I.js, content/commands.json)

| Bestand | Inhalt (Ort) | Zeichen | Bestand | E4 | Begründung |
|---|---|---|---|---|---|
| P1 #0 | MECH 'Private jobs' (P:105, gefiltert :380) | 642 | entfällt | S0, heute schon 0 je Aufruf | nur Quellbereinigung |
| P2 #1 | FREE HELP (P:381, I:13-16) | 260 | bleibt | B bestätigt | Hilfe von NPCs ist keine Quest |
| P3 #2 | CONTRACT_RULES (P:166-177) | 2.047 | vereinfachen | **W2, teilweise** | Der Zettel-ID-Satz :168 (189) bleibt, weil parsePlan nur eine Fehlerzeile erzeugt und damit einen Reparaturaufruf auslöst (P:813-818, :534, :650). Er entfällt erst mit der deterministischen Ersetzung (neu, optional). :169 Abschied vom Empfänger (128) ist S0 (Lieferung). :170-176 abandon und Zettel sind Agency und bleiben. |
| P4 #3 | HANDOVER Registrierung (P:185) | 452 | bleibt | B bestätigt | |
| P5 #4 | HANDOVER Lieferung (P:186) | 530 | entfällt | **S0** (W19) | :189 (236) bleibt als allgemeine Übergaberegel. |
| P6 #5 | Beispiel „this one?“ (P:194) | 71 | redundant | bestätigt, ohne Stufenbezug | Durch :188 gedeckt |
| P7 #6 | ORDER-Beispiel Vertrag (P:217-218) | 570 | vereinfachen | **B** | Annahme und Aufbruch sind genau der Jagdablauf. Höchstens die Fähre durch eine Jagd ersetzen. |
| P8 #7 | Regex-Wächter announcedAbandon (P:226-280) | Code | vereinfachen | bestätigt | Der Teil owed→deliveryHandover ist S0; announcedAbandon bleibt. |
| P9 #8 | parsePlan Zettel→Quest (P:813-818) | Code | bleibt | B; siehe W2 | Nicht deterministisch, erzeugt nur eine Fehlerzeile |
| P10 #9 | Beispiele Gildenschalter (I:48-54) | 766 | vereinfachen | **W: B** | register, board.read und accept sind drei verschiedene Befehle, keine Dubletten. |
| P10/P17 | Beispiel Zettel unterschreiben (I:58-59) | 88 | vereinfachen | S0, nur zusammen mit dem Lore-Fix (lore.json:93, LB#26) | |
| P11 #10 | JOURNEY READY (I:55-57; commands.json rules[10]; journey.continue) | 410 + 361 + 726 | entfällt | **W1: B** | Gilt auch für eigene Ziele (intents.js:84-100, catalog.js:528). Nur das Wagenbeispiel wird in ein Zielbeispiel umgeschrieben (netto ≈0). Der Questzweig journeyWork (catalog.js:447, nur ESCORT/DELIVER; Code 4.168) ist S0 und wird bei Stufe 2 (Geleit) neu geprüft. |
| P12 #11 | Katalogblöcke (I:160-172) | dynamisch | vereinfachen | bestätigt | Die IDs bleiben nötig. |
| P13 #12 | questInfo je Vertrag (catalog.js:360-381) | 1.105 je Jagd | redundant | **W17: vereinfachen statt streichen**, sofort möglich | Die Kurzzeile behält die Zielort-ID (catalog.js:203, ENT-420), etwa 80 statt 45 Zeichen. Die Kurzform „QUESTS (more, short)“ gibt es schon (I:160-172). |
| P14 #13 | REGISTRATION CARD | dynamisch | bleibt | B bestätigt | |
| P15 #14 | commands.json rules[0..] (Verpflichtung, Zweck) | 380 | bleibt | B bestätigt | allgemeine Agency |
| P16 #15 | board.read nur beim Lesen (rules[9]) | 477 | bleibt | B bestätigt | Die Brettkarte bleibt auch bei N. |
| P17 #16 | Zettel unterschreiben ≠ turn_in (rules[11]) | 230 | vereinfachen | **S0** mit Lore-Fix | Im Pfad c gibt es keinen Beweis (G:1377). |
| P18 #17 | Befehle accept, turn_in, abandon, register, promote, board.read | 2.603 | bleibt | B. Der partial-Teil von turn_in (≈300) ist S1 (W20). | Teilstufe nur bei v2 |
| P19 #18 | Nutzerprompt PRIVATE JOBS (P:499-525) | 0 je Aufruf | entfällt | S0, nur Quelle (private_jobs.js 3.970 Code) | |

**Summe Planner je Aufruf** (unterstützter Pfad, eine aktive Jagd)
- S0: 530 + 128 + 230 + 88 = 976.
- questInfo: −1.025 je Jagd, sofort möglich.
- S1: ≈300.
- Bleibt: CONTRACT_RULES ≈1.919, HANDOVER ≈4.853, ORDER 2.202, Befehle ≈2.300, rules[9]/[10] 838, journey.continue 726.

**Code:** S0 private_jobs.js 3.970 und journeyWork-Zweig 4.168.

## 3. Extractor (V2 E1–E21 = #19–#39; content/deltas.json, extract.js, catalog.js)

| Bestand | Inhalt (Ort) | Zeichen je Aufruf | Bestand | E4 | Begründung |
|---|---|---|---|---|---|
| E1 #19 | quest.offer, „Paid work“ (deltas rules[6] 383, Typ 375) | 0 (extract.js:25-36 filtert) | entfällt | S0, nur Quelle | |
| E2 #20 | Overreach samt Arten (rules[2]; Typ 333) | 1.299 + 333 | vereinfachen | bestätigt, Kürzung nicht beziffert | Die Art guild_listing bleibt (siehe E3). |
| E3 #21 | Verträge nur vom BOARD (rules[5]; F:293, :374) | 149 | vereinfachen | **W5: B** | Gilt für Aushänge, die in Prosa erfunden werden, nicht für IDs. Die Erzählung kann Aushänge erfinden; nur diese Regel und der Wächter guild_listing verhindern das. |
| E4 #22 | Preise und Lohn gehören der Engine (rules[4]) | 312 | bleibt | B bestätigt | |
| E5 #23 | listing.gone nicht bei Erstanzeige (rules[7] 263; Typ 172; W:2924-2966 3.919 Code) | 435 | entfällt | **W6: S1 nur als Paket** | 'withdrawn' und ältere Bretter werden heute angewandt (W:2959-2965). Mit dem rollierenden Brett (R4) sind ältere Aushänge der Normalfall. Regel, Typ und Code fallen deshalb nur zusammen; danach zieht nur die Engine Aushänge zurück. |
| E6 #24 | Ort sparsam melden (rules[9]) | 240 | vereinfachen | bestätigt (Teilsatz „contract or search target“) | |
| E7 #25 | quest.detail (rules[13] 371; Typ 327; W:2884-2921) | 698 | vereinfachen | bestätigt; ob es ganz entfällt, ist offen (§10) | stripOwned und SIGN_OFF schützen schon. |
| E8 #26 | Plakette und Zettel nicht neu anlegen (rules[16]) | 182 | bleibt | B bestätigt (F:271-276) | |
| E9 #27 | GATHER-Mengen melden (rules[19]) | 456 | entfällt | **S0** | Waren nur im Legacy-Zweig (G:930-946) |
| E10 #28 | Beweis als Orientierung (rules[20]) | 241 | entfällt | **S0** | Pfad c: proof [] (G:1377) |
| E11 #29 | quest.ready MUSS (rules[21] 566; Typ 586; QUEST OUTCOME CHECK extract.js:213 ≈265) | 1.417 | entfällt | **S0** | Wirkt nur bei G:948 (Legacy). count, clear und v2 ignorieren es (G:903-923). |
| E12 #30 | quest.ready.alternative (domain.js:445-446; G:936, :951) | Code | entfällt | S0 | |
| E13 #31 | ESCORT nur durch Begleiten (rules[22]) | 298 | entfällt | **S0** (G:1407 lehnt Geleit ab) | Bei Stufe 2 nicht wiederbeleben, wenn die Engine das Geleit entscheidet. |
| E14 #32 | quest.progress (Typ) | 242 | engine_ableitbar | S1 | Nur Gedächtnis; die Karte zeigt die Engine-Zählung. |
| E15 #33 | quest.close (Typ, privater Wortlaut) | 674 | entfällt | **S0** | nur für private Aufträge (domain.js:87; F:309-336) |
| E16 #34 | object.for_quest/anchor, ANCHORS HERE (catalog.js:684-686), recovery.js | dynamisch, 0 ohne RECOVER-Vertrag; Code 6.153 | entfällt | S0 heute (RECOVER pausiert), **aber Stufe 1b** | E3 schlägt BRINGEN-Sache für Stufe 1 vor. Im Produkt ist der Fund erzählt; dann bleibt E16, oder das Bühnengesetz muss vorher gebaut werden. |
| E17 #35 | Echo der Engine-Begegnung als Kreaturzeile (living.js:1380-1410; rules[18] 838) | 838 | vereinfachen | **W9: B in Stufe 1** | Funktioniert und wird für RÄUMEN und STELLEN gebraucht. Entfällt erst mit Bühnengesetz und Direktweg (keiner Stufe zugeordnet). |
| E18 #36 | questInfo im Extractor (catalog.js:636-712) | 1.153 je Jagd | redundant | W17: Kurzzeile ≈80, sofort möglich | |
| E19 #37 | FREE HELP und RECENT COIN HANDOVERS | dynamisch | bleibt | B bestätigt | |
| E20 #38 | expected desk / handled_by | dynamisch | vereinfachen | bestätigt, nicht nachgemessen | |
| E21 #39 | Wächter (F:271-369) | Code | bleibt („schützt Altbestand“) | **W10: aufgeteilt** | object.mark (F:271-276), engine_owned_fact und guild_listing (F:355-369) bleiben. quest.close und quest.progress (F:309-336) fallen mit ihren Typen. quest.offer (F:291-296) ist S0. board_availability (F:338-348) ist S1. Der Korrekturtext, der quest.progress und quest.ready nennt, muss angepasst werden. |

**Summe Extractor je Aufruf**
- S0: 456 + 241 + 1.417 + 298 + 674 = **3.086**.
- S1: 435 (listing.gone-Paket) + 242 = 677.
- questInfo: −1.073 je Jagd, sofort möglich.
- Bleibt: rules[2], [4], [5], [16], [18] und der Rest.

**Code:** S0 questClaim und finishReady (W:3480-3640) 13.122, davon der quest.progress-Teil S1; recovery.js 6.153 (S0, außer bei Stufe 1b).

## 4. Erzählervertrag (V2 N1–N13 = #40–#51; V, C)

| Bestand | Inhalt (Ort) | Zeichen | Bestand | E4 | Begründung |
|---|---|---|---|---|---|
| N1 #40 | Vertrag:29 Ziele und Beweis als Gedächtnis | 1.187 | vereinfachen | Teilsätze: „Mixed work…“ (182) **S0**; „What proves…“ (270), Zählsatz (78) und Lohnsatz (118) S1 → R1; der Zettel-Kanon bleibt (oder wandert nach LB#60). | |
| N2 #41 | Vertrag:30 Brett stabil, keine Fremdnahme | 388 | redundant | S1 → R1 | Nach W7 gehört der Fremdnahme-Satz in eine Regel, die immer gilt, nicht ins Lorebook. |
| N3 #42 | Vertrag:139 FREE HELP | 623 | bleibt | B. Der letzte Satz „Existing campaigns…“ (70) ist **S0** (W21). | |
| N4 #43 | QUEST FRICTION (V:206-214) | 2.042 | modell_kreativ | **B (Leitgedanke)** | Teile sind S0: in :210 die Beispiele Geleit und Lieferung (≈150), in :212 die „proof phrase“ (237; auf ≈120 kürzen), in :213 „recipient“. Der Erzähler bleibt damit mehr als bloße Stimme. |
| N5 #44 | Vertrag:333 Katalog nicht wiederholen | 392 | bleibt | B bei K und O; bei N ersetzt R3 (175) den Kern. | Spart bei N ≈217. |
| N6 #45 | Auswahllisten V:334-339 | 669 | bleibt | B bestätigt | |
| N7 #46 | gemischte Agency-Zeilen | 2.744 | bleibt | B bestätigt | |
| N8 #47 | guildRule (C:1211) | 672 | vereinfachen | bestätigt; der Fremdnahme-Satz geht in R1 | |
| N9 #48 | questHead (C:1321): fester Teil 211, Liefer-Klausel Ruleset 2 361 | 572 | vereinfachen | Liefer-Klausel 361 **S0** (X5); fester Teil B | |
| N10 #49 | QUEST PLAY (C:1334) | 490 | vereinfachen | Ready-Satz „let the extractor store quest.ready“ (166) **S0**; die Komplikation bleibt. | |
| N11 #50 | CONTRACT_V2_RULES (G:843, eingefügt C:1337 nur bei aktivem v2) | 497 | vereinfachen | **W18: S1, ohne reach nie eingefügt** | Satz 3 („kein Erfüllt/Bezahlt ohne Engine“) geht in R1. |
| N12/N13 #51 | contract_scene (C:1347, nur v2), Jagdzeile im Engine-Block | 783 | vereinfachen | contract_scene S1. Jagdzeile: die Zählregel steht mehrfach drin, bleibt einmal (B). | |
| — | boardState-Schluss (C:1036-1052, „never empty … invent no notice“) | 202 | fehlt | S1, vereinfachen | „never empty“ garantiert der Planer; „invent no notice“ deckt R3 bzw. E3 ab. |

**Summe Erzähler je Aufruf**
- S0: 182 + 70 + 361 + 166 = **779**, dazu ≈270 aus FRICTION.
- S1: −466 − 388 + R1 244 = **−610**. Zusätzlich −497, solange heute v2 aktiv ist, und −217 bei Variante N (R3).

## 5. Lorebook (V2 L1–L8 = #52–#59; wird bei Schlüsselwort ausgelöst, nicht in jedem Aufruf; Quest-Anteil 9.069)

| Bestand | Eintrag | Zeichen | Bestand | E4 | Begründung |
|---|---|---|---|---|---|
| L1 #52 | LB#22 QUEST Generation | 814 | entfällt | **W8: nur 168 S1** | „Guild contracts come only from the engine's board… proof.“ (91) und „Never state a level…“ (77). Die Absätze zur Hilfe von NPCs bleiben (FREE HELP). Die Schlüssel sind Metawörter, das Auslösen ist also selten. |
| L2 #53 | LB#23 Motiv, Strategie, Schritte | 1.798 | modell_kreativ | B bestätigt | Leitgedanke |
| L3 #54 | LB#24 Komplikationen | 1.351 | redundant | **W22: B; ein Satzteil S0** | „success by another legitimate method; partial success“ ist bei Engine-Zählung irreführend (≈60). Zweige und Folgen bleiben, bis Stufe 3 (WAHL/nach) sie als Engine-Daten führt. |
| L4 #55 | LB#25 Private Arbeit und Lohn | 1.023 | vereinfachen | bestätigt (auf FREE HELP ausrichten) | |
| L5 #56 | LB#26 Gilde und Ränge | 1.617 | bleibt | **W: B mit S0-Korrektur** | „the desk checks the proof the engine names“ wird zu „the desk reads the engine's count or clear“. |
| L6 #57 | LB#27 Beförderung | 770 | bleibt | B bestätigt | |
| L7 #58 | LB#28 Brett und Questränge | 1.077 | vereinfachen | **W7: S1 → R5 (220)** | „five contracts a day“, „new board each day“ und „never a level“ widersprechen R4 bzw. der Karte. Die Fremdnahme als Regel steht in R1, im Lorebook nur noch als Kanon. |
| L8 #59 | LB#60 Emblem und Plakette | 619 | bleibt | B bestätigt | |

**Summe Lorebook bei Auslösung:** S1 −857 (#28) und −168 (#22); S0 ≈−60 (#24) und ±0 (#26, umformuliert).

## 6. Inhaltsdateien (V2 L9–L12 = #60–#63 und Ergänzungen)

| Bestand | Inhalt (Ort) | Zeichen | Bestand | E4 |
|---|---|---|---|---|
| L9 #60 | lore.json guild_contracts (Kunden bestätigen Beweis: Unterschrift, Siegel, Trophäen; „desk checks the proof“) | 803 | vereinfachen | **S0**: die Beweissätze streichen. Gekoppelt an P17 und das Beispiel I:58. |
| L10 #61 | lore.json adventurers_guild | 853 | bleibt | B bestätigt |
| L11 #62 | rules_text.json:253 QUEST XP „Double … once“ | — | vereinfachen | **S0, Fehler**: widerspricht xp.reward_multiplier 5 (rules.json:437-457). Auch der Combat-XP-Text „*2“ ist betroffen. Unabhängig von jeder Stufe. |
| L12 #63 | rules.json guild.contract (:549) | 725 | entfällt | **S0** (in src unbenutzt, per grep geprüft) |
| X2 | rules.json guild.drive_off (JSON) und drivesOff (G:594, nur ohne count_rule) | 567 | fehlt | S0 |
| X4 | rules.json outdoor_boards.Novice.legacy | 350 | fehlt | S0 |
| V1#14/#17 | outdoor_boards open, introduction, payout (Novice 319/223/288, Proven 159/188) | 1.177 | entfällt | S1 als Prosa. Die Spannen werden Daten der Lohnformel (L4). |
| — | board.variable (rules.json:559) | 637 | — | S1 (kein reach) |
| — | board.payout_guide_gold, size, taken_by_others_pct_per_day 0 | — | — | B als Daten (Lohnbänder, R4). Fremdnahme 0 bleibt. |

**Summe Inhaltsdateien:** S0 725 + 567 + 350 + Beweissätze ≈300 = ≈1.942; S1 1.177 + 637 = 1.814.

## 7. Neue Mindesttexte (Wortlaut, Zeichen nach e4_neu.py)

| Nr | Für | Zeichen | Wortlaut |
|---|---|---|---|
| R1 | Erzähler, alle Varianten (ersetzt Vertrag:29 teilweise, :30, CONTRACT_V2_RULES Satz 3, den Fremdnahme-Satz in guildRule) | 244 | GUILD CONTRACTS: Only the engine's lines state a count, READY, completion, failure or pay; the slip and the engine count are the proof. Ask for no trophies, signatures or inspections, add no condition, and nobody takes a notice Alaric is shown. |
| R2 | Kreativaufruf, nur Variante K (ersetzt S12/S40, S13–S15, S42) | 429 | You word the notices of an Adventurers' Guild board. The Guild has fixed each numbered job below: target, place, number, level, reward and completion. For each write title (max 60 chars), client (a person, trade or hamlet of this land) and hook (1-2 sentences: why now, what is at stake). Change or add no fact; write no number, reward, condition or proof. Answer only JSON: {"notices":[{"n":1,"title":"","client":"","hook":""}]} |
| R3 | Erzähler, nur Variante N (ersetzt den Kern von Vertrag:333) | 175 | When the engine shows the board card, voice its notices: who posted each and why now, from the card's facts. Add, drop or change no notice, number, level, reward or condition. |
| R5 | Lorebook #28, Kanon, keine Regel | 220 | A branch posts about five contracts per Guild Rank; an untaken notice comes down after a few days and new ones go up. Other adventurers never take a notice Alaric is shown. A listing shows its Quest Rank and quest level. |

**Nicht nötig (widerlegt)**
- **N-neu-1 STAGE (#76, 230), W3:** „never add a contract target“ widerspricht PULSE, takeOver und huntWhyNot und würde ERLEGEN aushungern. In Stufe 1 trägt R1 den Behauptungsteil. Eine Bühnenregel kommt erst mit dem Bühnengesetz.
- **N-neu-2 „q.\*-IDs reserviert“ (#77, 90), W4:** Die Produkt-IDs heißen `quest.<slug>`, die Questtypen entfallen (S0) und Zettelmarken schützt F:271-276.
- **Ausgabe der Vertragskarte:** Die Kurzzeile für Planner und Extractor (≈80 je Jagd, Format wie I:160-172) ist eine Datenzeile, keine Regel.

**Saldo neuer Text je Aufruf**
- Erzähler: +244, bei N zusätzlich +175.
- Brett: K +429, N/O 0.
- Lorebook: +220 statt 1.077.

## 8. Engine-Prüfungen: vorhanden gegenüber neu

### Vorhanden (Ort; ersetzt welche Promptregel)

| # | Prüfung | Ort | ersetzt |
|---|---|---|---|
| 1 | huntWhyNot: Familie, Region, Stadium, Fenster, Engine-Kampfende, Parteianteil, nach Annahme | G:368-401 | S07, S17, S20, quest.ready |
| 2 | huntAllocation: ein Kill zählt für einen Vertrag | G:432-465 | S04 |
| 3 | contractReady count, clear, v2 | G:901-923 | quest.ready, Beweis, GATHER |
| 4 | clearDone, creditContracts, clearReference | living.js:305-313, :1151-1178, :1072-1075; G:2197-2210 | S07 Räumung |
| 5 | acceptContract mit activeClearConflict und activeHuntConflict | G:166, :170-218 | S04, V1#47 |
| 6 | goalText, huntDangerText, Kartenhinweis „already cleared this cycle“ | G:515-562 | Risikoprosa |
| 7 | rankFits, fittingLevels, dungeonText({guild}) | G:1599, :1616; dungeon.js:69-88 | S33, U04 |
| 8 | defeatTally, Filter für erzählte Tode | G:305-341 | „count the engine shows“ |
| 9 | Faktenwächter object.mark, guild_listing, engine_owned_fact | F:271-276, :291-296, :355-369 | E3, E8, R1-Teil |
| 10 | stripOwned, SIGN_OFF bei quest.detail | W:2884-2921 | E7-Teile |
| 11 | huntGroupSize | quarry.js:108-114 | Stückzahl-Prosa |
| 12 | questXp | progression.js:79-82 | XP-Prosa |
| 13 | slipMarks (Zettel zeigt den Status) | G:867 | „slip only reflects status“ |
| 14 | takeOver (erzählte Kreatur → Population) | population.js:106-110 | — (Grundlage für W3) |
| 15 | postBoard | G:2246-2249 | — |
| 16 | Hash-Wiederverwendung (nur K) | runtime.js:871-877 | — |

### Neu zu bauen

| # | Prüfung / Baustein | Ersetzt | Pflicht? |
|---|---|---|---|
| N1 | Engine-Planer R1–R4 (Einstieg L1–4, Räumung nur wenn räumbar, etwa 5, rollierend 1 Takt); Prototyp proto/schlank (E1) | den ganzen Brettprompt und V01–V45 | Stufe 1 |
| N2 | Regel für Questlevel und qtype bei ERLEGEN | S33/S35, Feld level und qtype | Stufe 1 |
| N3 | Lohnformel mit Bändern als Daten (L4) | S34, outdoor payout | Stufe 1 |
| N4 | Atlas-Ortszeile beim Aushang (L1) | U05, huntGround | Stufe 1 |
| N5 | regionale Dungeons für die Gilde sichtbar (L2) | U04 | Stufe 1 |
| N6 | `machbar` beim Aushang: Etage in diesem Zyklus geräumt bzw. gebunden | S36, Kull-Pfad, „nur wenn räumbar“ | Stufe 1 |
| N7 | STELLEN-Prädikat und Entscheidung, ob Sonderrollennamen Gildenwissen sind | — | Stufe 1 (STELLEN macht 0–3 % aus) |
| N8 | Völkerfilter (ENT-293/301; 8 Populationen mit Anker goblin) | S07 „people are no hunt“ | nur bei entsprechender Entscheidung |
| N9 | totaler Parser für R2 | parseBoard, Reparaturschleife | nur K |
| N10 | deterministische Ersetzung Zettel-ID → Quest-ID in parsePlan | CONTRACT_RULES:168 | optional |
| N11 | CONTRACT_SINCE anheben (runtime.js:109) | Grundlage aller S0 | 1 Zeile, Pflicht für S0 |
| N12 | Ring/Weg (L3) | — | optional |
| N13 | D+-Daten oder Entscheidung „D+-Brett leer“ | S16–S21 für D+ | Nutzerentscheidung |

**In Stufe 1 nicht nötig:** Bühnengesetz, Direktweg statt Echo, q.\*-Reservierung, STAGE-Regel.

## 9. Gesamtliste der Widerlegungen und Korrekturen (Kurzfassung)

- **W1** JOURNEY READY und journey.continue bleiben; nur das Wagenbeispiel wird umgeschrieben.
- **W2** Der Zettel-ID-Satz bleibt bis zur deterministischen Ersetzung.
- **W3** STAGE-Regel unnötig und schädlich.
- **W4** q.\*-Regel unnötig.
- **W5** E3 bleibt.
- **W6** listing.gone fällt nur als Paket.
- **W7** LB#28 → R5; Fremdnahme als Regel in R1.
- **W8** LB#22 nur 168 Zeichen.
- **W9** Echo bleibt.
- **W10** Wächter aufgeteilt.
- **W11** Duplikat ohne neue Regel.
- **W12** Paare und Familienüberschuss durch Konstruktion ausgeschlossen.
- **W13/W14** Hash, S12/S40 nur bei K.
- **W15** Datenregeln nur für F/E; D+ offen.
- **W16** Völkerfilter neu, falls entschieden.
- **W17** questInfo als Kurzzeile mit Zielort-ID.
- **W18** CONTRACT_V2_RULES ohne v2 nie eingefügt.
- **W19** P:189 bleibt, P:186 ist S0.
- **W20** turn_in partial S1.
- **W21** Kompatibilitätssatz in V:139 S0.
- **W22** LB#24 nur teilweise redundant.
- **ORDER** bleibt.
- **P10** Die Beispiele bleiben.
- **Neu gegenüber Bestand:** X1–X5 (siehe §1c, §4, §6). Außerdem: E9, E10, E11, E13 und E15 sind S0, nicht an die neue Architektur gebunden; die meisten Erfüllungsregeln sind schon im heutigen Pfad wirkungslos.

## 10. Offen

- D+ (N13).
- Völkerfilter (N8).
- Sonderrollennamen als Gildenwissen (N7).
- quest.detail ganz streichen?
- Wahl der Variante N, K oder O (bestimmt R2, R3, Hash, Parser).
- Ob huntGround (G:1162-1255) für hunt.at außerhalb des Parsepfads gebraucht wird.
- Kürzung von Overreach (E2) nicht beziffert.
- Umfang des Kull-Codes (X3) nicht gemessen.
- Soll die Erzählung Aushänge zurückziehen dürfen ('withdrawn')?
- Questlevel auf der Karte auch bei Jagden: commands.js:1004-1009 zeigt es heute nur bei Nicht-Jagden; R5 setzt es voraus.
- Produkttests nicht gelaufen.
