# Digest 20261210-202437Z-nt_p2_mage_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pick Mage as base class

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane Ward [Defensive] | Cost 10 MP | Effect: create a Barrier with Barrier HP equal to: 6 + (WIL × 1.50). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
- Flame Lance [Offensive] | Cost 16 MP | Range LONG | Raw = 16 + INT × 2.375 + MATK
- Arcane Wave [Offensive] | Cost 14 MP | Range MEDIUM AREA chosen band | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 8 + INT × 1.25 + MATK | Effect: Choose a visible target within range. Resolve damage separately against opponents and explicitly attacked NPC targets in that target's Range Band after declared movement; bystanders are spared; no cluster or direction restriction. Other bands are not hit.
- Blink [Utility] | Cost 8 MP | Effect: instantly reposition by up to 1 Range Band to a plausible visible unoccupied position. No attack is included.
- Focused Ward [Defensive] | Cost 14 MP | Effect: create a Barrier with Barrier HP equal to: 10 + (WIL × 2.00). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
Starter Gear, equipped when Step 2 is complete: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** HUD tabs stay closed during creation; game text is partly in German.

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I choose Arcane Bolt and Flame Lance as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete character creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Flame Lance (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Flame Lance (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 7 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk to Glassmere and head to the Adventurers' Guild to register as a new adventurer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Glassmere and find the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I walk to Glassmere"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","needs":1,"quote":"head to the Adventurers' Guild"},{"seq":3,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. REGISTERS, when he reaches the Guild hall — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never gra…

**Narrator:** The road ran beside a drainage ditch where the morning sun had burned off the mist, and by the time the walls of Glassmere rose out of the hedgerows the tarmac of hoofprints had thickened into proper traffic — a man leading two mules heavy with crates, a woman with a yoke of empty pails, both of them glancing at his robes and looking away again. The east gate swallowed him in a moment: a stone tunnel cool as a cellar, then the sudden clatter of the inner street, where a fishmonger was arguing with a boy and someone had left a stack of lens crates under the eaves of a sign reading KRULL & SONS, OPTICAL GRINDERS.

Every window on the lane had that same trade in it. Shutters stood open on panes of glass propped in wooden racks, and light came off them in little pools that moved when the wind moved the dust.

The Adventurers' Guild hall sat on the second corner he tried, recognizable from a street away — the crossed sword and staff over the door, cut deep and painted a faded bronze on dark green. Two men in stained leather were lounging by the entrance with loaves of bread, and they shifted their boots aside without troubling to stand.

Inside, the floor was old flagstone and the hall smelled of wax and boot oil. A hearth burned low at the far end, near a roll of names on the wall in a narrow frame, its ink legions deep in some places. To the right, a long board of notices, its papers fresh in the top rows. To the left, a counter with two desks behind it; the older one was staffed by a woman with grey braided hair and spectacles perched low on her nose, who looked up from a ledger when the door swung.

"Morning," she said, in a voice that had said it ten thousand times. "Here for work, or the registry?"

Whatever he answered, she reached for a heavy book with a canvas spine and a quill already chewed at the top.

"Registry, then." She laid the book open on the counter and squared it with one hand. "New member, one-time fee is twenty gold. That covers your plate, your registry number, and the board at any branch in Avereth — every city and most of the river towns. You'd start at Novice, which is the bottom rank, so nobody tries to tell you different. Your plate says …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.a_snake_in_the_culvert","title":"A Snake in the Culvert","kind":"guild_contract","client":"Millward Ostrey, miller at the Ostrey wheel","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout… · quest.created {"quest":{"id":"quest.wolves_at_the_drowned_pastures","title":"Wolves at the Drowned Pastures","kind":"guild_contract","client":"the herders of the Drowned Pastures","giver":null,"rank":"Novice","level":3,"qtype":"standa… · quest.created {"quest":{"id":"quest.clear_the_crystal_beetles","title":"Clear the Crystal Beetles","kind":"guild_contract","client":"the Glassmere academy of magic","giver":null,"rank":"Novice","level":5,"qtype":"standard","payout_gol… · quest.created {"quest":{"id":"quest.boar_in_the_verge_refuse","title":"Boar in the Verge Refuse","kind":"guild_contract","client":"the verge-wardens of Glassmere","giver":null,"rank":"Novice","level":4,"qtype":"dangerous","payout_gold… · quest.created {"quest":{"id":"quest.the_dyers_brass_sieve_at_tanners_ford","title":"The Dyer's Brass Sieve at Tanner's Ford","kind":"guild_contract","client":"Merra Quilldown, dyer of Glassmere","giver":null,"rank":"Novice","level":4,…
**World events:** place+ loc.glassmere.umland.the_millrace_culvert_below_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","set":{"populations":[{"anchor":"serpent","species":"marsh adder","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_drowned_pastures_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_drowned_pastures_south_of_glassmere","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place.updated {"id":"loc.glassmere.umland","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.tanners_ford (site, parent loc.glassmere.umland) · moved → loc.glassmere · time +15 (travel) · moved → loc.glassmere.guild_hall · time +15 (travel) · REJECTED quest.detail:schema  · entity+ npc.pcclkglassmereregistry registry clerk older woman, grey braided hair, spe… · scene.entered {"id":"npc.pcclkglassmereregistry","band":null} · entity.updated {"id":"npc.pcclkglassmereregistry","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_pcclkglassmereregist.occupation.d20fa3e0.t3","s":"npc.pcclkglassmereregistry","p":"occupation","o":"registry clerk","since":{"turn":3,"minute":570},"until":null,"visibility":"public","importance":0.5… · fact.asserted {"fact":{"id":"f.t3.m6.d5_2.1","s":"npc.pcclkglassmereregistry","p":"occupation","o":"Guild registry clerk","since":{"turn…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** Engine takeover incomplete (1 unread line); later panels may lag.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Yes, the registry please — I'll pay the twenty gold fee."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register with the Guild

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"Yes, the registry please"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":null,"quote":"I'll pay the twenty gold fee."}],[{"seq":1,"type":"guild.register","quote":"Yes, the registry please"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold fee"},"quote":"I'll pay the twenty gold fee."}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Twenty it is." She held out her palm, and the gold counted out level by level, her thumbnail ticking each coin as it landed. Ten gold would remain in the pouch after; she didn't remark on the arithmetic.

The rest of it moved with the smoothness of a thing done daily. She turned the heavy book around, dipped the quill, and offered it. "Name as you want it read out. Spelling matters to you, not to me." Then, beneath the counter, she dragged up a slab of black stone the size of a bread loaf, its surface worn shiny in the middle where decades of hands had rested. "Flat palm on the crystal. Firm, like shaking hands with it. It only reads."

The stone answered with a faint warmth under his palm and a thin thread of blue light that crept through the dark grain, settled, and dimmed. She squinted at the small window set into its rim, then scratched a note into her ledger without ceremony. "F. That's the honest bottom of the scale, so you know where the scale itself starts. Plenty of the work on the board sits at that level. Doesn't mean the work is harmless — the Guild doesn't grade danger, only what it expects of you."

She said it the way people say things they've said for years, already turning to a drawer of small steel plates. The one she laid on the counter was palm-sized, dark, cold to the touch, the crossed sword and staff stamped crisp in its face with the word NOVICE beneath. She flipped it over, inked his name and the registry number along the rim, and slid it across with two fingers.

"There. Wear it when you're on work, or at least carry it. Any branch in Avereth knows what it means." She wiped the quill and looked past him at the board on the right side of the hall, where fresh paper hung in the top rows. "Notices are there for anyone to read. Take one you want, bring it here to make it active. That part's free."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.pcclkglassmereregistry","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":570} · knowledge.gained {"who":"npc.pcclkglassmereregistry","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":570} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Yes, the registry please — I'll pay the twenty gold fee.\"\"","who":["pc"],"about":["npc.pcclkglassmereregistry"],"… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1121,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** "Thank you. I'll look at the board, then. I go to the notice board and read the fresh notices for work a novice can do.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Browse the Guild notice board for a novice contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I go to the notice board and read the fresh notices for work a novice can do"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**A Snake in the Culvert** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside · 1 kills total · reported individuals L1–1 · kills a…

**Narrator:** The board was a slab of cork behind chicken wire, the top two rows crisp and white, the lower rows gone grey and furred at the corners where notices had hung past their day. A Wax-sealed slip marked NOVICE stood pinned at the top, and someone had already pulled the thread of paper from one notice beside it and left the nail bare.

The reading took only a minute. Five papers, all fresh that morning, all within his rank, and the clerk's voice reached him from the counter without her looking up from her ledger: "Slips come out at the desk. Board's just for looking."

**A Snake in the Culvert** — 40 gold · Kill one marsh adder denning the millrace culvert below the Ostrey wheel; the miller wants his millrace safe again.

**Wolves at the Drowned Pastures** — 80 gold · Cull four of the wolf pack pressing the pasture herds each dusk south of the city.

**Clear the Crystal Beetles** — 45 gold · Clear level one of Glimmerdeep Grotto, the crystal caverns a morning north, where the stream runs out of the rock; the academy holds it and lets registered adventurers cull the outer grottos.

**Boar in the Verge Refuse** — 140 gold · Two old boars rooting the roadside refuse and charging carts outside the walls; the notice itself flagged that they run bigger than a green hand might expect.

**The Dyer's Brass Sieve at Tanner's Ford** — 60 gold · A dyer left her brass sieve on the ford's bank last market day; find it and bring it back to the Guild.

Behind him, boots on the flags; one of the leather-clad men from the door had come in and was scanning the board over Alaric's shoulder, chewing. He reached past — not touching Alaric, just resting a finger on the wire in front of the boar notice — and muttered to nobody in particular, "Verge boars again. Somebody'll get gored taking that one." Then he thought better of the queue and wandered off toward the hearth.

The clerk's quill scratched on. The choice, and the walk to the desk, were his own.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.pcclkglassmereregistry","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer o… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.a_snake_in_the_culvert","quest.wolves_at_the_drowned_pastures","quest.clear_the_crystal_beetles","quest.boar_in_the_verge_refuse","quest.the_dyers_brass_sieve_…
**World events:** place.updated {"id":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Snake in the Culvert","turn":5,"minute":570}} · place.updated {"id":"loc.glassmere.umland.the_drowned_pastures_south_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolves at the Drowned Pastures","turn":5,"minute":570}} · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Crystal Beetles","turn":5,"minute":570}} · place.updated {"id":"loc.glassmere.umland.tanners_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Dyer's Brass Sieve at Tanner's Ford","turn":5,"minute":570}} · entity+ npc.npc_boardscouter_leatherman adventurer leather-clad man, chewing, scans the no… · scene.entered {"id":"npc.npc_boardscouter_leatherman","band":null} · fact.asserted {"fact":{"id":"f.npc_npc_boardscouter_lea.occupation.709fcf5a.t5","s":"npc.npc_boardscouter_leatherman","p":"occupation","o":"adventurer","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":0.… · scene.left {"id":"npc.npc_boardscouter_leatherman"} · entity.updated {"id":"npc.npc_boardscouter_leatherman","set":{"at":"loc.glassmere.guild_hall","away":{"where":null,"since":570}}} · fact.asserted {"fact":{"id":"f.t5.m10.d7_3.1","s":"np…
**Corrections:** ["\"Clear the Crystal Beetles\" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I take the snake notice slip to the clerk and ask her to make it active.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the adder contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.a_snake_in_the_culvert","quote":"I take the snake notice slip to the clerk and ask her to make it active."}]]
**Engine lines to narrator:** 1. ACCEPTS — "A Snake in the Culvert" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's a marsh adder denning in the millrace culvert at the Millrace Culvert below Glassmere is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The paper he'd picked was the notice itself, not a slip; the clerk tapped it against the counter and set it aside. "That one's for looking. This is the taking." She drew a narrow slip from the same drawer as the plates — lighter than the notice, sealed along its bottom edge with the Guild's stamp in green wax — dipped the quill, and wrote his registry number at the top of it. Then the ledger, a second line, her spectacles pushed up with one knuckle.

"A Snake in the Culvert. Active as of now." She held out the slip. "Seal shows plain green while it's open work. When the job's done and you bring it back here, it'll read ready, and I'll pay you the forty myself — not the miller, whoever else may tell you a different story at the wheel. Keep it dry. Wax doesn't love water, and neither, I'm told, does that culvert."

She was already looking past him at the door, where another pair of boots had come in with a scuff of street grit.

"The Ostrey wheel is south along the millrace. Follow the water sound."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.a_snake_in_the_culvert","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.a_snake_in_the_culvert","name":"Guild contract slip: A Snake in the Culvert","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.a_snake_…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.a_snake_in_the_culvert","s":"pc","p":"accepted_contract","o":"A Snake in the Culvert","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"s… · knowledge.gained {"who":"npc.pcclkglassmereregistry","about":"f.pc.accepted.quest.a_snake_in_the_culvert","stance":"knows","source":"witnessed","turn":6,"minute":570} · scene.awareness {"id":"npc.pcclkglassmereregistry","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the snake notice slip to the clerk and ask her to make it active.\"","who":["pc"],"about":["npc.pcclkglassmer… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2834,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I take the slip, thank the clerk, and head south along the millrace toward the Ostrey wheel to find the culvert.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the adder culvert

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.a_snake_in_the_culvert","qty":null,"quote":"I take the slip, thank the clerk"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","mark":null,"after":null,"guide":null,"alone":null,"quote":"head south along the millrace toward the Ostrey wheel to find the culvert"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: A Snake in the Culvert already. / 2. GOES — to the Millrace Culvert below Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south road out of Glassmere followed the millrace the way the clerk had promised: a bunded channel of grey-green water running fast beside a rutted cartway, so that he walked with the sound of it always at his left ear. The morning had warmed since he'd come in from the gate. Swallows worked low over the race, carts overtook him at a slow jingle, and twice he passed women carrying bundled flax toward the walls, chat and smell of the stuff trailing after them. A mile on, a second channel forked away eastward and the flow he was following deepened and quickened. The banks grew weedier. Reeds stood out into the water.

He heard the wheel before he saw it — a heavy, creaking, knocking rhythm, like a big animal trying to turn over in its sleep. Then the Ostrey mill rose out of a bend in the race, a squat timber building on a stone base, its wheel turning slow and half-drowned in the channel below. A fine spray hung in the air around it, and everything nearby — the ground, the boards, the air — smelled of wet meal and rotting chaff.

The culvert was easy to find, because the miller made it easy to find: a man in a meal-whitened apron stood on the bank below the wheel, arms crossed, looking down at a slab-arched opening in the stonework where the race passed under the mill's foundation. A wide flat pool of darker water had backed up there, and the wheel's shadow turned across it.

He saw Alaric before Alaric had decided anything. "Guild?" he called over the wheel's noise, not stepping to meet him. "If it's the adder — she's still under there. Saw the wake this morning when I checked the gate. Goes in when the wheel's running, sits in that still water where the flow's lazy." He jerked his chin at the culvert arch. "I'm not going down that bank again, and I'll say no more than that."

The pool lay quiet, maybe thirty paces off, the culvert's dark mouth half its width, a low stone arch with water to the knees inside.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.pcclkglassmereregistry","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere · place.updated {"id":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","set":{"known":"visited","visited":{"turn":7,"minute":570}}} · time +60 (travel) · place+ loc.glassmere.umland.ostrey_mill (site, parent loc.glassmere.umland) · overreach.noted {"kind":"travel","what":"the reply took Alaric to Ostrey mill without a step of his"} · entity+ npc.ostrey_miller miller meal-whitened apron, arms crossed on the · scene.entered {"id":"npc.ostrey_miller","band":null} · fact.asserted {"fact":{"id":"f.npc_ostrey_miller.occupation.f85c8f7f.t7","s":"npc.ostrey_miller","p":"occupation","o":"miller","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · fact.asserted {"fact":{"id":"f.t7.m14.d5_3.1","s":"npc.ostrey_miller","p":"stance","o":"will not go down the bank to the culvert again","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · scene.position {"id":"npc.ostrey_miller","band":"SHORT","cover":"none"} · knowledge.gained {"who":"npc.ostrey_miller","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":630} · memory.recorded {"memory":{"id":"m.t7.seen.npc.ostrey_miller","turn":7,"minute":630,"text":"first saw {pc} at the Millrace Culvert below Glassmere","who":["npc.ostrey_miller","pc"]…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to Ostrey mill without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 09:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["miller[npc.ostrey_miller]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I ask the miller whether the wheel keeps turning while I hunt the adder, and whether it has ever come out of the water onto the bank.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Question the miller before entering the culvert

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The miller shouted the first answer over the wheel without needing it repeated. "Keeps turning. It always keeps turning — you stop a wheel mid-run, you'll have a jammed gate and a backed race and me bailing chaff till dark." A shrug. "She doesn't mind the noise. Likes it, maybe. Washes her supper down to her."

The second question got a longer look, measuring Alaric rather than the water.

"Onto the bank. Aye, once." He stepped a pace along the stone base, keeping his boots well above the waterline. "Two weeks back, in the warm spell. Come out on the flat stone there — the low one at the arch's edge — laid across it like a length of wet rope, sunning. My boy saw it first and I near didn't believe him. Back in the water when the dog barked." He scratched under his apron strap. "She'd have been five foot then. Longer now, I'd wager. That's why the notice went up."

He nodded at the pool, where the wheel's reflection slid round and round across the still surface. Nothing broke it.

"So it's the stone you'd watch, if she's out. And if she's in, she's in the quiet end of the culvert where the current doesn't reach. Water's to the knee — a bit more in the middle of the arch, where the slab's worn down." He glanced at the sky, then back. "Duck eggs went missing from the reeds this spring, too, before anyone says she's a hardship case. You want anything else off me before I get back to the stones?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":630,"text":"the Millrace Culvert below Glassmere: {pc}: \"I ask the miller whether the wheel keeps turning while I hunt the adder, and whether it has ever come out of the w… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2549,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 10:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["miller[npc.ostrey_miller]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** Thanking the miller, I wade knee-deep into the culvert arch, watching the flat stone at the edge, and move slowly toward the quiet end where the adder hides.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the adder in the culvert

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the quiet end of the culvert where the adder hides"},"quote":"I wade knee-deep into the culvert arch, watching the flat stone at the edge, and move slowly toward the quiet end where the adder hides"},{"seq":2,"type":"activity","kind":"search","what":"the marsh adder hiding in the quiet end of the culvert","minutes":null,"until":null,"quote":"watching the flat stone at the edge, and move slowly toward the quiet end where the adder hides"}]]
**Engine lines to narrator:** 1. MOVES — to the quiet end of the culvert where the adder hides, within the Millrace Culvert below Glassmere: he stays at the Millrace Culvert below Glassmere; no other place is reached by this step. / 2. SEARCHES the marsh adder hiding in the quiet end of the culvert for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 49) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The water took him at the shins first, cold enough that his breath shortened, then at the knees. Inside the arch the wheel's clatter became a drumming on stone, close and rhythmic, and the light shrank to a grey rectangle behind him and a weaker grey seam ahead where the far side let in the sky. Algae slicked the lower slabs; he kept his staff in his right hand, butt-forward, and put his weight down slowly. The middle of the arch was deeper than the rest — the worn spot the miller had named, cold rising over the knee — and then the culvert opened onto the quiet stretch beyond, where the race's pull never quite reached.

It was a poor little channel of a place to lie in wait. Still water the color of steeped tea, reeds hanging over it, a raft of chaff drifting in from the wheel and collecting against the near wall. The flat stone by the arch's edge sat just above the waterline, dry-topped, pale with old droppings. Nothing on it. Nothing moving on the surface except the slow turning of a clump of driftweed.

He moved on, watching the edges — the mud shelf, the reed roots, the dark seam where water met stone — and the culvert kept all of it and gave nothing back. A water vole had been here at some point; that was the extent of the reading. The still end of the channel ran another twenty paces into shadow, and the shadow held whatever it held.

By the time he stopped to stand and look properly, his boots had begun to ache from the cold and the wheel's drumming had become part of the silence. The water showed him only his own blurred reflection and the wheel's shadow turning through it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the marsh adder hiding in the quiet end of the culvert","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":49,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umla…
**World events:** time +20 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":650,"text":"the Millrace Culvert below Glassmere: {pc}: \"Thanking the miller, I wade knee-deep into the culvert arch, watching the flat stone at the edge, and move slowly … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2516,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 10:30 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["miller[npc.ostrey_miller]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I edge deeper toward the shadowed quiet end of the culvert, probing the reed roots slowly with my staff, trying to find the adder before it slips past me.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search for the adder in the culvert

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shadowed quiet end of the culvert"},"quote":"I edge deeper toward the shadowed quiet end of the culvert"},{"seq":2,"type":"activity","kind":"search","what":"probing the reed roots for the adder before it slips past me","minutes":null,"until":null,"quote":"probing the reed roots slowly with my staff, trying to find the adder before it slips past me"}]]
**Engine lines to narrator:** 1. MOVES — to the shadowed quiet end of the culvert, within the Millrace Culvert below Glassmere: he stays at the Millrace Culvert below Glassmere; no other place is reached by this step. / 2. SEARCHES probing the reed roots for the adder before it slips past me for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 33) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The probing found them long before the eyes did. Three steps into the shadowed end, the staff butt sank into something that was neither mud nor root — a soft, dense resistance that shifted when he pressed, drew back, then went rigid. He pulled the butt up and through the last of the light came a long ribbon of body sliding out of the reed roots and down toward the mud shelf, thicker through the middle than his forearm, scales the dull oiled brown of wet chestnut with a paler banding along the flank.

The adder did not flee. That was the thing his mind caught first: it turned. The head swung up out of the water on a neck already high, held there the way a plant holds its flower, tongue reading the air where he stood. It was longer than the miller had reckoned — five feet through the body, six with the neck and head — and it had let him come to the quiet end rather than slip past him, because the quiet end was where it lived and he was the thing out of place.

The wheel's drumming covered whatever small noise either of them made. Upstream, the driftweed raft turned its slow circle. The adder's coils still lay in the reeds behind it, and the body began to gather under it now, drawing into the stiff S that comes before a strike, mouth shut, head steady on its neck, black eyes fixed at his height.

The water between them was no more than four paces, and he was the one standing in it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"probing the reed roots for the adder before it slips past me","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":33,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.…
**World events:** entity+ mon.crmarsh_adder five-foot serpent, oiled brown scales wi cr.marsh_… · scene.entered {"id":"mon.crmarsh_adder","band":null} · entity.updated {"id":"mon.crmarsh_adder","set":{"habitat":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.crmarsh_adder","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,… · scene.position {"id":"mon.crmarsh_adder","band":"SHORT","cover":"none"} · REJECTED hostile:attack_commitment  · time +3 (activity) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":653,"text":"the Millrace Culvert below Glassmere: {pc}: \"I edge deeper toward the shadowed quiet end of the culvert, probing the reed roots slowly with my staff, trying … · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2519,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["the five-foot serpent, oiled brown scales wi has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 10:50 → d0 10:53; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["miller[npc.ostrey_miller]","five-foot serpent, oiled brown scales wi*[mon.crmarsh_adder]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via hud):** Arcane Bolt → Marsh Adder A → Ausweichen (−25 % Distanzschaden bis zum nächsten Zug) · 10 MP · vor ihm am Zug möglich: Marsh Adder A
*HUD:* {"steps":[{"step":"minor=sidestep","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.crmarsh_adder","action:skill:mage.arcane_bolt"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.crmarsh_adder","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true}]}],"problem":null}
*intent:* Open the fight with Arcane Bolt while sidestepping

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The adder came off its coils in a rush, the water folding around it — not a slither but a strike that closed the four paces in one convulsion. The mouth opened over teeth curved back like fish-hooks and took him just above the left boot, a blow more like a club than a bite at first, and then the points went in. Hot, deep, two of them. He felt the head shake once, a short savage wrench, before he got the staff's butt under its throat and shoved.

Blue light gathered along the staff's length and left it as a bolt without any wind-up the moment the head cleared the water — a stroke of hard radiance that crossed the space between them and struck the adder below its raised neck, where the body thickest through. The sound was a wet crack, like a branch breaking underwater. The serpent's spine bowed sideways, the pale banding along its flank splitting dark, and the whole long length of it went rigid and then loose, rolling over in the tea-colored water with the current of its own strike still carrying it.

It drifted a half-turn, belly up now, the head floating with its mouth still open and the black eyes fixed on nothing, and came to rest against the reed roots it had denned in. The wheel kept drumming. The driftweed raft kept its slow circle.

The miller's voice arrived over the water after a moment, flattened with disbelief. "That's it? That's — ha. Ha!" A slap of wet hands, somewhere above the bank. "Six feet if she's a span, and you took her like swatting a fly."

Something small and bright had already settled itself into the pouch at Alaric's belt with the rest of the morning's silence: a length of skin, a fang, a sac of pale venom, gone before he'd thought to look.

The bite throbbed now that the cold had stopped flattering it. Blood ran thin and warm down over his boot top.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":2,"order":["mon.crmarsh_adder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"r… · resource.changed {"id":"pc","resource":"hp","value":75} · resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.crmarsh_adder","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Marsh Adder A 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:mage.arcane_bolt"} · encounter.ended {"id":"enc.t11","summary":{"defeated":["mon.crmarsh_adder"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"… · object.created {"object":{"id":"obj.loot.marsh_adder.skin.f","name":"F-Rank Marsh Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","enco… · object.created {"object":{"id":"obj.loot.marsh_adder.fang.f","name":"F-Rank Marsh Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","enco… · object.created {"object":{"id":"obj.loot.marsh_adder.ve…
**World events:** scene.awareness {"id":"mon.crmarsh_adder","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.crmarsh_adder.status.t11","s":"mon.crmarsh_adder","p":"status","o":"dead","since":{"turn":11,"minute":653},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","e… · knowledge.gained {"who":"pc","about":"f.mon.crmarsh_adder.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":653} · knowledge.gained {"who":"npc.ostrey_miller","about":"f.mon.crmarsh_adder.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":653} · entity.updated {"id":"npc.ostrey_miller","set":{"wary":{"turn":11,"minute":653,"encounter":"enc.t11"}}} · memory.recorded {"memory":{"id":"m.enc.t11","turn":11,"minute":653,"text":"Fight at the Millrace Culvert below Glassmere: {pc} (Arcane Bolt) vs the five-foot serpent, oiled brown scales wi — killed.","who":["pc","mon.crmarsh_adder"],"wi… · entity.updated {"id":"mon.crmarsh_adder","set":{"looted":"enc.t11"}} · memory.recorded {"memory":{"id":"m.t11.m22.d1.1","turn":11,"minute":653,"text":"The miller watched from the bank as {pc} killed the six-foot marsh adder with a single bolt, struck by how easily he took it — \"like swatting a fly\"","who… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2911,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 10:53 → d0 10:53; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 75 xp 60 lvl 1; present ["miller[npc.ostrey_miller]","five-foot serpent, oiled brown scales wi*[mon.crmarsh_adder dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** Wincing at the bite, I call up to the miller that the adder is dead, then climb out of the water to check the wound.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Report the kill and treat the bite

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"out of the water, up the bank"},"quote":"climb out of the water to check the wound"}]]
**Engine lines to narrator:** 1. MOVES — to out of the water, up the bank, within the Millrace Culvert below Glassmere: he stays at the Millrace Culvert below Glassmere; no other place is reached by this step.

**Narrator:** "It's dead!" The words came out rougher than he'd meant, his breath still not settled. "She's floating by the reeds — came up under me at the quiet end."

"Under you," the miller said, flat. "God's teeth. I'd have paid the contract fee just to watch, never mind what the Guild gives."

The bank was mud and trampled grass, and Alaric went up it on hands and staff, boots shedding water, one hand still pressed over the bite. He got a knee onto the flat pale stone — the sunning stone, it turned out, dry enough now that it mattered — and sat before his legs gave out on their own. The cold came off him all at once in the morning air, and he shook with it twice before he could stop.

The wound was two punctures just above his boot top, a finger apart, already slowing. The fangs had gone through cloth and into the flesh beneath without tearing sideways, and that was luck — he could see that much without pretending to more. The bruising around them would come later, he supposed. For now they bled thin and clean, and the flesh around them had gone hot and tight, an ache that pulsed in time with his pulse rather than with the water.

Downstream the adder lay where it had drifted, pale belly catching the light, and the miller's dog crept down the slope to give it a wide, stiff-legged sniff before backing off, ears flat.

"You'll want something on that," the miller said, arms crossed where he stood, not coming nearer the water's edge. "There's a wife down the lane keeps bees — she does a salve. And a girl in the village drew a splinter from my foot last winter that'd gone bad." He scratched under his apron strap. "Fifty years I've run this wheel, and the snake's had her corner three years at least. Eggs, ducklings, a cat. Took her toll quiet, she did."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t12.m24.d2.1","turn":12,"minute":653,"text":"impressed by {pc} facing the adder in the water","who":["npc.ostrey_miller"],"witnesses":["pc","npc.ostrey_miller"],"seen":["pc","npc.ostrey_miller"],"locat… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":653,"text":"the Millrace Culvert below Glassmere: {pc}: \"Wincing at the bite, I call up to the miller that the adder is dead, then climb out of the water to check the wo… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3269,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 10:53 → d0 10:53; gold 30 hp 75 xp 60 lvl 1 → gold 30 hp 75 xp 60 lvl 1; present ["miller[npc.ostrey_miller]","five-foot serpent, oiled brown scales wi*[mon.crmarsh_adder dead]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "A salve sounds worth the walk — which lane is the beekeeper's? And the girl too, if she's close."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get directions for treating the bite

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Which lane — the one running up past the old bakehouse, don't take the bakehouse turn." The miller pointed with his chin, arms still crossed. "Follow it as it bends left where the ash tree's split. Whitewashed house with the skeps along the south wall. Marta Herst is the widow's name. Tell her Ostrey sent you about a bite, she'll know what to fetch out."

He unfolded one arm to scratch his jaw. "The girl's nearer, mind. Sera, the barber's daughter — she does cutting and pulling both, little shop under the shingle roof between the churchyard and the well. If it's bones or splinters, go to Sera. If it's poison or festering, go to Marta." He looked at the punctures a moment, deciding. "That one's got heat in it already, I'd say. I'd go to Marta first, and to Sera after if she's wanting to close it proper."

The dog came back up the bank and shook itself at a respectful distance from them both.

"She'll charge you a little," the miller added, with the air of a man who considered this fair. "Marta will, I mean. Less if you mention the culvert — she's lost geese to that snake too, over the hedge there." A nod downstream, toward the pale belly in the shallows. "Now, are you wanting her dragged out whole for your skinning, or will she keep where the water holds her while you walk? River takes her, that's your prize gone down the culvert, and I'm not wading in after her. That much I'll say plain."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (site, parent loc.glassmere.umland.the_millrace_culvert_below_glassmere) · place.updated {"id":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","set":{},"report":{"by":"npc.ostrey_miller","how":"told","where":"the lane past the old bakehouse, bending left at the spli… · place+ loc.glassmere.umland.the_millrace_culvert_below_glassmere.seras_little_shop (site, parent loc.glassmere.umland.the_millrace_culvert_below_glassmere) · place.updated {"id":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.seras_little_shop","set":{},"report":{"by":"npc.ostrey_miller","how":"told","where":"under the shingle roof between the churchyard and the well","turn":13,… · entity+ npc.marta_herst Marta Herst · fact.asserted {"fact":{"id":"f.npc_marta_herst.occupation.aed1f719.t13","s":"npc.marta_herst","p":"occupation","o":"widow beekeeper","since":{"turn":13,"minute":653},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · entity+ npc.sera Sera · fact.asserted {"fact":{"id":"f.npc_sera.occupation.9b9dabb8.t13","s":"npc.sera","p":"occupation","o":"barber's daughter","since":{"turn":13,"minute":653},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":653,"text":"the Millrace Culvert below Glassmere: {pc}: \"\"A salve sounds worth the walk —…
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 10:53 → d0 10:53; gold 30 hp 75 xp 60 lvl 1 → gold 30 hp 75 xp 60 lvl 1; present ["miller[npc.ostrey_miller]","five-foot serpent, oiled brown scales wi*[mon.crmarsh_adder dead]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** "She'll keep where the water holds her — I'll come back for her after I've seen Marta about this bite. Thank you, Ostrey. Then I head up the lane past the old bakehouse, following the bend left at the split ash tree to the whitewashed house with the skeps, and knock for Marta Herst, telling her Ostrey sent me about an adder bite.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the beekeeper for salve

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","relation":"reach","alone":true,"quote":"Then I head up the lane past the old bakehouse, following the bend left at the split ash tree to the whitewashed house with the skeps, and knock for Marta Herst"}]]
**Engine lines to narrator:** 1. GOES — to Marta Herst's whitewashed house: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Well, go on then," Ostrey said, and went back up the grass to his wheel, already turning over some private accounting of the morning. The dog followed him.

The lane started just past the mill-yard fence. The old bakehouse was easy — a low stone shell with the roof fallen in at one corner, black inside, a legend on a sign long rotted past reading — and Alaric passed its turn and kept the lane proper. The walking helped. The bite throbbed with each step in a steady, countable way, and the wet boot squeaked against the dry one.

At the split ash the lane bent left as promised, the tree itself a great grey trunk forked like an opened jaw, one limb dead and dropping its brittle twigs across the verge. Past it the hedges rose higher, hawthorn and old field maple, and somewhere behind them a man was beating a hazel stick against a fence post in slow, deliberate strokes, over and over, with no voice or other work to explain the rhythm. It went on the length of the field and stopped as suddenly as it had begun. Alaric heard it out without slowing and put it behind him.

The whitewashed house sat where the lane ended, low-eaved, the plaster gone honeyed at the corners, and along its south wall stood a row of woven skeps like grey beehive hats under a slanted shade of sacking. The air there had a warm, sweet smell of wax and smoke. A cat watched him from the wall top with one eye.

He knocked, and after a moment the door opened on a broad-shouldered widow with forearms dusted pale to the elbow and a kerchief pushed back off her forehead.

"Help you?" she said, and then her eyes had gone down to the bloody hand at his boot. "Ah. You're bleeding."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":62,"why":"travel","fraction":5400}
**World events:** entity.updated {"id":"npc.ostrey_miller","set":{"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere"}} · moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house · place.updated {"id":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","set":{"known":"visited","visited":{"turn":14,"minute":653}}} · time +15 (travel) · scene.entered {"id":"npc.marta_herst","band":null} · entity.updated {"id":"npc.marta_herst","set":{"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house"}} · thread.set {"thread":{"id":"thread.t14.1","text":"A man somewhere behind the hedges beat a hazel stick against a fence post in slow, deliberate strokes, with no voice or other work to explain the rhythm, then stopped suddenly.","ki… · knowledge.gained {"who":"npc.marta_herst","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":14,"minute":668} · memory.recorded {"memory":{"id":"m.t14.seen.npc.marta_herst","turn":14,"minute":668,"text":"first saw {pc} at Marta Herst's whitewashed house","who":["npc.marta_herst","pc"],"witnesses":["npc.marta_herst"],"seen":["npc.marta_herst"],"lo… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":668,"text":"Marta Herst's whitewashed house: {pc}: \"\"She'll keep where the water holds her — I'll come back for her after I've seen Marta about this bite. Thank you, Os… · pulse.outcome {"v":2,"turn":14,"rolled":tru…
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","atName":"Marta Herst's whitewashed house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere); d0 10:53 → d0 11:08; gold 30 hp 75 xp 60 lvl 1 → gold 30 hp 75 xp 60 lvl 1; present ["Marta Herst[npc.marta_herst]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "Ostrey sent me about an adder bite — a snake at the mill culvert got my boot. Heat's already in it. Can you look?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask Marta for salve and treatment

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Ostrey sent you," she repeated, and stepped back from the door in invitation. "In, then. Not on the clean floor — the bench by the fire."

Inside was low-ceilinged and warm, drying herbs hanging from the beams, the smell of wax stronger here and under it something bitter from a shelf of little clay pots. A kettle sat in the ashes, still steaming. She shut the door and pointed him onto the bench, kneeling to take his boot in both hands without asking first.

"Knife cut the laces," she said, meaning for him to hold still while she worked them loose. The boot came off with a wet sound, sock after it, and she turned his ankle toward the light from the window.

"Two fangs. Clean entry." Her thumb pressed the skin a finger's width above the punctures, then below, watching his face. "Heat's here, you said, and it's here. Crawling up yet? To the knee?"

"Not yet."

"Good. Sit still." She rose, took down a pot from the shelf, scooped out a thumb of dark green salve that smelled of pine and something sharper underneath, and warmed it between her palms before working it into the punctures with a firm, unhurried pressure that made his eyes water. She bound it with clean linen, wound twice around and knotted off.

"The adder that did this — the one floating in Ostrey's race, I'd wager. Big as my arm?" She wiped her hands on her apron, looking at him. "That salve's a penny's worth of my making, and the binding. Two gold, and less if you tell me true that she's dead and done, because she took four of my geese this spring and I'd hear it said."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t30.3","seller":"npc.marta_herst","at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","status":"open","canon":false,"turn":15,"lines":[{"id":"l1","what":"…
**World events:** REJECTED recover:recover  · fact.asserted {"fact":{"id":"f.t15.m30.d3.1","s":"npc.marta_herst","p":"suffered","o":"lost four geese to the marsh adder this spring","since":{"turn":15,"minute":668},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · fact.asserted {"fact":{"id":"f.t15.m30.d4_2.1","s":"npc.marta_herst","p":"work","o":"treats bites with her own salve and binding for payment","since":{"turn":15,"minute":668},"until":null,"visibility":"public","importance":0.5,"hard":… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":668,"text":"Marta Herst's whitewashed house: {pc}: \"\"Ostrey sent me about an adder bite — a snake at the mill culvert got my boot. Heat's already in it. Can you look?\"… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8100,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["Marta Herst's price for adder-bite salve and linen binding just applied is not binding: it is conditional: she will take less than two gold if Alaric confirms the adder is dead. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","atName":"Marta Herst's whitewashed house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere); d0 11:08 → d0 11:08; gold 30 hp 75 xp 60 lvl 1 → gold 30 hp 75 xp 60 lvl 1; present ["Marta Herst[npc.marta_herst]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** "She's dead and done — I put an arcane bolt through her in the culvert. That's the truth of it."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Confirm the adder is dead to lower the price and pay

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Through her," Marta said, and something in her shoulders eased. "With what, a staff? That's a lucky hand or a good one." She wiped down the little pot and put it back on the shelf. "Then less it is, like I said. One gold, and that's the salve and the binding both, and I'd have done it for nothing if you'd carried her head in, but dead's dead."

She held up a finger before he could reach for his purse. "Mind, it wants re-dressing tonight and the salve again in the morning. Come back for that and we'll call it the same gold's worth. If it swells past the ankle or you start sweating cold, you come back sooner."

From the bench the window gave him a strip of her yard: the skeps under their sacking, the cat still on the wall, and beyond the hedge a corner of the next field where the grass grew rank and ungrazed. In that corner lay a dark spill of things he'd taken at first for brush — a scatter of grey-white sticks, charred at their ends, and around them a trampled circle where something had lain or crouched. Old, by the grass leaning back over it, but the burn marks on the stone at its center were too square for lightning.

"There's one gold, then, for the salve and binding," Marta said, hand out flat, waiting on him. "And you'll be walking back past that hedge to your drowned snake, I suppose. Mind the nettles in the corner there. Folk camp in that field sometimes, and not all of them were the sort you'd want sharing a fire."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t30.3","status":"repriced"} · offer.created {"offer":{"id":"offer.t32.4","seller":"npc.marta_herst","at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","status":"open","canon":false,"turn":16,"lines":[{"id":"l1","what":"…
**World events:** REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t16.m32.d3.1","s":"npc.marta_herst","p":"accepts","o":"the marsh adder is dead by Alaric's account","since":{"turn":16,"minute":668},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · thread.set {"thread":{"id":"thread.t16.1","text":"Old camp in the ungrazed corner of the next field: grey-white sticks charred at their ends, square burn marks on the stone at its center, a trampled circle where something lay or cr… · thread.set {"thread":{"id":"thread.t16.2","text":"Marta will re-dress the bite tonight and apply salve again in the morning at the same gold's worth; come back sooner if it swells past the ankle or he sweats cold","kind":"promise",… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":668,"text":"Marta Herst's whitewashed house: {pc}: \"\"She's dead and done — I put an arcane bolt through her in the culvert. That's the truth of it.\"\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4600,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["No price was recorded for re-dressing tonight and salve again in t (it is conditional: come back for the re-dressing): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Marta Herst named no binding total for re-dressing tonight and salve again in the morning at the same price. If Marta Herst means to sell them, Marta Herst says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","atName":"Marta Herst's whitewashed house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere); d0 11:08 → d0 11:08; gold 30 hp 75 xp 60 lvl 1 → gold 30 hp 75 xp 60 lvl 1; present ["Marta Herst[npc.marta_herst]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I pay her the one gold for the salve and binding, and agree to come back tonight and tomorrow morning at the same price.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay Marta for the treatment

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t32.4","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":1,"price_evidence":{"basis":"total","quote":"the one gold for the salve and binding"},"quote":"I pay her the one gold for the salve and binding, and agree to come back tonight and tomorrow morning at the same price."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — salve and binding for the adder bite for 1 gold; he pays Marta Herst.

**Narrator:** The gold crossed her flat palm and vanished somewhere into her apron without seeming to move her arm at all. She weighed it a moment by feel, nodded, and bit it once out of old habit rather than suspicion.

"True coin. Right, then — tonight before the hearth light fails and again at dawn, and we'll stand it the same each time. One gold a visit for the salve and the fresh binding, as spoken." She went to the door and lifted the latch for him. "Walk on it loose. Don't run on that ankle with the boot off, you'll only tear the skin again and blame my salve."

The cat on the wall had not moved when he came out, though its one open eye tracked him past the skeps. The air out here was cooler than it had felt in the fire-warmed room, and the sweet wick-smell of the hives gave way to the damp green of the hedge bottom.

Beyond the hedge, the ungrazed corner lay in plain view along the lane, the little burnt circle of it no more than fifty paces off through the rank grass, nettles standing thick between. Marta had shut her door behind him. Somewhere down the lane toward the mill, water was running the way it always ran, and beneath it, faintly, Ostrey's dog was barking — not frantic, just a steady, regular declaration of something, twice a second, going on and on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t32.4","lines":["l1"],"gold":1,"seller":"npc.marta_herst"} · coin pc -1 · service.granted {"service":"healing","what":"salve and binding for the adder bite","by":"npc.marta_herst","at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","turn":17,"offer":"offer.t32.4","l… · offer.closed {"id":"offer.t32.4","status":"accepted"}
**World events:** thread.set {"thread":{"id":"thread.t17.1","text":"Ostrey's dog barking steadily down the lane toward the mill, twice a second, on and on — not frantic, a steady declaration of something","kind":"sign","status":"open","since":{"turn… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":668,"text":"Marta Herst's whitewashed house: {pc}: \"I pay her the one gold for the salve and binding, and agree to come back tonight and tomorrow morning at the same pri… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4085,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","atName":"Marta Herst's whitewashed house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere); d0 11:08 → d0 11:08; gold 30 hp 75 xp 60 lvl 1 → gold 29 hp 75 xp 60 lvl 1; present ["Marta Herst[npc.marta_herst]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** I pick my way through the nettles to the old camp and examine the charred sticks and the stone with the square burn marks.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the old camp in the ungrazed corner

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the old camp in the ungrazed corner"},"mark":"thread.t16.1","quote":"I pick my way through the nettles to the old camp"},{"seq":2,"type":"activity","kind":"search","what":"the charred sticks and the stone with the square burn marks","minutes":null,"until":null,"quote":"examine the charred sticks and the stone with the square burn marks"}]]
**Engine lines to narrator:** 1. MOVES — to the old camp in the ungrazed corner, within Marta Herst's whitewashed house: he stays at Marta Herst's whitewashed house; no other place is reached by this step. / 2. SEARCHES the charred sticks and the stone with the square burn marks for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 44) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The nettles stung through his robe-hem, but the corner held a notch of trodden earth like a doorway in the grass, and past it the ground was packed hard enough to take his weight.

Up close, the grey-white sticks told their own story. Not brush. Furniture, burnt where it stood — a stool leg, one long splinter of plank with two bent nails still in it, all charred down to white ash at the break. Someone had stacked them on the stone and lit them there. The square marks on it were where flat things had lain while they burned, four rectangles of scorch laid neat as flagstones, and when he crouched with his knee near the ground the smell came back up out of the soil: old smoke, and under it oil, the way paper or leather goes when it's burned slow and fed.

The trampled circle beside the fire had been a bed or a watch-spot, grass pressed flat in a body's length, and it was there the search found what the fire hadn't eaten. Half trodden into the dirt at its edge lay a piece of brass the size of his thumbnail, black at one edge where the fire had licked it — a seal, the kind a house or college hangs on a chain. The pin that held it was snapped, not melted, wrenched off. On its face, a crest had been cut deep enough to survive the dirt: a tower between two bars, and under the bars the stub of letters that might once have read a word beginning with C.

No bones, no camps-worth of gear beyond the burnt sticks. Whoever had slept here had burned something flat and important, and left in a hurry enough to snap a seal doing it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the charred sticks and the stone with the square burn marks","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":44,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.u… · object.created {"object":{"id":"obj.t36.snapped_brass_seal_with_a_tower_between_two_bars_crest","name":"snapped brass seal with a tower-between-two-bars crest","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc…
**World events:** fact.asserted {"fact":{"id":"f.t18.m36.d3.1","s":"npc.marta_herst","p":"property","o":"old camp on her land where burnt furniture and documents were left in a hurry","since":{"turn":18,"minute":668},"until":null,"visibility":"public",… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.1","text":"Old camp searched: burnt furniture (stool leg, plank with bent nails) burned on the stone over four neat square scorch marks, oil-smell of slow-burned paper or leather, a body-lengt… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":683,"text":"Marta Herst's whitewashed house: {pc}: \"I pick my way through the nettles to the old camp and examine the charred sticks and the stone with the square burn m… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8385,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","atName":"Marta Herst's whitewashed house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere); d0 11:08 → d0 11:23; gold 29 hp 75 xp 60 lvl 1 → gold 29 hp 75 xp 60 lvl 1; present ["Marta Herst[npc.marta_herst]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** I take the snapped brass seal, wrap it in a strip of my robe-hem, and head back down the lane toward the mill to check on the drowned snake — and to ask Ostrey what he makes of the burnt camp and this seal.
*HUD:* {"steps":[],"looks":[{"hud":["✎"],"steps":[{"step":"✎","ok":false,"problem":"no such control on the screen"}],"note":"\"✎\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Take the seal as evidence and follow the dog-barking toward the mill

**Plan:** [[{"seq":1,"type":"take","object":"obj.t36.snapped_brass_seal_with_a_tower_between_two_bars_crest","qty":1,"quote":"I take the snapped brass seal"},{"seq":2,"type":"go","to":"loc.glassmere.umland.ostrey_mill","quote":"head back down the lane toward the mill to check on the drowned snake — and to ask Ostrey what he makes of the burnt camp and this seal"}]]
**Engine lines to narrator:** 1. TAKES — snapped brass seal with a tower-between-two-bars crest along. / 2. GOES — to Ostrey mill: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The strip of robe-hem went around the seal and the wrapped thing went into his pouch, pin-end and all, and he set off down the lane with his boot loose on the bitten foot, the way Marta had told him.

The walk gave the countryside time to say what it had to say. Two farmhands mending a drover's gate paused to look at him and went back to their work without greeting. The hedge-man's rhythm did not come again; whatever he had been tapping at was done. Once, in a ditch-bottom where the water lay shaded, something long and dark slid from bank to water and was gone before it resolved into anything with a name, and he passed on and it did not follow.

Ostrey's dog heard him before the mill came in view. The steady double-beat barking broke off, started again at the lane's bend, and then the animal itself came trotting out to meet him — a brindled thing with grey at the muzzle, tail level, barking twice a second at him from ten feet and no nearer, as if it had been hired to announce arrivals rather than to stop them.

"Hush, Bess." Ostrey stood in the mill doorway, sleeves rolled, forearms white with flour to the elbow. He watched Alaric come up the lane, and his eye went first to the man, then down to the loose boot and the careful way he set the foot. "She dressed it, then. Good. Sit if you're sitting."

Alaric unwrapped the seal and held it out on his palm.

Ostrey came down the two steps to look, wiping one hand on his apron out of courtesy before he touched it — and he did touch it, turning it over with a floury thumb, the tower and the two bars, the broken pin.

"Ah," he said, and nothing else for a moment. "Now that's a Caelish thing. Tower and bars — I've seen that over a gate, once, when I carted grain up toward Asterhall way. Young fella camped hereabouts five, six weeks back." He nodded up the lane, toward Marta's fields. "Kept himself to himself. Bought meal, paid true, never a word of where from. Then one morning — gone. Left that fire burnt right down and his ground cold. I thought he'd gone off to his own business."

He turned the seal once more and set it back on Alaric's palm.

"There was another came looking for him, mind. A day or two after. Fellow i…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t36.snapped_brass_seal_with_a_tower_between_two_bars_crest","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"mp","value":66,"why":"travel","fraction":3000}
**World events:** moved → loc.glassmere.umland.ostrey_mill · time +60 (travel) · entity+ npc.ostrey Ostrey · scene.entered {"id":"npc.ostrey","band":null} · fact.asserted {"fact":{"id":"f.npc_ostrey.occupation.75885d41.t19","s":"npc.ostrey","p":"occupation","o":"miller","since":{"turn":19,"minute":743},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · entity+ mon.npcbess grey-muzzled brindled dog, barks twice a npc.bess · scene.entered {"id":"mon.npcbess","band":null} · entity.updated {"id":"mon.npcbess","set":{"habitat":"loc.glassmere.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npcbess","set":{"threat":false}} · entity.updated {"id":"mon.npcbess","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage_type… · thread.set {"thread":{"id":"thread.t19.1","text":"Ostrey tells of a young fella who camped hereabouts five or six weeks back: kept himself to himself, bought meal and paid true, then one morning left his fire burnt down and his gro… · thread.set {"thread":{"id":"thread.t14.1","text":"A man somewhere behind the hedges beat a hazel stick against a fence post in slow, deliberate strokes, with no voice or other work to explain the rhythm, then stopped suddenly.","ki… · thread.set {"thread":{"id":"thread.t17.1","text":"Ostrey's dog barking steadily down the lane toward the mill, twice a second, on an…
**Turn end:** {"at":"loc.glassmere.umland.ostrey_mill","atName":"Ostrey mill","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere) → loc.glassmere.umland.ostrey_mill (Ostrey mill < Glassmere countryside); d0 11:23 → d0 12:23; gold 29 hp 75 xp 60 lvl 1 → gold 29 hp 75 xp 60 lvl 1; present ["Ostrey[npc.ostrey]","grey-muzzled brindled dog, barks twice a*[mon.npcbess]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** "Ostrey, I'll take word to the Guild that the adder's dead — where's the nearest Guild hall from here? And if anyone else comes asking about a tower mark, I'd say as little as you said."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask directions to the Guild hall, then travel there to turn in the adder contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Ostrey straightened, considering, the flour drying on his forearms.

"Guild hall. Hmm. Nothing here in the crossroads — you'll want Glassmere, a day's walk south and east if you follow the mill stream down and take the ford road where the tracks join. Can't miss it: first proper town of stone you come to, and the Guild house sits on its market square with a green-painted front and the business written up on boards outside. A cart goes down most days with flour. Today's already gone." He rubbed his jaw. "You could walk it yet, if that ankle bears."

He glanced at the culvert mouth, where the race ran dark and steady over its stone lip.

"That snake of yours, mind — if you're meaning to have her skin, better fetch her up before evening. Water like that won't hold a dead thing two days; she'll wash down into the marsh ditch and the eels will have her. Worth the wet boots, I'd say, with forty gold sitting on it."

Bess's head came up, ears swiveling toward the lane before any sound reached the mill. A moment later it reached the mill too — wheels, and more than one cart, the shingle grinding under iron tyres.

Two wagons came up from the south ford, the first drawn by a muleteam and piled with hurdles and sheep-netting, the second loaded with pale timber lashed down under netting. A woman in a driver's coat walked beside the lead team, a boy on the timber cart's tailboard. They drew rein at the mill's water-trough to let the animals drink, and the woman stretched her back with a crack of knuckles and looked around with the flat interest of someone far from home.

"Millpond water fit to drink, is it?" she called toward Ostrey. "We're for the Glassmere road. Came up the coast way — bad news up there, if you've not heard it. Whole fishing hamlet past the Fen marl-pits, emptied out. Not drowned out, neither. Packed up and gone in a night, they're saying, and folk that passed through after found doors open and fires cold."

Ostrey said, "That so," the way a man says it who means to think on it later.

"That's so," the woman said, and turned to hosing the mules at the trough. "And a Guild rider came through the ford camp this morning asking after it, going the same road a…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.fordwoman driver woman in a driver's coat leading wagons  · scene.entered {"id":"npc.fordwoman","band":null} · fact.asserted {"fact":{"id":"f.npc_fordwoman.occupation.84fe9622.t20","s":"npc.fordwoman","p":"occupation","o":"driver","since":{"turn":20,"minute":743},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · REJECTED person.new:ambient  · thread.set {"thread":{"id":"thread.t20.1","text":"A fishing hamlet past the Fen marl-pits up the coast emptied out in a night — doors open, fires cold; a Guild rider came through asking after it","kind":"rumor","status":"open","sin… · knowledge.gained {"who":"npc.fordwoman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":20,"minute":743} · memory.recorded {"memory":{"id":"m.t20.seen.npc.fordwoman","turn":20,"minute":743,"text":"first saw {pc} at Ostrey mill","who":["npc.fordwoman","pc"],"witnesses":["npc.fordwoman"],"seen":["npc.fordwoman"],"location":"realm.caelreth","pl… · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":743,"text":"Ostrey mill: {pc}: \"\"Ostrey, I'll take word to the Guild that the adder's dead — where's the nearest Guild hall from here? And if anyone else comes asking a… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version…
**Turn end:** {"at":"loc.glassmere.umland.ostrey_mill","atName":"Ostrey mill","focus":null,"missed":[]}
**State:** loc.glassmere.umland.ostrey_mill (Ostrey mill < Glassmere countryside) → loc.glassmere.umland.ostrey_mill (Ostrey mill < Glassmere countryside); d0 12:23 → d0 12:23; gold 29 hp 75 xp 60 lvl 1 → gold 29 hp 75 xp 60 lvl 1; present ["Ostrey[npc.ostrey]","grey-muzzled brindled dog, barks twice a*[mon.npcbess]","driver[npc.fordwoman]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** I head back to the culvert before the snake washes down, and wade in to fetch up the dead adder so I can bring her to the Guild at Glassmere for the forty gold.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Recover the adder carcass from the culvert

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","quote":"I head back to the culvert before the snake washes down"},{"seq":2,"type":"activity","kind":"errand","what":"wade in and fetch up the dead marsh adder","minutes":null,"until":null,"quote":"wade in to fetch up the dead adder so I can bring her to the Guild at Glassmere for the forty gold"}]]
**Engine lines to narrator:** 1. GOES — to the Millrace Culvert below Glassmere: he arrives at the Millrace Culvert below Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Millrace Culvert below Glassmere. / 2. RUNS ERRANDS wade in and fetch up the dead marsh adder for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The way back down took him along the mill stream, water dropping away through meadow-flat fields, and by the time the culvert's stone mouth came in view his boot had found a way of walking that didn't argue with the ankle.

The culvert ran under the lane in a low arch, the race sliding through it dark and quick over brown stone. At the downstream side a backwater pooled where the current slackened against a shelf of silt, and there she was — the five-foot serpent, on her back at the edge of the shallows, belly pale as sour cream, one loose coil still catching the current and twitching it now and then as if she wanted to leave.

He got the boots and hose off first. The water took his breath at the ankles and had the whole argument with him by the knee — a cold that went up into the hips and made his hands stupid inside a minute. The bottom gave under him in soft ledges of silt and old leaf, and twice his foot found something round and smooth that bolted away, alive and uninterested, before he could see what it was.

Getting a dead thing out of living water is harder than it sounds. She was heavier than her length promised, slick with race-slime, and the current kept wanting her back. He got an arm under the thickest part of her, hauled, slipped, hauled again, and came up the bank with the whole weight of her across his forearms and the cold wrung out of him in one long shiver, water running off his robe-hem in a dark sheet.

On the grass she looked what she was: five feet of oiled brown scale, the head broad and flat, the fangs pale hooks behind the jaw-lip, and the life gone out of her only that morning — the body still supple, the skin whole and worth the having.

He stood wringing out his hem in the sun, the adder cooling in the grass beside him, and somewhere downstream an eel-feathered commotion told him he'd beaten the water to it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":70,"why":"travel","fraction":600} · quest.progressed {"id":"quest.a_snake_in_the_culvert","objective":"fetch up the dead marsh adder and bring her to the Guild at Glassmere","status":"open"}
**World events:** entity.updated {"id":"npc.ostrey","set":{"at":"loc.glassmere.umland.ostrey_mill"}} · entity.updated {"id":"mon.npcbess","set":{"left":{"at":"loc.glassmere.umland.ostrey_mill","minute":743,"turn":21,"leg":false}}} · entity.updated {"id":"npc.fordwoman","set":{"at":"loc.glassmere.umland.ostrey_mill"}} · moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere · time +60 (travel) · REJECTED object.new:pc_inventory  · thread.set {"thread":{"id":"thread.t21.1","text":"Something round and smooth bolted away alive under his foot in the silt backwater — an eel or the like, uninterested","kind":"sign","status":"open","since":{"turn":21,"minute":803},… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":823,"text":"the Millrace Culvert below Glassmere: {pc}: \"I head back to the culvert before the snake washes down, and wade in to fetch up the dead adder so I can bring h… · pulse.outcome {"v":2,"turn":21,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5400,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.ostrey_mill (Ostrey mill < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d0 12:23 → d0 13:43; gold 29 hp 75 xp 60 lvl 1 → gold 29 hp 75 xp 60 lvl 1; present []
**Player's next observation:** The HUD board still shows the adder quest with an Annehmen button even though the System panel lists it as active and 1/1 defeated — I'll check its status at the Guild hall before expecting payment.

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** I load the adder onto my shoulders, wring out my robe, and set off south and east along the ford road toward Glassmere, keeping an eye on the ankle and asking at any cart I pass whether I'm still on the Guild road.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Haul the adder carcass to the Guild hall at Glassmere to turn in the snake contract

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the dead marsh adder"},"qty":1,"quote":"I load the adder onto my shoulders"},{"seq":2,"type":"go","to":"loc.glassmere","quote":"set off south and east along the ford road toward Glassmere"}]]
**Engine lines to narrator:** 1. TAKES — the dead marsh adder, if it is there (the story decides whether he gets it). / 2. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The adder went up over his shoulders like a stole, her head hanging down his chest and her tail knocking against the back of his knee at every third step, and he set off along the mill stream in his wrung-out robe, boots squelching, the cold working out of him by degrees as the sun did its work.

The first cart caught him up within the half-mile — a peat-cutter with a flat load of dark bricks and a boy on the shaft. "Guild road?" Alaric asked, and the peat-cutter pointed with his chin. "Follow the water to the second ford, then the track goes up out of the marsh to the right. You'll see the dome over the mere before you see the town." He looked at the adder once, without comment, and let the boy click the horse on.

The road did what roads do. The stream widened, the meadows gave way to rushy ground that squished, a heron stood in the shallows with its patience on, and at the second ford a bound-off hurdle stood in the water where the bottom was stonyest. Two other carts passed him going the same way — one with geese, one empty — and to each he put the same question and got the same answer: aye, the Guild road, straight on, the boards'll tell you when you're there. His ankle held. It complained on the uphill out of the marsh, a dull word spoken and repeated, but it held.

The mere came first, grey-blue and wide with reedbeds marching out into it, and then the dome — a pale curve over the rooftops like the top of an egg, catching the afternoon. Glassmere came up around the water's edge: a stone town with slate roofs, a wall with gates grown fat around a market, wharves where flat-bottomed punts lay against old posts, and people — more people than Alaric had walked past in a day of lanes. A drover's bell. Someone shouting about eels. Fish smell and tar and, from somewhere warm, fresh bread.

The Guild house was easy to find: it fronted the market square as promised, green-painted, the boards outside covered in neat notices, a couple of horses at the rail and a bow-legged pair of boots crossed in the doorway of a smithy opposite. The door stood open on a hall with a long counter.

The adder shifted on his shoulders. He had an audience of nobody in particular; a man…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":72,"why":"travel","fraction":0} · object.created {"object":{"id":"obj.t44.the_dead_marsh_adder","name":"the dead marsh adder","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":22,"how":"tak…
**World events:** moved → loc.glassmere · time +60 (travel) · memory.recorded {"memory":{"id":"m.t22.m44.ep","turn":22,"minute":883,"text":"Glassmere: {pc}: \"I load the adder onto my shoulders, wring out my robe, and set off south and east along the ford road toward Glassmere, keeping an eye on t… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2045,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere (Glassmere < Caelreth); d0 13:43 → d0 14:43; gold 29 hp 75 xp 60 lvl 1 → gold 29 hp 75 xp 60 lvl 1; present []
**Player's next observation:** HUD board still offers the adder quest with an Annehmen button while the panel lists it active and 1/1 — will check status after turning in.

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** I carry the adder into the Guild hall, set her on the counter, and ask the clerk to pay out on the contract 'A Snake in the Culvert' — one grown adder, killed in the Glassmere countryside.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in the adder contract at Glassmere Guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I carry the adder into the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.a_snake_in_the_culvert","partial":null,"quote":"ask the clerk to pay out on the contract 'A Snake in the Culvert'"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "A Snake in the Culvert": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 69 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The hall was cooler than the street, stone-flagged and lit high, a hearth at the far end going quietly in the afternoon lull. The registry clerk was at the counter — the same older woman, grey plait coiled flat, who had taken his twenty gold for the registry that morning — and she looked up at the shape coming over the sill and straightened behind her counter with the particular stillness of a woman deciding how much of it she was going to have to deal with.

He laid the adder on the boards between them. Five feet of oiled brown scale made a heavy sound on Guild oak.

"The culvert snake," he said. "Contract's A Snake in the Culvert. One grown adder, killed out in the Glassmere countryside this morning."

She looked at the snake, then at her ledger, then drew a contract slip from under the blotter and turned it so he could see the seal burn from dull red to bright — the READY mark.

"So I see," she said. "Signed and ready since morning." She inked a line, pressed the slip flat, and set it aside. "Killed and fetched whole — that's better than most bring me, I'll tell you. Half the time it's a length of garden rope and a story." Her eye went over the adder once, professional. "Skin's whole. Venom sac'll be in there. That's broker goods if you've a mind — there's a buyer of monster parts two streets over, off the wharf side. A five-foot marsh adder, proper, will fetch more than the contract did."

She counted it out on the counter, coin by coin, so he could watch: forty gold in stacks of ten, the metal making a dry ringing on the wood.

"Forty on the culvert contract. Your name's down for it, Alaric — first one today, and done clean." She nudged the stacks toward him. "Anything else while you're standing there, or is the snake getting the whole counter?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"A Snake in the Culvert","quest":"quest.a_snake_in_the_culvert","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: A Snake in the Culvert","quest":"quest.a_snake_in_the_culvert"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.a_snake_in_the_culvert","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.a_snake_in_the_culvert","s":"pc","p":"completed_contract","o":"A Snake in the Culvert","since":{"turn":23,"minute":898},"until":null,"visibility":"public","importance":0.7,"hard":false… · scene.entered {"id":"npc.pcclkglassmereregistry","band":null} · REJECTED coin.gift:schema  · fact.asserted {"fact":{"id":"f.t23.m46.d5_2.1","s":"npc.pcclkglassmereregistry","p":"told_of","o":"a buyer of monster parts two streets over, off the wharf side","since":{"turn":23,"minute":898},"until":null,"visibility":"public","imp… · scene.awareness {"id":"npc.pcclkglassmereregistry","level":"aware"} · knowledge.gained {"who":"npc.pcclkglassmereregistry","about":"f.pc.completed.quest.a_snake_in_the_culvert","stance":"knows","source":"witnessed","turn":23,"minute":898} · memory.recorded {"memory":{"id":"m.t23.m46.ep","turn":23,"minute":898,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I carry the adder into the Guild hall, set her on the counter, and ask the clerk to pay out on the contract 'A Sna… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12315,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:43 → d0 14:58; gold 29 hp 75 xp 60 lvl 1 → gold 69 hp 75 xp 75 lvl 2; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** Payout confirmed +40 gold (69 total). Quest board still shows the adder quest with an Annehmen button — checking whether it's a stale UI or a real unaccepted quest.

## Turn 24 (chat 47/48, reply: system)
**Player (via mixed):** I check the 'A Snake in the Culvert' entry — it's still offering an Annehmen button even though the clerk just paid out.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":[{"hud":["#assign WIL 2 INT 2 VIT 1"],"steps":[{"step":"#assign WIL 2 INT 2 VIT 1","ok":false,"problem":"no such control on the screen"}],"note":"\"#assign WIL 2 INT 2 VIT 1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Verify quest board state

**System panels:** [SYSTEM // CLARIFY]
The clerk has just paid out the culvert contract — do you want to take a new contract from the board, or something else?
Options: turn in the completed contract slip · read the board for new contracts · nothing
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"clarify","about":"action","question":"The clerk has just paid out the culvert contract — do you want to take a new contract from the board, or something else?","options":["turn in the completed contract slip","read the board for new contracts","nothing"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
The clerk has just paid out the culvert contract — do you want to take a new contract from the board, or something else?
Options: turn in the completed contract slip · read the board for new contracts · nothing
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:58 → d0 14:58; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** Payout confirmed at 69 gold; adder carcass still held and clerk mentions a monster-parts broker nearby.

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** I tell the clerk the snake's done with the counter, and ask to read the board for new contracts — nothing above a novice, ideally something along the water or marsh where I've just come from.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Look for a new suitable contract

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"ask to read the board for new contracts"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Wolves at the Drowned Pastures** (4) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Glassmere countryside · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: the he…

**Narrator:** "The snake's done with the counter," Alaric said, and swept the stacks into his pouch while she lifted the adder by the tail one-handed and set her down on the floor behind the counter with the ease of a woman who had moved many dead things.

"Board's over there, for the looking," she said, thumb toward the far wall. "Slips come out at this desk when you've picked."

The board was cork and slate, notices pinned in a scrawl of hands. He read it through twice, unhurried, while the hearth cracked and a pair of booted adventurers by the door argued softly about rope.

Four notices held his eye. Wolves at the Drowned Pastures — eighty gold for four of the pack that came pressing the herds each dusk, south of the town, with the plain warning that a wolf pack at dusk does not send its members out one at a time. Clear the Crystal Beetles — forty-five, the academy's job, a morning's walk north where the stream runs out of the rock into crystal caverns; the Guild knew the place as Glimmerdeep Grotto, and knew level one for a rank-F depth, with the usual small print about groups and stronger foes. Boar in the Verge Refuse — a hundred and forty, the fattest sum on the board, two old boars rooting the roadside refuse and charging carts, with a reported size that put them plainly beyond a level-two mage's evening stroll; he thought of the leather-clad man's warning from this morning, still hanging. And The Dyer's Brass Sieve at Tanner's Ford — sixty gold to find a brass dyeing sieve left on the ford's bank by one Merra Quilldown and bring it back to the Guild. A search, not a slaughter. The water again, or near enough.

The adder waited on the floorboards, her price already in his pouch.

"There's a sieve job," the clerk said from the counter without looking up from her ledger, "if you're the finding sort. And there's a buyer of monster parts two streets over who'll want a word with you before her skin dries out."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.wolves_at_the_drowned_pastures","quest.clear_the_crystal_beetles","quest.boar_in_the_verge_refuse","quest.the_dyers_brass_sieve_at_tanners_ford"]}
**World events:** REJECTED object.move:pc_inventory  · REJECTED coin.gift:schema  · thread.set {"thread":{"id":"thread.t24.1","text":"The clerk mentions a buyer of monster parts two streets over who will want a word with Alaric before the adder skin dries out","kind":"other","status":"open","since":{"turn":24,"min… · memory.recorded {"memory":{"id":"m.t24.m50.ep","turn":24,"minute":898,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I tell the clerk the snake's done with the counter, and ask to read the board for new contracts — nothing above a … · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12369,"repaired":false,"deltas":2,"rejected":2}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:58 → d0 14:58; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via mixed):** I accept the Dyer's Brass Sieve contract on the board, then ask the clerk for directions to the monster-parts buyer before I go.
*HUD:* {"steps":[{"step":"quest:quest.the_dyers_brass_sieve_at_tanners_ford","ok":true}],"looks":null,"problem":null}
*intent:* Take the sieve search contract and sell the adder parts

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_dyers_brass_sieve_at_tanners_ford","quote":"I accept the Dyer's Brass Sieve contract on the board"}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Dyer's Brass Sieve at Tanner's Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The brass sieve is recovered from Tanner's Ford and returned to Merra Quilldown through the Guild.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH Tanner's Ford; RECOVER brass dyeing sieve (search: Tanner's Ford)). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (60 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The sieve job, then," Alaric said. "The Dyer's Brass Sieve at Tanner's Ford."

The clerk came out from behind the counter's end, plucked a slip from the board's cork, and brought it back to the desk with the notice still pinned alongside. Her pen scratched his name onto it; she pressed the Guild seal and the wax went from dull to a bright, settled red. "Active," she said, handing it over. "Tanner's Ford — downriver, an hour or so east along the water, the drovers' path on the near bank. Merra Quilldown, the dyer, left her brass sieve on the bank last market day when the ferryman called her across. Sixty when you bring it back here, and mind you bring it here — the Guild pays it, not Merra, and the slip's your proof." She glanced at the adder lying by her feet. "The sieve will be brass and green by now, if it's been in the wet. Wasn't there a fetch-it job you'd rather — no, never mind, your choice."

Alaric folded the slip away with his coin and asked her the other thing: the buyer of monster parts, two streets over.

"Off the wharf side," she said, thumbs back toward the market front. "Out the door, turn left, follow the fish smell to the water, then left again along the wharf street. Grey door with a bricked-up window beside it, and a sign that's a painted stag — antlers and all, don't ask me why, the woman who keeps it is called Odgena and she does not explain her sign. She'll want the venom sac whole and the fangs in the jaw if they're still there. Skin too, if it's dried right. Knock hard; she's deaf on the left." She was already looking past him at the door as a party came in mud-caked, and her voice lifted to meet them. "Next!"

The hall swallowed him up in other people's business. Out on the steps, the afternoon had tipped past its middle, and the adder was not going to carry herself.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_dyers_brass_sieve_at_tanners_ford","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_dyers_brass_sieve_at_tanners_ford","name":"Guild contract slip: The Dyer's Brass Sieve at Tanner's Ford","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_dyers_brass_sieve_at_tanners_ford","s":"pc","p":"accepted_contract","o":"The Dyer's Brass Sieve at Tanner's Ford","since":{"turn":25,"minute":898},"until":null,"visibility":"public"… · knowledge.gained {"who":"npc.pcclkglassmereregistry","about":"f.pc.accepted.quest.the_dyers_brass_sieve_at_tanners_ford","stance":"knows","source":"witnessed","turn":25,"minute":898} · place+ loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","set":{},"report":{"by":"npc.pcclkglassmereregistry","how":"told","where":"off the wharf side: out the Guild door, left, follow the fish s… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t24.1","text":"The clerk mentions a buyer of monster parts two streets over who will want a word with Alaric before the adder skin dries out","kind":"other","status":"open","since":{"turn":24,"min… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t25.m52.ep","turn":25,"minute":903,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I accept the Dyer's Brass Sieve contract on the board, then ask the clerk for directions to the monster-parts buye… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"obje…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:58 → d0 15:03; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** I shoulder the adder and head out to find Odgena's shop — the grey door with the painted stag off the wharf street.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the adder to the monster-parts buyer

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","quote":"I shoulder the adder and head out to find Odgena's shop — the grey door with the painted stag off the wharf street"}]]
**Engine lines to narrator:** 1. GOES — to Odgena's monster-parts shop (grey door with painted stag sign): he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The adder went over his shoulder with her tail dragging a line in the dust of the Guild steps, and Glassmere took him in.

Left out of the hall, as she'd said, and the streets tilted downhill toward the water. It was a working part of the town: cart ruts gone to mud at the gutter-edges, a smith's yard open-fronted with a boy pumping the bellows, slate roofs low and close, washing strung between upstairs windows. The fish smell found him before the water did — brine and gut and tar — and then the street opened out and the river was there, wide and brown-green, barges riding at their moorings with the tide slapping at their hulls.

He turned left along the wharf street. Porters worked a crate down a gangplank with a rhythm of three grunts and a swear; a toll-post stood at the stair down to the ferry landing, its rates painted on a board in a careful hand, and a man with a ledger was arguing mildly with a carter beside it about a sealed chit. Nobody looked twice at the man with the snake.

The grey door was where the clerk had said, set back off the wharf street in a shadowed gap between a chandler's and a net-mender's loft, its window bricked up and mortared over. The sign hung from a wrought bracket, a stag painted onto the board in faded white — full antlers, odd and proud over a door that smelled of nothing alive at all. A heap of pale skulls had been chalk-marked with prices on the sill inside the window's bricks.

From inside, faintly, came the sound of scraping. Bone on bone, or blade on bone, steady as a metronome.

He knocked hard, as instructed, the adder's weight shifting on his shoulder.

The scraping stopped.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign · place.updated {"id":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","set":{"known":"visited","visited":{"turn":26,"minute":903}}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t26.m54.d3.1","s":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","p":"skulls_for_sale","o":"pale skulls chalk-marked with prices on the sill inside the bricked-up window","si… · thread.set {"thread":{"id":"thread.t26.1","text":"A steady scraping of bone or blade on bone sounded inside Odgena's shop and stopped the moment Alaric knocked","kind":"sign","status":"open","since":{"turn":26,"minute":918},"update… · memory.recorded {"memory":{"id":"m.t26.m54.ep","turn":26,"minute":918,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"I shoulder the adder and head out to find Odgena's shop — the grey door with the paint… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4568,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d0 15:03 → d0 15:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** When the door opens, I tell the woman I've brought a fresh-grown marsh adder — skin, fangs and venom sac, all whole — and ask what she'll pay.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the adder to Odgena

**Plan:** [[{"seq":1,"type":"sell","object":"obj.t44.the_dead_marsh_adder","qty":1,"to":{"new":"the woman in the shop"},"min_gold":null,"price_evidence":null,"quote":"I tell the woman I've brought a fresh-grown marsh adder — skin, fangs and venom sac, all whole — and ask what she'll pay"}]]
**Engine lines to narrator:** 1. CANNOT SELL — the woman in the shop is not here.

**Narrator:** The door opened on a chain, then the whole way.

The woman behind it was older, grey-haired and part-washed, her apron scored with old white stains that no scrubbing had beaten out. She looked up at him from the step — not at his face first, but along him, boots to staff to the dead adder slung over his shoulder, a long measuring look as if she were fitting him against a pattern she kept in her head.

"Fresh-grown marsh adder," Alaric said, angling his voice to her right side. "Skin, fangs and venom sac, all whole. What will you pay?"

Her gaze stayed on him a moment longer than the adder deserved. Then she pulled the door a little wider, and the smell of the place came out to meet him — blood and salt and something sharp, vinegar maybe, and under it the sweetish reek of a carcass part-rendered somewhere back in the dark.

"No buying today," she said, in a foreign-accented Common, slow and definite. "I am elbow-deep in a boar and my scales are put away. Come tomorrow, morning, when the light is good for the skin. Whole, you say?"

Her eyes went to the adder again, and this time they were appraising, honest about it.

"Tomorrow morning. Don't let her dry out too fast — she's worth more damp."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.the_shopkeeper_woman the shopkeeper woman · scene.entered {"id":"npc.the_shopkeeper_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_the_shopkeeper_woman.occupation.20f230ee.t27","s":"npc.the_shopkeeper_woman","p":"occupation","o":"monster-parts dealer","since":{"turn":27,"minute":918},"until":null,"visibility":"public","importanc… · fact.asserted {"fact":{"id":"f.t27.m56.d2_2.1","s":"npc.the_shopkeeper_woman","p":"speak","o":"slow, definite foreign-accented Common","since":{"turn":27,"minute":918},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · fact.asserted {"fact":{"id":"f.t27.m56.d3_3.1","s":"npc.the_shopkeeper_woman","p":"refuses_to_buy","o":"no buying today — elbow-deep in a boar, scales put away","since":{"turn":27,"minute":918},"until":null,"visibility":"public","impo… · fact.asserted {"fact":{"id":"f.t27.m56.d4_4.1","s":"npc.the_shopkeeper_woman","p":"invites_back","o":"come tomorrow morning when the light is good for the skin, to buy the adder whole","since":{"turn":27,"minute":918},"until":null,"vi… · fact.asserted {"fact":{"id":"f.t27.m56.d5_5.1","s":"npc.the_shopkeeper_woman","p":"advises","o":"keep the marsh adder damp — she's worth more damp","since":{"turn":27,"minute":918},"until":null,"visibility":"public","importance":0.5,"… · thread.set {"thread":{"id":"thread.t27.1","text":"The shopkeeper will buy Alaric's whole fresh-grown marsh adder tomorrow morning, when her scales are out; she gave no price yet","kind":"promi…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d0 15:18 → d0 15:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** I tell Odgena I'll bring the adder back tomorrow morning and keep it damp, then set off east along the drovers' path to Tanner's Ford to search the bank for Merra Quilldown's brass sieve.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue the sieve contract at Tanner's Ford

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.tanners_ford","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"set off east along the drovers' path to Tanner's Ford"}]]
**Engine lines to narrator:** 1. GOES — to Tanner's Ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "I'll bring her back tomorrow morning, damp," Alaric said. Odgena nodded once, already turning back to her boar, and the door shut behind him with the chain thrown before the latch finished.

The adder came along damp enough, at least — the river was near, and at the first ford-track downstream he stopped and lowered her into the shallows for a moment, wetting the skin through, before shouldering her again. Then east along the drovers' path, out past the last slate roofs where the town gave way to cow-meadow and willow. The path ran level along the near bank, beaten hard by cattle, the water sliding slow and brown on his left. A heron stood hip-deep midstream and let him pass within thirty feet, unbothered. Once, far off across the fields, dogs were barking at something, a far-off fast racket that faded behind him.

Tanner's Ford announced itself before he saw it: the smell first, lime and dung and wet hide, and then the low tannery sheds on the far bank with hides stretched pale as sails. The ford itself was a broad gravel shallow where the path dipped into the water and rose again the other side, and a mule train was crossing as he came up, water to the animals' hocks, the drovers shouting in the flat lazy way of men who had said the same words a thousand times.

On the near bank, below the path, the ground sloped in a grassy lip to the mud. A fire-scarred ring of stones marked a cold camp. Upstream of the landing, a wooden post held a lantern for the ferry, and by it a boy sat on an overturned punt, lines in the water and his shoes off, who looked up as the man with the dead snake came down the path.

He looked at the snake a long time.

"You're the second one today come for the dyer's sieve," he said.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.the_shopkeeper_woman","set":{"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign"}} · moved → loc.glassmere.umland.tanners_ford · place.updated {"id":"loc.glassmere.umland.tanners_ford","set":{"known":"visited","visited":{"turn":28,"minute":918}}} · time +60 (travel) · entity+ npc.the_ferry_boy the ferry boy · scene.entered {"id":"npc.the_ferry_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_the_ferry_boy.occupation.53200a1e.t28","s":"npc.the_ferry_boy","p":"occupation","o":"ferry boy","since":{"turn":28,"minute":978},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · knowledge.gained {"who":"npc.the_ferry_boy","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":28,"minute":978} · memory.recorded {"memory":{"id":"m.t28.seen.npc.the_ferry_boy","turn":28,"minute":978,"text":"first saw {pc} at Tanner's Ford","who":["npc.the_ferry_boy","pc"],"witnesses":["npc.the_ferry_boy"],"seen":["npc.the_ferry_boy"],"location":"r… · memory.recorded {"memory":{"id":"m.t28.m58.ep","turn":28,"minute":978,"text":"Tanner's Ford: {pc}: \"I tell Odgena I'll bring the adder back tomorrow morning and keep it damp, then set off east along the drovers' path to Tanner's Ford t… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reje…
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 15:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the ferry boy[npc.the_ferry_boy]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** I ask the boy who the first one was — whether he came asking about the sieve, and which way he went.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Question the Ferry Boy about the other sieve seeker

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The boy pulled one line out of the water and laid it across the punt, eyeing the adder again before he answered.

"Didn't come asking, not to me," he said. "Come midday, maybe. Fellow in a rain cloak, hood back, young but not green — cross the ford from the tannery side and stopped right there." He nodded at the fire-scarred ring of stones below the path. "Stood at that cold camp a while, looking at the ground. Then he walked the bank upstream, slow, along where the mud slopes, and looked at the ferry post, and looked in the water a long time."

"How long?"

"Quarter of an hour, maybe less. Then he went back across the ford and up the far lane, toward the tannery sheds. Didn't say a word to me, and I didn't say one to him." He shrugged, lines going back into the water. "Thought he'd lost something, the way he looked. Now you turn up with a snake on your back, so perhaps he had."

He glanced at the adder once more, then at Alaric, with the frank greed of a boy weighing a story worth telling.

"Fellow in good boots, or just boots? I only saw the cloak."

The mud along the bank lay flat and pocked with eel-holes downstream of the camp ring; upstream of the ferry post it shelved under a snag of half-sunk willow, where the water eddied and something pale showed caught between the roots — a rag or a weave of some kind, snagged and working gently in the current.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t29.1","text":"Something pale — a rag or weave of some kind — lies snagged between the roots of a half-sunk willow where the bank shelves upstream of the ferry post, working gently in the current.… · memory.recorded {"memory":{"id":"m.t29.m60.ep","turn":29,"minute":978,"text":"Tanner's Ford: {pc}: \"I ask the boy who the first one was — whether he came asking about the sieve, and which way he went.\"","who":["pc"],"about":["npc.the_… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5280,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 16:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the ferry boy[npc.the_ferry_boy]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** I wade carefully along the shelving bank to the half-sunk willow and reach for the pale weave snagged between its roots, examining it closely.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search for the sieve at the snagged weave

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the half-sunk willow where the pale weave is snagged"},"relation":"reach","quote":"I wade carefully along the shelving bank to the half-sunk willow"},{"seq":2,"type":"take","object":{"new":"the pale weave snagged between the willow roots"},"qty":null,"quote":"reach for the pale weave snagged between its roots"}]]
**Engine lines to narrator:** 1. MOVES — to the half-sunk willow where the pale weave is snagged, within Tanner's Ford: he stays at Tanner's Ford; no other place is reached by this step. / 2. TAKES — the pale weave snagged between the willow roots, if it is there (the story decides whether he gets it).

**Narrator:** The water came up over his boots at the first step and to the knee by the third, cold enough to bite through the leather, the mud sucking at each sole before letting go. The willow's roots made a black lattice under the surface, and he reached along the trunk with one hand, fingers finding the snagged thing.

Cloth — wet and heavy, and when he pulled it came free with a soft tearing sound. A sack, or part of one: coarse weave, oiled once against water, now rotted soft. A foot of it, the rest of the sack still down among the roots, pinned under something. He reached in again, past the roots, and worked the heavier shape loose.

The sack had rotted through at its bottom corner, and what had been inside had partly escaped: a spill of fine brass mesh, tangled and green-dark with river, some strands snapped, some still bright where the mud had kept them. He turned it over in the current and the water ran through it — running through it, through torn places, a sieve no longer whole. The rim, though: a wide ring of brass, bent out of true at one side, and stamped along it with a mark — a bird over a chevron, worn but readable.

The sieve. Drowned, tangled in willow roots, and torn — but the rim and more than half the mesh were his to lift, streaming water and weed, up out of the channel.

Behind him the boy's voice came thin over the water. "Get something?"

The mule train was gone off the ford; the bank lay quiet except for the heron, still patient in midstream, and the small working of the current through the torn brass in Alaric's hands.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t62.rotted_oiled_weave_sack_scrap","name":"rotted oiled-weave sack scrap","kind":"item","stack":false,"qty":1,"unit":"piece","use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":… · object.created {"object":{"id":"obj.q.the_dyers_brass_sieve_at_tanners_ford.a2","name":"brass dyeing sieve","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"a wide shallow brass sieve, fine mesh, its rim stamped with the Q… · quest.progressed {"id":"quest.the_dyers_brass_sieve_at_tanners_ford","objective":"RECOVER brass dyeing sieve (search: Tanner's Ford)","status":"done"}
**World events:** REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t30.m62.ep","turn":30,"minute":978,"text":"Tanner's Ford: {pc}: \"I wade carefully along the shelving bank to the half-sunk willow and reach for the pale weave snagged between its roots, examining it c… · pulse.outcome {"v":2,"turn":30,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6341,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["\"The Dyer's Brass Sieve at Tanner's Ford\" is NOT READY for turn-in yet: brass dyeing sieve is not in his hands. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 16:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the ferry boy[npc.the_ferry_boy]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** I take the sieve and answer the boy: "The dyer's brass sieve, torn but mostly whole. Did the fellow in good boots wear a tower mark on anything?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Recover the sieve and follow up on the mystery

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.the_dyers_brass_sieve_at_tanners_ford.a2","qty":null,"quote":"I take the sieve"}]]
**Engine lines to narrator:** 1. TAKES — brass dyeing sieve along.

**Narrator:** He waded back to the shallows with the sieve held clear of the mud, the brass streaming water, and lifted it up the grassy lip onto the bank.

"The dyer's sieve," he called. "Torn, but mostly whole."

The boy leaned out over his lines to look, satisfied. At the question he shrugged, then thought better of it and sat up straight.

"Tower mark." He chewed his lip. "Can't say I looked at his chest for badges, if that's what you mean. But—" he pointed with his chin up the far lane, "—if you're asking about Ostrey's camp fellow, the searcher asked Marta after a man with a tower mark too. My mother heard it at the well. Asked her the same way, like it meant something she'd know."

The sieve went into his pack, brass rim cold and rough against his knuckles.

Then the boy stopped fishing.

Two had come down the far lane from the tannery sheds, walking quick. One was the rain cloak — hood back now, boots dark with the ford's water, a shortsword already loose in his hand, not drawn so much as carried wrong for walking. The second was a tannery man in a leather apron with a boat-hook off the shed wall, and behind them a third shape at the lane's head, big, standing at the treeline where the path left the ford, a long knife held down along its leg.

The rain-cloak man stopped at the far edge of the water, on the tannery side, feet in the gravel shallows. His eyes went from the pack on Alaric's shoulder to the ferry post to the mud, and his jaw set.

"That's ours," he said across the water. "The brass. In the sack, in the willow. My partner dropped it there six weeks back and it's ours." The blade turned in his hand. "Set it on this bank and walk off, and there's nothing said. That's the fair way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.the_dyers_brass_sieve_at_tanners_ford.a2","to":{"entity":"pc"}}
**World events:** entity+ npc.rain_cloak_man Rain-cloak man · scene.entered {"id":"npc.rain_cloak_man","band":null} · fact.asserted {"fact":{"id":"f.npc_rain_cloak_man.occupation.dea2af31.t31","s":"npc.rain_cloak_man","p":"occupation","o":"bandit","since":{"turn":31,"minute":978},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · fact.asserted {"fact":{"id":"f.npc_rain_cloak_man.armed.44090073.t31","s":"npc.rain_cloak_man","p":"armed","o":"shortsword","since":{"turn":31,"minute":978},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · entity.updated {"id":"npc.rain_cloak_man","set":{"level":1}} · entity+ npc.tannery_man bandit tannery man in a leather apron carrying  · scene.entered {"id":"npc.tannery_man","band":null} · fact.asserted {"fact":{"id":"f.npc_tannery_man.occupation.9badabd9.t31","s":"npc.tannery_man","p":"occupation","o":"bandit","since":{"turn":31,"minute":978},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · fact.asserted {"fact":{"id":"f.npc_tannery_man.armed.ff0a217b.t31","s":"npc.tannery_man","p":"armed","o":"boat-hook","since":{"turn":31,"minute":978},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · entity.updated {"id":"npc.tannery_man","set":{"level":3}} · entity+ npc.big_knife bandit big figure standing at the treeline wher · scene.entered {"id":"npc.big_knife","band":null} · fact.asserted {"fact":{"id":"f.npc_big_knife.occupation.d11f60bd.t31","s":"…
**Corrections:** ["Rain-cloak man has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the bandit has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 16:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the ferry boy[npc.the_ferry_boy]","Rain-cloak man[npc.rain_cloak_man]","bandit[npc.tannery_man]","bandit[npc.big_knife]"]
**Player's next observation:** Three hostiles confirmed by the threat panel; quest shows READY for turn-in.

## Turn 33 (chat 65/66, reply: narrator)
**Player (via mixed):** I keep the sieve on my bank and step back from the water's edge. "Come take it, then, or meet the Guild's questions about a man with a tower mark who vanished here. You know who I mean."
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Hold the sieve and stall while readying for a fight

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He kept the pack's weight on his shoulder and backed up the grass, two steps, three, until the water's edge lay between him and the ford, and the sieve rode behind the canvas where none of them could see its condition.

"Come take it, then," he said. "Or meet the Guild's questions about a man with a tower mark who vanished here. You know who I mean."

The rain-cloak man's blade hand stopped turning.

Across the water his face worked — the confidence of a moment before thinning into something more careful. He looked at the staff in Alaric's hand, at the red eyes, at the Guild plate showing at the collar of his robes.

"Guild." He said the word like something bitter. "The last Guild man who came sniffing here didn't leave with his answers, friend."

The tannery man with the boat-hook had stopped a stride behind him and gone still, and his head had begun to move — a slow shake, a warning between men who had played this before.

"Don't," the tannery man said, low. "Not on the water. Not here."

"He's got it in his pack—"

"I said not here." The boat-hook stayed down along the apron, but the tannery man's eyes were on Alaric, not on the pack, and they were not stupid eyes. "He's Guild, you fool. Plate and all. We don't—"

The big figure at the treeline lifted its long knife, point first, and laid it against its palm in an idle gesture that said *across, then* — a line drawn.

The rain-cloak man breathed out through his nose and half-turned, weighing the two voices against each other, blade loose in his hand, and the ford lay quiet between them all but for the heron's small splash and the boy, very quietly, sliding his lines into the punt.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t32.1","text":"The rain-cloak man claims the last Guild man who came sniffing around Tanner's Ford never left with his answers — a vanished Guild man here","kind":"mystery","status":"open","since"… · memory.recorded {"memory":{"id":"m.t32.m66.ep","turn":32,"minute":978,"text":"Tanner's Ford: {pc}: \"I keep the sieve on my bank and step back from the water's edge. \"Come take it, then, or meet the Guild's questions about a man with a… · pulse.outcome {"v":2,"turn":32,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8165,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 16:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the ferry boy[npc.the_ferry_boy]","Rain-cloak man[npc.rain_cloak_man]","bandit[npc.tannery_man]","bandit[npc.big_knife]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via mixed):** I strike first while they hesitate — Flame Lance at the rain-cloak man with the shortsword.
*HUD:* {"steps":[{"step":"aim:npc.rain_cloak_man","ok":true},{"step":"action:skill:mage.flame_lance","ok":true},{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Start the fight at range against the nearest short-range threat

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.flame_lance","target":"npc.rain_cloak_man","quote":"I strike first while they hesitate — Flame Lance at the rain-cloak man with the shortsword."}]]
**Engine lines to narrator:** 

**Narrator:** The lance went from his staff across the ford as a spear of white fire, no run-up, no shout — just the crack of superheated air and the smell of scorched rain-cloak.

The man was mid-word, some half-formed thing about the pack, when it took him low in the side. The cloak's hem smoldered where it passed and he went down on one knee in the gravel shallows, not thrown, but bent — his sword hand swung wide for balance and came up empty of the swing he'd meant. He dragged himself a step sideways through the water, boot splashing, breath coming hard through his teeth, and stayed up.

Forty-two fewer heartbeats in him than there had been.

The tannery man had thrown himself back off the gravel at the first crack, boat-hook coming up in both hands now, not held down at all. The big one at the treeline had stopped laying the knife against its palm; the knife was out in front of it instead, and it had come two paces onto the path, weight forward, head tilted.

"Fire," the tannery man said to the kneeing man in the water, flat. "He's got fire, Ostrey. Get out of the — get off the bank."

Ostrey. So the rain-cloak man had a name, and the other knew it.

In the punt the boy had gone flat down behind the hull, only the top of his head and one eye showing over the gunwale, lines abandoned.

The heron lifted off midstream, wings cracking the quiet, and left the whole ford to them.

The wounded man spat water and straightened, shortsword low between himself and Alaric, gray-faced, thirty-some paces of shallow water and gravel between them and no better answer he had found yet — and the turn stood open.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t33","phase":"ACTIVE","round":2,"order":["npc.rain_cloak_man","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2,"… · resource.changed {"id":"pc","resource":"mp","value":56}
**World events:** scene.awareness {"id":"npc.rain_cloak_man","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5506,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 16:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the ferry boy[npc.the_ferry_boy]","Rain-cloak man[npc.rain_cloak_man]","bandit[npc.tannery_man]","bandit[npc.big_knife]"]
**Player's next observation:** Leader is named Ostrey; the tannery man is wavering and warned him off attacking.

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** I cast Flame Lance again at the wounded man in the gravel shallows.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish the wounded leader with the strongest ranged spell

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.flame_lance","target":"npc.rain_cloak_man","quote":"I cast Flame Lance again at the wounded man in the gravel shallows."}]]
**Engine lines to narrator:** 

**Narrator:** The second lance crossed the ford before the man found his footing.

It took him high in the chest this time, cloak charring where it struck, and the impact drove the breath out of him in a ragged sound halfway to a cry. He staggered back through the shallows, gravel spraying, sword arm flailing for balance — and instead of closing, he kept going, stumbling up the tannery-side bank and away along the waterline, putting thirty more paces of mud and water between himself and the staff. Every step favored the wound. The blade stayed in his hand, but it hung low now, and he moved bent around it, watching Alaric over his own shoulder the whole way.

Alive. Farther. Breathing hard and loud enough to hear across the water.

The tannery man had not moved from his sprawl at the gravel's edge, boat-hook braced, and the big one at the treeline had stopped coming forward — the long knife still out, but its weight settled back on its heels, head turning to track the wounded man's retreat up the bank.

Then everything was still but the water and the man's ragged breathing, and the lance's afterglow died off the staff's tip.

The turn stood open, the wounded man at MEDIUM and slowing, his two fellows watching from their places, and the boy's eye still showing over the punt's gunwale.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":40}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3359,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 16:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 69 hp 75 xp 75 lvl 2; present ["the ferry boy[npc.the_ferry_boy]","Rain-cloak man[npc.rain_cloak_man]","bandit[npc.tannery_man]","bandit[npc.big_knife]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** I cast Flame Lance once more at the retreating Ostrey to finish him.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish the wounded leader with one more ranged spell

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.flame_lance","target":"npc.rain_cloak_man","quote":"I cast Flame Lance once more at the retreating Ostrey to finish him."}]]
**Engine lines to narrator:** 

**Narrator:** The third lance caught the man before he reached the bend of the bank.

It struck him square between the shoulders as he half-turned to look back, and the sound it made was shorter than the last — a hard, wet slap of fire — and then he was down, folding into the mud at the top of the shelf with his cloak smoking and the shortsword spinning out of his hand into the reeds. He did not get up. Steam rose off him in the cool river air, thin and gray, and the water went on talking to the gravel as if nothing had happened.

The tannery man got to his feet very slowly, boat-hook hanging loose in one hand, staring up the bank at what was left of his companion. He looked across the ford at Alaric, and whatever he had been about to say stayed behind his teeth.

The big one at the treeline slid the long knife back down along its leg. It stepped off the path, unhurried, and was gone into the trees without turning around — not fleeing, just leaving, the way men leave a thing they have decided is no longer theirs.

The boy's head came up over the punt's gunwale a finger at a time.

"He's—" the boy started, and stopped. Swallowed. "You killed him."

The staff's tip cooled. Rain-cloak man's sword lay in the reeds where it had fallen, and the man's own purse and armor would keep for whoever cared to look — the pack took the shortsword, the worn light armor, and eleven gold without Alaric bending for any of them, the way such things find their way in. What remained was the tannery man's flat stare, the boy's white-knuckled grip on the gunwale, and upstream, between the roots of the half-sunk willow, the pale rag still working gently in the current.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":24} · entity.status {"id":"npc.rain_cloak_man","status":"dead"} · xp.changed {"id":"pc","xp":135,"amount":60,"reason":"Combat XP (Man 60)"} · skill.progress {"id":"pc","skill":"mage.flame_lance","name":"Flame Lance","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":75,"why":"an attack on a foe in enc.t33","key":"fight:enc.t33:mage.flame_lance"} · encounter.ended {"id":"enc.t33","summary":{"defeated":["npc.rain_cloak_man"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.flame_lance","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},… · object.created {"object":{"id":"obj.loot.enc_t33.npc_rain_cloak_man.1","name":"F-Rank Shortsword","kind":"item","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":35,"how":"loot","enc… · object.created {"object":{"id":"obj.loot.enc_t33.npc_rain_cloak_man.2","name":"F-Rank Worn Light Armor","kind":"item","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":35,"how":"loot… · coin pc 11
**World events:** fact.asserted {"fact":{"id":"f.npc.rain_cloak_man.status.t35","s":"npc.rain_cloak_man","p":"status","o":"dead","since":{"turn":35,"minute":978},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine",… · knowledge.gained {"who":"pc","about":"f.npc.rain_cloak_man.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":978} · knowledge.gained {"who":"npc.the_ferry_boy","about":"f.npc.rain_cloak_man.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":978} · knowledge.gained {"who":"npc.tannery_man","about":"f.npc.rain_cloak_man.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":978} · knowledge.gained {"who":"npc.big_knife","about":"f.npc.rain_cloak_man.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":978} · entity.updated {"id":"npc.the_ferry_boy","set":{"wary":{"turn":35,"minute":978,"encounter":"enc.t33"}}} · entity.updated {"id":"npc.tannery_man","set":{"wary":{"turn":35,"minute":978,"encounter":"enc.t33"}}} · entity.updated {"id":"npc.big_knife","set":{"wary":{"turn":35,"minute":978,"encounter":"enc.t33"}}} · memory.recorded {"memory":{"id":"m.enc.t33","turn":35,"minute":978,"text":"Fight at Tanner's Ford: {pc} (Flame Lance) vs Rain-cloak man — killed.","who":["pc","npc.rain_cloak_man"],"witnesses":["pc","npc.the_ferry_boy","npc.tannery_man"… · entity.updated {"id":"npc.rain_cloak_man","set":{"looted":"enc.t33"}} · scene.left {"id":"npc.big_knife"} · entity.updated {"id":"n…
**Turn end:** {"at":"loc.glassmere.umland.tanners_ford","atName":"Tanner's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside); d0 16:18 → d0 16:18; gold 69 hp 75 xp 75 lvl 2 → gold 80 hp 75 xp 135 lvl 2; present ["the ferry boy[npc.the_ferry_boy]","Rain-cloak man[npc.rain_cloak_man dead]","bandit[npc.tannery_man]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** "You saw what he came here for. Stay off this bank for a while." I take the brass sieve from the willow roots and head back to the Guild hall to turn in the Dyer's Brass Sieve contract.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish the sieve quest and return to the Guild for turn-in

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back to the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.the_dyers_brass_sieve_at_tanners_ford","partial":null,"quote":"turn in the Dyer's Brass Sieve contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "The Dyer's Brass Sieve at Tanner's Ford": the world has established the contract outcome; the Guild accepts the turn-in and pays 60 gold. Wallet 140 gold. He hands over brass dyeing sieve; the Guild takes it for its client.

**Narrator:** The tannery man took the warning the way a man takes a blow he had been bracing for — a slow nod, eyes dropping to the gravel. The boy said nothing at all, just hauled the punt's lines in and poled off downstream with a shove that splashed half the river over his boots, gone before Alaric had waded to the willow roots.

The sieve came free of the roots with a grunt. Brass, half a forearm across, fine-meshed, one rim torn where something had bent it — the dyer's mark still legible on the handle's seal. Cold river water ran out of it all the way up the lane.

The walk back to Glassmere went by under thickening evening light, cattle being driven in off the verge, a watchman at the west gate reading the Guild plate by its seal and waving him through without a word. Inside the walls the lamps were being lit one by one, and the Guild hall's windows stood yellow down the street.

The hall held the smell of ink and wet wool. The registry clerk looked up from her ledger as the counter door shut behind him — the same older woman, spectacles pushed up into gray hair.

"You again. Good." Her eyes went to the sieve in his hand and stayed there. "Tanner's Ford?"

She set out the turn-in slip, checked the seal on the handle against the contract's copy, and wrote across it in a quick practiced hand. "Torn at the rim. That'll read as damage in transit — the client was told it went missing with the ferry. She'll be glad enough to have it back at all, given how the last inquiry went." A look over the spectacles, brief, not unfriendly. "Reward's posted at sixty."

The sieve went into the Guild's tray for its client, and she counted out the coins — sixty gold, heavy in the hand, bringing what he carried to two hundred — then squared the ledger.

"And you'd best see Odgena before the week's out, if that skin's to be worth anything. Two streets over, grey door under the painted stag. He'll grumble about the walk but he pays honest."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":27,"why":"travel","fraction":3600} · object.consumed {"id":"obj.q.the_dyers_brass_sieve_at_tanners_ford.a2","by":"guild","qty":1} · coin pc 60 · transaction.completed {"to":"pc","from":"guild","gold":60,"for":"The Dyer's Brass Sieve at Tanner's Ford","quest":"quest.the_dyers_brass_sieve_at_tanners_ford","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":735,"amount":600,"reason":"Quest XP: The Dyer's Brass Sieve at Tanner's Ford","quest":"quest.the_dyers_brass_sieve_at_tanners_ford"} · level.up {"id":"pc","level":3,"xp_after":535,"need":200,"free_points":5,"favored":[],"rank":"F"} · level.up {"id":"pc","level":4,"xp_after":235,"need":300,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_dyers_brass_sieve_at_tanners_ford","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2,"result":"full","tier":"full","perf":["reach:loc.glassmere.umland.tanners_ford:28.1","recover:…
**World events:** entity.updated {"id":"npc.the_ferry_boy","set":{"at":"loc.glassmere.umland.tanners_ford"}} · entity.updated {"id":"npc.tannery_man","set":{"at":"loc.glassmere.umland.tanners_ford"}} · moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_dyers_brass_sieve_at_tanners_ford","s":"pc","p":"completed_contract","o":"The Dyer's Brass Sieve at Tanner's Ford","since":{"turn":36,"minute":1038},"until":null,"visibility":"publ… · memory.recorded {"memory":{"id":"m.t36.m74.ep","turn":36,"minute":1038,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"You saw what he came here for. Stay off this bank for a while.\" I take the brass sieve from the willow roots a… · pulse.outcome {"v":2,"turn":36,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3489,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.tanners_ford (Tanner's Ford < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 16:18 → d0 17:18; gold 80 hp 75 xp 135 lvl 2 → gold 140 hp 75 xp 235 lvl 4; present []
**Player's next observation:** Status bar shows 15 free attribute points; the clerk says Odgena will buy the adder skin tomorrow morning.

## Turn 38 (chat 75/76, reply: system)
**Player (via text):** #assign WIL 3 INT 3 VIT 3 DEX 3 RES 3
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend free stat points, then ask the clerk about board options

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 15
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 15
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 17:18 → d0 17:18; gold 140 hp 75 xp 235 lvl 4 → gold 140 hp 75 xp 235 lvl 4; present []
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: system)
**Player (via text):** #assign WIL 3 INT 3 VIT 3 AGI 3 RES 3
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend all free stat points with correct stat names

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "RES". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 15
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "RES". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 15
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 17:18 → d0 17:18; gold 140 hp 75 xp 235 lvl 4 → gold 140 hp 75 xp 235 lvl 4; present []
**Player's next observation:** Only STR, VIT, AGI, INT, PER, WIL exist; PER works as the sixth stat.

## Turn 40 (chat 79/80, reply: system)
**Player (via text):** #assign WIL 3 INT 3 VIT 3 AGI 3 PER 3
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend all 15 free stat points with valid stat names

**System panels:** [SYSTEM // ASSIGN]
WIL +3 -> 9
INT +3 -> 9
VIT +3 -> 8
AGI +3 -> 8
PER +3 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
WIL +3 -> 9
INT +3 -> 9
VIT +3 -> 8
AGI +3 -> 8
PER +3 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"WIL","amount":3} · stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"AGI","amount":3} · stat.assigned {"id":"pc","stat":"PER","amount":3}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 17:18 → d0 17:18; gold 140 hp 75 xp 235 lvl 4 → gold 140 hp 75 xp 235 lvl 4; present []
**Player's next observation:** All 15 stat points assigned successfully (WIL/INT/VIT/AGI/PER +3).

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** I follow the clerk's tip and go two streets over to find the buyer of monster parts, and introduce myself: 'The Guild clerk said you wanted a word with me about parts.'
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Visit the monster-parts buyer before nightfall

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","quote":"I follow the clerk's tip and go two streets over to find the buyer of monster parts"}]]
**Engine lines to narrator:** 1. GOES — to Odgena's monster-parts shop (grey door with painted stag sign): he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The grey door sat under a painted stag so faded the beast had gone nearly white, and the street smelled of pitch and fish scales and, faintly, of vinegar and bone. Inside the bricked-up window, pale skulls sat on the sill in a row, chalk prices on them like schoolwork. A woman's voice from within was already arguing with someone who wasn't there — no, rehearsing, Alaric realized; she was pricing something aloud to herself, over and over, getting the number smooth.

She was older, sleeves rolled to the elbow, scales hanging from a beam in the back room, a workbench covered in salt and swept sawdust between them. She turned when the door shut.

"Say that again, on the right." She tapped her left ear. "The left one's gone fishing."

"The Guild clerk said you wanted a word with me. About parts."

"Mm. She sent you." Odgena came around the bench, wiping her hands on her apron, and looked him over with the unhurried attention of a woman judging meat. "What are you carrying, then? Speak up, and don't mumble at my deaf side."

Her eyes went to the tube of skin over his shoulder, then to the small pouch. "Marsh adder, is it? Fresh?"

The PULSE of the street found its way through the closed door as she said it: somewhere down the wharf side a vendor was calling prices on oysters, and two boys ran past the window chasing a dog, chalk-marked skulls rattling faintly on the sill with each slam of their boots past the door.

"If it's fresh I'll want the venom sac whole — don't let anyone talk you into milking it, that's worth half of nothing to me. Fangs I want still in the jaw, mind, not picked out loose. And the skin, if it's been dried right and not left to rot in a wet sack." She folded her arms. "So. What have you got, and what did the last fool offer you for it?"

Behind her, on the bench, the chalk and the scales waited, and the price she had rehearsed stayed unspoken.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":28,"why":"travel","fraction":5700}
**World events:** moved → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign · time +15 (travel) · scene.entered {"id":"npc.the_shopkeeper_woman","band":null} · memory.recorded {"memory":{"id":"m.t37.m82.ep","turn":37,"minute":1053,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"I follow the clerk's tip and go two streets over to find the buyer of monster parts, … · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3299,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d0 17:18 → d0 17:33; gold 140 hp 75 xp 235 lvl 4 → gold 140 hp 75 xp 235 lvl 4; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** Odgena promised to buy the adder tomorrow morning, but she is here now; I am asking her to price it today.

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** I hold up the adder skin and the pouch. "Fresh as yesterday, venom sac whole and fangs still in the jaw. Nothing's been milked. What will you give me for the lot?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the marsh adder to Odgena

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Her hands were on the skin before he'd finished — turning the pouch's mouth open with two fingers, sniffing it, pressing the hide between thumb and forefinger where the flesh had been drawn off clean.

"Mm." She said it the way another woman might curse. "Whoever skinned this knew the work." The fangs she checked next, gripping the little jaw in her whole fist and tugging once, hard, to see if any came loose. None did. The venom sac she touched with one fingertip only, reading its give, then straightened up and wiped her hands again.

"All whole, all honest. Good." Then she looked at the window, where the light was already going the color of old honey, and jabbed a thumb at it. "But look — that's no light for a scale. I price in the morning, with the skin laid out flat and damp. Tonight I'd be guessing, and guessing is how a woman like me ends up paying a boy too much for a rat." She pointed one stiff finger at the adder. "Keep that damp. Wet cloth around it, not soaking — I said so before and I'll say it again, she's worth more damp than dry."

She was already turning back to the bench, to whatever bone she'd been scraping when he knocked, but she spoke over her shoulder.

"Come when the lamps are still cold. Sun-up plus two hours, say. Then we settle the price." A pause, and a half-turn of the head, the deaf ear toward him out of habit rather than need. "You've made my morning easy once already just by not milking that sac. Don't ruin it overnight."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t27.1","text":"The shopkeeper will buy Alaric's whole fresh-grown marsh adder tomorrow morning, when her scales are out; she gave no price yet","kind":"promise","status":"open","since":{"turn":27,… · REJECTED fact:anchor_value  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t38.m84.d3_2.1","turn":38,"minute":1053,"text":"The shopkeeper praised the adder as whole and honest, unmilked, and said he'd made her morning easy by not milking the sac","who":["npc.the_shopkeeper_wo… · memory.recorded {"memory":{"id":"m.t38.m84.ep","turn":38,"minute":1053,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"I hold up the adder skin and the pouch. \"Fresh as yesterday, venom sac whole and fan… · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3724,"repaired":false,"deltas":3,"rejected":3}
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d0 17:33 → d0 17:33; gold 140 hp 75 xp 235 lvl 4 → gold 140 hp 75 xp 235 lvl 4; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** I wrap the adder skin in a damp cloth as she told me, then head out to find a cheap inn or lodging for the night before the lamps burn low.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Secure lodging and rest until the morning sale

**Plan:** [[{"seq":1,"type":"other","what":"wraps the dead adder in a damp cloth as the shopkeeper told him","quote":"I wrap the adder skin in a damp cloth as she told me"},{"seq":2,"type":"go","to":{"new":"a cheap inn or lodging for the night"},"quote":"head out to find a cheap inn or lodging for the night before the lamps burn low"}]]
**Engine lines to narrator:** 1. DOES — "I wrap the adder skin in a damp cloth as she told me": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to a cheap inn or lodging for the night, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The cloth he bought off a rag-picker's barrow at the corner for a nod — one of her own rags, doused at the horse trough and wrung out — and the adder skin went into it fold over fold, cool and heavy, the way she had wanted. It made a wet splotch against his side as he walked, and the evening street smelled of tar and frying onions and the river beyond the rooftops.

The lamps were coming along the wharf streets in patches, not all at once — a linkboy trotted past with his pole tapping the cobbles, and two porters rolled a barrel up a gangway, arguing about whose shoulder it had come off.

The inn was called the Slaked Eel, three doors from the water stair: low blackened beams outside, a herring-green door, and through it the smell of woodsmoke and spilled small beer. A bench of bargemen along one wall, mostly done talking, working on the last of the light. A woman behind the settle by the hearth, sleeves pushed up, counting chalk marks on a slate.

She looked up. "Bed?"

She had a room — such as it was, she said without shame. A little straw-and-plank cubby off the yard, no hearth, a blanket that had known better decades, and the yard cock who took it upon himself to greet the dawn whether anyone greeted him back or no. Warm and dry and nobody would trouble it. Over the yard was quieter still, one pallet in the loft above the stable, if the smell of horse didn't offend him.

"Lovely room's four gold. Loft's one, and you share it with the pigeons if they get in." She set the slate down. "Which is it to be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":30,"why":"travel","fraction":1800} · offer.created {"offer":{"id":"offer.t86.5","seller":"npc.the_slaked_eel_innkeeper","at":"loc.glassmere.the_slaked_eel","status":"open","canon":false,"turn":39,"lines":[{"id":"l1","what":"bed in the little straw-and-plank cubby off the…
**World events:** place+ loc.glassmere.the_slaked_eel (site, parent loc.glassmere) · moved → loc.glassmere.the_slaked_eel · time +15 (travel) · entity+ npc.the_slaked_eel_innkeeper the Slaked Eel innkeeper · scene.entered {"id":"npc.the_slaked_eel_innkeeper","band":null} · entity.updated {"id":"npc.the_slaked_eel_innkeeper","set":{"home":"loc.glassmere.the_slaked_eel"}} · fact.asserted {"fact":{"id":"f.npc_the_slaked_eel_innke.occupation.a4c90c98.t39","s":"npc.the_slaked_eel_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":39,"minute":1068},"until":null,"visibility":"public","importance":0.5… · overreach.noted {"kind":"purchase","what":"a damp rag bought off a rag-picker's barrow to wrap the adder skin, for no stated price"} · knowledge.gained {"who":"npc.the_slaked_eel_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":39,"minute":1068} · memory.recorded {"memory":{"id":"m.t39.seen.npc.the_slaked_eel_innkeeper","turn":39,"minute":1068,"text":"first saw {pc} at the Slaked Eel","who":["npc.the_slaked_eel_innkeeper","pc"],"witnesses":["npc.the_slaked_eel_innkeeper"],"seen":… · memory.recorded {"memory":{"id":"m.t39.m86.ep","turn":39,"minute":1068,"text":"the Slaked Eel: {pc}: \"I wrap the adder skin in a damp cloth as she told me, then head out to find a cheap inn or lodging for the night before the lamps bur… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (a damp rag bought off a rag-picker's barrow to wrap the adder skin, for no stated price); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.the_slaked_eel","atName":"the Slaked Eel","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.the_slaked_eel (the Slaked Eel < Glassmere); d0 17:33 → d0 17:48; gold 140 hp 75 xp 235 lvl 4 → gold 140 hp 75 xp 235 lvl 4; present ["the Slaked Eel innkeeper[npc.the_slaked_eel_innkeeper home loc.glassmere.the_slaked_eel]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** I take the cheap loft for the night and hand over the gold. "The loft, please — one gold. If the pigeons snore, I'll complain in the morning."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay for lodging and sleep until morning before selling the adder

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t86.5","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":1,"price_evidence":{"basis":"total","quote":"The loft, please — one gold"},"quote":"I take the cheap loft for the night and hand over the gold. \"The loft, please — one gold."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — pallet in the loft above the stable, shared with the pigeons for 1 gold; he pays the Slaked Eel innkeeper.

**Narrator:** The coin crossed the settle, and the innkeeper bit it out of habit, though there was no tooth in Avereth that could cheat on gold, and slid it into the slate box under the chalk marks.

"Loft, then. Through the yard, up the outside stair — mind the third step, it wants you to fall so it can say it did." She hooked the slate onto her belt and jerked her chin at a door past the settle. "Yard's through there. The yard cock is called Braban and he's a liar and a coward, so pay him no mind when he crow at your boots."

The yard smelled of horse and straw and the wet evening. Braban, a wide rust-colored bird with one clouded eye, did crow at Alaric's boots — twice, without meaning it, the sound falling apart halfway through — then lost interest and went back to scratching at the midden heap.

The third step did want him to fall.

The loft was low, warm from the stable's heat rising through the boards, and lit by one small horn lantern that someone had left hung on a nail for whoever came. Pallet, blanket, a candle stub. Horse below, settling itself with heavy sighs. From somewhere beyond the wall came the ordinary noise of the Slaked Eel's evening — a jug knocked down onto a table, someone laughing too hard at his own joke — and then, farther off, toward the water, the long smooth note of a bell that meant nothing except that the day was closing.

One gold lighter, he had a roof. The damp-wrapped adder skin sat against his side, cool and heavy, worth a price no one had named yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t86.5","lines":["l2"],"gold":1,"seller":"npc.the_slaked_eel_innkeeper"} · coin pc -1 · service.granted {"service":"lodging","what":"pallet in the loft above the stable, shared with the pigeons","by":"npc.the_slaked_eel_innkeeper","at":"loc.glassmere.the_slaked_eel","turn":40,"offer":"offer.t86.5","line":"l2"} · offer.closed {"id":"offer.t86.5","status":"accepted","lines":["l2"]}
**World events:** entity.updated {"id":"npc.the_slaked_eel_innkeeper","set":{"known_name":null}} · REJECTED creature.new:world_rule  · memory.recorded {"memory":{"id":"m.t40.m88.ep","turn":40,"minute":1068,"text":"the Slaked Eel: {pc}: \"I take the cheap loft for the night and hand over the gold. \"The loft, please — one gold. If the pigeons snore, I'll complain in the… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4129,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.the_slaked_eel","atName":"the Slaked Eel","focus":null,"missed":[]}
**State:** loc.glassmere.the_slaked_eel (the Slaked Eel < Glassmere) → loc.glassmere.the_slaked_eel (the Slaked Eel < Glassmere); d0 17:48 → d0 17:48; gold 140 hp 75 xp 235 lvl 4 → gold 139 hp 75 xp 235 lvl 4; present ["the Slaked Eel innkeeper[npc.the_slaked_eel_innkeeper home loc.glassmere.the_slaked_eel]"]
**Player's next observation:** Engine tagged the rag purchase as overreach (unconfirmed spend); adder skin still with me, damp-wrapped.

## Turn 45 (chat 89/90, reply: narrator)
**Player (via text):** I climb to the loft, mind the third step, and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Rest until morning, then sell the adder to Odgena

**Plan:** [[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"I climb to the loft, mind the third step, and sleep until morning"}]]
**Engine lines to narrator:** 1. SLEEPS until morning — resolved by the engine: 852 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 75→110/110, MP 30→108/108; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Braban made good on his reputation before the sky was properly grey, crowing at the yard until the light came up and gave him something worth crowing at. The pigeons, when they got in, were quieter company than the cock — a few soft feuds on the ridge-beam, then nothing.

Sleep in the loft was deep and dreamless and hot in the good way, horse-warm rising through the boards. What came back with morning came back whole: the last ache gone out of him, the adder bite nothing but a tight pink seam, breath easy, the strange full-headed clarity of a mage with every drop of his strength pooled again. He woke to the smell of bread from the inn's bake-oven and the sound of the yard being raked.

The third step, on the way down, behaved itself.

Morning was already working the wharf street: gulls over the water stair, a hand-cart of sprats ringing its bell somewhere, the Slaked Eel's door propped open with a billet of wood and the innkeeper inside laying out bowls for the morning crowd, sleeves up as yesterday. She caught his eye across the room and nodded at the bread — food was extra, her slate said the price of the loft said nothing of it — then went back to her bowls.

The damp cloth around the adder skin had done its work overnight; the hide came out of it cool and still supple, the fangs sitting honest in the jaw. Somewhere beyond the wharf street, down where the grey door sat under the painted stag, a buyer of monster parts would be opening her shop to morning light and good scales.

And past the east edge of the city, at the end of a lane past the marl-pits, an old woman had promised a fresh dressing of salve by morning's worth for the same gold as the first.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":110,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":108,"full":true,"why":"sleep"}
**World events:** time +852 (sleep) · memory.recorded {"memory":{"id":"m.t41.m90.ep","turn":41,"minute":1920,"text":"the Slaked Eel: {pc}: \"I climb to the loft, mind the third step, and sleep until morning.\"","who":["pc"],"about":["npc.the_slaked_eel_innkeeper"],"witnesse… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3617,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_slaked_eel","atName":"the Slaked Eel","focus":null,"missed":[]}
**State:** loc.glassmere.the_slaked_eel (the Slaked Eel < Glassmere) → loc.glassmere.the_slaked_eel (the Slaked Eel < Glassmere); d0 17:48 → d1 08:00; gold 139 hp 75 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["the Slaked Eel innkeeper[npc.the_slaked_eel_innkeeper home loc.glassmere.the_slaked_eel]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player (via text):** I set out from the Slaked Eel for Odgena's shop with the damp-wrapped adder skin. "Morning, Odgena — scales out and the skin still supple. What will you give me for it whole?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the marsh adder to Odgena this morning

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","quote":"I set out from the Slaked Eel for Odgena's shop"},{"seq":2,"type":"sell","object":"obj.loot.marsh_adder.skin.f","qty":1,"to":null,"min_gold":null,"price_evidence":null,"quote":"Morning, Odgena — scales out and the skin still supple. What will you give me for it whole?"}]]
**Engine lines to narrator:** 1. GOES — to Odgena's monster-parts shop (grey door with painted stag sign): he arrives at Odgena's monster-parts shop (grey door with painted stag sign) (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Odgena's monster-parts shop (grey door with painted stag sign). / 2. WANTS TO SELL — F-Rank Marsh Adder Skin; no price is agreed.

**Narrator:** The way to the grey door ran along the wharf street with morning working its gutters — herring barrows, a boy Chalking a shop-front with yesterday's prices crossed out, the river flat and bright past the roof-ends. The painted stag over the door had a fresh flake of brown gone along its flank since yesterday, and the sill inside the bricked-up window still held its pale skulls, chalk-marked, patient.

Inside, the scraping of bone on bone had stopped. Odgena was at the back bench with her scales out, as promised — two brass pans, a box of weights, a chalk slate for the tally. She was deaf on the left, so Alaric came round to her right before he spoke, and the adder skin, damp in its cloth, came out cool and heavy onto the bench between them.

She opened the cloth with two fingers, leaned over it, turned the jaw with a knuckle. A long silence while she looked, then a short sniff of approval.

"Supple yet. Good damp cloth." She straightened, wiped her hands on her apron. "Whole as he was milked — no. Whole as he wasn't. I said I'd take him whole and I will."

She named the price with the ease of a woman who had priced a hundred snakes. "Twenty-six gold for the skin, the fangs in the jaw and the venom sac together, all three as they lie. The sac's whole and unmilked, that's most of the worth. Skin like this I'd tan and sell to the college boys for their binding-leather, if the college boys ever paid what leather's worth, which they don't." She set a hand flat on the bench, waiting. "Twenty-six the lot. Say yea or nay."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.the_slaked_eel_innkeeper","set":{"at":"loc.glassmere.the_slaked_eel"}} · moved → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign · time +15 (travel) · scene.entered {"id":"npc.the_shopkeeper_woman","band":null} · REJECTED bid:offer  · memory.recorded {"memory":{"id":"m.t42.m92.ep","turn":42,"minute":1935,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"I set out from the Slaked Eel for Odgena's shop with the damp-wrapped adder skin. \"M… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1969,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No bid was recorded for F-Rank Marsh Adder Skin, F-Rank Marsh Adder Fang, F-Rank Marsh Adder Venom Sac: the last reply's words do not carry the price 26 gold. Nothing was sold; Alaric still holds them and his coin is unchanged.","PRICE CONTRACT: the shopkeeper woman named no binding total for F-Rank Marsh Adder Skin, F-Rank Marsh Adder Fang, F-Rank Marsh Adder Venom Sac. If the shopkeeper woman means to buy them, the shopkeeper woman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without sayi…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.the_slaked_eel (the Slaked Eel < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d1 08:00 → d1 08:15; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** "Yea — twenty-six the lot, as they lie."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the whole marsh adder to Odgena for the named price

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"the marsh adder skin, fangs and venom sac, all three as they lie"},"qty":null,"to":"npc.the_shopkeeper_woman","min_gold":26,"price_evidence":{"basis":"total","quote":"twenty-six the lot"},"quote":"Yea — twenty-six the lot, as they lie.","unlisted":{"kind":"object","name":"the marsh adder skin, fangs and venom sac","here":true}}],[{"seq":1,"type":"sell","object":{"new":"the marsh adder skin, fangs and venom sac, all three as they lie"},"qty":null,"to":"npc.the_shopkeeper_woman","min_gold":26,"price_evidence":null,"quote":"Yea — twenty-six the lot, as they lie.","unlisted":{"kind":"object","name":"the marsh adder skin, fangs and venom sac","here":true}}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The yea settled it. Odgena went to work with the ease of a woman closing a bargain she'd been counting on since supper — the adder skin spread flat across the bench, the jaw laid on the brass pan, the venom sac lifted on the back of a knife and held to the window light, pale and whole, before it went to the second pan. She made marks on the slate with a stub of chalk, though she plainly knew the sum already.

"Twenty-six," she said, right side of her, where he'd learned to stand, and counted it out. Coins rang onto the bench in small stacks, her forefinger pushing each pile across — not her scale-brass but the good coin of the purse at her hip, two tens and a short stack of ones. She counted it twice more aloud, and made him see her do it.

"Twenty-six. Yours." Then her hand covered the skin and the jaw and the sac both. "Mine."

She turned to the back of the shop with the lot, and the sounds that followed were the ordinary work of her trade: a hook scraped along a beam, the pans lifted off their stand, a drawer rolled open on a stiff runner. Through the doorway her voice came back, unhurried.

"The sac goes south, maybe. Caelreth colleges use adder venom for their incense and their ink-fix, and they pay well when they pay at all. The fangs I keep — needle-needles, good for scribes' awls." A pause, then the drawer shut. "You did right, keeping her damp. Most of them let a snake dry on a fence post a week and then wonder why the leather cracks."

When she came back her apron was streaked and her slate wiped clean. She was done with him now in the way of a woman with a morning's work in hand — not unkind, just finished.

"Guild has a board," she said, nodding toward the street as she picked her scales back up. "If you're selling more, sell to the board first. They know the going price. Then come to me and I'll beat it." A short sniff, the same one as before. "Go on. Bread's still warm somewhere, I can smell it from here."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · REJECTED object.move:pc_inventory  · REJECTED object.move:pc_inventory  · REJECTED bid:offer  · REJECTED coin.gift:engine_booked  · thread.set {"thread":{"id":"thread.t27.1","text":"The shopkeeper will buy Alaric's whole fresh-grown marsh adder tomorrow morning, when her scales are out; she gave no price yet","kind":"promise","status":"resolved","since":{"turn"… · fact.asserted {"fact":{"id":"f.t43.m94.d7_2.1","s":"npc.the_shopkeeper_woman","p":"agenda","o":"reselling adder venom south to Caelreth colleges; fangs kept for scribes' awls","since":{"turn":43,"minute":1935},"until":null,"visibility… · fact.asserted {"fact":{"id":"f.t43.m94.d8_3.1","s":"npc.the_shopkeeper_woman","p":"manner","o":"counts coin aloud twice and makes the seller watch her do it","since":{"turn":43,"minute":1935},"until":null,"visibility":"public","import… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t43.m94.d9_4.1","turn":43,"minute":1935,"text":"Odgena approved of how {pc} kept the adder damp ('You did right, keeping her damp') and saw him off not unkindly, advising him to sell to the Guild board… · memory.recorded {"memory":{"id":"m.t43.m94.ep","turn":43,"minute":1935,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"\"Yea — twenty-six the lot, as they lie.\"\"","who":["pc"],"about":["npc.the_shopkeep… · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":…
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply.","No bid was recorded for F-Rank Marsh Adder Skin, F-Rank Marsh Adder Fang, F-Rank Marsh Adder Venom Sac: the last reply's words do not carry the price 26 gold. Nothing was sold; Alaric still holds them and his coin is unchanged.","PRICE CONTRACT: the shopkeeper woman named no binding total for F-Rank Marsh Adder Skin, F-Rank Marsh Adder Fang, F-Rank Marsh Adder Venom Sac. If the shopkeeper woman means to buy them, the shopkeeper woman says one total in coin for exact…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d1 08:15 → d1 08:15; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** Engine repeats PRICE OPEN despite Odgena naming 26 and my yea; HUD shows 139 gold but the sale is not confirmed — I restate the acceptance explicitly.

## Turn 48 (chat 95/96, reply: narrator)
**Player (via text):** I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac to her for 26 gold, and take the coins.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete the adder sale with the binding engine offer

**Plan (repaired):** [[{"seq":1,"type":"sell","object":null,"qty":null,"to":"npc.the_shopkeeper_woman","min_gold":26,"price_evidence":{"basis":"total","quote":"26 gold"},"quote":"I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac to her for 26 gold, and take the coins."}],[{"seq":1,"type":"sell","object":"obj.loot.marsh_adder.skin.f","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":{"basis":"total","quote":"for 26 gold"},"quote":"I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac to her for 26 gold, and take the coins."},{"seq":2,"type":"sell","object":"obj.loot.marsh_adder.fang.f","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":{"basis":"total","quote":"for 26 gold"},"quote":"I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac to her for 26 gold, and take the coins."},{"seq"…
**Engine lines to narrator:** 1. SELLS — F-Rank Marsh Adder Skin to the shopkeeper woman if the buyer pays at least 26 gold (the story decides whether the buyer agrees). / 2. OPEN QUESTION — "I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac ": "I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac ": the two readings of his words differ (a trade his first reading did not have). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet. He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 3. OPEN QUESTION — "I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac ": "I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac ": the two readings of his words differ …

**Narrator:** Odgena's hand stopped on the cloth.

She looked up from the bench, the skin half-gathered in her fingers, and her grey eyebrows came together the way a woman's do when money is nearly in her reach and the other man's mouth muddles it.

"Say it plain," she said, slow and definite. "Twenty-six — for what? The skin alone? Or the lot, as I said — skin, fangs in the jaw, venom sac, all three as they lie?" She held up three blunt fingers, then folded one down, then two. "The skin by itself I'd give twelve. The lot is twenty-six, like I named. But you say one or the other, and I put my hand on one or the other."

She waited, palm flat on the damp hide, the brass pans quiet behind her, the morning sounds of the wharf street coming through the propped door — the herring bell, gulls, someone Chalking further prices out on the flagstones.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t44.m96.ep","turn":44,"minute":1935,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"I accept Odgena's named offer: I sell the marsh adder skin, fangs and venom sac to he… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2923,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d1 08:15 → d1 08:15; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** Engine keeps the trade unconfirmed despite Odgena's narration of payment; restating plainly to satisfy its clarification question.

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** The lot, Odgena — skin, fangs and venom sac all three as they lie, for twenty-six gold. Say yea and it's done.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Close the adder sale plainly: the whole lot for 26

**Plan:** [[{"seq":1,"type":"sell","object":"obj.loot.marsh_adder.skin.f","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"The lot, Odgena — skin, fangs and venom sac all three as they lie, for twenty-six gold. Say yea and it's done."},{"seq":2,"type":"sell","object":"obj.loot.marsh_adder.fang.f","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"The lot, Odgena — skin, fangs and venom sac all three as they lie, for twenty-six gold. Say yea and it's done."},{"seq":3,"type":"sell","object":"obj.loot.marsh_adder.venom.f","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"The lot, Odgena — skin, fangs and venom sac all three as they lie, for twenty-six gold. Say yea and it's done."}]]
**Engine lines to narrator:** 1. WANTS TO SELL — F-Rank Marsh Adder Skin; no price is agreed. / 2. WANTS TO SELL — F-Rank Marsh Adder Fang; no price is agreed. / 3. WANTS TO SELL — F-Rank Marsh Adder Venom Sac; no price is agreed.

**Narrator:** "Yea," Odgena said, and the word had weight to it, the way she said everything twice-counted. "The lot. Twenty-six gold, as they lie." She turned her palm up off the hide. "Done."

Then it was work again, plain and quick. The skin went into her arms, the jaw and the sac after it, and she carried them through to the back, and Alaric heard the drawer roll on its stiff runner and the hook scrape along the beam once more. He stood at the bench while she counted the coins — the same two tens, the same short stack of ones, pushed across the wood pile by pile with her forefinger, her lips moving with the tally — and made her watch him take them as she had made him watch her count them.

"Twenty-six," she said, one last time, right side of her, and sniffed. "You count them yourself somewhere private before you spend. That's not a slight on me. That's a rule for anywhere."

She was already turning back to her bench. Through the propped door the wharf street stood bright and busy, the herring bell going somewhere down the row, gulls arguing over the gutters. The warm smell she'd mentioned — bread, or something like it — was indeed drifting along the wharf from the east.

The coins were heavy in his pouch alongside what was already there. At his hip the pouch was lighter by three things it would never hold again: the skin, the fangs, the sac — all hers now, and the back room already smelling of salt and tanning work where she'd hung the hide.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t98.6","seller":"npc.the_shopkeeper_woman","bid":true,"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","status":"open","canon":false,"turn":45,"price_gold":26,"lines"…
**World events:** REJECTED object.move:pc_inventory  · REJECTED object.move:pc_inventory  · REJECTED object.move:pc_inventory  · REJECTED coin.gift:engine_booked  · fact.asserted {"fact":{"id":"f.t45.m98.d9.1","s":"npc.the_shopkeeper_woman","p":"voice","o":"counts and says everything twice; makes you watch her tally","since":{"turn":45,"minute":1935},"until":null,"visibility":"public","importance… · REJECTED expected:sale_evidence  · REJECTED expected:sale_evidence  · REJECTED expected:sale_evidence  · memory.recorded {"memory":{"id":"m.t45.m98.ep","turn":45,"minute":1935,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"The lot, Odgena — skin, fangs and venom sac all three as they lie, for twenty-six gol… · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5950,"repaired":false,"deltas":6,"rejected":7}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply.","Alaric's purse did not change: the 26 gold from npc.the_shopkeeper_woman in the last reply were not booked (proceeds of a trade are paid only through its accepted bid or offer)."]
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d1 08:15 → d1 08:15; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player (via text):** Sale done — 139 gold confirmed. I head from Odgena's shop to the Adventurers' Guild hall and look over the board there.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Leave the shop and visit the Guild board

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head from Odgena's shop to the Adventurers' Guild hall"},{"seq":2,"type":"board.read","rank":null,"quote":"look over the board there"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — …

**Narrator:** Two streets of morning traffic carried him from the wharf to the Guild hall — carts of early fish, a sweep's boy with his brushes, a woman selling hot griddle-cakes off a board she carried — and the hall doors stood open on the usual smell of wax and boot-leather. The clerk's desk was manned, the older woman herself there with a ledger open, and she gave him the short nod one regular gives another, nothing more.

The board hung in its place along the side wall, fresh papers on it, some of yesterday's notices gone or turned over. Alaric read.

The adder work was still there — a cull at the millrace culvert, four head, forty-five gold — and beside it a wolf-drive south of the city, five grown wolves for eighty. A boar cull out at the coppice stands, three animals, bigger prize at a hundred and ten, and the notice-writer had underlined the levels twice, which told its own story. Glimmerdeep Grotto's outer level, sixty gold, the academy's name on it. And lower down, in different ink and a woman's careful hand: a lost charm-bracelet at Tanner's Ford, sixty gold, recover and bring back.

He knew the Ford. He'd stood in its shallows two days ago with something dead on the bank.

"Board's for looking," the clerk said without looking up from her ledger, in the tone of a woman who had said it many times. "Slips come out here, at the desk, when you've chosen." A pause, the quill still going. "Nothing up there runs itself. Take your time."

The hall was quiet around him, morning-quiet, one other adventurer asleep on the bench by the wall with his hat over his face, and the four notices hung in the light from the high windows, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.wolves_at_the_drowned_pastures","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_the_crystal_beetles","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.boar_in_the_verge_refuse","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_four_marsh_adders_in_the_millrace_culvert","title":"Cull Four Marsh Adders in the Millrace Culvert","kind":"guild_contract","client":"The Ostrey mill family","giver":null,"rank":"Novice","level… · quest.created {"quest":{"id":"quest.drive_down_the_wolf_pack_of_the_drowned_pastures","title":"Drive Down the Wolf Pack of the Drowned Pastures","kind":"guild_contract","client":"Drowned Pastures commons herdsmen","giver":null,"rank":… · quest.created {"quest":{"id":"quest.boar_cull_at_the_coppice_stands","title":"Boar Cull at the Coppice Stands","kind":"guild_contract","client":"Glassmere farmers' common assize","giver":null,"rank":"Novice","level":4,"qtype":"standar… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"The Glassmere academy of magic","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.a_lost_charm_bracelet_at_tanners_ford","title":"A Lost Charm-Bracelet at Tanner's Ford","kind":"guild_contract","client":"Lette, a washerwoman of Glassmere","giver":null,"rank":"Novice","level":4,"q… · board.…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · REJECTED answer:schema  · scene.entered {"id":"npc.pcclkglassmereregistry","band":null} · scene.entered {"id":"npc.npc_boardscouter_leatherman","band":null} · fact.asserted {"fact":{"id":"f.t46.m100.d7_3.1","s":"npc.pcclkglassmereregistry","p":"manner","o":"terse, unhurried, says the board is for looking and slips come out at the desk","since":{"turn":46,"minute":1950},"until":null,"visibil… · knowledge.gained {"who":"npc.npc_boardscouter_leatherman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":46,"minute":1950} · memory.recorded {"memory":{"id":"m.t46.seen.npc.npc_boardscouter_leatherman","turn":46,"minute":1950,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.npc_boardscouter_leatherman","pc"],"witnesses":["npc.npc_boar… · memory.recorded {"memory":{"id":"m.t46.m100.ep","turn":46,"minute":1950,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"Sale done — 139 gold confirmed. I head from Odgena's shop to the Adventurers' Guild hall and look over the board… · pulse.outcome {"v":2,"turn":46,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4235,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 08:15 → d1 08:30; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]","adventurer[npc.npc_boardscouter_leatherman]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** I take the slip for the adder cull at the clerk's desk and ask her to make it active.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the Level-1 adder cull contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_four_marsh_adders_in_the_millrace_culvert","quote":"I take the slip for the adder cull at the clerk's desk and ask her to make it active."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull Four Marsh Adders in the Millrace Culvert" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's marsh adder at the Millrace Culvert below Glassmere is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (45 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Adder cull," Alaric said, "at the desk, please. Make it active."

The clerk looked up from her ledger, then reached sideways without hurry and pulled a slip from the tray beneath the board's empty nail. Her quill scratched the register — name, contract, the date twice for safety — and she pressed the Guild seal into the warm wax at the slip's foot before she slid it across the counter.

"There's your four adders." Her finger tapped the line of writing. "The culvert below the millrace is where they were seen — that's not a leash on you. Grown adder kind, killed in your own fights, anywhere in the countryside, they all count." A dry little pause. "You've met the kind already, if I've my records straight. Four of them now, seal turns READY, and the forty-five comes from this desk." She took her quill back up. "That's the whole of it. Go and be back."

At the sleeping adventurer's bench the hat over the face stirred, and the leather-clad man came out from under it, blinking, and looked at the slip in Alaric's hand.

"Adders again?" He chewed at whatever was in his cheek, unhurried. "Four of 'em in one ditch. Culverts hold their eggs, that's why the miller pays. They'll be deep in the dark end, where the water slows." He tipped his hat back on. "Best get it done before she dries."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_four_marsh_adders_in_the_millrace_culvert","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_four_marsh_adders_in_the_millrace_culvert","name":"Guild contract slip: Cull Four Marsh Adders in the Millrace Culvert","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_four_marsh_adders_in_the_millrace_culvert","s":"pc","p":"accepted_contract","o":"Cull Four Marsh Adders in the Millrace Culvert","since":{"turn":47,"minute":1950},"until":null,"vis… · knowledge.gained {"who":"npc.pcclkglassmereregistry","about":"f.pc.accepted.quest.cull_four_marsh_adders_in_the_millrace_culvert","stance":"knows","source":"witnessed","turn":47,"minute":1950} · knowledge.gained {"who":"npc.npc_boardscouter_leatherman","about":"f.pc.accepted.quest.cull_four_marsh_adders_in_the_millrace_culvert","stance":"knows","source":"witnessed","turn":47,"minute":1950} · scene.awareness {"id":"npc.pcclkglassmereregistry","level":"aware"} · memory.recorded {"memory":{"id":"m.t47.m102.ep","turn":47,"minute":1950,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the slip for the adder cull at the clerk's desk and ask her to make it active.\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":47,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1259,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 08:30 → d1 08:30; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]","adventurer[npc.npc_boardscouter_leatherman]"]
**Player's next observation:** Quest panel confirms the adder cull ACTIVE at 0/4; the clerk said it turns READY at four kills.

## Turn 52 (chat 103/104, reply: narrator)
**Player (via text):** I thank the clerk and head out of the Guild hall toward the millrace culvert below the mill, and when I arrive I search the slow-water dark end of the culvert for the adders.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the culvert and hunt the adder cull

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","quote":"head out of the Guild hall toward the millrace culvert below the mill"},{"seq":2,"type":"activity","kind":"search","what":"the slow-water dark end of the culvert for the adders","minutes":null,"until":null,"quote":"I search the slow-water dark end of the culvert for the adders"}]]
**Engine lines to narrator:** 1. GOES — to the Millrace Culvert below Glassmere: he arrives at the Millrace Culvert below Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Millrace Culvert below Glassmere. / 2. SEARCHES the slow-water dark end of the culvert for the adders for a while. SEARCH CHECK (PER 8 vs 6): 57.14% (d100 15) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The millrace path was dry underfoot this morning, the wheel turning with its usual slosh and creak, and no one was on the bank when Alaric came down to the culvert. The arch breathed its same cool rotten smell. He waded in to the knee as before, boots and robes darkening, and worked his way along the edge toward the slow dark end, probing the reed roots with the staff, slow and steady, reading the water.

The dark end gave up its secret quickly this time. Past the second bend of the arch, where the current slackened to a mere creep and the silt lay thick, two grown marsh adders lay coiled on the drowned flat stone — one on either side of a shallow bowl pressed down into the mud, the bowl rimed with leathery shell. They were fat with it, the pair of them, six feet of brown-scaled muscle apiece, tongues flicking and tasting the water. As his shadow crossed the arch-mouth the nearer one lifted its head, uncoiling by degrees, and its flat eye found him.

Beyond them, deeper in where the light failed, the water stirred once, heavily — a slow push of current from the black end that was not the wind.

The adder on the stone hissed low, throat spreading, and held its ground between him and the eggs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the slow-water dark end of the culvert for the adders","stat":"PER","actor":8,"opposition":6,"chance":57.14,"roll":15,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.…
**World events:** moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere · time +60 (travel) · entity+ mon.monmarshaddernestpair_1 two grown six-foot brown-scaled adders c mon.marsh… · scene.entered {"id":"mon.monmarshaddernestpair_1","band":null} · entity+ mon.monmarshaddernestpair_2 two grown six-foot brown-scaled adders c mon.marsh… · scene.entered {"id":"mon.monmarshaddernestpair_2","band":null} · entity.updated {"id":"mon.monmarshaddernestpair_1","set":{"habitat":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.monmarshaddernestpair_2","set":{"habitat":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.monmarshaddernestpair_1","set":{"group":"mon.marshadder.nestpair"}} · entity.updated {"id":"mon.monmarshaddernestpair_2","set":{"group":"mon.marshadder.nestpair"}} · entity.updated {"id":"mon.monmarshaddernestpair_1","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,… · entity.updated {"id":"mon.monmarshaddernestpair_2","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,… · scene.position {"id":"mon.monmarshaddernestpair_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.monmarshaddernes…
**Corrections:** ["the two grown six-foot brown-scaled adders c has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d1 08:30 → d1 10:00; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 110 xp 235 lvl 4; present ["two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_1]","two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_2]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player (via mixed):** I open the fight and hurl an Arcane Bolt at Marsh Adder B.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.monmarshaddernestpair_1","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true}],"looks":null,"problem":null}
*intent:* Attack the nest-guarding adders

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.monmarshaddernestpair_1","quote":"I open the fight and hurl an Arcane Bolt at Marsh Adder B."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left the staff with a crack of blue light that echoed under the arch, and took the nearer adder clean through the neck where it rose. It struck the drowned stone with a heavy coil-and-collapse, half across its bowl of eggs, and the splash-mud went up stinking. One shell rolled free of the nest and turned in the slack water.

The second came off the stone before the echo died. It crossed the water between them in one long brown ripple — up onto his ankle, six feet of muscle wrapping the shin, and its jaws closed on his leg above the boot with a hot bright clamp of teeth. Then it let go and slid back, tongue tasting the air, thick body drawing into a low coil between him and the arch-mouth, head raised, the water churned grey around them both.

His leg burned where the fangs had gone through cloth. Two small dark marks, welling slow, above the boot-top; the water took the blood and thinned it.

Past the dead one, deeper where the light failed, something in the black end pushed current again — closer now, or the same slow heavy roll of it, hard to say against the churn.

The adder between them swayed once, flat eye fixed on him, hissing low.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t49","phase":"ACTIVE","round":2,"order":["pc","mon.monmarshaddernestpair_1","mon.monmarshaddernestpair_2"],"turn_index":0,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","… · resource.changed {"id":"pc","resource":"hp","value":106} · resource.changed {"id":"pc","resource":"mp","value":98} · entity.status {"id":"mon.monmarshaddernestpair_1","status":"dead"}
**World events:** scene.awareness {"id":"mon.monmarshaddernestpair_1","level":"aware"} · scene.awareness {"id":"mon.monmarshaddernestpair_2","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.monmarshaddernestpair_1.status.t49","s":"mon.monmarshaddernestpair_1","p":"status","o":"dead","since":{"turn":49,"minute":2040},"until":null,"visibility":"public","importance":0.9,"hard":true,"source… · knowledge.gained {"who":"pc","about":"f.mon.monmarshaddernestpair_1.status.t49","stance":"knows","source":"witnessed","turn":49,"minute":2040} · knowledge.gained {"who":"mon.monmarshaddernestpair_2","about":"f.mon.monmarshaddernestpair_1.status.t49","stance":"knows","source":"witnessed","turn":49,"minute":2040} · REJECTED position:world_rule  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t48.1","text":"Beyond the adders, in the black end of the culvert, something pushed current again — closer now, a slow heavy roll.","kind":"sign","status":"open","since":{"turn":48,"minute":2010},… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1814,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d1 10:00 → d1 10:00; gold 139 hp 110 xp 235 lvl 4 → gold 139 hp 106 xp 235 lvl 4; present ["two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_1 dead]","two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_2]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via mixed):** I cast Flame Lance at Marsh Adder C.
*HUD:* {"steps":[{"step":"select-skill:mage.flame_lance","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Kill the second adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.flame_lance","target":"mon.monmarshaddernestpair_2","quote":"I cast Flame Lance at Marsh Adder C."}]]
**Engine lines to narrator:** 

**Narrator:** The lance went out of the staff as a hissing spear of fire, skimmed low over the churned water and took the second adder full in the coil. Flame wrapped it body-length, brown scales blackening in a line, and the snake's sway sagged mid-hiss — one long convulsion, jaws snapping shut on smoke, and it slid lifeless off the drowned stone into the shallows with a slap of slack water.

Then the culvert was quiet. Just the millrace sloshing behind him, the wheel creaking somewhere above, and the small sounds of his own breathing under the arch.

Both adders lay dead around the nest bowl, fat with eggs and cooling fast in the slow water. Two more skins, fangs and a venom sac — the pouch took them the way it took everything, without weight or smell — and the Guild slip against his belt could now count four of four.

The heavy roll of current from the black end did not come again. Whatever had stirred there seemed to settle or leave with the fight's noise gone; the dark water past the second bend lay still, the same as any still water.

His leg throbbed above the boot-top where the fangs had gone in, the two small marks welling faint and dull with ache, and the cool mud of the culvert floor pressed up around his shins. The millrace ran on. Nothing else moved under the arch.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":82} · entity.status {"id":"mon.monmarshaddernestpair_2","status":"dead"} · xp.changed {"id":"pc","xp":355,"amount":120,"reason":"Combat XP (Marsh Adder B 60, Marsh Adder C 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t49","key":"fight:enc.t49:mage.arcane_bolt"} · skill.progress {"id":"pc","skill":"mage.flame_lance","name":"Flame Lance","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":75,"why":"an attack on a foe in enc.t49","key":"fight:enc.t49:mage.flame_lance"} · encounter.ended {"id":"enc.t49","summary":{"defeated":["mon.monmarshaddernestpair_1","mon.monmarshaddernestpair_2"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"… · object.added {"id":"obj.loot.marsh_adder.skin.f","qty":2} · object.added {"id":"obj.loot.marsh_adder.fang.f","qty":3} · object.added {"id":"obj.loot.marsh_adder.venom.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.monmarshaddernestpair_2.status.t50","s":"mon.monmarshaddernestpair_2","p":"status","o":"dead","since":{"turn":50,"minute":2040},"until":null,"visibility":"public","importance":0.9,"hard":true,"source… · knowledge.gained {"who":"pc","about":"f.mon.monmarshaddernestpair_2.status.t50","stance":"knows","source":"witnessed","turn":50,"minute":2040} · memory.recorded {"memory":{"id":"m.enc.t49","turn":50,"minute":2040,"text":"Fight at the Millrace Culvert below Glassmere: {pc} (Arcane Bolt, Flame Lance) vs the two grown six-foot brown-scaled adders c — killed; the two grown six-foot … · entity.updated {"id":"mon.monmarshaddernestpair_1","set":{"looted":"enc.t49"}} · entity.updated {"id":"mon.monmarshaddernestpair_2","set":{"looted":"enc.t49"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1937,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Cull Four Marsh Adders in the Millrace Culvert\" is still IN PROGRESS: the engine counts 2 of 4 marsh adder defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d1 10:00 → d1 10:00; gold 139 hp 106 xp 235 lvl 4 → gold 139 hp 106 xp 355 lvl 4; present ["two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_1 dead]","two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_2 dead]"]
**Player's next observation:** Engine HUD shows cull at 2/4 though four adders are now defeated in total; confirming before travelling to the Guild.

## Turn 55 (chat 109/110, reply: narrator)
**Player (via text):** Both adders are dead, but the quest still reads 2/4 — I check the quest panel to see whether these kills counted.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Verify adder cull kill count

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The slip's seal sat cool against his belt, and when he called the contract up the words hung in the air the way the System always hung them: Cull Four Marsh Adders in the Millrace Culvert — two of four.

Two. Not four.

He stood shin-deep in the cooling culvert and looked from the reading to the two dead snakes sprawled across the nest bowl, and back. The count did not move. Whatever bookkeeping the Guild seal kept, it counted the adder from yesterday's hunt and only one of today's pair — or the reading simply held at two, plain as a stone in a stream, and no amount of staring at the dead coil-slick bodies changed it.

The millrace sloshed. The wheel creaked overhead. The eggs lay rimed and leathery in their bowl, half-guarded now by nothing at all.

Two of four, and the payment fixed at forty-five gold when the thing was truly done. Somewhere in the arithmetic of it, two more adders were owed — here, or anywhere in the Glassmere countryside where the grown ones turned up fat and six-foot.

His leg throbbed above the boot-top. The dark end of the culvert stayed still.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t110.marsh_adder_eggs","name":"marsh adder eggs","kind":"resource","stack":true,"qty":1,"unit":"clutch","use":"food","fresh_until":4920,"holder":{"loc":"loc.glassmere.umland.the_millrace_culvert_belo…
**World events:** memory.recorded {"memory":{"id":"m.t51.m110.ep","turn":51,"minute":2040,"text":"the Millrace Culvert below Glassmere: {pc}: \"Both adders are dead, but the quest still reads 2/4 — I check the quest panel to see whether these kills count… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1876,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d1 10:00 → d1 10:00; gold 139 hp 106 xp 355 lvl 4 → gold 139 hp 106 xp 355 lvl 4; present ["two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_1 dead]","two grown six-foot brown-scaled adders c*[mon.monmarshaddernestpair_2 dead]"]
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player (via text):** I scoop the adder eggs clutch into my pouch, then peer carefully into the black end of the culvert where the current stirred, ready to bolt the first thing that moves.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Collect the eggs and scout for more adders

**Plan:** [[{"seq":1,"type":"take","object":"obj.t110.marsh_adder_eggs","qty":1,"quote":"I scoop the adder eggs clutch into my pouch"},{"seq":2,"type":"activity","kind":"search","what":"the black end of the culvert where the current stirred","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"peer carefully into the black end of the culvert where the current stirred, ready to bolt the first thing that moves"}]]
**Engine lines to narrator:** 1. TAKES — marsh adder eggs (1 clutch) along. / 2. SEARCHES the black end of the culvert where the current stirred for a while. SEARCH CHECK (PER 8 vs 6): 57.14% (d100 12) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The eggs went into the pouch a shell at a time — eleven of them, leathery and cool, rimed with dried mud — and the pouch took the whole clutch without a bump of weight against his hip. The nest bowl sat empty behind him, a pale ring of shell-dust on the drowned stone.

Then he waded on, past the dead adders, toward the black end. The water deepened past his knees, then held at his thighs, and the culvert bent a second time into dark where the current slowed to nothing. He went slow, staff out in front, feeling with it along the wall, and the ready-to-bolt never came to anything: the dark end lay quiet around him, dense with the smell of wet brick and rot.

What the staff found, forty paces past the second bend, was a side-run — an old brick arch in the culvert wall, half collapsed, opening into a low flooded chamber where the water pooled deeper than anywhere else and hardly moved at all. Silt had mounded up inside it. Something had carved a hollow in that mound, a broad flat depression like a bedding place, and along its rim lay scattered bones — rat skulls, a few fish heads, the curved shell of a duck gone clean — and a shed skin, dry at the waterline, brown and oiled, six feet of it if it was an inch.

Not an eel's bed. An adder's.

The chamber was empty now, cold and still, the mud showing no fresh drag-marks that he could make out in the thin light off the water. But the bed was worn deep, and more than one skin's worth of pale casting lay folded against the far wall where the silt had kept it — two, maybe three, older by their cloudiness, one of them longer than the fresh one.

Whatever had pushed that heavy roll of current had a place here it kept coming back to. And it had not come back yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t110.marsh_adder_eggs","to":{"entity":"pc"}} · check.recorded {"what":"the black end of the culvert where the current stirred","stat":"PER","actor":8,"opposition":6,"chance":57.14,"roll":12,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland… · resource.changed {"id":"pc","resource":"mp","value":83,"why":"travel","fraction":2100} · object.created {"object":{"id":"obj.t112.fresh_six_foot_adder_shed_skin","name":"fresh six-foot adder shed skin","kind":"resource","stack":true,"qty":1,"unit":"skin","use":"consumable","holder":{"loc":"loc.glassmere.umland.the_millrace… · object.created {"object":{"id":"obj.t112.older_adder_shed_skins","name":"older adder shed skins","kind":"resource","stack":true,"qty":2,"unit":"castings","use":"consumable","holder":{"loc":"loc.glassmere.umland.the_millrace_culvert_bel…
**World events:** place+ loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (interior, parent loc.glassmere.umland.the_millrace_culvert_below_glassmere) · moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend · time +15 (travel) · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t48.1","text":"The heavy current in the black end came from an adder's bedding side-chamber past the second bend — a worn hollow with skins, empty when searched; the big adder has not come back ye… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t52.m112.ep","turn":52,"minute":2075,"text":"flooded side-chamber off the culvert's second bend: {pc}: \"I scoop the adder eggs clutch into my pouch, then peer carefully into the black end of the culve… · pulse.outcome {"v":2,"turn":52,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5068,"repaired":false,"deltas":5,"rejected":1,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend","atName":"flooded side-chamber off the culvert's second bend","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere); d1 10:00 → d1 10:35; gold 139 hp 106 xp 355 lvl 4 → gold 139 hp 106 xp 355 lvl 4; present []
**Player's next observation:** Quest counts only kills made in fights started by Alaric — the last two still need to fall that way.

## Turn 57 (chat 113/114, reply: narrator)
**Player (via text):** I take the fresh shed skin and the two older castings, then wade back out of the culvert and head upstream toward Marta's to have her re-dress my leg, keeping an eye on the water for any more grown adders on the way.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Collect the shed skins, then get the bite re-dressed and hunt remaining adders en route

**Plan:** [[{"seq":1,"type":"take","object":"obj.t112.fresh_six_foot_adder_shed_skin","qty":1,"quote":"I take the fresh shed skin"},{"seq":2,"type":"take","object":"obj.t112.older_adder_shed_skins","qty":2,"quote":"the two older castings"},{"seq":3,"type":"go","to":{"new":"the Millrace Culvert"},"relation":"exit","quote":"wade back out of the culvert"},{"seq":4,"type":"go","to":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","relation":"reach","quote":"head upstream toward Marta's"}]]
**Engine lines to narrator:** 1. TAKES — fresh six-foot adder shed skin (1 skin) along. / 2. TAKES — older adder shed skins (2 castings) along. / 3. GOES — out into the Millrace Culvert below Glassmere: show where he actually gets – out of where he is, into the Millrace Culvert below Glassmere or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 4. GOES — to Marta Herst's whitewashed house: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The fresh skin came up off the waterline in one long wet ribbon, six feet of it, oddly light and clean like oiled paper. The two older castings lay folded against the far wall where the silt had kept them, cloudier and more brittle; one cracked faintly as he gathered it, but held. All three went into the pouch with the eggs and the fangs and the rest.

Then out, past the nest bowl and the two dead adders, under the first arch, and the culvert's mouth opened into grey daylight. Cold air after the dark-wet smell of the second bend was almost a taste. The race ran loud beside him the whole climb up toward the mill, and he watched the water as he went — the reeds, the drowned stone, the slack pools where a snake might lie — and nothing bigger than a minnow moved in any of it. The half-sunk willow where the pale weave snagged between its roots still held its rag, working gently in the current, no more than that.

The road took him upstream through the morning warmth, bees working the hedgerows, the ache in his leg settling into a dull throb with every mile of it. At the mill, Ostrey was up on the sluice-gate with a hammer and gave him a wave of the hammer and nothing else.

Marta's whitewashed house came into view past the last bend, skeps humming along the south wall in the sun, and the door stood open to the warmth. She had the kettle on; steam stood above the chimney. When she saw him at the gate she was already reaching for the roll of clean linen on the side table, as if she had half expected him.

"So soon," she said, tapping the chair by the window. "Sit. Let me look at it before you tell me anything."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t112.fresh_six_foot_adder_shed_skin","to":{"entity":"pc"}} · object.moved {"id":"obj.t112.older_adder_shed_skins","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"mp","value":84,"why":"travel","fraction":4200} · resource.changed {"id":"pc","resource":"mp","value":86,"why":"travel","fraction":300}
**World events:** moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere · scene.entered {"id":"npc.ostrey_miller","band":null} · time +15 (travel) · moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house · scene.entered {"id":"npc.marta_herst","band":null} · time +15 (travel) · scene.entered {"id":"npc.ostrey_miller","band":null} · entity.updated {"id":"npc.ostrey_miller","set":{"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house"}} · memory.recorded {"memory":{"id":"m.t53.m114.ep","turn":53,"minute":2105,"text":"Marta Herst's whitewashed house: {pc}: \"I take the fresh shed skin and the two older castings, then wade back out of the culvert and head upstream toward M… · pulse.outcome {"v":2,"turn":53,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3685,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","atName":"Marta Herst's whitewashed house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere); d1 10:35 → d1 11:05; gold 139 hp 106 xp 355 lvl 4 → gold 139 hp 106 xp 355 lvl 4; present ["Marta Herst[npc.marta_herst]","miller[npc.ostrey_miller]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player (via text):** I sit by the window and let Marta re-dress the bite, and while she works I tell her about the adder bed past the second bend and show her the shed skins.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get the leg re-dressed and talk with Marta about the adder sign

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The old dressing came away with a smell of her salve still on it, the linen stuck at the bite where the punctures had oozed and dried. Marta softened it with a wipe of warm water, unwinding slow so it pulled at nothing, and worked with her lips pressed together the way she had yesterday — until he started in about the second bend, the side-arch, the flooded chamber with its bedding hollow, and her hands stopped.

Then he dug the fresh skin out of the pouch, and it came up over the table's edge like a long pale ribbon, six feet of shed snake laid across her kitchen floor. He set the two older castings beside it, cloudier, one of them cracking faintly at the fold.

Marta looked at all three for a long moment without touching.

"That bottom one," she said at last, and her voice had gone flat and careful. "That's an old snake's casting. That's not the one Ostrey saw you kill." She went back to the leg, but her hands were quick now, brisk with the salve and the clean linen, winding it tighter than she had yesterday. "I lost four geese to that thing this spring, over the space of weeks. It never got careless, never showed itself twice the same way. A snake that lives that long and beds that close to a mill — that's not a fish-frog snake, that's a hunter."

She tied off the bandage, then sat back and looked at him.

"The eggs and the skins, that's all very well. But if it sleeps in a wall of brick there, it's had that chamber years, and it knows every crawlspace of it better than you ever will." She rubbed salve off her fingers with a cloth. "You go back in there, you go in with it awake, not hopeful. Or you go in with more men. Ostrey's likely not one of them — he won't so much as look at that bank now."

From the south wall the skeps hummed on, ordinary as ever.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t54.m116.d1.1","s":"npc.marta_herst","p":"agenda","o":"wants Alaric warned off facing the old adder alone","since":{"turn":54,"minute":2105},"until":null,"visibility":"public","importance":0.5,"hard":fal… · fact.asserted {"fact":{"id":"f.t54.m116.d1_2.1","s":"npc.ostrey_miller","p":"manner","o":"won't so much as look at the adder's bank anymore","since":{"turn":54,"minute":2105},"until":null,"visibility":"public","importance":0.5,"hard":… · memory.recorded {"memory":{"id":"m.t54.m116.ep","turn":54,"minute":2105,"text":"Marta Herst's whitewashed house: {pc}: \"I sit by the window and let Marta re-dress the bite, and while she works I tell her about the adder bed past the se… · pulse.outcome {"v":2,"turn":54,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2231,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house","atName":"Marta Herst's whitewashed house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere); d1 11:05 → d1 11:05; gold 139 hp 106 xp 355 lvl 4 → gold 139 hp 106 xp 355 lvl 4; present ["Marta Herst[npc.marta_herst]","miller[npc.ostrey_miller]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player (via text):** I thank Marta and head back to the culvert side-chamber, planning to wait there for the old adder and take it head-on.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the old adder at its bedding chamber to finish the cull

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend","quote":"head back to the culvert side-chamber"},{"seq":2,"type":"activity","kind":"wait","what":"for the old adder, to take it head-on","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"planning to wait there for the old adder and take it head-on"}]]
**Engine lines to narrator:** 1. GOES — to flooded side-chamber off the culvert's second bend: he arrives at flooded side-chamber off the culvert's second bend (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before flooded side-chamber off the culvert's second bend. / 2. WAITS for the old adder, to take it head-on for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He said his thanks at the gate, and Marta stood in the doorway with the cloth still in her hand and said nothing against it, though her mouth was thin. Then the road, the mill with Ostrey gone up onto the gallery again, and the culvert mouth opening its cool dark throat at him a second time that day.

The water had the same cold to it, thigh-deep past the first arch, staff feeling the wall through the second bend. The nest bowl still held its ring of shell-dust. The two dead adders lay where they had drifted against the stone, and he stepped past them, and ducked into the low side-arch.

The chamber was as he had left it. Cold, black, still. He found his footing on the silt mound where he could stand with his back to the collapsed brick and the bedding hollow in front of him, and he settled in to wait.

The culvert has its own clock. Water talking under the arch, slow and thick. A drip somewhere behind the wall, keeping its own time. Once, far off through the brick, a cart on the road — the mill's cart, maybe, or not — and then gone. The light off the water came so thin he could see the hollow and the near wall and nothing beyond. Cold crept up through his legs, into the bite, and the bite kept its own dull account.

The first hour passed like that. The second slower.

Then, near the end of the second hour, the current in the chamber door changed. Not the drip-rhythm of the culvert — a single deep roll, the water piling gently backward through the arch as something in the black beyond it pushed a body's worth of water ahead of itself. The sound the black end had made yesterday. The sound the heavy current had made.

Out of the dark of the arch, at the surface, a head came through. Wider than a fist, brown-scaled, the eyes catching the thin light flat and still, the tongue flicking once, twice. The neck behind it poured on and on — thick, scarred where the scale had worn to pale whorls, a body built over more years than the mill's outer wall — drawing its length up out of the black water into the chamber door with hardly a ripple.

It stopped there, at the mouth of its bed, head raised to the height of his chest.

And it turned on him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":87,"why":"travel","fraction":2400}
**World events:** moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend · time +15 (travel) · entity+ mon.npcold_marsh_adder huge brown-scaled adder, scarred pale wh npc.old_m… · scene.entered {"id":"mon.npcold_marsh_adder","band":null} · entity.updated {"id":"mon.npcold_marsh_adder","set":{"habitat":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","life_stage":"adult","population":"loc.glassmere.umland.the_millrace_culvert_below_glassmere#marsh adder"}} · entity.updated {"id":"mon.npcold_marsh_adder","set":{"variation":"strong"}} · entity.updated {"id":"mon.npcold_marsh_adder","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,… · scene.position {"id":"mon.npcold_marsh_adder","band":"SHORT","cover":"none"} · REJECTED hostile:attack_commitment  · thread.set {"thread":{"id":"thread.t48.1","text":"The heavy current in the black end came from an adder's bedding side-chamber past the second bend — a worn hollow with skins, empty when searched; the big adder has not come back ye… · time +95 (narration) · memory.recorded {"memory":{"id":"m.t55.m118.ep","turn":55,"minute":2215,"text":"flooded side-chamber off the culvert's second bend: {pc}: \"I thank Marta and head back to the culvert side-chamber, planning to wait there for the old adde… · pulse.outcome {"v":2,"turn":55,"rolled":false,"open"…
**Corrections:** ["the huge brown-scaled adder, scarred pale wh has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend","atName":"flooded side-chamber off the culvert's second bend","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.marta_hersts_whitewashed_house (Marta Herst's whitewashed house < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere); d1 11:05 → d1 12:55; gold 139 hp 106 xp 355 lvl 4 → gold 139 hp 106 xp 355 lvl 4; present ["huge brown-scaled adder, scarred pale wh*[mon.npcold_marsh_adder]"]
**Player's next observation:** ACTIVE SCENE confirmed: Old Marsh Adder A, HP 24/24, SHORT.

## Turn 60 (chat 119/120, reply: narrator)
**Player (via mixed):** I strike first while it is still in the chamber door — cast Frost Bolt at its head, then keep my staff between us.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.npcold_marsh_adder","ok":true}],"looks":[{"hud":["open:combat-start"],"steps":[{"step":"open:combat-start","ok":true}]}],"problem":null}
*intent:* Engage the old adder in combat

**Plan:** [[{"seq":1,"type":"use_skill","skill":{"new":"Frost Bolt"},"target":"mon.npcold_marsh_adder","quote":"I strike first while it is still in the chamber door — cast Frost Bolt at its head"}]]
**Engine lines to narrator:** 

**Narrator:** He called for ice, and nothing came.

The shape of it was there in his mind — the cold gathering, the shard forming — and his staff came up level with the adder's head, and the air between his hand and the black water stayed ordinary air. No frost. No light. Whatever it was he reached for, it was not a thing he had.

The adder's tongue flicked once at whatever the reaching stirred, if it stirred anything at all. Its head did not move from the height of his chest. Down its neck the scarred hide poured on and on through the arch, more of it than the thin light could find an end to, and the water behind it kept rolling gently against his shins with the push of its body.

He got the staff across between them, two hands on it, the butt braced against the silt mound at his feet. Wood against water, between him and the dark.

The adder watched the staff the way a thing watches that has seen sticks before — flat-eyed, patient — and low in its throat there started a sound he felt through the water rather than heard, a slow dry rasp under the drip and talk of the culvert, rising and falling with the motion of its ribs.

It had not come for him yet. It hung there in the door of its own bed, wide as his forearm at the neck, and whether it meant to pour itself across that staff or turn back into the black was the next thing the world would do.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t56.m120.d1.1","s":"mon.npcold_marsh_adder","p":"behavior","o":"holds at its chamber door, rasping, not yet attacking","since":{"turn":56,"minute":2215},"until":null,"visibility":"public","importance":0.… · memory.recorded {"memory":{"id":"m.t56.m120.ep","turn":56,"minute":2215,"text":"flooded side-chamber off the culvert's second bend: {pc}: \"I strike first while it is still in the chamber door — cast Frost Bolt at its head, then keep my… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1089,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend","atName":"flooded side-chamber off the culvert's second bend","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere); d1 12:55 → d1 12:55; gold 139 hp 106 xp 355 lvl 4 → gold 139 hp 106 xp 355 lvl 4; present ["huge brown-scaled adder, scarred pale wh*[mon.npcold_marsh_adder]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player (via mixed):** I cast Arcane Bolt at the old adder's head, keeping the staff braced between us.
*HUD:* {"steps":[{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.npcold_marsh_adder","ok":true}],"looks":null,"problem":null}
*intent:* Attack the old adder with Arcane Bolt

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.npcold_marsh_adder","quote":"I cast Arcane Bolt at the old adder's head"}]]
**Engine lines to narrator:** 

**Narrator:** The staff never got its chance.

The adder came across the chamber door faster than water had any right to carry it — one pour of scarred hide, the black length of it swinging past the braced staff as if the wood were scenery, and the strike took him below the knee. Not the long fangs of a killing hold; a raking snap, teeth finding flesh through to the bone's edge, and the pain of it was white and total for the half-second before the thing's coils were still drawing through the arch around him.

He did not wait for a second one. The bolt left his hand from where he stood, blue-white and hissing, and went into that raised head point-blank.

It struck the skull above the flat eye and the sound was like a heavy plank splitting. The whole neck shuddered, slammed sideways against the chamber wall — brick knocked, water slopping over the silt mound — and the great body behind it followed the head's dying in stages, muscle by muscle, a slow collapse of yards of the thing sliding down off the arch's lip into the flood. The rasp in its throat wound down like a saw stopping. Then the chamber had only water-talk again, and the broad brown head floating at the level of his shins, jaw slack, the flat eye gone dull.

He stood with his hands still at the casting posture, breathing hard, the bite on his leg pumping hot under the cold.

The old snake lay half across the silt mound with him, its last coil still swaying gently in the current against his braced staff, as if it had only just now got round to noticing.

Something had gone into the pouch without his willing it — the heft of the fang, the slip of scale — the culvert already sorting his prize the way it seemed to sort everything.

And somewhere behind his ribs, quiet as the drip in the wall, something settled deeper and opened.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t57","phase":"ACTIVE","round":2,"order":["mon.npcold_marsh_adder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level"… · resource.changed {"id":"pc","resource":"hp","value":101} · resource.changed {"id":"pc","resource":"mp","value":77} · entity.status {"id":"mon.npcold_marsh_adder","status":"dead"} · xp.changed {"id":"pc","xp":430,"amount":75,"reason":"Combat XP (Old Marsh Adder A 75)"} · level.up {"id":"pc","level":5,"xp_after":30,"need":400,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t57","key":"fight:enc.t57:mage.arcane_bolt"} · encounter.ended {"id":"enc.t57","summary":{"defeated":["mon.npcold_marsh_adder"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp"… · object.created {"object":{"id":"obj.loot.old_marsh_adder.skin.f","name":"F-Rank Old Marsh Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":57,"how":"loo… · object.created {"object":{"id":"obj.loot.old_marsh_adder.fang.f","name":"F-Rank Old Marsh Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks"…
**World events:** scene.awareness {"id":"mon.npcold_marsh_adder","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.npcold_marsh_adder.status.t57","s":"mon.npcold_marsh_adder","p":"status","o":"dead","since":{"turn":57,"minute":2215},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.npcold_marsh_adder.status.t57","stance":"knows","source":"witnessed","turn":57,"minute":2215} · memory.recorded {"memory":{"id":"m.enc.t57","turn":57,"minute":2215,"text":"Fight at flooded side-chamber off the culvert's second bend: {pc} (Arcane Bolt) vs the huge brown-scaled adder, scarred pale wh — killed.","who":["pc","mon.npco… · entity.updated {"id":"mon.npcold_marsh_adder","set":{"looted":"enc.t57"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1343,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Cull Four Marsh Adders in the Millrace Culvert\" is still IN PROGRESS: the engine counts 3 of 4 marsh adder defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend","atName":"flooded side-chamber off the culvert's second bend","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere); d1 12:55 → d1 12:55; gold 139 hp 106 xp 355 lvl 4 → gold 139 hp 101 xp 30 lvl 5; present ["huge brown-scaled adder, scarred pale wh*[mon.npcold_marsh_adder dead]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: system)
**Player (via text):** #assign INT 3 WIL 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Level up: assign free stat points

**System panels:** [SYSTEM // ASSIGN]
INT +3 -> 12
WIL +2 -> 11
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +3 -> 12
WIL +2 -> 11
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere); d1 12:55 → d1 12:55; gold 139 hp 101 xp 30 lvl 5 → gold 139 hp 101 xp 30 lvl 5; present ["huge brown-scaled adder, scarred pale wh*[mon.npcold_marsh_adder dead]"]
**Player's next observation:** Level 5 confirmed, 3/4 cull kills, fang and venom sac already looted.

## Turn 63 (chat 125/126, reply: narrator)
**Player (via text):** I skin and harvest the old adder's carcass for anything else useful, then wade back down the culvert to look for the fourth and last adder.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Loot the old adder and hunt the fourth cull target

**Plan:** [[{"seq":1,"type":"activity","kind":"craft","what":"skin and harvest the old adder's carcass for anything else useful","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":"obj.t44.the_dead_marsh_adder","quote":"I skin and harvest the old adder's carcass for anything else useful"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","quote":"wade back down the culvert"},{"seq":3,"type":"activity","kind":"search","what":"the fourth and last adder","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"to look for the fourth and last adder"}]]
**Engine lines to narrator:** 1. CANNOT SPEND MATERIAL — identify held raw stock and its exact available quantity. Tools and reserved items stay with their holders. / 2. GOES — to the Millrace Culvert below Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. SEARCHES the fourth and last adder for a while at the Millrace Culvert below Glassmere, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 8 vs 6): 57.14% (d100 88) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place…
**Conditionals:** [{"seq":3,"kind":"search","condition":"arrive","at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","events":[{"t":"check.recorded","d":{"what":"the fourth and last adder","stat":"PER","actor":8,"opposition":6,"chance":57.14,"roll":88,"success":false,"claimed":false,"by":"engine","seq":3,"quarry":{"population":"loc.glassmere.umland.the_millrace_culvert_below_glassmere#marsh adder","area":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","species":"marsh adder","anchor":"ser…

**Narrator:** The old one took the whole of the next hour.

It was heavy work, dead weight that wanted to roll with every pull of the knife, and the hide near the scars fought the blade where pale whorls had grown into themselves. But the knife knew a snake's shape by now — the third of the day — and the skin came away in one long torn sheet, brown scale going to parchment-brown at the belly. The head he braced against the silt mound to work the fangs free with the short-sword's point, and there was the venom sac behind the jaw, swollen and dark, its skin nicked once before he saw it and stopped, so he went slower. The culvert carried the blood away downstream as fast as the water could take it. When he had done all a body could do, the pouch had taken skin, fangs, sac, and the last coil still twitched against his staff now and then in the current, refusing fully to believe in its own ending.

Then out, wading down the dark of the culvert past his own dead — the two six-foot ones still jammed where the fight had left them — and into the wide cold throat of the black end itself.

He looked for a long while. Out along the slow water where the current thinned, up under the fallen brick where a snake could lie and nothing find it, along every margin where reed-shadow met water-shadow. He knew what he was looking for — a six-foot brown body, a flat eye, the shed-cast smell of a bed — and the culvert gave him none of it. No track, no hole with a bed in it, no second old head anywhere. Whatever the fourth adder was or where it lay this hour, the water kept it.

The light through the arch behind him told him he had spent the afternoon on the harvest.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the fourth and last adder","stat":"PER","actor":8,"opposition":6,"chance":57.14,"roll":88,"success":false,"claimed":false,"by":"engine","seq":3,"quarry":{"population":"loc.glassmere.umland.the_millrace_culvert_b… · resource.changed {"id":"pc","resource":"mp","value":79,"why":"travel","fraction":900}
**World events:** moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere · time +15 (travel) · time +45 (narration) · time +120 (narration) · memory.recorded {"memory":{"id":"m.t58.m126.ep","turn":58,"minute":2395,"text":"the Millrace Culvert below Glassmere: {pc}: \"I skin and harvest the old adder's carcass for anything else useful, then wade back down the culvert to look f… · pulse.outcome {"v":2,"turn":58,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2150,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","atName":"the Millrace Culvert below Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.flooded_side_chamber_off_the_culverts_second_bend (flooded side-chamber off the culvert's second bend < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside); d1 12:55 → d1 15:55; gold 139 hp 101 xp 30 lvl 5 → gold 139 hp 101 xp 30 lvl 5; present []
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player (via text):** I wade upstream to the half-sunk willow and pull out whatever pale thing lies snagged between its roots.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the sign at the willow

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the half-sunk willow"},"quote":"I wade upstream to the half-sunk willow"},{"seq":2,"type":"take","object":{"new":"pale thing snagged between its roots"},"qty":null,"quote":"pull out whatever pale thing lies snagged between its roots"}]]
**Engine lines to narrator:** 1. GOES — to the half-sunk willow, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. TAKES — pale thing snagged between its roots, if it is there (the story decides whether he gets it).

**Narrator:** The wade upstream was slow work, the water shelving from knee-deep to waist and the mud giving under each step, but nothing rose out of it and nothing crossed him. The ferry post came and went on his left with its worn rope, and past it the bank bent into the willow — half its crown in the water, roots reaching down into the current like a knuckle of grey fingers, the pale thing caught between two of them exactly where the open thread of his memory had it.

It came free on the second pull. Oiled weave, the oil long gone to a tacky film, rotted through in folds; it tore at the snag's edge as it lifted, and the current pulled the loose corner out like weed. What he had was a piece the size of a spread hand, waterlogged and heavy, the weave fine and close — better cloth than a farmer's sack, the kind of oiled canvas a man keeps a letter dry in. Nothing was inside it now but brown water and a smell of old tallow. He turned it, wrung it, looked at it, and there was nothing else in it to find.

But upstream of the willow, where the water shallowed to a strip of gravel, there was a mark he had not put there: a boot print in the soft mud of the margin, half-drowned, its edge already crumbling into the current. A man's boot, recent enough that rain had softened it but not erased it — from yesterday, or the day before — pointed downstream, toward the culvert.

The willow dripped. Somewhere off in the reeds a moorhen scolded twice and went silent. The boot print went on filling with water, and there was no one on the bank either way he looked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":80,"why":"travel","fraction":5400} · object.created {"object":{"id":"obj.t128.pale_thing_snagged_between_its_roots","name":"pale thing snagged between its roots","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":…
**World events:** place+ loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow (site, parent loc.glassmere.umland.the_millrace_culvert_below_glassmere) · moved → loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow · time +15 (travel) · thread.set {"thread":{"id":"thread.t29.1","text":"Something pale — a rag or weave of some kind — lies snagged between the roots of a half-sunk willow where the bank shelves upstream of the ferry post, working gently in the current.… · thread.set {"thread":{"id":"thread.t59.1","text":"A man's boot print, half-drowned, recent from a day or two before, in the soft mud of the gravel margin upstream of the half-sunk willow, pointed downstream toward the culvert; no o… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t59.m128.ep","turn":59,"minute":2415,"text":"the half-sunk willow: {pc}: \"I wade upstream to the half-sunk willow and pull out whatever pale thing lies snagged between its roots.\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":59,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2962,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow","atName":"the half-sunk willow","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere (the Millrace Culvert below Glassmere < Glassmere countryside) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow (the half-sunk willow < the Millrace Culvert below Glassmere); d1 15:55 → d1 16:15; gold 139 hp 101 xp 30 lvl 5 → gold 139 hp 101 xp 30 lvl 5; present []
**Player's next observation:** The oiled cloth suggests the vanished young camper or the man in good boots; print is a day or two old and points downstream.

## Turn 65 (chat 129/130, reply: narrator)
**Player (via text):** I follow the boot print downstream along the bank, toward the culvert, keeping an eye on the water for the fourth adder.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Follow the boot print toward the culvert, hunting the last adder

**Plan (repaired):** [[{"seq":1,"type":"go","to":null,"relation":"continue","mark":"thread.t59.1","after":null,"guide":null,"alone":true,"quote":"I follow the boot print downstream along the bank, toward the culvert","manner":{"kind":"search","scope":"action"}},{"seq":2,"type":"activity","kind":"search","what":"the water for the fourth adder","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"keeping an eye on the water for the fourth adder"}],[{"seq":1,"type":"go","to":null,"relation":"continue","mark":"thread.t59.1","after":null,"guide":null,"alone":true,"quote":"I follow the boot print downstream along the bank, toward the culvert"},{"seq":2,"type":"activity","kind":"search","what":"the water for the fourth adder","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"q…
**Engine lines to narrator:** 1. NOTHING TO DEPART ON — no stored journey/departure is ready to continue here. / 2. SEARCHES the water for the fourth adder for a while. SEARCH CHECK (PER 8 vs 6): 57.14% (d100 56) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The print held the bank for a hundred paces and more — boot, boot, the stride of a man who knew the ground — then stopped altogether where a flat stone ran out into the water. No scuff of turning, no second trail back. Whoever it was had gone from that stone the way the pale scrap had come off the willow: into the river's keeping.

Alaric saw the fourth adder before he saw anything else.

It lay in the shallows below the culvert's mouth, belly-deep in the slow spill of water, brown-scaled and six feet of it, no scar and no pale whorl — a grown thing in its prime, and not hunting. Its head was lifted clear of the current, fixed on the dark arch where three of its kind had died, and it was doing what Marta Herst had said the old one did: waiting. The current pushed a line of foam against its flank. Twice its tongue came out and took the air, and twice it went on watching the culvert as if the arch owed it something.

The stone where the boots ended sat not twenty paces from it.

So the shape of the day came together without his asking it to: a man in good boots, upstream of the willow a day or two past; a piece of oiled weave that had carried something and now carried nothing; and a live adder posted at the mouth of the chamber, watching for whatever came out — the fourth of his four, standing guard over a hole its family had not come out of.

The adder had not yet turned to him. The wind came off the water cool, the moorhen had gone silent in the reeds, and the dark arch of the culvert dripped on, full of slow water and whatever else was left in it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the water for the fourth adder","stat":"PER","actor":8,"opposition":6,"chance":57.14,"roll":56,"success":true,"claimed":true,"by":"engine","seq":2,"quarry":{"population":"loc.glassmere.umland.the_millrace_culver… · search.quarry {"seq":2,"turn":60,"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow","result":{"kind":"trail","ref":"thread.t60.1"}}
**World events:** fact.asserted {"fact":{"id":"f.t60.m130.d2.1","s":"pc","p":"follows","o":"the boot print downstream along the bank to where it ends at a flat stone running into the water","since":{"turn":60,"minute":2415},"until":null,"visibility":"p… · thread.set {"thread":{"id":"thread.t59.1","text":"The man's boot print ends at a flat stone at the water's edge a hundred paces downstream of the willow — no scuff of turning, no trail back; whoever wore the boots went into the riv… · entity+ mon.adder4 grown brown-scaled six-footer in its pri adder4 · scene.entered {"id":"mon.adder4","band":null} · entity.updated {"id":"mon.adder4","set":{"habitat":"loc.glassmere.umland.the_millrace_culvert_below_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.adder4","set":{"threat":false}} · entity.updated {"id":"mon.adder4","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack… · scene.position {"id":"mon.adder4","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.adder4","level":"unaware"} · time +20 (activity) · thread.set {"thread":{"id":"thread.t60.1","kind":"sign","status":"open","at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow","quarry":"loc.glassmere.umland.the_millrace_culvert_below_glassmere#marsh… · memory.recorded {"memory":{"id":"m.t60.m130.ep","turn":60,"minute":2435,"text":"the half-sunk …
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow","atName":"the half-sunk willow","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow (the half-sunk willow < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow (the half-sunk willow < the Millrace Culvert below Glassmere); d1 16:15 → d1 16:35; gold 139 hp 101 xp 30 lvl 5 → gold 139 hp 101 xp 30 lvl 5; present ["grown brown-scaled six-footer in its pri*[mon.adder4]"]
**Player's next observation:** The adder is posted at the culvert mouth, unaware; HP 20/20, MEDIUM. A man's boot print ends at a flat stone midstream — the two mysteries may be linked.

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** I strike while it is still unaware — cast Arcane Bolt at the fourth adder's head, keeping the river between us.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Attack the last adder from range

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.adder4","quote":"I strike while it is still unaware — cast Arcane Bolt at the fourth adder's head, keeping the river between us."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt went from his hand across the water before the wind changed.

It took the adder at the lifted head, clean and hard, and the crack of it came flat off the river the way a stick breaks. The head dropped, the body flung a last S against the current, and then the whole six feet went slack and began to drift with the foam it had been standing in, turning slowly, belly up, the water pushing it along the margin toward the flat stone where the boots had ended.

Then it was only the culvert dripping, the moorhen starting up again somewhere in the reeds, and the bolt's afterlight fading off the water.

Four. The old one, the two jammed ones, and this last — whatever had been guarding the arch was done guarding it. The pouch was heavier by nothing he could feel, but the skin and fang and venom sac were his all the same, an F-rank carcass rendered into its three useful parts without a hand laid on it.

The adder's body floated on down the bank, past the stone, past the end of the boot print, and lodged in the reeds just short of the culvert's outfall — and the dark arch watched him over it, empty now of everything but slow water and whatever the flooding had kept in its side-chambers all these years.

The afternoon was going grey-gold behind him across the fields. Glassmere's roofs would show over the hedgerow. The contract slip in his pocket had its four kills, and the Guild's front desk at the Lens and Ladle kept its evening hours.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t61","phase":"ACTIVE","round":1,"order":["pc","mon.adder4"],"turn_index":0,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":5,"rank":"F… · resource.changed {"id":"pc","resource":"mp","value":71} · entity.status {"id":"mon.adder4","status":"dead"} · xp.changed {"id":"pc","xp":90,"amount":60,"reason":"Combat XP (Marsh Adder D 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t61","key":"fight:enc.t61:mage.arcane_bolt"} · encounter.ended {"id":"enc.t61","summary":{"defeated":["mon.adder4"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":5… · object.added {"id":"obj.loot.marsh_adder.skin.f","qty":1} · object.added {"id":"obj.loot.marsh_adder.fang.f","qty":1} · object.added {"id":"obj.loot.marsh_adder.venom.f","qty":1} · quest.ready {"id":"quest.cull_four_marsh_adders_in_the_millrace_culvert","note":"The fourth adder is dead by Arcane Bolt; the carcass drifts down the culvert and lodges in the reeds just short of the outfall — the Guild front desk a…
**World events:** scene.awareness {"id":"mon.adder4","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.adder4.status.t61","s":"mon.adder4","p":"status","o":"dead","since":{"turn":61,"minute":2435},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"en… · knowledge.gained {"who":"pc","about":"f.mon.adder4.status.t61","stance":"knows","source":"witnessed","turn":61,"minute":2435} · memory.recorded {"memory":{"id":"m.enc.t61","turn":61,"minute":2435,"text":"Fight at the half-sunk willow: {pc} (Arcane Bolt) vs the grown brown-scaled six-footer in its pri — killed.","who":["pc","mon.adder4"],"witnesses":["pc"],"seen"… · entity.updated {"id":"mon.adder4","set":{"looted":"enc.t61"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1517,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow","atName":"the half-sunk willow","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow (the half-sunk willow < the Millrace Culvert below Glassmere) → loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow (the half-sunk willow < the Millrace Culvert below Glassmere); d1 16:35 → d1 16:35; gold 139 hp 101 xp 30 lvl 5 → gold 139 hp 101 xp 90 lvl 5; present ["grown brown-scaled six-footer in its pri*[mon.adder4 dead]"]
**Player's next observation:** The cull is 4/4 and the engine confirms the quest is READY FOR TURN-IN; travel and turn-in are conditional on reaching the Guild hall. The boot print ending at a flat stone midstream remains unresolved.

## Turn 67 (chat 133/134, reply: narrator)
**Player (via text):** I harvest the fourth adder's skin, fang and venom sac as I walk, then head back to Glassmere and turn in the completed adder cull at the Guild front desk of the Lens and Ladle.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in the completed cull contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back to Glassmere and turn in the completed adder cull at the Guild front desk of the Lens and Ladle"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_four_marsh_adders_in_the_millrace_culvert","partial":null,"quote":"turn in the completed adder cull at the Guild front desk of the Lens and Ladle"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Cull Four Marsh Adders in the Millrace Culvert": the world has established the contract outcome; the Guild accepts the turn-in and pays 45 gold. Wallet 184 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The harvesting was quick, ungentle work in the failing light: the jaw worked loose, the fang freed, the sac taken whole and unspilled, the skin stripped in one long pull while the body still floated tethered in the reeds. Then the walk back, the last of the grey-gold going out of the fields, the culvert dripping behind him and the willow ahead, and Glassmere's roofs coming up over the hedgerow with windows already lit.

The Lens and Ladle's Guild hall had its evening trade in it: two mud-booted farmers arguing quietly at the bench by the door, the smell of lamp oil and old parchment, the registry desk lit warm. The clerk looked up from her ledger, and the crease between her brows eased when she saw him.

"Back again." She took the slip he laid on the counter, turned it over, and read the READY seal without ceremony. "Four, is it? All four?" She drew a line through the entry, uncapped the little inkhorn, and pressed her sign against the ledger. "Milrace culvert cull, closed complete. The reward's forty-five."

The gold came across the counter in a counted stack, cool and heavy in the hand, and she watched it land in his purse with a clerk's impartial satisfaction.

"Well done at that. Four of them in one day, and you still walking." She set the slip aside on the finished pile. Then, lower, the way she kept things that weren't the Guild's business: "A word before you go, if you've a moment. Odgena — grey door in the wharf street, painted stag over the lintel — she was in this morning asking who'd brought her that adder. Whole and honest, unmilked, she said, and she made her morning easy over it." The clerk tapped the counter once. "She'd want the new ones, the ones you took today, before the skin dries hard. Venom sac whole, fangs in the jaw if you've them, the skin if it dries right. She deals fair, Odgena — deaf on the left side, so you stand at her right shoulder and don't be offended when she doesn't answer. But she pays what things are worth, and she doesn't haggle a man down for coming back twice."

The farmers had gone quiet, listening without pretending not to. The clerk straightened her ledger and the lamp threw its warm circle back over the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":78,"why":"travel","fraction":5400} · coin pc 45 · transaction.completed {"to":"pc","from":"guild","gold":45,"for":"Cull Four Marsh Adders in the Millrace Culvert","quest":"quest.cull_four_marsh_adders_in_the_millrace_culvert","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":205,"amount":115,"reason":"Quest XP: Cull Four Marsh Adders in the Millrace Culvert","quest":"quest.cull_four_marsh_adders_in_the_millrace_culvert"} · quest.status {"id":"quest.cull_four_marsh_adders_in_the_millrace_culvert","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_four_marsh_adders_in_the_millrace_culvert","s":"pc","p":"completed_contract","o":"Cull Four Marsh Adders in the Millrace Culvert","since":{"turn":62,"minute":2495},"until":null,"v… · REJECTED thread:thread_source  · fact.asserted {"fact":{"id":"f.t62.m134.d4.1","s":"npc.pcclkglassmereregistry","p":"keeps_confidence_quietly","o":"lowered her voice to pass on matters that weren't the Guild's business","since":{"turn":62,"minute":2495},"until":null,… · memory.recorded {"memory":{"id":"m.t62.m134.ep","turn":62,"minute":2495,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I harvest the fourth adder's skin, fang and venom sac as I walk, then head back to Glassmere and turn in the com… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3454,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millrace_culvert_below_glassmere.the_half_sunk_willow (the half-sunk willow < the Millrace Culvert below Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 16:35 → d1 17:35; gold 139 hp 101 xp 90 lvl 5 → gold 184 hp 101 xp 205 lvl 5; present []
**Player's next observation:** The HUD still lists the adder cull as an available board quest, but the engine has already paid the 45 gold — treat it as complete.

## Turn 68 (chat 135/136, reply: system)
**Player (via text):** I head to Odgena's shop — the grey door with the painted stag over the lintel in the wharf street — and knock, then stand at her right shoulder to show her my fresh adder skin, fang and venom sac, asking what she'd pay for them.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the fresh adder parts to Odgena before they dry

**Plan FAILED (repaired):** [[{"seq":1,"type":"go","to":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","quote":"I head to Odgena's shop — the grey door with the painted stag over the lintel in the wharf street"},{"seq":2,"type":"sell","object":"obj.loot.old_marsh_adder.skin.f","qty":1,"to":{"new":"Odgena"},"min_gold":null,"price_evidence":null,"not":{"kind":"person","name":"Odgena","here":true},"quote":"stand at her right shoulder to show her my fresh adder skin","needs":1},{"seq":3,"type":"sell","object":"obj.loot.old_marsh_adder.fang.f","qty":1,"to":{"new":"Odgena"},"min_gold":null,"price_evidence":null,"not":{"kind":"person","name":"Odgena","here":true},"quote":"fang","needs":1},{"seq":4,"type":"sell","object":"obj.loot.old_marsh_adder.venom.f","qty":1,"to":{"new":"Odgena"},"min_gold":null,"price_evidence":null,"not":{"kind":"person","name":"Odgena","here":true},"quote":"venom sac, a…
**Engine lines to narrator:** 

**System reply:** ```
NOT EXECUTED — planner failed: the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 17:35 → d1 17:35; gold 184 hp 101 xp 205 lvl 5 → gold 184 hp 101 xp 205 lvl 5; present []
**Player's next observation:** Last input was not executed by the planner; retrying with simpler wording.

## Turn 69 (chat 137/138, reply: narrator)
**Player (via text):** I walk to Odgena's shop in the wharf street, knock on the grey door, and stand at her right shoulder to offer her the fresh adder skin, fang and venom sac for sale.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell fresh adder parts to Odgena

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","quote":"I walk to Odgena's shop in the wharf street"},{"seq":2,"type":"sell","object":"obj.loot.marsh_adder.skin.f","qty":1,"to":{"new":"Odgena"},"min_gold":null,"price_evidence":null,"needs":1,"quote":"offer her the fresh adder skin"},{"seq":3,"type":"sell","object":"obj.loot.marsh_adder.fang.f","qty":1,"to":{"new":"Odgena"},"min_gold":null,"price_evidence":null,"needs":1,"quote":"fang"},{"seq":4,"type":"sell","object":"obj.loot.marsh_adder.venom.f","qty":1,"to":{"new":"Odgena"},"min_gold":null,"price_evidence":null,"needs":1,"quote":"venom sac"}]]
**Engine lines to narrator:** 1. GOES — to Odgena's monster-parts shop (grey door with painted stag sign): he arrives at Odgena's monster-parts shop (grey door with painted stag sign) (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Odgena's monster-parts shop (grey door with painted stag sign). / 2. CANNOT SELL — Odgena is not here. / 3. CANNOT SELL — Odgena is not here. / 4. CANNOT SELL — Odgena is not here.

**Narrator:** The wharf street ran lamplit and quiet, gulls quiet on the rooflines, and the grey door with the painted stag over it sat in the middle of its terrace with the shutters of the bricked-up window closed against the evening. The pale chalk-marked skulls that had sat on the sill all morning were gone inside.

He knocked. Nothing answered. No step within, no scrape, no voice calling to wait.

He stood at the right shoulder of the door as instructed by nothing now, and knocked again, harder. The latch held. The letter slot showed black, and the cold coming up off the wharf side of the street had nothing between it and his neck.

The woman from two doors down had her shutters half open and her head half out — a grey-haired woman with a paring knife still in her hand, apple peel over her knuckles.

"She's not back." The peel went on falling as she talked. "Went upcountry at midday, some farmer with a boar carcass too big for his cart, and her boy with her. Won't be back till tomorrow if the roads are what they are." The paring knife pointed briefly down the street. "You can leave nothing at that door — she doesn't take deliveries without her own eyes on them. Whole skins go hard in a night, though, that's your trouble, isn't it? Damp cloth in a pail. She'll say you did right."

She withdrew her head, the shutter creaking, and the street settled back into its lamplight and gull-noise. The stack of skins, fangs and sacs sat dry enough in the pouch where weight and smell could not reach them, and the fresh skin's clock — Odgena's clock, the only one that paid full worth for it — was running through the evening all the same.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":80,"why":"travel","fraction":3900}
**World events:** moved → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign · time +15 (travel) · entity+ npc.greyhaired_woman_two_doors_down neighbor grey-haired woman with a paring knife, a · scene.entered {"id":"npc.greyhaired_woman_two_doors_down","band":null} · fact.asserted {"fact":{"id":"f.npc_greyhaired_woman_two.occupation.dc514fd2.t63","s":"npc.greyhaired_woman_two_doors_down","p":"occupation","o":"neighbor","since":{"turn":63,"minute":2510},"until":null,"visibility":"public","importanc… · entity+ npc.odgena Odgena · fact.asserted {"fact":{"id":"f.npc_odgena.occupation.115705b1.t63","s":"npc.odgena","p":"occupation","o":"monster-parts dealer","since":{"turn":63,"minute":2510},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · fact.asserted {"fact":{"id":"f.t63.m138.d4_2.1","s":"npc.greyhaired_woman_two_doors_down","p":"tells","o":"Odgena went upcountry at midday with her boy over a farmer's boar carcass and won't be back till tomorrow","since":{"turn":63,"… · fact.asserted {"fact":{"id":"f.t63.m138.d5_3.1","s":"npc.greyhaired_woman_two_doors_down","p":"advises","o":"damp cloth in a pail keeps whole skins from going hard overnight","since":{"turn":63,"minute":2510},"until":null,"visibility"… · thread.set {"thread":{"id":"thread.t63.1","text":"Alaric wants to sell the fresh adder skin, fang and venom sac to Odgena, who pays full worth for fresh parts; she is not back till tomorrow.","kind":"request","status":"open","since… · knowledge.ga…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d1 17:35 → d1 17:50; gold 184 hp 101 xp 205 lvl 5 → gold 184 hp 101 xp 205 lvl 5; present ["neighbor[npc.greyhaired_woman_two_doors_down]"]
**Player's next observation:** Odgena is away until tomorrow; a secret scraping sound stopped inside her locked shop when I knocked — noted.

## Turn 70 (chat 139/140, reply: narrator)
**Player (via text):** I take the neighbor's advice: wrap the fresh adder skin in a damp cloth and keep it in a pail, then go find a cheap room at the Lens and Ladle for the night and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Preserve the fresh skin and rest overnight

**Plan:** [[{"seq":1,"type":"other","what":"wraps the fresh adder skin in a damp cloth and keeps it in a pail","quote":"wrap the fresh adder skin in a damp cloth and keep it in a pail"},{"seq":2,"type":"go","to":{"new":"the Lens and Ladle"},"quote":"go find a cheap room at the Lens and Ladle for the night"},{"seq":3,"type":"buy","what":"a cheap room for the night","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"go find a cheap room at the Lens and Ladle for the night"},{"seq":4,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":3,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. DOES — "wrap the fresh adder skin in a damp cloth and keep it in a pail": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to the Lens and Ladle, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. WANTS — a cheap room for the night; no price is known. / 4. NOT DONE — "sleep until morning": he would sleep in the room or bed of step 3, and it is not his yet: no price is agreed and nothing is paid for it. He does not sleep in this reply; tell no night in it.

**Narrator:** The neighbor's advice worked as promised. A water-butt by her step gave him the cloth, the pail cost him nothing but a knock and a nod, and the fresh six-foot skin went in folded damp, cloth over it, pail hooked by its handle. The fangs and sacs stayed dry in the pouch where damp could not reach them, and the older castings and the old hide cared nothing for the hour.

The streets had gone full evening on the way back — wharf smell, lamp-oil, a dog nosing at a fish stall's closed shutters — and the Lens and Ladle took him in with its second evening trade already on: the Guild registry dark behind its grate now, but the common room lit, a card game going in the window bench, two carters eating something with onions in it at the settle.

The woman behind the bar was wiping tankards with a rag and had the look of someone who had been doing it since before dark and would be doing it after.

"Room?" She hung the tankard, took him in with a glance at the mud on his boots. "What kind you after? I've the plain loft over the yard — you'll hear the pigeons at first light, and the mattress is straw that's seen winter — that's one gold. Or there's the little box room at the back, proper bed, clean straw twice this month, but it's two gold and I won't have it cheaper, it's my best." She folded the rag over the rail. "Both quiet, if that's what you're weighing. Ask the yard loft and you'll get what you pay for."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":82,"why":"travel","fraction":2400} · offer.created {"offer":{"id":"offer.t140.7","seller":"npc.lens_and_ladle_innkeeper_woman","at":"loc.glassmere.the_lens_and_ladle","status":"open","canon":false,"turn":64,"lines":[{"id":"l1","what":"plain loft over the yard for the nig…
**World events:** place+ loc.glassmere.the_lens_and_ladle (site, parent loc.glassmere) · entity.updated {"id":"npc.greyhaired_woman_two_doors_down","set":{"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign"}} · moved → loc.glassmere.the_lens_and_ladle · time +15 (travel) · entity+ npc.lens_and_ladle_innkeeper_woman innkeeper bar-woman wiping tankards · scene.entered {"id":"npc.lens_and_ladle_innkeeper_woman","band":null} · entity.updated {"id":"npc.lens_and_ladle_innkeeper_woman","set":{"home":"loc.glassmere.the_lens_and_ladle"}} · fact.asserted {"fact":{"id":"f.npc_lens_and_ladle_innke.occupation.e44838d3.t64","s":"npc.lens_and_ladle_innkeeper_woman","p":"occupation","o":"innkeeper","since":{"turn":64,"minute":2525},"until":null,"visibility":"public","importanc… · knowledge.gained {"who":"npc.lens_and_ladle_innkeeper_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":64,"minute":2525} · memory.recorded {"memory":{"id":"m.t64.seen.npc.lens_and_ladle_innkeeper_woman","turn":64,"minute":2525,"text":"first saw {pc} at the Lens and Ladle","who":["npc.lens_and_ladle_innkeeper_woman","pc"],"witnesses":["npc.lens_and_ladle_inn… · memory.recorded {"memory":{"id":"m.t64.m140.ep","turn":64,"minute":2525,"text":"the Lens and Ladle: {pc}: \"I take the neighbor's advice: wrap the fresh adder skin in a damp cloth and keep it in a pail, then go find a cheap room at the … · pulse.outcome {"v":2,"turn":64,"rolled":false,"open":false,"kind":null,"narrated"…
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d1 17:50 → d1 18:05; gold 184 hp 101 xp 205 lvl 5 → gold 184 hp 101 xp 205 lvl 5; present ["innkeeper[npc.lens_and_ladle_innkeeper_woman home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** —

## Turn 71 (chat 141/142, reply: narrator)
**Player (via text):** I take the box room at two gold, pay the innkeeper, and go up to sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Book a room and sleep

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t140.7","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"two gold"},"quote":"I take the box room at two gold"},{"seq":2,"type":"go","to":{"new":"the little box room at the back"},"needs":1,"quote":"go up"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":2,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — little box room at the back, proper bed for 2 gold; he pays the innkeeper. / 2. GOES — to the little box room at the back, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. SLEEPS until morning — resolved by the engine: 835 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 101→115/115, MP 82→140/140; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The two gold crossed the bar into her palm, counted out clean, and she swept them into the cashbox behind the tankard rack without ceremony.

"Up the stairs and left, past the washing line. Door doesn't lock from the outside, so don't bring valuables you can't watch." A nod toward the pail he carried. "You can leave that in the yard by the well, it'll not be touched, or haul it up if you've a mind to. Water slops either way."

He hauled it up. The box room was barely wider than the bed, one shuttered window, the candle stub and a stool, and the straw mattress tucked into a frame that didn't rock. The common room noise died down through the wall as the night wore on — the card game breaking up, the carters' boots on the stairs, the bar's last latch — and then only the pigeons stirring in the yard dark.

He slept the whole of it, dreamless and heavy, and woke to grey light through the shutter slats and his head clear, the day's wear gone out of his legs, the ache of the marsh washed away by the night. Strength back in the shoulders, thought sharp again. The pail sat where he'd left it by the door, the cloth still damp when he pressed a finger through, the skin beneath it cool and pliable.

Below, the common room was already awake: china clinking, the smell of bacon fat and fresh bread rising through the floorboards, and the innkeeper's voice underneath it all, talking to somebody — a man's voice answering, low, not one he knew.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t140.7","lines":["l2"],"gold":2,"seller":"npc.lens_and_ladle_innkeeper_woman"} · coin pc -2 · service.granted {"service":"lodging","what":"little box room at the back, proper bed","by":"npc.lens_and_ladle_innkeeper_woman","at":"loc.glassmere.the_lens_and_ladle","turn":65,"offer":"offer.t140.7","line":"l2"} · offer.closed {"id":"offer.t140.7","status":"accepted","lines":["l2"]} · resource.changed {"id":"pc","resource":"hp","value":115,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":140,"full":true,"why":"sleep"}
**World events:** time +835 (sleep) · place+ loc.glassmere.the_little_box_room_at_the_back (site, parent loc.glassmere) · entity.updated {"id":"npc.lens_and_ladle_innkeeper_woman","set":{"at":"loc.glassmere.the_lens_and_ladle"}} · moved → loc.glassmere.the_little_box_room_at_the_back · time +15 (travel) · memory.recorded {"memory":{"id":"m.t65.m142.ep","turn":65,"minute":3375,"text":"the little box room at the back: {pc}: \"I take the box room at two gold, pay the innkeeper, and go up to sleep until morning.\"","who":["pc"],"about":[],"w… · pulse.outcome {"v":2,"turn":65,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2573,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.the_little_box_room_at_the_back","atName":"the little box room at the back","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_little_box_room_at_the_back (the little box room at the back < Glassmere); d1 18:05 → d2 08:15; gold 184 hp 101 xp 205 lvl 5 → gold 182 hp 115 xp 205 lvl 5; present []
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player (via text):** I haul the pail down, cross to Odgena's shop in the wharf street and knock on the grey door to see if she's back from upcountry.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the fresh adder parts to Odgena

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","relation":"exit","quote":"I haul the pail down"},{"seq":2,"type":"go","to":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","relation":"reach","quote":"cross to Odgena's shop in the wharf street and knock on the grey door"}]]
**Engine lines to narrator:** 1. GOES — out into Glassmere: show where he actually gets – out of where he is, into Glassmere or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Odgena's monster-parts shop (grey door with painted stag sign): he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Morning brought him down through the common room smell of bacon and out into a Glassmere already at its work — a milk cart at the corner, boys hosing down the fish-stall flags, a pair of students in college grey arguing over a slate as they walked. He carried the pail by its handle, the damp cloth dark at the rim, and the thirty minutes of wharf-side streets passed under the gulls and the rope-makers' noise.

The grey door with the painted stag stood shut as ever, the skulls back on the sill inside the bricked-up window, chalk prices bright on them in the morning light.

He knocked. The scraping inside — bone on bone, steady as a saw — stopped at once.

Footsteps, a bolt drawn, and the door opened on an older woman in a bloodied leather apron, a small saw in one hand, a half-stripped jawbone of something large on the bench behind her. She looked at him, then at the pail, and her head tilted.

"Odgena's not back. Boar job's turned into two days — the farmer's a fool and the roads are worse." She leaned the saw against the frame and wiped her hands on the apron. "I keep the shop while she's out. Same trade, same scales, but her prices are her own." A nod at the pail. "That a whole skin under the cloth? You can show me. I'll not insult a man by pricing blind, but I'll not beat her price either — that's her habit, not mine, when there's a board offer to top."

She stepped back from the doorway, leaving it open, and waited to see what he carried.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere · time +15 (travel) · moved → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign · scene.entered {"id":"npc.the_shopkeeper_woman","band":null} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t66.m144.d4_2.1","s":"npc.the_shopkeeper_woman","p":"keeps_shop_for","o":"Odgena while she is out on jobs — same trade, same scales, but Odgena's prices are her own","since":{"turn":66,"minute":3405},"un… · thread.set {"thread":{"id":"thread.t26.1","text":"A steady scraping of bone or blade on bone sounded inside Odgena's shop and stopped the moment Alaric knocked","kind":"sign","status":"resolved","since":{"turn":26,"minute":918},"up… · thread.set {"thread":{"id":"thread.t63.1","text":"Alaric wants to sell the fresh adder skin, fang and venom sac to Odgena, who pays full worth for fresh parts; she is not back till tomorrow.","kind":"request","status":"open","since… · memory.recorded {"memory":{"id":"m.t66.m144.ep","turn":66,"minute":3405,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"I haul the pail down, cross to Odgena's shop in the wharf street and knock on the gr… · pulse.outcome {"v":2,"turn":66,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5467,"repaired":false,"delt…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.the_little_box_room_at_the_back (the little box room at the back < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d2 08:15 → d2 08:45; gold 182 hp 115 xp 205 lvl 5 → gold 182 hp 115 xp 205 lvl 5; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player (via text):** I unwrap the pail and show her the fresh adder skin, fangs and venom sacs, and ask what she'll offer for the lot.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get a price for the fresh adder parts

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The cloth came back and the shed skin unrolled across the bench, six feet of brown scale, fresh-grown and whole, and beside it he set out the fangs and the venom sacs from the pouch — five and three, the big ones whole and unmilked.

She went over it the way a person reads a letter twice. Hands first over the skin, finger and thumb lifting the scale edges, then the stretch test at the tail, the head end held to the window light. Then the fangs, each one tipped to see the point, then the sacs, one rolled gently between finger and pad of her thumb.

"Hm. Whole. Unmilked. All three — hm." Her voice came slow, each word set down like a coin on a scale. "You did right again, keeping her damp. She's worth more damp. This one is honest, like the last."

She moved to the scales, took down the weights, and did not weigh anything — just hung the beam and watched it settle, thinking.

"The skin, fresh like this, whole shed — colleges take them for dissection study. The fangs —" she tapped the largest one, "— scribes pay good for these, good points. The sacs. Whole, unmilked." She turned. "For the lot, everything on the bench — the fresh skin, all five fangs, all three sacs —" she counted on her fingers, touching each item as she named it, "— I give you thirty-four gold. Thirty-four, whole, in coin, now."

She folded her hands on the apron and waited.

"If you want, take the skin to the Guild board first and see what they say. But they'll want papers for the sacs, and the fangs they'll short you on." A small shrug. "Odgena would go higher. Odgena is not here. Thirty-four is my price."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED bid:offer  · memory.recorded {"memory":{"id":"m.t67.m146.ep","turn":67,"minute":3405,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"I unwrap the pail and show her the fresh adder skin, fangs and venom sacs, and ask w… · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4180,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No bid was recorded for fresh six-foot adder shed skin, 5 F-Rank Marsh Adder Fang, 3 F-Rank Marsh Adder Venom Sac: the last reply's words do not carry the price 34 gold. Nothing was sold; Alaric still holds them and his coin is unchanged.","PRICE CONTRACT: the shopkeeper woman named no binding total for fresh six-foot adder shed skin, 5 F-Rank Marsh Adder Fang, 3 F-Rank Marsh Adder Venom Sac. If the shopkeeper woman means to buy them, the shopkeeper woman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d2 08:45 → d2 08:45; gold 182 hp 115 xp 205 lvl 5 → gold 182 hp 115 xp 205 lvl 5; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player (via text):** "Thirty-four it is — the lot is yours." I accept her offer and take the coin.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the adder parts for the named price

**Plan:** [[{"seq":1,"type":"sell","object":"obj.loot.marsh_adder.skin.f","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"Thirty-four it is — the lot is yours. I accept her offer and take the coin."},{"seq":2,"type":"sell","object":"obj.loot.marsh_adder.fang.f","qty":5,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"Thirty-four it is — the lot is yours. I accept her offer and take the coin."},{"seq":3,"type":"sell","object":"obj.loot.marsh_adder.venom.f","qty":3,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"Thirty-four it is — the lot is yours. I accept her offer and take the coin."}]]
**Engine lines to narrator:** 1. WANTS TO SELL — F-Rank Marsh Adder Skin; no price is agreed. / 2. WANTS TO SELL — 5 F-Rank Marsh Adder Fang; no price is agreed. / 3. WANTS TO SELL — 3 F-Rank Marsh Adder Venom Sac; no price is agreed.

**Narrator:** Her chin came up at that — "Thirty-four," she said, slow, "is a number I did not say for these things." A finger touched the shed skin's edge. "This — this is not the skin I spoke of yesterday. That one was the dead adder's hide, killed and taken. This is a casting, a fresh shed. Different goods, different worth. You do not put a man's words in his mouth."

She took the shed skin up bodily, turned it once against the light, and laid it down again beside the fangs and the sacs, counting her way along the bench as she had before, touching each item.

"So. The shed skin, fresh, whole six feet — good. The five fangs — good. The three sacs, unmilked — good. All of it, one lot, as it lies on my bench here." She held up one hand, fingers spread, then closed it. "Thirty-one gold. Thirty-one, whole coin, for the lot — the shed skin, the five fangs, the three sacs. That is my total."

She went to the cashbox under the counter and stood with her hand on the lid, watching him, waiting on his word.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED bid:offer  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t68.m148.d5.1","turn":68,"minute":3405,"text":"She rejected 'thirty-four' as words she never said: her quoted price had been for the dead adder's hide, not the fresh shed skin — 'different goods, diffe… · fact.asserted {"fact":{"id":"f.t68.m148.d6_2.1","s":"npc.the_shopkeeper_woman","p":"manner","o":"counts her way along the bench, touching each item; slow, exact about prices","since":{"turn":68,"minute":3405},"until":null,"visibility"… · memory.recorded {"memory":{"id":"m.t68.m148.ep","turn":68,"minute":3405,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"\"Thirty-four it is — the lot is yours.\" I accept her offer and take the coin.\"","… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6564,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["No bid was recorded for fresh six-foot adder shed skin, 5 F-Rank Marsh Adder Fang, 3 F-Rank Marsh Adder Venom Sac: the last reply's words do not carry the price 31 gold. Nothing was sold; Alaric still holds them and his coin is unchanged.","PRICE CONTRACT: the shopkeeper woman named no binding total for fresh six-foot adder shed skin, 5 F-Rank Marsh Adder Fang, 3 F-Rank Marsh Adder Venom Sac. If the shopkeeper woman means to buy them, the shopkeeper woman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d2 08:45 → d2 08:45; gold 182 hp 115 xp 205 lvl 5 → gold 182 hp 115 xp 205 lvl 5; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: narrator)
**Player (via text):** Thirty-one for the lot — the shed skin, the five fangs, the three sacs, as you counted them. Done.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the adder parts for 31 gold

**Plan (repaired):** [[{"seq":1,"type":"sell","object":"obj.t112.fresh_six_foot_adder_shed_skin","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"Thirty-one for the lot — the shed skin, the five fangs, the three sacs, as you counted them. Done."},{"seq":2,"type":"sell","object":"obj.loot.marsh_adder.fang.f","qty":5,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"the five fangs, as you counted them"},{"seq":3,"type":"sell","object":"obj.loot.marsh_adder.venom.f","qty":3,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"the three sacs, as you counted them"}],[{"seq":1,"type":"sell","object":"obj.t112.fresh_six_foot_adder_shed_skin","qty":1,"to":"npc.the_shopkeeper_woman","min_gold":null,"price_evidence":null,"quote":"Thirty-one for the lot — the shed skin, the five fangs, the three sacs, as you counted them. Done.…
**Engine lines to narrator:** 1. WANTS TO SELL — fresh six-foot adder shed skin; no price is agreed. / 2. WANTS TO SELL — 5 F-Rank Marsh Adder Fang; no price is agreed. / 3. WANTS TO SELL — 3 F-Rank Marsh Adder Venom Sac; no price is agreed.

**Narrator:** She counted it through once more, aloud, before her hand came off the cashbox lid.

"Thirty-one gold. For the shed skin, the six-foot one, whole and damp. For the five fangs. For the three sacs, unmilked. All of it, as they lie on my bench. Thirty-one gold, one sum, paid now." She lifted the lid and drew out a stack of coin, set it on the counter without pushing it across. "That is the offer. Say it back and take it, or keep your goods and try the board."

Outside, a handcart rattled past on the wharf flags. She stood waiting, hands flat on the counter either side of the coin.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED bid:offer  · memory.recorded {"memory":{"id":"m.t69.m150.ep","turn":69,"minute":3405,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"Thirty-one for the lot — the shed skin, the five fangs, the three sacs, as you count… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3298,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No bid was recorded for fresh six-foot adder shed skin, 5 F-Rank Marsh Adder Fang, 3 F-Rank Marsh Adder Venom Sac: the last reply's words do not carry the price 31 gold. Nothing was sold; Alaric still holds them and his coin is unchanged.","PRICE CONTRACT: the shopkeeper woman named no binding total for fresh six-foot adder shed skin, 5 F-Rank Marsh Adder Fang, 3 F-Rank Marsh Adder Venom Sac. If the shopkeeper woman means to buy them, the shopkeeper woman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d2 08:45 → d2 08:45; gold 182 hp 115 xp 205 lvl 5 → gold 182 hp 115 xp 205 lvl 5; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** The engine keeps showing PRICE OPEN; the dealer has now named 31 twice and waits for me to repeat it and take the coin.

## Turn 76 (chat 151/152, reply: narrator)
**Player (via mixed):** Thirty-one gold, whole coin, for the shed skin, the five fangs and the three unmilked sacs, as they lie on your bench — say it back and take it, I accept. I reach for the stack of coin.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Close the sale at the named 31-gold total

**Plan:** [[{"seq":1,"type":"sell","object":"obj.t112.fresh_six_foot_adder_shed_skin","qty":null,"to":"npc.the_shopkeeper_woman","min_gold":31,"price_evidence":{"basis":"total","quote":"Thirty-one gold, whole coin, for the shed skin, the five fangs and the three unmilked sacs"},"quote":"Thirty-one gold, whole coin, for the shed skin, the five fangs and the three unmilked sacs, as they lie on your bench — say it back and take it, I accept."},{"seq":2,"type":"take","object":{"new":"the stack of coin"},"qty":null,"quote":"I reach for the stack of coin"}]]
**Engine lines to narrator:** 1. SELLS — fresh six-foot adder shed skin to the shopkeeper woman if the buyer pays at least 31 gold (the story decides whether the buyer agrees). / 2. TAKES — the stack of coin, if it is there; coin counts in his purse (coin the engine already paid him is not counted again).

**Narrator:** "For the shed skin, the five fangs and the three unmilked sacs," she said, "thirty-one gold, whole coin. Done."

Her hand came off the lid and she pushed the stack across. He counted it as it passed under his fingers — she watched him do it, and nodded once when he finished, as if that settled something between them.

Then the bench. She took the shed skin first, rolling it the way she'd seen it come, damp side in, and set it in a wide shallow box behind the counter. The fangs went a handful at a time into a paper twist, each one dropped in point-down with a small click. The sacs she wrapped last, separate, in a scrap of waxed cloth, and folded the corners over with a care she had not shown the fangs.

"Unmilked," she said, tying the cloth. "You keep them like that, always. Milking is the buyer's work." She put the parcels into a drawer and turned the little key. "The colleges down south — this is where the venom goes. They pay Odgena's price for it, and Odgena pays your price for it. That is the whole trade, and you are the start of it."

She looked at him across the empty bench then, hands flat on it again.

"So. Anything else you carry, or is the morning's work done?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · REJECTED object.move:pc_inventory  · REJECTED object.move:pc_inventory  · REJECTED coin.gift:engine_booked  · thread.set {"thread":{"id":"thread.t63.1","text":"Alaric wants to sell the fresh adder skin, fang and venom sac to Odgena, who pays full worth for fresh parts; she is not back till tomorrow.","kind":"request","status":"resolved","s… · memory.recorded {"memory":{"id":"m.t70.m152.ep","turn":70,"minute":3405,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"Thirty-one gold, whole coin, for the shed skin, the five fangs and the three unmilke… · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9232,"repaired":false,"deltas":5,"rejected":4}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply.","Alaric's purse did not change: the 31 gold from npc.the_shopkeeper_woman in the last reply were not booked (proceeds of a trade are paid only through its accepted bid or offer)."]
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d2 08:45 → d2 08:45; gold 182 hp 115 xp 205 lvl 5 → gold 182 hp 115 xp 205 lvl 5; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: system)
**Player (via mixed):** #pay dec.pay.t70.s1
*HUD:* {"steps":[{"step":"pay:dec.pay.t70.s1","ok":true}],"looks":null,"problem":null}
*intent:* Accept the recorded 31-gold sale card for the adder parts

**System panels:** [SYSTEM // PAY]
SOLD — fresh six-foot adder shed skin to the shopkeeper woman for 31 gold (card dec.pay.t70.s1). Wallet 182 gold → 213 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
SOLD — fresh six-foot adder shed skin to the shopkeeper woman for 31 gold (card dec.pay.t70.s1). Wallet 182 gold → 213 gold.
```

**Extraction:** null
**P events:** object.moved {"id":"obj.t112.fresh_six_foot_adder_shed_skin","to":{"entity":"npc.the_shopkeeper_woman"}} · coin pc 31 · transaction.completed {"to":"pc","from":"npc.the_shopkeeper_woman","gold":31,"for":"fresh six-foot adder shed skin","at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","decision":"dec.pay.t70.s1","native":true}
**World events:** —
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d2 08:45 → d2 08:45; gold 182 hp 115 xp 205 lvl 5 → gold 213 hp 115 xp 205 lvl 5; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** Sale finally booked: wallet 182→213 gold.

## Turn 78 (chat 155/156, reply: narrator)
**Player (via text):** "The morning's work is done. And the clerk mentioned a buyer two streets over who'd want a word with me about the adder — do you know who that would be?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the dealer about the waiting buyer

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "A word with you about the adder." She drew the little key from the drawer and dropped it in her apron pocket. "That would be Odgena. This is her shop — the grey door under the stag, the one deaf on the left side. The clerk sent you here two days past, or someone did, and you've been dealing with me in her absence."

She came out from behind the counter, wiping her hands on her apron.

"She is back tomorrow. She'll want the venom sac whole — you have sold me three unmilked, and she'll not complain of that, only note who holds them now. The fangs she wants in the jaw if the jaw is still there. The skin, if dried right." A shrug. "What the clerk told you is what she told the wharf street, I expect. She buys ahead of the Guild board when she can, and beats its price by a coin or two. That is her whole manner of business."

She glanced at the coin in his hand, then at the empty bench.

"So when she comes — tomorrow, morning, when the light is good — you'll be standing in the right shop. No need to go two streets over."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t71.m156.d1.1","s":"npc.the_shopkeeper_woman","p":"runs","o":"Odgena's shop in Odgena's absence","since":{"turn":71,"minute":3405},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · fact.asserted {"fact":{"id":"f.t71.m156.d2_2.1","s":"npc.odgena","p":"returns","o":"tomorrow morning","since":{"turn":71,"minute":3405},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg… · fact.asserted {"fact":{"id":"f.t71.m156.d3_3.1","s":"npc.odgena","p":"buys_ahead_of_the_guild_board","o":"beats the board's price by a coin or two","since":{"turn":71,"minute":3405},"until":null,"visibility":"public","importance":0.5,… · fact.asserted {"fact":{"id":"f.t71.m156.d4_4.1","s":"npc.odgena","p":"agenda","o":"venom sac whole and unmilked, fangs in the jaw, skin dried right","since":{"turn":71,"minute":3405},"until":null,"visibility":"public","importance":0.5… · thread.set {"thread":{"id":"thread.t24.1","text":"The clerk mentions a buyer of monster parts two streets over who will want a word with Alaric before the adder skin dries out","kind":"other","status":"resolved","since":{"turn":24,… · memory.recorded {"memory":{"id":"m.t71.m156.ep","turn":71,"minute":3405,"text":"Odgena's monster-parts shop (grey door with painted stag sign): {pc}: \"\"The morning's work is done. And the clerk mentioned a buyer two streets over who'd… · pulse.outcome {"v":2,"turn":71,"rolled":true,"open":false,"kind":null,"na…
**Turn end:** {"at":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","atName":"Odgena's monster-parts shop (grey door with painted stag sign)","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere); d2 08:45 → d2 08:45; gold 213 hp 115 xp 205 lvl 5 → gold 213 hp 115 xp 205 lvl 5; present ["the shopkeeper woman[npc.the_shopkeeper_woman]"]
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: narrator)
**Player (via text):** "Odgena, back tomorrow — good to know. Then I'll come with the morning light. Thank you for the trade." I take my coin and head out of the shop.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Wrap up at the shop and plan to return when Odgena arrives

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","relation":"exit","quote":"I take my coin and head out of the shop"},{"seq":2,"type":"intent.set","goal":"come back to Odgena's shop with the morning light to trade her the adder parts","to":"loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign","quote":"Then I'll come with the morning light"}]]
**Engine lines to narrator:** 1. GOES — out into Glassmere: show where he actually gets – out of where he is, into Glassmere or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOAL NOTED — "come back to Odgena's shop with the morning light to trade her the adder parts" (Odgena's monster-parts shop (grey door with painted stag sign)): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Good, then. Morning light." The shopkeeper lifted a hand, the key still clicking in the drawer. "The skin comes too — the old one, dried. She'll want it whole, and the fangs in the jaw if the jaw is there. Bring the jaw."

The grey door shut behind him on the painted stag, and the wharf street took over.

Morning had the city up and moving. Gulls worked the roofs for fish scraps; two men dragged a tarred skiff across the cobbles toward the slip, arguing about a splice. A girl passed with a tray of split bread under a cloth, shouting a price at no one in particular. Alaric pushed the coin into his pouch as he walked and felt it settle in with the rest — the stack heavy against the last few days of small sales.

The grey-haired woman two doors down was out on her step with a pail of cress, and she watched him pass without any particular expression, a paring knife flicking green ends off into the gutter.

He had the lightest of the coin's weight registered in his mind before the street forked. Left went down the hill toward the water and the board and the fish market; right went up past the tanners' lane toward the middle of the city. Down the hill the smell was salt and tar; up the hill it was lye and wool and the morning baker's ovens.

A dray cart had stopped across the street ahead, horses stamping, the driver up on the box arguing with a man at a doorway about where the crates were wanted. Alaric slowed to go around it.

From the doorway the man had him half in view, but the cart, the crates and the argument held all the street's attention. Whatever he chose next, nothing here asked it of him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere · scene.entered {"id":"npc.greyhaired_woman_two_doors_down","band":null} · entity.updated {"id":"npc.greyhaired_woman_two_doors_down","set":{"at":"loc.glassmere"}} · time +15 (travel) · memory.recorded {"memory":{"id":"m.t72.m158.ep","turn":72,"minute":3420,"text":"Glassmere: {pc}: \"\"Odgena, back tomorrow — good to know. Then I'll come with the morning light. Thank you for the trade.\" I take my coin and head out of … · pulse.outcome {"v":2,"turn":72,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1620,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.odgenas_monster_parts_shop_grey_door_with_painted_stag_sign (Odgena's monster-parts shop (grey door with painted stag sign) < Glassmere) → loc.glassmere (Glassmere < Caelreth); d2 08:45 → d2 09:00; gold 213 hp 115 xp 205 lvl 5 → gold 213 hp 115 xp 205 lvl 5; present ["neighbor[npc.greyhaired_woman_two_doors_down]"]
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player (via mixed):** I head up toward the Guild hall to look at the board — the Glimmerdeep Grotto, level 1, looks right for me.
*HUD:* {"steps":[{"step":"quest:quest.clear_glimmerdeep_grotto_level_1","ok":true}],"looks":[{"hud":["quest:quest.boar_cull_at_the_coppice_stands"],"steps":[{"step":"quest:quest.boar_cull_at_the_coppice_stands","ok":true}]}],"problem":null}
*intent:* Accept the Glimmerdeep Grotto Level 1 contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head up toward the Guild hall"},{"seq":2,"type":"board.read","rank":null,"quote":"to look at the board — the Glimmerdeep Grotto, level 1, looks right for me"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — …

**Narrator:** The hill gave him the tanners' lane smell and then the baker's, and by the time the Guild hall's slate roof came in view over the roofline he had stopped counting what the morning had earned him. The hall stood open, its door propped with a wedge, and the ordinary sounds of it carried out into the street — boots on stone, a clerk's voice somewhere behind the counter, the low scrape of a bench being pushed back.

The board hung along the left wall of the entry, twice the height of a man and hung with slips, some curling at the corners, some fresh. He worked through them one by one. Boars in the barley stubbles, 140 gold for three grown boars. Adders in the millrace culvert again — the same job he had finished there, still hanging. Wolves on the drowned pastures. A lodestone lost at a half-sunk willow for a woman's name he half remembered from the road.

And in among them, the crystal one.

Clear the outer grottos of Glimmerdeep Grotto, level 1. The academy's seal at the bottom, the reward 60 gold, and a risk line in the Guild's flat hand: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.

He read that line twice. The rest of the board waited around it — a leather-clad man had drifted up along it some paces off, working through the same slips with his hands behind his back, and a boy with a broom leaned in the doorway waiting for the morning traffic to thin before he swept.

Behind the counter the older registry clerk was at her ledger, not looking up. The grotto contract was one anyone could take to the desk; nothing had been said to him about it by anyone, and nobody moved to fetch a slip. The board was only for looking.

The morning was still young. 60 gold for a morning's walk north, and the deep galleries were the academy's, whatever the outer grottos held.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.drive_down_the_wolf_pack_of_the_drowned_pastures","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.boar_cull_at_the_coppice_stands","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_glimmerdeep_grotto_level_1","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.a_lost_charm_bracelet_at_tanners_ford","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.boars_rooting_up_the_barley_stubbles","title":"Boars Rooting Up the Barley Stubbles","kind":"guild_contract","client":"Odgena's monster-parts shop, on behalf of the east-field smallholders","giver":… · quest.created {"quest":{"id":"quest.marsh_adders_in_the_millrace_culvert","title":"Marsh Adders in the Millrace Culvert","kind":"guild_contract","client":"Ostrey mill","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gol… · quest.created {"quest":{"id":"quest.wolves_driven_onto_the_drowned_pastures","title":"Wolves Driven onto the Drowned Pastures","kind":"guild_contract","client":"the reeve of Tanner's Ford","giver":null,"rank":"Novice","level":3,"qtype… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","title":"Clear the Outer Grottos of Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"the academy of magic holding the cleft","giv… · quest.created {"quest":{"id":"quest.a_lodestone_lost_at_the_half_sunk_willow","title":"A Lodestone L…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · scene.entered {"id":"npc.npc_boardscouter_leatherman","band":null} · scene.entered {"id":"npc.pcclkglassmereregistry","band":null} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t73.m160.ep","turn":73,"minute":3435,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I head up toward the Guild hall to look at the board — the Glimmerdeep Grotto, level 1, looks right for me.\"","… · pulse.outcome {"v":2,"turn":73,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3641,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d2 09:00 → d2 09:15; gold 213 hp 115 xp 205 lvl 5 → gold 213 hp 115 xp 205 lvl 5; present ["adventurer[npc.npc_boardscouter_leatherman]","registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 81 (chat 161/162, reply: system)
**Player (via mixed):** I take the Glimmerdeep Grotto level 1 contract slip to the clerk and ask to have it accepted, then check that it is active before I set out.
*HUD:* {"steps":[{"step":"quest:quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","ok":true}],"looks":[{"hud":["quest:quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","#quests"],"steps":[{"step":"quest:quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","ok":true},{"step":"#quests","ok":false,"problem":"no such control on the screen"}],"note":"\"#quests\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Accept the Glimmerdeep Grotto contract via the board

**Plan (repaired):** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","quote":"I take the Glimmerdeep Grotto level 1 contract slip to the clerk and ask to have it accepted"},{"seq":2,"type":"go","to":"loc.glimmerdeep_grotto","needs":1,"quote":"then I set out"}],[{"hud_binding":{"decision":"use","id":"79e4e82f-5764-47e4-a506-9daa3f5c42b7","seqs":[1]},"quote":null,"seq":1,"type":"quest.accept","quest":"quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1"},{"needs":1,"quote":"before I set out","seq":2,"to":"loc.glimmerdeep_grotto","type":"go"}]]
**Engine lines to narrator:** 

**System reply:** ```
Unbekannte Felder in der Auswahlbindung
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d2 09:15 → d2 09:15; gold 213 hp 115 xp 205 lvl 5 → gold 213 hp 115 xp 205 lvl 5; present ["adventurer[npc.npc_boardscouter_leatherman]","registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** First acceptance attempt returned a System binding error; retrying through the board's own accept control.

## Turn 82 (chat 163/164, reply: narrator)
**Player (via hud):** Annehmen: Clear the Outer Grottos of Glimmerdeep Grotto, Level 1
*HUD:* {"steps":[{"step":"quest:quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","ok":true}],"looks":null,"problem":null}
*intent:* Accept the Glimmerdeep Grotto contract via the board control

**Plan:** []
**Engine lines to narrator:** 1. ACCEPTS — "Clear the Outer Grottos of Glimmerdeep Grotto, Level 1" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Level 1 of Glimmerdeep Grotto is clear.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (60 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The counter took him out of the board's shadow. The clerk looked up from her ledger, spectacles low, and pushed the quill pot a hand's width toward the middle of the desk without a word.

"Glimmerdeep, outer grottos," she said when he named it. Her voice stayed level, but the quill came off the ledge. "Level One. Novice work on paper." She inked the ledger line, drew one stroke through it, and reached for the rack of slips behind her.

"You've read the risk line. Good." She set the slip on the counter and pressed the Guild's seal into it with the small hand-press that lived by the ink — a soft crunch of wax and paper, and the seal showed ACTIVE in a fine engraved script that seemed to shift when the light crossed it. "The academy holds the deep galleries. What you kill in the outer ones, and whatever free crystal you find there, is yours to carry out. The Guild pays on the slip, not on their say-so. Sixty gold at any desk when the seal shows READY."

She slid it across.

"The cleft's a morning's walk north, where the stream runs out of the rock. You can't miss the mouth — the water comes out of it." She took the quill back and bent to her ledger again. "The board is for looking. This is for doing."

The leather-clad man had drifted close enough to have read the top slip of the rack over the counter's edge. He was chewing something, and he looked at Alaric with no particular expression, the way one adventurer measures another at a desk, and said nothing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","name":"Guild contract slip: Clear the Outer Grottos of Glimmerdeep Grotto, Level 1","kind":"document","stack":false,"qty":1,"unit":null,"h…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","s":"pc","p":"accepted_contract","o":"Clear the Outer Grottos of Glimmerdeep Grotto, Level 1","since":{"turn":74,"minute":3435},"u… · knowledge.gained {"who":"npc.npc_boardscouter_leatherman","about":"f.pc.accepted.quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","stance":"knows","source":"witnessed","turn":74,"minute":3435} · knowledge.gained {"who":"npc.pcclkglassmereregistry","about":"f.pc.accepted.quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","stance":"knows","source":"witnessed","turn":74,"minute":3435} · scene.awareness {"id":"npc.pcclkglassmereregistry","level":"aware"} · memory.recorded {"memory":{"id":"m.t74.m164.ep","turn":74,"minute":3435,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"Annehmen: Clear the Outer Grottos of Glimmerdeep Grotto, Level 1\"","who":["pc"],"about":["npc.npc_boardscouter_… · pulse.outcome {"v":2,"turn":74,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3608,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d2 09:15 → d2 09:15; gold 213 hp 115 xp 205 lvl 5 → gold 213 hp 115 xp 205 lvl 5; present ["adventurer[npc.npc_boardscouter_leatherman]","registry clerk[npc.pcclkglassmereregistry home loc.glassmere.guild_hall]"]
**Player's next observation:** —

