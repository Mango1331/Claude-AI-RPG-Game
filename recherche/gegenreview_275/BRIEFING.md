# Briefing: independent review of Avereth Engine build .275 (UI stages E0–E10)

You are one reviewer in an independent, critical review. Read this file completely before you start. Work in English; quote German UI strings as they are.

## 1. What is reviewed

The "Avereth Engine" is a deterministic RPG engine that runs as a SillyTavern (ST) browser extension. Game state is never stored separately: every chat message carries an event record, and the state is the fold of the event log (`foldChat`, `src/host.js`). Three LLM roles exist: a Planner turns free text into typed commands, a Narrator tells the story within the engine's facts, an Extractor reports world consequences which the engine validates and books. The engine alone decides numbers, combat, time, places, inventory, money, quests.

Between build .270 and build .275 a UI master plan (stages E0–E10) was implemented by another model (Opus 5.5) and "technically accepted" by itself. Your job is to check the REAL product code and REAL tests against the plan and the decisions, not to trust its report.

| | commit | checkout (read-only, do not modify) |
|---|---|---|
| base product .270 | `5ae062b9` | `R/p270/avereth-engine` |
| accepted product .275 | `d853050e` | `R/p275/avereth-engine` |
| branch head (2 test files newer, product identical) | `588de253` | `R/head/avereth-engine` |

`R` = `/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275`

Git repository with all commits and the documentation (branch main checked out): `/home/user/Claude-AI-RPG-Game`. Useful: `git -C /home/user/Claude-AI-RPG-Game diff 5ae062b9 d853050e -- avereth-engine/src/<file>`, `git -C /home/user/Claude-AI-RPG-Game log --oneline 5ae062b9..588de253`. Stage diffs are also archived: `recherche/abnahme_271/diff_270_271.diff` … `recherche/abnahme_275/diff_274_275.diff`, `recherche/abnahme_275/diff_review_fixes.diff`.

Product layout (in each checkout): `index.js` (ST extension entry, host events), `src/` (engine and older UI: `action_composer.js`, `action_input.js`, `hud.js`, `host.js`, `ui_party.js`, `ui_trade.js`), `src/v4/` (planner path: `commands.js` handlers, `world.js` booking of the extractor report, `runtime.js`, `native_actions.js`, `travel_options.js`, `dungeon.js`, `features.js`, `pulse.js`, `planner.js`), `src/ui/` (new: `projection.js`, `model/*.js` pure models, `view/*.js` DOM), `style.css`, `content/` (rules, commands contract), `tests/` (`tests/ui/*.test.js` are the new UI tests), `tools/` (`tools/st_live/*` browser smokes, `tools/replay/*`).

## 2. Hard rules for you

- **Read-only on the three checkouts and on the repository.** Never edit, commit, push, create branches, or change git state. No network access, no installs, no LLM/provider calls of any kind.
- **Your scratch directory:** `R/agents/<your label>/` (create it). Put every script and note there. For mutation probes or new test files make a PRIVATE COPY first: `cp -r R/p275/avereth-engine R/agents/<label>/engine` (57 MB) and work only inside the copy. Never write into `R/p270`, `R/p275`, `R/head`.
- **Do not run the full suite** (`npm test`, replays): it was already run and is green (3806/3806 on d853050e and 588de253; historical replay 2235 cases 0 not accepted; modern replay 298 cases 0 changed). Run single files instead: `node --test tests/ui/<file>.test.js` (zero dependencies, Node 22), or your own probe scripts.
- **No browser/SillyTavern** unless your task explicitly assigns you the sandbox. The machine has 4 CPUs shared with other reviewers: keep probes small.
- **Evidence standard.** Every claim needs `file:line` on d853050e. Say for each claim whether you RAN something that shows it ("verified by run", with the script path and the relevant output) or only READ the code ("code reading"). Never present a guess as a fact. If you could not verify something, say so.
- **No padding.** Do not report unlikely special cases, style nits or things the documents already list as known and accepted (section 5), unless you show that the known issue is worse than documented. A short honest report beats a long speculative one. "Nothing found in area X after checking A, B, C" is a valuable result: list what you checked under `checked_ok`.
- Do not re-litigate decided design questions (section 4). Check whether the implementation meets them.

## 3. Documents (repository `/home/user/Claude-AI-RPG-Game`)

