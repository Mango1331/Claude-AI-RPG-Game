# V1 · Brettgenerator auf .295 (board-5.9) · Bestandsaufnahme für die Architekturvereinfachung

Stand 15.12.2026. Grundlage: Produkt .295 unter `<A0-Checkout .295>`, nur gelesen. Dazu die Nutzerergänzung `research/00b_USER_ERGAENZUNG.md` und die Arbeitshypothese `verein/00_ARBEITSHYPOTHESE.md`. Es gab keine Modell- oder Netzwerkaufrufe. Alle Proben liefen lokal mit den Skripten unter `verein/` (Liste am Ende).

Pfadkürzel: `G` = `src/v4/guild.js`, `CT` = `src/v4/contract_terms.js`, `RT` = `src/v4/runtime.js`, `RJ` = `content/rules.json`.

Einordnung: guild.js, contract_terms.js, objectives.js, dungeon.js, rules.json und monsters.json sind zwischen .292 (A0) und .295 byte-gleich (Dateivergleich). Die Zeilenangaben aus R1 gelten daher weiter. Die Doku auf main sagt dasselbe: „Brett board-5.9 Unverändert … Anschlüsse für die weitere Questarbeit“ (`recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG`, main c4b91557).

---

## 0 · Kurzbefund

1. Das Modell bestimmt heute je Aushang Ort, Art, Anker, Fenster, Anzahl, Ebene, Stufe, Questtyp und Lohn. Davon bleibt in .295 nur noch der Lohn als echte freie Größe übrig. Ort, Art, Anker, Fenster und Gruppengröße liegen als Daten vor: Atlas (`src/v4/geography_data.js`), regionale Profile (`src/v4/habitats.js:152` mit `{species, anchor, levels, group, sign, regional}`) und Dungeonwurzeln (`src/v4/regional_dungeons.js:25ff`).
2. Etwa 90 % des Codes rund um das Brett gibt es nur, weil diese Größen frei gewählt werden. Gemeint sind der Prompt mit 42 Regelblöcken, 45 Prüf-, Reparatur- und Ersatzstellen und ein Reparaturaufruf, der in den Belegen wirkungslos blieb (U24).
3. Prompt Alderwatch Novice: **13.403 Zeichen** Eingabe. Davon entfallen in einer Engine-Planer-Architektur **68,1 %**, vereinfacht werden **28,9 %**, unverändert bleiben **2,8 %**.
4. Die echte Antwort User29 Tag 1 hat 109 Blattfelder und 3.818 Zeichen. Nur 15 Felder (32,8 % der Zeichen) sind kreativ. 43 Felder sind redundant, 51 kann die Engine ableiten.
5. Der .295-Prüfer verwirft **2 von 4** echten Aushängen (User29). Bei User24 hat die Reparatur genau dieselben 2 Fehler wiederholt. Alle vier Ablehnungen haben administrative Gründe: Fensterliste und Intro-Habitat.
6. Neu auf .295 ist, dass regionale Profile das Modell **binden**, sobald ein Atlasgebiet gebucht ist. Die Ablehnungen nehmen dann zu, weil Jagden anderer Art oder anderen Fensters scheitern. Außerdem wird die ESTABLISHED-Liste bei 20 Einträgen abgeschnitten, während die Bindung weiter gilt (N1, N2).
7. Die Nutzeranregung trägt für die Jagd. **Population, Anzahl und Belohnung gehören in die Engine.** Auftraggeber und kreativer Inhalt kommen vom Modell. Begründung in §5.

---

## 1 · Prompt-Regeln (System und User)

Messung: `node verein/v1_prompt.mjs alderwatch Novice` auf einer frischen Kampagne aus `tests/v4/patch8_lib.js campaign`. Das Ergebnis ist identisch mit .292. Gesamt: System 11.831 Zeichen, User 1.572 Zeichen, zusammen 13.403 Zeichen (etwa 3.350 Tokens bei 4 Zeichen pro Token).

Die anderen Ränge:
- Proven: 12.520 Zeichen.
- Veteran: 10.613 Zeichen. Davon entfallen 61,0 %, vereinfacht werden 35,2 %.

Der Prompt wird in `G:1464-1568` gebaut (`boardRequest`). Kategorien gelten für eine Architektur, in der die Engine Ort, Population, Anzahl, Ebene, Stufe, Typ, Lohn und Abschluss setzt.

