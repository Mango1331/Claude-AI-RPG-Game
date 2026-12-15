# R1 – How the Guild board ("Gildenbrett") is generated and refreshed TODAY (A0, commit 2d6d393d, build .292)

Scope: code reading of the regular dev line A0 (`<A0-Checkout>`, package
version `4.3.0-c.6.6.292`, `BOARD_VERSION = 'board-5.9'`), cross-checked against the German docs repo
(`<Doku-Repo>`, main `63d75bc7`). Two read-only node probes (in
`<Arbeitsordner>/r1_probe/`) were run against a fresh test campaign (Alderwatch start)
to print the real prompt and to run crafted answers through `parseBoard`/`bookBoard`.

Legend: **[IMPL]** implemented in A0 code · **[DOC-PLAN]** only planned in docs · **[DECIDED-PAUSED]** decided but paused ·
**[CONTRA]** contradiction docs vs code (or code vs its own prompt).

---

## 0. One-paragraph answer

The board is **LLM-generated, then deterministically validated, repaired-at-most-once and booked by the engine**. One
structured call with purpose `'board'` (temperature 0.6, maxTokens 3000, the same provider/model as every other call) is
made per branch × rank × game-day when the board is first needed (a reading `board.read`, an implicit "what work is
there" in a hall, or since .287 the granted way to the hall = "board at arrival"). The model writes a fixed-shape JSON:
4 `listings` (3 hunts + 1 Dungeon clearance, or 4 hunts without a fitting Dungeon), one `variable` contract v2 (today only
family `reach` = "Aufsuchen"; `recover` is paused, N9-04) and one `fallback_hunt`. The engine refuses invalid notices,
fills the variable slot with the fallback hunt if the variable one is invalid, accepts a board of ≥4 valid notices
(Novice/Proven), injects an engine-made L1 single-foe "intro hunt" on the very first board of a campaign (ENT-377/384), sets
the clearance's quest level to the level's reference (lower bound of the boss span; F → L5 standard, ENT-169), writes
task/end-state for hunts and clearances itself, creates hunting-ground places and populations, and books everything as
`quest.created` + `board.refreshed`. A new game day means a completely new board; yesterday's untaken notices expire.

---

## 1. Call path and triggers [IMPL]

| Step | Code | Notes |
|---|---|---|
| Player turn (planner / Prototype C path) | `src/v4/runtime.js:603-605` `executeMappedTurn` | `boardFor(before, content, m.commands, { c: true, variable: boardVariable })`, then `generateBoard(llm, before, content, need, boardPrior)` **before** the narrator. |
| Trigger 1: explicit reading | `board.read` command (`content/commands.json:595-616`); handler `src/v4/commands.js:2905-2969` | Rank = named rank, else membership rank, else `'Novice'`. |
| Trigger 2: implicit reading | `runtime.js:783-795 implicitBoardRead` | In a hall: regex "what/any/available/show/read/check/browse … work/jobs/contracts/board/quests/notices", not negated. (Note: `commands.json` lists "What's on the board today?" as a *negative* example for the planner – the runtime catches it anyway.) |
| Trigger 3: board at arrival (QUEST-06, ENT-406, .287) | `runtime.js:624-628`, `826-842 arrivalBoard`, `943-952 postArrival` | Granted way (`outcome.auth.gos`) to a hall: generated before the arrival narration if the turn's time cap cannot pass midnight (`sameDay`), else after the confirmed arrival before the next narration in the hall ("standing"). Not for routines (`!routine`), not if this turn already generated a board, not for a `guild_candidate`. Failed auto-try is recorded once per hall/rank/day (`board.failed` with `arrival` → `state.guild.tried`, `domain.js:519-521`); a reading asks again. |
| Legacy interpreter path (planner off) | `runtime.js:1141-1142` | `boardFor` without `c` → refill logic (`missing`, `have`). Not the product path. |
| Way + reading over midnight | `runtime.js:806-810`, `commands.js:2924-2930` | No call for the departure day; READ is refused as "NOT CONFIRMED", narrator must not call the board empty. |

`runtime.js:848-861 boardNeed` (the one actually used; `guild.js:1118 boardNeed` is a legacy refill version used only by
old tests):
- `null` if the rank is not supported at this branch (`domain.js:983 supportedRanks`: content `rules.guild.supported_ranks`
  city = Novice/Proven/Veteran, capital + Elite; seats have no hall) or if `board.day >= today`.
- c-path need: `{ branch, rank, missing: 5, day, have: [], c: true, profile: 'count_hunt_clear_v' (or 'count_hunt_clear'
  if the setting is off), progression: true, minimum: 4 }` – `progression/minimum` only for ranks that have
  `rules.guild.outdoor_boards` (Novice, Proven). Veteran/Elite boards need all 5 and have no habitat/population model.
- **A new day's board is always a whole new board** ("booked whole or not at all", comment at `runtime.js:855-856`).

### Settings switch "Variable board slot"
`index.js:49` default `boardVariable: true`; UI `index.js:890` label **"Variable board slot (new Guild boards)"**, tooltip
still says "reach a named place or to recover a client's thing" (**[CONTRA]** recover is paused). Off →
profile `count_hunt_clear` (4 hunts + 1 clearance, or 5 hunts). Only affects new boards.

---

## 2. The LLM call itself [IMPL]

- `runtime.js:75-81` `LLM.board = { temperature: 0.6, maxTokens: 3000 }` (interpret/extract/plan 0.1).
- `runtime.js:174-195 ask()`; `index.js:300-347 v4Llm`: with ST "Custom (OpenAI-compatible)" it posts to
  `/api/backends/chat-completions/generate` with `model: oai.custom_model` – **the same model as narrator/planner/extractor;
  no per-purpose model**. Other sources: `generateRaw` (system + prompt concatenated; temperature from the preset).
- Prompt builder: `src/v4/guild.js:1464-1568 boardRequest`. Real size for a fresh Alderwatch campaign (probe
  `r1_probe/prompt.mjs`): **system 11,831 chars, user 1,572 chars**. Measured in User23 (.283):
  **3,471–4,739 input tokens, 1,051–1,065 output tokens**, cap 3,000; model GLM-5.3-Flash on Featherless
  (`testrun_10b/user-20261202-141141-283/PERFORMANCE.md` §2–3).
- Latency evidence: User23 M11/M12 board first answer **58.39 s** + repair answer **54.39 s** (of 197.27 s for the
  turn); QUEST-06 register entry: User23 first read 112.8 s (two answers), User26 167.5 s; on a fast route ≈6 s
  (.282 median 6.3 s; `recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md:796`). Board time ≈ output length.
  Generation is **serial before the narration** (ENT-406: parallel generation only with a separate user decision).
- Retries: `generateBoard` (`runtime.js:870-934`): at most **2 calls** (attempt 0, attempt 1). For boards with
  `minimum` (Novice/Proven) a provider error **breaks immediately** (no second call); a parse/validation failure gets one
  repair call = original messages + the model's answer + `"That answer was not valid: <errors>. <hints> Answer again
  with only the corrected JSON object."` The "slot repair" (`boardSlotRepair`, `guild.js:1874-1893`) only fires for
  `COUNT_BOARD_PROFILE`, `missing 5`, no `minimum` → **dead code on today's default path**.
- Reuse on edit/swipe/regenerate (.287 A4): `boardPrior` (`runtime.js:1069-1071`) – if the request hash
  (`hash32(JSON.stringify(req.messages))`) is identical, the recorded answers are re-parsed with no call
  (`runtime.js:872-877`). Narrator swipes never re-run the player turn, so the board stays. Any state change visible in
  the prompt (e.g. a new ACTIVE HUNT) changes the hash → a new real call.
- Failure: nothing is booked; READ line "BOARD RESULT UNCONFIRMED (technical generation failure) … may retry reading
  immediately" (`commands.js:2937-2943`); runtime panel "The board could not be confirmed. You can read it again now."
  (`runtime.js:630-636`).

### 2.1 What the prompt says (board-5.9) – the model's freedom
System prompt (`guild.js:1485-1538`), in order:
1. Role: "You write the official contracts … The engine books exactly what you return as canon".
2. Generic contract philosophy (cause, client, desired end state, 1–4 objective memories, "verification optional").
3. "No duplicate counted hunts" (targets of ACTIVE HUNTS / other notices).
4. Lean board (.287 A3): engine writes task/end state of listings and fallback hunt; the variable contract keeps its own.
5. Hunt = outcome in the world, proof `[]`, no trophies.
6. DELIVER/GIVE physical cargo rules (irrelevant – deliveries are suspended).
7. Rank limits scope not fantasy; "Do not preferentially default to rats"; listings must differ materially; arise from
   branch surroundings; two structural examples (pen break-ins; missing survey team + recover an official seal).
8. `outdoor_boards.Novice.open` (open-difficulty profile): "Choose locally plausible hunts across F (levels 1–14),
   independent of the reader. Where the region supports it, include an accessible low-risk single-foe job and some more
   demanding choices…" (content/rules.json:542).
9. Habitat rules: copy species, choose anchor id, "Allowed fixed population windows: 1-1 (intro), 1-3, 4-7, 8-11,
   12-14", intro-eligible anchors `rat, wolf, deer, feline, serpent, raptor, arthropod, skeleton` (computed: HP ≤ 35,
   ATK ≤ 10), the 19 supported anchors, life_stage rules, established populations binding.
