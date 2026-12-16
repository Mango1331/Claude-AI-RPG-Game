# R2 – Deterministic combat engine (A0 .302, commit 8a79798b)

Scope: src/combat.js, src/engine.js (combat orchestration), src/combat_roles.js, src/party_line.js, src/party.js,
src/v4/{group_combat,fight_help,combat_truth,surrender,loot,envelope}.js, src/policy.js, src/rng.js, src/skills.js,
src/passives.js, src/npcgen.js, tools/sim/combat.mjs. All paths relative to /home/user/a0/avereth-engine.
Legend: **[V]** verified in code (and partly by execution), **[I]** inference.

Bench scripts (read-only imports of A0): /tmp/claude-0/s/848493738830/scratchpad/analysis/bench/
(bench_r2.mjs, bench_turn.mjs, bench_fight_end.mjs, free_text.mjs, dbg.mjs).

---------------------------------------------------------------------------------------------------------------------

## 1. Core answer: is a full round resolved deterministically in one call?

**[V] Yes.** `runCombat(ctx, pcAction)` (combat.js:1837–1963) is the whole loop for one player message:

1. Opening Action of a true Ambush (round 0, `enc.ambush && !enc.opening`, :1873–1894): one attack with `opening:true`
   (×1.5 "Ambush Crit" on every strike; :450–455).
2. Round-0 legality check of a PC-declared opening attack (`checkDeclaredAttack`, :1898–1903) – an impossible
   attack starts nothing and costs nothing.
3. Loop (guard 200 iterations, :1906): `terminal(enc)` check (:1528) → reactions of struck bystanders on the solo C
   path (`reactionsDue` :1517, `asideTurn` :1244) → for `enc.current`: `startTurn` (effect expiry :1500) →
   PC: one phase (`orderedPhase` :1701, Major+Minor, or `singlePcAction` :1664) → NPC: `npcTurn` (:1287) → `endTurn`
   → `advance` (:1541, initiative cursor, round counter, `round_marker`).
4. Returns `{enc, records, stopped: 'pc_turn'|'terminal'|'illegal'|'negotiation'}` – it **stops at the PC's next
   turn**, so one call = PC action + every NPC/companion/helper turn after it in initiative order until the PC is up
   again or the fight is over. If the PC acts late in the order, the NPC turns before him resolve first in the same
   call (his declared action is then re-validated at his slot; if it has become illegal the earlier NPC turns stay
   booked and `stopped:'illegal'`, :1945–1949; canon §5 "Kein First Strike").

The only randomness: `Dice` (rng.js:69–115; counter-based `uniform(seed,n)`, replayable): damage variance 0.90–1.10
per strike (`dice.variance`, combat.js:447), initiative tie-break (`dice.pick`, :338), escape/chase d100
(`escapeRoll` :1573: chance = clamp(15..85, 50 + 5·(init_runner − best_init) − 10·(holders−1))), check die for
`ability_world` (:906). **Combat V3: no hit roll, no random crit** (header :4–8; every legal attack connects).
NPC *decisions* use no dice at all.

**Measured (Node 22, A0, warm):**
- `runCombat` per call (PC action + all NPC turns): median 0.08–0.19 ms, p90 ≤ 0.35 ms, max ~1.2 ms
  (tools/sim scenarios incl. 4 wolves; bench_r2.mjs).
- Whole headless fight incl. setup + sim policy (which clones state for legality probes): 0.6–2 ms.
- Full engine turn `playerTurn(...,{c:true})` on a real User22 group fight state (PC + companion Dole vs Goblin
  Chief, fixture tests/v4/fixtures/user22_277.jsonl.gz @44): mean 1.28 ms over 50 runs (3.6–10.5 ms cold);
  `foldChat` of 45 messages ≈ 10 ms; encounter snapshot ≈ 5.7 KB JSON (bench_turn.mjs).
- Engine-only play of that fight to the end (2 turns, no LLM): 26 ms incl. XP, level-ups, loot, special reward,
  quest party work, `dungeon.cleared`, memory (bench_fight_end.mjs). → Engine latency is irrelevant; all combat
  latency is LLM.

### LLM inputs the engine consumes during combat [V]

