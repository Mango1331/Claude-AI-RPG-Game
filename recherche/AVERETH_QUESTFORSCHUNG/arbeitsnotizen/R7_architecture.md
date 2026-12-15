# R7 – Architecture: engine/narration pipeline and quest hook points (A0 .292)

Researcher R7. Read-only study. Sources:
- Product: `<A0-Checkout>` (A0, commit 2d6d393d, build 4.3.0-c.6.6.292)
- Docs: `<Doku-Repo>`

Status tags used below:
- **[IMPL]**: implemented in A0 code.
- **[PLAN]**: only planned in docs.
- **[PAUSED]**: decided, but paused.
- **[CONTRA]**: docs and code disagree.

---

## 0. Version vector (03_AKTUELLER_PROJEKTSTAND.md, checked against code)

| Component | Version | Code anchor |
|---|---|---|
| Engine | 4.3.0-c.6.6.292 | manifest / 03 doc |
| Planner | plan-c0.9-p03 | `src/v4/planner.js` `PLANNER_VERSION` |
| Narrator contract | 4.3.0-c.6.6.288 | 03 doc |
| Extractor | extract-6.2-exp-u30 | `src/v4/extract.js` `EXTRACTOR_VERSION` |
| Deltas vocabulary | delta-2.2-exp-u30 | `content/deltas.json` |
| Board | board-5.9 | `src/v4/guild.js` `BOARD_VERSION` |
| Commands | cmd-1.12-exp-arch1 | `content/commands.json` |

Architecture status:
- The user declared the new architecture the official standard on 14.12.2026 (testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md §7, on .289/9bef629d). The architecture reference is d53ae656 (03 doc).
- A0 = branch `experiment/211-openrouter-helper-single-runner` at 2d6d393d. It carries the .292 atlas, trade .291 and Bühne IV Plus.
- The 03 "Quests" row says: "Forschung mit Claude vorgesehen, kein fertiger Fachplan oder Produktauftrag" (source: `recherche/DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md`).

---

## 1. The per-turn pipeline

### 1.1 Canonical header [IMPL]

`src/v4/turn.js` L5-6:

> player message -> interpreter (LLM, host) -> agency guard -> command handlers (engine) -> PLAYER ACTIONS / narrator (pure prose) -> extractor (LLM, host, in the background) -> firewall -> world handlers (engine)

The module is pure: "the same state and answers give the same events, so swipes, regenerations and the fold never re-decide anything."

The "interpreter" is now the **semantic Planner** (runtime path C, `src/v4/planner.js`). The old V4-A interpreter (`src/v4/interpret.js`, interp-4.6) is still present:
- It supplies vocabulary, schema and examples to the planner.
- `runtime.js` still holds a legacy interpreter path.

### 1.2 Stage by stage (runtime.js)

**1. Pre-generation, `prepareGenerationAsync`** (`src/v4/runtime.js` L987). Called by the ST generation hook before the narrator runs.
- If the player message already has a record (swipe, regenerate or continue), the record is **reused**. Exceptions that are retried: a failed planner, and a failed board that is not an arrival board.
- `closeLatePending`, then a `foldBlock` check (`src/host.js` L234). If the campaign record cannot be rebuilt, everything stops: "BLOCKED — the campaign record could not be rebuilt…".
- Routes:
  - `#go`;
  - native `#party`;
  - HUD roleplay;
  - **planner path** (`plannedTurn`, L358);
  - v3 combat route;
  - legacy interpreter path.
- Ends with `turnBlock` → `turnContext` (`src/host.js` L333). That is the narrator's engine block.

**2. Planner P** (`planMessage`, runtime.js L230; `plannedTurn` L358).
- Builds the catalog: `buildCatalog` with caps and mentions, plus ctx.
- `PLANNER_ROLE`: "You never decide or describe an outcome."
- It outputs typed commands that quote the player's words. `MECH_TYPES` = use_skill, ability_world, move, sidestep, flee, stealth, attempt, other, clarify.
- Contract rules (`CONTRACT_RULES`, planner.js L166):
  - `quest.turn_in` only at a hall;
  - the abandon vs turn_in distinction;
  - slip vs quest id.
- Further rules: `HANDOVER_RULES`, `ORDER_RULES` (`needs`/`seq` = coupled steps), `RELATION_RULE`, `UNLISTED_RULE`.
- Afterwards:
  - `guardCommands` (`src/v4/agency.js`);
  - `narrowConsent` (`src/v4/interpret.js` L371): a repair may only *narrow* authority;
  - `announcedAbandon`;
  - `implicitBoardRead`;
  - `mapPlan`;
  - `executeMappedTurn` (L567).