| ID | Regel (Inhalt) | Quelle | Zeichen | Anteil | Kategorie | Zweck heute |
|---|---|---|---:|---:|---|---|
| S01 | Rolle „official contracts …“ | G:1486 | 205 | 1,5 % | vereinfachen | Rahmen |
| S03 | Vertrag = konkrete Bitte mit Ausgang | G:1489 | 274 | 2,0 % | vereinfachen | Stil |
| S04 | Keine doppelten gezählten Jagden | G:1490 | 352 | 2,6 % | entfällt | Doppelgutschrift (ENT-420 letzter Satz); wird Planerregel |
| S05 | Lean: Engine schreibt task/end | G:1491 | 191 | 1,4 % | entfällt | .287 A3 (Kommentar G:1148-1152) |
| S06 | Variabler Vertrag behält task | G:1492 | 84 | 0,6 % | entfällt | dito |
| S07 | Jagd/Räumung = Ausgang, proof [] (größter Block) | G:1483, eingesetzt :1493 | 1.019 | 7,6 % | entfällt | Beweisstücke abgeschafft, Zählung durch Engine |
| S08 | DELIVER/GIVE nur physische Fracht | G:1496 | 211 | 1,6 % | entfällt | Lieferungen ausgesetzt (G:1517) |
| S09 | Rang begrenzt Umfang | G:1497 | 270 | 2,0 % | vereinfachen | Ton |
| S10 | Nicht bevorzugt Ratten | G:1498 | 149 | 1,1 % | entfällt | Modellvorliebe; Engine wählt Population |
| S11 | Aushänge verschieden | G:1499 | 216 | 1,6 % | vereinfachen | Abwechslung; wird Planerregel |
| S12 | Aus Umgebung der Halle | G:1500 | 193 | 1,4 % | bleibt | Lokalbezug des Textes |
| S13 | Beispiel Pferch | G:1501 | 241 | 1,8 % | entfällt | Strukturbeispiel |
| S14 | Beispiel Vermessungstrupp | G:1502 | 228 | 1,7 % | entfällt | dito |
| S15 | Beispiele nicht kopieren | G:1503 | 146 | 1,1 % | entfällt | Nebenwirkung von S13/S14 |
| S16 | `open` (F-Spreizung, Einzelgegner) | RJ:542 über G:1506-1507 | 320 | 2,4 % | entfällt | Levelvarianz; aus Daten |
| S17 | Habitat aus DEFEAT.what kopieren, Fenster | G:1508 | 460 | 3,4 % | entfällt | Habitatbuchung |
| S18 | Intro-Ankerliste | G:1509 | 185 | 1,4 % | entfällt | ENT-377/384 |
| S19 | Körperplanliste, `where` kanonisch | G:1510 | 527 | 3,9 % | entfällt | Anker und Ort; P31/P32 |
| S20 | Lebensstadium | G:1511 | 334 | 2,5 % | entfällt | YEAR-01 |
| S21 | Bestehende Populationen bindend | G:1512 | 331 | 2,5 % | entfällt | Weltkonsistenz; Engine-Wahl |
| S22 | FIXED BOARD 3+0+1, variable, fallback | G:1515 | 383 | 2,9 % | entfällt | Quote (.204/.205) |
| S23 | Variabler Vertrag: Familie reach | G:1447 | 442 | 3,3 % | vereinfachen | Reach-Aushang |
| S24 | Variabler Vertrag: Anker, Ort | G:1448 | 360 | 2,7 % | vereinfachen | Ort aus PLACES |
| S25 | Variabler Vertrag: Objectives | G:1449 | 184 | 1,4 % | entfällt | ein REACH |
| S26 | Variabler Vertrag: Stufe und Lohn × Faktor | G:1450 | 271 | 2,0 % | entfällt | Lohnformel |
| S27 | fallback_hunt | G:1451 | 249 | 1,9 % | entfällt | ENT-117 |
| S28 | variable null | G:1452 | 118 | 0,9 % | entfällt | |
| S29 | Lieferungen ausgesetzt | G:1517 | 226 | 1,7 % | entfällt | Toter Zweig |
| S30 | Jagd = ein DEFEAT | G:1521 | 241 | 1,8 % | entfällt | Form |
| S31 | Startbrett-Intro | G:1524 | 126 | 0,9 % | entfällt | ENT-377 |
| S32 | Räumung qty null | G:1525 | 128 | 1,0 % | entfällt | Form |
| S33 | rank, level lo–hi, qtype | G:1527 | 117 | 0,9 % | entfällt | Engine |
| S34 | Lohnrichtwerte F | RJ:545 über G:1528 | 289 | 2,2 % | entfällt | wird Formel |
| S35 | payout_gold-Spanne | G:1529 | 116 | 0,9 % | entfällt | dito |
| S36 | Cull/Clear-Benennung | G:1530 | 416 | 3,1 % | vereinfachen | Titelparser (N12) |
| S37 | 1–4 Objectives, 13 Verben | G:1531 | 263 | 2,0 % | entfällt | Altform |
| S38 | proof 0–2 | G:1532 | 416 | 3,1 % | entfällt | Altform |
| S39 | Kein GO als Reiseliste | G:1533 | 317 | 2,4 % | entfällt | Altform |
| S40 | client/Titel | G:1534 | 117 | 0,9 % | bleibt | kreativ |
| S41 | countOnly: genau ein DEFEAT | G:1535 | 300 | 2,2 % | entfällt | Form |
| S42 | JSON-Form (mit Fehler `…}}'}`) | G:1537 | 808 | 6,0 % | vereinfachen | Vertrag |
| S02 | Leerzeilen und „Rules:“ | | 9 | 0,1 % | redundant | |
| U01 | BRANCH | G:1552 | 42 | 0,3 % | bleibt | |
| U02 | ACTIVE HUNTS | G:1553 | 54 | 0,4 % | entfällt | Planer |
| U03 | ESTABLISHED HUNTING SITES, slice(-20) im Reich | G:1554 | 85 (bis 1.131, siehe N2) | 0,6 % | entfällt | Bindung |
| U04 | KNOWN DUNGEONS (größter User-Block) | G:1555 | 813 | 6,1 % | vereinfachen | Ebene und Lage als Fakt |
| U05 | PLACES OF THIS LAND, slice(-16) | G:1557, G:1437-1441 | 460 | 3,4 % | entfällt | Ort per Index/Engine |
| U06 | RANK, DAY | G:1558 | 21 | 0,2 % | bleibt | |
| U07 | RECENTLY COMPLETED (am Start leer) | G:1559-1560, G:1571-1597 | 0 | 0 % | vereinfachen | Abwechslung |
| U08 | ON THE BOARD ALREADY | G:1561 | 30 | 0,2 % | redundant | c-Pfad: have [] (RT:857) |
| U09 | WRITE | G:1565 | 68 | 0,5 % | vereinfachen | |

