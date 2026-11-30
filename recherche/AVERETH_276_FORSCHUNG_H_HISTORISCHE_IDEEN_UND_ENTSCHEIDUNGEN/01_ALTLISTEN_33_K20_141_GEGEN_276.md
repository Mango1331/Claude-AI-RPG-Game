# Forschung H – Beleg 01: Altlisten gegen .276

**Stand 30.11.2026 · Produktbasis .276 `d2a4ba58` (read-only Worktree) · main-Basis `f8a2047` · keine Produktänderung.**
Statusbegriffe wie im [Hauptbericht §2.3](../AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#23-statusbegriffe). „Neu-ID“ verweist auf den vorgeschlagenen kanonischen Registereintrag im [Hauptbericht §4](../AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen). Codeangaben beziehen sich auf `avereth-engine/` im Produktcommit; „Kanon“ auf die aktuelle `02_DESIGN_KANON.md`.

Quellen der Listen:
- 33 Kandidaten: [`07` auf `834fcd3` (04.11.2026, Build .154)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md); Kurzstatus bis .204 in [`07` auf `292a437`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md#3-langfristige-kandidaten--historische-ids-bewusst-knapp).
- K01–K20 und 141er-Index: [`04` auf `0ebf449` (27.10.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#3-großer-141-punkte-ideenkatalog--thematisch-verdichteter-index); zuerst eingeführt mit `5522d05` (21.10.2026).

## 1. Die 33 historischen Kandidaten (W/Q/K/T)

| Alt-ID | Thema | Status .276 | Beleg | Rest / Neu-ID |
|---|---|---|---|---|
| W1 | NPC-Memory im menschlichen Langzeittest | umgesetzt (Praxis) | Persönliche Tests User01–User20, natürliche Serien; E3 natürlich belegt seit .183 ([Audit](../NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md)) | Fortlaufende Beobachtung in User21; kein eigener Eintrag |
| W2 | Vertieftes NPC-Gedächtnis bei belegter Lücke | teilweise | E2-A/B .169–.173, E3 .174 (Kanon §3); `context.js` Personenkarte mit `voice/manner/interest/agenda` (Z. 132–138, 258) | Salienz/Beziehungsentwicklung → **IK-C01**; Bogen-Gedächtnis → **IK-C03** |
| W3 | Stabile Stadt-NPCs; Tagesroutinen optional | teilweise | Identität/Wiederbegegnung umgesetzt (Kanon §3 „NPC-Wiederbegegnungen“, `met`); keine Routinen im Code (`routine` nur Prompttext) | Tagesroutinen → **IK-B06** |
| W4 | NPC-Eigeninitiative und persönliche Ziele | zurückgestellt | `agenda` nur als belegter Fakt (`knowledge.js:45`), keine Engine-Folgen; E5 ohne Freigabe ([Roadmap 22.11. §2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md#2-npc--und-pulse-reihenfolge)) | **IK-C02** |
| W5 | PULSE – einheitliches Ereignissystem | umgesetzt .162–.168 | Kanon §8 Pakete A/C/B; `src/v4/pulse.js`, `rules.json` `pulse` | Paket D → **IK-B01** |
| W6 | ROAD AHEAD als Reiseintegration von PULSE | umgesetzt (in W5 aufgegangen) | Kanon §8 „ROAD AHEAD ist der Reiserahmen dieses Fensters, kein zweiter Reisewurf“ | – |
| W7 | Gefahren bei Rast/Warten | umgesetzt .164 (Paket C), Dungeon .167 | Kanon §8 PULSE-Rast | Feinjustierung in **IK-B01** |
| W8 | Begrenzte NPC-/Fraktionsuhren | offen | Kein Uhrenmechanismus; `clock` im Code nur Spielzeit (`formatClock`, `engine_clock`) | **IK-B03** |
| W9 | Gerüchte und Informationsverbreitung | teilweise | Quellenwissen `told/rumor/inferred` mit Haltung `suspects` (`delta.js:581–610`); keine Verbreitung außerhalb der Szene | Weitergabe ohne Szene → **IK-B04** |
| W10 | Story Sifting als Erzählhinweis | offen | Kein Sifting-Modul; Threads/Erinnerungsauswahl vorhanden (`threads.js`, `context.js` RELEVANT) | **IK-B05** |
| T4 | Spielgefühl systematisch messen | teilweise | Usertest-Feedbackreviews je Run; die Kennzahlen „unsichtbare Wände je 100 Eingaben“ und 5-Gramm-Wiederholung ([Recherche §4.9](../AI_RPG_RECHERCHE_20261028.md#49-spielgefühl-messen)) nicht als Werkzeug vorhanden | **IK-F06** |
| Q1 | Engine-Shops | zurückgestellt (Alternativentwurf) | Kanon §2 „Ein Engine-Shop ist ein separat zu entscheidender Alternativentwurf“; vorhanden sind Siedlungsgewerbe (`settlement.js` `findTrades`/`knownShops`), kanonische F-Preise und Handels-HUD .207 | **IK-E10** |
| Q2 | Direkte Engine-Anzeigen für Boards/Offerten | teilweise | Strukturiertes Board im HUD (`host.js:510`), native Annahme/Handelsaktionen (Kanon §9); reines erneutes Boardlesen läuft weiter mit Erzählung (`runtime.js:592–598` nur Fehlerpanel ohne LLM) | **IK-F05** |
| Q3 | Sichere Engine-only Rest/Wait/Fast Travel | teilweise | Native Rast mit PULSE, „Bis zum Abend“, `#go` für bekannte Ziele (Kanon §9, UI F1–F12); kein Teleport | Rest: allgemeiner Wartebefehl ohne Erzählung bewusst nicht; kein Eintrag |
| T1 | LLM-Aufrufe, Latenz, Kosten | teilweise | Performanceforschung .203, Streaming .204, F2-Systemaktionen .273 | Laufend in Forschung F; kein eigener Eintrag |
| Q4 | Erkundung/Suche und Chase | teilweise | Chase/Flucht seit .154 im Code (`combat.js`, Tests `tests/v4/c66*.test.js`); Wahrnehmung/Search .221; natürliche Chase-Abnahme nicht dokumentiert | Chase-Naturprobe/C1–C3 → **IK-E08**; Funde → **IK-G03** |
| Q5 | UI, Journal, Karte, Questfokus, Quick Replies | teilweise | UI E0–E10 .271–.275 (Aktionsbereich, Dungeonkarte, Personenkarten, Wege & Ziele); `#journal`, `#map` vorhanden | Weltkarte/Journal → **UI-I1/UI-I2** |
| K1 | Main-/Minor-Aktionsökonomie | umgesetzt .208 | Kanon §5 „seit .208 umgesetzt“; [Abnahme .208](../ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) (Kampfzug); .209 nur kompaktes Kampf-HUD. Die [Roadmap 28.11.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5138718a53cae6eac92eeb695ebbba660f4cca2a/07_ROADMAP_NACH_10B_ENTWURF.md) schreibt ungenau „seit .209“ | Erweiterungen → **IK-E03** |
| K2 | Plausible Monsterkörper, Bewaffnung, Loot | umgesetzt .184/.186/.193 | Kanon §4 Monster A1, A2, Bossloot V1; `loot.js:101–102` | Restpunkt A2-4 → siehe [Beleg 02](02_FACHPLAENE_RESTIDEEN.md) |
| K3 | Monster-Sapienz, Populationen, Kulturen | teilweise | Populationen .132 (`population.js`); Kreaturen im Kampf stets `sapient: false` (`combat.js:88`, `envelope.js:37`) | **IK-G01** |
| K4 | Spezialfähigkeiten, Schwächen, Bossphasen | offen | Kein Monster-Resistenz-/Status-/Phasencode (`monsters.json` ohne `resist`; Resistenz nur über Passive, `combat.js:413`) | **IK-G02** |
| K5 | Organische Skills mit World-Effekten | teilweise | `ability_world`: Skill auf ein Ding mit Kosten und d100-Prüfung (`combat.js:783`, `engine.js:232`); keine typisierten Weltwirkungen, Aspekte ohne Engine-Wirkung (`skills.js:86–89`) | **IK-E07** |
| K6 | Summons und Begleiterwesen | offen | Nur Kommentar `combat.js:75`; keine Mechanik | **IK-E05** |
| K7 | Erweiterte AoE-/Raumgeometrie | teilweise | Band-AoE (`skills.js` `area`, `extra_band`), eindeutiges Band .157; keine Mehrband-/Sektorlogik | **IK-E06** |
| Q6 | Höhere Gildenquests, echte Questvielfalt | teilweise | E-Rang/Proven .263; automatische Boards nur Jagd/Clearance (`guild.js:761`) | **IK-D02** |
| Q7 | Delivery/Escort reaktivieren | zurückgestellt (ruhend) | Neue V4-C-Ruleset-2-Boards mit Profil `count_hunt_clear` erzeugen keine Lieferungen (`runtime.js:778`, `guild.js:720`); Kanon §0/§6 | **IK-D01** |
| Q8 | Überlappende Jagden, Spezialziele | zurückgestellt | Duplikatschutz auf Populationsebene (`guild.js:117`, `:807`, `:987`); Kanon §6 „Vorerst keine …“ | **IK-D03** |
| Q9 | Mehr Dungeon-/Abenteuervielfalt | teilweise | Living Dungeons, Abschnitte .190, fremde Gruppen (`living.js:414`), Reset je Rang (`rules.json` `reset_days_by_rank`), Wanderbegegnung .167 | **IK-D04** |
| K8 | F→E- und Wirtschaftsbalance | teilweise | E-Fachentscheidungen .263; Beobachtung in User21 | Forschung E; kein eigener Eintrag |
| K9 | Höhere Ränge E→D+ | zurückgestellt | Roadmap: D+ erst nach E-Erfahrung | **IK-E01** |
| T2 | Gegner-/Zustandsverdichtung | zurückgestellt (nur bei Messung) | Keine Verdichtung im Code (kein `prune`/`compact` für Entities) | **IK-F01** |
| T3 | Historische Architektur aufräumen | offen | Pfad A (Interpreter) und V3-Pfade noch vorhanden (`runtime.js:144`, `interpret.js`, `private_jobs.js`) | **IK-F02** |
| T5 | Gen4-/Resolver-/KI-Alternativen | ersetzt/abgeschlossen | B/C1- und GM-Alpha-Prototypen archiviert ([Archiv](../ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md)); seither nur Einzelaufträge | Nur Entscheidungsgedächtnis |
| Batch28-P2 | Objektidentität bei Rückgabe (Hessa-Hemd) | ungeklärt | Kein späterer Fix- oder Prüfbeleg in den Hauptquellen gefunden | **IK-F07** |

## 2. Die 20 konkreten Kandidaten K01–K20 (21.10.2026)

| Alt-ID | Kandidat | Status .276 | Beleg / Abbildung |
|---|---|---|---|
| K01 | Engine-only-Gildenboard | teilweise | Siehe Q2; strukturiertes Board und native Annahme, Erstlesen mit Generator/Erzählung → **IK-F05** |
| K02 | Veraltete Combat-Promptregel | ersetzt | Kampfprompts durch Gruppenkampf, Main/Minor und Kampf-HUD .208/.209 neu gefasst; nicht einzeln nachgeprüft |
| K03 | Dungeon-Cull-Ortsbezug `q.dungeon` | umgesetzt (Patch 8.3) | `guild.js:128`, `:280` |
| K04 | Einfache Systemkarten | umgesetzt | Systempanels, Zugkarte .27x (Kanon §9) |
| K05 | Defense-/Utility-Skills im Kampf-HUD | umgesetzt | Kompaktes Aktions-HUD .209, Skillanzeige .263 (Kanon §5 Gefahrenanzeige) |
| K06 | Fokuszeile Quest-/Reiseziel | umgesetzt | `intent.set` (`commands.js:924`), „Wege & Ziele“ M1 .271 |
| K07 | Pflicht-/optionale/alternative Questmeilensteine | offen | → **IK-D02** |
| K08 | Quest-Qualitätsfilter | umgesetzt | Boardvalidierung (`guild.js` `simpleListingWhy`, `huntConflict`) |
| K09 | Persistente Stadt-NPCs/Einrichtungsrollen | teilweise | Siehe W3; Rollenwissen der Gildenbearbeiter E2-A (Kanon §3) |
| K10 | Ortsreferenzen robust | umgesetzt .190/.264 | Ortsbuch (Kanon §2), Ortsidentität .264 |
| K11 | Journal, bekannte Orte, Questhistorie | teilweise | `#journal`, `#quests`, Personenkarten → **UI-I2/UI-I3** |
| K12 | ROAD AHEAD | ersetzt durch PULSE | Siehe W6 |
| K13 | Engine bestimmt konkrete Suchfunde | teilweise | Wahrnehmung/Search .221, Campsuche .204 (USER07 C); zusätzliche Fundvariation L2 zurückgestellt → **IK-G03** |
| K14 | Skill-Effekt-Baukasten | umgesetzt (Patch 9C) | `skills.js` `EFFECTS`, `skill_composer.js` |
| K15 | Bedeutsame Entwicklungsmomente | umgesetzt | Feats, Evolution mit zwei echten Encountern (Kanon §5) |
| K16 | Kreative Skill-Umweltwirkungen | teilweise | Siehe K5 → **IK-E07** |
| K17 | Bossphasen, telegraphierte Spezialangriffe | offen | → **IK-G02** |
| K18 | Combat-Extractor-lite A/B | offen (nur Experiment) | Kein Code; in aktuellen Steuerdateien nicht mehr auffindbar → **IK-F03** |
| K19 | Abgeleitete `full/panel`-Profile | umgesetzt (andere Form) | Panelrouten `llm:null` (`runtime.js:549`), F2-Systemaktionen .273 (`native_actions.js`) |
| K20 | Optionales Quick-Action-Interface | ersetzt | Eigener Aktionsbereich mit typisierten Zügen E-Etappen .271–.275 statt ST Quick Replies |

## 3. Der verdichtete 141-Punkte-Index (Punktbereiche)

**Datenlücke:** Die 141 Einzelpunkte lagen nur in früheren ChatGPT-Projektchats. Der Commit `5522d05` vermerkt ausdrücklich: „diese MD ist die konsolidierte Wiederaufnahme, keine wortgetreue Abschrift“. Die folgende Prüfung zerlegt deshalb die überlieferten Stichworte je Bereich; eine Nummer-für-Nummer-Zuordnung ist nicht möglich und wird nicht behauptet.

| Bereich | Stichwort laut Index | Status .276 | Beleg / Neu-ID |
|---|---|---|---|
| 01–13 Architektur | kompakter bindender STATE NOW | umgesetzt | `context.js` (STATE NOW-Abschnitt) |
| | klare Action-Endzustände | umgesetzt | Auflösungen `authorized/resolved/refused` je Befehl |
| | Fakten von NPC-Behauptungen/Gerüchten trennen | umgesetzt | `knowledge.js:4–6` (claims, Haltungen) |
| | alte Promptregeln bereinigen | teilweise | Narrator-Vertrag v4, A/B .265; Daueraufgabe |
| | stabile Monsterhandles | umgesetzt | `scene_handles.js` |
| | nur relevante Extractor-Arbeit | teilweise | F2-Systemaktionen ohne Extraktion; kompaktes X2-JSON aus (.204) → Forschung F |
| | Spielerwissen | umgesetzt | `hud.js:12` (nur Spielerwissen) |
| | unabhängige Handlungsschritte | umgesetzt | Planner-Befehlsfolge mit `seq` |
| | schlanke Szenensummary | ungeklärt | Kein eindeutiger Beleg; Kontextbudget in `buildContext` |
| | sichere Extractor-Fehlerbehandlung | umgesetzt .261 | [Extractor-Recovery](../AVERETH_261_EXTRACTOR_RECOVERY_ABNAHME.md) |
| 14–28 Dungeons | erkennbare System-Dungeons, Gate-Info | umgesetzt Patch 8 | Kanon §7 |
| | Floor-Fortschritt, optionale Karte | umgesetzt | Etage im HUD .157, schematische Dungeonkarte E-Etappen |
| | bedeutungsvolle statt leere Räume | teilweise | Abschnittsfolge .190; Inhalte bleiben Erzählung |
| | bekannte Rangwarnung | umgesetzt | Gefahrenanzeige (Kanon §5) |
| | Bossphasen, telegraphierte Angriffe | offen | **IK-G02** |
| | Resetvarianten, seltene Events | teilweise | Reset je Rang, Wanderbegegnung .167; Varianten **IK-D04** |
| | CLEAR-Karte, sichere Rückwege | umgesetzt | Kanon §7 |
| | sichtbare fremde Gruppen | umgesetzt | `living.js:414` OTHER ADVENTURERS |
| 29–43 Gildenquests | Questfamilien als Gerüst | teilweise | Jagd/Clearance aktiv, Delivery/Escort ruhend → **IK-D01/IK-D02** |
| | Erfüllbarkeit bei Boardbuchung, Qualitätsfilter | umgesetzt | Boardvalidierung |
| | aktive Questanzeige, angeheftetes Ziel | umgesetzt | HUD-Quests, `intent.set` |
| | enginegebuchter Fortschritt, READY/TURN-IN, keine Trophäen | umgesetzt | Kanon §6 |
| | echte Escort-/Delivery-Bedingungen | umgesetzt, ruhend | `delivery.js`, Kanon §0 |
| | alternative Lösungswege | offen | **IK-D02** |
| | tagesstabiles Board | umgesetzt .208 | [Abnahme .208](../ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) |
| | regionale Identität, kausale Folgeaufträge | offen | **IK-D05** (in aktuellen Steuerdateien nicht auffindbar) |
| | `q.dungeon` für Orts-Credit | umgesetzt | siehe K03 |
| 44–56 Reisen/Suchen | persistente Reiseabsicht, Ziel nicht verlieren | umgesetzt | `travel_continuation.js`, `journey.continue` |
| | lokale Bewegung / Reise / Erkundung | umgesetzt .221/.245 | Kanon „Szene …“, „Ortswahl …“ |
| | nur entscheidungsrelevante Unterbrechungen | umgesetzt | JOURNEY PACING (`commands.js:667`, `:853`), D9 .271 |
| | Pacing-Tendenz nach ruhigen Abschnitten | umgesetzt .162 | PULSE-Serienanstieg (Kanon §8) |
| | Suche ohne triviale Checks | umgesetzt .221 | Kanon „Wahrnehmung“ |
| | orts-/tageszeitbezogene Gefahren | umgesetzt | PULSE-Rahmen und Tageszeit |
| | persistente Orte | umgesetzt .190 | Ortsbuch |
| | sichere Schnellreise | teilweise | `#go` bekannte Ziele, kompakte Rückwege; kein Teleport (bewusst) |
| 57–70 NPCs/Städte | persistente wichtige NPCs, Dienstrollen | umgesetzt | E2-A/B |
| | kleine Tagesroutinen | offen | **IK-B06** |
| | zuverlässige Standardshops, begrenzt persistente Sortimente | teilweise | Siedlungsgewerbe, Angebote mit Lots (`trade.js:335`) → **IK-E10** |
| | bedeutsames Memory, Ereignisreferenzen | umgesetzt | Wichtigkeitsschwelle `knowledge.js:49`, `sharedMoments` |
| | grobe Relations | umgesetzt (verdeckt) | verdeckte Haltung; kein Punktesystem (Kanon §3 E3) |
| | Gerüchteausbreitung | teilweise | **IK-B04** |
| | vereinfachte Fraktionsinteressen | offen | **IK-B03** |
| | wiederkehrende Abenteurer | teilweise | Dungeon-Gruppen; außerhalb → **IK-B08** |
| | keine globale Temperamentmaschine | verworfen (bestätigt) | Kanon §10 |
| 71–87 Progression/Loot | #71 Startklassenumbau | **ersetzt/umgesetzt** (Patch 9) | 21.10. als isolierte Katalogidee abgelehnt, am 22.10. durch die Nutzerentscheidung zu Patch 9 überholt ([`91d2f47`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/91d2f47f8a74e5cc3065445c81f78b5f272a4745)): drei Startklassen Warrior/Mage/Rogue ab .33–.35 (Kanon §8). Die 33er-Liste und dieser Index nennen #71 fälschlich weiter „verworfen“ → EV-01 (Umkehr). Korrektur nach Hinweis aus dem parallelen Bericht B |
| | organische Klassenentwicklung, Skill-Bausteine, Training, Skill Stones, permanente Besonderheiten | umgesetzt Patch 9A–9D | Kanon §5/§8 |
| | Targets/Reichweite | umgesetzt | Bänder, AoE |
| | Umweltwirkungen | teilweise | **IK-E07** |
| | Synergien | ungeklärt | Kein Beleg für ein Synergiekonzept; nicht als eigener Eintrag geführt |
| | Elite-/Bossfähigkeiten | offen | **IK-G02** |
| | erkennbare Lootqualität, automatische Beute, plausible Wertbereiche | umgesetzt | Bossloot V1, Kanon §4 |
| | Sammelverkauf | teilweise | Handels-HUD .207; nicht gesondert geprüft |
| 88–101 UI | Systemkarten, Gruppenkampf-HUD, Defense/Utility, Kosten vor Aktion, HP-Truth, Fokuszeile | umgesetzt | Kanon §9, E-Etappen |
| | Debug- vs. Spieleransicht | teilweise | `#audit`/`#log` vorhanden |
| | bedeutende Ereignisse hervorheben | umgesetzt | Zugkarte nur bei Änderungen |
| | bekannte Orts-/Dungeonkarte | teilweise | Dungeonkarte ja, Weltkarte → **UI-I1** |
| | Inventar-/Questjournal | teilweise | → **UI-I2/UI-I8** |
| | optionale Action-Vorschläge/Quick-Action-Menüs | umgesetzt (andere Form) | Aktionsbereich |
| 102–117 Performance | reine Ansichten ohne LLM, Planner-/Extractor-Skip | teilweise | `#`-Befehle, F2 |
| | Board-Generator nur bei Bedarf | umgesetzt | Tagesboard |
| | redundante Promptregeln, szenenabhängige Module, STATE NOW priorisieren | teilweise | Kontextabschnitte; Forschung F |
| | Provider-Caching A/B, Reasoning-Budget, Modellvergleich, Token-/Latenzmetrik, `foldChat` messen | umgesetzt (Forschung) | .203-Serie, Runner-Messung |
| | Retrieval-Caching | ungeklärt | kein Beleg; Forschung F |
| | error-specific Repair | umgesetzt | Repair-/Recovery-Pfade .261 |
| | Zwei- vs. Drei-Aufruf-Architektur nur experimentell | ersetzt/abgeschlossen | GM-Alpha, B/C1 archiviert |
| | NPC-Memory-Komprimierung | zurückgestellt | **IK-F04** |
| 118–130 Alternativen | harte Traglast, Waffenhaltbarkeit, Hunger/Durst, geskriptete Kampagne | **verworfen** | Kanon §10; Code ohne solche Mechanik |
| | stärkere Quest-/NPC-/Ortsgerüste | teilweise | Ortsbuch, E2, Boardvalidierung |
| | Fast Travel optional | teilweise | siehe 44–56 |
| | Narrator nur in harten Mechaniken beschränken | umgesetzt (Grundsatz) | Kanon §1 ab .265 |
| 131–141 QS | Golden-Tests, Replays, Langläufe, abgelehnte Deltas, A/B, Livetests | umgesetzt (Praxis) | `tests/replay`, Runner, 01-Testfolge |
| | Release-Latenzprüfung, Promptwachstum | teilweise | Forschung F |
| | Tests für kreative Freiheit | ungeklärt | Narrator-A/B .265 berührt das Thema; kein eigener Testtyp |

## 4. Weitere historische Kurzlisten

### 4.1 Spielflussideen aus .200 ([Katalog 19.11.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md))

| Idee | Status .276 | Beleg |
|---|---|---|
| Skill-/Gegnerbuttons im Combat-HUD | umgesetzt .203/.209 | Kompaktes Aktions-HUD, Kampfaktionen |
| Spielerentscheidung statt Reparaturrequests („So übernehmen/Bearbeiten“) | teilweise ersetzt | Grundsatz Kanon §1 (.265): Swipe statt Repair-/Bestätigungsrunden; Validierungsvereinfachung .251/.252; die Vorschlagskarte selbst fehlt → **IK-A01** |
| Tolerantere Reisen und Weltfolgen | umgesetzt (Grundsatz) | Kanon §1 „Verbindliche Gewichtung ab .265“ |
| Standardshops und kleine Zahlungen | teilweise | `#pay`-Karte, Handels-HUD .207; Engine-Shop → **IK-E10** |
| Automatischer Weltabschluss-Status | umgesetzt .203 | `action_status.js`, `action_persistence.js` |
| Weitere vereinfachende HUD-Hilfen | umgesetzt in E-Etappen | UI-Masterplan |

### 4.2 Ideenkatalog 05.11. und 22.11./28.11.

| Idee | Status .276 | Abbildung |
|---|---|---|
| Explorationsbeute außerhalb Kämpfen | zurückgestellt | **IK-G03** |
| Stealth S2 | offen | Planner verbietet `manner` auf Suche/TAKE ausdrücklich (`planner.js:86`) → **IK-G04** |
| Engine-only-Fastpaths | teilweise | **IK-F05** |
| `#npc pin/unpin` | offen (nie entschieden) | `#npc` ist Infopanel; Pins → **IK-C01** |
| Lebenszyklus/History-Kompression | zurückgestellt | **IK-F01** |
| Mehrbandige AoE | zurückgestellt | **IK-E06** |
| Kampf: Angriff mit Annäherung (Varianten A–D, .192) | teilweise/offen | Detail in [Beleg 02](02_FACHPLAENE_RESTIDEEN.md); → **IK-E02** |
| Preis-/Planner-Belege P1a–P1e | zurückgestellt (Z5 seit .185), nicht umgesetzt | Rabattsperre `trade.js:123–124` unverändert; Detail in [Beleg 02](02_FACHPLAENE_RESTIDEEN.md) → **IK-E11** |
| Erkundungsloot, Tatenbuch, Bossstärke, weitere Klassen-/Statprogression | gemischt | Tatenbuch → **IK-F01**/**IK-E12**; Bossstärke → **IK-D04**; Progression → **IK-E01** |
| Kapitulations-Zusatzwurf | zurückgestellt | **IK-E09** |
| Ausrüstungs-Rang-/Qualitätskalibrierung (.195) | ersetzt | F-fine-Schild .198 (`f_shield_fine_def: 5`), E-Waffen 20/25/31 aus .263 (`e_weapon_values`); Rest nur als D+-Orientierung in **IK-E01** |
| Campfunde L2, Tokenverbrauch T7 | zurückgestellt | **IK-G03**, **IK-F04** |
