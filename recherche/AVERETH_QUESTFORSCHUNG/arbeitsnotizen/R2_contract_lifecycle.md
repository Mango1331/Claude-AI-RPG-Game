# R2 – Contract lifecycle and fulfillment reliability (code reading)

Scope: Guild contract lifecycle in the product code, A0 checkout `2d6d393d`, build `.292` (`ENGINE_VERSION = '4.3.0-c.6.6.292'`, `src/util.js:6`), board contract `board-5.9` (`src/v4/guild.js:45`). Read-only reading; no tests executed. All paths below are relative to `<A0-Checkout>` unless they start with `<Doku-Repo>` (docs repo).

Legend: **IMPL** = implemented in A0 code · **PLAN** = only in docs (Fachplan D etc.) · **PAUSED** = decided and implemented but switched off · **DECIDED/NOT IMPL** = user decision recorded, code absent.

---

## 0. One-paragraph picture

A Guild contract is one record in `s.quests` (`kind: 'guild_contract'`). Its life is a short, reducer-guarded state machine (`listed → active → completed|failed|abandoned`, `listed → expired|taken_by_other|withdrawn`; `src/v4/domain.js:89-100`). Everything mechanical is derived by *pure readers over the folded state* (count of kills, clear credit, latched arrival, bound thing in hand), and the only payout path is `completeContract` (`src/v4/guild.js:1017`), reached only by a player command `quest.turn_in` at a Guild hall (immediately or as a conditional on arrival in the same message). The narrator/extractor can never write `quest.status completed`, a payout, XP or the mechanical "ready" of the currently offered contract families; its `quest.ready` is a reminder for v2 and refused for counted hunts. State is always rebuilt by folding the per-message event records (`src/host.js:179 foldChat`), so swipe/edit/regenerate/delete simply change which records are folded; a handful of "absolute value" guards stop the fold when an earlier booking vanished (`src/host.js:107 absoluteMismatch`).

On today's board profile (`count_hunt_clear_v`, default on) **every offered contract is engine-verified** by exactly three fulfillment primitives: counted kills (`count_rule:'killed'`), clear credit (`q.clear_credit`) and arrival latch (v2 `REACH`). RECOVER is coded and tested but paused on new boards (`content/rules.json guild.board.variable.families.recover.paused = true`). The "story_outcome" path (narrator `quest.ready` completes a contract) survives only for legacy contracts (old profiles, retained deliveries).

---

## 1. Event types that touch contracts

All listed in `V4_EVENTS` (`src/v4/domain.js:60-80`). Owner kinds from `src/v4/ownership.js:57-126`.

| Event | Producer (engine/extractor) | Reducer | What it does |
|---|---|---|---|
| `quest.created` | engine: `bookBoard` / `bookVariable` (`guild.js:2139`, `2119`) | `domain.js:314` | Creates the contract once. A repeated id **does not overwrite** (.282 K1, ENT-340): the prior record is kept and an audit line is added. Missing `q.clear` is derived once from words (`clearTarget`) for old records. Owner kind `guild.board`. |
| `board.refreshed` | engine (`bookBoard`, `acceptContract`, `listingsGone`, `takenByOthers`) | `domain.js:457` | The board's listing ids per `branch\|rank` and day. |
| `board.shown` | engine (board.read, `acceptContract` when unread) | `domain.js:510` | Sets `q.shown` (his knowledge of the listing; ENT-351 R1). |
| `board.failed` | engine | `domain.js:519` | Audit; arrival-board retry flag `s.guild.tried`. |
| `quest.status` | engine (accept, complete, abandon, impossibleEvents, listingsGone); extractor only via gates `world.failed` (quest.close failed) and `world.taken` (listing.gone) | `domain.js:340` | Only steps of `QUEST_STEPS` apply; same status = no-op ("same"); any other step is **refused** and written to `q.audit`. Going `active` stamps `history[].mark` from the global order counter `state.marks` (.282 K1). On `completed` the slip is moved to `{consumed:'guild'}`. Stores `result`, `tier`, `perf` (v2). |
| `quest.objective` | engine only (`latchEvents`) | `domain.js:374` | Latches a v2 objective once per (contract, objective); refused (audit) if contract not active, objective unknown or `state !== 'met'`. Stores `q.latched[oid] = {turn, minute, seq, at, by, perf}`. Owner kind `quest.status` (engine). |
| `quest.impossible` | engine only (`impossibleEvents`, `guild.js:1097`) | `domain.js:389` | Once per (contract, objective), only while active; `q.impossible[oid] = {turn, minute, cause, why}`. Pays nothing. |
| `quest.delivered` | engine only (`bookDelivery`, `confirmDelivery`, `delivery.js`) | `domain.js:412` | Delivery receipt, deduplicated by `receipt.key`; only while active. |
| `quest.party_work` | engine (`recordWork`, `party_rewards.js:29`) | `src/state.js:210` | Who worked under which source key (slot key, perf key, delivery receipt key). **Throws** if contract not active (fold failure). First write per source wins (`??=`). |
| `proof.checked` | engine (`completeContract`) | audit only | `{quest, ok, reason, mode}` – mode `v2_full`, `v2_partial`, `dungeon_clear`, `engine_count`, `goods`, `story_outcome`, `legacy_verification`, `count_short`, `not_cleared`, … |
| `quest.ready` | extractor delta → engine `finishReady` (`world.js:3498`) | `domain.js:440` | Story readiness note: `q.ready`, `q.ready_note`, `q.ready_alternative`. **Only a reminder for v2**; refused for counted hunts if short; legacy paths read it. |
| `quest.progressed` / `quest.detailed` / `quest.journey` | extractor/engine | `domain.js:404-455` | Notes/progress/journey (escort); story memory, not mechanics (except `journey` for legacy ESCORT). |
| `object.created` (slip, anchor thing), `object.marked` (slip seals), `object.consumed` (Guild takes thing/slip) | engine | `domain.js` object cases | Contract slip `obj.slip.<quest>` (`guild.js:146`), seals by `slipMarks` (`guild.js:867`). |
| `anchor.established` / `anchor.bound` / `anchor.found` | engine only | `anchors.js:63 applyAnchorEvent` | One anchor stock `s.anchors` for D (contracts) and G (world). Once per id / (id,key) / (id,stage,key). `anchor.found` has **no producer yet** (interface only). |
| `coin.changed` + `transaction.completed{from:'guild', quest}` | engine (`completeContract`) | `state.js` / `domain.js:484` | Payout; `transaction.completed` to pc is kept in `state.credits` (last 6) so story coin "counted out on the counter" is this coin, not new coin. |
| `xp.changed{quest}` | engine (`awardXp` in `completeContract`) | `state.js` | Quest XP, split over participants. |
| `party.claim` | engine (`settleQuest`, `claim`, `payClaim`) | `state.js reduceParty` | Party shares, custody for absent companions (User29 P12/ENT-453). |
| `dungeon.cleared` / `dungeon.reset` / `dungeon.slot` / `dungeon.party` / … | engine only (`living.js`) | `living.js:232 applyLivingEvent` | Clear credit is folded onto contracts here (`creditContracts`, `living.js:296`). |
| `cmd.completed` / `cmd.expired` | engine | audit | Conditional accept/turn-in/abandon resolved or expired at reply end. |
| `guild.promoted` | engine | `domain.js` | Promotion; `absoluteMismatch` checks `from` and `need`. |

