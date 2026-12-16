# R3 – Extraction (X) and world memory around combat

Code base: A0 `/home/user/a0/avereth-engine` @ 8a79798b (.302), read-only. All line numbers refer to that tree.
Own offline tools (no model calls) in `/tmp/claude-0/s/848493738830/scratchpad/analysis/tools/`:
`xcombat.mjs` (replay of every combat reply with an EMPTY answer vs. the RECORDED answer through A0 `replyTurnV4`),
`intents.mjs` (intent/hostile/attitude lines across all 97 fixtures), `xms.mjs` (X latency/tokens), `peek.mjs`, `label.mjs`.
Sample output: `tools/xcombat_samples.json`.

Legend: **[V]** verified in code or by replay; **[I]** inference / design judgement.

---

## 1. How X is wired for a combat reply

* `processReplyAny` (src/v4/runtime.js:1172) marks every non-empty V4 reply `extraction.status = 'pending'`
  (1228-1233). The only skip is an empty reply (1221-1226: status `skipped`, **no events at all**). [V]
* `extractionRequest` (runtime.js:1237):
  * special narrow mode already exists: open surrender offer → `negotiationExtraction` (1243-1246, src/v4/surrender.js:209). [V]
  * for `o.kind === 'combat'` the PLAYER ACTIONS text is the fixed line
    `'COMBAT — the engine resolved this round (attacks, damage, movement); report only what else the reply established.'` (1257-1260). [V]
  * adds `chronicleLine(combatChronicle(...))` (1285) and `ENGINE GRANTED THIS TURN …` (loot ids, 1287-1288). [V]
  * combat turns carry no `expected_keys` → no answer lines owed. [V]
  * the full contract is sent anyway: ~38 KB system prompt (content/deltas.json: 30 rules, 30 line types),
    catalog with market/contracts/threads/objects, and `QUEST OUTCOME CHECK` (src/v4/extract.js:213). [V]
* `runExtraction` (runtime.js:1339) → one call, one emergency retry (EMERGENCY_TYPES, extract.js:44) → `applyExtraction`
  (1489) → `replyWorld` (1428) → `replyTurnV4` (src/v4/turn.js:172) → `applyWorld` (src/v4/world.js:424). [V]
* Important for any "skip": `failedExtraction` (runtime.js:1451) and a clean `{"type":"nothing"}` report both run
  `replyWorld` with `{expected:{},deltas:[]}` = **the engine-only reply application** (slip marks, perception, episode,
  commit of a pending fight, PULSE outcome, turn end). `readableAnswer` accepts `p.nothing===true` (1313-1317). So a
  no-model "engine-only apply" path exists in substance already. [V]

### Measured cost (fixtures user20–user30, older builds, deduped) [V, own xms.mjs]
| reply kind | n | X ms median | prompt tok median | completion tok median | lines median |
|---|---|---|---|---|---|
| combat mid-fight | 36 | 12 877 | 11 406 | 177 | 2 |
| combat final round | 40 | 12 869 | 12 438 | 162 | 1 |
| all other replies | 243 | 19 255 | 12 343 | 282 | 3 |

(consistent with D-05 / C2-F2: X median 12.9 s in combat; latency follows completion length, not prompt.)

---

## 2. What X emits after combat replies – offline replay at A0 rules

Method (xcombat.mjs): for each narrated reply after a user turn whose record holds `encounter.*` / combat outcome,
fold the chat up to the reply (`foldChat`), run A0 `replyTurnV4` twice: (a) empty answer, (b) the recorded
`extraction.raw`. (b) − (a) by event type = what X contributes under .302 rules. 0 replay errors.

### Mid-fight replies (35 HUD + 1 free text)
* **21/35 HUD replies (60 %) contribute nothing** at A0 (xContribTurns 14/35); the free-text one too.
* Lines written: position 42 (**39 rejected** `world_rule`: combatant positions are engine-owned, src/delta.js:523),
  fact 9, intent 5, hostile 4, thread 3, object 2, creature 2 (both rejected: new creature during the fight), aware 1,
  quest.ready 1 (rejected quest_count), memory 1, passage 1 (rejected).
* Accepted contribution: fact.asserted 7, combat.intent 5, thread.set 3, object.created 2, scene.position 2
  (non-combatants), scene.awareness 1, memory.recorded 1. Rejected: 48 lines.
* Engine-only apply mid-fight produced **0 events** (nothing is lost by not running applyWorld mid-fight except X lines).