Summen je Kategorie (Alderwatch Novice): entfällt 9.121 Zeichen (68,1 %), vereinfachen 3.872 Zeichen (28,9 %), bleibt 373 Zeichen (2,8 %), redundant 39 Zeichen (0,3 %).

Weitere Befunde zum Prompt:
- **Formfehler:** Die JSON-Form endet im echten Prompt mit `…"fallback_hunt": {…}}'}` (G:1537, letztes `'}` liegt außerhalb des Template-Ausdrucks). Belegt durch `verein/v1_prompt_alderwatch_novice.txt`, letzte Systemzeile.
- **Hängender Verweis (Veteran):** S26 verweist auf „the hunt payout guidance of its level band“ (G:1450). Veteran hat aber keinen `outdoor_boards`-Eintrag (RJ:535-546 nennt nur Proven und Novice), also fehlt der Verweis auf eine vorhandene Richtwerttabelle.
- **Zustand beim Start:** Es gibt keine Atlasgebiete, also 0 Populationen. U03 ist leer, das Modell erfindet daher alles (Probe, Ausgabe „Gebiete mit atlas: keine · Populationen im Land: 0“).

---

## 2 · Antwortfelder

Schema: `listingSchema` G:1136-1144 mit OBJECTIVE G:1133, PROOF G:1134, DELIVERY G:1132. Variabler Vertrag: `variableSchema` CT:47-56.

Lean-Brett: `leanBoard` G:1153 lässt task und desired_end_state bei Jagd und Räumung weg, die Engine schreibt sie in G:2218-2226.

Messung an der echten Antwort `tests/v4/fixtures/user29_board_day1.json` (`node verein/v1_fields.mjs`): 109 Blattfelder, 3.818 Zeichen kompakt.

| Kategorie | Felder | Zeichen | Anteil |
|---|---:|---:|---:|
| modell_kreativ | 15 | 882 | 32,8 % |
| redundant | 43 | 738 | 27,5 % |
| engine_ableitbar | 51 | 1.068 | 39,7 % |

