# R5 – World variety and content architecture (Fachplan G, Forschung G, Fachplan I, Forschung I) vs. product A0 .292

Research note for the Guild-board / quest redesign. Read-only audit, 15.12.2026.

Sources:
- Documentation repo `<Doku-Repo>` (main).
- Product dev line A0 `avereth-engine` at `2d6d393d` (build .292, "Vierstufiger Gesamtatlas…"; previous c1ab5d84 .291), checked out at `<A0-Checkout>`.

Abbreviations:
- FP-G = `recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md` (1008 lines, 30.11.2026, base .277 cd5a9536)
- FO-G = `recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md` (459 lines, base .276 d2a4ba58)
- FP-I = `recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md` (735 lines, base .278 208b9b1d, "gilt für .279")
- FO-I = `recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md`
- DISK = `recherche/DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md` (today, non-binding)
- AT-P2 / AT-P34 = `recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_2.md` / `_PAKET_3_4.md`
- NT-A = `recherche/AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md`
- LB15 = `recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md`; product file `lorebook/Avereth_World_Lore_v0.15.json`

Status legend:
- **IMPL** = in A0 .292 code/content
- **PLAN** = planned and decided, not built
- **PAUSED** = decided but explicitly deferred or "only on need"
- **REJ** = rejected

---

## 0. Executive view for the board redesign

1. **The anchor core exists, but the world holds no anchor content.**
   - `src/v4/anchors.js` (361 lines) is implemented as G-M0, part of D1a (.281 Etappe 12).
   - It only knows `ANCHOR_KINDS = [SITE, 'object']` (anchors.js:27). It is used only by quest anchors (`anchor.q.<quest>.<key>`, anchors.js:42) of variable contracts (contract_terms.js:19/253).
   - Grep finds no `anchor.w.*` content anywhere, and `content/lore.json` has no `anchors` key.
   - The kinds person / creature / teacher / merchant / dungeon / legend / fact (FP-G §2.2) do not exist yet.
   - So "Weltanker" are a ready-made *mechanical fulfillment primitive* (establish → found(located/content) → bound) that is currently exercised only by REACH/RECOVER. This is the strongest candidate for "few shared fulfillment principles".
2. **The world's quest seeds exist as lore text, not as mechanics.** Lorebook v0.15 (75 entries, IMPL in A0) carries:
   - culture WAYS per realm
   - 9 sub-cultures, among them oath-stone border markets and river tolls
   - 8 species cards: goblins "fully sapient … a ransom, a trade in salt or metal, a truce"; ogres "Food paid as toll, a contest or riddle"
   - the restless dead with cause–binding–solution
   - spirits
   - legends L1 and L2 with a protection sentence

   None of this has an engine path. Sapience is still `e.kind !== 'creature'` (envelope.js:38). A truce, ransom or toll with a goblin or ogre cannot be booked or credited. **Lore promises options the contract engine cannot verify.**
3. **The geography track diverged from FP-I.**
   - FP-I planned named content regions and routes (I-P4/I-P5, ENT-280/289: Ashbridge March, Thornfell, Alder Vale, Westmoor, Glassmere Lakelands, Spring Hills).
   - What was built instead is the generic Umland region per settlement, `<Settlement> countryside` (`domain.js:1008`, Architekturtransformation Paket 2), plus Paket 3 area populations (`population.js`). The hunting ground of a board hunt resolves to an *area* (`guild.js huntGround` :1219).
   - lore.json has no `regions` and no `routes`.
4. **The main fulfillment failure class the redesign must respect is hunt credit across area and species.**
   - Kills of narrated variants ("reed serpent" vs. population `serpent`, "grey she-wolf") or kills in the wrong area ("Marla Tetch's barley fields" booked in town) never count.
   - The fix options are open user decisions, NT-A §5.1: Art (a)/(b)/(c) and Gebiet (a)/(b)/(c).
5. **Today's board.**
   - Rules: `rules.json guild.board` with size 5. The F band is Novice [1,14].
   - Prompt: "Choose locally plausible hunts across F (levels 1–14), independent of the reader".
   - Variable families: only `reach`, payout factor [0.6, 0.8]. `recover` is `paused: true` (N9-04, 11.12.2026), via `guild.js offeredFamilies` :1431.
   - The start board needs an intro hunt "qty 1, level 1, qtype minor" (guild.js:1282, :1524, `startBoard` :1896; ENT-377/384). The owner now wants level 1–4.
   - `drive_off` exists as a counted alternative to killing (rules.json guild.drive_off; guild.js defeatTally).

---

## 1. Definitions (as used in the plans)

