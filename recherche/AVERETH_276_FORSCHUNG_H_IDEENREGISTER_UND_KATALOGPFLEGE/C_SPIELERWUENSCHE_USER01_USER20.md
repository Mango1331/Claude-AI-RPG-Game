# Forschung H · Detailbeleg C: Spielerwünsche und -entscheidungen aus User01–User20

Teil des Berichts [Forschung H](../AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md). Nur lesend erhoben aus den Spielertexten unter `testrun_10b/` (Originaltexte vor Reviewdeutung); große JSON/JSONL/Logdateien nicht geöffnet. Stichproben der Zeilenangaben (U02 Z7, U04 Z13, U17 Z1, U19 Z1) wurden gegen die Originaldateien geprüft und stimmen. Bugs ohne formulierten Wunsch sind nicht aufgenommen. **Kan.** = vorgeschlagener kanonischer Eintrag (Hauptbericht §3).

## Quellen

Alle Pfade relativ zu `testrun_10b/`.

| Code | Datei | Build |
|---|---|---|
| U01 | `archiv/user-20261104-162404/originals/Userfeedback Spielgefühl.txt` | .155 |
| U02 | `archiv/user-20261105-050449/originals/user_feedback.txt` | .157 |
| U04 | `archiv/user-20261106-072640/originals/user_feedback.txt` | .159 |
| U05A/B/C | `archiv/user-20261118-011503/originals/{user_feedback,phase_b_user_feedback,phase_c_user_feedback}.txt` | .202 |
| U06 | `archiv/user-20261119-010838/originals/Userfeedback Spielgefühl(6).txt` | .203 |
| U07, U07P2 | `archiv/user-20261121-171341-204/USER_FEEDBACK.md` (Chataussagen, GPT-Aufzeichnung), `ORIGINAL_USER_FEEDBACK_PHASE2.txt` | .204 |
| U08 | `user-20261122-161817-205/originals/spielgefuehl.txt` | .205 |
| U09 | `user-20261123-042623-207/REVIEW.md` (nur sinngemäß im Review) | .207 |
| U11 | `user-20261124-014928-208/FEEDBACK_SPIELGEFUEHL.md` | .208 |
| U12 | `user-20261125-005145-211/FEEDBACK_SPIELGEFUEHL.md` (normalisierte Textkopie) | .211 |
| U13 | `user-20261125-212154-213/originals/feedback.txt`, `FEEDBACK_SPIELGEFUEHL.md` | .213 |
| U14–U16 | `user-20261126-010332-215`, `…-085419-218`, `…-233937-220` jeweils `originals/feedback.txt` | .215/.218/.220 |
| U17 | `user-20261128-051828-263/USER_FEEDBACK.txt` | .263 |
| U18, U18_02…_06 | `user-20261128-163231-265/USER_FEEDBACK*.txt` | .265/.266 |
| U19 | `user-20261129-004725-268/PLAYER_FEEDBACK.txt` | .268 |
| U20 | `user-20261129-173129-270/PLAYER_FEEDBACK.txt` | .270 |

**Quellenlücken:** User03 und User10 ohne Spielerfeedbackdatei; User18 ohne `USER_FEEDBACK_03.txt` (Entscheidungen nur in `REVIEW_03.md`); Byteidentität für U17 und U18_04–_06 laut Run-README offen.

## C.1 Wünsche mit Status

„Zn“ = Zeile n. Status nach Folgereview/Kanon; „–“ = kein späterer Statusbeleg gefunden.

