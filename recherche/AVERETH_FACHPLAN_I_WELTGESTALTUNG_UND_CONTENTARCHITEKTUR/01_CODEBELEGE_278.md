# Fachplan I · Beleg 01 – Codebelege am Produkt .278

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md)

**Basis:** technisch abgenommenes Produkt .278 [`208b9b1d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/208b9b1d2b1fe22f77fd5f4bc64cab9770dda0c9), gelesen in einem isolierten, lösch- und schreibfreien Arbeitsbaum. Der laufende Entwicklungsstand .279 (`8ccd337b`, Remote-HEAD bei Arbeitsbeginn) wurde nur für Abweichungen herangezogen. Zeilenangaben beziehen sich auf `avereth-engine/`.

**Herkunft der Belege:**
- **S** = selbst am Code geprüft.
- **D** = in einem nur lesenden Unteragenten-Audit ermittelt und stichprobenhaft selbst gegengeprüft (gegengeprüfte Stellen sind mit „S“ ergänzt).

---

## 0. .279 gegenüber .278 (S)

`git diff --stat 208b9b1d 8ccd337b` über `src`, `content`, `lorebook`, `presets`: 20 Dateien, +578/−85. Betroffen sind `context.js`, `delta.js`, `engine.js`, `knowledge.js` (Namensquellenmodell K1), `party.js`/`party_line.js`/`party_actions.js` (Partyverhandlung K2), `combat.js`/`combat_truth.js` (Zielwahl K3), `extract.js`, `world.js`, `runtime.js`, HUD und UI-Modelle, `content/deltas.json`, `content/commands.json` sowie der Narratorvertrag (+1 Zeile „PARTY TALK“).

**Nachtrag:** .279 wurde vor der Veröffentlichung dieses Plans technisch abgenommen (Produkt `fd1772a7`, `main` `9d273f10`). Gegenüber `8ccd337b` ändern sich nur `ENGINE_VERSION`/Vertragsrevision (`util.js`) und die Revisionszeile im Narratorvertrag. Zeilenverschiebungen in .279: `world.js` Reiseuntergrenze `:2371`, Halteort `:1208`, `learn` `:1882ff.`; `context.js` +9 (`:946`, `:972`, `:1166`). Die übrigen Zeilen dieses Belegs gelten unverändert.

**Unverändert in .279:** `domain.js`, `known.js`, `known_routes.js`, `place_book.js`, `place_refs.js`, `travel_options.js`, `pulse.js`, `commands.js` (v4), `movement.js`, `dungeon.js`, `living.js`, `sections.js`, `guild.js`, `catalog.js`, `ownership.js`, `settlement.js`, `planner.js`, `surrender.js`, `population.js`, `lore.json`, `monsters.json`, `rules.json`, Lorebook v0.14, Presets. Fachplan I hängt damit fast vollständig an Stellen, die .279 nicht berührt.

---

## 1. Prompts und Promptbeispiele (D, Kernstellen S)

| Befund | Stelle | Herkunft |
|---|---|---|
| Board-Aufgabenbeispiel „bog strider colony at the eel-weirs of the Reed Flats“ im statischen Board-System | `src/v4/guild.js:808` | S |
| Zählprofil für Ruleset ≥ 2 mit Planner C | `src/v4/runtime.js:778` | S |
| `noDelivery` im Zähl- und Jagdprofil | `src/v4/guild.js:720` | S |
| Lieferbeispiele Fenwick, Quarry Gate Toll Station, Gretha at Thornhollow nur ohne `noDelivery` | `src/v4/guild.js:832–833` | S |
| Planner-Beispiel „I go to Sister Maren and hand her the basket“ | `src/v4/planner.js:138` | S |
| Tests prüfen andere Teile dieser Planner-Regel, nicht den Namen | `tests/v4/c663.test.js:159–161` | S |
| Extractor-Beispiel „the last strider fled the flats for good“ | `content/deltas.json:738` | S |
| Anführer- und Gesellschaftsnamen (je 8, reichsunabhängig) | `content/rules.json:675–676`; Auswahl `src/v4/living.js:125–129` | S |
| Anführernamen nur in Fixture-/Replaydaten der Tests | `tests/v4/fixtures/*`, `tests/v4/live_1022a.json` | S |
| Board-System wird je Aufruf neu gebaut, ist aber überwiegend fest; ein Aufruf je Halle, Rang und Tag | `src/v4/guild.js:782–876`, `runtime.js:786–795` | D |
| Planner-System bis auf zwei Schalter (`fight`, `privateQuests`) statisch | `src/v4/planner.js:270–280, 390–405` | D |
| Extractor-System „the same every turn“ | `src/v4/extract.js:189–205` | D |
| Versionsstifte: `board-5.5`, `extract-5.28` (.279: 5.29), Delta-Freigabelisten, `cmd-1.9` | `patch841.test.js:166`, `fixes_4_1_5.test.js:216`, `fix183_e3_v1.test.js:49`, `fix144_finance.test.js:181`, `fix144_finance.test.js:127` | D |

Vollständige Matrix: [Beleg 02](02_PROMPTHYGIENE_I-P0.md).

---

## 2. Ortsbaum, Ortswissen und Reise

| Befund | Stelle | Herkunft |
|---|---|---|
| `PLACE_KINDS` mit `region`; `PLACE_PARENTS` erlaubt Region unter Reich/Region und über Wildnis, Siedlung, Stätte | `src/v4/domain.js:25–35` | S |
| `settlementOf`, `realmOf` laufen die Elternkette hinauf | `src/v4/domain.js:431–432` | S |
| Startbaum: 5 Reiche, 8 Siedlungen (Eltern Reich), 6 Gildenhallen, 3 Dungeons (Eltern Reich, `near`, `where`), Startpunkt; organisch alles außer Startstadt, Halle, Reich, Startpunkt `unknown` | `src/v4/domain.js:649–677`; Test `tests/v4/r277_places.test.js:24–34` | D |
| `known`-Werte: undefiniert, `unknown`, `reported`, `visited`, `false` | `src/v4/known.js:12` | D |
| Ankunft markiert Ort und alle unbekannten/berichteten Vorfahren `visited` | `src/v4/known.js:83–92` | D |
| `place.reported` ist ein Extractor-Delta, gebucht als `place.updated` | `src/v4/world.js:1963–1972`, `known.js:29–46` | D |
| Brett meldet Orte seiner Aufträge | `src/v4/known.js:68–80`, aufgerufen `commands.js:1816` | D |
| `region` nur in „wie Reich“-/Ausschlusslisten; Extractor darf `{new: {kind: 'region'}}` | `world.js:1468, 2849, 2985, 3303`; `movement.js:237`; `guild.js:689`; `context.js:968`; `knowledge.js:517`; `extract.js:40–49` | D |
| Halte- und Unterwegspunkt am Reich (`roadWindow = realmOf(start)`, `usableRoad` verlangt `kind === 'realm'`) | `src/v4/world.js:1183–1187` | S |
| Reiseuntergrenze: 15 Min. bei gleicher Siedlung (auch Wildnis zu Wildnis, `null === null`), sonst 60; 0 bei Ankunft an `approaching` | `src/v4/world.js:2310–2321` | S |
| Reisekappen: 7 Tage (Reise), 12 h (neuer Ort), 2 h (lokal) | `rules.json time`; gesetzt `commands.js:826, 882`; Kappe `world.js:1393–1396` | D |
| Minuten kommen aus dem Extractor-Delta `time {during: travel}` | `src/v4/world.js:1351–1419` | D |
| Ein PULSE-Fenster je Spielernachricht, Chance unabhängig von Strecke | `src/v4/pulse.js:478–483, 685–729` | D |
| Board-Habitat: Name = Ortstext der Ausschreibung, Eltern Reich oder Stadt, `known: 'reported'`, kein `near` | `src/v4/guild.js:1252–1300`, `631–645` | D |
| `knownRoutes` nur innerhalb derselben Siedlung bzw. desselben Dungeons; keine Kanten außerhalb von Dungeons | `src/v4/known_routes.js:7–15`; `dungeon.js:236–238` | D |
| `s.links` sind Wege zwischen Räumen; `passage` nur für Räume | `src/v4/world.js:3266–3269`, `dungeon.js:14–15` | D |
| Einzige Karte: Dungeonkarte aus `roomsOf` + `exitsFrom` | `src/ui/model/dungeon_map.js:16–45`, `ui/view/dungeon_map_svg.js:10–30` | D |
| Neue Sammlung braucht `V4_EVENTS`, Fold-Fall, `emptyDomains`, `STATE_KINDS`, `eventKind`, `stateRegions`, ggf. `DELTA_WRITES` | `domain.js:55–69, 86`; `ownership.js:13–45, 59–114, 156–197, 209–269` | D |

---

## 3. Lorebook, Kontext und Siedlungsleben

| Befund | Stelle | Herkunft |
|---|---|---|
| Lorebook v0.14: 50 Einträge, Position 0, Suchtiefe/Budget/Rekursion global (2 / 1 800 / aus), alle `preventRecursion`; konstant nur #0 und #1 | `lorebook/Avereth_World_Lore_v0.14.json`; `docs/LOREBOOK.md:295–306` | D; Einträge #0, #1, #4, #5, #10, #26–#29, #32–#35, #38, #42–#49 S |
| Reichseinträge auf Startstädte geschlüsselt (#42 `Alderwatch`, #43 `Glassmere`, #44 `Ashbridge`) | Lorebook #42–#44 | S |
| Stadtsaaten #47–#49: „Exact districts, economy, rulers and history are intentionally open“ | Lorebook #47–#49 | S |
| Lore Bridge: Reich, Stadt, aktueller Ort als nur durchsuchter Text bei jeder V4-Generierung | `index.js:220–224`, `context.js:1176–1186`, `index.js:464` | D |
| Engineblock wird nicht durchsucht | `index.js:215–218` | D |
| Planner, Extractor, Board ohne Lorebook-Inhalte | `index.js:277–330`; `catalog.js:108–156`; `guild.js:782+` | D |
| Engine-eigener Abschnitt LORE nur ohne Kartenlorebook | `index.js:226–255`, `host.js:269`, `context.js:1079–1080` | D |
| Presetreihenfolge: Stil → World Info before → Vertrag → … → Chat → Output-Vertrag; Variante „Card before Lore“ tauscht Vertrag und World Info | `presets/Avereth Narrator V4.json`; `tools/st_live/prompt_prefix_smoke.mjs:17–27` | D |
| Stadttext „now and then folk of other peoples“ | `content/rules.json:472` (`crowd.city.day`) | S |
| SETTLEMENT LIFE in jedem C-Zug innerhalb einer Siedlung ohne Kampf, Priorität 1 (verdrängbar) | `src/context.js:963`; `src/v4/settlement.js:183–203` | D |
| Kontextbudget 1 400, Regeln 800, Schätzung Zeichen/4,3; Pflichtabschnitte Priorität 0; eigener Platz für WHERE, Regeln, Umschlag, Korrekturen | `src/context.js:40–41, 1123–1157` | D |
| WHERE/JOURNEY/TRAVEL THIS TURN als eigener Platz | `src/context.js:1320–1348` | D |
| Messwerkzeuge: `tools/lorebook_audit.mjs` + `tools/wi_sim.mjs` (World-Info-Aktivierung offline), `tools/st_live/prompt_prefix_smoke.mjs` + `prefix_tokens.py` (Präfixlänge), Diagnose `narratorContext` je Antwort | `tools/`, `index.js:521, 649–659` | D |
| `lore.json`: 8 Orte (`id, name, kind, realm, source, facts`), 6 Fraktionen, 3 Dungeons mit `living`; `facts` der Orte hat keinen Leser im Code | `content/lore.json` | S (Format), D (Leser) |

---

## 4. Kreaturen, Sapienz und Dungeonslots

| Befund | Stelle | Herkunft |
|---|---|---|
| `sapient = e.kind !== 'creature'` | `src/v4/envelope.js:37` | D (Forschung I S an .277) |
| Kampfschnappschuss `fixed.sapient` true für Personen, false für Kreaturen; nur sapiente suchen Deckung, fliehen bei ≤ 15 % LP | `src/combat.js:48, 88, 930–1000` | D |
| C-Pfad: Kreaturentemperament `null` ⇒ Standard „aggressive“ ⇒ darf angreifen | `envelope.js:38–40, 67`; `policy.js:13` | D |
| Kreatur standardmäßig `side: 'hostile'`; Ausnahme `threat: false` | `combat.js:84, 96–97`; `scene_handles.js:76` | D |
| `negotiators` nur feindliche, sapiente Personen | `src/v4/surrender.js:7–9` | D |
| Kapitulation einer Kreatur nur über erzählte Absicht `intent: surrender` | `world.js:1752–1762`; `combat.js:968, 1141–1146` | D |
| Lernquelle nur PC oder Person; Trainer nur Person | `world.js:1853` (.279: 1907); `growth.js:121` | D |
| Art → Körperplan: Alias-Tabelle, längster Treffer (`kobold` → `goblin`, `troll` → `ogre`) | `src/content.js:77–81, 228–250`; `monsters.json` | D |
| 19 Körperpläne; `skeleton`, `ghoul`, `slime`, `goblin_shaman` ohne Temperament; `spirit` magisch MEDIUM | `content/monsters.json:3–461` | D |
| Kreaturwahrnehmung fest 5 | `src/checks.js:24–29`; `rules.json:516–520` | D |
| Population `{anchor, species, levels}` nur durch das Brett; keine Größe, keine Zugehörigkeit | `guild.js:1265–1285`; `population.js:23–55` | D |
| Brett: 4 Jagden + 1 Räumung bzw. 5 Jagden; nie gegen Personen; Zählung nach Population | `guild.js:716–724, 835, 380–384, 1300–1306, 236–252` | D (Profil S) |
| Slot: ein Anker, eine aus `species` gezogene Art, `count` nur für Diener; Wächter/Boss Anzahl 1 | `src/v4/living.js:137–155` | S |
| Gruppe nur gleicher Art und Anker; Wächter/Boss ohne Gruppe | `world.js:934–939, 1013–1019` | D |
| `role_spans`, `capacity_by_rank` (F 8), `reset_days_by_rank` (F 3) | `content/rules.json living` | S |
| Mossback: Ebene 1 Späher/Krieger je [2,3], Häuptling; Ebene 2 Wachen [2,3], Moss Shaman | `content/lore.json` `dungeons[0]` | S |
| Keine Codebezüge auf Dominion oder Court außer als Reichsorte | Volltextsuche `src/` | D |

---

## 5. Hash-Lesarten (S, Proben P1/P1b)

| Stelle | Lesart | Befund |
|---|---|---|
| `src/util.js:59–67` `hash32` | FNV-1a, 8 Hexziffern | die unteren k Bits hängen nur von den unteren k Bits der Zeichen ab |
| `src/v4/living.js:33–35` `roll`, `pick`, `between` | `parseInt(hash32(key),16) % n` | bei `n = 2` (Anzahl [1,2]) strikte Alternation über Zyklen (24/24) |
| `src/v4/pulse.js:88` `draw` | `% mod` (100) | keine Zweierpotenz; nicht Gegenstand dieser Probe |
| `src/rng.js` `mix32` | murmur3 fmix32 | geeignete Mischung für neue Ziehungen |
