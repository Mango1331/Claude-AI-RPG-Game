# R7 · Offline-Messung der Kampfzüge in archiviertem Spiel (ohne Modellaufrufe)

Stand 16.12.2026. Alle Zahlen aus `/tmp/claude-0/s/848493738830/scratchpad/analysis/measure/results.json` (maschinenlesbar),
erzeugt von den Skripten im selben Ordner. Keine bezahlten Aufrufe, kein Netz, keine Änderung an den Repos.
Kennzeichnung: **[V]** = im Code/den Daten verifiziert, **[I]** = Schluss/Urteil, **[E]** = Schätzung aus aufgezeichneten Zeiten.

---------------------------------------------------------------------------------------------------------------------

## 0. Datenbasis und Methode

### 0.1 Quellen

| Datensatz | Dateien | Build | Planner/Extractor | Telemetrie |
|---|---|---|---|---|
| **IIB_298** (II-B Naturtest, OpenRouter, GLM-5.3-flash via wafer/us, reasoning low) | `testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/{mara,linn,ivo}.gz` | 4.3.0-c.6.6.298 | plan-c1.0-atlas / extract-6.3-atlas | pro Aufruf: role, ms, input/output-Tokens, usd, generation-ID (cached/reasoning-Tokens per `messung/generationen.json` nachgeschlagen) |
| **FIX_270_288** (persönliche Nutzerspiele) | `avereth-engine/tests/v4/fixtures/user20_270, user21_276_full, user22_277, user24_originals, user26_286_originals, user28_287_trade, user29_287, user30_288` | .270 … .288 | plan-c0.x / extract-6.1… | aus den Records: `plan.llm[]`, `extraction.llm[]` (purpose, ms, prompt, completion, cached), `narration.ms` (ohne Tokens), `perf` |

- [V] `pilot.gz` ist ein **identisches Präfix** von `ivo.gz` (12/12 Züge gleich, gleiche Calls/ms) → ausgeschlossen (doppelt gezählt sonst). `technische_vorlaeufe/` (L78, I293) nicht einbezogen.
- [V] Die II-B-Chat-Exporte (`*.chat.json.gz`) und die Rohaufnahmen tragen **keine** Record-Telemetrie: `project()` in `tools/st_live/live/campaign_trace.mjs:45` entfernt alles außer `v,build,input_hash,action_input_hash,text_hash,route,action_error,events` und streicht `ms` aus `cmd.interpreted/extract.applied/extract.failed`. Die Aufrufdaten stehen stattdessen pro Recorder-Schritt in `steps[k].calls[]` (role ∈ player/plan/narrator/extract/forge/party_decision; response: ms, input, output, usd, generation).
- [V] Zuordnung Schritt→Spielereingabe: in allen vier Aufnahmen liegt **jeder bezahlte Aufruf in einem Schritt mit genau einer Eingabe**, keine Neuschreibungen früherer Nachrichten (`measure/steps.mjs`). Summe 254 Aufrufe (KOSTEN.json: 255 inkl. des L78-Planers).
- [V] Fixture-Telemetrie nach `src/v4/runtime.js`: `callMeta()` :157 (purpose, ms, finish, prompt, cached, completion, reasoning), `ask()` :172, `turnPerf()` :894 (engine_ms, folds, fold_ms, wait_ms), Reply-Record `extraction:{status,ms,deltas,raw,llm}` :1544, `narration.ms` = Host-Wandzeit ab Übergabe an ST (`index.js:546` narrationStart, `:684` narrationMs).

### 0.2 Klassifikation der Kampfzüge (`measure/turns.mjs`)