Die User24-Antworten sind länger: Erstantwort 5.270 Zeichen, Reparatur 4.952 Zeichen.

| Feld | Wer füllt | Prüfung / Reparatur heute | Aus .295 ableitbar | Kategorie |
|---|---|---|---|---|
| `title` | Modell | Doppeltitel G:1759-1761; Cull→Clear-Umdeutung G:1747; YEAR-01-Titelprüfung G:1308-1310; Ebenenname dungeonPartWhy G:1631-1649 | – | modell_kreativ (nicht mehr mechanisch lesen, N12) |
| `client` | Modell | nur Schema; Intro kürzt auf 80 Zeichen (G:1933) | – | modell_kreativ |
| `rank` | Modell | muss = need.rank (G:1729) | need.rank | redundant |
| `level` | Modell | lo–hi (G:1729); im Habitatfenster (G:1311-1313); Räumung überschrieben durch clearReference (G:2206-2208); setzt XP (G:1051) | Jagd: Fenster der Population (habitats.js:152 `levels`); Räumung: living.js:1151-1157; reach: dangerSpan CT:114-123 | engine_ableitbar |
| `qtype` | Modell | Intro minor (G:1317); reach ≤ standard (CT:222-225); Räumung überschrieben; **major ungeprüft** | Regel nötig (offen) | engine_ableitbar |
| `payout_gold` | Modell | nur Audit (G:2158); reach-Klemme CT:209-220 (Audit CT:218) | Formel aus `payout_guide_gold`, RJ-Tabellen | engine_ableitbar |
| `task`, `desired_end_state` | lean: Engine (G:2218-2226); variabel: Modell | Schema | Engine-Text aus Baustein | engine_ableitbar (Mechanik) |
| `objectives[].verb` | Modell | nur GO/FIND/DEFEAT (G:1404); Jagd genau ein DEFEAT (G:1414) | Baustein | redundant |
| `objectives[].what` | Modell | = habitat.species (G:1295); namesKind (G:1296); Jungtiere (G:1300-1302) | Population `species` | engine_ableitbar |
| `objectives[].qty` | Modell | Räumung null (G:1406-1412); Intro 1 | Gruppengröße `group` (habitats.js:152), quarry.js:108-114 | engine_ableitbar |
| `objectives[].where` | Modell | huntGround (G:1219-1255, G:1321-1322); P32-Kürzung (G:1671-1694); legt Gebiet an (G:2160-2196); laut huntTermsText G:585-591 „nur wo gesehen“ | Atlas-Teilgebiet | engine_ableitbar |
| `objectives[].unit`, `.delivery` | Modell | Lieferzweig G:1378-1402 (ausgesetzt) | – | redundant |
| `proof[]` | Modell | muss bei Jagd/Räumung leer sein (G:1377, S07) | – | redundant |
| `habitat.species` | Modell | = what | = what | redundant |
| `habitat.anchor` | Modell | ANCHOR_CONFLICT G:1314-1316; parseInitialBoard-Umankerung G:1845-1870 | Population `anchor` | engine_ableitbar |
| `habitat.min_level`/`max_level` | Modell | Fensterliste G:1311-1313; INTRO_HABITAT G:1317-1318 | Population `levels` | engine_ableitbar |
| `habitat.life_stage` | Modell | G:1300-1302 | adult als Vorgabe | engine_ableitbar |
| Extrafelder (`habitat.place`, `where`, `species_id`) | Modell (ungefragt) | normalizeListing kürzt (P32, G:1671-1694); U24: blockierten Ersatz | – | redundant |
| `variable.family` | Modell | CT:152; recover pausiert (RJ board.variable) | nur reach aktiv | redundant |
| `variable.title`/`client`/`task`/`desired_end_state` | Modell | Schema CT:149-150 | – | modell_kreativ |
| `variable.rank`/`level`/`qtype`/`payout_gold` | Modell | CT:153-155, Klemme CT:209-220, CT:222-225 | dangerSpan, Formel | engine_ableitbar |
| `variable.anchors[].key`/`kind`/`desc`/`scope` | Modell | CT:157, CT:165-172 | ein Ortsanker | redundant |
| `variable.anchors[].name` | Modell | siteOf CT:81-108, CT:174-181 | Atlas-Teilgebiet oder kleiner Ort | modell_kreativ (optional) |
| `variable.anchors[].parent` | Modell | CT:174-179 | Engine | engine_ableitbar |
| `variable.objectives[]` | Modell | CT:159-163 | ein REACH | redundant |
| `variable.partial` | Modell | CT:200ff | null bei reach | redundant |
| `fallback_hunt` (ganzer Aushang) | Modell | G:1778-1795 | Engine-Jagd | entfällt (ENT-117 ablösen) |

