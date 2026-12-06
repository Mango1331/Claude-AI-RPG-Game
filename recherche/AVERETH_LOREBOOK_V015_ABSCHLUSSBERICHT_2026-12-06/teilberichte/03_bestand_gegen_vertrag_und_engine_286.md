# Audit: lorebook v0.14 (50 entries) against product .286 (bcfd7a58)

Package root: `/home/user/dev/avereth-engine`. "LB #n (json:L)" is the uid and the line of its `"content"` in `lorebook/Avereth_World_Lore_v0.14.json`. "Contract:L" is a line in `content/narrator/Avereth_Narrator_Contract_v4.txt`. Nothing was modified, and no scratch files are needed for the result.

## 0. Prompt facts

**Contract (the card description)**
- Size: 39,002 characters (39,023 bytes), 361 lines, 6,212 words, roughly 9.7k tokens.
- Revision: "4.3.0-c.6.6.282" (contract:2, which equals `src/util.js:11`). Builds .283 to .286 did not change the card.

**V3 material never reaches a .286 narrator**
- `content/narrator.json` is V3 only: version 3.3, the v3 contract (18,442 characters), the `<avereth>` report schema and `situational_rules`.
- A V4 turn records `situations: []` (`src/v4/turn.js:143`). So `context.js:1314-1327` adds no situational rules, and `reportInstruction` runs only in the V3 branch (`context.js:1366`).

**Settings of a new campaign**
- Runtime V4-C (`index.js:248-250`).
- Ruleset 2, the "three-class rules" (`content/campaign_start.json:3`; classes warrior, mage, rogue at `:7`).
- `private_quests: false`, so FREE HELP applies (`src/engine.js:84`; text at `context.js:1008`).

**Lorebook size**
- 50 entries, 47,189 characters now. LOREBOOK.md still says 45,056; the entries grew through later edits to #13, #14, #35 and #47–49.
- The two constant entries #0 and #1 add 1,554 characters every turn.
- Every entry has position 0 ("before"; ST `world-info.js:855-857`).

**Prompt order of the standard preset** (`presets/Avereth Narrator V4.json`, named in `README.md:14`):
1. main "Style" (2,209 characters)
2. **worldInfoBefore (the lorebook)**
3. charDescription (the contract)
4. personality, scenario
5. worldInfoAfter (empty)
6. persona, examples
7. chatHistory: the engine block is injected IN_CHAT as system at depth 0 (`index.js:223`; default depth 0 at `index.js:47`)
8. jailbreak "Output Contract (Post-History, V4)", 599 characters

The alternative preset `Avereth Narrator V4 - Card before Lore.json` only swaps steps 2 and 3 (commit c15c0de5).

**Lore Bridge**
- `index.js:227-229`: NONE (−1), scan true. ST defines NONE = −1 at `script.js:484-489`.
- Keys are realm, town and the **current place** (`context.js:1506-1517`).
- Consequences:
  - #26 fires in every Guild-hall turn, because the hall's name is "Adventurers' Guild hall" (`src/v4/domain.js:40`), which matches the keys `Adventurers' Guild` and `Guild hall`.
  - #6 fires in every Verdant Fang Court scene through its key `court`.

## 1. Answers to the specific questions

**Does the contract already say that the lorebook is narrator knowledge, so #1 is redundant?** Only partly. Keep #1.
- Contract:19 says "RELEVANT, ESTABLISHED FACTS and LORE lines remain narrator knowledge". "LORE lines" means the engine's own LORE section, which is switched off when a card lorebook exists (`context.js:1306`, `src/host.js:364`).
- Contract:248 ("Narrator/model knowledge is not NPC knowledge") is general.
- World Info goes in unlabelled (`wi_format '{0}'`).
- Contract:290 calls "Core/Content/Lore" canon but never says the engine overrides the lore.
- So #1's two first sentences are the only explicit statement of both points. Keep them; only the list in #1 needs a fix (C9).