### Final-round replies (40, the user turn held `encounter.ended`)
* **16/40 contribute nothing**.
* Accepted contribution: entity.updated 17 + entity.created 6 + scene.entered 4 (= 3 new creature/person groups),
  fact.asserted 10, quest.ready 9, thread.set 7, memory.recorded 7, quest.detailed 3, object.created 2, object.moved 1,
  time.advanced 1 (+dungeon.booked 1), scene.position 1, scene.tactical 1, knowledge.gained 1.
* Rejected 18: time_authority 4, quest_count 4, dungeon_way 2, engine_owned_combat (memory of unbooked deaths) 2,
  thread_change 2, engine_owned_fact 1, regard 2, plan_evidence 1.
* **Engine-only apply at fight end produced `object.marked` 14** – the contract-slip READY seal from `slipMarks`
  (src/v4/guild.js:806, called at world.js:3376). D-05 counted these 15 `object.marked` (and the 14 `entity.updated`) as X
  yield; in fact `object.marked` is the engine's, booked during the reply application, and `entity.updated` is the
  engine's take-over bookkeeping (habitat/life_stage/group/threat/profile) of NEW creatures that X reported. [V]

### Across all 97 fixtures (intents.mjs, 136 deduped combat replies) [V]
intent lines: flee 2, attack 4, hold 1; hostile 5; attitude 0; surrender records 0; negotiation 0.

