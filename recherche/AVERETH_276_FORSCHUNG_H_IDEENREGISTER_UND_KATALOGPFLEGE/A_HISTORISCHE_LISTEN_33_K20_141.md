# Forschung H · Detailbeleg A: 33 Roadmap-Kandidaten, K01–K20 und 141er-Themenblöcke gegen .276

Teil des Berichts [Forschung H](../AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md). Produktbasis .276 = [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443). Codebelege sind mit [`codebelege_276.sh`](codebelege_276.sh) reproduzierbar ([Ausgabe](codebelege_276_ausgabe.txt)). Spalte **Kan.** verweist auf den vorgeschlagenen kanonischen Eintrag im Hauptbericht §3.

**Beleggrade:** **C** = am .276-Code geprüft · **K** = im geltenden Kanon `02` belegt · **D** = nur in Projekt-/Abnahmedokumenten belegt · **–** = kein Beleg gefunden.

**Statuswörter:** umgesetzt · teilweise · offen · zurückgestellt (bewusst auf später verschoben) · verworfen (Nutzer- oder Kanonentscheidung) · ersetzt (durch eine andere Lösung abgelöst) · ungeklärt.

## A.1 Die 33 historischen Roadmap-Kandidaten (Stand 04.11.2026, Build .154)

Quelle: [Roadmap 834fcd33 §2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md). Zwischenstand der IDs am 21./22.11. (.204): [Roadmap 292a4372 §3](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md). Danach wurde die ID-Liste in `07` nicht mehr geführt.

