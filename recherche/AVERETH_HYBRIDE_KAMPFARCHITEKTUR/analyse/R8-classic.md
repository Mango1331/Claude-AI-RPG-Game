# R8 – External reference: classic/modern RPG combat and AI-RPG hybrids (for Avereth combat redesign)

Scope: how established games and AI-GM systems separate **resolution (mechanics)**, **presentation (animation, numbers,
log)** and **narrative (dialogue, barks, cutscenes, prose)**; pacing of consecutive rounds; group-fight speed;
input-ahead during animations; result legibility; transitions combat <-> talk (negotiation, surrender, flight);
narrative highlights. Mapped to Avereth A0 .302 (`/home/user/a0/avereth-engine`, 8a79798b) and its canon/register.

Legend:
- **[K]** established design knowledge about the named game/system (widely documented; not re-verified this session).
  Where my confidence is only moderate it says so.
- **[W]** checked via web search this session (source URL given).
- **[V]** verified by me in Avereth code/docs (path:line). **[R2]/[R5]/[R6]** = taken from sibling notes in this
  scratch folder (R2-engine.md, R5-stage.md, R6-research.md), not re-verified unless also marked [V].
- **[I]** my inference / design mapping.

---------------------------------------------------------------------------------------------------------------------

## 0. Core findings (TL;DR)

1. **Three layers, always separated, narrative is sparse.** Every durable combat design resolves state in code,
   presents it through a compressible/skippable presentation queue, and fires *narrative* content only on
   state predicates (milestones, thresholds, firsts, endings), never per action. Narrative is prioritised,
   rate-limited and usually short (barks, one-liners, interjections); long narrative happens at fight boundaries
   (before/after) or at explicit "windows" (hold-up, surrender, boss phase). [K]
2. **Speed comes from five levers, all present in the genre:** (a) one input resolves many actors (round/fight),
   (b) presentation speed / skip / instant mode, (c) input-ahead / queued commands / "repeat last turn",
   (d) auto-battle or instant-win for trivial fights, (e) group turns / aggregated presentation of mobs. [K]
3. **Combat <-> talk transitions are state-gated windows with bounded outcomes**: Persona hold-up (all foes knocked
   down) [W], Griftlands panic threshold -> surrender -> spare/execute [W], SMT "Talk" as a turn action [K],
   OSR morale checks and reaction rolls [K], Fate "concede" [K], boss HP-threshold dialogue (Pokémon BW gym
   leaders, BG3 bosses) [K]. The window is opened by the mechanics; the *content* of the talk is free/narrative;
   the *result* is booked back as a small, typed outcome.
4. **LLM-GM research converges on the same split**: code/state resolves, LLM narrates from structured state.
   FIREBALL (ACL 2023): structured game state improves narration quality [W]; Labyrinth GM (arXiv 2409.06949):
   function calls for dice/state improve narrative quality and state consistency [W]; PANGeA (AIIDE 2024): a
   validation layer against game rules raised accuracy from 28%->98% (Llama-3 8B) / 71%->99% (GPT-4) [W];
   "Orchestrated Reality" (arXiv 2606.16014) argues one prompt that narrates + voices + adjudicates conflates roles
   [W]. Commercial AI-GM Friends & Fables rebuilt combat 3–4 times toward explicit 5e tracking (initiative, HP,
   battlemaps) [W, self-reported marketing]. Pure-LLM combat (AI Dungeon) is the cautionary baseline [K].
5. **For Avereth** the best-fitting archetype is **"real-time-with-pause" logic applied to narration** (Pillars of
   Eternity/Pathfinder auto-pause triggers [K]): mechanical rounds run locally and fast; a *deterministic* set of
   state predicates "auto-pauses" into the narrative layer; at fight end one **batched digest** narrates the whole
   fight and seeds memories. This matches canon constraints: KANON l.20 "keine Verpflichtung zu neuen
   Modellrollen oder zusätzlichen regelmäßigen Aufrufen" [V 02_DESIGN_KANON.md:20], ENT-471 "Keine Modellfrage zur
   Wahl des Antwortwegs" [V register.json ENT-471], ENT-469/475 animation never delays booking/input [V
   02_DESIGN_KANON.md:333,347].

---------------------------------------------------------------------------------------------------------------------

## 1. Reference notes per system

Format per entry: *What* · *Separation* · *Pacing / speed* · *Transitions* · *Transferable* · *Pitfall*.

### 1.1 Final Fantasy (ATB, CTB, Gambits, auto) [K]
- *What*: ATB (FF IV–IX): each actor's gauge fills in real time; when full, the actor may act. Config **Active**
  (time keeps running while you browse menus) vs **Wait** (time pauses while in spell/item/target submenus);
  separate **Battle Speed** and **Battle Message Speed** sliders. FFX CTB: pure turn-based with a visible **turn
  order list** that previews how the hovered action (e.g. Haste, delay attacks) changes the order. FFXII
  **Gambits**: player-authored if-then rules drive companions (and the leader) in seamless field battles. FFXIII:
  "Auto-battle" as the default command; FF VII Remake "Classic" mode auto-attacks.
- *Separation*: menu/command layer, timeline (gauges), presentation (animations with long summons later made
  skippable/shortenable). Narrative mostly outside battles; story bosses have scripted mid-battle lines at HP
  thresholds/turn counts.
- *Pacing*: player chooses time pressure (Active/Wait) and animation speed — **speed is a player setting, not a
  designer constant**.