| Input | Source | Where consumed | Needed per round? |
|---|---|---|---|
| PC action (attack/skill/move/sprint/sidestep/flee/item/surrender/hold/ability_world, phase of ≤2) | Planner P (free text) or HUD (`action_input`, mode hud_roleplay skips P) | engine.js `pcActionOf` :356; `storyTurn` :179 | yes, unless HUD |
| NPC intents `attack|flee|surrender|parley|hold|take_cover` | **X** (`intent` delta → world.js:2396–2407 → delta.js:1006 → `combat.intent` event → state.js:541 → `enc.intents` or `state.pending_intents`) | `npcDecide` :1137–1144 (one-shot, deleted on use) | optional; the only source of NPC flight/surrender on the product path |
| New hostile commitments / joiners | **X** (`hostile` delta → world.js:2408–2431 → delta.js:1001 `combat.pending`) | `openCommitted` engine.js:1369 (called at world.js:3410 at end of reply application) or `storyTurn` step 1 (:220–224); joiners `addCombatant` :295 | only when fiction adds attackers |
| Turning an ally/bystander hostile | X `hostile` on a non-hostile combatant → intent `attack` (world.js:2427–2429) | `asideTurn` :1255 / `helperTurns` :275 | rare |
| PC surrender offer → NPC answer | Narrator prose + **separate negotiation extraction** (`negotiationExtraction` surrender.js:209, runtime.js:1245) validated by `reactionError` (surrender.js:288) | `negotiationReaction` engine.js:965 → `finishNegotiation` :913 | only in negotiation |
| Companion tactic request (no agreed tactical lead) | **party_decision** LLM call (party_actions.js:179–186) | `memberEvent` → `current.priority` (combat.js:232, engine.js:773–776) | only on request; with `tacticalLead` (party_actions.js:60) deterministic |
| Bystander help request | **party_decision** (`HELP_DECISION` fight_help.js:68; runtime.js:444/459) | `joinableHelpers` → `joinHelper` combat.js:262 | rare |
| Skill used on a thing (`ability_world`) | P | `worldAction` :883 books cost + check die; **no mechanical effect on any combatant**; narrator judges (Core #7) | — |

**Not** needed per round: companion turns (deterministic `npcTurn` → `lineTarget`), foe target choice, foe
skill choice, NPC defensive tactics, XP/loot/progression, deaths, quest credit.

Free text without a mechanical act in a fight [V, free_text.mjs]: `pcActionOf` → null → `runCombat` returns at once
(`!act → stopped:'pc_turn'`, :1937): **nothing booked, no NPC turn, round unchanged**; outcome `{kind:'combat',
records:[]}` → narrator writes prose for a no-op round. `hold` (HOLD_RE or intent hold) does consume the turn.

---------------------------------------------------------------------------------------------------------------------

## 2. Data model

### 2.1 `state.encounter` (initEncounter combat.js:196–200 + later additions) [V]
```
{ id: 'enc.t<turn>' | 'enc.t<turn>r' (reply-opened) | 'trial',
  phase:'ACTIVE', round, order:[ids by init desc, ties dice.pick], turn_index, current, round_marker,
  combatants:{id: Combatant}, pc_rank, pending_xp, defeated:[ids], escaped:[ids],
  trigger:{actor,target,skill?,phase?,move?,engage?,...}, trigger_done, log:[records] (trimmed to 20, engine.js:883),
  opening, ambush, ambush_reason, started:{turn,minute}, intents:{id:intent},
  line?:{x:{id:int}, lo?,hi?}            // the one 1D position line (always set on the product c-path, :221)
  participation?:{id:{from,to?,qualified?}}  // party members (XP shares), combat_roles.js beginParticipation
  helpers?:{id:{from,to,via,evidence,foe,turned?,stood_down?}}   // User29 P06
  agreements?:[...], negotiation?:{id,stage:'offered'|'counter',target,terms,released,reply?,group?},
  negotiatedEnd?, observe?:{closed} (group withdrawal), spent?, preface?:[records] (reply-opened turns),
  career?:{damage:{},personal:{}} (feats.js:12), pp?:{marks,used,pairs,trial} (skills.js noteUse :343) }
```
### 2.2 Combatant (characterCombatant :32–54, creatureCombatant :83–95)
- `fixed`: level, rank, class/evolution, stats (effective), max_hp/mp/sta, atk/matk/def/mdef, init, type
  (normal|elite|boss), `actions` (known skills + weapon attack, `actionsOf`), weapon_family, temperament,
  **sapient** (true for every character sheet; **false for every creature, incl. goblins/ogres**), passive snapshot,
  defeat_xp (hostiles), creature: body_plan, `attack:{name,damage_type,range}` (one natural attack), variation.
- `current`: hp, mp, sta, ammo, band, cover ('none'|'partial'|'full'), effects[], defeated, escaped, surrendered,
  peace (accepted terms), caught, fleeing (in log), priority (companion), tactics (count), resolution
  (who/which party members defeated it), xp_counted, joined_log, withdrawing.
- `label`/`name`: fight-local target labels "Cellar Rat A" (assignLabels :135), never world facts.
- `side`: 'pc'|'ally'|'hostile'|'neutral'.

### 2.3 Positions
Two geometries: (a) relative bands per combatant to the PC (legacy, `enc.line` absent); (b) **party line**
(party_line.js): integer x per actor, band = |dx| → ENGAGED/SHORT/MEDIUM/LONG(≥3) (`relation` :2). Product path
always (b) (combat.js:221; canon §5 ENT-463). `projectBands` writes PC-relative band into `current.band`. Movement:
`projectedStep`/`projectMove`/`stepLine`; companions placed by formation (`memberX` :43). 35 `enc.line` branches and
23 `ctx.c` branches in combat.js (dual-path cost, research C2-F1).

### 2.4 Effects, resources, "cooldowns"
- Effects on `current.effects[]`: `temp_def`, `temp_mdef`, `barrier{hp}`, `incoming_damage_reduction{pct}`,
  `damage_reduction_next{pct}` (consumed on hit), `next_attack_buff{power_pct,scope}` (consumed by next attack),
  `sidestep` (−25 % at distance, ruleset 2). Expiry anchors `start_of_source_next_turn` / `end_of_source_next_turn`
  (startTurn/endTurn :1500–1511). Same-named effect replaces (keeps stronger, `addEffect` :802).
- Effect schema skills.js:23–37 (12 kinds, 9 `on:'self'`, 3 `on:'attack'`: post_attack_temp_def, extra_band, area);
  passives.js:24–30 (core_stat_bonus, stat_bonus, max_bonus, cost_reduction, resist) with conditions
  `hp_at_most_pct`, `foe_engaged` (:22).
- **No cooldowns, no status conditions (stun/poison/bleed/DoT), no ally-targeted effects, no buffs on others**
  [V: grep]. Resources: HP/MP/STA, ammo (bow only), item uses. NPC defensive tactics capped at 3 per fight
  (`NPC_TACTICS_PER_FIGHT` :1428), never twice in a row.
- Action economy: one Major + one Minor (`combatSlot` :1651: move/sidestep/mobility skill = minor, flee/sprint =
  whole turn, else major); `orderedPhase` validates and stages on a clone, commits only if legal (:1721–1766).

### 2.5 Records (combat log entries = `outcome.records`) [V]
Common: `{round, actor, kind, why?, phase_slot?, reaction?, turned?}`. Kinds: `attack`, `skill`, `ability_world`,
`item`, `move`, `sprint`, `flee`, `hold`, `cover`, `sidestep`, `surrender`, `surrender_offer`; NPC two-step
`{steps:[...]}` is flattened by push (:1958).
- attack (resolveAttack :597–793): skill, skill_name, raw, raw_text, weapon, band, move{from,via,to,bands,focus},
  after_move, cost{resource,amount,before,after}, ammo{item,used}, consumed[buff names], passive, area_band, item,
  opening, note, pending_xp_added, `strikes[]`.
- strike (resolveStrike :432–507): `{target, power, defense, post_def, variance, final, absorbed, hp_before,
  hp_after, steps[] (human-readable pipeline), crit?{ambush,multiplier}, cover?, reduced?[], resisted?, defeated?}`.
  **No hit/miss field** (V3: every legal attack hits; old records may carry `hit`).
- skill: effects[] text, restore{resource,amount,before,after}, reposition.
- flee: escaped, escape{chance,roll,ok}; move: change, escaped, fleeing, chase, caught, displacement,
  attack_not_made.
- `outcome` (engine.js:887–902): `{kind:'combat', started{reason,order,ambush,previewed,joined,joined_after,
  engagement}, records, shown, illegal, next, board, ended?, levelups, loot, booked, rewardLines, rewards,
  negotiation_result, plan_notes, note, approach, not_started}`; `board` = combatBoard :1184 (round, order+init,
  hp/max/band/cover/state per combatant, labels, pc mp/sta/arrows, `first` before round 1).

### 2.6 Events per combat step (persistCombat engine.js:1077–1178) [V, bench]
Per round: `turn.begun`, `encounter.started|encounter.updated` (**full snapshot**), `scene.awareness`,
`scene.concealed`, `resource.changed` (PC; party members in shared fights), ammo `item.changed`/`object.consumed`
(`ammoSpent`), used-up attack item, on each death: `entity.updated{party_resolution}`, `entity.status dead`,
`fact.asserted` (hard, source engine), `knowledge.gained` (witnessed death), `quest.party_work`/recordWork,
`scene.position` (bystanders on the line), `combat.pending_cleared`, `outcome.recorded`.
End of fight (`terminal`): `party.member` (lastContact), `endEncounterEvents` (:1966): `xp.changed`, `level.up`,
`stat.assigned` (companion auto-spend), `skill.progress` (fightProgress), `growth.*` LP (fightGrowth),
trial/development evidence (`growth.noted`/`growth.evidence`), `career.recorded` (fightFeats),
`encounter.ended{summary}`; then survivors' `resource.changed`/`entity.updated{profile.hp}`, `scene.left`,
`entity.updated{fled|left|wary|surrendered_to}`, `memory.recorded` (fightMemory :1234 with structured
`fight` record :1211: allies, foes, bosses, fates, near_death, fate_at, when), loot (`lootEvents` loot.js:69:
`object.created|object.added|object.moved|item.changed|coin.changed`, `entity.updated looted`, special reward);
then in playerTurn (:153–156) `syncEvents` (Living Dungeon: `dungeon.cleared`, seals) + `combatObjectives`
(quest latches, windows). Observed final-turn types (User22 fixture): turn.begun, encounter.updated,
resource.changed, entity.updated×3, entity.status, fact.asserted, knowledge.gained×2, xp.changed×2, level.up×3,
stat.assigned×3, skill.progress, growth.noted, career.recorded, encounter.ended, scene.position, memory.recorded,
object.created×2, coin.changed×2, quest.party_work, dungeon.cleared, outcome.recorded.
- **Time**: combat books **no** `time.advanced` (none in combat.js/engine.js; only narration/activities in
  world.js:2099 etc.). [V]
- Quest/hunt credit is a projection over engine facts (`defeatTally` guild.js:263: dead with non-narration source,
  `fled` for killed_or_fled), so any engine-booked death/flight counts automatically. "Resolved" foe =
  dead || fled || surrendered_to (field.js:10). PULSE/population depletion by kills: not found in population.js [I:
  not verified further].

---------------------------------------------------------------------------------------------------------------------

## 3. How fights start [V]

All starts go through engine.js; v4 never emits `encounter.started` itself.
1. **PC attack** (P or HUD): `storyTurn` :233–244 → `combatTurn` :739 with trigger `{actor:'pc',...}`. Legality trial
   on a cloned state with a copied Dice (`'trial'` encounter, :755–766); impossible → nothing starts
   (`approachBeforeFight` :439 for "step + out-of-reach attack": threat aware → fight opens on the step, else scene
   step only). Group mates join (`groupJoiners` group_combat.js:49, by entity.group + hostile sign). Ambush iff target
   awareness `unaware` (:204–216). Area attacks recruit caught bystanders (`caughtBy` :1011, `attackEntries` :1044).
2. **PC "engage"** without attack: `engagementTurn` :411 (no ambush, PC acts in order).
3. **NPC-initiated** (narrator wrote an attack, X reported `hostile`): `combat.pending` → `openCommitted` :1369 at
   end of the reply's world application (world.js:3410): materialise, initEncounter with trigger actor = first
   attacker, every attacker intent `attack` (:1385), **runs all turns before Alaric's first turn inside the reply
   record** (`enc.preface`), persists; the next narrator call narrates them. Ambush iff attacker in
   `scene.concealed` (:213). PULSE dangers, Living-Dungeon slots, quarry/hunts all reach combat this way (the
   narrator brings the creatures, X books `creature.new` + `hostile`) [V for PULSE/dungeon text instructions
   living.js:639–652; I that no engine-side direct start exists – grep found none].
4. **Joiners mid-fight**: X `hostile`/`combat` → `addCombatant` (inserted by init, no re-roll), group "later"
   members (unaware while PC hidden) after the opening (:841–848); helpers via agreement (`joinHelper`).
Opening logic is duplicated across 4 functions (engagementTurn, approachBeforeFight, combatTurn, openCommitted;
research C2-F6).

## 4. How fights end [V]
`terminal` (:1528): solo: no active hostiles (not defeated/escaped/surrendered) or PC defeated/escaped; shared:
PC defeated, PC escaped (and observation closed), or no pair `canFight` left.
- **Victory**: XP pool = Σ defeat_xp (locked at entry, `hostileXp` :70; surrender gives none unless killed later,
  :511–518), split over qualified participants (`splitPool`), loot only for killed foes (not fled/surrendered/
  survived) and only if PC not dead and not fled (except observed-after-flight carrier rule loot.js:73–80).
- **Defeat**: PC hp 0 → `pc_dead`; no XP to PC (`shares = {pc:0}`).
- **Flight**: PC `pcFlee`/`actorFlight` (:1581–1613) one escape roll if held in melee; foes left behind
  `scene.left`; foes that fled: `entity.updated fled` (counts for killed_or_fled contracts), `left` (may be met
  again). NPC flight only by intent (C path) → `moveAction away`, escape at LONG (:1343–1348); `chase` :1624 one roll.
- **NPC surrender**: intent → `current.surrendered=true`, out of order, no XP (`npcAct` :1334–1342), at end
  `surrendered_to:'pc'`. No captivity/prisoner mechanic [V grep].
- **PC surrender/negotiation**: §6 below. Accepted → fighters `side='neutral', peace=true`, `scene.tactical
  threat:false`; if terminal → `negotiatedEnd` (no loot, `reason:'negotiated'`).
- Progression: PP once per skill per encounter (skills.js fightProgress :493, `noteUse` :343), LP (growth.js),
  evidence for developments offered "at his next turn outside a fight" (Forge naming call later via withGrowth
  runtime.js:646).

---------------------------------------------------------------------------------------------------------------------

## 5. NPC decision making

### 5.1 `npcDecide` (combat.js:1093–1191) – deterministic, no dice [V]
Product path (`ctx.c` true, ruleset 2):
- `temper = null` (:1101) – the whole temperament AI (skittish/aggressive/defensive/cautious with HP thresholds
  15 %/20 %/25 %/35 %, :1155–1190) is **dead on the product path** (canon §10 forbids temperament/flight loops;
  research C2-F1).
- A sapient non-combatant that is not hostile, not harmed, no outlaw (`opensViolence` policy.js:19, `HOSTILE_ROLE`
  regex envelope.js:20 bandit|thief|robber|brigand|cutpurse|pickpocket|thug|highwayman) holds or takes cover (:1127–1132).
- `fleeing` continues a flight (:1136).
- Narrated intent wins once (:1137–1144): surrender → surrender; flee → flee; take_cover → cover; hold/**parley →
  hold** (parley has no mechanical meaning beyond not attacking); attack → attack/close_and_attack. A passive intent
  is cancelled when attacked since own last turn (:1116–1119).
- Otherwise: in reach → attack; else sapient shot from range → cover once (sidestep on ruleset 2, :1352);
  else close_and_attack (sprint if one step does not reach, `closeIn` :1402).
- **Consequence: on the product path no foe ever flees, yields or parleys on its own; only X intents produce it.**

### 5.2 `npcTurn` / `npcAct` / target & skill choice [V]
- Shared fight (party/helpers): `lineTarget` party_line.js:144 (declared priority target → protect charge's
  attacker → own last attacker unless out of reach → nearest), `instinctive` (anchor w/o humanoid, temperament,
  physical) vs `tactical` (character sheet, humanoid anchor, or sapient) (:1295–1303); tactical hostiles may pursue
  a dangerous ranged attacker (`pursuesRanged` :1414). Group withdrawal (`observe`/`withdrawing`) :1304–1315.
- Solo: target always 'pc'. Bystanders struck by PC answer via `asideTurn` :1244.
- Attack choice `npcAttackSkill` :1214: highest raw among affordable, weapon-allowed, reachable skills (archer
  companions prefer bow at range). Creatures: their single natural attack.
- `npcTactic` :1442 (ruleset 2, character-sheet NPCs only): self-heal at ≤50 % HP, restore to afford an attack, guard
  with a fitting defense when struck and ≤75 % HP (signature first), feint when foe DEF ≥ 65 % of blow power.

### 5.3 "Intelligent" vs beasts [V]
- `fixed.sapient` true only for character sheets (`kind:'npc'` persons); **all creatures false** (incl. goblin,
  goblin_shaman, ogre, skeleton, spirit).
- Humanoid flag only in `content.monsters.loot.anchors[anchor].humanoid` (goblin, goblin_shaman, ogre) – used for
  `tactical` and loot (coin/gear).
- Differences: holds-back/cover rules (sapient), tactics/defenses/feints (character model), pursuit (tactical),
  instinctive ENGAGED exception (beasts), negotiation eligibility (sapient `npc`).

### 5.4 Existing notions usable as hybrid escalation flags [V + I]
- `negotiators(state)` surrender.js:9–11: hostile, `fixed.sapient`, `entities[id].kind==='npc'`, present, hp>0,
  not escaped/surrendered → "this foe can be talked to" (already gates the HUD "Kapitulieren" button,
  action_input.js:584–585). Excludes goblins/ogres (creatures).
- `tactical` predicate (combat.js:1298) → "thinks tactically" (persons + humanoid creatures).
- `PASSIVE_INTENTS` / `STAYS_OUT` sets {hold, parley, take_cover, flee, surrender} (combat.js:1090,
  group_combat.js:28) – the intent vocabulary.
- `opensViolence`/`actorTraits` (attitude ≤ −20, harmed, hostileRole) → whether a sapient would fight at all.
- HP fraction, `career.damage`, `pending_xp`, `round`, ally/companion down (`near_death` in fightRecord), boss/
  guardian `fixed.type`, living-dungeon slot role (`entity.slot`), new joiners (`started.joined`), negotiation
  stage, `ability_world` record, PC free text → no-op (records:[]).
[I] A generic trigger can be computed from these without word lists: e.g. "escalate to narrative when (a) a
negotiator-eligible foe drops below X % HP or loses an ally, (b) a boss/guardian crosses an HP threshold, (c) new
combatants joined, (d) the PC's input had no mechanical act or was `ability_world`/surrender, (e) a companion
falls, (f) terminal". Note canon §10 forbids temperament/flight *loops*; a single morale check would need a user
decision.

---------------------------------------------------------------------------------------------------------------------

## 6. Surrender / negotiation flow [V]
Direction: **PC surrenders/offers terms to sapient foes** (not foes to PC; foe surrender is just an X intent).
1. P (or HUD "Kapitulieren"/"Für die Gruppe um Gnade bitten") plans `surrender{target,terms:[{object,qty,mode
   offer|give|drop,quote}]}`; `negotiationPlanText` (surrender.js:200) instructs P; `offeredTerms` (:76) and
   `checkTerms` (:89) validate quotes with English/German regexes (`releaseWords`, `noCommit`, `currencyWords`,
   item-name stopword lists).
2. engine `storyTurn` :199–208 emits `combat.negotiation{decision:'offer'}`; `singlePcAction` records
   `surrender_offer`; `runCombat` stops `'negotiation'` (:1954). `combatTurn` :832–840 books immediate give/drop
   transfers (`surrenderTransfers`) and `enc.negotiation{stage:'offered'}`.
3. Narrator gets `negotiationPrompt` (:189) and must show a definite accept/refuse/one counteroffer in prose.
4. **Instead of normal X**, a dedicated negotiation extraction (`negotiationExtraction` :209, runtime.js:1245)
   returns `{offer,choice,speaker,members,evidence,terms,allies?}`; `reactionError` (:288) re-validates against
   prose with heuristics: `decisionOf` (:135, English predicate regex: accept/agree/refuse/"nods in assent"/"lowers
   his weapon"…), `decisionSubject` (:219, "all …", "both", plural-s, weapon words +man/woman), `decisionRecords`
   (:248, speech tags), `identifiesRecipient` (:14, stoplist), `counterConsentError` (:150).
5. `negotiationReaction` engine.js:965 → counter: stage 'counter' (player answers via `negotiation_answer`
   accept/refuse, HUD buttons) or `finishNegotiation` :913: transfers, `peace`, agreements, then **`runCombat`
   resumes** at the stored cursor (`negotiatedEnd` if terminal).
Research C2-F3 (befunde/C2.md:93ff): heuristics language-bound; event `combat.negotiation` occurs 0× in natural
user tests; recommendation Variant B = structured NPC decision call (like HELP_DECISION/party_decision) before
narration.
[I] Generalisation: one typed "NPC decision" call (decider = the addressed foe or its group lead; input =
engine-computed situation: HP%, allies down, attitude, hostileRole, offer terms, assets) returning
`{decision: accept|refuse|counter|flee|yield|fight, terms?}` would cover PC-offers, foe-yield, foe-flight, parley and
helper/companion answers with one schema; narration then only renders the booked decision → `reactionError`,
`decisionOf`, `decisionSubject`, `negotiationExtraction` (~200 lines) could go; `checkTerms` quote checks for the
PC's own words stay (planner side).

---------------------------------------------------------------------------------------------------------------------

## 7. Extensibility and duplication

### 7.1 Where things plug in today [V]
- **Skills**: static content (content/classes.json) + campaign dynamic `state.skill_defs` (skills.js
  `skillDefErrors` :109 closed schema; `skillOf` content.js:192). Attack: `attack{base,scaling,damage_type,strikes,
  share,ignores_partial_cover}`, `range{band,extra_band}`, `cost{resource}`, `ammo`, `effects[]` from the 12 kinds.
  New *values* plug in without code; a new *effect kind* needs code in ≥6 places: schema (skills.js:23), apply
  (skillAction if-chain combat.js:841–873), read (tempDefense :367, reductionPct :413, resolveStrike :467–496),
  preview (damagePreview :1032 – a hand-kept copy of the strike pipeline), NPC tactic (GUARDS :1427), skill_growth/
  feats/composer DEFENSE copies (research C2-F4: 4 true copies + 2 variants), sim policy (tools/sim/combat.mjs choose).
- **Passives**: 5 kinds, scopes always/combat, conditions (passives.js:22–30, `combatPassive` :282) – read at the
  strike (passiveNow combat.js:399).
- **Equipment**: only via derived stats (ATK/DEF from `deriveCharacter`), weapon family (bow/focus/melee gates), ammo;
  attack items (`itemEffectOf` content.js:181 → profile.kind 'attack' → attackSkillOf) and restoratives
  (`itemAction` :936). **No on-hit/proc/special equipment effects.**
- **Creatures**: 19 anchors (content/monsters.json) with one natural attack each; `scaleCreature` npcgen.js:11
  (level coefs, `variation:'strong'`, elite/boss multipliers hp×2.5 atk×1.3 def/mdef×1.2 init+3). **No boss
  mechanics** (phases, special moves, adds, enrage) [V grep: boss/guardian only as XP/type/slot/loot/special reward].
- **NPC persons**: character sheets from templates (materialise engine.js:486), same skill engine as PC (PC/NPC
  parity), tactics via npcTactic.
- **Environment use**: only `ability_world` (cost + check die, no combat effect); `features` (obstacles/hazards,
  features.js) are outside the fight model.

### 7.2 Duplication / dual paths [V]
- 4 opening paths (engine.js:411, 439, 739, 1369) – same sequence groupJoiners→materialise→initEncounter→intents→
  emit→awareness (C2-F6).
- Strike pipeline vs `damagePreview` (combat.js:432–507 vs 1032–1087) – kept in sync by comment.
- Two geometries (band vs line) and legacy non-c/ruleset-1 branches (35× `enc.line`, 23× `ctx.c`, legacy temperament
  AI :1155–1190; engine.js:859–887 historical replay branch) (C2-F1).
- Effect-kind lists (C2-F4). Progression offer/accept pipelines tripled (C2-F5: skill_growth/passive_growth/
  class_growth, forge parsers).
- Truth firewall for narrated combat (combat_truth.js:63ff): English regex families for deaths (DEATH, COUNT, NOUN,
  AUX…), casts, "bolts", "heaps of bones" (skeleton special case :147–156) – exists only because the narrator can
  claim kills/casts; [I] would shrink if prose were rendered from records.
- Combat orchestration lives in V3 `engine.js` (~1000 of 1473 lines) reached via `route:'v3'` (C2-F6).

### 7.3 Simulator [V]
`tools/sim/combat.mjs` (85 lines): `setup` (synthetic PC via real creation/XP/stat events, creature or class
opponent ×1–8, band), `choose` (simple policies basic/skill/defensive/resource, legality probes on clones with
copied Dice), `simulate` (loop `runCombat` until terminal, cap 100 rounds), CLI with baseline.json (218 scenarios,
4 smoke), outputs jsonl/csv/metadata with source SHA. Engine-side NPC policy is the product's (incl. flee/surrender
only via intents → effectively never on c path). Limitation found: PC policy chooses before earlier-initiative
foes act; when the foe sprints into contact first, the chosen "move closer" becomes illegal and `simulate` stops as
'draw' (e.g. warrior-0-1-wolf-2-1-MEDIUM: 30/30 draws after 1 round; dbg.mjs) – a sim artefact, but the same
"declare-before-resolution" situation a pure HUD/auto-battle would face.

---------------------------------------------------------------------------------------------------------------------

## 8. Implications for variants A/B/C [I]
- **A (pure mechanical)**: engine already resolves full rounds, ends, XP, loot, quest credit, deaths-as-facts,
  memories without LLM (verified by engine-only fixture run). Gaps: (1) no time booking for fights, (2) foes never
  flee/yield/parley without X, (3) no NPC-initiated fight start without narrator+X, (4) negotiation depends on
  narrator prose + special extraction, (5) companion tactic requests outside lead need party_decision, (6) free
  text = no-op, (7) `fightMemory` text is a template (fine), (8) combat_truth only needed while prose exists.
- **B (hybrid)**: natural seams exist: `runCombat` stops at `pc_turn`/`terminal`/`negotiation`; outcome/records are
  complete inputs for a narrator "digest" over several rounds; `enc.intents` is the generic channel for an NPC
  decision (any source: X, a typed decision call, or a deterministic morale rule); `negotiators` + `tactical` +
  HP/ally-loss/boss type give a word-list-free escalation predicate; `enc.preface` already demonstrates
  "resolve now, narrate later" for reply-opened fights.
- **Batching**: since runCombat is ~0.1 ms, multiple PC rounds (auto-repeat/HUD queue) can be resolved and narrated
  once; records carry everything a renderer/stage needs (per-strike steps, band changes, line x).
- Extensibility work needed for "more varied" fights: effect registry (C2-F4 A), status/conditions with expiry,
  ally-targeted effects, creature/boss move sets (anchor → several attacks / phase triggers), environment features
  as combatant-affecting actions (today `ability_world` has no mechanical effect).

## 9. Open questions
1. Should foes get a deterministic morale/yield rule (canon §10 forbids temperament/flight *loops*), or must
   yield/flee stay a typed LLM decision?
2. Should creature humanoids (goblins/ogres) become negotiation-capable (`sapient`/`kind` gate excludes them)?
3. Combat time: introduce a fixed minutes-per-fight/round booking if the narrator no longer reports time?
4. Who narrates reply-less rounds in A/B – a batched narrator digest at escalation/terminal, or template text?
5. Is `combat.negotiation` worth keeping (0 natural uses) or replaced by a unified NPC-decision call?
6. Do PULSE populations get depleted by engine kills (not verified here)?
7. Forge/withGrowth on the fight-ending turn: can it add an LLM call to that turn (growthDrafts on LP completion)? Not
   verified.