**3. Engine execution, `executeMappedTurn`** (runtime.js L567).
- Combat goes through the v3 `playerTurn` (`src/engine.js`) with crowd/unlisted.
- Story turns go through `storySequence` (`src/v4/turn.js` L78), which runs in this order:
  1. `turn.begun`, `cmd.interpreted`;
  2. `syncEvents` (living dungeon cycle);
  3. `commandSequence` (`src/v4/commands.js`): accept, turn-in, go, pay, buy, board.read…;
  4. `syncEvents`;
  5. `heldEvents` (`src/v4/recovery.js`, ENT-431);
  6. **`latchEvents`** (`src/v4/objectives.js`, the REACH latch) + `recordWork`;
  7. clarify handling;
  8. `outcome.recorded`.
- `outcome.recorded` carries: actions, resolutions, `expected_keys`, auth (`go`, `gos`, `pulse`, `timeCap`, hint…), booked, board, `search_checks`, `present_at_start`, `scene_at`, `engine_lines`, occasions, `known_at`, desk, coin.
- Board around the story sequence: `boardFor` (L797) → `generateBoard` (L870, LLM) before `storySequence`. After arrival: `arrivalBoard` (L826) → `generateBoard` → `postArrival`.
- `withGrowth`: Forge LLM call for skill/class names, only on growth.

**4. Narrator N.** This is the normal ST main generation, not a runtime.js call.
- It receives the `turnBlock`: engine lines, ACTIVE QUEST MEMORY, `boardState`, rules, corrections of the last reply, and `endBridge` (`src/v4/turn_end.js`).
- It writes free prose within those limits.

**5. Reply processing, `processReplyAny`** (runtime.js L1256).
- Strips reasoning and computes `text_hash`.
- An empty reply → extraction `skipped`. Otherwise extraction `pending`, and the reply is shown immediately.

**6. Extractor X** (`runExtraction`, L1423). Runs in the background.
- One call. One **emergency retry** with a reduced contract (person, creature, object, place, halt, dead).
- Output is JSON Lines, one line per delta (Arch-Paket 4, extract-6.0).
- The request (`extractionRequest`, L1321; `extractorUser`, `src/v4/extract.js` L200) holds: CATALOG, PLAYER MESSAGE, PLAYER ACTIONS, ANSWER LINES, REPLY, QUEST OUTCOME CHECK.
- If both attempts fail, `failedExtraction` (L1528) still applies the standard results (default arrival etc.).

**7. Firewall + world handlers.**
- `applyExtraction` (L1566) → `replyTurnV4` (`turn.js` L165) → `applyWorld` (`src/v4/world.js`).
- The firewall checks every line (`src/v4/firewall.js`) and re-checks per step in world.js.
- After the reply is applied, world.js calls `heldEvents`/`latchEvents` again (world.js L563-565). REACH can therefore latch on *narrated* arrivals too, through the extractor's place/halt lines and the default arrival.

### 1.3 Model calls per turn

| Call | When | Budget (runtime.js L75-81 `LLM`) |
|---|---|---|
| Planner P | every story turn, unless the record is reused | temp 0.1, 2,000 tokens |
| Narrator N | every turn (ST) | ST profile |
| Extractor X | every non-empty reply | temp 0.1, 4,000 tokens |
| P repair / recovery | invalid, empty or ran-out output; hint repair | up to ~3 P calls in the worst case (one repair on invalid output; transport retry `plan_recovery`; "ran out" retry; empty twice → maxTokens 4,000) |
| Board generator | `board.read`, or arrival at a guild hall when the board is stale | temp 0.6, 3,000 tokens; up to 2 attempts |
| party_decision | party control | maxTokens 200, temp 0.3 |
| Forge | growth (skill/class names) | temp 0.6, 1,500 tokens |
| X emergency retry | X failed | 1 |
| Old interpreter | legacy path only | temp 0.1, 2,500 tokens |

**A typical story turn = 3 calls (P, N, X).**

Measured costs:
- Context sizes (docs/TESTS.md, Arch-P5): extractor 69,409 → 45,875 chars per request; planner ~58k chars; combat planner ~29k; narrator block ~2,783 tokens. Estimated total per turn (P+X+N) ~114k chars.
- Board (`recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md` §5.4/5.5): the request is 14,113 chars; the variable slot adds 798 tokens; the U26 board call took **167.5 s**. "The 60 s/turn target is not reliably met."

