# Digest 20261210-013026Z-nt_d_hunt (digest v3, Architektur-Naturtest)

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I pick Heavy Slash and Guard as my two skills.
*intent:* Complete creation with two legal starter skills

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
**Player:** I head into Glassmere and make for the Adventurers' Guild to register.
*intent:* Travel to the Guild and register as an adventurer

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head into Glassmere and make for the Adventurers' Guild"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The gate guards at Glassmere's south arch barely looked up — one of them was reading a letter, the other scratching a dog behind the ears — and then the city opened around him: slate roofs stacked against the morning light, the smell of sawn glass and woodsmoke off the grinding shops, and somewhere above it all, past the chimneys, the pale curve of the observatory dome. A stream ran along the right-hand lane, and he followed the traffic of porters and robed students toward the market square, where the dark green Guild emblem hung on an iron bracket over a low stone hall.

Inside it smelled of tallow and old paper. A woman was arguing quietly about a bounty at one end of the counter; two men in leather waited on the bench along the wall, boots dusty to the knee. A clerk with ink-stained cuffs and a notched plate on a thong around her neck came to the front desk and looked Alaric over — the plain sword at his hip, the heavy gear under his travel clothes.

"New sword, that's an easy guess." She set a blank sheet and a block of dark steel on the counter between them. "Adventurers' Guild, Glassmere branch. Twenty gold, once in your life. You get the plate, the hall rolls, and access to the board — contracts, dungeon notices, broker rates on monster parts. Don't confuse the plate with what you are: that's your standing with us. The stone at the back tells us what your strength actually measures, and that scale is the Guild's to read, not to give." She tapped the blank sheet once with a nail gone white at the edge. "Name and a mark on the sheet, twenty gold, and we step to the measuring stone. That's all there is to it."

She waited, the sheet between them.

**Extraction:** {"status":"failed","incomplete":true,"emergency":false,"repaired":false,"dropped":0,"error":"Remote completion is unknown. No automatic retry was sent.","calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.feral_dogs_on_the_verge_road","title":"Feral Dogs on the Verge Road","kind":"guild_contract","client":"Glassmere carter's guild","giver":null,"rank":"Novice","level":2,"qtype":"standard","payout_gol… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep","title":"Clear the Outer Grottos of Glimmerdeep","kind":"guild_contract","client":"Glassmere academy of magic","giver":null,"rank":"Novice","level":5,"qtype":… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_millward_farms_south_of_glassmere","title":"Cull one wolf at Millward Farms, south of Glassmere","kind":"guild_contract","client":"Millward Farms, south of Glassmere","giver":null,"… · quest.created {"quest":{"id":"quest.a_surveyors_compass_at_the_old_boundary_stone","title":"A Surveyor's Compass at the Old Boundary Stone","kind":"guild_contract","client":"Master Ellery Vance of the Glassmere academy of magic","give…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place.updated {"id":"loc.glassmere.umland","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,3]}]}} · place+ loc.glassmere.umland.millward_farms_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.millward_farms_south_of_glassmere","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.glassmere.umland.old_boundary_stone (site, parent loc.glassmere.umland) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I head into Glassmere and make for the Adventurers' Guild to register.\"","who":["pc"],"about":[],"witnesses":["pc"],… · pulse.outcome {"v":2,"turn":3,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.failed {"error":"Remote completion is unknown. No automatic retry was sent.","ms":5644}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