Extractor deltas that relate to quests (content `deltas.json`, ownership `DELTA_WRITES`, `ownership.js:228-292`): `quest.offer`, `quest.detail`, `quest.progress`, `quest.ready`, `quest.close` (enum `completed|failed`), `listing.gone`. Writes only `quests` (story memory); gates: `quest.close` → `quest.status` only through `world.failed`; `listing.gone` → `guild.board`/`quest.status` only through `world.taken`; `quest.ready` → `party` through `quest.earned` (v1 only).

---

## 2. Contract record schema (as booked + as folded)

Booked by `bookBoard` (`guild.js:2150-2160`) / `bookVariable` (`guild.js:2124-2131`):

```
id 'quest.<slug>[_n]', title (≤80), kind 'guild_contract', client, giver null,
rank ('Novice'|'Proven'|…), level, qtype ('minor'|'standard'|'dangerous'|'major'),
payout_gold, reward '<n> gold', task (≤240), desired_end_state,
objectives: v1 [{id 'o1', verb GO|FIND|TALK|GET|GATHER|GIVE|DELIVER|USE|REPAIR|DEFEND|ESCORT|ATTACK|DEFEAT, what, qty, unit, where, delivery?, status 'open'}]
            v2 [{id, block REACH|RECOVER|(DEFEAT|CLEAR adapters), anchor 'a1', what, where?, status 'open'}],
proof: [{id 'p1', kind object|mark, what, qty, unit, on, consume}]  (hunts/clears/v2: [])
source: {board <hall id>, branch <settlement id>, listed {turn, minute, day}, profile?},
schedule {starts_at null, deadline null}   <- no deadline is ever set or read for Guild contracts
status 'listed', taker null, history [{turn, minute, status, at?, step?, by?, mark?}], details [], notes [], audit?
-- hunts (progressive boards): hunt {at, area, species, anchor, age 'adult'|'young', levels [lo,hi]}
-- counted profile, single numeric DEFEAT: count_rule 'killed'   (never 'killed_or_fled' from the board)
-- clearance: clear {dungeon, floor}, dungeon, floor (q.level/qtype forced to clearReference)
-- dungeon cull: dungeon, floor
-- v2 (terms_v 2): family 'reach'|'recover', anchors {a1: 'anchor.q.<quest>.a1', …},
   anchor_terms {a1:{disclose:'name'}, a2:{disclose:'spec', scope:['a1']}},
   tiers {full: [[ids]] (1–2 alternatives allowed by validation, booking always writes ONE), partial: null|{name, needs, share 50}},
   settle {full:{pay_gold, xp}, partial:{pay_gold floor 50%, xp floor 50%}|null, promotion 'full_only'}
```

Folded run-time fields: `shown {turn, minute}`, `taker`, `latched {oid: {...perf}}`, `impossible {oid: {...}}`, `clear_credit {dungeon, floor, instance 'l<n>c<cycle>', cycle, turn, minute}`, `deliveries [receipt]`, `party_work {source: [ids]}`, `standard_workers`, `progress []`, `notes []` (≤6), `ready`, `ready_note`, `ready_alternative`, `journey {since, from}`, `result 'full'|'partial'`, `tier`, `perf []`, `audit []` (≤5).

Integrity checks over a whole fold: `termsProblems` (`contract_terms.js:320`) – objectives in BLOCKS, anchors exist and right kind, 1–2 full tiers, partial strict subset, `settle` equals formula, latch only REACH and not before active, partial result only with partial tier, failed only with an impossibility. `anchorProblems` (`anchors.js:340`). Replay checker `tools/replay/mechanical_invariants.mjs` ("der Prüfer"): guild payout only with a completion in the same record and once (`:46-52`), amount = `settle[tier].pay_gold` or `payout_gold`, quest XP only once per (quest, member) and only for an active contract being closed (`:54-58`), `quest.status` `from` matches (`:63`), step allowed (`:66`), latch rules (`:90-93`), impossibility rules (`:102-112`), no second `quest.created` (`:119`), no repeated settlement (`:138`), clear turn-in only with credit (`:167`).