---

## 3 · Validatoren, Reparaturen, Ersatzlogik

Fehlerklassen: **A** = administrativ/formal (Feld, Form, Liste), **M** = mechanisch (Weltkonsistenz, Zählung), **W** = Weltwahl (Ort, Art, Stufe), **K** = Kosten/Latenz.

| # | Stelle | Zweck / Anlass | Fehlerklasse | Verbleib bei Engine-Planer |
|---|---|---|---|---|
| V01 | extractJsonObject/strictBoardObject G:1839 | JSON aus Antwort holen | A | bleibt, vereinfacht (nur Text) |
| V02 | normalizeListing G:1671-1694 | fehlende Felder null; Extrafelder kürzen (P32, U29) | A | entfällt (unbekannte Felder ignorieren) |
| V03 | listingSchema G:1136-1144, Ablehnung G:1706 | ein Schemafehler verwirft das ganze Brett | A | vereinfachen (nur Strings; Fehler je Aushang → Vorlagentext) |
| V04 | Rang G:1729 | Rang = Brett | A | entfällt (Engine) |
| V05 | Level lo–hi G:1729 | Stufe im Rang | W | entfällt |
| V06 | objectives/proof-Form G:1729, G:1377 | Altform | A | entfällt |
| V07 | Lieferzweig G:1378-1402 | Lieferungen | A | entfällt (ausgesetzt, G:1517) |
| V08 | nur GO/FIND/DEFEAT G:1404 | Verbenbreite | A | entfällt |
| V09 | Räumung qty null, Engine-task G:1406-1412 | Räumung = CLEAR | A | entfällt (Engine baut CLEAR) |
| V10 | countOnly G:1414 | genau ein DEFEAT | A | entfällt |
| V11 | habitatWhy Pflicht/where/species/namesKind G:1293-1296 | Habitatbuchung | A/W | entfällt |
| V12 | Lebensstadium G:1300-1302 | Jungtiere | M | entfällt (Engine: adult) |
| V13 | YEAR-01-Titelprüfung G:1308-1310 | Titel „yearling“ gegen Habitat | A | entfällt (Titel nicht mechanisch) |
| V14 | Fensterliste G:1311-1313 | nur 1-1, 1-3, 4-7, 8-11, 12-14 | A (U24, U29) | entfällt (Fenster aus Daten) |
| V15 | ANCHOR_CONFLICT G:1279, G:1314-1316 | Anker ≠ Art | W | entfällt |
| V16 | INTRO_HABITAT G:1280, G:1317-1318 | L1-minor-1 nur mit Fenster 1-1 und Intro-Anker | A (U24, U29) | entfällt |
| V17 | huntGround G:1219-1255, G:1321-1322 | Ort im Umland, nicht in der Stadt | W | entfällt (Atlas-Teilgebiet) |
| V18 | bestehende Population bindend G:1325-1332 | kein Umbenennen/Aufstufen | M | entfällt als Prüfung; wird Engine-Wahl |
| V19 | Habitat bei Dungeon verboten G:1736 | Form | A | entfällt |
| V20 | Konflikt am selben Ort G:1737-1739 | eine Art je Gebiet | M | entfällt (Engine) |
| V21 | Duplikat aktive Jagd G:1740-1744 | Doppelgutschrift (ENT-420) | M | **bleibt als Planerregel** |
| V22 | Cull→Clear G:1747 | Titelparser | A | entfällt |
| V23 | zu groß/doppelte Titel G:1759-1761 | Brettgröße | A | vereinfachen |
| V24 | widersprüchliche Paare G:1762-1770 | zwei Jagden derselben Art | M | Planerregel |
| V25 | Familienüberschuss G:1771-1773 | Quote | A | Planerregel |
| V26 | dungeonPartWhy G:1631-1649 | Ebene aus Titel | A | entfällt (Engine wählt Ebene) |
| V27 | noCullWhy G:1651-1658 | Cull in Dungeon | A | entfällt |
| V28 | rankFits/fittingLevels G:1599, G:1616-1623 | Ebene im Rang | M | bleibt als Planerhilfe |
| V29 | variableListingWhy CT:148-227 | Vertragsform reach/recover | A/W | entfällt bis auf Ortsprüfung (CT:174-181) |
| V30 | fallback_hunt-Ersatz G:1778-1795 | ENT-117 | A | entfällt |
| V31 | introSubstitute G:1907-1951, introOnly G:1288-1289, RT:903-914, RT:923-928 | ENT-377/384 | W/A | entfällt (Planer setzt Einstieg direkt) |
| V32 | boardQuotaError G:1826-1837 | Quote (.204/.205) | A | entfällt (Brett by construction) |
| V33 | Umankerung parseInitialBoard G:1845-1870 | U08 (Schnappschildkröte, R4:135) | W | entfällt |
| V34 | boardSlotRepair G:1874-1893 | Einzelplatzreparatur | A | **tot** (verlangt COUNT-Profil und kein minimum, RT:920) |
| V35 | boardRepairGuidance G:1264-1277 | Reparaturhinweise | A | entfällt |
| V36 | Reparaturaufruf RT:887-922 | zweiter Versuch | K (U24 74 s wirkungslos, R4:137) | entfällt |
| V37 | Wiederverwendung über Hash RT:871-877 | Edit ohne Aufruf | K | bleibt (billig) |
| V38 | minimum/short RT:917-919, RT:857 | kein kleines Brett | A | entfällt |
| V39 | Lohn-Audit G:2158 | Hinweis | A | entfällt (Formel) |
| V40 | clearReference G:2197-2210, living.js:1151-1157 | ENT-169 | M | bleibt (Engine) |
| V41 | Gebietsanlage G:2160-2196 | Population buchen | M | vereinfachen (Atlas-Teilgebiet statt Parallelgebiet, N3) |
| V42 | bookVariable/bookTerms/settle G:2119-2136, CT:231, CT:249 | reach buchen | M | bleibt |
| V43 | reach-Klemme CT:209-220 | Lohn/XP | M | wird Formel |
| V44 | RECENT_DONE G:1571-1597 | Abwechslung | A | vereinfachen (Planer) |
| V45 | Legacy-boardNeed G:1118 | Altpfad | – | tot (nur Tests) |