Canon budget rule (`02_DESIGN_KANON.md` §2 L95-105 and the "Abgrenzung" under the architecture direction): "Keine zusätzlichen Modellaufrufe" / "Keine Verpflichtung zu neuen Modellrollen oder zusätzlichen regelmäßigen Aufrufen." **Any quest redesign has to fit inside P, N, X and the existing board call.**

---

## 2. How intent becomes events

- **Only the planner turns player words into commands.** The engine handlers turn commands into P events before the narrator writes. Questions, hypotheses and quotes are not actions (canon §2).
- **Quest commands** (`content/commands.json`, cmd-1.12-exp-arch1):
  - `quest.accept` (`quest` nullable);
  - `quest.turn_in` (`quest`, `partial`);
  - `quest.abandon`;
  - `board.read` (`rank`);
  - `guild.register`, `guild.promote`;
  - `intent.set`, `intent.drop`, `journey.continue`.
  - Note: the `quest.accept` summary still says "a job someone offers him". `commandVocabFor` (interpret.js) rewrites it when private quests are off.
- **Player goals** (`src/v4/intents.js`): `intent.set`/`intent.drop` with `seek`. Only player commands create goals. They are reached on arrival (`reachedEvents`); world.js `place.reported` (L2600 ff.) ends a `seek` intent by a name match when a place is found. `continueOptions` includes the quest journey.
- **Auth envelope.** `outcome.recorded.auth` = `go`, `gos`, `pulse`, `timeCap`, hints. These are *opportunities*, not bookings, for what the reply may narrate. Coupled travel (`needs`/`seq`) executes dependent P steps before narration (ENT-412).
- **Default arrival.** For an authorized GO the engine assumes arrival; the extractor reports only a `halt` (deltas rule 10; Arch-P4).
- **Envelope** (`src/v4/envelope.js`, Gen 3.5): `mayOpenFight` and `mayTake` give the narrator its limits (`envelopeBlock`), and the world applier checks the same functions.

---

## 3. Protected vs free deltas (P/D/V/S)

### 3.1 Plan

`recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13.1, ENT-411 [IMPL in A0 since 14.12.2026]:
- **P, protected:** time, rolls, combat, HP/XP/loot, skills, money, possession, trade, consent, binding agreements, **quest acceptance/count/turn-in**, membership, dungeon structure. Only the engine books these.
- **D, durable:** identity, home, knowledge, memories, threads. Append-only.
- **V, mutable:** attitude, presence, away. The latest narration wins.
- **S, scene detail:** never booked.

Boundary rules (§13.2.1):
1. Opportunity yes, booking no.
2. Values only from the engine.
3. **Quest value only via engine identity.** Reserved IDs; similarity or a name match fulfils nothing.
4. P references are never guessed or snapped.

Plus: "a repair may only narrow player authority, never widen it". This comes from two Codex P errors: a planner repair that widened price consent, and a role word that authorized the wrong recipient.

### 3.2 Extractor vocabulary

`content/deltas.json`, delta-2.2-exp-u30. Line types:
- person, gone, creature, dead, object, object_moved, place, dungeon, passage, halt, position, aware, hostile, intent, fact, learn, attitude, memory, thread, time, recover, party, overreach, feature;
- P-input lines: offer, bid, coin.gift, coerce, quest.offer, quest.detail, quest.progress, quest.ready, quest.close, listing.gone.

`P_TYPES` (extract.js L333) are never snapped.

Quest-relevant rules (0-29):
- 1: PC decisions are never deltas.
- 2: overreach list.
- 5: "Official Guild contracts come only from the engine's BOARD" (overreach `guild_listing`).
- 7: first board reading.
- 9: report places sparingly.
- 10: arrivals by default.
- 13: `quest.detail` may not alter payout, rank, XP or status.
- 19: GATHER resources with `for_quest`.
- 20: proof is narrative guidance.
- **21: MUST emit `quest.ready` when the desired end state is clearly achieved.** The `quest.ready` summary reads "memory/readiness only, not completion, payout or XP".
- 22: escort.
- `quest.close`: guild contracts only as failed; v2 never by the story.

New campaigns (`worldVocab`, extract.js L25): without private quests, `quest.offer` is dropped and the **FREE HELP** rule is added: "Never create private quests or job ids… Helping earns no automatic Quest XP or payout."

### 3.3 Firewall for quests

`src/v4/firewall.js`:
- Authority table (L5-10): player_command / engine_resolution / board_generator / narrator_delta.
- Quest cases (L291-335):
  - `quest.offer` from the guild → reject `guild_listing`;
  - a `quest.detail` that alters mechanics → reject;
  - `quest.ready` → **allowed** ("story-owned readiness");
  - `quest.close` completed → reject `guild_completion`; v2 failed → reject `guild_failure`;
  - `quest.progress` "done" on a turn-in objective → reject;
  - board-failure facts → reject `board_availability`.

In world.js:
- `private_quests_disabled` reject (L1907);
- `quest_dependency` (`depends_on`);
- `questClaim` (L3438);
- `finishReady` (L3578). **For v2 contracts, `quest.ready` is only a reminder and vests nothing.**

### 3.4 Implication

Today only the engine settles guild contracts:
- `contractReady` (`src/v4/guild.js` L901), modes:
  - v2 → `goalState`;
  - `dungeon_clear` → `clearDone`;
  - counted hunt → `engine_count` (`count_rule` killed / killed_or_fled);
  - delivery/goods;
  - **legacy `story_outcome` (`q.ready`) and `legacy_verification` (proof)**. These still exist for old contracts. [CONTRA-risk: the reliability rules say a story claim never vests, but the legacy path still lets `q.ready` vest for non-v2 story-outcome quests.]
- `contractSettlement` L974, `completeContract` L1017, `impossibleEvents` L1097.
- `slipMarks` L867: READY / PARTIAL / UNFULFILLABLE / OPEN AGAIN / COMPLETED / SETTLED PARTIAL, as `object.marked` events on the slip.

---

## 4. How the narrator is constrained about quests and the board

All in `src/context.js` unless noted:
- **`boardState`** (L1035): before reading, the narrator gets only the count and general kinds. The kind classifier maps clear → "Dungeon clearance"; DELIVER → "delivery"; DEFEAT → "hunt"; anything else → "other job". This implements ENT-406 / QUEST-06 (.287). Reading makes a notice *known*, not *available*.
- **OFFICIAL GUILD OFFERS** (L1210): "Only [listed] contracts are selectable… With no listings invite a board reading; invent none. Private NPC jobs and rumours remain possible, clearly separate from official listings. A [listed] contract becomes Alaric's only by an ACCEPTS line…"
- **ACTIVE QUEST MEMORY** (L1318-1345) with v2 short lines (`contractShortLine`).
- **`pursuedHere`** scene core: at most 2 contracts.
- **QUEST PLAY**: "only when the current scene/action is actually pursuing a nontrivial active Quest, let that Quest develop at least one causal, meaningful complication… Combat is not required."
- **`CONTRACT_V2_RULES`** (`src/v4/guild.js` L843): "a contract's thing is not found until Alaric's own search or actions find it… A contract brings no monsters of its own. Never call a contract fulfilled, settled or paid without the engine's line; never invent a reward, a partial payment or an item…"

Board flow on arrival (287 doc §5.1 A1):
1. P grants the way (`outcome.auth.gos`).
2. `arrivalBoard` runs the serial generator.
3. `postBoard` books `quest.created` + `board.refreshed` *before* `outcome.recorded`.
4. The narrator gets the `boardState` line.

Board generator prompt text: `src/v4/guild.js` L1455-1502 and `content/rules.json` L542 ("Choose locally plausible hunts across F (levels 1–14), independent of the reader…").

---

## 5. Event binding and rollback (swipe, edit, regenerate, reload)

- **Storage** (`src/host.js` L1-60): each chat message stores its events in `message.extra.avereth`; ST keeps `extra` per swipe (`rec`/`setRec`/`syncSwipe`).
  - Player record: `input_hash`, `events`, `plan`/`interp`, `board`, `perf`.
  - Reply record: `text_hash`, `events`, `extraction{status: pending|applied|failed|late|skipped}`, `corrections`.
- **State = fold.** `foldChat` (host.js L179) folds the active messages' events, with transactional staging for party, negotiation and decision events. There is no second state bank. `messageEvents` ignores records that are inactive, unplayed, or from a stale swipe (`text_hash` mismatch).
- **Swipe/regenerate:** the player record is reused, so there is no new plan and no new board.
  - A4: an edit that produces the same request reuses the recorded board answers by `req` hash.
  - An arrival board makes no new call on swipe or regenerate.
  - Reply events are bound to the swipe by `text_hash`. `onSwipedV4` (L1717) handles the swipe.
- **Extraction guards:**
  - `runExtraction` checks `current()`: same message, same `text_hash`, no later turns.
  - `applyExtraction` (L1566) checks `activeMessage`, pending status, `text_hash`, no `laterTurns`, fold OK.
  - Otherwise the status becomes `late`. Nothing loops. "Erneut übernehmen" (`reopenExtraction`, L1638) is user-initiated.
- **Edit** (`onEditedV4`, L1739): edits are archived per swipe/hash.
  - A user edit marks the message `avereth_unplayed` (its events stop counting).
  - An assistant edit runs `processReplyAny` again (new `text_hash`, new extraction).
- **Branches:** `src/v4/revisions.js` (120 lines) keeps the revision tree via `avereth_parent` / `avereth_reply_parent` (keys `index/swipe/hash`). `reconcileRevisions` marks off-branch messages `avereth_inactive`; `bindGeneratedReply` binds a generated reply.
- **Reload:** a pending extraction resumes.
- **Extraction job lifecycle:** `src/v4/world_jobs.js` (`createWorldJobs`: start/invalidate/currentJob) aborts on chat switch, swipe or hash change.
- **Tests:** host smoke `smoke:st:isolated` 72/72 covers save, reload, swipe, regenerate and edit (docs/TESTS.md).

**Consequences for quests:**
- Any objective state must be **derived from the fold** (a latch event inside a message record, or a pure evaluation of the folded state). It must never be stored on the side.
- Latches must be idempotent (`!q.latched[o.id]`) and position-aware (`activeAt` uses the `quest.status` order inside the same event list).
- A latch booked in the *reply* record disappears automatically when that reply is swiped away.

---

## 6. World memory (Weltgedächtnis) and organic places

- Canon architecture direction (`02_DESIGN_KANON.md` L7-24, ENT-409/410; [VERBINDLICH]):
  - durable world identity;
  - **ordinary local details get no place ID**;
  - a lean hybrid geographic frame.
- §13.3 durable-place criteria: entered as a venue, a person's home, **a contract or search target**, a dungeon, a learned destination.
  - Mechanical exceptions: dungeon rooms, real obstacles, quest-object custody, lodging status.
  - **Ruins, caves and towers without dungeon status are durable places with a narrated interior.** This matters for "occupied ruin" quests: such a site can be a REACH/anchor target but has no engine rooms.
- §13.5: NPC home ≠ presence. PEOPLE OF `<place>`: up to 4 lines.
- §13.6: `unlisted` recovery. "Questobjekte entstehen nie über unlisted."
- **Organic place creation [IMPL]:**
  - The extractor `place` line → world.js `case 'place.reported'` (L2600 ff.) → `resolvePlace` (`src/v4/place_book.js`).
  - The resolver has four questions (exists / known / advertised / reachable) and the outcomes existing / ambiguous / new / invalid.
  - Snapping:
    - beyond a PULSE halt → halt point;
    - outside the frame of the way or search scope → snap into scope (K1-03/K1-10);
    - a parentless new place on the way out of town → its umland (GPT-MECH-04);
    - dungeon parts → `dungeon_way` reject or a gate snap.
  - Known by report, board or arrival (E1-B, .277). `knownPlace`: "unknown" = not known yet, except a guild hall in a known town.
- **Engine content world is small:** lore.json has 8 locations, 6 factions, 3 dungeons and 17 entries. Plus dynamic places and a per-settlement umland (`src/v4/domain.js` L1008 `umland_of`: "`<name>` countryside", kind region).
- **The atlas (.292, ENT-488) is display-only.** `src/ui/stage/world/projection.js` L1-3: "Nothing here is an engine destination. Never write these ids into the fold." **Quest anchors cannot point at atlas ids.** They need engine places, either created by `bookTerms` (anchors kind `site`/`object` with a `parent`) or existing ones.

---

## 7. Free world events vs formal guild quests (PULSE, world_jobs, private_jobs, intents)

- **Canon §6** (`02_DESIGN_KANON.md` L226-244): "Only Guild quests are formal; help and favours are free world events."
- **PULSE** (`src/v4/pulse.js`, 950 lines) [IMPL]:
  - One deterministic event window per turn (seed|turn hash): `pulseBegin` / `pulseLeg` / `pulsePause` / `pulseSought` / `pulseFinish`.
  - Kinds by frame: travel/wild = meeting, obstacle, trace, strange, danger; street = meeting, life, trouble, trace; inside = meeting, life, trouble; dungeon = meeting, trace, strange, danger.
  - Rare "remarkable" cue: 1 in 20 trace/strange windows in wild/dungeon; never loot (ENT-148).
  - Additive chance: base 3 + env (inside 0, street 2, travel 7, wild 12) + phase (evening 2, night 5) + count (cap 10); overall cap 40 (`content/rules.json`).
  - Meeting cues include request, warning, offer, mistake.
  - `KILL` verbs (L49) match contract objectives in searches (L382, 410, 420, 474).
  - `searchSought`, `searchGoesOn`, `huntOwed` (hunt search, ENT-408; dice-free search, ENT-443/446).
  - Package C pauses. Package B dungeon: only a free minion slot. .278: halt vs passing event.
- **`src/v4/world_jobs.js` is NOT a world-quest system.** It is the host lifecycle of the single in-flight extraction job (start/invalidate/currentJob; abort on chat switch, swipe or hash change). [Correction to the task's premise.]
- **`src/v4/private_jobs.js`** = private quests, for **historical campaigns only**.
  - New campaigns set `private_quests: false` (`src/engine.js` L90; `content.js` L97 `privateQuestsOf`).
  - `recordJobWork` emits `quest.progressed` for job actions.
  - The extractor drops `quest.offer` and the firewall/world rejects `private_quests_disabled`.
- **Intents** (`src/v4/intents.js`): player-owned goals with arrival detection. This is a model for "the player sets a goal, the engine recognizes arrival".
- **Threads/facts/memory/coin.gift** (D lines): the free help channel. It has no XP and no payout automation.

---

## 8. The existing objective framework = the natural home for "few shared fulfillment principles"

`src/v4/objectives.js` (159 lines) [IMPL]:
- `LATCHING = new Set(['REACH'])` (L28), with the comment "(D1a: REACH; FIND, BRING, HANDOVER, GUARD come later)" (L27). [PLAN]
- `blocksOf(q)` (L34): v2 objectives, or adapters for legacy CLEAR/DEFEAT.
- `evaluate(s, content, q, o)` (L44), per block:

| Block | Kind | Rule |
|---|---|---|
| REACH | latched event | `q.latched[o.id]`. Impossible if the anchor place has `known === 'false'` (a false report). |
| RECOVER | state predicate | the object (anchor `bound.self.ref`) is held by `pc` or worn. Impossible if gone for good. Guild custody counts as the turn-in. [PAUSED: `rules.json` `recover.paused: true`, N9-04, 11.12.2026] |
| DEFEAT | state predicate | `countShort` (engine kill tally, `huntCredit`/`defeatTally` in guild.js L416 ff.) |
| CLEAR | state predicate | `clearDone(s, q)`. Clear credit only from his own clear after acceptance (ENT-344/350). |

- `fullTiers` (L87): D4, RECOVER-centric.
- `goalState` (L100) → `{objectives, ready, impossible, partial, perf}`. Tiers are alternatives (`tiers.full` = list of alternatives, each a list of objective ids). There is a partial tier (`tiers.partial.needs`, `PARTIAL_SHARE` 50). The `perf` keys are performance identities, used against double credit.
- `isHalt` (L118): a `pulse.rolled` halt, or a `feature.set` trap "sprung, it caught him".
- `latchEvents` (L139): scans the ordered events for `scene.moved` whose lineage includes the anchor place, while the contract was active *at that event position* (`activeAt`), stopping at a halt. It emits `quest.objective {id, objective, state:'met', turn, seq, at, by:'scene.moved', perf:'reach:<place>:<turn>.<i>'}`.
- Callers: `turn.js` (after `commandSequence`, over command events) and world.js L563-565 (after reply application, over reply events).

`src/v4/contract_terms.js` (358 lines):
- `TERMS_V` 2 (L25); `VARIABLE_BOARD_PROFILE` 'count_hunt_clear_v' (L27); `BLOCKS` (L29).
- `FAMILIES` (L31): `reach {blocks:[REACH]}`, `recover {blocks:[RECOVER, REACH]}`.
- `PARTIAL_SHARE` 50 (L33); qtypes minor/standard/dangerous.
- `variableSchema` (L49): generator slot fields are family, title, client, rank, level 1-104, qtype, payout_gold, task, desired_end_state, anchors[{key, kind site|object, name, parent, desc, scope}], objectives[{id, block REACH|RECOVER, anchor}], partial.
- `variableListingWhy` (L148), `settleOf` (L231), `bookTerms` (L249), `exclusiveKeys`/`activeKeyHolder`/`activeObjectiveConflict` (L297-307), `termsProblems` (L320).
- Header: "No person anchors, no search for people, no delivery or escort, no deeds, no follow-up work, no item reward."

`src/v4/guild.js`:
- `offeredFamilies` (L1431) drops paused families, so the variable slot today = **reach only** (L1445).
- L1362: if no family is left, the slot is a hunt.

**Generalization path:** many narrative quest types can map onto a few block principles, each judged only from fold state or engine events:
1. **Arrive** (REACH latch on `scene.moved`).
2. **Possess/hold** (RECOVER predicate on object custody).
3. **Defeat count** (DEFEAT tally on engine combat records, within species, phase, level and habitat).
4. **Clear credit** (CLEAR on the living-dungeon clear record).
5. Planned: **FIND** (search result booked by the engine), **BRING/HANDOVER** (object custody transfer to an anchor person or place, via a P `give` command), **GUARD/escort** (presence of an anchor person across a travel latch).

Everything else (rescue framing, investigation clues, multiple solution paths) can stay S/D narration, provided the *vesting* events are among those block principles. Multiple solution paths fit the existing **`tiers.full` alternatives**.

---

## 9. Hook points for a new generic objective system

| Layer | Hook | Notes |
|---|---|---|
| Terms | `contract_terms.js` `BLOCKS`, `FAMILIES`, `variableSchema`, `bookTerms`, `termsProblems`, `exclusiveKeys` | Add blocks and families. `bookTerms` creates anchors (engine places/objects) at board time. |
| Evaluation | `objectives.js` `evaluate`, `LATCHING`, `latchEvents`, `goalState`, `fullTiers` | New predicate blocks go in `evaluate`; event-latched blocks need a `latchEvents` branch (the scanned event type). |
| Turn flow | `turn.js` `storySequence` step 6 (after commands); world.js L563-565 (after reply) | Both already call `latchEvents`. |
| Settlement | `guild.js` `contractReady` (L901), `contractSettlement` (L974), `completeContract` (L1017), `impossibleEvents` (L1097), `slipMarks` (L867) | Already v2-generic via `goalState`. |
| Offer | `guild.js` `boardNeed` (runtime.js L848), `offeredFamilies` (L1431), `variableListingWhy`, board prompt L1455-1502, `rules.json` `guild.board` | Size 5; minimum 4 for outdoor ranks; profile VARIABLE vs COUNT. |
| Conflicts | `activeClearConflict` (guild.js L166), `activeHuntConflict` (L205), `activeObjectiveConflict` | Covers double booking and overlapping hunts. |
| Narrator | `context.js` `boardState` kinds (L1035), ACTIVE QUEST MEMORY, `contractShortLine`, QUEST PLAY, `CONTRACT_V2_RULES` | `boardState` needs new kind labels. |
| Extractor | deltas rules 19-22, `quest.detail`, `for_quest`, the QUEST OUTCOME CHECK in `extractorUser` | Story readiness is a reminder only. |
| PULSE | `pulseSought`/`searchSought`/`huntOwed`, KILL matching | Hunt/search bridging to contract objectives. |

Events to listen to:
- `scene.moved`;
- `quest.status` (acceptance order);
- combat/defeat records feeding `defeatTally`;
- the living-dungeon clear record (`clearDone`, `clear_credit`);
- object holder changes, `object_moved`, `object.consumed`;
- `pulse.rolled` (halt);
- `feature.set` (trap);
- `quest.objective` (latch);
- `quest.ready` (reminder only).

---

## 10. Constraints the redesign must respect (all [IMPL] or canon-binding)

1. Only the engine books P. Quest value only through reserved engine identity (§13.2.1 rule 3). No name or similarity matching for vesting. [Note: intent `seek` completion *does* use a name match (world.js `place.reported`), but intents carry no reward.]
2. The firewall rejects story completion (`guild_completion`) and v2 story failure (`guild_failure`). Impossibility comes only from the engine (`impossibleEvents`).
3. **No new model roles and no regular extra calls** (canon). The board call is the only optional large call, and it is already slow (167 s).
4. Fold-derived, position-aware, idempotent latches; halts stop latching; credit once per entity (§13.4.5). Corpse finds, foreign kills and off-combat deaths never count.
5. Foreign clears give no credit. The floor instance is the reset unit (canon §7, ENT-345-349). Clear quest level = lower bound of the boss span (ENT-111/169).
6. No overlapping counted hunts (canon §6).
7. Atlas ids are not engine places.
8. The narrator must not invent notices. Board content is unknown until read (ENT-406).
9. Private quests are off for new campaigns; `quest.offer` is not in the new-campaign extractor vocabulary.
10. RECOVER is paused (`rules.json` flag; N9-04). Its code remains and can be re-enabled by removing `paused`.
11. "Questobjekte entstehen nie über unlisted" (§13.6).
12. A planner repair may only narrow authority (`narrowConsent`).

---

## 11. Implemented vs planned vs paused

| Item | Status | Where |
|---|---|---|
| P/N/X pipeline, event sourcing, swipe/edit binding | IMPL | turn.js, runtime.js, host.js, revisions.js |
| P/D/V/S split, firewall | IMPL (ENT-411, accepted 14.12) | firewall.js, deltas.json |
| Board on arrival, honest boardState | IMPL (.287, ENT-406) | runtime.js L826, context.js L1035 |
| Contract v2: REACH, DEFEAT/CLEAR adapters | IMPL | objectives.js, contract_terms.js |
| RECOVER | PAUSED (N9-04, 11.12.2026) | rules.json `paused: true`; guild.js L1445 |
| FIND / BRING / HANDOVER / GUARD | PLAN (comment only) | objectives.js L27 |
| Person anchors, delivery, escort, deeds, follow-up, find sites | not built (canon §6 "Nicht gebaut") | contract_terms.js header |
| Delivery/escort quest code paths (`DELIVER`, rules 19/22, finishReady checks) | dormant legacy | guild.js `contractReady`, world.js `finishReady` |
| Private quests | IMPL but disabled for new campaigns | private_jobs.js, engine.js L90 |
| Atlas | IMPL, display-only | src/ui/stage/world/ |
| Group hunts, human foe groups, hash variation (`hunt_pct` 10, `sought_pct` 35) | IMPL (.289, AP2/AP4) | USER30 doc |
| Board shows cleared-floor cycle/renewal (C30-17) | IMPL (.289 AP5 B6) | USER30 doc |

---

## 12. Doc/code contradictions and stale spots

1. **docs/DATENMODELL.md is outdated.** It describes the V3 `<avereth>` report keys and "42 event types"; V4 uses JSONL extractor lines and deltas.json.
2. **Register status lags.** ENT-409/411 still say "noch nicht implementiert" (08.12), while the canon L7-24 and the 03 doc say it was adopted on A0 on 14.12. ENT-443/446 say "nur Experiment"; the canon says they are part of A0.
3. Canon §6 board = 3 hunts + 1 clear + 1 variable. The narrator-side `boardState` classifier still knows "delivery", which is dormant.
4. `commands.json` `quest.accept` summary ("a job someone offers him") is legacy wording; it is masked by `commandVocabFor`.
5. The legacy `story_outcome` and `legacy_verification` modes in `contractReady` allow vesting by story readiness for non-v2 quests. This conflicts with the spirit of §13.2.1 rule 3 if any such quest can still be created.
6. Extractor rule 21 says "MUST emit `quest.ready`", but v2 ignores it for vesting (a reminder only). This is consistent with the firewall, but it costs extractor attention for no mechanical effect.
7. The 287 doc measured 167.5 s for a board call against a 60 s/turn target; the canon has no exception for the board.

---

## 13. Open questions / surprises

- world_jobs.js is the extraction-job lifecycle, not a world-quest system. Free world events = PULSE cues + D lines (threads, facts, coin.gift) under the FREE HELP rule.
- A new quest kind must create engine anchors at board time (`bookTerms`). Narration-created places (`place.reported`) can be anchors only if bound by engine identity. How should "find the hidden camp" bind a place that does not exist yet? (FIND is planned but not specified.)
- The board generator is the only creative LLM surface for contracts. Freer offers mean a richer `variableSchema` but a larger request and more latency. Would a deterministic template plus LLM flavour be cheaper?
- Should `quest.ready` (story-owned) feed anything for creative quests, or stay a reminder? The rules say it must never vest.
- Is the legacy `story_outcome` path still reachable for new campaigns? It should be checked or removed before new kinds reuse `contractReady`.
- Multiple solution paths already have a data shape (`tiers.full` alternatives), but only one family uses it.
- RECOVER is paused while REACH alone is "boring". Whatever replaces "Aufsuchen" needs at least one engine-judged second principle (DEFEAT at a site, CLEAR of a non-dungeon site, or FIND).
- The kind labels in the narrator's `boardState` must grow with the new families (it currently says "other job").
