# R8 – Content data for difficulty/rewards + the existing Guild UI (A0, commit 2d6d393d, build .292 = 4.3.0-c.6.6.292)

Scope: `content/monsters.json`, `content/rules.json`, `content/lore.json`, `content/npc_templates.json`, `content/campaign_start.json`,
`src/v4/population.js`, `src/v4/catalog.js`, `src/v4/special_rewards.js`, `src/v4/loot.js`, `src/progression.js`,
`src/economy.js`, plus the reward/turn-in/promotion paths in `src/v4/guild.js`, `src/v4/contract_terms.js`,
`src/v4/commands.js`, `src/v4/living.js`, `src/v4/quarry.js`; UI: `src/ui/stage/guild.js`, `guild-widgets.js`,
`guild.css`, `atlas*.js`, `world/*.js`, `rewards-model.js`, `src/ui/model/panes.js`, `src/ui/view/hub.js`, `src/hud.js`.
Docs: Kanon (`02_DESIGN_KANON.md` "Gemischte Rangwelt", §5, §6, §9), Fachplan E, UI-Experiment IV.
Tags: **[IMPL]** in code/content of A0 · **[DOC-PLAN]** only planned in docs · **[PAUSED]** decided but paused ·
**[X]** calibration/example value in docs. All numbers below were recomputed with read-only node one-liners from A0 content.

---

## 0. Ten-line answer