- *Transferable*: (1) speed & message-speed settings; (2) turn-order preview that reflects the *chosen* action
  (Avereth has `preview()` "Eventuell früher am Zug" on the board [R5 §3.1]); (3) Gambit-like *standing orders* for
  companions instead of per-round LLM party decisions.
- *Pitfall*: long unskippable summons (FF VII/VIII) are the canonical "cinematic fatigue" example; Active-mode time
  pressure punishes reading prose — incompatible with LLM prose arriving mid-round.

### 1.2 Dragon Quest (text-log combat, message speed, Tactics) [K]
- *What*: first-person battle screen, results rendered as **one templated line per event** in a message window
  ("The slime attacks! Hero takes 3 damage." "The slime is defeated!" "Thou hast gained 3 experience."). Message
  speed setting (1–8) since early entries. DQ XI: party **Tactics** presets ("Show No Mercy", "Fight Wisely",
  "Focus on Healing", "Don't Use Magic", "Follow Orders"). DQ V: after a fight a defeated monster may **get up and
  ask to join** (post-battle narrative event triggered by a mechanical roll). Enemy groups ("Slimes A–C") can be
  targeted as a group.
- *Separation*: textbook. Rules -> message templates -> optional animation. Story never interrupts routine fights.
- *Pacing*: message speed is the main tempo knob; at max speed a trivial fight takes seconds.
- *Transferable*: **the templated event line is the minimum viable narration** — legible, localisable, zero cost.
  Avereth already produces such lines deterministically (`describe`, `combat-timeline.js:20-39`, "Zugbilanz") [R5
  §1.1]. Party tactics presets = deterministic companion policy.
- *Pitfall*: monotony for important fights — DQ compensates with boss lines and music, not more text per hit.

