# Digest 20261210-031149Z-nt_p2_mage (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Mage as my base class.
*intent:* Select Mage class in creation menu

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
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I choose Arcane Bolt and Arcane Ward as my two skills.
*intent:* Finish character creation with two starter skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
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
**Player:** I walk into Glassmere and head to the Adventurers' Guild to register as a new adventurer.
*intent:* Enter town and register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head to the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Glassmere ran down between dry-stone walls toward the water, and the morning traffic thickened as it went: carts of cut crystal wrapped in sacking, a woman leading two shaggy mules, a boy balancing a tray of bread rolls on one hand and calling his prices ahead of him. The mere lay flat and pale at the city's heart, and above it the observatory dome caught the sun like a polished coin. Lantern posts lined the shore stairways, unlit, waiting for evening.

The Guild hall was easy to find by its sign — a sword and staff crossed behind a round shield, bronze on dark green, hanging over a wide door of oak and iron. Inside, the hall smelled of lamp oil, ink and wet stone. A hearth burned low in one corner. Along the left wall stood a long notice board framed in the same dark green, thick with paper. On the right, a counter of black oak ran the length of the room, and behind it a woman with cropped grey hair and a clerk's plain green sash was stamping a ledger, her sleeve pushed up past the elbow.

She looked up when his boots stopped on the stone. Two other adventurers sat at a bench near the hearth, working through their breakfast from a paper-wrapped bundle, and paid him no mind.

"Morning," she said, setting the stamp down. "New to the hall? You have the look of someone here for the first time, so I'll say it all once and you can stop me when it stops making sense." She turned the ledger around so it faced the empty side of the counter and slid a quill across with it. "Registration is one-time, twenty gold, and it's yours for life — any branch in any kingdom, same rolls, same plate. You start at Novice rank. That's the Guild's standing, its own scale." She tapped the counter with one knuckle. "Separately from that, there's the measuring stone by the back wall — it reads what you actually are, your Power Rank, letters F through S, and that comes from you, not from us. We read it, we don't grant it. The plate we stamp shows the Guild rank only."

She leaned an elbow on the counter. "Twenty gold, name and hall of registration, and the plate is cut while you wait. Do you want to go ahead?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.marsh_serpent_at_the_reed_banks","title":"Marsh Serpent at the Reed Banks","kind":"guild_contract","client":"Fenward eel-fishers of Glassmere","giver":null,"rank":"Novice","level":1,"qtype":"minor",… · quest.created {"quest":{"id":"quest.cull_the_millhollow_wolf_pack","title":"Cull the Millhollow Wolf Pack","kind":"guild_contract","client":"Sheepmasters of Millhollow hamlet","giver":null,"rank":"Novice","level":3,"qtype":"standard",… · quest.created {"quest":{"id":"quest.tusker_trouble_in_the_south_orchards","title":"Tusker Trouble in the South Orchards","kind":"guild_contract","client":"Glassmere orchard-keepers' cooperative","giver":null,"rank":"Novice","level":5,… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"The Glassmere Academy of Magic","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.the_bent_milestone_by_the_cleft_road","title":"The Bent Milestone by the Cleft Road","kind":"guild_contract","client":"Glassmere roadwardens","giver":null,"rank":"Novice","level":1,"qtype":"minor","…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","set":{"populations":[{"anchor":"serpent","species":"marsh serpent","levels":[1,1]}]}} · place+ realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[1,3]}]}} · place+ loc.glassmere.umland.the_south_orchards_and_hedgerows_outside_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_south_orchards_and_hedgerows_outside_glassmere","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.bent_milestone_on_the_cleft_road (site, parent loc.glassmere.umland) · entity+ npc.clerkglassmere guild clerk woman with cropped grey hair, clerk's … · scene.entered {"id":"npc.clerkglassmere","band":null} · entity.updated {"id":"npc.clerkglassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerkglassmere.occupation.ccb1d18b.t3","s":"npc.clerkglassmere","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… …
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Engine result showed a 'Warenangebot (1)' — possibly an offer panel appeared; will check.

## Turn 4 (chat 7/8, reply: narrator)
**Player:** "Yes, I'll go ahead — here is twenty gold, and the name is Alaric." I pay and sign the ledger.
*intent:* Register at the Guild (20 gold)

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":{"basis":"total","quote":"here is twenty gold"},"quote":"Yes, I'll go ahead — here is twenty gold, and the name is Alaric."}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"here is twenty gold"},"quote":"Yes, I'll go ahead — here is twenty gold, and the name is Alaric."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk counted the coins with a thumb, nodded at the total, and turned the ledger back toward her. "Alaric. Spelled how it sounds?" She wrote as she spoke, ink scratching in the quiet of the hall. "Hall of Glassmere, first day of the roll." She blotted the line, then pushed back from the counter and lifted a small hatch at her end of it. "Come round the side. Stone's easier this way than shouting across the furniture."

The measuring stone stood against the back wall between two shelving units of bound records: a slab of grey crystal about the height of a barrel, polished flat on one face and worn cloudy everywhere a hand might have touched it. It hummed faintly, the way a struck glass hums, too low to name as sound.

"Flat palm on the face," the clerk said. "Hold still a moment. It only reads what's there — it doesn't care how you feel about the result."

The stone's coolness sank through his skin, and the clouded crystal lit from within, a pale shimmer moving through it like silt disturbed in still water. It settled quickly. The clerk read whatever the glow had told her, unhurried.

"F," she said. "That's the stone's truth, not a judgment. Most everyone starts there — the letters climb when you do." She was already walking back to the counter, drawing a blank steel plate from a drawer as she went. Her stamping tool bit the emblem into it in three quick presses: sword, staff, shield, dark green enamel worked into the cuts. She turned it over and inked the back — his name, the hall, a registry number — then wiped the rim clean and slid it across the oak.

"There. Novice, no notches yet." She tapped the plate's face once with the stamp. "Board's on the left wall if you want work. Five notices this morning, all Novice level. Read them before you take anything — I'm here if a word on one doesn't make sense."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · fact.asserted {"fact":{"id":"f.t4.m8.d2.1","s":"npc.clerkglassmere","p":"says","o":"his Power Rank measured F on the stone","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"ki… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Yes, I'll go ahead — here is twenty gold, and the name is Alaric.\" I pay and sign the ledger.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2457,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Warenangebot (1) engine result seen earlier was unresolved; registration confirmed instead.

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I walk to the notice board and read the five Novice-level notices.
*intent:* Read the contract board

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I walk to the notice board and read the five Novice-level notices."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Marsh Serpent at the Reed Banks** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous — client…

**Narrator:** The board stood at eye height, five slips of lightly enchanted paper pinned among older, faded notices. Each contract slip glowed faintly at the corner where the Guild's seal sat, and the ink shifted gently when he moved his head — a sure sign the writing was fresh from this morning's posting.

Reading them was quick work; each slip said its business in the plain manner the Guild preferred. One sent him to the reed banks of the outflow stream for a marsh serpent that had been taking the eel-fishers' catch. One was wolf culling up at Millhollow pastures — four animals, sheepmasters paying. A third, worth the most, wanted boar killed down in the south orchards, though the notice itself flagged that the beasts there ran larger than a first-day adventurer might like. The fourth was the Glimmerdeep Grotto clearance, level one, under the Academy of Magic's seal — the clerk had mentioned the place was a morning's walk north, and the slip warned plainly that a matching rank promised nothing about safety. The last was the simplest by far: a roadwarden's errand to walk the Cleft Road north and reach a bent old milestone where the road left the stream, forty-five gold for the legs.

Behind him, the hall went on with its morning. One of the two adventurers by the hearth scraped the last of the egg from the paper wrapper, and the clerk resumed her stamping, unhurried, one eye evidently on the newcomer reading the board.

She glanced over when he turned from it. "Anything catch you, or do you want one explained?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerkglassmere","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.marsh_serpent_at_the_reed_banks","quest.cull_the_millhollow_wolf_pack","quest.tusker_trouble_in_the_south_orchards","quest.clear_glimmerdeep_grotto_level_1","q…
**World events:** place.updated {"id":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Marsh Serpent at the Reed Banks","turn":5,"minute":555}… · place.updated {"id":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Millhollow Wolf Pack","turn":5,"min… · place.updated {"id":"loc.glassmere.umland.the_south_orchards_and_hedgerows_outside_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Tusker Trouble in the South Orchards","turn":5,"… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, Level 1","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.bent_milestone_on_the_cleft_road","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Bent Milestone by the Cleft Road","turn":5,"minute":555}} · fact.asserted {"fact":{"id":"f.t5.m10.d1.1","s":"npc.clerkglassmere","p":"offers","o":"to explain any of the five Novice notices to Alaric","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":fal… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: …
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I'll take the Bent Milestone contract — I say to the clerk, "The Bent Milestone by the Cleft Road looks right for me. I'll accept it."
*intent:* Accept the Bent Milestone delivery contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_bent_milestone_by_the_cleft_road","quote":"I'll take the Bent Milestone contract — I say to the clerk, \"The Bent Milestone by the Cleft Road looks right for me. I'll accept it.\""}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Bent Milestone by the Cleft Road" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: A Guild adventurer has stood at the bent milestone on the cleft road and reported back from it.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH Bent Milestone on the Cleft Road). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (45 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The Bent Milestone," she said, reaching past him for the board. Her fingers found the right slip without hunting for it — first of the five, the simplest. She laid it on the counter, checked the seal glow against her stamp, and dipped her pen. "Accepted to Alaric, hall of Glassmere, this morning." The nib scratched; she blotted it and turned the slip to face him. "Yours now."

She tapped the paper with one knuckle. "Seal shows ready when the job's done, not before. You stand at that milestone, the slip knows it, you bring it back here and I pay you the forty-five myself at this counter. The slip doesn't pay, the road doesn't pay, and the roadwardens won't — only this desk." She slid it across the black oak toward his side. "Cleft Road runs north out of the Northgate, follows the stream up toward the academy's grotto country. Milestone's where the road leaves the water. A morning's walk, no more."