| Term | Definition | Source |
|---|---|---|
| Weltanker (anchor) | Persistent record in `s.anchors`. id `anchor.w.<realm>.<slug>` (world) or `anchor.q.<quest>.<key>` (quest). Has kind, origin, `lore.secrecy` local/guild/secret, `discover`, `access` open/hidden/locked/guarded, `contents[]` with reserved ids, `features[]`, `guardian`, `links`. "Wert hängt an Ankern": value exists only where an anchor reserves it. | FP-G §2.2; FP-I §2.2 |
| Seven knowledge layers | existence → reserved identity → NPC knowledge → player knowledge → encounter → materialization → uniqueness. | FP-G §2.3; FP-I §9 |
| Weltbestand vs. Spielerwissen vs. Narratorwissen vs. Erreichbarkeit | Stock in the world is independent of what the player knows, what the narrator may say, and whether it is reachable. | ENT-219 (Forschung I) |
| Fundstätte (find site) | Discoverable place with optional reserved contents. Types: abandoned camp (open); bandit hideout (guarded, stolen goods have owners); ruin, grave or shrine (taking offerings has a world consequence); cache; curiosity. Seven types in FP-I Beleg 06 with a distinguishability test. | FP-G §3.1; FP-I §7 / Beleg 06 |
| Population special (MON-07) | Named elite individual of a regional population, from a realm pool of K=2–3 per F band. Level in the upper part of the population span. Signs as hint, `localLore`. Bound only in its habitat. No forced fight. | FP-G §4.1 |
| Legend | Record with `truth`, `unresolvable`, `versions[].grade`, `holders`, `remains`, `lore_entry`. L0 Hollow King, L1 Ash of the Bridge, L2 Grey Ford Company, L3 School Without a Roof; L4–L6 reserve (ENT-217). | FP-G §3.7; FP-I §7 / Beleg 06 |
| Artkarte (species card) | Lore card per recurring monster: society forms, motives, signs, non-violent exits. | FP-I Beleg 08; LB15 #65–#72 |
| Sapience | Engine notion. Today `sapient = e.kind !== 'creature'` (envelope.js:38). Planned M-S1: `rules.json creatures.sapience` with goblin, goblin_shaman, kobold and ogre sapient. M-S2: 5–6 gates for talk, trade and surrender with sapient creatures. | FP-I §9, Beleg 08 |
| Living Dungeon vs find site vs ordinary place vs habitat | Four distinct place kinds. Only a Living Dungeon has floors, a reset and clear-credit. | FO-I (dungeon kinds) |
| Umland | `<settlement>.umland`, kind `region`, `umland_of`, `danger: 'settled'`, "kein eigenes Reiseziel". | AT-P2 §1.3; domain.js:1008 |
| Area / habitat | `population.js isArea`: an Umland or a named landscape (region/wilderness), never a true Dungeon. `habitatOf` is the nearest area in the place's lineage. | population.js:1–40 |

---

## 2. Implementation status matrix

### 2.1 Fachplan G packages (FP-G §12)

| Package | Content | Status in A0 .292 | Evidence |
|---|---|---|---|
| G-M0 | Anchor core (`s.anchors`, events) | **IMPL (partial)**: kinds `site`, `object` only. Events `anchor.established`/`bound`/`found`. No `anchor.assigned` (FP-G planned 4 events). `FOUND_STAGES = ['located','content']`, `BIND_HOW = ['object.new','search','held']`, `AUDIENCES = player/planner/narrator/extractor/engine`. | anchors.js:26–38; used in contract_terms.js:253, unlisted.js:222, commands.js:1259, catalog.js:684 |
| G-K1 | Unique trait | not checked in detail; FP-G §5 | — |
| G-K2 | Settlement character | **IMPL for 5 of 8**: alderwatch, glassmere, ashbridge, asterhall, blackgate. **Missing**: crownheart, cinder_throne, thornheart. | lore.json `locations[*].character`; settlement.js:271+ (`settlementCharacter`, `characterOccasion`, `characterLine`; .281 Etappe 13) |
| G-K3/K4 | (light content packs) | not verified | — |
| G-M1 / I-P6 | World anchors, find sites per realm | **PLAN**. Scope O-G3-A per start realm: 2–4 find sites, 2–3 specials, 1 master, 0–1 merchant. | no `anchor.w` in content |
| G-M2 / MON-07 | Population specials | **PLAN** | — |
| G-M3 | Masters/teachers with `requires` deed/proficiency/rank/fee | **PLAN** | — |
| G-M4 | Commission (fee 40–60% of target price; `commission.ordered/delivered`) | **PLAN** | — |
| G-M5 | Traveling merchants on fixed routes | **PLAN** | — |
| G-M6 / I-P7 | New dungeons (Howling Cleft, Scarp Hold, …) | **PLAN** | lore.json dungeons: mossback, glimmerdeep, old_crown only, without `public` or `founding` |
| G-L1..L7 | Later: legends record G-L2, cycle features G-L4, higher-rank strays G-L6, … | **PAUSED/later** | FP-G §12 |
| O-G11-C | Provenance check for narrated "enchanted sword" | **PAUSED** (observe first) | FP-G §3.6 |

### 2.2 Fachplan I packages (FP-I §12)