10. `FIXED BOARD: 3 monster hunts, 0 deliveries, 1 Dungeon clearance in "listings", plus the variable contract in
    "variable" and one fallback hunt in "fallback_hunt"`.
11. Variable rules (reach only while recover paused, `guild.js:1442-1453`): "someone needs a named place visited … arriving
    there fulfils it, whatever is found; it promises no investigation"; one site anchor (existing place by exact name or
    a new small site under a listed id); level "in the established danger of the place …; without one, in this board's
    range, and qtype at most standard"; payout "hunt payout guidance of its level band × 0.6–0.8"; `variable: null`
    allowed.
12. "New deliveries are suspended …"; hunts "one DEFEAT objective with an exact quantity…".
13. Only on the start board: "Start board: one hunt is an introductory single-foe job (qty 1, level 1, qtype minor…)".
14. Clearance: "one DEFEAT objective with qty null, where naming the exact known Dungeon and level number. proof is []".
15. Rank & level range ("integer from 1 to 14"), F payout guidance (1–3: 30–80; 4–7: 90–180; 8–11: 200–350; 12–14:
    350–600 gold; "guidelines, not validation limits"), "for Novice work 30–600 gold is usual".
16. Cull vs clearance naming ("Clear/Purge/Secure", never "Cull/Thin" for a clearance).
17. Generic leftovers: "1 to 4 objectives … verb is one of GO, FIND, TALK, GET, GATHER, GIVE, DELIVER, USE, REPAIR,
    DEFEND, ESCORT, ATTACK, DEFEAT", "proof contains 0–2 optional verification examples", "Do not use GO merely as a
    travel checklist…", then the countOnly rule "EXACTLY ONE DEFEAT objective … No GO/FIND objectives".