**Does the engine block already show these Guild facts?**
- Guild rank: yes, every turn once he is registered: "Power Rank F, Guild Novice" (`context.js:153`). The ruleset mark "(three-class rules)" is at `:139`.
- Board listings: yes, when he reads the board.
  - The READS line gives title, goal and danger, client, reward in cp and task (`src/v4/commands.js:2341-2347`).
  - The System card shows the same (`:735-740`).
  - OFFICIAL GUILD OFFERS (id, title, status) plus rules come in hall or quest turns (`context.js:1110-1125`).
- Payout and proof of an active contract: every turn, e.g. "payout: N cp (paid only by the Guild on explicit accepted turn-in)" and "proof: the contract slip … no trophies are required" (`context.js:1228`; `guild.js:639-646`).
- Promotion eligibility: **only when he asks**. The NOT ELIGIBLE / PROMOTION lines (`commands.js:2291-2297`) come from `promotion()` (`guild.js:1882-1898`); nothing is shown proactively.
- Registration fee: only when a registration is asked for or opened.
  - The REGISTERS line: "fee is 2 silver, one-time; a new member starts at Guild Rank Novice … Power Rank … separate scale" (`commands.js:2289`; `rankCanon` at `guild.js:83-87`).
  - A wrong-amount line (`commands.js:1908`) and a firewall correction (`firewall.js:426`).
- Consequence: the rank correspondence, the promotion rule and the fee must stay in the lorebook. NPCs explain them in turns where the engine is silent.
- What the engine does make redundant: payout and turn-in mechanics, proof, how a board is presented, and "invent no listing".

**Stale wording**
- "Recommended Level": #22 and #28. The engine says "quest level" (`guild.js:1194`).
- A V3 clause in #22: "Write no report or tag … unless the engine block asks for one".
- "fact report" and "Megumin" do not occur in the lorebook. "Megumin" survives only in `docs/LOREBOOK.md:16,54,63`.
- "Alaric" appears 24 times in #2, 13, 14, 22, 23, 24, 26, 28, 35, 36, 39 and 41. This is consistent with the product: the player character is fixed as Alaric (`content/campaign_start.json:11`), and contract and engine use the name throughout. Fachplan I §12.4 (`/home/user/Claude-AI-RPG-Game/recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md:602`) only asks to check #24/#26. There is no contradiction; change it only if the name ever becomes configurable.
- Ruleset-1-only text:
  - the second bullet of #13;
  - the legacy branch and 8-step body of #14;
  - #17 to #19 (Guardian, Duelist and Ranger are not ruleset-2 classes).

## 2. Contradictions with .286 (most severe first)