1. There is **no static monster habitat/region table**. `monsters.json` holds 19 *body-plan anchors* (F1 stats) and
   rules; *where* creatures live is created at runtime: board hunts create area **populations** `{species, anchor,
   levels:[lo,hi]}` on publication (`guild.js:2160-2198`), the 3 seed Dungeons fix their slots (`lore.json:532ff`), and
   the start-city `character.pressures` hint at local threats ("wolves in the alder marshes", "goblin raids on the quarry
   track").
2. **Sapience is binary by entity kind**: every `creature` is non-sapient (`envelope.js:38`, `combat.js:91`); only `npc`
   entities (people, NPC templates incl. `bandit`) are sapient, can surrender/negotiate (`surrender.js:9-11`). Goblins,
   ogres, goblin shamans are "humanoid" (tactical AI, purse, gear) but **cannot negotiate or surrender**. Monster realms
   with intelligent species exist only in lore.
3. Ranks: F 1–14, E 15–29, D 30–44, C 45–59, B 60–74, A 75–89, S 90–104; Guild ranks Novice…Legend map 1:1.
   Outdoor population windows are **fixed**: F `1-1, 1-3, 4-7, 8-11, 12-14`; E `15-15, 15-17, 18-21, 22-25, 26-29`.
4. **Quest XP** = `roundHalfUp(L × 15 × type) × 5` (minor 1.5, standard 2, dangerous 3, major 5) – no rank gap, no PC
   level. **Kill XP** = `roundHalfUp(L × 12 × gap × type × strength) × 5`. Level-up needs `L × 100`. A single L1 minor
   contract (115 XP) is already > one level for an L1 PC; an F clearance is always L5 standard = 750 XP.
5. **Gold**: one fixed payout per contract, written by the LLM within a *guide* (Novice 30–600; F bands 30–80 /
   90–180 / 200–350 / 350–600 by level 1-3/4-7/8-11/12-14); off-guide only produces an `audit` note.
6. **Promotion**: 5 completed contracts of the current Guild rank with full result + Power Rank of next rank
   (Novice→Proven needs PC L15). No minimum contract level, no contract-type mix.
7. **Difficulty communication** today = quest level ("Stufe N"/"quest level N"), payout, and an English goal line:
   `(qty) · counts: grown <kind> kind, level a+, … · N kills total · reported individuals La–b · kills are a total
   contract goal, not encounter group size; groups may be dangerous · reported minimum exceeds your level P`; clearances
   get a fixed "Risk: groups and stronger foes…" task. `qtype` and XP are **not shown** on a notice.
8. Stage Guild book: tabs "Im Auftrag / Brett / Archiv", card = signet + title + status·rank·Stufe·branch + gold +
   XP-or-"XP bei Abrechnung" + task + goal/danger line or v2 goal checklist (Erfüllt/Offen/Unerfüllbar) + partial tier +
   client + proof + routes (Zur Halle/Zum Ziel/Im Atlas) + Annehmen/Abgeben/Aufgeben.
9. Atlas markers exist **only for active contracts** (Auftragsziel / Abgabe / Eskorte-route); listed notices get no pin.
10. Cheap extension points: `signet(kind)` glyph map, the v2 `goals[]` checklist (multi-stage), the `partial` tier line,
    the danger line, deterministic XP preview at listing (`questXp`), group size range from `hunt_groups`.

---

## 1. Monster roster (content/monsters.json) [IMPL]

### 1.1 Body-plan anchors (F1 stats, `monsters.json:3-461`) with level scaling

Scaling (`monsters.json:476-495`, text in `fauna_text`): g = L−1; HP = round(HP1·(1+0.20g)); ATK = round(ATK1·(1+0.22g));
DEF/MDEF = max(0, round((X1+1)(1+0.20g)−1)); Init = round(Init1·(1+0.05g)). "Rank is determined by Level band after
scaling. Do not apply an additional hidden Rank multiplier." Same formula for all ranks ("do not build separate numeric
databases for E/D/C/B/A/S").

| id | name | F1 HP/ATK/DEF/MDEF/Init | attack (type, range) | temperament | L4 hp/atk/def/mdef | L7 | L11 | L14 | hunt group | kill-XP strength (L1/L7) | intro-eligible (HP≤35, ATK≤10) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| rat | Rat / small vermin (kinds vermin, rodent) | 16/6/0/0/10 | Bite, phys, ENGAGED | skittish | 26/10/1/1 | 35/14/1/1 | 48/19/2/2 | 58/23/3/3 | 1–4 | 1.00/1.00 | yes |
| wolf | Wolf / canid | 23/9/0/0/12 | Bite | aggressive | 37/15/1/1 | 51/21/1/1 | 69/29/2/2 | 83/35/3/3 | 1–4 | 1.00 | yes |
| boar | Boar / wild pig | 41/11/2/0/7 | Gore | aggressive | 66/18/4/1 | 90/26/6/1 | 123/35/8/2 | 148/42/10/3 | 1–4 | 1.04/1.07 | no |
| deer | Deer / elk / light hoofed | 27/7/0/0/14 | Kick/Antler | skittish | 43/12/1/1 | 59/16/1/1 | 81/22/2/2 | 97/27/3/3 | 1–3 | 1.00 | yes |
| horse | Horse / large grazer | 38/8/1/0/12 | Kick | skittish | 61/13/2/1 | 84/19/3/1 | 114/26/5/2 | 137/31/6/3 | 1–3 | 1.00 | no |
| bear | Bear-like | 63/14/2/1/5 | Claw/Bite | aggressive | 101/23/4/2 | 139/32/6/3 | 189/45/8/5 | 227/54/10/6 | 1 | 1.48/1.53 | no |
| feline | Feline predator | 30/10/0/0/13 | Claw/Bite | aggressive | 48/17/1/1 | 66/23/1/1 | 90/32/2/2 | 108/39/3/3 | 1 | 1.00 | yes |
| serpent | Serpent / snake-like | 20/8/0/1/11 | Bite | defensive | 32/13/1/2 | 44/19/1/3 | 60/26/2/5 | 72/31/3/6 | 1 | 1.00 | yes |
| raptor | Raptor / predatory bird (kinds bird) | 18/7/0/0/15 | Talons/Beak | skittish | 29/12/1/1 | 40/16/1/1 | 54/22/2/2 | 65/27/3/3 | 1–2 | 1.00 | yes |
| arthropod | Arthropod / insectoid | 24/8/2/0/8 | Bite/Sting | aggressive | 38/13/4/1 | 53/19/6/1 | 72/26/8/2 | 86/31/10/3 | 1–3 | 1.00 | yes |
| aquatic | Aquatic predator | 36/11/1/0/10 | Bite | aggressive | 58/18/2/1 | 79/26/3/1 | 108/35/5/2 | 130/42/6/3 | 1–2 | 1.00 | no |
| goblin | Goblin-like (humanoid loot: purse 0–4 g, knife/spear) | 45/11/1/1/8 | Natural strike (gear replaces) | cautious | 72/18/2/2 | 99/26/3/3 | 135/35/5/5 | 162/42/6/6 | 1–4 | 1.09/1.10 | no |
| ogre | Ogre-like (humanoid: purse 0–12 g, club) | 90/18/2/0/3 | Slam | aggressive | 144/30/4/1 | 198/42/6/1 | 270/58/8/2 | 324/69/10/3 | 1 | 1.96/2.02 | no |
| armored_beast | Armored Beast | 70/12/5/1/5 | Body strike/Bite | defensive | 112/20/9/2 | 154/28/12/3 | 210/38/17/5 | 252/46/21/6 | 1–2 | 1.54/1.66 | no |
| spirit | Spirit | 40/14/0/5/10 | Magical discharge, **magical, MEDIUM** | aggressive | 64/23/1/9 | 88/32/1/12 | 120/45/2/17 | 144/54/3/21 | 1 | 1.23/1.30 | no |
| skeleton | Skeleton (engine addition c.6.6.24; kinds undead) | 30/10/2/0/8 | Bony strike | – (none) | 48/17/4/1 | 66/23/6/1 | 90/32/8/2 | 108/39/10/3 | 1 | 1.00 | **yes** (but sorted last by introSubstitute) |
| ghoul | Ghoul (Patch 8; undead) | 40/12/1/0/10 | Rending claws | – | 64/20/2/1 | 88/28/3/1 | 120/38/5/2 | 144/46/6/3 | 1 | 1.04 | no |
| slime | Slime / ooze (Patch 8) | 36/8/3/0/4 | Corroding touch | – | 58/13/5/1 | 79/19/8/1 | 108/26/11/2 | 130/31/13/3 | 1 | 1.00 | no (HP 36) |
| goblin_shaman | Goblin caster (Patch 8; humanoid purse 1–6 g, fetish) | 36/12/0/3/9 | Hex bolt, **magical, MEDIUM** | – | 58/20/1/5 | 79/28/1/8 | 108/38/2/11 | 130/46/3/13 | 1 | 1.04/1.08 | no |

Notes
- Intro eligibility `introAnchor = a.hp <= 35 && a.atk <= 10` (`guild.js:1261-1262`) → rat, wolf, deer, feline, serpent,
  raptor, arthropod, skeleton. `introSubstitute` sorts rat and skeleton last ("not the standard low-rank answer",
  `guild.js:1906-1910`).
- Only two ranged attackers in the whole roster (spirit, goblin_shaman, both MEDIUM, magical). Everything else is
  ENGAGED physical. Fachplan E A5 found ranged followers (shaman) the single strongest difficulty lever.
- Temperament (`skittish/aggressive/defensive/cautious`) is read on the legacy path only; on the planner path ("c") no
  personality category decides (`envelope.js:39-43`).
- `kind_words` (`monsters.json:462-475`): synonyms (dog/hound/cur…, boar/hog/swine/pig, snake/serpent/viper/adder,
  crow/raven, goblin/gob), young words (pup, cub, whelp, brood, larva, egg …), individual (adult, male, female, sow),
  collective (sounder, pack, herd, flock, swarm, band, warband, horde, colony, tribe, murder …; `.289` A4/C30-03).
  These drive `namesKind`/`defeatTally` counting – relevant for any new hunt objective wording.
- `level_selection` (`monsters.json:496-527`): settled 1–1, wilderness 1–3, deep_wilderness 4–7, hunting_territory
  1–14, unknown 1–1. `outdoor` (`monsters.json:1252-1262`): F windows `[1,1],[1,3],[4,7],[8,11],[12,14]` ("managed L1,
  wild L1–3, remote L4–7, deep L8–11, perilous F L12–14"), E windows `[15,15],[15,17],[18,21],[22,25],[26,29]` ("Rarer E
  habitats and exceptional individuals coexist with F. Show observable danger and group size; distance implies no rank").
  `validEncounterLevels` (`domain.js:563-565`) accepts **only exactly these windows** for a population.
- `variation` (`monsters.json:528-536`): HP/ATK ±20 %, DEF/MDEF ±1, Init ±2; `hunt_pct 10`, `sought_pct 35` (User30 .289
  C30-12/19: an engine-found hunt animal is now and then a "strong" individual; seeking stronger prey takes the better of
  two level draws inside the window, `quarry.js:145-155`). Never by PC level.
- Elite ×HP 1.75, ATK 1.15, DEF/MDEF 1.10, Init +2; Boss ×2.5/1.3/1.2/+3 (`monsters.json:537-550`). "DESIGNATION LOCK –
  do not infer Elite/Boss from mere size, scars…; must be explicitly authored, established by a Quest/area/encounter
  premise…" (elite_boss_text). Outdoor hunts never produce elites except via that premise; the board prompt forbids hidden
  elite/boss in the intro.

### 1.2 Group sizes (`monsters.json:1239-1251`, `quarry.js:108-113`) [IMPL]

`hunt_groups`: rat 1–4, wolf 1–4, boar 1–4, deer 1–3, horse 1–3, goblin 1–4, arthropod 1–3, raptor 1–2, aquatic 1–2,
armored_beast 1–2; unlisted (bear, feline, serpent, ogre, spirit, skeleton, ghoul, slime, goblin_shaman) = always 1.
Distribution `lo + floor(r² · (hi−lo+1))`: for 1–4 → P(1)=50 %, P(2)=20.7 %, P(3)=15.9 %, P(4)=13.4 %. "Never the
contract's remaining number, never his level." Members that fled are found again first.
Dungeon slots: minion counts per slot spec (e.g. goblin scouts 2–3, warband 2–3; beetles 2–4; slimes 1–2), generated
slots `[2,3]` + `[1,3]` + guard/boss (`living.js:120-136`).

### 1.3 Habitats – what exists instead of a table [IMPL]

- **Populations hang on areas** (Umland of a settlement, or a `region`/`wilderness` place; never a true Dungeon)
  (`population.js:1-17`). `habitatOf` = Dungeon root, else nearest area in lineage, else Umland of the settlement the place
  lies in (`population.js:24-40`). One population per species per area; `populationFor` matches same species, then a more
  general head-noun, then (with content) the one population of the same family (ENT-418) (`population.js:67-82`).
- **Who creates populations**: `bookBoard` (`guild.js:2160-2198`) – the LLM generator states `habitat {species, anchor,
  min_level, max_level, life_stage}` for each hunt; the engine books it on the hunting-ground area unless one of that
  species exists (then the existing one is binding: `habitatWhy` refuses conflicting anchor/window, `guild.js:1290-1340`).
  There is **no seeded fauna list per realm/region**. `encounter_levels` on places is a legacy area default
  (`hud.js:162-163`, `context.js:1258`); Arch-Paket 3 no longer seeds them (R1 §6).
- **Seed Dungeons** (`lore.json:532-760`), all `reset_days 3`, `parties 2`:
  | Dungeon | near | rank | capacity | gate | level 1 | level 2 |
  |---|---|---|---|---|---|---|
  | Mossback Warrens | Ashbridge (Duskreach) | F–E | 8 | Guild ledger, fee 0, `requires guild` | goblin scouts 2–3, warband 2–3, *guard* "the Palisade Chief" (goblin); not sealed | **E**: goblin warriors/brutes 2–3, *boss* "the Moss Shaman" (goblin_shaman) |
  | Glimmerdeep Grotto | Glassmere (Caelreth) | F | 6 | academy gate-warden, fee 10 g, `contract_free` (active contract waives fee) | crystal beetles 2–4 (arthropod), mineral slimes 1–2, *boss* "the Glimmer Queen" (arthropod); resource vein 3× Glimmer Crystal Shard 4 g | – |
  | Old Crown Catacombs | Alderwatch (Valedorn) | F–E | 6 | temple wardens, no requirement | restless skeletons 2–3 + 1–2, *guard* "the Gallery Warden" (armoured skeleton); **sealed** | **E**: ghouls/ghasts 1–2, *boss* "the Ossuary Lord" (ghoul) |
- Dungeon slot levels come from `rules.living.role_spans` (`rules.json:734-736`, `living.js:89-99`): per rank band
  F → minion 1–5, guard 4–8, boss 5–9; E → minion 15–19, guard 18–22, boss 20–24; D → 30–34 / 33–37 / 35–39. Role type
  minion normal, guard **elite**, boss **boss**. So an F-floor guard is an elite L4–8 (HP ×1.75) and a boss an L5–9 boss
  (HP ×2.5). E levels of Mossback/Catacombs hold L15–24 foes.
- **Start cities** (`lore.json:319-417`, `character`): Alderwatch "pressures": tithes vs dues, **wolves in the alder
  marshes**, pilgrims' quarrels; Glassmere: students digging without right, academy fees/debts, crystal-cutting rights;
  Ashbridge: tannery stink/river rights, **goblin raids on the quarry track**, hired blades between contracts; plus
  institutions, trades, landmark, custom, `on_adventurers` (useful/needed). Capitals Asterhall/Blackgate have the same
  shape. This is the only authored "quest seed" material in content.

### 1.4 Sapience / negotiability [IMPL vs lore]

- Lore: "Sapience is separate from Monster classification. Many Monsters are non-sapient fauna; others can speak, organize
  societies, rule territory and conduct diplomacy" (`lore.json` entry `lore.monster_ecology`, line ~117); monster realms
  Ashen Scale Dominion (draconic bloodlines) and Verdant Fang Court ("transformed predators, forest spirits, and other
  intelligent woodland species").
- Code: `actorTraits` → `sapient = e.kind !== 'creature'` (`envelope.js:38`); creature combatants `sapient:false`
  (`combat.js:91`); `negotiators` require `fixed.sapient && kind === 'npc'` (`surrender.js:9-11`). **No creature can
  surrender, parley or be negotiated with mechanically.** Humanoid creatures (loot table `humanoid: true`: goblin,
  goblin_shaman, ogre) are "tactical" (`combat.js:1297-1298`, Kanon §5 S1–S4) and carry purse/gear.
- People: `npc_templates.json` – commoner L1–3, laborer L1–4, hunter L1–5, guard L2–8, **bandit L1–6 (duelist, short
  blade 5, worn light armor, aggressive)**, hedge_mage L1–6, adventurer L1–14; ruleset_2 `experienced_adventurer` L15–29.
  Purses `loot.purse_cp_by_template` (the key still says "cp" but values are gold): bandit 0–12, guard 3–15, adventurer
  5–30. Surrender gives no defeat XP (Kanon §5).
- Board prompt: "The target must be an animal or Monster, not people" and "Work against people (bandits, raiders,
  deserters) is no hunt" (`guild.js:1483-1484` hunt rule text, `:1521` "The target must be an animal or Monster, not people") → **bandit / ambush / people contracts cannot currently appear** on
  the counted board at all.

---

## 2. Ranks, XP, gold, promotion [IMPL unless marked]

### 2.1 Rank tables (`rules.json` ranks + guild)
| Power rank | levels | Guild rank (`rank_power`) | `supported_ranks` (proposed D10) | payout_guide_gold |
|---|---|---|---|---|
| F | 1–14 | Novice | city, capital | 30–600 |
| E | 15–29 | Proven | city, capital | 100–800 |
| D | 30–44 | Veteran | city, capital | 300–1500 |
| C | 45–59 | Elite | capital only | 800–4000 |
| B | 60–74 | Master | – | – |
| A | 75–89 | Grandmaster | – | – |
| S | 90–104 | Legend | – | – |
Board: `size 5`, `taken_by_others_pct_per_day 0`, `_status "proposed (plan §6.4, D9, D11)"` (`rules.json:559`).
Registration fee 20 gold (`rules.json:551`, ENT-417). Start: PC L1, 50 gold, stats 5 each, no class
(`campaign_start.json`). PC max HP = 50 + 5·L + 5·VIT (≈80–85 at L1).

### 2.2 Payout guidance in the board prompt (text only, no validation) (`rules.json:534-550`)
- Novice/F: "levels 1–3: 30–80 gold; 4–7: 90–180; 8–11: 200–350; 12–14: 350–600. Consider actual quantity, elite/boss
  risk, supplies and travel; a level label alone does not justify a high price. These are guidelines, not validation
  limits." Off-guide payout → `audit` only (`guild.js:2122, 2157`).
- Proven/E: "15–17: 100–200; 18–21: 200–350; 22–25: 350–550; 26–29: 550–800."
- Variable (`board.variable.families`): reach `payout_factor [0.6,0.8]`; recover `[0.7,1.0]`, **`paused: true`** (N9-04,
  11.12.2026). Factor × hunt guide of the level band → reach L1–3 ≈ 18–64 g, L4–7 ≈ 54–144 g, L8–11 ≈ 120–280 g,
  L12–14 ≈ 210–480 g. "No extra pay per objective."
- Engine intro hunt pays the **low end** of the guide (30 g) (`guild.js:1908, 1933`).
- `outdoor_boards.Novice.introduction` / `.legacy` / `legacy_required_levels [[4,7],[8,14]]` exist, but on the current
  counted/variable ("open") profile only `.open` is used (`guild.js:1147, 1506, 1832`): **no level spread is enforced**;
  only the start board must carry an intro hunt (`guild.js:1524`, `startBoard` `:1896-1898`).

### 2.3 Quest XP (`progression.js:79-82`; `rules.json:434-460`)
`questXp(L, type) = roundHalfUp(L × 15 × {minor 1.5, standard 2, dangerous 3, major 5}) × 5` (× optional campaign test
factor `xp_multiplier`, `.289` AP6). No rank gap, no PC-level term. Hunts/clearances compute it **at turn-in** from
`q.level/q.qtype` (`guild.js:1051`); contract v2 fixes `settle.full.xp` at publication (`contract_terms.js:231-239`),
partial tier T1 = floor(50 %) of pay and XP, `promotion: 'full_only'`.

| L | minor | standard | dangerous | major | XP to next level (L×100) | kill XP normal / elite / boss (F vs F, strength 1) |
|---|---|---|---|---|---|---|
| 1 | 115 | 150 | 225 | 375 | 100 | 60 / 90 / 150 |
| 2 | 225 | 300 | 450 | 750 | 200 | 120 / 180 / 300 |
| 3 | 340 | 450 | 675 | 1125 | 300 | 180 / 270 / 450 |
| 4 | 450 | 600 | 900 | 1500 | 400 | 240 / 360 / 600 |
| 5 | 565 | 750 | 1125 | 1875 | 500 | 300 / 450 / 750 |
| 7 | 790 | 1050 | 1575 | 2625 | 700 | 420 / 630 / 1050 |
| 9 | 1015 | 1350 | 2025 | 3375 | 900 | 540 / 810 / 1350 |
| 11 | 1240 | 1650 | 2475 | 4125 | 1100 | 660 / 990 / 1650 |
| 14 | 1575 | 2100 | 3150 | 5250 | 1400 | 840 / 1260 / 2100 |
| 15 | 1690 | 2250 | 3375 | 5625 | 1500 | 900 / 1350 / 2250 |
| 20 | 2250 | 3000 | 4500 | 7500 | 2000 | 1200 / 1800 / 3000 |
| 29 | 3265 | 4350 | 6525 | 10875 | 2900 | 1740 / 2610 / 4350 |

Cumulative XP to reach: L2 100, L3 300, L4 600, L5 1000, L6 1500, L7 2100, L8 2800, L9 3600, L10 4500, L11 5500,
L12 6600, L13 7800, L14 9100, L15 10500.

Kill XP (`progression.js:22-28`): `roundHalfUp(L × 12 × rank_gap × type × strength) × 5`; rank_gap by target−player
rank: −2 0.25, −1 0.5, 0 1, +1 2, +2 4, +3 8. `strength` (`progression.js:36-48`, `rules.xp.strength`): durability
(HP × (1+avgDEF·0.1)) × ATK vs reference body 40/11/1/0, square-rooted, capped 2.5, never < 1. Per anchor (above):
ogre ≈2.0, armored_beast ≈1.55–1.66, bear ≈1.5, spirit ≈1.25, goblin ≈1.1, most fauna 1.0.
→ L1 kill 60–120; L7 kill 420–850; L14 kill 840–1725.

Consequences
- One L1 minor contract (115) is > a full level for an L1 PC; Fachplan E A5.6 [X, SIM]: a strong L11 solo rises to
  L14.6 inside one upper-F floor. E-D1/O-V2-1: no XP nerf. **XP is not a difficulty brake – level/qtype of a notice is
  mostly a reward multiplier.**
- Quest XP has no rank gap, so a Proven PC doing a Novice L14 contract still gets the full 2100–3150 XP (kills give
  ×0.5).
- F clearance quest level is **always L5 standard = 750 XP**: `clearReference` takes `spans.boss ‖ spans.guard ‖
  spans.minion` (`living.js:1127-1134`) but `spansFor` always fills all three roles (`living.js:90-99, 204`), so the
  guard/minion fallback never triggers (Mossback L1 and Catacombs L1 have only a guard, still L5). E floors: L20 → 3000 XP.
- `qtype` is generator-chosen; for hunts any of minor/standard/dangerous/**major** validates (`guild.js:51, 1139`) →
  an L14 "major" hunt = 5250 XP. Variable contracts: minor/standard/dangerous only (`contract_terms.js:35`), prompt "at
  most standard"; level clamped into the site's danger span, else anywhere in the board range (R1 §6: a reach at L14
  standard = 2100 XP for arriving somewhere).

### 2.4 Loot and special rewards (`loot.js`, `special_rewards.js`, `monsters.json:553-1238`) [IMPL]
- Automatic loot at fight end, deterministic per (encounter, foe) hash; only foes **killed** (not fled/surrendered);
  event-sourced so reload/swipe replays without redraw (`loot.js:1-12`). Materials by anchor, F guide value per piece,
  × `rank_value_factor 3` per rank above F. Examples per F kill: wolf pelt 8 + 1–3 fangs ×2 (≈10–14 g); boar hide 8 +
  1–2 tusks ×3; bear pelt 15 + 2–4 claws ×3 (≈21–27 g); deer hide 6 (+antler/horn only if the kind shows it, `only_if`/
  `unless` regex); serpent skin 6 + fangs + venom sac 5 (only if venomous); spirit essence 0–1 ×10; slime gel + core 6
  (only crystal/mineral). Material value does **not** rise with level inside F.
- Humanoid: goblin purse 0–4 g, knife (w6)/spear (w3)/none (w1), salvage 0.55; shaman purse 1–6, fetish; ogre purse
  0–12, club, tusks (only if tusked).
- Special rewards (Bossloot V1 .193): tier elite (25 % fine/superior gear 50 / potions 30 / material 20), guardian first
  100 % (fine 50/superior 48/exceptional 2, stone 2 %), repeat 35 %; boss first 100 % gear superior 90/exceptional 10,
  stone 6 %, **+ boss trophy 60 g × 3^rank**; repeat 60 %. Class pool chance 0.7. "First" = first defeat of that
  (dungeon, floor, role) ever by PC (`special_rewards.js:28-32`); slot already taken this instance → none (`:20-26`).
  Return Stone 60 g; guard 25 %, boss 60 % (`rules.living.return_stone`).
- Fachplan E C1: F weapon prices common/fine/superior/exceptional 80/140/260/480 g; Guild primers 80 g
  (`f_balance.guild_manual_gold 80`; note `growth.guild_manual_gold 120` – code uses `f_balance ?? 120` →
  80, `guild.js:1347`).

### 2.5 Worked reward examples (F, solo, current rules)
| Notice | payout guide | quest XP | kill XP | materials |
|---|---|---|---|---|
| Intro: 1 wolf, L1 minor | 30 (engine) – 80 | 115 | 60 | ≈10–14 g |
| 3 wolves L2, standard | 30–80 | 300 | 3×120 = 360 | ≈30–40 g |
| 3 boars L5, standard | 90–180 | 750 | 3×300 = 900 | ≈35–45 g |
| 2 armored beasts L9, standard | 200–350 | 1350 | 2×~830 | ≈10–20 g |
| 1 bear L13, dangerous | 350–600 | 2925 | ~1170 | ≈21–27 g |
| Clear Mossback level 1 (F) | free in 30–600 | 750 (fixed L5 std) | 4–6 goblins L1–5 + elite chief L4–8 | purses + gear + guardian special reward |
| Reach a hut, L2 minor | ≈18–64 | 225 | – | – |

### 2.6 Turn-in, double protection, promotion
- `completeContract` (`guild.js:1016-1068`): readiness (`contractReady` / v2 `contractSettlement`), `proof.checked`,
  consume proof objects, `coin.changed` + `transaction.completed` (from guild), Quest XP split `splitPool` over
  `party_work` participants; v2 XP only for a **performance key** (`perf`) not yet paid by another completed contract
  ("two clients may both pay for it, the XP comes once", `:1040-1050`); party `settleQuest`; `quest.status completed`;
  fact `completed_contract`.
- Accept (`commands.js:2768-2810`): must be member (registration card opens if not), `rank too high` if
  `ranks.indexOf(q.rank) > membership rank` (lower-rank work allowed), must be at that board's branch hall, listed
  today; hands a **contract slip** object.
- Promotion (`guild.js:2295-2311`, command `commands.js:2896-2903`): derived, never stored; eligible iff
  `completed contracts with (result ?? 'full') === 'full' and q.rank === current Guild rank` ≥ `promotion_contracts 5`
  **and** Power Rank ≥ `rank_power[next]` (Proven needs E = L15). Asked explicitly at a hall (`guild.promote`).
  Text "Guild Rank X · n/5 X contracts · Power Rank F (Proven needs E)". No minimum contract level/qtype, no family mix,
  partial (T1) never counts (Fachplan D N14).
- Fachplan E O-W1: "Einkommensdelle F→E" (Proven payouts 100–800 vs F 350–600 at top) is to be observed, no change.

---

## 3. Docs vs code (rewards/progression)

| Topic | Doc | Code A0 | Status |
|---|---|---|---|
| Rank bands, windows, scaling | Kanon §5 "Outdoor: Levelspanne aus Gebiet/…; keine PC-Skalierung"; "Gemischte Rangwelt": F and E coexist, danger follows habitat/population/individual/Dungeon section | identical | IMPL |
| Quest XP formula | Fachplan E D1 `questXp = roundHalfUp(level×15×Typ)×5` | `progression.js:79-82` | IMPL |
| Clearance reference W3-a | Kanon §6 / Fachplan E D1: lower bound of boss span, "ohne Bossprofil die Wächter- oder Dienerspanne" | boss span always exists → always L5 (F)/L20 (E) | **contradiction** (register: Entscheidungsbedarf) |
| R-A family factors | Fachplan E D2 [X]: REACH 0.6–0.8 minor; FIND/RECOVER 0.7–1.0 standard; HANDOVER 0.5–1.0; BRING (escort) 0.9–1.2; rescue/protect 1.0–1.4 dangerous | rules.json has only reach + recover(paused); reach qtype not forced minor | DOC-PLAN beyond reach |
| Item reward `reward.item` (quality ≤ fine), access rewards `reward.access` | Fachplan E D2/D4 [Z/N] | not built ("Nicht gebaut", Kanon §6) | DOC-PLAN |
| E-economy tables `content/economy.json rank_table` | Fachplan E C1 [N] | absent | DOC-PLAN |
| Currency | ENT-417 gold only | code gold; Fachplan E D2/T1 tables and C4 still say **cp** (300 cp, 24 cp Heiltrank); `purse_cp_by_template` key name | stale docs/keys |
| Board composition | Kanon §6 first bullet "4 Jagden + 1 Räumung … Sinnvoller F-Einstieg und höhere Zielspannen" | open profile: 3 hunts + 1 clear + 1 variable (or 4 + 1); no spread enforced; only start intro L1 | partially stale |
| Danger display | Kanon §5 "Gefahrenanzeige: Populations-Levelspanne, Vertragskillzahl und sichtbare Gegnerzahl trennen. Bekannte Gruppen-/Levelrisiken zeigen, keine verborgenen Gegner/Werte, Solo- oder Fluchtgarantie." | `huntDangerText` (`guild.js:515-521`) shows window, total-kill caveat, "reported minimum exceeds your level"; group size range not shown | IMPL (partial) |
| Board status | `rules.json guild.board._status "proposed"` | used as live values | label stale |

---

## 4. How difficulty is communicated today [IMPL]

1. **Quest level**: stage card "Stufe N" in heading meta (`ui/stage/guild.js:227-228`); old HUD "quest level N"
   (`hud.js:78`); catalog `questInfo` (`catalog.js:360-383`).
2. **Payout** in gold (implicit difficulty), XP not shown before acceptance: listed card shows "XP bei Abrechnung"
   (`guild.js` UI `:231-232`); the XP number only appears in the turn-in preview ("Bei Abgabe · N XP für dich").
3. **Hunt goal/danger line** = `goalText(s, content, q, {board:true, danger:true})` (`v4/guild.js:528-562`):
   `(qty) · counts: grown wolf kind, level 4+, killed in his fights anywhere in <countryside> · 3 kills total ·
   reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous ·
   reported minimum exceeds your level 2` (`huntRuleText :568-575`, `huntDangerText :515-521`). Plus conflict notes
   "ALREADY ACTIVE under another hunt…". The stage strips the leading `(n) · ` (`ui/stage/guild.js:199-201`).
   **English text inside a German UI.**
4. **Clearance**: fixed task "Clear level N of X. Risk: groups and stronger foes; a matching rank does not guarantee a
   safe solo expedition." (`v4/guild.js:1410`), goal "Clear X, level N · level N already cleared this cycle (by him/by
   others); the Dungeon renews …: only his clear after the renewal fulfils it" (`:538-548`, User30 .289 B6).
5. **Not shown**: qtype (minor/standard/dangerous/major), expected group size (`hunt_groups`), body plan / stats of the
   target, elite/strong-individual chance, travel distance, the area's danger window when no contract.
6. **Elsewhere**: old HUD world rows "Known danger: `<area>`: L a–b", "Known population: `<species>` · L a–b · visible n",
   "Hunt: …" (`hud.js:153-170`); chat system line "AREA LEVELS — … typical new foes; species and encounter numbers affect
   danger" (`display.js:275`); "ENTERED — `<Dungeon>`, Level n · Rank F–E" (`display.js:354`). Stage UI shows creature
   HP/band in combat but no creature level on the guild card.
7. Narrator: `board.read` returns rows "**title** (goal/danger) — client · reward · task" as REFERENCE ONLY and tells the
   narrator not to reproduce the catalogue (`commands.js:2955-2962`).

---

## 5. Existing Guild UI (what is rendered)

### 5.1 Stage "Gildenbuch" (`src/ui/stage/guild.js`, 325 lines; widgets `guild-widgets.js`, 83 lines; `guild.css` 410)
- Mounted by `frame.js:137` for book keys `quests`/`trade`; quest pin by `frame.js:243`.
- **Toolbar tabs** (`:275-318`): "Im Auftrag · n" (questsModel active/offered, pc's; payable first), "Brett · n"
  (`notices`: contracts `shown && listedToday` and of this hall when in one; fields id, title, rank, status, reward),
  "Archiv · n" (completed by pc; gold/XP reconstructed from chat events `transaction.completed`/`xp.changed`), wallet
  "Beutel · N Gold".
- **Shelf**: "Rang `<Guild rank>` · Tag N", registration button (fee), "Gildenbrett lesen".
- **List item** (`choiceButtons`): title + meta `rank (listed) | status · gold · XP (archived) | k/n Ziele`.
- **Contract sheet** (`contract()` `:219-263`):
  - head: `signet('charter'|'complete')` + heading (title; meta `status · rank · Stufe L · branch name` – branch only for
    listed). Status words: Aushang / Aktiv / Angeboten / Abgabebereit / Teilstufe abgeben / Abgerechnet.
  - facts: gold (`price` = turn-in pay, partial pay or reward), XP if known, else "XP bei Abrechnung"; preview
    "Bei Abgabe · N XP für dich", "Dein Anteil · N Gold" (party split).
  - `termLines` (`:183-217`): `g-task` (task or desired end state); **v2 goals list** (Erfüllt/Unerfüllbar/Offen per
    objective, `g-good`/`g-bad`); else goal line (listed: danger goalText; active clear: readyText; else `q.goal`), only
    when the hunt region/clear dungeon is a known place (`knownTerms`); **partial tier** line "Teilstufe · name · N Gold ·
    rule"; readyText; "Auftraggeber" (listed only); "Nachweis" (proof examples).
  - `destinations` rows: "Zur Halle"/"Zum Ziel" with "Im Atlas" + travel button (known places only).
  - actions: Annehmen / Abgeben (validated by `validateActionSelection` preview; refusal reasons in German, e.g. "Dein
    Gildenrang reicht dafür noch nicht.", "Du hast bereits einen Auftrag mit demselben Ziel.", "Das Ziel ist nicht mehr
    erreichbar. Die Gilde zieht den Aushang zurück."), "Aufgeben …" two-step with slip hint.
- **Quest pin** (`questPin :122-146`): signet (complete when payable) + "status · gold" + title + "Jetzt abgeben · N XP"
  or progress ("k/n Ziele", "Zur Gildenhalle", first part of goal); shortcuts Abgeben / Zur Halle / Zum Ziel / Atlas /
  Brett lesen; "n Aufträge" count.
- **Seal / signet** (`guild-widgets.js:40-58`): decorative die-cut brass SVG with ribbon, three glyphs: `charter`,
  `complete`, `trade`. The **mechanical seal** is the contract slip object `obj.slip.<id>` (`v4/guild.js:146`) whose
  Guild marks `slipMarks` (`:855-889`) are READY / COMPLETED / PARTIAL TIER REACHED — name / UNFULFILLABLE — why /
  SETTLED PARTIAL / OPEN AGAIN; the UI does **not** render these marks; inventory tags the slip "Auftrag"
  (`panes.js:130`); the rewards overlay says "Gildenschein im Gepäck" on acceptance (`rewards.js:124`,
  `rewards-model.js:80-83`).
- Data model `questsModel` (`ui/model/panes.js:31-68`): {id, title, status, rank, guild, ready, goals[{text, done,
  impossible}], partial{name, reached, pay, impossible}, readyText, goal, reward, target (hunt.at | clear.dungeon | v2
  site place), targetName, turnIn{ok, pay | reason}, hall, hallName, abandon{desk, guild}}. German goal prefixes:
  "Aufsuchen: …", "Bergen: … (verloren bei: …; ein Fund anderswo zählt auch)".

### 5.2 Older surfaces still in A0
- Old HUD board cards `renderBoardCards` (`hud.js:70-80`): "Guild board · Rank"; per card title + "Annehmen" button +
  meta "rank · quest level L · reward: N gold" + goal/danger line + `<details>` "Contract details" (task, client).
- Action-pane quest cards `questsHtml` (`ui/view/hub.js:96-127`): badges bereit/aktiv/angeboten, meta rank · gold, v2
  goals ✓/✗/○, Teilstufe, readyText, turn-in/abandon/travel buttons.

### 5.3 Map markers
- Stage atlas (`atlas-model.js:38-41, 87-90`): only **active** pc contracts; per contract `[q.target, 'Auftragsziel']`
  and `[q.hall, 'Abgabe']` (hall only when settleable); legend "◆ Hier / ✦ Auftrag", labels "✦ Ziel"/"✦ Abgabe",
  link "✦ `<label>` · `<title>` ›" opens the guild book (`atlas.js:144-173, 361, 395-427`).
- World atlas .292 (`world/projection.js:184-210`, `world/view.js:186, 266, 305-322`): diamond quest badge with count
  (`!` or n), "Aufträge" tab listing jobs (Abgabe / Auftragsziel / Eskorte with route from `ESCORT` objectives or
  "route:" notes), "Keine bekannten Ziele aktiver Aufträge", toggle `flags.goals`. Comment: "A shown notice is its own
  source. Neither an unshown board nor a map anchor grants knowledge of a destination" (`ui/stage/guild.js:26-27`).
- Listed (not accepted) notices have **no** map marker, although reading the board makes their places known
  (`boardPlaceEvents`).

### 5.4 UI-Experiment IV / UI decisions relevant to the guild
- UI-Experiment IV (15.12.2026) is animation work (P34-01…09); guild only incidentally (PULSE arrival at the Guild hall,
  P34-04). Guild book/stage originates in UI-Experiment I (Galerie #19 "Gildenbrett: Ein Aushang mit Bedingungen und
  möglicher Annahme", #20 "Abgabebereiter Auftrag: Gold und persönlicher XP-Anteil folgen der Prüfung des
  Gildenschalters"; Agentenprobe "guild · Aufträge, Reise und Einkauf"). GPT review: "Questkarte direkt auf der Bühne,
  Status kompakt. Gildenbuch, Handel und Attributvorschau wirken übersichtlich."
- Kanon §9: ENT-468 "Auftragskarten bleiben zentral erreichbar"; ENT-471 "Eine ausdrückliche Gildenwahl darf
  Registrierung, Annahme und Abgabe mit allen mechanischen Folgen lokal abschließen…"; "Boardkarten schaffen keine neuen
  Quests/Etagen/Gegner"; UI-Phase 1 to remain as framework, "keine weitere allgemeine UI-Großrunde" (USERFEEDBACK_ABNAHME).

---

## 6. Cheap UI extensions (estimates; no product change made)

| Extension | Where | Data already present? | Effort |
|---|---|---|---|
| Family glyphs on the signet (hunt, clear, rescue, escort, investigation, chain, rare) | `guild-widgets.js:44-48` glyph map + `contract()` tag choice | needs a `family` field (v2 has `q.family`) | XS |
| Difficulty badge row: window (Intro / 1–3 / 4–7 / 8–11 / 12–14), group "1–4 together", qtype word | `termLines`; `q.hunt.levels`, `hunt_groups[q.hunt.anchor]`, `q.qtype` | yes | S |
| XP at listing ("~600 XP bei Abgabe") | `questXp(q.level, q.qtype)` deterministic for hunts/clears; v2 `settle.full.xp` | yes | XS |
| German danger line instead of English goalText | new formatter over the same facts | yes | S |
| Multi-stage/chain display | reuse `q.goals[]` checklist (Erfüllt/Offen/Unerfüllbar) + `partial` line | v2 only | S (if new families expose goals) |
| Alternate solution paths ("kill or drive off", "rescue or recover") | partial-tier line pattern; `drive_off` words exist (`rules.json guild.drive_off`) | partly | S–M |
| Seal state text on card (READY/OPEN AGAIN/UNFULFILLABLE) | read `s.objects[slipId(q)].marks` | yes | XS |
| Map pins for read-but-not-taken notices ("Aushang") | `atlasModel` loop over `notices` with known `hunt.at`/site | places known after reading | S |
| Board-level summary ("5 Aushänge · 1 Einstieg · 1 Räumung") | `notices()` + family | yes | XS |
| Dungeon-cycle hint on clear notices (already in goalText English) | translate/structure | yes | XS |

---

## 7. Implications for the redesign (from this slice only)

- **Level variance**: "random within F 1–14" collides with the five fixed population windows and with "an area holds one
  population per species, binding forever". Variance can come from (a) choosing different windows per notice, (b) the
  individual draw inside a window (already uniform; `sought_pct` 35 % strong), (c) elite designation by premise. A finer
  window set would need a content change in `monsters.json outdoor` + `validEncounterLevels`.
- **"At least one manageable L1–4 combat contract on the first board"**: today it is exactly L1/qty 1/minor/intro anchor
  (HP ≤ 35, ATK ≤ 10). An L1–4 rule needs a stat-based "manageable" check; candidate rule: anchor scaled to L ≤ 4 with
  HP ≤ ~45 and ATK ≤ ~15 (wolf L4 37/15, deer L4 43/12, serpent L4 32/13, raptor L4 29/12, rat L4 26/10, arthropod L4
  38/13, feline L3 42/14) and group size 1 or a `hunt_groups` range ≤ 2.
- **Rewards are formula-driven except gold**: XP is fully deterministic from (level, qtype); payout is free text with a
  guide. Any new family needs only (level source, qtype rule, payout factor) – the R-A table of Fachplan E D2 already
  proposes factors for escort, rescue, protect, delivery, search.
- **Sapient adversaries** (bandits, ambushers, negotiable monsters) currently cannot be board targets; human NPCs have
  the surrender/negotiation path, creatures none. A "negotiable monster" would need an `npc`-kind entity or a new
  sapient-creature flag.
- **XP inflation**: quest XP dwarfs kills at low level and has no rank gap; generous levels/qtypes on "creative" notices
  (e.g. a walk at L14 standard = 2100 XP) are the main balance risk, not gold.
- **Promotion** counts any 5 full contracts of the current Guild rank – a chain/special quest could reasonably count
  once; partial results never count.