Zum Reparaturaufruf: Die Schleife läuft mit höchstens 2 Aufrufen (RT:887). Bei Providerfehler mit minimum wird abgebrochen (RT:897-899). Die Reparatur schickt das ganze Brett neu (RT:888-890). Mit festen Bausteinen und einem totalen Parser gibt es keinen Fehlerfall mehr, der einen zweiten Aufruf rechtfertigt.

Latenzbelege (R4_bug_archaeology.md:135, :137, :138, :180):
- U08: 115,8 s
- U23: 58,4 + 54,4 s
- U24: zusätzlich 74 s ohne Wirkung
- U26: 167,5 s
- U28: etwa 151 s

---

## 4 · Tote und widersprüchliche Teile; R1-Fragen gegen .295; neue Befunde

### R1-Fragen

Alle gelten weiter, da guild.js unverändert ist.

| Nr. | Frage | Stand .295 | Beleg |
|---|---|---|---|
| 1 | Tote Räumungsangebote (aktive Ebene) | bestätigt | Probe `dup`: Räumung mit „ALREADY ACTIVE“ |
| 2 | Intro ersetzt Jagd und sperrt 1-1 | bestätigt | Probe `intro` und `dup` |
| 3 | Intro zu eng (L1, 1 Tier, minor) | gilt | G:1282, G:1317 |
| 4 | Artname aus Anker („serpent“) | bestätigt | G:1933, Probe `v1_fields` |
| 5 | Reach-XP frei wählbar | bestätigt (2.100 XP) | Probe `qtype` |
| 6 | major ungeprüft | bestätigt (9.999 g, 5.250 XP) | RJ:452-457, Probe `qtype` |
| 7 | Räumung immer L5 | gilt | Probe `book` L3→L5 |
| 8 | Gültiges Brett ohne Räumung möglich | gilt | G:1515 „its slot is another hunt“ |
| 9 | Widerspruch zu ENT-420 | gilt | Titel nennt Hof, Zählung im Umland (G:585-591) |
| 10 | Prompt widerspricht Validator, `'}` | bestätigt | G:1537 |
| 11 | Veraltetes | teilweise bestätigt | index.js:890 Tooltip nennt recover; RJ board._status „proposed“ |
| 12 | Viele Aufrufe pro Brett | gilt | RT:887 |
| 13 | Keine Ablaufbuchung bei Fehlschlag | gilt | RT:929 |
| 14 | Fremdräumung erst nach Etablierung | nicht neu geprüft | – |
| 15 | Zwei boardNeed, slotRepair tot | bestätigt | G:1118, RT:848; V34 |

