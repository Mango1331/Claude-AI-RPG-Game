# Digest 20261210-200022Z-nt_p2_rogue_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Rogue as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Select Rogue in the creation menu

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: ROGUE — favored AGI +1, PER +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Max HP 80 | Max MP 60 | Max STA 100 | Initiative 9
Choose exactly 2 Skills from the Rogue Base Pool (for example "Razor Cut + Piercing Thrust"):
- Razor Cut [Offensive] | Cost 5 STA | Range ENGAGED | Raw = 6 + AGI × 1.50 + ATK | Effect…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: ROGUE — favored AGI +1, PER +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Max HP 80 | Max MP 60 | Max STA 100 | Initiative 9
Choose exactly 2 Skills from the Rogue Base Pool (for example "Razor Cut + Piercing Thrust"):
- Razor Cut [Offensive] | Cost 5 STA | Range ENGAGED | Raw = 6 + AGI × 1.50 + ATK | Effect: none. A quick, reliable cut for little Stamina.
- Piercing Thrust [Offensive] | Cost 9 STA | Range ENGAGED | ignores Partial Cover | Raw = 11 + AGI × 1.75 + ATK | Effect: ignores Partial Cover.
- Long Lunge [Offensive / Utility] | Cost 8 STA | Range ENGAGED after movement (EXTRA-BAND) | Raw = 8 + AGI × 1.50 + ATK | Effect: as part of this Skill, close 1 additional Range Band before the attack. This explicit extra shift may combine with the normal one-band Turn movement. The target must be ENGAGED when the attack resolves.
- Evasive Step [Defensive / Utility] | Cost 5 STA | Effect: may reposition by 1 Range Band in a plausible chosen direction and, until the start of the Rogue's next turn, incoming damage is reduced by 25%.
- Fan of Blades [Offensive] | Cost 10 STA | Range SHORT AREA chosen band | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 6 + AGI × 1.125 + ATK | Effect: Choose a visible target within range. Resolve damage separately against opponents and explicitly attacked NPC targets in that target's Range Band after declared movement; bystanders are spared; no cluster or direction restriction. Other bands are not hit.
- Guarded Cut [Offensive / Defensive] | Cost 8 STA | Range ENGAGED | Raw = 6 + AGI × 1.375 + ATK | Effect: after resolving the attack, gain +4 temporary DEF until the start of the Rogue's next turn.
Starter Gear, equipped when Step 2 is complete: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Razor Cut and Evasive Step as my two skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete creation step 2

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1)…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 9 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Alderwatch and head for the Adventurers' Guild to register.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Guild and check the contract board

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I walk into Alderwatch and head for the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The west road ran straight between dyers' plots, the fences hung with dark green cloth drying, and the smell of alder bark came off the drying sheds in a sharp, tannin bitterness. Alderwatch's gates stood open in the morning; a wardens' man glanced at him, saw a traveler with a dagger on his belt and no cart, and went back to his horn of porridge.

Inside, the city woke around its trade. Timber-carts rolled toward the river yards, joints squeaking, and the cobblestones near the joiners' quarter were pale with fresh sawdust. The Guild hall was not hard to find: the crossed sword and staff in bronze on dark green hung above a wide door, and a queue of muddy boots filed toward it through the morning.

Inside was cooler, lit by high windows. The smell here was wax, leather and old paper. A few adventurers read the board by the wall; a man with a crossbow slung across his back argued quietly with a woman about a route west. Nobody paid Alaric any mind beyond a clerk's flick of the eyes — a stranger, until he wasn't.

The front desk ran along the near wall. At its middle stood a woman in her forties with a short grey braid and ink-stained fingers, sorting contract slips into a wooden rack. When he reached the counter she set down the stack.

"Morning. New face — you'll be wanting registration, then." She reached under the desk for a form and a measuring stone, a dull grey slab worn smooth in the middle, and laid them out. "It runs as follows. One-time fee of twenty gold, you sign the roll, I take your name and hall, and the measuring stone reads your Power Rank for the records — that's your strength, the F to S scale, separate from what the Guild gives you. Every new member starts at Novice. You'd receive a Guild plate with the emblem, your name and registry number on it."

She paused with the quill over the form.