| # | Lorebook (quote) | Product .286 (quote) | Fix |
|---|---|---|---|
| C1 | #28 (json:1413): "The board changes once per in-world day, never as a full reroll: valid unresolved contracts stay … Other adventurers take work, so an ignored contract can vanish, change or be resolved without Alaric" | `runtime.js:767-769`: "a new day's board is a new board: five notices, none of yesterday's" (`have: []`). `commands.js:2312-2321`: "Alaric's five offers are his slice … other adventurers have their own and take none of his; the board turns over with the day"; untaken older notices go `expired`. `rules.json:558`: `taken_by_others_pct_per_day: 0`. `context.js:1118`: "Any [listed] contract stays available when an NPC takes the paper copy." Contract:30: "do not narrate them removing, claiming or consuming one of the listings" | Replace the paragraph: the board holds for the Guild day; the next day's first reading posts a new board and untaken notices come down; others never take his listings |
| C2 | #26 (json:1304) points 2–3: "clients, witnesses and local authorities may … examine trophies and sign, seal or issue proof … LOCAL CONFIRMATION IS PROOF". #22: "COMPLETION EVIDENCE (… trophies, a signed or sealed confirmation, a receipt)" | Contract:29: "What proves a contract is what the engine block says for it; ask for nothing it does not name (no trophies or body parts, no local inspection, witness or signature)". `guild.js:640-644`: "proof: the contract slip, its Guild seal showing READY …; no trophies are required" | Proof is what the engine's quest memory names (normally the slip's READY seal). A receipt stays valid only for mixed delivery work (contract:29) |
| C3 | #27 (json:1353): "LATE ENTRY … placement examination … a Level-20 E-rank newcomer may start as Proven"; "EXCEPTIONAL PROMOTION … may reduce the Quest count" | `guild.js:104`: registration always gives rank `'Novice'`. `commands.js:2289`: "a new member starts at Guild Rank Novice". `guild.js:1882-1898`: 5 full contracts of the current rank plus the Power Rank minimum; no exam or exception path exists | Limit both to other people, or delete. Add: "Alaric registers as Novice; only the engine's PROMOTION line raises him" |
| C4 | #14 (json:708): "In a campaign without that mark … generate 2-4 plausible options … Once chosen, the Evolution becomes fixed canon." | `state.js:364`: `class.evolved` throws for ruleset < 2. `v4/class_growth.js:13`: `safe()` requires ruleset ≥ 2. Contract:23: "Only CLASS EVOLVED in the engine block grants the selected class" | Delete the legacy generation branch; see the table for #14 |
| C5 | #28: "When the engine block shows a board, its listings are the board: describe exactly those" | `commands.js:2344-2346` (path C): "Tell the reading briefly … do not reproduce the catalogue or repeat every title, objective, reward and risk line". Contract:334 says the same | Delete; the READS line governs presentation |
| C6 | #26 point 5: "anything variable … is a separate client bonus, posted as such". The same idea is in #22 REWARD SOURCE and #25 | Boards are written by the engine (`runtime.js:776ff.`); listing rows have no bonus field (`commands.js:2341`). Version-2 contracts have a partial-tier payout (`guild.js:381,657`). `CONTRACT_V2_RULES` (`guild.js:636`): "never invent a reward, a partial payment or an item: only the Guild's settlement at his turn-in pays" | Delete the client-bonus clauses. A thank-you gift stays possible under FREE HELP (contract:139) |
| C7 | #37 (json:1849): "Do not auto-pick up, harvest, sell or convert objects into Coin." | Contract:132: "When the engine block shows LOOT at the end of a fight, the engine has already credited it to Alaric's pack as an automatic game mechanic" | "Beyond the engine's LOOT, do not …" |
| C8 | #35 (json:1750): "(Goblin Warrens F–D: scouts on the first level, warriors and shamans on the second, a champion on the third)" | `lore.json:535ff.`: Mossback Warrens, "goblin warrens", rank F–E, two levels, "the Palisade Chief" (`:603`) on level 1 and boss "the Moss Shaman" (`:629`) on level 2. Shown in Ashbridge as "KNOWN DUNGEONS NEAR ASHBRIDGE" (`context.js:1294`) | Use an example theme with no content Dungeon (e.g. a spider nest), or align with Mossback. The near-identical example invites a 3rd level, D rank or a champion |
| C9 | #1 (json:56, constant): "invent … Quest or Class/Evolution theme" | FREE HELP (`context.js:1008`): "only Guild contracts are formal quests". Contract:23 (classes are the engine's). #14: "Never invent acquired classes or traits." | Replace with "an NPC's request" |
| C10 | #47 (json:2320): "giving it one local economic purpose and one local pressure only when play needs them" | `lore.json` `loc.alderwatch.character` fixes purpose, specialty and pressures; `settlement.js:357-371` builds the SETTLEMENT line from them | Delete the clause (#48 and #49 already say "other/further") |
| C11 | #22 (json:1096): "When a tracked Quest is actually offered, silently ensure it has: … QUEST RANK … COMPLETION EVIDENCE … REWARD SOURCE" | The narrator never creates a tracked quest in .286: `private_quests: false` (`engine.js:84`), and Guild contracts come from the board generator, a separate LLM request without World Info (`runtime.js:750-790`) | Keep only the cause, giver and stake part, for NPC requests |
| C12 | #25 (json:1255): "earns no Guild credit unless the Guild evaluates or lists it" | No engine path exists for this; FREE HELP: "no … automatic reward or Quest XP" | End the sentence after "no Guild credit" |
| C13 | #28: "(escorts, surveys, deliveries, procurement, pest control, investigation, security)" | Board blocks are REACH, RECOVER, DEFEAT and CLEAR only (`contract_terms.js:28`) | Align with "hunts, culls, Dungeon clearances, reaching a place, recovering a thing" |
| C14 | #41 (json:2045): "Encounter frequency reflects how busy and dangerous the route is" | Leg interruptions are the engine's PULSE (`rules.json` `travel.leg_event_pct`, `pulse`) | Delete the sentence |

