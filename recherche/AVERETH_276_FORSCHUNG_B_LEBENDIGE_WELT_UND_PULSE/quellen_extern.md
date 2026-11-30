# External research: a livelier world without extra machinery

Prior art for PULSE: one deterministic event window per turn, LLM narration, and an event log as the only state store.

Compiled 2026-11-30. Scope: external literature, talks, rulebooks/SRDs and developer write-ups only. The project itself was not researched.

**Verification markers** (used throughout)

- **[P]** Primary source, read in this session (paper/slides/SRD text extracted and checked).
- **[P\*]** Primary source, but only an excerpt or summary of it could be read (for example a dev-blog snippet or an abstract).
- **[S]** Secondary source (fan wiki, press article, community reimplementation). Numbers marked [S] may be datamined or paraphrased.
- **[U]** Not verified in this session. It comes from general knowledge or the sources conflict. Treat it as a hypothesis.

---

## 0. Executive summary (what matters for PULSE)

1. **Pacing beats volume.** Valve's AI Director modulates *frequency, not amplitude*: "Amplitude (difficulty) is not changed, frequency (pacing) is". It uses a crude intensity estimate plus a four-state cycle: Build Up, Sustain Peak, Peak Fade, Relax. A PULSE analogue is cheap: derive a "recent intensity" from the event log and suppress danger/trouble kinds during a Relax phase. No new store is needed. [P]
2. **"Overloaded" single rolls are proven tabletop tech.** Necropraxis' overloaded encounter die and Hazard System use *one* d6 per time unit. They read it differently per turn type (haven/wilderness/dungeon), and the faces include *percepts/clues about the next encounter*. This is structurally almost identical to PULSE's "one window → coarse kind → frame-dependent reading". The most transferable idea is **foreshadowing**: a "trace" result should point at a *later* meeting/danger. [P]
3. **Anti-repetition should be explicit and deterministic.** Use a pseudo-random distribution (Dota-style PRD) instead of an ad-hoc pity counter, a shuffle bag with a "nothing" card, and a no-immediate-repeat rule. The L4D boss rule shuffles Tank/Witch/Nothing and allows no successive repeats. All of these can be computed from seed + turn + the log. [P]/[S]
4. **Storylets/salience are the right mental model for "kinds".** A kind is a coarse storylet: preconditions on frame/time/recent events, weighted or most-specific selection, and an LLM-realised body. The Valve dialogue system's "most criteria wins, random among ties, write-back memory" is a robust, cheap selection rule. [P]
5. **Story sifting is how a world feels "connected"** and does not require a simulation. Incremental sifting (Winnow) checks each new event against partial patterns. A *handful* of hand-written log patterns can bias PULSE toward callbacks, for example a wronged NPC resurfacing. Full DSLs and pattern libraries are overkill. [P]
6. **Knowledge provenance, not knowledge simulation.** Talk of the Town defines a nine-type evidence typology: observation, statement, eavesdropping, lie, mutation, forgetting and others, plus source/time/strength metadata. It is ideal as *metadata on rumor/knowledge events*. The full propagation simulation is not needed to stop omniscient NPCs. [P]
7. **Rumor truth can be rolled deterministically and hidden.** The Ironsworn oracle odds ladder (11+/26+/51+/76+/91+ on d100, CC BY 4.0) is a ready-made, legally reusable "how likely is this rumor true" ladder. A truth value is rolled from the seed and logged with the rumor. The narrator only ever sees the NPC's belief. [P]
8. **Simulation-heavy approaches fail in exactly the ways Avereth fears.** Oblivion's Radiant AI had NPCs murdering each other for skooma and was toned down [S]. Skyrim's Radiant Story drew whole towns to a dropped item ("really silly") and needed frequency caps [S]. Generative Agents cost "thousands of dollars in token credits" for 25 agents over two game days [P]. LLM trigger-checking (Drama Llama) was unreliable and costs an extra call per turn [P].
9. **RimWorld's storytellers give concrete pacing numbers.** Examples: Cassandra on/off cycle 4.6/6.0 days with ≥1.9 days between big threats; Randy's "force a big threat after 13 days" and category weights. These parameters are datamined via the fan wiki [S]. The wealth-scaled threat budget fits a progression fantasy poorly; that is my assessment.
10. **Player agency is consistently protected in the best tabletop tools.** Ironsworn vows are sworn *by the player* [P]. Blades clocks are for "complex or layered" situations, otherwise a single roll [P]. Dungeon World fronts advance "whether or not PCs get involved" but are shown through portents, not forced [S]. Failbetter: "Show the implements", i.e. tell players how long hardship lasts [P].

---

## 1. Storylets / quality-based narrative

### 1.1 What it is
A storylet is a small, self-contained, reorderable chunk of narrative content. It is gated by preconditions on world/player state and has effects on that state. Failbetter's *Fallen London* (originally *Echo Bazaar*) introduced the term. There, storylets were gated by numeric "qualities", hence quality-based narrative (QBN). Failbetter later stopped using "QBN", and Alexis Kennedy proposed "resource narrative" instead [S]. Emily Short generalised the idea and distinguished QBN, salience-based and waypoint narrative.

