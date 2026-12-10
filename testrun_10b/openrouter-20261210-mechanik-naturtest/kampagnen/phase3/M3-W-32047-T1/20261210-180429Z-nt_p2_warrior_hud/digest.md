# Digest 20261210-180429Z-nt_p2_warrior_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*intent:* Pick Warrior class in creation menu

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
*intent:* Finish character creation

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
**Player (via text):** I walk into Glassmere and head for the Adventurers' Guild to register.
*intent:* Enter town, find the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head for the Adventurers' Guild to register"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road gave way to cobbles at the western gate, where a toll-keeper in Glassmere's slate-blue livery waved travelers through with a nod and a yawn — the city levy evidently not collected at the gates on a market morning. Past the arch, the noise took over: cartwheels clattering over stone joints, a woman calling prices from a barrow of onions, somewhere behind the shopfronts the hiss and tap of a glazier's workshop. Glassmere smelled of pond water and hot sand, the mere itself glimpsed now and again between buildings, flat and grey-green with the observatory dome rising beyond it like a second sun gone pale.

The Guild hall stood where every traveler's tale put it: a squat stone building near the market square, dark green doors tall enough for a loaded cart, a bronze sword and staff crossed behind a shield worked into the lintel. Others had business there too — two women in hunting leathers comparing arrowheads on the steps, a boy hauling a barrel of sawdust through a side gate — and the doors let out a draft of candle-wax and ink whenever they swung.

Inside was cooler. The hall ran deep: a wide front desk with three clerks behind it, a notice board along the left wall thick with paper, benches to the right where a handful of adventurers waited or slept. A clerk looked up from her ledger — middle-aged, spectacles on a chain, the kind of face that had heard every opening line a novice could try.

The board drew the eye as much as anything. Five notices hung there from this morning, edges crisp, seals and reward lines facing out.

The clerk came to the counter rail and folded her hands.