- Plan: `recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md` (architecture §5, packages §6, stage sheets §8, test strategy §9; decisions D1–D11 in §3, F1–F12 and GPR1–GPR5 in §3a).
- Stage 1 plan with the 46-case acceptance matrix: `recherche/AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md`; its base `recherche/AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md` (UI-R1…UI-R6, cases 1–29).
- Action catalog for stages E6–E8: `recherche/AVERETH_UI3_AKTIONSKATALOG.md`.
- Open-question template (options behind F1–F12): `recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md`.
- The implementer's reports: `recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md` (overall acceptance; §3 lists the 59 points of its own adversarial review with fixes A1–A7, G1–G4, H1–H11, P1–P3, T1–T9, K1–K13; §9 known open points), `recherche/AVERETH_275_GPT_GESAMTREVIEW_PAKET.md`, `recherche/abnahme_271/E0_ST_1191.md`, `recherche/abnahme_27x/Mx_ABNAHME_27x.md` (milestones M1–M5), screenshots in `recherche/abnahme_27x/shots/`.
- Binding game rules ("Kanon"): `02_DESIGN_KANON.md`. Working rules: `01_ARBEITSWEISE_GPT_CODEX.md`.

## 4. Binding decisions (short form; the documents are authoritative)

D1 only layout A (status bar + one tab row + one open pane above the input; no side panel). D2 one bronze/gold design system on a warm dark ground. D3 immediate action or draft depending on the kind of action; no blanket confirmations (a second step only for loss of property/money or a final character decision). D4 `#go <id>` for every allowed known destination; one shared target validation with the typed travel choice. D5 turn card only when something changed or matters. D6 automatic backgrounds with manual precedence. D7/D8 first product package = travel UI + R1 + R3 in one build. D9 after a successfully avoided hidden trap the authorized walk goes on (unless a new player decision is needed); further dangers stay effective. D10 combined way out of a dungeon ("Hinaus und weiter") already in the first package; the existing way check stays authoritative; the UI must not reveal hidden dangers. D11 one stealth switch: local/dungeon "Leise gehen" (`scope: action`), overland "Leise ankommen" (`scope: destination`).

F1 keep the existing PULSE rule on the combined way out (`dungeon_leg`: no window); observe in play. F2 pure administration runs as a system action without narration, planner, extraction: equip, unequip, take FREE ground objects, drop, ordinary healing items and food outside combat, stat points. NOT system actions: hand-overs involving NPCs, trade, Skill Stones, Return Stones, learning, training, obstacles, anything with a relevant world reaction. Rest keeps its PULSE and time rules. Free text stays possible for everything. F3 combat controls stay in the last active combat message; no second combat surface in the hub. F4 per-reply character/world/party HUDs stay, collapsed; older ones dimmed with their time; nothing removed. F5 new typed narrated actions default to `hud_roleplay` (text is roleplay only, no planner call); mixed mode (`hud_free`) stays selectable; combat/trade preferences unchanged. F6 turn card: plain text and the important actual numbers directly visible (damage, recovery, time, XP, coin); rolls, chances of completed checks and technical details collapsed. F7 backgrounds: manual precedence, day/evening/night variants, place function from the existing trade detection, campaign-specific mapping of generated place ids. F8 dungeon map schematic, only known sections/rooms/ways with player-known notes; no hidden dangers, no invented geometry. F9 NPC cards only with player knowledge as HUD and `#npc`; NPC autonomy fully kept. F10 character creation cards later (E11 NOT part of the order). F11 targets: desktop and narrow windows from 760 px; smaller as functional as possible. F12 ST 1.19.1 as test base; personal ST profile untouched.

GPR1 traps along actually walked ways: each trap belongs to its room or transition; several traps in one room and traps on transitions are checked in way order; the same trap is not checked twice across several GO legs of one turn; traps behind an actual stop are neither rolled nor booked; consequences are booked only on CONFIRMED passage (authorization of a destination proves no passage; no invented intermediate movement). GPR2 a fixed mechanical stop also limits later commands and bookings of the same turn (payments, transfers of property, quest turn-ins, further legs), like an interrupted rest; nothing behind a fixed stop is booked before narration. GPR3 the four destinations of the combined way out are a display limit, not a mechanical one: further allowed destinations from the decided sources are under "Mehr" and `#go` refuses no allowed destination merely because it is not shown; hidden traps/dangers influence neither target set nor order, label or lock state. GPR4 revision-safe projection: validity not by chat length and last message alone; real record/revision changes invalidate, also in the middle of a long chat; a resumable fold only on provably valid prefixes; failing prefixes are not continued; in doubt fold fully; the authoritative turn stays independent of the UI cache. GPR5 for each system action check resources/inventory, time and PULSE, quest and learning progress, NPC autonomy, downstream world and growth processing, save/reload/revision; only actions whose COMPLETE effect is correct without model processing become system actions; success, refusal and partial execution are immediately understandable in the UI.