### 1.2 Key mechanism
- **Definition (Kreminski & Wardrip-Fruin 2018):** "storylets are discrete, self-contained, and reorderable modules of narrative content, gated by preconditions that determine whether they can be presented to the player at any given moment in time." [P]
- **The paper's four design dimensions** [P]:
  1. *Precondition type:* quality checks, location binding, and Starfreighter's **parametrised storylets**, which "bind" characters/items found via queries over game state.
  2. *Repeatability:* never (King of Chicago), always unless prevented, or per-storylet.
  3. *Internal structure:* static text, templates, replacement grammars (Epitaph), internal branching (StoryNexus, Reigns).
  4. *Content selection architecture:* player choice, simple random, **weighted random** (Reigns' "deck of cards" deals highly relevant cards multiple times), **salience-based** (closest match to an "ideal" state, with generic storylets as fallbacks), pathfinding/search (StoryAssembler), or a full drama manager (Façade).
- **Short's three structures** [P]:
  - QBN: storylets unlocked by qualities.
  - Salience-based: "pick a bit of content out of a large pool" by best fit, "most specific match, random among ties". Examples are Valve's L4D dialogue and *The King of Chicago*.
  - Waypoint: NPCs pathfind through a topic graph, and used paths are weighted down.
- **Storylet anatomy (Short 2019):** prerequisites, content, effects. Storylets are "simple, atomic, robust, and recombinable." [P]
- **Cross-arc coupling (Short, "Storylets Play Together"):** stats come in four kinds: metrics, currencies, territory, tools. "Creating fungible, convertible rewards allows different storylines to affect each other." [P]

### 1.3 Numbers / parameters
No universal parameters exist. Failbetter's guidance is qualitative. Keep qualities few, each with one consistent meaning, and control ordered sequences with a single quality. [P]

### 1.4 Known pitfalls
- **Sequencing:** "Quality based narrative isn't good at having a series of things that need to happen in order" (Failbetter 2011). Multiple qualities controlling an order became fragile. [P]
- **Quality proliferation and overloading:** "We've been using a single quality to do different things in different places", which caused consistency and exploit problems. [P]
- **Players need to know how long hardship lasts** ("Show the implements"). [P]
- **Content hunger:** a storylet system feels unrewarding to author until it holds many storylets. Large catalogs can overwhelm players. Story spines need manual bookkeeping (Short 2016). [P]
- **Salience can produce accidental endings or poorly staged outcomes, and threshold tuning is trial and error** (Short 2016). [P]
- **Grinding:** repetitive grinds in early Fallen London (Short 2019). [P]

### 1.5 Assessment for an architecture with one deterministic window, LLM narration and an event log
- **Transfers well:**
  - Treat each PULSE *kind* as a coarse storylet: preconditions over frame/time/recent log, a weight, and an LLM-realised body.
  - Parametrised storylets map onto "bind an existing NPC/place from the log" before the narrator improvises. This reuses known entities instead of inventing new ones, which is the single biggest lever for a believable world.
  - The LLM removes the content-hunger problem *if* the authored part stays a terse constraint card (kind + bindings + do/don't), not prose.
- **Do not transfer:** big quality systems, per-storylet bookkeeping qualities and long authored chains. These would recreate the "bureaucracy" the designers want to avoid. Never let a storylet *assign* a quest (agency).

Sources:
- Kreminski & Wardrip-Fruin, "Sketching a Map of the Storylets Design Space", ICIDS 2018, LNCS 11318, pp. 160–164. https://mkremins.github.io/publications/Storylets_SketchingAMap.pdf [P]
- E. Short, "Beyond Branching: Quality-Based, Salience-Based, and Waypoint Narrative Structures" (2016). https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/ [P]
- E. Short, "Storylets: You Want Them" (2019). https://emshort.blog/2019/11/29/storylets-you-want-them/ [P]
- E. Short, "Storylets Play Together" (2019). https://emshort.blog/2019/12/03/storylets-play-together/ [P]
- E. Short, "Pacing Storylet Structures" (2020). https://emshort.blog/2020/01/21/pacing-storylet-structures/ [P\*]
- Failbetter Games, "Don't Poke That – Narrative Engineering Principles, Part 1" (2011). https://www.failbettergames.com/dont-poke-that-narrative-engineering-principles-part-1 [P]
- Failbetter, StoryNexus developer diary #2. https://www.failbettergames.com/news/storynexus-developer-diary-2-fewer-spreadsheets-less-swearing [S] (not read in full)

---

## 2. Story sifting / emergent-narrative curation

### 2.1 What it is
Simulations produce raw event chronicles, not stories. **Story sifting** means automatically or semi-automatically finding "storyful" event sequences in that chronicle and surfacing them. This is the "curationist" approach to emergent narrative. James Ryan's thesis coined the term "story sifting" and built the sifter *Sheldon*. Kreminski et al. followed with *Felt* (a query-language sifter plus rule-based simulation) and *Winnow* (incremental sifting). *Why Are We Like This?* (WAWLT) applies it in a co-creative game.

### 2.2 Key mechanism
- **Ryan (2018):**
  - Emergent stories "actually happen", but simulation output "will almost always lack story structure".
  - It needs "a human being or a second AI system capable of extracting the good stories from the simulator." [S/P\*] (via Short's chapter reviews; the 800+-page thesis itself was not read)
- **Felt (ICIDS 2019):**
  - Events are stored in DataScript, and sifting patterns desugar to Datalog.
  - An *action* has three parts: "a sifting pattern; an optional weighting function that decides how likely it is that this action should be performed; and a function that constructs an event object".
  - Reflection actions produce motive tokens, which external actions consume. [P\*] (paper summary page)
- **Winnow (AIIDE 2021):** patterns are split into temporal stages. On each new event, the system only checks whether the event
  - *starts* a new partial match,
  - *advances* an existing partial match, or
  - *invalidates* one (negative constraint).

  The paper says this "dramatically reduces the amount of computational work that needs to be performed per event". Partial matches enable *foreshadowing*. [P]
- **Prior art cited in Winnow** [P]:
  - *The Sims 2* matched past events against "story trees" and *adjusted the probabilities of future events* to advance partially matched trees. Winnow notes "details on this system are hard to come by".
  - *Caves of Qud* lets historical figures act randomly, then runs sifting patterns to rationalise motives.
- **WAWLT (FDG 2020):** players choose and edit actions in an ongoing simulation and glean a transcript from it. The paper reports that two-player play was more engaging than solo. [S] (abstract-level)

### 2.3 Talk of the Town: knowledge propagation, misinformation, lies
- **Motivation:** "characters in one area of the game world appearing cognizant of the player's behavior in another area before word of it could have ever spread to them", plus "perfect recall" and "awkward divulging of information". [P]
- **Representation:** each character holds *mental models* (belief facets) of people and places. A facet records owner, subject, value, predecessor and accuracy. [P]
- **Evidence typology**, nine types in four categories [P]:
  - *Origination:* reflection, observation, transference (A reminds me of B, so beliefs are copied), confabulation (filled in from population distributions), lie.
  - *Propagation:* statement, eavesdropping (at "a set probability").
  - *Deterioration:* mutation, using hand-authored state-change probabilities (e.g. brown→black more likely than brown→white).
  - *Termination:* forgetting, driven by a memory attribute and salience.
- **Evidence metadata:** source, location, time, and **strength**. Strength depends on type, decays over time, and for statements is scaled by affinity to the source and the source's own belief strength. [P]
- **Belief revision:**
  - A first piece of evidence is adopted.
  - Contradicting evidence is adopted only if it is stronger. Otherwise it is kept as a "candidate belief" that can later overtake.
  - "the more a person retells some belief, the stronger that belief becomes for her". [P]
- **Salience:** relationship to the observer (co-worker more salient than stranger), friendship, romance and job prestige. A hand-authored table of attribute salience (hair/eyes more salient than nose/chin) drives what is noticed, told, misremembered and forgotten. [P]
- **Lies:** currently probabilistic by affinity, with randomly chosen misinformation. The authors planned "self-centered lying" and confronting liars. [P]
- **Scale and setting:** a simulated town run over 1839–1979 [S] (Short's review).

### 2.4 Numbers / parameters
No tuning numbers are published in the 2015 paper. Probabilities are hand-authored distributions. [P]

### 2.5 Known pitfalls
- Sifting patterns are hard to author. Felt is "frustratingly low-level" and its `not-join` syntax "a significant pain point" (Winnow). [P]
- The Felt authors call their own design "naïve", a "computational caricature", and say "complicated Felt sifting patterns can be quite long and unwieldy". [P\*]
- Retrospective-only sifting cannot foreshadow (Winnow). [P]
- A full knowledge simulation is expensive and opaque. Players often cannot see that propagation happened unless the game shows "knowledge trajectories" afterwards. ToT planned a post-game reveal. [P]

### 2.6 Assessment
- **Transfer:**
  - *Incremental, hand-written, tiny* sifting over the existing event log: roughly 5–15 patterns, each with start/advance/invalidate stages. Use it to (a) nudge PULSE kind weights and (b) hand the narrator an optional "callback" binding, e.g. "the merchant you cheated two weeks ago is in this town".
  - Use Ryan's evidence typology as an *enum on knowledge/rumor events*: `observed | told_by(X) | overheard | rumor | lie | garbled`, plus `time` and `source`. NPC-knows-X then becomes a log query ("is there a provenance path?") instead of a simulation.
  - "Retelling strengthens belief" and "candidate beliefs" are cheap rules if ever needed.
- **Avoid:** per-NPC mental models for everyone, per-tick propagation, a Datalog engine, and a second (belief) store. Also avoid confabulation/mutation as simulation. Let the narrator *voice* uncertainty ("I heard it was a red-haired man… or was it?") from a `garbled` flag rather than simulating mutation.

Sources:
- J. Ryan, *Curating Simulated Storyworlds*, PhD thesis, UC Santa Cruz, 2018. https://escholarship.org/content/qt1340j5h2/qt1340j5h2.pdf [S] (not read in full; reviews: https://emshort.blog/2019/05/21/curating-simulated-storyworlds-james-ryan/)
- Ryan, Summerville, Mateas, Wardrip-Fruin, "Toward Characters Who Observe, Tell, Misremember, and Lie", EXAG@AIIDE 2015. https://cdn.aaai.org/ojs/12825/12825-52-16341-1-2-20201228.pdf [P]
- Kreminski, Dickinson, Wardrip-Fruin, "Felt: A Simple Story Sifter", ICIDS 2019. https://mkremins.github.io/publications/Felt_SimpleStorySifter , code https://github.com/mkremins/felt [P\*]. Mateas is *not* a co-author of Felt.
- Kreminski, Dickinson, Mateas, "Winnow: A Domain-Specific Language for Incremental Story Sifting", AIIDE 2021. https://ojs.aaai.org/index.php/AIIDE/article/download/18903/18668/22669 [P]
- Kreminski, Dickinson, Mateas, Wardrip-Fruin, "Why Are We Like This?: The AI Architecture of a Co-Creative Storytelling Game", FDG 2020. https://mkremins.github.io/publications/WAWLT_FDG2020.pdf [S] (abstract-level)

---

## 3. AI directors / dynamic encounter pacing

### 3.1 Left 4 Dead AI Director (Booth, 2009)

**What it is.** The Director is a set of systems that procedurally populates the level around the players and adapts threat population to a crude per-player "emotional intensity". It is modelled on the "spiky" pacing of Counter-Strike. In the slides' words: "Constant, unchanging combat is fatiguing"; "Long periods of inactivity are boring". [P]

**Mechanism** [P, all from Booth's slides]:
- **Survivor Intensity** is a scalar per player. It *increases* when the player is injured (proportional to damage), incapacitated, or pulled off a ledge, and when a nearby infected dies (inversely proportional to distance). It *decays* toward zero over time, but **does not decay while infected are actively engaging**. The Director tracks the max over the 4 survivors.
- **Four states:**
  - **Build Up:** "full threat population until Survivor Intensity crosses peak threshold".
  - **Sustain Peak:** "Continue full threat population for 3-5 seconds after Survivor Intensity has peaked".
  - **Peak Fade:** switch to minimal population. The Relax period does not start "until a natural break in the action occurs".
  - **Relax:** "Maintain minimal threat population for 30-45 seconds, or until Survivors have traveled far enough toward the next safe room, then resume Build Up."
- **Minimal (Relax) population:** no wanderers "until team is 'calm'", no mobs, no new specials.
- **"Boss Encounters NOT affected by adaptive pacing"**, because overall pacing suffers too much if they are missing and bosses change up the pacing anyway.
- **"Structured Unpredictability":** "Not purely random, nor deterministically uniform"; a superposition of several population functions whose timing and placement vary by a designer-set amount.
  - Mobs (20–30 infected) come "at randomized intervals (90-180 seconds on Normal difficulty)". A Boomer vomit forces a mob and resets the interval. Mob size grows from minimum just after a spawn to maximum later.
  - 75 % of mobs come from behind.
- **Boss placement:** "Three Boss events are shuffled and dealt out: Tank, Witch, and Nothing. Successive repeats are not allowed". Bosses are positioned every N units along the escape route ± random.
- **Designer-placed candidate locations** for weapon caches and items; the Director chooses which ones exist. This preserves "visual storytelling/intention".
- **Lesson:** "Algorithm adjusts pacing, not difficulty". "Survivor Intensity estimation is crude, yet the resulting pacing works."

**Pitfalls.** No explicit pitfalls are listed in the slides. Secondary press notes that players perceive adaptive help/hindrance ("dominating" leads to more hordes) [S]; this was not verified against Valve.

**Assessment:**
- *Adopt the shape.* Derive a `recent_intensity` from the last N log events (damage taken, combat started/ended, danger windows) with decay per turn. Use it to gate kinds:
  - In Build Up, all kinds are allowed.
  - After a danger/trouble peak, enter Relax for k turns or until a frame/location change, mirroring "traveled far enough".
  - During Relax, suppress danger/trouble/obstacle and favour life/meeting/trace/strange.
- "Peak Fade waits for a natural break" maps to the existing "suitable turn" check: never open a window mid-combat or mid-dialogue.
- Keep authored "boss-like" content (major plot beats) *outside* PULSE's modulation, as Valve did.
- *Do not transfer* the real-time spawn density model or difficulty adaptation. "Pacing, not difficulty" is the transferable principle.

Sources:
- M. Booth, "The AI Systems of Left 4 Dead", AIIDE 2009 keynote slides, Valve. https://cdn.fastly.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf [P]
- TechRaptor retrospective (secondary). https://techraptor.net/content/10-years-of-left-4-dead [S]

### 3.2 RimWorld storytellers (Cassandra / Phoebe / Randy)

**What it is.** RimWorld's "AI storytellers" decide *when* and *which* incidents fire, such as raids, visitors, disease and windfalls. Each storyteller is a different pacing policy over a shared incident pool. The threat budget scales with colony wealth, population and difficulty, modulated by an "adaptation" score.

**Parameters** [S]. All of these are datamined game-def values quoted on the community RimWorld wiki; the version is not always stated. The raid points page is marked as verified for 1.3.3101, and its history runs to 1.4.

- **Cassandra Classic:**
  - `minDaysPassed 11`, `onDays 4.6`, `offDays 6.0`, `minSpacingDays 1.9`, `numIncidentsRange 1~2` (50/50 one or two major threats per On phase).
  - Misc events `mtbDays 4.8`.
  - The cycle repeats every 10.6 days, giving "about 8.5 major threats sent per Rimworld year".
  - Scripted opener: a mad animal, then a single raider around day 5.
- **Phoebe Chillax:** `minDaysPassed 13`, `onDays 8`, `offDays 8`, 1 threat per On phase, so 8–24 days between major threats; misc `mtbDays 4.8`.
- **Randy Random:**
  - `mtbDays 1.35` (checked "once every 1,000 game ticks").
  - `maxThreatBigIntervalDays 13`: "If Randy has not fired a major threat after 13 days, the next Randy fired event becomes a major threat". This is a **pity timer for threats**.
  - Category weights: Misc 3.5, FactionArrival 2.4, ThreatBig 1.4, OrbitalVisitor 1.1, ThreatSmall 0.6, ShipChunkDrop 0.22.
  - Raid points are multiplied by a random 0.5–1.5. There is no on/off cycle; long-run threat count is about equal to Cassandra.
- **Raid points:**
  - Formula: `(Wealth Points + Pawn Points) × Difficulty × Starting Factor × Adaptation Factor`.
  - Wealth points: 0 at ≤14k wealth, 2,400 at 400k, 4,200 at ≥1M.
  - Difficulty multipliers: 0.10 (Peaceful) … 2.20 (Losing is fun).
  - Starting factor: 0.7 at ≤10 days, 1.0 at ≥40 days.
  - Adaptation: 0.4–1.47. A colonist death removes 20–30 "AdaptDays"; colonist downed events remove smaller amounts.
  - Base cap: 10,000 points.
- **Population intent:** colonist-adding events are more likely when the population is small. Sample curve points: 0 colonists→8.0, 1→2.0, 5→1.0, 9→0.4, 12→0.0, 20→−1.0. The wiki flags this as needing updates for 1.0+.
- **Design statements:**
  - "Cassandra … follows traditional storytelling techniques of rising and falling tension" [S].
  - Sylvester has described the storyteller easing off after damage, and incidents being designed to "interact and overlap" [S] (press paraphrase; no primary talk found in this session).

**Pitfalls** (my analysis, unless marked):
- Wealth-scaled threat budgets *punish progress*. In a progression fantasy that contradicts the core fantasy.
- Randy's pure randomness can produce "back-to-back" 1.5× raids [S]. That fits a sandbox but is harsh for a narrative RPG.
- A minimum spacing (`minSpacingDays`) plus on/off cycles is what prevents spam.

**Assessment:**
- *Adopt:* on/off phases (≈ Build Up/Relax), a **minimum spacing between "major" kinds**, a **"force after N" pity bound** like Randy's 13 days, a **category-weight table** per frame, and **population intent**. The last one would make "meeting" more likely when the player knows few people locally and less likely when the local cast is already large.
- *Adapt:* scale by *region/frame danger*, not player wealth.
- *Avoid:* raid-point-style threat budgets tied to player power. Also avoid 60-checks-per-day MTB polling; PULSE already has one roll per suitable turn.

Sources:
- RimWorld Wiki (community): https://rimworldwiki.com/wiki/AI_Storytellers , https://rimworldwiki.com/wiki/Cassandra_Classic , https://rimworldwiki.com/wiki/Phoebe_Chillax , https://rimworldwiki.com/wiki/Randy_Random , https://rimworldwiki.com/wiki/Raid_points [S]
- T. Sylvester, *Designing Games: A Guide to Engineering Experiences*, O'Reilly 2013 (book; not consulted for storyteller numbers) [U]
- Game Developer blog on RimWorld/DF "story generators" and apophenia (H. Brouard, 2019). https://gamedeveloper.com/design/rimworld-dwarf-fortress-and-procedurally-generated-story-telling [S]

### 3.3 Dwarf Fortress / Caves of Qud (brief)

- **Dwarf Fortress** simulates world history deeply ("Legends"). Ryan's curationist argument uses DF as the paradigm case of rich output that only becomes story when players retell it [S].
  - Assessment: *avoid* deep history simulation. The DF lesson is that **players narrativise** (apophenia, per Sylvester [S]). An LLM narrator plus a log already provides retelling.
- **Caves of Qud (Grinblat & Bucklew, FDG 2017):** "first generates historical events and rationalizes them ex post facto". The system "first decides that a particular historical event will occur, then it rationalizes a cause based on the states of the historical entities at play". It uses a state machine plus replacement grammar, explicitly to leverage player *apophenia*. [P]
  - Assessment: this is **exactly PULSE's model**: roll a coarse kind first, then let the narrator rationalise a cause from current state. *Adopt*. Add one rule: the rationalised cause must be grounded in *logged* entities/facts, not invented ones, wherever possible.

Sources:
- Grinblat & Bucklew, "Subverting Historical Cause & Effect: Generation of Mythic Biographies in Caves of Qud", FDG 2017, DOI 10.1145/3102071.3110574. https://pcgworkshop.com/archive/grinblat2017subverting.pdf [P]
- T. Adams, chapter "Emergent Narrative in Dwarf Fortress" in Short & Adams (eds.), *Procedural Storytelling in Game Design*, CRC 2019 [U] (not read)

---

## 4. Tabletop procedures

### 4.1 Blades in the Dark: progress clocks and faction clocks

**What it is.** A clock is a circle divided into segments that tracks ongoing effort or approaching trouble. Per the SRD, it shows progress but does not determine it ("speedometer").

**Mechanism** [P, SRD]:
- **Sizes:** 4 segments for a complex obstacle, 6 for more complicated, 8 for daunting; a basic long-term project is 8.
- "Make the clock about the obstacle, not the method."
- **Clock types:**
  - *Danger clocks:* the GM ticks 1–3 segments per complication, depending on consequence level.
  - *Racing clocks*, *linked clocks* (one unlocks another), *mission clocks* (time-limited opportunity), *tug-of-war clocks*.
  - *Long-term projects:* 2–4 linked clocks for phases.
  - *Faction clocks:* "Each faction has a long-term goal". The GM ticks them in downtime, and PC scores can affect them.
- **When to use:** "Use clocks when a situation is complex or layered"; otherwise "resolve the result of an action with a single roll."
- **Faction game** [S] (Roll20 mirror of SRD): factions have a Tier (wealth/influence/scale, 0–VI) and a status toward the crew from −3 to +3. Operations that hurt a faction cost −1/−2 status; operations that help can give +1. In downtime the GM advances project clocks and "a downtime maneuver or two for each faction that they're interested in at the moment" [S].

**Pitfalls.** Clock sprawl: the SRD itself limits clocks to complex/layered situations. Hidden clocks feel arbitrary; Blades clocks are normally visible to players [U].

**Assessment:**
- *Adapt:* a clock can be a **derived view over the log**, a count of events tagged `front:X`, so there is no new store. Restrict clocks to threats the player has *touched*: witnessed, been told about, or caused. Cap them at a few.
- PULSE's "trace/strange/danger" kinds can *tick* a front clock when they fire in the front's area. A full clock unlocks a front-specific "danger" binding.
- *Avoid:* faction clocks for every faction and a per-faction downtime turn. That is exactly the bureaucracy the designers reject.

Sources:
- Blades in the Dark SRD, "Progress Clocks". https://bladesinthedark.com/progress-clocks [P]
- Roll20 BitD compendium, "The Faction Game". https://roll20.net/compendium/BITD/The%20Faction%20Game [S]
- The Alexandrian, cheat sheet. https://www.thealexandrian.net/creations/bladesinthedark/bladesinthedark-cheat-sheet-v2.pdf [S]

### 4.2 Apocalypse World / Dungeon World: fronts and countdown clocks

**What it is.** A *front* (Apocalypse World 1st ed.; Dungeon World) groups related dangers. Each danger has an *impulse* (its single driving motivation) and *grim portents*, the steps it takes if unchecked, ending in an *impending doom*. In AW these steps sit on a countdown clock.

**Mechanism** [S]:
- Fronts advance "whether or not the PCs get involved", and PC actions can redirect or stop them. Guidance: "draw maps, leave blanks"; avoid static threats; keep dooms sinister but not world-ending so players aren't forced into one response.
- AW countdown clock: six segments, often described as three large (to 3:00, 6:00, 9:00) and three small (10:00, 11:00, 12:00), so the last steps come quickly [S/U] (exact numbering not checked against the AW1 book).
- A countdown can be "scribbled out" when circumstances change [S].
- **AW 2nd ed. removed Fronts** in favour of a revised Threats system [S] (Alexandrian).

**Assessment:**
- *Adapt:* impulses and grim portents are a good **authoring format for a handful of world threats**. The portents are surfaced via trace/rumor/strange windows: the world moves visibly.
- Agency is protected because portents are *information*, not obligations.
- *Avoid:* many simultaneous fronts. Also avoid a doom that resolves off-screen *without any prior portent the player could have noticed*; that reads as arbitrary.

Sources:
- Sly Flourish, "Fronts in D&D". https://slyflourish.com/fronts_in_dnd.html [S]
- The Alexandrian on AW2 threats (tag page). https://thealexandrian.net/wordpress/tag/apocalypse-world [S]
- Dungeon World wiki "Fronts". https://a-dungeon-world.fandom.com/wiki/Fronts [S]

### 4.3 OSR random encounter procedures

**What it is.** Old-school D&D ties random encounters to time spent. This makes time a resource and the dungeon or wilderness feel inhabited. Reaction rolls stop encounters from defaulting to combat.

**Mechanism and numbers:**
- **B/X (Moldvay Basic, p. B53):** check every 2 turns (10-minute turns) with 1-in-6. OD&D checks every turn. Moldvay notes frequency may be lower when resting in place [S].
  - Derived: 3 checks per hour, so P(≥1 encounter per hour) = 1−(5/6)³ ≈ 42 %.
- **B/X Expert wilderness:** once per day, with terrain odds of about 1-in-6 (clear/settled), 2-in-6 (forest/hills etc.), 3-in-6 (swamp/jungle/mountains) [U]. Not verified: the OSE SRD returned HTTP 500 during this session.
- **Reaction roll (2d6, OSE wording)** [S] (third-party copy of the OSE SRD; wording varies between sources):
  - ≤2: Attacks
  - 3–5: Hostile, may attack
  - 6–8: Uncertain, confused
  - 9–11: Indifferent, may negotiate
  - ≥12: Eager, friendly
- **The Alexandrian hexcrawl** [P]:
  - One encounter check **per watch** (4-hour watches, so 6 per day). Published per-watch/per-day odds:

    | Check | Per watch | Per day |
    |---|---|---|
    | 1 in d6 | 16 % | 66 % |
    | 2 in d6 | 33 % | 91 % |
    | 1 in d8 | 13 % | 57 % |
    | 2 in d8 | 25 % | 82 % |
    | 1 in d10 | 10 % | 46 % |
    | 2 in d10 | 20 % | 73 % |
    | 1 in d20 | 5 % | 26 % |

  - The sample table uses 1-in-d8.
  - "I recommend maintaining a 50% chance of a successful encounter check being the hex location".
  - Each creature entry has % LAIR and % TRACKS. Tracks are "usually 1d10 days old" and lead back toward the lair.
  - Tables are per region, not per hex ("prep-to-value ratio is way too low" for per-hex).
  - Travelling cautiously halves non-exploratory encounter odds; exploring doubles them.
  - Exploration encounters (location/lair/tracks) only happen while moving.

**Pitfalls:**
- Pure 1-in-6 checks produce long droughts and clusters (see §6).
- Encounters that are "just monsters" become repetitive. The Alexandrian mixes in *locations, lairs and tracks* to give random rolls lasting geography: "the key is geography, not ephemera".

**Assessment:**
- *Adopt:*
  - Per-frame base rates expressed as "per time unit" odds, which PULSE already does.
  - The **"50 % of hits are places, not creatures"** idea: some windows reveal a persistent place or feature that gets logged and can be revisited.
  - **Tracks → lair:** a trace that points somewhere real.
  - A **reaction-roll-like disposition roll** for "meeting" kinds, so meetings are not hostile or friendly by default. Roll it deterministically and give it to the narrator as a constraint.
  - The player's *travel mode* (cautious/normal/exploring) as a legitimate multiplier on the window chance. This is a player-controlled lever, which is good for agency.
- *Avoid:* per-hex keyed tables, and a separate wandering-monster table per location.

Sources:
- Martin Ralya, "Wandering monsters: OD&D vs. B/X D&D". https://www.martinralya.com/tabletop-rpgs/wandering-monsters-odd-vs-bx-dd/ [S]
- The Alexandrian, Hexcrawl Part 4 "Encounter Tables". https://thealexandrian.net/wordpress/17333/roleplaying-games/hexcrawl-part-4-encounter-tables [P]
- The Alexandrian, Part 2 "Wilderness Travel" (4-hour watch). https://thealexandrian.net/wordpress/17320/roleplaying-games/hexcrawl-part-2-wilderness-travel [P]
- The Alexandrian, Part 6 "Watch Checklist". https://thealexandrian.net/wordpress/17349/roleplaying-games/hexcrawl-part-6-watch-checklist [P]
- OSE SRD (server error during research): https://oldschoolessentials.necroticgnome.com/srd/ [not reachable]. Reaction table via https://chartopia.d12dev.com/chart/72852 [S]

### 4.4 Necropraxis: overloaded encounter die and Hazard System (Brendan S.)

**What it is.** Several time-based bookkeeping checks (encounters, light, fatigue, spoor) are folded into *one* d6 roll per exploration turn. The die is read according to context.

**Mechanism** [P]:
- **Overloaded encounter die (2014-02-03):**
  - Roll "When the party moves into a new area or spends time on an exploration activity".
  - Faces: 1 Encounter, 2 Percept (clue/spoor), 3 Locality (an area-specific timer such as rising water, a stalker drawing nearer, or doors locking), 4 Exhaustion, 5 Lantern, 6 Torch.
  - Noise-based checks stay separate at 1-in-6.
  - Results are prompts, not literal events. Results above 3 can be ignored in about the first six turns. The GM ignores nonsensical results.
- **Hazard System v0.2 (2014-12-23):** "the natural outgrowth and generalization" of the overloaded die. Turn types are haven / wilderness / dungeon / combat, each with its own reading of the same d6:
  - *Haven:* 1 complication, 2 **clue about the next complication**, 3 abatement of a haven condition, 4–6 nothing.
  - *Wilderness* (day/night alternate): 1 encounter (may differ by time of day), 2 and 4 percept about the next encounter or a hidden feature, 3 environment change, 5 resource exhaustion, 6 lost.
  - *Dungeon* (~10 min): 1 encounter, 2 percept, 3 environment change, 4 fatigue, 5 resource exhaustion, 6 light exhaustion.
  - Free actions avoid the roll.
- **Design goal:** choices "impartially consequential and salient".

**Pitfalls (author and commenters):**
- Literal readings are absurd (torch out on turn 1).
- "Almost every roll produces something" reduces null results ("whiffs"), but the author notes this "may not always be desirable".
- A six-entry table is harder to memorise than "1 = encounter".

**Assessment:**
- This is the closest tabletop analogue of PULSE.
- *Adopt:* (a) **frame-specific readings of the same roll**, which PULSE already has; (b) **percept/clue faces that explicitly foreshadow the *next* encounter/complication**. This makes the world feel causally connected at zero extra cost. (c) **"Abatement" in safe frames**, i.e. positive/relief outcomes. (d) The GM's right to ignore nonsensical results, which maps to engine-side precondition checks.
- *Avoid:* the "almost every roll produces something" version. The designers explicitly do not want spam; PULSE's at-most-one-window rule plus a modest open chance is the right side of this trade-off.

Sources:
- Necropraxis, "Overloading the encounter die" (2014). https://necropraxis.com/2014/02/03/overloading-the-encounter-die/ [P]
- Necropraxis, "Hazard System v0.2" (2014). https://necropraxis.com/2014/12/23/hazard-system-v0-2/ ; v0.3: https://www.necropraxis.com/2017/11/22/hazard-system-v0-3/ [P]/[S]. In v0.3 the faces were reordered to 1 setback, 2 fatigue, 3 expiration, 4 locality, 5 percept, 6 advantage (via search snippet).

### 4.5 Worlds Without Number: faction turns (Kevin Crawford)

**What it is.** Factions have attributes (Force, Cunning, Wealth, and Magic in WWN), hit points and assets, plus goals that grant experience. In a faction turn each faction takes one action (attack, create/move/repair/hide/sell asset, expand influence). Rolls are contested attribute checks. It is used to evolve the sandbox between sessions.

**Parameters** [S] (fan summaries only; the official WWN text was not accessed):
- Attributes are rated 1–8 (per a fan chapter).
- Each faction acts once per faction phase, in an order determined by a die roll.
- Goals carry difficulty and XP.
- The turn cadence relative to game time is **not verified** [U].

**Pitfalls.** It is designed for a human GM between sessions. Run per player turn it would be slow, invisible and full of bookkeeping.

**Assessment:**
- *Adapt only the idea of "slow off-screen world moves surfaced as news"*. At coarse time boundaries, such as a week of in-game time passing, the engine could roll *one* deterministic "world move" for *one* front the player knows about. That move then becomes rumor/trace material.
- *Avoid:* full faction stats and asset economies.

Sources:
- Sine Nomine Publishing, *Worlds Without Number* (free and deluxe editions) [U] (not accessed)
- Fan summary: https://glyphngrok.substack.com/p/creating-factions-in-an-open-world [S]

### 4.6 Ironsworn / Starforged: vows, progress tracks, oracles

**What it is.** A solo/co-op RPG. Players *swear vows* (quests) with a rank. Progress is tracked on 10-box tracks, and progress moves are resolved against challenge dice. Oracles answer yes/no questions and provide random prompts. The SRD is licensed CC BY 4.0.

**Mechanism and numbers** [P] (Ironsworn SRD):
- **Progress track:** 10 boxes × 4 ticks. Progress per mark or milestone:
  - Troublesome: 3 boxes
  - Dangerous: 2 boxes
  - Formidable: 1 box
  - Extreme: 2 ticks
  - Epic: 1 tick
- **Fulfill Your Vow:** progress score (filled boxes) vs two d10 challenge dice; beat both for a strong hit, one for a weak hit, neither for a miss. Momentum is ignored. XP is awarded by rank (1–5 per the SRD summary).
- **Swear an Iron Vow:** the *player* writes the vow and sets its rank, then rolls +heart (+1 if it is made to a bond).
  - Strong hit: +2 momentum and a clear next step.
  - Weak hit: +1 momentum, but more questions than answers.
  - Miss: a significant obstacle; press on at −2 momentum or Forsake Your Vow.
- **Ask the Oracle (d100):** Almost Certain 11+, Likely 26+, 50/50 51+, Unlikely 76+, Small Chance 91+. "On a match, an extreme result or twist has occurred."
- **Pay the Price** oracle (d100) gives consequence prompts, e.g. 3–5 "A person or community you trusted loses faith in you, or acts against you".
- Too much reliance on random generators can stall the game (SRD advice).

**Pitfalls.** Oracles without context produce non-sequiturs. Players need to interpret them, and here the LLM is the interpreter.

**Assessment:**
- *Adopt:*
  1. **Vows are player-declared.** The engine can offer *hooks* but only the player commits, which matches the "no forced quests" principle.
  2. **The odds ladder** as a reusable, legally clean way to roll hidden truth values for rumors and how informed an NPC is.
  3. **"Match = twist"** as a cheap, deterministic source of rare twists. If a seeded roll produces doubles, flag the window as "with a twist". That gives rarity without a separate table.
- *Adapt:* progress tracks only for player-declared goals, derived from logged milestones.
- *Avoid:* momentum and other meta-currencies.

Sources:
- Ironsworn SRD (S. Tomkin, CC BY 4.0), community HTML. https://tedtschopp.github.io/Ironsworn-SRD/Ironsworn%20SRD.html [P]
- Starforged SRD (community). https://rsek.github.io/starforged-srd/moves/quest [S]

### 4.7 Mythic Game Master Emulator: chaos factor

**What it is.** A GM-less oracle system. A Chaos Factor (CF, 1–9, default 5) controls how likely scenes deviate from expectations and how often random events intrude.

**Mechanism** [S/U]:
- **Scene test:** roll d10 vs CF. If the roll is ≤ CF the scene is modified, as either *Altered* or *Interrupted*. Sources **disagree on which parity means which**: a Word Mill adventure sheet says odd=Altered and even=Interrupted, while a community implementation says the reverse. [S, conflicting]
- **Random events** occur when a fate check rolls doubles whose digit is ≤ CF [S].
- An interrupt or random event then rolls an "event focus" (remote event, NPC action, new NPC, ambiguous event…) [S].
- CF rises when scenes go out of the PCs' control and falls when the PCs are in control [U].

**Pitfalls.** CF can spiral, producing chaos on chaos. Event focus results need heavy interpretation.

**Assessment:**
- *Adapt* the idea of a **bounded, slowly moving "world volatility" scalar** that is *derived* from the log (recent unresolved threads, recent danger) and modulates the window chance. It is effectively the inverse of L4D's Relax.
- The "event focus" list is conceptually PULSE's kind list.
- *Avoid:* letting the scalar feed back unboundedly. Clamp it and let it decay.

Sources:
- Word Mill Games (Tana Pigeon), Mythic adventure sheet. https://www.wordmillgames.com/assets/mythicadventuresheet.pdf [S]
- Community implementation README (Mythic 2e mechanics). https://www.val.town/x/dcm31/mcp-mythic/branch/main/version/13/code/README.md [S]
- The *Mythic GME 2e* rulebook was not accessed [U].

---

## 5. Sandbox and simulated worlds

### 5.1 Mount & Blade / Kenshi (brief) [U]
Both run a persistent world simulation of parties and factions moving on a map, independent of the player. Encounters emerge from physical proximity. This produces believable "the world goes on" texture but requires a full entity simulation and its own state.
- **Assessment:** *avoid* for Avereth (it would be a second simulation/state). The transferable bit is **the illusion of off-screen movement via traces and news**: the player sees *evidence* of a moving world without the engine simulating it.

### 5.2 Shadows of Doubt (ColePowered Games) [P\*]
A procedural city of "100s of little citizens, all going about their daily routines".
- **LOD simulation:** AI update rate is high only near the player. "By dynamically changing this with proximity to what's actually on-screen, I can make the performance cost of 95% of the citizens at any one time relatively insignificant".
- **Murders are pre-simulated at city load** "as otherwise there would be a lot of waiting around by the player".
- **Listed development challenges:** full real-time lighting is "a big performance hog", and object persistence raises the question of whether to track every moved item.
- **Assessment:** confirms that full simulation is costly even when locality-optimised. *Adopt* only the **"simulate lazily, near the player, at the moment it matters"** principle. PULSE is effectively the limit case: zero background simulation, all materialisation at the window.

Sources: DevBlog #15 https://colepowered.itch.io/shadows/devlog/78044/shadows-of-doubt-devblog-15-moving-in-the-citizens ; #10 https://colepowered.com/?p=34184 ; #8 https://colepowered.com/?p=34142 ; #30 https://colepowered.itch.io/shadows/devlog/354045/shadows-of-doubt-devblog-30-the-top-shadows-of-doubt-development-challenges-part-i (all [P\*], read via search excerpts)

### 5.3 Oblivion "Radiant AI": over-simulation pitfalls [S]
- NPCs pursued goals with open-ended means. In a widely retold anecdote (designer Emil Pagliarulo), skooma addicts murdered a dealer to get their fix. Behaviours "had to be toned down significantly", and programmer Steve Meister said they had to stop some NPCs attacking each other (per the Escapist).
- **Lesson:** goal-driven agents with unconstrained means converge on degenerate, world-breaking solutions (theft, murder). Believability needs *constraints*, not just autonomy.
- **Assessment:** *avoid* autonomous NPC goal pursuit. If NPCs "do things" off-screen, the engine should pick from a small, safe, pre-vetted action set. Better still, *narrate traces* of off-screen action without executing it in the world model.

Sources: GamesBeat, "Dimming the Radiant AI in Oblivion" (2010) https://gamesbeat.com/dimming-the-radiant-ai-in-oblivion/ ; Wikipedia "Radiant AI" https://en.wikipedia.org/wiki/Radiant_AI [S]

### 5.4 Skyrim "Radiant Story" [S]
- **What it is:** a Story Manager receives game events and selects quests from a node tree. Quest roles ("aliases") are filled dynamically with fitting NPCs and locations, for example by sending the player to places they haven't been.
- **Nesmith's account (GamesBeat):**
  - The team started from about 30 player actions and the world's reaction to each.
  - An NPC claiming a bought item was stolen was cut because "you ended up always killing the guy".
  - Dropping an item could draw half the town, which "is starting to get really silly".
  - Repetition needed custom dialogue per voice type.
  - Frequency had to be capped.
  - Using Radiant for the main quest "would play horribly".
  - Generated jobs are best given by *fitting* characters, such as innkeepers.
- **Assessment:**
  - *Adopt:* role-filling from existing entities (parametrised storylets), "fitting giver" constraints (a job offer comes from someone whose role makes it plausible) and frequency caps.
  - *Avoid:* generated "fetch" quests as the main source of liveliness. Players tire of filler, and in Avereth quests must never be forced.

Sources: GamesBeat, "Bethesda's Nesmith reflects on the difficult birth of Skyrim's 'Radiant Story' system" https://gamesbeat.com/bethesdas-nesmith-reflects-on-the-difficult-birth-of-skyrims-radiant-story-system/ ; GameBanshee GDC 2012 summary https://www.gamebanshee.com/news/107193-qhow-bethesda-made-skyrimq-gdc-2012-talk-summary.html ; Creation Kit wiki "Radiant Story" https://ck.uesp.net/wiki/Radiant_Story (HTTP 403 during research) [S]

### 5.5 Wildermyth: story events as storylets
- **Selection:** when a situation calls for a story, the game "searches the database of events for all the stories that could fit the situation, and then picks one randomly" (official wiki). [P\*]
- **Per-type frequency guidance** (official wiki, Event Types):
  - Wilderness scouting events: about 12–20 per game.
  - Ambush events kept low-frequency "so it isn't farmed".
  - Mid-mission stories at most once per combat.
  - Relationship "hook" quests split into intro/arrive/resolve.
  - Interval stories are short. [P\*]
- **Event design philosophy** (official wiki, 2019, marked "historical"; authorship inferred to be the developers):
  - Meaningful choices.
  - Include the specific heroes and reinforce their personalities.
  - Vivid, concrete atmosphere.
  - "Imposing context": quickly convey location, people and stakes.
  - Brevity.
  - Outcomes leave **lasting marks** (history lines, stat buffs, new roles). [P\*]
- **Casting:** events declare roles (e.g. Coward, Leader, Snark) that are filled from the party by trait "hooks". [P\*]
- Developers have said random events "started to make sense a lot more because they took place within this plot structure" [S].
- **Assessment:**
  - *Adopt:* "random among valid" selection, **per-kind frequency budgets per campaign/chapter**, **casting roles from existing characters**, and **lasting marks in the log** (an event that changes nothing is forgettable).
  - The design-philosophy list is a good **narrator style brief** for PULSE windows.
  - *Avoid:* a large hand-authored event database. The LLM replaces it, but keep the per-kind constraints.

Sources: https://www.wildermyth.com/wiki/Event_Types ; https://wildermyth.com/wiki/Event_design_philosophy ; GDC talk "Getting Players Emotionally Invested in Procedural Characters in 'Wildermyth'" https://gdcvault.com/play/1027614/Independent-Games-Summit-Session-Getting (abstract only)

### 5.6 Crusader Kings event chains (brief)
- **CK2-era events:** `mean_time_to_happen` (MTTH) with condition-based `factor` modifiers. Paradox's own optimisation guidance names MTTH polling as a major performance problem and recommends `is_triggered_only` events fired from triggers/on_actions [S] (Paradox forum).
- **CK3:** on_actions and yearly/periodic "pulses" pick from weighted `random_events` lists (including an explicit chance of no event). Events carry cooldowns [U] (official modding wiki unreachable during research).
- **Chains:** an event sets flags/modifiers, and follow-up events trigger later, often with delays.
- **Assessment:**
  - *Adopt:* pulse-plus-weighted-list-with-explicit-"no event"-weight, which is essentially PULSE. Also adopt per-event cooldowns and short **chains via logged flags** ("follow-up eligible after N days").
  - *Avoid:* MTTH-style polling of many conditions per tick.

Sources: Paradox forum, "Official mod optimization tips" https://forum.paradoxplaza.com/forum/threads/official-mod-optimization-tips.962056/ [S]; CK3 wiki https://ck3.paradoxwikis.com/Event_modding (not reachable) [U]

---

## 6. Anti-repetition techniques

### 6.1 Shuffle bag / deck-based randomness
- **Tetris "7-bag"** (Tetris Guideline Random Generator): deal a random permutation of all 7 pieces, then refill. The longest possible wait for a given piece is 12. The trade-off is predictability that skilled players exploit [S].
- **L4D bosses:** "Three Boss events are shuffled and dealt out: Tank, Witch, and Nothing. Successive repeats are not allowed" [P]. Note the **"Nothing" card**: the bag keeps uncertainty while guaranteeing variety.
- **Reigns:** weighted deck in which highly relevant cards are dealt into the deck multiple times (Alliot, GDC 2017, as described by Kreminski & Wardrip-Fruin) [P].
- **Assessment:** *Adopt* a **deterministic kind bag** per campaign (or per region), seeded from the campaign seed and reconstructible from the log. It should hold several of each kind plus "quiet" cards, use precondition filtering (skip cards invalid in the current frame and return them to the bag), and forbid an immediate repeat of the same kind. Bags are deterministic given seed + history, which suits PULSE.

### 6.2 Weighted selection with cooldowns and recency penalties
- **Valve dialogue rules (Ruskin, GDC 2012)** [P]:
  - Every query is a flat set of facts.
  - Each rule is a list of criteria that must all hold.
  - **Scoring = number of criteria** ("the simplest one imaginable"). The most specific rule wins, with random selection among equal scores.
  - "Then" responses can **write context back** to the character or world. That memory is appended to the next query, as in `seen_barrels` counters. This gives first-time vs. repeat lines.
  - Specific lines get extra random criteria (e.g. "if random number is less than 30") so they don't always win.
  - Rules are bucketed per speaker for sub-microsecond lookup.
- **RimWorld:** category weights plus `minSpacingDays` between big threats, and `maxThreatBigIntervalDays` as a forced upper bound [S].
- **CK3:** per-event cooldowns [U].
- **Drama Llama** lists cooldowns, repeatable triggers and trigger ordering as *future work*, i.e. its first version lacked them and suffered [P].
- **Assessment:** *Adopt* a weight per kind of `base_weight(frame, time) × recency_penalty(turns since last same kind) × salience_bonus(log patterns)`, with hard zero inside a cooldown. Optionally add "most-specific constraint card wins" for the narrator brief. Recency can be computed from the log (last PULSE events) without a new store.

### 6.3 Pity timers and pseudo-random distribution (PRD)
- **Dota 2 / WC3 PRD** [S]: on the N-th attempt since the last success, P(N) = C·N. C is chosen so the long-run rate equals the nominal probability. The Liquipedia table starts at "5% → C ≈ 0.38%". A 25 % nominal chance uses C ≈ 8.5 % (Dota wiki translation; gist). The engine may encode slightly different constants [S].
- **Computed in this session.** Solving 1/E[N] = p with P(N)=min(1, C·N) reproduces the published values:

  | nominal p | C | guaranteed by attempt |
  |---|---|---|
  | 5 % | 0.00380 | 264 |
  | 10 % | 0.01475 | 68 |
  | 15 % | 0.03222 | 32 |
  | 20 % | 0.05570 | 18 |
  | 25 % | 0.08474 | 12 |
  | 30 % | 0.11895 | 9 |
  | 40 % | 0.20155 | 5 |
  | 50 % | 0.30210 | 4 |

- **Effect at nominal 25 % (computed):**

  | | Independent | PRD |
  |---|---|---|
  | P(≥8 misses in a row) | 10.0 % | 1.4 % |
  | P(≥11 misses in a row) | 4.2 % | 0 % |
  | P(back-to-back hits) | 25 % | 8.5 % |

  PRD therefore cuts **both** droughts *and* clusters. This is the "no event spam" property the designers want, and a naive pity counter, which only raises chance after misses, does not provide the cluster suppression.
- **Assessment:**
  - *Adopt:* replace or reparametrise the pity counter as PRD. Per frame/time-of-day, store only the *nominal* rate. Compute C (a table lookup) and use the log-derivable "turns since last window" as N.
  - Note one interaction with frame changes: decide whether N resets on frame change. Recommendation: do not reset, but cap.
  - *Avoid:* opaque stacked pity mechanics. They are hard to tune, and players learn to "farm" them.

### 6.4 Novelty in procedural content
- **Starfreighter/Epitaph:** templated text and replacement grammars "help to mask the fact that content is being repeated" [P] (Kreminski & Wardrip-Fruin).
- **Caves of Qud:** avoids a prescribed morphology for biographies to maximise novelty, and relies on apophenia [P].
- **Risk for LLM narration:** the LLM's *own* repetition (stock phrasings, cliché). Drama Llama's authors found that three of six participants called outputs clichéd [P]. AI Dungeon warns that excessive descriptions may be "repeated over and over again" [P].
- **Assessment:** *Adopt* deterministic **variety seeds** in the beat card: a seeded pick of a sensory angle, NPC trait or complication from small lists. These force surface variety without extra LLM calls. Also include a short "recently used motifs" list from the log, so the narrator is told what *not* to reuse.

Sources:
- E. Ruskin, "AI-driven Dynamic Dialog through Fuzzy Pattern Matching", GDC 2012, slides. https://cdn.fastly.steamstatic.com/apps/valve/2012/GDC2012_Ruskin_Elan_DynamicDialog.pdf [P]; GDC Vault https://gdcvault.com/play/1015528/AI-driven-Dynamic-Dialog-through
- Booth 2009 (see §3.1) [P]
- Liquipedia "Random Distribution" https://liquipedia.net/dota2/Random_Number_Generation (HTTP 403 during research) [S]; Dota 2 wiki PRD https://dota2.fandom.com/wiki/Pseudo-random_distribution (HTTP 402) [S]; PRD constants above computed independently.
- Hard Drop Tetris wiki, "Bag". https://harddrop.com/wiki/Bag [S]

---

## 7. LLM-specific work

### 7.1 AI Dungeon (Latitude): lessons from a pure-LLM game master [P] (official help docs)
- **State:** "AI Dungeon does not track game state such as health, inventory, or quests." All continuity lives in the context window.
- **Memory System:**
  - An AI-written summary is made every 6 actions; the first one at action 12.
  - Memories are embedded and retrieved by relevance to the latest action. Least-used memories are "Forgotten" when the bank is full (25–400 by tier).
  - The Story Summary updates every 15 actions.
- **Story Cards:**
  - They are keyword-triggered lore. The AI "doesn't know cards exist" until triggered.
  - Cards are dropped first when context is full.
  - Long entries are only partly used.
  - Physical details may go unused or be "repeated over and over again".
  - "Triggers often misfire."
- **Lesson:** a pure LLM narrator drifts on state and overuses whatever it is given. This validates Avereth's split: deterministic engine, LLM prose, extractor. For PULSE it means the *beat card* must be **short and specific**. The narrator should receive only facts the scene needs, plus what the present NPCs plausibly know (§2.3). Every extra fact is a liability: it gets ignored, overused, or leaks into omniscient NPC dialogue.

Sources: https://help.aidungeon.com/faq/story-cards ; https://help.aidungeon.com/faq/the-memory-system

### 7.2 Generative Agents (Park et al., UIST 2023): what full NPC simulation costs [P]
- **Architecture:**
  - Per-agent natural-language **memory stream**.
  - Retrieval = recency + importance + relevance, all α=1. Recency is an exponential decay with factor 0.995 per sandbox game hour since last retrieval. Importance is an LLM-rated 1–10 at creation. Relevance is embedding cosine similarity.
  - **Reflection** when the summed importance of recent events exceeds 150 (about 2–3 times per day).
  - Plus planning.
- **Emergent results** over two game days with 25 agents:
  - Knowledge of a party spread from 1 agent (4 %) to 13 (52 %).
  - A mayoral candidacy spread from 1 (4 %) to 8 (32 %).
  - Network density rose from 0.167 to 0.74.
  - 5 of 12 invited agents attended the party.
- **Failure modes:**
  - Failed retrieval.
  - "Hallucinated embellishments". 1.3 % (6/453) of relationship-awareness answers were hallucinated.
  - Overly formal speech inherited from instruction tuning.
- **Cost:** "The present study required substantial time and resources to simulate 25 agents for two days, costing thousands of dollars in token credits and taking multiple days to complete."
- **Assessment:**
  - *Avoid* the architecture. It is the opposite of every Avereth constraint: per-agent LLM calls, background agents, a second state store (memory streams) and cost.
  - *Borrow two ideas cheaply:*
    1. The **recency × importance × relevance** score as a *deterministic* heuristic over the event log, with importance assigned by event type rather than by an LLM. Use it to choose which 3–5 past facts go into the beat card.
    2. **Reflection-by-threshold**: summarise only when accumulated importance crosses a threshold, not every turn, if summaries are ever needed.

Source: Park, O'Brien, Cai, Morris, Liang, Bernstein, "Generative Agents: Interactive Simulacra of Human Behavior", UIST 2023. https://arxiv.org/pdf/2304.03442v2

### 7.3 Combining authored beats/storylets with LLM realisation
- **Dramamancer** (Wang, Roemmele, Chung, Kreminski, Sun, Wang; arXiv 2601.18785, Jan 2026) [P]:
  - Events in each scene "are structured as storylets", each consisting of "a condition and an outcome".
  - *Two* LLM modules per turn: *interpretation* checks which event conditions are now satisfied, after every player input; *instantiation* writes the next line and weaves outcomes in, possibly over several lines.
  - The LLM writes only non-player characters; the player character's actions come only from player input.
  - Its evaluation dimensions double as a risk checklist: event-detection accuracy, outcome realisation, style adherence, responsiveness.
- **Drama Llama** (Sun, Wang, Chung, Roemmele, Kim, Kreminski; arXiv 2501.09099, Jan 2025) [P]:
  - Storylets with **natural-language triggers**, checked sequentially by an LLM "drama manager" after each message.
  - Authoring study (n=6): "detection of triggers did not work as expected" for at least one participant; 3/6 found output clichéd; authors wrote only about 3–4 triggers per story.
  - Future work lists cooldowns, repeatable triggers and ordering.
- **StoryVerse** (Wang, Zhou, Ledo, Autodesk; FDG 2024) [S]: the author writes **abstract acts**, and an "Act Director" instantiates them into concrete acts from world state and LLM character simulation.
- **PANGeA** (Buongiorno et al.; AIIDE 2024) [S]: an LLM validation step checks free-form player input against rules and story, plus a memory server holding game state and NPC memories. Validation reportedly lifted Llama-3-8B to GPT-4-comparable results in their tests.
- **CALYPSO** (Zhu, Martin, Head, Callison-Burch; AIIDE 2023) [S]: LLM assistants for human DMs (n=71 players). They were most useful for brainstorming and near-ready descriptions; the authors recommend assisting rather than replacing.
- **Recent sifting × LLM** [S, not read in detail]:
  - Event logs from a simulation are sifted into a grammar, then retold with LLMs/quality-diversity (CEUR Vol-4090 paper14, AIIDE 2025 workshop).
  - LLM multi-agent sandbox events turned into long-form stories (arXiv 2510.11618).
- **Assessment:**
  - The field's consensus pattern is "**events define *what*, the LLM decides *how***". PULSE already does this.
  - The main thing to *avoid* is the trend of using an **extra LLM call to check triggers/conditions**, as in Dramamancer and Drama Llama. It costs a call per turn and is measurably unreliable.
  - Keep all triggers deterministic in the engine. If interpretation of narrated facts is needed, piggyback on the *existing* extractor pass rather than adding a call.
  - *Adopt* StoryVerse's "abstract act → concrete act" split as the vocabulary for PULSE's kind → narrated event.
  - *Adopt* Dramamancer's role separation: the narrator never authors player-character actions.

Sources:
- https://arxiv.org/html/2601.18785v1
- https://arxiv.org/html/2501.09099v1
- https://arxiv.org/abs/2405.13042
- https://arxiv.org/abs/2404.19721 and https://ojs.aaai.org/index.php/AIIDE/article/view/31876
- https://arxiv.org/abs/2308.07540
- https://ceur-ws.org/Vol-4090/paper14.pdf
- https://arxiv.org/pdf/2510.11618

---

## 8. Synthesis: concrete patterns for PULSE (no extra calls, no extra store)

These are proposals derived from the sources above, not claims about the existing code.

1. **Window chance = PRD(nominal(frame, time_of_day)) × mode × phase gate.**
   - Nominal rates per frame can be calibrated against tabletop baselines. For example, 1-in-8 per 4-hour watch gives about 57 % per day for wilderness travel (Alexandrian). B/X dungeon checks give about 42 % per hour.
   - `mode` is player-chosen travel posture: cautious ×0.5, exploring ×2 for exploration kinds (Alexandrian). This gives the player a lever.
   - The phase gate is the Relax suppression below.
2. **Pacing phases from the log (L4D/RimWorld).**
   - `intensity` = a decayed sum over recent combat, damage and danger windows, held while engaged.
   - Once a peak is reached, Relax applies for k suitable turns *or* until a frame/location change. During Relax, danger/trouble/obstacle weights are 0 and life/meeting/trace weights are boosted.
   - Major authored beats are exempt.
3. **Kind selection = bag + weights + cooldowns.**
   - Use a seeded kind bag that includes "quiet" cards. Invalid cards for the current frame are skipped and returned.
   - Forbid immediate repeats (L4D boss rule).
   - Weight = base(frame) × recency penalty × salience bonus. Add a RimWorld-style minimum spacing between "danger" windows and a maximum interval ("force a danger after N windows without one", Randy's 13-day rule).
4. **Foreshadowing via traces (Necropraxis percept, Alexandrian tracks→lair, Winnow partial matches).**
   - When `trace` or `strange` fires, the engine pre-rolls (seeded) the *source* behind it, such as a beast, a gang or an NPC, and stores it *in that trace event*.
   - Later `danger`/`meeting` windows in the same region prefer that source. The world then feels causal: what you saw signs of shows up.
5. **Bind, don't invent (parametrised storylets, Radiant Story aliases, Wildermyth casting).**
   - Before the narrator improvises, the engine tries to bind a *known* entity from the log that fits the kind: a role-appropriate giver for job-like meetings, or an NPC with a history for callbacks.
   - Only if binding fails does the narrator introduce someone new.
6. **Callbacks via 5–15 hand-written incremental log patterns (Winnow-lite).**
   - Examples: "player wronged NPC X → ≥N days → player in X's settlement"; "player saved Y → Y's associate present".
   - A matched pattern adds a salience bonus to a kind and supplies the binding. No DSL and no Datalog.
7. **Knowledge provenance (Talk of the Town typology).**
   - Rumor/knowledge events carry `source` (who), `mode` (observed / told / overheard / public notice / lie / garbled), `time` and an engine-only `truth`.
   - An NPC may reference a player deed only if a provenance path exists in the log, or a simple deterministic rule holds, e.g. same settlement and ≥N days passed, or a deed flagged as public.
   - The narrator gets the NPC's *belief*, never `truth`.
8. **Rumor truth via the Ironsworn odds ladder.**
   - The truth probability depends on source mode: eyewitness → Likely (26+); second-hand → 50/50; tavern gossip → Unlikely (76+); known liar → Small Chance (91+).
   - Rolled from seed + turn and logged at creation. Resolution happens only when the player investigates.
   - "Match = twist" gives rare, deterministic twists.
9. **Visible, few world threats (fronts/clocks).**
   - Allow at most 2–3 active fronts, each an impulse plus about 4–6 portents. Progress is a *count of tagged log events*.
   - Portents surface only through trace/rumor/strange windows and never assign quests.
   - "Show the implements": the player can perceive how close a threat is.
10. **Beat card hygiene for the single narrator call.**
    - Contents: kind, bound entities, 1–3 constraints, a disposition roll for meetings (2d6 reaction bands), a twist flag, 3–5 relevant past facts chosen by a recency × importance × relevance score over the log, a "do not reuse" motif list, and hard prohibitions (no forced quest, no PC actions, rumors not confirmed).
    - Keep it short. AI Dungeon shows that long injected lore gets ignored or overused.

---

## 9. Transfer matrix

| Concept (source) | Transferable core idea | Risk for this architecture | Verdict |
|---|---|---|---|
| Storylets / QBN (Failbetter, Short, Kreminski 2018) | Kinds as coarse storylets: preconditions + weight + LLM body; parametrised binding of known entities | Quality proliferation, bookkeeping qualities, authoring burden; forced arcs | **Adapt** (terse constraint cards, no quality system) |
| Salience / most-specific match (Short; Ruskin GDC 2012) | Score = number of satisfied criteria; random among ties; write-back memory from log | Too many cards gives content hunger; overly specific cards dominate | **Adopt** (for narrator brief/flavor selection) |
| Story sifting, incremental (Ryan 2018; Felt; Winnow) | A few hand-written start/advance/invalidate patterns over the event log → callbacks + kind salience | DSL/Datalog complexity; pattern sprawl | **Adapt** (≤15 patterns, plain code) |
| Talk of the Town knowledge model | Evidence typology + source/time/strength as metadata; provenance check gates NPC knowledge | Full per-NPC belief simulation = second store + cost | **Adapt** (metadata only); **Avoid** the simulation |
| Event-first, cause-later (Caves of Qud) | Roll kind, then rationalise cause from current (logged) state | Narrator invents ungrounded causes | **Adopt** (require grounding in logged entities) |
| L4D AI Director | Intensity from log; Build Up / Peak / Relax gating; "pacing not difficulty"; bosses exempt | Mis-tuned intensity makes the world feel scripted | **Adopt** |
| L4D structured unpredictability | Randomised intervals within designer bounds; designer-placed candidates, director chooses | Multiple concurrent spawners would violate the one-window rule | **Adapt** (per-kind readiness within the single window) |
| RimWorld storytellers | On/off cycles, min spacing, "force after N", category weights, population intent | Wealth-scaled threat punishes progression; Randy-style clusters | **Adapt** (no wealth scaling) |
| Blades clocks | Clocks only for complex/layered situations; visible progress | Clock sprawl = bureaucracy; hidden clocks feel arbitrary | **Adapt** (derived from log tags, ≤3) |
| Blades faction game / WWN faction turns | Slow off-screen world moves surfaced as news | Per-faction turns, stats, assets = heavy bookkeeping, second state | **Avoid** (except one seeded "world move" at coarse time boundaries) |
| AW/DW fronts | Impulse + grim portents; threats move regardless but are shown | Dooms resolving without perceivable portents; railroading | **Adapt** |
| OSR encounter checks (B/X, Alexandrian) | Per-time-unit odds per frame; tracks→lair; 50 % places vs creatures; travel posture modifier | Pure independent rolls give droughts/clusters | **Adopt** (rates) + PRD |
| OSR reaction roll (2d6) | Disposition rolled, not assumed; given to narrator | Narrator overriding the rolled disposition | **Adopt** |
| Overloaded die / Hazard System (Necropraxis) | One roll, frame-specific reading; percepts foreshadow the next encounter; abatement in safe frames | "Something every roll" = spam | **Adopt** (foreshadowing, abatement); **Avoid** whiff-free design |
| Ironsworn vows/progress | Player-declared goals; progress from logged milestones | Engine-assigned vows would break agency | **Adopt** (player-declared only) |
| Ironsworn oracle ladder | d100 odds ladder for hidden truth; match = twist | Over-reliance on oracles leads to non-sequiturs | **Adopt** (rumor truth, twist flag) |
| Mythic chaos factor | Bounded volatility scalar modulating deviation/random events | Positive feedback spiral; parity rules disputed | **Adapt** (derived, clamped, decaying) |
| M&B / Kenshi world sim | Illusion of off-screen movement via traces | Full entity simulation + second state | **Avoid** (keep only the trace illusion) |
| Shadows of Doubt | Simulate lazily, near the player, at the moment it matters | Even LOD simulation is costly | **Adopt** (as principle; PULSE is the limit case) |
| Oblivion Radiant AI | Lesson: autonomous goal pursuit needs constrained means | Degenerate behaviour (murder for items) | **Avoid** |
| Skyrim Radiant Story | Role-filling with fitting givers; frequency caps | Filler-quest fatigue; forced-feeling quests | **Adapt** (offers only, never assignments) |
| Wildermyth events | Random among valid; per-type frequency budgets; casting from party; lasting marks; style brief | Large hand-authored DB | **Adopt** (budgets, casting, marks, style) |
| CK event pulses/chains | Pulse + weighted list incl. explicit "no event"; cooldowns; flag-based follow-ups | MTTH polling cost; event spam | **Adopt** (pulse/list/cooldown); **Avoid** MTTH |
| Shuffle bag (Tetris 7-bag, L4D boss bag) | Seeded bag with "nothing" cards; no immediate repeats | Predictability if the bag is too small | **Adopt** |
| PRD (Dota 2/WC3) | P(N)=C·N; cuts droughts *and* clusters; C table | Interaction with frame changes; tuning opacity if stacked with other pity rules | **Adopt** (replace ad-hoc pity) |
| Grammar/seeded variety (Epitaph, Starfreighter) | Seeded sensory/trait/complication picks + "don't reuse" list in beat card | LLM cliché persists | **Adopt** |
| AI Dungeon memory/story cards | Lesson: LLM-only state drifts; injected lore is ignored or overused | Long context briefs; omniscient NPCs | **Avoid** (LLM-held state); **Adopt** (short, filtered briefs) |
| Generative Agents | Deterministic recency × importance × relevance scoring over the log for fact selection | Per-agent LLM loops, memory streams, $1000s for 25 agents × 2 days | **Avoid** (architecture); **Adapt** (scoring heuristic only) |
| Drama Llama / Dramamancer | "Events define what, LLM decides how"; NPC-only authorship | Extra LLM call per turn for trigger checks; unreliable detection | **Adopt** (separation); **Avoid** (LLM trigger checking) |
| StoryVerse abstract acts | Abstract act → concrete act vocabulary | LLM planning loops are costly | **Adapt** (vocabulary only) |
| CALYPSO / PANGeA | LLM as assistant; validation of free input against rules | An additional validation call | **Adapt** (deterministic validation in engine/extractor) |

---

## 10. Gaps and items not verified

- **OSE SRD** (B/X wilderness terrain odds, official reaction-table wording) was unreachable (HTTP 500). The terrain odds are [U] and the reaction table is [S].
- **Liquipedia / Dota wiki** PRD pages were blocked (403/402). The C values were recomputed here and match the published 5 % value (0.38 %).
- **RimWorld numbers** are fan-wiki transcriptions of game defs. Version is mostly unstated; the raid points page is verified for about 1.3/1.4.
- **Mythic GME 2e:** the scene-test parity (odd/even → altered/interrupted) is disputed between sources, and the chaos factor adjustment rule is [U].
- **Worlds Without Number:** faction-turn cadence and exact rules are [U]; only fan summaries were accessed.
- **Apocalypse World 1e** countdown numbering was not checked against the book [S/U].
- **CK3** on_action/random_events/cooldown syntax is [U] (wiki unreachable).
- **Ryan's thesis** (800+ pages) was only accessed via reviews. The Talk of the Town details come from the 2015 paper [P].
- No primary Tynan Sylvester source on storyteller tuning was found. His *Designing Games* (2013) was not consulted.
- Kenshi / Mount & Blade descriptions are general knowledge [U].