---

## 3. Lifecycle step by step

### 3.1 Publication (board)
- Board generator (one LLM call) → validated → `bookBoard` books `quest.created` per listing + `board.refreshed`. Payout fixed from here (`guild.js:2139` comment "The payout is fixed from here on").
- v2 terms: `variableListingWhy` (`contract_terms.js:148`) validates; `bookTerms` (`:249`) emits `place.created` for new sites (known `unknown`), `anchor.established` (reserved identity `obj.q.<quest>.<key>` for things), returns fixed `settle` (`settleOf`, `:231`; Quest XP computed once with the campaign's test factor, User30 .289 AP6).
- Level of v2 clamped to established danger span of its place (`:206-226`), audit noted. Clearance quest level forced to `clearReference` = lower bound of the level's boss span (ENT-169, `living.js:1127`, `guild.js:2208-2216`).
- Board profile (`boardProfile`, `guild.js:1353`): size 5; variable profile = `hunt = 5 - delivery(0) - dungeon(1 if any fitting near dungeon) - variable(1)`. **The dungeon slot is mandatory whenever a near Dungeon with a fitting level exists** – no check whether that level is currently cleared, or already under an active contract (see §6.5).
- Listings expire: on the first reading of a later day `postBoard` (`guild.js:2243`) calls `listingsGone(..., 'expired', 'board')`. `takenByOthers` exists but `taken_by_others_pct_per_day = 0` in content. The extractor's `listing.gone` can withdraw a listed notice, but not on its first-display reply and (c path) not as `taken_by_other` on the same Guild day (`world.js:2889-2925`).

### 3.2 Acceptance (`quest.accept`, `commands.js:2768`; `acceptContract`, `guild.js:211`)
Guards in order:
1. `pickQuest` among `listed|offered`; already active/completed → "NOTHING TO DO".
2. Listing must be `listed` **and listed today** (`listedToday`, c path).
3. Guild membership (if not: registration card at the hall, ENT-428).
4. Rank: `ranks.indexOf(q.rank) <= ranks.indexOf(member rank)`.
5. Location: at the Guild hall **of the board's branch** (`settlementOf(hall) === q.source.branch`), or a conditional `accept` on arrival at that hall via an earlier GO of the same message (`hallAhead`).
6. `acceptContract`: `activeClearConflict` (one active clear per `clear:<dungeon>:<floor>`, `guild.js:166`), `activeHuntConflict` (same counted targets: `population:<area>:<species>` or Dungeon `slot:<dungeon>:<instance>:<slot>`, `guild.js:174-209`), `activeObjectiveConflict` (v2 RECOVER exclusive key `object:<anchor>`, `contract_terms.js:297-310`), v2 thing already handed to the Guild or gone for good → listing withdrawn (`recoverableWhy`, `contract_terms.js:140`).
7. If never shown: emits `board.shown` + `boardPlaceEvents` (written notice handed over at the desk).
8. Emits `quest.status listed→active taker:'pc'`, board refiled without it, contract slip `obj.slip.<id>` (`for_quests:[id]`), fact `accepted_contract` with witnesses.
Board-level display warns "ALREADY ACTIVE under another contract" (`goalText`, `guild.js:528-566`).

### 3.3 Progress – the fulfillment primitives

**(a) DEFEAT / counted hunt – world hunt (`q.hunt.area` set; progressive boards)** – `huntWhyNot` (`guild.js:368`), `huntAllocation` (`:428`), `defeatTally` (`:308`):
A creature's end counts only if ALL hold:
- `sameFamily` with the hunted species (head noun + content same-kind words + same body plan/anchor; "Large Adder" for adder, never wolf for wild dog);
- habitat inside `huntRegion` = the Umland (countryside) of the hunting ground's town, else the named landscape, with every place below; **never inside a true Dungeon** (`inRegion`, `:354`);
- life stage equals contract's `age` (default adult; extractor's stated stage, else adult);
- adult: level ≥ window low bound (stronger counts); young-hunt: inside the window;
- end is an **engine combat outcome**: death fact with `source.kind==='engine' && source.encounter`, or `fled.encounter` (only where the count rule allows driving off – board hunts are `killed` only);
- party resolution non-empty (his fight, or observed after flight);
- **after the contract went active in log order**: `end_marks[id] > history.active.mark` (`living.js:323 sinceTaken`, .282 K1). Same-turn/minute order is resolved by the global mark counter, not by turn numbers.
- `huntAllocation`: each creditable end goes to exactly one contract (open count first, own ground, own species name, taken first) → overlapping hunts never count one kill twice (ENT-420).
- Kills narrated outside a fight, corpses found, kills by others never count. HUD explains misses (`huntMisses`, `huntHereText`).
- Individuals are made by the engine before the reply: `quarry.js chosenQuarry/findIndividual/quarryTrail` (a search for a population he holds a hunt for produces one animal with id+habitat or a trail; ENT-443/446/458: no PER roll, engine decides group size).

