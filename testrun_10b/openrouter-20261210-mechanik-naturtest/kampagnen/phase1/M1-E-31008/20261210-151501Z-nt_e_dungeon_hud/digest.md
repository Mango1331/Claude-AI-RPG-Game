# Digest 20261210-151501Z-nt_e_dungeon_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*intent:* Pick class in creation menu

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
**Player (via text):** I pick Heavy Slash and Charge as my two starter skills.
*intent:* Finish character creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Charge (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (base 1…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Charge (P1)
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
**Player (via text):** I take the road into Ashbridge and head for the Adventurers' Guild hall.
*intent:* Find a novice dungeon via the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I take the road into Ashbridge and head for the Adventurers' Guild hall."}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road ran downhill through morning mist, and by the time the walls of Ashbridge rose out of it, the tanneries had announced themselves long before the gate — a sharp reek of hide-smoke and boiling fat that clung to the air like weather. Carts rolled in ahead of him: hurdle-loads of grey hides, a carter cursing his mule, two hunters with a barrel lashed between them. Nobody gave the traveler in worn heavy armor a second look.

The gate guards waved him through with a bored flick of two fingers. Inside, the street widened into morning trade — a woman griddle-frying something that smelled of onion, a boy sweeping hide scraps from a doorway, a hammer ringing somewhere behind a smith's sign. Halfway down, the road bent toward the river and there was the famous bridge, broad and old, its parapet dark with years of hands. Alaric passed over it among the carts.

The Guild hall stood past the bridge on the square's north side, a long stone building with antler-shaped iron brackets on its frontage and doors wide enough to bring a stretcher through. He pushed into a hall smelling of lamp oil, old leather and rain-dried wool.

A long counter ran down the left, a woman behind it weighing something small in her palm while she listened to a farmer in a muddy coat. To the right, a big noticeboard stood against the wall under a painted set of scales, and two men were reading it, one tapping a folded paper against his knuckles. Along the far side, adventurers ate breakfast at long tables — a scarred woman with her boots up, a young pair arguing over a map. Talk, cutlery, a kettle somewhere.

Nobody looked up at him longer than a blink. The board stood there with its notices, the counter waited, and the morning went on around him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.wolves_at_the_shepherds_hollow_fold","title":"Wolves at the Shepherd's Hollow Fold","kind":"guild_contract","client":"Hollow sheep-folds","giver":null,"rank":"Novice","level":4,"qtype":"standard","p… · quest.created {"quest":{"id":"quest.boars_rooting_the_cider_orchard","title":"Boars Rooting the Cider Orchard","kind":"guild_contract","client":"Orchard-keepers of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard","… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard",… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_roadside_verge_outside_ashbridge","title":"Cull one wolf at the roadside verge outside Ashbridge","kind":"guild_contract","client":"Verger's office, Ashbridge","giver":null,"ran… · quest.created {"quest":{"id":"quest.the_toll_ledger_at_old_toll_ford","title":"The Toll Ledger at Old Toll Ford","kind":"guild_contract","client":"Duskreach road-toll office","giver":null,"rank":"Novice","level":3,"qtype":"minor","pay…
**World events:** place+ loc.ashbridge.umland.shepherds_hollow_off_the_north_pasture_track (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.shepherds_hollow_off_the_north_pasture_track","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_cider_orchard_terraces_in_the_ashbridge_countryside (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_cider_orchard_terraces_in_the_ashbridge_countryside","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.ashbridge.umland.old_toll_ford (site, parent loc.ashbridge.umland) · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.guild_clerk_ashbridge guild clerk woman behind the long counter, weighin… · scene.entered {"id":"npc.guild_clerk_ashbridge","band":null} · entity.updated {"id":"npc.guild_clerk_ashbridge","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guild_clerk_ashbridg.occupation.1d5982d4.t3","s":"npc.guild_clerk_ashbridge","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"ha… · knowledge.gained {"who":"…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I approach the Guild clerk. "Good morning. I'm a new F-rank adventurer looking for a dungeon suitable for a novice. What contracts or leads do you have?"
*intent:* Ask the clerk about a novice dungeon

**Plan:** [[]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Wolves at the Shepherd's Hollow Fold** (3) · 3 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · r…

**Narrator:** The farmer was still talking about a fence when Alaric reached the counter, so the clerk held up one finger to him without looking away — "your east pasture, aye, but the strays came through the culvert, say it to Harrow" — and only then turned, setting down whatever small thing she'd been weighing.

"New face." Not a question. Her eyes went from his face to the sword at his hip and back. "F-rank, you said. Registered elsewhere or here? Because if you're not in the rolls yet, that's twenty gold first, and nothing on that board is yours to take until you are."

She tipped her chin toward the noticeboard while she spoke.

"Dungeon work, you asked. Mossback Warrens — goblin hill, half a day east. Guild holds the entry ledger on it; level one's the shallow tunnels, F-rank. There's a clearing contract on the board for it right now, though I'd be honest with you: solo and level one, it's groups you'll meet, and the Guild doesn't pretend shallow means safe. Plenty of green hands pair up for it." A shrug. "Your choice what you take. Beast culls pay less and die less. The board's over there — read it before you ask me prices, I'll not read it aloud for every new sword that walks in."

At the board, the notices hung in their rows, several of them fresh — this morning's ink still sharp on the nearest ones. A pair of boots shifted beside him; one of the two reading men wandered off with a folded slip, leaving the other to lean in and squint at a boar notice, lips moving.

The wolf cull sat at eye level, small print, modest reward. The Shepherd's Hollow wolf contract beside it named higher numbers — in the flock's payscale, and its quarry's too. The Mossback Warrens clearing notice had the Guild's own seal on it rather than a private client's, and a short risk line beneath the reward. The Toll Ledger posting was the odd one out: no kill count at all, just a ford and a ledger to fetch back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.guild_clerk_ashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":4,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.wolves_at_the_shepherds_hollow_fold","quest.boars_rooting_the_cider_orchard","quest.clear_mossback_warrens_level_1","quest.cull_one_wolf_at_the_roadside_verge_…
**World events:** place.updated {"id":"loc.ashbridge.umland.shepherds_hollow_off_the_north_pasture_track","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolves at the Shepherd's Hollow Fold","turn":4,"minute… · place.updated {"id":"loc.ashbridge.umland.the_cider_orchard_terraces_in_the_ashbridge_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars Rooting the Cider Orchard","turn":4,"… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens Level 1","turn":4,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one wolf at the roadside verge outside Ashbridge","turn":… · place.updated {"id":"loc.ashbridge.umland.old_toll_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Toll Ledger at Old Toll Ford","turn":4,"minute":555}} · REJECTED fact:guild_canon  · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I approach the Guild clerk. \"Good morning. I'm a new F-rank adventurer looking for a dungeon suitable for a novice. … · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":…
**Corrections:** ["Mossback Warrens stays as established: theme \"goblin warrens: tunnels dug into a mossy hill, crude palisades, goblin scouts and warriors, a shaman deeper down\", Rank F–E, control \"the Adventurers' Guild of Ashbridge keeps its entry ledger under a charter of the Duskreach crown\"."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I put 20 gold on the counter. "Let's register me here first — then I'll take the Mossback Warrens level one clearing contract."
*intent:* Register with the Guild and accept the Mossback Warrens contract

**Plan:** [[{"seq":1,"type":"guild.register","quote":"Let's register me here first"},{"seq":2,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"then I'll take the Mossback Warrens level one clearing contract"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. / 2. CANNOT ACCEPT — "Clear Mossback Warrens Level 1": he is not a Guild member.

**Narrator:** "Twenty gold," the clerk said, before his palm had fully settled on the counter. "One-time. It buys you into the rolls, a Guild plate with your name and number, and the right to stand in front of that board and take what your rank allows."

She slid a thick ledger toward her and opened it to a clean page, dipping a pen while she talked.

"Here's how it works, so you hear it once. The Guild measures what you are — the plate never does that. It only says what standing you hold with us. You'd start at Novice. Come back from work like this with proof, and the hall reads the record and your standing rises." Her eyes flicked up at him once, briefly. "Measured F, you'll get used to being told those are two different things. Most new swords are."

The pen hovered.

"Name. Full one, or whatever you want the plate stamped with. And one thing before you answer — take the Mossback work this morning and you take it as Novice, which is fine, it's posted F. But the entry ledger for the Warrens goes in your name, and if you don't come out, the hall knows who went in. So — name, and I'll ink you in. Then the paper."

The wallet that came out of a purse behind the counter was already waiting, dark steel blank side up, and the farmer had stopped his fence talk to listen, or maybe just to see whether the newcomer would sign.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":5,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I put 20 gold on the counter. \"Let's register me here first — then I'll take the Mossback Warrens level one clearin… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7037,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "Alaric. Just Alaric. Write me in — twenty gold's on the counter."
*intent:* Complete Guild registration with name and fee

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"Write me in"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold's on the counter"}}],[{"seq":1,"type":"guild.register","quote":"Write me in"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold's on the counter"},"quote":"twenty gold's on the counter"}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Alaric, single name." She wrote it without comment, though her pen paused a half beat as if deciding whether that was all he meant to give. "Simpler for the rolls, worse for the songs, but that's your affair."

The twenty gold vanished under her hand with a quick, practiced count, and the ledger got its line: name, hall of Ashbridge, the day, the fee. Then she pulled a battered wooden box from under the counter and set it down between them — inside, a fist-sized crystal dull grey until she thumbed it alive, when a faint light woke in its heart.

"Hand on the stone. Both rules at once, this is — the Guild's and the world's."

The touch was cool, faintly humming, like a hand pressed flat against a millstone still turning somewhere below. The grey light stirred, brightened, settled at a low, steady amber. The clerk read it without ceremony.

"F. There it is, said and done." She tapped a second, smaller stamp into the ledger beside his name. "Measured strength — that's the world's scale, nothing to do with us. Your plate says what we let you do, the stone says what you are, and the two travel together from now on."

She turned the plate over, inked the rim — one notch would come later, it stayed bare now — and pressed his name and number into the dark steel. When she slid it across the counter, it had weight to it, the emblem sharp under a thumb: sword, staff, shield, bronze on dark green.

"Alaric. Novice. Ashbridge registry." She said it like she'd said it a thousand times, because she had. "Now — Mossback Warrens, level one clearing. That's the seal of the Guild itself on it, so the reward comes from us, not a farmer with a grudge. Say the word at this counter and it goes active in your name, entry ledger and all."

The paper hung on its board across the room, the Guild's seal dark at its foot, waiting on nothing but his word.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":6}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t6","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guild_clerk_ashbridge","about":"f.pc.guild_rank.d0460f90.t6","stance":"knows","source":"witnessed","turn":6,"minute":555} · knowledge.gained {"who":"npc.guild_clerk_ashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":6,"minute":555} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Alaric. Just Alaric. Write me in — twenty gold's on the counter.\"\"","who":["pc"],"about":["npc.guild_clerk_ashbr… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1582,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I tell the clerk: "Then make the Mossback Warrens level one clearing active in my name — entry ledger and all."
*intent:* Accept the Mossback Warrens clearing contract now that I'm registered

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"Then make the Mossback Warrens level one clearing active in my name — entry ledger and all."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Clear Mossback Warrens Level 1" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Level 1 of Mossback Warrens is clear.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (110 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Done, then." She pulled the contract paper from the board herself, crossed the room and back with it, and laid it on the counter. The Guild's seal was inked at the foot; she pressed her own small stamp beside it, entered the job in a second ledger — Mossback Warrens, first level, one name — and slid the slip across to him.

"Your copy. The seal on it turns READY when the work's done, and no other paper matters, so don't lose it. Pay is at the desk when it's done — a hundred and ten gold, from us, no client to chase." She said the last part lightly, but her eyes stayed on his face a moment longer than the words needed.

"Hill's half a day east, off the old quarry track. You'll see the moss on it before you see anything else — that's the name and that's the warning, because the green grows thick where goblin boots keep the ground bare of anything else." She took the farmer's fence paper off the counter at last and set it aside. "Scouts and warriors in the shallow tunnels, mostly. Deeper down there's talk of a shaman, but first level's what you took and first level's what the ledger cares about."

She leaned a hip against the counter.

"Sign your name at the entry gate — there's a Guild post at the hill, keep the ledger current. Going in alone, leave word at the post when you come out, even if you come out with nothing. Folk have died in there and nobody knew to look because nobody said they'd gone." A shrug. "That's not a rule, it's sense. Anything else, or are you off east?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.clear_mossback_warrens_level_1","name":"Guild contract slip: Clear Mossback Warrens Level 1","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_mossback_warrens_level_1","s":"pc","p":"accepted_contract","o":"Clear Mossback Warrens Level 1","since":{"turn":7,"minute":555},"until":null,"visibility":"public","importance":0.7… · knowledge.gained {"who":"npc.guild_clerk_ashbridge","about":"f.pc.accepted.quest.clear_mossback_warrens_level_1","stance":"knows","source":"witnessed","turn":7,"minute":555} · time +5 (narration) · scene.awareness {"id":"npc.guild_clerk_ashbridge","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I tell the clerk: \"Then make the Mossback Warrens level one clearing active in my name — entry ledger and all.\"\""… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2253,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** Contract accepted as active quest; reward 110 gold at the Guild desk after clearing.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I take my copy of the contract and head east along the old quarry track toward the Mossback Warrens hill. When I reach the Guild post there, I sign the entry ledger and tell the post I'm going in.
*intent:* Travel to Mossback Warrens and log entry at the Guild post

**Plan:** [[{"seq":1,"type":"go","to":"loc.mossback_warrens","quote":"I take my copy of the contract and head east along the old quarry track toward the Mossback Warrens hill"},{"seq":2,"type":"other","what":"sign the Guild post's entry ledger and tell the post he is going in","quote":"When I reach the Guild post there, I sign the entry ledger and tell the post I'm going in"}]]
**Engine lines to narrator:** 1. GOES — to Mossback Warrens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. DOES — "When I reach the Guild post there, I sign the entry ledger and tell the post I'm going in": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The old quarry track ran east out of Ashbridge between drystone walls gone soft at the top with grass, and the city noise fell behind him within the first mile. Cart ruts cut the mud deep and old; somebody hauled stone this way for years and hauled it no more. A shepherd passed him at the second mile with two dogs and a nod, and after that it was crows, wind, and the long brown flanks of the hills.

The moss showed before the hill did. A green stain on the slope ahead, thick and dark as felt, swallowing the tussocks and the scree halfway up the hillside like floodwater. When the track bent toward it, the smell came too — damp earth, smoke, and under it something sour and animal that had soaked into the ground over years.

The post stood at the foot of the slope where the natural rise met worked stone: a timber gate in a palisade of sharpened posts, a hut beside it with the Guild's bronze-and-green shield nailed above the door, and a stone chimney letting up a thin thread of smoke.

The man who came out at the creak of the gate was old and grey-stubbled, a short spear leaning against the doorframe and a wool cap pulled low.

"Guild post. That's me — Harl." He looked at the plate on Alaric's chest, then at the sword, then back. "Sole, are you. Hm."

He carried the ledger out — a slab of a book, dog-eared, on a chain — and laid it open on the flat top of the palisade rail. Lines of names ran down the page in every kind of hand, some recent, some weeks old, a few with a second ink beside them in a different color. Alaric's line went in beneath the last one: name, hall, hour of the day.

"There. You're in the book, going in." Harl thumbed back through the pages as he spoke, unhurried. "Shallow tunnels, first level. Scouts mostly, warriors past them. They've been quiet this season — quiet doesn't mean fewer." He closed the ledger and set it back on the rail. "You leave word with me when you come out. Middle of the night, storm, carrying your own arm, whatever the state of you — you tell me, and I mark it. That's the whole of my trade here."

The gate itself stood open a hand's width, timber and hide hinges, and past it the slope rose toward a dark cut in the hillside …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":620}
**World events:** dungeon.established {"dungeon":{"id":"loc.mossback_warrens","name":"Mossback Warrens","since":{"turn":8,"minute":560},"seed":"31008|loc.mossback_warrens","gate":{"names":["warren mouth","palisade gate","palisade","mossy hill"],"text":"the p… · entity.updated {"id":"npc.guild_clerk_ashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.mossback_warrens · place.updated {"id":"loc.mossback_warrens","set":{"visited":{"turn":8,"minute":560}}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"visited","visited":{"turn":8,"minute":560}}} · time +60 (travel) · REJECTED place.reported:dungeon_way  · place+ loc.mossback_warrens.guild_post_at_the_palisaded_mouth_of_the_mossback_warrens (site, parent loc.mossback_warrens) · REJECTED guild.branch:guild_branch  · entity+ npc.harl Harl · scene.entered {"id":"npc.harl","band":null} · fact.asserted {"fact":{"id":"f.npc_harl.occupation.a4b34aa4.t8","s":"npc.harl","p":"occupation","o":"Guild post keeper","since":{"turn":8,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · fact.asserted {"fact":{"id":"f.npc_harl.armed.b193028c.t8","s":"npc.harl","p":"armed","o":"short spear (leaning at the doorframe, at hand)","since":{"turn":8,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":fal… · REJECTED learn:world_rule  · fact.asserted {"fact":{"id":"f.t8.m16.d5_3.1","s":"npc.harl","p":"occupation","o":"Guild post keeper at the Mossback Warrens gate, keeps the en…
**Turn end:** {"at":"loc.mossback_warrens","atName":"Mossback Warrens","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.mossback_warrens (Mossback Warrens < Duskreach); d0 09:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Harl[npc.harl]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I walk through the gate and enter the dungeon, telling Harl on the way: "Going in — back out before dark, with luck."
*intent:* Enter Mossback Warrens level 1

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"quote":"I walk through the gate and enter the dungeon"}]]
**Engine lines to narrator:** 1. GOES — on into part 1 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** "Aye, the book remembers," Harl said, and spat to one side. "Luck to you."

The gate groaned on its hide hinges and let him through, and then the hill had him.

The tunnel mouth was a cut in the rock half-swallowed by moss, wide as a wagon and taller than a man in the middle, and past its first bend the daylight gave out to a grey-green dimness. The moss grew inside too — on the walls, on the props of split timber the goblins had driven into the ceiling, thick as carpet where the damp settled. His boots squelched softly on it. Under that, all around, the sour smell was stronger: smoke and rot and animal musk baked into the earth itself.

The main passage ran inward, walled with stone and packed dirt, and someone had worked to keep it so: floor worn smooth and swept in stretches, walls scratched with tally-marks in the low places, an occasional peg driven in with a loop of cord hung on it — snare cord, from the look. The air was cooler than outside and moved faintly against his face, a breath from deeper in.

Twenty paces along, a side branch opened left where the wall had been dug out and shored with a palisade of sharpened saplings, crude but sound, like everything in the place built to keep something out — or in. Farther still the main tunnel forked around a squat pillar of living rock, and the two ways beyond it bent out of sight.

And by the left-hand way, in a hollow of the wall worn smooth as a chair, sat the lookouts.

Two of them, knee-high and wiry, hide-wrapped feet, sallow faces the green dimness made waxy. One gnawed at a strip of dried meat with pointed teeth; the other held a sling loosely in its lap, a clay pebble between two fingers, rolling it back and forth, back and forth, with an idle, bored click against its thumb. Neither had looked up yet. The gnawing one's ears were big as cupped hands and twitched once — toward the wet squelch of his boots — then went still again, and it kept chewing.

The other goblin's eyes drifted, half-lidded, toward the tunnel mouth behind him. The pebble stopped clicking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":635}
**World events:** place+ loc.mossback_warrens.l1_s1 (interior, parent loc.mossback_warrens) · entity.updated {"id":"npc.harl","set":{"at":"loc.mossback_warrens"}} · moved → loc.mossback_warrens.l1_s1 · place.updated {"id":"loc.mossback_warrens.l1_s1","set":{"visited":{"turn":9,"minute":620}}} · time +15 (travel) · entity.updated {"id":"npc.harl","set":{"away":{"where":null,"since":635}}} · entity+ mon.mossback_warrens_c1_l1_e1_1 knee-high, wiry, sallow; one gnawing dri mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_1","band":null} · entity+ mon.mossback_warrens_c1_l1_e1_2 knee-high, wiry, sallow; one gnawing dri mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_2","band":null} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"level":1,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id":"scouts","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"level":2,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id"…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens (Mossback Warrens < Duskreach) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:20 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high, wiry, sallow; one gnawing dri*[mon.mossback_warrens_c1_l1_e1_1]","knee-high, wiry, sallow; one gnawing dri*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I charge the nearer lookout and cut it down with my sword before it can loose its sling.
*HUD:* {"steps":[{"step":"tab-present","ok":true}],"looks":null,"problem":null}
*intent:* Attack Goblin Lookout B with the sling first

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.charge","target":"mon.mossback_warrens_c1_l1_e1_1","quote":"I charge the nearer lookout and cut it down with my sword before it can loose its sling."}]]
**Engine lines to narrator:** 

**Narrator:** The charge died in his legs before it began. The nearer lookout was too far for the run to land home — twenty paces of slick moss between them, and the distance said itself plainly. His hand had gone to the sword hilt, his weight forward over his boots, and that was all the world gave him time for.

The pebble-clicking goblin saw it.

Its head snapped around, half-lidded eyes gone wide and black, and it came off the stone hollow in one low bound, sling already swinging up over its head — a small, fast whirr of cord. It didn't loose. It held the pouch turning, feet planted wide in the moss, weight low, ready.

The other stopped chewing mid-bite. The dried meat lowered. Both big ears stood straight up, twitching once toward him, once toward each other, and it rose off its haunches sideways, crabwise, knife out of its belt now and held down along its thigh, keeping the rock pillar of the fork between itself and him by a single step.

Neither made a sound. That was somehow worse than a shriek would have been — the quiet, ordinary efficiency of things that had done this before. Only the sling cord whirred, steady as a wasp in a jar.

From somewhere past the fork, deeper in the hill, a knock carried: wood on wood, twice, deliberate. Then silence again, and the faint moving breath of air on his face.

The two lookouts held their ground at SHORT range, one at the wall hollow, one behind the pillar's shoulder, and waited to see what the tall thing with the sword would do.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t20.goblin_sling","name":"goblin sling","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"mon.mossback_warrens_c1_l1_e1_1"},"marks":[],"for_quests":[],"source":{"turn":… · object.created {"object":{"id":"obj.t20.goblin_knife","name":"goblin knife","kind":"item","stack":false,"qty":1,"unit":null,"use":"equipment","profile":{"kind":"gear","base":"martial_weapon","title":null,"rank":"F","quality":"common","…
**World events:** scene.position {"id":"mon.mossback_warrens_c1_l1_e1_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t10.1","text":"A deliberate knock, wood on wood twice, carried from deeper past the fork in the hill","kind":"sign","status":"open","since":{"turn":10,"minute":635},"updated":{"turn":10,"minute":6… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3380,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high, wiry, sallow; one gnawing dri*[mon.mossback_warrens_c1_l1_e1_1]","knee-high, wiry, sallow; one gnawing dri*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