18. JSON shape line.

User prompt (`guild.js:1551-1566`): `BRANCH`, `ACTIVE HUNTS (already assigned counted targets)`, `ESTABLISHED HUNTING
SITES` (last 20 populations of the realm), `KNOWN DUNGEONS NEAR THIS BRANCH (the Guild's records)` + the one-clearance
rule and the fitting level (`"level 1"`), `PLACES OF THIS LAND` (last 16 known places, for the variable site), `RANK · DAY`,
`RECENTLY COMPLETED HERE (last 3 days)` (≤5, User29 P31, `RECENT_DONE_DAYS = 3`, `RECENT_DONE_MAX = 5`,
`guild.js:1571-1596`; "Prefer variety; repeat one only when the world gives a reason"), `ON THE BOARD ALREADY`, `WRITE: 4
new listings, the variable contract and the fallback hunt.`

**What the model may choose:** titles, clients, hunted species and anchor (from the closed list), hunting-site text
(free; the engine resolves or creates the place), quantity (no cap for world hunts), level (inside the rank and the chosen
window), qtype (hunts: any of minor/standard/dangerous/major – not validated except the intro rule), payout (never
validated, only audited), which Dungeon level to clear (must be a fitting one), the variable site and its own task /
desired_end_state text, `variable: null`.
**What it may not choose:** ids, XP, count rule, task/end state of hunts & clearances, the clearance level's quest
level, partial amounts, delivery/escort/recover contracts, more than one clearance.

**Prompt defects observed [CONTRA, code vs own prompt]:**
- Mixed signals: generic "1–4 objectives / 13 verbs / proof 0–2 / rescue+recover example / DELIVER rules" vs the fixed
  board's "exactly one DEFEAT, proof [], no delivery". Costs tokens and invites refusals.
- Malformed JSON shape template (`guild.js:1537`): a stray `'}` after the shape (`…"habitat": null}]'}` resp.
  `…"fallback_hunt": {…}}'}`) is visible in the real prompt.
- "Mechanically distinct targets (such as regular Dungeon foes and its named boss) remain independent" – but a qty-1
  objective that names a Dungeon level is classified as a clearance (`living.js:1102-1112 clearTarget`: qty not > 1) and
  then refused ("no kill quota"), so a single named boss at a named level cannot be a notice.

---

## 3. Slot composition [IMPL]

`guild.js:1353-1366 boardProfile(s, content, need)` (only for `need.c` and ruleset ≥ 2):
- `dungeons = nearDungeons(branch, realm, {guild:true})` filtered to those with ≥1 level fitting the board rank
  (`fittingLevels`, `guild.js:1616-1623`: Guild record `guildRecord` + rank band overlap; null = whole Dungeon fits).
- `delivery = 0` (noDelivery for all three count profiles and Proven).
- `variable = 1` if `offeredFamilies(content)` (`guild.js:1431-1434`: FAMILIES minus `paused`) is non-empty → today
  `['reach']`.
- `hunt = 5 − delivery − (dungeons ? 1 : 0) − variable` → **3 hunts + 1 clearance + 1 variable**, or **4 hunts + 1
  variable** (no fitting Dungeon).
- Content today: each start city has exactly one Novice Dungeon (`content/lore.json`): Ashbridge → Mossback Warrens
  (L1 F, L2 E; goblins – goblin anchor is *not* intro-eligible), Glassmere → Glimmerdeep Grotto (L1 F only), Alderwatch →
  Old Crown Catacombs (L1 F sealed, L2 E). So **every start board is 3+1+1**; capitals (Crownheart, Asterhall, Blackgate)
  have no near Dungeon → 4+1.
- Canon §6 (`02_DESIGN_KANON.md:230`, D1a block `:236`) states exactly this.

Fallbacks (`guild.js:1777-1796`):
- Answer without `variable` and `fallback_hunt` fields → treated as the count profile (one more hunt).
- Variable invalid (`variableListingWhy`) → `fallback_hunt` with **every** check a hunt gets (`check(fb)`); valid → it takes
  the slot (quota: hunt+1, variable 0).