| Package | Content | Status | Evidence |
|---|---|---|---|
| I-P0 | Prompt hygiene: remove the live "bog strider colony at the eel-weirs of the Reed Flats" example and the unreachable delivery examples (Fenwick, Gretha at Thornhollow) | **IMPL** (as Teil D under board-5.x; placeholders `<creature>`, `<place>`, `<name>, <role>, <exact place>`) | guild.js:36–44 comment ("Teil D (I-P0 …; ENT-227, ENT-287)"); `BOARD_VERSION = 'board-5.9'` guild.js:45 |
| I-P0 residue | Leader name pool still includes "Old Harl", "Mira Fenwick", "Tamsin Reed" | **open/residual** | rules.json:744 `leader_names` (FP-I cited :676 at .278) |
| I-P1/P2/P3 | Culture cards, sub-cultures, weekdays, guild emblem, legends S1, narrator rules | **IMPL in Lorebook v0.15** (75 entries; culture as WAYS inside REALM entries, no new constant entry, ENT-282) | `lorebook/Avereth_World_Lore_v0.15.json` uid 42–46 REALM, 50–59 SUBCULTURE/CUSTOM, 60 GUILD, 61 CALENDAR, 62 feasts, 63 dead, 64 spirits, 65–72 SPECIES, 73 L1, 74 L2; LB15 §1 |
| I-P4 | Named regions per realm (W0–W5 stages) | **NOT IMPL as planned.** Replaced in practice by the generic Umland (Arch-Paket 2) | domain.js:1008; lore.json has no `regions` |
| I-P5 | Routes `route.<a>~<b>`, KNOWN WAY line, 6 start edges (ENT-289), waters (ENT-288) | **NOT IMPL** (no `routes` in lore.json). `known_routes.js` exists (separate mechanism, not checked) | — |
| I-P6 | Find sites, legends L0–L3 as anchors | **PLAN** (lore only: L1, L2) | — |
| I-P7 | Four new dungeons | **PLAN** | — |
| I-P8a / I-M4 stage 1 | Board protection `guild.protected_peoples` + `habitatWhy` (+≈35 tokens, ENT-293/301) | **NOT IMPL** (grep `protected_peoples` = 0 hits) | — |
| I-M4 stage 2 | Deed contracts (Vertrag v2 `deed {act, where, when}`, `standing` outlaw/oathbreaker/protected, non-violent "bring before the oath-stone court", ENT-212) | **PLAN** | — |
| M-S1 / M-S2 | Sapience table / gates | **PAUSED, only on need** (ENT-209/285) | grep `sapience` = 0 hits |
| Organic settlement catalogue | O-G12-A | **PLAN** ("a later step") | settlement.js comment |

### 2.3 Architekturtransformation (other track, now in A0)

| Item | Status | Evidence |
|---|---|---|
| Flat place model, one parent per place (settlement or area) | IMPL | AT-P2 §1.1; `place_refs.js FLAT_PARENTS` |
| Umland region per settlement, `danger: 'settled'`, not a travel target, known on arrival | IMPL | domain.js:1008; AT-P2 §1.3 |
| Populations on areas (`area.populations`), `habitat` set by engine | IMPL | population.js:1–40; AT-P34 §2.2 |
| Hunt credit only for a kill by him or his party, in the hunting area, of the target species and life stage. No credit for a found corpse, a foreign kill or a narrated-only death | IMPL | AT-P34 §2.2 (`guild.js huntCredit`, `tests/v4/p3h_hunt_area.test.js`) |
| Board hunt ground resolved to an area (`huntGround`, `namedParent`) | IMPL | guild.js:1184, 1219, 2163–2165 |

---

## 3. Decisions (ENT) that constrain the redesign

Grouped by theme. "Hard" means it directly limits board/quest design.

### 3.1 World value and identity (hard)
- **FP-G §2.4 rule / O-G1..13 = ENT-174..186:**
  - Valuable anchors come only from content or the fixed realm plan, never from narrated or board places.
  - Board habitats are `realm.<slug>` places created by `guild.js bookBoard`. 17 runs produced 84 such places.
  - Per-place or per-species pools inflate: FG01 prototype, 30 days, 300 runs, P=0.1, K=3, gave per-place 5.5/16.6/11.7 specials and per-species key 1.8/2.0/6.8. Therefore the **realm pool is capped at 3** (`FACHPLAN_G…/ausgaben/fg01_ankervorrat.json`).
  - Board implication: a board contract may *reference* a world anchor, but may not *create* value.
- **GPT-FG-02:** uniqueness holds even after sale or destruction.
- **FP-G §3.5:** rare narrative encounters (shooting stars, a stray fable beast, a foreign procession, a castle mirage) **never book value, teaching access or an elite profile**.
- **Designation lock:** elite status comes only from content or the pool, never from prose.
- **FP-G §3.2 find content F/E:**
  - F coins 5–60 cp; E coins 30–250 cp.
  - Quality ≤ superior; a unique trait only in designated content.
  - No exceptional items, no Passive Stones, no D+.
  - "Nothing valuable" is explicitly allowed.