Zustand vor jeder Nachricht per inkrementellem `foldChat(chat, i+1, {state,index})` (`src/host.js:180`, Fortsetzungsform). Pro aktiver Spielernachricht mit Record:
- `mid`: `mode==='combat'` vorher, kein `encounter.ended` in User- oder Reply-Events
- `end`: `mode==='combat'` vorher, `encounter.ended` im Zug
- `start`: vorher nicht combat, `encounter.started` in den User-Events (Engine startet den Kampf)
- `start_end`: wie start, aber im selben Zug beendet (Ein-Zug-Kampf)
- `start_by_reply`: `encounter.started` erst in den **Reply**-Events (X meldet Angriffsbereitschaft → `combat.pending` → Engine startet)
- Eingabeart: `hud_generated` (action_input.generated, Engine-Formulierung), `hud_label` (Text = Label), `hud_custom` (HUD-Aktion **mit selbst geschriebenem Text**), `free`, `hash`.
- Party: Kombattanten mit `side==='ally'` außer pc oder `enc.helpers` (`src/combat.js:177 initEncounter`).
- Gegnerklasse: `sapient` (model character / fixed.sapient), `humanoid` (Anker mit `humanoid` in `content/monsters.json loot.anchors`: goblin, goblin_shaman, ogre), sonst `beast`; Rang aus `fixed.type` (normal/elite/boss).

### 0.3 X-Kontrafaktum (`turns.mjs xCounterfactual`)

Für jede Antwort mit angewandter Extraktion: Chatpräfix kopieren, Reply-Record entfernen, `processReplyAny` + `runExtraction` (`src/v4/runtime.js:1172/:1339`) zweimal offline abspielen:
1. mit der **aufgezeichneten** X-Antwort (II-B: `calls[].response.text`; Fixtures: `extraction.raw` über `tools/extract_adapter.mjs toJsonLines`) → Reproduktionsprüfung gegen die gebuchten Events (Telemetrie `extract.*` ignoriert, `delta.rejected` nach type/rule/reason verglichen);
2. mit der expliziten Leerzeile `{"type":"nothing"}` → was die Engine **ohne X** bucht (bei fälligen Schrittzeilen läuft der Fehlerpfad `failedExtraction` = `replyWorld` ohne Zeile, :1446).
Differenz (Multimenge, exakte Payload) = **Beitrag von X**. `readGuildOnArrival:true` wie die Bühne (`index.js:374`).
- [V] Abspielen mit **Produktcode .298** (`git archive 8ba56b4e` nach `analysis/p298/`, Repo unverändert; Leser `campaign_trace.read/project` aus A0 .302, weil das Aufnahmeformat `avereth-stage-2` nur dort gelesen wird). Mit .302 waren 0/6 bzw. 3/6 Mara/Pilot-Replies reproduzierbar (Drift „Erinnerungsfilter für Wegbefehle“, Brett bei Ankunft), mit .298 **alle**.
- Reproduktion: IIB **106/106** Replies (18/18 Kampf). FIX 189/319 gesamt, **67/77 Kampf** (ältere Builds; Abweichungen meist nur Reihenfolge/seq von `delta.rejected`, einzelne `memory.recorded`/`object.marked`). Für nicht reproduzierte Züge gilt die Differenz des .298-Replays (markiert in `results.json turnList[].reproduced`).

### 0.4 Klassen für X-Beiträge (regelbasiert, `aggregate.mjs classifyAdded`) [I]

- **a_derivable**: `combat.intent`, `quest.ready` (Bereitschaft entscheidet die Engine: `guild.js:853` dungeon_clear, `:859` engine_count, Vertrag v2 `goalState`; X liefert nur die Notiz — Ausnahme: Vertrag v1 mit Party, dort vestet `quest.ready` `quest.earned`, `world.js:3713ff.`), `dungeon.booked`, `resource.changed`.
- **b_embellish**: `fact.asserted` (Bewaffnung, Wunden, Haltung), `time.advanced` aus Erzählung, `scene.position/awareness/tactical` und `entity.updated` von Nicht-Kombattanten.
- **c_***: `entity.created`(+zugehörige scene.entered/entity.updated) / `object.created|moved|marked` = *c_new_entity_object*; `thread.set` = *c_hook*; `quest.detailed` = *c_quest_info*; `memory.recorded`/`knowledge.gained` = *c_social_memory*; `combat.pending/encounter.started` = *c_fight_trigger*.
- Grenzfälle bewusst so entschieden: `fact.asserted` über Begleiter („torn shin… needs binding“) als b, obwohl später gesprächsrelevant; `memory.recorded` als c, obwohl „wer hat was gesehen“ aus Engine-Ereignissen ableitbar wäre (die Haltung/das Zitat nicht).