### 1.3 Pokémon (move messages, text speed, scripted interjections, capture) [K]
- *What*: each action = a **queue of messages** ("Pikachu used Thunderbolt!" -> animation -> "It's super
  effective!" -> "Foe fainted!"). Text speed and "Battle Effects: Off" options. Since Gen V, trainers/gym leaders
  **speak mid-battle at milestones** (e.g. sending out their last Pokémon, low HP). Capture: weakened/statused
  wild Pokémon can be caught — a mechanical non-kill outcome.
- *Transferable*: (1) "effectiveness" summary lines (one adjective per hit category) give legibility without
  numbers; (2) **milestone interjections** (last foe standing, low HP) = cheap highlight triggers; (3) non-lethal
  outcomes (capture/surrender) as first-class terminal states.
- *Pitfall*: message queues block input — fine for a console JRPG, but it is the pattern ENT-469 forbids for
  Avereth (animation must not delay the next input).

### 1.4 Shin Megami Tensei / Persona (Press Turn, Talk, Hold-Up) [K, W]
- *What*: **Press Turn** (SMT III+): party has turn icons; hitting a weakness or crit costs only half an icon
  (extra action), missing/null costs more — rounds become short, decisive and dramatic; enemies use the same rule.
  **Talk** is a normal command on your turn: demons ask questions, demand items/money/HP, may join, leave or get
  angry and attack — negotiation lives *inside* the turn economy. **Persona 5 Hold-Up** [W]: when every enemy is
  knocked down, the game opens a window: All-Out Attack (cinematic finisher) / Talk (ask money, item, or "power" =
  recruit) / resume. A bad answer resumes combat with the shadow attacking; Royal/Confidant abilities allow pushing
  demands with risk. Personality type shown during the hold-up. (Sources: twinfinite.net/guides/persona-5-hold-up-how/,
  rpgsite.net/feature/13327-persona-5-royal-demon-negotiation-answers-hold-up-guide)
- *Separation*: mechanics create the window (all down), dialogue fills it, outcome is a typed small set
  (money/item/recruit/fail->resume).
- *Transferable*: **state-gated talk window**; the window is a *consequence of play* (you earned it), not a menu
  that is always present. Bounded outcome set booked by the engine. "All-Out Attack" = one cinematic finisher
  instead of N more rounds (fight-shortening).
- *Pitfall*: Persona's typed dialogue answers are a puzzle with "correct" choices (memorisable); Avereth's
  register forbids typed social buttons (UI-24 Leitplanke "keine Typisierung sozialer Handlungen, keine
  Spielerwürfe per Knopf") [V register.json UI-24] -> the window must open *free text* + narration, not a
  Persona-style answer menu.

### 1.5 Chrono Trigger (seamless field-to-battle, combos) [K]
- *What*: no separate battle screen; enemies are visible on the field, battle starts in place, positions carry
  over, the field resumes immediately after a short result text. ATB 2.0 with Active/Wait. **Double/Triple Techs**
  require multiple party members' gauges — companions cooperate mechanically.
- *Transferable*: zero-transition entry/exit (Avereth stage already does camera continuity board->film->board,
  `continuity.js:216-248` [R5 §2.3]); combo actions as a mechanical form of companion interplay that the narrator
  can highlight.
- *Pitfall*: none specific; seamlessness exposes inconsistencies between field state and battle state (needs one
  state, which Avereth has via fold).

### 1.6 EarthBound (instant win, rolling HP) [W]
- *What*: if the party vastly outclasses a map enemy, contact gives an **instant victory** with rewards and no
  battle; weak enemies flee from the party on the map; no instant win if the enemy approaches from behind
  (gfinityesports.com/article/more-games-should-copy-this-earthbound-mechanic, fandomspot.com/earthbound-combat-guide/).
  **Rolling HP meter**: lethal damage rolls down over time; the character can still act (heal) before it hits 0
  (applies to party only).
- *Transferable*: **auto-resolve trivial fights** (outcome computed, shown as one result card). Avereth's engine is
  deterministic with seeded Dice and resolves a whole fight in ~26 ms [R2 §1] — it can *actually* play the fight to
  the end rather than estimate.
- *Pitfall*: rolling HP couples presentation time to mechanics (animation affects outcome) — explicitly
  forbidden by ENT-475 ("keine zusätzliche Spielwirkung") [V 02_DESIGN_KANON.md:347]; do not copy.

### 1.7 Modern JRPG quality-of-life (Bravely Default, Trails, SaGa remasters, XCOM 2 WotC) [K]
- *What*: Bravely Default: **Auto** = repeat last turn's commands, fast-forward up to 4×, encounter-rate slider.
  Trails series: hold-to-turbo (2–4×). XCOM 2 War of the Chosen: "Zip Mode" shortens animations/camera; Pathfinder
  WotR: "speed up enemy turns" option.
- *Transferable*: **"repeat last action" button** + **hold-to-fast-forward** as the cheapest speed wins for
  grind fights; keep camera framing optional.
- *Pitfall*: repeat-last can make players stop reading the board -> misplays when the situation changed; the
  engine must re-validate (Avereth already re-validates a declared action at its initiative slot,
  `combat.js:1945-1949` [R2 §1]).

### 1.8 Divinity: Original Sin 2 / Baldur's Gate 3 (turn-based + dialogue + systemic environment) [K, W]
- *What*: D:OS2 surfaces/elements (oil+fire, water+lightning = stun, blood, poison, bless/curse) — **systemic**
  interactions between generic properties instead of special-cased set pieces. BG3: **shared initiative** — party
  members adjacent in the order can act in any order/interleaved (bg3.wiki/wiki/Turn_order) [W]; enemies act one by
  one [W, user reports]. Fights frequently start from dialogue (persuasion/intimidation d20 checks with visible
  modifiers); some fights can be avoided/ended by dialogue; enemy **surrender is scripted per encounter**, not a
  general system [W charlieintel.com …/baldurs-gate-3-player-discovers-rare-enemy-mechanic…]; scripted mid-combat
  dialogue at boss phases; long enemy turns are a common complaint [K].
- *Transferable*: (1) systemic environment = generic property tags + generic interaction rules (see Fate aspects
  §1.15 for the narrative-friendly version); (2) shared initiative to compress party turns; (3) dialogue *before*
  fights as the main place for social resolution.
- *Pitfall*: per-encounter scripted surrender does not scale to an open procedural world; long sequential enemy
  turns are the #1 pace complaint in turn-based CRPGs (Avereth: 30.6 s per party turn at 1× [R5 §2.1]).

### 1.9 Pillars of Eternity / Pathfinder (RTwP, auto-pause, combat log, scripted interactions) [K]
- *What*: real-time-with-pause; **auto-pause triggers** configurable by the player (combat start, enemy spotted,
  party member down, spell cast finished, low health, target dead, …) and a slow-mo mode; Pillars II and Pathfinder
  added a switchable turn-based mode. **Combat log** with expandable/hoverable entries showing the roll breakdown
  (attack vs defense, damage, DR). **Scripted interactions**: illustrated choose-your-own-adventure text panels
  (climb, pry, persuade) resolved by party skill/attribute checks — a narrative layer for special situations that
  sits *beside* the tactical layer.
- *Transferable*: **auto-pause = deterministic escalation predicates** (exact analog of variant B's "narrative
  layer opens on special situations"). **Two-level log**: one short line + optional detail (Avereth records carry
  `strike.steps[]` human-readable pipeline [R2 §2.5]). Scripted interactions show a precedent for "text panel
  with checks" for environment use.
- *Pitfall*: RTwP readability problems (chaos, log spam) — avoid making the log the *primary* storytelling
  surface; let players configure which triggers pause.

### 1.10 Fallout 1/2/New Vegas (+ V.A.T.S.) [K]
- *What*: Fallout 1/2 turn-based AP combat with **critical-hit tables that carry flavor text** ("…hit in the eyes
  and is blinded"); Bloody Mess trait changes death presentation only. You cannot hold full conversations mid-fight
  in 1/2, but many fights are **avoidable/endable through dialogue**, including talking the final boss into
  suicide. New Vegas: Speech/Barter checks make enemies stand down (Legate Lanius), companions comment.
  V.A.T.S. (3/4/NV): player picks targeted shots, engine resolves, camera shows a **slow-mo cinematic only for the
  chosen moment/kill cam**.
- *Transferable*: **mechanical outcome -> flavor template keyed by outcome category** (crit location/effect) gives
  narrative texture at zero cost; **cinematic emphasis only for the decisive blow** (kill cam ≈ "narrate only the
  last blow / finisher").
- *Pitfall*: kill cams get repetitive -> players turn them off; dialogue-avoidance must be offered *before* combat
  or at gated points, otherwise it interrupts flow.

### 1.11 Disco Elysium (narrated skill checks) [K]
- *What*: every check is shown as a typed tag + prose: "[Physical Instrument – Challenging: Success]"; probability
  shown before active checks; **white checks** (retryable after change) vs **red checks** (one shot); **passive
  checks** fire automatically and surface as inner-voice interjections. Almost no combat; the one major fight
  (Tribunal) is a chain of dialogue checks with health/morale damage.
- *Transferable*: (1) **mechanic tag + prose** inline: the narrator renders an already-booked result, the tag keeps
  it honest; (2) **passive checks as highlights**: the engine decides when a skill "speaks" (e.g. a companion or
  the PC's trait comments) — narrative triggered by mechanics; (3) a fight can be entirely a dialogue sequence when
  the situation is social — Avereth's free-text path in combat.
- *Pitfall*: works because writing is hand-authored and dense; LLM prose per check would be slow and samey.

### 1.12 Darkest Dungeon (narrator one-liners, stress barks, afflictions) [K, W]
- *What*: fully mechanical combat; the **Narrator (Wayne June)** delivers one-sentence lines at vital moments
  (crits, kills, death's door, boss approach, room events) [W techraptor.net/gaming/features/darkest-dungeon-narrator];
  heroes bark on stress; at 100 stress a **resolve check** yields Affliction or Virtue, after which the hero may act
  on their own (skip, refuse heal, attack/insult ally) — mechanical state produces character agency and drama.
- *Transferable*: **highlight one-liners keyed by event class**; **character-state-driven autonomous behaviour** as a
  source of "companion speech" without per-round LLM calls.
- *Pitfall*: **bark repetition** is the famous failure (same lines heard hundreds of times) [K]; DD2 interviews
  explicitly promise less identical lines [W pcgamer DD2 interview headline]. Needs variety pools, cooldowns,
  once-only flags.

### 1.13 Griftlands (negotiation as a parallel battle, panic -> surrender -> spare/execute) [W]
- *What*: sentient enemies have a **panic threshold**; below it they surrender and stop acting; at fight end the
  player chooses to **execute or spare** survivors; killing has **social costs** (region hates you); you can switch
  from a failing negotiation to a fight almost any time; negotiation has its own surrender button
  (griftlands.fandom.com/wiki/Battle, gameinformer.com/review/griftlands/…, tvtropes Griftlands).
- *Transferable*: **morale/panic threshold as a generic, number-driven gate** (no word lists) that produces
  surrender candidates; **post-fight fate decision** (spare/execute/capture/rob) as the natural point for one
  narrated scene; **social consequences** of fates booked as world facts.
- *Pitfall*: accidental kills of surrendering foes by secondary damage (DoT) confuse players [W] — fate rules must be
  explicit and shown. Avereth canon §10 forbids *temperament/flight loops* [R6 1.1]; a one-shot threshold per foe
  is different from a loop but needs a user decision [R2 §9 Q1].

### 1.14 Into the Breach / Slay the Spire (intent telegraphing) [K]
- *What*: Into the Breach shows **every** enemy attack (tiles, order numbers) before your turn; resolution is
  deterministic; one "Reset Turn" per battle. Slay the Spire shows **intent icons** (attack value, buff, debuff,
  unknown) for the next enemy action.
- *Transferable*: telegraphing makes decisions fast and *prose-independent* — crucial if rounds are no longer
  narrated (variant A/B). Deterministic NPC decisions (Avereth `npcDecide` has no dice, `combat.js:1093` [V],
  [R2 §5.1]) mean intents are computable exactly.
- *Constraint*: Avereth **rejected per-turn enemy intents** (ENT-19 "Gegner-Intent jeden Zug als Großumbau",
  verworfen; reason "nur starke Angriffe ankündigen (KAMPF-04)") [V register.json ENT-19]. Transferable part =
  telegraph only signature/charged attacks and *morale state* (e.g. "wavering"), which is also the visible gate for
  talk windows.
- *Pitfall*: full telegraphing turns fights into puzzles (less "story", more chess) and removes surprise.

### 1.15 Tabletop (D&D, OSR, 13th Age, Fate, PbtA, Ironsworn) [K]
- **D&D practice**: GM narrates notable moments (crits, kills, near-deaths, big misses); routine hits are terse
  ("the goblin hits you, 5 damage"). Critical Role's "How do you want to do this?" hands the **finishing blow's
  narration to the player** for significant foes. **Theater of mind** (abstract positions, fast, narrative) vs
  **grid** (precise, slower). DMG "Handling Mobs": instead of rolling each attack, compute how many attackers hit
  from the needed d20 -> **aggregate resolution for groups**. 4e minions (1 HP), **13th Age mooks** (shared HP pool,
  overflow kills the next mook) and abstract positioning (engaged/nearby/far away) — Avereth's band/line model
  (ENT-463 one shared position line) is the same middle ground.
- **OSR (B/X)**: **morale check** (2d6 vs morale score) when the first ally falls / half the group is down ->
  flee or surrender; **reaction roll** (2d6) when meeting: hostile/uncertain/friendly -> talk often precedes
  combat. Fully generic, number-driven, no word lists.
- **Fate**: **Concede** — any side may concede before a roll and *negotiate the terms of its defeat* (gets a
  meta-reward); being "taken out" means the winner decides. **Create an Advantage**: environment use = create a named
  **aspect** ("Oil on the floor", "Blinded by the sun") with free invokes (+2). The fiction is free text; the
  mechanical effect is a fixed, bounded bonus.
- **PbtA** (Dungeon World): moves trigger from the fiction ("to do it, do it"); 10+ success, 7–9 success with
  cost/complication, 6- the GM makes a (hard) move. **GM narration is triggered by mixed results/misses**, not by
  every action.
- **Ironsworn** (solo): fights as **progress tracks** (filling boxes; "End the Fight" progress roll) — the fight's
  narrative granularity is chosen by the player; oracle tables for complications.
- *Transferable*: (1) narrate notable moments only; (2) player-narrated finisher = free-text window after a
  decisive engine event; (3) aggregate mob resolution/presentation; (4) **morale + reaction rolls** as the generic
  gates for surrender/flight/parley; (5) **concession** as a symmetric mechanic covering PC surrender and foe
  surrender with one schema; (6) **aspects** = general environment-use mechanic: LLM names the aspect (like Forge
  names skills), engine bounds the effect (one-shot bonus or a status from a closed effect list).
- *Pitfall*: player-driven narration needs a prompt moment; too many narration windows slow play (the reason GMs
  narrate only notable moments).

### 1.16 Narrative-beat systems (L4D AI Director, Valve response rules, Hades, DD narrator) [K, W]
- **L4D AI Director** [K]: tracks per-survivor "emotional intensity" (damage taken, incapacitation, nearby kills);
  cycles build-up -> peak -> **relax** (no new hordes) -> repeat. Pacing is a *state machine over an intensity
  score*. (Avereth already cites this for post-fight rest windows: `recherche/AI_RPG_RECHERCHE_20261028.md:62` [V].)
- **Valve dynamic dialog / rule databases (Elan Ruskin, GDC 2012)** [W]: characters query a rule DB with
  hundreds of world facts; **the most specific matching rule wins**, less specific rules are fall-backs; used in
  Orange Box, L4D, Portal, Dota (cdn.fastly.steamstatic.com/apps/valve/2012/GDC2012_Ruskin_Elan_DynamicDialog.pdf;
  emshort.blog/2012/03/16/gdc-2012-talk-on-dynamic-dialogue/). Facts are written back ("already said X") to avoid
  repetition [K].
- **Hades** [W, K]: ~21,000 voice lines; characters talk about specifics "depending on the exact moment you're in"
  [W gamedeveloper/gdconf GDC 2021 "Breathing Life into Greek Myth"]. From the shipped Lua data (community
  knowledge, moderate confidence): lines carry game-state requirements, priorities, play-once flags, cooldowns and
  random-without-repeat selection [K].
- *Transferable*: **a single generic "highlight selector"**: event + context facts -> candidate lines/templates
  with requirements; pick the most specific; cooldown per speaker/category; once-only memory; fall back to
  generic. This replaces growing special-case lists with *data rows* (the schema stays fixed). An **intensity
  score** from state deltas decides whether a moment deserves a highlight at all.
- *Pitfall*: authored line banks are expensive; LLM-generated banks drift in tone/facts unless keyed to booked
  events.

### 1.17 AI Dungeon and AI-roleplay frontends [K, W]
- *AI Dungeon*: pure LLM narration with "Do/Say/Story" input modes and memory/story cards; **no authoritative
  mechanics** -> combat outcomes are whatever the model writes; players can god-mode; HP/inventory drift [K].
- *Friends & Fables* (AI GM "Franz"): explicit 5e combat with initiative, HP tracking, battlemaps; GM refuses
  rule-breaking actions (e.g. no spell slots); combat rebuilt "third try" (Mar 2025) and "Combat V4" (Aug 2025)
  (fables.gg/patch-notes/combat-v3, …/combat-v4) [W, self-reported].
- SillyTavern ecosystem: stat-tracker/RPG extensions typically let the LLM maintain stats in text -> same drift
  problem [K, generic].
- *Transferable*: the market moved from "LLM is the game" to "LLM narrates a rules engine"; Avereth is already on
  the engine-first side (KANON §5 engine owns initiative/range/hits/damage/death/flight [R6 1.1]).
- *Pitfall*: per-round LLM narration latency is the main UX cost these products fight with (they stream text).

### 1.18 Research on LLM game masters [W]
- **FIREBALL** (Zhu, Aggarwal, Feng, Martin, Callison-Burch, ACL 2023): ~25k sessions of D&D on Discord with the
  Avrae bot's *ground-truth* state; tasks Utterance->Command and **State->Narration**; structured state improves
  narration (automated + human judgments) (arxiv.org/abs/2305.01528; aclanthology.org/2023.acl-long.229). Direct
  evidence for "narrate from records".
- **Labyrinth AI GM** (arXiv 2409.06949, 2024): GM LLM calls game functions; dice function affects flow without
  directly changing state; improves narrative quality and state-update consistency.
- **Static vs Agentic GM** (ChatRPG, arXiv 2502.19519, 2025) and multi-agent **SENNA** for narrative adherence
  (AAU thesis); **PAYADOR** (arXiv 2504.07304): predict outcomes instead of simulating actions;
  **Orchestrated Reality** (arXiv 2606.16014): separate narrator/character/adjudicator roles, world state as JSON.
- **PANGeA** (AIIDE 2024, arXiv 2404.19721): LLM-based validation of free-text input against game rules; big
  accuracy gains; Big-Five-biased NPCs; memory system.
- *Note*: mostly small pilots; none studies *batching* narration over several mechanical rounds — that part is
  design judgement, not evidence. [I]

### 1.19 Persistent consequences (Shadow of Mordor Nemesis, Wildermyth, XCOM) [K, W]
- *Nemesis*: orcs who survive/flee/kill the player remember it, gain scars/traits and **taunt you with the history**
  at the next meeting. WB holds a US patent ("Nemesis characters, nemesis forts, social vendettas and followers in
  computer games", effective 23 Feb 2021, expiry ~2035/36) [W gamespot/gamedeveloper]. -> borrow the general idea
  "fight fates become NPC memory used in later dialogue", not the specific hierarchy/promotion mechanics.
- *Wildermyth*: injuries and deeds become permanent story transformations, told in comic-panel events *between*
  fights. *XCOM*: names, nicknames, memorial wall — narrative emerges from mechanical records.
- *Transferable*: the narrative value of a fight is largely **after** it (memories, scars, reputation, later
  conversations). Avereth already writes `memory.recorded` with a structured `fight` record (allies, foes, fates,
  near_death) and `entity.updated{fled|left|wary|surrendered_to}` at fight end [R2 §2.6].

---------------------------------------------------------------------------------------------------------------------

## 2. Transferable patterns (with one-line rationale and Avereth mapping)

| # | Pattern | Exemplars | Rationale (one line) | Avereth mapping / constraint |
|---|---|---|---|---|
| P1 | Three-layer split: resolve -> present -> narrate | all | Mechanics stay authoritative; presentation is compressible; narrative is optional and sparse. | Already true for resolve/present (stage reads only booked events, `combat-timeline.js:2-3` [R5]); narration is today *per input* (variant C). |
| P2 | Resolve to next real decision | FF/DQ (round), Avereth `runCombat` | One input should advance all actors until the player must decide again. | [V] `runCombat` stops at `pc_turn`/`terminal`/`illegal`/`negotiation` (`src/combat.js:1837`, `:1930-1962`). |
| P3 | Auto-pause predicates open the narrative layer | Pillars/Pathfinder, Persona hold-up, OSR morale, Pokémon milestones | A small fixed set of deterministic state predicates decides when prose adds value; no model call to decide (ENT-471). | Predicate inputs exist: `negotiators()` (surrender.js:9–11), `tactical`, HP fractions, joiners, companion down, boss/guardian type, free text = no mechanical act [R2 §5.4]. |
| P4 | Batch narration at fight end ("chronicle") | Wildermyth, D&D recap, Hades post-run talk | One rich narration over all records beats N thin ones; also seeds memories. | Records carry everything (strike steps, moves, fates) [R2 §2.5]; `enc.preface` = "resolve now, narrate later" precedent [R2 §8]. |
| P5 | Highlight selector (barks/one-liners) with specificity, cooldown, once-only | Valve rules, Hades, DD narrator | Gives texture to mechanical rounds without model calls; data-driven, not code special cases. | New: engine-side selector over record kinds/fields; texts from templates or an LLM-pre-generated bank (open question). |
| P6 | Templated event lines + effect adjectives | DQ, Pokémon, Fallout crit tables | Legible, localisable, instant; flavour keyed by outcome category. | Exists: `describe` lines + Zugbilanz [R5 §1.1]; could add category flavour (cover, absorbed, defeated, fled). |
| P7 | Telegraph only strong/signature actions and morale state | Into the Breach, StS (full), DQ boss "gathers power" | Lets players decide without prose; morale tells when talk is possible. | ENT-19 rejects per-turn intents; KAMPF-04 = only strong attacks [V register]. Morale marker would be new. |
| P8 | Presentation is a skippable queue; input never waits | Bravely 4×, Trails turbo, XCOM zip | Animation is for feel, never for information or gating. | ENT-469/475 [V KANON:333,347]; tempo 1×/2×/3×, "Reduziert", skip exist [R5 §2.2]. |
| P9 | Input-ahead / repeat last / standing orders | FF ATB menus, Bravely Auto, FFXII Gambits | Removes dead time between rounds and in grind fights. | Hotkeys already work during the film; sending aborts it [R5 §4]; add "repeat last" + fast-forward-to-end instead of abort. |
| P10 | Auto-resolve trivial fights | EarthBound instant win, DQ tactics, FFXIII auto | Removes fights that carry neither risk nor story. | Engine can play the whole fight in ms [R2 §1]; needs explicit player choice (agency) and a decision vs ENT-465 "Eine Eingabe darf höchstens eine Buchung auslösen" [V ideenregister/register.json:29644]. |
| P11 | Group turns & aggregated mob presentation | BG3 shared initiative, D&D mob rules, 13th Age mooks, DQ groups | Biggest time sink is N sequential enemy beats; aggregate homogeneous actors. | Beats strictly sequential, 30.6 s per party turn at 1× [R5 §2.1]; aggregate presentation is UI-only (no rules change). |
| P12 | State-gated talk window with bounded outcomes | Persona hold-up, Griftlands, SMT Talk | Negotiation is earned and meaningful; outcome booked as a small typed result. | Today only PC-initiated surrender, X-dependent foe surrender, 0 natural uses of `combat.negotiation` [R2 §6]. UI-24 forbids typed social buttons -> window = free text + narration. |
| P13 | Concession symmetric for both sides | Fate concede, Griftlands surrender, OSR morale | One schema for "PC yields", "foe yields", "foe flees", "parley". | R2 §6 [I] proposes one typed NPC-decision call; Fate suggests the same shape for the PC side. |
| P14 | Milestone interjections (boss phases, last foe, ally down) | Pokémon BW, BG3 bosses, FF bosses | Drama at turning points; cheap because rare. | No boss phases in content [R2 §7.1]; milestones computable from records. |
| P15 | Generic environment use via named aspects/properties | Fate create-advantage, D:OS2 surfaces | Free-text creativity mapped to one bounded mechanic; LLM names, engine bounds. | Today `ability_world` books cost + check die, no combat effect [R2 §7.1]; Forge precedent (LLM names skills). |
| P16 | Intensity score + relax window | L4D Director | Decides highlight-worthiness and spacing of encounters from state deltas. | Inputs: HP swing/max, defeats, near-death, ambush, reversal; prior research already cites L4D [V AI_RPG_RECHERCHE_20261028.md:62]. |
| P17 | Two-level legibility: line + detail; end card with fates | Pillars log hover, FF/DQ victory screen | Fast reading, honest numbers on demand, world consequences visible. | Strike `steps[]` exist; turn card lacks foe damage/defeated/companion HP [R5 §5.5]; rewards plate exists. |
| P18 | Fates and consequences persist into later talk | Nemesis, Griftlands social cost, DQ recruit | Narrative value of combat lives mostly after it. | `memory.recorded` fight record + fates [R2 §2.6]; PULSE depletion by kills unverified [R2 §9 Q6]. |
| P19 | Complication-on-mixed-result triggers narration | PbtA 7–9/6- | Narrate when the result is interesting, not when routine. | V3 has no misses/crits except ambush [R2 §1] -> "interesting" must come from swings/fates, not rolls. |
| P20 | Player narrates the finisher | Critical Role "How do you want to do this?" | Narrative freedom at the emotional peak at zero extra mechanics. | After terminal/decisive defeat, the next input field invites free text; the digest narration incorporates it. |

---------------------------------------------------------------------------------------------------------------------

## 3. Pitfalls (with how the genre mitigates them)

1. **Ludonarrative dissonance**: prose contradicts numbers (narrates a miss, a kill that was a flight, an extra
   attack). Mitigation: narrate *from records* (FIREBALL evidence), mark mechanics inline (Disco tags), keep
   narration after booking. Avereth keeps a truth firewall for narrated deaths/casts (`combat_truth.js:63ff`
   English regex families) because prose can claim kills [R2 §7.2] — records-first narration shrinks this need.
2. **Repetitive barks** (Darkest Dungeon): mitigate with specificity-first selection, cooldown per speaker/category,
   once-only memory, shuffle without repeat, and a "no line" default. If an LLM generates banks, key them to event
   classes and named NPCs, and limit lifetime (per fight/per scene).
3. **Loss of agency in auto-battle**: auto must be an explicit player choice, interruptible, and never make
   *voluntary* PC decisions (KANON §10 "Keine autonomen freiwilligen PC-Handlungen" [V 02_DESIGN_KANON.md:366]); non-trivial fights
   must not auto-resolve. EarthBound gates it on overwhelming superiority.
4. **Loss of narrative freedom** in mechanical rounds: the HUD must stay a *shortcut*, not a cage — typing free text
   at any time must switch that input to the narrated path (BG3/D&D "you can always try something"). In Avereth
   free text in combat without a mechanical act is a no-op round narrated by N [R2 §1] — keep it.
5. **Telegraph overload / puzzle-ification** (Into the Breach): ENT-19 already limits this; telegraph only
   signature attacks and morale.
6. **Cinematic fatigue** (FF summons, kill cams): emphasis only for rare moments; skip/instant always available.
7. **Log spam** (Pillars, Dwarf Fortress): one line per beat, details on demand; aggregate groups.
8. **Interrupt theft**: narrative windows that grab control at the wrong time (BG3 mid-combat dialogue bugs [W]).
   Windows must open only at the PC's decision point (`stopped:'pc_turn'`) and never consume an action silently.
9. **Morale loops** (foes flee, return, flee): canon §10 forbids "Temperament-/Fluchtloops" [V 02_DESIGN_KANON.md:366]; a morale gate
   must be one-shot per foe/fight and end in a booked state (fled/surrendered/fights to the end).
10. **Typed social menus** (Persona answers): reduce role-play to puzzle solving; UI-24 forbids them [V].
11. **Batching loses drama** if the digest is a dry recap; mitigate by passing a ranked highlight list (intensity
    score) and fates, asking for a short scene rather than a log replay.
12. **Latency stacking**: narration + extraction per round is the current bottleneck (N+X lock until
    `extraction.status==='applied'`) [R5 §4]; every escalation window must be worth one N(+X) round trip.
13. **LLM deciding the route** (narrate or not) adds a call and non-determinism — forbidden by ENT-471 [V].
14. **Patent/IP**: copying the Nemesis hierarchy too closely (WB patent) [W]; general "remember fight fates" is fine.

---------------------------------------------------------------------------------------------------------------------

## 4. Mapping to Avereth variants (design sketch) [I]

### 4.1 Which external archetype fits each variant
- **A (pure mechanical)** = DQ/Pokémon/Darkest Dungeon: templated lines + stage + barks; narration only outside
  combat. Risk: social outcomes (surrender, parley, flight of sapients) need a non-LLM decision rule (morale) or
  are lost; free text must still escape to narration (otherwise narrative freedom loss).
- **B (hybrid)** = Pillars auto-pause + Persona hold-up + D&D "notable moments" + Hades/Valve highlight selector +
  end-of-fight chronicle. Best fit for the stated goals and canon.
- **C (narrated per input, today)** = tabletop-style GM narration every turn; most freedom, slowest; LLM-GM
  literature shows it works best when narrating from structured state (already the case).

### 4.2 Hybrid B in genre terms
Narration budget per fight (target): 0 model calls for routine rounds; ≤1 narrated turn per escalation window;
1 digest at terminal (optionally skipped for trivial fights, replaced by result card + templated memory).

Deterministic escalation predicates (auto-pause set; all computable from state/records, no word lists):
- E1 *Fiction input*: the input is free text / has no mechanical act / is `ability_world` / surrender / talk ->
  narrated turn (as today). [R2 §1, §5.4]
- E2 *Mind at a threshold*: a negotiation-capable foe (`negotiators()` [R2 §5.4]) crosses a morale gate (HP
  fraction, ally/leader down, outnumbered) -> one-shot **hold-up window**: foe's state shown (telegraph), the next
  PC input is invited as free text; NPC answer booked as a typed decision (R2 §6 [I] unified decision).
- E3 *Cast change*: joiners/reinforcements, bystander turns hostile, companion down/near death, PC near death.
- E4 *Boss beat*: guardian/boss threshold or phase (needs KAMPF-04 content first).
- E5 *Terminal*: fight end -> digest narration with fates, finisher, loot, injuries; X restricted to non-combat
  world consequences.
- E6 *Highlight* (below narration threshold): intensity score -> bark/one-liner from selector, no model call.

Speed set (presentation only, no rules change): repeat-last, hold-to-fast-forward, "next input snaps film to end",
aggregated beats for homogeneous groups, optional auto-resolve for overwhelming superiority (explicit button).

### 4.3 What the genre says Avereth should NOT do
- Narrate every round in a fight that has no new fiction (C today).
- Let the model decide whether to narrate (ENT-471).
- Add typed social buttons/negotiation dice (UI-24, KAMPF-07 Zusatzwurf not approved [V register KAMPF-07]).
- Couple animation timing to outcomes (EarthBound rolling HP; ENT-475).
- Per-turn intent UI for all foes (ENT-19).

---------------------------------------------------------------------------------------------------------------------

## 5. Open questions (for the parent / user)
1. Is a **deterministic one-shot morale gate** for sapient foes acceptable under canon §10 (no temperament/flight
   loops), or must foe yield/flight remain an LLM decision? (Decides whether E2 needs a model call.)
2. Does ENT-465 "Eine Eingabe darf höchstens eine Buchung auslösen" (register.json:29644) allow **auto-resolve / repeat-until-end** as one booking
   (one record, many rounds)?
3. Where do **bark texts** come from: fixed localized templates per record kind (zero calls, generic), or an
   LLM-generated line bank per fight/NPC produced in an already-scheduled call (fight-open narration)? KANON l.20
   forbids *mandatory additional regular calls*.
4. Should the **digest** at fight end always run (memories/conversations benefit) or only for non-trivial fights
   (trivial ones get template memory + result card)?
5. Should goblins/ogres (humanoid creatures, not `sapient`) be negotiation-capable (R2 §9 Q2) — needed for
   Persona/Griftlands-style windows to occur in typical early fights.
6. Combat **time** booking: if prose no longer reports time, need a fixed minutes-per-fight rule (R2 §9 Q3).
7. Is a **morale/"wavering" marker** on the stage compatible with ENT-19 (it is not an attack intent)?
8. For environment use (E1 `ability_world`), is a Fate-style **bounded aspect** (LLM-named, engine-bounded one-shot
   effect from a closed effect list) acceptable, given "keine heimliche Zielumdeutung" and existing effect kinds?

## Sources (web, this session)
- arxiv.org/abs/2305.01528 (FIREBALL), aclanthology.org/2023.acl-long.229
- arxiv.org/html/2409.06949v1 (Labyrinth AI GM); arxiv.org/html/2502.19519v1 (Static vs Agentic GM);
  arxiv.org/html/2504.07304v1 (PAYADOR); arxiv.org/abs/2606.16014 (Orchestrated Reality);
  projekter.aau.dk/projekter/files/784680954/Narrative_Adherence_in_LLM_driven_Games.pdf (SENNA)
- arxiv.org/abs/2404.19721, ojs.aaai.org/index.php/AIIDE/article/view/31876 (PANGeA)
- cdn.fastly.steamstatic.com/apps/valve/2012/GDC2012_Ruskin_Elan_DynamicDialog.pdf; emshort.blog/2012/03/16/gdc-2012-talk-on-dynamic-dialogue/
- gamedeveloper.com/audio/dive-into-the-dialogue-of-i-hades-i-at-gdc-2021; gamesradar Hades 2 script size
- twinfinite.net/guides/persona-5-hold-up-how/; rpgsite.net/feature/13327-persona-5-royal-demon-negotiation-answers-hold-up-guide
- bg3.wiki/wiki/Turn_order; charlieintel.com/baldurs-gate/baldurs-gate-3-player-discovers-rare-enemy-mechanic-after-400-hours-312281
- techraptor.net/gaming/features/darkest-dungeon-narrator; pcgamer DD2 interview
- gfinityesports.com/article/more-games-should-copy-this-earthbound-mechanic; fandomspot.com/earthbound-combat-guide/
- griftlands.fandom.com/wiki/Battle; gameinformer.com/review/griftlands/griftlands-review-great-friends-in-low-places
- fables.gg/patch-notes/combat-v3, fables.gg/patch-notes/combat-v4
- gamespot.com/articles/warner-bros-now-has-a-patent-for-shadow-of-mordors-nemesis-system/1100-6487210/