"Twenty gold, once. That's the whole cost of the door. Do you want to go ahead?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · object.created {"object":{"id":"obj.t6.registration_form","name":"registration form","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.guild_hall"},"marks":[],"for_quests":[],"source":{"tu… · object.created {"object":{"id":"obj.t6.measuring_stone","name":"measuring stone","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.guild_hall"},"marks":[],"for_quests":[],"source":{"turn":3,"h…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · REJECTED answer:schema  · entity+ npc.p_clerk guild clerk woman in her forties, short grey braid… · scene.entered {"id":"npc.p_clerk","band":null} · entity.updated {"id":"npc.p_clerk","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_p_clerk.occupation.402b0c23.t3","s":"npc.p_clerk","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · knowledge.gained {"who":"npc.p_clerk","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.p_clerk","turn":3,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.p_clerk","pc"],"witnesses":["npc.p_clerk"],"seen":["npc.p_clerk"],"location":"loc.a… · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I walk into Alderwatch and head for the Adventurers' Guild to register.\"","who":["pc"],"about":["npc.p_clerk"],"wit… · pulse.outcome {"v":2,"turn":3,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":2,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6134,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.p_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Yes, go ahead." I pay the clerk twenty gold, sign the roll and give her my name and hall.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"\"Yes, go ahead.\" I pay the clerk twenty gold, sign the roll and give her my name and hall."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins went across the counter in two stacks, twenty gold counted flat out of his pouch, and the clerk swept them into a drawer without counting them again. She inked the quill and turned the form toward him.

"Name here. Hall — Alderwatch, unless you mean to register elsewhere."

While the ink dried she set the measuring stone on the counter and wiped it with a cloth, a small habit, done without thought. "Palm flat in the middle, hold still. It reads your strength — F through S, a different thing from what the Guild calls you. F is where everyone starts. Nothing to be shy about."

The stone was cool under his hand and faintly rough, and for a moment it did nothing. Then a dull amber light gathered beneath his palm, slow as honey, and held.

"F, plain and clean." She made a note. "The roll's the last of it."

He signed. She took the plate from a shallow tray — dark steel, palm-sized, the sword and staff emblem stamped in bronze — and pressed it into a small press at the edge of the desk. It came out with his name on the back, ADLERWATCH above it and a registry number, the rim plain for now. One notch for every rank above Novice, she'd said; the rim would stay bare a while.

"Yours. Lost plates get replaced, so don't fret over it, but it costs you if you lose it twice." She filed the form and glanced at the board by the far wall. "Work's posted over there. Novice paper's what you can take as you stand. Anything above your head, the desk won't hand over — that's not unkindness, it's the rule."

She was straightening the contract rack again when a man came up the queue beside him, travel-dusted to the knees, a boy of perhaps twelve trailing him with a holdall clutched in both hands. The man peered along the desk at the clerk, then at the board, then back at the desk, like a man who knew he was in the wrong building but not which building was right.

"Marga — Marga, that's you, isn't it? You ran the desk at Fenholt, seasons back." He leaned an elbow onto the counter, uninvited. "We've come up from the ferry crossing. My sister's boy — thought he'd find his father's old plate here. Hall of registration would've been Alderwatch, if the man was ever in the rolls at …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.p_clerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.p_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · entity.updated {"id":"npc.p_clerk","set":{"name":"Marga","known_name":null,"descriptors":["marga","guild clerk","woman in her forties, short grey braid, ","p_clerk"]}} · entity+ npc.p_ferry_man traveller travel-dusted man come up from the ferry · scene.entered {"id":"npc.p_ferry_man","band":null} · fact.asserted {"fact":{"id":"f.npc_p_ferry_man.occupation.77fc8fe5.t4","s":"npc.p_ferry_man","p":"occupation","o":"traveller","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · entity+ npc.p_wilbin_boy boy boy of about twelve, clutches a holdall, · scene.entered {"id":"npc.p_wilbin_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_p_wilbin_boy.occupation.09c75874.t4","s":"npc.p_wilbin_boy","p":"occupation","o":"boy","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · thread.set {"thread":{"id":"thread.t4.1","text":"the man asks after Colm Wilbin, the boy's father, once a registere…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]","traveller[npc.p_ferry_man]","boy[npc.p_wilbin_boy]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I step over to the contract board and read the novice contracts.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Check the board for a first contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I step over to the contract board and read the novice contracts."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Viper in the Milestone Quarry** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 1 kills total · reported individuals L1–1 ·…

**Narrator:** The board stood on the far wall under the tall windows, a broad green board with contract slips pinned in ranks, the newest at eye height. A dozen slips carried the bronze Novice stamp; the rest above them carried notched rims of their own, and a woman on a stepstool was refreshing the top rows with a mallet and a fistful of tacks.

He read while the queue shuffled behind him. Five notices sat at his rank. A grey adder denned in a quarry tool shed, one kill wanted, thirty-five gold. Boars were breaking into the cider orchards west of town, three of them, ninety. Wolves had taken to running down carts on the Mill Road after dark — four kills, a hundred and forty, though the slip noted the pack ran larger than four and heavier than him. The temple wardens wanted the upper floor of Old Crown Catacombs cleared, a hundred and ten, with the slip blunt about groups and stronger foes. And a hedger named Marla had left her good billhook out at the Cleft Stile on the Umland footpaths in a storm — find it, bring it back, seventy gold for a walk and a fence tool.

Behind him, the queue's murmur had bent itself toward the counter. The dust-covered man had lowered his voice, but lowering was not the same as hiding.

"Colm Wilbin, I said. Husband to my sister Reula, before she — before." A rustle of the boy's holdall. "He'd have been on the rolls here. Proven, maybe. He wore a plate; the boy's seen it in the painter's copy."

"Colm Wilbin." Marga's voice was flatter than it had been with the fee. "Wait while I look — rolls are rolls, I don't guess at them."

Pages turned. Someone in the queue sighed. The boy had gone very still beside his uncle, the holdall held against his chest like a door he meant to keep shut.

Alaric had the board to himself otherwise. A Novice could take any of the five as he stood; the desk did the taking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.p_clerk","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike","ki… · quest.created {"quest":{"id":"quest.viper_in_the_milestone_quarry","title":"Viper in the Milestone Quarry","kind":"guild_contract","client":"Quarrymen of the Milestone Pit","giver":null,"rank":"Novice","level":1,"qtype":"minor","payou… · quest.created {"quest":{"id":"quest.boars_rooting_the_wester_orchards","title":"Boars Rooting the Wester Orchards","kind":"guild_contract","client":"Orchard Keepers' Association of Alderwatch","giver":null,"rank":"Novice","level":3,"q… · quest.created {"quest":{"id":"quest.wolves_stalking_the_mill_road","title":"Wolves Stalking the Mill Road","kind":"guild_contract","client":"Millers of the Alderwatch Mill Road","giver":null,"rank":"Novice","level":4,"qtype":"standard… · quest.created {"quest":{"id":"quest.clear_old_crown_catacombs_level_1","title":"Clear Old Crown Catacombs: Level 1","kind":"guild_contract","client":"Temple Wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.the_hedgers_billhook_at_the_cleft_stile","title":"The Hedger's Billhook at the Cleft Stile","kind":"guild_contract","client":"Marla Hedger, fencemaker of the Umland","giver":null,"rank":"Novice","le… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["ques…
**World events:** place+ loc.alderwatch.umland.milestone_quarry_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.milestone_quarry_alderwatch_countryside","set":{"populations":[{"anchor":"serpent","species":"grey adder","levels":[1,1]}]}} · place+ loc.alderwatch.umland.wester_orchards_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.wester_orchards_alderwatch_countryside","set":{"populations":[{"anchor":"boar","species":"boar","levels":[1,3]}]}} · place+ loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ loc.alderwatch.umland.cleft_stile (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.milestone_quarry_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Viper in the Milestone Quarry","turn":5,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.wester_orchards_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars Rooting the Wester Orchards","turn":5,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","set":{"kno…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]","traveller[npc.p_ferry_man]","boy[npc.p_wilbin_boy]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via mixed):** I take the Hedger's Billhook contract at the desk — the Cleft Stile recovery looks like a safe first job for a novice.
*HUD:* {"steps":[{"step":"quest:quest.the_hedgers_billhook_at_the_cleft_stile","ok":true}],"looks":null,"problem":null}
*intent:* Accept a novice retrieval contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_hedgers_billhook_at_the_cleft_stile","quote":"I take the Hedger's Billhook contract at the desk"}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Hedger's Billhook at the Cleft Stile" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Marla's billhook has been recovered from the Cleft Stile and returned to the Adventurers' Guild hall in Alderwatch.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER Marla's billhook (search: Cleft Stile); REACH Cleft Stile). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The billhook slip came off the board into his hand — the paper stiff with wax, the bronze Novice stamp pressed beside a hand-inked summary: Cleft Stile, Umland footpaths, find and return, seventy gold at the desk.

"That the one?" Marga took it back for a moment, inked her line in the ledger, and slid it across again, seal down. "Active as of now. The slip's your proof at any desk. Bring the billhook here — the desk, not the hedger — and it's settled." She was already reaching for the roll of Colm Wilbin again before she finished, the pages fanning under her thumb. "You'll want the Umland gate, west and south, and the footpaths past the tannery lanes. Half a morning's walk if the weather holds."

The queue shifted. The travel-dusted man had drifted a step down the counter to watch, the boy at his elbow, and for a moment the three of them stood in the same shallow silence people fall into around someone else's errand.

"First job?" the man asked. Not mocking — tired, more, as if the question were a habit worn smooth. His eyes went from the slip to the dagger on Alaric's belt and back. "Steady work, the recovery paper. Better than the quarry adder, if you ask me." He rubbed dust from his jaw. "We're waiting on the rolls ourselves. His grandfather's plate," he added, a hand on the boy's shoulder, though the boy's own eyes stayed on the holdall's buckle.

Marga's finger stopped on a page. She turned the ledger a little toward the lamp, and her mouth pursed.

The hall's morning noise went on around them — a door slammed somewhere in the back, the board woman tapped her last tack home — and the counter waited, the slip in his hand and the road west beyond the door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_hedgers_billhook_at_the_cleft_stile","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_hedgers_billhook_at_the_cleft_stile","name":"Guild contract slip: The Hedger's Billhook at the Cleft Stile","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"mark…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_hedgers_billhook_at_the_cleft_stile","s":"pc","p":"accepted_contract","o":"The Hedger's Billhook at the Cleft Stile","since":{"turn":6,"minute":560},"until":null,"visibility":"publi… · knowledge.gained {"who":"npc.p_clerk","about":"f.pc.accepted.quest.the_hedgers_billhook_at_the_cleft_stile","stance":"knows","source":"witnessed","turn":6,"minute":560} · knowledge.gained {"who":"npc.p_ferry_man","about":"f.pc.accepted.quest.the_hedgers_billhook_at_the_cleft_stile","stance":"knows","source":"witnessed","turn":6,"minute":560} · knowledge.gained {"who":"npc.p_wilbin_boy","about":"f.pc.accepted.quest.the_hedgers_billhook_at_the_cleft_stile","stance":"knows","source":"witnessed","turn":6,"minute":560} · scene.awareness {"id":"npc.p_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":560,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the Hedger's Billhook contract at the desk — the Cleft Stile recovery looks like a safe first job for a novi… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9383,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:20 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]","traveller[npc.p_ferry_man]","boy[npc.p_wilbin_boy]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I head for the Umland gate and follow the footpaths past the tannery lanes toward the Cleft Stile to search for Marla's billhook.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the Cleft Stile for the billhook contract

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Cleft Stile"},"quote":"I head for the Umland gate and follow the footpaths past the tannery lanes toward the Cleft Stile"},{"seq":2,"type":"activity","kind":"search","what":"Marla's billhook at the Cleft Stile","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"needs":1,"quote":"to search for Marla's billhook"}]]
**Engine lines to narrator:** 1. GOES — to Cleft Stile: he arrives at Cleft Stile (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Cleft Stile. / 2. SEARCHES Marla's billhook at the Cleft Stile for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 68) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The Umland gate let him out past the west wall, where the road ran down between hedged fields and the morning was already warm. Carters nodded at him; a flock of geese owned the ford for a full minute and nothing else happened. Past the tannery lanes the smell did the naming for them — wet hide and oak bark, strong enough to wrinkle the nose through a cloth — and after that the footpaths lifted onto low dry hills, sheep-cropped, with the wind working freely across them.

He walked the better part of two hours before the land split. The Cleft Stile was a gap in a limestone ridge where two pastures met, a stone stile of five worn steps set into a cleft no wider than a cart, and a fence running away in both directions like a stitch holding the hillside shut. Marla's storm had been weeks back, by the look of the grass grown up along the fence line, and the ground on either side of the gap was sheep-trodden mud and old nettles.

He searched it for a while. He looked in the ditch where the water would have run in weather, and in the tangle of bramble thatch caught against the lower fence, and in the cleft itself where the steps made their little shadowed pockets. He worked the nettle beds with a stick, walked the fence a dozen paces each way, and turned over the usual things a storm leaves — a split pail, a shed of sheep's wool gone grey, an old horseshoe rusted past use.

No billhook. Nothing with a leather grip, nothing with burned initials, nothing that had ever cut brush on purpose. The ground told him nothing but that sheep had been everywhere first.

The sun stood high of the ridge by the time he straightened up. A shepherd's hut smoked somewhere off to the east beyond the rise, and the cleft carried a draft of cooler air up from the rocks, the only moving thing in the noon quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Marla's billhook at the Cleft Stile","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":68,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.cleft_stile","focu…
**World events:** entity.updated {"id":"npc.p_clerk","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.p_ferry_man","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.p_wilbin_boy","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.cleft_stile · place.updated {"id":"loc.alderwatch.umland.cleft_stile","set":{"known":"visited","visited":{"turn":7,"minute":560}}} · time +60 (travel) · time +90 (activity) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":710,"text":"Cleft Stile: {pc}: \"I head for the Umland gate and follow the footpaths past the tannery lanes toward the Cleft Stile to search for Marla's billhook.\"","who":… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1541,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.cleft_stile","atName":"Cleft Stile","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.cleft_stile (Cleft Stile < Alderwatch countryside); d0 09:20 → d0 11:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I head east over the rise toward the shepherd's hut and ask the shepherd if anyone found a billhook or anything blown about after the storm weeks back.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search for leads on the billhook at the nearby hut

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the shepherd's hut"},"quote":"I head east over the rise toward the shepherd's hut"}]]
**Engine lines to narrator:** 1. GOES — to the shepherd's hut, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The rise was shorter than it looked, a quarter hour through sheep-cropped turf with the wind at his back, and the hut came up on him around the shoulder of the hill — low, turf-roofed, with a byre attached and a star of dried mud where a crook leaned by the door. A dog rose from the shade of the wall and gave two bark-apiece opinions before a man's voice hushed it.

The shepherd was older than his voice, grey to the collar, mending a hinge in the doorway with the screw of his whole shoulder. He looked up, took in the dagger and the clothes, and went back to the hinge.

"Lost something?" he asked. "If it's a sheep, they're not shorn yet and none strayed."

Alaric put the question to him plainly — a billhook, blown about in the storm some weeks back.

The shepherd set the hinge down and straightened, one hand at his back. "The storm. Aye, that one took the roof off Dole's byre and rolled the fence at the cleft flat as a scythe. Things went everywhere that night." He scratched under his jaw, thinking. "Tool, was it? Hooked, with a worn grip?"

"Marla's," he said, when Alaric's look confirmed it. "She hedge-cuts the far side every autumn." He jerked his chin at the lean-to against the hut's south wall, where hurdles and rope hung in the shade. "Dog dragged summat up the morning after. Hooked blade, leather grip gone stiff with rain. I hung it on the nail thinking it was my lads', but my lads swore black it wasn't theirs." He wiped his hands on his thighs. "Come and look. If it's got letters burned in the handle, it's hers — she's particular about her tools."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t16.hooked_tool_on_the_nail","name":"hooked tool on the nail","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.shepherds_hut_near_cleft_stile"},"mar… · quest.progressed {"id":"quest.the_hedgers_billhook_at_the_cleft_stile","objective":"RECOVER Marla's billhook","status":"open"}
**World events:** place+ loc.alderwatch.umland.shepherds_hut_near_cleft_stile (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.umland.shepherds_hut_near_cleft_stile · time +15 (travel) · entity+ npc.shepherdcleft_stile shepherd older grey-bearded shepherd, was mending … · scene.entered {"id":"npc.shepherdcleft_stile","band":null} · fact.asserted {"fact":{"id":"f.npc_shepherdcleft_stile.occupation.cec51540.t8","s":"npc.shepherdcleft_stile","p":"occupation","o":"shepherd","since":{"turn":8,"minute":725},"until":null,"visibility":"public","importance":0.5,"hard":fa… · entity+ mon.dogshepherds_hut guard dog that rose from the wall's shad dog.sheph… · scene.entered {"id":"mon.dogshepherds_hut","band":null} · entity.updated {"id":"mon.dogshepherds_hut","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.dogshepherds_hut","set":{"threat":false}} · entity.updated {"id":"mon.dogshepherds_hut","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","da… · fact.asserted {"fact":{"id":"f.t8.m16.d6_3.1","s":"npc.shepherdcleft_stile","p":"occupation","o":"shepherd with a hut and byre near Cleft Stile","since":{"turn":8,"minute":725},"until":null,"visibility":"public","importance":0.5,"hard… · fact.asserted {"fact":{"id":"f.t8.m16.d7_4.1","s":"npc.shepherdcleft_stile","p":"knows","o":"a dog dragged a hooked tool with a stiff l…
**Corrections:** ["\"hooked tool on the nail\" is not Marla's billhook of the contract (another thing by its name): it stays an ordinary thing of the story."]
**Turn end:** {"at":"loc.alderwatch.umland.shepherds_hut_near_cleft_stile","atName":"Shepherd's hut near Cleft Stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_stile (Cleft Stile < Alderwatch countryside) → loc.alderwatch.umland.shepherds_hut_near_cleft_stile (Shepherd's hut near Cleft Stile < Alderwatch countryside); d0 11:50 → d0 12:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.shepherdcleft_stile]","guard dog that rose from the wall's shad*[mon.dogshepherds_hut]"]
**Player's next observation:** My previous action was never sent (HUD said 'action-send' is no control); redoing it now.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I take the hooked tool from the nail and look it over for burned initials.
*HUD:* {"steps":[],"looks":[{"hud":["action-send"],"steps":[{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Verify the hooked tool is Marla's billhook

**Plan:** [[{"seq":1,"type":"take","object":"obj.t16.hooked_tool_on_the_nail","qty":1,"quote":"I take the hooked tool from the nail and look it over for burned initials"}]]
**Engine lines to narrator:** 1. TAKES — hooked tool on the nail along.

**Narrator:** The dog watched from the wall's shade as Alaric lifted the tool down — a small brown thing with a wet-nosed opinion about strangers and everything that hung on its master's nails. It rose and followed him three steps, then sat when the shepherd clicked his tongue.

The tool was heavy in the hand: a hooked blade on a short ash haft, the iron gone brown-grey with rain, the leather grip stiff and cracked where the weather had worked into it. He turned it to the light.

The handle carried no burned initials. It carried a burned mark, but the wrong one — a crooked simple cross, cut deep and fresh enough to still show char in the grain, the kind a man stamps his own gear with a nail set in a stick. Marla's burning, the contract said initials in a neat hand. This was somebody's crude X, and beneath it, the grip had swelled and shrunk so often the leather had split at the seam and been stitched back with waxed thread.

"Aye, well." The shepherd had come up behind, wiping his hands. "Not hers, then. That cross'll be Holdman's — the ditcher, cuts the water channels on the low field. Lost a tool or two that night myself, I shouldn't wonder." He took it, turned it over once, and held it out again. "You can carry it back down to him, if you've a mind. It's over the wall south of the cleft, a grey house with a red door, can't miss it." A shrug. "Or leave it on the nail and he'll come for it eventually. He always does."

The dog yawned, showing all its teeth at nothing.

"It's a fair walk with the wrong tool," the shepherd said. "But the wrong tool's still somebody's."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t16.hooked_tool_on_the_nail","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d2.1","s":"npc.shepherdcleft_stile","p":"identifies","o":"the crossed tool as Holdman's, the ditcher who cuts water channels on the low field","since":{"turn":9,"minute":725},"until":null,"visibil… · REJECTED person.new:ambient  · place+ loc.alderwatch.umland.holdmans_house_south_of_the_cleft (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","set":{},"report":{"by":"npc.shepherdcleft_stile","how":"told","where":"\"over the wall south of the cleft, a grey house with a red door\"","turn":9,"minute… · fact.asserted {"fact":{"id":"f.t9.m18.d6_2.1","s":"npc.shepherdcleft_stile","p":"lost_a_tool","o":"the shepherd says he lost a tool or two that night himself, he shouldn't wonder","since":{"turn":9,"minute":725},"until":null,"visibili… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":725,"text":"Shepherd's hut near Cleft Stile: {pc}: \"I take the hooked tool from the nail and look it over for burned initials.\"","who":["pc"],"about":["npc.shepherdcleft_… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2990,"repaired":false,"deltas":6,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.shepherds_hut_near_cleft_stile","atName":"Shepherd's hut near Cleft Stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.shepherds_hut_near_cleft_stile (Shepherd's hut near Cleft Stile < Alderwatch countryside) → loc.alderwatch.umland.shepherds_hut_near_cleft_stile (Shepherd's hut near Cleft Stile < Alderwatch countryside); d0 12:05 → d0 12:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.shepherdcleft_stile]","guard dog that rose from the wall's shad*[mon.dogshepherds_hut]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** "I'll carry it down to Holdman — a grey house with a red door, you said. Fair day's walk for a fair tool. Thank you."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take Holdman's billhook south to return it and ask about Marla's

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","quote":"I'll carry it down to Holdman — a grey house with a red door, you said. Fair day's walk for a fair tool."}]]
**Engine lines to narrator:** 1. GOES — to Holdman's house, south of the cleft: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The shepherd gave him a dribble of well water at the trough and a direction — south over the wall at the stile's low end, then along the field edge until the grey house showed. "Tell him Hob sent it down," he said, back to his hinge already. "Saves him the walk up."

The dog followed him to the wall and no farther, standing at it like a boundary drawn in fur, watching him go with its head tipped.

The way ran down off the hill between two pastures, a sheep-track more than a path, with the wind behind him and the midday sun full on the back of his neck. On the far side of the wall a narrow channel had been cut along the field's low ground, the spoil banked up fresh on one side, the water sliding clean along the bottom of it — recent work, and worked well. A spade stood upright in the bank at the far end of it, but the man who owned the spade was nowhere in sight.

The grey house sat where the field gave out onto a lane: drystone and slate, a garden plot, a woodpile sawn to even lengths, and the door — the shepherd hadn't lied — painted a red that had faded toward rusty brown at the edges. Smoke curled thin from the chimney. But the door was shut, the yard quiet, and no chickens even came out to object to him. Whoever had been cutting the channel had stepped off from it mid-morning or mid-meal.

The hooked tool rode easy in his hand, the crude cross catching the light when he turned it. From somewhere behind the house came the sound of a saw, unhurried, working at its own pace.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.shepherdcleft_stile","set":{"at":"loc.alderwatch.umland.shepherds_hut_near_cleft_stile"}} · entity.updated {"id":"mon.dogshepherds_hut","set":{"left":{"at":"loc.alderwatch.umland.shepherds_hut_near_cleft_stile","minute":725,"turn":10,"leg":false}}} · moved → loc.alderwatch.umland.holdmans_house_south_of_the_cleft · place.updated {"id":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","set":{"known":"visited","visited":{"turn":10,"minute":725}}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t10.m20.d2.1","s":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","p":"channel","o":"a narrow water channel cut along the field's low ground, recent and well-worked, a spade standing in the ban… · thread.set {"thread":{"id":"thread.t10.1","text":"someone is sawing wood behind Holdman's house, unhurried; the yard is quiet and the door shut","kind":"sign","status":"open","since":{"turn":10,"minute":740},"updated":{"turn":10,"m… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":740,"text":"Holdman's house, south of the cleft: {pc}: \"\"I'll carry it down to Holdman — a grey house with a red door, you said. Fair day's walk for a fair tool. Thank … · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-…
**Turn end:** {"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","atName":"Holdman's house, south of the cleft","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.shepherds_hut_near_cleft_stile (Shepherd's hut near Cleft Stile < Alderwatch countryside) → loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside); d0 12:05 → d0 12:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Quest panel still lists the billhook as 'open'; noted a new lead: Holdman asks after Colm Wilbin's old plate.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I follow the sound of the saw around behind the house and call out, "Holdman? Hob sent me down with a tool of yours — a hooked blade off the storm."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find Holdman and return the billhook

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the sound of the saw behind the house"},"quote":"I follow the sound of the saw around behind the house"}]]
**Engine lines to narrator:** 1. MOVES — to the sound of the saw behind the house, within Holdman's house, south of the cleft: he stays at Holdman's house, south of the cleft; no other place is reached by this step.

**Narrator:** The saw stopped mid-stroke at the sound of his voice — one long note cut off, then the rasp of it being set down in the sawdust. Boots on gravel, and a man came around the corner of the house wiping his hands on an apron already grey with it.

He was broad through the shoulders, fifty or thereabouts, with a ditcher's forearms and a face weathered into permanent squint. He looked at Alaric's dagger, then his clothes, then the tool in his hand, in that order, and the squint settled.

"Hob sent you, did he." Not a question, more the weighing of it. "Down from the high pasture. That'd be about the shape of it." He came closer, unhurried, and held out a hand — not taking it yet, palm up, waiting. "Let's see it, then."

He looked it over as Alaric passed it within reach — or would have; his eyes went to the burned cross on the haft first, then the cracked grip, the rain-stiff leather, the brown on the iron.

"Aye. That's mine. Cross and all." A short grunt that might have been a laugh. "Dog carried it off up the hill, Hob says. Wretched animal's got better taste in tools than I've got in luck." He wiped his thumb along the blade's flat, testing the edge, and shook his head. "Been three weeks I thought that was gone into the channel. I cut round that whole low field twice looking."

He glanced up, and past Alaric, toward the lane and the cleft beyond it, as if doing sums.

"You walked it down special, then." The squint appraised him again, less as a stranger this time and more as somebody doing arithmetic about a day's labour. "That's a walk and half. Where are you bound out of, and who sent you asking after blown-about tools?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.holdman Holdman · scene.entered {"id":"npc.holdman","band":null} · fact.asserted {"fact":{"id":"f.npc_holdman.occupation.6d7b4fc4.t11","s":"npc.holdman","p":"occupation","o":"sawyer","since":{"turn":11,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · thread.set {"thread":{"id":"thread.t10.1","text":"someone is sawing wood behind Holdman's house, unhurried; the yard is quiet and the door shut","kind":"sign","status":"resolved","since":{"turn":10,"minute":740},"updated":{"turn":1… · fact.asserted {"fact":{"id":"f.t11.m22.d3_3.1","s":"obj.t16.hooked_tool_on_the_nail","p":"owner","o":"Holdman — 'Aye. That's mine. Cross and all.'","since":{"turn":11,"minute":740},"until":null,"visibility":"public","importance":0.5,"… · fact.asserted {"fact":{"id":"f.t11.m22.d4_4.1","s":"npc.holdman","p":"lost_to_channel","o":"thought the hooked tool gone three weeks; cut the whole low field twice looking","since":{"turn":11,"minute":740},"until":null,"visibility":"p… · knowledge.gained {"who":"npc.holdman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":11,"minute":740} · memory.recorded {"memory":{"id":"m.t11.seen.npc.holdman","turn":11,"minute":740,"text":"first saw {pc} at Holdman's house, south of the cleft","who":["npc.holdman","pc"],"witnesses":["npc.holdman"],"seen":["npc.holdman"],"location":"rea… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":740,"text":"Holdman's house, south of …
**Turn end:** {"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","atName":"Holdman's house, south of the cleft","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside) → loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside); d0 12:20 → d0 12:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Holdman[npc.holdman]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** "Nobody sent me asking — I'm a new hand at the Adventurers' Guild in town, working Marla's billhook contract. Hob figured the storm scattered more than her tool, so here I am with yours. Keep it, with my compliments."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Answer Holdman honestly and hand over his tool; ask about Marla's billhook

**Plan:** [[{"seq":1,"type":"give","object":"obj.t16.hooked_tool_on_the_nail","qty":1,"to":"npc.holdman","quote":"Keep it, with my compliments."}]]
**Engine lines to narrator:** 1. GIVES — hooked tool on the nail to Holdman.

**Narrator:** "Adventurers' Guild." Holdman said it the way a man names a weather coming in — not unfriendly, just filed away. "Well. Marla's been after her billhook three weeks and the Guild's what it took. That'll learn somebody."

He took the tool then, hand closing over the grip, and turned it once in the light. "And keep the change, eh." Another grunt — the laugh this time. "Here. Since you carried it." He jerked his chin toward the open door of the saw shed, went in, and came back with a clay mug of buttermilk, still cold from the spring-house, and pressed it on him whether he wanted it or not. "Your day's walk, that. Marla's billhook, now — you'd do worse than ask at the cleft itself. Storm-tossed things fetch up in the gully there, all the brush and deadfall comes down that way. That's where mine went off to, I'd bet the spade on it."

The milk was good, the yard was quiet, the sawdust smelled of fresh oak. Alaric set the empty mug on the wall.

The lane took him back north along the channel, sun high now, the wind dropped so the fields lay still and loud with bees. The cleft showed ahead as a dark fold in the hillside — and before it, between him and the stile, four figures had come up out of the low ground and stopped on the track where it narrowed between two walls.

Three men and a woman, and they were not cutting anything or driving anything or mending anything. Stouts and hatchets hung at belts, a crossbow lay cradled casual in the elbow of the biggest one, and their boots were wrong for farmers — too heavy, too worn at the heel, the kind of wear a road makes. The woman saw him first and said something short to the others, and they spread across the track without hurry, the way people do when they want you to understand the width of the problem before it's stated.

"Ho, traveler," the big one called, crossbow not quite raised. "Got a minute?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t16.hooked_tool_on_the_nail","to":{"entity":"npc.holdman"},"delivery_origin":"obj.t16.hooked_tool_on_the_nail","delivery_capacity":1} · object.created {"object":{"id":"obj.t24.clay_mug_of_buttermilk","name":"clay mug of buttermilk","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.holdman"},"marks":[],"for_quests":[],"source":{"turn":… · object.moved {"id":"obj.t24.clay_mug_of_buttermilk","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t12.m24.d1.1","s":"npc.holdman","p":"agenda","o":"none","since":{"turn":12,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":24,"because":n… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m24.d5_2.1","turn":12,"minute":740,"text":"Holdman took the hooked tool with dry amusement, thanked {pc} with cold buttermilk, and pointed him toward the cleft gully for the billhook","who":["npc.h… · entity+ npc.roadpartybig roadman biggest of three men and a woman barring · scene.entered {"id":"npc.roadpartybig","band":null} · fact.asserted {"fact":{"id":"f.npc_roadpartybig.occupation.658b8b7f.t12","s":"npc.roadpartybig","p":"occupation","o":"roadman","since":{"turn":12,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · fact.asserted {"fact":{"id":"f.npc_roadpartybig.armed.627a82f5.t12","s":"npc.roadpartybig","p":"armed","o":"crossbow","since":{"turn":12,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · entity+ npc.roadpartywoman roadwoman woman of the group, saw alaric first, di · scene.entered {"id":"npc.roadpartywoman","band":null} · fact.asserted {"fact":{"id":"f.npc_roadpartywoman.occupation.5b728b6f.t12","s":"npc.roadpartywoman","p":"occupation","o":"roadwoman","since":{"turn":12,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · …
**Corrections:** ["the roadman has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the roadwoman has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the the other two of the group, stouts and h did not attack Alaric in the last reply: only one hostile group was authorized (the engine's PULSE); no fight started. Whoever the story brought in is there, nothing more; a threat or a demand leaves his choice open."]
**Turn end:** {"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","atName":"Holdman's house, south of the cleft","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside) → loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside); d0 12:20 → d0 12:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Holdman[npc.holdman]","roadman[npc.roadpartybig]","roadwoman[npc.roadpartywoman]","the other two of the group, stouts and h*[mon.npcroadpartyothers_1]","the other two of the group, stouts and h*[mon.npcroadpartyothers_2]"]
**Player's next observation:** Quest panel says REACH Cleft Stile is done and offers settling for 35 gold, though the billhook itself wasn't recovered.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "A minute, aye. What's the road want of me?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Talk to the roadman before anything turns hostile

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The big one came up the track a pace or two, easy, the crossbow staying cradled like a loaf he'd grown used to carrying. The woman drifted wide to the left wall and the two others took the right, boots scraping on the stones, and then it was just him in front, near enough to smell woodsmoke on them — old fire, camp fire, three days unwashed off it.

"The road wants a bit of knowledge, friend. That's all this is." He nodded back the way Alaric had come, down the lane toward Holdman's. "We're looking for a man. Guild man, new — came up this way this morning, we hear. Young, dark clothes, that sort of thing." His eyes ran over Alaric once, slow, the dagger, the clothes. Not quite arriving anywhere. "Old roll, the boy said — a name on the Guild rolls from years back. Colm Wilbin. You know it?"

Alaric didn't move, and the man read that however he liked, and smiled with it.

"See, we're not the only ones after him. The Guild keeps a card on every soul that ever signed, or so they say, and a card's worth more than you'd think to certain people. So." He tipped his head back toward the cleft. "You're walking from the houses. Did you pass the Guild man on the lane, or is that Guild cloak-pocket business too?"

The woman at the wall spoke without looking at him. "He's got the look, Dags. Off the high pasture, and the shepherd's dog's been odd all week."

"Maybe." The big one — Dags, apparently — still hadn't raised the crossbow. He was working something out behind the squint, and let Alaric see him do it. "Or maybe he's just what he looks like. Someone walking a day for a woman's billhook, that's a hard man to come by."

Somewhere behind him, back down the lane, the saw started up again, and the sound carried thin and clear in the still air.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.roadpartybig","set":{"name":"Dags","known_name":null,"descriptors":["dags","roadman","biggest of three men and a woman barring"]}} · thread.set {"thread":{"id":"thread.t4.1","text":"the man asks after Colm Wilbin, the boy's father, once a registered Adventurer here, whose old plate they hope to find","kind":"request","status":"open","since":{"turn":4,"minute":55… · thread.set {"thread":{"id":"thread.t13.1","text":"The roadwoman says the shepherd's dog near the high pasture has been odd all week","kind":"rumor","status":"open","since":{"turn":13,"minute":740},"updated":{"turn":13,"minute":740}… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":740,"text":"Holdman's house, south of the cleft: {pc}: \"\"A minute, aye. What's the road want of me?\"\"","who":["pc"],"about":["npc.holdman","npc.roadpartybig","npc.roa… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8650,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","atName":"Holdman's house, south of the cleft","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside) → loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside); d0 12:20 → d0 12:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Holdman[npc.holdman]","Dags[npc.roadpartybig]","roadwoman[npc.roadpartywoman]","the other two of the group, stouts and h*[mon.npcroadpartyothers_1]","the other two of the group, stouts and h*[mon.npcroadpartyothers_2]"]
**Player's next observation:** Holdman's saw is audible again down the lane — Dags might hear it too and realize the 'Guild man' went back to the sawyer's house.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** "Not me for Colm Wilbin — never heard the name. I'm the only one walked up this lane today, come for Marla's billhook, and I'll be walking back the way I came."
*HUD:* {"steps":[{"step":"action:move:away","ok":true}],"looks":null,"problem":null}
*intent:* Answer honestly and back off, avoiding a fight with four armed roadfolk

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I'll be walking back the way I came"}]]
**Engine lines to narrator:** 1. MOVES — one step back from Dags (SHORT → MEDIUM), Roadwoman A (SHORT → MEDIUM), Roadmen A (SHORT → MEDIUM), Roadmen B (SHORT → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He stepped back — one measured pace, no more — and the lane widened around him by that much: four of them now a few good strides off, nobody in reach of anybody. The woman shifted her weight like she meant to close it and didn't. Dags raised a lazy hand, two fingers, and she held.

"Walk back the way you came, then," Dags said, and made no move to stop him. "Road's free. We're not highwaymen, whatever our boots say." A grin at that, brief and not much of one. "Though now I'm wondering what a Guild man does all the way down here, walking a day's walk for a hedge-woman's billhook, and not passing a word of Wilbin on the lane — if he walked it at all."

He turned his head enough to spit, unhurried, into the grass.

"Because there's a cleft up past that stile where every storm-tossed thing in the parish fetches up, and the two of us are bound to the same ground, near enough. So I'll say it plain: if you find aught up there that isn't a billhook — a plate, a paper, a card with a name on it — well. I'll pay better than the Guild does for it, and I'll not ask where it came from." He named a sum. Fifty gold. "That's the shape of it. Think on it while you dig."

The two with the hatchets looked at each other. The woman never took her eyes off him.

"Or don't," Dags said, and shrugged, and the crossbow stayed where it was. "Your afternoon. But mind — we'll be up that way ourselves, come on."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"npc.roadpartybig","band":"MEDIUM","cover":"none"} · scene.position {"id":"npc.roadpartywoman","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.npcroadpartyothers_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.npcroadpartyothers_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"npc.roadpartybig","band":"MEDIUM","cover":"none"} · scene.position {"id":"npc.roadpartywoman","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.npcroadpartyothers_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.npcroadpartyothers_2","band":"MEDIUM","cover":"none"} · thread.set {"thread":{"id":"thread.t14.1","text":"Dags offers to pay better than the Guild — he named fifty gold — for anything Alaric finds up past the stile at the cleft that isn't a billhook (a plate, a paper, a card with a name… · thread.set {"thread":{"id":"thread.t14.2","text":"Dags and his road party mean to go up past the stile to the cleft themselves before the day is out","kind":"threat","status":"open","since":{"turn":14,"minute":740},"updated":{"turn… · memory.recorded {"memory":{"id":"m.t14.m28.d7_7.1","turn":14,"minute":740,"text":"Dags lets {pc} pass freely and coolly offers coin for whatever he digs up at the cleft, no questions asked","who":["npc.roadpartybig"],"witnesses":["pc","… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":740,"text":"Holdman's house, south of the cleft: {pc}: \"\"Not me for Colm Wilbin — never heard …
**Turn end:** {"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","atName":"Holdman's house, south of the cleft","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside) → loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside); d0 12:20 → d0 12:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Holdman[npc.holdman]","Dags[npc.roadpartybig]","roadwoman[npc.roadpartywoman]","the other two of the group, stouts and h*[mon.npcroadpartyothers_1]","the other two of the group, stouts and h*[mon.npcroadpartyothers_2]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I give Dags a nod and walk on north past the stile, up to the cleft, and start searching the gully for Marla's billhook — and anything else the storm dropped.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Reach the cleft and search for the billhook before Dags arrives

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the cleft, north past the stile"},"quote":"walk on north past the stile, up to the cleft"},{"seq":2,"type":"activity","kind":"search","what":"the gully for Marla's billhook and anything else the storm dropped","minutes":null,"until":null,"quote":"start searching the gully for Marla's billhook — and anything else the storm dropped"}]]
**Engine lines to narrator:** 1. GOES — to the cleft, north past the stile, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the gully for Marla's billhook and anything else the storm dropped for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 94) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The stile took him over the wall and the hill went up ahead of him, sheep-cropped and quiet, the cleft showing as a dark seam between two shoulders of rock. He looked back once: the four of them had settled where he'd left them, sitting down on the wall in the grass now, unhurried, like men waiting out a rain. Dags raised a hand. Alaric gave him his nod and walked on.

The cleft earned its name. Two rock faces closed to a gap of twenty feet, and everything the storms had torn from the high ground lay wedged in it — the gully floor a windrow of broken brush, pale split branches, a flattened hurdle, wet leaves gone black and slick underfoot. A channel of old water ran down the middle, now just a trickle. The smell was of rot and crushed green sap.

He worked it. Down one side and up the other, kicking through the windrow, turning the flat branches with his boot, peering under the hurdle where anything heavy might have run beneath it. He knelt at the channel and looked along the gravel beds. The gully ran deep enough — a hundred paces of it before the rock faces pinched shut on a tumble of boulders — and he walked every step of that hundred with his eyes down.

Nothing. A good, hard look and nothing: no billhook, no plate, no paper, no card. Whatever the storm had carried down here in its water, the gully was not keeping it anymore — or not where he could reach it.

The wind moved in the gap behind him. When he straightened and turned, the woman stood at the stile, alone, leaning on the wall with her arms folded, watching him down the length of the gully. The others he couldn't see — they'd be around the low side of the hill, past the shepherd's hut, working their own way up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the gully for Marla's billhook and anything else the storm dropped","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":94,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alder…
**World events:** place+ loc.alderwatch.umland.cleft_gully_beyond_the_stile (site, parent loc.alderwatch.umland) · entity.updated {"id":"npc.holdman","set":{"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft"}} · entity.updated {"id":"npc.roadpartybig","set":{"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft"}} · entity.updated {"id":"npc.roadpartywoman","set":{"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft"}} · entity.updated {"id":"mon.npcroadpartyothers_1","set":{"left":{"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","minute":740,"turn":15,"leg":false}}} · entity.updated {"id":"mon.npcroadpartyothers_2","set":{"left":{"at":"loc.alderwatch.umland.holdmans_house_south_of_the_cleft","minute":740,"turn":15,"leg":false}}} · moved → loc.alderwatch.umland.cleft_gully_beyond_the_stile · time +15 (travel) · entity.updated {"id":"npc.roadpartywoman","set":{"away":{"where":null,"since":755}}} · entity.updated {"id":"npc.roadpartybig","set":{"away":{"where":null,"since":755}}} · REJECTED person.new:ambient  · REJECTED person.new:ambient  · time +30 (activity) · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":785,"text":"Cleft gully beyond the stile: {pc}: \"I give Dags a nod and walk on north past the stile, up to the cleft, and start searching the gully for Marla's billhook … · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons…
**Turn end:** {"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile","atName":"Cleft gully beyond the stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.holdmans_house_south_of_the_cleft (Holdman's house, south of the cleft < Alderwatch countryside) → loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside); d0 12:20 → d0 13:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Search vs PER 6 failed; billhook unrecovered, quest still open with a 35g settle option.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** "Dug the whole hundred paces of it — no billhook, no plate, no paper. Whatever the storm brought down, it's not keeping it where I can reach it."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Report the failed search honestly to the roadwoman

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The woman heard him out with her chin on her folded arms, and for a while she said nothing at all. Wind combed the grass on the hill's shoulder behind her.

"Dug the whole of it, did you." Not quite a question. She looked past him along the windrow, the flattened hurdle, the black leaves, the pinch of boulders at the far end, and her eyes stopped there and stayed a breath longer than the rest. "Storm-water doesn't lie, mind. It puts things down where it slows, and nowhere else. If it's not in this hundred paces, it never came down the hill at all." A small, flat shrug. "Which is worth knowing, whatever it's worth to you."

She unfolded an arm and pointed back down the lane, easy, the direction of Marla's fields and the stile. "Woman's tool, woman's ground, I'd say. Gates, fences, the ditch along the low field — that's where a billhook lives, if it ever left her hand in a storm."

Then she stopped, mid-thought or past it. Her head came up a little, and she sniffed.

Over the wind, faint, came a smell with no business there: a smell like struck flint and hot iron, clean and sharp, cutting through the rot and crushed sap of the gully. And at the far end, past the pinch of boulders where the rock faces closed, a light — a pale, sourceless gleam that touched the boulder tops for the space of two heartbeats and went out.

The woman had seen it too. She stood off the wall, arms uncrossed, and said nothing, watching him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.roadpartywoman2 roadwoman lean weathered woman resting against the · scene.entered {"id":"npc.roadpartywoman2","band":null} · fact.asserted {"fact":{"id":"f.npc_roadpartywoman2.occupation.49359fbf.t16","s":"npc.roadpartywoman2","p":"occupation","o":"roadwoman","since":{"turn":16,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · thread.set {"thread":{"id":"thread.t16.1","text":"The roadwoman's reading: the billhook, if lost in the storm, lies on Marla's own ground — gates, fences, the ditch along the low field — not in the cleft gully.","kind":"rumor","sta… · thread.set {"thread":{"id":"thread.t16.2","text":"A strange sign at the pinch of boulders at the far end of the gully: a smell of struck flint and hot iron, and a pale sourceless gleam on the boulder tops for two heartbeats, seen b… · knowledge.gained {"who":"npc.roadpartywoman2","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":785} · memory.recorded {"memory":{"id":"m.t16.seen.npc.roadpartywoman2","turn":16,"minute":785,"text":"first saw {pc} at Cleft gully beyond the stile","who":["npc.roadpartywoman2","pc"],"witnesses":["npc.roadpartywoman2"],"seen":["npc.roadpart… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":785,"text":"Cleft gully beyond the stile: {pc}: \"\"Dug the whole hundred paces of it — no billhook, no plate, no paper. Whatever the storm brought down, it's not keeping… · pulse.outcome {"v":2,"turn":16,"rolled…
**Turn end:** {"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile","atName":"Cleft gully beyond the stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside) → loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside); d0 13:05 → d0 13:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["roadwoman[npc.roadpartywoman2]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** "That light wasn't weather. Stay at the wall if you like." I pick my way up the windrow toward the pinch of boulders where the gleam showed.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the strange sign at the boulder pinch

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the pinch of boulders where the gleam showed"},"mark":"thread.t16.2","quote":"I pick my way up the windrow toward the pinch of boulders where the gleam showed"}]]
**Engine lines to narrator:** 1. MOVES — to the pinch of boulders where the gleam showed, within Cleft gully beyond the stile: he stays at Cleft gully beyond the stile; no other place is reached by this step.

**Narrator:** "It's not my wall," she said behind him, and made no move to follow — her voice, when it came again, was already thinner with distance. "Mind what you warm your hands on."

The windrow gave poor footing. He went up it on the flats of his feet, testing each branch before he trusted it, the split wood shifting and knocking under him, the black leaves sliding. Halfway along he swung wide of the water channel where the gravel looked deepest, and the gully narrowed around him step by step until the two rock faces stood close enough on either side that he could have touched both with outstretched hands.

The pinch of boulders closed the end like a wall. Great rounded blocks, furred grey with lichen, tumbled into the gap and wedged against each other — not a fall, this, the weathering was too old — and the water channel ran under them and away, swallowed somewhere at their roots. He could hear it, a small sound like someone washing dishes in another room.

The smell grew as he came near. Struck flint and hot iron, and under it now something scorched, a burnt ends-of-the-brushwood smell. It came from the boulders themselves. At their base, in the deep shadow between two of the blocks, a patch of the lichen lay brown and dead in a rough ring a man's length across, and the rock inside the ring was pale, the lichen burned off it clean, and faintly — only faintly — warm when he held his palm near it. A bare hand's span of air above it made his skin prickle, the way air does an instant before lightning.

Where the channel ran under the blocks, water dripped down the pale stone and came off the bottom in a thin hiss, as fine steam.

Nothing moved. The gully behind him was quiet, just the wind and the water, and the roadwoman a hundred paces off at the wall, watching or not.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"npc.roadpartywoman2","band":"LONG","cover":"none"} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.2","text":"At the pinch of boulders: a rough ring a man's length across of dead brown lichen, pale burned rock at its centre, faintly warm to the hand, air above it prickling like before light… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":785,"text":"Cleft gully beyond the stile: {pc}: \"\"That light wasn't weather. Stay at the wall if you like.\" I pick my way up the windrow toward the pinch of boulders w… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3462,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile","atName":"Cleft gully beyond the stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside) → loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside); d0 13:05 → d0 13:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["roadwoman[npc.roadpartywoman2]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** I circle the dead lichen ring and the wedge between the two blocks, looking for any gap or crevice where the burned patch might lead under — without stepping onto the pale stone.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the burned ring at the boulder pinch

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the dead lichen ring and the wedge between the two blocks for a gap or crevice where the burned patch might lead under","minutes":null,"until":null,"quote":"I circle the dead lichen ring and the wedge between the two blocks, looking for any gap or crevice where the burned patch might lead under"}]]
**Engine lines to narrator:** 1. SEARCHES the dead lichen ring and the wedge between the two blocks for a gap or crevice where the burned patch might lead under for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 4) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** He went around the ring with his boots on the grey lichen, giving the pale stone its width. The dead patch wasn't quite circular — it stretched toward the blocks, longest on the side where the two great stones wedged together, as if whatever had burned had done most of its dying there.

He found the gap on the far side, low down, where one boulder rode up on another's shoulder. A crevice ran under, a hand's width wide at the mouth, narrowing back into black — and the rock at its edges was burned smooth, not rough, the lichen gone from it in a band, the stone gone from grey to a chalky white. The heat came out of it steadily, not a blast, just a constant dull warmth like an oven a day after baking, and the flint-and-iron smell strongest right there.

He got down flat and looked in. The light of the gully mouth reached a body's length under the blocks and died; but in that body's length he could see the channel bed, the water running, and the water steaming as it crossed something — a shape lying in the crevice's throat where the drip fell on it. Dark, straightish, with a curve at one end. A hooked blade, blackened all over, the wooden haft gone to char, wedged half-under the lower boulder with the water frothing off it in little white breaths.

The billhook. It hadn't gone anywhere at all — it had come down the channel, run up against the blocks, and the burn had happened over it or on it, and there it lay.

It didn't move. The steam came off it in regular little plumes, and the rock around the crevice mouth pricked the air above his forearm when he leaned close. To reach it he would have to put his hand into that crevice, past the warm stone, or fish for it with something from outside — his dagger, a branch, anything longer than his reach — and the boulder pinning it would have to give it up first.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dead lichen ring and the wedge between the two blocks for a gap or crevice w","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":4,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at"… · object.created {"object":{"id":"obj.t36.marlas_billhook","name":"Marla's billhook","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.cleft_gully_beyond_the_stile"},"marks":[],"for_quest… · quest.progressed {"id":"quest.the_hedgers_billhook_at_the_cleft_stile","objective":"RECOVER Marla's billhook (search: Cleft Stile)","status":"open"}
**World events:** thread.set {"thread":{"id":"thread.t16.2","text":"At the pinch of boulders: a rough ring a man's length across of dead brown lichen, pale burned rock at its centre, faintly warm to the hand, air above it prickling like before light… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":805,"text":"Cleft gully beyond the stile: {pc}: \"I circle the dead lichen ring and the wedge between the two blocks, looking for any gap or crevice where the burned patc… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":2,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5348,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile","atName":"Cleft gully beyond the stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside) → loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside); d0 13:05 → d0 13:25; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["roadwoman[npc.roadpartywoman2]"]
**Player's next observation:** Billhook found wedged in the crevice, heated by whatever burned there — also worth remembering: Dags pays 50g for any non-billhook find past the stile.

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** I reach in with a dead branch from the windrow, lever the billhook loose from under the boulder without touching the hot rock, and pull it clear by the charred haft — taking it only once it's out of the burned patch.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Recover Marla's billhook from the hot crevice without touching the burned stone directly

**Plan:** [[{"seq":1,"type":"attempt","feature":"feat.2","aim":"pass","approach":"lever the billhook loose from under the boulder with a dead branch, without touching the hot rock","stat":null,"tool":null,"possible":null,"quote":"I reach in with a dead branch from the windrow, lever the billhook loose from under the boulder without touching the hot rock"},{"seq":2,"type":"take","object":"obj.t36.marlas_billhook","qty":1,"needs":1,"quote":"pull it clear by the charred haft — taking it only once it's out of the burned patch"}]]
**Engine lines to narrator:** 1. FAILS — boulder pinning the billhook (feat.2), "lever the billhook loose from under the boulder with a dead branch, without touching the hot rock": STR 5 vs moderate 6: 45.45% (d100 58) → FAILURE. This method fails; he does not get past it in this reply; no harm. It stays as it was; another way, a tool or more care may work another time. Tell exactly this. / 2. NOT DONE — "pull it clear by the charred haft — taking it only once it's out of the burned p": it was to follow step 1, which failed; it does not happen in this reply (someone else's help does not do it for him).

**Narrator:** The branch was dead ash, man-thick at the butt, and he worked its end into the crevice under the lower boulder where it rode on the billhook's curve. He got his shoulder under it, checked that no part of his arm crossed the pale stone, and leaned.

The wood bit. The rock did not.

He leaned harder, boots skidding on the lichen, and the boulder gave him a grinding shiver — a quarter inch, no more — and settled back with a sound like a door slamming somewhere under the hill. The channel's water backed up against it for a heartbeat, bulged, and pushed through again. Steam puffed off the billhook in a fatter plume, then resumed its little regular breathing.

He tried a second time, angling the branch to pry along the grain of the wedge instead of against it. The ash creaked, the bark split along its length, and this time the boulder moved not at all. It had sat in that gap through centuries of frost and flood, and whatever weight rode above it had made up its mind. Something down in the crevice — the billhook itself, or the rock under it — shifted with a dull clink and was still.

The branch came out scarred at the tip, its end flattened white where it had taken the load.

He had not touched the hot stone. His hands smelled of burned sap and struck flint all the same, the smell hanging in the crevice's out-breath, and the warmth of the rock reached his forearm where he crouched at its edge. The billhook lay where it had lain, black blade under grey boulder, steaming.

A hundred paces off, the roadwoman's voice carried flat along the gully.

"Rocks that size want a lever longer than your arm, lad. Or two hands, or a rope, or a mule." A pause, the water washing under the blocks. "You'll break your branch before you break that hill."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Past boulder pinning the billhook","stat":"STR","actor":5,"opposition":6,"chance":45.45,"roll":58,"success":false,"claimed":false,"by":"engine","seq":1,"feature":"feat.2","aim":"pass","difficulty":"moderate"}
**World events:** fact.asserted {"fact":{"id":"f.t19.m38.d1.1","s":"npc.roadpartywoman2","p":"observes","o":"rocks that size want a longer lever, two hands, a rope or a mule","since":{"turn":19,"minute":805},"until":null,"visibility":"public","importan… · fact.asserted {"fact":{"id":"f.t19.m38.d3_2.1","s":"npc.roadpartywoman2","p":"location","o":"a hundred paces off along the gully, calling advice to Alaric","since":{"turn":19,"minute":805},"until":null,"visibility":"public","importanc… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":815,"text":"Cleft gully beyond the stile: {pc}: \"I reach in with a dead branch from the windrow, lever the billhook loose from under the boulder without touching the hot… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8810,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile","atName":"Cleft gully beyond the stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside) → loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside); d0 13:25 → d0 13:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["roadwoman[npc.roadpartywoman2]"]
**Player's next observation:** Take refused again ('needs step 1'); boulder won't shift with a branch. The ✎ Take on the ground has no usable HUD key.

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** The hill's keeping it, then. I climb back down to the roadwoman: "Billhook's under a boulder in the cleft — pinned fast. If the settle stands, I'll take the thirty-five gold for reaching it."
*HUD:* {"steps":[],"looks":[{"hud":["take"],"steps":[{"step":"take","ok":false,"problem":"no such control on the screen"}],"note":"\"take\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Take the 35g settle option for the billhook

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He came down the windrow more carefully than he'd gone up, taking the shift of the branches as it came, and walked the hundred paces along the channel bed to where she sat propped against the gully wall with her chin on her folded arms.

She heard him out without lifting her head. "The Guild pays that, not me," she said. "And a Guild desk will want the tool in your hand, not under a hill." She unwound one arm and scratched her jaw. "Thirty-five for reaching it. That's their arithmetic, is it?"

She looked past him then, up the gully toward the pinch of boulders, and her eyes narrowed — not at the rocks, but at the thin grey thread of steam rising off them in the still air.

"What's that smoke?" she said. "You poking a fire under there?"

She was up on one elbow now, the stiffness gone out of her, looking at the plume the way a woman looks at weather that's changed its mind. "Storm light came down that cleft yesterday, before the rain shut it. We heard the crack of it from the road — Colm swore it was the thunder and I swore it wasn't." She got her feet under her and stood, slow, one hand flat on the wall. "That ring up there. The dead patch. It wasn't brown when I came past this morning."

She picked up the short iron-shod stick she'd leaned beside her.

"If whatever struck it is still under those blocks with the tool," she said, "you've been crouching on top of it with a stick in your hand. Thirty-five gold's not the coin I'd count."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t20.m40.d1.1","s":"npc.roadpartywoman2","p":"told","o":"storm light struck the cleft yesterday before the rain; they heard the crack from the road","since":{"turn":20,"minute":815},"until":null,"visibili… · fact.asserted {"fact":{"id":"f.t20.m40.d2_2.1","s":"npc.roadpartywoman2","p":"observed","o":"a thin grey thread of steam rising off the wedged boulders in the gully","since":{"turn":20,"minute":815},"until":null,"visibility":"public",… · fact.asserted {"fact":{"id":"f.t20.m40.d3_3.1","s":"npc.roadpartywoman2","p":"told","o":"the dead patch in the ring up the gully was not brown when she came past this morning","since":{"turn":20,"minute":815},"until":null,"visibility"… · fact.asserted {"fact":{"id":"f.t20.m40.d4_4.1","s":"npc.roadpartywoman2","p":"told","o":"the Guild pays the thirty-five gold, and will want the tool in hand, not under a hill","since":{"turn":20,"minute":815},"until":null,"visibility"… · thread.set {"thread":{"id":"thread.t20.1","text":"Whatever struck the cleft yesterday may still lie under the boulders with the billhook — steam and a fresh dead patch mark the spot","kind":"sign","status":"open","since":{"turn":20… · fact.asserted {"fact":{"id":"f.npc_roadpartywoman2.armed.d2e6fb35.t20","s":"npc.roadpartywoman2","p":"armed","o":"short iron-shod stick","since":{"turn":20,"minute":815},"until":null,"visibility":"public","importance":0.5,"hard":false… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"…
**Turn end:** {"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile","atName":"Cleft gully beyond the stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside) → loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside); d0 13:35 → d0 13:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["roadwoman[npc.roadpartywoman2]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** "Wasn't poking anything — the dead patch is cold at the edges, like an oven a day after baking. Which way did the light come down when it struck? And that smoke's just steam off wet rock — the water runs over something hot in that crevice."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Question the roadwoman about the light and the burned crevice, stay wary of whatever lies under the boulders

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She took that in with a tilt of her head, the iron-shod stick resting against her shoulder.

"Steam off wet rock." She said it flat, not arguing. "Then it's wet rock and I'm a wool merchant." But her weight came off her back foot, some of the alarm gone out of her shoulders.

She pointed with the stick, up past the gully's lip. "The light came down the open face — out of the northwest, more or less straight over that saddle there. A streak, blue-white, and the crack right behind it. If it had struck the blocks themselves it would have split them; those two are older than Colm and tighter than a church wall. It came down the slope and ran the channel like water runs it." She shrugged. "Or that's my telling of it. Storm watchers say lightning goes wherever it's wanted."

She rubbed the stick's end along the crease of her palm, thinking.

"Cold at the edges, hot in the middle, and the wet cooking where it drips." She looked back up the gully, at the thread of steam. "A smith would say something's in there that holds heat a long time. Metal does that. Rock doesn't, not past a day."

She glanced at him sidelong, and her voice dropped back to its level road-worn tone.

"You asked which way it came. I've answered. Now here's what I'd want answered in your place — was anything else up that slope when it struck? A beast in the brush, a bird, anything, or did it strike bare hill?" She spat thoughtfully into the channel. "Because whatever it wanted, if it wanted anything, it came down that channel like the water does. And the water runs under your boulder, past your tool, and out the low end — where I've been sitting all morning."

Down along the gully, where the channelbed ran out past the two of them, the stones were only wet, and ordinary grey, and cool to any hand that might have touched them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":820,"text":"Cleft gully beyond the stile: {pc}: \"\"Wasn't poking anything — the dead patch is cold at the edges, like an oven a day after baking. Which way did the light… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1829,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile","atName":"Cleft gully beyond the stile","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside) → loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside); d0 13:40 → d0 13:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["roadwoman[npc.roadpartywoman2]"]
**Player's next observation:** The cleft billhook is unrecoverable without a longer lever; rumor points to Marla's ditch along the low field.

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** "Nothing else on the slope when I came up — just the burn. Show me Marla's low field and that ditch, then: if the real tool's there, the hill can keep its hot toy."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Follow the roadwoman's rumor to search Marla's ground for the true billhook

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Marla's low field and the ditch"},"relation":"reach","mark":null,"after":null,"guide":"npc.roadpartywoman2","alone":false,"unlisted":{"kind":"place","name":"Marla's low field and that ditch","here":true},"quote":"Show me Marla's low field and that ditch, then"}]]
**Engine lines to narrator:** 1. GOES — to Marla's low field and the ditch, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the roadwoman leading him: if the roadwoman does not go with him in this reply, he stays at Cleft gully beyond the stile.

**Narrator:** She snorted at "hot toy," but she took her stick off her shoulder and came.

"This way, then, and mind the mud." She led him out the low end of the gully, where the channelbed spilled onto a trodden margin, and up onto the lane between hedgerows. She walked like someone who had walked roads since her feet were small — flat, unhurried, head up. "It's Marla's ground first, then the field. If the tool's in her ditch, she'll want it back before the Guild hears of it, and that's her right. Remember that when you're turning over her drainage with a Guild slip in your pocket."

The lane dropped through a beech wood, crossed a stone culvert where water chuckled, and came out on a long shallow field, yellow-green, edged downhill by a ditch the width of a cart. Beyond it stood a low thatched house with a wattle yard and a gate hanging slightly askew; a goat watched them from atop a stump.

"There," the roadwoman said, and pointed along the ditch with her stick. "Her low field runs east from here, drained by that cut. It rained hard all yesterday afternoon, and a storm does two things to a ditch — fills it and moves whatever's loose in it. A billhook with a wooden haft floats, mind. It could be twenty rods down or snagged on the first bramble."

She stopped where the lane met the field's near corner and did not go farther, planting the stick butt-down in the turf like a stake.

"I'll wait here. Colm's watching the cart." She looked at him over it, level. "You want to search her ditch, that's your look-out. I'd knock at that gate first and tell Marla what you're about, but I'm not the one carrying a Guild plate."

The ditch ran along the field's foot, brown water moving slow under reed and stuck leaves, long enough to hide anything.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.marlas_low_field (site, parent loc.alderwatch.umland) · entity.updated {"id":"npc.roadpartywoman2","set":{"at":"loc.alderwatch.umland.cleft_gully_beyond_the_stile"}} · moved → loc.alderwatch.umland.marlas_low_field · time +15 (travel) · place+ loc.alderwatch.umland.marlas_thatched_house (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.marlas_thatched_house","set":{},"report":{"by":null,"how":"seen","where":null,"turn":22,"minute":835}} · scene.entered {"id":"npc.roadpartywoman2","band":null} · entity.updated {"id":"npc.roadpartywoman2","set":{"at":"loc.alderwatch.umland.marlas_low_field"}} · entity+ npc.colm Colm · fact.asserted {"fact":{"id":"f.npc_colm.occupation.56bfcfe0.t22","s":"npc.colm","p":"occupation","o":"boy","since":{"turn":22,"minute":835},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration",… · memory.recorded {"memory":{"id":"m.t22.m44.ep","turn":22,"minute":835,"text":"Marla's low field: {pc}: \"\"Nothing else on the slope when I came up — just the burn. Show me Marla's low field and that ditch, then: if the real tool's ther… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":2,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9187,"repaired":false,…
**Turn end:** {"at":"loc.alderwatch.umland.marlas_low_field","atName":"Marla's low field","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.cleft_gully_beyond_the_stile (Cleft gully beyond the stile < Alderwatch countryside) → loc.alderwatch.umland.marlas_low_field (Marla's low field < Alderwatch countryside); d0 13:40 → d0 13:55; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["roadwoman[npc.roadpartywoman2]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** I walk to Marla's gate and knock: "Good day — I'm Alaric, out of the Guild. Roadwoman says your billhook may have washed into your ditch in the storm. I've a Guild slip on it; I'd rather turn it up for you than for them."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask Marla's leave before searching her ditch for the billhook

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.marlas_thatched_house","quote":"I walk to Marla's gate and knock"}]]
**Engine lines to narrator:** 1. GOES — to Marla's thatched house: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The lane brought him down along the field's foot, past the ditch and its slow brown water, to the yard gate with its hanging hinge. The goat watched him come the whole way without blinking. The yard was swept clean of mud but not of feathers — a scatter of white down by the step, a plucked hen's worth — and smoke leaned from the roof's one chimney.

His knock brought a scraping inside, then the door opened on a broad woman in an apron dusted with flour, forty-odd, forearms red to the elbow. She had a knife in one hand, held loose and low, more habit than threat. Her eyes went from his face to the Guild plate in his palm and stayed there.

"Alaric, out of the Guild." She said the name back to him like she was testing the weight of it. Behind her the house smelled of bread and onion. "Marla. And you're telling me my own billhook's been floating down my ditch while I've been kneading."

She looked past him toward the field, the ditch, the wet line of it.

"Hob said it went over the stile. I said Hob wouldn't know his own arse from a hedge. Well." She wiped the knife on her apron and stuck it through the sash at her hip. "If it's in my ditch it's nearer my ditch than the Guild's desk, that's certain. Row of brambles at the east end catches everything — my gate latch, two buckets, last year's boot."

She came out onto the step, squinting down the field.

"You can look. Mind you —" she stopped herself, and looked at him properly, "— you said you'd rather turn it up for me than for them. That's a fine thing to say. But that slip's a Guild slip, and a Guild slip pays the finder. So what is it you're after, exactly — my tool, or your gold, or both?" She folded her arms, flour and all, and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.marlas_thatched_house · place.updated {"id":"loc.alderwatch.umland.marlas_thatched_house","set":{"known":"visited","visited":{"turn":23,"minute":835}}} · time +15 (travel) · entity+ npc.marla Marla · scene.entered {"id":"npc.marla","band":null} · fact.asserted {"fact":{"id":"f.npc_marla.occupation.d4a8c5a0.t23","s":"npc.marla","p":"occupation","o":"farmer","since":{"turn":23,"minute":850},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · REJECTED learn:world_rule  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.1","text":"Marla confirms the reading: her billhook, if it went over the stile, would lie in her own ditch — the bramble row at the east end catches everything.","kind":"rumor","status":"open"… · entity+ mon.npcmarlagoat a goat by the yard gate, watching him co npc.marla… · scene.entered {"id":"mon.npcmarlagoat","band":null} · entity.updated {"id":"mon.npcmarlagoat","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npcmarlagoat","set":{"threat":false}} · entity.updated {"id":"mon.npcmarlagoat","set":{"profile":{"model":"creature","anchor":"deer","body_plan":"Deer / elk / light hoofed","level":1,"rank":"F","type":"normal","max_hp":27,"atk":7,"def":0,"mdef":0,"init":14,"attack":{"name":"… · knowledge.gained {"who":"npc.marla","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":23,"minute":850} · memory.reco…
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.umland.marlas_thatched_house","atName":"Marla's thatched house","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.marlas_low_field (Marla's low field < Alderwatch countryside) → loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside); d0 13:55 → d0 14:10; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marla[npc.marla]","a goat by the yard gate, watching him co*[mon.npcmarlagoat]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** "Both, and I'll say so straight: the tool comes out of the ditch for you, the Guild's coin for me, and anything else that isn't Marla's I turn in honest. Shall I start at the east brambles?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Answer Marla honestly and get her leave to search the ditch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Marla unfolded one arm and used the free hand to point at him, flour and all.

"Straight, then. I'll give you that much." She looked at him a moment longer, then jerked her chin toward the field. "Aye, start at the brambles. Anything that ditch takes, it gives up at that row — it's the low corner and the water slows there. You'll know my things by use. The latch is iron with a worn thumb-piece. The buckets have mended staves. The boot is last year's and deserves where it lies."

She came off the step and pulled the door to behind her, and the goat quit its stump and trotted ahead down the yard as though the errand were its own. She walked with them along the field's foot, apron and knife and all, and stopped a few rods short of the bramble row, where the ditch turned and the reeds thickened.

"There, and there." She pointed with a floury finger at the snagged line of brambles, brown water pushing leaf-drift against their lower stems. "And mind the eel hole under the near bank. It bites at ankles, or did when I was a girl."

She planted herself on the dry margin, arms folded again, and watched the water go by.

"Go on, then. I'll see what you turn up, honest or otherwise — and I'll know my own from what isn't, same as you promised."

The goat stood at the ditch edge and stared into the reeds, unblinking. The brown water moved slow under the brambles, and anything in it was hidden past guessing from the bank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED feature:schema  · REJECTED memory:engine_owned_memory  · thread.set {"thread":{"id":"thread.t24.1","text":"Marla agrees to the split: the billhook comes out of the ditch for her, the Guild's coin goes to Alaric, and anything that isn't hers he may keep, turned in honest — she will know h… · fact.asserted {"fact":{"id":"f.t24.m48.d6_2.1","s":"npc.marla","p":"agenda","o":"sees the search through from the dry margin and sorts her own from what isn't","since":{"turn":24,"minute":850},"until":null,"visibility":"public","impor… · memory.recorded {"memory":{"id":"m.t24.m48.ep","turn":24,"minute":850,"text":"Marla's thatched house: {pc}: \"\"Both, and I'll say so straight: the tool comes out of the ditch for you, the Guild's coin for me, and anything else that isn… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8388,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.marlas_thatched_house","atName":"Marla's thatched house","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside) → loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside); d0 14:10 → d0 14:10; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marla[npc.marla]","a goat by the yard gate, watching him co*[mon.npcmarlagoat]"]
**Player's next observation:** "

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** I work the bramble row from the downstream end, careful of the eel hole under the near bank, fishing along the lower stems and leaf-drift with a branch for whatever's snagged there.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search Marla's ditch at the bramble row for the billhook

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the bramble row and leaf-drift in the ditch for whatever's snagged, from the downstream end","minutes":null,"until":null,"quote":"I work the bramble row from the downstream end, careful of the eel hole under the near bank, fishing along the lower stems and leaf-drift with a branch for whatever's snagged there."}]]
**Engine lines to narrator:** 1. SEARCHES the bramble row and leaf-drift in the ditch for whatever's snagged, from the downstream end for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 31) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The eel hole lived up to its name: somewhere under the near bank something brushed his ankle once, cold and muscle, and did not bite. He worked from the downstream end, a forked branch under the lower stems, dragging the leaf-drift out in gouts of brown.

The first catches were Marla's. A latch, iron, thumb-piece worn smooth — he held it up and she called "Mine" from the margin without moving her feet. Two staves of a bucket came next, each with a mended splice, and then a boot, rotted through at the heel, which she waved back at the ditch with distaste. "Where it deserves."

The third snag fought him. Something heavy, sideways in the current, wedged under a bramble root that had grown into the water. He braced on the bank, worked the branch under the haft, leaned his weight on it, and it came free with a suck of mud — a billhook, its wooden handle swollen grey and slick, the blade pitted but sound, a clean grain of old use worn into the grip.

"Ha." Marla came down off the margin at last, three steps, and put out her hands. "That's it. That's my hook. Hob's ugly after all, but the hook never wronged anyone." She turned the blade in the wet light, ran her thumb along the worn haft the way you'd know a walking stick, and looked up at him.

"Well then. Out of the ditch, like I said, and honest like you said." She kept the billhook, but jerked her head back up the field. "Come up to the house and dry your arms, at least. Bread's hot and the buttermilk's cold, and I'd hear from a man what's Guild-plated how it is you came to be digging in my ditch for a tool I buried half the story of."

She started up the field with the hook over her shoulder, and the goat fell in behind her.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the bramble row and leaf-drift in the ditch for whatever's snagged, from the dow","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":31,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at… · object.created {"object":{"id":"obj.t50.marlas_billhook","name":"Marla's billhook","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.marla"},"marks":[],"for_quests":["quest.the_hedgers_billhook_at_the… · quest.progressed {"id":"quest.the_hedgers_billhook_at_the_cleft_stile","objective":"RECOVER Marla's billhook (search: Cleft Stile)","status":"done"}
**World events:** fact.asserted {"fact":{"id":"f.t25.m50.d5.1","s":"npc.marla","p":"keeps","o":"her billhook, identified it as hers at the ditch","since":{"turn":25,"minute":850},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · fact.asserted {"fact":{"id":"f.t25.m50.d6_2.1","s":"npc.marla","p":"invites","o":"Alaric up to the house for hot bread and buttermilk","since":{"turn":25,"minute":850},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · thread.set {"thread":{"id":"thread.t24.1","text":"Marla agrees to the split: the billhook comes out of the ditch for her, the Guild's coin goes to Alaric, and anything that isn't hers he may keep, turned in honest — she will know h… · thread.set {"thread":{"id":"thread.t16.1","text":"Marla confirms the reading: her billhook, if it went over the stile, would lie in her own ditch — the bramble row at the east end catches everything.","kind":"rumor","status":"resol… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t25.m50.d9_5.1","turn":25,"minute":850,"text":"Marla identified her billhook pulled from the ditch and asked him up to the house to explain how a Guild-plated man came to dig in her ditch","who":["npc.… · time +40 (activity) · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t25.m50.ep","turn":25,"minute":890,"text":"Marla's thatched house: {pc}: \"I work the bramble row from the downstream end, careful of the eel hole under the near bank, fishing alon…
**Corrections:** ["\"The Hedger's Billhook at the Cleft Stile\" is NOT READY for turn-in yet: Marla's billhook has not been found. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.alderwatch.umland.marlas_thatched_house","atName":"Marla's thatched house","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside) → loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside); d0 14:10 → d0 14:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marla[npc.marla]","a goat by the yard gate, watching him co*[mon.npcmarlagoat]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I follow Marla up to the house for the bread and buttermilk she offered. "The Guild slip's for whoever turns the hook up — it can still come to you. Meanwhile I'll hear the half of the story you didn't bury."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept Marla's hospitality and hear her story

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.marlas_thatched_house","guide":"npc.marla","quote":"I follow Marla up to the house for the bread and buttermilk she offered"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at Marla's thatched house.

**Narrator:** The kitchen was low-raftered and warm, brick floor scoured pale in the middle, a bench worn glossy by decades of the same broad backside. She set the billhook by the door like a guest of honor, stabbed a loaf with the sash knife, and poured buttermilk from a stoneware jug into two clay mugs.

"There's bread to hold it and bread to follow. Sit."

The goat put its head in at the doorway, was told "out," and withdrew.

She took her own mug and studied him over the rim.

"The half I didn't bury, then." She tore the loaf with a crackle of crust. "The hook was my husband's. Took it over the stile the day he went with the militia levy, to cut brush for the watch fires — sentimental, I suppose, though he'd have said practical. Word came back that winter. The hook stayed with his brother's lot at the cleft, and his brother's lot being Holdman's people, it sat under a hill or half fell in a gully, and there it's been these two years while the story grew teeth."

She spread butter thick as mortar on his heel of bread.

"Hob down the lane swears he saw it wash over in the storm. Maybe it did, maybe it was further along and the flood carried it. Doesn't matter. It's mine, it came out of my ditch, and it came out honest." She pointed the knife at him, butter and all. "You take your Guild coin. I keep the hook. If the Guild wants its proof, tell them it's on the wall of Marla's kitchen where a hooked tool belongs."

She ate, and watched him eat, and after a while said, quieter, "Two years is a long time for a tool to sit under a hill, though. Whoever passed the cleft yesterday and left it in the water — they'd have had to dig where the water wasn't. That's a thing to know, in your trade."

The fire ticked. Outside, the goat complained about the closed door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t26.m52.d2.1","s":"npc.marla","p":"agenda","o":"keep the billhook on her kitchen wall; let Alaric take the Guild coin","since":{"turn":26,"minute":890},"until":null,"visibility":"public","importance":0.5… · thread.set {"thread":{"id":"thread.t26.1","text":"Marla means to keep her husband's billhook and have the Guild settle for the partial tier, leaving the coin to Alaric; not yet agreed","kind":"request","status":"open","since":{"tur… · thread.set {"thread":{"id":"thread.t26.2","text":"Hob down the lane swears he saw the billhook wash over in the storm; Marla thinks it may have been further along and carried by the flood","kind":"rumor","status":"open","since":{"t… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t26.m52.ep","turn":26,"minute":890,"text":"Marla's thatched house: {pc}: \"I follow Marla up to the house for the bread and buttermilk she offered. \"The Guild slip's for whoever turns the hook up — it… · pulse.outcome {"v":2,"turn":26,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11074,"repaired":false,"deltas":6,"rejected":2}
**Corrections:** ["\"The Hedger's Billhook at the Cleft Stile\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.alderwatch.umland.marlas_thatched_house","atName":"Marla's thatched house","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside) → loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside); d0 14:50 → d0 14:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marla[npc.marla]","a goat by the yard gate, watching him co*[mon.npcmarlagoat]"]
**Player's next observation:** The billhook is recovered and Marla keeps it; engine marked only partial tier for the quest.

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** I finish the bread and thank her. "I'll tell the Guild the hook's on Marla's wall where it belongs and let them settle the slip honest. One thing before I go — who passed the cleft yesterday, that you know of? A lad asking after Colm Wilbin came round my way."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hear what Marla knows about the cleft visitors and Colm Wilbin

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Marla stopped mid-reach for the jug.

"Colm Wilbin?" She said it like a name she was trying on. "That'll be the widow Wilbin's grandson, up Fenrow way. Nice lad, though he's got a habit of standing where carts go." She set the jug down with a clack. "But nobody came asking after him here. What came past the cleft yesterday was Holdman's crew — the sawyer's, south side. His big man, Dags, the one with the shoulders. Two of them, and Dags dug about in the gully half the afternoon before the storm ran them off. If aught was under that hill, it was under it while he was standing on it."

She tore another heel of bread, then stopped, crust halfway to her mouth.

"And now a lad comes round your way asking after Colm Wilbin." Her eyes went narrow, more flour-dusted thought than suspicion. "That's a queer jump, mind. Colm's got no business with my hook, nor it with him. Unless the lad asked other folk the same, and other folk sent him on. Who was he? Guild-plated like you, or just a lad?"

The fire ticked. She pointed the butter knife at him again, but it was almost an afterthought.

"Because if somebody's walking the lane with Colm Wilbin's name in their mouth and my husband's hook in the story, I'd like to know what for — before you go telling the Guild aught on my wall."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t27.m54.d1.1","s":"npc.colm","p":"family","o":"widow Wilbin's grandson, up Fenrow way","since":{"turn":27,"minute":890},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · fact.asserted {"fact":{"id":"f.t27.m54.d2_2.1","s":"npc.roadpartybig","p":"dug_the_cleft_gully","o":"yesterday, half the afternoon, before the storm ran them off","since":{"turn":27,"minute":890},"until":null,"visibility":"public","im… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t20.1","text":"Whatever lay under the cleft gully, Dags and one of Holdman's crew dug about there half the afternoon before the storm drove them off","kind":"sign","status":"open","since":{"turn":… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t26.2","text":"Marla confirms nobody came asking after Colm Wilbin at her house and wants to know who the lad was before Alaric tells the Guild aught on her wall","kind":"rumor","status":"open","s… · time +3 (narration) · memory.recorded {"memory":{"id":"m.t27.m54.ep","turn":27,"minute":893,"text":"Marla's thatched house: {pc}: \"I finish the bread and thank her. \"I'll tell the Guild the hook's on Marla's wall where it belongs and let them settle the sl… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fig…
**Turn end:** {"at":"loc.alderwatch.umland.marlas_thatched_house","atName":"Marla's thatched house","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside) → loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside); d0 14:50 → d0 14:53; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Marla[npc.marla]","a goat by the yard gate, watching him co*[mon.npcmarlagoat]"]
**Player's next observation:** Marla confirmed nobody asked her about Colm Wilbin; Dags's fifty-gold offer stands recorded as a lead.

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** "Guild-plated he wasn't — he found me on the road south of the cleft, said he was looking for his father Colm Wilbin's old adventurer plate, and offered fifty gold for anything I dug up past the stile that wasn't a billhook. That was the man himself, big shoulders, called Dags — Holdman's crew, you say. Nothing named Marla in it, I'll swear to that. Now I'll walk to the Guild hall and settle the slip, telling them plain the hook's on your wall."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Answer Marla honestly about Dags and head for the Guild to settle the partial tier

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"Now I'll walk to the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.the_hedgers_billhook_at_the_cleft_stile","partial":true,"needs":1,"quote":"settle the slip, telling them plain the hook's on your wall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "The Hedger's Billhook at the Cleft Stile": the Guild settles its partial tier "The Cleft Stile reached, though the billhook could not be recovered" (his explicit choice) and pays 35 gold, the amount fixed on its notice; the contract ends here as partially fulfilled: no full payout, no item, no promotion credit. Wallet 65 gold. The slip shows the partial tier reached; nothing is handed over.

**Narrator:** Marla wrapped the last heel of bread in a cloth without being asked and pushed it into his hand at the door. "For the road. And mind what I said — a lad with a name in his mouth and nothing plain behind it, that's a thing worth knowing." The billhook went up on two pegs by the hearth before he was out of the yard, and the last he saw of her kitchen was her standing under it, arms folded, satisfied as a woman with a Sabbath dinner.

The road back into Alderwatch was quiet, ox-cart ruts and the smell of cut hay off the west fields, and the city gates gave him no trouble — a glance at the Guild plate and a nod. Bells rang the half-hour as he came up Cooper's Row, and the Guild hall's doors stood open on the smell of tallow and old paper.

The hall was half-full. A pair of Adventurers argued in low voices over a map by the window, and the clerk — Marga, her collar pin saying the name — sat at the front desk with an ink-stained cuff and a ledger open before her.

He set the Guild slip on the counter. She took it up, thumbed the enchantment's faint sheen, and read the entry twice.

"The cleft stile. Billhook job." She glanced up. "Reached the site, tool not recovered — that's the partial tier, thirty-five gold the notice says, and that's what the desk pays." Her hand moved; the ledger took her letters in a quick sure line, the slip's sheen dulled from active to spent, and she counted the coin out across the counter in two neat stacks. "Thirty-five. You'll want to touch it — there, the brass. Done, and the contract's closed, partial."

Then she squared the ledger and looked at him properly.

"For the record, since you'll be telling it plain: what became of the billhook?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"The Hedger's Billhook at the Cleft Stile","quest":"quest.the_hedgers_billhook_at_the_cleft_stile","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":150,"amount":150,"reason":"Quest XP: The Hedger's Billhook at the Cleft Stile","quest":"quest.the_hedgers_billhook_at_the_cleft_stile"} · level.up {"id":"pc","level":2,"xp_after":50,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_hedgers_billhook_at_the_cleft_stile","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2,"result":"partial","tier":"The Cleft Stile reached, though the billhook could not be recove… · object.created {"object":{"id":"obj.t56.heel_of_bread_wrapped_in_a_cloth","name":"heel of bread wrapped in a cloth","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3833,"holder":{"entity":"npc.marla"},"m… · object.moved {"id":"obj.t56.heel_of_bread_wrapped_in_a_cloth","to":{"entity":"pc"}}
**World events:** entity.updated {"id":"npc.marla","set":{"at":"loc.alderwatch.umland.marlas_thatched_house"}} · entity.updated {"id":"mon.npcmarlagoat","set":{"left":{"at":"loc.alderwatch.umland.marlas_thatched_house","minute":893,"turn":28,"leg":false}}} · moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_hedgers_billhook_at_the_cleft_stile","s":"pc","p":"completed_contract","o":"The Hedger's Billhook at the Cleft Stile","since":{"turn":28,"minute":953},"until":null,"visibility":"pu… · REJECTED coin.gift:guild_payout  · thread.set {"thread":{"id":"thread.t26.1","text":"Marla means to keep her husband's billhook and have the Guild settle for the partial tier, leaving the coin to Alaric; not yet agreed","kind":"request","status":"resolved","since":{… · scene.entered {"id":"npc.p_clerk","band":null} · scene.awareness {"id":"npc.p_clerk","level":"aware"} · knowledge.gained {"who":"npc.p_clerk","about":"f.pc.completed.quest.the_hedgers_billhook_at_the_cleft_stile","stance":"knows","source":"witnessed","turn":28,"minute":953} · memory.recorded {"memory":{"id":"m.t28.m56.ep","turn":28,"minute":953,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Guild-plated he wasn't — he found me on the road south of the cleft, said he was looking for his father Colm Wi… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"featu…
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.marlas_thatched_house (Marla's thatched house < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:53 → d0 15:53; gold 30 hp 80 xp 0 lvl 1 → gold 65 hp 80 xp 50 lvl 2; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Engine paid 35 gold for partial tier (65 total), contract closed partial; interestingly the guild hall shows a request about Colm Wilbin's old plate.

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** "The hook came out of her ditch, plain honest — it hangs on Marla's kitchen wall now where it belongs, and I'll swear to that record. Her lead said nobody ever came asking after Colm Wilbin at her house. So who is this lad, and was Colm Wilbin really a registered man here?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Close the contract honestly with Marga and press the Colm Wilbin lead

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Marga took the record down as he gave it — the billhook freed from Marla's ditch and hanging on her kitchen wall by her own word, tool not recovered for the Guild's purposes — and read it back once, dry as her ledger, then nodded at the brass touch and that was the contract closed.

The question about the lad she answered with a shrug first. "That I can't tell you from the desk. A man walks a road asking names, that's no Guild business till it is."

The second one, though, made her put down her pen.

"Colm Wilbin, registered here." She said it flat, then pushed back her stool. "We keep the rolls for this branch going back forty years and more. Let's not guess at them."

She came back with a ledger thick as a Bible, blew dust off it, and ran a finger down the W page while the two men by the window argued on about their map. Her finger stopped. Started again. Stopped.

"No." She turned the book around on the counter so he could see the column. "No Colm Wilbin on this branch's roll. Not current, not lapsed, not dead-listed. There's a Wilbin — Joskin Wilbin, a drover, Proven, took no work after the war winter — but no Colm, and no plate ever stamped against the name here." She closed the ledger with a thump that ended the map argument across the room for a moment. "Now, branches share their rolls slow, so I can't swear he was never registered at Crownheart or some border hall. But a man asking after his own father's plate would know which hall his father signed at. And this branch's roll is plain."

She squared the ledger on the counter and looked at him with the first real interest he'd seen on her.

"So either the lad's looking in the wrong book, or there never was a Colm Wilbin the elder, and the name's a key somebody's trying in doors. Your Marla, now — she'd be the one who knows who's been walking her lane."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t29.m58.d1.1","s":"pc","p":"where_the_billhook_hangs","o":"Marla's billhook hangs on Marla's kitchen wall by her own word","truth":"unknown","source":{"kind":"narration","msg":58}}} · claim.created {"claim":{"id":"c.t29.m58.d2_2.1","s":"pc","p":"nobody_came_asking_at_marla_s","o":"nobody ever came asking after Colm Wilbin at Marla's house","truth":"unknown","source":{"kind":"narration","msg":58}}}
**World events:** knowledge.gained {"who":"npc.p_clerk","about":"c.t29.m58.d1.1","stance":"believes","source":"told:pc","turn":29,"minute":953} · knowledge.gained {"who":"npc.p_clerk","about":"c.t29.m58.d2_2.1","stance":"believes","source":"told:pc","turn":29,"minute":953} · fact.asserted {"fact":{"id":"f.t29.m58.d3_3.1","s":"npc.p_clerk","p":"branch_roll","o":"no Colm Wilbin on this branch's roll, current, lapsed or dead-listed; only a Joskin Wilbin, drover, Proven, took no work after the war winter","si… · REJECTED fact:anchor_value  · fact.asserted {"fact":{"id":"f.t29.m58.d5_4.1","s":"npc.p_clerk","p":"interest","o":"first real interest shown once the Wilbin name came up at her counter","since":{"turn":29,"minute":953},"until":null,"visibility":"public","importanc… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t4.1","text":"the man asks after Colm Wilbin, the boy's father, once a registered Adventurer here, whose old plate they hope to find","kind":"request","status":"open","since":{"turn":4,"minute":55… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t26.2","text":"Marga points to Marla as the one who knows who has been walking her lane","kind":"rumor","status":"open","since":{"turn":26,"minute":890},"updated":{"turn":29,"minute":953},"source"… · memory.recorded {"memory":{"id":"m.t29.m58.ep","turn":29,"minute":953,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"The hook came out of her ditch, plain honest — it hangs on Ma…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 15:53 → d0 15:53; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Guild roll shows no Colm Wilbin ever registered at this branch — the lad's story is likely false. 5 free stat points are unspent; will assign soon.

## Turn 30 (chat 59/60, reply: narrator)
**Player (via mixed):** "Then it's a key somebody's trying in doors, by your own book. If a lad with that name turns up here asking after plates, I'd hear of it — I'll leave my name with you. Meanwhile I'll look at the board; the mill road wolves are worth coin and pelts both."
*HUD:* {"steps":[{"step":"quest:quest.wolves_stalking_the_mill_road","ok":true}],"looks":null,"problem":null}
*intent:* Take the mill-road wolves contract and ask Marga to flag the false Wilbin name

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.wolves_stalking_the_mill_road","quote":"the mill road wolves are worth coin and pelts both"},{"seq":2,"type":"board.read","rank":null,"quote":"Meanwhile I'll look at the board"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Wolves Stalking the Mill Road" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown wolf kind, level 4+, killed in his fights anywhere in Alderwatch countryside; the notice's a wolf pack that has taken to running down cart traffic on the Mill Road after dusk at Mill Road and its verges, Alderwatch countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (140 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in. / 2. READS the Novice board — …

**Narrator:** "Leave it, then." Marga slipped a scrap of paper across and he wrote his name on it; she weighted it under the ledger edge. "A lad asking after plates, or a Colm Wilbin of any age — you'll hear, if it passes this desk. Mind, desks talk to other desks slow, same as rolls."

The wolves contract she took down from its nail without ceremony, wrote his acceptance into the ledger, and pressed the slip's seal with her thumb ring. The wax caught the window light, dull gold, faintly warm. "Mill Road's a half-hour's walk to the west gate and a warning with it — the notice says the pack runs larger than four and heavier than a Novice should fancy alone. Read it twice. That's not the desk being polite."

The board hung on the far wall, notices pinned in a ragged column. He read it through while the two map-men took their argument to the door. Viper in the Milestone Quarry — an adder denned in a quarry tool shed, thirty-five gold, a one-kill job for a careful hand. Boars Rooting the Wester Orchards — three tusked boars flattening cider rows, ninety gold, the kind of work where three of anything is rarely three at once. And Clear Old Crown Catacombs: Level 1, temple wardens' paper, a hundred and ten gold to clear the burial galleries under the ruined chapel west of town, the risk line flat about groups and stronger foes below.

A woman in a mud-spattered leather coat came in behind him, smelled of wet dog and river, and took the wolves notice's twin off the board without a glance at anyone.

The slip in Alaric's pouch showed its seal plain: active, ready to earn. Outside, the bells rang four of the afternoon, and the light through the hall's high windows was already going gold on the floorboards.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.wolves_stalking_the_mill_road","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.wolves_stalking_the_mill_road","name":"Guild contract slip: Wolves Stalking the Mill Road","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.viper_in_the_milestone_quarry","quest.boars_rooting_the_wester_orchards","quest.clear_old_crown_catacombs_level_1"]}
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.wolves_stalking_the_mill_road","s":"pc","p":"accepted_contract","o":"Wolves Stalking the Mill Road","since":{"turn":30,"minute":953},"until":null,"visibility":"public","importance":0.7,… · knowledge.gained {"who":"npc.p_clerk","about":"f.pc.accepted.quest.wolves_stalking_the_mill_road","stance":"knows","source":"witnessed","turn":30,"minute":953} · entity+ npc.mudcoat_woman adventurer woman in a mud-spattered leather coat s… · scene.entered {"id":"npc.mudcoat_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_mudcoat_woman.occupation.904dd615.t30","s":"npc.mudcoat_woman","p":"occupation","o":"adventurer","since":{"turn":30,"minute":953},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t4.1","text":"the man asks after Colm Wilbin, the boy's father, once a registered Adventurer here, whose old plate they hope to find","kind":"request","status":"open","since":{"turn":4,"minute":55… · time +10 (narration) · knowledge.gained {"who":"npc.mudcoat_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":30,"minute":963} · memory.recorded {"memory":{"id":"m.t30.seen.npc.mudcoat_woman","turn":30,"minute":963,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.mudcoat_woman","pc"],"witnesses":["npc.mudcoat_woman"],"seen":["npc.mudcoat… · memory.recorded {"memory":{"id":"m.t30.m60.ep","turn":3…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 15:53 → d0 16:03; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: system)
**Player (via text):** #assign AGI 2 VIT 2 PER 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend free stat points fitting a careful rogue before wolf work

**System panels:** [SYSTEM // ASSIGN]
AGI +2 -> 8
VIT +2 -> 7
PER +1 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
AGI +2 -> 8
VIT +2 -> 7
PER +1 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"AGI","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"PER","amount":1}
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 16:03 → d0 16:03; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: system)
**Player (via text):** I turn to the woman in the mud-spattered leather coat. "Wolves notice too, by the look of you. The pack runs better than four — care to split the job and the pelts, together? Name's Alaric."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Propose teaming up on the wolves contract

**System panels:** [SYSTEM // PARTY]
null joined the party.
**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"npc.mudcoat_woman","quote":"The pack runs better than four — care to split the job and the pelts, together? Name's Alaric."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
null joined the party.
```

**Extraction:** null
**P events:** party.agreement {"id":"party.npc.mudcoat_woman.14afdaf7","who":"npc.mudcoat_woman","phase":"accepted","standard":true,"terms":{"combat":true,"quest":null,"text":"Travel and fight together; equal shares of shared quest work. Personal gea… · party.member {"who":"npc.mudcoat_woman","mode":"follow","at":"loc.alderwatch.guild_hall","request":null,"previous":0,"source":{"actor":"pc","quote":"I turn to the woman in the mud-spattered leather coat. \"Wolves notice too, by the l… · object.created {"object":{"id":"obj.npc.mudcoat_woman.weapon","kind":"item","name":"Starter Arcane Staff","qty":1,"holder":{"entity":"npc.mudcoat_woman"},"use":"equipment","profile":{"kind":"gear","base":null,"title":null,"rank":"F","q… · item.equipped {"id":"npc.mudcoat_woman","slot":"weapon","item":{"id":"npc_weapon","object":"obj.npc.mudcoat_woman.weapon","name":"Starter Arcane Staff","rank":"F","slot":"weapon","family":"focus","atk":0,"matk":6,"def":0,"mdef":0,"pro… · object.created {"object":{"id":"obj.npc.mudcoat_woman.armor","kind":"item","name":"Starter Light Robes","qty":1,"holder":{"entity":"npc.mudcoat_woman"},"use":"equipment","profile":{"kind":"gear","base":null,"title":null,"rank":"F","qua… · item.equipped {"id":"npc.mudcoat_woman","slot":"armor","item":{"id":"npc_armor","object":"obj.npc.mudcoat_woman.armor","name":"Starter Light Robes","rank":"F","slot":"armor","family":null,"atk":0,"matk":0,"def":2,"mdef":3,"profile":{"…
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 16:03 → d0 16:03; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present ["Marga[npc.p_clerk home loc.alderwatch.guild_hall]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** Party join returned "null joined" — no name confirmed; will verify who actually travels with me.

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** "Good. Mill Road then — west gate, before the light dies. We'll scout the road for tracks first and let the pack come to ground we pick."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Head out with the new partner toward the mill road wolves

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","quote":"Mill Road then — west gate, before the light dies"},{"seq":2,"type":"activity","kind":"search","what":"the road for wolf tracks","needs":1,"quote":"We'll scout the road for tracks first"}]]
**Engine lines to narrator:** 1. GOES — to Mill Road and its verges, Alderwatch countryside: he arrives at Mill Road and its verges, Alderwatch countryside (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Mill Road and its verges, Alderwatch countryside. / 2. SEARCHES the road for wolf tracks for a while. SEARCH CHECK (PER 7 vs 6): 53.85% (d100 5) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The mudcoat woman fell in beside him at the west gate without asking who'd made her welcome, and the gatewarden let them through with a jerk of his thumb at the road. She walked like someone used to covering ground, staff across her back, and said nothing for the first quarter mile.

The light was going long and amber by the time Mill Road unrolled ahead of them — a cart track worn pale between hedgerows, running out toward the millpond country. Woodsmoke on the air behind them; ahead, only the smell of bruised nettles and standing water. A carter had passed not long before them, his wheel-ruts still sharp-edged, his two donkeys watching them from a pasture with the patient dullness of animals who had seen nothing worth spooking at.

"Track hounds, are we?" she said at last, her voice roughened the way river air roughens things. "Good. I've no wish to meet what's been meeting the carts in the dark, not standing still in it."

He went to work where the road narrowed between a ditch and a low bank, and the signs came up quick for anyone with eyes: scuffed earth on the bank where something heavy had bunched its legs going over, here and again along the verge. Then the ditch itself — prints pressed deep in the soft mud of the bottom, four-toed, claw-marked, the bigger ones the size of his spread hand. He counted the trails crossing at the same spot and stopped counting at six. One track dragged slightly on the near hind, a long dogged smear where the animal put its weight down wrong.

She caved at the ditch edge, looking where he looked. "Six and a lame one." She said it flat, but her hand had found her staff. "Notice said larger than four. Larger than four it is." Down the road, maybe a quarter mile off, a stand of alders shadowed a bend where the verges pinched in — the prints on the far side of the crossing pointed that way, fresh, the mud not yet skinned over. Whatever they were doing, they were doing it up ahead, between them and the millponds.

"Your call," she said, eyes on the alders. "But if we're picking ground, that bend's either the worst place in the world to be, or the best one — depends which end of it we're standing at."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the road for wolf tracks","stat":"PER","actor":7,"opposition":6,"chance":53.85,"roll":5,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.mill_road_and_its_verges_alde…
**World events:** moved → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside · scene.entered {"id":"npc.mudcoat_woman","band":"SHORT"} · place.updated {"id":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","set":{"known":"visited","visited":{"turn":31,"minute":963}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t31.m66.d4.1","s":"npc.mudcoat_woman","p":"agenda","o":"hunting the wolf pack on Mill Road with Alaric, ready to pick the ground","since":{"turn":31,"minute":1023},"until":null,"visibility":"public","imp… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t31.m66.d5_2.1","turn":31,"minute":1023,"text":"At the ditch crossing they found six fresh wolf trails, one lame; the mudcoat woman read them flat and fast — 'Six and a lame one' — and said the bend of… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t31.m66.ep","turn":31,"minute":1038,"text":"Mill Road and its verges, Alderwatch countryside: {pc}: \"\"Good. Mill Road then — west gate, before the light dies. We'll scout the road for tracks first an… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7490,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","atName":"Mill Road and its verges, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside (Mill Road and its verges, Alderwatch countryside < Alderwatch countryside); d0 16:03 → d0 17:18; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present ["adventurer[npc.mudcoat_woman]"]
**Player's next observation:** Party panel still unconfirmed; the woman never gave her name.

## Turn 34 (chat 67/68, reply: narrator)
**Player (via mixed):** "Past the bend, then — we take the far side of the pinch and let them come to us. I'll scout the alder stand first; stay out of sight till I wave you up. Stay low."
*HUD:* {"steps":[{"step":"tab-party","ok":true}],"looks":null,"problem":null}
*intent:* Verify who actually joined before we walk into a wolf ambush

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the alder stand at the bend"},"manner":{"kind":"stealth","scope":"destination"},"quote":"Past the bend, then — we take the far side of the pinch and let them come to us. I'll scout the alder stand first"},{"seq":2,"type":"activity","kind":"search","what":"scouting the alder stand for the wolves","minutes":null,"until":null,"needs":1,"quote":"I'll scout the alder stand first"}]]
**Engine lines to narrator:** 1. MOVES — to the alder stand at the bend, within Mill Road and its verges, Alderwatch countryside: he stays at Mill Road and its verges, Alderwatch countryside; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment. / 2. SEARCHES scouting the alder stand for the wolves for a while. SEARCH CHECK (PER 7 vs 6): 53.85% (d100 45) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** She dipped her head once and was gone off the road like water finding a gutter — staff in hand, boots silent in the grass, folded down behind the bank with a last look at him that said *wave, and not before.*

The alder stand took him in with a smell of wet rot and dead leaf, the ground gone soft underfoot, the light in there thick and greenish and low. He picked his way along the verge side with the evening coming on, and what he found was better than tracks.

The pack was home.

They lay dened up in the hollow where the bend pinched tightest — a dry shelf under a root-flung bank where floodwater had once cut and the alders had grown over. He counted them against the dark of the roots by shape and breath and the faint red glimmer of eyes half-open in the shade: seven, not six. Two yearlings, small and restless, picking at something bone-flattened on the shelf floor; a big dog-wolf with a head like a brewer's barrel, dozing upright; and the others scattered along the bank in the loose sprawl of animals who owned where they lay. The lame one stood apart at the hollow's mouth, near-hind swollen and wrong, working at the air with its nose. Between its forepaws, caught in the root-shadow, the flat shine of a cart lamp lay cracked in the mud, and a torn wisp of canvas — grain sacking, by the look, with the straw still in it.

So the carter's ruts they'd crossed had been ruts of a much luckier man than some.

The wind held steady in his face, coming off the millponds past the pack toward him — they smelled nothing yet. The lame one shifted its weight off the bad leg, and its hackles lifted slow at something he couldn't hear, though its eyes stayed on the pond side of the road. Dusk was coming down fast now, the light failing between the trunks, and the whole hollow lay between two pinches of the verge: exactly the funnel he'd meant to pick, with the wrong end of it occupied.

He'd find no better ground. It was here, or the road behind him.

Back along the verge, low and out of the sightline of the hollow, the mudcoat woman waited where he'd left her, watching the road for his wave.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"scouting the alder stand for the wolves","stat":"PER","actor":7,"opposition":6,"chance":53.85,"roll":45,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.mill_road_and… · object.created {"object":{"id":"obj.t68.cracked_cart_lamp","name":"cracked cart lamp","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside"}… · quest.progressed {"id":"quest.wolves_stalking_the_mill_road","objective":"a wolf pack that has taken to running down cart traffic on the Mill Road after dusk","status":"open"} · check.recorded {"label":"Stealth (AGI 8) vs Detection of the mill road pack denned in the hollow  (PER 5)","actor_score":8,"opposition":5,"chance":61.54,"roll":25,"success":true,"note":null,"by":"engine","what":"local stealth","at":"lo…
**World events:** entity+ mon.wolfpack_mill_road_1 the mill road pack denned in the hollow  wolf.pack… · scene.entered {"id":"mon.wolfpack_mill_road_1","band":null} · entity+ mon.wolfpack_mill_road_2 the mill road pack denned in the hollow  wolf.pack… · scene.entered {"id":"mon.wolfpack_mill_road_2","band":null} · entity+ mon.wolfpack_mill_road_3 the mill road pack denned in the hollow  wolf.pack… · scene.entered {"id":"mon.wolfpack_mill_road_3","band":null} · entity+ mon.wolfpack_mill_road_4 the mill road pack denned in the hollow  wolf.pack… · scene.entered {"id":"mon.wolfpack_mill_road_4","band":null} · entity+ mon.wolfpack_mill_road_5 the mill road pack denned in the hollow  wolf.pack… · scene.entered {"id":"mon.wolfpack_mill_road_5","band":null} · entity+ mon.wolfpack_mill_road_6 the mill road pack denned in the hollow  wolf.pack… · scene.entered {"id":"mon.wolfpack_mill_road_6","band":null} · entity+ mon.wolfpack_mill_road_7 the mill road pack denned in the hollow  wolf.pack… · scene.entered {"id":"mon.wolfpack_mill_road_7","band":null} · entity.updated {"id":"mon.wolfpack_mill_road_1","set":{"habitat":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","life_stage":"young"}} · entity.updated {"id":"mon.wolfpack_mill_road_2","set":{"habitat":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","life_stage":"young"}} · entity.updated {"id":"mon.wolfpack_mill_road_3","set":{"habitat":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countrysi…
**Corrections:** ["LOCAL STEALTH — Mill Road and its verges, Alderwatch countryside: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","atName":"Mill Road and its verges, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside (Mill Road and its verges, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside (Mill Road and its verges, Alderwatch countryside < Alderwatch countryside); d0 17:18 → d0 17:38; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present ["adventurer[npc.mudcoat_woman]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** I back off low and quiet, wave her up, pocket the cracked cart lamp, and once she's at my shoulder we take the funnel's mouth — first strike on the lame one when it steps into our ground.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Set the ambush with the partner and open the fight from stealth

**Plan:** [[{"seq":1,"type":"take","object":"obj.t68.cracked_cart_lamp","qty":1,"quote":"pocket the cracked cart lamp"},{"seq":2,"type":"go","to":{"new":"the funnel's mouth"},"manner":{"kind":"stealth","scope":"action"},"after":"she's at my shoulder","quote":"I back off low and quiet, wave her up, and once she's at my shoulder we take the funnel's mouth"}]]
**Engine lines to narrator:** 1. TAKES — cracked cart lamp along. / 2. GOES — to the funnel's mouth, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only after what he waits for (she's at my shoulder): unless the story shows it happen first, he stays at Mill Road and its verges, Alderwatch countryside.

**Narrator:** The lamp came up out of the mud without a sound — cracked lens, cold handle, heavier than it looked — and went into his pouch. He backed off the way he'd come, one quiet footfall at a time along the verge, and at the road's edge he lifted his hand.

She read the wave and moved up the bank without a word, staff in her fist, and fell in at his shoulder breathing easy again. He mouthed it quick: seven, den, lame one at the mouth, funnel. Her eyebrows climbed a fraction at *seven* and she nodded like a woman being told weather she'd half expected.

Then they took the funnel's mouth — the narrow pinch where the verge squeezed between ditch and bank on the pond side, the ground he'd chosen before he'd ever seen the pack lying in it. The last of the daylight went thin overhead while they settled in: her crouched at the ditch lip with the staff flat across her knees, him a body-length off in the tussocks, the dagger loose in his grip. The alders ahead stood black and motionless. From the hollow came small sounds — the yearlings' worrying at their bone, a sigh of breath, once the click of teeth on something. The wind held its face in his direction and he held his own.

The lame one worked itself up the way wounded things do when the light begins to fail, restless in its hurt. It limped the length of the shelf, put its nose to the ground at the hollow's mouth, and then stepped down — out of the den, onto the road verge, toward the pond side and the water it knew. Its near-hind swung on that swollen wrongness, dragging the smear it had left all morning, and it came hopping and limping down the pinch of the funnel, blind to everything but thirst.

It came on. Closer. Into their ground.

It was three body-lengths when the big barrel-headed wolf lifted its head from the den shelf — and the whole hollow went from sprawl to wire in a heartbeat. Not at the strangers. At the lame one's absence. The barrel-head stood, the three sprawled ones rose with it, and the pack's attention slid down the funnel toward their own stragglers and the darkening road.

The lame one stopped mid-limp, ears flat, nose swinging toward the tussocks where the smell of him at last found it.

Everything h…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t68.cracked_cart_lamp","to":{"entity":"pc"}} · check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside…
**World events:** place+ loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (site, parent loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside) · entity.updated {"id":"npc.mudcoat_woman","set":{"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside"}} · entity.updated {"id":"mon.wolfpack_mill_road_1","set":{"left":{"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","minute":1058,"turn":33,"leg":false}}} · entity.updated {"id":"mon.wolfpack_mill_road_2","set":{"left":{"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","minute":1058,"turn":33,"leg":false}}} · entity.updated {"id":"mon.wolfpack_mill_road_3","set":{"left":{"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","minute":1058,"turn":33,"leg":false}}} · entity.updated {"id":"mon.wolfpack_mill_road_4","set":{"left":{"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","minute":1058,"turn":33,"leg":false}}} · entity.updated {"id":"mon.wolfpack_mill_road_5","set":{"left":{"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","minute":1058,"turn":33,"leg":false}}} · entity.updated {"id":"mon.wolfpack_mill_road_6","set":{"left":{"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside","minute":1058,"turn":33,"leg":false}}} · entity.updated {"id":"mon.wolfpack_mill_road_7","set":{"left":{"at":"loc.alderwatch.umland.mill_road_an…
**Corrections:** ["ARRIVAL STEALTH — the funnel's mouth: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside (Mill Road and its verges, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:38 → d0 17:58; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present []
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: system)
**Player (via text):** I strike from the tussocks at the lame one's throat while its eyes are still finding me.
*HUD:* {"steps":[],"looks":[{"hud":["action-send"],"steps":[{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["action-send"],"steps":[{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Ambush the lame wolf as it enters our ground

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the lame one" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":{"new":"the lame one"},"quote":"I strike from the tussocks at the lame one's throat while its eyes are still finding me"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the lame one" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present []
**Player's next observation:** Scene earlier listed targetable Wolves A–G, but the latest System answer says no targetable actor and the presence tab shows only Alaric — combat state looks desynced with narration.

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** I strike at the nearest wolf in the funnel — Wolf A, the lame straggler — as its eyes are still finding me.
*HUD:* {"steps":[],"looks":[{"hud":["tab-present"],"steps":[{"step":"tab-present","ok":true}]}],"problem":null}
*intent:* Open the ambush on a valid scene target

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The lame one's nose found him and its lip went back off its teeth — and he was already moving out of the tussocks, low and fast, the dagger driving toward the straggler's flank where the swollen hind left it off-balance.

Behind it, down the funnel, the barrel-head broke into a run.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"mon.wolfpack_mill_road_2","band":"MEDIUM"} · REJECTED hostile:attack_commitment  · REJECTED hostile:attack_commitment  · memory.recorded {"memory":{"id":"m.t34.m74.ep","turn":34,"minute":1078,"text":"the funnel's mouth: {pc}: \"I strike at the nearest wolf in the funnel — Wolf A, the lame straggler — as its eyes are still finding me.\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7035,"repaired":false,"deltas":3,"rejected":2,"snaps":[{"seq":2,"type":"position","rule":"presence","why":"the the mill road pack denned in the hollow  not her…
**Corrections:** ["the the mill road pack denned in the hollow  has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 80 xp 50 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2]"]
**Player's next observation:** HUD says the basic attack alone would stay out of range; bundling move:closer as the minor action with the attack on Wolf B.

## Turn 38 (chat 75/76, reply: narrator)
**Player (via mixed):** I dart a step closer to Wolf B and drive the dagger at its flank.
*HUD:* {"steps":[{"step":"minor=move:closer","ok":true},{"step":"action:skill:rogue.basic_attack","ok":true},{"step":"aim:mon.wolfpack_mill_road_2","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["aim:mon.wolfpack_mill_road_2","action:skill:rogue.basic_attack"],"steps":[{"step":"aim:mon.wolfpack_mill_road_2","ok":true},{"step":"action:skill:rogue.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Wolf B is at MEDIUM; Basic Attack reaches ENGAGED …
*intent:* Close on Wolf B and attack it

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.wolfpack_mill_road_2","sprint":null,"quote":"I dart a step closer to Wolf B"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.wolfpack_mill_road_2","quote":"drive the dagger at its flank"}]]
**Engine lines to narrator:** 

**Narrator:** He darted his step toward the barrel-head — and the barrel-head came to meet him, the last of the gap going in a single low rush. Wolf B hit him before the dagger had anywhere to go: jaws finding his forearm as it came up in guard, teeth through cloth and into flesh, a wrench of the whole heavy neck behind them. The pain went up to the shoulder. He smelled his own blood on the evening air.

They stood locked close enough to share breath — the wolf's yellow stare flat and patient, its shoulder bunching under his hand for the next pull, the rest of the pack still pouring down the funnel behind it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t35","phase":"ACTIVE","round":0,"order":["pc","mon.wolfpack_mill_road_2"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"lev… · resource.changed {"id":"pc","resource":"hp","value":74}
**World events:** scene.awareness {"id":"mon.wolfpack_mill_road_2","level":"aware"} · REJECTED position:world_rule  · scene.awareness {"id":"mon.wolfpack_mill_road_2","level":"aware"} · scene.entered {"id":"mon.wolfpack_mill_road_1","band":"MEDIUM"} · scene.entered {"id":"mon.wolfpack_mill_road_3","band":"MEDIUM"} · scene.entered {"id":"mon.wolfpack_mill_road_4","band":"MEDIUM"} · scene.entered {"id":"mon.wolfpack_mill_road_5","band":"MEDIUM"} · scene.entered {"id":"mon.wolfpack_mill_road_6","band":"MEDIUM"} · scene.entered {"id":"mon.wolfpack_mill_road_7","band":"MEDIUM"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3947,"repaired":false,"deltas":8,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 80 xp 50 lvl 2 → gold 65 hp 74 xp 50 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]"]
**Player's next observation:** HUD selections like 'Aktionsziel wählen' alone are not sendable; bundling target selection with a minor action to push the turn through.

## Turn 39 (chat 77/78, reply: narrator)
**Player (via mixed):** I drive my dagger at Wolf B — Basic Attack at ENGAGED range.
*HUD:* {"steps":[{"step":"select-target:mon.wolfpack_mill_road_2","ok":true},{"step":"minor=Keine Nebenaktion","ok":true}],"looks":[{"hud":["select-skill:rogue.basic_attack","action-send"],"steps":[{"step":"select-skill:rogue.basic_attack","ok":true},{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"},{"steps":[],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: …
*intent:* Attack Wolf B with Basic Attack at engaged range

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.wolfpack_mill_road_2","quote":"I drive my dagger at Wolf B — Basic Attack at ENGAGED range."}]]
**Engine lines to narrator:** 

**Narrator:** The dagger went in under the barrel-head's shoulder as its jaws held his arm, and it drove deep — deep enough that the yellow stare changed. The pull it had been saving never came. Its grip on his forearm loosened, slackened, and the big wolf sagged against him with its whole weight, breath going out of it in a long rattle, forelegs buckling until the funnel's mud took it.

He wrenched his arm free of the slackened jaws and stepped back, blood running hot from the bitten forearm into his sleeve.

Down the funnel, the pack had stopped.

The three sprawled ones and the two yearlings stood bunched at the den shelf's edge with the barrel-head's death-smell coming down the evening wind to them, and behind them the lame one had turned and was limping hard back up the verge, swinging its bad hind to get there faster. Nobody crossed the length of mud between them and him. Teeth showed; hackles stood along the bank like a hedge; a yearling whimpered and got a snap for it. But they held, bunched and black against the last of the light, and the hollow held with them.

The mudcoat woman came up out of her crouch at the ditch lip and put her back almost to his, staff up, breathing hard through her nose. She didn't take her eyes off the den.

"That's one," she said, low. "And they're deciding."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.wolfpack_mill_road_2","status":"dead"} · xp.changed {"id":"pc","xp":110,"amount":60,"reason":"Combat XP (Wolf B 60)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t35","key":"fight:enc.t35:rogue.basic_attack"} · encounter.ended {"id":"enc.t35","summary":{"defeated":["mon.wolfpack_mill_road_2"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":36,"how":"loot","encounter":"enc.t3… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":36,"how":"loot","encounter":"enc.t3…
**World events:** fact.asserted {"fact":{"id":"f.mon.wolfpack_mill_road_2.status.t36","s":"mon.wolfpack_mill_road_2","p":"status","o":"dead","since":{"turn":36,"minute":1078},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"ki… · knowledge.gained {"who":"pc","about":"f.mon.wolfpack_mill_road_2.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1078} · knowledge.gained {"who":"mon.wolfpack_mill_road_1","about":"f.mon.wolfpack_mill_road_2.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1078} · knowledge.gained {"who":"mon.wolfpack_mill_road_3","about":"f.mon.wolfpack_mill_road_2.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1078} · knowledge.gained {"who":"mon.wolfpack_mill_road_4","about":"f.mon.wolfpack_mill_road_2.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1078} · knowledge.gained {"who":"mon.wolfpack_mill_road_5","about":"f.mon.wolfpack_mill_road_2.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1078} · knowledge.gained {"who":"mon.wolfpack_mill_road_6","about":"f.mon.wolfpack_mill_road_2.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1078} · knowledge.gained {"who":"mon.wolfpack_mill_road_7","about":"f.mon.wolfpack_mill_road_2.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1078} · entity.updated {"id":"mon.wolfpack_mill_road_1","set":{"wary":{"turn":36,"minute":1078,"encounter":"enc.t35"}}} · entity.updated {"id":"…
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 74 xp 50 lvl 2 → gold 65 hp 74 xp 110 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2 dead]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** Wolf B's defeat gave XP and loot but the contract count stays 0/4 — the HUD may class this pack's grown ones oddly; worth rechecking after the fight.

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** I keep my eyes on the pack and back slowly toward her. "They held when the barrel-head fell. Do they scatter, or come on anyway?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Gauge the pack with the mudcoat woman instead of rushing six wolves

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I keep my eyes on the pack and back slowly toward her"}]]
**Engine lines to narrator:** 1. MOVES — one step back from Wolf A (MEDIUM → LONG), Wolf C (MEDIUM → LONG), Wolf D (MEDIUM → LONG), Wolf E (MEDIUM → LONG), Wolf F (MEDIUM → LONG), Wolf G (MEDIUM → LONG): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He gave ground a step at a time, weight sliding backward off the balls of his feet, and the bunched pack let him — heads low, following him with their stares, the yearlings shifting and the three sprawled ones rising off the bank to stand shoulder to shoulder with the rest. Nothing came down the mud after him. The step put the whole rank of them farther off, at the far end of the funnel's length, black shapes against the den shelf and the last of the light.

The lame one had already gone up and over the verge, out of sight now; its limping flight had been the only noise for a dozen heartbeats, and then just the wind in the alders and the woman's breath.

"Scatter, most like," she said, not looking away from them. "They've lost the head one. Big dog-wolf held that pack together — you saw how they sat on his word." She shifted her staff to her other hand, knuckles working. "But a pack that's learned carts are easy, that's learned to kill things that scream — that doesn't forget by morning. They'll drift a while, snap up at the verges. Maybe come back to this den, maybe not."

The big barrel-head lay between them and the pack, dark blood pooling under its shoulder, its hind leg giving one last twitch.

"If it were me," she said, "I'd want more than one off this road before dark. But that's your coin and your hide both." She glanced sideways at him then — one quick look at the bloody forearm, at the sleeve. "You're bitten. How bad?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.wolfpack_mill_road_1","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_3","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_4","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_5","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_6","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_7","band":"LONG","cover":"none"} · memory.recorded {"memory":{"id":"m.t37.m80.ep","turn":37,"minute":1078,"text":"the funnel's mouth: {pc}: \"I keep my eyes on the pack and back slowly toward her. \"They held when the barrel-head fell. Do they scatter, or come on anyway?… · pulse.outcome {"v":2,"turn":37,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10580,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 74 xp 110 lvl 2 → gold 65 hp 74 xp 110 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2 dead]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** "Not deep — the sleeve took most of it," I say, keeping my eyes on the bunched pack. "You were right about them holding. One's mine and the rest are drifting. Which way do you head — back along the mill road? I'd sooner walk out with you than stand here in the dark."
*HUD:* {"steps":[],"looks":null,"problem":null}

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "No arguing that," she said, and let the staff head drop a hand's width, though her eyes stayed on the black rank at the funnel's far end. "Mill road, yes — back east the way we came. There's a ford a mile on and a drover's fire most nights past it. After dark on this stretch is how the last carter died, so I'd as soon not."

The pack hadn't loosened. If anything they'd settled — the three sprawled ones crouching back onto the bank, weight low, the way dogs settle when they've decided waiting is the work. One of the yearlings kept looking up at the older wolf beside it, and the older one kept its stare fixed on the two of them.

"Don't turn your back on them till the verge," the woman said. "They read a turned shoulder same as we read a sheathed blade. We walk out facing them, sideways steps, and once we're up on the road we're just two smells going somewhere."

She began to move as she said it, edging along the ditch lip with her coat scraping the reeds, keeping her body square to the hollow — not waiting on him, but not leaving him either, matching her pace to whatever his would be. The dead barrel-head lay between him and them still, and the blood-smell of his own forearm came and went on the wind.

"Equal shares on the Guild work, whatever else," she added, quieter, eyes never leaving the pack. "That was the bargain. One's dead, and it was your dagger did it. There'll be coin in it, or there won't. Either way I'd get you to that fire before the light's fully gone."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t38.m82.ep","turn":38,"minute":1078,"text":"the funnel's mouth: {pc}: \"\"Not deep — the sleeve took most of it,\" I say, keeping my eyes on the bunched pack. \"You were right about them holding. One's… · pulse.outcome {"v":2,"turn":38,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2351,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 74 xp 110 lvl 2 → gold 65 hp 74 xp 110 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2 dead]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** Contract count still 0/4; the dead barrel-head is grown L4+ but the engine says none here counts — worth rechecking once we're clear.

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** I back up the verge beside her, sideways on, keeping my dagger out and my eyes on the pack until we're on the road. "Equal shares, agreed. Let's make that fire before the light goes."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Withdraw with the woman toward the ford and drover's fire

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"up on the road"},"relation":"approach","after":"backing up the verge facing the pack","quote":"I back up the verge beside her, sideways on, keeping my dagger out and my eyes on the pack until we're on the road"}]]
**Engine lines to narrator:** 1. MOVES — to up on the road, within the funnel's mouth: he stays at the funnel's mouth; no other place is reached by this step.

**Narrator:** The verge took them up out of the mud one sideways step at a time, reeds hissing against their legs, the dagger's edge still out and the pack's stare crawling along both of them the whole way. Nobody at the funnel's far end shifted from its hold. The old one in the middle half-lowered its head as the two of them gained the bank — the crowd-flattening look of a thing measuring — and let it go again. The yearling's whimper came once more across the hollow, thin, and then only the wind.

Then the road was underfoot. Grass and wheel-rut and the broad grey ribbon of the mill road running east into the last of the light, west into the dark where the bend and the alders stood. The mudcoat woman came up beside him, staff across her body, and only once they were both clear of the verge did she turn her back on the hollow.

She didn't say anything for a dozen paces. Then: "Good. That's the way — walk, don't hurry. A run tells them everything."

Behind them, faint, a sound rose from the hollow: one long, high note that broke and started again, and then a second voice joining it. Not close. Not coming after. The pack calling to whatever was left of itself.

"That's them scattering," she said. "Or calling the lame one back. Either way it's not our business before dark." She glanced at his forearm again as she walked, the sleeve dark and stiffening. "That wants cleaning at the fire, and I've nothing for it but river water. The drover will have more — they usually keep something. Half a mile to the ford, then the fire past it."

The evening was cooling fast, and the smell of wet coat and blood rode along with them on the road's wind.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t39.m84.d1.1","s":"npc.mudcoat_woman","p":"agenda","o":"clean Alaric's wound at the fire with the drover's supplies","since":{"turn":39,"minute":1078},"until":null,"visibility":"public","importance":0.5,… · scene.position {"id":"npc.mudcoat_woman","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_1","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_3","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_4","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_5","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_6","band":"LONG","cover":"none"} · scene.position {"id":"mon.wolfpack_mill_road_7","band":"LONG","cover":"none"} · memory.recorded {"memory":{"id":"m.t39.m84.ep","turn":39,"minute":1078,"text":"the funnel's mouth: {pc}: \"I back up the verge beside her, sideways on, keeping my dagger out and my eyes on the pack until we're on the road. \"Equal share… · pulse.outcome {"v":2,"turn":39,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2844,"repaired":false,"deltas":9,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 74 xp 110 lvl 2 → gold 65 hp 74 xp 110 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2 dead]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** Contract still 0/4; the pack counts as not-encounter-size, so grown-wolf kills elsewhere may be needed.

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** I walk east with her toward the ford and the drover's fire, keeping an easy pace, and ask, "That bite — do drovers really keep something for it, or do we wash and hope?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the ford and drover's fire with Marla

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the ford and the drover's fire"},"quote":"I walk east with her toward the ford and the drover's fire, keeping an easy pace, and ask, \"That bite — do drovers really keep something for it, or do we wash and hope?\""}]]
**Engine lines to narrator:** 1. MOVES — to the ford and the drover's fire, within the funnel's mouth: he stays at the funnel's mouth; no other place is reached by this step.

**Narrator:** She snorted. "Depends which drover. Some keep a crock of boiled wine and clean linen, some keep a dog that's bitten more men than wolves have. You'll know which kind soon enough."

The road unrolled eastward, wheel-ruts gone soft with the day's damp, the light lowering to copper behind the alders at their backs. She kept the pace she'd set — a walk that covered ground without hurrying — and her staff clicked and tapped the ruts like she was reading them with the end of it.

"Wash it first, and well, whatever else there is. A wolf's mouth is a filthy thing — worse than a dog's, they'll eat anything rotting on the verges." She held up her own hand briefly, flexing it. "Boiled wine in the cut if he keeps it, or strong spirits if he drinks better than he works. Then the linen. It'll sting like a new knife and ache for two days, and you'll keep the arm."

Past the bend the ground opened a little, the hedgerows pulling back to ditched fields, stubble pale where the wheat had come off. Crows were working the stubble far out, unhurried. The wind came up the road cold from the east and pushed the smell of the hollow behind them.

"Half a mile," she said, and then, quieter: "If he's the good kind, mind — the crock kind — don't let him talk you into a second dose to drink as well. Drovers put coin by for it and begrudge every drop. Fire's on the ford side, willow over it. If you see the smoke before you see the water, we're nearly there."

Down the road, low and off to the right, a thread of grey-blue smoke had just begun to rise over the hedgerow.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t40.m86.ep","turn":40,"minute":1078,"text":"the funnel's mouth: {pc}: \"I walk east with her toward the ford and the drover's fire, keeping an easy pace, and ask, \"That bite — do drovers really keep s… · pulse.outcome {"v":2,"turn":40,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2100,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 17:58; gold 65 hp 74 xp 110 lvl 2 → gold 65 hp 74 xp 110 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2 dead]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** The pack isn't pursuing, and the walk is uneventful so far; the fur pelt loot from Wolf B may still be in my inventory, worth checking at the fire.

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** I keep walking east with her toward the smoke, and ask, "Colm Wilbin — the name's familiar from the Guild. Is he someone you knew?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the drover's fire and get to know my companion

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the smoke rising over the hedgerow east"},"guide":"npc.mudcoat_woman","quote":"I keep walking east with her toward the smoke"},{"seq":2,"type":"party","act":"invite","who":"npc.mudcoat_woman","loot":null,"goods":null,"claim":null,"due":null,"priority":null,"target":null,"agreement":null,"quest":null,"combat":null,"share":null,"amount":null,"money":null,"quote":"I keep walking east with her toward the smoke, and ask, \"Colm Wilbin — the name's familiar from the Guild. Is he someone you knew?\""}]]
**Engine lines to narrator:** 1. MOVES — to the smoke rising over the hedgerow east, within the funnel's mouth: he stays at the funnel's mouth; no other place is reached by this step. / 2. PARTY — No available party action.

**Narrator:** "Wilbin." She said it like she was tasting it, staff tip keeping the rhythm on the ruts. "Fenrow way. There's Wilbins up that valley — small freehold, willows, a widow keeping it now with grand-children about her." A few more paces. "One of the lads watches the carts at the Guildside stand. Dark, quiet boy. That'd be the name you know, likely."

She glanced over at him, sideways. "But you asked it like there's more to the name than a boy and a widow. That his father, then — the one the plate belongs to?"

The smoke was thicker now, rising over the hedge where the road dropped toward water he could hear before he could see — a low talking of shallows under the wind. "Because if it's the same family," she went on, slower, "there was a Wilbin that wore a Guild plate on this stretch, years back. Before my time on the road, but the older drovers still say his name when they talk about the ford and what ran the carts at dusk in those days." She shrugged inside her coat. "Say it kindly, mind. I never heard it said any other way."

The hedge broke open ahead and the ford showed itself: brown water spread wide over gravel, willows leaning on the far bank, and past them the fire — a proper drover's fire, mounded and banked, with a low cart beside it and a shape moving at the edges of the light. A big grey dog lifted its head, and from the dark came one deep bark, and then the smell of woodsmoke and wet wool rolled across the road to meet them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t41.m88.d1.1","s":"npc.mudcoat_woman","p":"told","o":"the Wilbins live up the Fenrow valley, a small freehold by willows, a widow keeping it with grandchildren about her","since":{"turn":41,"minute":1078… · fact.asserted {"fact":{"id":"f.t41.m88.d2_2.1","s":"npc.mudcoat_woman","p":"told","o":"one of the Wilbin lads watches the carts at the Guildside stand — a dark, quiet boy","since":{"turn":41,"minute":1078},"until":null,"visibility":"p… · fact.asserted {"fact":{"id":"f.t41.m88.d3_3.1","s":"npc.mudcoat_woman","p":"told","o":"a Wilbin wore a Guild plate on this stretch years back; older drovers still speak of him kindly when they talk of the ford and the carts at dusk","… · entity.updated {"id":"npc.colm","set":{"away":{"where":null,"since":1078}}} · thread.set {"thread":{"id":"thread.t4.1","text":"the man asks after Colm Wilbin, the boy's father, once a registered Adventurer here, whose old plate they hope to find","kind":"request","status":"open","since":{"turn":4,"minute":55… · place+ loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_ford_below_the_hedgerow_with_a_drovers_fire (site, parent loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside) · place.updated {"id":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_ford_below_the_hedgerow_with_a_drovers_fire","set":{},"report":{"by":null,"how":"seen","where":null,"turn":41,"minute":1078}} · entity+ mon.ford_grey_dog a drover's d…
**Turn end:** {"at":"loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth","atName":"the funnel's mouth","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside) → loc.alderwatch.umland.mill_road_and_its_verges_alderwatch_countryside.the_funnels_mouth (the funnel's mouth < Mill Road and its verges, Alderwatch countryside); d0 17:58 → d0 18:08; gold 65 hp 74 xp 110 lvl 2 → gold 65 hp 74 xp 110 lvl 2; present ["the mill road pack denned in the hollow *[mon.wolfpack_mill_road_2 dead]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_1]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_3]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_4]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_5]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_6]","the mill road pack denned in the hollow *[mon.wolfpack_mill_road_7]","adventurer[npc.mudcoat_woman]"]
**Player's next observation:** Narrator has us at the ford fire but HUD still says funnel's mouth, 7 present; takeover keeps failing.