"New face. Registration, or business?" She said it lightly, already reaching under the desk. "If it's registration — one-time fee of twenty gold, we stamp a plate on the spot, you're in the rolls before you're out the door. If it's the board, reading's free, taking work's not." She paused. "Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.spiders_in_the_old_slate_quarry","title":"Spiders in the Old Slate Quarry","kind":"guild_contract","client":"Slate-shed foreman Adric Mole","giver":null,"rank":"Novice","level":3,"qtype":"standard",… · quest.created {"quest":{"id":"quest.tusks_in_the_cider_orchards","title":"Tusks in the Cider Orchards","kind":"guild_contract","client":"Orchard-keeper Bess Flawn of the south farms","giver":null,"rank":"Novice","level":5,"qtype":"dan… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","title":"Clear the Outer Grottos of Glimmerdeep Grotto (level 1)","kind":"guild_contract","client":"the Academy of the Glassmere Trace","giver"… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","title":"Cull one wolf at the roadside verge and ditches along the north road outside Gla","kind":"guild_contr… · quest.created {"quest":{"id":"quest.a_herders_sickle_left_at_the_red_ford","title":"A Herder's Sickle Left at the Red Ford","kind":"guild_contract","client":"Ilma Skenn, hill herder","giver":null,"rank":"Novice","level":2,"qtype":"min…
**World events:** place+ loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","set":{"populations":[{"anchor":"arthropod","species":"quarry spider","levels":[1,3]}]}} · place+ loc.glassmere.umland.the_cider_orchards_and_hedgerows_of_the_south_farmsteads_in_the_glassmere_countryside (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_cider_orchards_and_hedgerows_of_the_south_farmsteads_in_the_glassmere_countryside","set":{"populations":[{"anchor":"boar","species":"hill boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_red_ford (site, parent loc.glassmere.umland) · REJECTED fact:guild_canon  · moved → loc.glassmere.guild_hall · time +15 (travel) · entity+ npc.clerk_glassmere_guild clerk middle-aged spectacles on a chain unfazed cl… · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · entity.updated {"id":"npc.clerk_glassmere_guild","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere_…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Registration, please." I pay the twenty gold fee.
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"Registration, please."},{"seq":2,"type":"pay","to":"npc.clerk_glassmere_guild","amount_gold":20,"for":"one-time registration fee","money":{"quote":"twenty gold"},"recipient_quote":"clerk","quote":"I pay the twenty gold fee"}]]
**Engine lines to narrator:** 1. REGISTERS — he asks to be registered and pays the fee at once (below). / 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Twenty gold." The clerk turned to a ledger and drew a line under an empty row. "Name for the rolls?"

She had the question half out before Alaric answered, and she wrote what he gave her, the nib scratching in the quiet hall — one of the sleeping men on the benches snorted and rolled over. Then she slid a shallow tray across the counter, and the fee went into it coin by coin, twenty in all, disappearing under her hands with the ease of long practice.

"Right. Through the arch, second door. Measuring crystal's in the back — can't stamp a plate without a reading."

The room behind the arch held little: a plinth, a cloth, and on the cloth a crystal the size of a fist, facets dull until Alaric's palm touched it. Then light moved inside it, a slow pale stir, and from somewhere deeper in the building a faint chime sounded, like a glass rung once. The crystal settled back to grey.

"F-rank." The clerk had followed him in, ledger under her arm, and made the note without ceremony. "That's your strength, not your standing — separate scale, don't let anyone confuse you on it. Standing's mine to give, and this—" she held it out between two fingers, "—is yours."

The plate was palm-sized dark steel, the Guild's crossed sword and staff stamped on the face, and on the back, freshly cut, his name, this hall, and a registry number. The rim sat smooth: no notches yet.

She waited while he took it, then led the way back to the counter. "Novice work only for now. Board's got five fresh ones up this morning, if you've the eye for it. Anything you take, bring it to me or my colleagues to close."

Somewhere behind him, at the desk's far end, a voice was working up to something. An older man in a bargeman's oilskin had been waiting his turn with a folded paper in his fist, and when the clerk stepped back he leaned past Alaric, paper held up.

"He's new — good. Maybe he's got young legs. Torrent took out the lower weir-stairs at Milford Bend two nights back, and my boys won't go into the culvert after the tools the flood took down there. It's the third time this year the water's —"

"Berrin." The clerk's voice had the flat patience of a woman who had heard this story before. "The board…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"… · object.created {"object":{"id":"obj.t8.berrins_folded_paper","name":"Berrin's folded paper","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.guild_hall"},"marks":[],"for_quests":[],"source…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · entity+ npc.berrin Berrin · scene.entered {"id":"npc.berrin","band":null} · fact.asserted {"fact":{"id":"f.npc_berrin.occupation.e81f87b9.t4","s":"npc.berrin","p":"occupation","o":"bargeman","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · place+ loc.glassmere.milford_bend (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.milford_bend","set":{},"report":{"by":"npc.berrin","how":"told","where":"on the river; its lower weir-stairs and a culvert were damaged by a flood two nights back","turn":4,"minute":555}} · thread.set {"thread":{"id":"thread.t4.1","text":"Berrin wants someone with young legs to go into the culvert at Milford Bend after the tools the flood took down there; Torrent took out the lower weir-stairs two nights back, third t… · knowledge.gained {"who":"npc.berrin","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":555} · memory.recorded {"memory…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]","Berrin[npc.berrin]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I look over the notice board and read the five posted contracts, including Berrin's culvert job at Milford Bend.
*intent:* Read the board and pick a novice-suitable contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I look over the notice board and read the five posted contracts, including Berrin's culvert job at Milford Bend."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Spiders in the Old Slate Quarry** (4) · counts: grown spider kind, level 1+, killed in his fights anywhere in Glassmere countryside · 4 kills total · reported individuals L1–3…

**Narrator:** The notices were written in the same clerk's hand, or hands — a plain, practical script, reward lines boxed at the bottom.

The first was a hunt: pale spiders, four of them, in the old slate quarry east of the city. Seventy gold, posted by the quarry foreman. The second promised more — a hundred and forty for two hill boars raiding the cider orchards south of town — but the report line said the beasts ran big, level four and better, and the paper made no apology about it. The third was dungeon work: the outer grottos of Glimmerdeep, fifty gold from the academy that held the cleft, with a dry note that groups and stronger foes were possible. The fourth was short and small: one wolf along the north road verges and ditches, thirty gold from the carters' yard. The fifth asked nothing killed at all — a hill herder named Ilma Skenn had left her sickle wrapped in sacking on the far bank of the Red Ford before the spring rise, and wanted it found and brought back to this hall. Forty-five gold.

Behind him, Berrin's folded paper still sat on the counter. "Well?" the bargeman said, to the clerk more than anyone. "Does it go up, or do I stand here all morning?"

"It goes up when I've a spare moment to copy it fair," the clerk said, unbothered, stamping something at the desk's far end. "The board's not a private door, Berrin."

He muttered something about water that waited for no paperwork.

The notices hung in their row, crisp, unclaimed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere_guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.spiders_in_the_old_slate_quarry","quest.tusks_in_the_cider_orchards","quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","quest.cull_one_wolf_at_the_…
**World events:** place.updated {"id":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Spiders in the Old Slate Quarry"… · place.updated {"id":"loc.glassmere.umland.the_cider_orchards_and_hedgerows_of_the_south_farmsteads_in_the_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Tusks in the … · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Outer Grottos of Glimmerdeep Grotto (level 1)","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one wolf at the roadside… · place.updated {"id":"loc.glassmere.umland.the_red_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Herder's Sickle Left at the Red Ford","turn":5,"minute":555}} · fact.asserted {"fact":{"id":"f.t5.m10.d1.1","s":"npc.clerk_glassmere_guild","p":"agenda","o":"none","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":10… · REJECTED fact:anchor_first_contact  · fact.asserted {"fact":{"id":"f.t5.m10.d3_2.1","s":"npc.berrin","p":"agenda",…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]","Berrin[npc.berrin]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I take the level-1 wolf cull contract from the board and tell the clerk it's accepted.
*intent:* Accept novice contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","quote":"I take the level-1 wolf cull contract from the board and tell the clerk it's accepted."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one wolf at the roadside verge and ditches along the north road outside Gla" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's wolf at the roadside verge and ditches along the north road outside Glassmere is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The wolf, then." The clerk pulled the notice from the board, copied a line into her ledger, and reached under the counter for a slip of pale paper. She filled in his registry number, pressed the Guild's seal into wax at the corner, and held it out. "Contract's yours. One wolf, killed by your hand in the countryside hereabouts — the north road's just where the beast was seen, you understand, you won't find me checking ditches for your exact footprints. Bring the slip back when it's done and the seal turns ready."

She flipped her ledger shut. "Thirty gold at this desk. Not before, mind — I've paid out on 'nearly' once in my career and only once."

Berrin had leaned in to watch the stamping, arms folded inside his oilskin. "A wolf, is it. Water's worse than wolves, young man. Wolves don't drown you, they just —" he chewed his lip, "—well. They do the other thing. Anyway. When you've wet your feet on that, ask for Berrin at the barge moorings. Culvert work. Pays proper." He said it to the room in general, gathered his folded paper, and shuffled toward the door as the clerk called after him that she'd have his notice copied fair by noon.

The hall went on around the business: one of the sleeping men woke, swore at the light, and left; the boy with the sawdust barrel came through the arch and swept under the board.

The slip in Alaric's hand showed the seal at its corner, dark and unlit. The notice's copy stayed on the counter: a wolf working the verges and ditch-lines along the north road, seen twice this week by carter's men at dusk, one sheep gone from a fold two nights back. Fresh sign in the wet ditches, the note said, easy to track if one took the trouble.

Morning outside the green doors. The north road left Glassmere by the same gate Alaric had come in, running off toward the hills.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","name":"Guild contract slip: Cull one wolf at the roadside verge and ditches along the north road outside …
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","s":"pc","p":"accepted_contract","o":"Cull one wolf at the roadside verge and ditches along the n… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","stance":"knows","source":"witnessed","turn":6,"minute":555} · knowledge.gained {"who":"npc.berrin","about":"f.pc.accepted.quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","stance":"knows","source":"witnessed","turn":6,"minute":555} · scene.left {"id":"npc.berrin"} · entity.updated {"id":"npc.berrin","set":{"at":"loc.glassmere.guild_hall","away":{"where":null,"since":555}}} · thread.set {"thread":{"id":"thread.t4.1","text":"Berrin wants someone with young legs to go into the culvert at Milford Bend after the tools the flood took down there; Torrent took out the lower weir-stairs two nights back, third t… · fact.asserted {"fact":{"id":"f.t6.m12.d5_3.1","s":"npc.clerk_glassmere_guild","p":"said","o":"she will have Berrin's notice copied fair by noon","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard… · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take …
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I shoulder my gear, pick up Berrin's folded paper from the counter, and head out through the gate onto the north road toward the wolf's verge and ditch-lines.
*intent:* Travel to the north road hunting grounds for the wolf contract

**Plan:** [[{"seq":1,"type":"take","object":"obj.t8.berrins_folded_paper","qty":1,"quote":"pick up Berrin's folded paper from the counter"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"head out through the gate onto the north road toward the wolf's verge and ditch-lines"}]]
**Engine lines to narrator:** 1. TAKES — Berrin's folded paper along. / 2. GOES — to the roadside verge and ditches along the north road outside Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Berrin had not got three steps toward the door before Alaric's hand closed on the folded paper's corner.

The bargeman turned, saw what he'd picked up, and jabbed a finger at him. "Aye — that one. Milford Bend, ask for Berrin at the moorings. You read it when it suits." He pushed out through the green doors into the morning, still grumbling about water.

The gate let Alaric out among carts and market noise; the north road ran through it all, past the last bake-house ovens still pulling loaves, past a knife-grinder's wheel throwing sparks, until the houses thinned to garden plots and then to hedgerows. The morning was grey and mild, dews still hanging in the grass. Somewhere off to the east, the slate quarry's pale scar showed against the hills. A hay wain overtook him at a walk and left him in a small cloud of dry chaff.

An hour's easy walking put the road where the notice meant it: low fields to either side, the verge narrowed to a wet green strip, and the roadside ditches running full with last night's rain. A fold of sheep stood in the near pasture, bleating at nothing in particular — no shepherd visible from the road, though a dog barked twice, far off, at the far side of the field.

The ditch-bottoms here held their tracks plainly enough where the mud was soft: the paired prints of a big dog's stride, longer than any dog's, pressed deep along the bank where the animal had come down to drink and gone up again. Tufts of coarse wool caught on the hawthorn at the ditch's lip, one tuft still bloody. The prints ran two ways along the road's length — south toward Glassmere, and north toward a low stone bridge standing out against the hedgerows.

The verges went quiet in both directions, the morning damp sinking everything to a hush.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t8.berrins_folded_paper","to":{"entity":"pc"}}
**World events:** entity.updated {"id":"npc.clerk_glassmere_guild","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere · place.updated {"id":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t7.m14.d4.1","s":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside","p":"shows","o":"fresh wolf tracks along the ditch banks, two ways, and bloody wool tufts on the hawtho… · thread.set {"thread":{"id":"thread.t7.1","text":"Wolf tracks run south toward Glassmere and north toward a low stone bridge along the north road","kind":"sign","status":"open","since":{"turn":7,"minute":615},"updated":{"turn":7,"mi… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":615,"text":"the roadside verge and ditches along the north road outside Glassmere: {pc}: \"I shoulder my gear, pick up Berrin's folded paper from the counter, and head out … · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3740,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","atName":"the roadside verge and ditches along the north road outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere (the roadside verge and ditches along the north road outside Glassmere < Glassmere countryside); d0 09:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I follow the wolf tracks north along the ditch toward the stone bridge, keeping my eyes on the muddy banks for sign.
*intent:* Track the wolf toward the bridge

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the low stone bridge along the north road"},"after":null,"guide":null,"alone":true,"quote":"I follow the wolf tracks north along the ditch toward the stone bridge"},{"seq":2,"type":"activity","kind":"search","what":"sign on the muddy banks along the wolf tracks","minutes":null,"until":null,"quote":"keeping my eyes on the muddy banks for sign"}]]
**Engine lines to narrator:** 1. GOES — to the low stone bridge along the north road, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES sign on the muddy banks along the wolf tracks for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 15) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The tracks north stayed honest. Half a mile of ditch-walking, boots sinking at the green edges, and the prints told their story plainly enough: the wolf came down to drink most nights, padded the bank a while, and once had stood a long moment where the wool clung to the hawthorn — the mud there was churned, the print of it sunk deeper than the rest, wool dragged along the grass blade-tops for a yard.

The verge narrowed toward the bridge. The stone was old and furred with moss on its downstream face, a single arch over a stream that ran quick and brown with the recent rain, willows crowding both banks. Where the ditch met the stream, the story finished itself: the wolf's tracks came down through the culvert under the road — and there, in the flat mud of the streambank, a daybed. Grass pressed flat in an oval the length of a big dog, a second one beside it smaller and older, tufts of grey-brown hair caught in the willow roots, a scatter of bones washed half-clean — a sheep's shank, split for the marrow, and the small skull of a hare.

One of the flattened patches was still warm with recent rain-smell, nothing more, but the hair in the roots came away fresh when Alaric touched it, and the flies had not found the hare's remains yet.

The stream ran shallow under the arch, gravelly and loud. The willows on the far bank made a dark screen, and the sheep pasture lay a few hundred paces back up the slope behind him. Upstream, the ground rose to a tumble of grey boulders and gorse; downstream, it flattened toward meadow, the water spreading quiet.

Two beds, and one of them slept in twice — the beast would be back, or was near.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"sign on the muddy banks along the wolf tracks","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":15,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_road…
**World events:** place+ loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (site, parent loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere) · moved → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road · time +15 (travel) · fact.asserted {"fact":{"id":"f.t8.m16.d4.1","s":"the wolf of the verge","p":"keeps_a_daybed","o":"in the flat streambank mud at the culvert under the low stone bridge: two pressed grass beds, one reused, fresh grey-brown hair in the w… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.1","text":"The wolf tracks ran through the culvert to a reused daybed at the streambank under the low stone bridge: the beast will return or is near.","kind":"sign","status":"open","since":{"tu… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":650,"text":"the low stone bridge along the north road: {pc}: \"I follow the wolf tracks north along the ditch toward the stone bridge, keeping my eyes on the muddy banks fo… · pulse.outcome {"v":2,"turn":8,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms"…
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere (the roadside verge and ditches along the north road outside Glassmere < Glassmere countryside) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 10:15 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I draw my sword, find a good spot of cover near the daybed among the willow roots, and settle in to wait for the wolf's return.
*intent:* Ambush the wolf at its daybed

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"cover near the daybed among the willow roots"},"quote":"find a good spot of cover near the daybed among the willow roots"},{"seq":2,"type":"activity","kind":"wait","what":"for the wolf's return at the daybed","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"settle in to wait for the wolf's return"}]]
**Engine lines to narrator:** 1. MOVES — to cover near the daybed among the willow roots, within the low stone bridge along the north road: he stays at the low stone bridge along the north road; no other place is reached by this step. / 2. WAITS for the wolf's return at the daybed for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The willow roots gave him a low wall of gnarled wood and shadow, close enough to the daybed that its pressed grass lay clear before him, the stream loud enough at his back to cover small sounds. He settled with the sword across his knees, gravel shifting once under his boot and then still.

The waiting did what waiting does. Water ran. A willow leaf came down the current, turned, and went under the arch. Somewhere up the slope a dog barked again — the shepherd's, perhaps, working the flock — and fell quiet. A moorhen picked its way along the far bank, saw him or saw something it disliked, and exploded away downstream with a clatter of wings that had him gripping the hilt. After that, only the water again, and the drip of last night's rain coming off the willow leaves.

An hour passed. The dew dried off the grass. Then, a while into the second hour, the flies changed.

They lifted in a thin column from the hare's remains, circled, and settled again — and the reason walked into view on the far bank, upstream among the gorse and boulders: a grey-brown shape coming down through the rocks on light, deliberate paws, head low, taking its time the way an animal does when it owns its ground. Bigger than any farm dog. It reached the shallows where its tracks had told its drinking story, put its nose down within a hand's length of its own prints from the night before, and lifted its head.

It had winded him. The look it gave the willow roots was flat and steady, ears forward, hackles starting at the shoulders — and it did not bolt. It stood on the gravel with the water pulling at its legs, weighing him, and its weight shifted forward onto its front feet.

The sword was in his hand and the wolf was coming.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED line:schema  · entity+ mon.c1 grey-brown, bigger than any farm dog, he c1 · scene.entered {"id":"mon.c1","band":null} · entity.updated {"id":"mon.c1","set":{"habitat":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.c1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","… · scene.position {"id":"mon.c1","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t9.m18.d5_3.1","s":"mon.c1","p":"winded","o":"Alaric hidden at the willow roots","since":{"turn":9,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · time +85 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":735,"text":"the low stone bridge along the north road: {pc}: \"I draw my sword, find a good spot of cover near the daybed among the willow roots, and settle in to wait for … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2225,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 10:50 → d0 12:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["grey-brown, bigger than any farm dog, he*[mon.c1]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I meet its charge, step in and swing my sword at the wolf.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.c1","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.c1","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Wolf A is at SHORT; Basic Attack reaches ENGAGED at most and no moveme…
*intent:* Close to ENGAGED and attack the wolf

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.c1","quote":"I meet its charge, step in"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.c1","quote":"swing my sword at the wolf"}]]
**Engine lines to narrator:** 

**Narrator:** It came across the stream at the charge, low-headed, gravel spraying under its hind legs — and it was fast, faster than its easy drinking walk had promised. The sword came up off his knees and he was on his feet with the first snap already at him.

Teeth took him above the knee of his leading leg, a hard pinch through armor leather, and he felt the pull of it as the beast threw its weight into the hold. He answered with a two-handed cut that came down across its shoulder and neck, and the blow told — a heavy, wet impact, hide splitting, the wolf's whole body knocked sideways by it. It held anyway, jaws worrying at the leather, and got a second bite in, worrying the same spot, its growl a deep rattle through its clenched teeth.

He wrenched his leg free and the wolf came off a pace, and now they saw each other plainly at arm's length: the grey-brown brute with a dark gash laid open from shoulder to neck, breath coming hard and wet through its teeth, sides heaving. Blood ran dark on its foreleg and dripped from its chin — some of it his, some its own. It swayed once on its feet, hacked deep and near spent, but it stayed square to him, hackles up, lips peeled back, still game.

The stream ran loud behind them both. The wolf's hindquarters trembled, gathering.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t10","phase":"ACTIVE","round":2,"order":["mon.c1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank":"F","c… · resource.changed {"id":"pc","resource":"hp","value":81} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** scene.awareness {"id":"mon.c1","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1271,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 12:15 → d0 12:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 81 xp 0 lvl 1; present ["grey-brown, bigger than any farm dog, he*[mon.c1]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I cut the wolf down with a Heavy Slash.
*HUD:* {"steps":[{"step":"select-target:mon.c1","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["select-skill:warrior.heavy_slash"],"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"}],"problem":null}
*intent:* Finish the wolf with Heavy Slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.c1","quote":"I cut the wolf down with a Heavy Slash."}]]
**Engine lines to narrator:** 

**Narrator:** The wolf gathered, and Alaric did not wait for it. He stepped in and put his weight behind the blade, a full two-handed stroke that came down on its neck as it launched.

The cut went deep. The sword bit through hide and meat and struck bone, and the wolf's charge died in the air beneath it. It pitched forward onto the gravel, slid a half-length along the wet stones, and its hind legs scrabbled once, twice, then went still. Its head lay across the shallow edge of the stream, jaw slack, and the brown water ran around its muzzle and carried what it carried away downstream.

Then there was only the noise of the water again, and his own breathing, and the sting above his knee where the leather had kept the worst of it out.

He stood a moment with the sword hanging until his arm let him lower it. The gash on the beast ran from shoulder to the place the blade had ended, blood welling slow out of a body no longer moving it anywhere. Bigger than any farm dog, close up, and it had come to the death game to the last.

Something small and swift had already been done with the taking of it — the pelt and the fangs went to the pouch without ceremony, the way of it, and the fight was over before midday was.

The stream ran. Up the slope behind him the shepherd's dog barked once more, distant, at nothing. The dead wolf lay at the foot of the bridge's arch, and the contract behind it was done in deed, whatever the Guild at Glassmere would make of the telling.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.c1","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Wolf A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:warrior.heavy_slash"} · encounter.ended {"id":"enc.t10","summary":{"defeated":["mon.c1"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":5… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"enc.t1… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"enc.t1… · quest.ready {"id":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","note":"The wolf is…
**World events:** fact.asserted {"fact":{"id":"f.mon.c1.status.t11","s":"mon.c1","p":"status","o":"dead","since":{"turn":11,"minute":735},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t10"}}} · knowledge.gained {"who":"pc","about":"f.mon.c1.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":735} · memory.recorded {"memory":{"id":"m.enc.t10","turn":11,"minute":735,"text":"Fight at the low stone bridge along the north road: {pc} (Basic Attack, Heavy Slash) vs the grey-brown, bigger than any farm dog, he — killed.","who":["pc","mon.… · entity.updated {"id":"mon.c1","set":{"looted":"enc.t10"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2488,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 12:15 → d0 12:15; gold 30 hp 81 xp 0 lvl 1 → gold 30 hp 81 xp 60 lvl 1; present ["grey-brown, bigger than any farm dog, he*[mon.c1 dead]"]
**Player's next observation:** WORLD TAKEOVER INCOMPLETE warning appeared again — the engine still gave valid results; watch for oddities.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I sheathe my sword and head back to the Guild hall in Glassmere to turn in the wolf contract.
*intent:* Travel to the Guild and turn in the wolf cull

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back to the Guild hall in Glassmere"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","partial":null,"quote":"to turn in the wolf contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Cull one wolf at the roadside verge and ditches along the north road outside Gla": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The road back gave him the fields and the north gate, and the city's midday traffic carried him along into it: carts, apprentices with slate satchels, a woman arguing prices at a fish stall. Nothing troubled the walk. He came up the Guild steps smelling of stream water and old blood, one thigh still carrying the ache of the bite.

Inside, the hall was doing its midday trade. The clerk looked up from her ledgers and then looked longer, at the leg of his clothes and the state of him.

"You got it, then." She was already drawing a slip toward her across the counter. "The verge wolf. Off the north road."

He set what the slip needed on the counter — the READY seal, the paper — and she read it, glanced at him once more, and stamped. The seal went over to COMPLETED with a small grind of the little press.

"That's thirty gold, cull confirmed." She counted the coins out onto the counter in two stacks, and they were his to take. "Done before some of the veterans have finished their breakfast. Well fought, I suppose."

The coins went to his pouch, and there was the small ritual of the thing being over — the slip filed, the ledger line drawn.

She was stamping the last of it when she nodded at the board by the wall. "Nothing else in for you unless you want it. Spiders at an old slate quarry, boar up at the cider orchards, and there's Glimmerdeep if you're feeling ambitious — the grotto's outer grottos, level one, crystal culled by the morning's walk north of here." She shrugged. "Whatever suits."

The hall went on around its own business.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Cull one wolf at the roadside verge and ditches along the north road outside Gla","quest":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_gla… · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Cull one wolf at the roadside verge and ditches along the north road outside Gla","quest":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_o… · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","s":"pc","p":"completed_contract","o":"Cull one wolf at the roadside verge and ditches along the… · REJECTED coin.gift:guild_payout  · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.completed.quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","stance":"knows","source":"witnessed","turn":12,"minute":795} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":795,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I sheathe my sword and head back to the Guild hall in Glassmere to turn in the wolf contract.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3172,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 12:15 → d0 13:15; gold 30 hp 81 xp 60 lvl 1 → gold 60 hp 81 xp 75 lvl 2; present ["clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** HUD XP 75/200 and level 2 differ from engine result's 60/100; HUD says 90 max HP vs engine 85. 5 free stat points are showing.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "The spiders at the old slate quarry — what's the pay and the job exactly?" I ask the clerk, and take another look at the board.
*intent:* Ask about the next contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"take another look at the board"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Spiders in the Old Slate Quarry** (4) · counts: grown spider kind, level 1+, killed in his fights anywhere in Glassmere countryside · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Sla…

**Narrator:** The clerk pushed her spectacles up her nose. "Seventy gold for it. Four of the pale spiders, the web-spitting kind that have moved into the old quarry workings in the hills east of the city — a shed foreman, Adric Mole, put up the coin because they've made webs of his ladderways and taken a bite out of two of his men already." She tapped the counter. "Four killed in your own fights anywhere in the Glassmere countryside counts, as long as they're the grown ones. Only mind: the count is four, not one at a time. They keep company, spiders like that, and a cluster of them will come at once."

She let him turn to the board, and it stood much as before — the same notices in their same places: the boars up at the cider orchards, Glimmerdeep's outer grottos under the academy's seal, the herder's sickle at the Red Ford, and Berrin's culvert paper among them. Nothing had gone up or come down since the morning.

"Anything else on it?" she asked, when he came back around.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.spiders_in_the_old_slate_quarry","quest.tusks_in_the_cider_orchards","quest.clear_the_outer_grottos_of_glimmerdeep_grotto_level_1","quest.a_herders_sickle_left…
**World events:** fact.asserted {"fact":{"id":"f.t13.m26.d2.1","s":"npc.clerk_glassmere_guild","p":"manner","o":"gives straightforward, practical answers about contracts at the counter","since":{"turn":13,"minute":795},"until":null,"visibility":"public… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":795,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"The spiders at the old slate quarry — what's the pay and the job exactly?\" I ask the clerk, and take another lo… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":21332,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:15 → d0 13:15; gold 60 hp 81 xp 75 lvl 2 → gold 60 hp 81 xp 75 lvl 2; present ["clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I take the spiders in the Old Slate Quarry contract and head east toward the old quarry workings to hunt the web-spitting spiders.
*intent:* Accept spider contract and travel to the quarry

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.spiders_in_the_old_slate_quarry","quote":"I take the spiders in the Old Slate Quarry contract"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","needs":1,"quote":"head east toward the old quarry workings to hunt the web-spitting spiders"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Spiders in the Old Slate Quarry" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown spider kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's pale web-spitting quarry spiders at the abandoned slate quarry workings in the hills east of Glassmere is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in. / 2. GOES — to the abandoned slate quarry workings in the hil…

**Narrator:** "Four grown ones, seventy gold." The clerk pulled a fresh slip toward her, wrote the line, and pressed the Guild seal into it. "There. Active to you." She held it out across the counter. "Kill them where you find them, in your own fights — the count is what matters, not the place. Bring the slip back to this desk or any other and it pays out."

The slip went into his pouch with the wolf pelt, and he went out through the hall's afternoon traffic and east along the road.

The way ran through hedged farmland at first, then the hedges thinned and the ground rose into grey hills where little grew but grass and gorse. Carts passed him twice going the other way, laden with cut slate, and once he flushed a hare out of the ditch, which bolted and was gone without consequence. The sun sat past its height and began to lean west. His thigh complained on the climbs.

The workings announced themselves before he saw them: a pale scar on the hillside ahead, terraces of exposed grey rock stepped up the slope like stairs for giants. Then the detail came with the nearness — the tramway cut going in, rusted rails, the sheds at the quarry floor with their roofs of slate, and over everything a sheen of web.

Not the neat round webs of garden spiders. These were sheets and funnels of pale silk, thick as sackcloth in places, strung from the shed eaves to the slate heaps, draping the ladderways, closing the dark mouth of one of the upper adits altogether. A fair amount of it looked older and grey with dust; some, near the largest shed, was fresh and white.

Silence up close, too. No chipping, no wheelbarrow, no voices — only wind over the terraces and, somewhere in the shed, a slow creak of a door moving on its hinges.

The rails ran toward the nearest shed. Webs crossed the ground between here and there, and nothing yet had moved in any of them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.spiders_in_the_old_slate_quarry","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.spiders_in_the_old_slate_quarry","name":"Guild contract slip: Spiders in the Old Slate Quarry","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.spiders_in_the_old_slate_quarry","s":"pc","p":"accepted_contract","o":"Spiders in the Old Slate Quarry","since":{"turn":14,"minute":795},"until":null,"visibility":"public","importance":… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.spiders_in_the_old_slate_quarry","stance":"knows","source":"witnessed","turn":14,"minute":795} · moved → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere · place.updated {"id":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","set":{"known":"visited","visited":{"turn":14,"minute":795}}} · time +60 (travel) · thread.set {"thread":{"id":"thread.t14.1","text":"Fresh white webbing near the largest shed and a slow creak of a door inside it: something may be moving in the shed at the abandoned slate quarry workings.","kind":"sign","status":"… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":855,"text":"the abandoned slate quarry workings in the hills east of Glassmere: {pc}: \"I take the spiders in the Old Slate Quarry contract and head east toward the old q… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":65…
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","atName":"the abandoned slate quarry workings in the hills east of Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere (the abandoned slate quarry workings in the hills east of Glassmere < Glassmere countryside); d0 13:15 → d0 14:15; gold 60 hp 81 xp 75 lvl 2 → gold 60 hp 81 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I draw my sword and follow the rails toward the largest shed, stepping carefully over the webs and watching for anything that moves.
*intent:* Search the shed for the web-spitting spiders

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the largest shed, following the rails"},"mark":"thread.t14.1","relation":null,"after":null,"guide":null,"alone":null,"quote":"I draw my sword and follow the rails toward the largest shed, stepping carefully over the webs and watching for anything that moves."}]]
**Engine lines to narrator:** 1. MOVES — to the largest shed, following the rails, within the abandoned slate quarry workings in the hills east of Glassmere: he stays at the abandoned slate quarry workings in the hills east of Glassmere; no other place is reached by this step.

**Narrator:** The rails took him down the tramway cut at a careful pace, the sword out and low, and the webs taught him where to put his boots. Where the silk crossed the ground it sagged under his first deliberate touch — old, dusty, spineless — and where it was fresh it tore with a sound like wet cloth and left threads on his cuff that clung. He gave the ladderways and the draped heaps a wide berth, watching instead the dark gaps under the slate heaps, the shed eaves, the still air between the wires. His breath was loud in the quiet. Once something ticked twice in the rocks above him and stopped, and did not come again, and he stood with the blade up until the wind was the only sound, then went on.

The largest shed sat at the quarry floor's far end, a long barn of a thing, roofed in slate, its big doors half-open and webbed over like a net. The silk near it was the fresh stuff — thick white sheets run from the doorsill to the rail bed, gummed ropes across the doorway itself, and here and there on the pale grey of it darker lumps that had once been beetles and one small bird.

The creak of the hinge came again from inside. Then, under it, a dry scrabbling on stone — and it stopped the moment his boot crushed a strand of web at the threshold.

Silence. The kind that listens.

He stood at the gap between the doors, sword up, and the light through the split doors fell into a long shadowed interior — slate stacks, a rusted crane arm, web sheets sagging between the rafters like shrouds. Somewhere in that dark, close by the sound of it, something heavy shifted on the stone floor, and the shifting did not sound like anything small.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.crquarryspiderbig unseen, heavy shifting body inside the l cr.quarry… · scene.entered {"id":"mon.crquarryspiderbig","band":null} · entity.updated {"id":"mon.crquarryspiderbig","set":{"habitat":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.crquarryspiderbig","set":{"anchor":"arthropod","profile":{"model":"creature","anchor":"arthropod","body_plan":"Arthropod / insectoid","level":2,"rank":"F","type":"normal","max_hp":29,"atk":10,"def":3,"mdef":0,… · scene.position {"id":"mon.crquarryspiderbig","band":"SHORT","cover":"full"} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t14.1","text":"Inside the largest shed: fresh web sheets from doorsill to rail bed, gummed ropes across the doorway, and something heavy shifting on the stone floor close to the door — the scrabbl… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":865,"text":"the abandoned slate quarry workings in the hills east of Glassmere: {pc}: \"I draw my sword and follow the rails toward the largest shed, stepping carefully o… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2632,"repa…
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","atName":"the abandoned slate quarry workings in the hills east of Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere (the abandoned slate quarry workings in the hills east of Glassmere < Glassmere countryside) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere (the abandoned slate quarry workings in the hills east of Glassmere < Glassmere countryside); d0 14:15 → d0 14:25; gold 60 hp 81 xp 75 lvl 2 → gold 60 hp 81 xp 75 lvl 2; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** I step into the shed and start the fight against the spider near the door.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.crquarryspiderbig","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Begin the combat and target Quarry Spider A

**Plan:** [[{"seq":1,"type":"go","to":{"new":"into the largest shed"},"quote":"I step into the shed"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.crquarryspiderbig","quote":"start the fight against the spider near the door"}]]
**Engine lines to narrator:** 

**Narrator:** The doors stood a hand's width apart, and the gap gave him a slice of the shed's inside — rail bed, the legs of the rusted crane, the near edge of a slate stack — and beyond that, dark. The web sheets hung across that slice of view in grey layers, and behind them the interior pooled into black under the sagging shroud-silk between the rafters.

The shifting came again while his blade was still coming up. It was low and heavy, a drag of chitin over stone somewhere behind the nearest slate stacks, and it moved as he listened — a body-width toward the wall, then stillness. Where the sound had been there was nothing to see. Slate, silk, shadow. Whatever it was, the stacks and the hung sheets had it wholly, and the doorway light fell short of it by several paces.

His sword stood ready at nothing. The spider — if that was the weight making the floor tick — held still behind its cover, and no line from him to it ran clear.

The fresh silk across the threshold trembled once with the air his own movement had stirred, then hung dead still. From deeper in the dark, past where the heavy thing waited, came a different sound: a quick, light patter of many legs, faint, over stone, and then that too stopped.

He stood at the gap between the doors, sword up, the fight unstarted.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.moncrquarryspidersmall a light, quick patter of many legs deepe mon.crqua… · scene.entered {"id":"mon.moncrquarryspidersmall","band":null} · entity.updated {"id":"mon.moncrquarryspidersmall","set":{"habitat":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.moncrquarryspidersmall","set":{"anchor":"arthropod","profile":{"model":"creature","anchor":"arthropod","body_plan":"Arthropod / insectoid","level":2,"rank":"F","type":"normal","max_hp":29,"atk":10,"def":3,"mde… · scene.position {"id":"mon.crquarryspiderbig","band":"SHORT","cover":"full"} · scene.awareness {"id":"mon.crquarryspiderbig","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1463,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","atName":"the abandoned slate quarry workings in the hills east of Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere (the abandoned slate quarry workings in the hills east of Glassmere < Glassmere countryside) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere (the abandoned slate quarry workings in the hills east of Glassmere < Glassmere countryside); d0 14:25 → d0 14:25; gold 60 hp 81 xp 75 lvl 2 → gold 60 hp 81 xp 75 lvl 2; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via mixed):** I push the doors wide and step in, closing on the spider behind the slate stacks.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true}],"looks":null,"problem":null}
*intent:* Close to full cover to get line of sight on Quarry Spider A

**Plan:** [[{"seq":1,"type":"go","to":{"new":"inside the largest shed"},"quote":"I push the doors wide and step in"},{"seq":2,"type":"move","dir":"closer","target":"mon.crquarryspiderbig","sprint":null,"quote":"closing on the spider behind the slate stacks"}]]
**Engine lines to narrator:** 1. GOES — to inside the largest shed, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. MOVES — one step closer to Quarry Spider A (SHORT → ENGAGED): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The doors went wide with a groan of old iron and a burst of tearing silk, and daylight poured in past him along the rail bed. The shroud-silk high between the rafters swung at the draft. Slate stacks, the crane's rusted arm, a low row of empty ore carts furred grey with web — the shed gave itself up to the light in one slow reveal, and nothing in it moved.

He went in anyway, sword up, boots finding the bare gaps between webbed stones, and worked along the near face of the first slate stacks. His own shadow slid over the silk ahead of him. The heavy thing had gone silent since the threshold, and silence from something that heavy was its own answer: it was holding still, and it knew he was coming.

Rounding the stack's end he found it.

Grey-brown, low to the stone, its body bigger than any farm dog's and bristled at the joints, it stood wedged in the narrow alley between two slate stacks, and the pale sheets strung across that alley were its work — he could see the spinnerets, the fresh white rope still gummed to a strand it had been running when he crushed the web outside. Eight eyes took the light and gave it back flat and dull. It had stopped mid-work to face him, front legs raised off the stone, and as his shadow crossed its alley it shifted its weight back onto its hinder legs and opened its mouthparts with a dry click.

Four paces of dark alley floor lay between them, webbed ankle-deep. Behind it, deeper in the shed's black end, the light patter of small legs started again and stopped.

His blade came level. The spider's foremost leg touched down, and it gathered itself.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crquarryspiderbig","band":"ENGAGED","cover":"full"} · REJECTED answer:schema  · place+ loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (interior, parent loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere) · entity.updated {"id":"mon.crquarryspiderbig","set":{"left":{"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","minute":865,"turn":17,"leg":false}}} · entity.updated {"id":"mon.moncrquarryspidersmall","set":{"left":{"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere","minute":865,"turn":17,"leg":false}}} · moved → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings · time +15 (travel) · scene.entered {"id":"mon.crquarryspiderbig","band":"MEDIUM"} · scene.entered {"id":"mon.moncrquarryspidersmall","band":"MEDIUM"} · fact.asserted {"fact":{"id":"f.t17.m34.d6.1","s":"mon.crquarryspiderbig","p":"lurks","o":"wedged in the narrow webbed alley between two slate stacks, holding still until he comes","since":{"turn":17,"minute":880},"until":null,"visibil… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":880,"text":"the largest shed of the slate quarry workings: {pc}: \"I push the doors wide and step in, closing on the spider behind the slate stacks.\"…
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere (the abandoned slate quarry workings in the hills east of Glassmere < Glassmere countryside) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:25 → d0 14:40; gold 60 hp 81 xp 75 lvl 2 → gold 60 hp 81 xp 75 lvl 2; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall]"]
**Player's next observation:** Combat refused earlier only for full cover; engine now shows A ENGAGED. HUD lacks an attack key; using my own words.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** I strike at Quarry Spider A with a basic attack.
*HUD:* {"steps":null,"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack","aim:mon.crquarryspiderbig"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Attack Quarry Spider A now that line of sight is open

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.crquarryspiderbig","quote":"I strike at Quarry Spider A with a basic attack."}]]
**Engine lines to narrator:** 

**Narrator:** His blade came up and his arm was already setting for the cut — and the cut had nothing to reach. Four paces of webbed alley lay between him and the thing, and a sword's length would not cross them. The stroke died before it began, his weight rocking back onto his heel as he checked it, and the fresh silk at his ankles pulled at his boot like a hand.

The spider saw the intention if not the strike. Its front legs came down flat, and it flowed a body-width deeper into the alley, chitin scraping stone, until the shadow of the slate stacks took its grey bulk almost whole. Eight flat eyes still caught what light leaked in. It held there at the edge of the dark, out of his reach by two clear paces, mandibles clicking softly, patient as stone.

Behind it, deeper in the shed, the light patter of small legs started up again — quicker this time, moving, and stopping again somewhere past the crane arm.

The alley was narrow, webbed to the ankle, and the only way to the spider was forward through it. He stood with his blade level and the distance unsolved.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6234,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 14:40; gold 60 hp 81 xp 75 lvl 2 → gold 60 hp 81 xp 75 lvl 2; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** I step closer and strike at Quarry Spider A.
*intent:* Close the distance and attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crquarryspiderbig","sprint":null,"quote":"I step closer"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.crquarryspiderbig","quote":"strike at Quarry Spider A"}]]
**Engine lines to narrator:** 

**Narrator:** He committed, one stride into the webbed alley — and the spider met him more than halfway.

It came out of its dark in a rush, a scrabble of claws on stone, silk tearing off its bristles as it burst from the shadow between the stacks and crossed the shed floor in two lurching bounds. The grey bulk was on him before his blade finished its arc, big as a herding dog grown wrong, reeking of old mineral dust and something vinegar-sour.

His cut took it at the join of leg and body as it arrived. Steel bit through bristle and chitin, and the limb folded wrong, thick pale fluid jetting down the slate-grey hide. The spider shrieked — a dry, grating hiss through its mouthparts — and its whole front half buckled aside, one more leg dragging where the cut had opened it deep.

It answered before the wound could slow it. Fangs, wet and dark, punched past his sword-hilt into his forearm above the gauntlet line. Two points of heat, quick and ugly, then the weight wrenching back off him. He felt the bite's sting run up the muscle like a hot wire drawn through.

Then it had recoiled a half-pace to the edge of his reach, forelegs guarding the ruined limb, ichor dripping off the joint in fat slow beads onto the webbed stone. Its eight eyes were fixed on him. It breathed in fast spasms now, sides shivering, bad-hurt and still set to fight.

Slate and black water stink filled his nose. The bite throbbed with his pulse. Down the shed's dark end, small legs pattered and stopped, pattered and stopped — closer than before.

His forearm burned. His blade was up and the thing stood before him, swaying, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t19","phase":"ACTIVE","round":0,"order":["mon.crquarryspiderbig","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level"… · resource.changed {"id":"pc","resource":"hp","value":78} · resource.changed {"id":"pc","resource":"sta","value":83}
**World events:** scene.awareness {"id":"mon.crquarryspiderbig","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":13298,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 14:40; gold 60 hp 81 xp 75 lvl 2 → gold 60 hp 78 xp 75 lvl 2; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via mixed):** I finish it with a Heavy Slash on Quarry Spider A.
*HUD:* {"steps":[{"step":"select-target:mon.crquarryspiderbig","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.crquarryspiderbig","quote":"I finish it with a Heavy Slash on Quarry Spider A."}]]
**Engine lines to narrator:** 

**Narrator:** He put his weight into it this time, both hands on the grip, and swung down through the gap in its guard while its forelegs were still spread wide.

The blade caught the spider across the head-body join and went deep, chitin splitting with a crack like river ice letting go. Pale fluid sheeted over his gauntlet and the webbed stones. The thing's legs all buckled at once — a collapse, not a struggle, the ruined limb folding under it and the rest coming after — and it rolled partly onto its side in its own silk, mandibles opening and closing twice at nothing. Then even that stopped. Its eight eyes had gone dull as unglazed potter's clay, and the only movement left was the slow drip of ichor off the slate-grey hide, ticking onto stone.

The shed held the quiet after. Slate dust hung in the light from the doorway, and somewhere above him the shroud-silk between the rafters swayed on a draft that had nothing to do with anything now.

His forearm throbbed where the fangs had gone in, two dark points above the gauntlet line, the flesh around them hot and tight. He could feel the sting settling into the muscle with each beat of his pulse — venom or just bite, there was no telling yet from the feel of it.

The two chitin plates that had cracked loose from the kill were already tucked away in his pouch, the way such things always seemed to find their place without a thought given to them.

Down the shed's dark end, past the crane arm, the light patter of many small legs had gone still. Whatever had been moving back there was not moving now — and had heard every sound of this.

He stood over the dead spider, breathing hard, the burning in his arm keeping its own slow time.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":76} · entity.status {"id":"mon.crquarryspiderbig","status":"dead"} · xp.changed {"id":"pc","xp":195,"amount":120,"reason":"Combat XP (Quarry Spider A 120)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:warrior.heavy_slash"} · encounter.ended {"id":"enc.t19","summary":{"defeated":["mon.crquarryspiderbig"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,… · object.created {"object":{"id":"obj.loot.quarry_spider.chitin.f","name":"F-Rank Quarry Spider Chitin Plate","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":20,"how…
**World events:** fact.asserted {"fact":{"id":"f.mon.crquarryspiderbig.status.t20","s":"mon.crquarryspiderbig","p":"status","o":"dead","since":{"turn":20,"minute":880},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"en… · knowledge.gained {"who":"pc","about":"f.mon.crquarryspiderbig.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":880} · knowledge.gained {"who":"mon.moncrquarryspidersmall","about":"f.mon.crquarryspiderbig.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":880} · entity.updated {"id":"mon.moncrquarryspidersmall","set":{"wary":{"turn":20,"minute":880,"encounter":"enc.t19"}}} · memory.recorded {"memory":{"id":"m.enc.t19","turn":20,"minute":880,"text":"Fight at the largest shed of the slate quarry workings: {pc} (Basic Attack, Heavy Slash) vs the unseen, heavy shifting body inside the l — killed.","who":["pc","… · entity.updated {"id":"mon.crquarryspiderbig","set":{"looted":"enc.t19"}} · fact.asserted {"fact":{"id":"f.t20.m40.d1.1","s":"mon.moncrquarryspidersmall","p":"lurks","o":"still at the dark end of the largest shed past the crane arm, having heard the fight","since":{"turn":20,"minute":880},"until":null,"visibi… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5570,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 14:40; gold 60 hp 78 xp 75 lvl 2 → gold 60 hp 78 xp 195 lvl 2; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig dead]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall]"]
**Player's next observation:** A dead A plus B at MEDIUM; contract now 1/4. Bite burned 3 HP; STA 76.

## Turn 21 (chat 41/42, reply: narrator)
**Player (via mixed):** I aim at Quarry Spider B and step closer, then strike with a Basic Attack.
*HUD:* {"steps":[{"step":"aim:mon.moncrquarryspidersmall","ok":true},{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* Engage Quarry Spider B to continue the hunt

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.moncrquarryspidersmall","sprint":null,"quote":"I aim at Quarry Spider B and step closer"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.moncrquarryspidersmall","quote":"then strike with a Basic Attack"}]]
**Engine lines to narrator:** 

**Narrator:** The patter broke cover before he had finished his stride. It came whipping out of the dark past the crane arm — a smaller spider, not half the bulk of the first but all legs and speed, running low and fast across the shed floor with its body flat to the webbed stones. It had heard the whole fight and chosen its moment, and it covered the gap between them in a rush of ticking claws.

He met it as it arrived. His blade was already moving, and the cut caught it across the forequarters as it came into range — lighter-made chitin, a thinner shell than its dead sibling, and steel went through it cleanly. A segmented leg stumped and dragged. Pale fluid sprayed thin, and the thing recoiled a half-step with a hiss like sand poured on hot iron.

But recoil was not flight. It coiled its wounded front under itself and struck in the same breath — a fast dart of fangs that got past his angle and found the meat of his other arm, a shallow snatching bite, two hot points and a raking drag of one fang across the skin before it wrenched back.

It sprang clear to the edge of his reach, quick on its good legs, the ruined one tucked under. Smaller than the grey one, sleeker, its bristles tipped with a faint wet shine — and even as it swayed there, its mouthparts worked, and a thin spurt of pale thread spat toward the stones at his feet, testing, building.

His arm burned where it had bitten him, shallow and stinging over the ache of the first wound. Slate dust hung in the air. The dead spider's ichor ticked onto stone behind him, and this one circled a slow half-step, eyes fixed, twelve wounds deep and still game.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t21","phase":"ACTIVE","round":0,"order":["mon.moncrquarryspidersmall","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"l… · resource.changed {"id":"pc","resource":"hp","value":75} · resource.changed {"id":"pc","resource":"sta","value":71}
**World events:** scene.awareness {"id":"mon.moncrquarryspidersmall","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2197,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 14:40; gold 60 hp 78 xp 195 lvl 2 → gold 60 hp 75 xp 195 lvl 2; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig dead]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall]"]
**Player's next observation:** HUD targeting needs select-target before sending; using it explicitly now.

## Turn 22 (chat 43/44, reply: narrator)
**Player (via mixed):** I finish Quarry Spider B with a Heavy Slash.
*HUD:* {"steps":[{"step":"select-target:mon.moncrquarryspidersmall","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":[{"hud":["select-skill:warrior.heavy_slash"],"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"}],"problem":null}
*intent:* Finish the second spider

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.moncrquarryspidersmall","quote":"I finish Quarry Spider B with a Heavy Slash."}]]
**Engine lines to narrator:** 

**Narrator:** He read its coiled sideways shuffle for the feint it was and put the blade through the middle of it instead.

The Heavy Slash caught the smaller spider square across the back as it tried to angle in, thin chitin parting with a snap like a green branch breaking. The stroke carried through. It came apart in a sprawl of legs and pale wet matter across the webbed stones, dead before its ruined limb stopped twitching, ichor pooling dark under the slate dust.

Then nothing. The shed held its stillness, and this time the stillness lasted.

His own breath was the loudest thing in it. He stood over the kill and let the blade hang, and the sounds of the place came back one by one — wind fretting at the doorway, the creak of the crane arm, water ticking somewhere under the floor.

The fight had a warmth to it now, a recognition settling into his hands: the weight of a cut properly finished, the read of a moving thing a half-breath before it moved. He had felt sharper after the wolf this morning. He felt sharper again. Something in the way his body had answered without his asking it to — as though there was more there waiting, if he kept at it this way.

Three fresh chitin plates found their place in his pouch with the others.

His arms throbbed, the deep bite on the left forearm, the shallow sting on the right. Two spiders dead in the doorway light, silk sheeting the rails around them. Somewhere in the workings beyond, more of these could be keeping company — the foreman had said so.

The shed's dark end lay quiet past the crane arm, and the afternoon was not half spent.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":64} · entity.status {"id":"mon.moncrquarryspidersmall","status":"dead"} · xp.changed {"id":"pc","xp":315,"amount":120,"reason":"Combat XP (Quarry Spider B 120)"} · level.up {"id":"pc","level":3,"xp_after":115,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t21","key":"fight:enc.t21:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t21","key":"fight:enc.t21:warrior.heavy_slash"} · encounter.ended {"id":"enc.t21","summary":{"defeated":["mon.moncrquarryspidersmall"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":36},"to":{"pro… · object.added {"id":"obj.loot.quarry_spider.chitin.f","qty":3}
**World events:** fact.asserted {"fact":{"id":"f.mon.moncrquarryspidersmall.status.t22","s":"mon.moncrquarryspidersmall","p":"status","o":"dead","since":{"turn":22,"minute":880},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{… · knowledge.gained {"who":"pc","about":"f.mon.moncrquarryspidersmall.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":880} · memory.recorded {"memory":{"id":"m.enc.t21","turn":22,"minute":880,"text":"Fight at the largest shed of the slate quarry workings: {pc} (Basic Attack, Heavy Slash) vs the a light, quick patter of many legs deepe — killed.","who":["pc","… · entity.updated {"id":"mon.moncrquarryspidersmall","set":{"looted":"enc.t21"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":107573,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 14:40; gold 60 hp 75 xp 195 lvl 2 → gold 60 hp 75 xp 115 lvl 3; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig dead]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall dead]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: system)
**Player (via text):** #skills
*intent:* Open the skills panel to accept the Guarded Iron Riposte offer

**System panels:** [SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P2 (PP 4/50) | Tags Martial | Cost 4 STA (base 5)
Heavy Slash | Offensive | Rank F | Complexity 1 | P2 (PP 4/50) | Tags Martial | Cost 6 STA (base 7)
Guard | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Defense | Cost 5 STA
POSSIBLE SKILL — Guarded Iron Riposte [F · C2]: 14 + STR×1.92 physical, ENGAGED; 8 STA. His pla…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P2 (PP 4/50) | Tags Martial | Cost 4 STA (base 5)
Heavy Slash | Offensive | Rank F | Complexity 1 | P2 (PP 4/50) | Tags Martial | Cost 6 STA (base 7)
Guard | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Defense | Cost 5 STA
POSSIBLE SKILL — Guarded Iron Riposte [F · C2]: 14 + STR×1.92 physical, ENGAGED; 8 STA. His plain attack, one step further: it leaves him DEF +2 until his next turn. · a new Skill beside his others · not his yet: accept or decline it (dec.skill.brk_warrior_basic_attack_riposte_enc_t10_enc_t19_enc_t21)
Use #skill <Skill Name> for full details.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 14:40; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig dead]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall dead]"]
**Player's next observation:** Skills panel: Guarded Iron Riposte still an open offer; STA 64; 2/4 spiders done.

## Turn 24 (chat 47/48, reply: system)
**Player (via text):** #assign STR 4 VIT 4 WIL 2
*intent:* Spend level-up points as a warrior

**System panels:** [SYSTEM // ASSIGN]
STR +4 -> 10
VIT +4 -> 10
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +4 -> 10
VIT +4 -> 10
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":4} · stat.assigned {"id":"pc","stat":"VIT","amount":4} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 14:40; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig dead]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall dead]"]
**Player's next observation:** Noted: HUD does not list a skill-accept control, so accepting via words.

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** I accept the Guarded Iron Riposte skill, then hunt the remaining spiders in the shed.
*intent:* Accept the offered skill and continue the 4-spider contract

**Plan:** [[{"seq":1,"type":"development.accept","offer":"dec.skill.brk_warrior_basic_attack_riposte_enc_t10_enc_t19_enc_t21","replace":null,"quote":"I accept the Guarded Iron Riposte skill"},{"seq":2,"type":"activity","kind":"search","what":"the remaining spiders in the shed","minutes":null,"until":null,"quote":"then hunt the remaining spiders in the shed"}]]
**Engine lines to narrator:** 1. NEW SKILL — Guarded Iron Riposte, booked by the engine: Guarded Iron Riposte [F · C2]: 14 + STR×1.92 physical, ENGAGED; 8 STA. His plain attack, one step further: it leaves him DEF +2 until his next turn. His other Skills stay as they are. Show it coming to him in a sentence or two; its numbers are the engine's. / 2. SEARCHES the remaining spiders in the shed for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 50) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The new cut came to him in the quiet, in the way his wrists remembered the feint the small spider had made — a strike thrown out from behind the blade's own guard, iron covering iron. He turned the thought over once, half-motion, and it settled into his hands like something learned in the bones rather than the head. The dead spiders would have taught him that much, at least.

Then he went hunting.

He worked the shed from the doorway end, blade up, past the crane arm and the ruin of the second kill, checking under the rail bed and behind the slate stacks where the webs ran thick. He followed the dark alley where the big one had waited. He probed the shroud-silk with the sword point where it draped from the rafters, and stood a long while listening at the mouth of the lumber aisle for the tick of legs on stone.

Nothing. The webs were old or empty, the corners held only dust and slate grit, and whatever else the shed might hold had no interest in showing itself to a man poking at silk. If more of them kept company somewhere, they kept it beyond his finding.

The search cost him a half hour and no blood. He came back into the doorway light with his arms throbbing in their two places and the shed still empty of everything but the dead.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** skill.learned {"id":"pc","skill":"dyn.guarded_iron_strike","prof":1,"why":"a breakthrough: his plain attack, struck back before his next turn, in 3 hard fights"} · check.recorded {"what":"the remaining spiders in the shed","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":50,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_abandoned_slat…
**World events:** time +30 (activity) · memory.recorded {"memory":{"id":"m.t23.m50.ep","turn":23,"minute":910,"text":"the largest shed of the slate quarry workings: {pc}: \"I accept the Guarded Iron Riposte skill, then hunt the remaining spiders in the shed.\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3674,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 14:40 → d0 15:10; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig dead]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall dead]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I approach the heavy thing shifting near the door, blade up, ready for whatever waits there.
*intent:* Investigate the sign of a heavy creature near the shed door

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the heavy thing shifting near the door"},"quote":"I approach the heavy thing shifting near the door"}]]
**Engine lines to narrator:** 1. MOVES — to the heavy thing shifting near the door, within the largest shed of the slate quarry workings: he stays at the largest shed of the slate quarry workings; no other place is reached by this step.

**Narrator:** He came at it slow, blade up, angling along the rail bed toward the doorsill where the shifting had been.

What waited there was the dead. The big spider lay across the webbed alley mouth where his first cuts had left it, and one of its hind legs was still moving — a slow, ratcheting flex, lifting and dropping against the stone, the last of some nerve firing long after everything else had stopped. That was the heaviness he had heard through the door. That was the shifting. It faltered as he watched, gave a weaker lift, and quit.

Beyond it the wind had found the shed's broken half-door and was working the web sheeting, dragging a long pale curtain back and forth over the floor near the doorsill, gummed ropes creaking where they stretched. Silk rasping on stone. The sound of legs, from a distance. He had fought two real spiders in this shed and the building itself had lent them a third.

He stood in the doorway light a moment with the blade still up, letting the false alarm settle. The webs stirred, the crane arm creaked, and the dark end of the shed held only silence — the honest kind, now that he had walked every aisle of it and found nothing.

Two spiders lay dead in their own silk. Two kills to the contract's four, if the counting ran the way he thought it did, and the afternoon light still leaned long through the doorway. His arms ached where the small one had bitten him. Somewhere out on the workings, more of the cluster the foreman had warned of might be keeping their company under the open sky.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t14.1","text":"Inside the largest shed: fresh web sheets from doorsill to rail bed, gummed ropes across the doorway, and something heavy shifting on the stone floor close to the door — the scrabbl… · memory.recorded {"memory":{"id":"m.t24.m52.ep","turn":24,"minute":910,"text":"the largest shed of the slate quarry workings: {pc}: \"I approach the heavy thing shifting near the door, blade up, ready for whatever waits there.\"","who":[… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9580,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings","atName":"the largest shed of the slate quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 15:10 → d0 15:10; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present ["unseen, heavy shifting body inside the l*[mon.crquarryspiderbig dead]","a light, quick patter of many legs deepe*[mon.moncrquarryspidersmall dead]"]
**Player's next observation:** The heavy shifting near the door was only a dead spider's nerve twitch and wind-blown silk — no third foe. Contract shows 2/4; foreman warned the rest may be outdoors.

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** I leave the shed and head out onto the open quarry workings to look for the remaining spiders of the cluster.
*intent:* Continue the 4-spider contract

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the open quarry workings"},"quote":"I leave the shed and head out onto the open quarry workings"},{"seq":2,"type":"activity","kind":"search","what":"the remaining spiders of the cluster","minutes":null,"until":null,"needs":1,"quote":"to look for the remaining spiders of the cluster"}]]
**Engine lines to narrator:** 1. GOES — to the open quarry workings, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the remaining spiders of the cluster for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 67) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The open workings took him like a bowl takes a dropped stone. He stepped out of the shed into a gray-green amphitheater of cut stone, terraced benches stepping down to a flooded pit at the bottom, slate rubble everywhere, rails fanning out to loading bays crusted with moss. Wind moved across it with nothing to slow it, carrying the smell of wet rock and the flat mineral tang of the pit water.

He went looking for spiders.

He worked the benches methodically, giving the ladderways and their gummed webbing a wide, careful berth, checking under fallen slabs and along the old cut faces where shadow pooled even in afternoon light. He walked the rails to a rusted loading bay and looked into the pit below, dark water ringed with talus. He traced the drag of silk he could see — old weathered ropes strung between rubble, bleached and broken, none of them fresh, none of them leading anywhere but to another dead rope.

For a good while he kept at it, quartering the workings the way he had quartered the shed, and the workings gave him nothing. No tick of legs on stone. No fresh sheeting. No pale shape skittering at the edge of sight. The place was open sky, cut stone and wind, and whatever spiders the cluster held were not in it, or not anywhere his eyes could find them.

He ended up standing at the rim of the flooded pit with his sword still bare, wind pulling at his collar, arms aching in their two bite-marks, two chitin plates in his pouch and two more kills still owing on the slip. Wherever the rest kept themselves, it was not out here under the open sky.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the remaining spiders of the cluster","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":67,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_abandoned_s… · resource.changed {"id":"pc","resource":"mp","value":60,"why":"travel","fraction":5100}
**World events:** place+ loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings (site, parent loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere) · moved → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings · time +15 (travel) · time +25 (activity) · memory.recorded {"memory":{"id":"m.t25.m54.ep","turn":25,"minute":950,"text":"the open quarry workings: {pc}: \"I leave the shed and head out onto the open quarry workings to look for the remaining spiders of the cluster.\"","who":["pc"… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3136,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings","atName":"the open quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_largest_shed_of_the_slate_quarry_workings (the largest shed of the slate quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings (the open quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 15:10 → d0 15:50; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present []
**Player's next observation:** Contract counts kills anywhere in Glassmere countryside, not only the quarry — wolf daybed by the low stone bridge is a live lead.

## Turn 28 (chat 55/56, reply: narrator)
**Player (via mixed):** I check the travel tab for likely destinations — maybe spiders denser elsewhere, or that wolf sign by the bridge.
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* Find the remaining spiders or another lead

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The travelling thought had nowhere to land. He was a man on foot in the Glassmere countryside with a contract half done and a pelt in his pouch, and whatever system of destinations kept itself behind his eyes offered him nothing this time — no drawn line to the bridge where the wolf had kept its daybed, no marked den of spiders deeper in the hills. If there were ways out of these workings, they were the ordinary ones: the rutted cart track back toward the north road, or whatever the foreman's quarrymen used coming and going. Nothing showed him a likelier lair at a glance, and no road showed him the animals on it.

He was turning back along the rim of the pit when the wind shifted and showed him the thing: a glint of tin, half sunk in the talus below the loading bay, where the rubble had slumped against the rails.

He came down the slope to it. It was an old quarryman's lamp, the flat tin kind that hooks onto a brow against the dark, its little glass chimney caked with slate dust and its hook bent back as if someone had prised it off something. Empty of oil, light in the hand, worthless as anything but tin. It might have sat there since the day the workings closed, tumbled off a cart by the same tracks he had walked. A little further along the slump lay a broken slate pencil and the worn handle-end of a chisel, gone soft with rust.

He stood there a moment with the lamp in his hand and the wind on his neck, the whole gray bowl of the quarry around him. Keep it or drop it. Go looking deeper, or follow the cart track back the way he had come. Two spiders killed, two still owing on the slip, and the light of the day burning down toward the low end of the afternoon.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · overreach.noted {"kind":"take","what":"Alaric picks up the old quarryman's lamp from the talus slump"} · memory.recorded {"memory":{"id":"m.t26.m56.ep","turn":26,"minute":950,"text":"the open quarry workings: {pc}: \"I check the travel tab for likely destinations — maybe spiders denser elsewhere, or that wolf sign by the bridge.\"","who":[… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":true,"kind":"trace","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejecte… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9438,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric picks up the old quarryman's lamp from the talus slump); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings","atName":"the open quarry workings","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings (the open quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings (the open quarry workings < the abandoned slate quarry workings in the hills east of Glassmere); d0 15:50 → d0 15:50; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present []
**Player's next observation:** Travel tab gave no destination list; the lead is in the HUD sign. HP 75/115, bites not treated yet.

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** I pick up the old quarryman's lamp as a curiosity, then follow the cart track toward the low stone bridge and the wolf daybed by the streambank.
*intent:* Travel to the wolf sign by the bridge to keep hunting contract kills

**Plan:** [[{"seq":1,"type":"take","object":{"new":"old quarryman's lamp"},"qty":1,"quote":"I pick up the old quarryman's lamp as a curiosity"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"follow the cart track toward the low stone bridge and the wolf daybed by the streambank"}]]
**Engine lines to narrator:** 1. TAKES — old quarryman's lamp, if it is there (the story decides whether he gets it). / 2. GOES — to the low stone bridge along the north road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He hooked the lamp to his belt with its bent hook, where it hung and clinked faintly against the pouch, and set off along the cart track out of the workings.

The track was two ruts and a spine of loose slate, running down out of the hills through gorse and old spoil heaps toward the hedge-lines of the valley. The wind had dropped and the afternoon had gone soft and mild, the kind of light that made the slate heaps look almost gentle. Twice he passed the cold ashes of a peat fire by a sheltering wall, and once a dog barked itself hoarse somewhere behind a farmhouse and never showed itself. He walked with his sword sheathed and his arms sore, and the way unrolled behind him until the quarry was a pale scar in the hills at his back.

The trouble showed where the track met the stream it had to cross at the ford below the bridge — the stream had come up. Rain somewhere in the hills that he had not seen, a day's worth of it by the look of the water, and the ford that a cart might have taken at knee depth was a brown, fast sheet running bank-full, torn willow stems riding on it, the crossing stones deep under. Not dangerous, just closed: the water went by with the flat patient power of something that would take a fool's legs out from under him.

The low stone bridge stood just above it, older than a cart road, humped and solid, and past it the north road ran on toward Glassmere. From the bridge he could see the culvert below on the far side, and the flat of streambank mud under the willows where the wolf had kept its daybed — the pressed grass, the bones, the grey-brown hair still caught in the roots. All of it dry, above the waterline. The stream would drop by morning, most likely, or there was the bridge itself to cross dry-shod.

The light was lowering toward the long end of the afternoon, his legs were tired, and Glassmere was a walk yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":64,"why":"travel","fraction":1500} · object.created {"object":{"id":"obj.t58.old_quarrymans_lamp","name":"old quarryman's lamp","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":27,"how":"take…
**World events:** moved → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road · time +60 (travel) · fact.asserted {"fact":{"id":"f.t27.m58.d4.1","s":"stream at the ford below the low stone bridge","p":"flooded","o":"a day's rain upstream, crossing stones deep under water; the ford is closed","since":{"turn":27,"minute":1010},"until"… · fact.asserted {"fact":{"id":"f.t27.m58.d5_2.1","s":"the wolf daybed by the streambank under the willows","p":"found","o":"dry above the waterline: pressed grass, bones, grey-brown hair caught in the roots","since":{"turn":27,"minute":… · memory.recorded {"memory":{"id":"m.t27.m58.ep","turn":27,"minute":1010,"text":"the low stone bridge along the north road: {pc}: \"I pick up the old quarryman's lamp as a curiosity, then follow the cart track toward the low stone bridge … · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":true,"kind":"obstacle","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":1,"places":0,"fight":false,"re… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":70977,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_abandoned_slate_quarry_workings_in_the_hills_east_of_glassmere.the_open_quarry_workings (the open quarry workings < the abandoned slate quarry workings in the hills east of Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 15:50 → d0 16:50; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present []
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** I cross the low stone bridge and check the wolf's daybed and the culvert for fresh tracks or a sign the beast is near.
*intent:* Investigate the wolf daybed lead for contract kills

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"across the low stone bridge, the far bank of the stream"},"quote":"I cross the low stone bridge"},{"seq":2,"type":"activity","kind":"search","what":"the wolf's daybed and the culvert for fresh tracks or signs the beast is near","minutes":null,"until":null,"quote":"check the wolf's daybed and the culvert for fresh tracks or a sign the beast is near"}]]
**Engine lines to narrator:** 1. MOVES — to across the low stone bridge, the far bank of the stream, within the low stone bridge along the north road: he stays at the low stone bridge along the north road; no other place is reached by this step. / 2. SEARCHES the wolf's daybed and the culvert for fresh tracks or signs the beast is near for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 2) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The bridge took him over dry-shod, its parapet worn low and slick with old moss, the flooded ford roaring small beneath. On the far side he left the road and slid down the bank to the culvert, boots finding the willow roots, and knelt at the daybed.

The pressed grass told him little — a bed is a bed, a night old or three — but the mud under the willows told him more. There were tracks there that had not been there at noon, when he had crouched in cover not twenty paces from this spot waiting for the wolf to come. They were pressed deep into the soft flood-margin silt, four-toed, nail-marked, big as a spread hand, and the silt at their edges had not yet dried at all. New since the water came up. The beast had come back down to its streambank this afternoon, walked the length of the flat twice — out, back, out again — and every track pointed one way, downstream along the culvert, toward the flooded ford and the bridge's near arch.

At the culvert mouth the story finished itself. The water ran brown and fast through the stone throat, but on the lip of the downstream entrance sat what was left of a mallard — wings, the neck, a scatter of small feathers plastered wet to the stone — killed within the hour, plucked and fed on and abandoned mid-meal. A wolf that leaves a duck is a wolf that heard something.

He heard it too, then. A single low sound from under the bridge arch above him, back in the black of the culvert's near throat where the road passed overhead — not quite a growl, more the deep slow huff of a big chest drawing air through a throat that meant it. The hackle-raising kind. It came from the dark of the arch, short range, and whatever stood in there was standing between him and the easiest way back up to the road.

His hand was still near his sword hilt, the daybed at his back, the water loud on both sides.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the wolf's daybed and the culvert for fresh tracks or signs the beast is near","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":2,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at"…
**World events:** entity+ mon.crwolfbridge big four-toed wolf, fresh silt tracks, u cr.wolf.b… · scene.entered {"id":"mon.crwolfbridge","band":null} · entity.updated {"id":"mon.crwolfbridge","set":{"habitat":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.crwolfbridge","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.1","text":"The wolf returned to its streambank this afternoon, walked the flat twice and moved downstream along the culvert toward the flooded ford and the bridge's near arch; it left a half-ea… · fact.asserted {"fact":{"id":"f.t28.m60.d4_3.1","s":"mon.crwolfbridge","p":"position","o":"in the dark of the culvert's near throat under the bridge arch, between Alaric and the way back up to the road","since":{"turn":28,"minute":1010… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t28.m60.ep","turn":28,"minute":1025,"text":"the low stone bridge along the north road: {pc}: \"I cross the low stone bridge and check the wolf's daybed and the culvert for fresh tracks or a sign the be… · pulse.outcome {"v":2,"turn":28,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"feat…
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 16:50 → d0 17:05; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present ["big four-toed wolf, fresh silt tracks, u*[mon.crwolfbridge]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** I draw my sword and step toward the arch to face the wolf, blade ready.
*intent:* Fight the wolf for the third contract kill

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crwolfbridge","sprint":null,"quote":"I draw my sword and step toward the arch to face the wolf, blade ready."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf B (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The blade came out with the low scrape of steel on the sheath, and he put one slow step up the bank toward the arch, boots rolling heel to toe on the wet stone.

The huff under the bridge stopped. In its place the dark of the culvert throat shifted — a shape detaching itself from a shape, the black of the arch resolving into the blacker mass of the beast standing up out of its own lying-down. It came forward two paces into what little light the afternoon gave, and stopped at the edge of it.

The grey-brown of it, the size of it — bigger than any farm dog, bigger than the bony wolf-thing he had cut down in the quarry shed that morning, this one thick through the chest and heavy at the shoulder, its spring coat rough and mud-caked along the belly. Its head hung low, ears flat back, and it watched him with the yellow-flat patience of something that had already decided how this would go and was only waiting to see whether he knew it too. Its hackles stood in a ridge from skull to shoulder. The breath of it came out in slow plumes.

It did not growl again. That was somehow worse. It stood there a yard into the culvert's mouth, filling it, between him and the road, the flooded ford roaring at its back, and its weight was already settled forward onto its front feet.

At his back the daybed grass rustled in the wind off the water, and the dead mallard sat plucked and abandoned on the culvert lip between them, wet feathers stirring.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crwolfbridge","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.crwolfbridge","level":"aware"} · scene.position {"id":"mon.crwolfbridge","band":"SHORT","cover":"none"} · time +1 (narration) · memory.recorded {"memory":{"id":"m.t29.m62.ep","turn":29,"minute":1026,"text":"the low stone bridge along the north road: {pc}: \"I draw my sword and step toward the arch to face the wolf, blade ready.\"","who":["pc"],"about":["mon.crwo… · pulse.outcome {"v":2,"turn":29,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3576,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 17:05 → d0 17:06; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present ["big four-toed wolf, fresh silt tracks, u*[mon.crwolfbridge]"]
**Player's next observation:** Last turn's HUD attempt failed — action:skill wasn't a listed control. Combat must start via open:combat-start; aim Wolf B first, attack next turn.

## Turn 32 (chat 63/64, reply: narrator)
**Player (via mixed):** I open combat and attack the wolf with my basic attack.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.crwolfbridge","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Start combat with Wolf B and use basic attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crwolfbridge","quote":"I open combat and attack the wolf with my basic attack."}]]
**Engine lines to narrator:** 

**Narrator:** The blade came up into guard — and the reach of it stopped short of anything. The wolf stood a dozen feet off yet, at the culvert's dark mouth, and the longsword's point ended in empty air three feet shy of the distance it would have needed. No step had been taken with the attack, and the beast knew it: it watched the blade rise and settle and did not so much as shift its weight, only the slow plume of its breath going out and back, out and back.

Nothing had begun. The steel was bare between them, the air unbroken, the mallard's wet feathers still stirring on the culvert lip.

The wolf's lip lifted a fraction at one corner — the beginnings of something — and it stood there filling the arch, its front feet settled, the flooded ford roaring behind it, between him and the road.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2243,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 17:06 → d0 17:06; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 75 xp 115 lvl 3; present ["big four-toed wolf, fresh silt tracks, u*[mon.crwolfbridge]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player (via mixed):** I step closer and attack the wolf.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* Engage Wolf B and attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crwolfbridge","sprint":null,"quote":"I step closer"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crwolfbridge","quote":"attack the wolf"}]]
**Engine lines to narrator:** 

**Narrator:** He closed the gap — two strides up the wet bank toward the arch — and the wolf came out of the dark to meet him.

No warning growl, no circling. It simply launched, low and fast off its settled front feet, filling the space between them in a heartbeat, and its jaws found him before his blade was fully committed: teeth raking across his forearm and hip, a hot bite of pain through the leather, drawing blood where the points went through. Then the weight of the thing hit him like a thrown cask.

But it had put itself inside the length of a longsword, and he knew it. The steel came around through where its body had to be and took it high in the ribs, a full-armed cut with the whole strength of his shoulders behind it. The blade went deep and through. The beast's weight carried it past him off its own momentum, the cut opening it as it came, and it rolled onto the flooded margin in a spray of silt and brown water and did not get up. Its legs pushed at the ground twice, weakly, then stopped. The breath plumed once more and did not come again.

Then the ford's roar was the only sound, and the water ran red and thin off the blade point onto the stones.

He stood a moment in the culvert's mouth, side throbbing where the teeth had gone in, listening for anything else that might answer. Only the wind in the willows and the water through the arch.

By the time he wiped the steel and sheathed it, the work was already done in the way the old hunters at Glassmere had described — the thick grey-brown pelt and the best of the fangs set aside whole and clean in his pouch, as if the kill itself had known to hand them over.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t31","phase":"ACTIVE","round":2,"order":["mon.crwolfbridge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":3,"ra… · resource.changed {"id":"pc","resource":"hp","value":74} · resource.changed {"id":"pc","resource":"sta","value":60} · entity.status {"id":"mon.crwolfbridge","status":"dead"} · xp.changed {"id":"pc","xp":175,"amount":60,"reason":"Combat XP (Wolf B 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t31","key":"fight:enc.t31:warrior.basic_attack"} · encounter.ended {"id":"enc.t31","summary":{"defeated":["mon.crwolfbridge"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22… · object.added {"id":"obj.loot.wolf.pelt.f","qty":1} · object.added {"id":"obj.loot.wolf.fang.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.crwolfbridge.status.t31","s":"mon.crwolfbridge","p":"status","o":"dead","since":{"turn":31,"minute":1026},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","en… · knowledge.gained {"who":"pc","about":"f.mon.crwolfbridge.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1026} · memory.recorded {"memory":{"id":"m.enc.t31","turn":31,"minute":1026,"text":"Fight at the low stone bridge along the north road: {pc} (Basic Attack) vs the big four-toed wolf, fresh silt tracks, u — killed.","who":["pc","mon.crwolfbridge… · entity.updated {"id":"mon.crwolfbridge","set":{"looted":"enc.t31"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5441,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 17:06 → d0 17:06; gold 60 hp 75 xp 115 lvl 3 → gold 60 hp 74 xp 175 lvl 3; present ["big four-toed wolf, fresh silt tracks, u*[mon.crwolfbridge dead]"]
**Player's next observation:** Combat resolved by engine — Wolf B defeated, pelt and fang looted. Contract spiders at 2/4 unaffected; wolf kills may not count toward it.

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** I treat the bite wounds on my arm and hip with my supplies, then check the wolf carcass for anything else worth taking.
*intent:* Treat wounds and loot the kill

**Plan (repaired):** [[{"seq":1,"type":"other","what":"treats his bite wounds on arm and hip with his supplies"},{"seq":2,"type":"activity","kind":"search","what":"the wolf carcass for anything else worth taking","minutes":null,"until":null,"quote":"check the wolf carcass for anything else worth taking"}],[{"seq":1,"type":"other","what":"treats his bite wounds with his supplies","quote":"I treat the bite wounds on my arm and hip with my supplies"},{"seq":2,"type":"activity","kind":"search","what":"the wolf carcass for anything else worth taking","minutes":null,"until":null,"quote":"check the wolf carcass for anything else worth taking"}]]
**Engine lines to narrator:** 1. DOES — "I treat the bite wounds on my arm and hip with my supplies": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. LOOTED ALREADY — what the big four-toed wolf, fresh silt tracks, u left was credited at the fight's end (the engine's automatic loot, in his pack); there is nothing more on the remains. No check, no time.

**Narrator:** He sat on the culvert lip above the red-tinged margin and worked the leather off his forearm with his teeth in the strap end. The bite had gone through sleeve and jerkin both; four deep points and a long tear where the teeth had raked. He cleaned it with water from his flask, pressed a poultice of the grey herb-paste into each puncture — it stung cold, then went numb and warm — and bound the arm in a strip of linen wound tight enough to hold. The hip was harder to reach one-handed, but he got his belt loosened and the same work done on the second set of holes, sealing and wrapping, hissing once when the paste met the deepest tooth-mark.

The leather had held better than his skin. He'd want a mend on both before long.

With the last knot tied he looked at the wolf again — really looked — crouched beside the carcass at the water's edge. Nothing there. The great body lay still in its own thinning blood, already stiffening at the jaw, and the stream washed at its flank and took the red away. Whatever was worth taking from a wolf, the kill had already given up: the pelt and the best fangs sat whole in his pouch, and the rest was hide and bone and meat a carrion crow or the water itself would settle.

He stood back up over it, wincing at the hip, and the ford roared on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t32.m68.ep","turn":32,"minute":1026,"text":"the low stone bridge along the north road: {pc}: \"I treat the bite wounds on my arm and hip with my supplies, then check the wolf carcass for anything else … · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1002,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road","atName":"the low stone bridge along the north road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere); d0 17:06 → d0 17:06; gold 60 hp 74 xp 175 lvl 3 → gold 60 hp 74 xp 175 lvl 3; present ["big four-toed wolf, fresh silt tracks, u*[mon.crwolfbridge dead]"]
**Player's next observation:** Earlier engine reply showed only Wolf B combat resolved; pelt and fang looted. Wolf kills may not count toward the spider contract at 2/4.

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** I head back to Glassmere and go to the Adventurers' Guild hall to report my three wolf kills and check my contracts.
*intent:* Turn in wolf kills and check contract status

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I head back to Glassmere"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","needs":1,"quote":"go to the Adventurers' Guild hall"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere","partial":false,"needs":2,"quote":"to report my three wolf kills"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. NOTHING TO DO — "Cull one wolf at the roadside verge and ditches along the north road outside Gla" is already turned in.

**Narrator:** The wolf contract was done and the paper for the spiders sat warm in his pouch, so the road back was an easier thing than the road out. He kept to the north road as the light went long and gold across the mere, the floods shrinking behind him with every mile, and the bound arm throbbed in time with his stride until the walking warmed it dull. A cart of turnips overtook him before the last bend and the carter touched his cap; that was all the company the road offered.

Glassmere took him in at the gate with the first lamps going up — slate roofs holding the last of the sun, the observatory dome above the water black against an orange sky, barges settling at their moorings for the evening. He smelt woodsmoke and river mud and, from a bakehouse off the main street, bread coming out. His stomach spoke to him plainly. He let it wait.

The Guild hall was lit and open, the board by the door carrying its papers, and the middle-aged clerk looked up from her ledger as he came in.

"Back again," she said. "Your wolf, then?"

"That's the third this week off the north road." She was already reaching for the roll. "What happened? And hand me the slip, if it's singed or torn say so now."

He gave her the culvert — the flooded ford, the wolf in the near arch under the bridge, the short fight and the cut that ended it — and she wrote while he talked, her pen quick and unimpressed. She checked the pelt and fangs he set on the counter, found them in order, and dipped her pen.

The payout she counted out was exact and made real: forty gold on the wood, arranged in two stacks.

"The cull's closed against your name." She squared the coins with one finger. "Anything else while you're stood there? The board's just been refreshed this evening. And the spider job you took this morning — that's yours still, the quarry out east. Two of the pale ones down already, was it? Mind the ladders when you go back for the rest."

The board by the door carried its notices in the lamplight, waiting to be read.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":67,"why":"travel","fraction":3900} · resource.changed {"id":"pc","resource":"mp","value":68,"why":"travel","fraction":0}
**World events:** REJECTED coin.gift:guild_payout  · moved → loc.glassmere · time +60 (travel) · moved → loc.glassmere.guild_hall · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · time +15 (travel) · time +10 (narration) · fact.asserted {"fact":{"id":"f.t33.m70.d7_2.1","s":"npc.clerk_glassmere_guild","p":"says","o":"that is the third wolf this week off the north road","since":{"turn":33,"minute":1111},"until":null,"visibility":"public","importance":0.5,… · memory.recorded {"memory":{"id":"m.t33.m70.ep","turn":33,"minute":1111,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I head back to Glassmere and go to the Adventurers' Guild hall to report my three wolf kills and check my contrac… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9988,"repaired":false,"deltas":6,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_and_ditches_along_the_north_road_outside_glassmere.the_low_stone_bridge_along_the_north_road (the low stone bridge along the north road < the roadside verge and ditches along the north road outside Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 17:06 → d0 18:31; gold 60 hp 74 xp 175 lvl 3 → gold 60 hp 74 xp 175 lvl 3; present ["clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

