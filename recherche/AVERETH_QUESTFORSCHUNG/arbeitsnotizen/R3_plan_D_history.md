# R3 – Quest design history (Forschung D, Fachplan D, .281/.282, RECOVER pause)

Research notes for the Guild-board/quest redesign. Status as of 15.12.2026.
- Docs repo: `<Doku-Repo>`.
- Product checkout A0 (read-only): `<A0-Checkout>`, commit `2d6d393d`, build .292.

Legend:
- **[IMPL]** in A0 code.
- **[PLAN]** only planned in the docs.
- **[DECIDED-PAUSED]** decided or built, but switched off or deferred.
- **[CONTRA]** contradiction between docs, or between docs and code.

---

## 0. Sources read

| Doc | Path | Base / date |
|---|---|---|
| Forschung D (families + architecture) | `recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md` + folder `recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/` (01 code evidence, 02 history, 03 player findings, 05 examples, 06 register proposal) | .276 `d2a4ba58`, 30.11.2026 |
| User decisions + GPT counter-review | `recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` | 30.11 |
| Fachplan D | `recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md` (§0–§19 + supplements 01.12) | as of .277 |
| Fable review dungeons/quests/events | `recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md` | .279 `eddeb001`, 01.12 |
| .281 acceptance | `recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md` | .281 `8d49ec3a`, Etappe 12 `87016676` |
| .282 | `recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md`, `..._282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md` | K3 `addd9f5e` |
| Mechanics natural test | `recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md` (problem #2 around l.768) | K8–K15 |
| User test D1–D7 | `recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md` | 10.12 |
| User test N1–N8 + GPT §17 | `recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md` | 11.12 |
| N9 final correction | `recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md` (N9-04 at l.70–96) | `670d8bfb`, 11.12 |
| Kanon | `02_DESIGN_KANON.md` §6 (l.~228–244), §7 | header says through .286, A0 → .289 |
| Register | `ideenregister/register.json` (209 entries, 488 decisions) | — |
| Current discussion | `recherche/DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md` §2.1–2.5 | 15.12, non-binding |
| Architecture | `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13 (ENT-409/410) | 08.12 |
| Status | `03_AKTUELLER_PROJEKTSTAND.md` | A0 = .292 `2d6d393d`, board-5.9 |

---

## 1. Starting point before Forschung D (.276)

Source: Forschung D §1–§3 and folder 01/02.

**Board contents.**
- Only world hunts (4–5 per board) and 0–1 dungeon-floor clear existed.
- Of the 13 objective verbs (`guild.js:27` VERBS at .276), only DEFEAT is used productively.
- Delivery and escort are implemented but dormant (`noDelivery`).
- Private quests have been off since .83 (`private_quests:false`).

**History (folder 02).**
- **.59**: `quest.delivered`.
- **.75**: board of 2 hunts + 2 deliveries + 1 clear. Escort suspended; no written rationale found.
- **.77–.80**: structured delivery descriptor. Run 11 had 0 receipts and 13 refusals.
- **25.10 Sol counter-review**: "Universalkorrektur … nicht versprechbar … engerer ausführbarer Vertrag mit stabilen Identitäten". This is the origin of the stable-identities rule.
- **.87 `1584dd73`**: 4 hunts + 1 clear, otherwise 5 hunts. Delivery suspended but kept in code.
- **.101**: fixed count rule.
- **.120**: no duplicate hunts.
- **.208**: daily board with 4 valid offers.
- **.263**: E rank added (F = L1–14, E = L15–29).
- **Older catalog** (`7994fa4` §5/§7c/§7e; 141-block items 29–43): families CULL/CLEAR/ESCORT/DELIVER/RECOVER/DEFEND as a scaffold.

**Player findings (43, folder 03).**
- The mechanics are robust; the board is the pain point; variety is missing.
- Organic occasions fizzle:
  - carter U07;
  - Bren U11;
  - Tomas U15;
  - Dammar U16;
  - U18 job posting.
- `taken_by_others` rate is 0% (folder 01).

## 2. Forschung D (30.11) – proposals

**Core.** About 10 closed objective blocks over engine facts, plus anchors (reserved identities).

**Principles P1–P10.**
1. Situation, not script.
2. Postcondition on engine facts.
3. Bind refs at publication.
4. Narration proposes, the engine decides.
5. No quest record without a player decision.
6. Partial only if predefined.
7. A deed is credited once.
8. Everything from events.
9. World before form.
10. Few, varied, world-bound offers.

**Alternatives A–F.**

| Alt | Content | Verdict |
|---|---|---|
| A | prompt variety only | possible now, does not solve the problem |
| B | reactivate dormant delivery/escort profiles | rejected, high risk |
| C | blocks + anchors | **recommended** |
| D | script interpreter | rejected |
| E | storylet director | rejected as a system |
| F | model judges success | rejected |

**Family table (§9) with phases.**
- Original phase 1 was REACH/FIND/RECOVER. **[CONTRA-minor]** Fachplan D later moved FIND to D1b.
- Curses are not recommended.
- Rivalry needs simulated adventurers, but `taken_by_others` is 0%.

**Organic adventure, four tiers:**
1. narrative occasion;
2. free agreement;
3. personal venture;
4. guild contract.

Example B10: Bren goes from tier 1 to tier 4 (folder 05, B1–B10).

**Further content.**
- Rank F vs E table.
- Integrity rules I1–I14.
- Token measurement: Novice system prompt about 10,200 chars, roughly 2,500 tokens.
- Open questions N1–N12.

**Prototype.**
- 38/38 green (S1–S9), in a separate ledger.
- Findings: deadlines need turn context (S7); latching goals must be immutable from publication.
- GPT's verdict: proof of feasibility, not acceptance.

## 3. User decisions (Nutzerentscheidungen doc)

The user chose option **B** for all of N1–N14, verbatim: "N1: B – Ein variabler Platz … N14: B – Nur vollständige Erfüllung zählt". Plus: "Übernehme auch die zugehörigen GPT-Präzisierungen … Noch keine Produktimplementierung."

Mapping N1–N14 → **ENT-73 … ENT-86**:

Register titles (verified):

| N | ENT | Register title |
|---|---|---|
| N1 | 73 | Ein variabler Platz im Gildenboard |
| N2 | 74 | Stabile Questidentitäten bei Veröffentlichung binden |
| N3 | 75 | Optionale vordefinierte Teilstufe für geeignete Verträge |
| N4 | 76 | Erkundungsabgabe ist zugleich der Bericht |
| N5 | 77 | Optionale persönliche Vorhaben später |
| N6 | 78 | Vertragsspezifische gewaltfreie Lösungen später |
| N7 | 79 | Spezifisches Einzelziel vor allgemeiner Jagd; Tat einmal |
| N8 | 80 | Lieferung und Eskorte als neue Bausteine in Phase 2 |
| N9 | 81 | Neue bedeutsame Abenteuerleistungen ohne Klassenwirkung aufzeichnen (deeds) |
| N10 | 82 | Kausale Folgeaufträge aus belegtem Gildenwissen |
| N11 | 83 | Weitere Belohnungsarten später mit Forschung E |
| N12 | 84 | Fehlschlag: natürliche Weltfolgen statt künstlicher Strafen |
| N13 | 85 | Erkundung, Entdeckung und Aufklärung nach tatsächlichem Ziel unterscheiden |
| N14 | 86 | Nur vollständige Vertragserfüllung zählt zur Gildenbeförderung |

O1–O12 = ENT-117..128, verified titles:
- 117: Ersatzjagd ohne zusätzlichen Aufruf.
- 118: Questanker als reservierte Identität.
- 119: Organisch erweiterbares Suchgebiet.
- 120: Aufgabe und Teilabrechnung getrennt.
- 121: Teilabrechnung nach angenommener Partnervergütung.
- 122: Suchziel auch ohne bekannten Namen.
- 123: Leistungsschlüssel mit konkretem Beleg.
- 124: Zunächst keine Gegenstandsbelohnung bei Teilabschluss.
- 125: Enginegeprüfte und frei ausgestaltete Teilziele.
- 126: Ermittlungen zuerst verankert, langfristig auch offen.
- 127: Gewaltfreie Lösungen nur bei passenden Vertragszielen.
- 128: Alte Liefer-/Eskortepfade erst nach Bewährung prüfen.

N13/ENT-85 is the origin of "REACH ≠ discovery ≠ investigation". It explains why the REACH prompt says "promises no investigation".

**GPT counter-review, five limits:**
1. REACH proves no insight.
2. Anchors must not anticipate an encounter or visible loot.
3. Time- and cause-related goals need real event evidence.
4. Kill exclusion applies only to actually creditable individuals.
5. Partial completion and deeds must not implicitly change promotion or class quality.

## 4. Fachplan D (architecture as planned)

**§0 / §2 architecture.**
- V2 chosen: new modules `objectives.js`, `anchors.js`, `contract_terms.js`; `guild.js` delegates.
- V1 (in place) was rejected because `guild.js` would reach 1,361 lines. V3 (state machine/script) and V4 (separate ledger) were rejected.
- Anchors: A3 hybrid. Evaluation: E3 (event order). Board: B1 (one call). B3 (second call) was rejected. Partial: P1. P2 was rejected (O4-C).
- §1.3 forbids:
  - private quests (ENT-06);
  - artificial proof or obligatory talks;
  - rigid sequences (ENT-02, ENT-24);
  - a second state store;
  - quest monsters appearing on board reading;
  - auto-present NPCs;
  - prose as fulfillment.
- §1.3 keeps unchanged: combat XP, `count_rule:'killed'`, clears, boss loot, payout guides, 5 contracts for promotion.

**§3 data model** (`terms_v:2`, `kind:'guild_contract'`):
- `anchors` and `anchor_terms` (disclose name/area/spec, scope);
- `objectives[]`;
- `tiers` (max 2 full, max 1 partial);
- `settle`, fixed at publication;
- `proof`, `source`.
- Example `quest.the_lost_survey_seal`: L6 standard, 140 cp → full 140 cp / 900 XP, partial 70 cp / 450 XP.
- Example L5 minor 90 cp → 565 XP full, 45 / 282 partial.
- XP formula: `Level × 15 × typefactor × 5`.
- Events:
  - `quest.created` (extended);
  - `anchor.established`, `anchor.bound`;
  - `quest.objective` (latch), `quest.impossible`;
  - `quest.status` with `result/tier/perf`;
  - `career.recorded` deeds.

**§3.3 block table.**
- Each block is pure: `evaluate(state, contract, objective, at?) → {met, impossible, evidence}`.
- Latching for transient facts (arrival, encounter, deadline): event order, never past a PULSE or trap halt (U1/U2/D9).
- Durable facts (possession, death, clear) are read at turn-in.
- Exclusive keys at acceptance: `population:`, `slot:`, `clear:`, `object:`, `person:`, `entity:`, `guard:`.
- REACH, FIND and LEARN are non-exclusive.
- Performance keys from the evidence event: the same deed gives XP or a deed record only once (O7-A, GPT-D-04).
- N7 is a set filter in `defeatTally`, not counter subtraction.

**§5 board.**
- Profile `count_hunt_clear_v`: 3 hunts + 1 clear + 1 variable, otherwise 4 + 1.
- A fallback hunt comes from the same answer, otherwise a 4-offer board (.208 rule). No extra model call.
- Level from the anchor area's danger span, clamped by the engine.
- Payout R-A: hunt guide × family factor (reach 0.6–0.8, recover 0.7–1.0); no bonus per block.
- Prompt cost +500–800 tokens.

**§6 knowledge layers.**
- Three layers: world stock / player knowledge / encounter.
- Places use `known: unknown → reported → visited` (.277 K3, ENT-69).
- Binding: person via `person.new/enter` with an identification quote; object via `object.new` + anchor, or a search roll; creature via `creature.new`.

**§8 turn-in.**
- Latch checker.
- slipMarks: READY / PARTIAL TIER REACHED / UNFULFILLABLE / COMPLETED / SETTLED PARTIAL.
- Impossibility per N12.
- Item reward ≤ fine (D2, E-B3); none on partial (O8-A).
- Promotion per N14.

**§10 party.** K1.1 `feeAgreement`: half applies to the amount actually paid (O5-C).

**§11.** `localMatters` (max 5 entries, max 1 contract) for N10 follow-ups.

**§12.** `career.deeds`; `classQuality()` is unaffected.

**§13 family catalog with examples.**

| Family | Examples |
|---|---|
| REACH | boundary stone, charcoal-burner's hut, ford |
| hidden-place REACH | pack den, buried spring |
| LEARN | sick well, dead sheep. L-1 is an anchored secret fact (engine-owned); L-2 is an open cause |
| RECOVER | survey seal, family sword, Glimmerdeep crystals |
| FIND/BRING/GUARD | missing surveyor Ilsa, trapped carter, mill until morning |
| HANDOVER/BRING | medicine crate, pilgrim over the pass, letter to the Vogt |
| DEFEAT_ONE | Greymane, scarred bandit |
| multi-stage / alternatives | max 3 goals; max 2 full conditions, e.g. "toll at the ford" (D3/N6) |
| organic follow-ups | Tomas U15, fled alpha, grave-robber rumor |

**§14 stages.**

| Stage | Scope |
|---|---|
| D1a | REACH + RECOVER + infrastructure (anchors, terms, latch, T1, variable slot). Estimate 600–900 product lines, 700–1,000 test lines |
| D1b | FIND, person anchors, hidden places |
| D2a | BRING / HANDOVER |
| D2b | DEFEAT_ONE + N7, `localMatters`, deeds, item reward |
| D3 | GUARD / LEARN, nonviolent goals, personal ventures |

**§15.** Tests T01–T27.

**§17 confirmed decisions.** O1–O12 = **ENT-117–128** (titles in §3). Highlights:
- ENT-117: fallback hunt without an extra call.
- ENT-119: organically extendable search area. This is what failed in RECOVER.
- ENT-123: performance keys.
- ENT-124: no item reward on partial.
- ENT-126: investigations anchored first, open later.
- ENT-128: old delivery/escort paths only after D1a proves itself.

GPT-D-01..04:
- **D-01**: event order before dependent steps (combined arrival + turn-in in one turn).
- **D-02**: sale or temporary loss is not impossibility.
- **D-03**: actual voluntary participation; no blanket role block.
- **D-04**: partially overlapping multi-goal contracts pay only new deeds; allocation to be specified before release. Still open as decision Nr. 37 in .281 §9.

**Supplement 01.12** (dungeon/quest review, ENT-344–353):
- DQ1-B (ENT-344).
- A stable exclusive clear key, separate from the concrete clear proof.
- Durable clear credit not tied to `clears.slice(-24)`.

**Supplement on the economy review** (ENT-354–368): possession and handover evidence.

## 5. Fable review (01.12, .279) – relevant for the board

- **G1–G10** sound foundations.
- **Bugs:**
  - B1: survivors unreachable after flight.
  - B2: old-cycle survivors remain a permanent danger.
  - B3: deep re-entry shifts the encounter.
  - B4: clear credit exists only in the log truncated to 24 entries (`living.js:225`).
  - B5: floor + cycle is not a unique clear key.
  - **B6**: the world path protects listings, but the dungeon path set a listing to `taken_by_other` and an active clear to `failed`. Foreign groups cleared L1 in 23% / 45% of cycles.
- **Risks:**
  - R1: board booked before arrival.
  - R2: reducer status unchecked.
  - R3: payout/level from the generator unchecked.
  - R5: reset destroys quest objects.
- **Simplifications:**
  - V1: legacy paths give 5 success routes in `contractReady`.
  - V3: floors parsed from text 4 times.
  - V4: four ways an offer vanishes. Since .281 there is one: `listingsGone`, `GONE_WHY = ['expired','taken_by_other','withdrawn']` at `guild.js:2258`.
- **User decisions:**
  - DQ1-B (ENT-344): stable clear contracts despite a foreign clear. A listed daily offer stays until the day's turnover; an accepted contract persists across resets.
  - DQ2-A (ENT-345).
  - GPT-DQ-01..08 (ENT-346–353).

## 6. What was BUILT

### .281 (Etappe 12 `87016676`, acceptance `8d49ec3a`) – D1a + G-M0 + I-P0 [IMPL]
- `anchors.js` (site type, shared D/G anchor store `s.anchors`), `objectives.js`, `contract_terms.js`. `guild.js` delegates.
- Board profile variable: 3 hunts + 1 clear + 1 variable, otherwise 4 + 1.
  - Fallback hunt from the same answer, otherwise 4 offers.
  - Switch `settings.boardVariable` is on by default (`runtime.js:541/603`).
  - Board version board-5.5 → 5.6.
- REACH (latching) and RECOVER (object anchor; optional REACH of the site).
- T1 partial (50%, floor, fixed). Turn-in = report. Impossibility. Promotion counts only full completion.
- Values: reach 0.6–0.8, recover 0.7–1.0, T1 50% (rules.json `guild.board.variable`).
- Tests: `r281_contract_v2`, `r281_contract_settle`, `r281_d1a_acceptance`, `r281_gr2_*`, `r281_anchor_core`, etc.
- **T17 prompt measurement:** system prompt 3,071 tokens (variable) vs 2,357 (counted), +714. Answer 606/439 tokens; long 1,458. **No real generator answer was measured.**
- **Gegenreview 2 fixes, Nr. 1–7 and 20:**
  - a worn RECOVER object counted as lost;
  - anchor binding without a holder check;
  - re-listing reused a turned-in anchor;
  - an unread listing could be accepted;
  - …
- Also in .281:
  - dungeon fixes B1–B3/B5/R8;
  - R1/R2/R5/V3;
  - clear contracts (ENT-344/350);
  - clear quest level = lower bound of the boss span (E1-W3, ENT-111/169).
- Open in .281 §9:
  - Nr. 37: GPT-D-04 allocation.
  - Nr. 38: floor binding of anchor sites in dungeons. Currently refused, so a site cannot be inside a dungeon.
  - Nr. 39: anchor status as desk knowledge.
  - Nr. 44: vested half agreement.
- Observation 15: there is no "go to target" button.

### .282 (K3 `addd9f5e`) [IMPL]
- Fixed GPT-281-E12-01/02/03/04/06/07:
  - TAKE binds (found is not taken);
  - a locked chest refuses find and binding;
  - head-noun binding;
  - a listing is withdrawn if the thing is already at the guild or gone for good;
  - the partial tier can be settled at the desk.
- **S14 start board** (ENT-377/384). The first board of a new campaign carries an L1 intro hunt (qty 1, minor, a weak level-1 individual of an intro body plan). If missing, the engine inserts it without an extra call (`guild.js:1522, 1797–1846, 1895, 1953`).
- **E12-08 deferred until before D1b:** `foundEvents` without search or place proof.
- .282 natural series:
  - REACH proven in campaign B including turn-in, and in C up to READY.
  - **RECOVER, partial tiers and the remaining items were untested naturally.**

### Later board changes [IMPL]
- **.287** (QUEST-06, ENT-406): the board is published as world stock on the granted way to the hall. A3/A2 board-5.8: for counted boards the engine writes task/end-state (`guild.js:1147ff`).
- **.289** (User30 B6, C30-17): a floor already cleared this cycle is **still offered**. Its listing only notes "level N already cleared this cycle (by him/by others) … only his clear after the renewal fulfils it" (`guild.js:541–546`).
- **User29 P31/P32 → board-5.9**:
  - P31: "RECENTLY COMPLETED HERE (last 3 days)" in the prompt (`guild.js:1559–1575`);
  - P32: habitat copy pruning.
- **D4 (ENT-431, experiment `74c12d66`, merged `7d7046c7`; N2-06 `65d26460`)**: the item counts, not the place.
  - Story finds of an anchor are bound without a scope check; the engine's own search stays bound to the area.
  - Bind path `held` (`recovery.js`, 101 lines).
  - `objectives.js:81–91` `fullTiers()` drops REACH in a RECOVER contract.
- **N9-04 (ENT-442, `670d8bfb`)**: RECOVER paused. See §8.
- Verified: all of `87016676`, `8d49ec3a`, `addd9f5e`, `74c12d66`, `670d8bfb` are ancestors of A0 HEAD `2d6d393d`.

## 7. Code state on A0 .292 (verified, read-only)

- **File sizes:** `src/v4/guild.js` 2,312 lines; `objectives.js` 159; `contract_terms.js` 358; `anchors.js` 361; `recovery.js` 101.
- **`contract_terms.js`:**
  - l.29: `BLOCKS = ['REACH','RECOVER','DEFEAT','CLEAR']`.
  - l.31: `FAMILIES = { reach:{blocks:['REACH'],needs:'REACH'}, recover:{blocks:['RECOVER','REACH'],needs:'RECOVER'} }`.
  - So only 2 v2 families exist. FIND/BRING/HANDOVER/DEFEAT_ONE/GUARD/LEARN are **not in code**.
- **`objectives.js`:** l.28 `LATCHING = new Set(['REACH'])`; l.87 `fullTiers` (D4).
- **`guild.js`:**
  - **l.1353–1365 `boardProfile`:** `hunt = size − delivery − (dungeons?1:0) − variable`. `variable = offeredFamilies().length ? 1 : 0`. Comment: "N9-04: only the families not paused …".
  - **l.1431 `offeredFamilies`**, l.1435 `variableShape`.
  - **l.1442–1466 `variableRules`.** With recover paused, the prompt reads verbatim:
    > "someone needs a named place visited (is the boundary stone still standing, has anyone been at the charcoal-burner's hut since the storm); arriving there fulfils it, whatever is found; it promises no investigation."
    - One site anchor; exactly one REACH; `partial: null`.
    - "never a Dungeon, never this town or its hall. No thing, no creature, no person, no monster."
    - Level from the place's established danger, otherwise the board range with qtype ≤ standard.
    - Payout × 0.6–0.8.
    - This is the Fachplan §13.1 example set used literally, and is a likely cause of the "boring" verdict.
  - **l.1515:** "FIXED BOARD: N monster hunts, N deliveries, N Dungeon clearance … plus the variable contract … one fallback hunt".
  - **l.1500–1502:** structural example prompts:
    - livestock pen break-ins ("identify the threat and stop the losses … killed or driven away");
    - "a survey team failed to return … locate them, rescue survivors if possible, and recover an official seal".
    - These suggest multi-goal work that the closed v2 blocks cannot express.
  - **l.1146–1147 difficulty profile:** `progressive = need.c && need.progression && outdoor_boards[rank]`, and `openDifficulty = progressive && counted(profile)`. The variable profile counts as counted (`guild.js:50`), so **by default the "open" F text applies**:
    > "Choose locally plausible hunts across F (levels 1–14), independent of the reader. Where the region supports it, include an accessible low-risk single-foe job and some more demanding choices …"
    - `boardQuotaError` (l.1826–1836) returns early for openDifficulty, so the **legacy level groups** (`legacy_required_levels [[4,7],[8,14]]`, legacy text "one weak introductory level-1 hunt, at least one hunt at levels 4-7, and one at 8-14 … Keep the 4-hunt/1-clearance or 5-hunt distribution") **are enforced only in the non-counted, legacy profile**.
    - In the open profile, only the start board gets the forced L1 intro (l.1524 plus engine substitute).
- **`content/rules.json`:**
  - `guild.board.size` 5;
  - `taken_by_others_pct_per_day` 0;
  - `payout_guide_gold` Novice [30,600], Proven [100,800], Veteran [300,1500], Elite [800,4000];
  - `variable.families.reach.payout_factor` [0.6,0.8];
  - `recover.payout_factor` [0.7,1], `paused: true`;
  - `rank_levels` Novice [1,14], Proven [15,29], Veteran [30,44], Elite [45,59], Master [60,74], Grandmaster [75,89], Legend [90,104].
  - F payout text: L1–3 30–80 G; 4–7 90–180; 8–11 200–350; 12–14 350–600 ("guidelines, not validation limits").
- **Delivery prompt lines** survive under `!noDelivery`, for the legacy and Proven paths. `simpleListingWhy` keeps the legacy delivery regex.

## 8. The RECOVER pause – exact story

1. **.281 D1a:** RECOVER is built: object anchor bound at publication, invisible until bound, search scope (`inScope`), optional REACH of the site, T1 partial "site reached although thing not recoverable". GR2 fixes Nr. 2/4/5 (worn object as lost, binding without holder check, re-listing a turned-in anchor).
2. **.282 K3:** GPT-281-E12-01..07 fixes (TAKE binds; head-noun rule; a locked chest refuses; withdraw the listing if the thing is gone). E12-08 (`foundEvents` without search/place proof) is deferred until before D1b. Natural series: RECOVER **never tested naturally**.
3. **Mechanics natural test K8–K15** (`AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md`, problem #2 around l.768). `reserved_quest_object` is the most frequent recurring blockade: **15 findings in 6 runs** (M1-G-31012, M3-M-32045, M3-M-32051, M3-R-32061, M3-R-32061-T1, M4-G-31012).
   - The narrator lets the item be found in a neighbouring place (hut, farm, clearing) or as a copy.
   - Turn-in then fails with "has not been found".
   - Fixing this inside the old model would need search-scope proximity, i.e. micro-geography, which is excluded by ENT-409/410.
4. **D4 / ENT-431** (user, 10.12, variant C + precision; experiment `74c12d66`): "der gesuchte Gegenstand im Mittelpunkt, nicht der Ort … Fund- oder Suchort ist ein erzählerischer Hinweis".
   - REACH duties that only enforce the presumed site are dropped.
   - Real obstacles (closed containers, required access, explicit search rolls) remain.
   - No micro-geography and no proximity system.
5. **User test N1–N8 + GPT counter-review 11.12** (§17 of `AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md`). N8 89.2% success: GO as a development base, NO-GO for personal acceptance. Remaining RECOVER defects:
   - **GPT-NU-03 / QUEST-18**: a picked-up item is not bound (Kompass P3-R-43002-N8-T1 #49). The firewall's `pc_inventory`: `foundInTake` expects `for_quest`, but the report carried `anchor`.
   - **GPT-NU-04 / GIVE-DESK / QUEST-16**: a lens handed to the scribe makes the contract unfulfillable (P3-R-43002 #23/#24).
   - **Re-loss via DROP** (N2-R-42002 #79).
   - **Desk-location refusals** DESK-02/03.
   - A find elsewhere is bound (N3-W-42004 #78/#79), so D4 itself works.
   - **User E2 A → ENT-436** (handing the item to the guild scribe counts as turn-in). **E6 B → ENT-440** (buying the actual quest item is allowed). Both decided, **not implemented**.
   - GPT also asked to check that `fullTiers()` removing REACH affects only redundant find-site conditions, not future mixed contracts.
6. **ENT-441** (user, 11.12, "Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest"). Goal: "stabile spielbare Grundlage, keine weitere Optimierungsschleife". QUEST-18, GIVE-DESK (ENT-436) and quest-item purchase (ENT-440) are explicitly deferred.
7. **ENT-442 = N9-04** (`670d8bfb`):
   - Switch `content/rules.json` `guild.board.variable.families.recover.paused: true`.
   - Read via `guild.js offeredFamilies` in boardProfile, the prompt and `variableListingWhy`.
   - A recover answer yields its slot to the fallback hunt.
   - Code, mechanics and tests are kept: 14 files / 83 tests via `tests/helpers.js offeringRecover`; new `tests/v4/n9_recover_paused.test.js` (3 tests).
   - No migration; existing listed or taken recover contracts keep their rules.
   - **Reactivation (register):** "Nach einer Überarbeitung auf Grundlage von D4 (ENT-431), E2 (ENT-436) und E6 (ENT-440): `paused` entfernen."
8. **Now:** A0 .292 has the pause active (rules.json verified). **[DECIDED-PAUSED]**

Underlying cause, my synthesis: RECOVER asked the narrator to honour a hidden, engine-reserved object identity at a specific micro-place. The narrator naturally relocates, duplicates or gifts the thing. Each patch (scope, head noun, TAKE, held) closed one hole and exposed the next (handover, purchase, pickup binding). It is the same "stable identity across free narration" problem that killed delivery in .77–.87.

## 9. Deferred items and why

| Item | Status | Reason |
|---|---|---|
| D1b FIND, person anchors, hidden places | [PLAN] | gated on D1a proving itself naturally; E12-08 to be fixed first. Never declared met |
| D2a BRING / HANDOVER | [PLAN] | delivery history (identity failure); ENT-80/128 |
| D2b DEFEAT_ONE + N7, localMatters, deeds, item reward | [PLAN] | stage order; QUEST-03/10 not built |
| D3 GUARD / LEARN, personal ventures | [PLAN] | stage order; needs turn-context deadlines (S7) and engine-owned secret facts |
| GPT-D-04 allocation of overlapping deeds | open (.281 §9 Nr. 37) | not needed while only REACH/RECOVER exist |
| Anchor sites inside dungeons | refused (Nr. 38) | floor binding unsolved |
| GIVE-DESK (ENT-436), quest-item purchase (ENT-440), pickup binding (QUEST-18, ENT-441) | decided, not built | N9 prioritisation |
| RECOVER on new boards | paused (ENT-442) | see §8 |
| Delivery / escort | dormant since .75 / .87 | identity failures (Run 11: 0 receipts / 13 refusals) |
| Private quests | off since .83 (ENT-06) | — |

## 10. Register QUEST-01..18

Extracted from `ideenregister/register.json` with python.

| ID | Title (short) | Status | Gist |
|---|---|---|---|
| QUEST-01 | new adventure families | teilweise | .281 D1a variable slot REACH/RECOVER, anchors, T1; User23 R1 false-READY fix (`63c3aaf9`/`606540fb`); FIND/BRING/HANDOVER/DEFEAT_ONE/GUARD/LEARN open |
| QUEST-02 | delivery/escort reactivation | teilweise | code dormant; return only as HANDOVER/BRING in phase 2 (ENT-80/128) |
| QUEST-03 | overlapping hunts / special targets | nicht umgesetzt | N7 for phase 2; prototype S9 subtracts by population, not full creditability |
| QUEST-04 | dungeon variety | teilweise | B1–B3/B5/R8 fixed in .281; User24 found an empty, undemanding dungeon |
| QUEST-05 | board composition | teilweise | 3+1+1 / 4+1; S14 start board; no freer composition approved; P31/P32 in .288 |
| QUEST-06 | board at arrival | teilweise | .287 arrivalBoard; rumors as inspiration moved to QUEST-10 |
| QUEST-07 | dungeon cull credit with location reference | umgesetzt | Patch 8.3 |
| QUEST-08 | guild board base system | umgesetzt | .281 R1/R2/R5/V3, F0, listingsGone |
| QUEST-09 | milestones / alternative paths | teilweise | v2 fixed goals; rest is D1b–D3 |
| QUEST-10 | causal follow-ups / regional identity | nicht umgesetzt | N10, phase 2 |
| QUEST-11 | living-dungeon base | umgesetzt | .277 / .281 |
| QUEST-12 | personal ventures | nicht umgesetzt | N5, phase 3 |
| QUEST-13 | partial / failure / promotion | umgesetzt | T1 in .281; no "settle partial" button (P3) |
| QUEST-14 | clear quest level from the floor | teilweise | lower boss bound; F 5/standard; qtype always standard; a floor without a boss slot still gets the boss bound |
| QUEST-15 | recovery find outside scope / copy | teilweise | D4 (ENT-431); paused via ENT-442 |
| QUEST-16 | GIVE-DESK | nicht umgesetzt | ENT-436 E2 A decided, deferred |
| QUEST-17 | bought recovery item | nicht umgesetzt | ENT-440 E6 B decided, deferred |
| QUEST-18 | binding a picked-up item | nicht umgesetzt (zurückgestellt) | ENT-441; Kompass #49 |

Key ENT for quests:
- ENT-02/06/24 (old constraints);
- ENT-69 (place knowledge);
- ENT-73–86 (N1–N14);
- ENT-111/169 (clear level);
- ENT-117–128 (O1–O12);
- ENT-174;
- ENT-344–353 (dungeon/quest review);
- ENT-377/384 (start board);
- ENT-406 (board at arrival);
- ENT-409/410 (new architecture);
- ENT-420 (area hunting);
- ENT-431/436/440/441/442 (recovery chain);
- ENT-488 (atlas, 107 settlements / 392 subareas).

## 11. Kanon §6 / §7 current rules (`02_DESIGN_KANON.md`)

- **l.230:** "Board: 4 Jagden + 1 geeignete Dungeon-Ebenenräumung, sonst 5 Jagden; seit .281 ist … einer der Jagdplätze ein variabler Vertrag". Also: board at arrival (.287); start board (.282 S14, L1 intro).
- **l.232:** clear contracts (ENT-344/350). A listed daily offer stays until the daily turnover. An accepted contract stays across resets. A foreign clear does not cancel it. Credit comes only from his own clear after acceptance.
- **l.239–243** "[VERBINDLICH ab .281] Vertrag v2: Aufsuchen und Bergung":
  - board 3+1+1 / 4+1;
  - anchors;
  - latch in event order;
  - TAKE binding (.282);
  - turn-in = report;
  - T1 50%;
  - promotion full only;
  - R-A payout.
- **l.244:** "Nicht gebaut: Suche (FIND), Personenanker, Lieferung, Eskorte, Taten, Folgeaufträge, Fundstätten."
- **§7:** dungeon structure; entry group R2-04; D9 traps; sections (.190); .281 floor instance / survivors / reset / path order / return stone.

## 12. Contradictions and flags

1. **[CONTRA] Kanon §6 l.239–243** still presents "Aufsuchen **und Bergung**" as binding and does not mention the N9-04 pause (ENT-442). The code has `paused:true`.
2. **[CONTRA] Register text is stale.** ENT-442 says "implementiert im Experiment (`670d8bfb`), nicht im regulären Stand A0". ENT-431 and QUEST-15 have similar text. But A0 has been .289+ since 14.12, and `670d8bfb` and `74c12d66` are ancestors of A0 `2d6d393d`.
3. **[CONTRA] Kanon header and board version.** The header covers changes "through .286". The board version mentioned is board-5.6 (.281), but the code has `BOARD_VERSION = 'board-5.9'` (`guild.js:45`).
4. **[CONTRA-soft] Kanon l.230 vs code.** The Kanon describes "sinnvoller F-Einstieg und höhere Zielspannen" generically. The code has two difficulty texts:
   - the default variable/counted profile uses the **open** text ("across F (levels 1–14), independent of the reader"), with no level groups enforced;
   - the legacy profile enforces L1 + 4–7 + 8–14 (`legacy_required_levels`).
   - The user's 15.12 wish "keine festen Gruppen 4–7/8–11/12–14" is therefore **already mostly true by default**. What remains: the L1 (not L1–4) intro on the start board, the fixed 3+1+1 quota, and the open text's "accessible low-risk single-foe job" nudge.
5. **[CONTRA] User wish 2.2 vs ENT-344 / .289.** The user wants no offer to clear a floor that is already cleared this cycle. The code (User30 .289 `guild.js:541–546`) still lists it, with an "already cleared this cycle … only his clear after the renewal fulfils it" note. ENT-344 (DQ1-B) deliberately keeps listed offers until day end. This needs a new decision that supersedes or refines ENT-344, while keeping its protection of accepted contracts and earned credit.
6. **[CONTRA] REACH prompt.** It literally reuses the Fachplan §13.1 examples ("boundary stone", "charcoal-burner's hut") and says "it promises no investigation". This is GPT limit #1 ("REACH proves no insight") turned into a design that is boring by construction.
7. **Fachplan line refs are stale.** They point at .277 (`guild.js:1344` promotion; `guild.js` 1,361 lines). guild.js is now 2,312 lines.
8. **Currency.** The Fachplan uses cp. The product uses gold (`payout_gold`, ENT-415 "1 cp = 1 G").
9. **FIND phase.** Forschung D phase 1 included FIND; Fachplan D1a dropped it to D1b.
10. **D1a acceptance gate never declared met.** D1b–D3 are "until D1a proves itself naturally". REACH was naturally proven (.282 campaign B), RECOVER never was, and is now paused. Nobody formally re-planned D1b.
11. **Structural example vs blocks.** The board prompt (l.1502) uses a multi-goal "survey team … rescue survivors … recover an official seal" example that the shipped blocks cannot represent mechanically. It is only "structure", but it pushes the generator toward RECOVER-like hunts.
12. **Rivalry and foreign takers.** `taken_by_others_pct_per_day` is 0, so rivalry and "taken by others" are inert. Only the dungeon foreign clear acts.

## 13. Valuable vs obsolete

### Still valuable (independent of the old architecture)
- Situation, not script. A closed set of **postcondition blocks over engine facts** (P2): "narration proposes, engine decides".
- Event-order latching for transient facts, never past a halt. Durable facts are read at turn-in.
- Performance keys (a deed is credited once, O7-A) and exclusive keys at acceptance.
- Predefined partial tier T1. Impossibility without penalty. Only full completion promotes.
- Turn-in = report (N4); no artificial proof tokens.
- Fallback from the same answer; no extra model call (ENT-117).
- Engine-inserted guarantee offers (S14 pattern), a model for "first board has an L1–4 combat contract".
- `localMatters` / organic follow-ups (N10). The four organic tiers.
- DEFEAT_ONE alongside a cull (N7, set filter).
- GUARD with turn context (S7).
- LEARN as an **anchored secret fact owned by the engine** (L-1), never a model-judged cause.
- Variety rule: offers must differ in problem, place and play experience. Plus "RECENTLY COMPLETED HERE" (P31).

### Constraints from now-obsolete or changed architecture (ENT-409/410, A0 standard since 14.12)
- Micro-geographic search scope (`inScope`) and mandatory REACH of a find site. Already replaced by D4. ENT-410: ordinary sub-places need no IDs; "Umfang ist kein Ziel".
- Strict name/role regexes for delivery recipients (`simpleListingWhy` legacy). Under ENT-409 the D layer resolves identity by world memory and snapping, not by rejection.
- The N2 rule "bind all anchors at publication". Under §13 (world memory; quest objects pre-booked at the find site when reached or searched, `ARCHITEKTUR §13`, table l.204/694/703) the binding can happen at engagement rather than publication, as long as the quest value stays tied to a reserved engine ID (§13 rule 3, l.1001).
- ENT-24 / old travel and place rules. ENT-409: "gelten für den vorhandenen Build, für die neue Architektur nicht unverändert vorgeschrieben".
- Area hunting (ENT-420): the whole surroundings count, so hunt-site precision is no longer a constraint.
- RECOVER's failure is largely a symptom of the old N-strictness (identity across free narration). The new P/D/N split (P stays strict for quest value; D appends, never replaces) is the intended cure, but it was not re-applied to RECOVER before the pause.

## 14. User wishes 15.12 vs current rules (for the redesign)

| Wish (discussion §2) | Current rule / code | Gap |
|---|---|---|
| 1 dungeon-clear contract only if a target is clearable this cycle | 0–1 clear; a cleared floor is still listed with a note (.289); ENT-344 keeps listed offers until day end | new rule needed; protect accepted contracts and credit |
| ≥1 more combat contract | 3 hunts + clear + variable by default | already true; would become a floor, not a quota |
| other offers far freer | variable slot = REACH-only; quota fixed via `boardQuotaError` | need more families or a freer slot count |
| ~5 offers as a guideline | `size: 5`, exact quota check | make soft |
| level variance across F L1–14, no groups | default open profile already "across F (1–14), independent of the reader"; legacy groups only in the legacy profile | mostly there; remove legacy text/groups; clamp by place danger |
| first board ≥1 manageable L1–4 combat | S14 forces L1 minor single-foe | widen to L1–4 |
| no scaling to player level | open text "independent of the reader" | already true |
| cleared dungeons not offered as immediately executable | contradicts .289 note behaviour / ENT-344 | decision needed |
| REACH boring | prompt literally boundary-stone / charcoal-hut | redesign; "promises no investigation" |
| RECOVER paused | `paused:true` | respect; reactivation gate = D4 + E2 + E6 rework |

Research question ("many narrative types on few reliable fulfillment principles"): history strongly supports this. Forschung D/Fachplan D already chose about 10 blocks over engine facts; the failures came from blocks that rely on a hidden reserved identity surviving free narration (RECOVER, delivery). Blocks that read engine-owned facts (DEFEAT kill events, CLEAR floor state, REACH arrival via movement) worked. That points to principles like:
- kill / defeat in an area;
- arrival at an engine place;
- time passed in place (GUARD);
- an engine-pre-booked object (pre-booked at engagement per ENT-409 §13, not at publication);
- an engine-owned fact revealed (LEARN L-1).
