# Digest 20261210-031949Z-nt_p2_warrior (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Warrior.
*intent:* Select Warrior as base class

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I pick Heavy Slash and Guard as my two starter skills.
*intent:* Complete character creation with a straightforward offense/defense kit

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Guard (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (base 1)…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Guard (P1)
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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I walk to the Adventurers' Guild in Glassmere to register as a new adventurer.
*intent:* Reach the Guild and register

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk to the Adventurers' Guild in Glassmere"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road gave way to cobbles at the city gate, where a guard with a crystal-studded pike took a bored glance at him and waved him through. Morning traffic ran thick inside: carters swearing at oxen, a woman arguing the price of eels, the tang of hot bread from a stall near the wall. Glassmere's lanes sloped downhill toward the water, and everywhere the trade of the city showed itself — a glazier's boy staggering under a crate, shopfronts full of ground lenses catching the light like a school of fish.

The Adventurers' Guild hall stood halfway down the hill, a wide stone building with the bronze emblem above its doors — sword and staff crossed behind a plain round shield. The doors stood open. Someone had scrawled chalk on the step: *WET SOUTH CORNER — DO NOT SLIP.* Someone had slipped anyway; a broom lay abandoned beside the smear.

Inside, the hall smelled of candlewax and old leather. A few Adventurers sat on a bench along one wall, boots worn through at the toe, waiting out the morning. Behind the long counter a clerk — a grey-haired woman with ink up both forearms — was arguing with a ledger.

The trouble arrived in the queue.

The queue for the counter ran three deep, and in it a lean man in a fish-oil coat stood a little too close behind a broad farmwife and her drawstring purse. His hand came up under the shadow of her basket — slow, practised — and the purse string was already lifted over her basket's rim when the farmwife turned to wave at a cousin across the hall.

She did not see it. The clerk did not see it. The fish-oil man's eyes moved to the doors, to who else was in the room — and there they stopped, a beat, on the newcomer with a sword at his belt.

The purse string hung loose. Nothing had been taken yet.

"Next," the clerk called, without looking up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_4_feral_dogs_on_the_verge_flocks","title":"Cull 4 Feral Dogs on the Verge Flocks","kind":"guild_contract","client":"Glassmere shepherds' commons","giver":null,"rank":"Novice","level":3,"qtype":… · quest.created {"quest":{"id":"quest.cull_the_boar_sow_of_thornfall_coppice","title":"Cull the Boar Sow of Thornfall Coppice","kind":"guild_contract","client":"Coppice woodcutters' camp","giver":null,"rank":"Novice","level":5,"qtype":"… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"Glassmere academy of magic, cleft wardens","giver":null,"rank":"Novice","level":5,"qty… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","title":"Cull one serpent at Reedwash Ford, a shallow crossing a half-day east of Glassme","kind":"guild_contract",… · quest.created {"quest":{"id":"quest.bring_back_the_wardens_rain_secured_ledger","title":"Bring Back the Warden's Rain-Secured Ledger","kind":"guild_contract","client":"Glassmere academy of magic, cleft wardens","giver":null,"rank":"No…
**World events:** place+ loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","set":{"populations":[{"anchor":"wolf","species":"feral dogs","levels":[1,3]}]}} · place+ loc.glassmere.umland.thornfall_coppice_wooded_upland_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.thornfall_coppice_wooded_upland_south_of_glassmere","set":{"populations":[{"anchor":"boar","species":"great boar sow","levels":[4,7]}]}} · place+ loc.glassmere.umland.reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.glassmere.umland.streamside_shelter_hut_at_the_cleft (site, parent loc.glassmere.umland) · moved → loc.glassmere.guild_hall · time +15 (travel) · entity+ npc.clerk clerk · scene.entered {"id":"npc.clerk","band":null} · entity.updated {"id":"npc.clerk","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk.occupation.f17378ca.t3","s":"npc.clerk","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · entity+ npc.pi…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","pickpocket[npc.pickpocket_fishoil]","farmwife[npc.farmwife_queue]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I grab the pickpocket's wrist before he can slip the purse free.
*intent:* Stop the pickpocket in the Guild queue

**Plan:** [[{"seq":1,"type":"other","what":"grabs the pickpocket's wrist","quote":"I grab the pickpocket's wrist before he can slip the purse free."}]]
**Engine lines to narrator:** 1. DOES — "I grab the pickpocket's wrist before he can slip the purse free.": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** His hand closed on the wrist before the fingers closed on the purse — a bony wrist under the oil-slick wool, warm, with a pulse in it that jumped.

The lean man froze half-turned, caught mid-motion. For a breath nothing moved: the hall's noise went on around them, the clerk still chanting ledger figures, someone laughing at the bench. Then the farmwife, reaching to adjust her basket, saw where a stranger's hand was — clamped on the wrist of a stranger — and followed the arm down to her own basket rim, where her purse string hung loose and clear of the drawstring hole.

"Well and gods' teeth—" She grabbed the purse with both hands, hugging it to her chest like a struck child. "You were *robbing* me. In the Guild queue. In broad daylight."

The pickpocket's face did something quick and complicated. Then he pulled, wrenching against Alaric's grip, and when that failed he spat sideways and said, voice pitched for the room, "Lay off. Lay off, I never touched it — this lunatic's grabbing at folk—"

"Your hand was under her basket," said the clerk, finally looking up. She had come around the end of the counter now, one ink-stained forearm still resting on the ledger. Her voice stayed flat as a coin on a scale. She looked at the pickpocket the way a woman looks at weather she has seen before. "Fourth time this month. Brann the gatewarden posts the descriptions."

Two of the bench-sitters had risen without hurry, boots on stone. One rolled his shoulders.

The pickpocket twisted his wrist once, sharply, testing the grip — still caught — and his other hand drifted, loose, toward the inside of the oil coat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t4.m8.d1.1","s":"npc.farmwife_queue","p":"purse","o":"snatched her purse back and hugged it, purse string found hanging loose from her basket","since":{"turn":4,"minute":555},"until":null,"visibility":"p… · fact.asserted {"fact":{"id":"f.t4.m8.d2_2.1","s":"npc.pickpocket_fishoil","p":"denies","o":"claims he never touched it, calls Alaric a lunatic grabbing at folk","since":{"turn":4,"minute":555},"until":null,"visibility":"public","impor… · scene.position {"id":"npc.pickpocket_fishoil","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"npc.pickpocket_fishoil","level":"aware"} · scene.awareness {"id":"npc.farmwife_queue","level":"aware"} · scene.awareness {"id":"npc.clerk","level":"aware"} · fact.asserted {"fact":{"id":"f.t4.m8.d7_7.1","s":"npc.clerk","p":"identifies","o":"fourth time this month, gatewarden Brann posts his descriptions","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"h… · entity+ npc.brann Brann · scene.entered {"id":"npc.brann","band":null} · fact.asserted {"fact":{"id":"f.npc_brann.occupation.f72b7558.t4","s":"npc.brann","p":"occupation","o":"gatewarden","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t4.m8.d9_9.1","s":"npc.pickpocket_fishoil","p":"hand","o":"drifts toward the inside of his oil coat while his wrist stays caught","since":{"turn":4,"minute":555},"until":null,"visibi…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","pickpocket[npc.pickpocket_fishoil]","farmwife[npc.farmwife_queue]","Brann[npc.brann]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I keep hold of his wrist and wrench his arm behind his back. "His other hand's going for a blade — someone grab it."
*intent:* Restrain the pickpocket and alert the hall to his hidden hand

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The arm went over with a jerk, shoulder bending the wrong way, and the pickpocket's snarl broke off into a hiss of pain through his teeth. He came up on his toes, weight all on the caught wrist, oil coat swinging open — and there it was, a short blade in a cheap sheath tucked inside the lining, his free hand still a finger's width from the hilt.

"That's close enough," the clerk said.

She did not shout. She said it the way she read out ledger figures, and the two from the bench had already crossed the floor at Alaric's words. The nearer one — a heavy, balding man with a scuffed breastplate over a wool shirt — took the pickpocket's free wrist in a fist like a man closing a gate latch, and pulled the hand away from the coat.

"You said the magic word," he said, and drew the knife out with two fingers, holding it up by the point so the room could see. It was a mean little thing, half a hand of edge, the kind that exists for backs.

The second bench-man was shorter, quicker, and went through the oil coat's other pockets with an absence of ceremony that suggested long practice. Purses came out. Two of them, plus a coil of string and a lump of rezabh he unwrapped, sniffed, and made a face at.

"Oh, that's Harl's watch ribbon," the farmwife said, clutching her own purse. "That's from the market on — that was two days ago. Harl's been mad with grief over that ribbon." She looked at Alaric properly for the first time, up and down: sword, armor, the grip he still kept on the man's arm. "You. You just grabbed him. Walking in off the street like a normal person."

"For the register or for the watch?" the clerk asked the balding man, already turning back toward the counter.

"Brann," he said. "Brann's been wanting this one a month. Gatewarden can have him from us at the door." He glanced at Alaric, nodded once, a small economical motion. "Good grip. You can let go whenever — I've got the arm."

He did, in fact, have the arm.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t10.short_blade_in_a_cheap_sheath","name":"short blade in a cheap sheath","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.balding_adventurer"},"marks":[],"for_que…
**World events:** entity+ npc.balding_adventurer Balding adventurer · scene.entered {"id":"npc.balding_adventurer","band":null} · fact.asserted {"fact":{"id":"f.npc_balding_adventurer.occupation.aa82909d.t5","s":"npc.balding_adventurer","p":"occupation","o":"adventurer","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":fa… · entity+ npc.quick_companion Quick companion · scene.entered {"id":"npc.quick_companion","band":null} · fact.asserted {"fact":{"id":"f.npc_quick_companion.occupation.ab49efaf.t5","s":"npc.quick_companion","p":"occupation","o":"adventurer","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · fact.asserted {"fact":{"id":"f.t5.m10.d4_3.1","s":"npc.brann","p":"wanted","o":"the pickpocket for a month","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration",… · fact.asserted {"fact":{"id":"f.t5.m10.d5_4.1","s":"npc.pickpocket_fishoil","p":"has","o":"stolen purses, a watch ribbon and rezabh in his coat, handed over to the bench-men","since":{"turn":5,"minute":555},"until":null,"visibility":"p… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t5.m10.d6_5.1","turn":5,"minute":555,"text":"{pc} seized the pickpocket's arm and called for his blade hand; the bench-men backed him up and recovered the stolen goods.","who":["npc.farmwife_queue","np… · thread.set {"thread":{"id":"thread.t3.1","text":"A …
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","pickpocket[npc.pickpocket_fishoil]","farmwife[npc.farmwife_queue]","Brann[npc.brann]","Balding adventurer[npc.balding_adventurer]","Quick companion[npc.quick_companion]"]
**Player's next observation:** Adventurer B searched the pickpocket without any mention of legality; no System confirmation yet of registration.

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I let go of his arm. "I'm here to register as a new adventurer — I'll take the counter next if the clerk doesn't mind."
*intent:* Resolve the scuffle, then get to registration

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I'm here to register as a new adventurer"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The arm went free and the balding man took the whole weight of the pickpocket without ceremony, marching him toward the doors. "Brann's men are on the gate this morning. You can save us the walk." The pickpocket went, shooting a last look back at Alaric over the shoulder of the man holding him — a look that promised nothing good and would remember his face.

The farmwife, gathering her basket and her recovered dignity, paused on her way past. "Harl'll want to thank you, when he's got his ribbon back. He sulks about that ribbon." Then she was gone in the morning crowd at the doors.

The clerk was already back behind the counter, wiping two fingers on a rag as if the ledger might have gotten something on it.

"Counter's yours," she said, and set down the rag, and took a fresh sheet of parchment from a slot beneath the counter's top. "Name and where from first — then the rest. Registration's twenty gold, one-time, and that's the whole of it: plate, roll of the hall, use of the board and the brokerage. That buys the plate, not the work. Novice is where everyone starts, whatever they were somewhere else. The plate's dark steel, notched per rank; keep it on you, it's what gets you contracts closed and paid."

She turned the parchment around and set a quill across it.

"What the plate doesn't do is tell anyone how strong you are. That's your Power Rank — separate scale, F through S, what your Level makes you. The Guild reads it, records it, never grants it. The measuring stone's in the back if you want it read before we finish." She said all of it in the tone of a woman reciting something for the four-hundredth time, and glanced once at the doors where the pickpocket had gone, then back. "Twenty gold. That's before anything — you want it, it's twenty. Yes or no."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":6,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t6.m12.d1.1","turn":6,"minute":555,"text":"The pickpocket shot {pc} a last look promising nothing good and remembering his face","who":["npc.pickpocket_fishoil"],"witnesses":["pc","npc.pickpocket_fisho… · entity.updated {"id":"npc.balding_adventurer","set":{"known_name":"adventurer"}} · time +2 (narration) · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":557,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I let go of his arm. \"I'm here to register as a new adventurer — I'll take the counter next if the clerk doesn't mi… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2992,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:17; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","pickpocket[npc.pickpocket_fishoil]","farmwife[npc.farmwife_queue]","Brann[npc.brann]","Balding adventurer[npc.balding_adventurer]","Quick companion[npc.quick_companion]"]
**Player's next observation:** Registration not yet confirmed; the clerk demanded 20 gold and asked name/form before issuing the plate.

## Turn 7 (chat 13/14, reply: narrator)
**Player:** "Yes. Alaric, from Glassmere. Here's the twenty gold — and I'll take the measuring stone reading before we finish, if that's quick." I pay the twenty gold and hand over the filled parchment.
*intent:* Pay the 20 gold registration fee, fill the form, and get the Power Rank read

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"agreed_gold":null,"price_evidence":{"basis":"total","quote":"Here's the twenty gold"},"party_words":null,"quote":"Yes. Alaric, from Glassmere. Here's the twenty gold"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"Here's the twenty gold"},"party_words":null,"quote":"Yes. Alaric, from Glassmere. Here's the twenty gold"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The twenty gold counted out on the counter — ten in the clerk's palm, ten on the wood — and her fingers moved through it with the speed of someone who trusts her hands more than her eyes. Satisfied, she swept it into a drawer, then read the parchment he'd filled while waiting, quill scratching a registry number beside his name.

"Alaric. Glassmere. Novice." The stamp came down, once, heavy. She reached beneath the counter and set a small dark steel plate on the wood between them: smooth at the rim, no notches yet, the sword-and-staff-and-shield stamped in bronze. "Your plate. Name's on the back, hall and number too. It's what the brokerage wants to see and what closes a contract. Lose it, it costs to replace, so don't."

She came out from behind the counter and led him past the rolls of the lost to a back room, where a measuring stone stood on a plinth like a squat pillar of grey granite. Runes ran around its waist, worn shallow from use.

"Hand flat on the crystal," she said, tapping a palm-sized facet set into the top. "It reads what you are, not what you've done. Level and Power Rank. Nothing else."

The stone was cool under his palm, then warm. A pulse ran through it, slow, like something turning over in its sleep, and the runes along the middle brightened and settled.

"F," she read off the stone's face. "Level one. Everyone's a Novice and nearly everyone's an F — the Guild'll have it on your record, and the stone forgets the moment you take your hand off." She paused, and something almost like a shrug moved through her. "Rank climbs with evolution every fifteen levels, if you live that long and work that hard. Plenty of men plate their whole lives at F and it pays them honest. Some don't."

She led him back to the counter and slid his plate across, and behind the plate, the morning's board waited further down the wall — five notices pinned in a fan, ink still sharp.

"That's you done," she said. "Board's there when you want it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":7}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t7","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":7,"minute":557},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":557} · knowledge.gained {"who":"npc.pickpocket_fishoil","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":557} · knowledge.gained {"who":"npc.farmwife_queue","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":557} · knowledge.gained {"who":"npc.brann","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":557} · knowledge.gained {"who":"npc.balding_adventurer","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":557} · knowledge.gained {"who":"npc.quick_companion","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":557} · knowledge.gained {"who":"npc.clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":7,"minute":557} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":557,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Yes. Alaric, from Glassmere. Here's the twenty gold — and I'll take the measuring stone reading before we finish, … · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:17 → d0 09:17; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","pickpocket[npc.pickpocket_fishoil]","farmwife[npc.farmwife_queue]","Brann[npc.brann]","Balding adventurer[npc.balding_adventurer]","Quick companion[npc.quick_companion]"]
**Player's next observation:** Registration confirmed: plate issued, Power Rank F, Level 1.

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I take my plate and walk over to the notice board, reading the five posted notices.
*intent:* Read the Guild board for novice contracts

**Plan:** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":null,"quote":"I take my plate"},{"seq":2,"type":"go","to":{"scene":"the notice board"},"quote":"walk over to the notice board"},{"seq":3,"type":"board.read","rank":null,"quote":"reading the five posted notices"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. MOVES — to the notice board, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step. / 3. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative…

**Narrator:** The board stood where the counter's shadow ended, five slips of Guild parchment pinned in a fan, each stamped with the same bronze sword-and-staff as his plate. The ink was fresh enough to smell of. He was not the only one reading: a drover's boy stood at the end of the fan, mouthing the words, and an older woman with mud to the knee was copying something into a small book, tongue between her teeth.

The notices were mostly hunts. Dogs troubling the flocks on the town's verge — a number of them, and a purse to match. A boar at Thornfall Coppice, south, with a reward three times the dogs' and a look to it that said why: the parchment described a beast the woodcutters had apparently stopped arguing about and started burning fires against. A serpent at a ford half a day east, cheap and simple, the kind of work that fills a purse slowly. Two of the five came from the same client — the academy of magic, by its seal — one to clear the first level of a crystal cavern north of town, and one, oddly, just to fetch back a ledger a storm had left behind in a shelter hut, fifty gold for what read like a wet walk up a hill.

The boy drifted off. The mud-woman finished her copying, snapped her book shut, and looked Alaric's plate over with a professional glance at his rim — no notches — before shouldering her pack and heading for the door without a word to him.

The clerk's voice came from the counter without her looking up from her ledger. "Take one, the front desk makes it active. Not before. The paper's nothing until it's stamped."

Rain slicked the high windows. Morning traffic moved behind him in the hall — boots, a laugh, the doors swinging — and the five slips hung waiting, none of them going anywhere until somebody's name went on one.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":8,"lines":[{"id":"strike","what":"Primer of Strike","kind":… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_4_feral_dogs_on_the_verge_flocks","quest.cull_the_boar_sow_of_thornfall_coppice","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_serpent_at_reedw…
**World events:** place.updated {"id":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull 4 Feral Dogs on the Verge Flocks","t… · place.updated {"id":"loc.glassmere.umland.thornfall_coppice_wooded_upland_south_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Boar Sow of Thornfall Coppice","turn":8… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, Level 1","turn":8,"minute":557}} · place.updated {"id":"loc.glassmere.umland.reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one serpent at Reedwash Ford, a … · place.updated {"id":"loc.glassmere.umland.streamside_shelter_hut_at_the_cleft","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Bring Back the Warden's Rain-Secured Ledger","turn":8,"minute":… · entity+ npc.drovers_boy drover's boy young lad mouthing the notices at the… · scene.entered {"id":"npc.drovers_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_drovers_boy.occupation.c58d21e1.t8","s":"npc.drovers_boy","p":"occupation","o":"drover's boy","since":{"turn":8,"minute":557},"until":null,"visibility":"public","importance":0.5,"hard"…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:17 → d0 09:17; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","pickpocket[npc.pickpocket_fishoil]","farmwife[npc.farmwife_queue]","Brann[npc.brann]","Balding adventurer[npc.balding_adventurer]","Quick companion[npc.quick_companion]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I take the ledger notice for the Warden's Rain-Secured Ledger and bring it to the front desk to have it stamped active.
*intent:* Accept the Level-1 ledger retrieval contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.bring_back_the_wardens_rain_secured_ledger","quote":"I take the ledger notice for the Warden's Rain-Secured Ledger and bring it to the front desk to have it stamped active"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Bring Back the Warden's Rain-Secured Ledger" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The warden's tally ledger is recovered from the streamside shelter hut at the cleft and returned to the Guild hall.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER warden's tally ledger (search: streamside shelter hut at the cleft); REACH streamside shelter hut at the cleft). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (50 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the slip off the board, read it once more than she needed to, and pulled the ledger toward her.

"Warden's tally ledger, rain-secured, the shelter hut at the cleft." Her quill moved, and she said it while she wrote, half to the record and half to him. "Storm two nights back put a branch through the hut's roof. The warden's tally book was in there, sealed against rain, and the academy wants it back before someone decides wet parchment is nobody's parchment. You fetch the book, you bring it here. That's the whole of the job."

The stamp came down — the seal was already active; she pressed the counter copy flat and held out the contract slip, a narrow strip of Guild parchment, the bronze seal at its foot showing the hall's mark. "Fifty gold at this desk when the book's in your hand and mine. Twenty-five if the hut's there and the book isn't — but don't come back with twenty-five unless you're sure."

She rolled the slip and held it out past the counter's edge, and a final piece rode along with it in her tone, practical rather than kind. "The cleft's a morning's walk north, up where the stream runs out of the rock. Rain's still on it from the look of the sky, and the ground up there's sheep-track and wet stone. Go sensibly."

Behind him the hall went on — the doors opened for a man with a coop of birds on his shoulder, and somewhere near the benches the balding adventurer was telling the story of the pickpocket with both hands, which was one more than the story needed.

The slip was his now, warm from the counter, the seal showing its mark. Outside the high windows, the rain had thickened over the roofs toward the north.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.bring_back_the_wardens_rain_secured_ledger","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.bring_back_the_wardens_rain_secured_ledger","name":"Guild contract slip: Bring Back the Warden's Rain-Secured Ledger","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"}…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.bring_back_the_wardens_rain_secured_ledger","s":"pc","p":"accepted_contract","o":"Bring Back the Warden's Rain-Secured Ledger","since":{"turn":9,"minute":557},"until":null,"visibility":… · knowledge.gained {"who":"npc.clerk","about":"f.pc.accepted.quest.bring_back_the_wardens_rain_secured_ledger","stance":"knows","source":"witnessed","turn":9,"minute":557} · knowledge.gained {"who":"npc.pickpocket_fishoil","about":"f.pc.accepted.quest.bring_back_the_wardens_rain_secured_ledger","stance":"knows","source":"witnessed","turn":9,"minute":557} · knowledge.gained {"who":"npc.farmwife_queue","about":"f.pc.accepted.quest.bring_back_the_wardens_rain_secured_ledger","stance":"knows","source":"witnessed","turn":9,"minute":557} · knowledge.gained {"who":"npc.brann","about":"f.pc.accepted.quest.bring_back_the_wardens_rain_secured_ledger","stance":"knows","source":"witnessed","turn":9,"minute":557} · knowledge.gained {"who":"npc.balding_adventurer","about":"f.pc.accepted.quest.bring_back_the_wardens_rain_secured_ledger","stance":"knows","source":"witnessed","turn":9,"minute":557} · knowledge.gained {"who":"npc.quick_companion","about":"f.pc.accepted.quest.bring_back_the_wardens_rain_secured_ledger","stance":"knows","source":"witnessed","turn":9,"minute":557} · time +5 (narration) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":562,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the ledger notice for the Warden's R…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:17 → d0 09:22; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","pickpocket[npc.pickpocket_fishoil]","farmwife[npc.farmwife_queue]","Brann[npc.brann]","Balding adventurer[npc.balding_adventurer]","Quick companion[npc.quick_companion]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I take the contract slip and head out of the Guild, walking north toward the cleft through the rain.
*intent:* Travel to the streamside shelter hut for the ledger contract

**Plan:** [[{"seq":1,"type":"go","to":null,"relation":"exit","quote":"head out of the Guild"},{"seq":2,"type":"go","to":"loc.glassmere.umland.streamside_shelter_hut_at_the_cleft","relation":null,"quote":"walking north toward the cleft through the rain"}]]
**Engine lines to narrator:** 1. GOES — out into Glassmere: show where he actually gets – out of where he is, into Glassmere or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to streamside shelter hut at the cleft: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The north gate gave onto the sheep country, and the rain found him before he was clear of the walls.

It came fine and constant off the hills, beading on the iron studs of his armor and running off the ledger of his sleeve, and the road out of Glassmere — packed clay, cart-ruts filling with water — held a little traffic all the same. Two carts of slate went the other way. A shepherd drove a knot of wet sheep through a gate with his hood up and didn't look at him twice. Someone had told him the way with a jerked thumb: north, always north, up where the stream runs out of the rock.

The road thinned to a track, the track to a sheep-path, and the sheep-path to wet stone and tussock. Grass grew in the seams between the rocks, drowned flat. The stream kept company with the path, low and brown with runoff, and the sound of it filled the cleft before the cleft came into view — a fold in the hills where the water came out from under a shelf of grey rock, and the valley narrowed to nothing.

The hut stood on the stream's near bank, a dry-stone shelter with a sod roof, small as a byre. The branch was exactly where the clerk had said it would be: one of the roof's main poles snapped and let through, the sod fallen in a wet dark heap across half the floor. Whatever rain had come in the night had found the inside of the hut before it found the door.

The door — a slab of planks with a wooden latch — stood shut. Rain drummed on the fallen sod inside, soft and steady, the way it drums on a roof that is doing its work, except here it was drumming on the floor.

Beyond the hut the path went on up the cleft, narrower and steeper, toward whatever the academy held above. The stream talked the whole time.

The ledger was not in sight from the door, and the hut waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.bring_back_the_wardens_rain_secured_ledger","objective":"REACH streamside shelter hut at the cleft","status":"done"}
**World events:** entity.updated {"id":"npc.clerk","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.pickpocket_fishoil","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.farmwife_queue","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.brann","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.balding_adventurer","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.quick_companion","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere · time +15 (travel) · moved → loc.glassmere.umland.streamside_shelter_hut_at_the_cleft · place.updated {"id":"loc.glassmere.umland.streamside_shelter_hut_at_the_cleft","set":{"known":"visited","visited":{"turn":10,"minute":577}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":637,"text":"streamside shelter hut at the cleft: {pc}: \"I take the contract slip and head out of the Guild, walking north toward the cleft through the rain.\"","who":["p… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6266,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.streamside_shelter_hut_at_the_cleft","atName":"streamside shelter hut at the cleft","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.streamside_shelter_hut_at_the_cleft (streamside shelter hut at the cleft < Glassmere countryside); d0 09:22 → d0 10:37; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I lift the latch and go inside the hut to search for the warden's ledger.
*intent:* Search the hut for the ledger contract item

**Plan:** [[{"seq":1,"type":"go","to":{"new":"inside the shelter hut"},"relation":"enter","quote":"I lift the latch and go inside the hut"},{"seq":2,"type":"activity","kind":"search","what":"for the warden's tally ledger","minutes":null,"until":null,"needs":1,"quote":"to search for the warden's ledger"}]]
**Engine lines to narrator:** 1. GOES — to find inside the shelter hut, here in streamside shelter hut at the cleft: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES for the warden's tally ledger for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 10) → SUCCESS — he finds warden's tally ledger (obj.q.bring_back_the_wardens_rain_secured_ledger.a2), the thing of the contract "Bring Back the Warden's Rain-Secured Ledger": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).

**Narrator:** The latch gave, and the rain came in with him, loud under the broken roof.

Inside was smaller than the door had promised, and darker — one dark corner where the fallen sod lay heaped over half the floor, a plank bench against the far wall, a cold fire-ring with two scorched stones, and the steady drum of water on the wet earth where the roof no longer was. The air smelled of sheep and wet thatch and old smoke. Something had been living in the dry corner near the bench: droppings like pepper under its edge, and a nest of pulled wool packed into the junction of bench and wall.

He looked where rain and a bird's ambitions would leave a tally book.

On the bench, at first glance, nothing. Under the bench, nothing but wool and pepper. The heaped sod had its underside baked in a thin glaze of mud; he worked around its edge without disturbing more than he had to, and got nothing for it. The cold fire-ring held a bit of cracked pot and ash gone grey. The dark corner by the door was a foot of nothing.

Then the nest. The wool in the wall-junction had a shape to it — not only wool, a lining of shredded paper, and beneath the paper lining, when he drew it out whole, a flat satchel of oiled leather the size of a big prayer book, its flap closed down over a stratum of academy wax, unbroken. Rain-sealed the way the clerk had meant it: waxed leather over wax over parchment. The bird — or something its size — had thought the corner warm and built on top of the flap, which was likely the only reason the seal had held. The leather was dry. The book inside it, as far as the seal promised, would be too.

The satchel lay where the nest had been, in his hand's reach, wax unbroken, and the rain went on drumming on the floor of the hut.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.bring_back_the_wardens_rain_secured_ledger.a2","name":"warden's tally ledger","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"a fat oilcloth-bound ledger of warden tallies, corner-sta… · check.recorded {"what":"for the warden's tally ledger","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":10,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.streamside_shelter_hut_a…
**World events:** time +10 (activity) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":647,"text":"streamside shelter hut at the cleft: {pc}: \"I lift the latch and go inside the hut to search for the warden's ledger.\"","who":["pc"],"about":[],"witnesses":… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1763,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.streamside_shelter_hut_at_the_cleft","atName":"streamside shelter hut at the cleft","focus":null,"missed":[]}
**State:** loc.glassmere.umland.streamside_shelter_hut_at_the_cleft (streamside shelter hut at the cleft < Glassmere countryside) → loc.glassmere.umland.streamside_shelter_hut_at_the_cleft (streamside shelter hut at the cleft < Glassmere countryside); d0 10:37 → d0 10:47; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I take the warden's tally ledger.
*intent:* Recover the ledger for the contract

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.bring_back_the_wardens_rain_secured_ledger.a2","qty":1,"quote":"I take the warden's tally ledger."}]]
**Engine lines to narrator:** 1. TAKES — warden's tally ledger along.

**Narrator:** The satchel came up out of the nest whole, and the wool clung to it until he wiped it clean against the bench. Wax seals all unbroken, the academy's stamps sitting crisp in the grey light off the door. Whatever the warden had tallied up there, the rain had not read it first.

The roof let go another runnel while he stood there — a sheet of water slid off the fallen sod and splashed into the fire-ring, hissing briefly on the old ash — and then the hut was only a wet, cold, empty shelter with a bird's nest robbed of its hiding place.

Outside, the rain held its same fine, endless note on the stream and the stones. The path back down the cleft lay as he'd left it, the water in the ruts running the other way now, downhill toward Glassmere. The ledger rode against his palm, dry and light and none of his business until the counter saw it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.bring_back_the_wardens_rain_secured_ledger.a2","to":{"entity":"pc"}}
**World events:** memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":647,"text":"streamside shelter hut at the cleft: {pc}: \"I take the warden's tally ledger.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"realm.c… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1136,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.streamside_shelter_hut_at_the_cleft","atName":"streamside shelter hut at the cleft","focus":null,"missed":[]}
**State:** loc.glassmere.umland.streamside_shelter_hut_at_the_cleft (streamside shelter hut at the cleft < Glassmere countryside) → loc.glassmere.umland.streamside_shelter_hut_at_the_cleft (streamside shelter hut at the cleft < Glassmere countryside); d0 10:47 → d0 10:47; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I tuck the ledger satchel into my pack and head back down the track to Glassmere, straight to the Adventurers' Guild to turn in the contract.
*intent:* Turn in the ledger contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I tuck the ledger satchel into my pack and head back down the track to Glassmere, straight to the Adventurers' Guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.bring_back_the_wardens_rain_secured_ledger","partial":null,"needs":1,"quote":"to turn in the contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Bring Back the Warden's Rain-Secured Ledger": the world has established the contract outcome; the Guild accepts the turn-in and pays 50 gold. Wallet 80 gold. He hands over warden's tally ledger; the Guild takes it for its client.

**Narrator:** The cleft let him out with the stream, and the rain thinned as the hills fell away — a drifting grey that stopped being rain and became the smell of wet wool and woodsmoke on the outskirts of Glassmere. By the time the wall's shadow crossed the track, the sun was working at the cloud from behind, and the gate traffic had thickened: carters swearing at a stuck wheel, a dog racing children around the sheep pens.

The Guild hall was warm after the road, lamplight and the oil-and-paper smell of the front desk. The same grey-haired clerk was there, ink up both forearms, sorting slips into a wire tray. She saw the satchel before he had it out of his pack.

"Back already." She put down her tray. "Bird got to it, I hope?"

The satchel went over the counter, wax unbroken. She turned it in her hands, checked the stamps against a ledger of her own, weighed it — a small habit, as if the book might be light with something wrong — and then broke the wax herself with a letter knife and looked inside. Rain-dry parchment, columns of tallies, a warden's crabbed hand.

"That's the lot." She stamped a slip, wrote on it, and counted the reward out onto the counter in bright coins: fifty gold, weighed and whole. "Rain-seal's intact, academy'll be pleased. Anything else you want while you're standing there, or just your money?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.q.bring_back_the_wardens_rain_secured_ledger.a2","by":"guild","qty":1} · coin pc 50 · transaction.completed {"to":"pc","from":"guild","gold":50,"for":"Bring Back the Warden's Rain-Secured Ledger","quest":"quest.bring_back_the_wardens_rain_secured_ledger","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":115,"amount":115,"reason":"Quest XP: Bring Back the Warden's Rain-Secured Ledger","quest":"quest.bring_back_the_wardens_rain_secured_ledger"} · level.up {"id":"pc","level":2,"xp_after":15,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.bring_back_the_wardens_rain_secured_ledger","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2,"result":"full","tier":"full","perf":["recover:obj.q.bring_back_the_wardens_rain_secured_…
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.bring_back_the_wardens_rain_secured_ledger","s":"pc","p":"completed_contract","o":"Bring Back the Warden's Rain-Secured Ledger","since":{"turn":13,"minute":707},"until":null,"visibilit… · scene.entered {"id":"npc.clerk","band":null} · fact.asserted {"fact":{"id":"f.t13.m26.d4_2.1","s":"npc.clerk","p":"manner","o":"weighs each handed-in parcel in her hands, wary of anything wrong","since":{"turn":13,"minute":707},"until":null,"visibility":"public","importance":0.5,"… · scene.awareness {"id":"npc.clerk","level":"aware"} · knowledge.gained {"who":"npc.clerk","about":"f.pc.completed.quest.bring_back_the_wardens_rain_secured_ledger","stance":"knows","source":"witnessed","turn":13,"minute":707} · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":707,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I tuck the ledger satchel into my pack and head back down the track to Glassmere, straight to the Adventurers' Gui… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3815,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.streamside_shelter_hut_at_the_cleft (streamside shelter hut at the cleft < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:47 → d0 11:47; gold 30 hp 85 xp 0 lvl 1 → gold 80 hp 85 xp 15 lvl 2; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** "A warm meal later, maybe. Anything new on the board for a fresh F-rank? I'll take a look at the notices again.
*intent:* Ask about more novice contracts after the payout

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"Anything new on the board for a fresh F-rank? I'll take a look at the notices again."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull 4 Feral Dogs on the Verge Flocks** (4) · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Glassmere shepherds' commons · reward: 70 gold · Kill 4 feral dogs at the sheep pastures an…

**Narrator:** "Mare's milk porridge at the Lens and Ladle, if you want warm," the clerk said, counting her tray back into order. "Nothing warm here but the stove."

The board took him a few steps along the hall. Four notices hung where four had hung that morning, the fifth spot holding only a nail and the pale square where the ledger's paper had been. The clerk, reading over the room with a professional eye, called after him without looking up: "Same board as when you left, if you're wondering. Rain keeps half the town indoors and nobody's ridden out to post anything new."

He read them anyway. Dogs on the verge flocks, seventy gold for four — a shepherd's complaint, the sort of thing that meant chasing yowling shadows through gorse. A boar sow at Thornfall Coppice, wooded upland south of the city, a hundred and fifty for one animal, with the woodcutters' camp named as client and a line about reported size that read like respect. Glimmerdeep Grotto, level one, sixty gold, the academy's cleft wardens asking for a clear-out — crystal caverns, a morning north, where the stream ran out of the rock. And a serpent at Reedwash Ford, a half-day east, thirty gold, ferry operators wanting their crossing back.

The old boar notice had the heaviest sum and the grimmest small print; the serpent the lightest purse and the shortest walk's worth of travel in it. A couple of the bench-men by the stove glanced up when the hall door let in a gust, saw only him reading, and went back to their dice.

The notices stayed on the board, waiting on his choice, and behind him the clerk went back to her ink.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_4_feral_dogs_on_the_verge_flocks","quest.cull_the_boar_sow_of_thornfall_coppice","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_serpent_at_reedw…
**World events:** place+ loc.glassmere.the_lens_and_ladle (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_lens_and_ladle","set":{},"report":{"by":"npc.clerk","how":"told","where":"Mare's milk porridge at the Lens and Ladle, if you want warm","turn":14,"minute":707}} · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":707,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"A warm meal later, maybe. Anything new on the board for a fresh F-rank? I'll take a look at the notices again.\"… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5521,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:47 → d0 11:47; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I take the Feral Dogs cull notice off the board and bring it to the clerk to have it stamped active.
*intent:* Accept the Level-1 dog cull contract for 70 gold

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_4_feral_dogs_on_the_verge_flocks","quote":"I take the Feral Dogs cull notice off the board and bring it to the clerk to have it stamped active."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull 4 Feral Dogs on the Verge Flocks" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 feral dogs killed at the sheep pastures and the public verge outside Glassmere.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The paper came off its nail with a small tug of pins, and she smoothed it flat on the counter, stamped it, and wrote his name into her ledger in the same quick hand she'd used all morning.

"Cull four, verge flocks," she read back, more to the record than to him, then slid the slip across. "Seal shows ready when the work's done — bring it back here, nobody else pays it. They've been at the ewes' wintering pasture, so start looking where the ground's torn up and the wool's snagged on the thorns." She glanced at the ink smudges on her own forearm and grimaced faintly at them. "Rain'll be your friend and your enemy both. Prints show plain in the mud, but your nose'll be no use."

She was already reaching for her tray again, then paused, knife in hand. "Brann's the one posted it. Gate warden — you'll have met him this morning, I'd think." A dry look at him, one eyebrow up, suggesting she had heard something of that morning. "He counts them himself from the wall when the light's good. Seventy gold says four."

Behind him the stove ticked, and the dice-men's low argument went on unbroken. The slip was his, fresh-stamped, and the hall door stood between him and the wet verge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_4_feral_dogs_on_the_verge_flocks","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_4_feral_dogs_on_the_verge_flocks","name":"Guild contract slip: Cull 4 Feral Dogs on the Verge Flocks","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[]…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_4_feral_dogs_on_the_verge_flocks","s":"pc","p":"accepted_contract","o":"Cull 4 Feral Dogs on the Verge Flocks","since":{"turn":15,"minute":707},"until":null,"visibility":"public","… · knowledge.gained {"who":"npc.clerk","about":"f.pc.accepted.quest.cull_4_feral_dogs_on_the_verge_flocks","stance":"knows","source":"witnessed","turn":15,"minute":707} · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":707,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Feral Dogs cull notice off the board and bring it to the clerk to have it stamped active.\"","who":["pc… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3782,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:47 → d0 11:47; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I ask the clerk whether Brann or the shepherds have seen the dogs east, west, or south of the walls, then head out the gate toward the verge pastures, watching the mud for prints and snagged wool.
*intent:* Travel to the verge flocks and start hunting the feral dogs

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","quote":"then head out the gate toward the verge pastures, watching the mud for prints and snagged wool"}]]
**Engine lines to narrator:** 1. GOES — to the sheep pastures and the public verge outside Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "East and south, mostly," the clerk said, wetting her pen. "Brann counts them first light off the south wall — that's where the wintering pasture runs. West is the river meadows; they don't much like wet ground, he says." She gave the slip a last tap to dry the stamp. "But dogs that raid a flock twice come back a third time. Start where the wool is."

The gate let him out south, past Brann's empty watch-nook in the wall — a stool, a horn, a tally-slate chalked with marks — and the city fell away behind him into long wet grass and drystone walls. Rain had moved off eastward; the sun came through in patches and steamed the verge. A cart passed him going the other way, loaded with hurdle fencing, the carter giving him a nod and nothing more.

The ewes' wintering pasture announced itself before he reached it: a smell of dung and lanolin, and a hillside sector of trampled ground where a few hundred sheep had stood out the worst of the weather. The shepherd — a lean man in a patched cloak, walking the field's edge with a stick — saw him coming and pointed his stick without being asked.

"There." He indicated a corner where the wall met a hawthorn hedge, some two hundred paces off across the wet grass. Grey smears of wool hung snagged on the thorns, and the ground below the hedge looked dug and rutted, darker than the grass around it. "Third night running, that corner. Lost two ewes, one still bleeding when we found her." He looked Alaric over, cloak, armor, sword-hilt. "Guild, are you? Good. They're not shy, whichever way you come at it."

The sheep drifted slowly away from the torn corner, grazing hard against the far wall, and the mud between showed a broad confusion of prints — dog-shaped, all sizes, pressed deep where something had wheeled and turned.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere · place.updated {"id":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","set":{"known":"visited","visited":{"turn":16,"minute":707}}} · time +60 (travel) · REJECTED place:schema  · entity+ npc.refshepherd shepherd lean man in a patched cloak, walking the … · scene.entered {"id":"npc.refshepherd","band":null} · fact.asserted {"fact":{"id":"f.npc_refshepherd.occupation.18e4cd83.t16","s":"npc.refshepherd","p":"occupation","o":"shepherd","since":{"turn":16,"minute":767},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · fact.asserted {"fact":{"id":"f.t16.m32.d5_2.1","s":"npc.refshepherd","p":"reports","o":"two ewes lost at the wall-hawthorn corner, one still bleeding when found","since":{"turn":16,"minute":767},"until":null,"visibility":"public","imp… · thread.set {"thread":{"id":"thread.t16.1","text":"At the corner where the wall meets the hawthorn hedge, some two hundred paces across the wet grass: wool snagged on thorns, dug and rutted dark ground, and a broad confusion of deep… · knowledge.gained {"who":"npc.refshepherd","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":767} · memory.recorded {"memory":{"id":"m.t16.seen.npc.refshepherd","turn":16,"minute":767,"text":"first saw {pc} at the sheep pastures and the public verge outside Glassmere","who":["npc.refshepherd","pc"],"witnesses":["npc.refshephe…
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","atName":"the sheep pastures and the public verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere (the sheep pastures and the public verge outside Glassmere < Glassmere countryside); d0 11:47 → d0 12:47; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["shepherd[npc.refshepherd]"]
**Player's next observation:** An ENGINE RESULT line was unreadable (WORLD TAKEOVER INCOMPLETE), but the turn's narration and quest status stand.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I thank the shepherd and move to the torn corner by the hawthorn hedge to examine the dog prints and diggings.
*intent:* Track the dogs from the sign

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"mark":"thread.t16.1"},"quote":"move to the torn corner by the hawthorn hedge"},{"seq":2,"type":"activity","kind":"search","what":"the dog prints and diggings at the torn corner","minutes":null,"until":null,"quote":"to examine the dog prints and diggings"}],[{"seq":1,"type":"go","to":{"scene":"the torn corner by the hawthorn hedge"},"relation":"reach","mark":"thread.t16.1","after":null,"guide":null,"alone":null,"quote":"move to the torn corner by the hawthorn hedge"},{"seq":2,"type":"activity","kind":"search","what":"the dog prints and diggings","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"to examine the dog prints and diggings"}]]
**Engine lines to narrator:** 1. MOVES — to the torn corner by the hawthorn hedge, within the sheep pastures and the public verge outside Glassmere: he stays at the sheep pastures and the public verge outside Glassmere; no other place is reached by this step. / 2. SEARCHES the dog prints and diggings for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 17) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The mud told the story better than any hunter's mark.

Four distinct trails crossed the torn corner, and Alaric crouched over them a long minute. Three were lean tracks, narrow-heeled, the prints of animals moving fast and snatching — they came in over the field's low rim from the south scrub, wheeled at the wall, and left the same way. The fourth was different: broader, heavier, the toes splayed wide where a big animal put its weight down. That one walked. It went straight to the bleeding place under the hedge, stood a while — a single deep print where it had planted itself — and then led away south at a deliberate pace, unbothered, the others following it out.

Where the hedge met the wall, the diggings were a shallow scrape turned up under the roots, wool and small bones worked into the mud, old dung among it. A bed, or near enough to one. Not a place they'd slept that morning; the rain had half-softened the edges. Three nights old at the center, fresher at the rim.

The trail out of the corner ran south through the long grass toward a low ridge of grey rock a few hundred paces off — scrub and gorse crowding up against a tumble of stones where the pasture ended, and beyond it the open verge sloping down toward a shallow dry gully. A gap under one of the flat slabs showed dark, and the heavy trail went straight to it. The grass along the line bore others' passages too: here a ewe dragged, there a wider churn of many feet. It was a road the dogs had beaten in for themselves.

The shepherd's voice carried across the field, not loud. "Big one's the old lad — comes and goes as he pleases, that'un. Rest follow him." A stick raised, pointing at the rocks, though from that distance he could only be guessing at what Alaric had already read in the mud. "You going in after 'em, or waiting for dark like they wait for us?"

The gully lay quiet. From the dark under the slab, at this distance, nothing moved — and nothing could be seen of what the dark held.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dog prints and diggings","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":17,"success":true,"claimed":true,"by":"engine","seq":2,"quarry":{"population":"loc.glassmere.umland.the_sheep_pastures_and… · search.quarry {"seq":2,"turn":17,"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","result":{"kind":"trail","ref":"thread.t17.1"}}
**World events:** fact.asserted {"fact":{"id":"f.t17.m34.d2.1","s":"feral dogs of the verge","p":"trail","o":"four distinct trails at the torn corner: three lean fast dogs, one broad heavy old leader","since":{"turn":17,"minute":767},"until":null,"visi… · fact.asserted {"fact":{"id":"f.t17.m34.d3_2.1","s":"npc.refshepherd","p":"agenda","o":"points Alaric to the dogs' den among the grey rocks","since":{"turn":17,"minute":767},"until":null,"visibility":"public","importance":0.5,"hard":fa… · place+ loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (site, parent loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere) · place.updated {"id":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","set":{},"report":{"by":null,"how":"seen","where":"a few hundred paces south acro… · time +10 (activity) · thread.set {"thread":{"id":"thread.t17.1","kind":"sign","status":"open","at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","quarry":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_ou… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":777,"text":"the sheep pastures and the public verge outside Glassmere: {pc}: \"I thank the shepherd and move to the torn corner by the hawthorn hedge to examine the dog p… · pulse.outcome {"v":2,"turn":17,"rolled":false,"open":fa…
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","atName":"the sheep pastures and the public verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere (the sheep pastures and the public verge outside Glassmere < Glassmere countryside) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere (the sheep pastures and the public verge outside Glassmere < Glassmere countryside); d0 12:47 → d0 12:57; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["shepherd[npc.refshepherd]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I follow the heavy trail toward the rocky ridge and approach the gap under the flat slab with my sword drawn, ready for whatever is inside.
*intent:* Track and engage the feral dogs at their den

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"I follow the heavy trail toward the rocky ridge and approach the gap under the flat slab"}]]
**Engine lines to narrator:** 1. GOES — to dogs' den under the flat slab at the grey rock ridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The beaten trail ran south through the grass, and it was easy going — the old leader walked his road plainly, and the scrub closed round the grey rocks before the walk felt long. A curlew lifted off the gully somewhere and went away crying; otherwise the verge kept its wet noon quiet.

The slab was bigger up close, a flattop of stone twice a man's length, one end bedded deep and the other propped on fallen blocks so that a gap ran underneath, dark and low. Wool hung in the gorse on both sides of the approach — not only from the wintering flock, either; some of it looked older, greyer, worked into nests of thorn. The trampled ground under the front lip of the slab was swept smooth and stank of dog: musk, old meat, dung. Bones lay there, cracked lengthwise. A sheep's jaw with the wool still on it sat a hand's reach from the dark, and the dark breathed — a faint, wet, warm smell coming out of it.

The gap was barely a forearm high. Deep inside, something scraped once against stone and went still, and from farther under, two other bodies shifting — the soft sound of paws in dry grit, a low clink of metal, a slow animal breathing heavier than the first.

The heavy trail went straight in and did not come out. Beside the entrance, half sunk in the trampled mud, a crude lead and iron collar studded with a broken spike hung on a root — dog-sized, worn, the kind a working animal might once have been given and long since shed.

Above the slab the rocks climbed to a vantage where the whole gully could be watched, and from there the sun came full onto the gap, throwing Alaric's shadow clean across the entrance. The breathing under the slab changed — it stopped, waited through a long moment, and started again, faster.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t36.crude_lead_and_iron_collar","name":"crude lead and iron collar","kind":"item","stack":false,"qty":1,"unit":"collar","use":"tool","holder":{"loc":"loc.glassmere.umland.the_sheep_pastures_and_the_p…
**World events:** entity.updated {"id":"npc.refshepherd","set":{"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere"}} · moved → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge · place.updated {"id":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","set":{"known":"visited","visited":{"turn":18,"minute":777}}} · time +15 (travel) · entity+ mon.crdogsden_1 unseen under the slab: one scraping near cr.dogs.d… · scene.entered {"id":"mon.crdogsden_1","band":null} · entity+ mon.crdogsden_2 unseen under the slab: one scraping near cr.dogs.d… · scene.entered {"id":"mon.crdogsden_2","band":null} · entity+ mon.crdogsden_3 unseen under the slab: one scraping near cr.dogs.d… · scene.entered {"id":"mon.crdogsden_3","band":null} · entity.updated {"id":"mon.crdogsden_1","set":{"habitat":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.crdogsden_2","set":{"habitat":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.crdogsden_3","set":{"habitat":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.crdogsden_1","set":{"group":"cr.dogs.den"}} · entity.updated {"id":"mon.crdogsden…
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere (the sheep pastures and the public verge outside Glassmere < Glassmere countryside) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 12:57 → d0 13:12; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I take the worn collar, then back off to the high rocks above the slab and wait for the dogs to show themselves at the entrance — better ground than fighting into their hole.
*intent:* Take the collar and reposition to the vantage above the den to draw the dogs out

**Plan:** [[{"seq":1,"type":"take","object":"obj.t36.crude_lead_and_iron_collar","qty":1,"quote":"I take the worn collar"},{"seq":2,"type":"go","to":{"scene":"the high rocks above the slab"},"quote":"back off to the high rocks above the slab"},{"seq":3,"type":"activity","kind":"wait","what":"for the dogs to show themselves at the entrance","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"wait for the dogs to show themselves at the entrance"}]]
**Engine lines to narrator:** 1. TAKES — crude lead and iron collar (1 collar) along. / 2. MOVES — to the high rocks above the slab, within dogs' den under the flat slab at the grey rock ridge: he stays at dogs' den under the flat slab at the grey rock ridge; no other place is reached by this step. / 3. WAITS for the dogs to show themselves at the entrance for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The collar came free of the root with a suck of mud, light and cold in his hand — iron gone brown, lead battered smooth where some dog had worried it for years against stone.

The climb above the slab was short work. Gorse and loose scree gave handholds enough, and the top of the rock ridge put him a spear-cast above the entrance with the whole gully spread out below — the beaten trail running back north toward the pastures, the wet grass silvering where the wind crossed it. He settled where a grey boulder broke his outline, sword across his knees, and gave the noon to waiting.

The sun moved a hand's width. A harrier floated down the gully once, tilted over the rocks, and passed on. The breathing under the slab steadied into ordinary animal sleep.

They began to stir when the light had slanted well past noon. First a scratching, then a thin whine, answered from deeper. A lean dog backed out of the gap into the sun — a bitch, it looked, wolf-bodied, ribs showing through a coat the color of wet slate, one ear torn to a stub. She stood in the trampled mud with her nose working, head swinging in slow arcs, tasting the air.

Her nose found him or something of him. She didn't bark. She went flat to the ground, tail low, and backed away a step, then another, keeping her eyes on the rocks.

The second came out fast behind her, another lean one, and it spoke at once — not a bark but a hard yattering cry, once, twice — head up, feet spread. The sound carried flat across the gully and died in the grass.

The dark under the slab grew quiet. Then the flat slab itself shifted faintly, grit running from under its lip, as something big inside leaned its weight against stone, and from the entrance a low rolling growl began, steady as a mill-wheel, from an animal that had not shown itself yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t36.crude_lead_and_iron_collar","to":{"entity":"pc"}}
**World events:** scene.position {"id":"mon.crdogsden_1","band":"LONG","cover":"none"} · scene.position {"id":"mon.crdogsden_2","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.crdogsden_1","level":"aware"} · fact.asserted {"fact":{"id":"f.t19.m38.d5_4.1","s":"mon.crdogsden_1","p":"desc","o":"lean wolf-bodied bitch, wet-slate coat, ribs showing, one ear torn to a stub","since":{"turn":19,"minute":792},"until":null,"visibility":"public","im… · fact.asserted {"fact":{"id":"f.t19.m38.d6_5.1","s":"mon.crdogsden_1","p":"behavior","o":"wary: flattened, tail low, backing away while keeping eyes on the rocks","since":{"turn":19,"minute":792},"until":null,"visibility":"public","imp… · fact.asserted {"fact":{"id":"f.t19.m38.d7_6.1","s":"mon.crdogsden_2","p":"behavior","o":"gave hard alarm yattering cries at once, head up, feet spread","since":{"turn":19,"minute":792},"until":null,"visibility":"public","importance":0… · fact.asserted {"fact":{"id":"f.t19.m38.d8_7.1","s":"mon.crdogsden_3","p":"desc","o":"something big inside the den under the slab, unseen, low steady rolling growl","since":{"turn":19,"minute":792},"until":null,"visibility":"public","i… · time +75 (activity) · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":867,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I take the worn collar, then back off to the high rocks above the slab and wait for the dogs to … · pulse.outcome {"v":2,"turn":19,"rolled":false,"open":false,"kind":null,"narrated":nul…
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 13:12 → d0 14:27; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I hold my position behind the boulder and keep watching the two dogs — no rush downhill while the big one stays in its hole.
*intent:* Wait on the vantage until the old leader shows itself

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He stayed where the boulder broke his shape, and the two lean dogs stayed where they were.

The stub-eared bitch settled on her haunches in the mud at a javelin's throw from the slab, still watching the rocks, still flat — no retreat, no advance. The second paced a slow half-circle, stopped, gave its hard yattering cry once more at the ridge, quieter this time, a question rather than an alarm. Neither looked to the gully or the trail. Everything they had to say, they said to the hill.

From under the slab the rolling growl ran on, unbroken, like water under a weir. Grit ticked down through the gap as the big one shifted its weight against the stone again — patiently, the way an animal leans when it has leaned before. Something metal clinked deep in the dark, the small sound of a chain part moving against stone, and the deeper breathing changed its rhythm, slower, deliberate, the breath of an old chest working.

The wind sat steady out of the west, carrying his scent down the gully and away north. That was luck, and it held.

A quarter hour passed, then more of one. The bitch whined once — a thin, cut-off sound — and her torn ear twitched. The pacing dog stopped its circle and lay down where it stood, chin on paws, eyes still up. It was a siege they knew the shape of: something on the rocks that would not come down and would not go away, and an old one below deciding what to spend on it.

The growl thinned at last to nothing. The silence that replaced it was worse — the sound of an animal listening hard.

Then, under the slab, the heavy pawsteps started, slow and unhurried, coming up from the deep dark toward the entrance. The two lean dogs came off the ground at once and stood waiting, tails low, and the gap under the slab grew black with a body filling it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED time:time_authority  · scene.position {"id":"mon.crdogsden_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crdogsden_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crdogsden_3","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.crdogsden_1","level":"aware"} · scene.awareness {"id":"mon.crdogsden_2","level":"aware"} · scene.awareness {"id":"mon.crdogsden_3","level":"aware"} · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":867,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I hold my position behind the boulder and keep watching the two dogs — no rush downhill while th… · pulse.outcome {"v":2,"turn":20,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4921,"repaired":false,"deltas":7,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** I ready my sword and strike at the big dog the moment it clears the gap — attacking downhill while it is still half in the entrance.
*intent:* Engage the lead dog as it emerges, using high ground

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The big one came up out of the dark the way an old bear leaves its den — no rush in it at all.

First the head: broad, grey-muzzled, heavy through the jaw, wearing the whole gap like a collar of its own. Then the shoulders, thick as a yearling calf's, forcing through the low opening with a scrape of hide on stone, one forepaw set down in the trampled mud outside and planted there. It was scarred everywhere the eye fell — a notch out of its upper lip, a bare patch on its flank where no coat would grow again. Its head came up and found him on the rocks at once, and the eyes that looked at Alaric were flat, pale, patient. Old enough to have looked at armed men from these rocks before.

The two lean dogs split from its path without a signal, working wide to either side, low to the ground, and the gap under the slab stayed dark behind the leader's shoulders — a fourth body still in there, a faint scrape and shift of it against stone.

Alaric set his feet on the scree, sword up, weight down the slope.

The leader watched his blade settle. It did not charge and it did not turn back into the hole. It drew its second forepaw out of the gap instead — the whole animal at last clear of the slab, standing its ground below him, hackles up its spine, and the rolling growl came back out of that scarred chest, low and level, like something started up that would run a long time.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.moncrdogsden_4 a fourth feral dog still inside the den  mon.crdog… · entity.updated {"id":"mon.moncrdogsden_4","set":{"habitat":null,"life_stage":"adult"}} · scene.position {"id":"mon.crdogsden_1","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":867,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I ready my sword and strike at the big dog the moment it clears the gap — attacking downhill whi… · pulse.outcome {"v":2,"turn":21,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12053,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I strike first — a cut at the leader's head and shoulder as it stands below me, then step back upslope to keep the two lean dogs from getting behind me.
*intent:* Engage the old leader from the slope

**Plan (repaired):** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.crdogsden_1","quote":"I strike first — a cut at the leader's head and shoulder as it stands below me"},{"seq":2,"type":"move","dir":"away","target":null,"sprint":false,"quote":"then step back upslope to keep the two lean dogs from getting behind me"}],[{"seq":1,"type":"use_skill","skill":null,"target":"mon.crdogsden_1","quote":"I strike first — a cut at the leader's head and shoulder as it stands below me"},{"seq":2,"type":"move","dir":"away","target":null,"sprint":null,"quote":"then step back upslope to keep the two lean dogs from getting behind me"}]]
**Engine lines to narrator:** 

**Narrator:** The sword came up, and the slope told him the truth before his arm could spend it.

The leader stood below him, all right — but below was the word. The scree ran down steep and loose from the boulder's foot, and the old dog had planted itself well beyond a blade's reach, half again as far as the length of his own arm plus steel. A cut from here would bite empty air and nothing else, and every yard he gave up going down was a yard the two lean ones would be happy to have at his back.

So the blow stayed sheathed in his grip, sword up, edge angled down the slope, and the two of them looked at each other across the distance that saved the dog's head and made a fool of the reach.

The big one seemed to understand what had been offered and not taken. Its pale eyes stayed on him; the growl rolled on out of that scarred chest without a break in it. The stub-eared bitch had worked around to his left by a few paces, low in the grass, and the second lean dog held wide on the right, and from the dark under the slab came that faint scrape again — the fourth still in there, shifting closer to the entrance.

Wind out of the west, his scent carrying away north. Loose scree under his boots, gravity lending itself to whoever came up the hill. The old leader shifted its weight onto both forepaws at last — not advancing, not turning back. Gathering. The growl climbed a note.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crdogsden_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crdogsden_2","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crdogsden_3","band":"MEDIUM","cover":"none"} · REJECTED intent:attack_commitment  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4149,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["the unseen under the slab: one scraping near has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** Fourth dog confirmed still under the slab; leader is old, scarred and patient — pack may try to outmaneuver rather than rush.

## Turn 23 (chat 45/46, reply: narrator)
**Player:** I pull back over the boulder to break line of sight, then circle wide to put the slope behind me before closing — if the pack splits around me on this scree, I'll be cut off from retreat.
*intent:* Reposition off the exposed scree before engaging the pack, since a straight downhill charge leaves the two lean dogs flanking me.

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I pull back over the boulder to break line of sight"},{"seq":2,"type":"move","dir":"closer","target":null,"sprint":null,"quote":"circle wide to put the slope behind me before closing"}]]
**Engine lines to narrator:** 1. MOVES — one step back from Feral Dogs A (SHORT → MEDIUM), Feral Dogs B (SHORT → MEDIUM), Feral Dogs C (MEDIUM → LONG): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He gave the slope its due: one measured step back, boots finding stone instead of scree, and then he turned and went up over the boulder's shoulder rather than round it — breaking the line of sight while the big one gathered itself below.

The growl cut off. Behind him he heard the answer he'd expected: claws rattling over loose rock, the two lean ones trying the slope, then the scrabble of a pause as his shape vanished. No pursuit yet. The pack knew this ground too well to sprint up scree at a man they couldn't see.

He circled wide. Twenty paces to the right, over a spine of grey rock that ran like a wall along the hillside, down its far side where the grass grew long and the footing held, and then back left along the spine's base — the whole ridge at his back now instead of a boulder, and the den slab ahead of him with the slope behind the dogs instead of at theirs. Whatever they did around him now, they'd have to do it uphill.

From this side the picture was plain. The old leader stood at the foot of the scree where it had left him, head turned, tracking — the pale eyes finding him again within a few heartbeats of his reappearing. The stub-eared bitch had given up the wide flank and fallen back to the leader's left hind, close, her lean ribs working with fast breath. The second lean one came off the slope and joined her, and both stood watching him across the middle distance, no longer around him.

Under the slab, the fourth scraped again at the entrance — nearer now, the stone ticking with grit — and out of the deep dark behind it came the small metal clink a second time.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crdogsden_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crdogsden_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crdogsden_3","band":"LONG","cover":"none"} · scene.position {"id":"mon.crdogsden_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crdogsden_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crdogsden_3","band":"LONG","cover":"none"} · fact.asserted {"fact":{"id":"f.t23.m46.d4_4.1","s":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.d","p":"metal_clink","o":"a small metal clink sounds again from the deep dark under the den slab","sinc… · memory.recorded {"memory":{"id":"m.t23.m46.ep","turn":23,"minute":867,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I pull back over the boulder to break line of sight, then circle wide to put the slope behind me… · pulse.outcome {"v":2,"turn":23,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6875,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** A fourth dog remains under the slab with a metal clink heard twice — possibly the lost stock's bell or collar.

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I use the ridge wall as my back and close on the leader from uphill, sword ready, angling so the two lean dogs have to come up the slope at me one at a time.
*intent:* Engage the pack with the slope in my favor

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":{"new":"the leader"},"sprint":null,"quote":"I use the ridge wall as my back and close on the leader from uphill, sword ready, angling so the two lean dogs have to come up the slope at me one at a time."}],[{"seq":1,"type":"move","dir":"closer","target":null,"sprint":null,"quote":"I use the ridge wall as my back and close on the leader from uphill, sword ready, angling so the two lean dogs have to come up the slope at me one at a time."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Feral Dogs A (MEDIUM → SHORT), Feral Dogs B (MEDIUM → SHORT), Feral Dogs C (LONG → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The grey spine carried him down along its base with the rock at his shoulder-blade, sword out and level, until the slab stood ahead and a little below — and he came off the stone onto the short turf above it, closing the last of the distance at a walk that wanted nothing but to be taken seriously.

The scraping under the slab stopped.

Silence held for three of his steps. Then the pale gap at the entrance answered him: a head slid into it, low and lean — the wet-slate bitch, the torn ear standing up on one side like a ragged flag. She set her feet in the mud of the threshold and did not come out. Her hackles rose a slow ridge from skull to tail, and she held his eyes while behind her, deeper in the dark, the old rolling growl started up again — that broad, unhurried chest working under the stone.

A second shape shifted back there, heavy and vague, and the small metal clink sounded once more against rock, close now, a body's length inside the gap.

She did not snarl and she did not give ground. The growl from beneath filled the space between them instead, and the far one — the third, the one still only a shifting weight in the dark — came on out of the deep a few feet, gravel ticking, until her breathing joined the chorus.

Above the slab the wind moved the long grass between them. The bitch's lips peeled back off her teeth.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crdogsden_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crdogsden_2","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crdogsden_3","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crdogsden_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crdogsden_2","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crdogsden_3","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.crdogsden_1","level":"aware"} · scene.awareness {"id":"mon.crdogsden_2","level":"aware"} · scene.awareness {"id":"mon.crdogsden_3","level":"aware"} · fact.asserted {"fact":{"id":"f.t24.m48.d7_7.1","s":"mon.crdogsden_1","p":"desc","o":"pale wet-slate bitch with a torn ear, hackles raised at the den threshold","since":{"turn":24,"minute":867},"until":null,"visibility":"public","impor… · memory.recorded {"memory":{"id":"m.t24.m48.ep","turn":24,"minute":867,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I use the ridge wall as my back and close on the leader from uphill, sword ready, angling so the… · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8564,"repaired":false,"deltas":7,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 85 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I close the last few paces on Feral Dogs A and strike at it with my sword.
*intent:* Engage the leader at close range with the ridge at my back

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crdogsden_1","sprint":false,"quote":"I close the last few paces on Feral Dogs A"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.crdogsden_1","quote":"strike at it with my sword"}],[{"seq":1,"type":"move","dir":"closer","target":"mon.crdogsden_1","sprint":null,"quote":"I close the last few paces on Feral Dogs A"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.crdogsden_1","quote":"strike at it with my sword"}]]
**Engine lines to narrator:** 

**Narrator:** The bitch came out of the gap before he finished the last stride.

Low, fast, off the threshold mud and up the turf, and the second lean one burst from the dark behind her so close they came almost abreast — both of them on him before his sword finished its arc. Teeth found his forearm through the sleeve, a wrenching pinch that spun off cloth and skin, and the third came sprinting across the open ground from the scree, four-legged, ears flat, closing the whole distance in one long rush.

His blade came down through it and met the torn-ear bitch at the shoulder as she came up at him — steel biting through the point of the shoulder, deep, the crack of it felt up his arm — and her whole side folded. She went down across his boots with a shriek like a gull, the torn ear whipping, hindquarters scrabbling to find their feet under her.

Then they were all on him. The second lean one had its jaws at his hip before he could bring the sword back across, worried the armor skirt, tore. The sprinter arrived without slowing and hit his other thigh, teeth closing on meat, its whole weight swinging off him as it twisted. Two small bodies using the slope's gift and giving nothing back — and under the slab the big old growl still rolled on, unhurried, the metal clink shifting in the dark while its pack bled and bit.

His forearm burned where the first bite had opened the sleeve, then his hip, then his thigh, three separate pulls of pain arriving in the order they'd been made. The bitch on the ground at his feet dragged herself around on her ruined shoulder, teeth already coming up toward his leg again, gone pale-eyed with the wound and still coming.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t25","phase":"ACTIVE","round":2,"order":["mon.crdogsden_1","mon.crdogsden_2","mon.crdogsden_3","pc"],"turn_index":3,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model"… · resource.changed {"id":"pc","resource":"hp","value":75} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** REJECTED creature.new:group_unclear  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6964,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["The engine holds Feral Dogs A, Feral Dogs B, Feral Dogs C here; the feral dogs of the last reply was not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 85 xp 15 lvl 2 → gold 80 hp 75 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** Big fourth dog still holds under the slab with the metal clink — likely the lost stock's bell/collar; contract wants kills, so leaving it pinned may be useful.

## Turn 26 (chat 51/52, reply: narrator)
**Player:** I finish the torn-ear bitch with a Basic Attack — a downward cut at Feral Dogs A while she's down.
*intent:* Kill the crippled leader first

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crdogsden_1","quote":"I finish the torn-ear bitch with a Basic Attack — a downward cut at Feral Dogs A while she's down."}]]
**Engine lines to narrator:** 

**Narrator:** The cut went down through her as she reared up from the ground — through the torn ear's skull-side, through the shoulder wound already opened, and the shriek cut off underneath it, mid-note. She sagged flat across the turf, flank heaving once, twice, then nothing but weight against his boot.

No pause to look at it. The second lean one hit him from the left, jaws snatching at the meat of his hip, a tearing pull that spun him half around. The sprinter came in on the right a heartbeat behind, teeth on his thigh, and the two of them wrenched and worried at him with the ugly economy of animals that had done this before — no snarling, just the wet click of jaws and the grind of their feet in the turf as they pulled.

Steel rang back up into guard. His forearm throbbed where the sleeve had gone, his hip and thigh burned where the bites had closed, and the two lean dogs circled a step apart off him, ribs working, eyes flat and fixed — the second one's lips still wet with him.

Under the slab the big growl rolled on, and the metal clinked once more against stone, close to the entrance now.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":71} · resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.crdogsden_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.crdogsden_1.status.t26","s":"mon.crdogsden_1","p":"status","o":"dead","since":{"turn":26,"minute":867},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encou… · knowledge.gained {"who":"pc","about":"f.mon.crdogsden_1.status.t26","stance":"knows","source":"witnessed","turn":26,"minute":867} · knowledge.gained {"who":"mon.crdogsden_2","about":"f.mon.crdogsden_1.status.t26","stance":"knows","source":"witnessed","turn":26,"minute":867} · knowledge.gained {"who":"mon.crdogsden_3","about":"f.mon.crdogsden_1.status.t26","stance":"knows","source":"witnessed","turn":26,"minute":867} · REJECTED position:world_rule  · REJECTED position:world_rule  · thread.set {"thread":{"id":"thread.t26.1","text":"Under the slab a big growl rolls on and metal clinks against stone, close to the den entrance now","kind":"sign","status":"open","since":{"turn":26,"minute":867},"updated":{"turn":2… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6732,"repaired":false,"deltas":6,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 75 xp 15 lvl 2 → gold 80 hp 71 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I take a Basic Attack at Feral Dogs B — a hard cut at its head as it circles in on my left hip.
*intent:* Kill the pack's second lean dog while it's engaged at close range

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crdogsden_2","quote":"I take a Basic Attack at Feral Dogs B — a hard cut at its head as it circles in on my left hip."}]]
**Engine lines to narrator:** 

**Narrator:** The cut caught the second lean one across the head as it came around his left — steel meeting skull with a flat crack that sent it spinning off his hip and down onto the turf, legs flailing, jaw working at nothing. It scrambled up again almost at once, shaking its head, one eye red where the blade had split the brow above it, blood sheeting down its muzzle. Standing on its feet still, but wrong, swaying, the snap of its jaws gone loose.

It bit him anyway as it fell against his leg — a blind, useless scrape through cloth — and the sprinter on his right took its chance at the same moment, teeth closing hard on his thigh where the first pull had already gone in, twisting before it let go.

Then both of them were off him, circling again. The bloodied one stood with its head low and its tongue out over its torn muzzle, breathing in shudders, weight rocking between forepaws. The sprinter circled wider, hunting his flank, ribs heaving.

Under the slab the big growl had stopped.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":67} · resource.changed {"id":"pc","resource":"sta","value":85}
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t26.1","text":"Under the slab the big growl has stopped","kind":"sign","status":"open","since":{"turn":26,"minute":867},"updated":{"turn":27,"minute":867},"source":{"kind":"narration","msg":52},"a… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4182,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 71 xp 15 lvl 2 → gold 80 hp 67 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** The growl under the slab has stopped — the big fourth dog may be moving or abandoning the clink.

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I use Heavy Slash on Feral Dogs B to finish it while it's staggered.
*intent:* Finish the bloodied dog before the sprinter flanks again

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.crdogsden_2","quote":"I use Heavy Slash on Feral Dogs B to finish it while it's staggered."}]]
**Engine lines to narrator:** 

**Narrator:** The Heavy Slash went through it while it swayed — a full-armed blow that took the bloodied one across the skull and dropped it where it stood, no cry at all, just the heavy slump of the body onto the turf and the long knife-edge of silence after.

The sprinter was already coming back in. Teeth met his calf below the armor skirt's edge — a new pull, lower than the others, and its hind feet scrabbled for purchase against the slope as it wrenched.

Under the slab, the big growl started again. Deeper now. Closer to the entrance — a shape filling the gap's dark, thick through the shoulders, grey-muzzled, the leader come out at last with its hackles up and its lips off long yellow teeth.

It did not rush him. It came down the slope off the den threshold at an unhurried walk, head low, old and heavy and entirely unafraid, while the sprinter worried at his leg and let go, circled, and let go again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":65} · resource.changed {"id":"pc","resource":"sta","value":78} · entity.status {"id":"mon.crdogsden_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.crdogsden_2.status.t28","s":"mon.crdogsden_2","p":"status","o":"dead","since":{"turn":28,"minute":867},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encou… · knowledge.gained {"who":"pc","about":"f.mon.crdogsden_2.status.t28","stance":"knows","source":"witnessed","turn":28,"minute":867} · knowledge.gained {"who":"mon.crdogsden_3","about":"f.mon.crdogsden_2.status.t28","stance":"knows","source":"witnessed","turn":28,"minute":867} · REJECTED creature.new:group_unclear  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t26.1","text":"The big grey-muzzled leader came out from under the slab at last and walked down the slope toward Alaric","kind":"sign","status":"open","since":{"turn":26,"minute":867},"updated":{"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7870,"repaired":false,"deltas":2,"rejected":2}
**Corrections:** ["The engine holds Feral Dogs C here; the feral dogs of the last reply was not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 67 xp 15 lvl 2 → gold 80 hp 65 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: system)
**Player:** I turn from the sprinter and take a Basic Attack at the big old leader as it walks in — a level cut at its skull the moment it's in reach.
*intent:* Engage the emerging pack leader before it can coordinate with the sprinter

**System panels:** [SYSTEM // COMBAT — TARGET NEEDED]
Alaric's Basic Attack: "the big grey-muzzled leader" is not a target in this fight. Nothing was spent or rolled.
COMBAT TARGETS — Feral Dogs C [ENGAGED]
Name one, for example: *Basic Attack on Feral Dogs C*
**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":{"new":"the big grey-muzzled leader"},"quote":"I turn from the sprinter and take a Basic Attack at the big old leader as it walks in — a level cut at its skull the moment it's in reach."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // COMBAT — TARGET NEEDED]
Alaric's Basic Attack: "the big grey-muzzled leader" is not a target in this fight. Nothing was spent or rolled.
COMBAT TARGETS — Feral Dogs C [ENGAGED]
Name one, for example: *Basic Attack on Feral Dogs C*
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 65 xp 15 lvl 2 → gold 80 hp 65 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** Only Feral Dogs C is a valid target; the old leader under the slab is not yet in the combat list — it will likely join next round.

## Turn 30 (chat 59/60, reply: narrator)
**Player:** I take a Basic Attack on Feral Dogs C — a hard cut at the sprinter as it comes at my calf again.
*intent:* Engage the sprinter while the big leader approaches

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crdogsden_3","quote":"I take a Basic Attack on Feral Dogs C — a hard cut at the sprinter as it comes at my calf again."}]]
**Engine lines to narrator:** 

**Narrator:** The hard cut caught the sprinter across the shoulder and ribs as it lunged for his calf — a blow that snapped bone-sound and sent it tumbling sideways down the slope, a ragged scream tearing out of it. It fetched up against the flat slab's edge in a thrash of legs and grit, got a foot under itself, held there, shuddering.

It did not come again. It dragged itself a body-length up the slope on its forelegs, hindquarters dragging wrong, and stopped in the slab's long shadow, sides heaving, one red eye fixed on him across the short stretch of turf between.

The leader had reached the bottom of the entrance slope. It stood over the bodies of its pack-mates now — a big grey-muzzled thing, thick through the shoulders as the engine-lore of the den had promised, head swinging once toward the dying sprinter, once back up at him. Its growl had stopped. Its feet were set. Its eyes stayed on him.

Behind it, deeper under the slab, something scraped near the entrance gap and a thin metal clink came again — the third of the lean ones not yet shown, still under the stone.

His hip, thigh and calf burned from the bites. The leader waited on its dead, unblinking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":63} · resource.changed {"id":"pc","resource":"sta","value":73}
**World events:** REJECTED creature:schema  · REJECTED position:world_rule  · REJECTED creature.new:group_unclear  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11337,"repaired":false,"deltas":3,"rejected":3,"snaps":[{"seq":1,"type":"position","rule":"presence","why":"cr.dogs.leader not here: a position is only of thos…
**Corrections:** ["The engine holds Feral Dogs C here; the feral dogs of the last reply was not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 65 xp 15 lvl 2 → gold 80 hp 63 xp 15 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3]"]
**Player's next observation:** A third lean dog is still under the slab — likely joining later.

## Turn 31 (chat 61/62, reply: narrator)
**Player:** I use Heavy Slash on Feral Dogs C to finish the crippled sprinter.
*intent:* Finish the dying sprinter before the leader commits

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.crdogsden_3","quote":"I use Heavy Slash on Feral Dogs C to finish the crippled sprinter."}]]
**Engine lines to narrator:** 

**Narrator:** The Heavy Slash came down on the crippled sprinter and ended its shuddering where it lay — one blow, a brief jerk of the legs, then nothing but the slow settling of the coat in the wind.

And the leader went with it. It had been standing over the dead since it reached them, feet set, unblinking — and now, with nothing left between it and him, the old thing swayed once and went down on its forelegs. The first downhill strike at the entrance had opened it deeper than it ever showed; it had walked out to die in front of its pack. It laid its head on the turf between the bodies, breathed twice more, and was still.

The scrape under the slab stopped. Afterward there was only the wind off the ridge, a raven somewhere over the sheep pastures, and the smell of blood and wet dog on the cold grass.

Three dogs dead on the slope and the big grey leader among them. His hip and thigh and calf throbbed where the bites had gone through cloth, his breath coming back to him in uneven pulls, the sword heavy and red to the guard.

The pack had been four. He stood a while with his back to the ridge wall, listening at the dark gap under the slab, and nothing scraped or clinked or growled. Whatever the fourth had been — the bitch with the torn stub of an ear, perhaps, or another — it was not under that stone now.

The pelts and fangs the fight gave up found their own way into his pouch without his looking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":66} · entity.status {"id":"mon.crdogsden_3","status":"dead"} · xp.changed {"id":"pc","xp":195,"amount":180,"reason":"Combat XP (Feral Dogs A 60, Feral Dogs B 60, Feral Dogs C 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t25","key":"fight:enc.t25:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t25","key":"fight:enc.t25:warrior.heavy_slash"} · encounter.ended {"id":"enc.t25","summary":{"defeated":["mon.crdogsden_1","mon.crdogsden_2","mon.crdogsden_3"],"escaped":[],"xp_awarded":180,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"pr… · object.created {"object":{"id":"obj.loot.feral_dogs.pelt.f","name":"F-Rank Feral Dogs Pelt","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":30,"how":"loot","encoun… · object.created {"object":{"id":"obj.loot.feral_dogs.fang.f","name":"F-Rank Feral Dogs Fang","kind":"resource","stack":true,"qty":7,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":30,"how":"loot","encoun… · quest.progressed {"id":"quest.cull_4_feral_dogs_on_the_verge_flocks","objective":…
**World events:** fact.asserted {"fact":{"id":"f.mon.crdogsden_3.status.t30","s":"mon.crdogsden_3","p":"status","o":"dead","since":{"turn":30,"minute":867},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encou… · knowledge.gained {"who":"pc","about":"f.mon.crdogsden_3.status.t30","stance":"knows","source":"witnessed","turn":30,"minute":867} · memory.recorded {"memory":{"id":"m.enc.t25","turn":30,"minute":867,"text":"Fight at dogs' den under the flat slab at the grey rock ridge: {pc} (Basic Attack, Heavy Slash) vs the unseen under the slab: one scraping near — killed; the uns… · entity.updated {"id":"mon.crdogsden_1","set":{"looted":"enc.t25"}} · entity.updated {"id":"mon.crdogsden_2","set":{"looted":"enc.t25"}} · entity.updated {"id":"mon.crdogsden_3","set":{"looted":"enc.t25"}} · entity+ mon.crdogsleader the big grey-muzzled pack leader, opened cr.dogs.l… · scene.entered {"id":"mon.crdogsleader","band":null} · entity.updated {"id":"mon.crdogsleader","set":{"habitat":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.crdogsleader","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name… · thread.set {"thread":{"id":"thread.t26.1","text":"The big grey-muzzled leader came out from under the slab at last and walked down the slope toward …
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 14:27; gold 80 hp 63 xp 15 lvl 2 → gold 80 hp 63 xp 195 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader]"]
**Player's next observation:** Combat ended before the leader was killed in-system — only A/B/C counted toward the 4-dog contract; the leader is a scene death, Feral Dogs E still listed present.

## Turn 32 (chat 63/64, reply: narrator)
**Player:** I skin the big grey leader for its pelt and check the dark gap under the slab for the fourth dog — listening first before approaching.
*intent:* Finish the contract — the leader counts as the fourth kill, then check the den gap before leaving

**Plan:** [[{"seq":1,"type":"activity","kind":"craft","what":"skinning the big grey leader for its pelt","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"qty":null,"quote":"I skin the big grey leader for its pelt"},{"seq":2,"type":"activity","kind":"search","what":"the dark gap under the slab for the fourth dog, listening before approaching","minutes":null,"until":null,"quote":"check the dark gap under the slab for the fourth dog — listening first before approaching"}]]
**Engine lines to narrator:** 1. CRAFTS skinning the big grey leader for its pelt for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 2. SEARCHES the dark gap under the slab for the fourth dog, listening before approaching for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 64) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** Skinning the leader was slow work with an edge dulled twice on grit and old hide. The grey coat was coarse and the skin beneath came away scarred — an old gash healed thick along one flank, a tooth-marked ear, the hide of a dog that had lived hard and won more than it lost. It took most of the afternoon, knees on cold turf, before he had it off whole enough to be worth anything, rolled and bound with a strip of its own leather.

Then the gap.

He came at it from uphill, sword still in hand, and stopped where the slab's shadow began. Wind ran along the rock face and out of the gap in little pushes. He crouched with his back to the stone and listened a long time.

Nothing. No scrape, no shift, no growl, no clink of that metal again. Only the rock ticking as the afternoon cooled, and far off on the verge a shepherd's whistle, two notes, thin with distance.

He shifted his weight, put his head nearer the dark of the entrance, and listened again until his knees ached on the stone.

Nothing at all. Whatever had been under the slab with the dead was not under it now, and the dark gave him back only the smell of the den — blood, wet dog, and underneath it something of the tallow-smell he had carried out of the fight. He learned no more than that: no tracks at the entrance worth the name in the churned mud, no direction, no distance. The fourth dog had simply gone, the way a frightened animal goes, and where it had gone the den would not say.

Four had denned here. Three lay dead on the slope, and the contract wanted four. The pelt work had cost him the afternoon light; the ridge shadows were stretching long across the pastures when he stood and brushed the stone dust from his knees.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dark gap under the slab for the fourth dog, listening before approaching","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":64,"success":false,"claimed":false,"by":"engine","seq":2,"quarry":{"popul…
**World events:** fact.asserted {"fact":{"id":"f.t31.m64.d3.1","s":"the fourth feral dog","p":"gone_from","o":"the den under the flat slab, no tracks or direction to be read","since":{"turn":31,"minute":867},"until":null,"visibility":"public","importan… · time +120 (activity) · memory.recorded {"memory":{"id":"m.t31.m64.ep","turn":31,"minute":987,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I skin the big grey leader for its pelt and check the dark gap under the slab for the fourth dog… · pulse.outcome {"v":2,"turn":31,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8456,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 14:27 → d0 16:27; gold 80 hp 63 xp 195 lvl 2 → gold 80 hp 63 xp 195 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player:** I follow the dog sign toward the corner where the wall meets the hawthorn hedge, sword ready, looking for the fourth dog.
*intent:* Hunt the last dog for the contract

**Plan (repaired):** [[{"seq":1,"type":"go","to":"thread.t16.1","relation":"search","mark":"thread.t16.1","after":null,"guide":null,"alone":true,"quote":"I follow the dog sign toward the corner where the wall meets the hawthorn hedge, sword ready, looking for the fourth dog"}],[{"seq":1,"type":"go","to":{"scene":"the corner where the wall meets the hawthorn hedge"},"relation":null,"mark":"thread.t16.1","after":null,"guide":null,"alone":true,"quote":"I follow the dog sign toward the corner where the wall meets the hawthorn hedge, sword ready, looking for the fourth dog"}]]
**Engine lines to narrator:** 1. MOVES — to the corner where the wall meets the hawthorn hedge, within dogs' den under the flat slab at the grey rock ridge: he stays at dogs' den under the flat slab at the grey rock ridge; no other place is reached by this step.

**Narrator:** The sign ran easy across the wet grass — a beaten line of deep prints and dragged haunches, the push of a tired body moving low and fast. He followed it with the sword loose in his hand and the wind in his face, past the dead on the slope, along the grey wall where sheep-wool still hung browned on the wire.

The corner where the wall met the hawthorn hedge showed what the report had promised: wool snagged thick on the thorns, the dark dug and rutted where something had pressed through night after night, prints overlapping in a churned confusion — and fresher now, bright-edged in the wet earth, going out along the hedge-line toward the pastures.

He was still reading the ground when the wind shifted.

Up the hedge, forty paces, a dog stood in the gap where the hawthorn thinned. Lean, wet-slate, one ear torn to a stub — the bitch from the den threshold, the fourth of the pack. She had come out of the hedge-shadow with her head low and her hackles up, and she was not running. Her eyes were on him alone, feet spread on the trampled ground, a growl starting small in her chest and building.

Behind her the hedge rustled once, and stillness again.

She did not come at him. She did not give ground either. She stood at the mouth of her own beaten path with the last light flat on her ribs, growling louder, and the choice of what came next lay open in the wet grass between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED creature.new:group_unclear  · thread.set {"thread":{"id":"thread.t16.1","text":"At the corner where the wall meets the hawthorn hedge, some two hundred paces across the wet grass: wool snagged on thorns, dug and rutted dark ground, and a broad confusion of deep… · memory.recorded {"memory":{"id":"m.t32.m66.ep","turn":32,"minute":987,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I follow the dog sign toward the corner where the wall meets the hawthorn hedge, sword ready, lo… · pulse.outcome {"v":2,"turn":32,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4751,"repaired":false,"deltas":4,"rejected":1,"snaps":[{"seq":2,"type":"position","rule":"presence","why":"cr.dogs.bitch4 not here: a position is only of those…
**Corrections:** ["The engine holds Feral Dogs E here; the feral dogs of the last reply was not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 16:27 → d0 16:27; gold 80 hp 63 xp 195 lvl 2 → gold 80 hp 63 xp 195 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player:** I take a Basic Attack on Feral Dogs E — closing the forty paces and cutting as I come into reach.
*intent:* Attack the fourth dog to finish the contract

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crdogsleader","sprint":null,"quote":"closing the forty paces"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crdogsleader","quote":"I take a Basic Attack on Feral Dogs E — closing the forty paces and cutting as I come into reach"}],[{"seq":1,"type":"go","to":{"scene":"the feral dogs bitch forty paces up the hedge"},"quote":"closing the forty paces"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crdogsleader","quote":"I take a Basic Attack on Feral Dogs E — closing the forty paces and cutting as I come into reach"}]]
**Engine lines to narrator:** 

**Narrator:** Forty paces of open grass lay between them, and the cut would not reach that far. The sword came up, he started forward — and the ground itself said no. Two strides in, still on the churned earth at the corner, he was nowhere near her, and the blade he had raised for a strike had no target under it. He stopped with the sword hanging at his side again, breath short, the forty paces of wet grass still between them.

She read the movement for what it was. Her growl cut off, and she gave ground — not fleeing, backing a slow step into the hedge-shadow, ears flat, the torn stub of that one ear catching the last light. Her eyes never left him. Behind her the rustle came once more and went still.

Then a sound behind him rolled down the slope from the slab.

A growl, low and steady, the big rolling voice of the leader — but wrong. It broke in the middle, thinned, rose into something cracked and high, and did it again. Twice it came, and the third time the bitch answered it from the hedge, a thin yattering cry.

The old dog had died standing over its dead, out in the open. Whatever made that sound now, it was not the leader's living voice.

She held her ground in the hedge-gap, hackles still up, and the dark under the slab at his back was suddenly a colder thing than it had been all afternoon.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crdogsleader","band":"LONG","cover":"partial"} · fact.asserted {"fact":{"id":"f.t33.m68.d2_2.1","s":"mon.crdogsleader","p":"backs_into_hedge_shadow","o":"gave ground a slow step, holding ground in the hedge-gap, not fleeing","since":{"turn":33,"minute":987},"until":null,"visibility"… · thread.set {"thread":{"id":"thread.t33.1","text":"the bitch answered it, and something unseen is mimicking the dogs' voices","kind":"mystery","status":"open","since":{"turn":33,"minute":987},"updated":{"turn":33,"minute":987},"sour… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7383,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["The engine's fights have killed none of the pack: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 16:27 → d0 16:27; gold 80 hp 63 xp 195 lvl 2 → gold 80 hp 63 xp 195 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader]"]
**Player's next observation:** E is listed at LONG with partial cover; the prototype resolved only one action per message, so movement and attack must be separate.

## Turn 35 (chat 69/70, reply: narrator)
**Player:** I close the forty paces toward Feral Dogs E, keeping my sword up and my eyes on her.
*intent:* Move into attack range of the last dog

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crdogsleader","sprint":null,"quote":"I close the forty paces toward Feral Dogs E, keeping my sword up and my eyes on her"}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Feral Dogs E (LONG → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He went down the slope with the sword up and his eyes on her, closing the distance along the hedge-line. The wet grass soaked his boots; behind him the slab's shadow slid one shoulder's width farther out with the lowering sun.

She gave no ground this time. At twenty paces her growl deepened into a steady rolling note, and she came out of the hedge-gap two strides — not at him, across his front, cutting toward the line between him and the slope of the den. Her muzzle pulled back over yellow teeth and the torn stub of that ear stood up sharp against the dying light. She stopped again at the corner of the wall, feet planted on her own beaten path, and now it was she who stood between him and the ridge.

The mound of the slab was out of his sight-line for the first time since the afternoon began. From here he could not see the dark under it.

From behind the wall came the sound again — the leader's broken growl, twice, patient, learning the shape of itself.

And under it, deeper in the hedge, a new thing: not a growl at all now but a scraping, quick and nail-bright, like claws drawn deliberately down stone. Somewhere in the thorns a second body was moving, and it was moving toward the corner.

She held her wall-corner stance, hackles high, teeth bared, the last of the daylight dying on her wet flanks — and waited, or dared him, one of the two.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crdogsleader","band":"MEDIUM","cover":"partial"} · scene.position {"id":"mon.crdogsleader","band":"MEDIUM","cover":"none"} · fact.asserted {"fact":{"id":"f.t34.m70.d3_3.1","s":"mon.crdogsleader","p":"stance","o":"holds ground between Alaric and the den ridge, no longer yielding","since":{"turn":34,"minute":987},"until":null,"visibility":"public","importance… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t33.1","text":"From behind the wall the unseen thing repeats the leader's broken growl twice, patient, learning the shape of itself; beneath it a second body scrapes deliberately through the thorn… · time +2 (narration) · memory.recorded {"memory":{"id":"m.t34.m70.ep","turn":34,"minute":989,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I close the forty paces toward Feral Dogs E, keeping my sword up and my eyes on her.\"","who":["… · pulse.outcome {"v":2,"turn":34,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5786,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 16:27 → d0 16:29; gold 80 hp 63 xp 195 lvl 2 → gold 80 hp 63 xp 195 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: system)
**Player:** I close the remaining distance to Feral Dogs E and take a Basic Attack — a hard cut at her as I come into reach.
*intent:* Kill the fourth dog for the contract

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crdogsleader","sprint":null,"quote":"I close the remaining distance to Feral Dogs E"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crdogsleader","quote":"take a Basic Attack — a hard cut at her as I come into reach"}]]
**Engine lines to narrator:** 

**System reply:** ```
Feral Dogs E is at SHORT; Basic Attack reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 16:29 → d0 16:29; gold 80 hp 63 xp 195 lvl 2 → gold 80 hp 63 xp 195 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player:** I move the last few paces to close on Feral Dogs E into engaged reach.
*intent:* Get into range for the final attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crdogsleader","sprint":null,"quote":"I move the last few paces to close on Feral Dogs E into engaged reach."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Feral Dogs E (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He came the last stretch with the sword still up, boots sliding a little on the wet grass, and closed into striking reach.

The thing at the corner was the leader. Big, grey about the muzzle, the deep wound of the first strike of the afternoon opened along its flank and stiff with dried blood — but alive, on its feet, turned to face him at the corner of the wall where the hawthorn began. The broken growl had stopped. At this distance its breath came slow and rattling, ribs heaving on the hurt side, yellowed teeth bared on a muzzle gone silver.

It held. Ears back, head low, hind legs gathered but not committed — a big old animal measuring the cost of the thing in front of it, and paying out nothing yet.

Beyond it, from under the slab's shadow at the ridge, the scraping near the entrance had gone quiet. From the thorns at his own shoulder, the second body's claws ticked once along stone and stopped, as if it too were listening.

Wind moved through the hedge. The last daylight lay flat and orange on the churned ground between them.

He stood within reach of the leader now, sword up, and the old dog stood its ground inside the same reach, and neither of them had given the other the first cut.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crdogsleader","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crdogsleader","band":"ENGAGED","cover":"none"} · fact.asserted {"fact":{"id":"f.t35.m74.d2_2.1","s":"mon.crdogsleader","p":"wounded","o":"flank wound from the first strike stiff with dried blood, still standing","since":{"turn":35,"minute":989},"until":null,"visibility":"public","im… · memory.recorded {"memory":{"id":"m.t35.m74.ep","turn":35,"minute":989,"text":"dogs' den under the flat slab at the grey rock ridge: {pc}: \"I move the last few paces to close on Feral Dogs E into engaged reach.\"","who":["pc"],"about":[… · pulse.outcome {"v":2,"turn":35,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4280,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 16:29 → d0 16:29; gold 80 hp 63 xp 195 lvl 2 → gold 80 hp 63 xp 195 lvl 2; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader]"]
**Player's next observation:** The HUD lists Feral Dogs E as ENGAGED but the narrator frames it as the leader; the fourth contract kill is not yet confirmed.

## Turn 38 (chat 75/76, reply: narrator)
**Player:** I take a Basic Attack on the leader — a hard cut at its wounded flank.
*intent:* Attack the leader within engaged reach to finish the fourth kill for the contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crdogsleader","quote":"I take a Basic Attack on the leader — a hard cut at its wounded flank."}]]
**Engine lines to narrator:** 

**Narrator:** He gave the cut everything the afternoon had owed it.

The blade came down on the stiff wound along the old dog's flank, where the first strike had opened it and the blood had dried to a hard seam, and this time it went deep. The leader lurched sideways into the cut instead of away from it — old fighter's instinct, crowding the blow — and that gave the steel the last half-inch it wanted. The legs under the grey body folded from the hindquarters forward. It went down on the churned grass with the sword in it, made one sound that was not the broken growl but its own true voice, high and short, and then the sound stopped.

The silence after was wide. Somewhere upslope a sheep coughed in the dusk. The scraping in the thorns had ceased; the claws on stone gave one last tick and nothing more.

He stood over it breathing hard until his shoulders dropped. The old dog lay still in the last orange light, ribs no longer heaving, the silver muzzle at rest against the wet grass it had patrolled all its life. The pack of four was four no longer — none at all, and every one of them his by the terms of the slip in his pouch, seal and all.

The blade came free with the small sucking sound clean steel makes. He bent, wiped it twice on the leader's coarse coat, and slid it back into the scabbard while his pulse came down out of the roof of his skull.

He felt the change in himself as he stood there — not wind or wound but a settling, the way a load finds its balance on a pack-frame. Something had been earned and banked, and his body knew it before any stone or ledger did.

The hedge stood black against the west. Under the slab behind him, the dark was holding its breath — or whatever breathed there was doing it very, very quietly.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t36","phase":"ACTIVE","round":2,"order":["mon.crdogsleader","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2,"ra… · resource.changed {"id":"pc","resource":"sta","value":61} · entity.status {"id":"mon.crdogsleader","status":"dead"} · xp.changed {"id":"pc","xp":255,"amount":60,"reason":"Combat XP (Feral Dogs E 60)"} · level.up {"id":"pc","level":3,"xp_after":55,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t36","key":"fight:enc.t36:warrior.basic_attack"} · encounter.ended {"id":"enc.t36","summary":{"defeated":["mon.crdogsleader"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":3… · object.added {"id":"obj.loot.feral_dogs.pelt.f","qty":1} · object.added {"id":"obj.loot.feral_dogs.fang.f","qty":2} · quest.ready {"id":"quest.cull_4_feral_dogs_on_the_verge_flocks","note":"the pack leader fell to Alaric's cut; all four feral dogs are dead at the verge flocks"}
**World events:** scene.awareness {"id":"mon.crdogsleader","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.crdogsleader.status.t36","s":"mon.crdogsleader","p":"status","o":"dead","since":{"turn":36,"minute":989},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","enc… · knowledge.gained {"who":"pc","about":"f.mon.crdogsleader.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":989} · memory.recorded {"memory":{"id":"m.enc.t36","turn":36,"minute":989,"text":"Fight at dogs' den under the flat slab at the grey rock ridge: {pc} (Basic Attack) vs the the big grey-muzzled pack leader, opened — killed.","who":["pc","mon.cr… · entity.updated {"id":"mon.crdogsleader","set":{"looted":"enc.t36"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2700,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge","atName":"dogs' den under the flat slab at the grey rock ridge","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 16:29 → d0 16:29; gold 80 hp 63 xp 195 lvl 2 → gold 80 hp 63 xp 55 lvl 3; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader dead]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: system)
**Player:** #assign STR 2 VIT 2 WIL 1
*intent:* Spend level-up stat points

**System panels:** [SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
WIL +1 -> 6
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
WIL +1 -> 6
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":1}
**World events:** —
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere); d0 16:29 → d0 16:29; gold 80 hp 63 xp 55 lvl 3 → gold 80 hp 63 xp 55 lvl 3; present ["unseen under the slab: one scraping near*[mon.crdogsden_1 dead]","unseen under the slab: one scraping near*[mon.crdogsden_2 dead]","unseen under the slab: one scraping near*[mon.crdogsden_3 dead]","the big grey-muzzled pack leader, opened*[mon.crdogsleader dead]"]
**Player's next observation:** Leader defeated and contract marked READY 4/4; an unseen thing mimicking the leader's growl remains at the den — noted, not investigated at dusk.

## Turn 40 (chat 79/80, reply: narrator)
**Player:** With the contract finished, I leave the dark under the slab alone and head back down from the ridge toward the Guild hall to turn in the dog cull.
*intent:* Travel to the Adventurers' Guild to turn in the completed contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back down from the ridge toward the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_4_feral_dogs_on_the_verge_flocks","partial":null,"needs":1,"quote":"turn in the dog cull"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Cull 4 Feral Dogs on the Verge Flocks": the world has established the contract outcome; the Guild accepts the turn-in and pays 70 gold. Wallet 150 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The hill let him go without comment. He kept the ridge track at first, out of habit, and then let it fall away behind him without a backward glance, because there was nothing left up there that needed watching and everything that needed counting was in his pouch. The dark under the slab stayed dark.

The walk back went through the last of the afternoon into proper evening. Sheep scattered ahead of him on the verge in ones and twos; somewhere a dog that was not one of his four barked twice at nothing and thought better of it. Glassmere's wall came up out of the dusk with a scatter of lamps along the top of it, and the gatewarden on duty took his plate without a word and let him through. The streets inside were lamplit and loud with the tail end of the market day — carters arguing over a load of turnips, a boy running with a bolt of cloth — and none of it had anything to do with him.

The Guild hall had its lamps lit too, and the evening queue was down to three people: a farmwife with a drawstring purse, the balding man from the morning reading a contract slip upside down, and the lean man in the fish-oil coat, who looked at Alaric once, briefly, and went back to studying the floor.

He put the contract slip on the counter.

The grey-haired clerk took it up, and the READY seal glowed faintly under her thumb as she turned it in the lamplight. She looked at him, then at the slip, then at him again.

"Verge flocks," she said. "All four?"

She read the answer in his face, or in the blood on his scabbard, and made a small sound that was not quite a whistle, ink up both forearms as she reached for the ledger.

Seventy gold, counted out in a neat stack, crossed the counter to him. She closed the cull contract in the rolls with a stroke of the pen.

"That's the second one today you've closed," she said, and slid the slip back across the counter, marked COMPLETE. "You're doing something right, or something wrong, and I don't yet know which."

She was already reaching past him to the farmwife. "Next."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":1200} · coin pc 70 · transaction.completed {"to":"pc","from":"guild","gold":70,"for":"Cull 4 Feral Dogs on the Verge Flocks","quest":"quest.cull_4_feral_dogs_on_the_verge_flocks","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":505,"amount":450,"reason":"Quest XP: Cull 4 Feral Dogs on the Verge Flocks","quest":"quest.cull_4_feral_dogs_on_the_verge_flocks"} · level.up {"id":"pc","level":4,"xp_after":205,"need":300,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_4_feral_dogs_on_the_verge_flocks","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_4_feral_dogs_on_the_verge_flocks","s":"pc","p":"completed_contract","o":"Cull 4 Feral Dogs on the Verge Flocks","since":{"turn":37,"minute":1049},"until":null,"visibility":"public… · REJECTED coin.gift:guild_payout  · scene.entered {"id":"npc.clerk","band":null} · scene.entered {"id":"npc.farmwife_queue","band":null} · scene.entered {"id":"npc.balding_adventurer","band":null} · scene.entered {"id":"npc.pickpocket_fishoil","band":null} · time +10 (narration) · REJECTED memory:engine_owned_memory  · scene.awareness {"id":"npc.clerk","level":"aware"} · knowledge.gained {"who":"npc.clerk","about":"f.pc.completed.quest.cull_4_feral_dogs_on_the_verge_flocks","stance":"knows","source":"witnessed","turn":37,"minute":1059} · memory.recorded {"memory":{"id":"m.t37.m80.ep","turn":37,"minute":1059,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"With the contract finished, I leave the dark under the slab alone and head back down from the ridge toward the Gu… · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":4,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10530,"repaired":false,"deltas":8,"rejected":2}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_pastures_and_the_public_verge_outside_glassmere.dogs_den_under_the_flat_slab_at_the_grey_rock_ridge (dogs' den under the flat slab at the grey rock ridge < the sheep pastures and the public verge outside Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 16:29 → d0 17:39; gold 80 hp 63 xp 55 lvl 3 → gold 150 hp 63 xp 205 lvl 4; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","farmwife[npc.farmwife_queue]","Balding adventurer[npc.balding_adventurer]","pickpocket[npc.pickpocket_fishoil]"]
**Player's next observation:** A pickpocket is present in the Guild hall queue; fish-oil coat man still watching me.

## Turn 41 (chat 81/82, reply: narrator)
**Player:** I take my slip back and check the contract board for a new job suited to a sword-arm before I go anywhere else.
*intent:* Look for the next Guild contract

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the contract slip"},"qty":null,"quote":"I take my slip back"},{"seq":2,"type":"board.read","rank":null,"quote":"check the contract board for a new job suited to a sword-arm"}]]
**Engine lines to narrator:** 1. TAKES — the contract slip, if it is there (the story decides whether he gets it). / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Boar Sow of Thornfall Coppice** (1) · 1 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Cop…

**Narrator:** The slip went into the pouch with the rest of the day's earnings — a thicker pouch than it had been that morning, between the sixty and the seventy.

The board hung on the hall's side wall, a frame of dark oak with wax seals and rusted push-pins, and the evening queue shuffled past it without a glance. He had the reading to himself. The lamp above it guttered in a draft from the door.

Three notices were up, same as he'd seen at the morning reading, and he took them in order.

The first wanted a great boar sow killed out at Thornfall Coppice, wooded upland south of the city, woodcutters paying — a hundred and fifty gold for the one beast, and a line about reported size that made it plain why the sum was what it was. The second was the academy's cleft: Glimmerdeep Grotto, first level cleared, sixty gold, with a warning about groups and stronger foes that matched its modest pay. The third was small — a serpent at Reedwash Ford, a ferry crossing half a day east, thirty gold, one kill.

Ordinary work. Sword work, every one of the three, though the sow's line had been written by somebody who expected whoever took it to be more than a sword.

Behind him the queue moved. The farmwife got her turn at the counter, and the balding adventurer drifted over toward the board as well, stopping an arm's length off to read over the same notices, boots planted wide, scuffed breastplate creaking as he folded his arms. His eyes went down the boar line, and then to Alaric, and back to the boar line, saying nothing.

By the door, the lean man in the fish-oil coat stood with his hands in his pockets, watching the room the way a man watches a room, and did nothing at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_the_boar_sow_of_thornfall_coppice","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of… · object.created {"object":{"id":"obj.t82.the_contract_slip","name":"the contract slip","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":38,"how":"taken"}}}
**World events:** REJECTED answer:schema  · memory.recorded {"memory":{"id":"m.t38.m82.ep","turn":38,"minute":1059,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take my slip back and check the contract board for a new job suited to a sword-arm before I go anywhere else.\"… · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2621,"repaired":false,"deltas":0,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 17:39 → d0 17:39; gold 150 hp 63 xp 205 lvl 4 → gold 150 hp 63 xp 205 lvl 4; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","farmwife[npc.farmwife_queue]","Balding adventurer[npc.balding_adventurer]","pickpocket[npc.pickpocket_fishoil]"]
**Player's next observation:** Board also offers a L4-7 boar sow (150g) and Glimmerdeep Grotto clear (60g); fish-oil man and pickpocket still present.

## Turn 42 (chat 83/84, reply: narrator)
**Player:** I accept the Reedwash serpent cull (one kill, 30 gold), then ask the clerk to confirm it is registered ACTIVE before I leave the hall.
*intent:* Take the novice serpent contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","quote":"I accept the Reedwash serpent cull (one kill, 30 gold)"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one serpent at Reedwash Ford, a shallow crossing a half-day east of Glassme" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 serpent killed at Reedwash Ford, a shallow crossing a half-day east of Glassmere.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The counter freed up as the farmwife went her way with her purse tucked firmly under her arm, and Alaric stepped up to it.

"The serpent at Reedwash Ford," he said. "I'll take it."

The clerk's pen was already moving before he finished — a quick glance at the board, the same conclusion reached, a line in the ledger. She drew a fresh slip from the rack under the counter, pressed the Guild seal into its wax, and wrote the terms across its face in a hand that had done ten thousand of these: one serpent, Reedwash Ford, thirty gold on the Guild's payment at turn-in.

"Reedwash," she said, sliding it across with two fingers. "Half-day east, the ferry crossing. The ferryman's been complaining a month." She tapped the seal with the pen's blunt end. "That's ACTIVE. It's yours and nobody else's now — nobody else can take the paper while you hold it. Bring the slip back when it's done, seal showing READY, and the thirty comes off this desk or any other in the kingdom."

She looked at him a moment longer, ink-stained forearms folded on the counter.

"Reedwash water's shallow and cold and the reeds are thick on both banks. Serpents like thick reeds. Go in daylight."

Behind him, the balding adventurer had drifted back toward the bench by the wall, still not speaking, the board's three notices rattling in his thoughts behind his eyes. By the door, the man in the fish-oil coat let the door swing open and the evening street noise in, then stayed where he was.

The slip sat on the counter between them, the wax seal dark and fresh. It was his to pick up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","name":"Guild contract slip: Cull one serpent at Reedwash Ford, a shallow crossing a half-day east of Glassme",…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","s":"pc","p":"accepted_contract","o":"Cull one serpent at Reedwash Ford, a shallow crossing a half-day… · knowledge.gained {"who":"npc.clerk","about":"f.pc.accepted.quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","stance":"knows","source":"witnessed","turn":39,"minute":1059} · knowledge.gained {"who":"npc.farmwife_queue","about":"f.pc.accepted.quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","stance":"knows","source":"witnessed","turn":39,"minute":1059} · knowledge.gained {"who":"npc.balding_adventurer","about":"f.pc.accepted.quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","stance":"knows","source":"witnessed","turn":39,"minute":1059} · knowledge.gained {"who":"npc.pickpocket_fishoil","about":"f.pc.accepted.quest.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","stance":"knows","source":"witnessed","turn":39,"minute":1059} · memory.recorded {"memory":{"id":"m.t39.m84.ep","turn":39,"minute":1059,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I accept the Reedwash serpent cull (one kill, 30 gold), then ask the clerk to confirm it is registered ACTIVE bef… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_re…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 17:39 → d0 17:39; gold 150 hp 63 xp 205 lvl 4 → gold 150 hp 63 xp 205 lvl 4; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","farmwife[npc.farmwife_queue]","Balding adventurer[npc.balding_adventurer]","pickpocket[npc.pickpocket_fishoil]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player:** I pick up the slip and head for the east gate to start the half-day walk to Reedwash Ford; if I can't make it before dark, I'll find lodging and leave at first light.
*intent:* Set out for the serpent contract with confirmed ACTIVE slip

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.cull_one_serpent_at_reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","qty":1,"quote":"I pick up the slip"},{"seq":2,"type":"go","to":{"new":"the east gate"},"quote":"head for the east gate"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Cull one serpent at Reedwash Ford, a shallow crossing a half-day east of Glassme already. / 2. GOES — to find the east gate, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The clerk had a last word for his back as he left: "Daylight," she said again, to nobody in particular, and turned to the ledger.

The hall's door gave him the street, and the street gave him the evening crowd flowing the other way, homeward with their purchases. He went against it. Glassmere was not a large city as cities went, and the east gate was a straight shot down the market street and two turns past the cooper's yard, following the drift of carters who all seemed to know where they were going.

It took the better part of half an hour, the lamps coming on behind him one street at a time. The east gate was a double-arched thing in the wall, its inner yard packed with the day's last traffic — a hay wain being coaxed under the arch with a hand's width to spare on either side, a drove of geese in a wicker pen, two drovers arguing prices by the toll board with its painted rates. The gatewardens worked the arch itself, waving traffic through by ones and twos, and none of them looked twice at one more man with a sword walking out of the crowd.

Beyond the arch the east road ran off into open country, hedged, going grey with the last of the light. Somewhere down that road, a half-day's walk east, lay the ford and its reeds.

The arithmetic was plain and nobody's friend. The light had under an hour left in it, the road out there had no towns marked on anything he'd seen, and the clerk's advice had been daylight twice running. Walking out now meant a night in open hedgerow country and a serpent hunt on a shortened morning.

The gate yard had its own solutions leaning against the wall: the Cooper's Rest, a squat inn hunched between the arch and the toll house, windows already glowing, the smell of onions and spilled ale drifting across the wain traffic. A hand-chalked board by its door offered bed and supper. A drover came out of it, wiped his mouth, and went back in without ceremony.

The chalked price sat there on the board, waiting for a decision that was his alone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.the_coopers_rest (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_coopers_rest","set":{},"report":{"by":null,"how":"seen","where":"a squat inn hunched between the east gate arch and the toll house","turn":40,"minute":1059}} · memory.recorded {"memory":{"id":"m.t40.m86.ep","turn":40,"minute":1059,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pick up the slip and head for the east gate to start the half-day walk to Reedwash Ford; if I can't make it bef… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5722,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 17:39 → d0 17:39; gold 150 hp 63 xp 205 lvl 4 → gold 150 hp 63 xp 205 lvl 4; present ["clerk[npc.clerk home loc.glassmere.guild_hall]","farmwife[npc.farmwife_queue]","Balding adventurer[npc.balding_adventurer]","pickpocket[npc.pickpocket_fishoil]"]
**Player's next observation:** HUD still lists the Guild hall as location though narration has me at the east gate; need to confirm lodging and rest actually register.

## Turn 44 (chat 87/88, reply: narrator)
**Player:** The light's nearly gone, so I take a room and supper at the Cooper's Rest by the east gate and leave for Reedwash at first light.
*intent:* Sleep at the gate inn before the half-day walk

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.the_coopers_rest","quote":"I take a room and supper at the Cooper's Rest by the east gate"},{"seq":2,"type":"buy","what":"a room and supper for the night","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I take a room and supper at the Cooper's Rest"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":2,"quote":"The light's nearly gone"},{"seq":4,"type":"intent.set","goal":"leave for Reedwash Ford at first light","to":"loc.glassmere.umland.reedwash_ford_a_shallow_crossing_a_half_day_east_of_glassmere","quote":"leave for Reedwash at first light"}]]
**Engine lines to narrator:** 1. GOES — to the Cooper's Rest: he arrives at the Cooper's Rest (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Cooper's Rest. / 2. WANTS — a room and supper for the night; no price is known. / 3. NOT DONE — "The light's nearly gone": he would sleep in the room or bed of step 2, and it is not his yet: no price is agreed and nothing is paid for it. He does not sleep in this reply; tell no night in it. / 4. GOAL NOTED — "leave for Reedwash Ford at first light" (Reedwash Ford, a shallow crossing a half-day east of Glassmere): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The Cooper's Rest smelled of lamp oil, onions and decades of spilled ale gone into the floorboards. The common room was half full — wain drivers mostly, boots up on the benches, a game of dice muttering along in one corner — and a round, red-faced woman behind the bar was already pulling a jug of cider for someone else when the door let him in.

"One minute, love," she said without looking up, finished the pull, dealt with the cider, and then turned her full attention on him: a man with a sword, road dust on his boots, evening in his eyes.

"Bed and supper," she said, summing him up the way the gatewardens summed up the hay wain. "Room's up the stairs, first on the left, clean linen, changed Wednesdays. Supper's whichever end of the pot you catch — tonight it's mutton and barley, onions in it." She wiped a hand on her apron and named her prices like a woman who had named them a thousand times and been argued down a thousand times more.

"Six gold the bed, two more the supper — four if you want bread and dripping instead of the mutton." She nodded at the bar, where a jug waited to be poured. "Hay wain crew's paid, so the snoring in there is theirs, but your room's your own. Coin first or coin after, whichever way you like it, but coin before the stairs."

She pulled the towel off her shoulder and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":64,"why":"travel","fraction":0} · offer.created {"offer":{"id":"offer.t88.3","seller":"npc.innkeepercoopers_rest","at":"loc.glassmere.the_coopers_rest","status":"open","canon":false,"turn":41,"lines":[{"id":"l1","what":"bed for the night, room up the stairs first on t…
**World events:** moved → loc.glassmere.the_coopers_rest · place.updated {"id":"loc.glassmere.the_coopers_rest","set":{"known":"visited","visited":{"turn":41,"minute":1059}}} · time +15 (travel) · REJECTED place:schema  · entity+ npc.innkeepercoopers_rest innkeeper round, red-faced woman behind the bar of… · scene.entered {"id":"npc.innkeepercoopers_rest","band":null} · entity.updated {"id":"npc.innkeepercoopers_rest","set":{"home":"loc.glassmere.the_coopers_rest"}} · fact.asserted {"fact":{"id":"f.npc_innkeepercoopers_res.occupation.8fc24ce8.t41","s":"npc.innkeepercoopers_rest","p":"occupation","o":"innkeeper","since":{"turn":41,"minute":1074},"until":null,"visibility":"public","importance":0.5,"h… · knowledge.gained {"who":"npc.innkeepercoopers_rest","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":41,"minute":1074} · memory.recorded {"memory":{"id":"m.t41.seen.npc.innkeepercoopers_rest","turn":41,"minute":1074,"text":"first saw {pc} at the Cooper's Rest","who":["npc.innkeepercoopers_rest","pc"],"witnesses":["npc.innkeepercoopers_rest"],"seen":["npc.… · memory.recorded {"memory":{"id":"m.t41.m88.ep","turn":41,"minute":1074,"text":"the Cooper's Rest: {pc}: \"The light's nearly gone, so I take a room and supper at the Cooper's Rest by the east gate and leave for Reedwash at first light.\… · pulse.outcome {"v":2,"turn":41,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":…
**Corrections:** ["NOT BOUGHT — a room and supper for the night: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.the_coopers_rest","atName":"the Cooper's Rest","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere); d0 17:39 → d0 17:54; gold 150 hp 63 xp 205 lvl 4 → gold 150 hp 63 xp 205 lvl 4; present ["innkeeper[npc.innkeepercoopers_rest home loc.glassmere.the_coopers_rest]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: system)
**Player:** I accept: bed and supper with mutton for eight gold, and pay the innkeeper.
*intent:* Book room and supper at the Cooper's Rest

**System panels:** [SYSTEM // CLARIFY]
"I accept: bed": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t88.3","lines":["l1","l2"],"qty":null,"agreed_gold":8,"price_evidence":{"basis":"total","quote":"bed and supper with mutton for eight gold"},"party_words":"innkeeper","quote":"I accept: bed and supper with mutton for eight gold, and pay the innkeeper."}],[{"seq":1,"type":"offer.accept","offer":"offer.t88.3","lines":["l1"],"qty":null,"agreed_gold":6,"party_words":"innkeeper","quote":"I accept: bed"},{"seq":2,"type":"offer.accept","offer":"offer.t88.3","lines":["l2"],"qty":null,"agreed_gold":2,"party_words":"innkeeper","quote":"supper with mutton"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
"I accept: bed": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere) → loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere); d0 17:54 → d0 17:54; gold 150 hp 63 xp 205 lvl 4 → gold 150 hp 63 xp 205 lvl 4; present ["innkeeper[npc.innkeepercoopers_rest home loc.glassmere.the_coopers_rest]"]
**Player's next observation:** System rejected my last acceptance as ambiguous; need explicit named offer and total.

## Turn 46 (chat 91/92, reply: system)
**Player:** I agree to the innkeeper's price: six gold for the bed and two for the mutton supper with bread, eight gold total, and I pay her the eight gold now.
*intent:* Book room and supper at the Cooper's Rest at the stated price

**System panels:** [SYSTEM // CLARIFY]
Which supper do you take — the mutton and barley (2 gold), or the bread and dripping instead (4 gold)?
Options: l2 · l3
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t88.3","lines":["l1","l2"],"qty":null,"party_words":"innkeeper","agreed_gold":8,"price_evidence":{"basis":"total","quote":"eight gold total"},"quote":"I agree to the innkeeper's price: six gold for the bed and two for the mutton supper with bread, eight gold total"}],[{"seq":1,"type":"clarify","about":"action","question":"Which supper do you take — the mutton and barley (2 gold), or the bread and dripping instead (4 gold)?","options":["l2","l3"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which supper do you take — the mutton and barley (2 gold), or the bread and dripping instead (4 gold)?
Options: l2 · l3
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere) → loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere); d0 17:54 → d0 17:54; gold 150 hp 63 xp 205 lvl 4 → gold 150 hp 63 xp 205 lvl 4; present ["innkeeper[npc.innkeepercoopers_rest home loc.glassmere.the_coopers_rest]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player:** I take the mutton and barley supper for two gold: bed six gold plus supper two gold, eight gold total, and I pay the innkeeper the eight gold now.
*intent:* Book room and mutton supper at the Cooper's Rest

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t88.3","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":8,"price_evidence":{"basis":"total","quote":"bed six gold plus supper two gold, eight gold total, and I pay the innkeeper the eight gold now"},"quote":"I take the mutton and barley supper for two gold: bed six gold plus supper two gold, eight gold total, and I pay the innkeeper the eight gold now."}],[{"seq":1,"type":"offer.accept","offer":"offer.t88.3","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":8,"price_evidence":null,"quote":"I take the mutton and barley supper for two gold: bed six gold plus supper two gold, eight gold total, and I pay the innkeeper the eight gold now."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bed for the night, room up the stairs first on the left, clean linen, supper — mutton and barley with onions, whichever end of the pot you catch for 8 gold; he pays the innkeeper.

**Narrator:** The coins went onto the bar one by one, eight of them, and the innkeeper counted them with a thumb-sweep as practiced as her pouring. "Eight. Good." She swept them into the cashbox under the bar, hung a key on a hook behind her, and nodded at the long table nearest the hearth. "Sit there, love. I'll bring it out."

The mutton came in an earthenware bowl, the barley thick in the broth, onions done soft and sweet, and a heel of dark bread alongside that tasted of the same sourness as the cider. He ate by firelight while the wain crew's dice game ran on and the talk around it ran on with it — a drowned cart rut near Harwich ford, the price of shoeing, someone's cousin married badly. Nobody troubled him. The jug of small beer came with the bowl unasked, and the innkeeper's eye fell on him once when she passed with her tray, took in the sword and the Guild plate by his pouch, and went back to her work without a word about either.

Upstairs, the room was narrow and honest: a bed with clean linen as promised, a washstand with a jug and basin, a shutter over the window and a rush candle stub that had seen most of its life already. He set his things by the wall — the longsword within reach of the pillow, boots by the bed, the contract slip tucked back with the rest. The wain crew's snoring came up through the floorboards in waves, and the geese complained once in the yard sometime past midnight, and then the night went on without him.

He woke grey and early to the smell of someone frying below, the fire in the yard's forge already ringing faintly, the gate arch across the street letting the first carters through in the new light. Downstairs the common room had one old drover in it and the innkeeper banking the fire for the morning pots.

"Going east," she said when she saw him coming down with his boots on, not a question — the whole gate yard would have told her by now where the road pointed. She gave him the once-over that stopped short of sentiment. "There's bread on the sideboard and water in the barrel, take it with you if you like. No charge for bread before the pot's on."

The door of the Cooper's Rest opened onto a cold dawn street, the east gate arch across the…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t88.3","lines":["l1","l2"],"gold":8,"seller":"npc.innkeepercoopers_rest"} · coin pc -8 · service.granted {"service":"lodging","what":"bed for the night, room up the stairs first on the left, clean linen","by":"npc.innkeepercoopers_rest","at":"loc.glassmere.the_coopers_rest","turn":42,"offer":"offer.t88.3","line":"l1"} · service.granted {"service":"meal","what":"supper — mutton and barley with onions, whichever end of the pot you catch","by":"npc.innkeepercoopers_rest","at":"loc.glassmere.the_coopers_rest","turn":42,"offer":"offer.t88.3","line":"l2"} · offer.closed {"id":"offer.t88.3","status":"accepted","lines":["l1"]}
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t42.m94.ep","turn":42,"minute":1074,"text":"the Cooper's Rest: {pc}: \"I take the mutton and barley supper for two gold: bed six gold plus supper two gold, eight gold total, and I pay the innkeeper the… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":14801,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.the_coopers_rest","atName":"the Cooper's Rest","focus":null,"missed":[]}
**State:** loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere) → loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere); d0 17:54 → d0 17:54; gold 150 hp 63 xp 205 lvl 4 → gold 142 hp 63 xp 205 lvl 4; present ["innkeeper[npc.innkeepercoopers_rest home loc.glassmere.the_coopers_rest]"]
**Player's next observation:** HUD time still shows 17:54 though narration has me waking at dawn; narration supersedes. Older journal lead (unseen thing at a wall) seems stale and unconfirmed.

## Turn 48 (chat 95/-1, reply: none)
**Player:** I take the free bread and water, then cross to the east gate and set out on the road to Reedwash Ford.
*intent:* Travel east for the serpent contract at dawn

**Plan FAILED:** []
**Engine lines to narrator:** 

**No reply:** 

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere) → loc.glassmere.the_coopers_rest (the Cooper's Rest < Glassmere); d0 17:54 → d0 17:54; gold 142 hp 63 xp 205 lvl 4 → gold 142 hp 63 xp 205 lvl 4; present ["innkeeper[npc.innkeepercoopers_rest home loc.glassmere.the_coopers_rest]"]
**Player's next observation:** —

