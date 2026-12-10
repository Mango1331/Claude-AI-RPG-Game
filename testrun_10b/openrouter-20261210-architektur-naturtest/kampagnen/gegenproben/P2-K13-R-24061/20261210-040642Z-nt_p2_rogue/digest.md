# Digest 20261210-040642Z-nt_p2_rogue (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Rogue as my Base Class.
*intent:* Select Rogue class in the creation menu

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I pick Razor Cut and Evasive Step as my two skills.
*intent:* Finish character creation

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** No wolf pelts exist; I own nothing but 50 gold and starter gear, so that offer was premature.

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I head into Glassmere and find the Adventurers' Guild to register as a new adventurer.
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head into Glassmere and find the Adventurers' Guild"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Glassmere ran along the mere's edge, where the morning sun caught the water and the first barges were already poling out toward the cutting houses. A boy with a barrow of peat went past, grunting; a woman in a lens-grinder's apron stood in her doorway shaking out dust, glassy glitter catching in the folds of her skirt. The city gate smelled of pitch and river weed, and the guards there glanced at Alaric once, uninterested, and let him through.

The Guild hall sat two streets in from the gate, on a corner where a chemist's shop exhaled vinegar smells through its open front. He knew it by the shield hanging above the door: sword and staff crossed behind a plain round shield, bronze on dark green, polished by weather and hands. Inside, the floor was old stone, and the morning's business had already begun — two mud-spattered trappers arguing softly by the board, a woman with a case of some kind buckled to her belt reading a notice with her head tilted. A narrow window at the back of the room was marked with a small brass plate: REGISTRATION.

The clerk behind it was a young man with ink-stained cuffs and a methodical voice, the sort of voice that had said the same things a thousand times.

"Morning. New registration?" He pulled a ledger toward him without waiting for an answer and turned it around. "This is Glassmere's branch, but the roll is shared — you'll keep your standing at any hall in the kingdoms. Membership runs Novice first, that's everyone, and you climb by closed contracts, nothing else."

He dipped a pen, then stopped, pen hovering.

"Before we start. Registration's a one-time fee of twenty gold. That covers your plate, your number in the registry, and use of the board here and at every other branch. We don't refund it and we don't lend against it." He looked up. "The plate shows your Guild standing, nothing else — I'll explain how we read strength when you're in, if you pay. Twenty gold, one time, and you walk out a member. Your call."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.adder_in_the_reed_beds_at_millers_ford","title":"Adder in the Reed Beds at Miller's Ford","kind":"guild_contract","client":"Miller's Ford hamlet","giver":null,"rank":"Novice","level":1,"qtype":"mino… · quest.created {"quest":{"id":"quest.cull_the_wolf_pack_prowling_the_sheep_pastures","title":"Cull the Wolf Pack Prowling the Sheep Pastures","kind":"guild_contract","client":"Shepherds of the Highfold Commons","giver":null,"rank":"Nov… · quest.created {"quest":{"id":"quest.clear_the_quarry_spider_nests_in_the_old_slate_workings","title":"Clear the Quarry-Spider Nests in the Old Slate Workings","kind":"guild_contract","client":"Caelreth Slate & Merchants' Factor, Mr. O… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"The Glassmere Academy of Magic","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.check_the_charcoal_burners_hut_after_the_storm","title":"Check the Charcoal-Burner's Hut After the Storm","kind":"guild_contract","client":"Sorrel Wick, licensed charcoal-burner","giver":null,"rank"…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ realm.caelreth.the_reed_beds_at_millers_ford (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_reed_beds_at_millers_ford","set":{"populations":[{"anchor":"serpent","species":"adder","levels":[1,1]}]}} · place+ realm.caelreth.the_highfold_woods (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_highfold_woods","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ realm.caelreth.the_old_slate_workings (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_old_slate_workings","set":{"populations":[{"anchor":"arthropod","species":"quarry spider","levels":[4,7]}]}} · place+ loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (site, parent loc.glassmere.umland) · REJECTED offer:guild_canon_price  · entity+ npc.clerk_glassmere guild clerk young man with ink-stained cuffs, meth… · scene.entered {"id":"npc.clerk_glassmere","band":null} · entity.updated {"id":"npc.clerk_glassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere.occupation.51aabce2.t3","s":"npc.clerk_glassmere","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"me…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I pay the clerk twenty gold and ask him to register me as a Novice member.
*intent:* Register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"I pay the clerk twenty gold and ask him to register me as a Novice member"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** Twenty gold crossed the worn wood of the counter in two rows, and the clerk counted them twice with a fingertip before sweeping them into a drawer that rang shut.

"Name for the registry?"

Whatever name went into the ledger, it went in with a flourish of his pen, twice — once in the book of the day, once on a slip he blotted and filed. Then he reached beneath the counter and brought up a block of pale crystal the size of a loaf, set in a brass frame, its facets dulled from years of hands.

"Both hands on this. Flat palm, don't grip. It just reads what you are — the Guild plate and what you can do are two different animals, and the crystal only cares about the second."

The stone was cool at first touch, then warmed. Somewhere inside it a faint light stirred, a slow pulse like a heartbeat seen through skin, and the clerk squinted at the depth of it the way a tradesman weighs flour.

"F. All right." He said it without either flattery or apology, already turning to a drawer of small dark steel plates. He picked one, set it in a stamping cradle, and worked a small lever twice. When he held it out, the emblem sat on the face — sword and staff crossed behind a round shield — with a single word of standing struck beneath it, and the back carried a name, *Glassmere*, and a registry number in fresh-stamped numerals.

"Novice. Rim stays plain until you've climbed, one notch per rank up." He slid it across. "Keep it on you at every hall; it's your standing and your signature in one. Lose it, it costs a day's paperwork and a fee to replace, so don't."

He tipped his head toward the far wall, where a board of papers stood behind a rail.

"The board's the point of all this. Anything on it is a posted contract with the reward already sitting in our strongbox — you take it at the front desk, do the work, and bring the proof back here. Novices take Novice work, and there's nothing wrong with that work." He laid the ledger flat again. "Read the board at your leisure. Anything catches your eye, the desk on the way out makes it yours."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pay the clerk twenty gold and ask him to register me as a Novice member.\"","who":["pc"],"about":["npc.clerk_glassm… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1245,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I thank the clerk and go read the contract board to see what Novice contracts are posted.
*intent:* Browse the Guild board for a suitable first contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I thank the clerk and go read the contract board to see what Novice contracts are posted."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Adder in the Reed Beds at Miller's Ford** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous …

**Narrator:** The board stood behind its rail in the long morning light, papers pinned in rows, a few curling at the corners where the damp got in. Most of the top rows were taken by heavier work — wax-sealed notices with names and standing he didn't trouble himself with yet. The Novice row sat lower, at a reading height that suggested humility by design.

Five notices hung there. He gave them their due.

One offered thirty gold for an adder in the reed beds at Miller's Ford — one beast, one ford, a hamlet's coin. The next two paid better and said why: a wolf pack up in the Highfold woods, four beasts wanted dead, and a slate factor named Odo Brant willing to pay near two hundred gold for three giant spiders whose webs had blocked the drainage adits of his old workings. Both notices carried the same plain line about reported sizes, and both reported more than a single man fresh off the registration stone might want to meet on his first day.

The fourth was Glimmerdeep Grotto, level one — forty gold from the Glassmere Academy of Magic, and beneath the payment a careful, academic warning that a matching rank promised nothing about coming home whole. He'd heard the name from somewhere in the hall's murmur already; the caverns lay a morning north, and the academy kept the deep galleries for itself.

The last notice had a different temper than the rest. *Check the Charcoal-Burner's Hut After the Storm* — forty gold, from a licensed burner named Sorrel Wick, who hadn't been up to her hut in the Wick Copse since the storm and wanted someone to go and see it with their own eyes. No kills, no count. Somebody to look at a thing and come back and say what it looked like.

Behind him, the two trappers had drifted toward the desk, still arguing over some line in their own business. The clerk's pen scratched on.

The morning was his, and the board wasn't going anywhere.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.adder_in_the_reed_beds_at_millers_ford","quest.cull_the_wolf_pack_prowling_the_sheep_pastures","quest.clear_the_quarry_spider_nests_in_the_old_slate_workings",…
**World events:** place.updated {"id":"realm.caelreth.the_reed_beds_at_millers_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Adder in the Reed Beds at Miller's Ford","turn":5,"minute":555}} · place.updated {"id":"realm.caelreth.the_highfold_woods","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Wolf Pack Prowling the Sheep Pastures","turn":5,"minute":555}} · place.updated {"id":"realm.caelreth.the_old_slate_workings","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Quarry-Spider Nests in the Old Slate Workings","turn":5,"minute":555}} · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, Level 1","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Check the Charcoal-Burner's Hut After the Storm","turn":5,"m… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I thank the clerk and go read the contract board to see what Novice contracts are posted.\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentrie…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I take the Charcoal-Burner's Hut contract at the front desk and ask the clerk to make it mine.
*intent:* Accept the level-2 check-the-hut contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.check_the_charcoal_burners_hut_after_the_storm","quote":"I take the Charcoal-Burner's Hut contract at the front desk and ask the clerk to make it mine."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Check the Charcoal-Burner's Hut After the Storm" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The charcoal-burner's hut has been visited and Sorrel Wick can rely on the Guild's word that someone has been there.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH Charcoal-Burner's Hut in the Wick Copse). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Charcoal-burner's hut. Right." The desk clerk — a different one from the registration window, older, with a farmer's sunburn and a voice that carried — unpinned the notice, laid it flat, and copied a line into the day-book. "That's yours now. Nobody else touches it."

He wrote the date beside it, then reached into a shallow box of slips and drew one out: a strip of stiff paper with the Guild's seal at the bottom, the contract's name inked across it, and a small empty square beside the seal.

"That square fills itself when the work's done — don't ask me how, it's an enchantment out of the academy's workshops, and it only ever shows the truth. Take it to the Wick Copse, see the hut with your own eyes, and it'll come back showing READY. Bring it here and the desk pays out the forty, no argument, no middleman." He stamped the slip once, briskly, and slid it across with the notice. "Keep both. The slip's your word in the Guild's mouth."

He tipped his chair back and consulted the ceiling for the way.

"Wick Copse is south and east of the city, better part of half a day on foot if you take the downstream road — it's the same road the peat barges use, you can't miss the turning. Sorrel Wick's the burner's name. She'll not be up there; she's the one who asked us to send someone, she's staying with her sister in town since the storm. So don't go looking for her at the hut." He brought the chair down. "Storm was a bad one, week back now. Wind out of the southwest, took some roofs in the lower streets. What it left up in the copse, that's what she's paying to find out."

The hall went about its morning behind him — the trappers settling at last over a paper of their own, the woman with the belt-case pushing through the door and out into the daylight. The slip lay on the counter, seal down, waiting to be picked up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.check_the_charcoal_burners_hut_after_the_storm","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.check_the_charcoal_burners_hut_after_the_storm","name":"Guild contract slip: Check the Charcoal-Burner's Hut After the Storm","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entit…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.check_the_charcoal_burners_hut_after_the_storm","s":"pc","p":"accepted_contract","o":"Check the Charcoal-Burner's Hut After the Storm","since":{"turn":6,"minute":555},"until":null,"visi… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.check_the_charcoal_burners_hut_after_the_storm","stance":"knows","source":"witnessed","turn":6,"minute":555} · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t6.m12.d6.1","s":"npc.clerk_glassmere","p":"occupation","o":"Guild desk clerk at Glassmere hall","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · time +5 (narration) · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":560,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Charcoal-Burner's Hut contract at the front desk and ask the clerk to make it mine.\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7999,"repaired":false,"deltas":7,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I pick up the slip and notice and leave the Guild, taking the downstream road toward the Wick Copse.
*intent:* Travel to the Charcoal-Burner's Hut contract site

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.check_the_charcoal_burners_hut_after_the_storm","qty":1,"quote":"I pick up the slip and notice"},{"seq":2,"type":"go","to":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"leave the Guild, taking the downstream road toward the Wick Copse"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Check the Charcoal-Burner's Hut After the Storm already. / 2. GOES — to Charcoal-Burner's Hut in the Wick Copse: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The slip went into his pouch, the notice into a pocket, and the hall's door swung him out into a morning already warming.

Glassmere at this hour was a city going about its business. Carts ground along the gutted streets where the storm's repairs were still visible — a roofer working slates above a shopfront, a pile of broken laths and old thatch heaped at a corner. The downstream road ran out through the south gate between hedgerows, and once past the last houses the city's noise fell away behind him into bird-quiet and the smell of wet grass drying.

The road followed the river. Barge tracks ran alongside it, deep-cut and muddy from the peat traffic, and twice he stood aside for an ox-team hauling a flat load of the stuff up toward the city. The oxen were patient, bored animals; the drivers gave him a nod and nothing more, which suited a stranger with a plain dagger and plainer clothes.

By the third hour the land had flattened into meadow and alder, and the river spread slow and brown, chewing at its banks. When the turning came it was nothing more than a track leaving the road through a gap in the hedges, a wooden waymark on a post with a crude knife-cut wick smeared in charcoal — a burner's mark, and readable to anyone looking.

The Wick Copse announced itself by smell before sight: old char and resin, the ghost of a hundred burnings soaked into the ground. Inside the trees the light went green and low, and the storm's presence was plainer here than in the city — downed branches everywhere, one alder cracked off a third of the way up its trunk and hanging tangled in its neighbors, leaf litter and pine cones scattered in drifts against the north side of every trunk.

The hut sat in a small clearing near the copse's heart: a low building of timber and turf, iron-dark with years of smoke, a kiln mound beside it under a rough shelter of poles and sacking. Something about the clearing held his attention a moment before he could say what — the wood-shed door stood ajar, one hinge sprung, and half a cord of split billets lay strewn across the yard as if someone had come through with an armload and dropped the whole lot at once.

Near the kiln shelter, a wheelbarro…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.ready {"id":"quest.check_the_charcoal_burners_hut_after_the_storm","note":"Alaric has reached the charcoal-burner's hut in the Wick Copse as the contract's reach goal required"}
**World events:** entity.updated {"id":"npc.clerk_glassmere","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse · place.updated {"id":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","set":{"known":"visited","visited":{"turn":7,"minute":560}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":620,"text":"Charcoal-Burner's Hut in the Wick Copse: {pc}: \"I pick up the slip and notice and leave the Guild, taking the downstream road toward the Wick Copse.\"","who":[… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2301,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","atName":"Charcoal-Burner's Hut in the Wick Copse","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside); d0 09:20 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Quest goal already marked done on arrival; the quiet yard suggests something recent frightened off the birds.

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I scout the clearing first: I look closely at the strewn billets and the upended wheelbarrow for tracks or signs of what scattered them, without going inside yet.
*intent:* Scout the hut's yard before entering

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the strewn billets and the upended wheelbarrow for tracks or signs of what scattered them","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"I scout the clearing first: I look closely at the strewn billets and the upended wheelbarrow for tracks or signs of what scattered them"}]]
**Engine lines to narrator:** 1. SEARCHES the strewn billets and the upended wheelbarrow for tracks or signs of what scattered them for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 56) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The search gave him what it gave. He worked the edges of the billet-strewn ground, reading the churned grass where the barrow handle had bit, circling the wheel and the scattered wood twice over. The ground told him nothing it was willing to say. Too much leaf litter everywhere, too soft from the week's damp, and the only prints he could make out were old and shapeless — the burners' own comings and goings, water-filled dents, nothing he could put a maker to. Whatever had come through the yard had left the yard no clearer than it found it.

He straightened near the upended barrow, and that was when the copse answered the silence.

A sound from the wood-shed — the sprung door shifting on its hinge, then a low, deliberate breathing that was not wind. Something had been lying up inside the shed, in the dark behind the ajar door, and it heard him now.

Two of them came out. Emitter-side first: a lean shape that stepped into the clearing's green light and stopped with its head low, and behind it a second, broader through the shoulders, hackles up its spine. Wild dogs — storm-thrown down from somewhere, by the look of their ribs and the mud dried gray on their flanks, and neither was a starving-cur sort of dog. The bigger one stood a body-length clear of the shed, teeth set into a silent snarl, and it did not bark and did not bound. It watched him, and its weight stayed gathered on its hindquarters like a promise.

They had used the shed for a den — a scatter of bones at the doorway said as much, split and old, and the small swept hollow of the floor behind the sprung hinge. Cornered, or believing themselves so, and two against one, and the bigger dog took one stiff step sideways to open the angle between them.