### 3.2 Progression and fairness (hard)
- **ENT-05:** no PC-level scaling. This matches the owner's wish.
- **ENT-22/65:** no growth over time (monsters do not level up while unattended).
- **ENT-161:** rejection of pity timers and similar mechanisms.
- **ENT-06:** no formal private quests. The QUEST-12 personal goals (`goal.set` with a player quote only) carry no reward and no XP.
- **FP-G §8.3 deeds with keys**, no bonus:
  - `anchor:<id>:locate`
  - `foe:<entity>:exceptional`
  - `legend:<id>:truth`
  - `dungeon:<id>:<floor>:unrested`

### 3.3 Dungeons (hard)
- **ENT-30:** no side chambers.
- **ENT-101/162 (GPT-G-03):** starter dungeons unchanged.
- **ENT-214 (I-D2):** the first new dungeons have **no permanent non-violent end**. Bellwater Crypt has no non-violent end at first.
- **FP-G §4.4 G-L4 cycle features:** at most 1 per cycle, booked in `dungeon.reset`, for new dungeons only. Finding G04: no personal run ever saw a second cycle.
- **ENT-344..353 (DQ review, 01.12.2026):**
  - Anchors are protected from reset (R5).
  - Anchors attach per actual floor instance.
  - **DQ1-B:** foreign parties act for real, but their success is their own; **ordinary clear contracts are not withdrawn.** This conflicts with the owner's current wish (DISK §2.2) to remove an unaccepted clear offer once the offered floor was actually cleared, including by others.
  - **DQ2-A:** no party teleport.
- **FP-I Beleg 07 DG-05:** a foreign clear gives no PC credit.

### 3.4 Monsters and sapience (hard)
- **ENT-209/285:** M-S1/M-S2 only on need.
- **ENT-293/301:** I-M4 stage 1 board protection (`guild.protected_peoples`, `habitatWhy`). Decided, not built.
- **ENT-212:** deed contracts with non-violent "bring before the oath-stone court". Planned on Vertrag v2.
- **Interim rule (FP-I Beleg 08):** traders, envoys and hermits of sapient species are modelled as **persons** with a species note. This is the only way today to talk or trade with a goblin.

### 3.5 Content architecture (soft-hard)
- **FP-I §2.2:**
  - "Inhalt beschreibt Bedingungen, nicht Ereignisse" (Saatgut statt Drehbuch).
  - One home per content type (seven stock classes, each with one home).
  - Stable IDs.
  - Validation P1–P10 (`tests/content/world_content.test.js`), FP-I Beleg 09.
