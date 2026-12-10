# Digest 20261210-141939Z-nt_d_hunt_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Warrior class.
*intent:* Pick Warrior base class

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
**Player (via text):** I pick Heavy Slash and Guard as my two starter skills.
*intent:* Finish character creation with two legal Warrior skills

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
**Player (via text):** I head into Glassmere and look for the Adventurers' Guild to register as a novice hunter.
*intent:* Enter town and find the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head into Glassmere and look for the Adventurers' Guild"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as a novice hunter"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road ran down from the hills through morning mist, and Glassmere grew out of it piece by piece — first the observatory dome catching light above the water, then slate roofs stepped down the slopes, then the sound of the city: cart wheels on stone, a bell somewhere, gulls arguing over the mere. Gate guards waved him through with barely a look. Inside, the streets smelled of wet stone and hot glass; through an open workshop front he passed, a woman in leather apron held a lens up to the window and squinted through it at the street.

He asked after the Guild and a baker's boy pointed with his chin up a lane toward a dark green door.

The hall was plainer than he expected. A long counter, a rack of notice boards, benches along one wall where two weathered adventurers ate bread and argued quietly about someone named Corven. Above the counter hung the emblem, sword and staff crossed behind a plain round shield, painted bronze. A roll of the lost hung framed by the door, names in careful rows.

The clerk behind the counter was a grey-haired man with ink on his fingers and spectacles that sat crooked. He looked Alaric over — the starter armor, the sword, the whole unfamiliar cut of him — and pulled a ledger across the counter without hurry.

"New registration, then." He dipped a pen. "Before we start, the terms. Twenty gold, one time, and it's yours for life — any branch, every branch. You start at Novice rank. That's Guild standing, nothing to do with how strong you are; there's a measuring stone for that sort of thing later if it comes up, and the Guild reads what it says but doesn't grant it." He tapped the ledger. "You take contracts at your rank and below, the Guild pays you at the counter when the work's done, and if your name ends up on that roll by the door, we strike it through and keep your plate."

He set the pen down in front of Alaric and waited.

"Twenty gold. That suit you?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.cull_the_orchard_boars","title":"Cull the Orchard Boars","kind":"guild_contract","client":"Brammel Orchards","giver":null,"rank":"Novice","level":3,"qtype":"standard","payout_gold":70,"reward":"70 g… · quest.created {"quest":{"id":"quest.cull_the_sawmill_goblins","title":"Cull the Sawmill Goblins","kind":"guild_contract","client":"Glassmere Timberwrights' Cooperative","giver":null,"rank":"Novice","level":5,"qtype":"dangerous","payou… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"Glassmere Academy of Magic, warden of the cleft","giver":null,"rank":"Novice","level":… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_sheep_pastures_of_the_lower_fold_a_short_walk_south_of_glassmere","title":"Cull one wolf at the sheep pastures of the Lower Fold, a short walk south of Gla","kind":"guild_contra… · quest.created {"quest":{"id":"quest.the_fallen_survey_compass","title":"The Fallen Survey Compass","kind":"guild_contract","client":"Warden Ossler of the Glassmere Academy","giver":null,"rank":"Novice","level":2,"qtype":"minor","payou…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.umland.the_terraced_orchards_of_brammel_west_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_terraced_orchards_of_brammel_west_of_glassmere","set":{"populations":[{"anchor":"boar","species":"tusked boar","levels":[1,3]}]}} · place+ loc.glassmere.umland.the_abandoned_cartway_sawmill_on_the_mill_road_north_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_abandoned_cartway_sawmill_on_the_mill_road_north_of_glassmere","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_sheep_pastures_of_the_lower_fold_a_short_walk_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_sheep_pastures_of_the_lower_fold_a_short_walk_south_of_glassmere","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.glassmere.umland.old_ferry_ford (site, parent loc.glassmere.umland) · REJECTED answer:schema  · entity+ npc.clerk_glassmere guild clerk grey-haired man with ink-stained finge… · scene.entered {"id":"npc.clerk_glassmere","band":null} · entity.updated {"id":"npc.clerk_glassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere.occupation.51aabce2.t3","s":"npc.clerk_glassmere","p":"occupation","o":"Guild clerk","since":{"turn":…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I hand the clerk twenty gold and register as a Novice adventurer.
*intent:* Register at the Guild for 20 gold

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I hand the clerk twenty gold and register as a Novice adventurer"},"quote":"I hand the clerk twenty gold and register as a Novice adventurer"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The gold counted out into the clerk's palm in a quiet clatter, and the man's fingers moved through it with the ease of someone who had counted this fee a thousand times. "Alaric," he said, writing it into the ledger in a firm hand, then a registry number beside it. "Novice, Glassmere branch. There, that's the paper done."

He waved Alaric around the counter's end to where a stub of dark crystal sat in a brass cradle on a side table, worn smooth at the top where a thousand hands had rested. "Palm on the stone. It only reads what's there — no cramming for it."

The crystal warmed under his hand and light moved inside it, faint and slow, like a lamp behind sea ice. The clerk peered at the glow, made a note on a slip. "F. Beginning of the road, no shame in it — everyone who's anyone started there too, whatever they claim at the taverns." He took the slip and the plate together to the counter's far end, where a small press stood, and Alaric heard the stamp come down twice.

What he handed back was a palm-sized plate of dark steel, the bronze emblem sharp on its face — sword, staff, shield — and NOVICE stamped beneath. He turned it over: Alaric's name, the hall's name, a registry number. The rim was bare. No notches yet.

"That's your plate. Don't lose it, don't lend it, don't sell it — people have tried all three, and it ends badly every time. It gets you into halls across the kingdoms, gets you paid, and marks you as Guild in places where that word opens doors or closes them, depending." The clerk slid the ledger shut. "That's you registered. Welcome to the Guild."

He nodded toward the notice boards on the far wall, where papers hung in neat rows behind glass-tacked frames. "Board's fresh this morning. Five postings for Novices. Read what suits you and come back to me if you want one."

The two bread-eating adventurers had gone quiet, watching him over their lunch with mild, unhurried interest.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · time +10 (narration) · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":565,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I hand the clerk twenty gold and register as a Novice adventurer.\"","who":["pc"],"about":["npc.clerk_glassmere"],"wi… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":95556,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:25; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