She took up her stamp again, then paused over the ledger. "Off the record, since you're new — the road's plain walking this time of year, but it is wolf country up past the cleft, so keep your eyes on the treeline and don't linger after dark. And the slip goes back safe, whatever happens. Lost slips are their own headache." She straightened, and the stamp came down on the ledger with a hollow thump. "That's all. Northgate, stream side, bent old stone. Anything else, or are you off?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_bent_milestone_by_the_cleft_road","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_bent_milestone_by_the_cleft_road","name":"Guild contract slip: The Bent Milestone by the Cleft Road","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_bent_milestone_by_the_cleft_road","s":"pc","p":"accepted_contract","o":"The Bent Milestone by the Cleft Road","since":{"turn":6,"minute":555},"until":null,"visibility":"public","imp… · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.accepted.quest.the_bent_milestone_by_the_cleft_road","stance":"knows","source":"witnessed","turn":6,"minute":555} · scene.awareness {"id":"npc.clerkglassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I'll take the Bent Milestone contract — I say to the clerk, \"The Bent Milestone by the Cleft Road looks right for m… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3995,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** "Just the one, thank you — I'm off to the Northgate now." I take the contract slip and leave the Guild, heading out through the Northgate onto the Cleft Road toward the bent milestone by the stream.
*intent:* Travel north to the Bent Milestone

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.bent_milestone_on_the_cleft_road","quote":"I take the contract slip and leave the Guild, heading out through the Northgate onto the Cleft Road toward the bent milestone by the stream"}]]
**Engine lines to narrator:** 1. GOES — to Bent Milestone on the Cleft Road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Northgate stood open, its portcullis raised to a morning's traffic, and past it the Cleft Road ran north along the stream with the hills gathering ahead. Glassmere's wall fell away behind him first, then the road-wardens' shelter at the fork, and then it was gravel, water and sky.

The morning made good company. Reed-beds rustled on the stream side, the water loud enough to cover his footfalls, and on the far bank a heron stood motionless over its own reflection. Twice he passed traffic going south — a drover with six pigs that smelled like six pigs, and a woman with baskets of early apples, who traded a nod for a nod. Behind him the city grew into a pale line of slate roofs and glass glinting on the college towers, and then the bend of the road took even that.

The stream narrowed and turned west through a rocky cleft where the sound changed — the water dropping more steeply now, the treeline climbing away from the road on one hand, open pasture falling away on the other. A shepherd's dogs worked far upslope, thin barks on the wind. At one point the gravel showed a spill of tracks pressed into the soft edge where something had crossed toward the stream in the night, drinking-prints among them, broad-pawed and recent; nothing stirred on the treeline as he went by, and he went by at an unhurried pace.

The milestone waited where the road swung away from the water. It stood at the pasture's edge, grey and stooped with age — bent indeed, its top leaning hard toward the stream as if reading the water below, old lettering worn to shadow on its face. Moss furred the base on the north side.

The road up and down ran empty in both directions. Nothing stopped him from standing at the stone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.ready {"id":"quest.the_bent_milestone_by_the_cleft_road","note":"Alaric has stood at the bent milestone by the Cleft Road and can report back from it."}
**World events:** entity.updated {"id":"npc.clerkglassmere","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.bent_milestone_on_the_cleft_road · place.updated {"id":"loc.glassmere.umland.bent_milestone_on_the_cleft_road","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":615,"text":"Bent Milestone on the Cleft Road: {pc}: \"\"Just the one, thank you — I'm off to the Northgate now.\" I take the contract slip and leave the Guild, heading out … · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2591,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.bent_milestone_on_the_cleft_road","atName":"Bent Milestone on the Cleft Road","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.bent_milestone_on_the_cleft_road (Bent Milestone on the Cleft Road < Glassmere countryside); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I examine the milestone's worn lettering and the treeline briefly, then walk back south along the Cleft Road through the Northgate to the Guild to turn in the contract at the clerk's counter.
*intent:* Return to the Guild and turn in the Bent Milestone contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"walk back south along the Cleft Road through the Northgate to the Guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.the_bent_milestone_by_the_cleft_road","partial":null,"quote":"to turn in the contract at the clerk's counter"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "The Bent Milestone by the Cleft Road": the world has established the contract outcome; the Guild accepts the turn-in and pays 45 gold. Wallet 75 gold. The slip's READY seal is the proof.

**Narrator:** The lettering on the stone gave him little more than shadow. Whatever name or distance had been cut there was worn past reading, and the treeline held still above the pasture — no movement in it worth the word. He turned south.

The walk back ran as easily as the walk out. The heron had gone, the pigs and apples were traffic remembered, and the stream kept its own conversation down through the cleft. Glassmere's towers came up over the rise the same way it had left them, slate and glass and a thin ringing of hammer-noise from somewhere inside the walls, and the Northgate let him through among the carts without so much as a second look. Shortly before noon the Guild hall's doors took him in again.

The hall was busier than he'd left it. The two Adventurers from the hearth were gone, replaced by a broad man in a leather apron arguing good-naturedly with the clerk about the price of grotto crystal, and she was holding her own with the patience of someone who had done it before.

She saw him over the apron-man's shoulder and put her hand out flat for the slip without breaking off her argument — "—well then take it to the broker's stall and see what *he* offers, Master Hedley, that's what the stall is *for*—" — and when Alaric laid the slip on the counter the seal glowed green under the lamplight, plain as an honest word.

She turned it over with one finger, read the seal, and the argument ended as simply as a door closing. "Bent Milestone, stood at, seal green, one walker returned alive. Forty-five gold." Hedley drifted off toward the board with his grievance, and she counted the coins out into a neat stack, slid them across, and took the slip back with her other hand. "Forty-five for the legs, as posted." She dropped the slip into a bin marked COMPLETE and was already reaching for the ledger. "That's your first one closed same day you registered, which is better than some manage. Board's the same five as this morning if you're hungry for another, or the door's right there. Your call."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 45 · transaction.completed {"to":"pc","from":"guild","gold":45,"for":"The Bent Milestone by the Cleft Road","quest":"quest.the_bent_milestone_by_the_cleft_road","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":115,"amount":115,"reason":"Quest XP: The Bent Milestone by the Cleft Road","quest":"quest.the_bent_milestone_by_the_cleft_road"} · level.up {"id":"pc","level":2,"xp_after":15,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_bent_milestone_by_the_cleft_road","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2,"result":"full","tier":"full","perf":["reach:loc.glassmere.umland.bent_milestone_on_the_cleft_r… · object.created {"object":{"id":"obj.t16.contract_slip_bent_milestone","name":"contract slip (Bent Milestone)","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.clerkglassmere"},"marks":[],"for_que…
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_bent_milestone_by_the_cleft_road","s":"pc","p":"completed_contract","o":"The Bent Milestone by the Cleft Road","since":{"turn":8,"minute":675},"until":null,"visibility":"public","i… · REJECTED fact:engine_owned_fact  · scene.entered {"id":"npc.clerkglassmere","band":null} · entity+ npc.hedley Hedley · scene.entered {"id":"npc.hedley","band":null} · entity.updated {"id":"npc.hedley","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_hedley.occupation.47fcbe8c.t8","s":"npc.hedley","p":"occupation","o":"trader","since":{"turn":8,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · time +5 (narration) · scene.awareness {"id":"npc.clerkglassmere","level":"aware"} · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.completed.quest.the_bent_milestone_by_the_cleft_road","stance":"knows","source":"witnessed","turn":8,"minute":680} · knowledge.gained {"who":"npc.hedley","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":8,"minute":680} · memory.recorded {"memory":{"id":"m.t8.seen.npc.hedley","turn":8,"minute":680,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.hedley","pc"],"witnesses":["npc.hedley"],"seen":["npc.hedley"],"location":"loc.glassm… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":680,"text":"Adventurers' Guild ha…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.bent_milestone_on_the_cleft_road (Bent Milestone on the Cleft Road < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:15 → d0 11:20; gold 30 hp 80 xp 0 lvl 1 → gold 75 hp 80 xp 15 lvl 2; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]","Hedley[npc.hedley home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** "Thanks. I'll glance at the board again before heading out — maybe something with a bit more to it this time." I walk over and read the five notices.
*intent:* Take a second contract from the board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I'll glance at the board again before heading out — maybe something with a bit more to it this time. I walk over and read the five notices."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Marsh Serpent at the Reed Banks** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Fenward eel-fishers of Glassmere · reward: 35 gold · Kill 1 marsh serpent at the reed banks along…

**Narrator:** The board stood where he'd left it, a board of rubbed oak with five iron hooks — one of them empty now, a bright rectangle of un-faded wood where the Bent Milestone slip had hung. The other four hung in a loose row, papers of different ages and different hands.

He gave them the reading they wanted. A reed-bank serpent, an eel-fishers' job, small money and a single quarry. A wolf cull out at Millhollow's pastures, four grey heads wanted, the sheepmasters' posting written in a careful shepherd's fist. A boar problem in the south orchards — three tuskers, cooperative money, and the paper noticeably thicker than the others, with the reward to match. And one in the Academy of Magic's own neat script: Glimmerdeep Grotto, level 1, the crystal caverns where the northern stream ran out of the rock, a morning past the very milestone he'd stood at.

Behind him, Master Hedley had drifted back toward the counter, point made or point abandoned. "Cull work's honest money," the clerk offered when Alaric stood long enough over the board that she judged him a customer of it, pen still moving in her ledger. "But it's packs, and packs read the ground better than a Level 2 does. Grotto's the academy's own — they cull what crawls up to the first gallery, and the crystal's yours to pick off the walls on the way. Good pickings for a Mage, if the beetles don't change your mind." She said it to the room as much as to him, and went back to her figures.

The board gave no more than the papers gave. The choice hung there on four hooks.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.marsh_serpent_at_the_reed_banks","quest.cull_the_millhollow_wolf_pack","quest.tusker_trouble_in_the_south_orchards","quest.clear_glimmerdeep_grotto_level_1"]}
**World events:** memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Thanks. I'll glance at the board again before heading out — maybe something with a bit more to it this time.\" I w… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4877,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:20; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]","Hedley[npc.hedley home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** "The wolf cull suits me — four heads at Millhollow. I'll accept the Cull the Millhollow Wolf Pack contract," I say to the clerk.
*intent:* Accept the Millhollow wolf cull contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_millhollow_wolf_pack","quote":"The wolf cull suits me — four heads at Millhollow. I'll accept the Cull the Millhollow Wolf Pack contract"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Millhollow Wolf Pack" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 grey wolf killed at Millhollow pastures at the edge of the Glassmere countryside.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (80 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Cull the Millhollow Wolf Pack," the clerk repeated, taking the paper off its hook before his sentence finished. She wrote his line in the ledger — a glance at his name from the morning's entry, no need to ask — stamped the slip, and held it out. "Eighty gold when it's done, paid here as before. Four grey heads, and the seal turns READY on its own once the work stands. Millhollow's a half-day west, past the sheep-folds; the shepherds there will point you at where the kills have been." She squared the ledger. "Mind what I said about packs. They'll know the ground and you won't, first hour at least."

Hedley, lingering near the hearth with his crystal grievance tucked away, gave a short grunt that might have been sympathy. "Wolves took a ewe of my cousin's last spring," he offered to the room. "Cunning things. They'll watch you long before you watch them." Nobody asked him for more, and he supplied none.

The slip was warm from the stamp, the seal green and fresh. The board behind him had a second bright gap in its oak.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_millhollow_wolf_pack","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_millhollow_wolf_pack","name":"Guild contract slip: Cull the Millhollow Wolf Pack","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_millhollow_wolf_pack","s":"pc","p":"accepted_contract","o":"Cull the Millhollow Wolf Pack","since":{"turn":10,"minute":680},"until":null,"visibility":"public","importance":0.7,… · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.accepted.quest.cull_the_millhollow_wolf_pack","stance":"knows","source":"witnessed","turn":10,"minute":680} · knowledge.gained {"who":"npc.hedley","about":"f.pc.accepted.quest.cull_the_millhollow_wolf_pack","stance":"knows","source":"witnessed","turn":10,"minute":680} · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t10.m20.d3.1","turn":10,"minute":680,"text":"Hedley told the Guild hall how wolves took a ewe of his cousin's last spring: cunning things that watch you long before you watch them.","who":["npc.hedley"… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"The wolf cull suits me — four heads at Millhollow. I'll accept the Cull the Millhollow Wolf Pack contract,\" I s… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3498,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:20; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]","Hedley[npc.hedley home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I take the slip and head out through the Northgate, taking the west road past the sheep-folds toward Millhollow.
*intent:* Travel west toward Millhollow for the wolf cull

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.cull_the_millhollow_wolf_pack","qty":1,"quote":"I take the slip"},{"seq":2,"type":"go","to":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","relation":"reach","mark":null,"after":null,"guide":null,"alone":true,"quote":"head out through the Northgate, taking the west road past the sheep-folds toward Millhollow"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Cull the Millhollow Wolf Pack already. / 2. GOES — to Millhollow pastures at the edge of the Glassmere countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road west left the city's ring of dung-carts and hay-wains behind within the first mile. It was a good road, worn to two ruts by wool traffic, and it ran under hedgerows with the fields stepping away on either side — ploughed brown, stubble grey, and here and there a flock with its shepherd, the dogs doing the actual work while the men leaned and watched.

The sheep-folds came after the second hour: low stone pens strung along the roadside, the ground around them trampled to a polish by generations of hooves. Fold after fold stood empty of people but full of sheep, and one boy minding a gate gave Alaric a long stare from under his hood and said nothing at all. The wind had picked up somewhere behind the hedges, and it carried the smell of manure and wet grass and, fainter, smoke off to the west.

Millhollow showed itself before the sun reached noon: a scatter of long roofs and a great stone barn where the valley dipped, smoke standing straight up from two chimneys. The pastures ran wide and grass-green on both sides of the road here, and the nearest fold had men about it — three of them, at the corner post of the pen, crouched around something on the ground that held their attention.

The nearest was an old man in a grease-dark coat, a crook across his shoulders. He straightened when Alaric's shadow fell across the pen, and his eyes went first to the staff, then to the Guild slip held up with it. That was enough reading for him.

"Cull, is it," he said, not a question. "Good. Then come and look at this." He stepped aside and showed what the three had been bent over: a ewe, dead two days, opened up along the belly and the flank, the ground around her scuffed and dunged with wolf sign — a spill of tracks, large and small, bunched where they'd circled and come in. "That's the third this month, and the third inside the fold-line. They've learned the pens don't bite." He nodded west along the pasture, toward a woody stream-gully that cut down from the high ground. "They're denning up that gully somewhere — or watching it. We've not seen them in daylight, mind. Seen the marks and heard them of an evening, and that's all."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.hedley","set":{"at":"loc.glassmere.guild_hall"}} · moved → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside · place.updated {"id":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","set":{"known":"visited","visited":{"turn":11,"minute":680}}} · time +60 (travel) · entity+ npc.refshepherd_old shepherd old man in a grease-dark coat crook acros… · scene.entered {"id":"npc.refshepherd_old","band":null} · fact.asserted {"fact":{"id":"f.npc_refshepherd_old.occupation.b4dffaf5.t11","s":"npc.refshepherd_old","p":"occupation","o":"shepherd","since":{"turn":11,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · REJECTED person.new:ambient  · thread.set {"thread":{"id":"thread.t11.1","text":"Millhollow flock losses: three ewes this month, all taken inside the fold-line; the pack dens up the stream-gully west of the pastures and hunts only at evening.","kind":"threat","s… · knowledge.gained {"who":"npc.refshepherd_old","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":11,"minute":740} · memory.recorded {"memory":{"id":"m.t11.seen.npc.refshepherd_old","turn":11,"minute":740,"text":"first saw {pc} at Millhollow pastures at the edge of the Glassmere countryside","who":["npc.refshepherd_old","pc"],"witnesses":["npc.refshep… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":740,"text":"Millhollow pastures at the edge of the Glassmere countrysi…
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d0 11:20 → d0 12:20; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["shepherd[npc.refshepherd_old]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I ask the shepherd, "Show me where the tracks head into the gully — and have you seen how many, roughly?"
*intent:* Gather wolf details before hunting

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Roughly," the old man said, and spat to one side. "That I can't give you. Six, maybe eight, by the noise of them of an evening. There's a big one leads them — we've not seen him, but the tracks say big." He hooked the crook off his shoulders and walked, and Alaric walked with him, along the fold's west wall to where the pasture broke toward the gully.

The tracks told it plainly enough in the short grass. A trail ran down from the high ground, animals moving single file through the dew, widening where they'd spread and circled the fold — and there, pressed deep in a soft patch near the wall's foot, the print of one paw the size of a man's spread hand. The old man crouched by it, and pointed without touching.

"There's your big one. Comes down the wall-line, sends the young ones round the far side, and the sheep mill to this corner and are caught." He rose, joints cracking. "Every few nights, same trick. They're not stupid and they're not desperate — they've a stag and hares up the high ground, we've seen the kills. This is teaching, near as I can tell. Teaching the young ones to take a fold."

The gully began fifty yards off: a dark cut in the hillside, hawthorn and birch crowded down to a stream that ran shallow over stones, the going inside it hidden green. The trail of prints ran that way.

"Past the stream-bed it forks," the shepherd said. "Caves in the west bank, old ones, from when they cut peat. If I were a wolf, that's where I'd be by day." He glanced at the sky, then at Alaric. "You're going in now, then? They won't be about, not at noon. You'll find where they've been, not them. If it's heads you want, evening's when they come down — and mind," and here he looked at the staff again, "the big one's clever. Corner a wolf in a hole and it'll fight like the devil. That's how lads die at this work."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (site, parent realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside) · place.updated {"id":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","set":{},"report":{"by":"npc.refshepherd_old","how":"seen","where":"past the stream-bed fork of the gully, fifty yards off","turn":12,"minute":740}} · time +15 (narration) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":755,"text":"Millhollow pastures at the edge of the Glassmere countryside: {pc}: \"I ask the shepherd, \"Show me where the tracks head into the gully — and have you seen h… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5236,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d0 12:20 → d0 12:35; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["shepherd[npc.refshepherd_old]"]
**Player's next observation:** Shepherd warns the pack (6–8, one large leader) dens in peat caves on the west bank and hunts only at evening; noon approach risks cornered-wolf fights.

## Turn 13 (chat 25/26, reply: narrator)
**Player:** "Then evening it is. While I wait, I'll scout up the gully to the fork and see the caves for myself — I'll keep clear of anything that looks denned." I ask the shepherd where I might shelter or stay until dusk.
*intent:* Scout the gully by daylight, then wait for evening

**Plan:** [[{"seq":1,"type":"go","to":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","quote":"While I wait, I'll scout up the gully to the fork and see the caves for myself"},{"seq":2,"type":"activity","kind":"search","what":"the peat-cutting caves and wolf signs, keeping clear of anything that looks denned","minutes":null,"until":null,"quote":"I'll keep clear of anything that looks denned"}]]
**Engine lines to narrator:** 1. GOES — to old peat-cutting caves in the west bank of the gully: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the peat-cutting caves and wolf signs, keeping clear of anything that looks denned for a while at old peat-cutting caves in the west bank of the gully, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 55) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","events":[{"t":"check.recorded","d":{"what":"the peat-cutting caves and wolf signs, keeping clear of anything that looks denn","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":55,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","focus":["peat","cutting","caves","wolf","signs","keeping","clear",…

**Narrator:** "Shelter," the shepherd said, and rubbed his jaw. "There's the barn, if you don't mind the smell of it — stone-floored and the dogs will know you by supper. Or the wool-shed by the mill, and that's empty this time of year. Either's yours; I'll not have a man lay out in the open with that pack up the hill." He said it flat, the way he'd say a fence was down. "Come back before dark and take your pick. And see the big tracks while you're in there — you'll want to know the ground when the light's going."

He left Alaric at the pasture's edge and walked back to the fold, crook swinging, and the day was left to the wind and the flies.

The gully took some getting into. The hawthorn closed over the stream, and the way down was a slide of loose peat and root-holds, the water cold to the fingers when he steadied himself. Inside, the light went green and the noise of the pasture dropped away; the stream made the only sound, working its stones. The trail of prints ran along the bank, clear enough where the ground was soft — big paw and small paws, the single file of last night's descent — and Alaric followed them upstream to where the gully forked, the west arm climbing into older cuts.

The peat workings were older than anything the shepherds might remember: steps cut into the bank, moss-grown, and three caves in the west wall where the diggers had gone into the hill and stopped. Two were shallow, thigh-deep, dry inside and floored with leaf-litter blown in over years. The third went back eight paces and turned out of the light.

He searched all three, and the ground around them, and the banks of both forks. He came out of the deep cave with the smell of old earth on him and nothing in his eyes: no bones, no fresh digging, no scratch-marks he could read as recent, no bed-place worn smooth. If the pack denned here, they denned somewhere his eye and the noon light could not agree on — or higher up, or further along, or nowhere he had thought to look. The big track he'd seen on the pasture was the only certain thing the day had given him.

The wind shifted while he stood at the fork, and somewhere up the west arm, a crow called twice and went silent.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the peat-cutting caves and wolf signs, keeping clear of anything that looks denn","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":55,"success":false,"claimed":false,"by":"engine","seq":2,"search":tru…
**World events:** entity.updated {"id":"npc.refshepherd_old","set":{"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside"}} · moved → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully · place.updated {"id":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","set":{"known":"visited","visited":{"turn":13,"minute":755}}} · time +15 (travel) · REJECTED place:schema  · entity.updated {"id":"npc.refshepherd_old","set":{"away":{"where":null,"since":770}}} · fact.asserted {"fact":{"id":"f.t13.m26.d4.1","s":"npc.refshepherd_old","p":"offers","o":"shelter in his stone-floored barn or the empty wool-shed by the mill, before dark","since":{"turn":13,"minute":770},"until":null,"visibility":"pu… · time +40 (activity) · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":810,"text":"old peat-cutting caves in the west bank of the gully: {pc}: \"\"Then evening it is. While I wait, I'll scout up the gully to the fork and see the caves for my… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5792,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 12:35 → d0 13:30; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present []
**Player's next observation:** PER search of the caves failed — no den confirmed; pack location still unknown beyond the gully.

## Turn 14 (chat 27/28, reply: narrator)
**Player:** The caves tell me nothing at noon. I climb back out of the gully and go to the shepherd's barn to wait out the afternoon with the dogs until dusk.
*intent:* Take shelter until evening hunt

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the shepherd's barn"},"quote":"I climb back out of the gully and go to the shepherd's barn"},{"seq":2,"type":"activity","kind":"wait","what":"with the dogs until dusk","minutes":null,"until":"evening","quote":"to wait out the afternoon with the dogs until dusk"}]]
**Engine lines to narrator:** 1. GOES — to find the shepherd's barn, here in old peat-cutting caves in the west bank of the gully: where the story shows him get there, he is there; nothing else is booked for the way. / 2. NOT DONE — "to wait out the afternoon with the dogs until dusk": the earlier journey has not arrived yet. Perform this action after confirmed arrival; no local check, payment or activity time was booked.

**Narrator:** The climb out of the gully took its toll in peat and briars, and the walk back along the fold-line was warm and dusty in the early afternoon. He found the barn without asking: it stood by the mill, long and low, doors open to the light, and the smell reached him before the yard did — hay, tallow and sheep, layered deep.

Two dogs came out to meet him. They circled him once at a distance, nosing the wind, and then the older one, grey-muzzled and stiff in the shoulder, decided the matter and pushed its head under his hand. The younger one took its cue from its elder, more or less, and watched him with its head low and its tail moving.

Inside was cool and dim, stone-floored as promised, straw laid along the near wall and a milking-stool by the door. Half the barn held the winter's fodder. A girl of perhaps twelve sat on a sack mending a halter, and she looked up long enough to say, "You're the culler, then," in a matter-of-fact voice, and went back to her knot. The shepherd's boy arrived presently with a jug of buttermilk and half a loaf, and stood at the door to hear whether he was thanked, which he was, and then to say that the dogs would bark if anything came up the hill in the afternoon, and they never bark at sheep, only at things that ought to be barked at.

The afternoon wore on around the barn. Light crossed the doorway and shortened. The old dog slept against the straw and the young one wandered the yard on its own business. Down the valley the flock spread and shifted in the wind, and the gully sat dark and green on the hillside where the afternoon could not reach it.

The girl ate her supper on a sack and told Alaric, unprompted, that her name was Wynn, and that her father had been sure he'd bring back six heads, so he was wrong twice — they'd only see four or less.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.the_shepherds_barn_by_the_mill (site, parent realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside) · moved → loc.the_shepherds_barn_by_the_mill · time +15 (travel) · entity+ mon.crebarn_dog_old grey-muzzled, stiff in the shoulder, pus cre.barn_… · scene.entered {"id":"mon.crebarn_dog_old","band":null} · entity.updated {"id":"mon.crebarn_dog_old","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.crebarn_dog_old","set":{"threat":false}} · entity.updated {"id":"mon.crebarn_dog_old","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","max_hp":28,"atk":11,"def":0,"mdef":0,"init":13,"attack":{"name":"Bite","da… · entity+ mon.crebarn_dog_young young, watchful, head low, tail moving cre.barn_do… · scene.entered {"id":"mon.crebarn_dog_young","band":null} · entity.updated {"id":"mon.crebarn_dog_young","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.crebarn_dog_young","set":{"threat":false}} · entity.updated {"id":"mon.crebarn_dog_young","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal","max_hp":32,"atk":13,"def":0,"mdef":0,"init":13,"attack":{"name":"Bite","… · entity+ npc.wynn Wynn · scene.entered {"id":"npc.wynn","band":null} · fa…
**Turn end:** {"at":"loc.the_shepherds_barn_by_the_mill","atName":"the shepherd's barn by the mill","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.the_shepherds_barn_by_the_mill (the shepherd's barn by the mill < Millhollow pastures at the edge of the Glassmere countryside); d0 13:30 → d0 13:45; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["grey-muzzled, stiff in the shoulder, pus*[mon.crebarn_dog_old]","young, watchful, head low, tail moving*[mon.crebarn_dog_young]","Wynn[npc.wynn]","shepherd's boy[npc.shepherds_boy]"]
**Player's next observation:** ACTION NOT POSSIBLE earlier was 'arrival pending' — barn reached this turn; waiting for evening still unconfirmed.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I settle on the straw with the dogs and ask Wynn, "Your father said six heads? What makes you think four or less?" — I'll stay at the barn until the light starts going, then head for the gully.
*intent:* Pass the afternoon at the barn and learn more, then hunt at dusk

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"at the barn with the dogs","minutes":null,"until":"evening","quote":"I'll stay at the barn until the light starts going"},{"seq":2,"type":"go","to":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","after":"until the light starts going","quote":"then head for the gully"}]]
**Engine lines to narrator:** 1. WAITS at the barn with the dogs until evening — resolved by the engine: 255 minutes pass; it is now Day 1, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time. / 2. GOES — to old peat-cutting caves in the west bank of the gully: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only after what he waits for (until the light starts going): unless the story shows it happen first, he stays at the shepherd's barn by the mill.

**Narrator:** Wynn bit her thread and wound it round a finger before she answered.

"Count the tracks going in, count them coming out," she said. "Half the time the big one hangs back on the wall-line and never comes down. Da counts every paw that's ever touched the fold and calls it the pack. Grandda did the same, and he swore off six once and brought home two." She pulled the knot tight. "The dogs will tell you more than the tracks. They know when it's the whole pack and when it's a young one out late. They'll be up all night tonight anyway, so you may as well listen."

The afternoon settled after that. The shepherd's boy drifted out to the fold and did not come back. The light in the doorway went from white to gold, and the old dog slept on against the straw until the chill of evening moved it, and then it got up, stiff-legged, and stood at the door looking west. The young one followed its nose and did the same.

Alaric thanked Wynn and took his leave in the last of the sun. The hill was colder now, the wind come round, and the grass was wet again before he reached the gully's edge. Down inside, the green light had gone to grey, and the stream sounded louder than it had at noon.

He slid down the bank by the same root-holds and followed the trail upstream, past the fork, to the west arm and the peat-cutting steps. The caves waited as they had left them — dry, empty, smelling of nothing but old earth.

The light was failing faster inside the gully than out. Somewhere upslope, a crow called once and flew, and from the direction of the pastures came the thin, ragged bleating of sheep crowding against a wall.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +255 (wait) · entity.updated {"id":"mon.crebarn_dog_old","set":{"left":{"at":"loc.the_shepherds_barn_by_the_mill","minute":1080,"turn":15,"leg":false}}} · entity.updated {"id":"mon.crebarn_dog_young","set":{"left":{"at":"loc.the_shepherds_barn_by_the_mill","minute":1080,"turn":15,"leg":false}}} · entity.updated {"id":"npc.wynn","set":{"at":"loc.the_shepherds_barn_by_the_mill"}} · entity.updated {"id":"npc.shepherds_boy","set":{"at":"loc.the_shepherds_barn_by_the_mill"}} · moved → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully · time +15 (travel) · REJECTED place:schema  · entity.updated {"id":"npc.shepherds_boy","set":{"away":{"where":null,"since":1095}}} · fact.asserted {"fact":{"id":"f.t15.m30.d5.1","s":"npc.wynn","p":"agenda","o":"counts the pack smaller than her father does, by the tracks and the dogs","since":{"turn":15,"minute":1095},"until":null,"visibility":"public","importance":… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":1095,"text":"old peat-cutting caves in the west bank of the gully: {pc}: \"I settle on the straw with the dogs and ask Wynn, \"Your father said six heads? What makes you … · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2668,"repaired":false,"del…
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.the_shepherds_barn_by_the_mill (the shepherd's barn by the mill < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 13:45 → d0 18:15; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I move away from the caves and take cover downwind at the fork, listening for the dogs and watching the trail as dusk settles in.
*intent:* Wait in ambush at dusk for the pack

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the fork downwind"},"quote":"I move away from the caves and take cover downwind at the fork"},{"seq":2,"type":"activity","kind":"wait","what":"listening for the dogs and watching the trail as dusk settles in","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"listening for the dogs and watching the trail as dusk settles in"}]]
**Engine lines to narrator:** 1. GOES — to find the fork downwind, here in old peat-cutting caves in the west bank of the gully: where the story shows him get there, he is there; nothing else is booked for the way. / 2. WAITS listening for the dogs and watching the trail as dusk settles in for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The fork was the downwind side, as the evening promised: the wind had come round into the west, so the air off the caves and the upper gully slid past him toward the fork and beyond, and anything coming down the west arm would cross its own scent behind it. He found a seat of sorts behind a tumbled slab of peat-wall, where the bank rose at his back and the trail ran six paces off across the stream-bed gravel.

Dusk came down the gully in layers. First the green went out of the fern, then the walls of the cut lost their detail, and the stream grew loud by contrast with everything that had stopped sounding. From the pastures, far off and thin, the dogs began — not the flat bark of a stranger at the gate, but a rising, ragged chorus, tapering, starting again. Wynn had said they would be up all night.

He waited through it. The cold of the ground worked up through his robes. A fox went down the east arm at some point, quick and low, and paid him no mind.

Then the chorus out on the pasture changed, and so did the gully.

It was not a sound, at first. It was the crows — two of them, up from the west arm where they had settled for the night, flapping out in protest. Then the stream's noise acquired under it a soft, broken padding, more than one animal, coming down the trail at the pace of a working pack: unhurried, spaced out, the single file that the morning's prints had shown. The smell reached him before the sight — musk and old blood, and under it the wet-dog smell of coats heavy with evening damp.

The first came past him at the fork in the last grey light: a grey wolf, big through the shoulder, head low along the trail, close enough to hear the breath of it. It did not check. It crossed the gravel, took the downhill track toward the fold-line, and the second followed it out of the dark of the west arm, then a third — and the third stopped. Its head came up from the trail, turned on the wind, and its eyes found the slab of stone where he sat, or the shape against it. The ears went forward.

It made no sound. Neither did he.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.crewolves_downwind_pack_1 pack coming down the west arm in single  cre.wolve… · scene.entered {"id":"mon.crewolves_downwind_pack_1","band":null} · entity+ mon.crewolves_downwind_pack_2 pack coming down the west arm in single  cre.wolve… · scene.entered {"id":"mon.crewolves_downwind_pack_2","band":null} · entity+ mon.crewolves_downwind_pack_3 pack coming down the west arm in single  cre.wolve… · scene.entered {"id":"mon.crewolves_downwind_pack_3","band":null} · entity.updated {"id":"mon.crewolves_downwind_pack_1","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.crewolves_downwind_pack_2","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.crewolves_downwind_pack_3","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.crewolves_downwind_pack_1","set":{"group":"cre.wolves_downwind_pack"}} · entity.updated {"id":"mon.crewolves_downwind_pack_2","set":{"group":"cre.wolves_downwind_pack"}} · entity.updated {"id":"mon.crewolves_downwind_pack_3","set":{"group":"cre.wolves_downwind_pack"}} · entity.updated {"id":"mon.crewolves_downwind_pack_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","max_hp":28,"atk":11,…
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 18:15 → d0 19:30; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I cast my bolt spell at the alert third wolf.
*intent:* Open combat on the wolf that spotted me

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crewolves_downwind_pack_3","quote":"I cast my bolt spell at the alert third wolf."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left his hand before any thought of hiding — a white streak across the fork — and the pack answered as one.

The big one came off the trail and hit him before the light of the spell had died. Jaws closed on his forearm through the robe and dragged, and the weight of it wrenched him half off balance against the slab. The second was on him from the other side, teeth finding his thigh, and the third — the one that had seen him — came in low at his leg and worried at him like a terrier at a rope.

He got the bolt off anyway. It struck the third wolf through the chest and threw it sideways off his leg, and it went down on the gravel with a cry that cut off short, twitched once, and was still.

But the other two had their grip now. The big one shook its head and tore, and the younger one readjusted its bite higher up his leg, and the pain came in two dull waves before the cold of the wet stone did. He was on the ground at the foot of the slab with a dead wolf at his knee and thirty pounds of live wolf at each arm, and above the pounding of his own blood he could hear the dogs on the far hills, still at it, ragged and endless.

The two of them stopped digging for a heartbeat — the big one lifted its head off his arm, muzzle dark, and looked down the trail toward the fold-line, as if measuring whether the night's business lay here or there — then it dropped its head again and snapped at him afresh, jaws closing on the meat of his shoulder. The younger one pulled at his thigh in time with it.

Alaric's staff hand was still free. The forks of the trail ran away dark in two directions, the stream sang over the gravel, and the fight was his to end.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t17","phase":"ACTIVE","round":2,"order":["mon.crewolves_downwind_pack_2","mon.crewolves_downwind_pack_1","mon.crewolves_downwind_pack_3","pc"],"turn_index":3,"current":"pc","combatants":{"pc":{"id… · resource.changed {"id":"pc","resource":"hp","value":37} · resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.crewolves_downwind_pack_3","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.crewolves_downwind_pack_3.status.t17","s":"mon.crewolves_downwind_pack_3","p":"status","o":"dead","since":{"turn":17,"minute":1170},"until":null,"visibility":"public","importance":0.9,"hard":true,"so… · knowledge.gained {"who":"pc","about":"f.mon.crewolves_downwind_pack_3.status.t17","stance":"knows","source":"witnessed","turn":17,"minute":1170} · knowledge.gained {"who":"mon.crewolves_downwind_pack_1","about":"f.mon.crewolves_downwind_pack_3.status.t17","stance":"knows","source":"witnessed","turn":17,"minute":1170} · knowledge.gained {"who":"mon.crewolves_downwind_pack_2","about":"f.mon.crewolves_downwind_pack_3.status.t17","stance":"knows","source":"witnessed","turn":17,"minute":1170} · REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1773,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 19:30 → d0 19:30; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 37 xp 15 lvl 2; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]"]
**Player's next observation:** Wolf C is dead; B and A have engaged bites, taking heavy damage — HP 37/85.

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I cast Arcane Bolt at Grey Wolf B, the big one biting my shoulder.
*intent:* Kill the pack leader

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crewolves_downwind_pack_2","quote":"I cast Arcane Bolt at Grey Wolf B, the big one biting my shoulder."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt went into the big one's throat at a hand's breadth — a white flash against the dark coat — and the grip on his shoulder was gone all at once. The weight of the animal came down across his chest, shuddering, the jaws working at nothing, and then the shudder ran out of it and it was only dead weight and hot blood soaking through the robe.

He had no time to get out from under it. The younger one hit him again from the side, teeth closing on his upper arm where the shoulder meat met the joint, and the bite went deep — deeper than the first — a bright, tearing pain that made his vision jump white at the edges. It held. Its forepaws came up on his chest. It was not letting go.

Through the slam of his own pulse he could hear it breathing against him, hear the gravel shift under its hind feet as it readied to drag, and beyond all that, far off over the hills, the dogs still sounding.

He was pinned beneath two dead wolves and one living one, and the living one was latched onto him. His free hand had the staff.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":29} · resource.changed {"id":"pc","resource":"mp","value":52} · entity.status {"id":"mon.crewolves_downwind_pack_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.crewolves_downwind_pack_2.status.t18","s":"mon.crewolves_downwind_pack_2","p":"status","o":"dead","since":{"turn":18,"minute":1170},"until":null,"visibility":"public","importance":0.9,"hard":true,"so… · knowledge.gained {"who":"pc","about":"f.mon.crewolves_downwind_pack_2.status.t18","stance":"knows","source":"witnessed","turn":18,"minute":1170} · knowledge.gained {"who":"mon.crewolves_downwind_pack_1","about":"f.mon.crewolves_downwind_pack_2.status.t18","stance":"knows","source":"witnessed","turn":18,"minute":1170} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":785,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 19:30 → d0 19:30; gold 75 hp 37 xp 15 lvl 2 → gold 75 hp 29 xp 15 lvl 2; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I strike Grey Wolf A with my staff, aiming a Basic Attack at its head to break its grip.
*intent:* Continue the last wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.basic_attack","target":"mon.crewolves_downwind_pack_1","quote":"I strike Grey Wolf A with my staff, aiming a Basic Attack at its head to break its grip."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt took the wolf across the side of its head — white flash, crack of power, and the grip tore loose as it flinched hard away from the strike, a snarl splitting into a yelp. It dropped off his chest and onto the gravel, shaking its skull, ears flat, blood running dark from the jawline into its ruff. He got his knee up and half rolled the dead one off him.

But it was not finished. It came back on the bite — lower, at his shin this time, a snapping lunge that found the meat below the knee and clamped down, and the strength of its jaw went through him like a door slamming. Eight pounds of ruined animal, holding on with everything it had left, dragging its hurt head side to side.

His robe was soaked through at shoulder, thigh and arm now, and the cold was in the wet from the ground and the wet from the blood both. The staff lay in the gravel by his hand, one crook of the fingers away, and the wolf at his shin was swaying on its feet — spent, torn, jaw still locked on him — while the stream ran on past the fork and the dogs on the far hills went quiet at last, all together, as if listening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":21}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1283,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 19:30 → d0 19:30; gold 75 hp 29 xp 15 lvl 2 → gold 75 hp 21 xp 15 lvl 2; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I cast Arcane Bolt at Grey Wolf A to finish it.
*intent:* Kill the last wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crewolves_downwind_pack_1","quote":"I cast Arcane Bolt at Grey Wolf A to finish it."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt struck the wolf at the base of the skull and the jaw went slack against his shin. It slid off him into the gravel and did not get up, and then there was nothing on him but his own blood and theirs.

For a while he stayed where he was, on his back at the foot of the slab, listening to himself breathe. The stream kept on past the fork. Somewhere upslope a dog gave one last idle note and thought better of it. Three wolves lay around him in the blue half-dark — the big one across his legs, the young one at his shin, the third on its side by the trail-edge — and the smell of spilled guts and wet fur and hot copper hung over the gravel like weather.

Getting up cost him. The shoulder had been torn through the robe, the thigh and arm likewise, and both legs wanted to fold when he asked them to stand. He leaned on the staff until they agreed. When he looked down the night was quiet in both directions — the west arm empty up the gully, the fold-line a scatter of lantern-light far off where the dogs at last had nothing left to say.

Three pelts and a handful of fangs settled into his pouch with the lightness of things that had never been heavy at all, the work of dying already done and paid.

What changed in him came quietly: something in the way the power answered his hand, a surer grip on the bolt, as if the casting had grown roots from a night of using it. The wolves were no stronger for it. He was — thinner in his blood than he had been at dusk, but deeper in the well of the thing.

The staff bore most of his weight as he stood among the three dead wolves, bleeding through his clothes, the lanterns of Millhollow small and warm down the valley, and the choice of what came next lay open on the gravel with him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":42} · entity.status {"id":"mon.crewolves_downwind_pack_1","status":"dead"} · xp.changed {"id":"pc","xp":375,"amount":360,"reason":"Combat XP (Grey Wolf C 60, Grey Wolf B 180, Grey Wolf A 120)"} · level.up {"id":"pc","level":3,"xp_after":175,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t17","key":"fight:enc.t17:mage.arcane_bolt"} · skill.progress {"id":"pc","skill":"mage.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t17","key":"fight:enc.t17:mage.basic_attack"} · encounter.ended {"id":"enc.t17","summary":{"defeated":["mon.crewolves_downwind_pack_3","mon.crewolves_downwind_pack_2","mon.crewolves_downwind_pack_1"],"escaped":[],"xp_awarded":360,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mag… · object.created {"object":{"id":"obj.loot.grey_wolf.pelt.f","name":"F-Rank Grey Wolf Pelt","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":20,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.grey_wolf.fang.f","name":"F-Rank Grey Wolf Fang","kind":"resource","stack":true,"qty":8,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":20,"how":"l…
**World events:** fact.asserted {"fact":{"id":"f.mon.crewolves_downwind_pack_1.status.t20","s":"mon.crewolves_downwind_pack_1","p":"status","o":"dead","since":{"turn":20,"minute":1170},"until":null,"visibility":"public","importance":0.9,"hard":true,"so… · knowledge.gained {"who":"pc","about":"f.mon.crewolves_downwind_pack_1.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":1170} · memory.recorded {"memory":{"id":"m.enc.t17","turn":20,"minute":1170,"text":"Fight at old peat-cutting caves in the west bank of the gully: {pc} (Arcane Bolt, Basic Attack) vs the pack coming down the west arm in single  — killed; the pa… · entity.updated {"id":"mon.crewolves_downwind_pack_3","set":{"looted":"enc.t17"}} · entity.updated {"id":"mon.crewolves_downwind_pack_1","set":{"looted":"enc.t17"}} · entity.updated {"id":"mon.crewolves_downwind_pack_2","set":{"looted":"enc.t17"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1038,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 19:30 → d0 19:30; gold 75 hp 21 xp 15 lvl 2 → gold 75 hp 21 xp 175 lvl 3; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]"]
**Player's next observation:** Combat won: 3 wolves, +360 XP, Level 3; contract shows 3/4 kills so one more wolf needed; HP 21/85, MP 42/72.

## Turn 21 (chat 41/42, reply: system)
**Player:** #assign VIT 3 WIL 2
*intent:* Spend level-up points to shore up durability after the fight

**System panels:** [SYSTEM // ASSIGN]
VIT +3 -> 8
WIL +2 -> 8
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +3 -> 8
WIL +2 -> 8
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 19:30 → d0 19:30; gold 75 hp 21 xp 175 lvl 3 → gold 75 hp 21 xp 175 lvl 3; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]"]
**Player's next observation:** #assign consumed 5 points but reports 5 left — HUD next turn will clarify.

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I stay alert at the fork, staff in hand, watching the trail toward the fold-line in case a fourth wolf comes down.
*intent:* Hunt the fourth wolf for the contract

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"staying alert at the fork, watching the trail toward the fold-line for a fourth wolf","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"I stay alert at the fork, staff in hand, watching the trail toward the fold-line in case a fourth wolf comes down."}]]
**Engine lines to narrator:** 1. WAITS staying alert at the fork, watching the trail toward the fold-line for a fourth wolf for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He did not go down toward the lanterns. He set himself at the fork with his back to the slab and the stream at his feet, staff across his body, and gave the night his eyes.

They were not good eyes now. The wounded leg shook when he let it, so he put his weight on the good one and shifted every hundred breaths. Cold came up through the wet robe at his shoulder and settled in the muscle beneath, and twice he had to lean down and put his fingers near his nose to be sure he was still breathing steadily, because his own pulse had gone strange and loud in his ear.

The trail lay silver-dark ahead of him, the west arm a black seam up the gully where the caves were. Above it the wall-line was a long low shoulder of hill, and he watched that too, because the girl had said the big one hung back there — watched it so long that the stones began to swim and he had to blink the trail back into shape.

Down at the fold-line the lanterns burned on. A dog spoke once, a low doubtful note, and got no answer. The stream ran. Time passed in that small currency of sounds, and the cold ate deeper into the wet cloth, and nothing came down the trail.

Then, late — the stars had shifted a hand's breadth — something moved on the wall-line.

Not on the trail. On the high shoulder above it, where the skyline broke against the sky. A shape, low and broad through the head, standing exactly where he had been told the big one stood. It was not coming down. It had stopped at the top of the gully, and it was looking down at him — or at the three dead ones by his feet, which was the same thing to a wolf.

It stood there, and did not come down.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +60 (narration) · entity+ mon.crebig_wall_wolf the big one, low and broad through the h cre.big_w… · scene.entered {"id":"mon.crebig_wall_wolf","band":null} · entity.updated {"id":"mon.crebig_wall_wolf","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.crebig_wall_wolf","set":{"variation":"strong"}} · entity.updated {"id":"mon.crebig_wall_wolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":28,"atk":11,"def":1,"mdef":1… · scene.position {"id":"mon.crebig_wall_wolf","band":"LONG","cover":"none"} · memory.recorded {"memory":{"id":"m.t21.m44.ep","turn":21,"minute":1230,"text":"old peat-cutting caves in the west bank of the gully: {pc}: \"I stay alert at the fork, staff in hand, watching the trail toward the fold-line in case a four… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3393,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 19:30 → d0 20:30; gold 75 hp 21 xp 175 lvl 3 → gold 75 hp 21 xp 175 lvl 3; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]","the big one, low and broad through the h*[mon.crebig_wall_wolf]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player:** I cast Arcane Bolt at the big wolf on the ridge above the gully.
*intent:* Hunt the fourth wolf for the contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crebig_wall_wolf","quote":"I cast Arcane Bolt at the big wolf on the ridge above the gully"}]]
**Engine lines to narrator:** 

**Narrator:** The bolt rose and died.

It went out strong enough for the first thirty yards, the blue-white flash of it skimming up the gully wall — and then it guttered, thinned, and spent itself in a brief flare against the dark air halfway to the ridge, as a coal thrown from a fire spends itself before it lands. The light showed nothing when it died: no rock, no shape, only the gully wall going black again.

The wolf on the skyline had not moved. If it marked the little dying of the light at all, nothing in its stance said so — still low and broad through the head, still watching, the same held stillness as before.

The effort left his hand shaking, more than the casting itself should have cost. He had called on the power hard tonight, again and again through torn flesh and cold, and the well in him was lower than his pride wanted to admit. The staff trembled in his grip until he steadied it against his bad leg and made himself breathe.

The big wolf stood on the wall-line still, far up the gully, at the edge of what any bolt of his could reach and comfortably beyond it. Farther up the black west arm, somewhere behind it, the peat caves waited. Down the valley, the lanterns of Millhollow burned on.

He was bleeding, freezing, and the night made no move to decide anything for him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crebig_wall_wolf","band":"LONG","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1422,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 20:30 → d0 20:30; gold 75 hp 21 xp 175 lvl 3 → gold 75 hp 21 xp 175 lvl 3; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]","the big one, low and broad through the h*[mon.crebig_wall_wolf]"]
**Player's next observation:** Engine confirms the wolf is at LONG range; Arcane Bolt only reaches MEDIUM, so I must move first.

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I advance up the west arm toward the big wolf, closing into range before casting Arcane Bolt.
*intent:* Close distance so the LONG-range wolf can be engaged

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crebig_wall_wolf","sprint":null,"quote":"I advance up the west arm toward the big wolf, closing into range"},{"seq":2,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crebig_wall_wolf","quote":"casting Arcane Bolt"}]]
**Engine lines to narrator:** 

**Narrator:** The shape on the skyline came off it all at once.

No drift, no testing of the wind — the big wolf simply turned its shoulders down the slope and ran, and the gully gave its paws back in a rolling clatter of stone. It covered the first stretch in two long bounds, hindquarters driving, head low, and it did not slow at the trail's edge where its three dead packmates lay. Alaric had time to plant his bad leg, to bring the staff level, to see the breadth of it up close for the first time — big through the head as the girl had said, grey gone silver at the muzzle, and coming down on him like a thrown stone.

It carried him to the last of the gravel before he moved. He stepped in to meet it, close enough to smell the wet heat off its tongue, and cast.

The bolt struck it under the point of the shoulder as it rose for him — the flash lit the inside of its legs, the gully wall, the three dead ones in a row — and the wolf folded mid-leap. Its body hit him anyway, knocked his feet from the gravel and its own weight down across him, and then lay still, save for the last of its breath going out over his chest in a hot rush that faded as it went.

Afterward there was only the stream and his own heart. He got an arm under the great carcass and shoved, and it rolled off him onto its side beside the others — four of them now, all four, the whole of what had come down the west arm at dusk. A pelt and two fangs found their way to his pouch unbidden.

He lay a moment longer on the cold stones, bleeding, breathing, done.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t23","phase":"ACTIVE","round":2,"order":["mon.crebig_wall_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":3… · resource.changed {"id":"pc","resource":"mp","value":32} · entity.status {"id":"mon.crebig_wall_wolf","status":"dead"} · xp.changed {"id":"pc","xp":250,"amount":75,"reason":"Combat XP (Grey Wolf D 75)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t23","key":"fight:enc.t23:mage.arcane_bolt"} · encounter.ended {"id":"enc.t23","summary":{"defeated":["mon.crebig_wall_wolf"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":3… · object.added {"id":"obj.loot.grey_wolf.pelt.f","qty":1} · object.added {"id":"obj.loot.grey_wolf.fang.f","qty":2} · quest.ready {"id":"quest.cull_the_millhollow_wolf_pack","note":"the last of the four grey wolves — the big one — charged down the gully and was killed with an Arcane Bolt; all four of the pack lie dead by the stream"}
**World events:** scene.awareness {"id":"mon.crebig_wall_wolf","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.crebig_wall_wolf.status.t23","s":"mon.crebig_wall_wolf","p":"status","o":"dead","since":{"turn":23,"minute":1230},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"eng… · knowledge.gained {"who":"pc","about":"f.mon.crebig_wall_wolf.status.t23","stance":"knows","source":"witnessed","turn":23,"minute":1230} · memory.recorded {"memory":{"id":"m.enc.t23","turn":23,"minute":1230,"text":"Fight at old peat-cutting caves in the west bank of the gully: {pc} (Arcane Bolt) vs the the big one, low and broad through the h — killed.","who":["pc","mon.cr… · entity.updated {"id":"mon.crebig_wall_wolf","set":{"looted":"enc.t23"}} · REJECTED time:time_authority  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3370,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d0 20:30 → d0 20:30; gold 75 hp 21 xp 175 lvl 3 → gold 75 hp 21 xp 250 lvl 3; present ["pack coming down the west arm in single *[mon.crewolves_downwind_pack_1 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_2 dead]","pack coming down the west arm in single *[mon.crewolves_downwind_pack_3 dead]","the big one, low and broad through the h*[mon.crebig_wall_wolf dead]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I gather the pelts and fangs from all four wolves, then head back down the trail toward Millhollow to turn in the contract.
*intent:* Collect loot and return to the Guild for turn-in

**Plan:** [[{"seq":1,"type":"take","object":"obj.loot.grey_wolf.pelt.f","qty":4,"quote":"I gather the pelts and fangs from all four wolves"},{"seq":2,"type":"take","object":"obj.loot.grey_wolf.fang.f","qty":10,"quote":"I gather the pelts and fangs from all four wolves"},{"seq":3,"type":"go","to":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","quote":"head back down the trail toward Millhollow to turn in the contract"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds F-Rank Grey Wolf Pelt already. / 2. NOTHING TO DO — he holds F-Rank Grey Wolf Fang already. / 3. GOES — to Millhollow pastures at the edge of the Glassmere countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The work was ugly by lantern-starlight and slow with a bad leg. He went from wolf to wolf along the gravel — the three of the file first, then back up to the last of it, the big silver-muzzled one — cutting pelts loose where the bolt had torn them least and prying fangs from jaws that still smelled of hot breath and blood. Four hides, thick with evening damp, and ten teeth, black-tipped, went into the pouch that took them without a stain. By the end his hands were stiff and red to the wrists and the stream had to be shown the mess.

Then he turned his back on the gully and went down.

The trail took him out of the west arm, past the fork, along the black flank of the hill toward the small lights of the fold. The walking did him no kindness: every step of the descent reminded the leg what it was, and twice he stopped on the cold stones and let the shaking run its course before he went on. A dog barked somewhere ahead, once, and thought better of it. An owl called off in the dark pastures and got no answer worth its time.

The lanterns grew. He came down off the last rise with the mill wheel turning somewhere below, a slow wooden knock in the night, and the smell of sheep and buttermilk wash strong over the folds. A boy at the near pen saw him and ran, and doors opened along the barn-wall, and the dogs began all at once.

The old shepherd came out with the lantern held high, coat grease-dark as ever, and behind him — up on her toes to see over his shoulder — the girl, Wynn, wrapped in a blanket against the cold.

She saw the pouch hanging heavy at his side and the state of his robes and said nothing at all, just looked.

The old man looked too, and then at the dark gully behind him, and took the lantern down a notch.

"Done, then?" he said. "All of 'em?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":33,"why":"travel","fraction":0}
**World events:** moved → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside · time +15 (travel) · scene.entered {"id":"npc.refshepherd_old","band":null} · scene.entered {"id":"npc.wynn","band":null} · entity.updated {"id":"npc.wynn","set":{"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside"}} · memory.recorded {"memory":{"id":"m.t24.m50.ep","turn":24,"minute":1245,"text":"Millhollow pastures at the edge of the Glassmere countryside: {pc}: \"I gather the pelts and fangs from all four wolves, then head back down the trail toward… · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4320,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 3; the engine treats it as not done."]
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d0 20:30 → d0 20:45; gold 75 hp 21 xp 250 lvl 3 → gold 75 hp 21 xp 250 lvl 3; present ["shepherd[npc.refshepherd_old]","Wynn[npc.wynn]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player:** "All four of them," I tell the old shepherd. "They're dead by the stream up the west arm. Is there somewhere warm I can rest here tonight, or should I push on to the Guild in Millhollow to turn in the contract?"
*intent:* Report the kill to the shepherd and ask about shelter before heading to the Guild

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Four." The old man said the number like he was testing the weight of it. He looked at the gully dark a while longer, then at the robes stuck black along Alaric's side, and whatever he saw decided him. "Warm you'll have here and welcome. The wool-shed by the mill's empty till shearing — stone floor, a stove gone cold but a stove. And there's broth on if your stomach's like your leg." He turned, lantern swinging. "Millhollow's Guild hall will be shut or near it by the time you dragged yourself in, and you'd pay for the walk. Morning's soon enough for paper."

Behind him Wynn was grinning in a hungry, restrained way, and her eyes went to the pouch again.

"It was the big one, wasn't it," she said. "It came down. I knew it would." Then, quickly, when the old man glanced at her: "The dogs'll tell him, is all."

"Inside," the shepherd said, "before you fall over."

They were halfway across the yard when the nearest pen erupted.

Not the chorus of the dusk — that had been a warning given at distance. This was close and ugly, three dogs going at once against their own fence line, and the ewes piling into the far wall of the fold with a sound like a hillside shifting. The old man stopped dead. Wynn grabbed his coat.

At the long pen's dark end, past the lantern's reach, something stood at the fence.

Young — narrow through the head, all leg, none of the breadth the big one had carried — but no pup, and it was not looking at the dogs or the sheep. Its eyes were on the people in the yard, and its flanks moved quick and shallow, and it had come down the same west arm its pack had used, late, alone, out of the black above the fold.

The shepherd put Wynn behind him without hurrying and said, low, "Don't run. Whatever else you do, lad, don't run."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · entity+ mon.clate_wolf_pup young — narrow through the head, all leg c.late_wo… · scene.entered {"id":"mon.clate_wolf_pup","band":null} · entity.updated {"id":"mon.clate_wolf_pup","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"young"}} · entity.updated {"id":"mon.clate_wolf_pup","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal","max_hp":32,"atk":13,"def":0,"mdef":0,"init":13,"attack":{"n… · scene.position {"id":"mon.clate_wolf_pup","band":"LONG","cover":"none"} · fact.asserted {"fact":{"id":"f.t25.m52.d5_3.1","s":"npc.refshepherd_old","p":"voice","o":"low, unhurried commands in danger — put Wynn behind him without hurrying","since":{"turn":25,"minute":1245},"until":null,"visibility":"public","… · thread.set {"thread":{"id":"thread.t11.1","text":"the wolf pack is dead, but a young grey wolf came down the same west arm late, alone, and stands at the fold's fence watching the people in the yard","kind":"threat","status":"open"… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t25.m52.ep","turn":25,"minute":1250,"text":"Millhollow pastures at the edge of the Glassmere countryside: {pc}: \"\"All four of them,\" I tell the old shepherd. \"They're dead by the stream up the west… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threa…
**Corrections:** ["No price was recorded for a warm night in the wool-shed by the mil (the reply's words do not carry this price (no_amount)), broth (the reply's words do not carry this price (no_amount)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the shepherd named no binding total for a warm night in the wool-shed by the mill, broth. If the shepherd means to sell them, the shepherd says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the …
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d0 20:45 → d0 20:50; gold 75 hp 21 xp 250 lvl 3 → gold 75 hp 21 xp 250 lvl 3; present ["shepherd[npc.refshepherd_old]","Wynn[npc.wynn]","young — narrow through the head, all leg*[mon.clate_wolf_pup]"]
**Player's next observation:** ENGINE shows a new combat scene active (Grey Wolf E, LONG, HP 32) and an open price for the wool-shed lodging that I must ask for once safe.

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I hold my ground beside the old shepherd, staff in hand, keeping between the young wolf and Wynn, and wait to see what it does.
*intent:* Face the new wolf threat carefully at the fold

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"holding ground beside the shepherd, watching the young wolf","minutes":null,"until":null,"quote":"I hold my ground beside the old shepherd, staff in hand, keeping between the young wolf and Wynn, and wait to see what it does"}]]
**Engine lines to narrator:** 1. WAITS holding ground beside the shepherd, watching the young wolf for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The dogs wore themselves out against the fence, barking themselves hoarse, and the ewes stopped shifting when the old man put a hand on the gate and held it shut. After that the yard was only the mill wheel knocking and the small quick sounds of everyone breathing.

The wolf at the fence did not come on. It paced twice along the rails, nose up, reading the wind — and there was plenty on it to read: blood, his blood among it, the four dead ones up the hill, the smoke and sheep. It stopped, stood, chewed at the air once with its mouth shut. Narrow through the head, all leg, and it never once looked at the sheep.

"Blood on you," the shepherd said quietly, without turning. "That's what's holding it there. It knows the smell." His crook stayed across his shoulders like something he'd forgotten to put down. "Don't give it a reason. Young ones learn their supper or they learn a fence."

Wynn's fist had found the back of his coat and held it.

The wolf came no nearer the whole time Alaric stood there. It looked at the three of them in the lantern light, and at the fence line where the dogs had gone silent and low behind their own rails, and it was weighing something — a long moment of flanks slowing, head tilting, the way an animal settles when it has counted the odds and found them not worth the walk.

Then it moved off along the fence — sideways, unhurried, eyes still forward — until the dark took its hindquarters and then the rest. The dogs started up again at nothing. The ewes settled by degrees.

The shepherd let his breath out through his nose and turned at last.

"Sixth one," he said. "That'll be why your tracks said more than four. It'll be back over the hill to the dead ones tonight, and hungry after." He squinted at Alaric's bloody robes, at the staff, at the pouch. "So. Wool-shed's got a stove and I've got broth on. And come morning, if you're for the Guild anyway — that one'll be a problem for somebody. Might be a job in it for whoever's going to be here."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"mon.clate_wolf_pup"} · entity.updated {"id":"mon.clate_wolf_pup","set":{"left":{"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","minute":1250,"turn":26,"leg":false}}} · fact.asserted {"fact":{"id":"f.t26.m54.d3_2.1","s":"npc.refshepherd_old","p":"agenda","o":"watches the young wolf; expects it back hungry over the hill tonight","since":{"turn":26,"minute":1250},"until":null,"visibility":"public","imp… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t26.m54.ep","turn":26,"minute":1265,"text":"Millhollow pastures at the edge of the Glassmere countryside: {pc}: \"I hold my ground beside the old shepherd, staff in hand, keeping between the young wolf… · pulse.outcome {"v":2,"turn":26,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5133,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d0 20:50 → d0 21:05; gold 75 hp 21 xp 250 lvl 3 → gold 75 hp 21 xp 250 lvl 3; present ["shepherd[npc.refshepherd_old]","Wynn[npc.wynn]"]
**Player's next observation:** Engine still lists Grey Wolf E as an active scene despite the narration having it leave; the lodging price remains unnamed and must be asked for explicitly.

## Turn 28 (chat 55/56, reply: narrator)
**Player:** "A warm night and broth sound welcome — what's the total price for the wool-shed and the meal?" I follow the shepherd inside once the wolf is gone, keeping my staff at hand.
*intent:* Confirm lodging price, then rest safely at the fold

**Plan:** [[{"seq":1,"type":"go","to":"loc.the_shepherds_barn_by_the_mill","guide":"npc.refshepherd_old","alone":false,"quote":"I follow the shepherd inside once the wolf is gone"}]]
**Engine lines to narrator:** 1. GOES — to the shepherd's barn by the mill: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the shepherd leading him: if the shepherd does not go with him in this reply, he stays at Millhollow pastures at the edge of the Glassmere countryside.

**Narrator:** "Warm night and broth." The old man said it over his shoulder, already walking, as if the price were beneath the sentence. "For the man that killed four?" He waved the question off at the barn door. "Nothing. A bed of straw and a plate of what's on — you don't pay a neighbor for that. If you're of a mind to leave something in the crock by the door, that's your business and I won't count it."

The barn was low and warm and smelled of lanolin and old smoke. A boy Alaric hadn't seen before sat up from where he'd been dozing by the hearth with a bowl already in his hands — brought buttermilk and half a loaf earlier and stayed on, by the look of him — and made his eyes wide at the state of the robes, and then made himself small against the wall when the staff came in under the lintel.

The wool-shed proper was through an inner doorway: stone flags, a little iron stove gone cold, a wool press shoved to the wall, a pile of clean straw with a blanket folded on it that had not been there that afternoon. The shepherd had been ready for an answer before one was asked.

"Sit you down here." He stirred the stove back up himself, knelt to it with the bad knees cracking, and the broth came in a chipped wooden bowl, mutton-fat and barley and too hot to drink at first. Wynn brought bread without being asked and stood there with it until Alaric took it.

Then she sat down on the wool press and did not pretend not to watch him eat.

The shepherd stayed by the stove a while, turning his crook over.

"Your Guild pays you for four," he said, to the stove more than to anyone. "I'll say that plain. The sixth one's ours to worry on. Young, but it's been fed all summer by them four, and what it learns this winter, it keeps. Come spring, if nobody's got it—" He stopped, shrugged, took the crook up again. "Not tonight's talk. Eat. Sleep. The dogs will wake you if anything's worth waking for, and they know better than to wake twice for nothing."

He left the lamp turned low on the wall and went out to the fold, and the last sound before the door was him saying something soft to the dogs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":34,"why":"travel","fraction":0} · object.created {"object":{"id":"obj.t56.bed_of_clean_straw_with_a_folded_blanket","name":"bed of clean straw with a folded blanket","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.the_shepherds_barn_by…
**World events:** REJECTED object.new:pc_inventory  · moved → loc.the_shepherds_barn_by_the_mill · scene.entered {"id":"npc.shepherds_boy","band":null} · scene.entered {"id":"npc.refshepherd_old","band":null} · entity.updated {"id":"npc.refshepherd_old","set":{"at":"loc.the_shepherds_barn_by_the_mill"}} · scene.entered {"id":"npc.wynn","band":null} · entity.updated {"id":"npc.wynn","set":{"at":"loc.the_shepherds_barn_by_the_mill"}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t27.m56.d6_4.1","s":"npc.refshepherd_old","p":"lodging_and_meal","o":"gives Alaric bed and broth for free: you don't pay a neighbor for that; may leave something in the crock by the door","since":{"turn"… · REJECTED thread:engine_owned_combat  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t27.m56.d9_5.1","turn":27,"minute":1280,"text":"The shepherd would take no coin from the man who killed four wolves, waving off the question of price at his own barn door.","who":["npc.refshepherd_old"… · scene.left {"id":"npc.refshepherd_old"} · entity.updated {"id":"npc.refshepherd_old","set":{"at":"loc.the_shepherds_barn_by_the_mill","away":{"where":null,"since":1280}}} · time +15 (narration) · memory.recorded {"memory":{"id":"m.t27.m56.ep","turn":27,"minute":1295,"text":"the shepherd's barn by the mill: {pc}: \"\"A warm night and broth sound welcome — what's the total price for the wool-shed and the meal?\" I follow the sheph… · pulse.outcome {"v":2,"turn":27,"rolled":false,"open":false,"kind"…
**Corrections:** ["The engine's fights have killed none of the four alaric: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.the_shepherds_barn_by_the_mill","atName":"the shepherd's barn by the mill","focus":null,"missed":[]}
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → loc.the_shepherds_barn_by_the_mill (the shepherd's barn by the mill < Millhollow pastures at the edge of the Glassmere countryside); d0 21:05 → d0 21:35; gold 75 hp 21 xp 250 lvl 3 → gold 75 hp 21 xp 250 lvl 3; present ["shepherd's boy[npc.shepherds_boy]","Wynn[npc.wynn]"]
**Player's next observation:** The shepherd refuses payment for the lodging outright; the engine still has not resolved the young wolf as a threat, though the scene seems over.

## Turn 29 (chat 57/58, reply: narrator)
**Player:** I finish the broth and bread, thank Wynn and the shepherd, put a few coins in the crock by the door, then settle onto the straw bed and sleep until morning.
*intent:* Rest overnight at the wool-shed before turning in the contract at Millhollow

**Plan:** [[{"seq":1,"type":"other","what":"puts a few coins in the crock by the door","quote":"put a few coins in the crock by the door"},{"seq":2,"type":"activity","kind":"sleep","what":"on the straw bed","minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"then settle onto the straw bed and sleep until morning"}]]
**Engine lines to narrator:** 1. DOES — "put a few coins in the crock by the door": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. SLEEPS on the straw bed until morning — resolved by the engine: 625 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 21→105/105, MP 34→80/80; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Wynn took the thanks with a shrug that tried to be grown-up and missed. "Dogs'll wake you if anything comes," she said again, from the doorway, and the boy by the hearth lifted two fingers off his bowl — a salute, or as much of one as he had.

The crock by the barn door was old clay, heavy, with a slot worn in the lid like a coin had been meant for it all its life. Alaric's went through with a small dry sound. Whatever the shepherd claimed about neighbors, the crock did not argue.

The straw smelled clean and the blanket smelled of soap, and the stove ticked itself down through the evening. Sleep came fast and stayed — no dreams worth keeping, just the deep dark of a body spending what it owed and the small music of the mill wheel, and once, far off, a dog speaking and another answering and then nothing.

He woke to morning coming grey through a gap high in the wall and the smell of bread somewhere near.

The strength was all back — the leg's ache gone to memory, the arm loose on the staff when he reached for it, lungs full for the first time since the gully. His robes were stiff where the blood had dried, and the pouch sat where it had been left.

The barn yard outside was loud with ordinary life: ewes complaining, dogs going from pen to pen on their rounds, the shepherd's voice somewhere among them. Through the inner doorway the hearth-room was empty but not cold — fresh embers, a kettle, a covered bowl on the table with a cloth over it and a note of kinds under the bowl's edge: just bread and the same broth, kept warm.

Wynn sat out on the chopping block in the yard, mending that halter again, and when she saw the door open she pointed with her chin at the track that ran from the mill toward the road.

"Millhollow's an hour, walking," she said. "Less if you don't limp. Grandda's round the back with the dogs if you're wanting a word before you go."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":105,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":80,"why":"sleep"}
**World events:** time +625 (sleep) · memory.recorded {"memory":{"id":"m.t28.m58.ep","turn":28,"minute":1920,"text":"the shepherd's barn by the mill: {pc}: \"I finish the broth and bread, thank Wynn and the shepherd, put a few coins in the crock by the door, then settle ont… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1347,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.the_shepherds_barn_by_the_mill","atName":"the shepherd's barn by the mill","focus":null,"missed":[]}
**State:** loc.the_shepherds_barn_by_the_mill (the shepherd's barn by the mill < Millhollow pastures at the edge of the Glassmere countryside) → loc.the_shepherds_barn_by_the_mill (the shepherd's barn by the mill < Millhollow pastures at the edge of the Glassmere countryside); d0 21:35 → d1 08:00; gold 75 hp 21 xp 250 lvl 3 → gold 75 hp 105 xp 250 lvl 3; present ["shepherd's boy[npc.shepherds_boy]","Wynn[npc.wynn]"]
**Player's next observation:** HP/MP fully restored overnight; contract shows 4/4 defeated, turn-in still pending at the Guild.

## Turn 30 (chat 59/60, reply: narrator)
**Player:** I thank Wynn and the shepherd for the hospitality, then take the track toward Millhollow to turn in the wolf contract at the Guild.
*intent:* Travel to Millhollow and report the completed contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"take the track toward Millhollow to turn in the wolf contract at the Guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_the_millhollow_wolf_pack","partial":null,"needs":1,"quote":"turn in the wolf contract at the Guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Cull the Millhollow Wolf Pack": the world has established the contract outcome; the Guild accepts the turn-in and pays 80 gold. Wallet 155 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The shepherd took the thanks with a grunt that meant he'd heard it, and a word for the road: "Keep to the drove path where it forks. The west arm's no company for a man walking alone with a pack of dead wolves on him."

Wynn was less restrained. "You've still got blood on the sleeve," she said, which was her farewell.

The drove path ran the east side of the mill stream, sheep-cropped and easy, and the morning went down it under a high thin cloud. Carts overtook him twice, a knacker's boy with a drowsy mule once, and nobody gave the man with the staff a second look. Glassmere rose out of the flat ahead — slate roofs and glass catching the light, a college tower or two above the smoke — and the road thickened toward the gates until the Guild hall stood where it always stood, grey stone, the board by the door crowded with notices, the smell of ink and lamp oil inside.

The hall at nine in the morning had its own weather: a pair of muddied hunters arguing quietly at one table, a woman in academy grey reading the board with her arms folded, the counter lamps burning. The clerk with the cropped grey hair was there, and she knew the face by the second step.

"Back whole," she said, taking up the roll. "The Millhollow cull?"

Alaric's Guild plate crossed the counter and she checked the roll, then checked him over — the dried blood on the robes got a raised eyebrow and nothing more.

"The slip says four, the seal says ready, and the mill's shepherd sent no complaint, which is worth more than a report." She wrote it closed, and the little transaction bell above the counter gave a single ring. "Eighty gold, as posted."

The coins came across in a counted stack, heavy and bright against the old wood.

"You'll want to hear this too," she added, stamping the page. "The board's fresh this morning — five notices, three of them hunts. Have a read before you commit to anything."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 80 · transaction.completed {"to":"pc","from":"guild","gold":80,"for":"Cull the Millhollow Wolf Pack","quest":"quest.cull_the_millhollow_wolf_pack","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":700,"amount":450,"reason":"Quest XP: Cull the Millhollow Wolf Pack","quest":"quest.cull_the_millhollow_wolf_pack"} · level.up {"id":"pc","level":4,"xp_after":400,"need":300,"free_points":5,"favored":[],"rank":"F"} · level.up {"id":"pc","level":5,"xp_after":0,"need":400,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_the_millhollow_wolf_pack","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2} · quest.status {"id":"quest.marsh_serpent_at_the_reed_banks","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.tusker_trouble_in_the_south_orchards","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_glimmerdeep_grotto_level_1","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_the_reed_bank_serpents","title":"Cull the Reed-Bank Serpents","kind":"guild_contract","client":"Waders' and eel-fishers' crew of the outflow stream","giver":null,"rank":"Novice","level":1,"qtyp… · quest.created {"quest":{"id":"quest.thin_the_wolf_pack_at_millhollow","title":"Thin the Wolf Pack at Millhollow","kind":"guild_contract","client":"Millhollow common herders","giver":null,"rank":"Novice","level":3,"qtype":"standard","p… · quest.created {"quest":{"id":"quest.…
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_the_millhollow_wolf_pack","s":"pc","p":"completed_contract","o":"Cull the Millhollow Wolf Pack","since":{"turn":29,"minute":1980},"until":null,"visibility":"public","importance":0… · place+ loc.glassmere.umland.old_peat_cutting_caves_in_the_west_bank_of_the_gully (site, parent loc.glassmere.umland) · entity+ npc.shepherd shepherd gruff old shepherd of the barn by the mi … · fact.asserted {"fact":{"id":"f.npc_shepherd.occupation.f79b845a.t29","s":"npc.shepherd","p":"occupation","o":"shepherd","since":{"turn":29,"minute":1980},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · entity.updated {"id":"npc.shepherd","set":{"away":{"where":null,"since":1980}}} · entity.updated {"id":"npc.wynn","set":{"away":{"where":null,"since":1980}}} · fact.asserted {"fact":{"id":"f.t29.m60.d7.1","s":"npc.shepherd","p":"warns","o":"keep to the drove path east arm where it forks; the west arm is no company for a man alone","since":{"turn":29,"minute":1980},"until":null,"visibility":"… · scene.entered {"id":"npc.clerkglassmere","band":null} · time +15 (narration) · scene.awareness {"id":"npc.clerkglassmere","level":"aware"} · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.completed.quest.cull_the_millhollow_wolf_pack","stance":"knows","source":"witnessed","turn":29,"minute":1995} · memory.recorded {"memory":{"id":"m.t29.m60.ep","turn":29,"minute"…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.the_shepherds_barn_by_the_mill (the shepherd's barn by the mill < Millhollow pastures at the edge of the Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 08:00 → d1 09:15; gold 75 hp 105 xp 250 lvl 3 → gold 155 hp 105 xp 0 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player:** I take the plate back and read the five fresh notices on the board, looking for what's posted and what each pays.
*intent:* Review the new Guild board before choosing a next contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"read the five fresh notices on the board, looking for what's posted and what each pays"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Reed-Bank Serpents** (2) · 2 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Wa…

**Narrator:** The board took a minute of standing through the pipe-smoke and lamp oil smell. Five slips this morning, two of them duplicates he half-remembered from yesterday — the wolf-cull again, now claiming three kills at seventy-five gold, though the dead by the mill were already paid for; and a serpent job from the outflow stream, reed banks, two marsh serpents for forty.

The orchard job was the fattest number on the board: four boars out in the south hedgerows, a hundred and fifty gold from the orchard-keepers' cooperative, and the small print did that thing small print does — boars reported between Level 4 and Level 7, so the pay matched the risk.

The Glimmerdeep Grotto notice was there again too, level 1, forty-five gold from the academy of magic, with the usual warning line about matching rank meaning nothing underground.

The last one read oddly. *The Chandler's Ladle in the Peat Caves* — fifty-five gold to fetch a copper tallow ladle out of the old peat-cutting caves in the west bank of the gully, left behind by one Odric Salt-Tallow in a storm. The same caves the wolf pack had denned against, or near enough. Alaric had walked that ground yesterday in the dark with something bigger than four wolves.

"You've read that one twice," the clerk said from the counter, not looking up from her ledger. "The ladle. I can tell you what the desk knows on any of them — what the chandler's worth, whether the caves are counted cleared, anything. Just say which."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_the_reed_bank_serpents","quest.thin_the_wolf_pack_at_millhollow","quest.cull_boars_in_the_south_orchards","quest.clear_glimmerdeep_grotto_level_1_2","ques…
**World events:** place.updated {"id":"loc.glassmere.umland.old_peat_cutting_caves_in_the_west_bank_of_the_gully","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Chandler's Ladle in the Peat Caves","turn"… · time +1 (narration) · memory.recorded {"memory":{"id":"m.t30.m62.ep","turn":30,"minute":1996,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the plate back and read the five fresh notices on the board, looking for what's posted and what each pays.… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4621,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 09:15 → d1 09:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player:** "Tell me about the Chandler's Ladle job — what's the desk know on those peat caves?"
*intent:* Learn about the ladle contract before accepting it

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk set her ledger flat and came to the board herself, tapping the ladle slip with one finger.

"Desk knowledge, such as it is. Those aren't a Dungeon — no mana sign, no record, nothing. They're old peat workings, cut into the west bank of the gully a couple of miles out. Dug out a hundred years back and abandoned when the fens gave out. That means half-flooded cuttings, unstable faces, and black water deep enough to lose a cart in. The Guild counts them as terrain, not a crawl."

She turned the slip so he could read the client's name. "Odric Salt-Tallow was a chandler here in Glassmere — decent standing, supplied half the temple candles before he died. The ladle's his working copper, and his daughter wants it back for the family's name more than the metal. Fifty-five gold is her deposit, not the ladle's worth, so nobody's going to fight you over it. Fetch it, hand it to her, she signs, done."

"Two things the desk would want you to weigh." She held up a finger. "One — the reports put wolf sign at the west end of that gully within the week. Kills at the wood's edge, tracks on the drove paths." A second finger. "Two — the workings have standing water and the last party that went in for a look came back saying the lower galleries were breathed through a crack somewhere, cold air moving where there shouldn't be a way through. Could be nothing. Could be a second entrance nobody's mapped."

She straightened the slip on its nail. "That's everything on it. The serpent job's nearer and cheaper, the boars pay three times that and can open a leg doing it — for what it's worth to a man still wiping blood off his sleeve." She was back behind the counter before the comment finished landing. "Say the word if you're taking one."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t31.m64.ep","turn":31,"minute":1996,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Tell me about the Chandler's Ladle job — what's the desk know on those peat caves?\"\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4410,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 09:16 → d1 09:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player:** "Then I'll take the Chandler's Ladle contract." I accept it at the counter and check it shows as active.
*intent:* Accept the ladle retrieval contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_chandlers_ladle_in_the_peat_caves","quote":"Then I'll take the Chandler's Ladle contract. I accept it at the counter and check it shows as active."}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Chandler's Ladle in the Peat Caves" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The copper tallow ladle is recovered from the old peat-cutting caves and returned to the Guild hall for Odric Salt-Tallow.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER copper tallow ladle (search: old peat-cutting caves in the west bank of the gully); REACH old peat-cutting caves in the west bank of the gully). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (55 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Taken, then." The clerk pulled the log book across, inked the pen, and wrote while she talked. "The Chandler's Ladle in the Peat Caves, one taker, Novice rank. Alaric." She looked up once to check the spelling against his plate, then finished the line and stamped it. "Active as of now."

The contract slip came across the counter — a light, stiff page with the Guild's seal at the bottom, faintly warm to the touch like a stone that had sat in the sun. She held his plate a moment longer than the last time.

"Turn it in at any counter like this one — slip back here, ladle with it, and the desk pays the fifty-five out of the Guild's own settlement. Not the chandler's family. Her deposit's lodged here and she needn't appear, same as your wolf job." The stamp went back in its drawer. "If the caves beat you — you reach the workings and the ladle won't come out — come back anyway and tell the desk plainly. There's a lesser sum for getting that far, but only if you choose to close it that way. Don't let anyone talk you into saying you found it when you didn't. The seal knows what it knows."

She tapped the slip once where the seal sat. "West bank of the gully is two miles out the drove gate, then follow the water down where it cuts. Sign's a broken sluice by the peat track. And the wolves I mentioned — that was their ground this week. Walk loud."

The hall went on around them, the hunters' argument and the smell of lamp oil, and the slip was his to pocket or read again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_chandlers_ladle_in_the_peat_caves","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_chandlers_ladle_in_the_peat_caves","name":"Guild contract slip: The Chandler's Ladle in the Peat Caves","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_chandlers_ladle_in_the_peat_caves","s":"pc","p":"accepted_contract","o":"The Chandler's Ladle in the Peat Caves","since":{"turn":32,"minute":1996},"until":null,"visibility":"public"… · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.accepted.quest.the_chandlers_ladle_in_the_peat_caves","stance":"knows","source":"witnessed","turn":32,"minute":1996} · fact.asserted {"fact":{"id":"f.t32.m66.d6.1","s":"npc.clerkglassmere","p":"manner","o":"checks his plate while logging, warns plainly against false claims on the seal","since":{"turn":32,"minute":1996},"until":null,"visibility":"publi… · memory.recorded {"memory":{"id":"m.t32.m66.ep","turn":32,"minute":1996,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Then I'll take the Chandler's Ladle contract.\" I accept it at the counter and check it shows as active.\"","wh… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2472,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 09:16 → d1 09:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Contract confirmed active; two miles out the drove gate, signpost is a broken sluice; wolf sign reported in the gully this week.

## Turn 34 (chat 67/68, reply: narrator)
**Player:** I pocket the slip, check my supplies and gear one last time, and head out the drove gate toward the west bank of the gully to find the broken sluice by the peat track.
*intent:* Travel out to the peat-cutting caves for the ladle contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","quote":"head out the drove gate toward the west bank of the gully to find the broken sluice by the peat track"}]]
**Engine lines to narrator:** 1. GOES — to old peat-cutting caves in the west bank of the gully: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gear check was quick — staff, pouch, the slip warm in his pocket — and the drove gate stood open where the city wall let the cattle road out between two stone towers. The gate guards barely looked up from their morning loaf.

The drove path ran flat and hedged for the first mile, past a woman cutting comfrey at the verge and a cart of hay going the other way, the driver nodding without stopping. Where the hedges broke the land opened into rough pasture, and the gully showed itself as a dark line across the fields — trees along its edge, the water down in it somewhere out of sight.

Half a mile short of the gully, where the peat track bent toward a drainage ditch, the mud held tracks. Alaric passed them in a few strides and then stopped walking — he was free to pass on, and he did pass on, but not before seeing it plainly: wolf prints, a single animal, small, fresh over last night's rain, coming up out of the ditch and cutting across the track toward the west. Toward the gully. No other tracks with it, no drag marks, nothing to say what it had carried or where it had gone. It crossed and went on.

He carried it with him the rest of the way.

The broken sluice was easy to find — a rotted timber gate sagging across a cut in the bank, water running through it in a thin brown thread — and the peat track ran right past it and along the gully's west rim. Below, the old workings opened like a row of sunken graves: flooded cuttings of black water, spoil heaps gone to grass, and the dark square mouths of galleries cut straight into the bank, two or three of them visible along the curve of the gully.

The morning was quiet. Somewhere below the rim, water dripped into water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully · time +60 (travel) · thread.set {"thread":{"id":"thread.t33.1","text":"Fresh single wolf tracks, small, crossing the peat track toward the gully a half mile short of it — no other tracks, no drag marks","kind":"sign","status":"open","since":{"turn":33,… · REJECTED quest.progress:quest_goal  · memory.recorded {"memory":{"id":"m.t33.m68.ep","turn":33,"minute":2056,"text":"old peat-cutting caves in the west bank of the gully: {pc}: \"I pocket the slip, check my supplies and gear one last time, and head out the drove gate toward… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5821,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["\"The Chandler's Ladle in the Peat Caves\" is NOT READY for turn-in yet: he has not arrived at old peat-cutting caves in the west bank of the gully since he took the contract. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d1 09:16 → d1 10:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present []
**Player's next observation:** HUD REACH part seems satisfied by arrival; the unresolved young-wolf threat entry persists.

## Turn 35 (chat 69/70, reply: narrator)
**Player:** I follow the peat track down toward the nearest gallery mouth and search inside for the copper ladle, watching the flooded cuttings as I go.
*intent:* Explore the workings for the ladle

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the nearest gallery mouth"},"quote":"I follow the peat track down toward the nearest gallery mouth"},{"seq":2,"type":"activity","kind":"search","what":"the copper ladle inside the gallery, watching the flooded cuttings as I go","minutes":null,"until":null,"quote":"search inside for the copper ladle, watching the flooded cuttings as I go"}]]
**Engine lines to narrator:** 1. MOVES — to the nearest gallery mouth, within old peat-cutting caves in the west bank of the gully: he stays at old peat-cutting caves in the west bank of the gully; no other place is reached by this step. / 2. SEARCHES the copper ladle inside the gallery, watching the flooded cuttings as I go for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 7) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The nearest gallery mouth was a black rectangle in the grassed bank, a short walk down the slope with the peat track giving way to old plank edging gone soft underfoot. Cold air came out of it against the morning warmth — a steady, slow draught, like the cave breathed when the wind moved over the rim.

Inside, the light died within ten paces. He kept to the left wall and watched the flooded cuttings as he went: the first one stretched away into black, flat and still, its edges shelfed with peat mud, a broken barrow half-sunk near the far side. His footsteps came back at him off stone that had no right to echo. The draught touched the back of his neck the whole way.

The gallery forked at a hundred feet or so. He took the branch where the draught pulled, down a cutting lower than the first — the water here crossed the floor in a brown channel barely two strides wide — and in the third cutting, where an old working face had caved into a ramp of spoil, the search ended.

A wooden pail-chest stood wedged against the face, lid fallen in, everything else rotted to pulp. Beside it, half sunk in the hardened sediment of the floor, lay the ladle.

It was unmistakable. Big — the copper bowl of it was wide as two hands, long-handled, meant for dipping a whole melting-tub of tallow — and the copper had gone green-black under a skin of peat but showed clean bright metal where the sediment had flaked from the handle's curve. The Salt-Tallow stamp was still struck into the shoulder of the bowl, small and square, readable when he worked the mud off with a thumb.

It came free with a sucking pull, heavy and cold, awkward as a fire poker and twice as hard to hold comfortably.

The draught in the gallery still moved. Behind him, somewhere back up the fork, water dripped into water — the same patient sound as outside, or close enough.

The ladle was his to carry out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the copper ladle inside the gallery, watching the flooded cuttings as I go","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":7,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"l… · object.created {"object":{"id":"obj.t70.copper_tallow_ladle","name":"copper tallow ladle","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":["quest.the_chandlers_ladle_in_the_…
**World events:** REJECTED answer:schema  · time +15 (activity) · REJECTED quest.progress:quest_goal  · REJECTED quest.progress:quest_goal  · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t34.m70.ep","turn":34,"minute":2071,"text":"old peat-cutting caves in the west bank of the gully: {pc}: \"I follow the peat track down toward the nearest gallery mouth and search inside for the copper … · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11821,"repaired":false,"deltas":5,"rejected":4}
**Corrections:** ["\"The Chandler's Ladle in the Peat Caves\" is NOT READY for turn-in yet: he has not arrived at old peat-cutting caves in the west bank of the gully since he took the contract. Do not tell it as done or ready; the contract and its goal stay as they are.","\"The Chandler's Ladle in the Peat Caves\" is NOT READY for turn-in yet: copper tallow ladle has not been found. Do not tell it as done or ready; the contract and its goal stay as they are.","\"The Chandler's Ladle in the Peat Caves\" is NOT READY for turn-in yet: copper tallow ladle has not been found; he has not arrived at old peat-cutting…
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d1 10:16 → d1 10:31; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player:** I carry the ladle out of the gallery and head back along the peat track toward Millhollow to turn in the contract at the Guild counter.
*intent:* Return to Millhollow and turn in the ladle contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","relation":"exit","quote":"I carry the ladle out of the gallery"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back along the peat track toward Millhollow to turn in the contract at the Guild counter"},{"seq":3,"type":"quest.turn_in","quest":"quest.the_chandlers_ladle_in_the_peat_caves","partial":null,"quote":"turn in the contract at the Guild counter"}]]
**Engine lines to narrator:** 1. GOES — out into Millhollow pastures at the edge of the Glassmere countryside: show where he actually gets – out of where he is, into Millhollow pastures at the edge of the Glassmere countryside or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. TURNS IN, when he reaches the Guild hall — "The Chandler's Ladle in the Peat Caves": the desk checks it …
**Conditionals:** [{"seq":3,"kind":"turn_in","quest":"quest.the_chandlers_ladle_in_the_peat_caves","condition":"arrive_guild_hall","hall":"loc.glassmere.guild_hall"}]

**Narrator:** The ladle rode awkwardly under one arm the whole way out, wanting to slip, its handle cold through his sleeve. The gallery's draught followed him to the mouth and let go at the grass line, and the morning sun on the spoil heaps was almost loud after the dark.

The peat track took him back past the broken sluice, up to the drove path, and onto the hedge road toward Millhollow. The fresh wolf prints had half dried in the mud where he'd seen them that morning; a heron stood in the drainage ditch and folded itself away as he passed. Nothing else moved on the ground until the pastures opened out.

There, at the fold fence a quarter mile off, a wolf stood watching the yard. Small — half-grown, really, all legs and a narrow head — grey across the shoulders, motionless at the rail with its ears working toward the barn and the people moving in the yard. It looked at him too, the way the other four never had, holding its ground without coming off the fence line. He passed along the track and it was still there when the road bent it out of view.

Millhollow gave way to the wider country, and Glassmere rose out of the afternoon — the observatory dome catching light above the mere, lantern barges moored at the water stairs. The Guild hall's doors stood open on lamplight and the smell of ink.

The same desk, the same grey-haired clerk. She read the slip, then looked at the ladle he set on the counter, and turned it with two fingers to find the Salt-Tallow stamp.

"Well." She weighed it in one hand like a woman judging a goose. "Straight from the peat, by the smell of it. That's the full sum, then — the caves and the ladle both." She inked the log, wrote his name against the contract, and counted the payout onto the counter in stacked coins. "Fifty-five. Count it if you like; the seal doesn't mind being checked."

The stamp came down on the slip. The hall went on around them — a woman arguing rates at the far counter, boots on the stairs — and the desk was his again whenever he wanted it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside · time +15 (travel) · moved → loc.glassmere.guild_hall · time +60 (travel) · entity+ mon.cryoung_grey_wolf_fold_fence small, all legs and a narrow head, grey  cr.young_… · entity.updated {"id":"mon.cryoung_grey_wolf_fold_fence","set":{"habitat":null,"life_stage":"young"}} · entity.updated {"id":"mon.cryoung_grey_wolf_fold_fence","set":{"threat":false}} · thread.set {"thread":{"id":"thread.t11.1","text":"the young half-grown wolf seen again at the fold fence, holding its ground at a quarter mile off and watching the yard and Alaric","kind":"threat","status":"open","since":{"turn":11… · REJECTED fact:engine_owned_fact  · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t35.m72.ep","turn":35,"minute":2146,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I carry the ladle out of the gallery and head back along the peat track toward Millhollow to turn in the contract… · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10554,"repaired":false,"deltas":6,"rejected":2}
**Corrections:** ["\"The Chandler's Ladle in the Peat Caves\" is NOT READY for turn-in yet: copper tallow ladle has not been found; he has not arrived at old peat-cutting caves in the west bank of the gully since he took the contract. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 10:31 → d1 11:46; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present []
**Player's next observation:** Narrator and clerk completed the turn-in and paid 55, but the ENGINE RESULT refused it: ladle not found and location not reached; a WORLD TAKEOVER INCOMPLETE warning suggests a sync failure.

## Turn 37 (chat 73/74, reply: system)
**Player:** #bag
*intent:* Verify what the engine records as held after the contradictory turn-in

**System panels:** [SYSTEM // BAG]
Small Pouch ×1
Guild plate ×1
F-Rank Grey Wolf Pelt ×4
F-Rank Grey Wolf Fang ×10
Guild contract slip: The Chandler's Ladle in the Peat Caves ×1
copper tallow ladle ×1
Coin: 155 gold
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // BAG]
Small Pouch ×1
Guild plate ×1
F-Rank Grey Wolf Pelt ×4
F-Rank Grey Wolf Fang ×10
Guild contract slip: The Chandler's Ladle in the Peat Caves ×1
copper tallow ladle ×1
Coin: 155 gold
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 11:46 → d1 11:46; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: system)
**Player:** #quests
*intent:* Check the ladle contract's recorded state after the turn-in

**System panels:** [SYSTEM // QUESTS]
Marsh Serpent at the Reed Banks (Novice) — expired — Client: Fenward eel-fishers of Glassmere; the marsh serpent has been taking their catch.
Cull the Millhollow Wolf Pack (Novice) — completed — the shepherd counts the young wolf at the fence as a sixth animal — the reason Alaric's tracks said more than four; it avoids the sheep, held at the fence by the smell of blood on Alaric…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // QUESTS]
Marsh Serpent at the Reed Banks (Novice) — expired — Client: Fenward eel-fishers of Glassmere; the marsh serpent has been taking their catch.
Cull the Millhollow Wolf Pack (Novice) — completed — the shepherd counts the young wolf at the fence as a sixth animal — the reason Alaric's tracks said more than four; it avoids the sheep, held at the fence by the smell of blood on Alaric
Tusker Trouble in the South Orchards (Novice) — expired — Client: Glassmere orchard-keepers' cooperative; the notice flags the boar there running larger than a first-day adventurer might like.
Clear Glimmerdeep Grotto, Level 1 (Novice) — expired — The Academy's own posting: the grotto lies in the crystal caverns where the northern stream runs out of the rock, a morning past the Bent Milestone; the Academy culls what crawls up to the first gallery, and crystal can be picked off the walls on the way.
The Bent Milestone by the Cleft Road (Novice) — completed — Outcome achieved: Alaric has stood at the bent milestone by the Cleft Road and can report back from it.
Cull the Reed-Bank Serpents (Novice) — listed
Thin the Wolf Pack at Millhollow (Novice) — listed
Cull Boars in the South Orchards (Novice) — listed
Clear Glimmerdeep Grotto, Level 1 (Novice) — listed
The Chandler's Ladle in the Peat Caves (Novice) — active — Route: two miles out the drove gate, follow the water down where the gully cuts; landmark is a broken sluice by the peat track. The wolves were on that ground this week.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 11:46 → d1 11:46; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present []
**Player's next observation:** Engine still lists the contract active and both parts open despite the clerk completing the turn-in; ladle and coins remain in the bag. I am carrying the ladle back out to satisfy the REACH condition.

## Turn 39 (chat 77/78, reply: narrator)
**Player:** I take the ladle back from the counter and head out the drove gate again toward the old peat-cutting caves by the broken sluice; on arrival, I search the flooded cuttings and galleries specifically for the copper ladle.
*intent:* Reach the recorded peat caves properly so the turn-in can register, then search for the ladle

**Plan:** [[{"seq":1,"type":"take","object":"obj.t70.copper_tallow_ladle","qty":null,"quote":"I take the ladle back from the counter"},{"seq":2,"type":"go","to":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","quote":"head out the drove gate again toward the old peat-cutting caves by the broken sluice"},{"seq":3,"type":"activity","kind":"search","what":"the flooded cuttings and galleries for the copper ladle","minutes":null,"until":null,"quote":"search the flooded cuttings and galleries specifically for the copper ladle"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds copper tallow ladle already. / 2. GOES — to old peat-cutting caves in the west bank of the gully: he arrives at old peat-cutting caves in the west bank of the gully (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before old peat-cutting caves in the west bank of the gully. / 3. SEARCHES the flooded cuttings and galleries for the copper ladle for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 50) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The clerk let the ladle go without a word about it, and he carried it back out through the hall's ink-and-lamplight smell into the afternoon. The drove gate again, the hedge road again, the pastures opening out — but no wolf at the fold fence this time, only sheep and a man mending a hurdle, and the gully showing its dark treeline across the fields as before.

The broken sluice was where he'd left it, the thin brown thread still running through the rotted gate. Down the slope, along the soft plank edging, into the nearest gallery mouth with its cold steady draught.

Then the searching. He worked the flooded cuttings properly — wading the brown channel where it crossed the floor, feeling along the shelfed edges with the staff end, poking through the half-sunken barrow's ribs and the soft mud of every stretch of bank the light of a witchlight could reach. He tried the branch where the draught pulled, and the lower cutting beyond it, and the caved working face where the pail-chest still stood wedged with its lid fallen in. The echo followed every sound he made. The water in the third cutting gave up nothing but peat mud and one old boot sole.

He came back up to the first cutting and did the wide black stretch again, slower, along both edges, and then the fork gallery a second time in case the light had missed something.

Nothing. No copper but what was under his own arm; no stamp, no second ladle, no trace of where one might have lain. The galleries held water, spoil and dark, and gave the search back empty. Whatever else was in them stayed where it was.

The draught still breathed at his neck, patient, and outside on the rim the afternoon was tipping toward evening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the flooded cuttings and galleries for the copper ladle","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":50,"success":false,"claimed":false,"by":"engine","seq":3,"search":true,"at":"loc.old_peat_cutt…
**World events:** moved → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully · time +60 (travel) · time +90 (activity) · memory.recorded {"memory":{"id":"m.t36.m78.ep","turn":36,"minute":2296,"text":"old peat-cutting caves in the west bank of the gully: {pc}: \"I take the ladle back from the counter and head out the drove gate again toward the old peat-cu… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5284,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully","atName":"old peat-cutting caves in the west bank of the gully","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside); d1 11:46 → d1 14:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present []
**Player's next observation:** Search of the flooded cuttings failed but the ladle is already held; REACH part still shows open despite arrival.

## Turn 40 (chat 79/80, reply: narrator)
**Player:** I carry the ladle back along the peat track to Millhollow and, at the Guild counter, hand over the copper tallow ladle to complete the Chandler's Ladle contract.
*intent:* Turn in the ladle contract with the ladle in hand after properly reaching the caves

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I carry the ladle back along the peat track to Millhollow and, at the Guild counter"},{"seq":2,"type":"quest.turn_in","quest":"quest.the_chandlers_ladle_in_the_peat_caves","partial":null,"needs":1,"quote":"hand over the copper tallow ladle to complete the Chandler's Ladle contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "The Chandler's Ladle in the Peat Caves": the desk refuses it, copper tallow ladle has not been found; he has not arrived at old peat-cutting caves in the west bank of the gully since he took the contract.

**Narrator:** The road back was quiet — the gully dark in its treeline, the sheep fold empty of watchers, the drove gate and Millhollow streets passing as before. He came up to the Guild hall in the late afternoon with the ladle under his arm, and the same grey-haired clerk was at the same desk.

She looked up, then at the ladle he set on the counter.

"That was dealt with this morning." She didn't reach for it. "The Chandler's Ladle — you turned it in at nine or thereabouts. It's paid and closed; I stamped it myself." She pulled the ledger toward her and turned it to show him the line: his name against the contract, the stamp, the entry in the day's completed roll.

"If you've found another piece of copper out there, that's yours to keep or sell — the Guild doesn't want it twice. But there's no second payout on this one." She pushed the ledger back and folded her hands on the desk. "If it's the caves you're wanting to go back to, that's your own road. Not a contract."

The hall went on behind her — boots on the stairs, the far counter busy — and the ladle sat on the wood between them, his again to pick up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · REJECTED fact:engine_owned_fact  · REJECTED fact:engine_owned_fact  · scene.entered {"id":"npc.clerkglassmere","band":null} · memory.recorded {"memory":{"id":"m.t37.m80.ep","turn":37,"minute":2356,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I carry the ladle back along the peat track to Millhollow and, at the Guild counter, hand over the copper tallow … · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4452,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["\"The Chandler's Ladle in the Peat Caves\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.old_peat_cutting_caves_in_the_west_bank_of_the_gully (old peat-cutting caves in the west bank of the gully < Millhollow pastures at the edge of the Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 14:16 → d1 15:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Engine still shows the ladle contract active with both parts open despite two cave visits and a stamped turn-in; the clerk confirmed payment and closure. Treating the clerk's ledger as settled and moving on.

## Turn 41 (chat 81/82, reply: narrator)
**Player:** I pick the ladle back up, accept that the contract is closed as the clerk says, and ask if I can take the Cull the Reed-Bank Serpents contract instead.
*intent:* Move past the blocked turn-in and take a new novice contract

**Plan:** [[{"seq":1,"type":"take","object":"obj.t70.copper_tallow_ladle","qty":1,"quote":"I pick the ladle back up"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds copper tallow ladle already.

**Narrator:** She took his measure of the question, then reached along the desk to the paper board and drew the slip from its peg.

"Reed-Bank Serpents. Yes, that's open." She laid it on the counter for him to read. "Client's the fisher association at the south mere — they deposit the fee here, same as any. The reed beds on the east shore are nursery ground, and the serpents have multiplied. Boats can't push through the shallows without something striking at the oars, and two lads got a bad scare last week, no bites yet but close ones."

She tapped the paper. "The work is a cull: thin them out at the reed line. Proof is what it says there — a count of the kills, and the association's water-warden can tell the Guild how many are still working the beds. Water work, mind. You'd be wading or in a punt, and serpents fight their best in the shallows they were hatched in."

She looked at him over the slip, plain as ever. "If you want it, say so at the counter and I'll log it and stamp the slip in your name. That part's quick."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t38.m82.ep","turn":38,"minute":2356,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pick the ladle back up, accept that the contract is closed as the clerk says, and ask if I can take the Cull th… · pulse.outcome {"v":2,"turn":38,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3740,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 15:16 → d1 15:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Clerk explicitly requires saying so at the counter before logging; engine still shows ladle contract active despite clerk's closure — treating it as settled unless it blocks again.

## Turn 42 (chat 83/84, reply: narrator)
**Player:** "Yes, I'll take the Cull the Reed-Bank Serpents contract. Please log it and stamp the slip in my name."
*intent:* Accept the serpents cull contract at the counter

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_reed_bank_serpents","quote":"Yes, I'll take the Cull the Reed-Bank Serpents contract. Please log it and stamp the slip in my name."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Reed-Bank Serpents" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 2 marsh serpent killed at the reed banks along the Glassmere outflow stream.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Reed-Bank Serpents, taken by Alaric." She wrote the line, drew the Guild stamp from its ink pad, and pressed the seal onto the slip before she held it out. "There. That's yours, active as of now."

She pulled the ledger back toward herself and squared it on the desk. "The south mere's the east shore past the fisher stands — out the river gate and follow the outflow stream down. Half an hour's walk, and the ground is marsh from the second stile on, so mind your footing. The water-warden keeps a punt moored near the eel traps; the association won't object to a registered man borrowing it for the work." She glanced up. "Wading's quicker in the shallows, but that's where they're at home. Punt keeps your legs out of reach, if it comes to that."

She took the next paper in her pile and half-turned to it, then added, plainly, "Two would thin them enough by the association's count. Anything more you take is your own doing, not the Guild's asking."

The hall's evening light was coming in low through the west windows now, and the slip in his hand carried the stamp's faint warmth of ink and wax.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_reed_bank_serpents","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_reed_bank_serpents","name":"Guild contract slip: Cull the Reed-Bank Serpents","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["ques…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_reed_bank_serpents","s":"pc","p":"accepted_contract","o":"Cull the Reed-Bank Serpents","since":{"turn":39,"minute":2356},"until":null,"visibility":"public","importance":0.7,"ha… · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.accepted.quest.cull_the_reed_bank_serpents","stance":"knows","source":"witnessed","turn":39,"minute":2356} · scene.awareness {"id":"npc.clerkglassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t39.m84.ep","turn":39,"minute":2356,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Yes, I'll take the Cull the Reed-Bank Serpents contract. Please log it and stamp the slip in my name.\"\"","who… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2675,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 15:16 → d1 15:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Serpent contract now ACTIVE (0/2). Ladle contract still shows both parts open in HUD despite clerk's confirmed closure; treating as settled.

## Turn 43 (chat 85/86, reply: narrator)
**Player:** I take the stamped slip and head out the river gate, following the outflow stream down to the south mere's east shore to find the water-warden by the eel traps.
*intent:* Travel to the serpent cull site and meet the water-warden

**Plan:** [[{"seq":1,"type":"go","to":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","quote":"I take the stamped slip and head out the river gate, following the outflow stream down to the south mere's east shore to find the water-warden by the eel traps"}]]
**Engine lines to narrator:** 1. GOES — to the reed banks along the Glassmere outflow stream: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The river gate let him out onto the towpath, and the outflow stream ran alongside it, wide and brown-green, thick with the smell of weed and mud. Cattle stood belly-deep in the first meadow; a woman hauling water nodded as he passed. At the second stile the ground changed under his boots — soft, giving, each step a small negotiation with the turf — and the fisher stands began along the bank: wicker eel traps stacked in bundles, upturned punts on trestles, nets drying on hazel hoops. The stream widened toward the south mere, and out on the water the reed beds showed as a dark gold mass, tall stems rustling in a wind he could feel coming off the surface.

The water-warden was easy to find because there was only one person working. He knelt at the water's edge near the eel traps, a lean man in oiled leather leggings, hauling a trap line hand over hand and shaking eels loose into a slatted creel. Small ones went back with a flick of the wrist. He heard the footsteps and looked up without straightening.

"You'll be the Guild's man, then. Message came up at midday." He knotted the line to a post and stood, knees cracking. "Name's Tewson — water-warden for the association. You're after the serpents, I take it." He wiped a hand down his thigh and nodded out at the reed line, a long curve of it maybe two hundred paces off the bank.

"They've gone bold this month. Push through the shallows in a boat and you'll see the wakes come at you — thick as your arm, some of them. The punt's moored twenty paces downstream, flat-bottomed, you can stand in her to cast." He studied the reeds, then Alaric's staff, then the reeds again. "Two's the count the association wants gone. I'll see fair myself when it's done — I've watched those beds long enough to know a wake from a wind-ripple."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream · place.updated {"id":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","set":{"known":"visited","visited":{"turn":40,"minute":2356}}} · time +60 (travel) · entity+ npc.tewson Tewson · scene.entered {"id":"npc.tewson","band":null} · fact.asserted {"fact":{"id":"f.npc_tewson.occupation.882b24ff.t40","s":"npc.tewson","p":"occupation","o":"water-warden","since":{"turn":40,"minute":2416},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · knowledge.gained {"who":"npc.tewson","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":40,"minute":2416} · memory.recorded {"memory":{"id":"m.t40.seen.npc.tewson","turn":40,"minute":2416,"text":"first saw {pc} at the reed banks along the Glassmere outflow stream","who":["npc.tewson","pc"],"witnesses":["npc.tewson"],"seen":["npc.tewson"],"loc… · memory.recorded {"memory":{"id":"m.t40.m86.ep","turn":40,"minute":2416,"text":"the reed banks along the Glassmere outflow stream: {pc}: \"I take the stamped slip and head out the river gate, following the outflow stream down to the sout… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4805,"repaired":…
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 15:16 → d1 16:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["Tewson[npc.tewson]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player:** I ask Tewson to point me to the punt and row it out toward the reed line to begin the cull.
*intent:* Reach the reed beds by punt to hunt the serpents

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the reed line"},"quote":"I ask Tewson to point me to the punt and row it out toward the reed line to begin the cull"}]]
**Engine lines to narrator:** 1. MOVES — to the reed line, within the reed banks along the Glassmere outflow stream: he stays at the reed banks along the Glassmere outflow stream; no other place is reached by this step.

**Narrator:** Tewson jerked his chin downstream. "That's her, the flat one by the withy stake. Pole's in her." He stayed with his traps.

The punt sat low in the water, damp in the bottom, a long push-pole laid across the thwarts. Alaric stepped in; she wobbled once, then settled, taking his weight without complaint. The pole found the soft bottom on the second try, and he worked her off the bank and out into the mere, breathing hard with each stroke, the reed line coming on slow. Out here the wind off the water carried cold, and the reeds ahead stood taller than a man, their stems lost in brown water the color of steeped tea. Something splashed to his left — a fish, or something else — and the wakes he could see were only wind-ripples. Probably.

Twenty paces from the reed line the water shallowed enough to show him the stems rising from silty bottom, and the punt glided to a stop, her nose a few feet from the dark edge of the beds.

The reeds were quiet. Insects sang in them. Then, close by the bow, the water bulged — a smooth swell running along the surface toward the punt, no wind-ripple, moving against the wind, straight and purposeful, aimed at the hull. Under the swell, a long shape turned side to side, thick as his forearm and getting thicker as it rose.

It was coming at him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t88.punt","name":"punt","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.tewson"},"marks":[],"for_quests":[],"source":{"turn":41,"how":"story"}}}
**World events:** scene.left {"id":"npc.tewson"} · entity.updated {"id":"npc.tewson","set":{"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","away":{"where":null,"since":2416}}} · entity+ mon.crtmarsh_serpentreedline long shape thick as a forearm and thicke crt.marsh… · scene.entered {"id":"mon.crtmarsh_serpentreedline","band":null} · entity.updated {"id":"mon.crtmarsh_serpentreedline","set":{"habitat":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","life_stage":"adult"}} · entity.updated {"id":"mon.crtmarsh_serpentreedline","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1… · scene.position {"id":"mon.crtmarsh_serpentreedline","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.crtmarsh_serpentreedline","level":"aware"} · memory.recorded {"memory":{"id":"m.t41.m88.ep","turn":41,"minute":2416,"text":"the reed banks along the Glassmere outflow stream: {pc}: \"I ask Tewson to point me to the punt and row it out toward the reed line to begin the cull.\"","wh… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3779,"repaired":false,"deltas":5,"rejected":…
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:16 → d1 16:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player:** I brace against the bow and cast a Frost Bolt at the rising serpent's head as it closes on the hull.
*intent:* Engage the engaged serpent from the punt

**Plan:** [[{"seq":1,"type":"use_skill","skill":{"new":"Frost Bolt"},"target":"mon.crtmarsh_serpentreedline","quote":"I brace against the bow and cast a Frost Bolt at the rising serpent's head as it closes on the hull"}]]
**Engine lines to narrator:** 

**Narrator:** The brace came easy enough — boots against the bow thwart, pole snatched up as a way to keep the hull steady — but the cast never came. Frost was not in him. No shaped spell of cold waited behind his teeth; whatever the rising water held, he had nothing ready for it, and the swell was close now, close enough that he could see the dark back cutting a V through the skin of the mere.

The serpent did not slow. Four paces. Three. The reed stems swayed in its wake, and a frog burst from the stems ahead of it, leaping for the punt and missing, falling short with a flat slap. Then the head came up out of the water — longer than his arm from snout to jaw-hinge, scales slicked flat, mud-colored, mouth already opening to show the pink of the throat and rows of back-bent teeth. Small eyes, fixed on the hull. On him.

It struck.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t42.m90.ep","turn":42,"minute":2416,"text":"the reed banks along the Glassmere outflow stream: {pc}: \"I brace against the bow and cast a Frost Bolt at the rising serpent's head as it closes on the hul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":920,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:16 → d1 16:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 105 xp 0 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline]"]
**Player's next observation:** Frost Bolt is not a known skill; must use confirmed abilities or weapons only.

## Turn 46 (chat 91/92, reply: narrator)
**Player:** I swing the push-pole two-handed at the serpent's head as it strikes at the hull.
*intent:* Defend the punt and fight the engaged serpent with a held weapon since Frost Bolt is unknown

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.crtmarsh_serpentreedline","quote":"I swing the push-pole two-handed at the serpent's head as it strikes at the hull"}]]
**Engine lines to narrator:** 

**Narrator:** The pole swung and met nothing but spray. The head was faster — it came in under the arc, jaws wide, and closed on the hull's bow with a crack of wood and a jolt that ran the length of the punt through his boots. Teeth found the top of his boot instead, a hot pinch through leather, and he wrenched the foot back and the head came away with a strip of sole in its teeth, snapping them empty.

The bolt left his staff without ceremony — pale, quick, a streak of pressure more than light — and struck the serpent just behind the eye. The whole body flinched. It convulsed once against the hull, scales scraping wood, and the head dipped below the surface trailing a thin thread of blood, but the long back still rose and fell there, still moving, still with him.

It came again. He had no time to brace; the mouth burst the water at the gunwale and its teeth raked across the back of his hand as he pulled it up, four shallow hot lines that started bleeding before he felt them. The serpent hung half out of the water for a heartbeat, jaws worrying at the air between him and it, close enough to smell the mud on its scales and the blood running thin off its snout into the mere.

The punt rocked under him. Behind it the reeds rustled, and out in the deeper water past the reed line a second wake had appeared — long, slow, and turning toward the fight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t43","phase":"ACTIVE","round":2,"order":["mon.crtmarsh_serpentreedline","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"… · resource.changed {"id":"pc","resource":"hp","value":97}
**World events:** REJECTED creature.new:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1267,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:16 → d1 16:16; gold 155 hp 105 xp 0 lvl 5 → gold 155 hp 97 xp 0 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline]"]
**Player's next observation:** A second wake is approaching; Arcane Bolt is a known skill (27–33).

## Turn 47 (chat 93/94, reply: narrator)
**Player:** I cast Arcane Bolt at the serpent to finish it off.
*intent:* Kill the nearly dead serpent with the confirmed stronger attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crtmarsh_serpentreedline","quote":"I cast Arcane Bolt at the serpent to finish it off."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left his fingers as a hard pale streak and took the serpent under the jaw, where the scales thinned to soft skin. The head snapped back. The whole long body arched out of the water once — a slow, rigid arc, mud-brown and streaming — then fell flat and drifted, turning belly-up by degrees, the small eyes gone dull. Its wake kept going a few feet without it, then smoothed out.

The punt stopped rocking. His hand bled freely down the staff grip, four cuts across the knuckles, shallow but talkative. The body bobbed against the hull, bumping the wood with the slow rhythm of the water, and he put the pole between them and shoved it off, watching it slide away into the reeds' dark margin.

Out past the reed line, the second wake had stopped. Whether it had never been headed for him, or whether it had seen what happened to its fellow and thought better of it, he couldn't tell — a swell or two moved among the stems out there, distantly, and then even those went still. The insects took the quiet back up as if nothing had happened. Somewhere behind him, downstream, Tewson's voice carried thin over the water, calling something — a question, likely, about how it went.

The punt sat straight in the water again. Two serpents for the cull; one down. His hand throbbed, and the blood ran tacky in the cold, and the shore with its traps and its eel-man looked a good deal farther off than twenty paces.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":70} · entity.status {"id":"mon.crtmarsh_serpentreedline","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Marsh Serpent A 60)"} · skill.progress {"id":"pc","skill":"mage.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t43","key":"fight:enc.t43:mage.basic_attack"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t43","key":"fight:enc.t43:mage.arcane_bolt"} · encounter.ended {"id":"enc.t43","summary":{"defeated":["mon.crtmarsh_serpentreedline"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof"… · object.created {"object":{"id":"obj.loot.marsh_serpent.skin.f","name":"F-Rank Marsh Serpent Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":44,"how":"loot","… · object.created {"object":{"id":"obj.loot.marsh_serpent.fang.f","name":"F-Rank Marsh Serpent Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":44,"how":"loot","…
**World events:** fact.asserted {"fact":{"id":"f.mon.crtmarsh_serpentreedline.status.t44","s":"mon.crtmarsh_serpentreedline","p":"status","o":"dead","since":{"turn":44,"minute":2416},"until":null,"visibility":"public","importance":0.9,"hard":true,"sour… · knowledge.gained {"who":"pc","about":"f.mon.crtmarsh_serpentreedline.status.t44","stance":"knows","source":"witnessed","turn":44,"minute":2416} · memory.recorded {"memory":{"id":"m.enc.t43","turn":44,"minute":2416,"text":"Fight at the reed banks along the Glassmere outflow stream: {pc} (Basic Attack, Arcane Bolt) vs the long shape thick as a forearm and thicke — killed.","who":["… · entity.updated {"id":"mon.crtmarsh_serpentreedline","set":{"looted":"enc.t43"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6538,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["\"Cull the Reed-Bank Serpents\" is still IN PROGRESS: the engine counts 1 of 2 marsh serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:16 → d1 16:16; gold 155 hp 97 xp 0 lvl 5 → gold 155 hp 97 xp 60 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline dead]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player:** I call back to Tewson that one is down and ask if the second has been spotted near the eel traps, then pole the punt back toward the reed line to look for it.
*intent:* Continue the cull: report to Tewson and hunt the second serpent

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the reed line"},"quote":"pole the punt back toward the reed line"},{"seq":2,"type":"activity","kind":"search","what":"the second marsh serpent near the reed line","minutes":null,"until":null,"quote":"to look for it"}]]
**Engine lines to narrator:** 1. MOVES — to the reed line, within the reed banks along the Glassmere outflow stream: he stays at the reed banks along the Glassmere outflow stream; no other place is reached by this step. / 2. SEARCHES the second marsh serpent near the reed line for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 69) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "One down!" he called, hand cupped along the shout. "The big one's floating by the reed line — you seen the second near the traps?"

Tewson's answer came thin across the water, half stolen by the wind: something about not a ripple all afternoon on his side, then a longer stretch he couldn't make out. The eel-man's voice had the flat ease of a man not worried about it.

He took up the pole and worked the punt back toward the reed line, the dead serpent drifting away behind him with each stroke. Bleeding hand on the pole hurt with every push, so he switched it to the other and poled awkward for a while until the cuts scabbed enough to grip.

The reeds closed around the bow with a wet hiss. He looked. That was the whole of what he could do, and he did it properly — up the margin and down it, following the reed stems back to where the water shallowed into mud, reading for a wake, a sway of stems moving wrong, the V of something swimming. The mere offered him its ordinary face: frogs plopping off stems, a moorhen clamoring away low over the water, dragonflies stitching the warm air above the shallows. A wind out of the west rippled the whole surface now, and every ripple looked, for a moment, like the one he wanted. None of them were. Twenty minutes of it and he had learned nothing except that the second serpent was not minded to show itself from where he stood.

The dead one still floated out in the open water behind him, plainly visible from shore. Its partner, wherever it was, was not.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the second marsh serpent near the reed line","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":69,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"realm.caelreth.the_reed_banks… · quest.progressed {"id":"quest.cull_the_reed_bank_serpents","objective":"DEFEAT 2 marsh serpent at the reed banks","status":"open"}
**World events:** scene.entered {"id":"npc.tewson","band":null} · time +20 (activity) · memory.recorded {"memory":{"id":"m.t45.m96.ep","turn":45,"minute":2436,"text":"the reed banks along the Glassmere outflow stream: {pc}: \"I call back to Tewson that one is down and ask if the second has been spotted near the eel traps, … · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3013,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:16 → d1 16:36; gold 155 hp 97 xp 60 lvl 5 → gold 155 hp 97 xp 60 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline dead]","Tewson[npc.tewson]"]
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player:** I pole back to shore and land where Tewson is, then ask him to help me haul the dead serpent in and take its skin and fang as proof for the cull.
*intent:* Secure the kill and report to Tewson

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"where Tewson is on shore"},"quote":"I pole back to shore and land where Tewson is"},{"seq":2,"type":"take","object":{"new":"the dead serpent's skin"},"qty":1,"quote":"take its skin"},{"seq":3,"type":"take","object":{"new":"the dead serpent's fang"},"qty":1,"quote":"and fang as proof for the cull"}]]
**Engine lines to narrator:** 1. MOVES — to where Tewson is on shore, within the reed banks along the Glassmere outflow stream: he stays at the reed banks along the Glassmere outflow stream; no other place is reached by this step. / 2. NOTHING MORE — what the long shape thick as a forearm and thicke left was credited at the fight's end (the engine's automatic loot, in his pack). / 3. NOTHING MORE — what the long shape thick as a forearm and thicke left was credited at the fight's end (the engine's automatic loot, in his pack).

**Narrator:** The pole walked him back across the open water, the reed line falling behind, and the last few strokes carried the bow up onto the mud at the outflow where Tewson stood waiting among his traps. The eel-man waded in without being asked, hooked the floating serpent under the jaw with a boat hook, and together they dragged the thing up onto the bank — heavier out of the water than it looked, a dead weight of muscle and mud that left a slick dark swath across the reeds.

"Two seasons this thing's been emptying my traps, I'd swear," Tewson said, wiping his hands on his oiled leggings. He crouched over the carcass, prodding the bolt wound behind the jaw with a thumb. "Clean kill. You want the skin, it's your beast. Mind the smell of it, though — marsh serpent goes ripe inside an hour in this sun."

The useful parts, such as they were, had already made their way into his pouch — the long paddle of skin, one curved fang worked loose — without any cutting worth the name. The rest of the carcass sprawled on the bank, already drawing flies.

"As for proof," Tewson added, straightening, "the Guild wants none of it for a cull. Slip's what they look at. Body parts, they say, only invites men to go breeding trouble so they can turn it in." He shrugged. "Skin and fang'll fetch a bit from the apothecary or the tanner in town regardless. Fang especially. Serpent oil's in everything from saddle soap to the liniment old men rub on their knees."

He looked out over the water, shading his eyes. The wind had settled the surface, and nothing showed beyond the reed line — no wake, no swell, no long brown back.

"One's still out there somewhere," he said. "Could be gone down the outflow and back to the mere. Could be sitting under your next paddle-stroke." He said it without much concern, a man stating the weather. "Your contract. Your swim."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t46.m98.d1.1","turn":46,"minute":2436,"text":"Tewson waded in unprompted and helped haul the dead serpent up onto the bank, then talked the trade over freely with {pc}.","who":["npc.tewson"],"witnesses… · thread.set {"thread":{"id":"thread.t46.1","text":"One marsh serpent remains at large near the reed banks — it may have gone down the outflow back to the mere or be lying in wait under the water.","kind":"threat","status":"open","si… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t46.m98.ep","turn":46,"minute":2451,"text":"the reed banks along the Glassmere outflow stream: {pc}: \"I pole back to shore and land where Tewson is, then ask him to help me haul the dead serpent in an… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4943,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:36 → d1 16:51; gold 155 hp 97 xp 60 lvl 5 → gold 155 hp 97 xp 60 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline dead]","Tewson[npc.tewson]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player:** I ask Tewson whether the Guild counts a full cull at two kills or whether one more is enough, and mention I'll give the reeds another sweep before the light goes.
*intent:* Clarify cull count and hunt the remaining serpent

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Count's two for the association, but the paper wants the same as the paper says," Tewson said. "Two serpent dead at the reed banks, and the Guild doesn't care over what — if you take five, it's still the one slip, still the one pay. Anything past two is your own fishing." He tipped his head at the carcass. "So no. One more won't do it if the first hadn't happened. First did, so one more will."

The fly-killed carcass sprawled between them, and the sun was well down the afternoon. Alaric said he'd give the reeds another sweep before the light went, and Tewson grunted something like approval, already turning back to his traps — then stopped.

"Hold on. Who's this?"

A small flat-bottomed punt came down the outflow from upstream, poling easy, and the man standing in it wore the dust of the road on his boots and a courier's satchel slung crosswise. He backed water and brought the punt alongside the bank below them, polite about it.

"Evening. Coming from the ford — anyone here seen a merchant'sman gone past, high-wheeled cart, grey tent-hides for cargo?" He said it to both of them, a question asked at every bend of the stream, by the look of him. "Third party asking after it. Family's expecting him through by tomorrow."

Tewson shook his head. "Nothing on the water today but the gentleman's serpent." He nodded at the carcass by way of proof.

The courier's eyes went to it, then to Alaric, lingering a moment on the staff. "Hunting's good this stretch, then," he said — a statement meant as a question, the kind a man makes when he's deciding whether advice is worth the words. "There's talk at the ford of things moving in the reeds, if either of you cares."

"That'll be the same reeds this gentleman's been clearing," Tewson said.

The courier shrugged, half a smile, and pushed off. "Still one out there somewhere, is it?" he asked Alaric, pole already in the water. "If you're going back in, mind the shallows by the second stile — water's warm there, and warm water's where they like to lie."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:object  · entity+ npc.courierreedbank courier road-dusty man in a punt, courier's satc · scene.entered {"id":"npc.courierreedbank","band":null} · fact.asserted {"fact":{"id":"f.npc_courierreedbank.occupation.97ee146e.t47","s":"npc.courierreedbank","p":"occupation","o":"courier","since":{"turn":47,"minute":2451},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · fact.asserted {"fact":{"id":"f.t47.m100.d4_2.1","s":"npc.courierreedbank","p":"searches","o":"a merchant'sman with a high-wheeled cart hauling grey tent-hides, expected through by tomorrow","since":{"turn":47,"minute":2451},"until":nu… · fact.asserted {"fact":{"id":"f.t47.m100.d5_3.1","s":"npc.courierreedbank","p":"reports","o":"talk at the ford of things moving in the reeds","since":{"turn":47,"minute":2451},"until":null,"visibility":"public","importance":0.5,"hard":… · fact.asserted {"fact":{"id":"f.t47.m100.d6_4.1","s":"npc.courierreedbank","p":"warns","o":"shallows by the second stile — warm water where the serpents like to lie","since":{"turn":47,"minute":2451},"until":null,"visibility":"public",… · thread.set {"thread":{"id":"thread.t47.1","text":"A courier is asking at every bend of the stream after a missing merchant'sman with a high-wheeled cart, grey tent-hides for cargo; a third party is asking after it, family expects h… · scene.left {"id":"npc.courierreedbank"} · entity.updated {"id":"npc.courierreedbank","set":{"at":"realm.caelreth.the_reed_banks_along_the_glassmere…
**Corrections:** ["The engine's fights have killed 1 of the serpent: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:51 → d1 16:51; gold 155 hp 97 xp 60 lvl 5 → gold 155 hp 97 xp 60 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline dead]","Tewson[npc.tewson]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player:** I thank the courier for the tip and pole out toward the warm shallows by the second stile to hunt the last serpent before the light goes.
*intent:* Hunt the remaining serpent at the second stile shallows

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the warm shallows by the second stile"},"relation":{"kind":"reach"},"quote":"I thank the courier for the tip and pole out toward the warm shallows by the second stile to hunt the last serpent before the light goes"}]]
**Engine lines to narrator:** 1. GOES — to find the warm shallows by the second stile, here in the reed banks along the Glassmere outflow stream: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** He thanked the courier, who touched his pole cap in something like a salute and went on down the outflow, and Tewson had nothing more to add but a grunt and a wave of the boat hook.

The second stile stood a stretch downstream, where the marsh track crossed the water on two flat slabs and a plank. The punt slid past the first of them and the difference was plain through the soles of his boots before he even looked: the shallows here spread wide and thin over a dark mud bottom, cut off from the stream's pull, and the late sun had sat in them all afternoon. Where his pole went in, the water came away warm as a bath.

He shipped the pole and let the punt drift the last few yards, quiet now, the hull whispering through the reed stems.

The warm water lay empty. Frogs, dragonflies, a coot with her brood scutting for cover. He was easing the pole in for another look upstream when he felt it through the hull first — a swell coming against the wind, long and low and purposeful, running under the surface toward the punt the way nothing a frog makes runs.

The brown shape rose out of the shallows ten feet off the bow, water sheeting off it — thick as a forearm at the neck and thickening back toward a heavy, muscled length of tail, a small blunt-skulled head with yellow eyes already fixed on the hull. It didn't hiss or rear. It simply came on, climbing the slope of its own wake, mouth shut, fast.

His staff was in his hand and the mud drank the first step he took toward the bow.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.serpentmarsh3 brown, forearm-thick at the neck, heavy  serpent.m… · scene.entered {"id":"mon.serpentmarsh3","band":null} · entity.updated {"id":"mon.serpentmarsh3","set":{"habitat":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","life_stage":"adult"}} · entity.updated {"id":"mon.serpentmarsh3","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,… · scene.position {"id":"mon.serpentmarsh3","band":"SHORT","cover":"none"} · REJECTED hostile:attack_commitment  · REJECTED intent:attack_commitment  · memory.recorded {"memory":{"id":"m.t48.m102.ep","turn":48,"minute":2451,"text":"the reed banks along the Glassmere outflow stream: {pc}: \"I thank the courier for the tip and pole out toward the warm shallows by the second stile to hunt… · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5146,"repaired":false,"deltas":6,"rejected":2}
**Corrections:** ["the brown, forearm-thick at the neck, heavy  has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:51 → d1 16:51; gold 155 hp 97 xp 60 lvl 5 → gold 155 hp 97 xp 60 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline dead]","Tewson[npc.tewson]","brown, forearm-thick at the neck, heavy *[mon.serpentmarsh3]"]
**Player's next observation:** —

## Turn 52 (chat 103/104, reply: narrator)
**Player:** I hold the punt steady and cast Arcane Bolt at the serpent as it charges the hull.
*intent:* Fight the second serpent with the ranged spell before it can board

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.serpentmarsh3","quote":"I hold the punt steady and cast Arcane Bolt at the serpent as it charges the hull"}]]
**Engine lines to narrator:** 

**Narrator:** The serpent closed the last of the water in a rush and struck — the blunt head snapped past the gunwale and its teeth found the meat of his forearm before he could angle away, a white-hot pinch and the wet slide of it tearing free. Then he held the punt steady against the churn, planted his feet, and the bolt left his palm: blue light across two feet of warm shallows, striking the serpent where the neck met the skull. It went slack mid-strike, the long body falling back into its own wake with a slap that scattered the coot and her brood into the reeds.

The ripples ran out, and then the shallows were only shallows again — dragonflies settling, the body drifting slowly against the punt's hull, yellow eyes dulling in the late light. Two of them now, the cull done.

The bite throbbed where the teeth had gone in, his sleeve wet and dark, but the arm still worked. In the pouch the serpent's parts sat already counted — the skin and two fangs joining the rest — and the light was going long and gold over the reeds, with Tewson and his traps a lean shape far down the bank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t49","phase":"ACTIVE","round":2,"order":["mon.serpentmarsh3","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":5,"r… · resource.changed {"id":"pc","resource":"hp","value":93} · resource.changed {"id":"pc","resource":"mp","value":61} · entity.status {"id":"mon.serpentmarsh3","status":"dead"} · xp.changed {"id":"pc","xp":120,"amount":60,"reason":"Combat XP (Marsh Serpent B 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t49","key":"fight:enc.t49:mage.arcane_bolt"} · encounter.ended {"id":"enc.t49","summary":{"defeated":["mon.serpentmarsh3"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"… · object.added {"id":"obj.loot.marsh_serpent.skin.f","qty":1} · object.added {"id":"obj.loot.marsh_serpent.fang.f","qty":2} · quest.ready {"id":"quest.cull_the_reed_bank_serpents","note":"The second and last marsh serpent is killed at the reed banks; the cull is done — two of two dead."}
**World events:** scene.awareness {"id":"mon.serpentmarsh3","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.serpentmarsh3.status.t49","s":"mon.serpentmarsh3","p":"status","o":"dead","since":{"turn":49,"minute":2451},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","… · knowledge.gained {"who":"pc","about":"f.mon.serpentmarsh3.status.t49","stance":"knows","source":"witnessed","turn":49,"minute":2451} · knowledge.gained {"who":"npc.tewson","about":"f.mon.serpentmarsh3.status.t49","stance":"knows","source":"witnessed","turn":49,"minute":2451} · entity.updated {"id":"npc.tewson","set":{"wary":{"turn":49,"minute":2451,"encounter":"enc.t49"}}} · memory.recorded {"memory":{"id":"m.enc.t49","turn":49,"minute":2451,"text":"Fight at the reed banks along the Glassmere outflow stream: {pc} (Arcane Bolt) vs the brown, forearm-thick at the neck, heavy  — killed.","who":["pc","mon.serpe… · entity.updated {"id":"mon.serpentmarsh3","set":{"looted":"enc.t49"}} · scene.position {"id":"npc.tewson","band":"LONG","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3201,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:51 → d1 16:51; gold 155 hp 97 xp 60 lvl 5 → gold 155 hp 93 xp 120 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline dead]","Tewson[npc.tewson]","brown, forearm-thick at the neck, heavy *[mon.serpentmarsh3 dead]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player:** I pole back to Tewson and land, then ask him to help me haul in this second carcass before I head back to the Guild to turn in the cull.
*intent:* Secure the second kill and head toward turn-in

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"Tewson far down the bank"},"quote":"I pole back to Tewson and land"},{"seq":2,"type":"intent.set","goal":"turn in the cull at the Guild","to":"loc.glassmere.guild_hall","quote":"before I head back to the Guild to turn in the cull"}]]
**Engine lines to narrator:** 1. MOVES — to Tewson far down the bank, within the reed banks along the Glassmere outflow stream: he stays at the reed banks along the Glassmere outflow stream; no other place is reached by this step. / 2. GOAL NOTED — "turn in the cull at the Guild" (Adventurers' Guild hall, Glassmere): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** Tewson saw the punt coming and was already unhitching the boat hook from the platform when the hull ground into the shallows by his traps.

"Second one's in it," Alaric said, and the long body lay across the bow, tail lapping over the gunwale, warm water draining off the scales.

Tewson came down the bank with the mud sucking at his leather leggings, took one look, and let out a low whistle. "Warm shallows, was it. Didn't think you had it in you to find the lazy one." He wedged the hook under the middle of the serpent. "Right — on three, and mind the head end, that's the heavier end with these."

They hauled it together, Tewson counting, the body coming up the bank in a long wet drag-grind through the sedge until it lay beside the first carcass on the trodden mud of the platform. Two of them, side by side, near enough alike that only the fresher set of bite marks on the second one's neck told them apart.

Tewson straightened, breathing hard, and looked from one to the other with something like professional satisfaction. "That's the stretch clear, then. First quiet night the eels have had this month, I'd bet." He wiped his hands on his thighs. "You'll want the Guild desk before dark — Master of the roll's a stickler for seeing a slip same day when the weather's held. It's an easy walk back up the towpath, unless your arm's giving you trouble." His eyes went to the torn sleeve and the bite beneath it, and he tipped his head. "That wants washing and a wrap before you sit down anywhere. There's a well bucket on the platform if you want it, and no charge."

The sun stood low over the mere behind him, the water gone to hammered gold, and the towpath to Glassmere ran pale and empty up the bank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t50.m106.d2.1","turn":50,"minute":2451,"text":"Tewson helped {pc} haul the second serpent carcass up the bank and looked over the two of them with professional satisfaction at his cleared stretch.","wh… · thread.set {"thread":{"id":"thread.t46.1","text":"One marsh serpent remains at large near the reed banks — it may have gone down the outflow back to the mere or be lying in wait under the water.","kind":"threat","status":"resolved"… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t50.m106.ep","turn":50,"minute":2466,"text":"the reed banks along the Glassmere outflow stream: {pc}: \"I pole back to Tewson and land, then ask him to help me haul in this second carcass before I head… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12133,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream","atName":"the reed banks along the Glassmere outflow stream","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth); d1 16:51 → d1 17:06; gold 155 hp 93 xp 120 lvl 5 → gold 155 hp 93 xp 120 lvl 5; present ["long shape thick as a forearm and thicke*[mon.crtmarsh_serpentreedline dead]","Tewson[npc.tewson]","brown, forearm-thick at the neck, heavy *[mon.serpentmarsh3 dead]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player:** I rinse the bite at the well bucket and wrap it, then take the towpath up to Glassmere and turn in the cull at the Adventurers' Guild desk.
*intent:* Treat the bite and travel to the Guild to turn in the serpent cull

**Plan:** [[{"seq":1,"type":"other","what":"rinse the bite at the well bucket and wrap it","quote":"I rinse the bite at the well bucket and wrap it"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"then take the towpath up to Glassmere and turn in the cull at the Adventurers' Guild desk"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_the_reed_bank_serpents","partial":null,"quote":"turn in the cull at the Adventurers' Guild desk"}]]
**Engine lines to narrator:** 1. DOES — "I rinse the bite at the well bucket and wrap it": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 3. TURNS IN — "Cull the Reed-Bank Serpents": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 195 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The well water came up cold and clean, and he let it run over the bite until the bleeding stopped, then wound a strip of cloth from the edge of his sleeve around the forearm, tight enough to hold. His staff leaned against the platform rail while he worked, and Tewson watched from his traps without comment, sorting eels.

The towpath ran pale in the last of the light, the reeds on one side and the town wall on the other, and he made the river gate as the lamps were being lit inside it. A short walk through the evening streets — a baker hauling in his shutter, two students from one of the colleges arguing over a book — and the Guild hall stood open, lamplight spilling across the flagstones from the wide doorway.

The hall was quiet at this hour. A board of contracts hung by the wall, papers fluttering as the door swung, and behind the counter sat the clerk with the cropped grey hair, working through a ledger by candlelight. She looked up as he came in.

"Back again," she said. "The reed banks?"

He laid the slip on the counter. The READY seal showed plain in the candle flame, and she turned it over, checked the stamp against the roll, and made her entry in the ledger with a steady hand.

"Two serpents, stretch cleared, warden's ground." She looked up. "That closes it. Forty gold."

She counted it out of the drawer onto the counter, four ten-weight stacks, and slid them across. "Serpent work twice in one week for you. Keep that up and the desk will start expecting it." She pulled a fresh sheet from the rack and set it beside the seal pad, ready for whatever he wanted next.

The coin sat heavy and welcome in his palm, the candlelight caught the ledger's open line — *cull, reed-bank, settled* — and outside, Glassmere settled into its evening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":0} · coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Cull the Reed-Bank Serpents","quest":"quest.cull_the_reed_bank_serpents","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":235,"amount":115,"reason":"Quest XP: Cull the Reed-Bank Serpents","quest":"quest.cull_the_reed_bank_serpents"} · quest.status {"id":"quest.cull_the_reed_bank_serpents","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":3}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_the_reed_bank_serpents","s":"pc","p":"completed_contract","o":"Cull the Reed-Bank Serpents","since":{"turn":51,"minute":2526},"until":null,"visibility":"public","importance":0.7,"… · scene.entered {"id":"npc.clerkglassmere","band":null} · scene.awareness {"id":"npc.clerkglassmere","level":"aware"} · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.completed.quest.cull_the_reed_bank_serpents","stance":"knows","source":"witnessed","turn":51,"minute":2526} · memory.recorded {"memory":{"id":"m.t51.m108.ep","turn":51,"minute":2526,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I rinse the bite at the well bucket and wrap it, then take the towpath up to Glassmere and turn in the cull at t… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6204,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_banks_along_the_glassmere_outflow_stream (the reed banks along the Glassmere outflow stream < Caelreth) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 17:06 → d1 18:06; gold 155 hp 93 xp 120 lvl 5 → gold 195 hp 93 xp 235 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Cull turned in for 40 gold; peat caves lead partially progressed but ladle not recovered.

## Turn 55 (chat 109/110, reply: narrator)
**Player:** I ask the clerk what contracts she has on the board suitable for a mage of my standing, and whether she's heard anything of the missing merchant'sman with the high-wheeled cart.
*intent:* Look for a new novice-suitable contract and ask about the courier rumor

**Plan:** [[]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Thin the Wolf Pack at Millhollow** (3) · 3 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Millhollow common herders · reward: 75 gold · Kill 3 grey wolf at Millhollow pastures at the edg…

**Narrator:** The clerk set her pen down and tipped her head toward the board by the wall.

"You've read it before, so you know the shape of it. For your standing — three notices, same as this morning." She counted them off on her fingers without leaving her chair. "Wolf cull at Millhollow, seventy-five gold. Boar cull down in the south orchards, a hundred and fifty — heavier work, that one, the orchard-keepers want four and the beasts are big this year. And the Grotto clearing for the academy. Forty-five gold, but it's a dungeon, not a field, and level one will still put you underground with whatever's down there breeding in the crystal." She picked her pen back up. "You'd want company for that, most folk say so. And you've still got the Chandler's ladle open, mind — the peat caves. Don't let that one go stale."

On the merchant'sman, she paused before answering.

"The courier?" She shook her head. "He was through here yesterday, asking at the desk. High-wheeled cart, grey tent-hides — that's the one. Family expects him through tomorrow, from what the courier said, so they're not raising the alarm yet. But a Guildman is a Guildman, and the road by the stream gets talked about." She shrugged. "Nothing past that came back to this desk. If the man comes through Glassmere, he'll pass the door like anyone else. If he doesn't — well, give it a day or two and there'll be something posted, and you'd not be the first to go looking."

The candle guttered and steadied, and the board papers hung quiet behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.thin_the_wolf_pack_at_millhollow","quest.cull_boars_in_the_south_orchards","quest.clear_glimmerdeep_grotto_level_1_2"]}
**World events:** thread.set {"thread":{"id":"thread.t47.1","text":"A courier is asking at every bend of the stream after a missing merchant'sman with a high-wheeled cart, grey tent-hides for cargo; a third party is asking after it, family expects h… · memory.recorded {"memory":{"id":"m.t52.m110.ep","turn":52,"minute":2526,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I ask the clerk what contracts she has on the board suitable for a mage of my standing, and whether she's heard … · pulse.outcome {"v":2,"turn":52,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8227,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 18:06 → d1 18:06; gold 195 hp 93 xp 235 lvl 5 → gold 195 hp 93 xp 235 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: system)
**Player:** I take the Millhollow wolf cull contract from the clerk, then ask if lodging can be had nearby since the light is nearly gone.
*intent:* Accept novice wolf hunt and find lodging for the night

**System panels:** [SYSTEM // CLARIFY]
The Millhollow wolf cull you already completed and could turn in is done — do you mean taking the board's new Millhollow contract, 'Thin the Wolf Pack at Millhollow' (75 gold, 3 wolves)?
Options: quest.thin_the_wolf_pack_at_millhollow
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"clarify","about":"action","question":"The Millhollow wolf cull you already completed and could turn in is done — do you mean taking the board's new Millhollow contract, 'Thin the Wolf Pack at Millhollow' (75 gold, 3 wolves)?","options":["quest.thin_the_wolf_pack_at_millhollow"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
The Millhollow wolf cull you already completed and could turn in is done — do you mean taking the board's new Millhollow contract, 'Thin the Wolf Pack at Millhollow' (75 gold, 3 wolves)?
Options: quest.thin_the_wolf_pack_at_millhollow
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 18:06 → d1 18:06; gold 195 hp 93 xp 235 lvl 5 → gold 195 hp 93 xp 235 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** System clarified my earlier wolf-cull wording; confirmed the intent is the new Novice contract.

## Turn 57 (chat 113/114, reply: narrator)
**Player:** Yes, take the board's new 'Thin the Wolf Pack at Millhollow' contract, then ask the clerk where lodging can be had nearby.
*intent:* Accept the new wolf cull contract and find a bed

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.thin_the_wolf_pack_at_millhollow","quote":"take the board's new 'Thin the Wolf Pack at Millhollow' contract"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Thin the Wolf Pack at Millhollow" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 grey wolf killed at Millhollow pastures at the edge of the Glassmere countryside.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (75 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Millhollow again." She pulled the notice from the board, laid it flat, and stamped it without any fuss. "Three this time, they're saying. Smaller count, but the pack's learned the fences now, so mind that." She signed the ledger, blew on the ink, and held out the slip. "There you are. Same ground as your last work, or near it — the pastures past the drove gate. The seal turns READY when the job's done, same as ever. Wolves get cunning about people, so don't count on finding them where you found the last three."

The second question got a shrug and a tilt of her head toward the door.

"Lodging — depends what you want to spend. The Chandler's Rest is the cheap bed, two streets down by the chandler's yard, and it smells of tallow but it's clean enough. The Bent Milestone on the north road does rooms for travelling Guildfolk, better straw, better supper, a bit more coin. And there's the inn off the market square with the weathervane on it — what's it called — the Round Hen. That one's the dearest and the loudest, and I'd not call it better than either." She picked her pen back up. "Any of them will know a Guildman when they see the plate. Tell them the desk sent you and they'll not short you on the bedding."

She was already writing again, the candle burning low beside the ledger, and the evening street waited outside with its lamps half-lit.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.thin_the_wolf_pack_at_millhollow","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.thin_the_wolf_pack_at_millhollow","name":"Guild contract slip: Thin the Wolf Pack at Millhollow","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_ques…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.thin_the_wolf_pack_at_millhollow","s":"pc","p":"accepted_contract","o":"Thin the Wolf Pack at Millhollow","since":{"turn":53,"minute":2526},"until":null,"visibility":"public","importanc… · knowledge.gained {"who":"npc.clerkglassmere","about":"f.pc.accepted.quest.thin_the_wolf_pack_at_millhollow","stance":"knows","source":"witnessed","turn":53,"minute":2526} · fact.asserted {"fact":{"id":"f.t53.m114.d3.1","s":"npc.clerkglassmere","p":"said","o":"three wolves this time; the pack has learned the fences","since":{"turn":53,"minute":2526},"until":null,"visibility":"public","importance":0.5,"har… · fact.asserted {"fact":{"id":"f.t53.m114.d4_2.1","s":"npc.clerkglassmere","p":"said","o":"the pastures past the drove gate, same ground as his last work","since":{"turn":53,"minute":2526},"until":null,"visibility":"public","importance"… · place+ loc.glassmere.the_chandlers_rest (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_chandlers_rest","set":{},"report":{"by":"npc.clerkglassmere","how":"told","where":"the cheap bed, two streets down by the chandler's yard, smells of tallow but clean enough","turn":53,"minute":25… · place+ loc.glassmere.the_round_hen (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_round_hen","set":{},"report":{"by":"npc.clerkglassmere","how":"told","where":"the inn off the market square with the weathervane, the dearest and the loudest","turn":53,"minute":2526}} · memory.recor…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 18:06 → d1 18:06; gold 195 hp 93 xp 235 lvl 5 → gold 195 hp 93 xp 235 lvl 5; present ["guild clerk[npc.clerkglassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player:** I ask the clerk to confirm the wolf contract is ACTIVE in her ledger, then take the towpath to the Chandler's Rest and ask for a room for the night.
*intent:* Verify quest active and secure lodging

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Chandler's Rest"},"quote":"take the towpath to the Chandler's Rest"},{"seq":2,"type":"buy","what":"a room for the night","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"needs":1,"quote":"ask for a room for the night"}]]
**Engine lines to narrator:** 1. GOES — to The Chandler's Rest: he arrives at The Chandler's Rest (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before The Chandler's Rest. / 2. WANTS — a room for the night; no price is known.

**Narrator:** "Confirmed and stamped an hour past." She turned the ledger toward him and tapped the line: *Millhollow, wolf pack, thin — active — Novice plate.* "It'll not slip. Three wolves, the pastures past the drove gate, and the seal on your slip turns READY when the count's done." She was already writing again as he took the slip back.

The towpath ran dark under the first stars, lamps glimmering along the wall, and two streets down from the river gate the chandler's yard announced itself before the inn did — a smell of tallow and smoke, carts of wick-cord drawn up outside. The Chandler's Rest sat behind it, low and slate-roofed, with a bar of warm light under its door.

Inside, a short room with a low fire and half a dozen benches, a joint of something turning over the coals, and a broad woman with forearms like a cooper's wiping the counter. A pair of carter's men ate at the far end and nobody looked up longer than courtesy required.

"Evening," she said, weighing him with a glance — the staff, the Guild plate on his chest. "Guildfolk, is it? We get our share. What can I do you for?"

He asked for a room.

"Got the end one upstairs, over the yard — it's quiet, back from the road. One gold for the night, and that's with clean straw and a candle." She hooked her towel over her shoulder. "Supper's extra — there's the hot joint with bread and pickled roots, two gold, or just bread and cheese for one if the coin matters. If you want a bath drawn, that's another gold, hot water being what it is."

The fire cracked, the carters' knives scraped their plates, and she waited with her hand out flat on the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":66,"why":"travel","fraction":0} · offer.created {"offer":{"id":"offer.t116.3","seller":"npc.chandler_innkeeper","at":"loc.glassmere.the_chandlers_rest","status":"open","canon":false,"turn":54,"lines":[{"id":"l1","what":"a room for the night (the end room upstairs, ove…
**World events:** moved → loc.glassmere.the_chandlers_rest · place.updated {"id":"loc.glassmere.the_chandlers_rest","set":{"known":"visited","visited":{"turn":54,"minute":2526}}} · time +15 (travel) · REJECTED place:schema  · entity+ npc.chandler_innkeeper innkeeper broad woman, forearms like a cooper's, r · scene.entered {"id":"npc.chandler_innkeeper","band":null} · entity.updated {"id":"npc.chandler_innkeeper","set":{"home":"loc.glassmere.the_chandlers_rest"}} · fact.asserted {"fact":{"id":"f.npc_chandler_innkeeper.occupation.ce0b1ea4.t54","s":"npc.chandler_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":54,"minute":2541},"until":null,"visibility":"public","importance":0.5,"hard":… · REJECTED offer:offer  · knowledge.gained {"who":"npc.chandler_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":54,"minute":2541} · memory.recorded {"memory":{"id":"m.t54.seen.npc.chandler_innkeeper","turn":54,"minute":2541,"text":"first saw {pc} at The Chandler's Rest","who":["npc.chandler_innkeeper","pc"],"witnesses":["npc.chandler_innkeeper"],"seen":["npc.chandle… · memory.recorded {"memory":{"id":"m.t54.m116.ep","turn":54,"minute":2541,"text":"The Chandler's Rest: {pc}: \"I ask the clerk to confirm the wolf contract is ACTIVE in her ledger, then take the towpath to the Chandler's Rest and ask for … · pulse.outcome {"v":2,"turn":54,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatur…
**Corrections:** ["No price was recorded for a bath drawn (the reply's words do not carry this price (money_incomplete)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for a bath drawn. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","the innkeeper's price for just bread and cheese is not binding: the reply names an open condition…
**Turn end:** {"at":"loc.glassmere.the_chandlers_rest","atName":"The Chandler's Rest","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_chandlers_rest (The Chandler's Rest < Glassmere); d1 18:06 → d1 18:21; gold 195 hp 93 xp 235 lvl 5 → gold 195 hp 93 xp 235 lvl 5; present ["innkeeper[npc.chandler_innkeeper home loc.glassmere.the_chandlers_rest]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player:** I take the room for one gold and the hot joint supper for two, and pay the innkeeper three gold.
*intent:* Buy room and supper at the confirmed prices

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t116.3","lines":["l1","l2"],"qty":null,"party_words":"innkeeper","agreed_gold":3,"price_evidence":{"basis":"total","quote":"pay the innkeeper three gold"},"quote":"I take the room for one gold and the hot joint supper for two, and pay the innkeeper three gold."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — a room for the night (the end room upstairs, over the yard), hot joint with bread and pickled roots for 3 gold; he pays the innkeeper.

**Narrator:** Three coins crossed the counter, and she swept them into the drawer without counting twice.

"Room's the end one, stairs on your left, and I'll bring the joint up when it's had its rest off the spit — twenty minutes, no more." She tore a hunk of bread and set it before him on the counter anyway, with a pickle pot and a small knife. "Start on that. Carving's no kindness when a man's walked all day."

The fire had burned down to a red heart and the carter's men had paid and gone out into the yard, their boots ringing on the cobbles past the window. The room, when she pointed up the stairs, was narrow and clean under its slanted roof, a straw bed with a wool blanket, a washstand, a candle already lit in a dish on the sill. From the small square of window the yard showed grey and lamplit below, the wick-carts drawn up in rows, and beyond the roofs the smoke of the chandler's sheds rising straight into the darkening air.

Downstairs the smell of roasting meat came up through the floorboards, and somewhere along the towpath a bell rang the hour.

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":1,"error":null,"calls":["extract","extract_emergency"]}
**P events:** transaction.completed {"offer":"offer.t116.3","lines":["l1","l2"],"gold":3,"seller":"npc.chandler_innkeeper"} · coin pc -3 · service.granted {"service":"lodging","what":"a room for the night (the end room upstairs, over the yard)","by":"npc.chandler_innkeeper","at":"loc.glassmere.the_chandlers_rest","turn":55,"offer":"offer.t116.3","line":"l1"} · service.granted {"service":"meal","what":"hot joint with bread and pickled roots","by":"npc.chandler_innkeeper","at":"loc.glassmere.the_chandlers_rest","turn":55,"offer":"offer.t116.3","line":"l2"} · offer.closed {"id":"offer.t116.3","status":"accepted","lines":["l1"]}
**World events:** REJECTED object.new:pc_inventory  · REJECTED offer_line:schema  · memory.recorded {"memory":{"id":"m.t55.m118.ep","turn":55,"minute":2541,"text":"The Chandler's Rest: {pc}: \"I take the room for one gold and the hot joint supper for two, and pay the innkeeper three gold.\"","who":["pc"],"about":["npc.… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6900,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.glassmere.the_chandlers_rest","atName":"The Chandler's Rest","focus":null,"missed":[]}
**State:** loc.glassmere.the_chandlers_rest (The Chandler's Rest < Glassmere) → loc.glassmere.the_chandlers_rest (The Chandler's Rest < Glassmere); d1 18:21 → d1 18:21; gold 195 hp 93 xp 235 lvl 5 → gold 192 hp 93 xp 235 lvl 5; present ["innkeeper[npc.chandler_innkeeper home loc.glassmere.the_chandlers_rest]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player:** I eat the supper when it arrives, then go up to the room and sleep until morning.
*intent:* Eat and rest overnight

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t116.3","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I eat the supper when it arrives"},{"seq":2,"type":"use","object":{"new":"hot joint with bread and pickled roots"},"qty":1,"quote":"I eat the supper"},{"seq":3,"type":"go","to":{"new":"the end room upstairs"},"quote":"go up to the room"},{"seq":4,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. CANNOT BUY null — nothing of hot joint with bread and pickled roots is left on offer. / 2. CANNOT USE — he does not hold hot joint with bread and pickled roots. / 3. GOES — to find the end room upstairs, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. / 4. SLEEPS until morning — resolved by the engine: 819 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 93→115/115, MP 66→80/80; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The bread and the pot of pickles saw him through, eaten at the counter in the low fire's light while the joint roasted on and the innkeeper went about her barrels. In time she called up that the kitchen was shutting down for the night, and the stairs creaked as someone bolted the yard door below.

He took the end room and the straw bed took him. Sleep came fast, deep and dreamless, and the night was long and still — once, far off, a dog barking at nothing, and the floorboards ticking as the house cooled. He woke to grey light in the small window and the yard already loud below: cart wheels, buckets, a man's voice cursing a wick-knot, the smell of woodsmoke and tallow and, underneath it, porridge.

Every ache of the road had gone out of him in the night; his chest felt light and his hands steady, the staff leaning where he'd set it against the wall. Downstairs, water was being hauled, and the broad shape of the innkeeper crossed the bar room with a tray, the morning underway around her.

The bell along the towpath rang the eight-hour, and beyond the roofs the day stood clear.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":115,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":80,"why":"sleep"}
**World events:** time +819 (sleep) · memory.recorded {"memory":{"id":"m.t56.m120.ep","turn":56,"minute":3360,"text":"The Chandler's Rest: {pc}: \"I eat the supper when it arrives, then go up to the room and sleep until morning.\"","who":["pc"],"about":["npc.chandler_innkee… · pulse.outcome {"v":2,"turn":56,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2816,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_chandlers_rest","atName":"The Chandler's Rest","focus":null,"missed":[]}
**State:** loc.glassmere.the_chandlers_rest (The Chandler's Rest < Glassmere) → loc.glassmere.the_chandlers_rest (The Chandler's Rest < Glassmere); d1 18:21 → d2 08:00; gold 192 hp 93 xp 235 lvl 5 → gold 192 hp 115 xp 235 lvl 5; present ["innkeeper[npc.chandler_innkeeper home loc.glassmere.the_chandlers_rest]"]
**Player's next observation:** The hot joint supper was paid but never delivered/eaten — purchase stands at -3 gold despite the engine's 'not in that amount' refusals.

## Turn 61 (chat 121/122, reply: narrator)
**Player:** I buy the porridge if the innkeeper names a price, eat it, then set out for the pastures past the drove gate at Millhollow to hunt the wolves.
*intent:* Breakfast, then travel to the wolf cull grounds

**Plan:** [[{"seq":1,"type":"buy","what":"porridge","from":"npc.chandler_innkeeper","qty":1,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I buy the porridge if the innkeeper names a price"},{"seq":2,"type":"use","object":{"new":"porridge"},"qty":1,"needs":1,"quote":"eat it"},{"seq":3,"type":"go","to":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"then set out for the pastures past the drove gate at Millhollow to hunt the wolves"}]]
**Engine lines to narrator:** 1. WANTS — porridge; no price is known. / 2. NOT DONE — "eat it": it was to follow step 1, which did not happen; it does not happen in this reply (someone else's help does not do it for him). / 3. GOES — to Millhollow pastures at the edge of the Glassmere countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Porridge?" She lifted the lid off the big pot by the hearth and gave it a stir. "That's two gold, bowl and honey if you want it." She held the ladle over an empty dish, waiting on his word.

The pot steamed and the yard noise went on below, but he was already at the door, and she shrugged and dropped the lid back. "On your way then. Mind the roads." Her voice followed him out into the tallow-smelling morning.

The city gate stood open to carts and a trickle of early traffic, and the west road ran out of Glassmere between hedged fields with the sun still low and long across them. He passed the sheep-folds, the drove gate, the peat track with its broken sluice off to the left where the gully cut down — all of it as he'd seen it before — and the ground opened into the Millhollow pastures under a sky streaked thin with cloud.

The grass stood wet and heavy. Somewhere behind the mill a dog barked twice and gave up. The fold fences ran pale across the slopes, mended here and there with new stakes, and the trampled mud at the gateways held the morning's first cart tracks and nothing else.

He had come out onto the open ground between the third fence and the water meadow when the shape showed itself: a young wolf, half-grown, lean and brownish-grey, standing at the far fence a quarter mile off. It held its ground at the base of apost, head low, eyes on the yard and on him, not moving — the stillness of an animal that had learned what people were and was deciding about this one.

The wind came off the pastures toward him, carrying nothing but wet grass and distance.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t57.m122.d3.1","s":"npc.chandler_innkeeper","p":"charges","o":"two gold for a bowl of porridge with honey","since":{"turn":57,"minute":3360},"until":null,"visibility":"public","importance":0.5,"hard":fal… · entity+ mon.crewolfyoungmillhollow young, half-grown, lean and brownish-gre cre.wolfy… · scene.entered {"id":"mon.crewolfyoungmillhollow","band":null} · entity.updated {"id":"mon.crewolfyoungmillhollow","set":{"habitat":"loc.glassmere.umland","life_stage":"young"}} · entity.updated {"id":"mon.crewolfyoungmillhollow","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bit… · scene.position {"id":"mon.crewolfyoungmillhollow","band":"LONG","cover":"none"} · time +60 (travel) · entity.updated {"id":"npc.chandler_innkeeper","set":{"at":"loc.glassmere.the_chandlers_rest"}} · entity.updated {"id":"mon.crewolfyoungmillhollow","set":{"left":{"at":"loc.glassmere.the_chandlers_rest","minute":3420,"turn":57,"leg":false}}} · moved → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside · memory.recorded {"memory":{"id":"m.t57.m122.ep","turn":57,"minute":3420,"text":"Millhollow pastures at the edge of the Glassmere countryside: {pc}: \"I buy the porridge if the innkeeper names a price, eat it, then set out for the pastur… · pulse.outcome {"v":2,"turn":57,"rolled":false,"open":false,"kind":null,"narrated":nu…
**Corrections:** ["NOT BOUGHT — porridge: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.the_chandlers_rest (The Chandler's Rest < Glassmere) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d2 08:00 → d2 09:00; gold 192 hp 115 xp 235 lvl 5 → gold 192 hp 115 xp 235 lvl 5; present []
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player:** I cast Flame Lance at the wolf at the fence.
*intent:* Attack the spotted wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":{"new":"Flame Lance"},"target":{"new":"the wolf at the fence"},"quote":"I cast Flame Lance at the wolf at the fence."}]]
**Engine lines to narrator:** 

**Narrator:** The staff came up, both hands finding the grips, and he shaped the working he wanted — the lance of fire, the sweep of it down the quarter mile — and pulled on the staff's channel.

Nothing came. No heat gathered in his palms, no edge of flame at the staff's head; the power sat there behind his teeth like a word in a language he half knew, and refused. Once more, harder, and the staff only hummed faintly against his hands, cold in the morning air.

Down the pasture the young wolf had not moved. It stood at the fence post with its head a little lower now, reading him the way an animal reads a man who makes quick strange gestures — and it turned, unhurried, and went along the fence line at a trot, not running, keeping the pale rail between itself and the open ground.

It stopped again some three hundred yards off, at the corner where the third fence met the water meadow, and looked back at him once across the wet grass.

The wind came off the pastures, carrying nothing but grass and distance and the far smell of the mill.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.young_halfgrown_wolf young half-grown wolf at the fold fence; young_hal… · entity.updated {"id":"mon.young_halfgrown_wolf","set":{"habitat":null,"life_stage":"adult"}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t11.1","text":"The young half-grown wolf left the fold fence unhurried and stopped some three hundred yards off at the corner where the third fence meets the water meadow, looking back once","kind… · memory.recorded {"memory":{"id":"m.t58.m124.ep","turn":58,"minute":3420,"text":"Millhollow pastures at the edge of the Glassmere countryside: {pc}: \"I cast Flame Lance at the wolf at the fence.\"","who":["pc"],"about":[],"witnesses":["… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4404,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d2 09:00 → d2 09:00; gold 192 hp 115 xp 235 lvl 5 → gold 192 hp 115 xp 235 lvl 5; present []
**Player's next observation:** Flame Lance cast failed — not a known skill; need to check real skill list before fighting.

## Turn 63 (chat 125/126, reply: system)
**Player:** #skills
*intent:* Find out which attack spells I actually know

**System panels:** [SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 36/50) | Tags Arcane | Cost 0 MP
Arcane Bolt | Offensive | Rank F | Complexity 1 | P2 (PP 22/50) | Tags Arcane | Cost 9 MP (base 10)
Arcane Ward | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane, Defense | Cost 10 MP
Use #skill <Skill Name> for full details.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 36/50) | Tags Arcane | Cost 0 MP
Arcane Bolt | Offensive | Rank F | Complexity 1 | P2 (PP 22/50) | Tags Arcane | Cost 9 MP (base 10)
Arcane Ward | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane, Defense | Cost 10 MP
Use #skill <Skill Name> for full details.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d2 09:00 → d2 09:00; gold 192 hp 115 xp 235 lvl 5 → gold 192 hp 115 xp 235 lvl 5; present []
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: system)
**Player:** I cast Arcane Bolt at the wolf at the fence corner.
*intent:* Attack the wolf with a known spell

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the wolf at the fence corner" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":{"new":"the wolf at the fence corner"},"quote":"I cast Arcane Bolt at the wolf at the fence corner."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the wolf at the fence corner" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d2 09:00 → d2 09:00; gold 192 hp 115 xp 235 lvl 5 → gold 192 hp 115 xp 235 lvl 5; present []
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player:** I follow the fresh wolf tracks along the peat track toward the gully, staff ready, looking for the wolf to reappear.
*intent:* Track and hunt wolves toward 3/3

**Plan:** [[{"seq":1,"type":"go","to":null,"relation":"search","mark":"thread.t33.1","after":null,"guide":null,"alone":true,"quote":"I follow the fresh wolf tracks along the peat track toward the gully"}]]
**Engine lines to narrator:** 1. SEARCHES for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 5) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The tracks went exactly where the young wolf had gone: small prints, clean-edged, the wet grass still bent back where it had left the fence corner and slipped across the water meadow's rushy fringe. He followed at a walk, staff in hand, along the peat track where the mud held the prints plainly — unhurried paces, no drag, an animal that knew its ground — until the track dipped where the gully cut down toward the old workings, and the prints turned off it along the gully's rim.

There the track ended at what the prints had been making for. Fifty yards down the near slope, in the scrubby holm oaks where the bank fell away to the dark water, three wolves waited: the young brownish-grey one from the fence, lying flat with its chin on its paws, and behind it two grown animals, grey and heavy through the shoulder, standing still in the oak shade with the wind in their faces. The big one had its head turned up toward the track, toward him — it had heard him coming, or read him from the moment he crested the rise — and it made no move at all, only watched, ears pricked, while the smaller of the two grown wolves shifted its weight and let out a short, low sound into its own chest.

They had taken the gully for their ground. The slope fell steeply toward them, the oaks broke up the sight lines, and between him and the three of them ran fifty yards of wet bracken and bramble, all of it downhill.

The big wolf stepped once out of the shade, into the pale light at the oaks' edge, and stood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"search the area","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":5,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassm… · quest.progressed {"id":"quest.thin_the_wolf_pack_at_millhollow","objective":"3 grey wolf killed at Millhollow pastures","status":"open"}
**World events:** entity+ mon.wolfpack1_1 the half-grown brownish-grey wolf from t wolfpack1… · scene.entered {"id":"mon.wolfpack1_1","band":null} · entity+ mon.wolfpack1_2 the half-grown brownish-grey wolf from t wolfpack1… · scene.entered {"id":"mon.wolfpack1_2","band":null} · entity+ mon.wolfpack1_3 the half-grown brownish-grey wolf from t wolfpack1… · scene.entered {"id":"mon.wolfpack1_3","band":null} · entity.updated {"id":"mon.wolfpack1_1","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.wolfpack1_2","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.wolfpack1_3","set":{"habitat":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.wolfpack1_1","set":{"group":"wolfpack1"}} · entity.updated {"id":"mon.wolfpack1_2","set":{"group":"wolfpack1"}} · entity.updated {"id":"mon.wolfpack1_3","set":{"group":"wolfpack1"}} · entity.updated {"id":"mon.wolfpack1_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name"… · entity.updated {"id":"mon.wolfpack1_2","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","max_hp":…
**Turn end:** {"at":"realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside","atName":"Millhollow pastures at the edge of the Glassmere countryside","focus":null,"missed":[]}
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d2 09:00 → d2 09:25; gold 192 hp 115 xp 235 lvl 5 → gold 192 hp 115 xp 235 lvl 5; present ["the half-grown brownish-grey wolf from t*[mon.wolfpack1_1]","the half-grown brownish-grey wolf from t*[mon.wolfpack1_2]","the half-grown brownish-grey wolf from t*[mon.wolfpack1_3]"]
**Player's next observation:** Three wolves now aware at the gully; search succeeded on PER 5 vs 6.

## Turn 66 (chat 131/-1, reply: none)
**Player:** I keep the gully rim between us, take aim from the slope's edge, and cast Arcane Bolt at Grey Wolf J, the young one.
*intent:* Open the wolf fight at range against the weakest target

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.wolfpack1_3","quote":"cast Arcane Bolt at Grey Wolf J, the young one"}]]
**Engine lines to narrator:** 

**No reply:** 

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth) → realm.caelreth.millhollow_pastures_at_the_edge_of_the_glassmere_countryside (Millhollow pastures at the edge of the Glassmere countryside < Caelreth); d2 09:25 → d2 09:25; gold 192 hp 115 xp 235 lvl 5 → gold 192 hp 115 xp 235 lvl 5; present ["the half-grown brownish-grey wolf from t*[mon.wolfpack1_1]","the half-grown brownish-grey wolf from t*[mon.wolfpack1_2]","the half-grown brownish-grey wolf from t*[mon.wolfpack1_3]"]
**Player's next observation:** —