- **ENT-282:** culture lives in the REALM entries, so no new constant lorebook entry.
- **ENT-216/291:** legend protection sentence: "No relic, heir, survivor, proof, treasure or place of this tale exists until play establishes it in the world" (LB15 #74 text).
- **ENT-217:** L4–L6 kept in reserve.
- **ENT-284 (I-N8) / ENT-295 (GPT-FI-01) / TECH-18:**
  - Avoid `hash32 % 2^k` field coupling. It alternates counts per cycle: count alternation 24/24, P1b in FP-I Beleg 07.
  - Use a mixed `fmix32` for new draws.
  - Relevant for any new random level/variance draw on the board.
- **ENT-54:** no save migration; each build is accepted with a new campaign.

### 3.6 Board-specific existing decisions (to be revised by owner wish)
- **ENT-377/384 (.282 K3, S14, GPT-282-04):**
  - The first board of a new campaign carries an introductory hunt "qty 1, level 1, qtype minor, one weak ordinary animal or Monster" (guild.js:1524, 1797, 1829).
  - Intro repair prompt at guild.js:1276 ("habitat min_level=max_level=1 … ordinary anchor HP <=35, ATK <=10").
  - The owner now wants "one combat contract level 1–4" (DISK §2.4).
- **N9-04 (11.12.2026):** RECOVER paused (`rules.json guild.board.variable.families.recover.paused = true`). "New boards offer no recover contract until it is reworked (D4, E2, E6 the basis); contracts already listed or taken keep their rules."
- **`legacy_required_levels: [[4,7],[8,14]]` for Novice:** still in `rules.json guild.outdoor_boards.Novice`. The owner explicitly does not want fixed groups 4–7/8–11/12–14 (DISK §2.4).

---

## 4. Doc/code contradictions and divergences

| # | Contradiction | Where | Consequence for board |
|---|---|---|---|
| C1 | FP-I names regions and routes (ENT-280/288/289). The product has a generic "countryside" Umland per settlement and no named regions. Board habitats hang under the Umland, or are areas in their own right until named. | FP-I §6, Beleg 05 vs domain.js:1008, AT-P2 §1.3 | The redesign has no named regional geography to draw on. Any "regional population / regional story" needs either the Umland or the planned region JSON. |
| C2 | The lorebook declares goblins "fully sapient" and ogres "Sapient" with non-violent exits (ransom, salt trade, truce, toll, riddle). The engine treats them as `kind: 'creature'`, so `sapient = false` (envelope.js:38). The trade UI is persons only, surrender only via `intent: surrender`, and guild contracts count populations, never persons. | LB15 #65, #67 vs envelope.js:38; FP-I Beleg 08 creature path matrix (`trade_input.js:8–13`, `surrender.js:7–9`, `guild.js:835, 380–384, 1300–1306` at .278) | Negotiation/rescue quests involving goblins/ogres cannot be mechanically fulfilled. The narrator may tell a truce, but nothing counts. |
| C3 | I-P8a protection (`protected_peoples`) is decided but not built. Kobold is an alias of goblin, troll an alias of ogre. Kobolds are "common" traders and interpreters at oath-stone markets (LB15 #59). | FP-I §9 vs code | A hunt contract "cull 4 kobolds" is still generatable. That conflicts with the lore. The redesign should apply the protection list when it adds hunts. |
| C4 | DQ1-B (ENT-344..353) says ordinary clear contracts are not withdrawn on a foreign clear. DISK §2.2 (owner wish, not yet decided) says an unaccepted clear offer disappears once the floor is actually cleared, by anyone. | FP-G addendum vs DISK | Needs an explicit new user decision. Accepted contracts and earned clear-credit must be kept either way. |
| C5 | FP-G §2.2 lists 11 anchor kinds and 4 events (incl. `anchor.assigned`). The code has 2 kinds and 3 events. | anchors.js:27, 36 | Person, creature and population-special anchors (needed for DEFEAT_ONE, rescue and escort targets) are not available. Extending ANCHOR_KINDS is a prerequisite. |
| C6 | FP-G §2.4 board habitats get `near: need.branch` (§3.3). AT-P34 replaced place-chain populations with area populations. FP-G's code evidence (Beleg 01 at .277: guild.js:1252 bookBoard, features.js:254, camp.js:108, world.js:3459/3501, living.js:167, special_rewards.js:42) is stale. | FP-G Beleg 01 vs guild.js:2139 bookBoard | Re-verify all FP-G code assumptions before reuse. |
| C7 | Settlement character exists for 5 of 8 settlements. FP-I §5 has a table for all 8. Lorebook #47–#49 contradiction is noted as "intentionally open" (FP-I Beleg 04). | lore.json | Board seeds from `pressures` work only in 5 settlements. |
| C8 | The leader name pool still has "Old Harl", "Mira Fenwick", "Tamsin Reed". Tamsin Reed is also the planned survivor of the fallen company in FO-G B3. | rules.json:744 | Risk of name collision between a generic party leader and a planned handcrafted quest NPC. |
| C9 | The species contract versus the extractor contract: the extractor is told to keep creative species names ("may be newly invented fantasy fauna … Do not force the creative species name to equal an anchor"). Hunt credit needs `sameSpecies`. | NT-A §5.1 | False "unrecognized completion" in hunts. This is the biggest reliability gap for adding *more* hunt/combat offers. |

---

## 5. Implications for "few shared fulfillment principles"

Mapping the planned world mechanics onto a small set of verifiable primitives. These are all things the engine already books or the plans designed.

| Primitive | Booked by | Already used | Plan source | Quest types it can carry |
|---|---|---|---|---|
| P-DEFEAT (count) | `huntCredit`/`defeatTally` in area plus species, `drive_off` variant (escaped counts) | hunts, culls | Arch P3; rules.json drive_off | hunts, culls, ambushes, "drive off the pack", protect herders (D3 GUARD), clear raiders |
| P-DEFEAT_ONE (identified individual) | needs a creature/population_special anchor (not built) | — | FP-G §4.1 ("DEFEAT_ONE contract (D2b) can reference the individual") | named beast (Old Splittusk), elite of a population, warlord, a bandit leader |
| P-CLEAR (dungeon floor) | living.js floor state + clear-credit | clears | Arch, D | dungeon clears; G-L4 cycle features later |
| P-REACH / LOCATE (anchor found `located`) | `anchor.found stage located` | REACH variable | anchors.js:29 | scouting, find a missing camp, map a ruin, trace the cause (investigation step) |
| P-CONTENT (anchor found `content`) / BIND (`object.new`/`search`/`held`) | `anchor.found stage content` / `anchor.bound` | RECOVER (paused) | anchors.js:29–35 | retrieval, evidence, a badge as proof (L2: "bring the company's badge" = `give` of an anchor object) |
| P-GIVE / DELIVER | delivery.js (`mode:"give"`, `<role> at <place>`) | delivery | D | return stolen goods to their owner (hideout), deliver proof, ransom payment |
| P-PERSON present/arrived (escort/rescue) | **not built** (contracts count populations, never persons) | — | FP-I Beleg 08; PARTY plans | escort, rescue the survivor (Tamsin Reed), bring someone before the oath-stone court |
| P-DEED (act/where/when) | **not built** | — | ENT-212, I-M4 stage 2 | outlaw contracts, non-violent "bring before the court", a master's condition |

**Observation.** The world plans already push towards a primitive set of {DEFEAT count, DEFEAT_ONE, CLEAR, LOCATE, BIND/CONTENT, GIVE, PERSON-at}. Narrative variety comes from *what the anchor is and why*, using the anchor fields `lore`, `discover`, `access` and `guardian`. It does not come from new verbs. This matches FP-I's "Saatgut statt Drehbuch". The missing pieces for rescue, escort, negotiation and the named-foe hunt are P-DEFEAT_ONE (creature anchor kind) and P-PERSON (person anchor or person-presence objective).

---

## 6. Reusable quest-variety ideas from G/I (with mechanical hook)

### 6.1 Built on existing or near-ready primitives
1. **Population special → DEFEAT_ONE.** FO-G G-02, FP-G §4.1, MON-07. Example B2 "Old Splittusk" (FO-G 04_BEISPIELE). Region ecology candidates from FO-I Beleg 05:
   - old boar of the burned orchards
   - giant pike at the ford
   - glowing beetle queen in a shore cave
   - stray lineage ash-hound
   - mist stag that hunters may not hunt (protected: a *no-kill* twist)

   Signs reach the player via the PULSE hint `anchor:population:<key>` (hint_slot.js:99). Elite reward is the 25% special reward (special_rewards.js). Rule: no forced fight.
2. **Bandit hideout (guarded find site).** FP-G §3.1; User04 "hideouts Banditen". Stolen goods *have owners*. A GIVE to the owner is a natural second solution path, alongside keeping the goods (a world consequence).
3. **Drive off vs kill.** `rules.json guild.drive_off` already counts fleeing targets. FO-I motive table: hunger, brood, territory, injury, curiosity, mana, order, opportunity, binding. Each motive has a non-violent exit. The redesign can offer "drive the wolves from the pasture" with two valid solutions today.
4. **Protect herders (D3 GUARD), free prisoners, negotiate with the warren.** FP-I Beleg 07 "Freiwillige Abenteuer" around the new dungeons. GUARD maps to P-DEFEAT or P-DEFEAT_ONE within a time window. Prisoners and negotiation need P-PERSON / M-S2.
5. **Settlement `pressures` as board seeds** (IMPL data, lore.json):
   - Ashbridge: "goblin raids on the quarry track", "hired blades between contracts" (on_adventurers: needed)
   - Alderwatch: "wolves in the alder marshes", "pilgrims and their quarrels"
   - Glassmere: "students digging where they have no right"

   These are ready-made, location-consistent premises for hunts, escorts and investigations.
6. **Fundstätten chain: rumor → located → searched.** FP-G §3.3 discovery channels without a new die:
   - rumor via `localLore`, then B 3A `publicMatters`
   - a person
   - a map (`place.reported how: written`)
   - guild knowledge
   - PULSE hint
   - Umland search (PER vs difficulty; reveals the place only)
   - arrival

   A contract can use stage `located` (LOCATE) as step 1 and `content` as step 2. This is the two-step chain the owner wants for "investigation".

### 6.2 Need new primitives (person/creature anchor, deed)
7. **Fallen company and survivor.** FO-G G-38, B3 "Lantern Five" with survivor Tamsin Reed; L2 Grey Ford Company (hermit master, condition "bring the company's badge"). This is the rescue/expedition quest the owner lists: missing adventurer group. Needs P-PERSON (bring the survivor home) plus BIND (badge).
8. **Undead "Ursache–Bindung–Lösung".** LB15 #63: "do not rise without a cause … ending the cause ends the problem". A quest with two solution paths: destroy (DEFEAT) or end the cause (BIND/GIVE of the bound object, or a deed). Spirits are not hostile by nature (#64).
9. **Ogre bridge toll / riddle.** FP-I Beleg 08 artcard; LB15 #67. Solutions: pay food (GIVE), riddle (narrative, no engine path), detour, go-between, or fight. Only fight and pay are verifiable today, and pay only to a person.
10. **Goblin warren societies.** Warren, outpost, raiders, traders, mercenaries. FO-I Beleg 05: conflict causes as "Ermittlungsstoff" (investigation material). "Warrens that raid human land are hunted as raiders" is the verifiable hunt case. Ransom, truce or salt trade need M-S2.
11. **Deed contracts vs protected peoples.** ENT-212: an outlaw or oathbreaker `standing`, with a non-violent "bring before the oath-stone court". Dominion lineages "sometimes hire human adventurers against poachers or oath-breakers" (FP-I Beleg 03 culture card). This gives a natural patron plus an escort/capture quest.
12. **Master conditions as quest-like deeds.** FP-G §6: `requires` deed / proficiency / rank / fee; NPC may refuse (GPT-FG-05). Example L2 hermit: "bring the company's badge". L3 School Without a Roof: the spring spirit as a source of learning, but `learn from` a creature is rejected (world.js:1853 at .278).

### 6.3 Pure narrative or atmosphere (no value booking)
13. **Rare narrative encounters** (FP-G §3.5): shooting stars, a stray fable beast, a foreign procession, a castle mirage. FO-G G-05 fleeting opportunity, G-09 curiosity, G-08 mystery with a secret answer. The PULSE rare variant fires in ≈1 of 20 open windows; PULSE runs ≈0.19 rolls/msg (Fachplan B 2B). Value: atmosphere and rumor; never value, teaching or elite.
14. **Known dungeon parties on roads** (FO-G G-04). Foreign parties act for real (DQ1-B), which can seed "a party went in and did not come back".
15. **Collectors and scholars** (FO-G G-24). Patrons for LOCATE/BIND quests. Glassmere students "digging where they have no right" give a twist: the patron's own trespass.
16. **Voluntary hardship as a deed** (FO-G G-13); named individuals given names by the world (G-14); goals on anchors (G-28); legend trails and chains (G-36/37); sapient monster societies (G-41).

---

## 7. Recurring patrons / quest-givers (from culture and settlement data)

| Patron | Realm / place | What they ask; currency of trust | Source |
|---|---|---|---|
| Duskreach garrisons, mercenary companies, march lords | Duskreach (Blackgate, Ashbridge) | protection contracts; "a spoken word with a named surety"; "adventurers are wanted, courted and blamed" | LB15 #44 |
| Oath-witness at border markets | Duskreach/Dominion border | market peace, quarrels judged by a witness; "the Guild comes as a guest, not a host" | LB15 #59 |
| Dominion lineages | Ashen Scale Dominion | hire humans "against poachers or oath-breakers" | FP-I Beleg 03 |
| Verdant Fang Court | Thornheart | "favours not coin — planting, keeping silence, guarding a spring" | FP-I Beleg 03 |
| Temple wardens (of the dead) | Valedorn and others | the restless dead, cause–binding–solution | LB15 #50, #63 |
| River folk / toll-keepers | river towns | escort, toll disputes, ferries | LB15 #51 |
| Colleges and magisters | Caelreth (Asterhall, Glassmere) | research, survey camps; Singing Seam is academy-owned, so entering it is a legal violation | LB15 #53; FP-I Beleg 07 D4 |
| Hunters' lodges / hide trade | — | hunts, materials | LB15 #58 |
| Moor and hill folk, herders | Westmoor | protect flocks, hermit rumors (L2) | LB15 #57; L2 |
| Collectors/scholars | — | finds, legend truths | FO-G G-24 |
| Heirs (Drowned Mill heirs' property) | Valedorn | recover/return property | FP-I Beleg 06 |

Guild leader name pool (party leaders, rules.json:744): Brannoc, Ysolde Marr, Tamsin Reed, Old Harl, Mira Fenwick, Corvin Ash, Edda Lusk, Rook Tallow.

---

## 8. Rare events and frequency constraints

- **Rare narrative encounters** (FP-G §3.5) and the PULSE rare variant (≈1/20 open windows, B 2B) never book value.
- **FO-G measurements** (17 runs, 733 msgs, 6.85 game days, ~100 msgs/day):
  - merchant seen in a day 15–19%
  - festival 2–7%
  - 0 elite or boss outside dungeons
  - 0 dungeon resets observed
  - finds: loot 44, guild objects 37, narration 32, special reward 5, purchase 1
- **G02 farm lever:** window rarity is farmable by a factor of 4.5–5.1; world anchors only 0.13–0.17. This is why value sits on anchors, not on per-window rolls. A board "rare quest" should be anchored to world stock, not to a per-board die.
- **G04:** a 30% per-cycle feature yields ≈22 cp.
- **G05:** material per clear 8–55 cp; fine weapon 140 cp; a contract pays 162–547 cp, so **contracts dominate income**. Rare quests could carry value without inflating loot.

---

## 9. Regional monster populations

- **Current product:**
  - Populations sit on areas (Umland or named landscape), via `population.js`.
  - The engine sets `habitat`. Membership is by `sameSpecies`.
  - PULSE hint keys `anchor:population:<key>@<members>.<dead>` and `anchor:slot:<ref>` ("signs of the `<species>` of this level (not how many, not where)", hint_slot.js:99–129).
- **FO-I census:**
  - 164 natural places, of which 80 are board hunting grounds
  - 131 guild contracts; 84 threads
  - typical board = 4 hunts + 1 clear, or 5 hunts
- **FO-I ecology without simulation:** one wolf pack per region. The ogre's appetite "drives wolves and boars into farmland" (LB15 #67), a causal chain for an investigation quest: "missing livestock → cause".
- **Species cards in the product** (LB15 #65–#72): goblins, kobolds, ogres/trolls, wolves, boars, crystal beetles and mineral slimes, river pike and eels, snappers and water serpents.
- **Higher-rank strays:** earmarked only (G-L6). The owner's L1–14 variance stays inside F.

---

## 10. Dungeon concept I-P7 (planned, not built)

- **One anchor per slot** (~20 places in code). Perception fixed at 5 (checks.js:24–29 at .278).
- **D1 Howling Cleft.** Full JSON in FP-I Beleg 07:
  - Floor 1: minion 7–9, guard 9–10, boss 10–11.
  - Floor 2: 8–10 / 10–11 / 11–12.
  - She-bear guard; pack-leader boss plus 1 wolf at SHORT.
  - Signature: superior leathers.
- **D2 Scarp Hold:** goblins; shaman at LONG in a mixed troop; warlord with a spear; fact: the watch book.
- **D3 Bellwater Crypt:** no non-violent end at first (ENT-214).
- **D4 Singing Seam:** academy-owned; entering it is a legal violation.
- **New dungeons:** `public: false` plus `living.founding` (resource / signature_reward / lore / boss_signature later). Discovered like find sites:
  - Quarrymen's Hut → Scarp Hold
  - Abandoned Survey Camp → Singing Seam
- **DG-01..08 tests;** DG-05: a foreign clear gives no PC credit.
- **Implication:** a non-public dungeon makes a natural chain: rumor → locate → first clear. Clearability per cycle then follows the existing floor state.

---

## 11. Content architecture rules worth keeping for new quest content

- **Seed conditions, not scripts** (FP-I §2.2). Handcrafted quests should be anchor records with `truth`, `discover`, `access` and `guardian`, not scene scripts.
- **One home per content type; stable ids; validation P1–P10** (FP-I Beleg 09). Packages are organised by place ("Ashbridge I–IV").
- **Lorebook budget** (v0.14): constant #0/#1 ≈390 tokens, budget 1,800, scan depth 2; mean World Info load 839 tokens (363–1,712).
  - v0.15: mean 735, max 1,791 tokens per generation; 75 of a limit of 80 entries (LB15 §11, "Grenze 80 Einträge"). **Only ~5 lorebook slots left** for quest lore.
- **Prompt budgets:**
  - Board prompt 2,400–2,550 tokens (FP-G §15).
  - Narrator lines: ANCHOR HERE ≈45–55, EXCEPTIONAL HERE ≈35–45, TEACHER ≈30 tokens (FP-G §9.2).
  - I-P8a protection line ≈35 tokens.
- **Lore Bridge** (index.js:220–224, context.js:1176–1186): realm, city and place names are sent as World Info search text, so REALM entries fire constantly. A quest premise in a realm entry would be always-on.
- **Narrator rules** (FP-I §4): "Feind ist eine Situation"; at most 2 culture levers per scene; names from patterns.

---

## 12. Open questions / surprises

1. **Anchors exist only as quest anchors.** No world anchor content, kinds person/creature/population_special missing. DEFEAT_ONE, rescue and escort cannot rely on them yet.
2. **Lore vs engine on sapience.** The lorebook (v0.15, shipped) promises ransom, truce, trade and toll with goblins and ogres; the engine treats them as non-sapient creatures. Contracts count populations, never persons. A "negotiate with the warren" quest is unverifiable.
3. **Kobold/troll aliasing without protected_peoples** (I-P8a not built). Hunts of kobolds, the lore's market traders, remain possible.
4. **Named regions and routes (ENT-280/288/289) not built.** The product has "`<Settlement>` countryside" Umland areas. Is FP-I §6 still the target, or superseded by the Architekturtransformation? DISK §3 (world map) reopens this.
5. **Hunt credit species/area mismatch** (NT-A §5.1). Open user decision, pending. Adding more hunts multiplies this failure unless Art (a)/(b) and Gebiet (a)/(b) are decided.
6. **DQ1-B (no withdrawal of clear contracts on a foreign clear) vs the owner's new wish.** Needs a fresh ENT.
7. **Intro rule ENT-377/384** (level 1, qty 1, HP ≤35, ATK ≤10 body plan) vs the owner's level 1–4. The intro repair prompt and `introAnchors` must be widened. `legacy_required_levels [[4,7],[8,14]]` is still in rules.json.
8. **Count/level draws coupled by `hash32 % 2^k`** alternate per cycle (P1b 24/24). New board variance must use `fmix32` (ENT-284/295).
9. **Settlement character missing for 3 of 8 settlements** (crownheart, cinder_throne, thornheart). So the Dominion and Court capitals have no `pressures`, the only per-settlement board seeds.
10. **Name collision risk:** Tamsin Reed is both a generic party-leader name and a planned handcrafted survivor.
11. **Only ~5 of 80 lorebook slots left.** Quest lore must live in content records or the board prompt, not in new lorebook entries.
12. **FP-G code evidence (Beleg 01, .277) is stale** after Arch-Paket 2/3 (place chains removed, areas introduced). Every reuse needs re-verification.