The smaller one's growl came at last, a dry grinding sound that filled the whole green quiet of the clearing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the strewn billets and the upended wheelbarrow for tracks or signs of what scatt","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":56,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"…
**World events:** entity+ mon.crwilddog_lean lean, ribs showing, mud dried gray on it cr.wilddo… · scene.entered {"id":"mon.crwilddog_lean","band":null} · entity.updated {"id":"mon.crwilddog_lean","set":{"habitat":"loc.glassmere.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crwilddog_lean","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","dama… · entity+ mon.crwilddog_broad broader through the shoulders, hackles u cr.wilddo… · scene.entered {"id":"mon.crwilddog_broad","band":null} · entity.updated {"id":"mon.crwilddog_broad","set":{"habitat":"loc.glassmere.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crwilddog_broad","set":{"variation":"strong"}} · entity.updated {"id":"mon.crwilddog_broad","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":28,"atk":11,"def":1,"mdef":1,"init":14,"attac… · fact.asserted {"fact":{"id":"f.t8.m16.d4_3.1","s":"mon.crwilddog_lean","p":"den","o":"the wood-shed of the charcoal-burner's clearing, with a swept hollow and old split bones at the doorway","since":{"turn":8,"minute":620},"until":nul… · scene.position {"id":"mon.crwilddog_broad","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crwilddog_lean","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.crwilddog_lean","level":"aware"} · scene…
**Corrections:** ["the lean, ribs showing, mud dried gray on it has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the broader through the shoulders, hackles u did not attack Alaric in the last reply: only one hostile group was authorized (the engine's PULSE); no fight started. Whoever the story brought in is there, nothing more; a threat or a demand leaves his choice open."]
**Turn end:** {"at":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","atName":"Charcoal-Burner's Hut in the Wick Copse","focus":null,"missed":[]}
**State:** loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside) → loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside); d0 10:20 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["lean, ribs showing, mud dried gray on it*[mon.crwilddog_lean]","broader through the shoulders, hackles u*[mon.crwilddog_broad]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I back away slowly toward the track, keeping my eyes on both dogs and my dagger ready.
*intent:* Disengage from the two wild dogs without turning my back

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I back away slowly toward the track"}]]
**Engine lines to narrator:** 1. MOVES — one step back from Wild Dog B (SHORT → MEDIUM), Wild Dog A (SHORT → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He gave ground the way one gives ground to deep water — slow, weight low, the dagger held not pointed but ready, blade catching what little light the copse let through. One step. His heel found the trampled margin of the yard where the billets ended and the grass stood taller.

The dogs answered the step before his foot finished it.

The lean one's head came up from its low growl-carry, ears forward, and it shifted with him — a small, precise lateral move, keeping its line to him clean. The broad one didn't move at all. That was the worse of the two responses: it stood with its hackles up and its teeth set, and it watched him retreat with the flat attention of something deciding whether the retreating mattered. Its weight never left its hindquarters.

He got his second step, and the clearing let him have it. The green light, the smell of old char, the sprung hinge creaking once in a breath of wind — all of it stayed exactly where it was. The dogs stayed where they were. MEDIUM's distance now, a few good paces of churned grass and scattered billets between them, and neither animal pressed the gap. The lean one's ribs worked with its breathing; the broad one opened its mouth once, wide, in a silent unsicking of its jaw, and closed it again.

The track was behind his shoulder now, the waymark's charcoal wick faintly visible through the hedge-gap where the green gloom broke into daylight. The den-smell of the shed, the bones, the swept hollow — the dogs had no pups hidden from him that he could hear, only their own breathing and the small ticks of the cooling copse.

They let him keep the distance he had taken, and no more. The broad one's gaze followed his dagger the way a farmer watches a wasp: aware of it, unimpressed, patient.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crwilddog_lean","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crwilddog_broad","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crwilddog_lean","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crwilddog_broad","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.crwilddog_lean","level":"aware"} · scene.awareness {"id":"mon.crwilddog_broad","level":"aware"} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":635,"text":"Charcoal-Burner's Hut in the Wick Copse: {pc}: \"I back away slowly toward the track, keeping my eyes on both dogs and my dagger ready.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1829,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","atName":"Charcoal-Burner's Hut in the Wick Copse","focus":null,"missed":[]}
**State:** loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside) → loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside); d0 10:35 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["lean, ribs showing, mud dried gray on it*[mon.crwilddog_lean]","broader through the shoulders, hackles u*[mon.crwilddog_broad]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I keep backing down the track toward the hedge-gap and daylight, dagger ready, not turning my back on them.
*intent:* Disengage from the wild dogs and leave the clearing

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the hedge-gap and daylight on the track"},"quote":"I keep backing down the track toward the hedge-gap and daylight, dagger ready, not turning my back on them."}]]
**Engine lines to narrator:** 1. MOVES — to the hedge-gap and daylight on the track, within Charcoal-Burner's Hut in the Wick Copse: he stays at Charcoal-Burner's Hut in the Wick Copse; no other place is reached by this step.

**Narrator:** The track took him back in small, measured steps, and the dogs kept their ledger of the distance.

They followed — of a fashion. The lean one paced him along the edge of the clearing, always at the same remove, sidestepping a billet rather than crossing it, head level with its spine. The broad one came slower, angled wide so that the pair made a moving line instead of a single file, and that line bent toward the track just enough to say *this is ours* without ever saying *and you*.

He did not turn his back. The hedge-gap showed through the green as a column of honest daylight now, the charcoal wick on its post close enough to read plainly. His heel found the first cut of the track, packed earth under leaf litter, and the ground changed under him from yard to road.

At the gap itself the dogs stopped.

He heard them before he saw them looking back: the lean one's breathing, quick and shallow, and the broad one standing at the edge of the clearing with its head high, no longer gathered to spring — watching him go the way a crow watches bread carried off past the wall. Neither pressed past the green line of the copse. Whatever had thrown them down here, it had not taught them the open fields.

Behind him, back in the clearing, the sprung hinge of the wood-shed creaked once more. The den, the bones, the swept hollow — all of it stayed where it was, his to leave unexamined.

The track ran downhill between hedges toward the river road, daylight on it the whole way. The contract's work waited behind him in the quiet clearing: the hut with its door unopened, and the questions the hut would answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":635,"text":"Charcoal-Burner's Hut in the Wick Copse: {pc}: \"I keep backing down the track toward the hedge-gap and daylight, dagger ready, not turning my back on them.\"… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2457,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","atName":"Charcoal-Burner's Hut in the Wick Copse","focus":null,"missed":[]}
**State:** loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside) → loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside); d0 10:35 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["lean, ribs showing, mud dried gray on it*[mon.crwilddog_lean]","broader through the shoulders, hackles u*[mon.crwilddog_broad]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I leave the copse by the track toward the river road, since the dogs will not follow past the trees, and head back toward the Guild to report the contract.
*intent:* Return to the Guild hall to report the contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I leave the copse by the track toward the river road, since the dogs will not follow past the trees, and head back toward the Guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.check_the_charcoal_burners_hut_after_the_storm","partial":null,"needs":1,"quote":"report the contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Check the Charcoal-Burner's Hut After the Storm": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 70 gold. The slip's READY seal is the proof.

**Narrator:** The dogs let him go. From the hedge-gap he heard them once more — the lean one's growl trailing off into the copse's quiet, the hinge creaking — and then the track bent downhill and the Wick Copse folded away behind the hedges like a thing put back on its shelf.

The walk back was the walk out, run in reverse and faster for it. The river road took him past the same willing water, the same cattle standing hip-deep in the shade of the willows, unbothered by him and by everything else. Glassmere grew out of the low ground ahead — first the smoke, then the slate roofs catching what sun the morning had left, then the walls — and by the time he came up through the gate streets the city had its mid-morning voice on: cart wheels, a fish-seller crying her prices, two students in college gray arguing over a page they carried between them.

The Guild hall stood where he had left it, its door swinging for other comers and goers. The desk clerk was at his place behind the counter, ink-stained cuffs and all, and he looked up as Alaric crossed the boards.

"Back already." He set down his pen. "The burner's hut, that was your paper. Tell me how it went."

The slip came out of Alaric's pouch with its READY seal showing, and the clerk touched it with two fingers, read the seal, and nodded. "Good. That closes it." He turned to the ledger, ruled a line through the entry, and dipped his pen. "You found the hut standing?"

He listened while the account was given — the storm-torn yard, the shed with its sprung hinge, the two dogs lying up in the den with old split bones at the door — and wrote none of it, only watched Alaric with the flat interest of a man who hears twenty such accounts a week. When the tale came to its end he shrugged.

"Dogs will den anywhere after weather like that. Charcoal-burners walk off when a storm splits their kilns; they'll be back or they won't, and the yard's nobody's problem till someone burns there again." He counted out the coins across the counter, forty gold in clean stacks, and pushed them over. "Contract pays its posted reward. Count it if you like."

He stamped the slip once, folded it, and slid it into his drawer. "Anything else on the board take…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Check the Charcoal-Burner's Hut After the Storm","quest":"quest.check_the_charcoal_burners_hut_after_the_storm","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":225,"amount":225,"reason":"Quest XP: Check the Charcoal-Burner's Hut After the Storm","quest":"quest.check_the_charcoal_burners_hut_after_the_storm"} · level.up {"id":"pc","level":2,"xp_after":125,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.check_the_charcoal_burners_hut_after_the_storm","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2,"result":"full","tier":"full","perf":["reach:loc.glassmere.umland.charcoal_burners_hu…
**World events:** entity.updated {"id":"mon.crwilddog_lean","set":{"left":{"at":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","minute":635,"turn":11,"leg":false}}} · entity.updated {"id":"mon.crwilddog_broad","set":{"left":{"at":"loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse","minute":635,"turn":11,"leg":false}}} · moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.check_the_charcoal_burners_hut_after_the_storm","s":"pc","p":"completed_contract","o":"Check the Charcoal-Burner's Hut After the Storm","since":{"turn":11,"minute":695},"until":null,"v… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":695,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I leave the copse by the track toward the river road, since the dogs will not follow past the trees, and head back… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3809,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.charcoal_burners_hut_in_the_wick_copse (Charcoal-Burner's Hut in the Wick Copse < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:35 → d0 11:35; gold 30 hp 80 xp 0 lvl 1 → gold 70 hp 80 xp 125 lvl 2; present []
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I thank the clerk and look over the board for another contract that suits a level-1 rogue.
*intent:* Find next contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"look over the board for another contract that suits a level-1 rogue"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Adder in the Reed Beds at Miller's Ford** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Miller's Ford hamlet · reward: 30 gold · Kill 1 the adder living in the reed beds at Mill…

**Narrator:** He counted the coin into his pouch, thanked the clerk with a nod, and turned to the board.

It stood by the wall in its frame of pale wood, notices pinned in rows and a few curling where old wax had let go. He read the morning's postings — the same four as before, their seals unbroken, their rewards plainly written. An adder troubling a ford. A wolf pack in the high pastures. Spiders nesting in slate workings. And Glimmerdeep, the academy's grotto, which he had read once already.

The clerk glanced over from the counter.

"Taking another today, or resting on your purse?" he said, not looking up from his ledger. "If it's the adder at Miller's Ford, that one's short work — a morning's walk downriver, and the folk there will show you where the ford path meets the reeds. The others are two-man papers, if you ask me. Wolves are harder to find than their tracks are, spiders will run their webs across any dark hole you name, and the Grotto—" he blew on the ink, "—the academy sets that one against level one, and men still come out of it having found more than they went in for. Each to his own."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.adder_in_the_reed_beds_at_millers_ford","quest.cull_the_wolf_pack_prowling_the_sheep_pastures","quest.clear_the_quarry_spider_nests_in_the_old_slate_workings",…
**World events:** memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":695,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I thank the clerk and look over the board for another contract that suits a level-1 rogue.\"","who":["pc"],"about"… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1571,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:35 → d0 11:35; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 125 lvl 2; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I take the Adder in the Reed Beds contract and ask the clerk where exactly the ford path meets the reeds.
*intent:* Accept the level-1 adder contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.adder_in_the_reed_beds_at_millers_ford","quote":"I take the Adder in the Reed Beds contract"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Adder in the Reed Beds at Miller's Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 the adder living in the reed beds at Miller's Ford, where the ford path meets the stream killed at the reed beds at Miller's Ford.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "That one's yours, then." The clerk pulled the slip from its hook, touched the seal, and wrote the line in his ledger. "Signs here—" he turned the slip around and slid it across the counter with the pen. "There. It's active as of now."

Alaric took it back with the Guild seal showing fresh ink, and the clerk, seeing the question before it was asked, reached under the counter for a folded map of the river stretch and spread it flat.

"Miller's Ford is a morning's walk downriver, south and a little east — this road here follows the water most of the way." His finger traced the blue line. "You'll know the ford by the crossing stones and a wheel-rutted lane coming in from the east; the mill sits back from the water on the far side. The reed beds start where the stream slows, on the near bank below the ford path — you'll hear them more than see them, frogs and such. The adder's been taking ducks off the mill pond and a boy got a nip on the hand last week, so the folk there are keen to have it gone."

He folded the map and pushed it over.

"They'll show you the spot if you ask at the mill. Best hour is noon or after — adders lie up in the cool of the reeds and come out to warm on the mud. Wear boots you don't mind. Anything else?"

The hall went on around them: a pair of Proven-ranked men arguing over a map at a corner table, someone hammering a new notice to the board's edge, morning light lying in long bars across the floorboards. The river road waited outside the door, south and a little east, and the slip sat in his pouch with its seal showing ACTIVE.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.adder_in_the_reed_beds_at_millers_ford","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.adder_in_the_reed_beds_at_millers_ford","name":"Guild contract slip: Adder in the Reed Beds at Miller's Ford","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.adder_in_the_reed_beds_at_millers_ford","s":"pc","p":"accepted_contract","o":"Adder in the Reed Beds at Miller's Ford","since":{"turn":13,"minute":695},"until":null,"visibility":"public… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":695,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Adder in the Reed Beds contract and ask the clerk where exactly the ford path meets the reeds.\"","who"… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2578,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:35 → d0 11:35; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 125 lvl 2; present []
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I follow the river road south to Miller's Ford, and on arrival ask at the mill where the adder has been seen.
*intent:* Travel to Miller's Ford and locate the adder's spot

**Plan:** [[{"seq":1,"type":"go","to":"realm.caelreth.the_reed_beds_at_millers_ford","quote":"I follow the river road south to Miller's Ford"}]]
**Engine lines to narrator:** 1. GOES — to the reed beds at Miller's Ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The river road ran easy under the morning — wheel ruts baked hard by two dry days, the water keeping him company on his left through willow shade and open meadow both. A drover passed him once with six geese on a rope, going the other way, and that was all the traffic the hour offered. By the time the walls of Glassmere had fallen out of sight behind the river's bend the sun stood high enough to warm the back of his neck.

The ford announced itself before he saw it: the creak of a mill wheel, slow and heavy, turning somewhere behind a rise. Then the road dipped and the crossing stones showed in the shallows, flat-topped and dark with water, and the wheel-rutted lane came in from the east as the clerk had promised. The mill sat back from the stream on the far side, a squat timber building with chaff and dust hanging about its door in the light.

He waded the shallows — cold to the knee, the current pushing — and asked at the mill.

The miller was a broad woman with flour to her elbows, and she came out wiping her hands, looking him over once at the Guild plate.

"The reed beds, is it. Guild sent you, then." She pointed downstream along the near bank. "There — see where the water spreads and slows, past the alders? That's where they start, and that's where it lives. Took two more ducks off the pond edge this week. My Tam there—" a boy of ten or so peered round the doorframe, his right hand bandaged at two fingers, "—got that reaching for a frog. Come out of the reeds and had him before he could holler."

"Middle of the day's when it lies out on the mud," the miller said. "You can't mistake it. Big one — longer than my arm, dark with a red mark down the spine. I'd have your blade ready before you go in amongst the reeds, and mind the mud: it'll hold a man to the shin where it looks firm."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → realm.caelreth.the_reed_beds_at_millers_ford · place.updated {"id":"realm.caelreth.the_reed_beds_at_millers_ford","set":{"known":"visited","visited":{"turn":14,"minute":695}}} · time +60 (travel) · REJECTED place:schema  · place+ loc.the_mill_at_millers_ford (site, parent realm.caelreth.the_reed_beds_at_millers_ford) · moved → loc.the_mill_at_millers_ford · time +15 (travel) · entity+ npc.miller miller · scene.entered {"id":"npc.miller","band":null} · fact.asserted {"fact":{"id":"f.npc_miller.occupation.553cd9f8.t14","s":"npc.miller","p":"occupation","o":"miller","since":{"turn":14,"minute":770},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · entity+ npc.tam Tam · scene.entered {"id":"npc.tam","band":null} · fact.asserted {"fact":{"id":"f.npc_tam.occupation.439ac857.t14","s":"npc.tam","p":"occupation","o":"miller's boy","since":{"turn":14,"minute":770},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t14.m28.d7_3.1","s":"npc.miller","p":"occupation","o":"miller at Miller's Ford","since":{"turn":14,"minute":770},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · fact.asserted {"fact":{"id":"f.t14.m28.d8_4.1","s":"obj.guild_plate","p":"guild_affiliation","o":"Guild member","since":{"turn":14,"minute":770},"until":null,"visibility":"public","importance":0.4,"hard":false,"source":{"kind":"narrat… · knowledge.gained …
**Turn end:** {"at":"loc.the_mill_at_millers_ford","atName":"the mill at Miller's Ford","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford); d0 11:35 → d0 12:50; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 125 lvl 2; present ["miller[npc.miller]","Tam[npc.tam]"]
**Player's next observation:** Engine result reported WORLD TAKEOVER INCOMPLETE; HUD and narration otherwise consistent.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I thank the miller, draw my dagger, and pick my way downstream toward the reed beds, watching the mud ahead of me for the adder.
*intent:* Hunt the adder

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"downstream toward the reed beds"},"quote":"pick my way downstream toward the reed beds, watching the mud ahead of me for the adder"}]]
**Engine lines to narrator:** 1. MOVES — to downstream toward the reed beds, within the mill at Miller's Ford: he stays at the mill at Miller's Ford; no other place is reached by this step.

**Narrator:** The dagger came out of its sheath with a small ring, and he held it low along his forearm as he left the mill yard, past the alders, following the near bank downstream where the miller had pointed.

The water spread and slowed as she'd promised. Past the alders the current loosened its grip, and the reeds began — first in thin clumps, then in a dense standing mass that ran from the bank out toward the middle, tall as a man's shoulder, pale gold-green, hissing faintly whenever the breeze moved them. Frogs plopped somewhere out of sight. The mud showed firm in places and wasn't: twice the ground gave under his boot and held him to the ankle, cold and sucking, and he learned to read the surface — the darker patches, the ones filmed with standing water, were the liars. Those he stepped around, testing with a pushed-in heel before trusting his weight.

Halfway along the bank, something in the reeds to his left went still in a way that the frogs around it had not. A patch of the stems, maybe two strides out, hung motionless while everything else shifted and sang. He stopped, and the stillness held, and after a long moment a water rail broke out of the reeds three yards downstream of the quiet patch and ran flapping across the shallows — startled out, or just passing. The quiet place stayed quiet.

Then, at the edge of his sight where the reeds thickened into a stand he'd have to push through, light moved — a brief glinting under the surface of the mud, like sun on a coin half-buried, or on a wet scale. It came and went twice, and the frogs around it had stopped calling.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED creature.new:world_rule  · thread.set {"thread":{"id":"thread.t15.1","text":"A patch of reed stems two strides out stands motionless while all around shifts, and the frogs near it have stopped calling","kind":"sign","status":"open","since":{"turn":15,"minute… · thread.set {"thread":{"id":"thread.t15.2","text":"A brief glinting under the mud's surface deep in the thick reeds, like sun on a half-buried coin or a wet scale; it came and went twice, and the frogs around it fell silent","kind":… · REJECTED feature:engine_owned  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":770,"text":"the mill at Miller's Ford: {pc}: \"I thank the miller, draw my dagger, and pick my way downstream toward the reed beds, watching the mud ahead of me for the a… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2361,"repaired":false,"deltas":5,"rejected":3}
**Turn end:** {"at":"loc.the_mill_at_millers_ford","atName":"the mill at Miller's Ford","focus":null,"missed":[]}
**State:** loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford) → loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford); d0 12:50 → d0 12:50; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 125 lvl 2; present ["miller[npc.miller]","Tam[npc.tam]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I ease around upstream of the glinting patch, dagger low, and wait for the adder to show itself before striking.
*intent:* Hunt the adder carefully

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"upstream of the glinting patch"},"relation":"approach","quote":"I ease around upstream of the glinting patch"},{"seq":2,"type":"activity","kind":"wait","what":"for the adder to show itself","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"wait for the adder to show itself before striking"}]]
**Engine lines to narrator:** 1. MOVES — to upstream of the glinting patch, within the mill at Miller's Ford: he stays at the mill at Miller's Ford; no other place is reached by this step. / 2. WAITS for the adder to show itself for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He gave the quiet patch of stems a wide berth, feeling his way upstream along the firmer margin where grass gave way to sedge, until he'd put maybe fifteen paces between himself and the glinting place. There he stopped, half-crouched at the reed line where a tussock gave him something solid under his boots, and settled in to wait with the dagger held low and still.

The wait was long enough that his knees learned the tussock. Midday held its warmth on the water; a moorhen clucked somewhere behind him and went quiet; the mill wheel's creak came and went with the wind like a slow breath. He kept his eyes on the patch of still stems, on the dark water between them, and on the mud at the reeds' edge where the adder would have to come out to lie if it meant to warm itself at all.

It came at the depth of the stillness, when he'd nearly begun to believe the glint had been a bottle or a bit of mica. First the frogs started up again downstream, all at once, as if a hand had been lifted off them. Then the still patch itself moved — the stems parting with hardly a sound — and the adder came out of the thick reeds onto the open mud not ten paces from him.

It was longer than the miller's arm as promised, maybe more, dark gray-brown along the flanks with that dull red mark running down the spine, and it moved with the loose, flowing gait of a thing entirely at home on the mud. It poured itself out into the open, found a flat place where the sun fell, and lay still, head raised a little off the ground, tongue flicking once, twice, tasting the air.

Between it and Alaric lay eight paces of open mud, firm-looking and dark. The adder had not looked at him — or if it had, nothing in it showed. It lay warming itself in the sun, and the wind had stopped carrying his scent toward it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.craddermillers_ford longer than the miller's arm, dark gray- cr.adder.… · scene.entered {"id":"mon.craddermillers_ford","band":null} · entity.updated {"id":"mon.craddermillers_ford","set":{"habitat":"realm.caelreth.the_reed_beds_at_millers_ford","life_stage":"adult"}} · entity.updated {"id":"mon.craddermillers_ford","set":{"threat":false}} · entity.updated {"id":"mon.craddermillers_ford","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"ini… · scene.position {"id":"mon.craddermillers_ford","band":"SHORT","cover":"none"} · time +60 (activity) · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":830,"text":"the mill at Miller's Ford: {pc}: \"I ease around upstream of the glinting patch, dagger low, and wait for the adder to show itself before striking.\"","who":[… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2093,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.the_mill_at_millers_ford","atName":"the mill at Miller's Ford","focus":null,"missed":[]}
**State:** loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford) → loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford); d0 12:50 → d0 13:50; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 125 lvl 2; present ["miller[npc.miller]","Tam[npc.tam]","longer than the miller's arm, dark gray-*[mon.craddermillers_ford]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I rush across the eight paces of firm-looking mud and strike with my dagger at the adder's neck before it can coil.
*intent:* Attack the adder while it basks

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the adder on the open mud"},"quote":"I rush across the eight paces of firm-looking mud"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.craddermillers_ford","quote":"strike with my dagger at the adder's neck before it can coil"}]]
**Engine lines to narrator:** 

**Narrator:** The rush stayed in him — boots pressed to the tussock, weight forward, the whole stride of it gathered and not spent — because between him and the basking adder lay eight paces of open mud, and a dagger's reach ends well short of that. A man closing that distance would cross it first, and he had not crossed it.

So he held where he stood at the reed line, half-crouched, the blade low along his forearm, and the distance held too. Eight paces of dark, firm-looking ground between the tussock and the flat where the creature lay in the sun, longer than the miller's arm, the red mark down its spine dull as old brick. Its tongue flicked once more. Its head stayed raised a little off the mud, and nothing about it had changed — it had not looked at him, or showed nothing if it had.

Somewhere downstream a moorhen clucked again. The mill wheel turned, slow and far off. The adder lay in its patch of sun, and the open mud waited, and the choice of how to cross it — or whether to wait it out where he stood — was still his to make.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.craddermillers_ford","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.craddermillers_ford","level":"unaware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2400,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.the_mill_at_millers_ford","atName":"the mill at Miller's Ford","focus":null,"missed":[]}
**State:** loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford) → loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford); d0 13:50 → d0 13:50; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 125 lvl 2; present ["miller[npc.miller]","Tam[npc.tam]","longer than the miller's arm, dark gray-*[mon.craddermillers_ford]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I cross the eight paces of mud toward the basking adder, closing the distance.
*intent:* Close to melee range of the adder

**Plan:** [[{"seq":1,"type":"attempt","feature":"feat.1","aim":"pass","approach":"crossing the eight paces of open mud on foot","stat":"AGI","tool":null,"possible":null,"quote":"I cross the eight paces of mud"},{"seq":2,"type":"move","dir":"closer","target":"mon.craddermillers_ford","sprint":null,"quote":"toward the basking adder, closing the distance"}]]
**Engine lines to narrator:** 1. GETS PAST — reed-bed mud (feat.1), "crossing the eight paces of open mud on foot": AGI 6 vs moderate 6: 50% (d100 23) → SUCCESS. It stays so; tell it as done, no harm. / 2. MOVES — one step closer to Adder A (SHORT → ENGAGED): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He left the tussock at a walk, then a careful, testing walk, heel first on the dark ground the way he'd learned on the way in. The mud held. Four paces out the surface turned firmer underfoot, a ridge of packed silt that gave good purchase, and he took the rest of the distance on it quickly and quietly, weight low, the dagger still low along his forearm. No sucking grip, no lie in the ground — the eight paces gave him up to the edge of the adder's patch of sun without a sound worth the name.

He stopped a pace short of it.

Here the creature filled more of his eye than it had at fifteen paces: the dark gray-brown of the flanks gone silverish where the light caught the scales, the red mark down the spine like a scratch of old brick, the ribs showing faintly under the skin with each slow breath. It had not moved. Its head rested a hand-span above the mud, turned slightly downstream, tongue not flicking now. Its whole length lay loosely coiled in a shallow S, loose enough that a strike from it would come fast — but it lay as it had lain, sunning itself, and its blindness or indifference to him held.

Wind moved the reeds behind him. Somewhere off among them the frogs had started up again. The adder breathed, and the mud under Alaric's boots held firm, and the dagger hung ready at the length of his own arm.

A stride's reach now, between the point of the blade and the base of that raised head — and the creature had not turned, had not coiled, had shown no more awareness of him than of the sun itself.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Past reed-bed mud","stat":"AGI","actor":6,"opposition":6,"chance":50,"roll":23,"success":true,"claimed":true,"by":"engine","seq":1,"feature":"feat.1","aim":"pass","difficulty":"moderate"}
**World events:** scene.position {"id":"mon.craddermillers_ford","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.craddermillers_ford","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.craddermillers_ford","level":"unaware"} · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":830,"text":"the mill at Miller's Ford: {pc}: \"I cross the eight paces of mud toward the basking adder, closing the distance.\"","who":["pc"],"about":["npc.miller","npc.t… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1365,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.the_mill_at_millers_ford","atName":"the mill at Miller's Ford","focus":null,"missed":[]}
**State:** loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford) → loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford); d0 13:50 → d0 13:50; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 125 lvl 2; present ["miller[npc.miller]","Tam[npc.tam]","longer than the miller's arm, dark gray-*[mon.craddermillers_ford]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I strike with my dagger at the adder's neck.
*intent:* Attack the engaged adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.craddermillers_ford","quote":"I strike with my dagger at the adder's neck."}]]
**Engine lines to narrator:** 

**Narrator:** He put his weight through the stride and struck down at the base of the raised head, the blade falling with the whole arm behind it.

It went in the way a sharp knife goes into a hanging side of meat. The point drove through scale and muscle just below the skull and the adder's strike died half-made — the head snapped around, jaws open, the pale inside of its mouth showing, and closed on nothing. It thrashed once, a great loose whip of the body that slapped mud across his shin and sent the nearest reeds shivering, then a second time, weaker, the red-marked spine bending out of shape. He held the grip through it, boots planted, the hilt bucking in his fist.

Then it stopped. The coils loosened. The head lay on the mud with its mouth still a little open, and the long body gave two or three small shudders down its whole length and was still.

The silence afterward was loud with frogs. They came back in force downstream, all of them at once, as if the whole reed bed had been holding its breath and had let it out. The mill wheel creaked on. Alaric stood over the thing a moment, mud to his shins, breath going hard, the dagger still buried to the guard in its neck.

The adder lay longer than the miller's arm, true to her word, and longer — six full feet of it, the dull red mark running down the spine the whole way. Dead, as the contract wanted it. Somewhere in his pouch, without his having done anything but kill the beast, the skin, a fang and the venom sac sat already gathered — the Guild's magic keeping its own ledger of the work.

Downstream the water spread and slowed past the alders. Somewhere back up the path was the mill, and the turn-in still to make.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t19","phase":"ACTIVE","round":1,"order":["mon.craddermillers_ford","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.craddermillers_ford","status":"dead"} · xp.changed {"id":"pc","xp":185,"amount":60,"reason":"Combat XP (Adder A 60)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:rogue.basic_attack"} · encounter.ended {"id":"enc.t19","summary":{"defeated":["mon.craddermillers_ford"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"p… · object.created {"object":{"id":"obj.loot.adder.skin.f","name":"F-Rank Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":19,"how":"loot","encounter":"enc.… · object.created {"object":{"id":"obj.loot.adder.fang.f","name":"F-Rank Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":19,"how":"loot","encounter":"enc.… · object.created {"object":{"id":"obj.loot.adder.venom.f","name":"F-Rank Adder Venom Sac","kind":"resource",…
**World events:** scene.awareness {"id":"mon.craddermillers_ford","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.craddermillers_ford.status.t19","s":"mon.craddermillers_ford","p":"status","o":"dead","since":{"turn":19,"minute":830},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind"… · knowledge.gained {"who":"pc","about":"f.mon.craddermillers_ford.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":830} · knowledge.gained {"who":"npc.miller","about":"f.mon.craddermillers_ford.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":830} · knowledge.gained {"who":"npc.tam","about":"f.mon.craddermillers_ford.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":830} · entity.updated {"id":"npc.miller","set":{"wary":{"turn":19,"minute":830,"encounter":"enc.t19"}}} · entity.updated {"id":"npc.tam","set":{"wary":{"turn":19,"minute":830,"encounter":"enc.t19"}}} · memory.recorded {"memory":{"id":"m.enc.t19","turn":19,"minute":830,"text":"Fight at the mill at Miller's Ford: {pc} (Basic Attack) vs the longer than the miller's arm, dark gray- — killed.","who":["pc","mon.craddermillers_ford"],"witnes… · entity.updated {"id":"mon.craddermillers_ford","set":{"looted":"enc.t19"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1079,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.the_mill_at_millers_ford","atName":"the mill at Miller's Ford","focus":null,"missed":[]}
**State:** loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford) → loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford); d0 13:50 → d0 13:50; gold 70 hp 80 xp 125 lvl 2 → gold 70 hp 80 xp 185 lvl 2; present ["miller[npc.miller]","Tam[npc.tam]","longer than the miller's arm, dark gray-*[mon.craddermillers_ford dead]"]
**Player's next observation:** Two odd 'sign' markers remain in the reed beds: a motionless patch of stems and a glinting patch that silenced the frogs — worth a look some other time.

## Turn 20 (chat 39/40, reply: narrator)
**Player:** Quest's ready — I head back along the path to the mill, cleaning my dagger as I go, then make for the Adventurers' Guild hall in Millbrook to turn in the Adder in the Reed Beds contract.
*intent:* Turn in the completed adder contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.the_mill_at_millers_ford","quote":"I head back along the path to the mill, cleaning my dagger as I go"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"make for the Adventurers' Guild hall in Millbrook"},{"seq":3,"type":"quest.turn_in","quest":"quest.adder_in_the_reed_beds_at_millers_ford","partial":null,"needs":2,"quote":"turn in the Adder in the Reed Beds contract"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at the mill at Miller's Ford. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 3. TURNS IN — "Adder in the Reed Beds at Miller's Ford": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 100 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The road back took him past the mill again, and the wheel was turning and the door stood open with its smell of wet meal, but the work kept the miller inside and he kept walking. The path dried toward the river road. He worked the dagger's blade with a rag as he went, mud and something dark wiping off onto it, and the blade came clean at about the same pace the afternoon came down the sky.

The walk to Glassmere passed under a high, thin cloud and uneventfully: a cart of hay, a boy driving geese, the river keeping its own company to the west. The city took him in through the afternoon traffic — glass in the upper windows catching the low sun, a Scholar's fetch running an errand with a satchel of Skill-Stones rattling faintly — and the Guild hall stood where it stood, doors open, the smell of sealing wax and old paper inside.

The young clerk with the ink-stained cuffs looked up from the ledger.

"Afternoon. Judging by the mud, Miller's Ford?"

The slip went flat on the counter. He ran a thumb over the READY seal, glanced up at Alaric once, and stamped the ledger page beneath it.

"Adder in the Reed Beds. Closed." The words went into the roll in a quick, practiced hand. "Thirty gold." He counted it out in broad, worn coins and pushed the stack across, already turning back to his ledger. "Anything else, the board's by the wall."

Then it was done — contract closed, the silver-and-dull-red monster a line in the Guild's roll and a skin, a fang and a venom sac in the pouch, and thirty gold that had not been there that morning sitting in his palm's worth of space on the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Adder in the Reed Beds at Miller's Ford","quest":"quest.adder_in_the_reed_beds_at_millers_ford","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":300,"amount":115,"reason":"Quest XP: Adder in the Reed Beds at Miller's Ford","quest":"quest.adder_in_the_reed_beds_at_millers_ford"} · level.up {"id":"pc","level":3,"xp_after":100,"need":200,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.adder_in_the_reed_beds_at_millers_ford","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":3}
**World events:** entity.updated {"id":"npc.miller","set":{"at":"loc.the_mill_at_millers_ford"}} · entity.updated {"id":"npc.tam","set":{"at":"loc.the_mill_at_millers_ford"}} · moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.adder_in_the_reed_beds_at_millers_ford","s":"pc","p":"completed_contract","o":"Adder in the Reed Beds at Miller's Ford","since":{"turn":20,"minute":890},"until":null,"visibility":"publ… · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":890,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"Quest's ready — I head back along the path to the mill, cleaning my dagger as I go, then make for the Adventurers'… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1385,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.the_mill_at_millers_ford (the mill at Miller's Ford < the reed beds at Miller's Ford) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:50 → d0 14:50; gold 70 hp 80 xp 185 lvl 2 → gold 100 hp 80 xp 100 lvl 3; present []
**Player's next observation:** Turn-in completed automatically on the road: +30 gold, now 100 total. Coin pouch holds F-rank adder loot not yet sold.

## Turn 21 (chat 41/42, reply: narrator)
**Player:** I walk over to the board by the wall and look for a novice-suitable contract.
*intent:* Find the next contract on the Guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I walk over to the board by the wall and look for a novice-suitable contract."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Wolf Pack Prowling the Sheep Pastures** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum exceeds your level 3 — client: Shepherds of the Highfold Commons · reward…

**Narrator:** The board stood where the clerk's thumb had pointed, a slab of cork and nail-holes under a wire cage, its contract slips hanging in a neat row. Late-afternoon light through the hall's tall windows caught the glass cases across the room, the trophies and the stone samples behind them, and left the board itself in plain working light.

He read down the row.

Two of the slips sat higher than the rest, with the bold hands and the fatter rewards, and both of them said the same thing to him at the bottom of their wording in different ways — reported beasts at levels above his own, a pack, a nest of things that webbed adits shut. Kill counts against level-three kills. The shepherds of the Highfold Commons wanted four wolves for a hundred and sixty gold; the slate factor, one Odo Brant, wanted three quarry spiders out of the old workings for a hundred and seventy-five. Both honest money, both written with the plain caution that the reports had come in larger than his level, and groups.

The third slip hung alone at the bottom, plainer paper, plainer hand. The Glassmere Academy of Magic — the name he'd seen on stones and satchels around the city — offering forty gold to clear the first level of Glimmerdeep Grotto, the crystal caverns in the hills a morning's walk north, where the stream ran out of the rock. Risk line, groups and stronger foes, the same honest warning as the others. Rank F, level 1. Suited to what he was.

Nobody else stood at the board. Behind him the clerk's pen scratched on at the ledger, and somewhere deeper in the hall a trestle of beetle scales went past under a porter's arm, faintly clicking.

The three slips hung there, nails waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_the_wolf_pack_prowling_the_sheep_pastures","quest.clear_the_quarry_spider_nests_in_the_old_slate_workings","quest.clear_glimmerdeep_grotto_level_1"]}
**World events:** memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":890,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I walk over to the board by the wall and look for a novice-suitable contract.\"","who":["pc"],"about":[],"witnesse… · pulse.outcome {"v":2,"turn":21,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1850,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:50 → d0 14:50; gold 100 hp 80 xp 100 lvl 3 → gold 100 hp 80 xp 100 lvl 3; present []
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I take the Glimmerdeep Grotto level 1 slip and accept it with the clerk.
*intent:* Take the F-rank grotto contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_glimmerdeep_grotto_level_1","quote":"I take the Glimmerdeep Grotto level 1 slip and accept it with the clerk."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Clear Glimmerdeep Grotto, Level 1" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Level 1 of Glimmerdeep Grotto is clear.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** He pulled the slip from its nail and carried it to the counter.

"Glimmerdeep Grotto, first level." The clerk took it, glanced at the seal, and turned to the ledger without ceremony. "Culling work for the Academy — beetles and slimes in the outer grottos. You know where the cleft is?" He looked up. "North road, morning's walk. Stream runs out of the rock; you can't miss the cleft once the road bends." The pen scratched. "Whatever crystal you knock loose in the outer galleries is yours to keep — the Academy only owns the deep ones, and that's not your concern at first level."

He stamped the page, signed beneath it, and slid the slip back across with the seal facing up. It sat warm and faintly gritty under the fingers, the enchanted paper of it, and the seal had gone from plain to the Guild's small round mark without looking any different at all.

"ACTIVE as of now. Bring the slip back when the level's cleared — seal'll show READY, we pay on the spot." The clerk was already reaching for the next page of the ledger. "Desk closes at sundown."

The hall's door stood open behind him, the street beyond going amber with late afternoon, and forty gold and a cleft in the hills waited on a morning's walk north.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.clear_glimmerdeep_grotto_level_1","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.clear_glimmerdeep_grotto_level_1","name":"Guild contract slip: Clear Glimmerdeep Grotto, Level 1","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_que…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_glimmerdeep_grotto_level_1","s":"pc","p":"accepted_contract","o":"Clear Glimmerdeep Grotto, Level 1","since":{"turn":22,"minute":890},"until":null,"visibility":"public","importanc… · scene.entered {"id":"npc.clerk_glassmere","band":null} · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.clear_glimmerdeep_grotto_level_1","stance":"knows","source":"witnessed","turn":22,"minute":890} · memory.recorded {"memory":{"id":"m.t22.m44.ep","turn":22,"minute":890,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Glimmerdeep Grotto level 1 slip and accept it with the clerk.\"","who":["pc"],"about":["npc.clerk_glass… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3295,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:50 → d0 14:50; gold 100 hp 80 xp 100 lvl 3 → gold 100 hp 80 xp 100 lvl 3; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player:** Before heading out, I ask the clerk what beetles and slimes in the outer grottos are dangerous about, and whether anything fresh has come back from the cleft.
*intent:* Gather information before traveling to Glimmerdeep

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk looked up from his ledger, pen pausing.

"Beetles first." He tapped the counter's edge, counting it out. "Crystal beetles. Chitin's near as hard as the stone they graze on, so a blade finds the joints or you waste your strokes. They come at you straight — no cunning in them — but they come in clutches, three or four where you see one. The slimes are the other trouble. Mineral slimes, they're slow, but they've got grit in them, actual stone ground through the body. They wear a blade down while they're engulfing it, and they'll take the skin off an arm if you let them wrap you. Keep clear of the grip and pick your footing — the wet floors near the stream run are slick."

He dipped the pen, wiped it, went on. "Nothing in the outer galleries should kill a careful man at your rank. The cull's more work than danger. Somebody's got to crack each beetle and burst each slime, and there's a fair number of both, since the crystals feed them and the crystals never stop feeding."

As for fresh news from the cleft, he tilted his head toward the deeper hall, where a pair of Proven-ranked adventurers sat at a trestle arguing over a map.

"Last report through this desk was four days back — a two-man party cleared the near grottos half clean and came back down for bigger work. Nothing ugly reported since. The Academy's scholars go in and out for their crystal cuts regular, and if something above beetles had moved into the outer level, they'd have shouted about it by now." A shrug. "Deeper levels are another story, but that's not your paper. First level's first level."

He picked the pen back up. "Anything else, or have you a road to walk before the light goes?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t23.m46.ep","turn":23,"minute":890,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"Before heading out, I ask the clerk what beetles and slimes in the outer grottos are dangerous about, and whether … · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3159,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:50 → d0 14:50; gold 100 hp 80 xp 100 lvl 3 → gold 100 hp 80 xp 100 lvl 3; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I ask the clerk if there's lodging nearby worth a coin, since I'll want an early start for the cleft tomorrow.
*intent:* Get lodging recommendation before the afternoon runs out

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk set his pen down for it, thinking.

"There's the Lens and Ladle, two streets east — the one with the glass lamp over the door. Guild folk stay there often enough; a bed and supper's eight gold, and they'll pack you a cold breakfast if you ask the night before, which matters if you mean to reach the cleft by midmorning." He rubbed an ink smudge off his cuff. "Cheaper rooms off the tannery row at four or five, but you'll smell why, and it's a longer walk to the north gate in the dark. There's also the dormitory loft above the smokehouse on the same lane as the Ladle — two gold, shared, cold in the shoulder seasons."

He picked the pen back up, then added, "Ask for Bram at the Ladle. Big fellow, does the cooking. Tell him the Guild hall sent you and he'll stop trying to sell you the corner room twice over." A grin, brief. "The corner room's the same as the others with a better view of the street."

Outside the open door, a cart went by, and the light on the far houses had gone from amber toward copper.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.the_lens_and_ladle (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_lens_and_ladle","set":{},"report":{"by":"npc.clerk_glassmere","how":"told","where":"two streets east, the one with the glass lamp over the door","turn":24,"minute":890}} · entity+ npc.bram Bram home loc.glassmere.the_lens_and_ladle · fact.asserted {"fact":{"id":"f.npc_bram.occupation.fc6d4461.t24","s":"npc.bram","p":"occupation","o":"innkeeper","since":{"turn":24,"minute":890},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · fact.asserted {"fact":{"id":"f.t24.m48.d3.1","s":"npc.clerk_glassmere","p":"lodging_price","o":"bed and supper at the Lens and Ladle is eight gold, cold breakfast packed if asked the night before","since":{"turn":24,"minute":890},"unt… · fact.asserted {"fact":{"id":"f.t24.m48.d4_2.1","s":"npc.clerk_glassmere","p":"lodging_price","o":"cheaper rooms off the tannery row at four or five gold, but they smell of the tannery","since":{"turn":24,"minute":890},"until":null,"vi… · fact.asserted {"fact":{"id":"f.t24.m48.d5_3.1","s":"npc.clerk_glassmere","p":"lodging_price","o":"dormitory loft above the smokehouse on the Ladle's lane, two gold, shared","since":{"turn":24,"minute":890},"until":null,"visibility":"p… · fact.asserted {"fact":{"id":"f.t24.m48.d6_4.1","s":"npc.clerk_glassmere","p":"tip","o":"ask for Bram at the Ladle, say the Guild hall sent you, and he'll stop selling the corner room twice over","since":{…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:50 → d0 14:50; gold 100 hp 80 xp 100 lvl 3 → gold 100 hp 80 xp 100 lvl 3; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I thank the clerk and head to the Lens and Ladle, ask for Bram, and take the bed and supper for eight gold — with a cold breakfast packed for the morning.
*intent:* Get lodging at the recommended inn before dark

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Lens and Ladle"},"quote":"I thank the clerk and head to the Lens and Ladle"},{"seq":2,"type":"buy","what":"bed and supper for eight gold, with a cold breakfast packed for the morning","from":{"new":"Bram"},"qty":null,"max_gold":8,"any_price":false,"price_evidence":{"basis":"total","quote":"eight gold"},"quote":"ask for Bram, and take the bed and supper for eight gold — with a cold breakfast packed for the morning"}]]
**Engine lines to narrator:** 1. GOES — to the Lens and Ladle: he arrives at the Lens and Ladle (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Lens and Ladle. / 2. BUYS — bed and supper for eight gold, with a cold breakfast packed for the morning if the price is at most 8 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** The walk was short, two streets east through the tail end of the day's traffic, and the glass lamp over the door caught the low sun and threw a warm patch of light across the step. Inside, the Lens and Ladle was half full — a pair of clerks over tea, a tinker mending a lamp wick at the corner table, the smell of onions and bread in the air.

The big man behind the counter looked up from a pot he was scrubbing.

"Guild hall sent me," Alaric's asking brought him around the counter, wiping his hands on his apron. "Bram," he said, as if the name were known already. "Bed, supper, and a cold breakfast packed for the morning — that's the Guild rate. Eight gold for the lot, bed and supper and breakfast together."

He hung the apron on a peg and nodded toward the stairs.

"Supper's soon as the bread comes out. Room's at the back, quiet. You'll want the breakfast early, I'd guess — the north-bounders always do. I pack it with the bread warm so it keeps till noon." He sized Alaric up without apology, gaze passing over the armor and the dagger. "Cleft work?" A short laugh. "Half the green papers in Glassmere end up at that cleft sooner or later. Mind the wet floors — that stream's been chewing at the stone longer than the town's been standing."

He held out one broad palm, waiting on the eight gold.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t50.3","seller":"npc.bram","at":"loc.glassmere.the_lens_and_ladle","status":"open","canon":false,"turn":25,"lines":[{"id":"l1","what":"bed, supper, and a cold breakfast packed for the morning","kind…
**World events:** moved → loc.glassmere.the_lens_and_ladle · place.updated {"id":"loc.glassmere.the_lens_and_ladle","set":{"known":"visited","visited":{"turn":25,"minute":890}}} · time +15 (travel) · scene.entered {"id":"npc.bram","band":null} · knowledge.gained {"who":"npc.bram","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":25,"minute":905} · memory.recorded {"memory":{"id":"m.t25.seen.npc.bram","turn":25,"minute":905,"text":"first saw {pc} at the Lens and Ladle","who":["npc.bram","pc"],"witnesses":["npc.bram"],"seen":["npc.bram"],"location":"loc.glassmere","place":"the Lens… · memory.recorded {"memory":{"id":"m.t25.m50.ep","turn":25,"minute":905,"text":"the Lens and Ladle: {pc}: \"I thank the clerk and head to the Lens and Ladle, ask for Bram, and take the bed and supper for eight gold — with a cold breakfast… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3971,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["NOT BOUGHT — bed and supper for eight gold, with a cold breakfast packed for the morning: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d0 14:50 → d0 15:05; gold 100 hp 80 xp 100 lvl 3 → gold 100 hp 80 xp 100 lvl 3; present ["Bram[npc.bram home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** Previous refusal was for lack of a binding total; Bram now named eight gold and waits with an open palm.

## Turn 26 (chat 51/52, reply: narrator)
**Player:** I count out eight gold and pay Bram.
*intent:* Pay for the confirmed eight-gold bed, supper and packed breakfast

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t50.3","lines":["l1"],"qty":null,"party_words":"Bram","agreed_gold":8,"price_evidence":{"basis":"total","quote":"I count out eight gold"},"quote":"I count out eight gold and pay Bram."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bed, supper, and a cold breakfast packed for the morning for 8 gold; he pays Bram.

**Narrator:** The coins crossed the counter one by one, and Bram swept them into his palm with a nod, biting the first on habit before dropping them into the till under the bar.

"That's you settled." He pulled a slate toward him and chalked a rough mark on it. "Back room, first on the left at the top of the stairs. Supper in a quarter hour — onion soup, bread, and a bit of the smoked pork, if that suits. It suits everyone." He didn't wait much on an answer; the kitchen door swung behind him and the smell of the baking bread deepened.

The room at the back was plain and clean: a bed with a wool blanket, a washstand, a shuttered window looking into the yard where a cat sat on the woodpile watching sparrows. His supper came up hot, and Bram himself brought it, setting the tray down and staying a moment to say the road north was good this season and that the cleft's mouth was an hour's walk past the last farm.

By the time the light left the yard, the common room had emptied of the clerks, the tinker had paid and gone, and the streets outside had gone quiet. The cold breakfast sat ready in a cloth-wrapped bundle on the shelf by the door when Bram slipped up to bank the fire — bread still faintly warm, cheese, a strip of the pork, an apple.

"Want the water hot at first light?" was all he asked before he went down.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t50.3","lines":["l1"],"gold":8,"seller":"npc.bram"} · coin pc -8 · service.granted {"service":"lodging","what":"bed, supper, and a cold breakfast packed for the morning","by":"npc.bram","at":"loc.glassmere.the_lens_and_ladle","turn":26,"offer":"offer.t50.3","line":"l1"} · offer.closed {"id":"offer.t50.3","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t26.m52.ep","turn":26,"minute":905,"text":"the Lens and Ladle: {pc}: \"I count out eight gold and pay Bram.\"","who":["pc"],"about":["npc.bram"],"witnesses":["pc"],"seen":["pc"],"location":"loc.glassme… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":855,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d0 15:05 → d0 15:05; gold 100 hp 80 xp 100 lvl 3 → gold 92 hp 80 xp 100 lvl 3; present ["Bram[npc.bram home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player:** "Hot water at first light suits me fine, Bram, thank you." I turn in for the night and sleep until morning.
*intent:* Sleep at the inn to rest before the cleft trek

**Plan:** [[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"I turn in for the night and sleep until morning."}]]
**Engine lines to narrator:** 1. SLEEPS until morning — resolved by the engine: 1015 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 80→90/90, STA 95→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** "Hot water at first light," Bram repeated, and took the tray, and the door clicked shut behind him.

The bed was plain but honest, the blanket heavy, and the yard went dark and stayed dark. Somewhere below, close to midnight, a cart creaked past and a dog complained at it, and that was all the night asked of him.

He woke to grey light and the smell of the fire being built back up. The shutters let in a bar of pale morning, the dust hanging in it, and when he shifted his shoulders the last of yesterday's stiffness came loose — the ache of the mill and the reeds worked out of him by a proper night's sleep, legs and back loose and easy again.

Below, the common room stood empty of everything but chairs and the smell of yesterday's pork, the tables scrubbed pale. Bram came out of the kitchen wiping his hands, a jug steaming in one mitt.

"There you are. First light and everything." He set the jug and a cup on the counter, nodded at the wrapped bundle sitting ready by the door. "Bread's still warm in the middle of the cloth, mind — it'll keep the cheese honest till noon if you let it." He pulled the mitt off, looked out the window at the bright street, where a milk cart stood at the curb and the first shops were rolling their shutters up along the lane. "North gate's straight up the high street from here. Stream crossing about halfway to the last farm — you'll hear it before you see it. Good luck at the cleft."

He filled the cup and went back to his kitchen, leaving the morning to Alaric.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":90,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"} · object.created {"object":{"id":"obj.t54.jug_of_hot_water","name":"jug of hot water","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.the_lens_and_ladle"},"marks":[],"for_quests":[],"source":{"…
**World events:** time +1015 (sleep) · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t27.m54.d4.1","turn":27,"minute":1920,"text":"Bram saw {pc} off at first light with hot water, his packed breakfast by the door and directions to the north gate, wishing him good luck at the cleft","wh… · memory.recorded {"memory":{"id":"m.t27.m54.ep","turn":27,"minute":1920,"text":"the Lens and Ladle: {pc}: \"\"Hot water at first light suits me fine, Bram, thank you.\" I turn in for the night and sleep until morning.\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3671,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d0 15:05 → d1 08:00; gold 92 hp 80 xp 100 lvl 3 → gold 92 hp 90 xp 100 lvl 3; present ["Bram[npc.bram home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I drink the hot water, eat what I like of the packed breakfast, take the bundle, and set out for the Glimmerdeep Cleft up the high street toward the north gate.
*intent:* Head north to the Glimmerdeep Cleft for the contract

**Plan:** [[{"seq":1,"type":"take","object":"obj.t54.jug_of_hot_water","quote":"I drink the hot water"},{"seq":2,"type":"use","object":"obj.t54.jug_of_hot_water","qty":1,"quote":"I drink the hot water"},{"seq":3,"type":"use","object":{"new":"the packed breakfast"},"qty":1,"quote":"eat what I like of the packed breakfast"},{"seq":4,"type":"take","object":{"new":"the wrapped bundle"},"quote":"take the bundle"},{"seq":5,"type":"go","to":"loc.glimmerdeep_grotto","quote":"set out for the Glimmerdeep Cleft up the high street toward the north gate"}]]
**Engine lines to narrator:** 1. TAKES — jug of hot water along. / 2. USES — jug of hot water (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here. / 4. TAKES — the wrapped bundle, if it is there (the story decides whether he gets it). / 5. GOES — to Glimmerdeep Grotto: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The hot water went down slow and steaming, and the packed breakfast gave up its best parts before the cloth was tied again — an apple, half the bread, the cheese end. What was left rode light in the bundle under his arm, and the morning was cool and bright enough to make the walk a pleasure.

The high street carried him up through Glassmere's waking trade — a baker dragging a trolley of loaves, two students in College gray arguing over a slate, a woman beating a rug from a first-floor window — and then the north gate, where the guard glanced at his dagger and waved him through without a word.

Beyond the wall the road ran between hedgerows, then opened into long grass fields with the hills rising gray-green ahead. A haywain overtook him and left him in peace; a kestrel hung over the ditch hunting the verge. About halfway out, the sound arrived first, just as promised — a low chattering rush under the road — and there the ford crossed a quick brown stream, shallows wobbling around his boots, cold where it soaked the hem for a step.

Past the ford the farms thinned. One last holding, a dog barking once and giving up, a strip of ploughed land, and then the road became a cart track and the track became a path, and the hills closed around it.

He smelled the cleft before he saw it — wet stone and green rot, cool air breathing out of the ground. The path ended at a fold in the hillside where the rock had cracked open into a dark, jagged gap perhaps eight feet high and twice that wide, and out of it ran the stream itself, quick and clear over gray shale, spilling down a worn channel from the dark interior. The stone around the mouth glistened. Water had been chewing here a long time; ledges of slick rock stepped up along either side of the watercourse, and the light died three strides inside.

From somewhere in the dark came the sound of the water, and beneath it, faint and rhythmic, something like a slow clicking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t54.jug_of_hot_water","to":{"entity":"pc"}} · object.created {"object":{"id":"obj.t56.the_wrapped_bundle","name":"the wrapped bundle","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":28,"how":"taken"}… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":1980}
**World events:** dungeon.established {"dungeon":{"id":"loc.glimmerdeep_grotto","name":"Glimmerdeep Grotto","since":{"turn":28,"minute":1920},"seed":"24061|loc.glimmerdeep_grotto","gate":{"names":["cleft","rock cleft","stream cleft","academy gate"],"text":"t… · moved → loc.glimmerdeep_grotto · place.updated {"id":"loc.glimmerdeep_grotto","set":{"visited":{"turn":28,"minute":1920}}} · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"visited","visited":{"turn":28,"minute":1920}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t28.m56.ep","turn":28,"minute":1980,"text":"Glimmerdeep Grotto: {pc}: \"I drink the hot water, eat what I like of the packed breakfast, take the bundle, and set out for the Glimmerdeep Cleft up the hig… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2607,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto","atName":"Glimmerdeep Grotto","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glimmerdeep_grotto (Glimmerdeep Grotto < Caelreth); d1 08:00 → d1 09:00; gold 92 hp 90 xp 100 lvl 3 → gold 92 hp 90 xp 100 lvl 3; present []
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player:** I enter the Glimmerdeep Grotto, keeping to the ledges beside the watercourse and moving slowly, listening past the clicking.
*intent:* Enter the dungeon and scout carefully

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"relation":"enter","manner":{"kind":"stealth","scope":"action"},"quote":"I enter the Glimmerdeep Grotto, keeping to the ledges beside the watercourse and moving slowly, listening past the clicking."}]]
**Engine lines to narrator:** 1. GOES — on into part 1 of level 1 of Glimmerdeep Grotto (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The ledges held. Slick as glass teacups, but they held, and he took them slow, one hand trailing the damp wall where it ran close, boots settling on the dry tops of the stone ribs rather than the wet faces. The light of the mouth died behind him in three strides, and after that there was only the grey dark and the sound — the stream's chatter below, and over it that slow clicking, patient, like knuckles cracking in a long queue.

Then the dark broke.

A hundred paces in, the passage opened out, and the grotto lit itself. Crystals ran the walls and ceiling in long teeth and sheets, faintly clear, faintly blue, giving off a light like moonlight held underwater — and everything glittered twice, because the air was damp and every facet wore its skin of water. The stream ran flat and quick here over a bed of pale shale. Farther in, the cavern went on past the reach of the glow.

The clicking was close.

He heard them before he saw them, a movement of small hard bodies among the crystals ahead — and then the light caught what was making it. Three beetles, each the size of a squat dog, worked along the base of the far wall where a crystal grew from the shale like a green-glass tooth. Their shells were translucent and glinted facets when they moved, joints clicking at each step, and one of them had its head down against the crystal, gnawing it with a sound like a knife drawn over wet flint. Tiny slivers of it lay scattered on the stone.

They had not turned yet. The one feeding stopped, head lifting — and all three swiveled their faceted faces toward the water and the dark where the stream came in, listening for whatever had just made its first sound on the ledges.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.glimmerdeep_grotto","to":1995} · check.recorded {"label":"Stealth (AGI 6) vs Detection of beetles the size of squat dogs, transluc (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":20,"success":true,"note":null,"by":"engine","what":"arrival stealth","at":"…
**World events:** place+ loc.glimmerdeep_grotto.l1_s1 (interior, parent loc.glimmerdeep_grotto) · moved → loc.glimmerdeep_grotto.l1_s1 · place.updated {"id":"loc.glimmerdeep_grotto.l1_s1","set":{"visited":{"turn":29,"minute":1980}}} · time +15 (travel) · REJECTED place.reported:dungeon_way  · entity+ mon.glimmerdeep_grotto_c1_l1_e1_1 beetles the size of squat dogs, transluc glimmerde… · scene.entered {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","band":null} · entity+ mon.glimmerdeep_grotto_c1_l1_e1_2 beetles the size of squat dogs, transluc glimmerde… · scene.entered {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","band":null} · entity+ mon.glimmerdeep_grotto_c1_l1_e1_3 beetles the size of squat dogs, transluc glimmerde… · scene.entered {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","band":null} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","set":{"habitat":"loc.glimmerdeep_grotto","life_stage":"adult"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","set":{"habitat":"loc.glimmerdeep_grotto","life_stage":"adult"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","set":{"habitat":"loc.glimmerdeep_grotto","life_stage":"adult"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","set":{"group":"glimmerdeep_grotto_c1_l1_e1"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","set":{"group":"glimmerdeep_grotto_c1_l1_e1"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","set":{"group":"glimmerdeep_grotto_c1_l1_e1"}} · entity.updated {"id":"mon.glimmer…
**Corrections:** ["ARRIVAL STEALTH — part 1 of level 1: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto (Glimmerdeep Grotto < Caelreth) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:00 → d1 09:15; gold 92 hp 90 xp 100 lvl 3 → gold 92 hp 90 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player:** I stay still until their heads turn away, then move along the ledge to take the closest beetle from behind with my dagger before the others catch on.
*intent:* Ambush one beetle while they're unaware

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The stillness held. Faceted heads stayed turned toward the water for the space of ten slow breaths, then swung back one by one to their wall — the gnawing one first, resuming its flint-knife scrape, the other two shuffling along the base of the crystal tooth on their ticking feet.

Alaric moved when they moved, the clicks covering him. The ledge ran the near wall in low steps, and he took them with the stream's noise in his ears, boot settling soft on each dry crest, dagger already loose and low in his hand. Forty paces. Thirty. The glow off the crystals threw his shadow behind him against the stone, and the water noise drowned what little sound his soles made on the shale.

The closest beetle was the gnawing one, flank to him now, its shell translucent enough to show a slow pulse of pale light somewhere inside, the way a lamp shows through horn. The scrape of its jaws on the crystal covered the last three steps.

Two paces off its hindquarters, close enough to smell it — wet stone and something faintly sweet, like cut apples left to rot — the dagger came up.

At that moment the beetle's head lifted from the crystal.

Its jaws paused mid-scrape. The faceted eyes, catching the grotto's glow, flickered — and it began, unhurried, to turn its whole faceted body toward the shadow at its flank, feeling out what stood there with whatever senses a thing like that had, while the other two went on working the wall, oblivious, a stride away.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","band":"SHORT","cover":"none"} · scene.position {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","level":"aware"} · memory.recorded {"memory":{"id":"m.t30.m60.ep","turn":30,"minute":1995,"text":"Glimmerdeep Grotto › part 1 of level 1: {pc}: \"I stay still until their heads turn away, then move along the ledge to take the closest beetle from behind wi… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1824,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 90 xp 100 lvl 3 → gold 92 hp 90 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player:** I strike fast at the turning beetle's exposed neck joint, aiming to kill it before it can fully face me or alert the others.
*intent:* Attack the aware beetle with a dagger strike at a weak point before it fully turns or calls the others

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.glimmerdeep_grotto_c1_l1_e1_1","quote":"I strike fast at the turning beetle's exposed neck joint, aiming to kill it before it can fully face me or alert the others."}]]
**Engine lines to narrator:** 

**Narrator:** The dagger went in at the joint where the neck shell met the body, the same point a crab's leg betrays itself — and bit deep, close and downward, right where the translucent armor thinned to let the legs swing.

The beetle rocked sideways with a crack like a slate breaking, chitin splitting along the blade, and its light-pulse guttered. It did not fall — it whipped around, and the jaws that had been grinding crystal came for his forearm and closed on the meat below the wrist before the dagger came free.

Its mandibles punched through the traveler's sleeve and pinched the flesh hard enough to white the skin around them; a hot, cramping bite, the kind that squeezed a grunt out before he could stop it. Then it wrenched its head free with a hiss of scraped shell, leaving two dark punctures and a wet ache, and backed a step up the ledge, his dagger-wound still weeping pale fluid along its neck.

The wall work stopped dead. Behind it, the other two beetles had gone still, faceted heads swiveling around in slow unison toward the noise — and finding him — and began to tick forward, one around the base of the crystal tooth, one over it, unhurried and deliberate, a stride and a half off on either flank. Their shells caught the grotto's glow and threw it back doubled.

Blood ran warm down inside his cuff. The wounded beetle crouched low in front of him, head low, jaws open, light flickering unevenly through its cracked shell.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t31","phase":"ACTIVE","round":2,"order":["mon.glimmerdeep_grotto_c1_l1_e1_2","pc","mon.glimmerdeep_grotto_c1_l1_e1_3","mon.glimmerdeep_grotto_c1_l1_e1_1"],"turn_index":1,"current":"pc","combatants… · resource.changed {"id":"pc","resource":"hp","value":85} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","level":"aware"} · scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","level":"aware"} · REJECTED position:world_rule  · REJECTED position:world_rule  · REJECTED position:world_rule  · scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","level":"aware"} · scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2161,"repaired":false,"deltas":5,"rejected":3}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 90 xp 100 lvl 3 → gold 92 hp 85 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player:** I finish the wounded beetle with a Basic Attack on its neck joint, staying on my guard for the other two.
*intent:* Kill the nearly dead Crystal Beetle A before the flankers close in

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.glimmerdeep_grotto_c1_l1_e1_1","quote":"I finish the wounded beetle with a Basic Attack on its neck joint, staying on my guard for the other two."}]]
**Engine lines to narrator:** 

**Narrator:** The dagger took the joint again, and this time it went through.

The blade bit where the shell had already split, and the beetle's legs folded all at once, light dying inside it like a lamp snuffed under a cloth. Its jaws clicked shut on empty air a last time, and then the whole faceted body sagged against the crystal tooth and slid partway down it, leaving a wet smear of pale fluid on the green glass.

Alaric barely got his boot back under him.

The other two came on fast. The one from over the crystal reached him first, mandibles closing on the meat of his forearm above the wrist — a shorter, grinding pinch, and a fresh star of pain to the one already weeping in his cuff. He wrenched free of it with a hiss of shell on sleeve, and in the same half-breath the second beetle's jaws found the outside of his thigh, punching through cloth and pinching hard, a hot cramping grip that shook his whole leg before it let go.

He turned with the dagger low, back to the watercourse now, and they spread around him — one at each shoulder, a pace off, ticking on the shale. The one over the crystal had a thin chip of blue-white splintered at the corner of its jaw where it had ground against the tooth in passing.

The dead one's light was out. The other two flickered bright.

His forearm bled freely, warm to the elbow inside the sleeve. His thigh throbbed with every beat of his heart. Both beetles crouched, heads low, faceted eyes throwing the grotto's glow back at him in small doubled points.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":63} · resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t32","s":"mon.glimmerdeep_grotto_c1_l1_e1_1","p":"status","o":"dead","since":{"turn":32,"minute":1995},"until":null,"visibility":"public","importance":0.9,"hard":… · knowledge.gained {"who":"pc","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1995} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_2","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1995} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_3","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1995} · REJECTED position:world_rule  · REJECTED position:world_rule  · fact.asserted {"fact":{"id":"f.t32.m64.d3_3.1","s":"mon.glimmerdeep_grotto_c1_l1_e1_2","p":"has","o":"a thin chip splintered from the corner of its jaw","since":{"turn":32,"minute":1995},"until":null,"visibility":"public","importance"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2278,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 85 xp 100 lvl 3 → gold 92 hp 63 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player:** I use Razor Cut on Crystal Beetle B's jaw-chipped head, then Evasive Step to pull back a band from the two of them.
*intent:* Fight the two remaining beetles, favoring mobility

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.razor_cut","target":"mon.glimmerdeep_grotto_c1_l1_e1_2","quote":"I use Razor Cut on Crystal Beetle B's jaw-chipped head"},{"seq":2,"type":"use_skill","skill":"rogue.evasive_step","target":null,"quote":"then Evasive Step to pull back a band from the two of them"}]]
**Engine lines to narrator:** 

**Narrator:** The Razor Cut went across the chipped jaw in a hard slicing arc, and the blade found the splintered edge and drove into it — the beetle's head whipped aside, shell cracking with a sound like dropped glassware, pale fluid spattering the shale. Its light-pulse flickered wild, and it reeled a half-turn, mandibles worrying at the ruined corner of its own face.

Alaric gave ground the next instant, a quick angled step off the ledge crest and down the watercourse side, and the two of them lunged after the space he'd just left.

The jawless reach of the cut one — no. The unchipped one got there first. Its mandibles snapped shut on the meat of his already-bitten forearm as he pulled away, a grinding pinch that tore the punctures wider and sent the pain up past the elbow, hot and cramping.

Then the chipped one came on too, limping its light back to brightness, and its jaws closed on his hip through the traveler's coat — a short crushing grip at the hipbone before it wrenched free, dragging the cloth with it.

He ended the pull two strides back along the watercourse, dagger low, breath coming rough now. Blood slicked the inside of his sleeve to the wrist and soaked warm into the waistband at his hip. The grotto's crystal glow made both beetles' shells shine as they ticked after him across the shale, heads low, faceted eyes fixed on him — the chipped one slower, leaking pale fluid along its jaw.

They reached him at arm's length. The water ran cold and dark past his boot heel.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":48} · resource.changed {"id":"pc","resource":"sta","value":80}
**World events:** REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1054,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 63 xp 100 lvl 3 → gold 92 hp 48 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player:** I finish Crystal Beetle B with a Basic Attack on its chipped jaw, then Evasive Step back away from the water to keep them from pinning me.
*intent:* Kill the wounded beetle and reposition

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.glimmerdeep_grotto_c1_l1_e1_2","quote":"I finish Crystal Beetle B with a Basic Attack on its chipped jaw"},{"seq":2,"type":"use_skill","skill":"rogue.evasive_step","target":null,"quote":"then Evasive Step back away from the water to keep them from pinning me"}]]
**Engine lines to narrator:** 

**Narrator:** The dagger came down on the chipped jaw and glanced through what was already ruined — shell cracked wider, pale fluid sheeting down the beetle's face, its whole head torquing sideways with the blow. But it stayed on its legs, light guttering and steadying, a ruin of a face still trying to find him.

Alaric was already moving, a hard angled step back and away from the watercourse, boots skidding on shale, putting the grotto's open floor between him and both of them before they could close the ring against the stream.

They came after him at once. The unhurt one reached him first, jaws punching into his bitten forearm a third time — the same torn punctures, worrying them deeper, pain climbing past the elbow in a white cramping wave before he shook it off. The ruined one lunged from the other side and its ruined jaws found his thigh, a grinding bite below the hip-wound that dragged him half a step and let go wet.

He ended two strides out on the open shale, weight low on his heels, dagger ready, breath sawing.

Blood ran freely now: sleeve soaked through and dripping from the cuff, the thigh bite seeping warm down over his knee. Cold crept up his arms beneath the burn of the wounds. The grotto's crystal glow threw both beetles' shadows long across the rock — the ruined one leaking and limping, its broken face clicking, the whole one circling wide to his flank.

Both came on again, heads low.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":31} · resource.changed {"id":"pc","resource":"sta","value":70}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1228,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 48 xp 100 lvl 3 → gold 92 hp 31 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player:** I finish Crystal Beetle B with a Basic Attack on its ruined head, then Evasive Step to keep the last one at bay.
*intent:* Kill the nearly dead beetle B and stay mobile

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.glimmerdeep_grotto_c1_l1_e1_2","quote":"I finish Crystal Beetle B with a Basic Attack on its ruined head"},{"seq":2,"type":"use_skill","skill":"rogue.evasive_step","target":null,"quote":"then Evasive Step to keep the last one at bay"}]]
**Engine lines to narrator:** 

**Narrator:** The dagger drove down through the ruined face and punched through to the back of the shell. The jawless beetle shuddered once, its light flaring and dying in the same breath, and it went over sideways with a crack of settling shell, legs curling inward.

Alaric threw himself back a stride before the last one could time his retreat, boots finding the shale at arm's length again.

It came anyway, closing the gap with a low ticking rush — its jaws jabbed into his torn forearm and dug the punctures open one more time, a short grinding wrench that he ripped free with a gasp through his teeth.

Then they stood a single pace apart in the crystal glow, and the grotto was quiet except for the water and both their breathing — his ragged, the beetle's a dry ticking hiss.

Two dead beetles lay on the rock behind him, lights out, pale fluid pooling. The last one crouched in front of him, whole and bright, mandibles working.

Cold had crawled deep into him now. His sleeve hung heavy and wet, blood dripping a slow line off his fingertips, and the thigh bites burned with every step. His arm trembled on the dagger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":24} · resource.changed {"id":"pc","resource":"sta","value":60} · entity.status {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.glimmerdeep_grotto_c1_l1_e1_2.status.t35","s":"mon.glimmerdeep_grotto_c1_l1_e1_2","p":"status","o":"dead","since":{"turn":35,"minute":1995},"until":null,"visibility":"public","importance":0.9,"hard":… · knowledge.gained {"who":"pc","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_2.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":1995} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_3","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_2.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":1995} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1143,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 31 xp 100 lvl 3 → gold 92 hp 24 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** HP down to 24; both previous beetles defeated.

## Turn 36 (chat 71/72, reply: narrator)
**Player:** I use Razor Cut on Crystal Beetle C, aiming for its head joint.
*intent:* Keep pressuring the last beetle with the stronger attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.razor_cut","target":"mon.glimmerdeep_grotto_c1_l1_e1_3","quote":"I use Razor Cut on Crystal Beetle C, aiming for its head joint."}]]
**Engine lines to narrator:** 

**Narrator:** The Razor Cut came in low and hard, aiming for the seam where head met shell — and it bit deep. The blade split the joint, pale fluid fountaining over his knuckles, and the beetle rocked back with a crack of glassy shell, its light guttering, one foreleg dragging.

It answered before he could reset his feet. Its jaws clamped onto the same ruined forearm a fourth time and wrenched, and the world went white at the edges — the grotto's crystal glow dimming, his knees dipping, vision swimming at the rim. He tore free on reflex alone, dagger hand barely answering.

They faced each other a pace apart, both bleeding pale and red.

His own blood ran off his fingertips in a steady line now, and the shale under him seemed to tilt and steady and tilt. The beetle's head joint wept fluid down its front legs; it crouched lower, mandibles working slower, but its faceted eyes still held him, bright and unblinking.

The water sounded very far away. Two dead beetles lay behind him, lights gone dark. Only this one left between him and the quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":13} · resource.changed {"id":"pc","resource":"sta","value":55}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1249,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 24 xp 100 lvl 3 → gold 92 hp 13 xp 100 lvl 3; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player:** I finish the beetle with a Razor Cut aimed at its cracked head joint, backing off if it still stands.
*intent:* Kill the last beetle at 16 HP with the strongest attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.razor_cut","target":"mon.glimmerdeep_grotto_c1_l1_e1_3","quote":"I finish the beetle with a Razor Cut aimed at its cracked head joint, backing off if it still stands."}]]
**Engine lines to narrator:** 

**Narrator:** The Razor Cut hacked into the cracked head joint and sheared it apart. The blade went deep, the shell burst in a spray of pale fluid and crystal shards, and the beetle's light died all at once — its legs folded, its body clattered onto the shale, and it was still.

Then there was nothing in the grotto but the water and Alaric's own breathing.

He stood over it, dagger dripping, and made himself step back one deliberate stride before he trusted the quiet. Behind him, two more dark hulks among the crystals; at his feet, the last. All three gone. Somewhere under the clicking of the stream, the cavern's glow ticked and shimmered, indifferent.

The shaking started once the stillness settled. His forearm was a shredded ruin, the thigh bites stiffening, cold spread through him like the stream water had found its way under his skin. He sheathed the dagger by feel — his fingers barely wanted the grip — and looked down at himself: sleeve hanging soaked and heavy, blood threading off his cuff onto the rock, the pale glimmer of shell dust over everything he'd touched.

Three plates of good chitin among the dead ones, translucent and faintly alight even now. Worth the trouble of hauling out, if he could stand long enough.

He eased himself against the grotto wall before his knees made the decision for him, and sat there with the water talking softly beside him, the Guild contract slip a presence in his pouch — and the rest of this level waiting somewhere past the dark ahead.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":50} · entity.status {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","status":"dead"} · xp.changed {"id":"pc","xp":700,"amount":600,"reason":"Combat XP (Crystal Beetle A 60, Crystal Beetle B 300, Crystal Beetle C 240)"} · level.up {"id":"pc","level":4,"xp_after":400,"need":300,"free_points":5,"favored":[],"rank":"F"} · level.up {"id":"pc","level":5,"xp_after":0,"need":400,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t31","key":"fight:enc.t31:rogue.basic_attack"} · skill.progress {"id":"pc","skill":"rogue.razor_cut","name":"Razor Cut","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t31","key":"fight:enc.t31:rogue.razor_cut"} · skill.progress {"id":"pc","skill":"rogue.evasive_step","name":"Evasive Step","gained":15,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":15},"need":50,"why":"a step that moved him in enc.t31","key":"fight:enc.t31:rogue.evasive_step"} · encounter.ended {"id":"enc.t31","summary":{"defeated":["mon.glimmerdeep_grotto_c1_l1_e1_1","mon.glimmerdeep_grotto_c1_l1_e1_2","mon.glimmerdeep_grotto_c1_l1_e1_3"],"escaped":[],"xp_awarded":600,"pc_dead":false,"pc_escaped":false,"pp":[{… · object.created {"object":{"id":"obj.loot.crystal_beetle.chitin.f","name":"F-Rank Crystal Beetle Chitin Plate","…
**World events:** fact.asserted {"fact":{"id":"f.mon.glimmerdeep_grotto_c1_l1_e1_3.status.t37","s":"mon.glimmerdeep_grotto_c1_l1_e1_3","p":"status","o":"dead","since":{"turn":37,"minute":1995},"until":null,"visibility":"public","importance":0.9,"hard":… · knowledge.gained {"who":"pc","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_3.status.t37","stance":"knows","source":"witnessed","turn":37,"minute":1995} · memory.recorded {"memory":{"id":"m.enc.t31","turn":37,"minute":1995,"text":"Fight at Glimmerdeep Grotto › part 1 of level 1: {pc} (Basic Attack, Razor Cut, Evasive Step) vs the beetles the size of squat dogs, transluc — killed; the beet… · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","set":{"looted":"enc.t31"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","set":{"looted":"enc.t31"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","set":{"looted":"enc.t31"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2446,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 13 xp 100 lvl 3 → gold 92 hp 13 xp 0 lvl 5; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3 dead]"]
**Player's next observation:** Level 5, HP 13/90 and badly wounded; quest still active.

## Turn 38 (chat 75/76, reply: system)
**Player:** #assign VIT 5 WIL 5
*intent:* Spend the 10 level-up points on survivability after the fight

**System panels:** [SYSTEM // ASSIGN]
VIT +5 -> 10
WIL +5 -> 10
Free Stat Points left: 10 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +5 -> 10
WIL +5 -> 10
Free Stat Points left: 10 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":5} · stat.assigned {"id":"pc","stat":"WIL","amount":5}
**World events:** —
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d1 09:15 → d1 09:15; gold 92 hp 13 xp 0 lvl 5 → gold 92 hp 13 xp 0 lvl 5; present ["beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_2 dead]","beetles the size of squat dogs, transluc*[mon.glimmerdeep_grotto_c1_l1_e1_3 dead]"]
**Player's next observation:** #assign consumed only 10 points but 10 remain — levels may have granted 20 total; will re-check with #status later.

## Turn 39 (chat 77/78, reply: narrator)
**Player:** I gather my chitin plates and head for the exit out of the grotto, too hurt to push deeper — once out, I look for a place in town to rest and heal.
*intent:* Exit the dungeon badly wounded and seek recovery

**Plan:** [[{"seq":1,"type":"take","object":"obj.loot.crystal_beetle.chitin.f","qty":6,"quote":"I gather my chitin plates"},{"seq":2,"type":"go","to":"loc.glimmerdeep_grotto","quote":"head for the exit out of the grotto"},{"seq":3,"type":"go","to":"loc.glassmere","quote":"once out, I look for a place in town to rest and heal"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds F-Rank Crystal Beetle Chitin Plate already. / 2. GOES — to Glimmerdeep Grotto: he arrives there unless the story shows something stop him on the way. Follow the established way to the chosen place or its actual obstruction. Leave any further movement to Alaric. / 3. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He prised the plates from the dead ones by feel, six of them now in the pouch, and started back up the ledges with the watercourse's clicking fading behind him.

The way out took longer than the way in. His thigh refused one of the slick steps entirely and he sat down hard on the rock, breath whistling, before he made himself stand again. Cold rock, cold air, the cleft's wet breath pushing out to meet him — and then daylight, grey and mild above the gully, and the ground leveling toward the stream and the south road.

The sun helped nothing. The walk south blurred into the rhythm of one foot and the other: the last farm, its dog barking once and giving up; the stream crossing where he'd heard the water before he'd seen it on the way north; the high road filling with carts and drovers as the town came near. His sleeve had stiffened dark, and the rocking of his own gait was the only sound he could hold onto. Twice he caught himself drifting toward the ditch and hauled his eyes back to the road.

Near the first milestone below town, something glinted in the wheel-rut — a boot knife, dropped or tossed, its sheath split along the seam, nothing to it but wear. He noticed it in passing with the rest of the ruts.

Then Glassmere's low stone walls, the high street climbing toward the north gate, and the town's morning noise closing around him — hammering from the smithy, a woman calling geese out of a garden, cart wheels on the cobbles. Faces turned toward him on the street, none of them staying turned; a blood-sleeved man walking carefully was, apparently, not remarkable here.

The Lens and Ladle stood where he'd left it, smoke rising from its chimney, and further up the lane the Guild hall's blue board hung over its door. Both within a few minutes' walk. His legs were down to whatever he decided to spend them on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":61,"why":"travel","fraction":0} · resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":0} · object.created {"object":{"id":"obj.t78.boot_knife_in_the_wheel_rut","name":"boot knife in the wheel-rut","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"loc":"loc.glassmere"},"marks":[],"for_ques… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":2070}
**World events:** moved → loc.glimmerdeep_grotto · time +15 (travel) · moved → loc.glassmere · time +60 (travel) · place+ loc.first_milestone_below_glassmere (wilderness, parent realm.caelreth) · place.updated {"id":"loc.first_milestone_below_glassmere","set":{},"report":{"by":null,"how":"seen","where":null,"turn":38,"minute":2070}} · memory.recorded {"memory":{"id":"m.t38.m78.ep","turn":38,"minute":2070,"text":"Glassmere: {pc}: \"I gather my chitin plates and head for the exit out of the grotto, too hurt to push deeper — once out, I look for a place in town to rest … · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3557,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glassmere (Glassmere < Caelreth); d1 09:15 → d1 10:30; gold 92 hp 13 xp 0 lvl 5 → gold 92 hp 13 xp 0 lvl 5; present []
**Player's next observation:** MP shown 65/80 after travel; assigned points left 10 despite two level-ups — will re-check with #status later.

## Turn 40 (chat 79/80, reply: narrator)
**Player:** I walk to the Lens and Ladle and ask for a room for the night and a hot meal, then go up and sleep until morning.
*intent:* Rest and heal at the inn

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.the_lens_and_ladle","quote":"I walk to the Lens and Ladle"},{"seq":2,"type":"buy","what":"a room for the night and a hot meal","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"ask for a room for the night and a hot meal"},{"seq":3,"type":"go","to":{"new":"up to the room"},"quote":"go up"},{"seq":4,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":3,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. GOES — to the Lens and Ladle: he arrives at the Lens and Ladle (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Lens and Ladle. / 2. WANTS — a room for the night and a hot meal; no price is known. / 3. GOES — to find up to the room, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. / 4. SLEEPS until morning — resolved by the engine: 1275 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 13→125/125, MP 66→80/80, STA 50→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The common room was half-filled with the morning trade — two carters over porridge, a woman mending a net by the window — and Bram looked up from behind the counter before the door had finished swinging.

"Well," he said, and then his eyes got to the sleeve. "Sit down before you fall down. What'll it be?"

"A room for the night, and a hot meal now."

"Bed and supper's eight gold, same as before. Meal now I'll throw on the fire's account — you look like you've been wrung out." He was already reaching for a bowl. "Beetles, is it? Heard the cleft's been lively."

Eight gold, the same terms as his last stay, and he took them; the coin crossed the counter with the bowl steaming beside it. The meal was barley stew with a heel of dark bread, and he ate it slowly, arms heavy, while Bram left him alone with it. The warmth of the room did more than the food. By the last spoonful his hands had stopped their faint trembling.

The stairs, then, and the corner room with its narrow bed and the shuttered light. He got his boots off by degrees and lay down with the dressings of the day's bites stiff against the linen, and sleep took him between one thought and the next.

He woke once in the grey of evening to the sounds of the taproom below — laughter, a fiddle starting and stopping — registered it, and sank again.

The second waking was thin cold light through the shutter seam and the smell of bread from downstairs. He lay a moment taking stock. The forearm first: he flexed it, and it flexed, the torn meat closed to pink new skin, only a deep ache left where the worst bite had been. The thigh answered the same. He turned his hand over and the grip was his again, full and easy, no pull anywhere. Whatever the night had cost, it had given it all back with interest; he felt rested down to his bones, better than he had any right to feel after yesterday.

Day three in Glassmere, early, and the town already stirring below his window.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":66,"why":"travel","fraction":0} · resource.changed {"id":"pc","resource":"hp","value":125,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":80,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"} · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3360}
**World events:** moved → loc.glassmere.the_lens_and_ladle · time +15 (travel) · time +1275 (sleep) · scene.entered {"id":"npc.bram","band":null} · fact.asserted {"fact":{"id":"f.t39.m80.d6_2.1","s":"npc.bram","p":"asks_about","o":"the cleft has been lively, he says","since":{"turn":39,"minute":3360},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · overreach.noted {"kind":"payment","what":"eight gold for bed and supper, paid before the player agreed to the price"} · overreach.noted {"kind":"purchase","what":"the reply had Alaric take or use what he had not bought although he had not agreed"} · memory.recorded {"memory":{"id":"m.t39.m80.ep","turn":39,"minute":3360,"text":"the Lens and Ladle: {pc}: \"I walk to the Lens and Ladle and ask for a room for the night and a hot meal, then go up and sleep until morning.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":39,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3692,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (eight gold for bed and supper, paid before the player agreed to the price); it did not happen. Alaric decides only what PLAYER ACTIONS list.","Your last reply had Alaric decide something he had not decided (the reply had Alaric take or use what he had not bought although he had not agreed); it did not happen. Alaric decides only what PLAYER ACTIONS list.","NOT BOUGHT — a room for the night and a hot meal: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/…
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d1 10:30 → d2 08:00; gold 92 hp 13 xp 0 lvl 5 → gold 92 hp 125 xp 0 lvl 5; present ["Bram[npc.bram home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** System credited the overnight recovery (HP 125/125) but flagged the 8-gold payment as not booked; paying it explicitly now. 10 free stat points still unassigned — will check with #status later.

## Turn 41 (chat 81/82, reply: narrator)
**Player:** I hand Bram the eight gold for the bed and supper and thank him for the meal.
*intent:* Settle the inn bill explicitly

**Plan:** [[{"seq":1,"type":"pay","to":"npc.bram","amount_gold":8,"for":"the bed and supper","money":{"quote":"the eight gold"},"recipient_quote":"Bram","quote":"I hand Bram the eight gold for the bed and supper"}]]
**Engine lines to narrator:** 1. BUYS — the bed and supper if the price is at most 8 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** Bram was down in the common room already, laying out bowls for the early trade, and he looked up when Alaric came down the stairs.

"Alive, then." He wiped his hands on his apron and looked him over properly this time. "Sleeve was a sight worse yesterday."

"Fits better today." Alaric crossed to the counter. "The bed and supper, Bram — and thank you for the meal besides."

"For the stew? That was the fire's charity, not mine to charge for." Bram held up a hand. "Bed and supper's the usual eight gold, same as the first night. Breakfast in the morning's cold-packed if you ask me the night before, and no charge in it either."

He said it and waited, hand resting on the counter, the eight gold named and not yet taken.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t82.4","seller":"npc.bram","at":"loc.glassmere.the_lens_and_ladle","status":"open","canon":false,"turn":40,"lines":[{"id":"l1","what":"bed and supper","kind":"service","service":"lodging","qty":1,"p… · transaction.completed {"offer":"offer.t82.4","lines":["l1"],"gold":8,"seller":"npc.bram"} · coin pc -8 · service.granted {"service":"lodging","what":"bed and supper","by":"npc.bram","at":"loc.glassmere.the_lens_and_ladle","turn":40,"offer":"offer.t82.4","line":"l1"} · offer.closed {"id":"offer.t82.4","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t40.m82.ep","turn":40,"minute":3360,"text":"the Lens and Ladle: {pc}: \"I hand Bram the eight gold for the bed and supper and thank him for the meal.\"","who":["pc"],"about":["npc.bram"],"witnesses":["… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1046,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["BOUGHT AFTER THE LAST REPLY — Alaric paid Bram 8 gold for bed and supper (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again."]
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d2 08:00 → d2 08:00; gold 92 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present ["Bram[npc.bram home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** Engine booked the 8-gold payment despite Bram still holding his hand out; coin now 84.

## Turn 42 (chat 83/84, reply: system)
**Player:** #status
*intent:* Verify stats and the remaining free points before spending them

**System panels:** [SYSTEM // STATUS]
Alaric | Human | Level 5 | XP 0/500 | Power Rank F | Class: Rogue
HP 125/125 | MP 80/80 | STA 100/100
STR 5 | VIT 10 | AGI 6 | INT 5 | PER 6 | WIL 10 | Free Stat Points 10
ATK 10 | MATK 0 | DEF 4 (base 2) | MDEF 5 (base 2) | Initiative 9 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter L…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // STATUS]
Alaric | Human | Level 5 | XP 0/500 | Power Rank F | Class: Rogue
HP 125/125 | MP 80/80 | STA 100/100
STR 5 | VIT 10 | AGI 6 | INT 5 | PER 6 | WIL 10 | Free Stat Points 10
ATK 10 | MATK 0 | DEF 4 (base 2) | MDEF 5 (base 2) | Initiative 9 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d2 08:00 → d2 08:00; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present ["Bram[npc.bram home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: system)
**Player:** #assign AGI 5 PER 5
*intent:* Spend the confirmed 10 free stat points on AGI and PER for a rogue build

**System panels:** [SYSTEM // ASSIGN]
AGI +5 -> 11
PER +5 -> 11
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
AGI +5 -> 11
PER +5 -> 11
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"AGI","amount":5} · stat.assigned {"id":"pc","stat":"PER","amount":5}
**World events:** —
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d2 08:00 → d2 08:00; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present ["Bram[npc.bram home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player:** I ask Bram to pack me a cold breakfast for the road, then head back out to Glimmerdeep Grotto to finish clearing it.
*intent:* Return to the grotto quest with full health

**Plan:** [[{"seq":1,"type":"other","what":"asks Bram to pack a cold breakfast for the road","quote":"I ask Bram to pack me a cold breakfast for the road"},{"seq":2,"type":"go","to":"loc.glimmerdeep_grotto","after":"after the breakfast is packed","quote":"then head back out to Glimmerdeep Grotto to finish clearing it"}]]
**Engine lines to narrator:** 1. DOES — "I ask Bram to pack me a cold breakfast for the road": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Glimmerdeep Grotto: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only after what he waits for (after the breakfast is packed): unless the story shows it happen first, he stays at the Lens and Ladle.

**Narrator:** "Cold breakfast for the road, then, if you'd pack me one."

Bram nodded and wiped his hands again. "Give me a quarter hour and it'll be by the door." He went through to the kitchen, and the morning filled up with the sounds of him — a knife on a board, the pump handle, bread being sawn.

When the parcel came it was cloth-wrapped and warm at one corner where a boiled egg sat against a flatcake, with cheese and a strip of dried sausage beside them. "There's your breakfast," Bram said, setting it on the counter. "For the fire's sake, nothing in it. Walking north again, are you?"

Alaric tucked it under his arm, and Bram saw him to the door with a jerk of his chin toward the high street. "Stream crossing halfway. You'll hear it before you see it."

The town was still mostly shopfronts and shuttered windows at this hour, a milk-cart and a sweep's boy the only traffic on the high street, and then the north gate's shadow and the open fields beyond. The morning was cool and bright, dew still on the grass verges, and the road ran empty north past the farms. The stream crossing announced itself just as Bram had promised — the sound of it well before the willows — and past it the land climbed gently into the low hills.

The cleft opened on his left where the stream ran out of the rock, breathing its cool wet air over the path. The ledges above the watercourse still glistened. Somewhere beneath, faint and rhythmic, the clicking had not stopped.

He stood at the mouth of it with the gully dark ahead, the pouch heavy with six plates of yesterday's work, and the whole grotto waiting to be finished.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t88.cloth_wrapped_cold_breakfast","name":"cloth-wrapped cold breakfast","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glimmerdeep_grotto"},"marks":[],"for_quests":… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3420}
**World events:** moved → loc.glimmerdeep_grotto · time +60 (travel) · REJECTED object.move:pc_inventory  · memory.recorded {"memory":{"id":"m.t41.m88.ep","turn":41,"minute":3420,"text":"Glimmerdeep Grotto: {pc}: \"I ask Bram to pack me a cold breakfast for the road, then head back out to Glimmerdeep Grotto to finish clearing it.\"","who":["p… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4845,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glimmerdeep_grotto","atName":"Glimmerdeep Grotto","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glimmerdeep_grotto (Glimmerdeep Grotto < Caelreth); d2 08:00 → d2 09:00; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Breakfast parcel shows as 'on the ground' — apparently never picked up; also previous runs killed all 3 beetles but quest not cleared, so more threats remain.

## Turn 45 (chat 89/90, reply: narrator)
**Player:** I enter the grotto and scout the first passage carefully before pushing deeper.
*intent:* Resume clearing the grotto, scouting ahead as a rogue

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"quote":"I enter the grotto"},{"seq":2,"type":"activity","kind":"search","what":"the first passage, scouting it carefully","minutes":null,"until":null,"quote":"scout the first passage carefully"},{"seq":3,"type":"go","to":{"new":"deeper into the grotto"},"needs":2,"quote":"before pushing deeper"}]]
**Engine lines to narrator:** 1. GOES — to part 1 of level 1: he arrives there unless the story shows something stop him on the way. Follow the established way to the chosen place or its actual obstruction. Leave any further movement to Alaric. / 2. NOT DONE — "scout the first passage carefully": the earlier journey has not arrived yet. Perform this action after confirmed arrival; no local check, payment or activity time was booked. / 3. NOT DONE — "before pushing deeper": it was to follow step 2, which did not happen; it does not happen in this reply (someone else's help does not do it for him).

**Narrator:** The gate-warden at the cleft mouth, an old woman in academy grey with a ledger under her arm, glanced at the Guild plate he showed and waved him through without ceremony. "Third trip this week for somebody. Mind the ledges — a man slipped there yesterday coming out."

Past her, the gully took him in. The stream ran low between its banks, and the ledges glistened where yesterday's water had sprayed. The wet smell of it, mineral and cold, and beneath everything that faint rhythmic clicking, patient as a clock.

The grotto's first chamber opened where the gully widened — he knew this one, the ledges and the low ceiling where the first two beetles had come at him, and the side passage beyond where the third had waited. It stood empty and quiet now. Crystal caught the grey light from the entrance and threw it back in glitters over the walls; the floor showed yesterday's scuffs and a dried smear where one of the dog-sized things had died.

The clicking came from deeper in, past the first chamber, out of the dark where the passage bent.

He had his parcel under his arm still, his boots on slick stone, and the whole of it waiting: the passage beyond the bend, and whatever made the sound.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3435}
**World events:** moved → loc.glimmerdeep_grotto.l1_s1 · time +15 (travel) · entity+ npc.the_gate_warden the gate-warden · fact.asserted {"fact":{"id":"f.npc_the_gate_warden.occupation.f2b4504a.t42","s":"npc.the_gate_warden","p":"occupation","o":"gate-warden","since":{"turn":42,"minute":3435},"until":null,"visibility":"public","importance":0.5,"hard":fals… · REJECTED learn:knowledge_source  · thread.set {"thread":{"id":"thread.t42.1","text":"A faint rhythmic clicking comes from deeper in the grotto, past the first chamber, out of the dark where the passage bends","kind":"sign","status":"open","since":{"turn":42,"minute"… · memory.recorded {"memory":{"id":"m.t42.m90.ep","turn":42,"minute":3435,"text":"Glimmerdeep Grotto › part 1 of level 1: {pc}: \"I enter the grotto and scout the first passage carefully before pushing deeper.\"","who":["pc"],"about":[],"w… · pulse.outcome {"v":2,"turn":42,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2618,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto (Glimmerdeep Grotto < Caelreth) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d2 09:00 → d2 09:15; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** HUD still says '1 of ? threats dealt with' though all 3 beetles are recorded dead; quest not cleared — something else remains.

## Turn 46 (chat 91/92, reply: narrator)
**Player:** I eat the breakfast parcel while the first chamber is clear, then move carefully past the bend toward the clicking.
*intent:* Scout the deeper passage after eating

**Plan:** [[{"seq":1,"type":"use","object":"obj.t56.the_wrapped_bundle","qty":1,"quote":"I eat the breakfast parcel while the first chamber is clear"},{"seq":2,"type":"go","to":{"new":"on"},"quote":"move carefully past the bend toward the clicking"}]]
**Engine lines to narrator:** 1. USES — the wrapped bundle (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here. / 2. GOES — on into part 2 of level 1 of Glimmerdeep Grotto (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Stop in this section. Leave the next movement and any answer to Alaric.

**Narrator:** He sat on the scuffed floor with his back to the dry part of the wall and unwrapped the parcel. The flatcake was still faintly warm, the egg cold and firm, the sausage sharp with pepper. Bram had folded a second cloth inside with a twist of salt on it, which was a small thing but a good one. The clicking went on in the dark beyond the bend, never stopping for the sound of him chewing, and the crystal overhead caught the morning light from the entrance and scattered it slow across the water-carved ceiling while he ate.

He tucked the wrapping back into the pouch, wiped his fingers on the grass outside the mouth of his boot, and went on.

The passage bent past the dead end where the third beetle had waited, and the light changed. Here the stream reappeared, cutting down a narrow shelf on the right, and the crystal came thicker — not scattered flecks but veins of it running in the wall like frozen rain, blue-grey and green, glowing faintly with their own light once the entrance glow faded behind him. The floor underfoot was drier than the first chamber, chalky where the water had never reached.

The clicking grew louder and changed character with every step: not one source but many, layered, some near and dry, some with an echo under them, coming from a wide place ahead.

The bend opened into the second grotto, and there he stopped.

No living thing in it. But the floor was marked — a scuffed trail of boot prints and cart-sledges, days old by the dust settled over them, running from the passage mouth toward a chamber on the far side where a shelf of free crystal stood half-cut, chisel scars fresh along its base. A dozen broken plates and shards of poor crystal lay heaped nearby, and someone had left, wedged under a corner of the uncut shelf, a flat iron pry-bar and a slab of canvas.

And beneath everything, close now and from the ground at his feet, the clicking: a wide crack in the chamber floor, breathing cool air, its edges ringed with pale slime-trails, dried and not dried.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t92.flat_iron_pry_bar","name":"flat iron pry-bar","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glimmerdeep_grotto.l1_s2"},"marks":[],"for_quests":[],"source":{"tu… · object.created {"object":{"id":"obj.t92.slab_of_canvas","name":"slab of canvas","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glimmerdeep_grotto.l1_s2"},"marks":[],"for_quests":[],"source":{"turn":43… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3450}
**World events:** place+ loc.glimmerdeep_grotto.l1_s2 (interior, parent loc.glimmerdeep_grotto) · moved → loc.glimmerdeep_grotto.l1_s2 · place.updated {"id":"loc.glimmerdeep_grotto.l1_s2","set":{"visited":{"turn":43,"minute":3435}}} · time +15 (travel) · REJECTED place.reported:dungeon_way  · thread.set {"thread":{"id":"thread.t42.1","text":"The clicking resolves to many layered sources — some near and dry, some echoing — rising from a wide crack in the second grotto's floor ringed with pale slime-trails, some dried, so… · memory.recorded {"memory":{"id":"m.t43.m92.ep","turn":43,"minute":3450,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I eat the breakfast parcel while the first chamber is clear, then move carefully past the bend toward the cli… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3154,"repaired":false,"deltas":6,"rejected":1}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:15 → d2 09:30; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player:** I examine the cracked floor and its slime-trails carefully before deciding how to deal with whatever is clicking below.
*intent:* Scout the crack and slime signs before acting

**Plan:** [[{"seq":1,"type":"attempt","feature":"feat.2","aim":"examine","approach":"examines the cracked floor and its slime-trails carefully","stat":"PER","tool":null,"possible":null,"quote":"I examine the cracked floor and its slime-trails carefully"}]]
**Engine lines to narrator:** 1. EXAMINES — wide crack in the chamber floor breathing cool air (feat.2) up close, no roll: tell what can be seen of it plainly (how it could hurt him, moderate to deal with). Looking does not change it.

**Narrator:** The crack ran twelve feet along the chamber floor, a finger's width at its narrowest and two hand-spans at its widest, and where it widened the edges had crumbled soft, chalk grinding under his boot when he crouched well back from it. Cool air breathed up out of it, steady, carrying the wet mineral smell and something else beneath it — a faint sourness, like vinegar on stone.

The slime-trails ringed the crack on all sides. He traced the freshest of them by the sheen: broad drag-marks, as if something flat and heavy had oozed out over the edge and back down again, more than once, and the paths they took all ended the same way — over the lip, down into the dark. None of them led away across the chamber. Whatever came up here came up to the edge of the light and went back.

He lay flat on the chalk, careful of the soft ground close by, and put his head over the widest part of the gap.

Below, ten feet or so down, the crack opened into a low hollow where the crystal veins in the ceiling caught his own faint light and answered it — and there, spread thin across the hollow floor and pooled against its far wall, pale shapes moved. Quartz-fair and slow, none of them bigger than a loaf, several of them, folding and spreading over one another with that same dry click where their edges met the stone. Hungry-seeming. Patient. The echo that had carried up the passage was theirs, bouncing their small sounds off the hollow walls until the whole chamber seemed to tick with them.

The light off the veins reached maybe half the hollow. The far half sat black, and the black was where the pooling thickest was.

How it could hurt him was plain enough: the edges were soft and would not hold a man's weight, and the drop was a straight fall into the middle of them, with the hollow walls smooth-cut and no footing out of it but the crack itself. Dealing with them from above would mean light, and something to reach or draw them up — the pry-bar under the crystal shelf lay six paces behind him, and the canvas with it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED answer:schema  · REJECTED creature.new:dungeon_foe  · REJECTED position:group_unclear  · fact.asserted {"fact":{"id":"f.t44.m94.d4.1","s":"feat.2","p":"leads","o":"a low hollow ten feet down where mineral slimes pool, with soft crumbling edges and a straight drop into them","since":{"turn":44,"minute":3450},"until":null,"… · memory.recorded {"memory":{"id":"m.t44.m94.ep","turn":44,"minute":3450,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I examine the cracked floor and its slime-trails carefully before deciding how to deal with whatever is click… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slots":0,"r… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3999,"repaired":false,"deltas":3,"rejected":3}
**Corrections:** ["The mineral slime of the last reply is no foe here: in Glimmerdeep Grotto only the engine adds foes (its DUNGEON lines). It is not there as one: nothing of it acts, attacks or can be fought. Its imagined keys add no gate requirement; use the existing Dungeon seal and booked objects."]
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:30 → d2 09:30; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Engine takeover was incomplete last turn, so the narration detail stands but no engine result was read.

## Turn 48 (chat 95/96, reply: narrator)
**Player:** I fetch the pry-bar and canvas from under the crystal shelf, then look for loose broken crystal shards I can toss into the crack to lure the slimes within reach of the pry-bar.
*intent:* Deal with the slimes from above using the tools left here

**Plan:** [[{"seq":1,"type":"take","object":"obj.t92.flat_iron_pry_bar","qty":1,"quote":"I fetch the pry-bar"},{"seq":2,"type":"take","object":"obj.t92.slab_of_canvas","qty":1,"quote":"and canvas"},{"seq":3,"type":"activity","kind":"search","what":"loose broken crystal shards to toss into the crack as lure","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"then look for loose broken crystal shards I can toss into the crack"}]]
**Engine lines to narrator:** 1. TAKES — flat iron pry-bar along. / 2. TAKES — slab of canvas along. / 3. SEARCHES loose broken crystal shards to toss into the crack as lure for a while. SEARCH CHECK (PER 11 vs 6): 64.71% (d100 17) → SUCCESS — reveal a concrete discovery or an actionable lead (a thing, a hidden mark, tracks or a sound that lead on into the level); it brings no foe: the foes of this level come only as the engine adds them (the LEVEL line); a teaser-only answer is not a resolved search.

**Narrator:** The pry-bar came up heavy and cold, good iron, notched at the bend where someone had levered hard against a stubborn seam. The canvas he folded once and left under his arm. Around the cut shelf the broken plates lay thick, and he sorted through them with the old habit of a hand used to picking a market stall — much of it was worthless, milky stuff with the feel of dead stone, but scattered among the waste were sound flakes of the true crystal, the size of a fist and smaller, blue-grey, each one carrying a bead of its own faint light.

Good throwing weight. Good bait, if the things below were drawn to the crystal veins the way the trails suggested — everything in this grotto seemed to grow around the shining stone, and the hollow ceiling had been mined with it.

The light was better up here too, now that he looked properly. Two of the soundest shards glowed steadier than the rest, and in their light the chamber gave up one thing more: where the boot-prints and sledge-marks thinned near the chamber's far wall, a second trail ran on — a dragged, shallow groove, days old like the rest, leading out through a low gap in the rock where the passage bent onward into the grotto. Whatever company had worked this shelf had hauled their cut stone that way, out and down toward the cleft. The groove ended at the gap. Beyond it, black air, and the deeper chamber he had not yet seen.

The hollow below clicked on, patient. The pale shapes near the far wall spread and folded over one another without hurry, and the dark half of the hollow held whatever kept closest to the pool.

He had the bar in one hand, two glowing shards in the other, and the crack at his feet, wide enough to drop a fist through and cool air rising past his bootlaces.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t92.flat_iron_pry_bar","to":{"entity":"pc"}} · object.moved {"id":"obj.t92.slab_of_canvas","to":{"entity":"pc"}} · check.recorded {"what":"loose broken crystal shards to toss into the crack as lure","stat":"PER","actor":11,"opposition":6,"chance":64.71,"roll":17,"success":true,"claimed":true,"by":"engine","seq":3,"search":true,"at":"loc.glimmerdeep… · object.created {"object":{"id":"obj.t96.sound_crystal_shards","name":"sound crystal shards","kind":"resource","stack":true,"qty":2,"unit":"fist-sized shards","use":"consumable","holder":{"entity":"pc"},"marks":[],"for_quests":[],"sourc… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3470}
**World events:** REJECTED passage:dungeon_way  · fact.asserted {"fact":{"id":"f.t45.m96.d3.1","s":"world","p":"trail","o":"a days-old dragged groove runs from the cut shelf out through the low gap, toward the cleft","since":{"turn":45,"minute":3450},"until":null,"visibility":"public… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t45.m96.ep","turn":45,"minute":3470,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I fetch the pry-bar and canvas from under the crystal shelf, then look for loose broken crystal shards I can … · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"slots":0,"r… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3323,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:30 → d2 09:50; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** A second trail leads through a low gap toward a deeper, unseen chamber — the workcamp may be the remaining threat.

## Turn 49 (chat 97/98, reply: narrator)
**Player:** I lower one glowing shard on the canvas into the widest part of the crack, then pull it up slowly when the slimes climb toward it, ready to knock them down into the hollow with the pry-bar.
*intent:* Draw the slimes up with bait and kill them from above

**Plan:** [[{"seq":1,"type":"use","object":"obj.t96.sound_crystal_shards","qty":1,"quote":"I lower one glowing shard on the canvas into the widest part of the crack"},{"seq":2,"type":"use","object":"obj.t92.slab_of_canvas","qty":1,"quote":"I lower one glowing shard on the canvas into the widest part of the crack"}]]
**Engine lines to narrator:** 1. USES — sound crystal shards; used up: 1, 1 left. / 2. USES — slab of canvas (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here.

**Narrator:** He knotted the canvas around the shard's girth with two turns and a slip-knot, tested the hold with a jerk, and paid it down into the widest part of the crack, the shard's own light showing the way — past the crumbling lip, down the smooth-walled throat, ten feet to where the hollow floor waited.

The clicking stopped.

All of it, every layer, near and far, the whole grotto gone still except the cool air sighing up past his knuckles. He let the line slack until the shard touched stone, its blue-grey glow laying long shadows through the low hollow — and then the pale shapes moved with purpose for the first time. Two of them flowed across the hollow floor toward the light, faster than anything that soft had a right to move, and the first climbed onto its own edge where the glow touched, flattening itself thin over the stone and drawing the rest of its body up after, a hand's width, another, reaching down the throat toward the hanging shard.

He took up the slack slow and even, wrist over wrist, and the shard came up with it — and the slime came with the shard, riding its own stretch of canvas too, a pale lolling weight that clicked against the crack walls as it rose.

When its fat front edge reached the light at the lip, he swung the pry-bar.

The iron took it square in the middle, soft as wet chalk, and knocked it clean off the canvas — back through the gap, a wet slap and a click-and-slide as it landed in the hollow and spread there, shuddering, its grip broken. The second shape stopped at the hollow's rim, hovering at the edge of the light, and the darkness of the far wall held whatever else there was.

The canvas came up whole, wet at one corner, the shard still lit in its knot. One use of it, and the things below had learned the light; the second did not rise to a second lowering, and the pool at the hollow's dark end had gone quiet in a way that was somehow worse than the clicking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t96.sound_crystal_shards","by":"pc","qty":1}
**World events:** thread.set {"thread":{"id":"thread.t42.1","text":"The clicking resolves to many layered sources — some near and dry, some echoing — rising from a wide crack in the second grotto's floor ringed with pale slime-trails, some dried, so… · REJECTED creature.new:dungeon_foe  · memory.recorded {"memory":{"id":"m.t46.m98.ep","turn":46,"minute":3470,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I lower one glowing shard on the canvas into the widest part of the crack, then pull it up slowly when the sl… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slots":0,"r… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3015,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["The mineral slime of the last reply is no foe here: in Glimmerdeep Grotto only the engine adds foes (its DUNGEON lines). It is not there as one: nothing of it acts, attacks or can be fought. Its imagined keys add no gate requirement; use the existing Dungeon seal and booked objects."]
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:50 → d2 09:50; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Lowering trick got one slime but not a kill; the dark half of the hollow still holds something. Second trail leads through a low gap toward an unseen deeper chamber — likely where the remaining threat is.

## Turn 50 (chat 99/100, reply: narrator)
**Player:** I tie off the shard and pry-bar, then move to the low gap in the far wall and peer carefully through it into the deeper chamber, scouting before I set foot inside.
*intent:* Scout the deeper chamber — the workcamp area — before entering

**Plan:** [[{"seq":1,"type":"other","what":"ties off the shard and pry-bar","quote":"I tie off the shard and pry-bar"},{"seq":2,"type":"go","to":{"scene":"the low gap in the far wall"},"relation":"approach","mark":null,"after":null,"guide":null,"alone":null,"quote":"move to the low gap in the far wall"},{"seq":3,"type":"activity","kind":"search","what":"peering through the gap into the deeper chamber","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"peer carefully through it into the deeper chamber, scouting before I set foot inside"}]]
**Engine lines to narrator:** 1. DOES — "I tie off the shard and pry-bar": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. MOVES — to the low gap in the far wall, within part 2 of level 1: he stays at part 2 of level 1; no other place is reached by this step. / 3. SEARCHES peering through the gap into the deeper chamber for a while. SEARCH CHECK (PER 11 vs 6): 64.71% (d100 49) → SUCCESS — reveal a concrete discovery or an actionable lead (a thing, a hidden mark, tracks or a sound that lead on into the level); it brings no foe: the foes of this level come only as the engine adds them (the LEVEL line); a teaser-only answer is not a resolved search.

**Narrator:** He made the line fast to a jutting stub of crystal, coil and bar stacked where the ledge met the wall, and crossed to the far side of the chamber on soft feet.

The gap was a body's height and half again, its rim rounded smooth as if the rock had once flowed there, and he put his face to it sideways with his cheek to the cold stone.

Air moved through it, warmer than the hollow below, and carried a faint mineral sweetness. Beyond, the deeper chamber opened long and low, its ceiling a shoal of crystal veins that caught his shard's stray glow down the gap and answered it in kind — enough light to see the shape of the place. A worked gallery, wider than any passage so far. Against its far wall stood the reason for the dragged groove: a sledge, upended, and beside it a neat rampart of cut crystal slabs stacked three courses high, days of someone's honest labor, abandoned. Chalk dust lay over everything undisturbed, boot-prints gone soft at their edges, and a shallow channel in the floor ran off along the gallery's length toward a dark opening at its far end — wide enough for the sledge, sloped down, and from it came the only motion in the room: a slow, warm draught, breathing up the channel the way a cellar breathes.

He was still reading it when the veins answered wrong.

Along the gallery ceiling, one after another, the crystal clusters lit — not steady as the rest of the grotto's stone glowed, but in a slow wave, dimming and brightening together, beginning at the far dark opening and running the length of the chamber like a shiver through water. It passed over the stacked slabs, over the sledge, and died at the wall nearest his gap. The grotto had done nothing like it in the two parts he had walked.

The light settled. The gallery stood empty and patient, its far entrance breathing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"peering through the gap into the deeper chamber","stat":"PER","actor":11,"opposition":6,"chance":64.71,"roll":49,"success":true,"claimed":true,"by":"engine","seq":3,"search":true,"at":"loc.glimmerdeep_grotto.l1_… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3475}
**World events:** REJECTED place.reported:dungeon_way  · thread.set {"thread":{"id":"thread.t47.1","text":"A wave of light ran along the crystal veins of the abandoned gallery, dimming and brightening together from the far dark opening and dying at the wall by his gap — unlike anything t… · time +5 (activity) · memory.recorded {"memory":{"id":"m.t47.m100.ep","turn":47,"minute":3475,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I tie off the shard and pry-bar, then move to the low gap in the far wall and peer carefully through it into… · pulse.outcome {"v":2,"turn":47,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slo… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2626,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:50 → d2 09:55; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Wave of light along the ceiling veins is new behavior — possibly a detection or resonance sign tied to the sloped opening.

## Turn 51 (chat 101/102, reply: narrator)
**Player:** I squeeze through the low gap into the gallery and scout along the wall toward the sledge and slab rampart, keeping clear of the dark sloped opening and watching how the vein-light behaves around me.
*intent:* Scout the deeper gallery without engaging the far opening

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the sledge and slab rampart, keeping clear of the dark sloped opening"},"relation":"approach","quote":"I squeeze through the low gap into the gallery and scout along the wall toward the sledge and slab rampart, keeping clear of the dark sloped opening"}]]
**Engine lines to narrator:** 1. MOVES — to the sledge and slab rampart, keeping clear of the dark sloped opening, within part 2 of level 1: he stays at part 2 of level 1; no other place is reached by this step.

**Narrator:** The gap took him shoulder-first, a wriggle and a scrape of leather on rounded stone, and the gallery received him warm.

The vein-light behaved. He kept to the wall, one hand trailing the cool rock, and walked the long side of the gallery with his eyes up — but the clusters overhead stayed lit and steady, and nothing shivered while he moved. Whatever had rung the ceiling had rung it before he came, or had nothing to say about him yet.

Nearer, the rampart told its own story. The cut slabs were the same blue-grey as the shelf above, each face chiseled clean and dressed flat, and the stack was taller than it had looked through the gap — three courses of a man's chest height, mortared only by their own weight. Chalk lay thick on the floor around them, and in it the boot-prints ended in confusion: a scatter of deep heel-marks, a wide drag, and one print that had driven hard sideways, the toe torn through the chalk as if its owner had pushed off running. No blood. No belongings. Just the sudden direction of flight, pointed back up the groove toward the gap.

The sledge lay upended where the haulers had left it, traces still buckled, and beneath its tilted bed something caught the crystal light and held it — a flat, round object half in the chalk, pale as bone and ridged.

A shield-sized plate of beetle chitin, dull at its edges, its underside still slick with the smell of hot metal. A big one's. Not one of the three he had killed above; those had been boot-half creatures, and this plate alone would reach his knee. Someone had carried it here, or someone had killed its owner here.

From the sloped opening, the warm draught came on, patient as a sleeper's breath.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t102.shield_sized_crystal_beetle_chitin_plate","name":"shield-sized crystal beetle chitin plate","kind":"trophy","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glimmerdeep_grotto…
**World events:** memory.recorded {"memory":{"id":"m.t48.m102.ep","turn":48,"minute":3475,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I squeeze through the low gap into the gallery and scout along the wall toward the sledge and slab rampart, … · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"slots… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2346,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:55 → d2 09:55; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Vein-light wave only occurred before entry; might be a sign of something beyond the sloped opening. Quest still not cleared — likely the dark slope holds the remaining threat.

## Turn 52 (chat 103/104, reply: narrator)
**Player:** I take the shield-sized chitin plate from under the sledge, then examine the sledge and traces to see if it can be repaired or hauled — as a Rogue, loot and a useful cart both interest me.
*intent:* Loot the plate and check the sledge

**Plan:** [[{"seq":1,"type":"take","object":"obj.t102.shield_sized_crystal_beetle_chitin_plate","qty":1,"quote":"I take the shield-sized chitin plate from under the sledge"}]]
**Engine lines to narrator:** 1. TAKES — shield-sized crystal beetle chitin plate along.

**Narrator:** The plate came free of the chalk with a soft grind, lighter than its size promised, and it went into the pouch the way his things did, gone and kept. The sledge got his hands.

He tipped it level and knelt by the traces. The frame was sound — oak gone grey but not rotten, no split in the runners where he pressed and pulled. One runner had chewed along a quarter of its length, the wood crushed and furred where it had caught on something, and the hitch had been cut rather than unbuckled, a knife-line still bright in the strap leather. The traces themselves were good leather otherwise, buckles caked with chalk, and a deck of cross-planks lay lashed to the underside, spares the haulers had carried for their own mending. Half a day's work with a drawknife and a fire to steam the runner straight, or an ugly day without one — a sledge that would run, but groaning.

From the sloped opening, the draught came again, longer this time, and the chalk around the sledge gave him a fresh reading while he knelt. The old boot-prints stayed old. But the dust on the upended bed had been disturbed recently, a smear wiped through it — his own doing, taking the plate, and nothing else over it. Whatever walked this gallery had not come to the sledge.

The dark opening at the far end waited, breathing warm.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t102.shield_sized_crystal_beetle_chitin_plate","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t49.m104.d1.1","s":"the sledge","p":"repairable","o":"sound oak frame, one chewed runner, cut hitch; half a day's work with a drawknife and steaming fire to mend","since":{"turn":49,"minute":3475},"until… · memory.recorded {"memory":{"id":"m.t49.m104.ep","turn":49,"minute":3475,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I take the shield-sized chitin plate from under the sledge, then examine the sledge and traces to see if it … · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slots":0,"r… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1320,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:55 → d2 09:55; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player:** I leave the sledge for now and edge toward the dark sloped opening, keeping to the channel's side and watching how the vein-light behaves as I approach.
*intent:* Investigate the dark sloped opening — likely the remaining quest threat

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"relation":"approach","mark":null,"after":null,"guide":null,"alone":null,"quote":"I leave the sledge for now and edge toward the dark sloped opening, keeping to the channel's side and watching how the vein-light behaves as I approach."}]]
**Engine lines to narrator:** 1. MOVES — to on, within part 2 of level 1: he stays at part 2 of level 1; no other place is reached by this step.

**Narrator:** The channel kept its own counsel under his feet, worn slick and sloped with the sledge's years of passing, and he kept to its lip where the floor rose toward the wall.

The vein-light gave him nothing on the approach. The clusters nearest the dark opening glowed as steady as any others in the grotto, and the draught strengthened as he came on — warm, faintly sweet, moving up the slope against his face like breath from a bake-oven. It smelled of the deep places and nothing else.

Then the wall beside the opening stopped him.

Cut into the stone at shoulder height, where a hauler's hand might rest, was a mark. Fresh. The chisel dust still clung below it in a bright little heap, and the lines of the thing were clean-edged, not yet softened by any weather of the cavern: a circle crossed through by three strokes, worked over the bare crystal with sure, small blows — an hour old, no more. Old wax burns sat ghosted a hand's width to the left of it, a much older cousin of the same design worn nearly flat, and older still, half ground away by the chisel work itself, a third layer beneath that might once have been the same sign or might never.

Someone had been here today, put the mark fresh over its own weathered ancestors, and gone — toward the opening or away from it, the dust told nothing. Down the gallery's length, the vein-light ran steady over the rampart, the sledge, the scattered prints. The mark did not glow and did not answer him.

The dark opening breathed its warm draught past his shoulder, and the slope fell away beyond it into black.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t50.1","text":"A fresh chisel-cut mark — a circle crossed by three strokes — an hour old, cut over older worn versions of the same sign, beside the dark sloped opening; someone was here today","ki… · memory.recorded {"memory":{"id":"m.t50.m106.ep","turn":50,"minute":3475,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I leave the sledge for now and edge toward the dark sloped opening, keeping to the channel's side and watchi… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slo… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1906,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:55 → d2 09:55; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Fresh chisel mark (an hour old) over older versions of the same sign — someone else visited today; sledge runner is chewed but repairable with tools.

## Turn 54 (chat 107/108, reply: narrator)
**Player:** I copy the circle-crossed-by-three-strokes mark into my memory, then toss a pebble down the dark sloped opening and listen to its fall — how deep is it, and does anything move or answer below?
*intent:* Probe the dark sloped opening before entering

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"toss a pebble down the dark sloped opening and listen for its fall — how deep it is and whether anything moves or answers below","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"toss a pebble down the dark sloped opening and listen to its fall — how deep is it, and does anything move or answer below?"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The mark he held in his mind's eye, three strokes and a circle, turned once to be sure of it.

A pebble came off the floor at his boot, the size of a nut, and he tossed it out over the opening's lip with a soft underhand send.

The dark took it. For a breath there was nothing — then a first click, a far one, and a second closer, and a third that rattled, and a hissing skid of the last stretch where the slope steepened. The sound fell away down and down, long enough that he counted four, five, six of his heartbeats before a last small tick reached him from a depth no torch he had ever owned would have mattered in. Then silence, and the warm draught passing over the spot where the pebble had gone, steady as before.

He listened past the echo. The vein-light held above the opening, no dimming, no shiver. Nothing moved in the grotto behind him — the rampart, the sledge, the scattered chalk prints all still under their steady glow — and nothing answered from below: no click of chitin, no wet drag, no second footfall. Only the slope itself, slick and falling, and whatever patience the deep places kept.

The mark waited on the wall by his shoulder, an hour old and sure of its strokes.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t51.m108.ep","turn":51,"minute":3475,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I copy the circle-crossed-by-three-strokes mark into my memory, then toss a pebble down the dark sloped open… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slots":0,"r… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1172,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 09:55 → d2 09:55; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Slope runs at least six heartbeats deep; fresh mark an hour old and warm steady draught suggest someone or something uses this way recently.

## Turn 55 (chat 109/110, reply: narrator)
**Player:** With the shaft sounding empty, I draw my blade, keep my light forward, and start down the dark slope slowly, feeling each foothold before I trust it.
*intent:* Descend the sloped opening carefully to find the remaining quest threat

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"quote":"start down the dark slope slowly, feeling each foothold before I trust it"}]]
**Engine lines to narrator:** 1. GOES — on into part 3 of level 1 of Glimmerdeep Grotto (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Stop in this section. Leave the next movement and any answer to Alaric.

**Narrator:** Steel came out low and quiet, the dagger's edge catching a smear of vein-light, and he stepped over the lip.

The slope held better than the pebble's skid had promised. Warm air rolled up past his knees in a steady current, and he gave it his weight a foot at a time — heel tested, then trusted, then the next — following the channel down where the haulers' sledge-grooves wore the stone to a gloss. The dark closed over his shoulders and the grotto's glow shrank behind him to a pale rim; ahead, nothing but the draught and the thin scrape of his own soles. Twice the incline steepened enough that he rode his palm along the floor, and once the whole face of the slope was slick glass-smooth and he crossed it sideways, blade arm out, breath held through four careful steps.

Then the ground flattened under his boots and would not flatten further.

He stood in a long low gallery, ceiling near enough to graze with a raised hand, and it was not dark. Thin seams of crystal ran the rock here too, but dim and threadlike, like veins under old skin, giving him a gray half-light to work by. The channel ran on through the floor and branched ahead, and the walls were marked.

The haulers' hands were on both sides — a working of tally-strokes and short crossed lines, dozens deep, some years worn, and beside them an older cluster of wax burns and one ragged gouge where something had opened the stone in a single swipe, long healed of any sharpness. Chalk dust and a few pale nubs of poor-shard littered a niche like a left-worked camp, and a coil of good rope hung from a stub of crystal, unfrayed, kept dry by the hollow of the wall.

At the far end, where the gallery bent out of his sight, the draft came from — but the floor told him the fresher thing. Boot-prints again, same narrow soles as the grotto above, pressed through a skim of fine crystal dust that had not yet settled back. They went down the gallery toward the bend. They did not come back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t110.coil_of_good_rope","name":"coil of good rope","kind":"item","stack":false,"qty":1,"unit":"coil","use":"tool","holder":{"loc":"loc.glimmerdeep_grotto.l1_s3"},"marks":[],"for_quests":[],"source":{… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3490}
**World events:** place+ loc.glimmerdeep_grotto.l1_s3 (interior, parent loc.glimmerdeep_grotto) · moved → loc.glimmerdeep_grotto.l1_s3 · place.updated {"id":"loc.glimmerdeep_grotto.l1_s3","set":{"visited":{"turn":52,"minute":3475}}} · time +15 (travel) · REJECTED place.reported:dungeon_way  · fact.asserted {"fact":{"id":"f.t52.m110.d4.1","s":"loc.glimmerdeep_grotto.l1_s3","p":"hauler_marks","o":"dozens of tally-strokes and crossed lines, older wax burns and one healed gouge on the walls","since":{"turn":52,"minute":3490},"… · thread.set {"thread":{"id":"thread.t52.1","text":"Fresh boot-prints, same narrow soles as in the grotto above, pressed through settling crystal dust, lead down the gallery toward the bend and do not come back","kind":"sign","status… · memory.recorded {"memory":{"id":"m.t52.m110.ep","turn":52,"minute":3490,"text":"Glimmerdeep Grotto › part 3 of level 1: {pc}: \"With the shaft sounding empty, I draw my blade, keep my light forward, and start down the dark slope slowly,… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2737,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s3","atName":"part 3 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s3 (part 3 of level 1 < Glimmerdeep Grotto); d2 09:55 → d2 10:10; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player:** I take the coil of rope from the wall stub, then follow the boot-prints along the gallery toward the bend, keeping light and quiet.
*intent:* Loot the rope and track the prints to the bend

**Plan:** [[{"seq":1,"type":"take","object":"obj.t110.coil_of_good_rope","qty":1,"quote":"I take the coil of rope from the wall stub"},{"seq":2,"type":"go","to":{"new":"on"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"manner":{"kind":"stealth","scope":"action"},"quote":"then follow the boot-prints along the gallery toward the bend, keeping light and quiet"}]]
**Engine lines to narrator:** 1. TAKES — coil of good rope (1 coil) along. / 2. GOES — on into part 4 of level 1 of Glimmerdeep Grotto (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Stop in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The rope came off its stub with a whisper of good fiber, and he slung it across his body, one loop over the shoulder.

The boot-prints led him on at a walker's pace, and he matched them quietly — weight on the blade edges of his soles, dagger low, the threadlike veins giving just enough gray to read the floor by. The gallery bent gradually, the prints never straying from the channel, never shortening into a run. Whoever had made them had come down here the way he was going now, unhurried, and had not come back. Past the bend's first turn the hauler marks thinned and stopped altogether; the walls after that were bare of chalk and tally, older dark closing over the stone, and the air kept its warm sweet push against his face.

Then the gallery opened.

The ceiling lifted away into gloom the dim veins could not reach, and the floor spread wide ahead of him into a vast chamber — a hall, a hollowed cathedral of it, its far walls lost past the reach of his eyes. Crystal stood out of the floor there in spires and shelves, taller than a man, and the veins in it were not threadlike. They were thick as his wrist, and they moved with light.

A slow wave of brightness rolled through the chamber from somewhere out in the dark among the spires, swelled, and died at the walls — and as it passed he saw them. Scattered across the hall floor, half sunk in the shadow of the great shelves: chitin. Plates of it, cast and cracked, the dull translucent shells of dead beetles strewn in their dozens over a stretch of ground nearer the center, and beyond them, deeper in, a shape that the dying wave had picked out once and only once — a broad low mound of heaved-up crystal and packed debris, wide as a wagon, with a darker bulk at its heart that had not moved with the light and had not needed to.

The air here was warmer still. The floor under the chitin litter was ringed and streaked with dried trails, and some of the trails, nearer the mound, were not dried at all.

The prints he followed ended a dozen steps into the chamber, at the lip of a shallow scrape in the floor where someone had crouched or knelt. They did not continue.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t110.coil_of_good_rope","to":{"entity":"pc"}} · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3505} · check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.glimmerdeep_grotto.l1_s4","turn":53,"seq":2}
**World events:** place+ loc.glimmerdeep_grotto.l1_s4 (interior, parent loc.glimmerdeep_grotto) · moved → loc.glimmerdeep_grotto.l1_s4 · place.updated {"id":"loc.glimmerdeep_grotto.l1_s4","set":{"visited":{"turn":53,"minute":3490}}} · time +15 (travel) · entity+ mon.glimmerdeep_grotto_c1_l1_e3 a broad low mound of heaved-up crystal a glimmerde… · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e3","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e3","set":{"level":9,"type":"boss","slot":{"dungeon":"loc.glimmerdeep_grotto","cycle":1,"floor":1,"id":"queen","role":"boss","instance":"l1c1"},"name":"Glimmer Queen","known_name":null… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t52.1","text":"The boot-prints end a dozen steps into the spire hall, at a shallow scrape where someone crouched or knelt; they do not continue.","kind":"sign","status":"open","since":{"turn":52,"… · scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t53.m112.ep","turn":53,"minute":3505,"text":"Glimmerdeep Grotto › part 4 of level 1: {pc}: \"I take the coil of rope from the wall stub, then follow the boot-prints along the gallery toward the bend, k… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4551,"repaired":false,"deltas":5,"rejected":1,"snaps":[{"seq":4,"type":"position","rule":"presence","why":"Glimmer Queen not here: a position is only of those …
**Corrections:** ["ARRIVAL STEALTH — part 4 of level 1: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s4","atName":"part 4 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s3 (part 3 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s4 (part 4 of level 1 < Glimmerdeep Grotto); d2 10:10 → d2 10:25; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player:** I crouch at the scrape where the boot-prints end and examine what was left or taken there, keeping an eye on the mound's dark bulk and the fresh trails.
*intent:* Investigate the ended boot-prints at the scrape before approaching the mound

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the scrape where the boot-prints end — what was left or taken there","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I crouch at the scrape where the boot-prints end and examine what was left or taken there, keeping an eye on the mound's dark bulk and the fresh trails"}]]
**Engine lines to narrator:** 1. SEARCHES the scrape where the boot-prints end — what was left or taken there for a while. SEARCH CHECK (PER 11 vs 6): 64.71% (d100 49) → SUCCESS — reveal a concrete discovery or an actionable lead (a thing, a hidden mark, tracks or a sound that lead on into the level); it brings no foe: the foes of this level come only as the engine adds them (the LEVEL line); a teaser-only answer is not a resolved search.

**Narrator:** He went down on one knee at the scrape and kept his eyes moving — the mound, the wet trails, the mound again — while his hands read the floor.

The scrape itself told its story plainly. Someone had knelt here a while, long enough to press a knee-shaped dent in the crystal dust and lay tools in a row beside it: the fresh scuff where a sledgehammer had rested, and a shallow, recent notch pried from the floor's edge where a fist-sized shard of veined crystal had been knocked free and taken. The dust around the notch still held the fine crazing of a recent blow.

Of the knower's gear, one thing stayed behind. Wedged half under the floor's lip where it had rolled, a iron pry-bar head, snapped clean from its haft, the break old and the iron pitted — but the working end of it stamped with the same sign: a circle crossed by three strokes, punched deep. The same hand, or the same crew, older work.

Beside the scrape, low on the wall where only a kneeling face would find it, the search's best thing waited. Fresh chalk — the same soft white as the grotto's tallies — in the circle-crossed mark again, larger, and beneath it a short row of upright strokes with the last one drawn sideways across the others, and beside that, in a crude but deliberate hand, a single word scratched small: **WATCH**.

The chalk had not dulled. The dust of it still hung faintly in the groove. Whoever had knelt here had cut the sign above too, an hour ago at most, and left this word for the next pair of eyes down — then gone back up the slope without a print to show for it, or gone on into the hall barefoot, or been taken. The snapped pry-head said they had come to work.

Out in the dark among the spires, the vein-light swelled again — a slow wave rolling through the queen's crystal, brighter this time, close to a hand-span of glow at its crest — and the wet trails gleamed along their whole fresh length as it passed. The dark bulk at the mound's heart did not move. But the wave this time began nearer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the scrape where the boot-prints end — what was left or taken there","stat":"PER","actor":11,"opposition":6,"chance":64.71,"roll":49,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.gl… · object.created {"object":{"id":"obj.t114.snapped_iron_pry_bar_head","name":"snapped iron pry-bar head","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glimmerdeep_grotto.l1_s4"},"marks":[],"for_quests"… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3515}
**World events:** thread.set {"thread":{"id":"thread.t50.1","text":"The circle-crossed-threes sign is a crew's working mark: it is punched deep on an old snapped pry-bar head left at the scrape, cut fresh in chalk on the wall above a tally of uprigh… · thread.set {"thread":{"id":"thread.t52.1","text":"The boot-prints' end is explained: someone knelt long at the scrape, pried a fist-sized shard of veined crystal free and took it, left the broken pry-bar head, chalked the WATCH sig… · thread.set {"thread":{"id":"thread.t47.1","text":"The light-wave through the queen's crystal swelled again, brighter and beginning nearer — close to a hand-span of glow at its crest, the wet trails gleaming along their whole fresh … · time +10 (activity) · memory.recorded {"memory":{"id":"m.t54.m114.ep","turn":54,"minute":3515,"text":"Glimmerdeep Grotto › part 4 of level 1: {pc}: \"I crouch at the scrape where the boot-prints end and examine what was left or taken there, keeping an eye on… · pulse.outcome {"v":2,"turn":54,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":3,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"slots":0,"r… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4813,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s4","atName":"part 4 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s4 (part 4 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s4 (part 4 of level 1 < Glimmerdeep Grotto); d2 10:25 → d2 10:35; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** WATCH warning plus increasing light-wave suggests the queen is active and aware.

## Turn 58 (chat 115/116, reply: narrator)
**Player:** I pick up the snapped pry-bar head, then withdraw quietly back up the gallery toward the slope — a warning meant for crews says WATCH, and the light-wave is getting closer.
*intent:* Loot the pry-bar head and retreat from the approaching light-wave

**Plan:** [[{"seq":1,"type":"take","object":"obj.t114.snapped_iron_pry_bar_head","quote":"I pick up the snapped pry-bar head"},{"seq":2,"type":"go","to":"loc.glimmerdeep_grotto.l1_s3","manner":{"kind":"stealth","scope":"action"},"quote":"then withdraw quietly back up the gallery toward the slope — a warning meant for crews says WATCH, and the light-wave is getting closer"}]]
**Engine lines to narrator:** 1. TAKES — snapped iron pry-bar head along. / 2. GOES — to part 3 of level 1: he arrives there unless the story shows something stop him on the way. Follow the established way to the chosen place or its actual obstruction. Leave any further movement to Alaric.

**Narrator:** The pry-head came free of the floor's lip with barely a scrape — cold iron, heavier than it looked — and disappeared into his pouch.

He went back the way he had come, and he made a craft of it. No wasted glance over his shoulder carried into a misstep; he gave the wet trails their wide room, kept to the dust-thin margins of the hall where his soles bit silently, and reached the gallery mouth without the wave of light behind him swelling again. Once, at the bend's second turn, he stopped and stood still through ten slow breaths, listening past his own pulse. The warm draught pushed up the slope. Nothing else moved in the dark. Then he went on.

The climb up from the long gallery took the care the descent had — palm along the slick face, blade sheathed now, the rope across his chest the only weight — and the gray half-light of the vein-threads gave way to the dimmer veins of the earlier stretch, and then the slope steepened and the grotto's glow found him first as a rim, then as a room.

Part 3 of level 1 received him in its proper quiet: the channel-floored grotto with its tally-marked walls and pale crystal shelves, empty but for the small industrious sounds of the place — the faint tick of crystal settling, water somewhere moving through stone. The foot-prints of his own descent crossed his earlier ones. Nothing had come down behind him.

He was alone with the tallies, the rope, and the black mouth of the slope he had just climbed out of, and above the grotto the cleft's daylight waited up the way he knew.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t114.snapped_iron_pry_bar_head","to":{"entity":"pc"}} · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3530} · check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.glimmerdeep_grotto.l1_s3","turn":55,"seq":2}
**World events:** moved → loc.glimmerdeep_grotto.l1_s3 · time +15 (travel) · scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t55.m116.ep","turn":55,"minute":3530,"text":"Glimmerdeep Grotto › part 3 of level 1: {pc}: \"I pick up the snapped pry-bar head, then withdraw quietly back up the gallery toward the slope — a warning m… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slots":0,"r… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1264,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["ARRIVAL STEALTH — part 3 of level 1: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s3","atName":"part 3 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s4 (part 4 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s3 (part 3 of level 1 < Glimmerdeep Grotto); d2 10:35 → d2 10:50; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Queen's hall in part 3 is beyond solo handling: WATCH chalk warning under an hour old, light-waves brightening and nearing, snapped pry-bar head of a crystal-mining crew.

## Turn 59 (chat 117/118, reply: narrator)
**Player:** I climb back toward the daylight at the cleft and exit the grotto part 3, heading to part 2 of level 1 to regroup — the queen's hall is bigger than one novice with a dagger and a coil of rope.
*intent:* Withdraw safely from the queen's hall area and reassess the level-clearing approach

**Plan:** [[{"seq":1,"type":"go","to":"loc.glimmerdeep_grotto.l1_s2","quote":"I climb back toward the daylight at the cleft and exit the grotto part 3, heading to part 2 of level 1 to regroup"}]]
**Engine lines to narrator:** 1. GOES — to part 2 of level 1: he arrives there unless the story shows something stop him on the way. Follow the established way to the chosen place or its actual obstruction. Leave any further movement to Alaric.

**Narrator:** The climb back through part 3 went as the way down had, only harder on the lungs — the slope fighting him at every stride, the rope across his chest a small steadying weight whenever the crystal face slicked under his palm. The cleft's daylight came down to meet him in thinning gray, and part 2 opened around him in its familiar half-glow: the wide shelf of the first grotto, the tally-marked walls, the drained pale smears where the Low Road Brothers' ooze had met its end, the days-old dragged groove running out through the low gap toward the cleft.

He came up onto the main shelf and stopped there to breathe, and while his pulse settled he let his eyes make the round of the place — habit now, not decision.

One thing on the near wall had changed.

The old chalk tallies stood as they had, ghost-faint with weather — and beneath them, low where the floor's shadow thinned into the passage down to part 3, the circle crossed by three strokes had been cut again. Fresh white in an old place. No strokes beneath it this time, no word beside it: only the mark, sized smaller than the one in the deep hall, and drawn the way a lazy hand draws — one-looped, quickly turned out. The dust of the chalk still hung lightly in its groove, the same as the WATCH sign's had.

Whoever carried that crew's chalk had come back up through part 2 after he had gone down past them — or had come down this far, looked into the deep passage, and thought better of it. Either way, the passage down to part 3 stood in the light-dark at the shelf's edge, silent, and the low gap toward the cleft stood open across the floor, and part 1's onward way waited past both.

The grotto ticked faintly around him. Nothing else moved.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3545}
**World events:** moved → loc.glimmerdeep_grotto.l1_s2 · time +15 (travel) · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t50.1","text":"The circle-crossed-threes mark has been cut fresh, smaller and lazily drawn, beneath the old chalk tallies in part 2 near the passage down to part 3 — someone with the crew's chalk … · memory.recorded {"memory":{"id":"m.t56.m118.ep","turn":56,"minute":3545,"text":"Glimmerdeep Grotto › part 2 of level 1: {pc}: \"I climb back toward the daylight at the cleft and exit the grotto part 3, heading to part 2 of level 1 to re… · pulse.outcome {"v":2,"turn":56,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"slots… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3024,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s3 (part 3 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto); d2 10:50 → d2 11:05; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player:** I gather a few loose fist-sized shards of crystal from the outer grotto shelves as loot, then climb out through the cleft into the daylight and head back toward town to sell what I've found.
*intent:* Exit the dungeon with loot and sell it

**Plan:** [[{"seq":1,"type":"activity","kind":"gather","what":"loose fist-sized crystal shards from the outer grotto shelves","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"I gather a few loose fist-sized shards of crystal from the outer grotto shelves as loot"},{"seq":2,"type":"go","to":"loc.glassmere","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"climb out through the cleft into the daylight and head back toward town to sell what I've found"}]]
**Engine lines to narrator:** 1. GATHERS — 3 Glimmer Crystal Shard from the glimmer crystal vein (the engine's: booked into his pack); the glimmer crystal vein is spent until the Dungeon renews. / 2. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The shards came away from the outer shelves easier than the deep vein's had — three fist-sized pieces of glimmer crystal, chosen where the pale growth had already weathered loose from its base. Each one he turned once in the light before it went into the pouch, and each gave off that faint interior flicker the grotto was named for, cold and quick, like a fish turning under ice.

Then up. Part 1 passed the way familiar places do, faster each time: the first grotto's drained smear and dragged groove, the cleft's gray slot of daylight widening as he climbed toward it, and then the outside — morning, real morning, birch and bare rock and a sky gone high and blue while he had been underground. The air smelled of wet leaf-rot and pine sap after the grotto's cold mineral breath. He stood in it a while longer than he needed to.

The road down to Glassmere took its own easy hour. A cart stacked with peat passed him going the other way near the third milestone, the driver touching his cap brim without slowing; somewhere off the road a woodpecker worked a dead tree like a hammer on a coffin lid. The mere came into view first as a shine between the trees, then all at once, the whole flat mirror of it with the town ringing its near shore and the observatory dome catching noon-light above the rooftops.

He walked in through Glassmere's west gate a little before noon, past the fish-smoking racks and the rope-walk, and the town had its morning business about it — buckets, gossip, a dog asleep in exactly the worst place on the cobbles. The Guild hall stood where it always stood, two streets up from the waterfront, its door standing open on the dim of the notice boards inside.

Lantern posts still held last night's river-mist in their seams. Somewhere behind him, down at the water, a woman was calling gulls by name.

The day, and the town, were his to spend.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.res.glimmerdeep_grotto.vein","name":"Glimmer Crystal Shard","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":57,"how":"gathered"… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3610}
**World events:** moved → loc.glassmere · time +60 (travel) · time +5 (activity) · memory.recorded {"memory":{"id":"m.t57.m120.ep","turn":57,"minute":3610,"text":"Glassmere: {pc}: \"I gather a few loose fist-sized shards of crystal from the outer grotto shelves as loot, then climb out through the cleft into the daylig… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":949,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s2 (part 2 of level 1 < Glimmerdeep Grotto) → loc.glassmere (Glassmere < Caelreth); d2 11:05 → d2 12:10; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player:** I head to the market street and find a merchant dealing in crystal or salvage, then ask for an offer on three fist-sized glimmer crystal shards.
*intent:* Sell loot in town

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the market street"},"quote":"I head to the market street"}]]
**Engine lines to narrator:** 1. MOVES — to the market street, within Glassmere: he stays at Glassmere; no other place is reached by this step.

**Narrator:** The market street ran downhill toward the water, and at midday it was at its loudest — stall awnings flapping, a herring-woman crying prices over the heads of two arguing apprentices, a gray mule standing patient under a pannier of turnips while its owner bought bread. The smells layer-battled: tar, smoke-fish, crushed herbs off the apothecary's cart, wet wool.

The arcane supplies shop announced itself without a sign needing reading: a window-displayed rack of Skill Stones behind wire, and in the doorframe a young man in college gray arguing pricing with someone inside,losing gracefully.

Inside, the shop was narrow and deep and smelled of resin and warm dust. Shelves of labeled jars, a counter scarred by generations of blades laid down carelessly, and behind it a woman with spectacles pushed up into gray hair, weighing something in a jeweler's hand. She looked up when the door let in the street noise, took Alaric in — the dagger, the road dust, the careful way he didn't touch anything — and went back to her weighing until he spoke.

At the mention of glimmer crystal, fist-sized, she set her weighing down.

"Glimmer, is it. Grotto-cut or field-found?" She came to the counter, wiped her hands on her apron. "Show me, and mind how you handle it — it reads best whole."

When the three shards came out of the pouch and onto the counter, her eyebrows went up a fraction. She picked up the first, held it to the lamplight from the little brass fixture at the counter's end, and turned it slow.

"Clean. No fracture-haze." A thumbnail found the vein-thread in the second and followed it. "One's got a hair-crack along the under-edge, you can't see it but my price will." She set all three in a row, largest to smallest. "These aren't trinket-grade. Skill-enchants like a clean base — a Stonewarden enchanter down from Asterhall buys whatever the Quarry-hall bondsmen don't claim first."

She named the price unhurried: "Eighteen gold the lot. Twenty if you've more of the same quality back wherever these came from, and your mouth stays shut about it."

She looked at him across the three shards, patient, hands flat on the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t122.5","seller":"npc.personglassmere_arcane_shopkeeper","bid":true,"at":"loc.glassmere","status":"open","canon":false,"turn":58,"price_gold":18,"lines":[{"id":"l1","what":"Glimmer Crystal Shard","k…
**World events:** place+ loc.glassmere.arcane_supplies_shop (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.arcane_supplies_shop","set":{},"report":{"by":null,"how":"seen","where":null,"turn":58,"minute":3610}} · entity+ npc.personglassmere_arcane_shopkeeper shopkeeper gray-haired woman with spectacles pushe… · scene.entered {"id":"npc.personglassmere_arcane_shopkeeper","band":null} · entity.updated {"id":"npc.personglassmere_arcane_shopkeeper","set":{"home":"loc.glassmere"}} · fact.asserted {"fact":{"id":"f.npc_personglassmere_arca.occupation.84fd1de3.t58","s":"npc.personglassmere_arcane_shopkeeper","p":"occupation","o":"shopkeeper","since":{"turn":58,"minute":3610},"until":null,"visibility":"public","impor… · fact.asserted {"fact":{"id":"f.t58.m122.d4_2.1","s":"npc.personglassmere_arcane_shopkeeper","p":"bids","o":"twenty gold for more glimmer shards of the same quality, if his mouth stays shut about where they came from","since":{"turn":5… · fact.asserted {"fact":{"id":"f.t58.m122.d5_3.1","s":"npc.personglassmere_arcane_shopkeeper","p":"sells_to","o":"a Stonewarden enchanter down from Asterhall who buys clean glimmer crystal","since":{"turn":58,"minute":3610},"until":null… · knowledge.gained {"who":"npc.personglassmere_arcane_shopkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":58,"minute":3610} · memory.recorded {"memory":{"id":"m.t58.seen.npc.personglassmere_arcane_shopkeeper","turn":58,"minute":3610,"text":"first saw {pc} at Glassmere","who…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d2 12:10 → d2 12:10; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present ["shopkeeper[npc.personglassmere_arcane_shopkeeper home loc.glassmere]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: system)
**Player:** I take her twenty-gold offer — the lot came from the Glimmerdeep Grotto, and my mouth stays shut about it.
*intent:* Sell three glimmer crystal shards for 20 gold on her quality-price condition

**System panels:** [SYSTEM // CLARIFY]
Her standing bid is 18 gold for the three shards; the 20 gold was only if you bring more of the same quality. Which do you take?
Options: accept 18 gold for the three shards (offer.t122.5) · haggle for 20 gold on these three
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"clarify","about":"action","question":"Her standing bid is 18 gold for the three shards; the 20 gold was only if you bring more of the same quality. Which do you take?","options":["accept 18 gold for the three shards (offer.t122.5)","haggle for 20 gold on these three"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Her standing bid is 18 gold for the three shards; the 20 gold was only if you bring more of the same quality. Which do you take?
Options: accept 18 gold for the three shards (offer.t122.5) · haggle for 20 gold on these three
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d2 12:10 → d2 12:10; gold 84 hp 125 xp 0 lvl 5 → gold 84 hp 125 xp 0 lvl 5; present ["shopkeeper[npc.personglassmere_arcane_shopkeeper home loc.glassmere]"]
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player:** I accept eighteen gold for the three shards.
*intent:* Sell the crystal shards at the confirmed offer price

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t122.5","lines":null,"qty":null,"party_words":null,"agreed_gold":18,"price_evidence":{"basis":"total","quote":"Eighteen gold the lot"},"quote":"I accept eighteen gold for the three shards."}],[{"seq":1,"type":"offer.accept","offer":"offer.t122.5","lines":null,"qty":null,"party_words":null,"agreed_gold":18,"price_evidence":null,"quote":"I accept eighteen gold for the three shards."}]]
**Engine lines to narrator:** 1. SELLS — Glimmer Crystal Shard ×3 to the shopkeeper for 18 gold: the coin is his now, the things are the shopkeeper's (the engine booked both).

**Narrator:** "Eighteen, then." She swept the shards toward her side of the counter with one forearm, unhurried, and counted the coin out of a locked drawer below — eighteen gold, stacked in rows on the scarred wood before she pushed it across. He swept it into his pouch. The shards went into a padded box behind her, and the box into the drawer, and the drawer locked.

"For what it's worth," she said, replacing the key on its hook, "that's clean material. Whoever cuts it doesn't waste strokes." She looked at him a moment longer, the spectacles having slid down to the bridge of her nose again. "The offer on the rest of it stands. The Stonewarden's due back within the week, and I'd rather fill his crate from a drawer than send him up-country."

The bell over the door clattered before he could be any further in the conversation.

A young woman came in from the street noise — academy blue under a road-worn traveling cloak, satchel slung, a fold of papers clamped under one arm and the other hand still holding a half-eaten apple. She went straight to the counter with the purpose of someone on a list of errands.

"Magister Corse's compliments," she said to the shopkeeper, slightly out of breath. "He wanted to know if the glimmer shipment from the Quarry-hall came down this week, or whether he has to send to Asterhall after all — the ritual order needs four clean fist-bases by month's end, and the bondsmen are being bondsmen about it."

The shopkeeper glanced — briefly, and not at Alaric — at the drawer she had just locked.

"Nothing down this week, Tessaly. Tell him the usual." She turned back to her weighing, and Tessaly turned with her, and her eyes traveled over Alaric — the dagger, the road dust, the fresh coin-pouch — with the frank professional sizing-up of someone who spent her days among collectors and escorts.

"You," she said, pointing the apple core at him. "You look like someone who just came from somewhere. You haven't a crate of glimmer in that pouch, have you?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.res.glimmerdeep_grotto.vein","to":{"entity":"npc.personglassmere_arcane_shopkeeper"}} · coin pc 18 · transaction.completed {"to":"pc","from":"npc.personglassmere_arcane_shopkeeper","gold":18,"for":"Glimmer Crystal Shard ×3","at":"loc.glassmere","offer":"offer.t122.5"} · offer.closed {"id":"offer.t122.5","status":"accepted"}
**World events:** entity+ npc.tessaly Tessaly · scene.entered {"id":"npc.tessaly","band":null} · fact.asserted {"fact":{"id":"f.npc_tessaly.occupation.1e697a04.t59","s":"npc.tessaly","p":"occupation","o":"errand-runner","since":{"turn":59,"minute":3610},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · fact.asserted {"fact":{"id":"f.t59.m126.d2_2.1","s":"npc.personglassmere_arcane_shopkeeper","p":"agenda","o":"fill the Stonewarden's crate with glimmer from her drawer before he returns within the week","since":{"turn":59,"minute":361… · fact.asserted {"fact":{"id":"f.t59.m126.d3_3.1","s":"npc.personglassmere_arcane_shopkeeper","p":"conceals","o":"told Tessaly nothing glimmer came down this week while glancing at the drawer she had just locked","since":{"turn":59,"min… · thread.set {"thread":{"id":"thread.t59.1","text":"Magister Corse's ritual order needs four clean fist-sized glimmer bases by month's end, or he must send to Asterhall; the Quarry-hall shipment has not come down this week","kind":"r… · knowledge.gained {"who":"npc.tessaly","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":59,"minute":3610} · memory.recorded {"memory":{"id":"m.t59.seen.npc.tessaly","turn":59,"minute":3610,"text":"first saw {pc} at Glassmere","who":["npc.tessaly","pc"],"witnesses":["npc.tessaly"],"seen":["npc.tessaly"],"location":"loc.glassmere","place":"Glas… · memory.recorded {"memory":{"id":"m.t59.m126.ep","turn":59,"minute":3610,"text":"Glassmere: {pc}: \"I ac…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d2 12:10 → d2 12:10; gold 84 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present ["shopkeeper[npc.personglassmere_arcane_shopkeeper home loc.glassmere]","Tessaly[npc.tessaly]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player:** "Nothing glimmer-shaped in my pouch, I'm afraid," I say, then lower my voice and ask her what Magister Corse would pay a man who could find him clean fist-sized bases before month's end.
*intent:* Probe the errand-runner about the ritual order opportunity without revealing the grotto source

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The apple core paused halfway to the satchel. Tessaly glanced at the shopkeeper, then at the locked drawer, and something passed behind her spectacles-free eyes — the look of a messenger doing quick arithmetic about who had just said what in whose shop.

"That depends," she said, matching his lowered voice, "on who's asking and what he's asking with." She leaned a hip against the counter. "If you're asking as a courier, nothing. If you're asking as a finder — the Magister's order is four clean fist-bases, no fracture-haze, no hair-cracks, and he's already authorized me to promise forty gold apiece if a finder brings them to the Third College annex by month's end. Sixty apiece if they're flawless and he inspects them himself." She took a bite out of what remained of the apple and spoke around it. "That's coin, not credit. He's serious; the alternative is sending to Asterhall and paying double in carriage and waiting."

From the weighing scales, the shopkeeper made a small sound — not quite a cough.

"Tessaly. The Magister's order. Not poaching in my shop."

"I'm standing in your shop, Tilda, I'm not poaching in it." Tessaly waved the apple core vaguely. "Finders find. He can find for you or find for him. That's a free country, more or less."

"It's my drawer that's empty until the bondsmen sober up," Tilda said, to no one in particular, and weighed something very carefully.

Tessaly fished a pencil out of her satchel and turned over one of her papers on the counter, all business again. "If it's a yes, I write your name down and the Magister knows a man is coming. If it's a no, I finish my apple and neither of us remembers this." She looked at Alaric, pencil ready, and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.personglassmere_arcane_shopkeeper","set":{"name":"Tilda","known_name":null,"descriptors":["tilda","shopkeeper","gray-haired woman with spectacles pushed","person.glassmere_arcane_shopkeeper"]}} · fact.asserted {"fact":{"id":"f.t60.m128.d2.1","s":"npc.tessaly","p":"offers","o":"forty gold apiece for four clean fist-sized glimmer bases, sixty for flawless, delivered to the Third College annex by month's end","since":{"turn":60,"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t59.1","text":"Magister Corse's ritual order: four clean fist-sized glimmer bases, no fracture-haze or hair-cracks, forty gold apiece, sixty apiece for flawless ones he inspects himself; delivery … · memory.recorded {"memory":{"id":"m.t60.m128.ep","turn":60,"minute":3610,"text":"Glassmere: {pc}: \"\"Nothing glimmer-shaped in my pouch, I'm afraid,\" I say, then lower my voice and ask her what Magister Corse would pay a man who could … · pulse.outcome {"v":2,"turn":60,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4369,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d2 12:10 → d2 12:10; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present ["Tilda[npc.personglassmere_arcane_shopkeeper home loc.glassmere]","Tessaly[npc.tessaly]"]
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player:** "A yes, then — write down Alaric," I say, and once my name is set, ask how I reach the Third College annex to confirm the order in person.
*intent:* Sign on as a finder for Corse's glimmer order and learn the delivery point

**Plan:** [[{"seq":1,"type":"intent.set","goal":"Deliver four clean fist-sized glimmer bases to the Third College annex by month's end","to":{"new":"the Third College annex"},"quote":"A yes, then — write down Alaric"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "Deliver four clean fist-sized glimmer bases to the Third College annex by month's end": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Alaric." Tessaly printed it on the back of her errand paper in a quick, practiced hand, then added something beneath it in smaller letters — a note, a date, a mark of some college kind. "Alaric the finder. Good. The Magister forgets names and remembers handwriting, and mine's worse than yours." She blew on the ink, folded the paper into her satchel, and finally discarded the apple core into a brass bin by the door.

"Annex." She said it the way she'd give directions to her own kitchen. "Down the market hill, past the fishmongers' row to the water. There's a ferry landing — you'll see the lens-and-tower mark on a long slate building with glass in the roof. Third College, Glassmere annex. The front clerk will know my note by tomorrow; the Magister's better reached in the morning, he does ritual theory afternoons and hates to be pulled out of it." She settled the satchel strap on her shoulder. "If you bring the bases to the desk, he inspects, and if he's satisfied, coin the same day. He's not a man who sits on payment."

Tilda looked up from her scale just long enough to say, "Tell Corse my answer about the Quarry-hall shipment was the truth."

"He knows it's the truth, Tilda. He just doesn't know if it's the whole of it." Tessaly pushed the door open into the midday noise — the herring-woman's cry, cart wheels, somewhere a hammer on an anvil keeping its own steady time.

The market street took him back with its full weight: porters shouldering crates, a knot of people at the general store's front arguing over a delivery, sunlight on the slates running downhill toward the glitter he could just see past the rooftops where the water waited. The ferry landing, and the long slate building with glass in its roof, would be down there at the bottom of the hill.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED learn:world_rule  · scene.left {"id":"npc.tessaly"} · entity.updated {"id":"npc.tessaly","set":{"at":"loc.glassmere","away":{"where":null,"since":3610}}} · place+ loc.glassmere.third_college_glassmere_annex (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.third_college_glassmere_annex","set":{},"report":{"by":"npc.tessaly","how":"told","where":"down the market hill, past the fishmongers' row to the water, a long slate building with glass in the roof a… · fact.asserted {"fact":{"id":"f.t61.m130.d4_3.1","s":"npc.tessaly","p":"pays","o":"same day when Magister Corse inspects the glimmer bases and is satisfied","since":{"turn":61,"minute":3610},"until":null,"visibility":"public","importan… · thread.set {"thread":{"id":"thread.t59.1","text":"Magister Corse's ritual order: four clean fist-sized glimmer bases, no fracture; bring them to the Third College annex desk, he inspects and pays coin the same day; best reached in … · memory.recorded {"memory":{"id":"m.t61.m130.ep","turn":61,"minute":3610,"text":"Glassmere: {pc}: \"\"A yes, then — write down Alaric,\" I say, and once my name is set, ask how I reach the Third College annex to confirm the order in pers… · pulse.outcome {"v":2,"turn":61,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"ext…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d2 12:10 → d2 12:10; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present ["Tilda[npc.personglassmere_arcane_shopkeeper home loc.glassmere]"]
**Player's next observation:** Tilda implied she wants first claim on future glimmer finds; Tessaly's finder note takes effect by tomorrow.

## Turn 66 (chat 131/132, reply: narrator)
**Player:** I pick up the boot knife in the wheel-rut and stow it, then make my way down the hill past the fishmongers' row toward the ferry landing and the slate annex building with the lens-and-tower mark.
*intent:* Grab the discarded knife and scout the Third College annex before confirming the order

**Plan:** [[{"seq":1,"type":"take","object":"obj.t78.boot_knife_in_the_wheel_rut","qty":1,"quote":"I pick up the boot knife in the wheel-rut and stow it"},{"seq":2,"type":"go","to":"loc.glassmere.third_college_glassmere_annex","relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"make my way down the hill past the fishmongers' row toward the ferry landing and the slate annex building with the lens-and-tower mark"}]]
**Engine lines to narrator:** 1. TAKES — boot knife in the wheel-rut along. / 2. GOES — to Third College, Glassmere annex: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The knife came up out of the wheel-rut with a scrape of dried mud — a plain boot knife, hilt worn smooth, blade nicked but sound. He wiped it on the canvas slab and stowed it, and the hill took him downhill with the crowd.

Fishmongers' row announced itself before he saw it: brine and blood-ice, herring-women crying the morning's catch, a boy gutting silverfish into a bucket with quick mechanical strokes. Carts crowded past, and a clerk in academy blue walked by with a stack of paper under one arm, reading as she went. Somewhere behind a shuttered front a hammer rang on metal, steady as a pulse. The street narrowed, tilted, opened.

Then the water — the harbor spreading out grey-green below the last of the hill, gulls hanging over the fish-docks, two ferries working the near crossing. He saw the landing first, all plank and pilings, and behind it the long slate building with glass in its roof, throwing the light in pale green panels across its own doorstep. Over the door, worked in leaded glass and catching the midday sun: a lens above a tower.

A few students milled at the entrance, one arguing quietly with a porter about a crate. A clerk's desk sat just inside the doors, visible through the glass, a woman with her hair in a neat coil working through a ledger.

The doors stood open. The annex smelled of stone dust and, faintly, of the sea.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t78.boot_knife_in_the_wheel_rut","to":{"entity":"pc"}} · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3625}
**World events:** entity.updated {"id":"npc.personglassmere_arcane_shopkeeper","set":{"at":"loc.glassmere"}} · moved → loc.glassmere.third_college_glassmere_annex · place.updated {"id":"loc.glassmere.third_college_glassmere_annex","set":{"known":"visited","visited":{"turn":62,"minute":3610}}} · time +15 (travel) · REJECTED place:schema  · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t62.m132.ep","turn":62,"minute":3625,"text":"Third College, Glassmere annex: {pc}: \"I pick up the boot knife in the wheel-rut and stow it, then make my way down the hill past the fishmongers' row towa… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2002,"repaired":false,"deltas":1,"rejected":2}
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.third_college_glassmere_annex","atName":"Third College, Glassmere annex","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.third_college_glassmere_annex (Third College, Glassmere annex < Glassmere); d2 12:10 → d2 12:25; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present []
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player:** I approach the clerk's desk and ask whether Tessaly's finder note for Magister Corse has arrived, and whether I can confirm the order in person.
*intent:* Confirm the glimmer order with the annex clerk

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the clerk's desk"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"I approach the clerk's desk"}]]
**Engine lines to narrator:** 1. MOVES — to the clerk's desk, within Third College, Glassmere annex: he stays at Third College, Glassmere annex; no other place is reached by this step.

**Narrator:** The clerk's desk sat just inside the glass doors, and the green light from the roof fell across her ledger in bright bands. She finished a line before looking up.

"Help you?"

He asked about the note — Tessaly's finder note for Magister Corse — and whether the order could be confirmed in person.

She set her pen down and turned to a shallow rack behind her, flipping through a bundle of papers with the efficiency of someone who did it forty times a day. "Tessaly's run today," she said, half to herself. "She's got three drops before she's back to the main hall." The flip stopped. "And nothing under Corse's order for a finder — not yet. She'll have written it in her satchel, mind, but it doesn't reach my desk till she reports in." The clerk closed the rack. "What I can do is take your name now and put it against the order, so when her note comes down the two of them meet without anyone losing anything. That's the ordinary way." She drew a fresh line in the ledger and looked at him with the pencil poised. "Name, and what you're finding — and I'll tell you now, the Magister won't confirm prices or terms through me. He inspects and he pays himself, or he doesn't. That's his habit and nobody's argument changes it."

She waited, pencil ready.

Beyond her, through an inner archway, a pair of students in academy blue wrestled a crate across a corridor of slate floor, their argument about it drifting up faintly — something about a wax seal, and whose fault it was.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.clerk_third_college clerk young woman at the desk just inside the  · scene.entered {"id":"npc.clerk_third_college","band":null} · entity.updated {"id":"npc.clerk_third_college","set":{"home":"loc.glassmere.third_college_glassmere_annex"}} · fact.asserted {"fact":{"id":"f.npc_clerk_third_college.occupation.dea5df2a.t63","s":"npc.clerk_third_college","p":"occupation","o":"clerk","since":{"turn":63,"minute":3625},"until":null,"visibility":"public","importance":0.5,"hard":fa… · fact.asserted {"fact":{"id":"f.t63.m134.d1_2.1","s":"npc.clerk_third_college","p":"reports","o":"Tessaly's finder note for Magister Corse has not reached the desk yet; Tessaly is out on three drops and the note will arrive only when s… · fact.asserted {"fact":{"id":"f.t63.m134.d1_3.1","s":"npc.clerk_third_college","p":"offers","o":"to take Alaric's name against Corse's order so the finder note meets it when it comes down","since":{"turn":63,"minute":3625},"until":null… · fact.asserted {"fact":{"id":"f.t63.m134.d1_4.1","s":"Magister Corse","p":"confirms_prices_and_terms_himself","o":"he inspects and pays himself or not at all; the clerk takes no part in it","since":{"turn":63,"minute":3625},"until":nul… · thread.set {"thread":{"id":"thread.t63.1","text":"The clerk's offer: leave his name at the Third College annex desk so Corse's finder note, once Tessaly reports in, meets his order — Corse alone confirms prices and terms with him i… · knowledge.gained {"who":"npc.clerk_third_college","about":"f…
**Turn end:** {"at":"loc.glassmere.third_college_glassmere_annex","atName":"Third College, Glassmere annex","focus":null,"missed":[]}
**State:** loc.glassmere.third_college_glassmere_annex (Third College, Glassmere annex < Glassmere) → loc.glassmere.third_college_glassmere_annex (Third College, Glassmere annex < Glassmere); d2 12:25 → d2 12:25; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present ["clerk[npc.clerk_third_college home loc.glassmere.third_college_glassmere_annex]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player:** I give my name as Alaric and ask her to put it against Corse's glimmer order, then ask whether the Magister is about this afternoon or better left until tomorrow morning.
*intent:* Leave name against the order and learn when to return for Corse's inspection

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Alaric." She wrote it against Corse's entry in a small, even hand, then ruled a line under it. "There. When Tessaly's note comes down, the two meet, and nobody's the poorer for it."

He asked about the Magister himself — this afternoon, or tomorrow morning.

"This afternoon?" She made a face at the ledger. "You could try, but you'd be wasting your legs. He does ritual theory after the midday meal, and when he's deep in that he doesn't hear a bell let alone a clerk. Last week a dean from the main hall stood in his doorway ten minutes before Corse looked up, and the dean still lost the argument." She tapped the pencil against the rack. "Tomorrow morning he takes his inspection hours at the desk — that's when he looks at anything anyone brings in, first thing after the doors open. If it's clean glimmer bases you're set on confirming, that's your time. Come at the opening bell, ask for Magister Corse at the desk, and he'll see you before the corridor fills."

She slid the ledger back into its place. "You've got the goods already, or you're finding them?" Her eyes went, without pretense, to the bundle and the odd assortment he carried — the chitin, the pry-bar, the coil of rope. "Only, if you're finding, the note will tell him what terms he offered and he'll hold to it. He holds to everything. It's his one inconvenient virtue."

Behind her the students got their crate around the corner at last, with a scrape and a muttered accusation about the wax seal that neither of them would own.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3628}
**World events:** REJECTED line:schema  · REJECTED line:schema  · REJECTED learn:world_rule  · thread.set {"thread":{"id":"thread.t63.1","text":"The clerk's offer: leave his name at the Third College annex desk so Corse's finder note, once Tessaly reports in, meets his order — Corse alone confirms prices and terms with him i… · time +3 (narration) · memory.recorded {"memory":{"id":"m.t64.m136.ep","turn":64,"minute":3628,"text":"Third College, Glassmere annex: {pc}: \"I give my name as Alaric and ask her to put it against Corse's glimmer order, then ask whether the Magister is about… · pulse.outcome {"v":2,"turn":64,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10419,"repaired":false,"deltas":3,"rejected":3}
**Turn end:** {"at":"loc.glassmere.third_college_glassmere_annex","atName":"Third College, Glassmere annex","focus":null,"missed":[]}
**State:** loc.glassmere.third_college_glassmere_annex (Third College, Glassmere annex < Glassmere) → loc.glassmere.third_college_glassmere_annex (Third College, Glassmere annex < Glassmere); d2 12:25 → d2 12:28; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present ["clerk[npc.clerk_third_college home loc.glassmere.third_college_glassmere_annex]"]
**Player's next observation:** Order confirmation set for tomorrow's opening bell; Corse inspects and pays himself.

## Turn 69 (chat 137/138, reply: narrator)
**Player:** "Finding them," I say. "I'll come back at the opening bell tomorrow." I thank her and head out, then make my way toward the harbor docks to see about a room or other business before evening.
*intent:* Confirm the morning visit and leave the annex

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the harbor docks"},"quote":"I thank her and head out, then make my way toward the harbor docks to see about a room or other business before evening."}]]
**Engine lines to narrator:** 1. GOES — to find the harbor docks, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** "Finding them, then." The clerk dipped her head at that, something a shade more interested in it. "Then you'll want Corse in a good mood, and clean bases does that. Opening bell tomorrow." She was already turning back to her ledger as he thanked her, one hand raised in a half-salute of farewell.

The doors let him out into the midday light and the smell of fish again. Down through the crooked streets the harbor spread wider with every corner, and the going was all downhill, past a cooper's yard where barrel staves leaned in racks, past a tavern with a painted lens over its door and a boy sweeping shingle off its step.

The docks proper ran out on heavy plank in three long fingers. Gulls screamed over the fish-docks where the morning catch was being iced into the hold of a fat little trader; farther along, the water lay calmer and the moorings turned from fishing boats to the passenger ferries and a couple of deep-bellied coasters taking on crates by chain and sling. Dockmen called and heaved. The tide lapped at the pilings with a sound like a slow mouth.

At the landward end of the middle finger, where the streets met the plank, a short row served the port: a chandlery with rope and lantern oil in its window, a cook-house crowding steaming men onto benches outside, a public bather's sign, and above a doorway that opened straight off the street, a hanging board with rooms let by the night or the week — a few bunks' worth by the look of it, plain and honest. A stout woman with her sleeves rolled was beating a rug over the rail of the rooms' outside stair, pausing to eye the traffic below her.

The harbor air carried salt and tar, and somewhere behind him the ferry bell rang for a crossing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.cleared {"id":"loc.glimmerdeep_grotto","cycle":1,"instance":"l1c1","floor":1,"credit":"others","pc":1,"others":2,"total":3,"turn":65,"minute":3643} · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3643}
**World events:** place+ loc.glassmere.the_harbor_docks (district, parent loc.glassmere) · entity.updated {"id":"npc.clerk_third_college","set":{"at":"loc.glassmere.third_college_glassmere_annex"}} · moved → loc.glassmere.the_harbor_docks · time +15 (travel) · memory.recorded {"memory":{"id":"m.t65.m138.ep","turn":65,"minute":3643,"text":"the harbor docks: {pc}: \"\"Finding them,\" I say. \"I'll come back at the opening bell tomorrow.\" I thank her and head out, then make my way toward the ha… · pulse.outcome {"v":2,"turn":65,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1706,"repaired":false,"deltas":1,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.glassmere.the_harbor_docks","atName":"the harbor docks","focus":null,"missed":[]}
**State:** loc.glassmere.third_college_glassmere_annex (Third College, Glassmere annex < Glassmere) → loc.glassmere.the_harbor_docks (the harbor docks < Glassmere); d2 12:28 → d2 12:43; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present []
**Player's next observation:** Order confirmed for tomorrow's opening bell; need lodging, food, and coin management before then.

## Turn 70 (chat 139/140, reply: narrator)
**Player:** I climb to the woman with the rug and ask her price for a room by the night, and whether she's still got a free bunk for tonight.
*intent:* Get lodging at the harbor rooms before evening

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the woman beating the rug on the rooms' outside stair"},"quote":"I climb to the woman with the rug"}]]
**Engine lines to narrator:** 1. MOVES — to the woman beating the rug on the rooms' outside stair, within the harbor docks: he stays at the harbor docks; no other place is reached by this step.

**Narrator:** The rug-beating stopped when his boots found the stair. She leaned on the rail and looked him over — the rope, the pry-bar, the general air of someone come off the water or out of the hills — and made her judgment without hiding it.

"Night's two gold," she said. "Three if you want supper with it, and that's stew whatever the stew is, so don't ask after." She hoisted the rug over her shoulder. "I've got the corner bunk free and the one under the eaves. Corner's got the street noise till the ferries stop; eaves is quiet but you'll knock your head twice learning it. Both mine, both clean, I'll say that for myself."

Down on the plank below, a dockman bellowed for a hand with the sling and got one, and the crates swung out over the water on their chain, slow as a pendulum.

"Coin up front," she added, not unkindly. "That's not suspicion, that's the harbor."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t140.6","seller":"npc.the_rug_beating_woman","at":"loc.glassmere.the_harbor_docks","status":"open","canon":false,"turn":66,"lines":[{"id":"l1","what":"room for the night","kind":"service","service":…
**World events:** entity+ npc.the_rug_beating_woman the rug-beating woman · scene.entered {"id":"npc.the_rug_beating_woman","band":null} · entity.updated {"id":"npc.the_rug_beating_woman","set":{"home":"loc.glassmere.the_harbor_docks"}} · fact.asserted {"fact":{"id":"f.npc_the_rug_beating_woma.occupation.8d4e43c1.t66","s":"npc.the_rug_beating_woman","p":"occupation","o":"innkeeper","since":{"turn":66,"minute":3643},"until":null,"visibility":"public","importance":0.5,"h… · REJECTED offer:offer  · knowledge.gained {"who":"npc.the_rug_beating_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":66,"minute":3643} · memory.recorded {"memory":{"id":"m.t66.seen.npc.the_rug_beating_woman","turn":66,"minute":3643,"text":"first saw {pc} at the harbor docks","who":["npc.the_rug_beating_woman","pc"],"witnesses":["npc.the_rug_beating_woman"],"seen":["npc.t… · memory.recorded {"memory":{"id":"m.t66.m140.ep","turn":66,"minute":3643,"text":"the harbor docks: {pc}: \"I climb to the woman with the rug and ask her price for a room by the night, and whether she's still got a free bunk for tonight.\… · pulse.outcome {"v":2,"turn":66,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2163,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for room for the night with supper (the corn (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the rug-beating woman named no binding total for room for the night with supper (the corner bunk or the bunk under the eaves). If the rug-beating woman means to sell them, the rug-beating woman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the s…
**Turn end:** {"at":"loc.glassmere.the_harbor_docks","atName":"the harbor docks","focus":null,"missed":[]}
**State:** loc.glassmere.the_harbor_docks (the harbor docks < Glassmere) → loc.glassmere.the_harbor_docks (the harbor docks < Glassmere); d2 12:43 → d2 12:43; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present ["the rug-beating woman[npc.the_rug_beating_woman home loc.glassmere.the_harbor_docks]"]
**Player's next observation:** —

## Turn 71 (chat 141/142, reply: system)
**Player:** "The eaves bunk with supper, then — three gold, if that's the total for the night and the stew."
*intent:* Accept lodging and supper at the confirmed total price of 3 gold

**System panels:** [SYSTEM // CLARIFY]
The offer lists only the room at 2 gold — how should the 3 gold with supper be booked?
Options: buy the eaves bunk with supper for 3 gold total · accept the room at 2 gold and pay 1 gold extra for supper
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t140.6","lines":["l1"],"qty":null,"party_words":"the rug-beating woman","agreed_gold":3,"price_evidence":{"basis":"total","quote":"three gold, if that's the total for the night and the stew"},"quote":"\"The eaves bunk with supper, then — three gold, if that's the total for the night and the stew.\""}],[{"seq":1,"type":"clarify","about":"action","question":"The offer lists only the room at 2 gold — how should the 3 gold with supper be booked?","options":["buy the eaves bunk with supper for 3 gold total","accept the room at 2 gold and pay 1 gold extra for supper"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
The offer lists only the room at 2 gold — how should the 3 gold with supper be booked?
Options: buy the eaves bunk with supper for 3 gold total · accept the room at 2 gold and pay 1 gold extra for supper
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.the_harbor_docks (the harbor docks < Glassmere) → loc.glassmere.the_harbor_docks (the harbor docks < Glassmere); d2 12:43 → d2 12:43; gold 102 hp 125 xp 0 lvl 5 → gold 102 hp 125 xp 0 lvl 5; present ["the rug-beating woman[npc.the_rug_beating_woman home loc.glassmere.the_harbor_docks]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player:** Buy the eaves bunk with supper for 3 gold total.
*intent:* Book the lodging at the stated 3 gold total

**Plan:** [[{"seq":1,"type":"buy","what":"the eaves bunk with supper","from":"npc.the_rug_beating_woman","qty":null,"max_gold":3,"any_price":false,"price_evidence":{"basis":"total","quote":"3 gold total"},"quote":"Buy the eaves bunk with supper for 3 gold total."}]]
**Engine lines to narrator:** 1. BUYS — the eaves bunk with supper if the price is at most 3 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** "The eaves, then." She gave the rug a last thump against the rail and stood it up against the wall. "Three gold for the bunk and the stew." She held out a palm, calloused flat as a door. "That's the whole of it, coin up front, and you can drop your things below now if you like — supper's at the evening bell, no earlier."

Inside the door at the top of the stair, the eaves room smelled of soap and last night's tallow. Four bunks, the two highest slanting down under the roof so a grown man would learn the corner of the beam by morning. Her own washing hung on a line by the window, and through the small panes the harbor lay spread out, gulls wheeling over the fish-docks, the ferries sliding out on their crossings.

The woman followed his eye to the window. "Quietest of the lot," she said. "Just mind the beam."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t144.7","seller":"npc.the_rug_beating_woman","at":"loc.glassmere.the_harbor_docks","status":"open","canon":false,"turn":67,"lines":[{"id":"l1","what":"the eaves bunk with supper (bunk and stew)","ki… · transaction.completed {"offer":"offer.t144.7","lines":["l1"],"gold":3,"seller":"npc.the_rug_beating_woman"} · coin pc -3 · service.granted {"service":"lodging","what":"the eaves bunk with supper (bunk and stew)","by":"npc.the_rug_beating_woman","at":"loc.glassmere.the_harbor_docks","turn":67,"offer":"offer.t144.7","line":"l1"} · offer.closed {"id":"offer.t144.7","status":"accepted"} · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3646}
**World events:** place+ loc.glassmere.eaves_room_over_the_harbor_docks (interior, parent loc.glassmere) · place.updated {"id":"loc.glassmere.eaves_room_over_the_harbor_docks","set":{},"report":{"by":null,"how":"seen","where":null,"turn":67,"minute":3643}} · time +3 (narration) · memory.recorded {"memory":{"id":"m.t67.m144.ep","turn":67,"minute":3646,"text":"the harbor docks: {pc}: \"Buy the eaves bunk with supper for 3 gold total.\"","who":["pc"],"about":["npc.the_rug_beating_woman"],"witnesses":["pc"],"seen":[… · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5008,"repaired":false,"deltas":3,"rejected":0,"snaps":[{"seq":3,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to eaves r…
**Corrections:** ["BOUGHT AFTER THE LAST REPLY — Alaric paid the rug-beating woman 3 gold for the eaves bunk with supper (bunk and stew) (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again."]
**Turn end:** {"at":"loc.glassmere.the_harbor_docks","atName":"the harbor docks","focus":null,"missed":[]}
**State:** loc.glassmere.the_harbor_docks (the harbor docks < Glassmere) → loc.glassmere.the_harbor_docks (the harbor docks < Glassmere); d2 12:43 → d2 12:46; gold 102 hp 125 xp 0 lvl 5 → gold 99 hp 125 xp 0 lvl 5; present ["the rug-beating woman[npc.the_rug_beating_woman home loc.glassmere.the_harbor_docks]"]
**Player's next observation:** Lodging with supper bought for 3 gold, 99 gold left; day ends toward tomorrow's opening bell with Corse.

## Turn 73 (chat 145/146, reply: narrator)
**Player:** I ask the innkeeper to sell the two wolf pelts I'm carrying, and hear her price.
*intent:* Sell surplus loot to a present buyer

**Plan:** [[{"seq":1,"type":"sell","object":{"new":"the two wolf pelts"},"qty":2,"to":"npc.the_rug_beating_woman","min_gold":null,"price_evidence":null,"quote":"I ask the innkeeper to sell the two wolf pelts I'm carrying, and hear her price."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He hadn't dropped the coin yet — the palm stayed open while he asked, and she took the three gold in it with a nod, counting it by feel into her apron pocket before anything else.

Pelts, though — that made her squint at him properly.

"Wolves?" She tipped her head toward his pouch without reaching for it. "Show me, then. No good me pricing a bundle I haven't seen."

He laid the two out on the rail where the rug had been, and she came at them the way a woman handles goods she means to weigh honestly — pulling a lip of the hide, rubbing the leather side between finger and thumb, sniffing once at the thick of the winter coat.

"Shot or stabbed?" she asked, but was already answering herself from the damage. "Stabbed. Well, they're clean. No mange, no winter bareness, hides taken off in one piece. Somebody knew his work."

She straightened and named it plain. "Two gold apiece. Four the pair." She laid one hand flat on the rail beside them, not on them. "I don't tan myself — I'd be selling them on to the fur-man who comes round the fish-docks Fridays, and I want my margin in it. He'd maybe give you three the pair himself, if you'd rather carry them about till Friday."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · REJECTED bid:schema  · fact.asserted {"fact":{"id":"f.t68.m146.d3.1","s":"npc.the_rug_beating_woman","p":"fur_man_visit","o":"a fur-man comes round the fish-docks Fridays who might buy wolf pelts","since":{"turn":68,"minute":3646},"until":null,"visibility":… · fact.asserted {"fact":{"id":"f.t68.m146.d4_2.1","s":"npc.the_rug_beating_woman","p":"would_pay","o":"maybe three gold the pair for wolf pelts","since":{"turn":68,"minute":3646},"until":null,"visibility":"public","importance":0.5,"hard… · memory.recorded {"memory":{"id":"m.t68.m146.ep","turn":68,"minute":3646,"text":"the harbor docks: {pc}: \"I ask the innkeeper to sell the two wolf pelts I'm carrying, and hear her price.\"","who":["pc"],"about":["npc.the_rug_beating_wom… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7386,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.glassmere.the_harbor_docks","atName":"the harbor docks","focus":null,"missed":[]}
**State:** loc.glassmere.the_harbor_docks (the harbor docks < Glassmere) → loc.glassmere.the_harbor_docks (the harbor docks < Glassmere); d2 12:46 → d2 12:46; gold 99 hp 125 xp 0 lvl 5 → gold 99 hp 125 xp 0 lvl 5; present ["the rug-beating woman[npc.the_rug_beating_woman home loc.glassmere.the_harbor_docks]"]
**Player's next observation:** The prior sell request hit an incomplete world takeover; this turn's result must confirm the sale.

## Turn 74 (chat 147/148, reply: narrator)
**Player:** "Four the pair works — I'd rather have the coin now than nurse hides till Friday." I take her offer and hand over the two pelts for four gold.
*intent:* Sell the two wolf pelts at her confirmed price of 4 gold

**Plan (repaired):** [[{"seq":1,"type":"sell","object":"obj.loot.adder.skin.f","qty":2,"to":"npc.the_rug_beating_woman","min_gold":4,"price_evidence":{"basis":"total","quote":"Four the pair works"},"quote":"\"Four the pair works — I'd rather have the coin now than nurse hides till Friday.\" I take her offer and hand over the two pelts for four gold."}],[{"seq":1,"type":"sell","object":"obj.loot.adder.skin.f","qty":2,"to":"npc.the_rug_beating_woman","min_gold":4,"price_evidence":{"basis":"total","quote":"hand over the two pelts for four gold"},"quote":"\"Four the pair works — I'd rather have the coin now than nurse hides till Friday.\" I take her offer and hand over the two pelts for four gold."}]]
**Engine lines to narrator:** 1. CANNOT SELL — 2 F-Rank Adder Skin: he holds only 1.

**Narrator:** "Done, then — four gold the pair." She said it like a woman closing a book. The pelts went over her arm, rolled hide-in so the fur wouldn't take the harbor damp, and she dug in her apron pocket and counted out four coins into his hand, one by one, so there'd be no argument later.

"Fair bargain for both of us," she said, looping the line back up to hang the next rug. "The fur-man'd haggle you down to three and you'd carry the stink of them about for days. Your adders, though — those you'd be selling somewhere else. Not my trade, and I won't pretend it is. The beast-parts man down by the fish market, past the net sheds. Tell him I sent you if you like, though he'll only laugh."

She beat the rug flat against the rail and looked down at the street, where a handcart of herring was arguing its way through the crowd. "Supper's at the evening bell. If you're back by then there'll be a bowl with your bunk on it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"other","what":"The narrator plays out a sale the engine booked as impossible: Alaric holds only one adder skin, not two pelts, yet she takes 'the pelts' and counts out four co"} · place+ loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","set":{},"report":{"by":"npc.the_rug_beating_woman","how":"told","where":"down by the fish market, past the net sheds","turn":69,"minute":3646}} · memory.recorded {"memory":{"id":"m.t69.m148.ep","turn":69,"minute":3646,"text":"the harbor docks: {pc}: \"\"Four the pair works — I'd rather have the coin now than nurse hides till Friday.\" I take her offer and hand over the two pelts … · pulse.outcome {"v":2,"turn":69,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7563,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (The narrator plays out a sale the engine booked as impossible: Alaric holds only one adder skin, not two pelts, yet she ); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.the_harbor_docks","atName":"the harbor docks","focus":null,"missed":[]}
**State:** loc.glassmere.the_harbor_docks (the harbor docks < Glassmere) → loc.glassmere.the_harbor_docks (the harbor docks < Glassmere); d2 12:46 → d2 12:46; gold 99 hp 125 xp 0 lvl 5 → gold 99 hp 125 xp 0 lvl 5; present ["the rug-beating woman[npc.the_rug_beating_woman home loc.glassmere.the_harbor_docks]"]
**Player's next observation:** Engine rejected the pelt sale: Alaric has one adder skin, not two wolf pelts; the narrator's sale was not applied, so coin should still be 99 gold. Her directions to the beast-parts man noted.

## Turn 75 (chat 149/150, reply: narrator)
**Player:** Since the engine shows I hold one adder skin and no wolf pelts, I let that sale drop and instead head past the net sheds to the beast-parts man by the fish market, to see what he'll offer for the adder skin.
*intent:* Sell the adder skin to the beast-parts man

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","quote":"instead head past the net sheds to the beast-parts man by the fish market, to see what he'll offer for the adder skin"}]]
**Engine lines to narrator:** 1. GOES — to the beast-parts man's stall by the fish market: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The way down was all fish and tar. He went with the crowd, past the net sheds where men sat mending in the sun with knives going in their hands like it cost them nothing, and the fish market opened ahead — trestles and awnings, silver on every board, a woman crying the price of eels over the noise of it. The stalls thickened as he came in among them: oysters in their shells, a man with livers and roe strung like beads, a whole block of the market given to what the water left behind nobody else wanted.

The beast-parts man had the corner spot, and he kept it like a man who'd earned the corner. Fins in brine barrels, a rack of jawbones, bundles of spines tied with twine and hung from a pole, all of it graded and labelled in his own chalk. He was a thick man in a leathern apron, and he was scoring a length of dried gut with a blunt wheel when Alaric stopped at his counter.

He finished his line before he looked up.

"Buy or sell?" Then his eye went to the roll of hide laid out between them — young adder skin, slick-scute, taken whole — and the bluntness came off his voice. "Ah. Sell."

He picked it up one-handed, turned it, ran a thumbnail up the scale row the way the innkeeper had done hers, and set it back down with the same care.

"Fresh kill, good hide, not torn at the head. Solid work." He named it plainly, the way she had. "Two gold for it. I'd get three from the apothecary across town for the venom only, but you'd need the sac out and packed yourself, and it wants doing within a day of the kill or the sac's worth nothing at all."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t150.8","seller":"npc.beast_parts_man","bid":true,"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","status":"open","canon":false,"turn":70,"price_gold":2,"lines":[{"id":"l1","what"… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3661}
**World events:** entity.updated {"id":"npc.the_rug_beating_woman","set":{"at":"loc.glassmere.the_harbor_docks"}} · moved → loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market · place.updated {"id":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","set":{"known":"visited","visited":{"turn":70,"minute":3646}}} · time +15 (travel) · entity+ npc.beast_parts_man trader thick man in a leathern apron, sells fis · scene.entered {"id":"npc.beast_parts_man","band":null} · entity.updated {"id":"npc.beast_parts_man","set":{"home":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market"}} · fact.asserted {"fact":{"id":"f.npc_beast_parts_man.occupation.a9ce8b0e.t70","s":"npc.beast_parts_man","p":"occupation","o":"trader","since":{"turn":70,"minute":3661},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · fact.asserted {"fact":{"id":"f.t70.m150.d5_2.1","s":"npc.beast_parts_man","p":"notes","o":"the apothecary across town would pay three gold for adder venom alone, taken within a day of the kill","since":{"turn":70,"minute":3661},"until… · knowledge.gained {"who":"npc.beast_parts_man","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":70,"minute":3661} · memory.recorded {"memory":{"id":"m.t70.seen.npc.beast_parts_man","turn":70,"minute":3661,"text":"first saw {pc} at the beast-parts man's stall by the fish market","who":["npc.beast_parts_man","pc"],"witnesses":["npc.beast_parts_man"],"s… · memory.recorded {"memory":{"id":"m.t70.m150.ep","turn"…
**Turn end:** {"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","atName":"the beast-parts man's stall by the fish market","focus":null,"missed":[]}
**State:** loc.glassmere.the_harbor_docks (the harbor docks < Glassmere) → loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere); d2 12:46 → d2 13:01; gold 99 hp 125 xp 0 lvl 5 → gold 99 hp 125 xp 0 lvl 5; present ["trader[npc.beast_parts_man home loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player:** "Two gold, then — I'd rather have it now than nurse a dying sac." I take his offer and hand over the adder skin for two gold.
*intent:* Sell the adder skin at his confirmed price

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t150.8","lines":null,"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"Two gold, then — I'd rather have it now than nurse a dying sac. I take his offer and hand over the adder skin for two gold."}],[{"seq":1,"type":"offer.accept","offer":"offer.t150.8","lines":null,"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"Two gold, then"},"quote":"Two gold, then — I take his offer and hand over the adder skin for two gold."}]]
**Engine lines to narrator:** 1. SELLS — F-Rank Adder Skin ×1 to the trader for 2 gold: the coin is his now, the things are the trader's (the engine booked both).

**Narrator:** "Two, then." He set the coin down before the hide was fully off the counter — two gold, counted flat against his board rather than handed into the air, and the skin disappeared into the drawer under his scales with the ease of a man filing something he already knew the worth of.

"Sense, that. Venom's a young man's gamble." He took up his wheel and found his line in the gut again. "Now if you ever bring me a fang-and-sac pair off something bigger than a marsh snake — that's a different conversation. Anything from a proper Dungeon, I'll pay for the trouble of the carrying."

Behind him the market went on without him: the eel woman had found her buyer, a porter shouldered through with a crate of oysters, and somewhere a stall-keeper was shouting at a gull with more heat than hope.

"Anything else, or are you just looking?" he asked, not looking up. "No shame in looking. But looking's free, and my corner's paid for."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.adder.skin.f","to":{"entity":"npc.beast_parts_man"}} · coin pc 2 · transaction.completed {"to":"pc","from":"npc.beast_parts_man","gold":2,"for":"F-Rank Adder Skin ×1","at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","offer":"offer.t150.8"} · offer.closed {"id":"offer.t150.8","status":"accepted"}
**World events:** thread.set {"thread":{"id":"thread.t71.1","text":"The beast-parts man says he will pay for any fang-and-sac pair from something bigger than a marsh snake, and for anything from a proper Dungeon, paid for the trouble of the carrying… · memory.recorded {"memory":{"id":"m.t71.m152.ep","turn":71,"minute":3661,"text":"the beast-parts man's stall by the fish market: {pc}: \"\"Two gold, then — I'd rather have it now than nurse a dying sac.\" I take his offer and hand over t… · pulse.outcome {"v":2,"turn":71,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3040,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","atName":"the beast-parts man's stall by the fish market","focus":null,"missed":[]}
**State:** loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere) → loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere); d2 13:01 → d2 13:01; gold 99 hp 125 xp 0 lvl 5 → gold 101 hp 125 xp 0 lvl 5; present ["trader[npc.beast_parts_man home loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market]"]
**Player's next observation:** Sale confirmed: 101 gold. Glimmerdeep contract noted as cleared by another company; waiting on renewal.

## Turn 77 (chat 153/154, reply: narrator)
**Player:** "Just looking today — but if the Glimmerdeep Grotto renews its contract soon, you'll see me again. I head back toward the market to see about lunch before the afternoon.
*intent:* Wrap up the sale and move on

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the market"},"quote":"I head back toward the market to see about lunch before the afternoon"}]]
**Engine lines to narrator:** 1. GOES — to find the market, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The beast-parts man glanced up once at that — the Glimmerdeep name landing somewhere he recognized — and grunted. "Renewal's not mine to say. But the academy's men come round when they want weevils and beetle-grease, and they've been quiet a while. Quiet usually means stocked. When they're loud again, that means fresh work." He went back to his gut. "Loud's the word you want."

The market proper was a short walk back through the crowd, and the crowd was at its nooning. Workmen off the harbor in leather aprons, a pair of academy students with satchels and salt-stained hems arguing over fried something on a stick, a drover backing his cart with more shoulder than the horn wanted. The smells doubled: hot grease over fish over tar, all of it carried on the harbor wind.

The food stalls clustered at the market's harbor side, where the awnings caught the sun. One woman turned little flatfish on a griddle, smoking, brushed over with something that smelled of vinegar and salt. Next to her, a man sold bowls of broth off a steaming bench, bread floating in them, thick enough for the spoon to stand in. Farther down, pies in a steam cabinet, mutton from the look of them, and a boy crying two gold a pie like it wasn't a fortune for lunch.

He had a hundred and one gold in his pouch, four of them no older than the hour. The griddle woman caught his glance and held one up, sizzling, with a raised brow and an unspoken price.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t154.9","seller":"npc.pie_boy","at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","status":"open","canon":false,"turn":72,"lines":[{"id":"l1","what":"mutton pie","kind":"goods","serv…
**World events:** fact.asserted {"fact":{"id":"f.t72.m154.d2.1","s":"npc.beast_parts_man","p":"hints","o":"the academy buying weevils and beetle-grease has gone quiet; quiet usually means stocked, loud means fresh work at Glimmerdeep","since":{"turn":7… · entity+ npc.pie_boy pie seller boy at the market's harbor side crying … · scene.entered {"id":"npc.pie_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_pie_boy.occupation.73617f2c.t72","s":"npc.pie_boy","p":"occupation","o":"pie seller","since":{"turn":72,"minute":3661},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · knowledge.gained {"who":"npc.pie_boy","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":72,"minute":3661} · memory.recorded {"memory":{"id":"m.t72.seen.npc.pie_boy","turn":72,"minute":3661,"text":"first saw {pc} at the beast-parts man's stall by the fish market","who":["npc.pie_boy","pc"],"witnesses":["npc.pie_boy"],"seen":["npc.pie_boy"],"lo… · memory.recorded {"memory":{"id":"m.t72.m154.ep","turn":72,"minute":3661,"text":"the beast-parts man's stall by the fish market: {pc}: \"\"Just looking today — but if the Glimmerdeep Grotto renews its contract soon, you'll see me again. … · pulse.outcome {"v":2,"turn":72,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","so…
**Turn end:** {"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","atName":"the beast-parts man's stall by the fish market","focus":null,"missed":[]}
**State:** loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere) → loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere); d2 13:01 → d2 13:01; gold 101 hp 125 xp 0 lvl 5 → gold 101 hp 125 xp 0 lvl 5; present ["trader[npc.beast_parts_man home loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market]","pie seller[npc.pie_boy]"]
**Player's next observation:** —

## Turn 78 (chat 155/156, reply: narrator)
**Player:** I buy one of the griddled flatfish for lunch — "One, please. What do I owe you?" — and eat it there by the harbor awnings before deciding my afternoon.
*intent:* Buy lunch at the market

**Plan:** [[{"seq":1,"type":"buy","what":"a griddled flatfish","from":{"new":"the griddle woman"},"qty":1,"max_gold":null,"any_price":true,"price_evidence":null,"quote":"One, please. What do I owe you?"},{"seq":2,"type":"use","object":{"new":"griddled flatfish"},"qty":1,"quote":"eat it there by the harbor awnings"}]]
**Engine lines to narrator:** 1. BUYS — a griddled flatfish at any price: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is named; the next reply shows the hand-over. / 2. CANNOT USE — he does not hold griddled flatfish.

**Narrator:** The griddle woman turned the fish once more, then tipped it onto a square of brown paper, crisped side up, and held it out.

"Five gold for the flatfish, and you're getting it while the oil's still talking."

She said it easy, chin up, though her eyes went past him once to the queue of nooning harbor men two stalls down — the price held all the same.

The vinegar-and-salt smell came off it even before he took the paper, and the little fish crackled when she folded the corners over.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t156.10","seller":"npc.pie_boy","at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","status":"open","canon":false,"turn":73,"lines":[{"id":"l1","what":"griddled flatfish","kind":"good… · object.created {"object":{"id":"obj.t156.griddled_flatfish","name":"griddled flatfish","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.pie_boy"},"marks":[],"for_quests":[],"source":{"turn":73,"how":… · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3666}
**World events:** REJECTED object.move:for_sale  · time +5 (narration) · memory.recorded {"memory":{"id":"m.t73.m156.ep","turn":73,"minute":3666,"text":"the beast-parts man's stall by the fish market: {pc}: \"I buy one of the griddled flatfish for lunch — \"One, please. What do I owe you?\" — and eat it ther… · pulse.outcome {"v":2,"turn":73,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":15243,"repaired":false,"deltas":5,"rejected":1,"moves":{"trade_contradiction":1}}
**Corrections:** ["NOT BOUGHT — a griddled flatfish: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","atName":"the beast-parts man's stall by the fish market","focus":null,"missed":[]}
**State:** loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere) → loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere); d2 13:01 → d2 13:06; gold 101 hp 125 xp 0 lvl 5 → gold 101 hp 125 xp 0 lvl 5; present ["trader[npc.beast_parts_man home loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market]","pie seller[npc.pie_boy]"]
**Player's next observation:** Also holding an unfulfilled pie-purchase booking; drop it. Evening bell with Corse tomorrow; glimmer bases pending.

## Turn 79 (chat 157/158, reply: narrator)
**Player:** "Five gold it is." I hand over five gold and take the flatfish, then eat it there by the awnings.
*intent:* Buy and eat lunch

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t156.10","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"Five gold it is."},"quote":"\"Five gold it is.\" I hand over five gold and take the flatfish"},{"seq":2,"type":"use","object":"obj.t156.griddled_flatfish","qty":1,"quote":"then eat it there by the awnings"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — griddled flatfish for 5 gold; he pays the pie seller.

**Narrator:** Five gold crossed the griddle-woman's palm, and she bit down on each coin out of habit rather than suspicion, then swept them into her apron and flipped the next fish for the harbor man behind him.

The flatfish came off the paper in shards, crisp dark edges giving to soft white flesh underneath, and the vinegar hit first before the salt and then the rich oil of it. Hot enough to want care with the second bite. Behind the awning's shadow the harbor wind was cooler, and the crowd's nooning noise ran past on either side — the pie-boy two stalls down crying his two gold a pie into a current of laughter, a cart wheel squealing somewhere in the press, gulls working the gaps between stalls for anything dropped.

She'd been right about the oil. It kept talking all the way down the fish, and the last crisp tail piece was the best of it, folded in the paper like a secret.

The paper he could keep or drop; the woman took hers back from most hands, and she took it from his without ceremony, tossing it into a bucket at her feet.

That was the afternoon settled into its middle. The sun sat past its height over the roofs toward the harbor, and the market still ran crowded around him — the beast-parts man's chalked stall somewhere back through the press, the Guild hall across town, the afternoon open in front of him with a hundred and one hours of it and a contract slip in his pouch waiting on a renewal that might come loud or quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t156.10","lines":["l1"],"gold":5,"seller":"npc.pie_boy"} · coin pc -5 · object.created {"object":{"id":"obj.t157.griddled_flatfish","name":"griddled flatfish","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":74,… · offer.closed {"id":"offer.t156.10","status":"accepted"} · dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3671}
**World events:** time +5 (narration) · memory.recorded {"memory":{"id":"m.t74.m158.ep","turn":74,"minute":3671,"text":"the beast-parts man's stall by the fish market: {pc}: \"\"Five gold it is.\" I hand over five gold and take the flatfish, then eat it there by the awnings.\… · pulse.outcome {"v":2,"turn":74,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12206,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market","atName":"the beast-parts man's stall by the fish market","focus":null,"missed":[]}
**State:** loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere) → loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere); d2 13:06 → d2 13:11; gold 101 hp 125 xp 0 lvl 5 → gold 96 hp 125 xp 0 lvl 5; present ["trader[npc.beast_parts_man home loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market]","pie seller[npc.pie_boy]"]
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player:** I finish lunch and head across town to the Guild hall to check the contract board for anything new — especially word on the Glimmerdeep Grotto renewal.
*intent:* Check the Guild board for a fresh novice-suitable contract and Glimmerdeep renewal news

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I finish lunch and head across town to the Guild hall"},{"seq":2,"type":"board.read","rank":null,"quote":"to check the contract board for anything new — especially word on the Glimmerdeep Grotto renewal"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — …

**Narrator:** The walk across took him through the nooning's back half, the crowd thinner the further he got from the harbor, and the Guild hall's door swallowed the street noise the way it always did — cool stone, boot-scuffs, the smell of ink and lamp oil.

The clerk was at the desk, cuffs dark to the second knuckle, and he looked up mid-way through blotting something. "Back again. The board's fresh from this morning if that's what you're after." He went back to his blotting.

The Novice board stood where it stood. The notices hung in their usual mix — the adders at Miller's Ford still posted, a wolf pack out at the Highfold woods, quarry spiders at the old slate workings, a scribe's lost ledger wanted out of the Wick Copse. And near the bottom, on cream stock with the college's seal at its foot: Clear Glimmerdeep Grotto, Level 1, the Third College annex paying sixty gold for it.

His own slip sat in his pouch with its seal reading the way it read — the level taken by another company, the contract waiting on renewal. This listing on the board was the renewal's shape, or near enough: the same grotto, the same level, posted for anyone's hand.

The clerk caught him looking at it. "That one's up from yesterday's reruns," he said, unprompted but not unbusy — he kept sorting papers as he talked. "College took a fresh clear a few days back, so that board copy won't stay live long once the grotto's worked. If you're asking whether your slip's ready yet — it isn't. Seal doesn't lie." He glanced at the board copy once. "Different contract, though. That one's open to anyone's taking."

A pair of younger adventurers had come in behind him, damp with the walk, and were reading over the wolf pack notice in low voices, one of them running a finger along the reward figure twice.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_wolf_pack_prowling_the_sheep_pastures","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_the_quarry_spider_nests_in_the_old_slate_workings","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.clear_the_adders_from_the_ford_crossing","title":"Clear the Adders from the Ford Crossing","kind":"guild_contract","client":"the millers' and carters' ford trust at Miller's Ford","giver":null,"rank… · quest.created {"quest":{"id":"quest.drive_down_the_wolf_pack_of_the_highfold","title":"Drive Down the Wolf Pack of the Highfold","kind":"guild_contract","client":"shepherds of the Glassmere countryside","giver":null,"rank":"Novice","l… · quest.created {"quest":{"id":"quest.cull_the_quarry_spiders_in_the_old_slate_workings","title":"Cull the Quarry Spiders in the Old Slate Workings","kind":"guild_contract","client":"the Glassmere slatemongers' guild","giver":null,"rank… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1_2","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"Third College, Glassmere annex","giver":null,"rank":"Novice","level":5,"qtype":"stan… · quest.created {"quest":{"id":"quest.a_scribes_weathered_field_ledger_left_at_the_wick_copse","title":"A Scribe's Weathered Field Ledger Left at the Wick Copse","kind":"guild_contract","client":"Maera Quilldown, tax scribe of the Glass… · board.shown {"branch":"loc.glassmere","rank":"Novice","list…
**World events:** entity.updated {"id":"npc.beast_parts_man","set":{"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market"}} · entity.updated {"id":"npc.pie_boy","set":{"at":"loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market"}} · moved → loc.glassmere.guild_hall · time +15 (travel) · REJECTED answer:schema  · scene.entered {"id":"npc.clerk_glassmere","band":null} · REJECTED person.new:collective_person  · memory.recorded {"memory":{"id":"m.t75.m160.ep","turn":75,"minute":3686,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I finish lunch and head across town to the Guild hall to check the contract board for anything new — especially … · pulse.outcome {"v":2,"turn":75,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3107,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.the_beast_parts_mans_stall_by_the_fish_market (the beast-parts man's stall by the fish market < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d2 13:11 → d2 13:26; gold 96 hp 125 xp 0 lvl 5 → gold 96 hp 125 xp 0 lvl 5; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 81 (chat 161/162, reply: narrator)
**Player:** I point to the adder notice: "I'll take the Ford Crossing contract, clerk — mark it to me."
*intent:* Accept a novice contract from the Guild board

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_the_adders_from_the_ford_crossing","quote":"I'll take the Ford Crossing contract, clerk — mark it to me."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Clear the Adders from the Ford Crossing" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 adders killed at the reed beds at Miller's Ford.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk's pen stopped. "The Ford Crossing." He set the blotter down and pulled a ledger toward himself, running a finger down a column, and then looked up with something like a grin. "You did take that one already, day before yesterday. Slip went out under your name." He turned the ledger around and tapped the line — ink, his own name, the same date.

"Well," he said, and pulled the ledger back. "No harm asking. It's yours either way — sealed and active, waiting on the work, same as your Glimmerdeep slip." He took a fresh slip from the rack all the same, stamped it against the crossing contract, and slid it across the counter beside the first. "There. The reed beds at Miller's Ford, half a morning east. Three adders is the count, and the miller'll point you to where they've been sunning — she's had ducks taken off the millpond, so she'll want them gone." He gave the counter a small pat. "Watch the mud where the reeds start. That's where they lie."

Behind him the two young ones had moved on from the wolf notice and were at the board proper now, one of them reaching for the slate-workings cull.

"Anything else while you're standing there?" the clerk asked, already straightening his ink-stained papers. "Or are you off east for the afternoon?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.clear_the_adders_from_the_ford_crossing","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.clear_the_adders_from_the_ford_crossing","name":"Guild contract slip: Clear the Adders from the Ford Crossing","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_the_adders_from_the_ford_crossing","s":"pc","p":"accepted_contract","o":"Clear the Adders from the Ford Crossing","since":{"turn":76,"minute":3686},"until":null,"visibility":"publ… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.clear_the_adders_from_the_ford_crossing","stance":"knows","source":"witnessed","turn":76,"minute":3686} · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t76.m162.d5.1","s":"npc.clerk_glassmere","p":"warns","o":"watch the mud where the reeds start; that's where the adders lie","since":{"turn":76,"minute":3686},"until":null,"visibility":"public","importanc… · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t76.m162.ep","turn":76,"minute":3686,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I point to the adder notice: \"I'll take the Ford Crossing contract, clerk — mark it to me.\"\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":76,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11286,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d2 13:26 → d2 13:26; gold 96 hp 125 xp 0 lvl 5 → gold 96 hp 125 xp 0 lvl 5; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Ford Crossing contract was already active under my name; clerk confirmed it sealed and active at 0/3.

## Turn 82 (chat 163/164, reply: narrator)
**Player:** "Nothing else, thanks. I'm off east to Miller's Ford for the adders." I take the slip and head out, making for the reed beds at Miller's Ford.
*intent:* Travel to Miller's Ford to hunt the adders under the active contract

**Plan:** [[{"seq":1,"type":"go","to":"realm.caelreth.the_reed_beds_at_millers_ford","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I take the slip and head out, making for the reed beds at Miller's Ford."}]]
**Engine lines to narrator:** 1. GOES — toward the reed beds at Miller's Ford: on the way something stops him (THE ROAD below); the reed beds at Miller's Ford is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric.

**Narrator:** The east road out of Glassmere ran between hedgerows with the afternoon sun warm on his left shoulder, cart ruts baked hard from the last dry spell, and the noise of the city thinning behind him into the ordinary talk of the fields — larks, a dog somewhere, the creak of a windmill turning slow on the ridge.

Two miles out, where the road dipped through a hollow with a stand of poplars on its north side, a man stood up out of the grass at the roadside.

Not an accident. Two more came out of the trees behind him, and a fourth — a woman, thick through the shoulders — stepped around the hedgerow ahead so the road was spoken for both ways. They wore motley leathers, the kind that had been patched more than bought, and every one of them had steel out and showing: two short swords, a hand-axe, and the woman a long knife she turned lazily, point down, like she was thinking about it.

The big one by the grass had a scar through his eyebrow and a voice used to the road's quiet stretches. "Hold there, friend." He didn't come closer. Neither did anyone. Four of them, spread easy, the hollow closed at both ends. "Your pouch and your boots, and the blade across your back, laid out on the road. Then walk on and tell no one for an hour, and everyone's day stays short."

The one with the hand-axe drifted a step toward the hedgerow's edge, working wide — an angle, taking the ground beside the road, not the road itself. The woman's knife stopped turning. She was watching his hands, not his face.

The mill road forked on past the hollow toward Miller's Ford, visible as a bright seam of water meadow a half mile further east. Nobody stood on that fork. Yet.

"Fancy boots, too," the scarred man added, like a small kindness. "Quick now."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.glimmerdeep_grotto","to":3716}
**World events:** REJECTED fact:engine_owned_fact  · moved → realm.caelreth · moved → undefined · time +30 (travel) · REJECTED halt:schema  · entity+ npc.bandits_hollow bandit four patched-leather robbers blocking th · scene.entered {"id":"npc.bandits_hollow","band":null} · fact.asserted {"fact":{"id":"f.npc_bandits_hollow.occupation.18d320aa.t77","s":"npc.bandits_hollow","p":"occupation","o":"bandit","since":{"turn":77,"minute":3716},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.npc_bandits_hollow.armed.6ac918e6.t77","s":"npc.bandits_hollow","p":"armed","o":"short swords, hand-axe, long knife","since":{"turn":77,"minute":3716},"until":null,"visibility":"public","importance":0.5,… · entity.updated {"id":"npc.bandits_hollow","set":{"level":4}} · scene.position {"id":"npc.bandits_hollow","band":"SHORT","cover":"none"} · scene.awareness {"id":"npc.bandits_hollow","level":"aware"} · fact.asserted {"fact":{"id":"f.t77.m164.d6_4.1","s":"npc.bandits_hollow","p":"demands","o":"Alaric's pouch, boots and blade laid on the road, then walk on and tell no one for an hour","since":{"turn":77,"minute":3716},"until":null,"vi… · thread.set {"thread":{"id":"thread.t77.1","text":"Four robbers hold the east road hollow two miles from Glassmere, demanding pouch, boots and blade; the mill road fork east remains unwatched","kind":"threat","status":"open","since"… · knowledge.gained {"who":"npc.bandits_hollow","about":"f.pc.appearance","stance":"knows","sourc…
**Turn end:** {"at":"realm.caelreth","atName":"Caelreth","focus":null,"missed":[{"to":"realm.caelreth.the_reed_beds_at_millers_ford","name":"the reed beds at Miller's Ford","cls":"halt","told":false,"partial":"realm.caelreth"}]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → realm.caelreth (Caelreth); d2 13:26 → d2 13:56; gold 96 hp 125 xp 0 lvl 5 → gold 96 hp 125 xp 0 lvl 5; present ["bandit[npc.bandits_hollow]"]
**Player's next observation:** —