**(b) DEFEAT – legacy/Dungeon cull (no `q.hunt`)** – `defeatTally` else-branch: by kind (`cullKind`) or for people by role words (`peopleNamed`), in `areaOf(q)` (Dungeon+level by `entity.slot`, else the branch's realm), deaths not sourced from narration, `since` = **turn** of activation (coarser than (a): a same-turn kill before acceptance can count). Fled counts only with `killed_or_fled`/`drivesOff`.

**(c) CLEAR – clearance credit** (`living.js`):
- `clearEvents` (`:1034`): a level instance whose slots are all resolved emits `dungeon.cleared` **once per instance**; credit `'pc'` iff his side resolved ≥ half the slots or the guard/boss slot, else `'others'` (companies, which are simulated parties that take unmet slots: `partyEvents`, `:982`).
- Reducer (`:254`): only the first clear of the **current** instance counts (`current()` = event's instance id equals the standing instance); `credit==='pc'` → `creditContracts` (`:296`): every contract **active at that event, taker pc, no credit yet**, whose `q.clear` matches dungeon+floor gets `q.clear_credit = {dungeon, floor, instance, cycle, turn, minute}`. First credit stays forever (later resets or foreign clears change nothing).
- `clearDone` (`:1143`) → `{ok: !!q.clear_credit, text}`; texts: "not cleared yet" / "cleared by him before he took this contract; once the level renews…" / "cleared by another company; the contract stays his…".
- Foreign clear (ENT-344): never fails the contract, never removes the listing; the contract stays active over resets; he must clear a renewed instance himself.
- Reset (`cycleEvents`, `:898`): due at `cycle_start + reset_min` (`reset_days_by_rank`×1440 game minutes); the level he stands on is **deferred** until he leaves (no two instances share an id: `instanceId = l<n>c<cycle>`, `:154`); never during a fight. Survivors of a renewed instance get `entity.expired` (no death/credit/loot, `expiryEvents`, `:934`). Contract things and anchor-bound objects survive resets (`decayEvents`, `:952`, ENT-351 R5).
- Party work on a clear contract is recorded per slot key `dungeon/cycle/floor/slot`, only for individuals resolved after the contract went active (`:1041-1052`); `vestQuest` on a pc clear.
- Performance key `clear:<dungeon>:<floor>:<instance>` (`clearCreditKey`, `guild.js:160`); stable exclusive key `clear:<dungeon>:<floor>` (`clearKey`, `:155`).
- Revision: credit is folded from the event; a revision that removes the clear removes the credit.

**(d) REACH – arrival latch (v2)** – `objectives.js:139 latchEvents`:
- Runs over the **ordered events of the current record** (command phase: `turn.js:111`; reply phase: `world.js:560 latch()`, called before every dependent step: arrival at a hall, deferred turn-in, slip marks, and before each v2 goal claim).
- Latches at the first `scene.moved` with `d.at` whose lineage includes the anchor's place (anchor place or any place under it), **only if the contract was his active one at that event position** (`activeAt`, `:125` – acceptance in the same record counts by its position), **never at or after a halt** (`isHalt`: `pulse.rolled` with `halt`, or a trap that caught him; plus `haltAt` from world).
- `scene.moved` with a place has one writer: `bookArrival` (`world.js:4447`) / `arrivalEvents` (`arrival.js:102`) – authorized GO arrivals, PULSE stop points, forced moves; not a free extractor claim.
- Emits `quest.objective {state:'met', perf: 'reach:<place>:<turn>.<seq>'}`; latched forever (a transient state). Impossible only if the place is known `false` (false report).
- Party work for a latched objective = pc + members actually following at that move (`companyAt`, `world.js:408-433`).

**(e) RECOVER – bound thing in hand at turn-in (v2; PAUSED on new boards)** – `objectives.js:53-66`:
- Not latched; read at turn-in: `s.anchors[a].bound.self.ref` → object held by pc **or worn** (`wornByPc` = consumed 'equipped').
- `consumed === 'guild'` → "is with the Guild" (not met, not impossible); `goneForGood` (consumed by anything but guild/equipped) → impossible. Sale/hand-over is **not** impossible (GPT-D-02).
- Binding (`anchors.js:271 bindAnchorEvents`) requires: contract (or a contract referring to the anchor) active (`bindableNow`); not yet bound; `how ∈ {object.new, search, held}`; no halt; real thing not bound to another anchor; thing where he is (in hand, with a present person, or lying at/inside his place). D4 (ENT-431): for contract anchors any non-search find counts anywhere (`anywhere = owner quest && how !== 'search'`); the engine's own search only in the search area (`inScope`).
- Three binding paths: (1) engine search success at stake (`commands.js:2032`, PER check only for engine-hidden things, ENT-446); (2) extractor `object.new` with `anchor` field or `for_quest` (`world.js:4810 bindReported`), refused if a container is shut, name head mismatch, or a search of his failed this turn (`searchFailedNow`); (3) `heldEvents` (`recovery.js:78`): a thing that came into his hands in this record whose name matches (`namesThing`: head noun + another word, or `for_quest`), never bought, never slip/plate, exactly one candidate.
- Turn-in consumes the thing (`consume` → `object.consumed by:'guild'`), taking off worn gear first (`pieceReturn`).
- Recover family: `contract_terms.js:31 FAMILIES.recover`, `fullTiers` drops the REACH from the full goal (D4, `objectives.js:87`), REACH stays as partial option.

**(f) Legacy-only fulfillment modes** (`contractReady`, `guild.js:901`, `c` path): deliveries (`deliveryStatus`: receipts by `bookDelivery` at authorised GIVE/DROP with exact recipient/role/place, `delivery.js`), goods in hand (GATHER/GET), proof objects (`checkProof`), and `story_outcome` (`q.ready`). Not generated on the current profile: deliveries are suspended (`noDelivery` for COUNT/VARIABLE profiles; prompt line "New deliveries are suspended"), escort not generated.

### 3.4 READY
READY is **never stored**; it is computed:
- v2: `goalState(...).ready` = some full-tier alternative with every objective `met` (`objectives.js:100`).
- clear: `clearDone().ok` (= `q.clear_credit`).
- counted hunt: `countShort` empty (`contractReady` mode `engine_count`).
- legacy: delivery receipts / goods / proof / `q.ready` (+ `ready_alternative` for short counts on uncounted hunts).

Displays derived from it: slip seal `object.marked` by `slipMarks` (`guild.js:867`) after each reply on the c path and after local Guild routines (`guild_routine.js:72`): `READY`, `PARTIAL TIER REACHED — <name>`, `UNFULFILLABLE — <why>`, `OPEN AGAIN` (v2 only: seal follows state back and forth), `COMPLETED`, `SETTLED PARTIAL`. A v1 seal is set once (no OPEN AGAIN – fine because counts/credits are monotonic). `readyText` (`:648`), `questNotes` (`:630`, open-again projection of story notes, User23 R1), `goalText` (`:528`), HUD/catalog. "The slip decides nothing; it is read from the state."

### 3.5 Turn-in (`quest.turn_in`, `commands.js:2818`)
- `pickQuest` among active guild contracts; repeated turn-in of one completed today → "NOTHING TO DO — already turned in" (no error, no second pay).
- **Authorization = presence at ANY Guild hall** (`hallOf(s, s.scene.at)`: any place tagged `guild_hall` in his lineage) – not tied to the posting branch (acceptance is). No clerk presence check (desk staff only used for witnesses/report).
- Away from a hall: conditional `turn_in` if an earlier GO of the same message leads to a hall (`hallAhead`); also to a `guild_candidate` (a not-yet-known branch that only a narrated operating staffed desk can establish). On arrival (`world.js:4546-4590`) the latch runs first, then readiness is checked; a not-ready conditional is skipped and retried at the hall he ends at (`world.js:3200-3214`); unresolved conditionals `cmd.expired` (halt = expiry).
- v2 round trip (message takes him away and back): turn-in deferred to the hall he returns to, after the way's arrivals latched (GPT-D-01).
- HUD path `src/action_input.js:268-290`: refuses unless at a hall and `contractSettlement`/`contractReady` ok; previews payout via `previewCommand` on a private copy.
- `completeContract` (`guild.js:1017`): (1) `q.status !== 'active'` → refuse; (2) `proof.checked`; (3) consume v2 things (unequip first) / legacy proof; (4) pay `settle[tier].pay_gold` (v2) or `payout_gold` → `coin.changed` (absolute `value` + `delta`) + `transaction.completed{from:'guild', quest}`; (5) Quest XP: v2 `settle[tier].xp` unless **all** of its perf keys were already paid by another completed contract (`perfBase` strips the evidence suffix: same arrival/thing = no new performance; O7-A, ENT-123) – v1 `questXp(level, qtype)`; split over `party_work` participants alive (`splitPool`); (6) `settleQuest` party split with actual pool (`party_rewards.js:132`); (7) `quest.status active→completed {result, tier, perf}`; (8) fact `completed_contract`; (9) v2 report: desk staff learn his known facts about the anchors (`reportEvents`, `:997`).

### 3.6 Partial tier T1 (v2 only)
- Defined at publication: `tiers.partial {name, needs ⊂ full, share 50}`; `settle.partial` = floor 50 % of pay and XP (`contract_terms.js:231-239`, `PARTIAL_SHARE = 50`).
- `contractSettlement` (`guild.js:974`): full met → full (a partial choice is ignored); partial reached & full possible → only with explicit typed `quest.turn_in.partial === true` (cmd-1.10), otherwise refusal naming the option; partial reached & full impossible → turn-in settles partial (N3); nothing → refused.
- Promotion counts only `result === 'full'` (`promotion`, `guild.js:2293`; N14). No item at partial (O8-A).
- Reality on the current board: reach contracts have `partial: null` (prompt forces it); only recover had a partial ("the hut reached"). With recover paused, **T1 is currently unreachable on new boards**.

### 3.7 Abandonment (`quest.abandon`, `commands.js:2875`; `abandonGuild`, `:532`; `abandonContract`, `guild.js:251`)
- Active only. At a hall: `quest.status active→abandoned`, slip consumed by Guild. Away: abandoned immediately, slip stays with him (or conditional on arrival at a hall ahead).
- Never pays, never XP, no promotion credit; a reached partial tier is **not** settled unless the same message also contains `quest.turn_in partial:true` (then the abandonment books nothing of its own, O4-C).
- Exclusive keys are freed by the status change (conflict checks read `status === 'active'`).

### 3.8 Failure / impossibility
- v2: `impossibleEvents` (`guild.js:1097`) each c-path reply: `quest.impossible` once per objective with cause (`object.consumed …` or `place.updated known:false`); if no partial tier reached → `quest.status active→failed by:'impossible'`; else stays active for T1. Story cannot fail a v2 contract (firewall `guild_failure`, `firewall.js:320-325`).
- v1/legacy: **the story can fail it**: extractor `quest.close status:'failed'` → gate `world.failed` → `quest.status` failed (`world.js:3466-3481`; delta summary: "a Guild contract only as failed (it became impossible)"). No engine check of an actual impossibility for counted hunts or clearances.

### 3.9 Expiry
- Listed: daily turnover (first reading of a later day) → `expired` (`postBoard`). Same-day board stays stable for him (story "taken by other" refused on c path).
- Active: **no deadline, no expiry**. `schedule.deadline` is always null. GUARD/time windows are PLAN (Fachplan D D3).

---

## 4. Payout idempotency – the layered protection

1. **Single code path**: only `completeContract` pays Guild money; called from desk turn-in, conditional turn-in on arrival, deferred turn-in at end of reply, HUD/local routine (same handler via `previewCommand`/`guildRoutine`).
2. **State guard**: `q.status !== 'active'` → refuse. Because `emit` applies each event immediately (`world.js:408`, `runtime.js:946`), a second turn-in in the same turn sees `completed`.
3. **Reducer guard**: `QUEST_STEPS` + `questStep` 'same' no-op / 'refused' audit (`domain.js:89-100`, `:340-350`) – a duplicated `active→completed` cannot change anything.
4. **Fold guard**: `absoluteMismatch` (`host.js:107`): `quest.status` with `from` must match the folded status; `coin.changed`/`xp.changed` carry absolute values that must equal before+delta → a missing earlier booking (deleted message) stops the fold (`foldBlock`, nothing new booked until the player restores or truncates).
5. **Record placement**: a desk turn-in is booked in the **player message's** record (command phase); swiping/regenerating the narrator reply reuses that record (`runtime.js:1159-1163`) – no re-run, no second payment. Conditional turn-ins on arrival live in the reply record; each swipe has its own record, only the active swipe is folded.
6. **Replay checker** (`mechanical_invariants.mjs:46-52`, `:138`): one guild settlement per quest, amount = fixed tier amount.
7. **XP dedup across contracts** via perf keys (v2 only).
8. **Kill/credit dedup**: `huntAllocation` (one end → one contract), clear credit only first per contract and only first clear per instance, delivery receipts with `key`, `capacity`/`origin` provenance (`delivery.js:270-289`: never credit ambiguous cargo to several contracts), anchor bound once, objective latched once, impossibility once, `quest.party_work` first-wins per source, party `claim` ids `<quest>/<who>`.
9. **Story coin dedup**: `state.credits` lets the world applier read a narrated "the clerk counts out 60 gold" as the engine's payout, not as a gift (`domain.js:494-502`, `world.js coin.gift`).
10. **Preview without booking**: HUD/turn-in conditional uses a dry run on a cloned state (`commands.js:2858-2864`, `src/action_input.js:281`).

There is **no separate receipt ledger / unique payout key**; idempotency is "status machine + fold-from-events + absolute-value checks + one producer". This is sufficient as long as every new quest type keeps the single `completeContract` path.

---

## 5. Edit / swipe / regenerate / reload / delete

- Events live in `msg.extra.avereth.events` (`host.js:30-49 rec/setRec`), mirrored per swipe in `swipe_info[swipe_id].extra` (`syncSwipe`). State = `foldChat(chat)` from `emptyState()` every time (`host.js:179`); the UI projection is a verified cache only (`src/ui/projection.js`).
- `messageEvents` (`host.js:51`): ignores inactive messages, `avereth_unplayed` messages, and **replies whose `text_hash` no longer matches `msg.mes`** (an edited reply contributes nothing until re-extracted).
- Revisions (`src/v4/revisions.js`): each message carries the parent key (index/swipe/hash of the message it was played on); `reconcileRevisions` marks successors of a changed ancestor `avereth_inactive` ("Inactive revision / inaktiver Verlauf"); restoring the exact text re-activates them.
- `onEditedV4` (`runtime.js:1739`): edited reply → re-extraction (`processReplyAny`), old record archived in `avereth_edits` and restored on exact text restoration; edited player message → `avereth_unplayed` (events dropped) + successors inactive; payment/HUD/party records with changed input → `inputRecordError` refusal (protected edit).
- Swipe (`onSwipedV4`, `runtime.js:1717`): select swipe's record, reconcile ancestry.
- Regenerate: the player record (incl. desk accept/turn-in) is reused if its fold is whole; only the reply (world application: latches, conditionals on arrival, clears from the reply's fights) is new.
- Mid-chat delete: no revision link → fold continues but `absoluteMismatch` (coin/xp/quest.status from/promotion need/encounter id/level-ups/growth sources) turns the gap into a fold failure → `foldBlock` notice ("BLOCKED — … Load a valid saved state, or deliberately delete the messages from N onward"); `foldChat` uses a staged transaction for party/negotiation/payment-card records.
- Reload: same fold; persistence `action_persistence.js` saves with `avereth_save_revision`, refuses stale snapshots and verifies by read-back.
- Determinism: board stored as events (no reroll), dungeon draws hashed from seed/dungeon/cycle (`living.js:47-50`), dice stream position stored (`rng_to`).
- Consequence for contracts: every lock-in (latch, binding, clear credit, receipt, payout) is an event of some message; removing that message's events by a revision removes the lock-in on the next fold. The Fachplan D §3.5/§9.4 statement "Swipe, Regenerate, Edit und Löschen verwerfen sie mit" is IMPL.

---

## 6. What prevents the narrator from claiming completion (and remaining holes)

Guards (IMPL):
- **Prompt rule** `CONTRACT_V2_RULES` (`guild.js:843`): never call a contract fulfilled/settled/paid without the engine's line; things are not found until his own actions find them; contracts bring no monsters of their own.
- **Ownership** (`ownership.js`): `quest.status`, `quest.delivery`, `guild.board`, `guild.standing`, `anchors`, `dungeons`, `pc.coin`, `pc.progress` are engine-owned; extractor deltas reach them only through gates that the world applier grants after its own check (`OWNERSHIP_ASSERT` throws on violation in assertion mode; `world.js:408-420`).
- **Firewall** (`firewall.js:298-330`): `quest.close completed` for Guild contracts refused (`guild_completion`); `quest.close failed` refused for v2 (`guild_failure`); `quest.progress done` of a turn-in objective refused; `quest.detail` that alters payout/rank/promotion refused; free facts overriding a known contract's payout/status refused (`engine_owned_fact`, `:367`).
- **Goal claims** (`world.js:519-535`, `finishReady` `:3498-3590`): v2 `quest.ready`/`progress done` deferred until after the latch, refused with a correction naming what is still open; counted hunts refuse any `quest.ready` while short ("This fixed hunt requires its published engine count; narrative alternatives do not complete it"); clearance refused unless `clearDone().ok`; escort requires `q.journey` and not on the open road; delivery refused while cargo still in his hands or hand-over not booked; `depends_on` citations must be accepted earlier lines (`world.js:1914-1919`).
- **Free-text stores** stripped of engine clauses (`stripOwned`, `ENGINE_STATUS`/`ENGINE_MONEY`, `ownership.js:303+`); `statusCorrection` tells the next reply the engine's status (`guild.js:608`).
- **Overreach**: an acceptance/turn-in the reply shows that PLAYER ACTIONS did not book → `overreach.noted` (extractor rule in `deltas.json`).
- **Things**: reserved identities are invisible until bound; a mere mention or a report elsewhere is no find; bought things never bind; failed search blocks a story find; shut containers block (`recovery.js`, `world.js:4810-4870`).

Holes / weak points (for redesign):
1. Legacy contracts can still be **completed by story readiness** (`contractReady` mode `story_outcome`) and **failed by story** (`quest.close failed`). Not reachable from new boards today, but any new quest type that falls back to v1 verbs inherits this.
2. Legacy cull `since` uses turns, not order marks (`guild.js:309`), unlike world hunts.
3. Turn-in at **any** Guild hall (not branch-bound); a narrated "guild_candidate" desk can become a hall.
4. `quest.ready` of v1 can still vest party claims (`quest.earned`, `world.js:3580-3588`).
5. Board mandates one clearance slot when any fitting Dungeon is near, regardless of cycle state → already-cleared levels are offered (with only a text note, `goalText` `guild.js:541-546`, User30 .289 B6/C30-17). No check against `activeClearConflict` at board time except a display tag.

---

## 7. Reusable generic primitives (what exists to build new quest types on)

| Primitive | Where | Status | Reuse potential |
|---|---|---|---|
| Objective block evaluator `evaluate(s, content, q, o) → {met, impossible, why, evidence, perf}` | `objectives.js:44` | IMPL (REACH, RECOVER, DEFEAT adapter, CLEAR adapter) | The intended extension point: each new block = one pure reader + optional latch. Closed list `BLOCKS` in `contract_terms.js:29`. |
| Latch over ordered events with acceptance position and halt cutoff | `objectives.js:139`, `LATCHING = {'REACH'}` | IMPL for REACH | Any transient condition (FIND a person, BRING arrival with someone, witness an event) can reuse `activeAt` + halt rules. |
| Tiers: `full` = 1–2 alternative objective sets, `partial` T1 | `contract_terms.js:283-287`, `objectives.js:100`, `termsProblems` | Schema/validation/settlement IMPL for 2 alternatives; **booking always writes one** | Multiple solution paths (e.g. "kill the beast OR drive it off and reach X") already supported by `goalState`/`contractSettlement`. |
| Fixed settlement `settle {full, partial}` with perf-key XP dedup | `contract_terms.js:231`, `guild.js:1040-1046` | IMPL | Generic for any v2 family. |
| Exclusive keys per objective | `contract_terms.js:297-310` | IMPL (RECOVER only) | Extend for person/entity anchors (`person:`, `entity:`). |
| Anchor stock (site/object), reserved identity, single binding check, scope, audiences | `anchors.js` | IMPL; `anchor.found`, world anchors (`anchor.w.*`) are interface-only (no producer) | Person/creature anchors (`FIND`, `DEFEAT_ONE`, `BRING`) are PLAN D1b/D2. |
| Impossibility finder + auto-fail without partial | `guild.js:1097` | IMPL | Generic over blocks' `impossible`. |
| Population hunt credit (family, region, stage, level window, engine-end, after-active mark, allocation) | `guild.js:368-466`, `population.js`, `quarry.js` | IMPL | The robust "kill N of X in region" primitive; basis for monster hunts, ambush, "occupied ruin" if expressed as population + area. |
| Living-Dungeon level instance + clear credit | `living.js` | IMPL | "Clear level N"; generic "resolve all encounter slots of an instance" could serve occupied ruins if a ruin were a (non-cycling) living site. |
| Delivery receipts (recipient by name/role at exact place, cargo provenance) | `delivery.js` | IMPL but delivery generation suspended | HANDOVER/BRING basis (PLAN D2a). |
| Escort journey (`quest.journey`) | `domain.js:450`, `world.js:3550-3565` | IMPL legacy | Weak (story-readiness based). |
| Party work by source key | `party_rewards.js:29`, latch/receipt/slot hooks | IMPL | Any new block just passes its perf key. |
| Slip seals as projection | `guild.js:867` | IMPL | Generic UI for any block. |
| Search-at-stake engine check (PER only for engine-hidden things) | `commands.js:2005-2040` | IMPL | Investigation clues/hidden places (`anchor.found located`) would plug in here. |

PLAN-only blocks (Fachplan D §3.3, `<Doku-Repo>/recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md`): `FIND` (person, D1b), hidden `REACH` (localisation, D1b), `BRING` (D2), `HANDOVER` (D2), `DEFEAT_ONE` (D2, with N7 set filter against population hunts), `GUARD` (D3, deadline), `LEARN` (D3, knows a secret fact). Also PLAN: item rewards (§8.6, D2), deeds (§12), causal follow-up contracts (§11.2, N10).

---

## 8. Docs vs code – contradictions and drift

1. **Register is stale about A0**: ENT-431 (D4), ENT-442 (N9-04 recover pause) and QUEST-15 say "nur Experimentstand … nicht im regulären Stand A0 `851f6278`". In A0 `2d6d393d` the commits `74c12d66`, `670d8bfb`, `b7dc9559` are ancestors; `recovery.js`, the `paused` flag and `tests/v4/n9_recover_paused.test.js` are present. `03_AKTUELLER_PROJEKTSTAND.md` (line 13) confirms the experiment line became A0 standard on 14.12. → RECOVER pause and D4 rules are **IMPL in A0**.
2. Fachplan D §3.3 DEFEAT perf key `kill:<entity>` – code DEFEAT adapter returns `perf: null` (`objectives.js:67-70`). Only v2 uses perf; hunts/clears are v1 → no cross-contract XP dedup for kills (huntAllocation prevents double counting, but XP is per contract).
3. Fachplan D §3.3 CLEAR perf `clear:<d>:<f>:<cycle>` – code uses instance id (`l<n>c<cycle>`), consistent with the Ergänzung 01.12.2026 (no global cycle number).
4. Fachplan D §3.3 RECOVER "unauffindbar festgestellt" as impossibility – not implemented; only consumed-for-good.
5. Fachplan D §6.3 binding "nur im Suchbereich" – superseded in code by D4/ENT-431 (story finds anywhere; engine search stays in area).
6. Fachplan D §3.4 amounts in `pay_cp` – code `pay_gold` (gold-only currency).
7. Fachplan D §8.5 "Neues Ortswissen der Gilde … als guild-Record vermerkt" – not implemented; code comment says D1a sites are the Guild's own places (`guild.js:991-996`).
8. Fachplan D §9.3 "bei teilweise überlappenden Mehrzielverträgen … keine doppelte Vollvergütung und kein pauschaler Verlust sämtlicher XP" (GPT-D-04) – code gives full XP if **any** perf key is fresh, 0 only if all were paid (`guild.js:1045`): partial overlap → full XP (simple rule; acceptable for 1-objective contracts, an issue for multi-objective).
9. Fachplan D §3.4 allows 2 full alternatives – code validation allows it, booking never creates it (generator schema has no alternatives).
10. ENT-436 (E2: hand the quest item to the clerk = turn-in), ENT-440 (E6: buying the actual quest item binds), QUEST-18 (binding of a picked-up item): DECIDED/NOT IMPL; prerequisites for un-pausing RECOVER (ENT-442).
11. Kanon/`rules.json guild.contract` text still says "the Guild accepts a turn-in once the story has credibly achieved the contract's desired outcome; posted proof is … not an exclusive token checklist" – true only for legacy; current families are strictly engine-verified.

---

## 9. Failure-mode → guard map (from history in comments)

| Past failure | Guard (file:line) |
|---|---|
| False completion by story ("contract registered, payout 60" while still listed) | firewall `guild_completion`, `stripOwned`, `statusCorrection`, ownership gates |
| Trophies taken as count (4 leg pairs from 3 kills) | `contractReady` count first; trophies are loot (`guild.js:901-967`); counted hunts ignore proof |
| Kill counted that happened before acceptance / same turn | `sinceTaken` order marks (`living.js:323`, .282 K1) |
| One kill counted for two hunts | `huntAllocation` (ENT-420) |
| Clear credit lost after 24 later clears | credit folded on contract (`creditContracts`, ENT-350) |
| Foreign clear failed the contract / removed listing | ENT-344: foreign clear changes nothing (`living.js:1016-1033` comment) |
| Two instances of a level sharing a key (deferred reset) | instance ids `l<n>c<cycle>` (ENT-348) |
| Contract things deleted by dungeon reset | `decayEvents` skips `for_quests`/anchored (ENT-351 R5) |
| Duplicate `quest.created` overwrote progress | reducer keeps prior (F0/.282 K1, ENT-340) |
| Any status jump (e.g. completed→active) | `QUEST_STEPS` in reducer (R2) |
| Board places known before reading | `board.shown` + `boardPlaceEvents` (R1, ENT-351) |
| REACH latched before acceptance or behind a PULSE halt | `activeAt`, `isHalt`, `haltAt` (GPT-D-01) |
| Turn-in in same reply before arrival latched | `latch()` before arrival desk handlers and deferred turn-in |
| Quest item never "found" because found next door / copy | D4 `anywhere`, `heldEvents`, `for_quest` binding (ENT-431) |
| Hand-over to clerk became a gift → unfulfillable | OPEN (QUEST-16/ENT-436) |
| Picked-up item not bound | OPEN (QUEST-18) |
| Party share paid twice by hand after arrival payout | `settlementSplit` told at once (OR282-C03), `settledShares` |
| Partial tier paid automatically / by abandon | `contractSettlement` explicit `partial` flag; abandon pays nothing (O4-C) |
| Deleted mid-chat booking silently restored by absolute values | `absoluteMismatch` → `foldBlock` (.281 T6, ENT-367) |

---

## 10. Key numbers / constants

- Board size 5 (`rules.guild.board.size`); profile `count_hunt_clear_v`: 3 hunts + 1 clearance + 1 variable (or 4 hunts + 1 variable without a fitting Dungeon); deliveries 0.
- Rank levels: Novice 1–14 (= power rank F), Proven 15–29, Veteran 30–44, Elite 45–59, Master 60–74, Grandmaster 75–89, Legend 90–104.
- Payout guide (gold): Novice 30–600, Proven 100–800, Veteran 300–1500, Elite 800–4000; F hunt guidance L1–3 30–80, L4–7 90–180, L8–11 200–3xx (outdoor_boards.Novice.payout).
- Variable payout factor: reach 0.6–0.8 × hunt guide; recover 0.7–1.0 (paused).
- `PARTIAL_SHARE = 50` (floor). `promotion_contracts = 5` full results of current rank + power-rank minimum. Registration fee 20 gold.
- `taken_by_others_pct_per_day = 0`. Variable anchors ≤3, objectives ≤3.
- Legacy Novice required hunt levels `[[4,7],[8,14]]` + intro L1 (closed profile; open profile skips except first board intro hunt, ENT-377/384).
- `RECENT_DONE_DAYS = 3`, `RECENT_DONE_MAX = 5` (recently completed in board prompt, User29 P31).