### Classification of each contribution type
| X output in combat | Source / derivable? | Notes |
|---|---|---|
| `scene.position` for combatants | engine-owned, **always rejected** (delta.js:523) | pure waste of output tokens |
| `scene.position`/`scene.awareness` for non-combatants | narrative, new | rare (3) |
| `fact.asserted` about foes (armed, condition, venom, behaviour) | mostly embellishment; `armed` largely derivable from engine gear (engine.js:673 `creatureGear`); FIGHT_MOMENT predicates are fight-scoped and die with the fight (world.js:77, 2483; knowledge.js:115-117) | low long-term value; facts on dead foes |
| `fact.asserted` about allies/NPCs (Oak wounded, Tam bitten, Doran burned) | narrative embellishment; engine knows HP only for sheet-bearers | medium value (continuity of wounds) |
| `fact.asserted` about place state ("crystal hum faded", "attendants vanished") | narrative, new | aftermath colour |
| `combat.intent` attack | ~redundant: on planner path an NPC in reach attacks anyway (combat.js:1145-1153) | 4 of 7 intents |
| `combat.intent` flee / surrender / hold / parley / take_cover | **mechanically decisive and only from X**: combat.js:1146-1148 "flight and surrender come from the story's intent, never from a label"; consumed at 1136-1144 | flee 2, hold 1 in 136 replies |
| `hostile` (bystander joins) / `attitude` (helper ally/stand_down/turned → `helper.agreement`, world.js:2538-2562) | narrative decision, only via X; engine executes (engine.js:780-792) | rare (5 hostile, 0 attitude) |
| `entity.created`/`scene.entered` (+ take-over `entity.updated`) | **genuinely new**: fleeing survivors invented by narrator (user30 #146: 3 goblins), goblin children behind a flap (user29 #136), arriving farmer/person | creature lines mid-fight are rejected; at fight end accepted |
| `thread.set` | **genuinely new hooks**: horn answering from deeper tunnels, drag marks, "a fourth goblin not seen", **"The Palisade Chief offers Alaric a parley"** (user29 #132, mid-fight: a narrator-initiated parley that became only a thread) | 3 mid, 7 end |
| `memory.recorded` (kind `narrated`) | mixed: ~half derivable ("Palisade Chief went down to Alaric's bolt", "Dole saw the ring of force fell two goblins"), the rest carry player speech / NPC emotion / regard ("Alaric said 'It was a good fight' with respect", "recalculating the stranger…", "Awed that the young Guild man felled the boar he feared for thirty years") | 1 mid, 7 end; death-count memories are stripped/rejected by combat_truth |
| `quest.ready` | **mechanically redundant for v2/clear/target/hunt contracts** (see §4) | 9 end, mostly reminders |
| `quest.detailed` | narrative note | 3 |
| `object.created` | new objects not from engine loot ("small stoppered vials" lying here) | 2+2 |
| `time.advanced` | fights book no time; X time lines at fight end mostly rejected (time_authority 4/5) | see §3 |

---

## 3. World consequences the ENGINE already books without X [V]

All on the **user (combat) record**, i.e. before the narrator runs; swipe-safe:

| consequence | where |
|---|---|
| per-round PC resources (hp/mp/sta), companions' resources, ammo used, thrown item used up | engine.js:1086-1096, combatTurn `usedUp` 873-874 (`resource.changed`, `item.changed`/`object.consumed`) |
| death: `entity.status dead`, **hard fact** `f.<id>.status.t<turn>` (importance 0.9, source engine/encounter), `knowledge.gained` for each aware perceiver, `party_resolution`, party `recordWork` for hunts | engine.js:1097-1111 |
| encounter end: XP shares (`awardXp`), skill progress, learning progress, trial/development evidence, feats (`career.recorded`), `encounter.ended` summary {defeated, escaped, xp_awarded, pp, lp, …} | combat.js:1966-2013 |
| survivors: hp written back to sheet/profile; fled → `scene.left` + `entity.updated {fled, left:{at,minute}}` (meetable again; counts for `killed_or_fled` hunts); surrendered → `surrendered_to:'pc'`; companions left/wait `party.member` | engine.js:1113-1154 |
| `wary` on every surviving combatant and watcher (no ambush soon after) | engine.js:1155-1161 |
| **fight memory** `memory.recorded {id:'m.<enc.id>', kind:'combat', importance:7, who, witnesses, seen, fight: fightRecord}` | engine.js:1171, 1211-1255 |
| loot: `object.created`/`item.changed`/`coin.changed`/`entity.updated looted`, special rewards, return stones | src/v4/loot.js:69 (`lootEvents`), engine.js:1173-1180 |
| hunt credit: `defeatTally` reads engine death facts, excludes narration-sourced deaths | guild.js:263-299 (267-268) |
| quest objectives: TARGET latch, window/impossible events | engine.js:951-962 (`combatObjectives`), called from `playerTurn` 152-156 |
| Living Dungeon level cleared (+credit, vestQuest) | living.js:1050-1080 (`dungeon.cleared` 1076) via `syncEvents` in `playerTurn` (engine.js:154) |
| contract readiness | goalState / clearDone / countShort (guild.js:840-848, quests/blocks.js DEFEAT 98, CLEAR 123, TARGET 159-177) |

What does NOT exist / is not booked by anyone:
* **Time**: no `time.advanced` anywhere on the combat path (combat.js, engine.js combat code). A fight takes 0 game
  minutes; X `time` lines at fight end are mostly rejected (`time_authority`, world.js:2062/2089). [V]
* **Population decrement**: populations are `{species, anchor, levels}` on areas (population.js; blocks.js:86-93) – no
  size/count. Kills matter only via death facts (hunt tally, quarry "credited kill" evidence, quarry.js). [V]
* **PULSE**: excluded while a fight runs (pulse.js:195 `P.reason='combat'`); no PULSE event from a fight. [V]
* **Episode memory of the player's words in combat**: `episode()` returns null when `s.encounter` or outcome is combat
  (engine.js:1416-1418). HUD roleplay speech in a fight is therefore kept only if X writes a memory. [V]

What is booked by the engine but **only at reply application** (needs applyWorld, not X lines):
* `slipMarks` READY seal: `combatObjectives` calls it only when a quest has window/work objectives (engine.js:956-961);
  otherwise it waits for world.js:3376 → if a final-round reply were skipped entirely (no applyWorld), the seal would
  appear only at the next applied reply. Mechanically harmless (turn-in reads goalState), but visible. [V]

What relies on X today in combat [V]:
1. NPC flee/surrender/hold/parley/take_cover intents on the planner path (combat.js:1136-1148).
2. Bystanders joining (`hostile`), helpers joining/withdrawing/turning (`attitude` → `helper.agreement`).
3. New beings/objects/places the narrator introduces (survivors, reinforcements announced, witnesses, corpses' extras).
4. Narrative memories incl. regard notes (kind `narrated` – the only kind `personalMoment` accepts, knowledge.js:830).
5. Threads (signs, hooks, parley offers), quest.detail notes, NPC injury facts.
6. Corrections for the next narrator when the reply contradicts the engine (firewall `fw.corrections`, combat_truth
   `stripFalseDeaths`) – but in a running fight the next engine block's `STATE NOW — BINDING` (context.js:548-566)
   re-grounds the narrator anyway.

---

## 4. quest.ready / object.marked / entity.updated at fight end – who decides [V]

* **quest.ready**: X proposes; world.js `finishReady` (3633-3720) checks. For contract v2 (`terms_v:2`, all boards since
  .281, quests/core.js:528) the goal is the engine's: `goalOpen` refuses when goalState is not met (3651), and when met
  the event is "only a reminder: it vests no party claim" (3714-3716). `contractReady` for v2 reads only goalState
  (guild.js:845-848); `readyText` likewise (guild.js:580-585). Dungeon clears → `clearDone`; fixed hunts → engine count
  (`countShort`). X's quest.ready matters mechanically only for legacy v1 story-outcome contracts (`mode 'story_outcome'`,
  guild.js:889) and v1 party vesting (world.js:3717-3722). → For new campaigns, the X "QUEST OUTCOME CHECK"
  (extract.js:213, rule 21) is redundant in combat-end replies; it produced 4 `quest_count` rejections there.
* **object.marked** at fight end: engine (`slipMarks`, guild.js:806-827), booked during applyWorld (world.js:3376), not X.
  X can also mark objects (`object` with `mark`, world.js:2916) – not seen in combat samples.
* **entity.updated** at fight end: (a) engine on the combat record (fled/left/wary/surrendered/looted/party_resolution/
  profile hp); (b) on the reply record: engine take-over bookkeeping of creatures/persons that **X introduced**
  (habitat, life_stage, group, threat, profile/met_at). So (b) exists only because X reported a new being.

---

## 5. Memory: how it works and what the narrator later sees about a fight [V]

Storage: every `memory.recorded` appends to `state.memories` (state.js:515-517). Kinds: `combat` (engine fight memory),
`narrated` (X memory lines, delta.js:750, importance = line's imp), `episode` (player's verbatim words, engine.js:1416),
`meeting` (first sight, engine.js:1306-1310). Meaningful from importance 6 (knowledge.js:88).

Engine fight memory (engine.js:1234-1255): text
`Fight at <place>: {pc} [with ally (fate)] (skills) vs <foe — fate>; …[; {pc} died].` + `fight` record
(allies, foes, bosses, fates, near_death, fate_at, when; engine.js:1211-1232), who = pc + all combatants,
witnesses = aware perceivers + surviving foes, importance 7.

Readers:
* **Recent window**: the last `DEFAULT_RECENT_TURNS = 4` turns (context.js:53) are not retrieved – the narrator sees
  the prose itself in the ST chat history.
* **RELEVANT retrieval** (context.js:730-739, 893-920; retrieval.js `rank`): every memory older than the window, ranked by
  entity overlap with present/named people, location, importance (0.7 for a fight), recency, BM25 on the player's words.
  Also every death **HARD FACT** (importance 0.9) competes there (context.js:751) – merged when identical.
* **NPC cards** (context.js:296-340): `sharedHistory` (knowledge.js:847-900) counts "N fights at his side", boss, who
  fell/fled, near-death – from `memory.fight` only; "last personal" moment only from kind `narrated` (personalMoment,
  knowledge.js:830-833); a fight report comes back only when the player's words name the fight (339).
* **WITNESSED FIGHT** line (context.js:1431-1441) when the player asks about a dead NPC (recent fights only).
* **COMBAT CHRONICLE line** (context.js:1473; combat_truth.js:233) – only while in combat / right after; counts PC
  casts. `combatChronicle` (combat_truth.js:202) reconstructs the encounter's records from `encounter.*` events on demand,
  **deliberately not persisted** (comment 198-201).
* .302 memory filter (context.js:711-728 `wayCommandEpisode`): skips pure way-command episodes in retrieval; unrelated
  to fights.

Verified quality problems of the existing fight memory (A0 `entityLabel` on the user30 fold, label.mjs):
* raw ids in the text: `… vs mon.goblins.hunt.65 — killed.`, `vs mon.boars.hunt.57 — killed.` (unnamed creatures
  without descriptors → `entityLabel` returns the id);
* no grouping: `vs the two young pigs, a lean sow over them, an — killed;` ×4 (descriptor cut at 40 chars, repeated per
  individual);
* very long place strings. In user30 (#0–#198): 9 combat memories vs 4 narrated memories vs 49 episodes.

### Can an engine "combat chronicle" replace per-round X for memory/recall? [I, grounded in V]
Yes for the mechanical skeleton – it already exists as the fight memory. Recommended shape: **no new event type**;
enrich `fightMemory`/`fightRecord` (engine.js:1211-1255) deterministically from `enc.log` and the summary:
grouped foes by species/label (`speciesName`, loot.js:35; `sceneHandle`), counts and fates ("4 boars killed, 1 fled"),
rounds, boss/guardian, near-death of PC/allies (already in fight.near_death), companions' fates, skills used with counts
(as chronicleLine), negotiated terms/surrender, loot summary, place short name. Stored in the same
`memory.recorded kind:'combat'` → picked up unchanged by retrievalItems, NPC cards, sharedHistory, witnessedFight.
What it cannot carry: speech, emotion/regard, environment details, signs/hooks, new beings – those are narrator inventions
and need X (or a narrow aftermath X) at least once per fight.
Additionally (deterministic, small): store the player's HUD-roleplay speech in a fight as an `episode` memory (remove
the combat exclusion in `episode()` for turns with spoken text) – today only X keeps it.

---

## 6. What is lost if X is skipped [V data + I judgement]

### Mid-fight rounds
Measured at A0 rules (35 HUD replies): 60 % lose nothing; the rest lose
* NPC intents: 4× attack (near-redundant), 1× hold (young wolf) – across all fixtures also 2× flee. **On the planner path
  this is the only source of NPC flight/surrender/hold** (combat.js:1146-1148) → without X, foes always fight to the death
  unless a deterministic morale rule replaces it.
* hostile/attitude: bystanders joining, helpers changing side (rare: 5 / 0 in 136 replies).
* 7 facts (foe descriptors, mostly fight-scoped or about soon-dead foes; 1 ally wound), 3 threads (horn signs, **narrator
  parley offer**), 2 objects, 1 memory, 3 non-combatant positions/awareness.
* engine-only apply mid-fight: nothing (0 events) – so skipping applyWorld too loses nothing engine-side.
* firewall corrections for contradicted prose – covered by the next engine block's STATE NOW in a running fight.

### Final round
Lose (24/40 replies had something): new beings (3 groups: fleeing survivors, goblin children, arriving person),
7 narrative memories (≈half derivable, half speech/regard), 10 facts (ally wounds, place state, companion acts),
7 threads (aftermath hooks), 3 quest notes, 2 objects, 1 object move; quest.ready (9) is mechanically redundant.
If applyWorld is skipped too: the READY slip seal is delayed (fix: call `slipMarks` in `combatObjectives`
unconditionally, engine.js:956-961).

---

## 7. Design implications [I]

1. A per-round skip is cheap to build on existing paths: book the reply as an engine-only apply
   (`applyExtraction` with `{nothing:true, value:{expected:{},deltas:[]}}`) instead of `pending` – not `status:'skipped'`
   (which books nothing). Keep the negotiation branch (runtime.js:1243) untouched.
2. Preconditions for skipping mid-fight X without losing agency of NPCs: a deterministic morale/flight/surrender rule on
   the planner path (HP%, leader dead, allies down, odds) – re-introducing what .c6.6.24 removed "by label", but from
   fight state, not temperament; plus a stage/HUD affordance for parley.
3. Keep one narrative X per fight: either at the final round (aftermath) or as a narrow "combat aftermath" contract
   (person/creature/object/place/thread/memory/fact/dead + gone) – analogous to `emergencyVocab`/`negotiationExtraction`;
   drop positions, intents (fight over), offers, bids, quest.ready (v2), time.
4. Variant B triggers that should re-open X mid-fight (general, no word lists): player text beyond the HUD action
   (hud_roleplay speech), narrative layer opened by the engine (surrender offer, parley, flight, reinforcements, boss
   twist), or the reply introducing beings not in the encounter (cannot be detected without reading – [I] an X-light
   "new beings only" check, or accept the loss mid-fight and catch them in the aftermath X).
5. Improve the engine fight memory text (labels, grouping) – a prerequisite for relying on it as the chronicle.
6. A batch extraction over several combat replies would break the per-reply event-sourcing contract (one reply's record
   holds its events; `text_hash` guards, `laterTurns`) – [I] feasible only as an aftermath call whose events live on the
   final reply's record, reading earlier combat prose as context.

## Open questions
* Should NPC flee/surrender on the planner path be the engine's (deterministic morale) or stay narrator-driven via X?
  The current code deliberately says "never from a label" – a user decision.
* Should combat take game time (rounds × seconds, or a flat per-fight minute)? Today 0; X time is rejected.
* Is the narrator's mid-fight invention of new beings (reinforcements, survivors) desired? Mid-fight `creature` lines
  are already rejected; at fight end they are accepted.
* Should a narrator-offered parley (thread only today) become a real negotiation hook?
* Value of fight-scoped facts: they vanish at fight end by design – is anyone reading them during the fight besides
  the narrator's next turn?