**Minor points**
- N1: #11 says "Standard Rank milestones follow Class Evolution every 15 Levels"; #26 says Power Rank is "a person's objective Evolution state". In the engine, Power Rank is simply the Level band (`derived.js:7-10`), the Guild calls it "measured strength" (`guild.js:86`), and an evolution is only due when the rank rises (contract:23). Alaric can be E-rank and still have his base class.
- N2: #20 lists "rewards/Evolution" as a source of Skills, but a class evolution "grants no extra Skill" (contract:23). Write "Skill Evolution".
- N3, product side and not fixable in the lorebook: the System board card shows "· quest level N" (`commands.js:738`), while #22 and #28 call the level hidden. The narrator's rows (`:2341`) carry no level.

## 3. Verdict per entry

| uid | Entry (chars) | Verdict | What |
|---|---|---|---|
| 0 | CORE identity (1003, constant) | shorten | Delete S1 (the engine header says it every turn) |
| 1 | CORE canon (551, constant) | fix | C9; keep the narrator-knowledge sentence and the precedence sentence |
| 2 | Geography (1470) | keep | — |
| 3 | History (816) | keep | — |
| 4 | Culture (793) | keep | — |
| 5 | Religion (891) | keep | — |
| 6 | Law (716) | keep | Trigger note: key `court` fires in every Verdant Fang Court scene |
| 7 | Currency (694) | keep | The exchange rate appears nowhere else in V4 (narrator.json `trade` is V3 only) |
| 8 | Material/travel/comm (1005) | shorten | Delete S2; keep the firearms list (header only says "no modern technology") |
| 9 | Mana (742) | keep | — |
| 10 | Death (576) | keep | — |
| 11 | Rank/Level (743) | fix (nit) | N1 |
| 12 | Lifespan/deterrence (1142) | keep | — |
| 13 | Class framework (1233) | keep / shorten | Delete S3; drop the legacy bullet once ruleset 1 is no longer supported |
| 14 | Class Evolution body (1664) | fix + shorten | C4. The three-class paragraph duplicates contract:23 (S4); the 8-step body serves narrator-made options, which no ruleset uses any more. Reduce to about 300 characters: evolutions grow from real development, not a fixed tree; for Alaric only the engine's POSSIBLE CLASS / CLASS EVOLVED lines count; never invent classes, traits or free stats |
| 15 | Warrior body (689) | merge / legacy | Generator for evolution options; merge 15–16 into one short "evolved classes in the world" entry, or delete |
| 16 | Mage body (652) | merge / legacy | As #15 |
| 17 | Guardian body (559) | delete or mark legacy | Not a ruleset-2 class |
| 18 | Duelist body (532) | delete or mark legacy | Not a ruleset-2 class |
| 19 | Ranger body (756) | delete or mark legacy | Not a ruleset-2 class; Rogue has no body (only a gap if the bodies are kept) |
| 20 | Skills (1401) | fix (nit) | N2. The engine LEARNING SOURCES line (`context.js:1199`) overlaps but only appears when Skill Stones are named; keep the rest |
| 21 | Domains (796) | shorten | Delete S5 (Domains are not implemented: contract:23) |
| 22 | QUEST generation (2351) | fix + shorten + merge with #23 | Delete S6 and S7; fix C2, C6, C11; replace the "Recommended Level" sentence with "Never state a level for a contract; the Guild speaks in Quest Ranks." |
| 23 | Motive/strategy (1798) | merge with #22 | No contradiction; delete S20 |
| 24 | Complications (1351) | shorten | Delete S8. Optional clarifier: "a twist is not required; QUEST FRICTION still applies" (contract:207). "Alaric" stays |
| 25 | Private work/rewards (1376) | fix + shorten | Delete S9 and S10; fix C12; keep the "giver's means" texture (needed under FREE HELP) |
| 26 | GUILD institution/ranks (2178; every hall turn) | fix + shorten | Fix C2 and C6. Delete S11 and S12. Keep institution, Power Rank ≠ Guild Rank, the correspondence, turn-in at any branch, the 2-silver fee |
| 27 | Promotion (1081) | fix | Fix C3; keep the base rule (the engine states it only when asked). Optional: fold the rule (about 250 characters) into #26 |
| 28 | Boards/Quest Ranks (1494) | fix | Fix C1, C5, C13. Delete S13. Keep paragraph 3 (Quest Rank meanings) and "Listings show the Quest Rank" |
| 29 | Settlement body (808) | keep | Only for settlements the story creates; content towns get the character line |
| 30 | Organization body (631) | keep | Trigger nit: key `guild branch` misfires |
| 31 | NPC body (606) | shorten | Delete S14 |
| 32 | Monster ecology (855) | keep | Partial overlap with the OUTDOOR DANGER line (wilderness only) |
| 33 | Monster species (805) | keep | — |
| 34 | Sapient societies (629) | keep | — |
| 35 | Dungeons (2064) | fix + shorten | Fix C8; delete S15. Keep "never adapts to Alaric's Level" and "invent no fixed timers…" (needed outside a true Dungeon) |
| 36 | Dungeon body (1168) | keep / shorten | Delete S16 (#35 usually fires too; the engine DUNGEON line covers it inside a Dungeon) |
| 37 | Loot (665) | fix + shorten | Fix C7; delete S17 |
| 38 | Rumors (936) | shorten | Delete S18 |
| 39 | Living-world events (582) | shorten / merge | Delete S19 (paragraphs 1 and 3); move the four questions into #40 or #41 |
| 40 | Conflict (526) | keep | — |
| 41 | Travel body (561) | fix / shorten | Fix C14 (S21); the first paragraph (route texture) stays |
| 42 | Valedorn (860) | keep | Fires every turn inside its realm via the bridge |
| 43 | Caelreth (699) | keep | — |
| 44 | Duskreach (773) | keep | — |
| 45 | Ashen Scale (772) | keep | — |
| 46 | Verdant Fang (639) | keep | — |
| 47 | Alderwatch (519) | fix | C10 |
| 48 | Glassmere (504) | keep | — |
| 49 | Ashbridge (534) | keep | — |

## 4. Sentences safe to remove (exact text, characters, why)

| ID | Entry | Exact text | Chars | Already covered by |
|---|---|---|---|---|
| S1 | #0 | "Material culture: Western-fantasy medieval with mana and high magic, not modern or industrial." | 94, every turn | `context.js:1024` header, every turn: "Setting: Western-fantasy medieval material culture with mana/high magic; letters and messengers for distance; no modern technology." |
| S2 | #8 | "Ordinary long-distance communication uses letters, messengers, couriers and travelers." | 87 | Same header |
| S3 | #13 | "In either, a bow does not prove anyone's class." | 47 | Contract:281; the engine names Alaric's class every turn |
| S4 | #14 | "Only F to E at Level 15 is implemented: … D–S classes and Domains are not implemented." | 265 | Contract:23 says the same; keep "Never invent acquired classes or traits" and add "no free stats" (the contract does not name that) |
| S5 | #21 | "A player's specific Domain Law should emerge from … not a random cosmic title." | 141 | Contract:23 (Domains are not implemented) |
| S6 | #22 | The whole "QUEST FRICTION [CANON]: …" paragraph | 606 | Contract:206-214 (more detailed); engine QUEST PLAY line (`context.js:1234`) |
| S7 | #22 | "Write no report or tag for them unless the engine block asks for one." | 69 | Contract:26 and 342; V4_OUTPUT_LINE every turn (`context.js:491`); the preset's post-history output prompt |
| S8 | #24 | "Never force Alaric onto a branch: present the world and let his choices determine which state occurs." | 101 | Contract:37-46 and 218-233 |
| S9 | #25 | "A Guild contract's posted reward is one fixed Guild payout, … is the client's own." | 227 | #26; contract:29; `context.js:1228`; and it carries the C6 error |
| S10 | #25 | "The Engine owns Quest XP and Level progression; never substitute a guessed XP amount." | 85 | Contract:15-17 |
| S11 | #26 | "Reaching the city or finishing the work turns nothing in; only the turn-in makes it a completed Guild Quest for promotion." | 122 | Contract:29 (last sentence) and 212 |
| S12 | #26 | "Work agreed directly with a person, without the Guild, is private: settled between them, with no Guild credit." | 110 | FREE HELP: contract:139 and `context.js:1008` in every non-fight turn |
| S13 | #28 | "When Alaric reads a board, describe only the listings at his own Guild Rank (a glance at the rest at most). When the engine block shows a board, its listings are the board: describe exactly those and invent no other official contract." | 234 | The engine reads his rank's board (`commands.js:2306`); READS line `:2344-2346`; guild rules `context.js:1118` ("invent none"); contract:333-334; and it carries the C5 error |
| S14 | #31 | "Only add deeper secrets, family, ambition or recurring significance when interaction earns it. An NPC may remain background. Never give NPCs knowledge merely because the narrator has it." | 186 | Contract:240, 184, 248 and 275 |
| S15 | #35 | "A fee is paid only when Alaric agrees to pay it." | 48 | Contract:141 and 42 |
| S16 | #36 | "Difficulty varies by depth, zone and established ecology, not automatically by Alaric's level." | 94 | #35 (usually fires with it); `context.js:1280` |
| S17 | #37 | "Generic Gear does not acquire a legendary maker, hidden faction mark or ancient provenance without a real cause." | 112 | Contract:301 |
| S18 | #38 | "Do not use rumors to repair an NPC knowledge leak after the fact. Engine knowledge and claim state remain authoritative." | 120 | Contract:261-271 and 15 |
| S19 | #39 | Paragraph 1 ("Events should emerge from existing causes: …") and paragraph 3 ("Many changes should be mundane … can resolve without him.") | about 440 | Contract:190-195, 152-154, 186 and 233 |
| S20 | #23 | "The grammar describes possible objectives, never actions chosen for Alaric." | 75 | Contract:37-46 |
| S21 | #41 | "Encounter frequency reflects how busy and dangerous the route is, not the need to entertain Alaric every turn." | 110 | Engine PULSE decides leg events; contract:78 and 195 |

**Savings**
- Pure removals: about 3.4k characters (about 850 tokens), or 7% of the text.
- The fixes and merges (#14 body, #15–19, #22 checklist, #27 exceptions) could add another 4–5k characters.
- Per-turn effect: S1 applies every turn. S11, S12 and the rewrite of points 2–3 in #26 shorten every Guild-hall turn.

**Must stay, although it looks redundant:**
- #1 sentences 1–2;
- the exchange rate (#7);
- the 2-silver fee, the Power/Guild rank correspondence and "own rank and below" (#26);
- the base promotion rule (#27);
- the Quest Rank meanings (#28 paragraph 3);
- "never adapts to Alaric's Level…" and "invent no fixed timers…" (#35);
- the three-class bullet and the any-weapon rule (#13).

## 5. Side notes, outside the entry texts

**`docs/LOREBOOK.md` is stale**
- `:16` "Erzähler / Megumin".
- `:25` says the bridge sends only realm and town; it also sends the current place.
- `:32` gives Quest XP as "Recommended Level × 10 × Typ"; `rules.json:445-446` uses `quest_base_per_level` 15 × type 1.5/2/3/5.
- `:242` gives 45,056 characters; it is now 47,189.

**Gap in the location seeds (#47–#49)**
- They point to "the engine's SETTLEMENT line" for specialty, landmark and custom.
- That line appears only on arrival or in the first story turn (`settlement.js:330-355`), but the seed fires on every turn in the city.
- So specialty, landmark and custom are missing on most city turns. Putting those short names into the seeds is a design choice, not a contradiction.