Architecture rules of the plan: one state truth (event log), no second state store, no additional mandatory model call, the authoritative turn path folds by itself and re-validates every selection; UI modules must not write state nor read hidden data; opening/reading/choosing/cancelling must not change the game or cause a call; every pane action goes through the one composer send path with revision binding (`base_revision`).

## 5. Already known and documented as open (do not re-report as new)

From `…GESAMTABNAHME…md` §9: five outdated npc169/npc172 smoke checks; random ST autosave page errors; the narration wording at a trap stop (R3a) is only checked at the prompt, not with a real model; F1 observation; party claim payment confirmation only tested in the Node click path; a second learning session of the same goal under the other kind/name is not seen as a duplicate in mixed mode; a purchase with a price limit at the destination in a message with an unconfirmed trap stop shows "wartet auf die Ankunft" (differs from the passed-roll case); a secret occupation of a person would show on its card (said to be unreachable in v4); three fixes without host check (K9, K10, K7 partially). You MAY challenge whether these assessments are correct or complete.

## 6. How to probe (patterns that work)

Run from inside a checkout or your private copy (`cd R/agents/<label>/engine`):

- Existing UI tests show every pattern: `tests/ui/ui1_travel.test.js` (helpers `upTo`, `playerAgain`, `replyAgain`, `typed`, `scores`, `scripted`), `tests/ui/e6_quests.test.js`, `e7_inventory.test.js`, `e8_growth.test.js`, `projection.test.js`, `e4_turncard.test.js`, `e9_map.test.js`, `e10_people.test.js`. Copy a helper block into your own `tests/ui/zz_<name>.test.js` in your private copy and run `node --test tests/ui/zz_<name>.test.js`.
- Content: `import { loadProductContent } from '../helpers.js'` (tests) → `const content = await loadProductContent()`.
- Fold a chat: `import { foldChat, rec } from '../../src/host.js'` → `foldChat(chat).state` (`{state, errors, failures}`).
- A player turn offline: `prepareGenerationAsync(chat, content, { type: 'normal', llm })` from `src/v4/runtime.js`; `llm` is an async function `({purpose}) => string` you script (purposes: `plan`, `extract`, `party_decision`, board/forge helpers). The reply side: `processReplyAny(chat, i, content, {})` then `runExtraction(chat, i, content, llm)`.
- Fixtures: `tests/v4/fixtures/user20_270.json.gz` (`{chat, answers}`: the real User20 campaign on .270, 53 messages, with the archived planner/extractor answers; the hero is in dungeon "Old Crown Catacombs", a hidden trap `feat.1` lies in `loc.old_crown_catacombs.l1_s2`); `tests/ui/fixtures/scenarios.json.gz` (`scenarios.s01_stadt` town 111 msgs, `s02_gildenbrett`, `s05_pulse_halt`, `s06_dungeon`, `s07_kampf` fight, `s08_handel` trade with a companion, `s09_party`, `s10_charakter`; each `{source, index, chat}`).
- More real chats (JSONL exports, first line is a header): `/home/user/Claude-AI-RPG-Game/testrun_10b/**/chat.jsonl(.gz)`; the longest (843 messages): `testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz`. Loader and measurement scripts: `/home/user/Claude-AI-RPG-Game/recherche/ui_masterplan/tools/` (`measure.mjs`, `probe_map.mjs`, `probe_town.mjs`, `verify_folds.mjs`, see the README there).
- Red/green: show the defect on `R/p275` (red). If the claim is "regression against .270", show the same probe on `R/p270` (green or different). For test-gap claims use a mutation probe in your private copy: break the product deliberately and show that the existing test stays green.
- To force a dice outcome in a test, see `scores()` in `tests/ui/ui1_travel.test.js` (sets `content.rules.checks.difficulty_scores`).

## 7. Result categories

- **R1** release blocker (state corruption, loss of player sovereignty, a rule broken in ordinary play).
- **R2** general relevant regression or plan violation that should be fixed before the personal play test.
- **R3** observe in the personal play test (real but tolerable, or depends on model behaviour).
- **R4** later comfort, architecture or research item.
- **INTENDED** you checked a suspicion and it is refuted or intended behaviour (still report it briefly: it documents coverage).

For every R1–R3 finding give: exact file and position; the violated decision or the actual regression; a reproducible proof (script path, command, relevant output); expected effect in natural play (how often, how bad); a correction direction (no patch); a suitable counter-probe for the fix.