- Fallback invalid → board continues with its other notices (".208 rule: four valid offers"). **No extra call** (ENT-117
  O1-B).
- `generateBoard` accepts a board with `listings.length >= need.minimum` (4) for Novice/Proven.
- `boardQuotaError` (`guild.js:1826-1837`) only runs when the board has **all 5** notices: exact family counts; in the open
  profile nothing else (the legacy "needs 4–7 and 8–14 hunts" and INTRO_MISSING checks are dead on the c-path because
  `openDifficulty` is true).
- With `minimum === 4`: >4 entries in `listings` or duplicate titles → whole board error; if exactly one listing was
  refused, an order-dependent pairwise-conflict test and a family-excess test (`guild.js:1758-1775`).
- Consequence: a valid Novice board can be **4 notices without the clearance** (clearance refused) or 2 hunts + clearance
  + variable. Minimum number of hunts on any valid Novice board = 2 (so "≥1 combat contract" is effectively guaranteed,
  "exactly one clearance" is not).

---

## 4. Validation of each generated notice [IMPL]

`guild.js:1697-1824 parseBoard`:
1. `extractJsonObject` – no JSON → error.
2. `normalizeListing` (`:1671-1694`): missing nullable fields → null; lean board → `desired_end_state = ''`; drops habitat
   `place/where` copies of the DEFEAT site incl. a comma-shortened copy (User29 P32, noted as `board.pruned`), empty /
   repeated `species_id`.
3. Schema `listingSchema` (`:1136-1144`): title, client, rank (enum), level 1–104, qtype (minor/standard/dangerous/major),
   payout_gold ≥ 0, task|null, desired_end_state, objectives ≥1 (verb enum, what, qty|null, unit, where, delivery),
   proof, habitat|null {species, anchor enum, min/max 1..outdoorMax(29), life_stage}. **Any schema error in any listing
   rejects the whole board** (≤8 errors returned).