### Neue Befunde

- **N1 · Regionale Populationen binden.** `populationsOf` mischt regionale Profile ein, sobald ein Gebiet `atlas` hat (population.js:47-51). Probe `regional`: Nach der Buchung von Alder Vale und Bell Vale wird „grey wolves 1-3“ abgelehnt, das Profil verlangt wolf 4-7. Dasselbe gilt für river slime. Es bleiben 3 gültige Aushänge, das Brett ist zu kurz und löst einen Reparaturaufruf aus. Je mehr Atlas gebucht ist, desto mehr Ablehnungen.
- **N2 · ESTABLISHED abgeschnitten.** G:1554 nimmt slice(-20) über das ganze Reich. Probe `v1_slice20`: Nach 13 Gebieten fehlt Bell Vale in der Liste, bindet aber weiter, eine Wolfsjagd dort wird abgelehnt.
- **N3 · Parallelgebiete.** bookBoard legt je Jagd ein organisches Wildnisgebiet unter Umland an, benannt nach dem ganzen `where`-Text (G:2160-2196, Probe `book`). Atlas-Teilgebiete werden nicht genutzt, obwohl world.js:245-312 sie kennt.
- **N4 · Regionale Dungeons nie auf dem Brett.** `dungeonAddress` setzt `guild: []` und blendet alles aus (regional_dungeons.js:62-68). `guildRecord`/`nearDungeons` in dungeon.js:63-67, :85-88 finden sie deshalb nicht. Ihre Ebenen tragen nur einen Rangbuchstaben. clearReference könnte den Bezug trotzdem über `spansFor` ableiten (living.js:1154).
- **N5 · Reach nutzt den Atlas nicht.** PLACES (G:1437-1441) enthält Gildenhallen, die siteOf ablehnt (CT:81-108).
- **N6 · Entwurf liest „sealed“ falsch.** Siehe §6.
- **N7 · Goblin-Familien sind regionale Jagdpopulationen.** Beispiel: Pippin Banks bei Alderwatch, Anker goblin. Das betrifft ENT-293/301 (Board-Schutz anerkannter Völker).
- **N8 · Gruppengröße bekannt, Anzahl frei.** `group` steht in habitats.js:152, `huntGroupSize` in quarry.js:108-114. Die Aushangsanzahl wählt trotzdem das Modell.
- **N9 · Lohnrichtwerte nur als Prosa.** RJ:538, RJ:545. Es gibt keine Prüfung, nur ein Audit (G:2158).
- **N10 · Questlevel der Jagd unsichtbar.** commands.js:1007-1012 zeigt „quest level“ nur bei Nicht-Jagden. Das Level setzt aber die XP (G:1051, progression.js:79-82).
- **N11 · Lorebook veraltet.**
  - #22 nennt „proof“ (`lorebook/Avereth_World_Lore_v0.15.json`).
  - #28 sagt „recovering a thing … never a level“. Das widerspricht boardCard (N10) und der pausierten Familie recover.
- **N12 · Der Titel wird mechanisch gelesen.** Siehe V13, V22, V23, V26. Damit hängt die Mechanik an einem kreativen Feld.

### Tote oder widersprüchliche Teile

- boardSlotRepair (V34)
- Legacy-boardNeed (V45)
- INTRO_MISSING und die legacy-Spreizung in boardQuotaError, die im open-Profil tot sind (G:1826-1837)
- der Lieferzweig (V07)
- Formfehler und hängender Verweis aus §1

---

## 5 · Was das Modell liefern muss

### Grundbausteine

objectives.js:1-80 hat schon REACH, RECOVER, DEFEAT und CLEAR. Auf dem Brett aktiv sind:
- Jagd = DEFEAT n einer Population
- Räumung = CLEAR einer Ebene
- reach = REACH eines Orts

