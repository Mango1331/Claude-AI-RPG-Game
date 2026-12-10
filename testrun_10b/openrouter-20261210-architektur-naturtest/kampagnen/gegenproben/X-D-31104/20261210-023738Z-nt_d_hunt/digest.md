# Digest 20261210-023738Z-nt_d_hunt (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Warrior as my base class.
*intent:* Pick Warrior class

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: WARRIOR — favored STR +1, VIT +1 · Basic Attack granted (P1)
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Max HP 85 | Max MP 60 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Warrior Base Pool (for example "Heavy Slash + Guard"):
- Heavy Slash [Offensive] | Cost 7 STA | Range ENGAGED | Raw = 10 + STR × 1.50 + ATK
- Guard […
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: WARRIOR — favored STR +1, VIT +1 · Basic Attack granted (P1)
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Max HP 85 | Max MP 60 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Warrior Base Pool (for example "Heavy Slash + Guard"):
- Heavy Slash [Offensive] | Cost 7 STA | Range ENGAGED | Raw = 10 + STR × 1.50 + ATK
- Guard [Defensive] | Cost 5 STA | Effect: until the start of the Warrior's next turn, gain temporary DEF equal to: 3 + floor(VIT × 0.50). This is an explicit temporary DEF bonus and does not alter VIT.
- Cleave [Offensive] | Cost 10 STA | Range ENGAGED AREA around caster | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 8 + STR × 1.25 + ATK | Effect: Resolve damage separately against opponents ENGAGED with the caster and explicitly attacked NPC targets; bystanders are spared.
- Quick Slash [Offensive] | Cost 5 STA | Range ENGAGED | Raw = 6 + STR × 0.875 + AGI × 0.625 + ATK
- Charge [Offensive / Utility] | Cost 8 STA | Range ENGAGED after movement (EXTRA-BAND) | Raw = 8 + STR × 1.25 + AGI × 0.375 + ATK | Effect: as part of this Skill, close 1 additional Range Band before the attack. This explicit extra shift may combine with the normal one-band Turn movement. The target must be ENGAGED when the attack resolves.
- Deflect [Defensive] | Cost 6 STA | Effect: until the start of the Warrior's next turn, incoming damage is reduced by 25%.
Starter Gear, equipped when Step 2 is complete: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I pick Heavy Slash and Quick Slash as my two starter skills.
*intent:* Finish Warrior creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Quick Slash (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (b…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Quick Slash (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (base 1) | Initiative 7 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I walk into Ashbridge and head for the Adventurers' Guild to register.
*intent:* Reach the Guild and register

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk into Ashbridge and head for the Adventurers' Guild to register"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road bent with the river, and Ashbridge rose out of the morning haze a wall at a time: first the watchtowers, then the slate roofs behind them, then the smell — tanning pits and woodsmoke and something boiled, rich and bonelike, that clung to the whole eastern quarter. Two carts rolled ahead of him toward the gate, loaded with stinking hides, and the guards at the arch waved them through without a second look. One of them glanced at Alaric's sword, at the plain armor, and looked back at the traffic. Nobody asked him anything.

Inside, the streets were loud with ordinary morning. A woman argued with a fishmonger over a basket of eels. Boys carried bundles of cured leather past a doorway where the smell of it was strong enough to taste. On the river side, an old stone bridge crossed the water, and set into its parapet was a beam gone black as charcoal — every hunter who crossed it, coming back, reached out and touched the thing without breaking stride. Alaric's directions took him the other way, up a wider street where a smith's hammer kept time with a fiddle somebody was tuning in an upstairs window.

The Adventurers' Guild hall stood at the head of it: a broad stone building with the emblem carved over the doors, a sword and staff crossed behind a round shield. The doors were propped open. Inside, a long counter, a clerk with ink-stained fingers sorting papers, and a big corkboard on the far wall thick with notices — five of them new, edges bright, pinned that very morning. A mud-spattered pair of adventurers were reading them, arguing in low voices about a count of some kind.

The clerk looked up when Alaric reached the counter.

"Morning. Here to register?" She was already pulling a form toward her. "It's twenty gold, one time, no yearly dues. You get the plate, the rolls, contract access at every branch." She turned the form around and set a quill across the inkwell. "Name, hall of registration, and a hand on the line. Sword's under the counter, no signing drawn — you want a moment to think on the fee, the board's free to read meanwhile."

The mud-spattered pair had stopped arguing. One of them, a broad man with a burn-scarred jaw, had turned his head to …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_the_orchard_boars","title":"Cull the Orchard Boars","kind":"guild_contract","client":"Halloran the orchardman, Ashbridge countryside","giver":null,"rank":"Novice","level":5,"qtype":"standard","… · quest.created {"quest":{"id":"quest.thin_the_wolf_pack_of_the_south_heaths","title":"Thin the Wolf Pack of the South Heaths","kind":"guild_contract","client":"Shepherds' commons of the Ashbridge countryside","giver":null,"rank":"Novic… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","title":"Cull one serpent at public roadside verge outside Ashbridge","kind":"guild_contract","client":"Office of Roads, Ashbridge","give… · quest.created {"quest":{"id":"quest.the_seed_grain_strongbox_at_the_ferry_ford_shelter","title":"The Seed-Grain Strongbox at the Ferry Ford Shelter","kind":"guild_contract","client":"Widow Brassey, smallholder of the Ashbridge country…
**World events:** place+ loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ realm.duskreach.south_heaths_of_the_ashbridge_countryside (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.south_heaths_of_the_ashbridge_countryside","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[4,7]}]}} · place.updated {"id":"loc.ashbridge.umland","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.ashbridge.umland.ferry_ford_shelter (site, parent loc.ashbridge.umland) · REJECTED fact:guild_canon  · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.clerk_ashbridge clerk ink-stained fingers, sorts papers at the cle… · scene.entered {"id":"npc.clerk_ashbridge","band":null} · entity.updated {"id":"npc.clerk_ashbridge","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_ashbridge.occupation.97847664.t3","s":"npc.clerk_ashbridge","p":"occupation","o":"clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t3.m6.d5_2.1","s":"npc.clerk_ashbridge","p":"offers","o":"registration form with quill and inkwell: name, hall of registration, and a h…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I sign the form and pay the twenty gold to register.
*intent:* Register at the Guild

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"I sign the form and pay the twenty gold to register"},{"seq":2,"type":"pay","to":"npc.clerk_ashbridge","amount_gold":20,"for":"Guild registration fee","money":{"quote":"the twenty gold"},"recipient_quote":"the clerk"}],[{"seq":1,"type":"guild.register","quote":"I sign the form and pay the twenty gold to register"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The quill scratched once, twice — name, hall — and Alaric set his palm on the line while the ink was still wet. The clerk counted out twenty gold without comment, coins ringing on the wooden tray, and pulled a drawer beneath the counter.

"Dark steel. Palm-sized." She had it up on the worn cloth before she finished speaking, turning it to catch the window light: the crossed sword and staff behind the round shield, stamped deep, and beneath it a fresh notch on the rim. She flipped it over and read the back aloud as she checked it against her ledger. "Alaric. Registered Ashbridge, registry number's on the rim edge. Novice — every new member starts there, don't take it as anything." She set it on the counter between them. "That plate gets you contracts at any branch, and the branch boards share their rolls. You take a job, you take it from a desk like this one, and you close it the same way. No one else can close it for you or pay it out — not the client, not a friend, not a sergeant."

She wiped her fingers on a rag that had seen years of the same work.

"Board's the five new notices on the far wall, if you're looking for work today. Read first, talk after. And—" she nodded at the sword hilt at his hip, the plain way he stood, "—Novice contracts are Novice for a reason. Nobody in this hall will think less of a man who asks what a word means."

Behind him, chairs shifted at the long table. The burn-scarred man and his companion had taken a seat with a board between them, dice cup in hand, and the game went on with the low curses of men who had money on it. Rain-smell came in through the propped doors, and somewhere down the street the smith's hammer rang.

The corkboard waited across the room, five bright-edged notices among the older, curling paper.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · object.created {"object":{"id":"obj.t8.guild_plate","name":"Guild plate","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.clerk_ashbridge"},"marks":[],"for_quests":[],"source":{"turn":4,"how":"story"… · object.moved {"id":"obj.t8.guild_plate","to":{"entity":"pc"}}
**World events:** overreach.noted {"kind":"payment","what":"Alaric pays the twenty gold registration fee, which PLAYER ACTIONS did not book (he had not agreed to pay yet)"} · fact.asserted {"fact":{"id":"f.t4.m8.d4.1","s":"npc.clerk_ashbridge","p":"explains","o":"the Guild plate gets contracts at any branch, boards share rolls, and only Alaric can close and turn in his own jobs at a desk","since":{"turn":4… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I sign the form and pay the twenty gold to register.\"","who":["pc"],"about":["npc.clerk_ashbridge"],"witnesses":["pc… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8163,"repaired":false,"deltas":5,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric pays the twenty gold registration fee, which PLAYER ACTIONS did not book (he had not agreed to pay yet)); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I pay the twenty gold registration fee and sign the form.
*intent:* Register at the Guild explicitly

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold registration fee"},"quote":"I pay the twenty gold registration fee"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins rang on the tray — twenty of them, counted out one by one — and the clerk turned the ledger around so Alaric could add his hand beneath the ink he had already set there. She blotted it, pulled the drawer, and came back with the plate in her palm: dark steel, palm-sized, the sword and staff crossed behind the round shield stamped deep in bronze.

"Notch on the rim means you're Novice. Every hall stamps the same emblem; the rim's what's yours." She gave it over, and the metal was cool and heavier than it looked.

"Last thing — the measuring stone." She nodded toward a waist-high crystal set into the counter's end, a plain thing with a flat top worn smooth by years of hands. "Measures what you are, not who you are. Separate scale from the Guild's ranks — you'll see a letter. Nobody in this hall reads it as anything but a number on a scale, so don't let anyone tell you different."

Alaric laid his hand on the stone. It hummed — a faint taste of copper at the back of the teeth more than any sound — and a pale light stirred inside it, briefly.

"F," the clerk read, and wrote it in her ledger without comment. "That's where most men start." She flipped the plate over so its face sat toward him on the counter: his name, Ashbridge, a registry number along the rim.

"You're in the rolls now. Board's there whenever you want work — take a paper from the wall and bring it back to this desk to make it yours."

The dice clattered at the long table. The burn-scarred man swore at the cup and swept the dice up again, and the board across the room waited with its five bright-edged notices, unread.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":560},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":560} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":560} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I pay the twenty gold registration fee and sign the form.\"","who":["pc"],"about":["npc.clerk_ashbridge"],"witnesses… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1025,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I walk over to the board and read the five new notices.
*intent:* Choose a novice hunting contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the board and read the five new notices."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Orchard Boars** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimu…

**Narrator:** The corkboard was a battlefield of paper: years of it, layers of it, notices gone yellow at the corners pinned over still older notices, so that the whole thing had a soft, felted look, like a wall that had grown fur. The five new ones sat at eye level in the middle, their edges still stiff and white.

They were short and plain. Work for new hands, mostly — the kind of writing that assumed the reader had a sword and nothing else. Wild boars breaking into orchard pens west of the city, a shepherds' contract for wolves out on the south heaths. A strongerbox left at a riverside shelter when the spring floods came, a widow's name attached to it. Something called the Mossback Warrens, posted by the Guild itself, with a reward smaller than the boars and no explanation beyond the name — though the old notices beneath it, half covered, had made the same hill their business more than once. And one from the Office of Roads, a single serpent at the roadside verge outside the gates. Thirty gold. That was the smallest of them by far, and the only one that didn't say *reported individuals* in a number above one.

The burn-scarred man's dice companion drifted over while Alaric read, hands in his belt, and ran his eyes down the same five notices without reading them — a man checking weather he already knew.

"Orchard boars is good money for pigs," he offered, to nobody in particular, in the tone of a man making conversation at a counter. "Means the boars are big, is what it means. Wolves is worse — pack never stays the size the paper says." He scratched under his arm. "Serpent job's a morning's work if the verge hasn't moved them on already. Roads office won't pay for a snake that's left, mind. They want the one that's there."

He wandered back to the dice. At the counter the clerk had gone back to her papers, her pen moving, though the sheaf she was working through sat untouched while she listened to the hall behind her.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk_ashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_orchard_boars","quest.thin_the_wolf_pack_of_the_south_heaths","quest.clear_mossback_warrens_level_1","quest.cull_one_serpent_at_public_roadside_verge_…
**World events:** place.updated {"id":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Orchard Boars","turn":6,"minute":560}} · place.updated {"id":"realm.duskreach.south_heaths_of_the_ashbridge_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Thin the Wolf Pack of the South Heaths","turn":6,"minute":560}… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":6,"minute":560}} · place.updated {"id":"loc.ashbridge.umland.ferry_ford_shelter","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Seed-Grain Strongbox at the Ferry Ford Shelter","turn":6,"minute":560}} · entity+ npc.dice_companion regular burn-scarred man's dice companion, hands · scene.entered {"id":"npc.dice_companion","band":null} · fact.asserted {"fact":{"id":"f.npc_dice_companion.occupation.b62494bd.t6","s":"npc.dice_companion","p":"occupation","o":"regular","since":{"turn":6,"minute":560},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · fact.asserted {"fact":{"id":"f.t6.m12.d2_2.1","s":"npc.dice_companion","p":"advises","o":"orchard boars pay well because they are big; the wolf pack is larger than the paper says","since":{"turn":6,"minute":560},"until":null,"visibili… · f…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","regular[npc.dice_companion]"]
**Player's next observation:** The serpent job is the only L1 target with a single kill; others are L4-7 groups, too much for a level 1 warrior.

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I bring the serpent contract to the clerk and tell her I'll take it.
*intent:* Accept the roadside serpent cull contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","quote":"I bring the serpent contract to the clerk and tell her I'll take it."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one serpent at public roadside verge outside Ashbridge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 serpent killed at public roadside verge outside Ashbridge.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the paper, read it with a glance rather than study — she had probably logged a hundred of these — and flipped her ledger to a fresh line.

"Novice, serpent cull, thirty gold." Her pen moved; she stamped it with theGuild's seal, pressed the slip flat, and held it out. It was stiff paper the same size as the board notices, but the seal at the bottom was warm to the touch, faintly, like a stone that had sat in the sun. "Keep that on you. It shows the job's yours — if another member rides out to the same verge, this is what keeps them from claiming your work. Turn it in here when it's done and the desk pays."

She dipped her pen again, then looked up.

"One thing, since it's your first. The verge is the grass strip between the road verge and the fields — the roads office will have marked the spot where it's been seen, a stake with a red rag. You'll want to find where it's denning before you go swinging at it. Serpent's a term that covers a lot of things out here. Could be a foot of snake that took a chicken. Could be something with a head as long as your arm." She said it without weight, the way a person says *mind the step*. "If it's the small kind, it's a morning. If it's the big kind, come back, take a partner off the board, and the job's still yours. Guild doesn't dock a man for knowing the difference."

The regular at the long table raised his dice cup in a small, unthinking salute — a man's gesture at a fresh name on the rolls — and let it fall.

The doors stood open on the morning street beyond, the smith's hammer still ringing somewhere down it, the rain-washed cobbles bright.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","name":"Guild contract slip: Cull one serpent at public roadside verge outside Ashbridge","kind":"document","stack":false,"qty":1,"un…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","s":"pc","p":"accepted_contract","o":"Cull one serpent at public roadside verge outside Ashbridge","since":{"turn":7,"minute… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.accepted.quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","stance":"knows","source":"witnessed","turn":7,"minute":560} · knowledge.gained {"who":"npc.dice_companion","about":"f.pc.accepted.quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","stance":"knows","source":"witnessed","turn":7,"minute":560} · scene.awareness {"id":"npc.clerk_ashbridge","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I bring the serpent contract to the clerk and tell her I'll take it.\"","who":["pc"],"about":["npc.clerk_ashbridge",… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2460,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","regular[npc.dice_companion]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I leave the Guild and head out the gates to the roadside verge, looking for the stake with the red rag.
*intent:* Travel to the serpent contract site

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.verge","quote":"I leave the Guild and head out the gates to the roadside verge"},{"seq":2,"type":"activity","kind":"search","what":"the stake with the red rag","minutes":null,"until":null,"quote":"looking for the stake with the red rag"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the stake with the red rag for a while at public roadside verge outside Ashbridge, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 87) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.ashbridge.verge","events":[{"t":"check.recorded","d":{"what":"the stake with the red rag","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":87,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge","focus":["stake","red","rag"],"found":null,"sig":""}}]}]

**Narrator:** The gate guards barely looked at him — a man with a sword and fresh Guild armor was the morning's least interesting traffic. Carts went in loaded with turnips; carts went out loaded with something that clinked. The west road unrolled ahead, hard-packed and rutted, between stone walls patched with smaller stones.

The verge began where the walls quit. It was the kind of ground the clerk had made it sound like: a strip of rough grass between the road's edge and the first fields, wide in places, thin in others, all of it knee-high and heavy with the morning's leftover damp. Something had been mowing through it recently — he flushed two grasshoppers off his boots before he was a hundred paces out of the city's shadow.

He walked the strip and searched. The grass was the trouble. It had grown thick on its own schedule, and from the height of a man's eye everything in it looked like everything else: long stalks, seed heads, thistle, the odd fence post leaning at an angle that read, at a distance, like exactly the thing he was looking for. Twice he waded in to check a post and twice it was only a post, one of them with a bit of old black cloth snagged on it — dark cloth, not red, and no rag at all but the memory of one.

He worked up and down the strip for a while, the city shrinking behind him and a crow watching from the wall, and the stake stayed missing. It had to be there — the roads office wasn't known for ragging spots they hadn't staked — but it was somewhere else than where he was looking, or deeper in the grass than knee-height, or on the far side of the road entirely, and he had no way yet to tell which.

The verge ran on ahead and behind, green and damp and unread.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the stake with the red rag","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":87,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge","focus":["stake","red","r…
**World events:** entity.updated {"id":"npc.clerk_ashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · entity.updated {"id":"npc.dice_companion","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.verge · time +15 (travel) · time +30 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":605,"text":"public roadside verge outside Ashbridge: {pc}: \"I leave the Guild and head out the gates to the roadside verge, looking for the stake with the red rag.\"","who… · pulse.outcome {"v":2,"turn":8,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3289,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:20 → d0 10:05; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I search the verge more systematically, starting from the gates and walking it end to end, checking both sides of the road and pushing into the deeper grass.
*intent:* Find the staked spot for the serpent contract

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the stake in the verge, working from the gates end to end, both sides and deeper grass","minutes":null,"until":null,"quote":"I search the verge more systematically, starting from the gates and walking it end to end, checking both sides of the road and pushing into the deeper grass."}]]
**Engine lines to narrator:** 1. SEARCHES the stake in the verge, working from the gates end to end, both sides and deeper grass for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 8) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** He went back to the gates and started over, this time like a man laying out a ledger line by line. Roadside, city side, walking the near strip with his eyes down and his boots on the same line each pass. Where the first search had read the grass as one green mass, the second read it in rows: blackthorn suckers, a flooded hoofprint gone hard, an old molehill, thistle, thistle, post — and this one, forty paces short of the field gate on the far side of the road, had a stake driven beside it, newer than the fence, with a strip of red cloth tied at the top. The red had gone to rust in places but it was a rag, all right, and it moved in the wind the way nothing grown does.

The ground around it told the rest. The grass was flattened in a body's width, not by wind — by passage, two or three tracks' worth of it, a smooth dragged furrow running from the road's ditch out toward a low flat stone near the field wall. Beside the stone the grass lay pressed in a wide circle, and a shed skin hung off the tussock at its edge, dry and papery, pale as onion. He crouched by it without touching. Broad across the shoulders. Long — the skin alone ran longer than his forearm.

The clerk had said *could be a head as long as your arm*. He stood at the edge of the flattened circle, sword still on his hip, the den stone eight or ten paces off and quiet, the wind coming up the road toward him from the fields, carrying the smell of warm grass and, underneath it, faintly, musk.

Nothing moved at the stone. Nothing moved anywhere. The crow had followed the road out and was working the ditch behind him, and somewhere downwind the rag on its stake turned lazily in the breeze.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the stake in the verge, working from the gates end to end, both sides and deeper","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":8,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"… · object.created {"object":{"id":"obj.t18.shed_serpent_skin","name":"shed serpent skin","kind":"trophy","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.verge"},"marks":[],"for_quests":["quest.cull_one_serpen…
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d2.1","s":"pc","p":"found_stake_marker","o":"a newer post beside the fence post, forty paces short of the field gate on the far side of the road, with a strip of weathered red cloth tied at its to… · fact.asserted {"fact":{"id":"f.t9.m18.d4_2.1","s":"pc","p":"found_serpent_den","o":"a low flat stone near the field wall, eight or ten paces off, with a dragged furrow from the road ditch, flattened grass and faint musk scent on the w… · time +45 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":650,"text":"public roadside verge outside Ashbridge: {pc}: \"I search the verge more systematically, starting from the gates and walking it end to end, checking both sides … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4957,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:05 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I draw my sword and approach the den stone slowly, ready to strike when the serpent shows itself.
*intent:* Hunt the serpent at its den

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the den stone"},"relation":"approach","manner":{"kind":"stealth","scope":"action"},"quote":"I draw my sword and approach the den stone slowly, ready to strike when the serpent shows itself."}]]
**Engine lines to narrator:** 1. MOVES — to the den stone, within public roadside verge outside Ashbridge: he stays at public roadside verge outside Ashbridge; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The sword came out with the small dry sound of steel on scabbard leather, and he crossed the ten paces slowly, weight on his heels, blade low.

The stone was older up close. Flat-topped, lichened, sun-warmed — and hollow underneath along one side, a dark gap where the earth had shelved away, its lip polished smooth and faintly greasy from passage. The drag furrow ended at it. The shed skin's owner had gone in and out of that gap often enough to wear it like a doorway. He could smell the musk properly now, thick at the mouth of it, and beneath that something rawer and slightly sweet, the smell of a larder. Feathers lay just inside the dark — wing feathers, a few, brittle-dry.

A shape moved beyond them. Slow, a shifting of dark on dark, the breathing kind of movement, not the startled kind.

He had time to set his feet and lift the point before it came. It poured out of the gap the way water goes over a lip — that fast, that continuous — and stood up in front of him in a coil that kept rising, and rising, thick as his forearm at the neck and thicker below, scales the grey-brown of the lichen it had been lying against. The head was as long as his hand and shaped like a spearpoint, and the tongue went out once, took his scent, and went back in.

It did not strike at once. It was very still, the way a thing is still when it is measuring, head a little above his knee, body looping back toward the door of its den. Down the road behind him, faint on the wind, a crier's bell was ringing in the city — three short strokes and a pause, over and over, some news being walked through the morning streets. It was a long way off, and it was not going to be any help.

The serpent's head drew back an inch.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 5) vs Detection of grey-brown, forearm-thick at the neck, s (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":27,"success":true,"note":null,"by":"engine","what":"local stealth","at":"loc.a…
**World events:** entity+ mon.crserpent_verge grey-brown, forearm-thick at the neck, s cr.serpen… · scene.entered {"id":"mon.crserpent_verge","band":null} · entity.updated {"id":"mon.crserpent_verge","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crserpent_verge","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":1… · scene.position {"id":"mon.crserpent_verge","band":"ENGAGED","cover":"none"} · fact.asserted {"fact":{"id":"f.t10.m20.d3_3.1","s":"mon.crserpent_verge","p":"dens","o":"under the flat-topped lichen stone at the verge, its den gap worn smooth, feathers of its larder just inside","since":{"turn":10,"minute":650},"u… · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.crserpent_verge","level":"unaware"} · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":650,"text":"public roadside verge outside Ashbridge: {pc}: \"I draw my sword and approach the den stone slowly, ready to strike when the serpent shows itself.\"","who":["… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3352,"repaired":false,"deltas":3,"rejected":0…
**Corrections:** ["LOCAL STEALTH — public roadside verge outside Ashbridge: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:50 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["grey-brown, forearm-thick at the neck, s*[mon.crserpent_verge]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I strike at the serpent's neck with my sword the moment its head draws back.
*intent:* Defeat the serpent for the contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.crserpent_verge","quote":"I strike at the serpent's neck with my sword the moment its head draws back."}]]
**Engine lines to narrator:** 

**Narrator:** The head drew back — and that was the whole of the window. He stepped into the space it had left and swung, the blade cutting down on the neck just below the spearpoint skull, and steel met scales and went through them. It was a better blow than any F-rank cull had a right to expect: the point of the ambush was all the advantage in the world, and the edge carried through, deep into the body below.

The serpent spasmed once, the whole forearm-thick length of it whipping the flattened grass around its tail into a new pattern, and then the muscle went out of it all at once, like a rope dropping. The long body spilled off the tussock, unwound its last coil, and lay still in a heap by the den mouth. The head, a spear's length from its own neck, turned on its side in the grass and stopped.

The crow on the fence took this in and had opinions, a hard chattering from the wall, but nothing else in the world much cared. The crier's bell was still going somewhere behind the city walls, three strokes and a pause. Warm musk and cut grass rose off the wreck of the fight.

He cleaned the blade on the skin — no, on the grass — and stood over it a moment. It was a good cull: the fangs alone showed past his knuckles when he checked, and the skin along the spine was sound, unsplit, worth taking. Both went into the pouch with the rest, weightless as folded cloth, the way that pouch kept its secrets. The den mouth behind the body breathed its faint sweet larder-smell at him and stayed dark.

On the road, a carter had slowed his cart to look. Thirty years of hauling past that stone, probably, and now he'd know the thing had been under it. He clicked up his horse and went on, and the red rag kept turning lazily on its stake, its whole reason done.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":1,"order":["mon.crserpent_verge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.crserpent_verge","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Serpent A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:warrior.basic_attack"} · encounter.ended {"id":"enc.t11","summary":{"defeated":["mon.crserpent_verge"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp"… · object.created {"object":{"id":"obj.loot.serpent.skin.f","name":"F-Rank Serpent Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"… · object.created {"object":{"id":"obj.loot.serpent.fang.f","name":"F-Rank Serpent Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"… · quest.ready {"id":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","note":"The serpent…
**World events:** scene.awareness {"id":"mon.crserpent_verge","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.crserpent_verge.status.t11","s":"mon.crserpent_verge","p":"status","o":"dead","since":{"turn":11,"minute":650},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.crserpent_verge.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":650} · memory.recorded {"memory":{"id":"m.enc.t11","turn":11,"minute":650,"text":"Fight at public roadside verge outside Ashbridge: {pc} (Basic Attack) vs the grey-brown, forearm-thick at the neck, s — killed.","who":["pc","mon.crserpent_verge… · entity.updated {"id":"mon.crserpent_verge","set":{"looted":"enc.t11"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2234,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:50 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 60 lvl 1; present ["grey-brown, forearm-thick at the neck, s*[mon.crserpent_verge dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I head back through the gates to the Adventurers' Guild to turn in the serpent cull contract.
*intent:* Turn in the serpent contract for the reward

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I head back through the gates to the Adventurers' Guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","partial":null,"quote":"to turn in the serpent cull contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Cull one serpent at public roadside verge outside Ashbridge": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The walk back took a quarter of an hour, through the gates and up the hill street with the morning market already thick around it — carts, fish smells, a boy running past with a bolt of cloth over his shoulder — and into the cool of the Guild hall. The same two men were still at the dice by the door. One looked up, looked at the window light behind Alaric, and said nothing; the dice went on clicking.

The clerk was at her desk, ink to the second knuckle. She saw the plate come across the counter and turned to the ledger beside her without being asked, ran a finger down the day's column, and found the line.

"Serpent, verge, one head," she said. "Take it you found where the rag points."

She looked up at his answer, then took the plate, pressed it to the ledger's margin, and made the small motion everyone makes over an old notary's charm — a shimmer ran across the slip's READY seal, and the ledger's ink dried to its finished brown. She counted the coin out of the drawer into a stack and set it on the counter: thirty gold, whole and even.

"Closed." She drew the line through the entry. "The roads office will send someone to pull that stake today, so don't follow the rag again expecting work. Next time there's a serpent on the verge the crier will have it anyway."

She was already reaching for the next stack of papers. Behind him the dice rattled and the burn-scarred man said, to nobody in particular, "Fast, that one." The board by the wall had fresh slips pinned to it since morning, their titles dark on the pale paper, a courier's mud still on one corner.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Cull one serpent at public roadside verge outside Ashbridge","quest":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Cull one serpent at public roadside verge outside Ashbridge","quest":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","s":"pc","p":"completed_contract","o":"Cull one serpent at public roadside verge outside Ashbridge","since":{"turn":12,"min… · scene.entered {"id":"npc.clerk_ashbridge","band":null} · scene.entered {"id":"npc.dice_companion","band":null} · scene.awareness {"id":"npc.clerk_ashbridge","level":"aware"} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.completed.quest.cull_one_serpent_at_public_roadside_verge_outside_ashbridge","stance":"knows","source":"witnessed","turn":12,"minute":665} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":665,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I head back through the gates to the Adventurers' Guild to turn in the serpent cull contract.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7833,"repaired":false,"deltas":3,"rejected":0,"snaps":[{"seq":1,"type":"expected","rule":"presence","why":"the recorded state keeps npc.burnscarred_regular whe…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:50 → d0 11:05; gold 30 hp 85 xp 60 lvl 1 → gold 60 hp 85 xp 75 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","regular[npc.dice_companion]"]
**Player's next observation:** Goal met: serpent cull turned in, +30 gold paid (30→60).

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I take the thirty gold from the counter and thank the clerk.

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the thirty gold"},"qty":null,"quote":"I take the thirty gold from the counter"}]]
**Engine lines to narrator:** 1. TAKES — the thirty gold, if it is there; coin counts in his purse (coin the engine already paid him is not counted again).

**Narrator:** The stack was warm from the drawer and heavier in the hand than a cull should feel. It went into the pouch with the plate, and the pouch took it without a whisper, and that was that.

"Thank you," he said.

She glanced up from her papers, and something in her face allowed that she had heard it — not a smile, but the nearest a busy counter gets at half past eleven. "Bring the plate back when there's work on it," she said, and her pen went down again.

The burn-scarred man had turned on his stool to watch the coin disappear, arms folded, one thumb hooked in his belt. "Orchard boars, if you're hungry for the next one," he said, without ceremony, the way a man passes on what he knows because it costs him nothing. "They pay well. They're big." He tipped his head toward the board, where the wolf pack's slip and the boars' hung side by side above the warrens notice. "And whatever the paper says about those southern wolves — there's more of them than that."

The dice companion said nothing at all. Outside, through the open door, the market noise rolled up the hill street: a mule complaining, a woman calling two loaves, hammer taps from the far side of the square.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":665,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the thirty gold from the counter and thank the clerk.\"","who":["pc"],"about":["npc.clerk_ashbridge","npc.d… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7275,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:05 → d0 11:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","regular[npc.dice_companion]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I go to the board and read the orchard boars contract slip.
*intent:* Pick the next contract from the board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I go to the board and read the orchard boars contract slip."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Orchard Boars** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum exceeds your level 2 — client: Halloran the orchardman, Ashbridge countryside · reward: 150 gold …

**Narrator:** The board held the same five papers as the morning, and he went to the boars' slip among them. Heavy ink, a fair hand, the sort of notice written by someone who has seen the damage themselves.

*Cull the Orchard Boars.* Four kills, and the client named down at the bottom in a different, crabbier script: Halloran, orchardman, west of the city. The body of it was short and sore — the boars came out of the wood each night to the pens at the smallholdings, breaking rails, and two nights running had got among the fallen apples and the young bark besides. One hundred and fifty gold for the four. Below that, in the Guild clerk's plainer hand, the caution every such slip carried: the reported animals ran big, bigger than a green hand might like, and the four was a total, not a count of what he'd meet in a pen at midnight.

Halloran's postscript had one more line, half crossed out and rewritten: *They've torn the east fence twice. Whatever is written about their size, believe it.*

Behind him the dice had stopped. The burn-scarred man had come up quietly and was reading over his shoulder, or near enough, arms folded.

"That's the one," he said. "Halloran's a fair man, for a grower. Counts honest." A pause, the rub of a thumb over the scar. "Mind the pens at night, though. Sows with young don't run from anything."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_orchard_boars","quest.thin_the_wolf_pack_of_the_south_heaths","quest.clear_mossback_warrens_level_1","quest.the_seed_grain_strongbox_at_the_ferry_ford…
**World events:** memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":665,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I go to the board and read the orchard boars contract slip.\"","who":["pc"],"about":["npc.clerk_ashbridge","npc.di… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2743,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:05 → d0 11:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","regular[npc.dice_companion]"]
**Player's next observation:** Boars reported L4-7 exceed my level 2; consider gear/training or the level 1 strongbox job first.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I accept the cull the orchard boars contract at the board and confirm it is ACTIVE before leaving.
*intent:* Take the boar cull contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_orchard_boars","quote":"I accept the cull the orchard boars contract"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Orchard Boars" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 wild boars breaking into the orchard pens each night killed at orchard smallholdings west of Ashbridge.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (150 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** He took the boars' slip off its nail and carried it to the counter. The clerk read it upside down before he could turn it around, which told him how often that particular paper had been looked at.

"Orchard boars." She took the plate, found the line in the ledger, and pressed it home; the seal on the slip came up READY in its little shimmer of charm. "Active. One hundred and fifty at the desk when it's done, same as today." She handed back both plate and slip. "Halloran's ground is west, past the mill bridge and follow the wall. He'll see you coming a long way off, so don't startle him. Lost a man to a pig two summers back, he's twitchy."

The burn-scarred man had drifted back to his stool by then, dice in hand, and gave no more than a nod at the slip disappearing into the pouch.

The hall door let him out into full sun and the noise of the market — the mule still complaining somewhere, the smell of frying onions now over everything — and the hill street ran down toward the gate, the wall of the city and the west country beyond it, where an orchardman was presumably counting his fences.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_orchard_boars","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_orchard_boars","name":"Guild contract slip: Cull the Orchard Boars","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.cull_the…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_orchard_boars","s":"pc","p":"accepted_contract","o":"Cull the Orchard Boars","since":{"turn":15,"minute":665},"until":null,"visibility":"public","importance":0.7,"hard":false,"… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.accepted.quest.cull_the_orchard_boars","stance":"knows","source":"witnessed","turn":15,"minute":665} · knowledge.gained {"who":"npc.dice_companion","about":"f.pc.accepted.quest.cull_the_orchard_boars","stance":"knows","source":"witnessed","turn":15,"minute":665} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":665,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I accept the cull the orchard boars contract at the board and confirm it is ACTIVE before leaving.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2679,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:05 → d0 11:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","regular[npc.dice_companion]"]
**Player's next observation:** Boars L4-7 vs my level 2; I'll scout the pens in daylight before committing to a night fight.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I check my equipment and stats before heading out, then set out west through the gate toward Halloran's orchard.
*intent:* Prepare and travel to the boar contract area

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","quote":"I check my equipment and stats before heading out, then set out west through the gate toward Halloran's orchard"}]]
**Engine lines to narrator:** 1. GOES — to orchard smallholdings west of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The checking took only a moment, and he did it where he stood: sword at his hip drawing smoothly enough when he loosened it an inch in the scabbard, heavy armor seated right at the shoulders, nothing torn or working loose, the slip and plate and the little coil of serpent trophies all settled at the bottom of the pouch. He was fit enough to work, with a shallow line across him from the morning's business that mattered less than it had an hour ago. The rest was numbers, and the numbers were what they were.

Then out, down the hill street into the market's noise — onions, mule, hammer — and through the west gate, where two bored spearmen let him pass with a glance at the sword and a wave.

The road went white and dusty toward the river. A cart of hay followed him for half a mile, its driver humming; then the mill bridge took him over brown water loud under its boards, and on the far side a long stone wall ran west, lichen-covered and patched, with the wheel's distant knocking behind it. Past the mill the country opened: pasture, a singing hedge, far-off sheep that were not sheep at all until a closer look said they were. Crows worked the stubble. The sun climbed toward noon and the dust dried on his boots, and at some point the wall ended and the land in front of him changed — ground turned rich and dark, rows of apple trees standing neat in grass, stakes and strings and the first green fruit hanging heavy.

The smallholdings spread either side of the track: a cider shed with its door open, a couple of low houses, pens along the east side where fresh-split rails showed pale among the old grey ones — two repairs, by the look of the wood, and a third heap of new stakes waiting. Fallen apples perfumed the warm air. Everything quiet. Away up the slope between the rows a man stood with a hoe half-lifted, watching the road, watching him — a stocky, grey-bearded figure who had stopped all his work to look.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge · place.updated {"id":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","set":{"known":"visited","visited":{"turn":16,"minute":665}}} · time +60 (travel) · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":725,"text":"orchard smallholdings west of Ashbridge: {pc}: \"I check my equipment and stats before heading out, then set out west through the gate toward Halloran's orcha… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2890,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","atName":"orchard smallholdings west of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside); d0 11:05 → d0 12:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present []
**Player's next observation:** Arrived at Halloran's orchard; boars still 0/4, big sows with young warned about.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I walk up the rows to Halloran, keep my hands visible, and greet him: 'Guild man for the boar cull — where have they been breaking in, and when do they come?'
*intent:* Report to the contract client and get scouting details

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"Halloran up the slope between the rows"},"quote":"I walk up the rows to Halloran"}]]
**Engine lines to narrator:** 1. MOVES — to Halloran up the slope between the rows, within orchard smallholdings west of Ashbridge: he stays at orchard smallholdings west of Ashbridge; no other place is reached by this step.

**Narrator:** Halloran watched him come the whole way up, hoe handle lowering only when the man's hands stayed plainly empty and the words carried across the grass.

"Guild, is it." A gruff voice, pitched low as if the orchard might overhear. "Good. Good. Saw you over the wall a while back and didn't know what you were."

He came down two rows, planting the hoe against a stake. Up close he smelled of cider and sweat, and his eyes kept going past Alaric to the treeline at the top of the slope, where the apple rows gave out and the real wood began, dark and thick under the afternoon sun.

"They come at the east pens. Every night, near enough — a bit after dark, when the light's gone and nothing else stirs. Root under if I don't patch the rails, and they've learned the weak spots. That third lot of stakes there by the shed, that's meant to go in tomorrow." He jerked his chin at the pale new wood. "Broken ground there, look — turned earth all along the outside of the fence, like they've a road worn in."

He was right: below the pens the dark soil was churned into a broad rutted track, wallow-smell on the warm air where the pigs had been rubbing and rooting.

"Two of them, I'd say. Maybe three. Big as doorways, the pair I saw from the house window, and I don't exaggerate." He rubbed his beard. "Take your man's advice — wait by the pens come evening. Don't go into that wood after them. You want them dead, let them come to you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":725,"text":"orchard smallholdings west of Ashbridge: {pc}: \"I walk up the rows to Halloran, keep my hands visible, and greet him: 'Guild man for the boar cull — where ha… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1953,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","atName":"orchard smallholdings west of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside); d0 12:05 → d0 12:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I thank Halloran, then take up a position by the east pens before dusk and wait for the boars to come root in.
*intent:* Ambush the boars at the pens at nightfall

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the east pens"},"quote":"take up a position by the east pens"},{"seq":2,"type":"activity","kind":"wait","what":"for the boars to come root in","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"wait for the boars to come root in"}]]
**Engine lines to narrator:** 1. MOVES — to the east pens, within orchard smallholdings west of Ashbridge: he stays at orchard smallholdings west of Ashbridge; no other place is reached by this step. / 2. WAITS for the boars to come root in for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** Halloran had nothing more to tell him and said so, and went back to his rows while the light lasted, leaving Alaric to look over the ground alone.

He walked the fence line first, because that was the ground he would be standing on in the dark. The root-track outside the pens ran like a worn path, mud polished by use, apple rinds half-buried in it. Two sections of the east fence had been broken back and re-staked, and there — under the bottom rail, where the earth was dug out and pushed up in a low tunnel-mouth — the way in. Big enough, certainly, for something the size of a doorway.

The afternoon wore down. He found himself a place between the pen's corner post and the shed wall, back to the rough timber, where the new pale stakes lay in a heap and gave his shadow something to be part of. The smell of fallen apples thickened as the sun went and the air cooled, and the wood at the top of the slope went from green to blackness one row of trees at a time.

Somewhere behind him a door closed; Halloran's small window showed a thin line of lamplight and went dark. The mill's knocking stopped. Crickets. His own breath.

A long while — the moon was up and laying silver across the turned earth outside the fence — the crickets went quiet along one whole side of the orchard at once.

Then came the sound he'd been waiting for: a branch snapping in the black wood, unhurried, careless. A second, farther off. Something heavy moving through undergrowth without much concern for quiet, grunting low, and the sound drifting down the slope toward the worn track and the broken rail.

Two voices at least, possibly a third answering from deeper in. Down at the root-track, at the edge of the moonlight, the churned earth began to shift and a broad dark shape shouldered into view, head low, tusks catching a pale gleam.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.halloran Halloran · fact.asserted {"fact":{"id":"f.npc_halloran.occupation.77c9176c.t18","s":"npc.halloran","p":"occupation","o":"farmer","since":{"turn":18,"minute":725},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · fact.asserted {"fact":{"id":"f.t18.m36.d2.1","s":"npc.halloran","p":"left_for_the_night","o":"went back to his rows and later shuttered his window, leaving Alaric alone","since":{"turn":18,"minute":725},"until":null,"visibility":"publ… · entity+ mon.boarseastpensnight1_1 broad dark shape shouldering in at the r boars.eas… · scene.entered {"id":"mon.boarseastpensnight1_1","band":null} · entity+ mon.boarseastpensnight1_2 broad dark shape shouldering in at the r boars.eas… · scene.entered {"id":"mon.boarseastpensnight1_2","band":null} · entity.updated {"id":"mon.boarseastpensnight1_1","set":{"habitat":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.boarseastpensnight1_2","set":{"habitat":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.boarseastpensnight1_1","set":{"group":"boars.eastpens.night1"}} · entity.updated {"id":"mon.boarseastpensnight1_2","set":{"group":"boars.eastpens.night1"}} · entity.updated {"id":"mon.boarseastpensnight1_1","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":7,"rank":"F","type":"normal","max_hp":90,"…
**Turn end:** {"at":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","atName":"orchard smallholdings west of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside); d0 12:05 → d0 14:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["broad dark shape shouldering in at the r*[mon.boarseastpensnight1_1]","broad dark shape shouldering in at the r*[mon.boarseastpensnight1_2]"]
**Player's next observation:** Two boars present, B weaker (66 HP) than A (90); contract needs 4 kills so more than these two exist.

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I stay hidden until Boar B is inside the pen rooting, then step out and strike it from behind with my sword.
*intent:* Ambush the weaker boar at the pens

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The second shape held back at the treeline while the first came down the worn track, and that decided it. Wild Boar B — the smaller of the two by a hand's breadth, though that still made it bigger than any pig he'd seen on Earth — squeezed under the broken rail with a shrug of its whole shoulders, hauled itself through the tunnel-mouth it had clearly dug for exactly this purpose, and went straight to work among the windfalls.

It rooted with total confidence, grunting to itself, the moonlight showing its black bristles silvered along the spine and the pale gleam of a tusk whenever it tossed a half-rotten apple aside. It was dimly aware of nothing in the world but the ground under its snout. Twenty feet away it rolled a fallen apple along the pen floor with its snout, cracked it, chewed. The crunching was loud enough to cover a man's footsteps, which was probably why its ears never twitched.

Alaric gave it another moment. Then another.

It stood broadside to him, head down, flank a dark wall in the half-light, and its whole attention in the mud. Quietly he stepped out of the shadow between the corner post and the shed wall, sword already free and low at his side, and came up on its hindquarters — three steps, the ground giving only a little under his boots, the beast close enough now that he could smell the wallow on it and hear the wet working of its snout.

It never turned.

He raised the sword over his shoulder and swung for the base of its neck.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.boarseastpensnight1_2","band":"ENGAGED","cover":"none"} · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":845,"text":"orchard smallholdings west of Ashbridge: {pc}: \"I stay hidden until Boar B is inside the pen rooting, then step out and strike it from behind with my sword.\… · pulse.outcome {"v":2,"turn":19,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1879,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","atName":"orchard smallholdings west of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside); d0 14:05 → d0 14:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["broad dark shape shouldering in at the r*[mon.boarseastpensnight1_1]","broad dark shape shouldering in at the r*[mon.boarseastpensnight1_2]"]
**Player's next observation:** Strike landed but no damage numbers shown; boar B still ENGAGED.

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I press the attack on Boar B, aiming another strike at its neck before it can turn on me.
*intent:* Finish the ambushed boar quickly

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.boarseastpensnight1_2","quote":"I press the attack on Boar B, aiming another strike at its neck before it can turn on me."}]]
**Engine lines to narrator:** 

**Narrator:** The swing never got the chance to fall clean.

Even as Alaric lifted the blade, the pen's edge came alive behind him — the second shape coming down the track at a dead run, two strides and all caution gone, the ground drumming under it. And the beast in front of him knew. Whatever instinct had kept it alive in the black wood for seven years went off like a slap: the boar wheeled with shocking speed for something that size, and its tusk took him across the thigh before he'd finished the thought.

White fire. His leg buckled and the sword came down anyway, half the arc he'd meant, the edge biting into the meat of its shoulder — real, deep enough to matter, but a butchering cut instead of a killing one.

The big boar hit him a heartbeat later. Not a charge with room to build; a shove like a cart turning over, tusk raking up across his ribs under the armor's edge, and he went sideways into the pen rail, wood cracking against his back, boots skidding in the churned mud. Air left him in a bark. Blood ran warm down his side, soaking the belt.

He got a boot up — the wounded one, use it anyway — and caught the smaller boar in the snout as it came in again, shoving its head up and aside so the tusk that should have opened his belly glanced off his hip instead. It grated along bone and he felt every inch of it, but he was still standing, still holding the sword, still between the two of them and the shed wall.

Both boars faced him now in the moonlight, grunting, breath steaming, the big one pawing the torn earth. They had stopped pretending he wasn't there. His leg wanted to fold; he made it hold.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t20","phase":"ACTIVE","round":2,"order":["mon.boarseastpensnight1_1","mon.boarseastpensnight1_2","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","mode… · resource.changed {"id":"pc","resource":"hp","value":45} · resource.changed {"id":"pc","resource":"sta","value":90}
**World events:** scene.awareness {"id":"mon.boarseastpensnight1_2","level":"aware"} · scene.awareness {"id":"mon.boarseastpensnight1_1","level":"aware"} · REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5732,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","atName":"orchard smallholdings west of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside); d0 14:05 → d0 14:05; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 45 xp 75 lvl 2; present ["broad dark shape shouldering in at the r*[mon.boarseastpensnight1_1]","broad dark shape shouldering in at the r*[mon.boarseastpensnight1_2]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** I use Heavy Slash on Wild Boar B to finish off the wounded one.
*intent:* Kill the weaker boar first

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.boarseastpensnight1_2","quote":"I use Heavy Slash on Wild Boar B to finish off the wounded one."}]]
**Engine lines to narrator:** 

**Narrator:** He didn't wait for them to come to him. The word was already in his blood — Heavy Slash — and mana poured down his arm like cold water, the longsword's edge lighting faintly along its length as he put everything into a single killing blow at the wounded beast's neck.

The blade went deep. Flesh parted with a sound like a sack of grain dropped on stone, and the boar shrieked — a high, pig-thin scream that tore up through the orchard — its forelegs buckling, blood sheeting black down its shoulder and steaming in the moonlight. It stayed up. Badly, swaying, tusks still up, but up.

The big one came in before the scream had finished.

No pause, no warning: Wild Boar A dropped its head and hit him like the kick of a mule, and this time the tusk found him. It tore in under the edge of his armor along the ribs, and Alaric felt heat open across his side as he was driven back a half-step, boot sliding in the mud, the shed wall catching his shoulder.

And then the wounded one — screaming, its own blood running, nothing left to lose — came in low from his right. Its tusk hammered into the meat of his thigh again, the same leg, and this time the pain was a white flash that emptied his head of everything. His grip was the only thing left. He held the sword. He stayed on his feet. Barely.

The two boars drew back a body's length, grunting, breath sawing, the smaller one leaving red drips in the churned earth where it stood. His own blood ran hot and fast down his side and soaked the leg of his breeches to the boot. The pen rail was at his back. The dark wood full of waiting grunts beyond the fence. And his hands, he found, were shaking.

They came at him again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":14} · resource.changed {"id":"pc","resource":"sta","value":83}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1790,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","atName":"orchard smallholdings west of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside); d0 14:05 → d0 14:05; gold 60 hp 45 xp 75 lvl 2 → gold 60 hp 14 xp 75 lvl 2; present ["broad dark shape shouldering in at the r*[mon.boarseastpensnight1_1]","broad dark shape shouldering in at the r*[mon.boarseastpensnight1_2]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I use Heavy Slash again on Wild Boar B — it has only 25 HP and one Heavy Slash can drop it.
*intent:* Finish off the wounded boar B

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.boarseastpensnight1_2","quote":"I use Heavy Slash again on Wild Boar B"}]]
**Engine lines to narrator:** 

**Narrator:** Mana flooded down his arm and he put the last of his strength into the stroke. His whole body was a wound now — the thigh screaming, his side slick and hot — and he swung anyway, Heavy Slash shearing through the wounded boar's already opened neck. The edge went through meat and the sound of it ending was short and final, the beast dropping where it stood, one tusk ploughing a furrow in the mud as it rolled onto its dead shoulder. It kicked once. Then nothing.

Good. That was what his mind kept hold of, even as the world narrowed.

The big one didn't care that its sounder-mate was down.

Wild Boar A hit him while he was still finishing the swing — while his ribs were open on the follow-through, while his weight was committed and wrong. The tusk went up under the edge of his armor one last time, deep, and something inside tore. There was no pain attached to it, not then; just a vast coldness spreading out from the wound like water finding its level, and his legs going, and the churned earth coming up to meet him.

The pen rail stopped his shoulder on the way down. Mud took the rest.

He lay on his side in the churned rooting-ground, cheek against the torn earth, the dead boar a dark weight an arm's reach away, blood leaving him in long warm pulses he could feel each one of. The moon hung over the broken fence. Somewhere beyond it, the black wood was quiet — the answering grunts from earlier had stopped, or the wind had taken them.

Wild Boar A stood over him, breathing hard, head low, tusks red to the root. It watched him a while — a long, deliberate stillness — and then it put its snout down and rooted once at the windfall apples among the trampled earth, unhurried, the wet crunch of its feeding the only sound in the orchard.

The cold reached his hands. He was still looking at the moon when the looking stopped mattering.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":0} · resource.changed {"id":"pc","resource":"sta","value":76} · entity.status {"id":"pc","status":"dead"} · entity.status {"id":"mon.boarseastpensnight1_2","status":"dead"} · encounter.ended {"id":"enc.t20","summary":{"defeated":["mon.boarseastpensnight1_2"],"escaped":[],"xp_awarded":0,"pc_dead":true,"pc_escaped":false}}
**World events:** fact.asserted {"fact":{"id":"f.pc.status.t22","s":"pc","p":"status","o":"dead","since":{"turn":22,"minute":845},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t20"}}} · knowledge.gained {"who":"mon.boarseastpensnight1_1","about":"f.pc.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":845} · knowledge.gained {"who":"mon.boarseastpensnight1_2","about":"f.pc.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":845} · fact.asserted {"fact":{"id":"f.mon.boarseastpensnight1_2.status.t22","s":"mon.boarseastpensnight1_2","p":"status","o":"dead","since":{"turn":22,"minute":845},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"k… · knowledge.gained {"who":"mon.boarseastpensnight1_1","about":"f.mon.boarseastpensnight1_2.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":845} · entity.updated {"id":"mon.boarseastpensnight1_1","set":{"profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":7,"rank":"F","type":"normal","max_hp":90,"atk":26,"def":6,"mdef":1,"init":9,"attack":{"name":"G… · scene.position {"id":"mon.boarseastpensnight1_1","band":"ENGAGED","cover":"none"} · entity.updated {"id":"mon.boarseastpensnight1_1","set":{"wary":{"turn":22,"minute":845,"encounter":"enc.t20"}}} · memory.recorded {"memory":{"id":"m.enc.t20","turn":22,"minute":845,"text":"Fight at orchard smallholdings west of Ashbridge: {pc} (Basic Attack, He…
**Turn end:** {"at":"loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge","atName":"orchard smallholdings west of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.orchard_smallholdings_west_of_ashbridge (orchard smallholdings west of Ashbridge < Ashbridge countryside); d0 14:05 → d0 14:05; gold 60 hp 14 xp 75 lvl 2 → gold 60 hp 0 xp 75 lvl 2; present ["broad dark shape shouldering in at the r*[mon.boarseastpensnight1_1]","broad dark shape shouldering in at the r*[mon.boarseastpensnight1_2 dead]"]
**Player's next observation:** —