4. Per notice (`check`, `:1722-1749`), first failing reason wins:
   - rank ≠ board rank; level outside `rules.guild.rank_levels` (Novice 1–14); >4 objectives; >2 proofs;
   - non-physical DELIVER/GIVE;
   - Dungeon: a second clearance (`at most one Dungeon clearance on this board`); `dungeonPartWhy` (named level must be
     on the Guild's record with a fitting Rank, else "level N … is Rank E: not Novice work"); `noCullWhy` (a numbered cull
     in a Dungeon whose renewing foes hold none of that kind);
   - `simpleListingWhy` (`:1375-1417`): any proof → refused; delivery suspended; only GO/FIND/DEFEAT; clearance needs a
     fitting known Dungeon and exactly one DEFEAT with `qty null` (then engine writes task "Clear level N of X. Risk:
     groups and stronger foes; a matching rank does not guarantee a safe solo expedition." and end state); counted hunt
     = exactly one DEFEAT with integer qty and where, animal/monster not people (`isHunt`);
   - `habitatWhy` (`:1291-1334`, outdoor hunts on Novice/Proven): habitat present; species/anchor match the DEFEAT kind;
     young/adult consistency (also in the title, Nutzertest N3 YEAR-01); window must be one of the rank's fixed windows
     (F: 1-1, 1-3, 4-7, 8-11, 12-14 – `content/monsters.json outdoor.F.windows`) **and contain the quest level**; species
     must fit the anchor's body plan; an L1 qty1 minor hunt must use max_level 1 and an intro anchor (INTRO_HABITAT);
     the hunting ground must resolve (`huntGround`, `:1219-1255`: not a whole town/land/Dungeon, unambiguous); an
     **established population of that species/kind in the area is binding** (species, anchor and window are dictated in
     the refusal text);
   - habitat where none is allowed; two notices of the board at the same site with different habitat;
   - duplicate counted targets vs his active hunts and the other notices (`huntTargets` = population key
     `population:<area>|<species>` / Dungeon slot keys);
   - title "Cull/Thin …" on a clearance is rewritten to "Clear …" (not refused).
5. `parseInitialBoard` (`:1845-1870`): local one-shot fix of exactly one ANCHOR_CONFLICT by re-anchoring via aliases.
6. Variable slot: `contract_terms.js:148-227 variableListingWhy` – schema; family offered; rank; level 1–14; ≤3 anchors
   (keys a1..a3), ≤3 objectives (o1..o3); blocks fit family (reach: exactly one REACH); every anchor used; site resolves
   (`siteOf`, `:81-108`: existing place of the land by name, else a new site under a known place; never the realm, the
   hall's town lineage, a Dungeon, a false report, an unknown parent); no duplicate place; object rules (recover, paused);
   partial must be a strict part; **level clamp to the "established danger" (`dangerSpan`, `:114-123`: populations of an
   area at the place or above it, else `encounter_levels`; outside → nearest bound + audit; span disjoint with rank →
   refused); `dangerous` without a population → `standard`**.
7. Payout is **never refused**; `bookBoard` adds an audit note when outside `payout_guide_gold.Novice = [30, 600]`.

### Probe result (r1_probe/parse.mjs, fresh Alderwatch campaign)
A crafted answer (3 grey wolves L3 window 1-3, 2 wild boars L5 window 4-7, 1 brown bear L9 window 8-11, clearance
"Old Crown Catacombs, level 1" L3, reach "the old boundary stone" L2 minor 40 g, fallback adders) parses clean. With
`intro: true` the engine **replaces "Wolves at Hollin Farm" (3 wolves, L3) by "Cull one wolf at Hollin Farm, north of
Alderwatch", L1 minor, 30 gold, window 1-1**. Booking: each hunt creates its own new wilderness area under
`loc.alderwatch.umland` named with the whole `where` text and a population there; the clearance's L3 becomes
**L5 standard** with audit `"quest level 3 standard set to the level's clearance reference 5 standard"`; the reach
contract gets `settle {full: {pay_gold: 40, xp: 225}}`. On "day 2" the same answer: the 3-wolf hunt is now refused
("habitat conflicts with an established population … use … min_level 1, max_level 1") – **the intro hunt permanently
fixes that site's wolf population at window 1-1**; the boar hunt is refused as duplicate of his active hunt; **the
clearance of level 1 passes although he holds an active clearance contract for the same level** – it is then shown as
"— Clear Old Crown Catacombs, level 1 — ALREADY ACTIVE under another contract; cannot take a second one" (dead offer).

---

## 5. Start-board level-1 entry hunt (S14, ENT-377 / ENT-384) [IMPL since .282, ENT-377 refinement User23]

- `guild.js:1896-1898 startBoard(s, need)`: `need.rank === 'Novice' && need.c && no board was ever filed`
  (`Object.keys(s.guild.boards).length === 0` – globally, any branch/rank). Failed generations file nothing, so the
  status survives failures; an arrival board counts as the first board.
- Prompt line only on the start board (`guild.js:1524`).
- In `generateBoard` (`runtime.js:902-911`, `926-931`): a valid first answer → re-parse with `{intro:true}`; an answer refused
  **only** for the intro requirement (`introOnly`, `guild.js:1288-1289`) → intro re-parse before any repair call (User23
  correction, ENT-377); any other refusal → normal repair; after the last attempt, earlier answers are retried with the
  intro (latest first).
- `introSubstitute` (`guild.js:1907-1951`): plans = intro anchors (HP ≤ 35, ATK ≤ 10: rat 16/6, wolf 23/9, deer 27/7,
  feline 30/10, serpent 20/8, raptor 18/7, arthropod 24/8, skeleton 30/10), rat & skeleton last. Sites: if the board has
  room for a hunt, sites of refused/free answers first, then board hunts ("add"); otherwise replace a board hunt – first
  one of an intro kind, then the lowest level. A population of that body plan at the site must already be 1-1. Generated
  notice: title `Cull one <species> at <where>` (species = first part of the anchor name, e.g. "wolf", "deer",
  "feline predator", "serpent", "raptor", **"arthropod"**, "rat", "skeleton"), client of the replaced notice,
  level 1, `minor`, payout = lower guide = **30 gold**, DEFEAT qty 1, habitat window 1-1; passes the full `check`
  (habitat, conflicts, "beside" the fallback in the variable slot). None found → note `"the start board has no
  introductory hunt … (S14 limit)"` and **the board still stands** (open profile: no INTRO_MISSING refusal).
- Not guaranteed: a "manageable 1–4" offer in the user's new sense; only the exact L1/qty1/minor form counts as intro. A
  generator hunt like "3 wolves L3" does not count and is the preferred replacement target.
- Later boards: no intro rule at all (ENT-377 "spätere Bretter spiegeln die regionale Auftragslage ohne erzwungenen
  L1-Auftrag oder PC-Skalierung"); only the soft prompt text "include an accessible low-risk single-foe job".

---

## 6. Level assignment, "Gefahrenspanne", clamping [IMPL]

- Rank ranges `content/rules.json guild.rank_levels`: Novice 1–14, Proven 15–29, Veteran 30–44, Elite 45–59, Master
  60–74, Grandmaster 75–89, Legend 90–104. `rank_power`: Novice→F … Legend→S. Ranks bands `rules.ranks.bands` F 1–14 …
- **Hunts:** level must lie inside the chosen fixed window (F 1-1, 1-3, 4-7, 8-11, 12-14; E 15-15, 15-17, 18-21,
  22-25, 26-29). Not clamped – refused. Established population windows are binding forever (`habitatWhy`). The open
  profile has **no spread requirement** (`legacy_required_levels [[4,7],[8,14]]` exist in rules.json but are only
  enforced in the non-open legacy profile, dead on the c-path). No player-level scaling anywhere ("independent of the
  reader").
- **Variable (reach):** clamped into `dangerSpan` of the site (populations of an area at/above the place, else
  `encounter_levels`). Because hunts create *sibling* areas under the countryside and no `encounter_levels` are seeded
  any more (Arch-Paket 3), a new reach site under the countryside usually has **no span → any level 1–14**, qtype ≤
  standard. A reach at L14 standard would fix **2,100 Quest XP** for a walk (see §7).
- **Clearance:** `bookBoard` (`guild.js:2197-2210`) sets `level/qtype` to `living.js:1127-1141 clearReference`: lower
  bound of the level's boss span (its guard's/minions' only if no boss span exists – but `spansFor` always produces all
  three spans, so a floor without a boss slot still gets the boss bound), qtype = published reference or `standard`.
  `rules.living.role_spans` boss [0.35, 0.6] of the band → **F floor: boss 5–9 → reference L5 standard**; E floor:
  boss 20–24 → L20. ENT-169 / Kanon §6 ("Questlevel einer Räumung"). Register notes "Entscheidungsbedarf: Ebene ohne
  Bossslot erhält die Bossgrenze" (Mossback L1 and Catacombs L1 have only a guard).
- Payout: free integer; audit only.

## 7. Reward / XP calibration [IMPL + DOC]

- Hunt payout guidance in the prompt only (`rules.json guild.outdoor_boards.Novice.payout`, see §2.1); board guide
  `payout_guide_gold` Novice 30–600, Proven 100–800, Veteran 300–1500, Elite 800–4000. `rules.json guild.board._status`
  still reads "proposed (plan §6.4, D9, D11)".
- Variable (R-A, Forschung E §9 / Fachplan E §D2 / Fachplan D §5.4, E-B1-A): `rules.json guild.board.variable.families`:
  reach `payout_factor [0.6, 0.8]`, recover `[0.7, 1]` + `paused: true` (N9-04, 11.12.2026). Factor × hunt guide of the
  level band, "guideline, no limit, no extra pay per objective". Forschung E recommended reach as qtype `minor`
  (34 % of a hunt's XP); the code lets the generator pick minor/standard.
- Quest XP (`src/progression.js:79-82 questXp`): `roundHalfUp(level × 15 × type) × 5` (× optional campaign test factor
  `xp_multiplier`), types minor 1.5, standard 2, dangerous 3, major 5. Examples: L1 minor 115; L2 minor 225; L5 standard
  (every F clearance) 750; L14 standard 2,100; L14 major 5,250. Level-up needs `level × 100` XP. Hunts/clearances compute
  XP **at turn-in** from `q.level/q.qtype` (`guild.js:1051`); v2 contracts fix `settle.full.xp` at publication
  (`contract_terms.js:231-239`). Hunt qtype (incl. `major`) is not validated.

---

## 8. Dungeon-clearance offers [IMPL]

- Which Dungeon: `nearDungeons(s, branch, realm, {guild:true})` (`dungeon.js:85-88`: `p.near === town`, or same realm
  without `near`) whose Guild record (`dungeonText(..., {guild:true})`: theme, rank, `level:n`, control; never hidden
  facts or rumours) shows a level fitting the rank. "Geeignete Ebene" = a level on the Guild record whose Rank min and max
  are in `rankFits(rank)` (bands overlapping the rank's levels; Novice → F). Today that is always **level 1** of the start
  city's Dungeon.
- The prompt names the Dungeon, its record, "At most one listing may be clearance work …" and "In `<Dungeon>` that part is
  "level 1"". **The prompt carries no cleared/cycle state**, and **no code checks** whether the level is cleared in the
  current instance, cleared by others, or already held by an active clearance contract of his, when the board is made.
- Booking: `q.clear = {dungeon, floor}` (stable key `clear:<dungeon>:<floor>`, `guild.js:155-158`), `q.dungeon`,
  `q.floor`; quest level = reference (§6).
- Display (User30 .289 B6, C30-17; `guild.js:538-547 goalText`): a listed clearance whose level stands cleared in the
  current instance says "· level N already cleared this cycle (by him | by others); the Dungeon renews in Xd Yh: only his
  clear after the renewal fulfils it" (only if the Dungeon is established; `renewText`, `living.js:1253-1263`). A
  clearance for a level he already holds actively: "— ALREADY ACTIVE under another contract; cannot take a second one"
  and `acceptContract` refuses (`activeClearConflict`, `guild.js:166-171`).
- **Cleared while listed (by Alaric or a foreign company):** nothing happens to the notice (ENT-344 DQ1-B: "Gelistete
  Tagesangebote bleiben bis zum regulären Tagesablauf verfügbar"; `listingsGone` comment `guild.js:2248-2257`: "A clear by
  others is no reason"; until .280 it was taken off). It expires with the day.
- **After acceptance:** credit only from **his own clear after acceptance**, folded onto the contract at the
  `dungeon.cleared` event (`living.js:255-266`, `creditContracts :296-304`; first valid clear of the standing instance;
  credit 'pc' if his side resolved ≥ half of the slots or the guard/boss, `clearEvents :1034-1065`). A foreign clear never
  fails the contract; it stays active over resets; he can clear the renewed instance (`clearDone :1143-1155`). A clear
  he made before accepting earns nothing for it.
- Cycles: F/E Dungeons renew every **3 days** (`rules.living.reset_days_by_rank` F 3, E 4, D 5, C 6, B–S 7; content
  entries also `reset_days: 3`); a level he stands on is deferred until he leaves (`cycleEvents :898-930`). Foreign
  companies (`parties: 2`, `visit_pct 35`/day, stay 150–330 min, 70 min per floor, `reach` 1..levels) take one unmet
  encounter per floor per visit (`partyEvents :982-1032`); a level whose slots are all resolved is cleared, credit
  'others' if he resolved < half. **Companies act only after the Dungeon is established** (`dungeon.established` at his
  first relevant contact – at it, in it, or setting off for it; `syncEvents :875-896`); before that the Dungeon is static.
  For a not yet established Dungeon `runNow` can still compute the deterministic first draw (`living.js:1067-1079`).

---

## 9. Daily refresh, "regulärer Tagesablauf" [IMPL]

- Day = `Math.floor(clock.minute / 1440) + 1` (`domain.js:905`); campaign starts at minute 540 (09:00, day 1;
  `content/campaign_start.json clock_minutes`). Turnover at game midnight.
- First need on a later day (reading or arrival) → full new board; `postBoard` (`guild.js:2243-2246`) marks all of that
  branch/rank's notices of earlier days `expired` (by 'board', `listingsGone`, `:2259-2267`) and files the new ones
  (`board.refreshed` with surviving same-day + new ids). Accepted contracts are unaffected.
- If the new day's generation fails, yesterday's notices are **not** formally expired but are invisible and unacceptable
  (`listedToday` filter in READ, `commands.js:2939`; quest.accept "the Guild renews its board every day, and that notice
  came down with its day", `commands.js:2777`).
- No board is generated for a day nobody looks (no background refresh).
- `takenByOthers` (`guild.js:2273-2289`) is only on the legacy V3 path and `taken_by_others_pct_per_day = 0`.
- Story removal: extractor delta `listing.gone` (`content/deltas.json:1254-1266`, handler `world.js:2889-2924`): refused in
  the first-display reply, refused for a contract the engine accepts on arrival, refused as same-day `taken_by_other` on
  the c-path; other reasons (withdrawn/expired) go through `listingsGone(…, 'world')`. Narrator contract
  (`content/narrator/Avereth_Narrator_Contract_v4.txt:30`): "Prototype C's Guild board is a stable set of player-facing
  choices for that branch, rank and Guild day."

## 10. Board-at-arrival, reading vs knowing vs availability (QUEST-06, ENT-351, ENT-406) [IMPL]

- Posting (`postBoard`) creates **world stock only**: `quest.created` with `status 'listed'`, new hunting/variable sites
  with `known: 'unknown'` (`guild.js:2175`, `contract_terms.js:265`), no `board.shown`.
- Reading (`board.read` handler): `board.shown` sets `q.shown` (`domain.js:510-515`) and `boardPlaceEvents`
  (`known.js:70-86`) makes hunt sites, clearance Dungeon and v2 sites `known: 'reported'` ("the Guild's notice: `<title>`").
  READS line: "these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it
  does not put them up". "Lesen macht bekannt, nicht verfügbar" (Kanon §6).
- Narrator before reading (`src/context.js:1034-1050 boardState`): only count and kinds ("3 hunts, 1 Dungeon clearance, 1
  other job"), never titles; unconfirmed → "not confirmed … Do not describe it as empty".
- Planner catalog lists only `shown` notices (`catalog.js:543-548`).
- Accepting an unread notice: `acceptContract` emits `board.shown` + place knowledge first (`guild.js:229-236`,
  ENT-351 GPT-DQ-06). HUD routine accept requires `shown` (`guild_routine.js:18`). New stage UI (`avs-active`): after
  extraction, arriving in the hall auto-reads unread notices (`guild_routine.js:24-35 readArrivalBoard`,
  `runtime.js:1601`).
- System card: `commands.js:1007-1012 boardCard` (title, goalText with danger, rank, quest level unless world hunt,
  client, reward, task ≤120 chars).

## 11. Branches, rank-specific boards [IMPL]

- One hall per settlement of kind city/capital (`rules.guild.branch_kinds`), `hallOfSettlement` (`domain.js:658-662`);
  established premises in new settlements possible (guild_candidate path).
- Board key `"<branch>|<rank>"` (`domain.js:908`); each branch × rank has its own daily board and its own LLM call.
- Accept: only a listed notice of **today**, only as a member, **only if notice rank ≤ his rank**
  (`commands.js:2786-2787`), **only at the hall of the notice's branch** (`:2788-2794`). Turn-in: at any Guild hall.
- A Novice can read a Proven board by naming it (costs a call) but cannot accept from it. A first-ever read of a
  non-Novice board consumes the start-board status (edge case).

## 12. Offer withdrawal [IMPL]

- `withdrawn` by 'board' only in `acceptContract` for a listed v2 contract whose object anchor is already with the Guild or
  gone for good (`guild.js:221-228`, `recoverableWhy` `contract_terms.js:140-146`) – i.e. only RECOVER (paused).
- `expired` at day turnover; `taken_by_other`/`withdrawn` by 'world' via `listing.gone` with the restrictions in §9.
- Cleared Dungeon level: **no withdrawal** (ENT-344).

## 13. Variable contract (reach / "Aufsuchen") booking [IMPL]

- `bookVariable` (`guild.js:2119-2136`) re-checks `variableListingWhy` against the booking state, then `bookTerms`
  (`contract_terms.js:249-289`): new site → `place.created` (`kind 'site'`, `known 'unknown'`, `by 'guild'`); anchor
  `anchor.established`; objective `{id, block:'REACH', anchor, what: <site name>}`; `tiers.full`, `settle` fixed
  (pay = payout_gold, XP = questXp(level, qtype)); `source.profile = 'count_hunt_clear_v'`.
- Fulfilment: REACH latches at his first arrival at/under the place after acceptance, in event order, never after a halt
  (`objectives.js:1-60`). REACH is not exclusive (N7): several clients may pay for one arrival, XP once (`perfBase`).
- Same site can be offered again on later days (no "done" memory except the RECENTLY COMPLETED prompt line).

---

## 14. Costs / latency of board generation

| Item | Value | Source |
|---|---|---|
| Calls per board | 1 normal, 2 with repair (max) | `runtime.js:886-925` |
| When | first need per branch × rank × game day (read, implicit read, arrival) | §1 |
| Input | ≈3.5–4.7k tokens (system ≈11.8k chars) | User23 PERFORMANCE §3; probe |
| Output | ≈1.05k tokens (cap 3,000) | User23 |
| Latency | ≈55–58 s per answer on Featherless GLM-5.3-Flash; ≈6 s fast route | User23; Perf-Vertiefung .283 |
| Serial | yes, before the narrator; arrival board shifts the wait into the arrival turn | ENT-406 |
| Re-use | edit/swipe/regenerate with identical request hash: 0 calls | `.287 A4` |
| Same model | yes (`custom_model`), temperature 0.6 | `index.js:300-347` |

Waste drivers: the repair call (whole board again) on any whole-board schema error or <4 valid notices; a reading of a
higher-rank board; prompt boilerplate irrelevant to the fixed profile.

---

## 15. Contradictions / staleness found

1. **[CONTRA] ENT-420 vs code.** ENT-420 (N4 B): "besondere Aufträge (bestimmter Hof, Bau, Rudelführer, einzigartige
   Kreatur, Dungeonabschnitt) behalten ihre konkrete Bedingung". Code (`guild.js:577-591 huntTermsText`, MECH-01): every
   board hunt is a cull of the family anywhere in the countryside; "the beast, den, pack or farm its notice describes is
   where they were reported, never a further condition: no individual, leader or single farm is checked". Register also
   says the natural acceptance §13.10.2 for ENT-420 was **not passed**.
2. **[CONTRA] Prompt vs validator:** named Dungeon boss as an independent target (impossible as qty-1 at a named level);
   generic 1–4 objectives/13 verbs/proof 0–2/delivery rules vs the fixed one-DEFEAT, proof [] board; malformed JSON
   template (`'}` at `guild.js:1537`).
3. Settings tooltip (`index.js:890`) still advertises recover (paused N9-04).
4. `ideenregister/REGISTER.md` QUEST-05 (13.12.2026) says P31/P32 are only in the .288 experiment, "nicht im regulären
   Stand" – A0 .292 contains them (commit `7741172d`, board-5.9).
5. Fachplan D §5.2 example uses `payout_cp`; code uses `payout_gold` (ENT-417 unified gold).
6. `rules.json guild.board._status` = "proposed" although live.
7. ENT-169: "Ersatz durch Wächter-/Dienerspanne nur wenn kein Bossprofil existiert" – `spansFor` always has a boss span,
   so guard-only floors (Mossback L1, Catacombs L1) get the boss bound L5 (register flags it as open decision).
8. `rules.json outdoor_boards.Novice.legacy` / `legacy_required_levels` and `INTRO_MISSING` are dead on the c-path
   (open profile) – Kanon's "Sinnvoller F-Einstieg und höhere Zielspannen" is only prompt text today.
9. Two `boardNeed` functions (`guild.js:1118` legacy refill, used only by tests; `runtime.js:848` the real one).

## 16. What the user's wishes collide with in today's code

| Wish | Today |
|---|---|
| One clearance only if a target is clearable in the current cycle | Always offered when a fitting level exists; no cycle/foreign-clear/active-contract check; only annotated; dead "ALREADY ACTIVE" offers possible |
| ≥1 more hunt/combat contract | Guaranteed ≥2 hunts on any valid Novice board (3 normally) |
| Other offers freer, ~5 as guideline | Fixed profile 3+1+1 / 4+1; exact quota check on 5-notice boards; variable family only reach |
| Larger random level variance in rank | Generator chooses; windows fixed; no spread enforced; populations fix windows permanently; no engine randomisation |
| First board: ≥1 manageable combat L1–4 | Only exact L1/qty1/minor intro; engine may replace a generator L3 hunt; "S14 limit" possible |
| No scaling to player level | Holds (prompt "independent of the reader"; no PC level read) |
| Cleared targets not as immediately executable clears | Not implemented (ENT-344 keeps listed offers until day turnover) |
| "Aufsuchen" is boring | Reach = arrival latch, "promises no investigation" by design (D1a) |
| Reliability across edit/swipe/reload | Board record re-use by request hash (A4); world stock vs knowledge split (ENT-351); one-way withdrawal |