| # | Wunsch / Entscheidung (Kurzform) | Quelle | Status | Kan. |
|---|---|---|---|---|
| 1 | Questboard-UI entschlacken | U01 Z2; U02 Z3 | umgesetzt (.157 CSS) | UI-01 |
| 2 | Quest-/Shop-Buttons erzeugen RP-Satz | U02 Z3 | umgesetzt (.161 Entwürfe, Kanon §9) | UI-07 |
| 3 | Quest-Button nimmt direkt an | U05A Z6; U14 Z1 | umgesetzt (U14-Review: bereits implementiert) | UI-07 |
| 4 | Kontrast HUD-Buttons; später „nicht zu schwarz“ | U06 Z3; U07P2 Z5; U17 Z1; U18 Z15; U18_02 Z5; U18_04 Z1 | umgesetzt (.205, .267, Designsystem .271–.276) | UI-01 |
| 5 | Schönere Button-Texte | U06 Z1 | – (durch UI-Masterplan vermutlich erledigt) | UI-01 |
| 6 | HUD-CSS-Leitfaden | U17 Z1 | umgesetzt (ein Bronze/Gold-Designsystem) | UI-01 |
| 7 | HUD-Anordnung/Bündelung | U17 Z1, Z3 | umgesetzt (Layout A); Konfigurierbarkeit = UI-I6 | UI-14 |
| 8 | Attributpunkte-HUD entfernen | U18_05 Z1; U12 Z5 | umgesetzt .267 | UI-01 |
| 9 | Dungeonebene im HUD | U01 Z10; U02 Z15 | umgesetzt (Kanon §9) | UI-01 |
| 10 | Awareness im Ziel-HUD | U01 Z12 | umgesetzt (Kanon §9) | UI-01 |
| 11 | Ziel-HUD im Kampf nicht doppelt | U01 Z16 | – | UI-01 |
| 12 | Aktions-HUD nur bei Kampf/Zielen | U05A Z1 | ersetzt durch Aktionsbereich mit Reitern | UI-07 |
| 13 | Buttons statt Dropdowns im Kampf | U05A Z2 | – (UI-Masterplan) | UI-01 |
| 14 | Optionaler Freitext mit eigenem Senden | U05B Z9; U05C Z5 | umgesetzt (typisierte Züge als Entwurf/Sofortaktion) | UI-07 |
| 15 | Lesbare Zielnamen statt IDs | U05B Z8; U18_04 Z3 | umgesetzt (.267 AP8) | UI-01 |
| 16 | AoE-Zielwahl nach Bändern | U05B Z7 | umgesetzt (Kanon §5) | KAMPF-06 |
| 17 | Eindeutiges AoE ohne Zielwahl | U01 Z4 | umgesetzt (Kanon §5) | KAMPF-06 |
| 18 | Ehrliche Anzeige „Gespeichert“ vs. „Weltabgleich läuft“ | U05C Z9; U17 Z1 | **ungeklärt** für .276 – bei User21 beobachten | UI-02 |
| 19 | Rückzug im HUD / Major-Minor | U06 Z7 | umgesetzt .208 | KAMPF-01 |
| 20 | Major/Minor übersichtlicher, RPG-Vergleich | U11 Z5 | Recherche erstellt (.208-Vergleich) | KAMPF-01 |
| 21 | „Weitere Aktionen/Ziele“ irreführend | U20 Z1 | im UI-Umbau bereinigt (.271–.276) | UI-07 |
| 22 | Reise-Buttons | U20 Z5 | umgesetzt (`#go`, Wege & Ziele) | UI-08 |
| 23 | Begründung eines Passives zeigen | U04 Z5 | vom Spieler relativiert; kein Pflichtfix | PROG-04 |
| 24 | Hindernisschaden als Enginemeldung | U09 | umgesetzt .208 | WELT-07 |
| 25 | PP-Fortschritt erklären | U15 Z3 | umgesetzt .219 (Anzeige) | UI-01 |
| 26 | Rast-Sperre erklären | U16 Z7 | umgesetzt .221 | UI-08 |
| 27 | Party als Klappzeile | U18 Z3, Z15; U18_02 Z7 | umgesetzt .266/.267 | PARTY-01 |
| 28 | **Party-Onboarding / Erklärung** | U18 Z3, Z15 | **offen, nirgends geführt** | PARTY-02 |
| 29 | **Mehrfacheinladung** | U18_02 Z1 | **offen** (REVIEW_02: „bleibt offen“) | PARTY-03 |
| 30 | Raumgegenstände als UI-Option | U01 Z6 | umgesetzt (Bodenfundkarten, TAKE F2) | UI-07 |
| 31 | Mehr natürlicher Loot (Dungeons, Höhlen, Banditen, „Wunder und Magie“) | U01 Z18; U02 Z13; U04 Z21 | offen (04 „Erkundung und Beute“) | WELT-07 |
| 32 | Lootbox bei Elites/Bossen | U02 Z13; U04 Z13 | umgesetzt Bossloot V1 .193/.194 | MON-02 |
| 33 | **Camp-Loot ohne Ja/Nein-Wurf** (Wurf nur über Menge/Qualität) | U07P2 Z7 | **offen** (Camp-Fachplan L2) | WELT-07 |
| 34 | Offene kreative Mechaniken (Knochen essen) | U04 Z9 | entschieden: kein Effekt erfinden | – |
| 35 | Weniger Würfe bei Suche | U16 Z1 | umgesetzt .221 (Wahrnehmung) | WELT-07 |
| 36 | **First Strike / Gegner greifen nie zuerst an / Tiere vs. Intelligente** | U02 Z7; U04 Z3; U18_04 Z5 | **offen, nirgends geführt** (REVIEW_04_266: beobachten, kein Aggro-System) | KAMPF-09 |
| 37 | Startwerte 5 | U04 Z13 | umgesetzt (Kanon §5) | PROG-01 |
| 38 | **Stärkere Floor-Bosse (≥ L10)** | U04 Z13 | **offen**; bis 22.11. in 07 („Bossstärke“), danach verloren | MON-04 |
| 39 | **Tatenbuch / Solo-Bosstaten für Klassenentwicklung** | U04 Z13 | **offen**; bis 22.11. in 07 („Tatenbuch“), danach verloren | PROG-08 |
| 40 | Etage 2 erst nach Floor-Boss | U04 Z11 | bereits so (Kanon §7) | – |
| 41 | „XP ist NICHT zu wenig“ | U01 Z20 | Entscheidung: keine Zahlenänderung | PROG-01 |
| 42 | Zu leicht / Monster bald zu schwach | U04 Z17, Z21; U18_04 Z7 | teilweise (.195); Forschung E | PROG-01 |
| 43 | **Mobile schwache Gegner (Mages)** | U05C Z3 | **offen, nirgends geführt** | KAMPF-10 |
| 44 | LONG auch in großen Höhlen (ohne Geometrie) | U01 Z14 | geklärt, niedrige Priorität | KAMPF-06 |
| 45 | Härtere Zufallsbegegnungen, Stärke vor Entscheidung | U12 Z9 | teilweise (.212 stärkere Banditen) | WELT-01 |
| 46 | Surrender als Hauptaktion | U13 Z1 | umgesetzt .214 | KAMPF-07 |
| 47 | Zusatzwurf bei Surrender | U13 Z9 | offen, „noch nicht implementieren“ | KAMPF-07 |
| 48 | Stealth-Wurf überprüfen | U07P2 Z1 | offene Frage | KAMPF-08 |
| 49 | Rast im Dungeon ohne Folgen | U02 Z9; U04 Z7; U08 Z5 | umgesetzt .164/.167 | WELT-03 |
| 50 | Lebendige Welt, PULSE höher priorisieren | U04 Z21 | umgesetzt .162 ff.; Forschung B | WELT-01 |
| 51 | PULSE-Vielfalt (nicht immer Spuren/Reisestopp) | U08 Z1; U12 Z19 | offen → Forschung B | WELT-01 |
| 52 | PULSE additiv | U19 Z1 | umgesetzt .269 | WELT-01 |
| 53 | PULSE-Abstecher führte zum Dungeon | U19 Z3 | korrigiert .269 | WELT-02 |
| 54 | Native Rast ohne Erzählung außer PULSE | U12 Z15; U15 Z1 | im Kern vorhanden | UI-08 |
| 55 | Regeneration auf Reisen | U15 Z1 | umgesetzt .219 D1 | – |
| 56 | **Smalltalk nicht als Mechanik deuten** („rest“, „BREAKfast“, Verkauf) | U02 Z30, Z32; U12 Z15 | **offen, nirgends geführt** | PLAN-02 |
| 57 | Größere Räume als Einheit | U05C Z1 | teilweise (.221/.245 Standpunkt) | WELT-09 |
| 58 | Keine Unterräume für Routinen | U07 Z11; U12 Z17 | teilweise (.245) | WELT-09 |
| 59 | Reise-/Ortsstrenge lockern | U15 Z13; U16 Z5, Z9; U20 Z5 | Gewichtung .265; bei .270 weiter berichtet → User21 | WELT-09 |
| 60 | Direkter Dungeoneintritt | U05B Z3 | umgesetzt (Kanon §1) | WELT-09 |
| 61 | Lineare Dungeons? | U08 Z7 | bestätigt linear (Kanon §7) | QUEST-04 |
| 62 | **Fail-forward bei Hindernissen** | U09 | **offen** (P2-Fachfrage; D9 regelt nur Fallen) | WELT-10 |
| 63 | Handels-HUD mit Mengen | U08 Z9 | umgesetzt .207 | HANDEL-03 |
| 64 | Shop-Warenliste wie Gildenprimer | U08 Z11 | offen (Standard-Engine-Shops) | HANDEL-01 |
| 65 | **Erstgebot direkt verbindlich** | U12 Z27, Z37 | **offen** (Fix empfohlen, nicht weiterverfolgt) | HANDEL-04 |
| 66 | **Preistransparenz, eine Preisquelle** | U12 Z23, Z29 | **offen** | HANDEL-04 |
| 67 | **Mehrere Absichten in einer Nachricht zuverlässig** | U12 Z25, Z35; U18_02 Z3 | **offen** (U12-Review: „wichtigstes Signal“) | PLAN-01 |
| 68 | `#equip` | U12 Z35 | umgesetzt F2 .273 | UI-07 |
| 69 | Inn-Paket vollständig | U01 Z22; U02 Z28 | umgesetzt .185 | HANDEL-03 |
| 70 | Getränke erst bringen, dann Preis | U02 Z24 | teilweise (.185); Engine-Shop separat | HANDEL-03 |
| 71 | Inn-Dienste im HUD kaufbar | U15 Z5 | umgesetzt .219 | HANDEL-03 |
| 72 | Skillstone-Raritäten klären | U12 Z31 | beantwortet | – |
| 73 | Sandbox-Board ohne Pflicht-L1-Quest | U07 Z25–29 | umgesetzt .205; Kanon §6 („sinnvoller F-Einstieg“) mehrdeutig | QUEST-05 |
| 74 | Feste 4+1-Zusammensetzung später diskutieren | U07 Z29 | offen (Kanon §6 unverändert 4+1) | QUEST-05 |
| 75 | Board-Dopplung durch Narrator tolerierbar | U04 Z1; U05A Z4; U07 Z10 | Entscheidung U07 | HANDEL-02 |
| 76 | Einzelne High-Level-F-Gegner behalten | U04 Z15 | Entscheidung (positiv) | – |
| 77 | Board bei Ankunft erzeugen | U18 Z11 | offen (04 „Gildenboard“) | QUEST-06 |
| 78 | NPC-Gedächtnis ausbauen, `#NPC` zum Merken | U01 Z24 | teilweise (E3, `#npc`); Pins offen | NPC-04, NPC-05 |
| 79 | NPC-Wissensgrenzen | U02 Z22; U12 Z33 | Kanon §2 | NPC-02 |
| 80 | Threads ohne Namensnennung | U16 Z3 | umgesetzt .221 | NPC-02 |
| 81 | Verabredungen verlässlich | U18_05 Z3 | offen → Forschung C | NPC-04 |
| 82 | Was Alaric über NPCs weiß | U18_04 Z11 | offen (UI-I3) | NPC-09 |
| 83 | Paraphrase der Spielerrede beobachten | U12 Z11 | Entscheidung: beobachten | – |
| 84 | Clerk kennt Nachnamen | U15 Z9 | umgesetzt .219 | – |
| 85–86 | Party-System, gemeinsamer Kampf | U14 Z5, Z7 | umgesetzt .217 | PARTY-01 |
| 87 | Party-Gleichteilung beobachten | U18 REVIEW_03 | Kanon .236 | PARTY-01 |
| 88 | Taktikgespräche frei | U18 REVIEW_03 | teilweise .266/.267 | PARTY-01 |
| 89 | **Wartezeitziele** (Dialog 20 s, Reise 30 s, Kampf/Zahlung 40 s, komplex < 60 s; Durchschnitt zählt) | U07P2 Z3; U12 Z39 | **langfristiges Wunschziel, nur allgemein in Forschung F** | TECH-09 |
| 90 | Streaming ist keine Lösung (früher wieder eingeben) | U07 Z8 | Entscheidung | TECH-09 |
| 91 | Keine Mikrooptimierung für wenige Tokens | U07 Z12–13 | Entscheidung | TECH-01 |
| 92 | Extractor-Tempo, Cache 0 | U05B Z5; U05C Z7, Z11 | → Forschung F | TECH-01 |
| 93 | CLARIFY beibehalten | U01 Z8 | Entscheidung „beibehalten“ | – |
| 94 | Narrator .211 inhaltlich behalten | U18 Z1 | umgesetzt .267 | – |
| 95 | Abnahme über natürliche Folgen | U16 Z9 | Arbeitsweise | PROZ-01 |

## C.2 Befund

- Themen der UI-Ideen UI-I1–I8 (Weltkarte, Journal, NPC-Verzeichnis, Bestiarium, Inventarfilter, Musik) haben **keinen Spielerbeleg in `testrun_10b`**; ihre Herkunft ist der Nutzerdialog zum UI-Masterplan (Commit [42add104](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/42add104)). TTS ist dort als Nutzerentscheidung „nein“ belegt ([ST-UI-Analyse](../ST_UI_HUD_REISEN_ANALYSE_20261129.md)).
- **Zwölf Spielerwünsche sind in `02`, `04` und `07` nicht (mehr) auffindbar** (#28, #29, #36, #38, #39, #43, #56, #62, #65–#67, #89; #33 nur indirekt über den in `04` verlinkten Camp-Fachplan). Zwei davon (Bossstärke, Tatenbuch) standen noch in der Roadmap vom 22.11. und fielen der Kürzung zu [f032fcb0](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f032fcb0) zum Opfer.
- Kleine bereits getroffene Spielerentscheidungen (#41, #75, #83, #90, #91, #93) stehen nur in Runordnern. Sie gehören in das Entscheidungsgedächtnis (Hauptbericht §4), nicht in den Ideenkatalog.