RECOVER ist pausiert. Die Questarten lassen sich also bereits heute auf **drei Bausteine** zurückführen, neue Bausteine sind nicht nötig. Die Hypothese ERLEGEN/RÄUMEN/STELLEN (00_ARBEITSHYPOTHESE §2) passt dazu. Allerdings erzeugt das Brett heute kein STELLEN, und ERREICHEN fehlt in der Hypothese.

### Prüfung der Nutzeranregung (Jagd)

| Bestandteil | Wer | Begründung |
|---|---|---|
| Population | Engine | Liegt als Daten vor. Höchstens Index in eine Kandidatenliste; ungültiger Index → Engine-Wahl, keine Ablehnung. |
| Anzahl | Engine | Mechanische Schwelle; aus `group` und Fenster. |
| Auftraggeber | Modell | kreativ |
| Kreativer Inhalt | Modell | Titel und Aushangtext. |
| Belohnung | Engine | Formel. Der Nutzer ordnet Belohnungen selbst der Engine zu. Heute ist sie ungeprüft (N9, R1-6). |

**Zusätzlich offen** sind Questlevel und qtype. Sie setzen die XP (progression.js:79-82: level × 15 × Typfaktor) und brauchen eine Engine-Regel.

### Pflichtausgabe des Modells je Aushang

- Titel
- Auftraggeber
- Aushangtext
- beim reach optional ein kleiner Ortsname

Die Mechanik steht getrennt auf der Karte (Engine).

Skizze `verein/v1_schlank.mjs`:
- Eingabe etwa 1.174 Zeichen (Ashbridge) bzw. 1.156 Zeichen (Alderwatch), also etwa 9 % von heute.
- Antwort etwa 1.498 Zeichen statt 3.818–5.270 Zeichen.

### Fehlerverhalten

Der Parser ist total. Ein fehlender oder kaputter Text ergibt einen Vorlagentext aus den Daten. Es gibt keinen Reparaturaufruf. Die Alternativen N (im Erzählzug) und O (offline) aus der Hypothese bleiben offen.

---

## 6 · Hinweise zum eigenen Entwurf (nur gelesen, nicht geändert)

- **„Versiegelt“ falsch gelesen.** bericht/04_GILDENBRETT.md:19, :61, :64, :79 und proto/brett/planer.mjs:88-89 lesen Old Crown als nie ausschreibbar. Laut living.js:846-858 sperrt `sealed` auf Ebene 1 nur den Weg zu Ebene 2, bis der Wächter fällt. Die Probe hat die Räumung von Ebene 1 gebucht.
- **Goblins.** planer.mjs:64, :68 schließen Heckenkobolde und Kornwichtel aus. In .295 sind sie regionale Populationen mit Anker goblin (N7). Das muss entschieden werden, nicht stillschweigend ausgeschlossen.
- **E-Fenster (F18).** bericht/04_GILDENBRETT.md:49 und bericht/06:68 sehen keinen Beleg für E-Stufen in der Wildnis. Die .295-Daten haben aber 118 + 45 + 12 E-Platzierungen (15-17, 18-21, 22-25). F18 ist durch die Daten beantwortet. Für D und höher gibt es keine Daten.
- **Engpass Dungeons.** bericht/04:64 nennt nur drei Dungeons mit Engine-Ebenen. .295 hat zusätzlich 10 regionale Designs (regional_dungeons.js:25ff), die aber verborgen sind (N4).

---

## 7 · Offene Punkte

- Regel für Questlevel und qtype der Jagd
- Lohnformel und Bandtabelle als Daten
- Datenlücke beim Einstieg: Nur 7 von 42 Städten haben eine eigene Population ≤ L3 mit Intro-Anker. Alderwatch hat nur river slime (HP 36 > 35), Glassmere nichts.
- Regionale Dungeons auf dem Brett (ENT-491, Verborgenheit)
- Goblin-Familien (ENT-293/301)
- D und höher ohne Populationsdaten (Veteran-Bretter)
- Ablösung von ENT-117 und ENT-377/384
- Modellaufruf ja oder nein (K gegen N gegen O)
- Lorebook #22/#28
- Heute fehlt ein kreativer Aushangtext bei Jagd und Räumung (lean)

---

## Skripte (unter verein/)

- v1_prompt.mjs
- v1_prompt_alderwatch_novice.txt
- v1_parse.mjs (Modi plain, intro, book, qtype, regional, dup)
- v1_fields.mjs
- v1_u24.mjs
- v1_schlank.mjs
- v1_einstieg.mjs
- v1_slice20.mjs