---------------------------------------------------------------------------------------------------------------------

## 1. Kampfzüge im Archiv [V]

| | IIB_298 (mara, linn, ivo) | FIX_270_288 (8 Sitzungen) |
|---|---|---|
| Spielereingaben gesamt | 146 | 389 |
| Kampfbezogene Züge | **18** (12,3 %) | **77** (19,8 %) |
| Kämpfe | 10 | 40 |
| start / mid / end / start_end / start_by_reply | 4 / 3 / 5 / 5 / 1 | 22 / 14 / 23 / 17 / 1 |
| Kampflänge (Züge) | 1:5, 2:3, 3:2 | 1:17, 2:14, 3:7, 4:1, 6:1 |
| Eingabeart | hud_generated 17, free 1 | hud_label 47, hud_generated 17, **hud_custom 12**, free 1 |
| HUD-Art | attack 14, flee 2, skill 1 | attack 58, phase 16, move 1, flee 1 |
| Solo / Party | 17 / 1 | 64 / 13 |
| Gegner | beast 10, humanoid 8 (Grain Imps, Goblin-Anker) | beast 50, humanoid 27 (Goblins, Palisade Chief) |
| Rang | normal 17, elite 1 | normal 58, elite 13, boss 6 |
| Verhandlung/Kapitulation | 0 | 0 |