| ID | Idee (Kurzform 04.11.) | Status .276 | Beleg | Grad | Kan. |
|---|---|---|---|---|---|
| W1 | Menschlicher NPC-Memory-Langzeittest | teilweise – als Prozess fortlaufend: persönliche Kampagnen User01–User20, natürliche E3-Belege seit .183; User21 läuft | [Runindex](../../testrun_10b/README.md), [E2/E3-Audit](../NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md) | D | PROZ-01 |
| T4 | Spielgefühl systematisch messen | teilweise – Spielgefühl-Feedbackdateien je Usertest, kein eigenes Messinstrument; Kosten/Zeiten in [Messungen](../../testrun_10b/durchschnittsmessungen/README.md) | `testrun_10b/user-*/FEEDBACK_SPIELGEFUEHL.md` | D | PROZ-01 |
| W3 | Stabile Stadt-NPCs; Tagesroutinen optional | Kern **umgesetzt** (E0/E1 .158, E2-A .169–.173, `met` am Zielort .192, Rolle des Gildenbearbeiters); Tagesroutinen **zurückgestellt** | [Kanon §3](../../02_DESIGN_KANON.md#3-figurenhoheit-erzählstil-und-autonomes-worldbuilding), Roadmap 292a4372 §2 | K | NPC-02, NPC-07 |
| W2 | Vertieftes NPC-Gedächtnis bei belegter Lücke | **teilweise** – Absprachen E2-B (.172/.173) und Persönlichkeitsanker E3 (.174/.183) umgesetzt; Salienz/Beziehungsentwicklung (E4) offen | Kanon §3, Roadmap 292a4372 §2 | K/C | NPC-03, NPC-04 |
| W5 | PULSE – ein gemeinsames Ereignisfenster | **umgesetzt** A .162, C .164, B .167 (Reviews bis .168); Formel .269 additiv (Kappe 40 %); Paket D „Feinjustierung nach natürlichen Läufen“ nur **teilweise** (.269) | [Kanon §8](../../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen), `src/v4/pulse.js:32`, [.269-Abnahme](../AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) | K/C | WELT-01 |
| W6 | ROAD AHEAD als Reiseintegration | **umgesetzt**; eigenständiger ROAD-AHEAD-Würfel **ersetzt** durch PULSE (Nutzerentscheidung 04.11.); Reisehalt .181 | Kanon §2 („Einzige Ausnahme“) und §8 | K | WELT-02 |
| W10 | Story Sifting als Erzählhinweis | **offen** – kein Code; Threads und `#journal` wären Grundlage | `sift`: 0 Treffer | C | WELT-06 |
| W4 | NPC-Eigeninitiative und persönliche Ziele | **zurückgestellt** (E5 „erst nach konsistenten wiederkehrenden Figuren“, Roadmap 22.11.: „noch keine Umsetzung“) – `agenda` existiert nur als gespeicherter Fakt im Kontext, ohne zeitliche Folgen | `src/knowledge.js:18`, `src/context.js:258`, [NKA Z. 392](../NPC_KONTINUITAET_ANALYSE_20261104.md) | C/D | NPC-06 |
| W8 | Begrenzte NPC-/Fraktionsuhren | **zurückgestellt** („erst nach belastbarer E2/E3-/PULSE-Evidenz“, Katalog 19.11.) – kein Code | Codebeleg 0 Treffer; [04 bei 292a4372](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) | C/D | WELT-04 |
| W9 | Gerüchte und Informationsverbreitung | **teilweise** – Wissenserwerb in der Szene mit Quellenart `told`/`rumor`/`inferred`/`told:<id>` und Geheimnisschutz; Orte „known by report“; keine Weitergabe außerhalb der Szene | `src/delta.js:581–590`, `src/commands.js:420` | C | WELT-05 |
| W7 | Gefahr beim Rasten/Warten | **umgesetzt** .164 (Paket C), Dungeon .167; sichere Unterkunft geschützt | Kanon §8 | K | WELT-03 |
| Q1 | Engine-Shops | **zurückgestellt** – ausdrücklich „separat zu entscheidender Alternativentwurf“ (Kanon), „bewusst zurückgestellte wirtschaftliche Entscheidung“ (Review .207); kein Shop-Katalogcode (Siedlungsgewerbe `knownShops` dient Anzeige/Hintergründen) | Kanon §2 („Ein Engine-Shop ist …“), [Fachplan](../../patch_plans_10b/FACHPLAN_ENGINE_SHOPS.md) | K/C | HANDEL-01 |
| Q2 | Bekannte Boards/Offerten direkt | **teilweise** – Brett lesen als typisierter Zug ohne Planner (E6), Boardkarte als Engineprojektion, Handels-HUD .207; reines Lesen wird weiterhin erzählt (nur Generatorfehler ist reine Systemkarte) | `src/action_input.js:111`, `src/v4/runtime.js:592`, [Aktionskatalog §3.1](../AVERETH_UI3_AKTIONSKATALOG.md) | C | HANDEL-02 |
| Q3 | Sichere Engine-only Rast/Warten/Schnellreise | **teilweise** – `#rest` als Systemweg mit PULSE- und Zeitregeln, Raststeuerung .221, „Wege & Ziele“/`#go` .271, „Bis zum Abend“ .276; Teleport/universelle Schnellreise **verworfen** | Kanon §7, §9; `src/commands.js:511` | K/C | UI-08 |
| T1 | LLM-Aufrufe, Latenz, Kosten | **teilweise, fortlaufend** – Performanceforschung .203, Streaming .204, Systemaktionen ohne Modell .273 (F2); weitere Messung = Forschung F | Kanon §9 (F2), [03](../../03_AKTUELLER_PROJEKTSTAND.md) | K | TECH-01 |
| Q4 | Suche, Funde, Flucht/Chase | **teilweise** – Hindernisse/Gefahren (Patch 6), Campsuche .204, Flucht und Verfolgung im Code; zusätzliche Fundvariation L2 **zurückgestellt**; Chase-Varianten C1–C3 ungeplant; eine eigene natürliche C0-Abnahme wurde nicht gefunden | `src/combat.js:1348–1397`, [Roadmap f032fcb0](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/f032fcb0/07_ROADMAP_NACH_10B_ENTWURF.md) | C/D | WELT-07, KAMPF-02 |
| Q5 | UI, Journal, Karte, Quick Replies | **weitgehend umgesetzt** – .157 U1–U3, .161 Entwürfe, .203 HUD, E0–E10 (.271–.276) mit Dungeonkarte und Personenkarten; Weltkarte, erweitertes Journal, NPC-Verzeichnis offen (UI-I1–I3); ST-Quick-Replies **ersetzt** durch eigenen Aktionsbereich | Kanon §9, [ST-UI-Analyse](../ST_UI_HUD_REISEN_ANALYSE_20261129.md) | K/C | UI-01…UI-07 |
| K1 | Main-/Minor-Aktionsökonomie | **umgesetzt** .208 (Kanon §5 VERBINDLICH). Hinweis: Die Roadmap vom 22.11. meldete noch „nicht implementiert“ – ein Beispiel veralteter Statusangaben | Kanon §5, `src/combat.js:1424` | K/C | KAMPF-01 |
| K2 | Plausible Monsterkörper, Bewaffnung, Loot | **umgesetzt** A1 .184, A2 .186, Bossloot V1 .193/.194; Restpunkt A2-4 laut Roadmap 22.11. offen | Kanon §4 | K | MON-01, MON-02 |
| K3 | Monster-Sapienz, Populationen, Kulturen | **teilweise** – Sapienz als Ja/Nein (Person vs. Kreatur), Temperament, Kapitulation .214/.215, Populationsidentität; Kulturen/Ökologie offen | `src/v4/envelope.js:37`, `src/v4/surrender.js` | C | WELT-08 |
| K4 | Spezialfähigkeiten, Schwächen, Bossphasen | **offen** – keine Statuseffekte, keine Bossphasen oder angekündigten Angriffe; nur Passive-Resistenzen physisch/magisch | Codebelege KAMPF-04 | C | KAMPF-04 |
| K5 | Organische Skills mit Welteffekten | **teilweise** – `ability_world` (Patch 6): Skill gegen Hindernis/Gefahr mit Enginecheck, Kosten, Munition; eigene Welteffektarten (Licht, Aufdecken, Objekte bewegen) fehlen | `src/engine.js:288`, `src/skills.js:23` | C | PROG-05 |
| K6 | Summons und Begleiterwesen | **offen** – kein Code (nur Kommentar „future allies/summons“) | `src/combat.js:75` | C | KAMPF-05 |
| K7 | Erweiterte AoE-Geometrie | Basis **umgesetzt** (Band-AoE, eindeutiges Band .157); Mehrband/Sektor **zurückgestellt** („nur bei konkretem Bedarf“) | `src/skills.js:33`, Kanon §5/§9 | C/K | KAMPF-06 |
| Q6 | Höhere Gildenquests, Questvielfalt | **teilweise** – Proven-Jagden und E-Inhalte .263, Dungeonräumung; neue Familien offen (Forschung D) | Kanon §6, [.263](../AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) | K | QUEST-01 |
| Q7 | Delivery/Escort wieder aktivieren | **zurückgestellt** (ruhend, nicht abgeschafft); Code setzt Neugenerierung aus, bestehende Verträge bleiben | Kanon §0/§6, `src/v4/guild.js:736` | K/C | QUEST-02 |
| Q8 | Überlappende Jagden ohne Doppelcredit | **zurückgestellt** („vorerst keine“) | Kanon §6 | K | QUEST-03 |
| Q9 | Mehr Dungeon-/Abenteuervielfalt | **teilweise** – Abschnittsfolge .190 (bewusst linear, keine Abzweige), Wanderminion .167, Fallen D9 .271; Varianten offen (D/G) | Kanon §7 | K | QUEST-04 |
| K8 | F→E-, Wirtschafts- und Progressionsbalance | **umgesetzt als Fachentscheidung** .263 (XP-Faktor 5 bleibt), PC 5+0 .195; natürliche Beobachtung offen | Kanon §5, [.263](../AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) | K | PROG-01 |
| K9 | Höhere Ränge E→D und darüber | E **umgesetzt** .263; D–S **zurückgestellt** („bis zur E-Spielerfahrung“, Richtungswerte ×1,4/×2,5) | [07](../../07_ROADMAP_NACH_10B_ENTWURF.md) | K/D | PROG-02 |
| T2 | Abgeschlossene Gegner kompakter halten | **zurückgestellt** (nur bei gemessenem Wachstum); kein Code | Codebeleg 0 Treffer | C | TECH-02 |
| T3 | Historische Architektur B2/E aufräumen | **offen**; 117 Legacy-/Altstand-Verweise in `src`; Abwägung durch Spielstandentscheidung 30.11. verändert | Codebeleg TECH-03, Kanon §0 | C/K | TECH-03 |
| T5 | Gen4/Craft/Resolver-Vergleiche | **teilweise erforscht** – Architekturexperimente und dynamische GM-Alpha archiviert (17.11.), Craft-/ST-Recherche (29.11.); kein Produktpfad | [Experimentarchiv](../ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md), [ST-UI-Analyse](../ST_UI_HUD_REISEN_ANALYSE_20261129.md) | D | TECH-04 |
| (§1) | Batch28-P2: Hemd bei NPC Hessa als neues Objekt | **ungeklärt** – nach 04.11. nicht mehr verfolgt; spätere Besitz-/Identitätsarbeit (.264, .269 AP7) macht Erledigung plausibel, aber unbelegt | [Batch28 §3](../../testrun_10b/archiv/batch-20261103-171839Z/REVIEW.md) | – | TECH-08 |

**Bilanz 33:** 7 umgesetzt (W3-Kern, W5, W6, W7, K1, K2, K8), 13 teilweise (W2, W9, Q2, Q3, T1, Q4, Q5, K3, K5, K7, Q6, Q9, T5), 4 offen (W10, K4, K6, T3), 7 zurückgestellt (W4, W8, K9, Q1, Q7, Q8, T2), 0 verworfen, 2 Prozesskandidaten (W1, T4; fortlaufend). Mehrfachzuordnungen (z. B. W3 umgesetzt + Routinen zurückgestellt) sind nach dem Hauptstatus gezählt. **Definition:** „zurückgestellt“ nur bei ausdrücklicher Verschiebung (Nutzer, Kanon, Roadmap, Katalog); ohne solche Aussage „offen“.

## A.2 Die 20 konkreten Kandidaten K01–K20 (21.10.2026, Build .26)

Quelle: [04 bei 0ebf449 §3a](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf449/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md). **Kollision:** `K01`–`K20` sind nicht identisch mit `K1`–`K9` der 33er-Liste.

| ID | Kandidat | Status .276 | Beleg | Grad | Kan. |
|---|---|---|---|---|---|
| K01 | Engine-only-Gildenboard | **teilweise** (wie Q2: Planner entfällt, Erzählung bleibt) | `src/action_input.js:111` | C | HANDEL-02 |
| K02 | Veraltete Combat-Promptregel nach Gruppenkampf | **ungeklärt** – keine Folgebelege; Gruppenkampf/Party .217 haben Prompts seither umgebaut, daher vermutlich obsolet | – | – | TECH-08 |
| K03 | Dungeon-Cull-Credit mit `q.dungeon` | **umgesetzt** (Patch 8.1/8.3) | `src/v4/guild.js:128, :280` | C | QUEST-07 |
| K04 | Systemkarten (Quest angenommen/ready, Floor-Clear, Boss, Level-up, Tod) | **teilweise / ersetzt** – Zugkarte „Was hat sich geändert?“ (UI E4) und Statusmodell; keine eigenen Karten je Ereignis | `src/ui/model/turn_changes.js` | C | UI-03 |
| K05 | Defense-/Utility-Skills im Combat-HUD | **umgesetzt** (.203 HUD, .263 Skill-Anzeigen, UI-Kampfbereich) | Kanon §9 | K | UI-01 |
| K06 | Gewähltes Ziel als Fokuszeile | **umgesetzt** (Ziele im HUD, `goalLines`) | `src/hud.js:195` | C | UI-04 |
| K07 | Pflicht-/optionale/alternative Questmeilensteine E/D | **offen** | Kanon §6 | K | QUEST-01 |
| K08 | Quest-Qualitätsfilter | **teilweise** – Generatorvalidierung, Zählprofil, Habitat-/Einstiegsprüfungen | `src/v4/guild.js:653–771` | C | QUEST-05 |
| K09 | Persistente wichtige Stadt-NPCs | **umgesetzt** (wie W3-Kern) | Kanon §3 | K | NPC-02 |
| K10 | Bekannte Ortsreferenzen robust | **umgesetzt** – Ortsbuch .190, Ortsidentität .264 | Kanon §2 (Ortsbuch) | K | WELT-09 |
| K11 | Journal, bekannte Orte, Questhistorie | **teilweise** – `#journal` (Ziele, Orte per Bericht, Threads), Aufträge-Pane; Erweiterung = UI-I2 | `src/commands.js:411` | C | UI-05 |
| K12 | ROAD AHEAD | **ersetzt/umgesetzt** als Reiserahmen von PULSE | Kanon §8 | K | WELT-02 |
| K13 | Engine bestimmt konkrete Funde bei Suche | **teilweise** (Features, Campsuche, Bodenfunde-Projektion); Fundvariation offen | Kanon §9, Fachplan USER07 C | K | WELT-07 |
| K14 | Skill-Effektbaukasten statt Bäume | **umgesetzt** (Patch 9C/9D, Composer, `EFFECTS`) | `src/skills.js:23` | C | PROG-04 |
| K15 | Bedeutsame Entwicklungsmomente statt Zähler | **umgesetzt** (Evolution: zwei passende echte Encounter, Rare-Belege) | Kanon §5, §8 | K | PROG-04 |
| K16 | Kreative Skill-Umweltwirkungen | **teilweise** (`ability_world`) | `src/engine.js:288` | C | PROG-05 |
| K17 | Bossphasen, telegraphierte Spezialangriffe | **offen** | Codebeleg 0 Treffer | C | KAMPF-04 |
| K18 | Combat-Extractor-lite als A/B | **offen/ungeklärt** – nicht als eigener Versuch belegt; Teil von Forschung F | – | – | TECH-06 |
| K19 | Abgeleitete `full/panel`-Profile | **teilweise** – reine Systempfade (`llm:null`) für Befehle, Klärung, Party, Systemaktionen F2 | `src/v4/runtime.js:543–603` | C | TECH-01 |
| K20 | Optionales Quick-Action-Interface | **ersetzt** – eigener Aktionsbereich E0–E10 statt ST-Quick-Replies („nicht verwenden“) | [ST-UI-Analyse](../ST_UI_HUD_REISEN_ANALYSE_20261129.md) | K/D | UI-07 |

## A.3 Die 141 Punkte – nur als zehn Themenblöcke erhalten

**Datenlücke (belegt):** Die 141 nummerierten Einzelpunkte standen nie im Repository. Schon die erste Fassung ([5522d053, 21.10.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5522d053/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)) enthält nur einen „thematisch verdichteten Index“; laut deren §8 lag der vollständige Katalog in früheren ChatGPT-Projektchats und die Datei ist „keine wortgetreue Abschrift“. Eine Einzelpunktklassifikation ist daher **nicht möglich**; sie wäre nur mit dem ursprünglichen Chatexport nachholbar (offene Nutzerfrage N7 im Hauptbericht).

| Block | Inhalt laut Index | Status .276 (Blockebene) | Kan. |
|---|---|---|---|
| 01–13 Architektur/Truth | STATE NOW, Action-Endzustände, Fakt vs. Behauptung, stabile Handles, relevanter Extractor, Spielerwissen | **weitgehend umgesetzt** (V4-C, Knowledge-Schicht, Engineblock, Szenenhandles, Firewall); keine Restidee isolierbar | – |
| 14–28 Dungeons | Gate-Info (.26), Fortschritt, bedeutsame Räume, Karte, Rangwarnung, Bossphasen/telegraphiert, Resetvarianten, seltene Events, CLEAR-Karte, Rückwege, fremde Gruppen | **teilweise** – Gate, Etagen, Reset, fremde Abenteurer, Dungeonkarte, Gefahrenanzeige umgesetzt; Bossphasen, Resetvarianten, seltene Dungeon-Events offen | QUEST-04, KAMPF-04 |
| 29–43 Gildenquests | Questfamilien CULL/CLEAR/ESCORT/DELIVER/RECOVER/DEFEND, Erfüllbarkeit, READY, keine Trophäen, Alternativen, tagesstabiles Board, regionale Identität, Folgeaufträge, Qualitätsfilter | **teilweise** – Jagd/Räumung, READY, Tagesboard .208, keine Trophäen umgesetzt; weitere Familien, alternative Lösungswege, kausale Folgeaufträge offen | QUEST-01…05 |
| 44–56 Reisen/Suchen | Reiseabsicht, Bewegungsarten, entscheidungsrelevante Unterbrechung, Pacing-Tendenz, Suche ohne Schleifen, Gefahren nach Ort/Zeit, Schnellreise | **weitgehend umgesetzt** (Reisefortsetzung, PULSE mit Tageszeit, Ortsbuch, Wege & Ziele); Schnellreise nur für bekannte sichere Wege | WELT-01/02, UI-08 |
| 57–70 NPCs/Städte | Wichtige NPCs, Routinen, Standardshops, Sortimente, bedeutsames Memory, Relations, Gerüchte, Fraktionsinteressen, wiederkehrende Abenteurer | **teilweise** – Identität/Memory/Absprachen umgesetzt; Routinen, Shops, Gerüchte, Fraktionen offen | NPC-*, WELT-04/05, HANDEL-01 |
| 71–87 Progression/Loot | **#71 Startklassenumbau verworfen**; organische Entwicklung, Skillbausteine, Umweltwirkungen, Training, Synergien, Skill Stones, Elite-/Bossfähigkeiten, Lootqualität, Sammelverkauf | **teilweise** – organische Entwicklung, Stones, Lehrer, Qualität, automatische Beute umgesetzt; Synergien, Elitefähigkeiten offen | PROG-*, KAMPF-04, MON-03 |
| 88–101 UI | Systemkarten, Debug/Spieleransicht, Ereignishervorhebung, Gruppen-HUD, Defense-Skills, Kosten vor Aktion, HP-Truth, Fokuszeile, Karte, Journal, optionale Vorschläge | **weitgehend umgesetzt** (E0–E10); Weltkarte und erweitertes Journal offen | UI-* |
| 102–117 LLM/Performance | Ansichten ohne Modell, Planner-/Extractor-Skip, Generator bei Bedarf, Promptregeln, Caching A/B, `foldChat`, Repair, Reasoning-Budget, Modellvergleich, 2- vs. 3-Aufruf, Metriken, Memory-Kompression | **teilweise** – große Teile erforscht/umgesetzt (.203, .204, .273); Kompression, Extractor-lite offen | TECH-01/05/06 |
| 118–130 Unbequeme Alternativen | Traglast, Haltbarkeit, Hunger/Durst, geskriptete Kampagne **nicht empfohlen**; Fast Travel optional | **verworfen** (Kanon §4/§10) bzw. Fast Travel → UI-08 | VERW-* |
| 131–141 QS | Golden-Tests aus Logs, Abenteuerläufe, getrennte Qualitäten, Regressionen, Latenz, Promptwachstum, kreative Freiheit, lange Chats, abgelehnte Deltas, Livetest, A/B | **umgesetzt als Praxis**; durch Nutzerentscheidung 30.11. eingeschränkt (keine historischen Kampagnenvergleiche als Pflichtabnahme) | PROZ-02 |

## A.4 Zusätzliche frühe Entscheidungen und Teilideen aus der 141er-Datei (§2, §4–§6)

| Punkt | Entscheidung/Idee damals | Status .276 | Kan. |
|---|---|---|---|
| Persistentes `turn.mode: system/resolved/open` | **abgelehnt** (Konsens nach Gegenreview); stattdessen abgeleitetes Profil | verworfen; Prinzip über Systempfade/typisierte Züge umgesetzt | VERW-08 |
| Starrer Narrator-Längen-Cap 150 Wörter | **abgelehnt** | verworfen | VERW-09 |
| Gegner-Intent bei jedem Zug anzeigen | **nicht als Großumbau**; nur starke vorbereitete Angriffe telegraphieren | offen als Teil von KAMPF-04 | KAMPF-04 |
| PC-Tod: keine kostenlose Rettung, kleine `CHARACTER DEAD`-Karte | Rettung abgelehnt; Karte vorgeschlagen | Rettung verworfen; eigene Todeskarte im Code nicht gefunden (Status `dead` im Statusmodell) – **ungeklärt** | UI-03 |
| Fold-Memo nur kurzlebig, kein persistenter Cache | Einschränkung | entschieden; keine Folgeidee | – |
| Fast-Travel-Determinismus aus Seed+Reiseinstanz | Vorschlag | durch PULSE-Schlüssel Seed+Zugnummer ersetzt | WELT-01 |
| Questgenerator als eigener LLM-Aufruf, Engine validiert | Entscheidung | umgesetzt (Brett-Generator) | – |
| Zweistufiges NPC-Memory (Stufe 1 schlank, Stufe 2 wichtige NPCs, `#NPC Name` als Markierung) | Ideenentwurf, Machbarkeit offen | offen – NPC-04/NPC-05 | NPC-04, NPC-05 |
| 6a: Ereigniswahrscheinlichkeit steigt bei langer Ruhe | Nutzererinnerung | **umgesetzt** als PULSE-Zählserie (heute additiv +1 je Fehlwurf, max. +10) | WELT-01 |
| ST Quick Replies/STscript als UI-Auslöser | Kandidat | ersetzt durch Aktionsbereich | UI-07 |