- Ausgänge (alle `encounter.ended`, mara+linn+ivo+FIX): 48 Siege/„resolved“, **1 PC-Tod** (Mara, Fluchtversuch, `pc_dead:true`), **1 PC-Flucht** (u29 #25). Keine Kapitulation, Gefangennahme, Verhandlung (`combat.negotiation` nie) — **Datenlücke für B-Auslöser**.
- Kein einziger `sapient` (Charakterbogen-)Gegner; alle Gegner `kind:'creature'`. „Sprechende“ Gegner nur narrativ: Palisade Chief (u29 #125–#135) — der Spieler spricht ihn an, der Erzähler lässt ihn eine **Parley** anbieten (X: `thread.set` „The Palisade Chief offers Alaric a parley … resolved: No more talking“, u29 #131).
- **hud_custom (12 Züge, nur FIX, nur `hud_roleplay`)**: Text wird nur erzählt, **kein Planner** (keine plan-Calls). 7/12 sind Befehle an Begleiter/Helfer: „Focus Goblin B *i say to Doll*“ (u22 #27, Aktion war Angriff auf Goblin A), „keep your distance for now. ill tell you when to move in.“ (u22 #43), „ill ambush them you pick up whats left“ (u22 #35), „Ich erledige sie von hinten wenn du sie von mir weghältst“ (u22 #25), „Help me we can kill it together“ (u29 #29), „then lets go“/„she sees us…“ (u21 #31/#37); 4/12 Gerede mit dem Boss (u29 #125/#129/#131/#135). [I] Das ist genau die Situation „Begleiter-/Gegnerrede“ in Variante B; heute wird sie mechanisch **nicht** gelesen (X hat keine Zeilenart für Party-Befehle; die u22-#27-X-Antwort enthielt nur Positionen, beide verworfen).
- II-B-Stub-Spieler schrieb im Kampf nie eigenen Text → II-B unterschätzt den narrativen Bedarf.

## 2. Modellaufrufe pro Kampfzug

### 2.1 Aufrufe nach Zweck (Kampfzüge)

**IIB_298** (Tokens/Kosten vom Anbieter):

| Zweck | Calls | ms median / p90 / Summe | Prompt-Tok median | Completion median | cached Σ | USD Σ |
|---|---|---|---|---|---|---|
| narrator | 18 | 4 683 / 11 629 / 120 207 | 12 955 | 411 | 97 984 | 0,01120 |
| extractor | 18 | 2 332 / 5 127 / 71 447 | 11 621 | 127 | 151 424 | 0,00928 |
| planner | 1 (Freitext #49) | 1 699 | 14 932 | 148 | 13 120 | 0,00064 |
| forge / party_decision / negotiation / repairs | 0 | – | – | – | – | – |

**FIX_270_288** (Narrator ohne Tokens; u28 ohne narration.ms):

| Zweck | Calls | ms median / p90 / Summe | Prompt median | Completion median |
|---|---|---|---|---|
| narrator | 65 timed (+12 u28 ohne ms) | 24 364 / 58 309 / 2 124 875 | – | – |
| extractor | 77 | 12 869 / 30 884 / 1 177 383 | 11 912 | 167 |
| planner | 1 (Freitext u28 #45) | 5 229 | 14 865 | 49 |
| forge | 1 (Kampfende u29 #33, Skill-Benennung) | 12 317 | 369 | 58 |
| party_decision / negotiation / repairs | 0 | | | |

- [V] HUD-Kampfzüge laufen ohne Planner (`runtime.js` Zweig `actionInput?.mode==='hud_roleplay'` → `executeMappedTurn`); alle 93 HUD-Kampfzüge haben exakt N+X (Median 2 Calls/Zug, max 3).
- Nach Kategorie (IIB, N|X median ms): start 5 573|1 765, mid 4 820|1 041, end 6 915|3 792 (p90 X 20 972, ein Ausreißer 30 563), start_end 4 134|2 614. FIX: start 24 276|13 085, mid 20 931|11 507, end 29 410|11 172, start_end 26 469|14 256.
- Modellzeit pro Kampfzug: IIB median **7,7 s** (p90 18,3 s), FIX median **37,9 s** (p90 74,4 s). Story-Züge mit Calls: IIB 10,5 s, FIX 47,3 s.
- Engine-Eigenzeit eines Kampfzugs (FIX `perf.engine_ms`): median **21 ms** (p90 34), fold 3 ms → [I] ohne Modell wäre die Runde durch UI/Animation bestimmt, nicht durch die Engine.
- II-B Wandzeit pro Kampfschritt (Recorder; enthält Stub-Entscheidung, Browser, ST): median 27,4 s, davon Modell 7,7 s, nicht-Modell-nicht-Spieler 10,8 s (Runner-/Bühnenanteil, nicht sauber dem Produkt zuzuordnen).

### 2.2 Anteil Kampf an der Sitzung

| | Züge | Modellzeit | Tokens | USD |
|---|---|---|---|---|
| IIB_298 | 12,3 % | **13,3 %** (193 s von 1 454 s) | 13,7 % (473 k von 3,45 M) | 13,5 % (0,0211 von 0,1570) |
| FIX_270_288 | 19,8 % | **19,2 %** (3 320 s von 17 292 s) | 17,2 % (nur X+P) | – |

Pro Quelle (Modellzeit-Anteil Kampf): mara 48,8 % (Tod im ersten Kampf), linn 6,6 %, ivo 11,2 %; u20 21 %, u21 21 %, u22 26 %, u24 7,5 %, u26 11 %, u28 8,7 % (ohne N-Zeiten), u29 25 %, u30 18 %.
- Pro Kampf heute: median 3 Calls (p90 6, max 12); Modellzeit median 16,4 s (IIB) bzw. 69,8 s (FIX), max 352 s.
- Cache: IIB X-Prompts im Kampf zu 72 % gecacht, N zu 42 %.

## 3. Extraktor-Ausbeute im Kampf

### 3.1 Übersicht [V für Zählung, I für Klassen]

| | IIB Kampf | IIB Story | FIX Kampf | FIX Story |
|---|---|---|---|---|
| Replies mit X | 18 | 88 | 77 | 242 |
| **ohne einen akzeptierten Beitrag** | **11 (61 %)** | 9 (10 %) | **38 (49 %)** | 30 (12 %) |
| ohne Beitrag und ohne Verwerfung | 8 | 9 | 20 | 22 |
| mit ≥1 c-Beitrag | 4 (davon 1 start_by_reply) | 74 (84 %) | 24 (31 %) | 183 (76 %) |
| verworfene Deltas | 10 | 58 | 67 | 132 |

Akzeptierte Beiträge im Kampf nach Klasse: IIB a 2, b 6, c 19 (davon 13 allein im start_by_reply #49); FIX a 16, b 25, c 59.
Nach Kategorie (FIX; Züge mit X / ohne Beitrag / mit c): start 22/13/2, **mid 14/9/3**, end 23/10/9, start_end 17/6/9. IIB: start 4/2/0, **mid 3/3/0**, end 5/4/1, start_end 5/2/2.

**Mitte-Kampf-HUD-Züge** (die eigentlichen Runden): IIB 3/3 X-Antwort wörtlich `{"type":"nothing"}` (Completion median 36 Tokens bei 11,6 k Prompt). FIX 14: 9 ohne Beitrag; Beiträge: `combat.intent` (u29 #111, a), `scene.position` Helfer woodcutter MEDIUM (u29 #23, b), `memory.recorded` „woodcutter … settled into something like respect“ (u29 #31, c-sozial; in demselben Reply wurde ein **verfrühtes** `quest.ready` „boar is dead“ verworfen: Engine zählt 0/1), `thread.set` Hornsignal aus der Tiefe (u29 #99, c-hook), `thread.set` Parley des Palisade Chief + `fact.asserted` „takes_up_spear“ (u29 #131, Spielertext!).

### 3.2 Verworfene Deltas im Kampf

- [V] Dominiert von Kampfpositionen: `position`/`world_rule` „positions of combatants are engine-owned during ACTIVE combat“ (`src/delta.js:523`): IIB 7/10, FIX 41/67. Weitere: `quest_count`/`quest_goal` (X meldet Erledigung, Engine zählt weniger: 6), `time_authority` (4), `dungeon_way` (4), `regard_*` (4), `thread_change` (3), Kombattantenzustand/Engine-Fakt (`delta.js:581` u. a.: 3), `engine_owned_combat` (Erinnerung an Tote, die die Engine nicht gebucht hat: 2), `creature.new` während des Kampfes (`delta.js:419`: 2), `npc_presence` 1, `plan_evidence` 1.
- [I] X verbraucht im Kampf Output auf Dinge, die der Prompt ausdrücklich der Engine zuschreibt (`runtime.js:1259` „COMBAT — the engine resolved this round … report only what else the reply established.“ + Chronikzeile :1285).
- [I] Die Verwerfungen zeigen umgekehrt, dass **N im Kampf Mechanik erzählt, die nicht gebucht ist** (Tod vor dem Tod, Quest erledigt, Zeitsprünge, neue Kreaturen) — Risiko der heutigen Kopplung, nicht nur Kosten.

### 3.3 Was die Engine ohnehin bucht [V] (`engineside.json`)

Bei Kampfende auf der **Spielernachricht** (vor N): `entity.status`, `fact.asserted`/`knowledge.gained` (Niederlage), `xp.changed`, `level.up`, `skill.progress`, `growth.noted`, `career.recorded`, `encounter.ended`, `memory.recorded` (Kampfgedächtnis), `object.created`/`object.added` (Beute), `coin.changed`, `dungeon.cleared`, `quest.party_work`, `stat.assigned`. Reply-seitig ohne X nur `object.marked` (Beute-Markierung, Engine-Standard). Mitte-Kampf: `encounter.updated`, `resource.changed`, `entity.status`, `knowledge.gained`. → Sichtbarkeit des Kampfes für die Welt (Tote, Verletzungen, Ressourcen, Beute, Gold, XP, Dungeon-Fortschritt, Erinnerung) ist **bereits engine-eigen**; `quest.ready` von X ist für dungeon_clear/engine_count redundant (`guild.js:853/859`, `dungeon.cleared` liegt vor).

### 3.4 Belege je Klasse (Payload-Ausschnitte)

- a: `combat.intent {"who":"mon.creaturegrainimpsign","intent":"attack"}` (ivo #43); `quest.ready {"id":"quest.clear_old_crown_catacombs_level_1_2","note":"Level 1 … stands clear; the Gallery Warden is destroyed"}` (u30 #95; gleichzeitig `dungeon.cleared` engine-seitig).
- b: `fact.asserted s=mon…e1_1 p=armed o=knife` (u22 #25); `fact.asserted s=mon.ditch_serpent_1 p=venom` (u26 #19); `fact.asserted s=npc.woodcutter_oak p=wounded o="torn shin … needs binding at camp"` (u29 #33); `time.advanced 5 "narration"` (u21 #25); `scene.position mon.crslate_crow_pair_2 LONG` + awareness unaware (linn #21: zweite Krähe, Kampf nicht beteiligt).
- c_new_entity_object: `object.created "rusted old sword"` von einem Skelett (u20 #19); `object.created "goblin horn"` (u29 #97); `object.created "longsword left against the dais"` (u30 #95); `object.moved ring_of_keys` (u30 #89); `entity.created npc.perhollowbrook_searcher` (u30 #127, neue Person kommt rufend); `entity.created 3× goblin survivors fled` (u30 #145, Population!); `entity.created 2× goblin young backroom` (u29 #135).
- c_hook: `thread.set "A low horn note answers from deeper down the slope"` (u29 #97), `"The dry scraping begins again … toward part 2 of level 1"` (ivo #95), `"Drag marks … the ditch serpents live here in numbers"` (u26 #21).
- c_quest_info: `quest.detailed "The woodcutter says the old boar … will follow a fleeing man all day"` (u29 #25, Flucht), `"Dole offers the choice of going at the next stretch quiet and slow"` (u22 #29).
- c_social_memory: `memory.recorded "Lisbet watched the Flame Lance drop the Gallery Warden in one cast and visibly recalculated her view of him"` (ivo #157, Party-Kampf); `"Dole saw {pc}'s widening ring of arcane force fell two goblins"` (u22 #35); `"{pc} stood over the dying Palisade Chief and said 'It was a good fight'"` (u29 #135).
- c_fight_trigger: ivo #49 / u29 #21 (start_by_reply): `combat.pending` → `encounter.started` (Hinterhalt aus der Erzählung, u29 mit `resource.changed pc hp 65`).

### 3.5 Was ginge verloren, wenn N+X im Mitte-Kampf-HUD-Zug entfielen [I]

IIB: nichts (3/3 „nothing“). FIX: in 14 Runden 6 Beiträge, davon 1 a, 2 b, 3 c — alle drei c-Beiträge in **einer** Sitzung (u29) und zwei davon an Spielertext bzw. Begleiter gebunden (Parley-Rede #131, Begleiter-Respekt #31). Die einzige „Welt“-Information ohne Spielerimpuls: Hornsignal (#99). → Mitte-Kampf-HUD-Runden ohne Spielertext liefern praktisch nur Prosa.

## 4. Narratorlänge [V]

| | IIB Kampf | IIB Story | FIX Kampf | FIX Story |
|---|---|---|---|---|
| Wörter median / p90 | **274** / 320 | 320 / 409 | **243** / 316 | 264 / 334 |
| Zeichen median / p90 | 1 465 / 1 744 | 1 716 / 2 207 | 1 326 / 1 733 | 1 438 / 1 814 |
| Completion-Tokens N median (IIB) | 411 | 470 | – | – |

Nach Kategorie (Wörter median): IIB start 287, mid 257, end 242, start_end 310; FIX start 238, mid 219, end 266, start_end 243. Kampfprosa ist nur ~10–15 % kürzer als Story-Prosa; eine Runde kostet fast eine volle Story-Erzählung.

## 5. Kontrafaktische Varianten [E]

Regeln (`aggregate.mjs variant`): nur Aufrufe der Kampfzüge; Zeiten/Tokens wie aufgezeichnet; kein neuer Aufruf modelliert.
- **C** heute.
- **A1**: keine N/X auf start/mid; am Ende die aufgezeichnete End-N (als Stellvertreter einer Zusammenfassung), kein X; Freitext-Planner im Kampf entfällt; start_by_reply (Story-Zug) bleibt; forge/party bleiben.
- **A2**: wie A1, plus X am Kampfende.
- **B1** (lean): N/X nur bei start, end, start_end, start_by_reply, Freitext, hud_custom, flee, Verhandlung, elite/boss beteiligt.
- **B2** (broad): B1 + jeder Party-Zug + jeder Zug gegen humanoide Gegner.
- **B3** (lean, nur Ende): wie B1, aber reiner Kampfstart und elite/boss allein lösen nicht aus.

| Variante | IIB Calls | IIB Modellzeit | gespart (Kampf / Sitzung) | IIB Tokens gespart | USD gespart | FIX Calls | FIX Zeit gespart (Kampf / Sitzung) |
|---|---|---|---|---|---|---|---|
| C | 37 | 193 s | – | – | – | 144 | – |
| A1 | 13 | 86 s | 55 % / **7,4 %** | 294 k | 0,0130 | 36 | 62 % / **11,9 %** |
| A2 | 23 | 141 s | 27 % / 3,6 % | 174 k | 0,0078 | 76 | 44 % / 8,4 % |
| B1 | 33 | 184 s | 5 % / 0,6 % | 51 k | 0,0022 | 130 | 9 % / 1,7 % |
| B2 | 35 | 190 s | 2 % / 0,3 % | 26 k | 0,0011 | 140 | 3 % / 0,5 % |
| B3 | 25 | 150 s | 22 % / 3,0 % | 150 k | 0,0067 | 92 | 31 % / 5,9 % |

- Auslöser B1 (FIX): nur **7/77** Kampfzüge ohne Auslöser; B3: 28/77. In IIB B1 2/18, B3 6/18.
- [I] Grund: Kämpfe sind im Archiv **sehr kurz** (Median 2 Züge; 43 % Ein-Zug-Kämpfe in FIX, 50 % in IIB), also sind fast alle Kampfzüge Start- oder Endzüge. Variante B spart beim heutigen Balancing kaum; der Hebel entsteht erst mit längeren/abwechslungsreicheren Kämpfen.
- Projektion (nicht gemessen; Mediane): Kampf mit k HUD-Runden: C = 2k Calls, k·(N+X) = k·7,0 s (IIB) bzw. k·37,2 s (FIX); A1 = 1 Call (4,7 s / 24,4 s); A2 = 2 Calls; B (Start+Ende) = 4 Calls. Bei k = 5: C 35 s / 186 s vs. B 14 s / 74 s vs. A2 7 s / 37 s.
- Verloren in A (start/mid ohne N/X; `results.json lostInA_midStart`): IIB 2 Beiträge (1 a, 1 b). FIX 14 Züge mit Beiträgen, davon c: rostiges Schwert (u20 #19), Hornsignal + Horn (u29 #97/#99), Begleiter-Respekt (u29 #31), Parley-Thread (u29 #131). B3 verliert davon 10 Züge (FIX), c nur u20 #19, u29 #31/#97/#99.
- Vorbehalt A: eine **Zusammenfassungs-N** über mehrere Runden braucht wahrscheinlich einen größeren Engine-Block als die aufgezeichnete End-N (nicht modelliert); A verliert die Spielertext-Reaktion (12/77 FIX-Züge mit eigenem Text).

## 6. Beobachtungen und Schlüsse [I]

1. Kampf ist heute ein **kleiner** Teil der Modellzeit (13–19 %), aber jede Runde kostet N+X wie ein Story-Zug: IIB 7,7 s, FIX 37,9 s Modellzeit gegen 21 ms Engine. Für Flüssigkeit zählt die Latenz pro Runde, nicht die Sitzungssumme.
2. X ist im Kampf zu 49–61 % ertraglos (Story 10–12 %), in Mitte-Kampf-HUD-Runden ohne Spielertext praktisch immer; der Großteil der Verwerfungen sind vom Prompt bereits verbotene Positionen.
3. Was die Welt aus dem Kampf braucht (Tod, Beute, XP, Gold, Dungeon-Fortschritt, Kampfgedächtnis), bucht die Engine schon auf der Spielernachricht. X-Beiträge mit Weltwert konzentrieren sich auf Kampfende/Ein-Zug-Kämpfe (neue Objekte, Überlebende/Population, Zeugen-Erinnerungen, Hooks) und auf Züge mit Spielertext.
4. Spielertext im Kampf (16 % der FIX-Kampfzüge) ist überwiegend **Befehl an Begleiter** oder **Rede mit dem Gegner**; im `hud_roleplay`-Modus erreicht er die Mechanik nicht. Ein generischer B-Auslöser „Text außerhalb der HUD-Auswahl“ deckt alle beobachteten narrativen Situationen ab, ohne Wortlisten.
5. Erzähler erfindet im Kampf Mechanik (Quest erledigt, Tote, Zeitsprünge, neue Kreaturen): 17 solcher Verwerfungen in 15 von 95 Kampfreplies (quest.ready 6, time 4, Erinnerung an ungebuchte Tote 2, creature.new 2, Kombattanten-/Engine-Fakt 3) — ein Argument, Rundenergebnisse nicht erzählen zu lassen, sondern zu zeigen.

## 7. Datenlücken

- Kleine Stichprobe: 95 Kampfzüge / 50 Kämpfe, davon nur 17 Mitte-Runden. Ein Spieler (FIX) + ein Stub (IIB).
- Keine Verhandlung, Kapitulation, Gefangennahme, Verstärkung, kein sapienter Gegner, nur 14 Party-Kampfzüge → B-Auslöser dafür offline nicht messbar.
- FIX: Narrator ohne Tokens/Kosten; u28 ohne narration.ms (12 Kampf-N fehlen); FIX-Modell/Anbieter unbekannt (Zeiten ~5× II-B), Fixture-X-Antworten über Adapter (alte Formate) und .298-Replay (67/77 reproduziert).
- II-B Wandzeiten enthalten Runner-/Playwright-Anteile; Swipes/Regenerationen sind in Fixtures nur als aktive Antwort sichtbar (verworfene Generationen nicht gezählt).
- Kostenangaben nur für II-B (GLM-5.3-flash, sehr billig; Anteile sind übertragbarer als Beträge).

## 8. Skripte (alle in `/tmp/claude-0/s/848493738830/scratchpad/analysis/measure/`)

- `lib.mjs` (Quellen, Laden, Call-Sammler; `ENGINE=` wählt den Produktcode), `lib-stats.mjs`
- `steps.mjs` (Prüfung Schritt→Eingabe), `rawroles.mjs`, `peek*.mjs`, `foes.mjs`, `ai.mjs`, `xshow.mjs` (X-Antworten/Diffs je Kategorie), `list.mjs` (Zugliste)
- `turns.mjs` → `turns.<quelle>.json` (Zugtabelle inkl. Kontrafaktum); aufrufen mit `ENGINE=/tmp/claude-0/s/848493738830/scratchpad/analysis/p298/avereth-engine node turns.mjs <quelle>`
- `aggregate.mjs` → `results.json` (+ `aggregate.out.txt`); `engineside.mjs` → `engineside.json`; `perf.mjs` → `perf.json`; `ended.mjs` (Kampfausgänge)
- `e298/`, `e302/`: Fixture-Läufe mit beiden Codeständen (Reproduktionsvergleich).
