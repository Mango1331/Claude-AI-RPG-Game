# Digest 20261210-190323Z-nt_p2_warrior_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pick the Warrior base class in the creation menu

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Heavy Slash and Guard.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish Warrior creation with two starter skills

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Alderwatch and look for the Adventurers' Guild.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter town and find the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I walk into Alderwatch and look for the Adventurers' Guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road into Alderwatch ran under alders the last half mile, their leaves long shadows on the packed clay, and then the west gate swallowed the morning. A warden in a grey half-cloak glanced at the sword at Alaric's hip, took in the travel clothes and the unworn armor straps, and jerked his chin: in, then, papers or no. Inside, the noise changed — cartwheels on cobbles, a dyer's boy hauling a wet bolt of dark blue cloth that left the smell of alder bark and iron mordant hanging behind him, a temple bell marking the quarter hour somewhere east.

He asked the way once, at a stall where a woman sold skewers of roast eel, and she pointed with her chin without pausing her patter: straight down the grain street, past the tower with the cracked crown, on the left where the joiners' signs thinned.

The Guild hall announced itself before it appeared — a rider in Guild-grey cantering out of a side lane, saddlebags stamped with the crossed-swords mark — and then the building itself: older stone below, timber frame above, doors flung wide to the morning. Through them came the ordinary racket of work. A chalkboard by the entrance listed the day's hour bells. Boots, mud, a wet hound shaking itself by the threshold.

Inside, the hall opened up under smoke-darkened rafters. To the left, a long counter where three clerks worked — one arguing gently with a farmer over the price of a boar tusk, one stamping papers, one free. To the right, a broad noticeboard, oak-framed and tired-looking, its surface layered with slips of parchment, several fresh ones pinned at the top where a handful of adventurers stood reading. The room smelled of tallow, ink, wet wool and, underneath it all, old smoke.

The free clerk looked up from her ledger and waited, pen lifted, ready to be needed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.lone_wolf_on_the_verge","title":"Lone Wolf on the Verge","kind":"guild_contract","client":"Wardens of Alderwatch","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":40,"reward":"40… · quest.created {"quest":{"id":"quest.boars_in_the_south_orchard","title":"Boars in the South Orchard","kind":"guild_contract","client":"Cidermaster Halloran, Alderwatch orchards","giver":null,"rank":"Novice","level":2,"qtype":"minor","… · quest.created {"quest":{"id":"quest.goblin_squatters_at_gorsehill","title":"Goblin Squatters at Gorsehill","kind":"guild_contract","client":"Charcoal-burners of Gorsehill","giver":null,"rank":"Novice","level":4,"qtype":"standard","pay… · quest.created {"quest":{"id":"quest.clear_old_crown_catacombs_level_1","title":"Clear Old Crown Catacombs, Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.the_silver_shuttle_of_the_flax_mill","title":"The Silver Shuttle of the Flax Mill","kind":"guild_contract","client":"Weaver Tilda of Alderwatch","giver":null,"rank":"Novice","level":1,"qtype":"minor…
**World events:** place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.alderwatch.umland.southern_cider_orchards_below_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.southern_cider_orchards_below_alderwatch","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[1,3]}]}} · place+ loc.alderwatch.umland.old_quarry_shelters_at_gorsehill (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.old_quarry_shelters_at_gorsehill","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.alderwatch.umland.old_flax_mill (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.guild_hall · time +15 (travel) · REJECTED person.new:ambient  · REJECTED person.new:ambient  · entity+ npc.perclerk_free guild clerk free clerk at the long counter, waitin… · scene.entered {"id":"npc.perclerk_free","band":null} · entity.updated {"id":"npc.perclerk_free","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_perclerk_free.occupation.fe0153c4.t3","s":"npc.perclerk_free","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · knowledge.gained {"who":"npc.perclerk_free","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.s…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I approach the free clerk and ask to register as a new adventurer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I approach the free clerk and ask to register as a new adventurer."}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The clerk set her pen down as he came up, all business.

"New member?"

She was already reaching for a slim ledger and a fresh form before he finished saying so, sliding them across the counter. The wood there was worn pale in two shallow patches, decades of elbows.

"Right. Registration is a one-time fee of twenty gold. That covers your plate, your entry in the rolls, and the measuring — we take your measure on the stone so the record shows your Power Rank, though the Guild doesn't grant that, mind, only reads it. You'll start at Novice. Ranks climb with work done and proven, not with how strong anybody says you are." She said the last part with the flatness of a phrase said forty times a week, and meant nothing personal by it.

She turned the form toward him and tapped the first blank with her pen handle.

"Name, as you want it written. Where you're from, if you'll say — half the roll just says 'north' or 'the roads' and that's fine. Class and hall of registration get filled by me." She glanced at the sword and the armor straps with a quick professional eye. "The fee's payable when you sign. If you want a moment to think on the twenty gold, the board's free to read while you decide. But nothing on it moves to your hand until you're in the rolls."

Behind him, the farmer and the other clerk had reached some agreement over the boar tusk — coin counted out, a grunt, done. Somewhere deeper in the hall a door banged and someone swore cheerfully about wet weather and bad arrows.

The clerk waited, pen lifted again, ready for either answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati…
**World events:** memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I approach the free clerk and ask to register as a new adventurer.\"","who":["pc"],"about":["npc.perclerk_free"],"wi… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2313,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I sign the form and pay the twenty gold registration fee.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"the twenty gold registration fee"},"quote":"I sign the form and pay the twenty gold registration fee."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The ink was thick and dried fast. He signed, counted out the twenty gold — the clerk checked each coin with a thumbnail's habit, then swept them into a drawer that rattled — and she pulled the ledger back and wrote while he watched.

"Warrior, hall of Alderwatch. That's you in the rolls." A nod toward a low archway at the counter's far end. "Measure's through there. Takes a minute."

The side chamber was a stone closet lit by one high window, cold and smelling faintly of chalk. A crystal the size of a fist sat in a bronze cradle on a waist-high block, and an older man with a scribe's stoop waited beside it. "Hand on the stone, stand still," he said, and Alaric did. The crystal warmed under his palm, hummed once, and flushed a slow amber. The scribe squinted at it, made a mark on a slip.

"Rank F. Fresh blood, but a solid base — you'll climb." Nothing in his voice suggested he cared either way.

Back at the counter the clerk was waiting with something small and dark in her hand. She turned it so the light caught the face: a palm of dark steel, the crossed sword and staff stamped over a plain round shield in bronze, and the word NOVICE cut beneath the emblem. The back bore his name, the hall, a registry number. The rim was smooth, unnotched.

"Your plate. Don't lose it — it's your standing in any hall from here to the coast, and a new one costs more than you paid today." She set it on the counter between them for him to take, then tipped her pen at the noticeboard across the room, where the morning's readers had thinned to one. "Novice board's got fresh postings since the hour bell. Read them by all means — registered now, so anything there is yours to take if it wants taking."

The hound by the threshold had given up shaking and flopped down with a groan. The hall went on around them, boots and ink and tallow.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.perclerk_free","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.perclerk_free","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · entity+ npc.scribe_aldwatch scribe older man with a scribe's stoop tends the m… · scene.entered {"id":"npc.scribe_aldwatch","band":null} · fact.asserted {"fact":{"id":"f.npc_scribe_aldwatch.occupation.a30aea16.t5","s":"npc.scribe_aldwatch","p":"occupation","o":"scribe","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · fact.asserted {"fact":{"id":"f.t5.m10.d2_2.1","s":"npc.scribe_aldwatch","p":"power_rank_read","o":"Rank F","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t5.m10.d3_3.1","turn":5,"minute":555,"text":"checked each coin by habit, pointed him to the boards","who":["npc.perclerk_free"],"witnesses":["pc","npc.perclerk_free"],"seen":["pc","npc.perclerk_free"],… · knowledge.gained {"who":"npc.scribe_aldwatch","about":"f.pc.appearance","stance":"knows","source":"witnessed…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]","scribe[npc.scribe_aldwatch]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I take my plate with a nod, then walk over to the noticeboard and read the fresh postings.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Check the Novice board for a first contract

**Plan:** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":1,"quote":"I take my plate"},{"seq":2,"type":"go","to":{"scene":"the noticeboard"},"quote":"walk over to the noticeboard"},{"seq":3,"type":"board.read","rank":"Novice","quote":"read the fresh postings"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. MOVES — to the noticeboard, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 3. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritativ…

**Narrator:** He took the plate — cool, heavier than it looked — and crossed the hall, mud thinning to dust under the boards as he left the doorway behind. The board itself was the honest kind of old: oak frame scuffed at shoulder height where hands had braced, a leather strap hanging loose from one corner, slips of parchment layered like roof shingles. The freshest batch sat topmost, ink still black, five notices under the Guild's stamped seal.

He read. Around him the hall went on with its morning — a pair of boots crossing behind him, the hound's groan by the door, somewhere the stamp-stamp-stamp of the working clerk's seal — but at the board the noise settled into a low background, and the slips held his eye one by one.

A wolf grown bold on the road he'd just walked in by. Boars wrecking a cider orchard in the dark. Something about goblins in an old quarry, several of them, with a note in the clerk's hand about danger to the small. A job underground — catacombs, west of the city, the temple wardens' business. And a gentler thing: a silver loom shuttle left in a closed flax mill, wanted home.

He'd finished the last slip and stood a moment with his hand resting near the frame, the whole day and thirty loose gold in his pocket, when the clerk's voice carried over from the counter.

"Take whatever you want to the desk when you've chosen. I stamp it, it's yours — and the reward's only paid on proof, so read what each one asks you to bring back."

The one other reader, a stocky woman with a billhook on her belt, had taken her slip and gone; the board stood open before him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.perclerk_free","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.lone_wolf_on_the_verge","quest.boars_in_the_south_orchard","quest.goblin_squatters_at_gorsehill","quest.clear_old_crown_catacombs_level_1","quest.the_silver_s…
**World events:** place.updated {"id":"loc.alderwatch.umland.southern_cider_orchards_below_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars in the South Orchard","turn":6,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.old_quarry_shelters_at_gorsehill","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Goblin Squatters at Gorsehill","turn":6,"minute":555}} · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Old Crown Catacombs, Level 1","turn":6,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.old_flax_mill","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Silver Shuttle of the Flax Mill","turn":6,"minute":555}} · REJECTED fact:engine_owned_fact  · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take my plate with a nod, then walk over to the noticeboard and read the fresh postings.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1961,"repaired":false,"deltas":1,"reject…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]","scribe[npc.scribe_aldwatch]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** I take the Lone Wolf on the Verge slip to the clerk's desk and ask her to stamp it for me.
*HUD:* {"steps":[{"step":"quest:quest.lone_wolf_on_the_verge","ok":true}],"looks":null,"problem":null}
*intent:* Accept the level-1 wolf contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.lone_wolf_on_the_verge","quote":"I take the Lone Wolf on the Verge slip to the clerk's desk and ask her to stamp it for me."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Lone Wolf on the Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's a gaunt grey wolf that has taken to the public roadside verge outside Alderwatch, snatching at cart dogs and strangers' pack animals at dusk at public roadside verge outside Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit…

**Narrator:** The clerk took the slip back from him, glanced at it, and pulled the ledger toward her again.

"Lone Wolf on the Verge. Good first pick — close, honest work, and the client's already paid the hall, so your coin's safe at turn-in." She stamped it twice: once in the corner, once over the seal in the center, and the wax-dark stamp under the Guild's mark lifted and printed itself READY in fresh ink. "There. Your copy stays with you — that slip's your proof when it's done. No trophies wanted, nothing to carry back but the paper."

She logged the take in the ledger, unhurried, pen scratching.

"What's known, since you're new: it's one grown wolf, gone bold on the verge road outside the walls — snatching at cart dogs and pack animals around dusk. Somebody's seen it often enough that the farmer's council stopped complaining and paid for a hunter instead. Where it's been seen is where it was seen, mind, not where it has to be. Wolves move." She slid the slip across the counter, stamped side up. "Kill's a kill wherever you meet it. Forty gold on turn-in, paid at this desk or any other hall's desk — the rolls travel."

She capped the stamp and looked up at him properly for the first time.

"Anything else on that board takes the same shape — read the slip, do the work, bring the proof. And you'll want to be outside the gate with daylight to spare, if you mean to go looking today. Dusk wolves don't announce themselves."

The scribe from the measuring closet shuffled past behind her, carrying his chalk, and gave Alaric a small nod on his way to nothing in particular.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.lone_wolf_on_the_verge","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.lone_wolf_on_the_verge","name":"Guild contract slip: Lone Wolf on the Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.lone_wol…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.lone_wolf_on_the_verge","s":"pc","p":"accepted_contract","o":"Lone Wolf on the Verge","since":{"turn":7,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"s… · knowledge.gained {"who":"npc.perclerk_free","about":"f.pc.accepted.quest.lone_wolf_on_the_verge","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.scribe_aldwatch","about":"f.pc.accepted.quest.lone_wolf_on_the_verge","stance":"knows","source":"witnessed","turn":7,"minute":555} · scene.awareness {"id":"npc.perclerk_free","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the Lone Wolf on the Verge slip to the clerk's desk and ask her to stamp it for me.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1523,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]","scribe[npc.scribe_aldwatch]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I tuck the slip away, thank the clerk, and head out the gate toward the verge road where the wolf has been seen, keeping an eye out as I go.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel out to hunt the contracted wolf

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.verge","quote":"head out the gate toward the verge road where the wolf has been seen, keeping an eye out as I go"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gate admitted him with a glance from the wardens — they'd seen him come in with the cart traffic that morning, and the Guild plate at his belt answered the rest. Beyond the walls the road ran west, packed dirt between hedgerows, and the verge was a strip of trampled grass a cart's width wide where drivers let animals drink and teams rested.

Morning traffic was on it: a herdboy with four goats, a brewer's dray creaking toward the city, two women walking with baskets. He kept his eyes working as he went — the ditch grass, the wheel ruts, the hedgerow shade where a skinny animal might lie up through the heat — and passed nothing but a jay and the usual leavings of horses.

He fell in beside the dray for a stretch. The brewer's man was easy to talk once the subject was wolves.

"Aye, that one. Took Master Ellery's dog a week back, right about here —" he nodded at a bend where the verge widened and a rough fence ran off toward a sheep paddock. "Dusk, it was, and bold as a housecat. But she's not about by day, that one. Haven't seen hide nor hair of it in daylight, and I drive this road twice a week." He chewed his lip. "Folks say it denwards somewhere in the low scrub past the paddock, but that's guessing. Good luck to you."

Then he flicked the reins and the dray rolled on toward the gate.

Alaric stood on the verge at half past the hour, morning sun warming his shoulders, the road stretching both ways with its ordinary traffic, the paddock fence and the scrub beyond it sitting quiet under a settling of birds.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.perclerk_free","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.scribe_aldwatch","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.verge · time +15 (travel) · entity+ npc.brewers_man_verge brewer's man drayman on the verge road, easy to ta… · scene.entered {"id":"npc.brewers_man_verge","band":null} · fact.asserted {"fact":{"id":"f.npc_brewers_man_verge.occupation.261055b2.t8","s":"npc.brewers_man_verge","p":"occupation","o":"brewer's man","since":{"turn":8,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":fa… · scene.left {"id":"npc.brewers_man_verge"} · entity.updated {"id":"npc.brewers_man_verge","set":{"at":"loc.alderwatch.verge","away":{"where":null,"since":570}}} · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":570,"text":"public roadside verge outside Alderwatch: {pc}: \"I tuck the slip away, thank the clerk, and head out the gate toward the verge road where the wolf has been see… · pulse.outcome {"v":2,"turn":8,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1736,"repaired":false,"deltas":3,"rejected":0,"snaps":[{"seq":1,"type":"expected","rule":"presence","why":"the recorded state keeps npc.brewers_man_verge where…
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:15 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I head past the sheep paddock and work slowly through the low scrub, looking for tracks, dens or other sign of the wolf.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search the scrub for the wolf or its den

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the low scrub past the sheep paddock"},"relation":"search","quote":"I head past the sheep paddock and work slowly through the low scrub"},{"seq":2,"type":"activity","kind":"search","what":"tracks, dens or other sign of the wolf","minutes":null,"until":null,"quote":"looking for tracks, dens or other sign of the wolf"}]]
**Engine lines to narrator:** 1. SEARCHES the low scrub past the sheep paddock for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 87) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it. / 2. SEARCHES tracks, dens or other sign of the wolf for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 64) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The paddock fence had a gate, sagging open, and beyond it the ground fell into a shallow bowl of scrub — gorse, broom, old bramble — knee-high to chest-high, with rabbit runs stitching everywhere through it. He went in slowly and worked it.

He was methodical about it. He bent over the softer ground where the fence met the ditch and looked for long tracks, blunt claws, the paired drag of a tired paw. Nothing that wasn't sheep or hare. He pushed through the gorse stands one by one, checking the flattened patches where something might have lain, watching for old bones in the grass or a smell that had nothing to do with rabbits. The scrub was full of rabbit sign and nothing else: scat the size of beads, burrow mouths worn smooth, wool snagged on a thorn where a shepherd's flock had strayed in. He stood once over a hollow of pressed grass that looked promising and found a shed sheep's hoof and a beetle in it.

The morning got on. Sun came over the top of the bowl and the heat rose off the broom pods, and a family of stonechats scolded him from the top of the fence and moved along. He worked down into the far scrub, where the ground darkened and the ground cover thickened enough that a den could well have been cut into the slope, and went over it the same way — parting bramble, reading the earth. Earthworm casts, old frost-cracked stones, a pheasant that exploded up underfoot and frightened him more than it should have.

By the time he worked back out to the fence he had rabbit fur on his sleeves, sweat down his back and no sign of a wolf anywhere in the bowl — no tracks, no den, no kill cache, nothing but the honest clutter of ordinary wildlife.

The verge road lay open beyond the paddock in both directions, and the scrub covered a good few hundred yards of ground he had now covered himself.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the low scrub past the sheep paddock","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":87,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.verge","focus":["low"… · check.recorded {"what":"tracks, dens or other sign of the wolf","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":64,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.verge","focus":["tr…
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d3.1","s":"loc.alderwatch.verge","p":"shows","o":"no wolf sign in the scrub past the sheep paddock: no tracks, den or kill cache, only rabbit and sheep sign","since":{"turn":9,"minute":570},"until… · time +45 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":615,"text":"public roadside verge outside Alderwatch: {pc}: \"I head past the sheep paddock and work slowly through the low scrub, looking for tracks, dens or other sign of… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1565,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:30 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I give up on the scrub for now and ask the herder boy with the goats by the road whether he's seen the wolf or where it dens.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find better leads on the wolf

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The boy was back down the verge by then, seated on a milestone with his stick across his knees, watching the goats weed along the ditch grass. Old enough to work alone, young enough that his voice hadn't settled — thirteen, maybe fourteen, sunburnt and dusty to the knee.

When Alaric asked about the wolf, the boy shrugged the way country people shrug at questions from the city.

"I've heard it some nights. Off toward the river side, past where the road forks. Not this scrub." He stood up, goaded into thought by the grown man's asking. "My da says the same — it's no denser here, too many folk and dogs on the verge. He says it lies up in the osier beds by the water and comes over after dark."

He pointed with the stick, east along the road to where it split around a stand of elms, the near fork running on level and dry, the far one dipping away toward a line of willows where the ground turned green and soft in the distance.

"It took a goat off Wat's herd in the spring. Wat's still sour about it." The boy looked at Alaric's sword and plate, working that out. "You're the one they sent for it? It's a big grey one, they say. Bigger than it ought to be."

While he talked, Alaric's eye had caught on the ditch bank a few paces along the verge — a scattering of small bones picked clean and pale in the sun, rib and skull the size of a big cat's, a scrap of reddish hide still clinging to one. A dog, or something the size of one, eaten where it was caught, not carried off. A fox could make a mess like that, given a dead dog. The skull sat half-buried in the trampled edge where carts had ground the grass to mud, close by the bend, and there were no long tracks in the mud around it now.

The goats had drifted on. The boy waited, stick in hand, watching whether the adventurer wanted anything more of him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.boy_herder_verge goat herder thirteen-odd, sunburnt and dusty, stic… · scene.entered {"id":"npc.boy_herder_verge","band":null} · fact.asserted {"fact":{"id":"f.npc_boy_herder_verge.occupation.39204822.t10","s":"npc.boy_herder_verge","p":"occupation","o":"goat herder","since":{"turn":10,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":fal… · fact.asserted {"fact":{"id":"f.t10.m20.d2_2.1","s":"npc.boy_herder_verge","p":"says","o":"the wolf dens up in the osier beds by the water past where the road forks east, and comes over to the verge after dark","since":{"turn":10,"minu… · place+ loc.alderwatch.osier_beds_by_the_river (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.osier_beds_by_the_river","set":{},"report":{"by":"npc.boy_herder_verge","how":"told","where":"east past where the road forks, toward the line of willows where the ground turns green and soft","turn"… · fact.asserted {"fact":{"id":"f.t10.m20.d4_3.1","s":"npc.boy_herder_verge","p":"says","o":"the wolf took a goat off Wat's herd in the spring and Wat is still sour about it; it's said to be a big grey one, bigger than it ought to be","s… · entity+ mon.bones_verge_dog picked-clean bones on the ditch bank — r bones_ver… · scene.entered {"id":"mon.bones_verge_dog","band":null} · entity.updated {"id":"mon.bones_verge_dog","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.bones_verge_dog","set":{"profile":{"model":"creature","…
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["goat herder[npc.boy_herder_verge]","picked-clean bones on the ditch bank — r*[mon.bones_verge_dog]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I thank the boy and take the far fork toward the willows and the osier beds by the river, scouting the soft ground for wolf sign as I go.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Follow the lead toward the river osier beds

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.osier_beds_by_the_river","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I thank the boy and take the far fork toward the willows and the osier beds by the river, scouting the soft ground for wolf sign as I go"}]]
**Engine lines to narrator:** 1. GOES — to osier beds by the river: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The boy touched his cap and went after his goats, and the road took Alaric east. The bones on the ditch bank he passed a second time, and at a walking pace now there was more to read in them: the rib ends gnawed and split, the skull wedged in the trampled mud where something had stood over it and eaten, the reddish hide gone stiff as parchment. Whatever had done this ate well and unhurried, in the open, a stone's throw from cart traffic. That was its own kind of information.

The fork carried him down toward the river. The near ground stayed dry and gravelly, but the willows ahead grew into a rank green wall, and under them the earth softened. He watched it as he went — the wheel ruts giving way to cowpaths, the cowpaths to cattle-cropped turf — and where the turf darkened toward the water he started seeing what the verge road had never shown him.

Long tracks, four together, the front pair bigger. Blunt claws. Pressed deep, the way a heavy animal prints when it walks soft ground alone. They came down out of the willows at a diagonal, crossed the cattle path, went along it, and returned up into the beds. Not fresh — the mud had dried cracked inside each print — but not old either. Days, not weeks.

He followed the line in, slow, and the willow shade closed over him, cool and smelling of wet silt and rotting leaf. The osier beds proper were a maze of withy stumps and new green shoots over ground the river had once flooded: soft, pocked, quiet. The cattle path threaded into it and the tracks followed the path, and past the third bend he found the rest.

A shallow hollow in the withies, beaten flat and littered with fur — grey, coarse, some of it long enough he could pull it free of the stem it had snagged on. Cracked bones in the hollow's edge. A good wide bed, used more than once, close to water and close to the verge.

While he stood over it, out along the path ahead, in the deeper green where the light didn't reach, something moved between the withies — low, grey, unhurried, gone before his eye could fix it. Not running. Walking away, or walking around.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.boy_herder_verge","set":{"at":"loc.alderwatch.verge"}} · entity.updated {"id":"mon.bones_verge_dog","set":{"left":{"at":"loc.alderwatch.verge","minute":615,"turn":11,"leg":false}}} · moved → loc.alderwatch.osier_beds_by_the_river · place.updated {"id":"loc.alderwatch.osier_beds_by_the_river","set":{"known":"visited","visited":{"turn":11,"minute":615}}} · time +15 (travel) · place+ loc.osier_beds_by_the_river (wilderness, parent realm.valedorn_crown) · overreach.noted {"kind":"travel","what":"the reply took Alaric to osier beds by the river without a step of his"} · entity+ mon.monverge_wolf low grey shape moving unhurried between  mon.verge… · entity.updated {"id":"mon.monverge_wolf","set":{"habitat":null,"life_stage":"adult"}} · fact.asserted {"fact":{"id":"f.t11.m22.d5_2.1","s":"mon.monverge_wolf","p":"den_in_the_osier_beds","o":"beaten fur-and-bone hollow by the cattle path near water, used repeatedly","since":{"turn":11,"minute":630},"until":null,"visibili… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":630,"text":"osier beds by the river: {pc}: \"I thank the boy and take the far fork toward the willows and the osier beds by the river, scouting the soft ground for wolf s… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":1,"fight":false,"rejected_p… · extract.applied {"…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to osier beds by the river without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.osier_beds_by_the_river","atName":"osier beds by the river","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.osier_beds_by_the_river (osier beds by the river < Alderwatch); d0 10:15 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** ENGINE RESULT noted the previous reply overreached; narration still showed sign and a moving wolf. Quest counts at 0/1.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I draw my sword and move carefully toward where the grey shape slipped between the withies.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Engage the wolf

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"where the grey shape slipped between the withies"},"manner":{"kind":"stealth","scope":"action"},"quote":"move carefully toward where the grey shape slipped between the withies"}]]
**Engine lines to narrator:** 1. MOVES — to where the grey shape slipped between the withies, within osier beds by the river: he stays at osier beds by the river; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The blade came out of its sheath with a low scrape, and the willow shade took the light off the steel. He moved in the way the ground allowed — soft earth giving under each boot, withy stumps and new shoots catching at his greaves — following the line where the shape had gone. Not quietly; the osier beds did not permit quiet, and every step announced itself in the wet green.

The cattle path bent, and past the bend the beds deepened. Older willows here, half-fallen, their crowns grown into a roof that held the damp and the dark under it. The tracks were older and fewer this far in. The smell changed too: less silt and rot, more animal — musk and old blood, the same note the fur-and-bone hollow had carried but stronger, close, in the present tense.

He found the shape again at twenty paces.

The wolf stood between two fallen willows, broadside to him, head low over something in the litter — a dark mass he could not name from this angle, half-buried in leaves. It was grey as the herder boy had said and wrong in the way the boy had meant: tall through the shoulder, gaunt over the ribs, a big frame grown around not enough food. Its ears were up. They had been up since his first step on the path, he realized. It had been listening to him come for some time.

The wolf did not bolt. It lifted its head from the thing in the leaves, jaws wet to the wrist, and turned its face enough to find him — one yellow eye across the dark green, taking the measure of the steel in his hand and the man holding it.

Then it stepped off the mass, planted all four, and its back rose and its lips peeled back over its teeth, and it did not growl so much as let the growl come up out of its chest, low and continuous, a sound that made the damp air feel thinner.

It stood between him and the deeper beds, and it had stopped pretending to be anywhere else.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t24.half_buried_dark_mass_in_the_leaves","name":"half-buried dark mass in the leaves","kind":"resource","stack":true,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.alderwatch.osier_beds_… · check.recorded {"label":"Stealth (AGI 5) vs Detection of tall through the shoulder, gaunt over th (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":4,"success":true,"note":null,"by":"engine","what":"local stealth","at":"loc.al…
**World events:** entity+ mon.mongrey_verge_wolf tall through the shoulder, gaunt over th mon.grey_… · scene.entered {"id":"mon.mongrey_verge_wolf","band":null} · entity.updated {"id":"mon.mongrey_verge_wolf","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult","population":"loc.alderwatch.umland#wolf"}} · entity.updated {"id":"mon.mongrey_verge_wolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":… · scene.position {"id":"mon.mongrey_verge_wolf","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t12.m24.d3_3.1","s":"mon.mongrey_verge_wolf","p":"guards","o":"a dark mass in the leaf litter between two fallen willows","since":{"turn":12,"minute":630},"until":null,"visibility":"public","importance":… · scene.awareness {"id":"mon.mongrey_verge_wolf","level":"aware"} · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.mongrey_verge_wolf","level":"suspicious"} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":630,"text":"osier beds by the river: {pc}: \"I draw my sword and move carefully toward where the grey shape slipped between the withies.\"","who":["pc"],"about":["mon.mon… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu……
**Corrections:** ["LOCAL STEALTH — osier beds by the river: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.osier_beds_by_the_river","atName":"osier beds by the river","focus":null,"missed":[]}
**State:** loc.alderwatch.osier_beds_by_the_river (osier beds by the river < Alderwatch) → loc.alderwatch.osier_beds_by_the_river (osier beds by the river < Alderwatch); d0 10:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["tall through the shoulder, gaunt over th*[mon.mongrey_verge_wolf]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** I close in a step and swing my sword at the gaunt grey wolf.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.mongrey_verge_wolf","ok":true}],"looks":[{"hud":["open:combat-start"],"steps":[{"step":"open:combat-start","ok":true}]}],"problem":null}
*intent:* Engage the wolf in combat

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.mongrey_verge_wolf","sprint":null,"quote":"I close in a step"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.mongrey_verge_wolf","quote":"swing my sword at the gaunt grey wolf"}]]
**Engine lines to narrator:** 

**Narrator:** The step closed the ground, and the wolf met it before his swing could.

It came off its haunches low and fast, half the distance gone in one rush through the withies, and its jaws found the meat of his forearm where it turned to cover — a hard, grinding clamp that scored the leather of his bracer and sent a hot line of pain up under the armor, then it was shoved off by its own weight as his sword came around.

The Starter Longsword took it through the ribs on the follow-through, steel meeting bone, and the big grey frame dropped mid-turn, skidding on the soft green. One hind leg kicked twice against a fallen willow, scraped, and went still.

The yellow eye fixed on nothing. The growl ran out of the air between one breath and the next.

Silence came back over the osier beds in layers — the river first, then the insects, then the drip of the willows — and the dark mass in the leaf litter where the wolf had stood resolved itself at last: a cart dog, or most of one, a border collie's build under the mud and flies, dragged here and cached. Days old.

Blood on the withies. Blood on his own sleeve where the bite had scored him, stinging now that he had the time to feel it — shallow, more crushed than cut. The wolf's head lay against the willow litter, gaunt even in death, the ribs too clear under the hide. A big animal gone hungry before it had ever met a blade.

The pelt came loose into his pack with the familiar, weightless ease of the magic pouch, and one long curved fang from the wolf's jaw with it, cool as a stone. Somewhere back along the path, a startled coot out on the water called twice and settled.

The contract was a dead wolf. It was done.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t13","phase":"ACTIVE","round":2,"order":["mon.mongrey_verge_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level"… · resource.changed {"id":"pc","resource":"hp","value":83} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.mongrey_verge_wolf","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Gaunt Grey Wolf A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:warrior.basic_attack"} · encounter.ended {"id":"enc.t13","summary":{"defeated":["mon.mongrey_verge_wolf"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"… · object.created {"object":{"id":"obj.loot.gaunt_grey_wolf.pelt.f","name":"F-Rank Gaunt Grey Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":13,"how":"loo… · object.created {"object":{"id":"obj.loot.gaunt_grey_wolf.fang.f","name":"F-Rank Gaunt Grey Wolf Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":13,"how":"loo… · quest.ready {"id":"quest.lone_wolf_o…
**World events:** scene.awareness {"id":"mon.mongrey_verge_wolf","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.mongrey_verge_wolf.status.t13","s":"mon.mongrey_verge_wolf","p":"status","o":"dead","since":{"turn":13,"minute":630},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"… · knowledge.gained {"who":"pc","about":"f.mon.mongrey_verge_wolf.status.t13","stance":"knows","source":"witnessed","turn":13,"minute":630} · memory.recorded {"memory":{"id":"m.enc.t13","turn":13,"minute":630,"text":"Fight at osier beds by the river: {pc} (Basic Attack) vs the tall through the shoulder, gaunt over th — killed.","who":["pc","mon.mongrey_verge_wolf"],"witnesses… · entity.updated {"id":"mon.mongrey_verge_wolf","set":{"looted":"enc.t13"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1116,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.osier_beds_by_the_river","atName":"osier beds by the river","focus":null,"missed":[]}
**State:** loc.alderwatch.osier_beds_by_the_river (osier beds by the river < Alderwatch) → loc.alderwatch.osier_beds_by_the_river (osier beds by the river < Alderwatch); d0 10:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 83 xp 60 lvl 1; present ["tall through the shoulder, gaunt over th*[mon.mongrey_verge_wolf dead]"]
**Player's next observation:** The wolf quest is READY 1/1; also found it had cached a dead cart dog. Bitten for 2 HP.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I wipe my blade clean and head back to the Adventurers' Guild in Alderwatch to turn in Lone Wolf on the Verge — one gaunt grey wolf killed.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in the wolf contract at the Guild

**Plan:** [[{"seq":1,"type":"other","what":"wipes his blade clean","quote":"I wipe my blade clean"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","quote":"head back to the Adventurers' Guild in Alderwatch"},{"seq":3,"type":"quest.turn_in","quest":"quest.lone_wolf_on_the_verge","partial":null,"quote":"to turn in Lone Wolf on the Verge — one gaunt grey wolf killed"}]]
**Engine lines to narrator:** 1. DOES — "I wipe my blade clean": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 3. TURNS IN — "Lone Wolf on the Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 70 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The wolf's blood came off the blade onto a handful of willow leaves, two passes, three, until the steel showed plain again, and the sword went home in its sheath. He bound his sleeve over the bite — shallow, ugly, nothing worse — and turned back along the cattle path.

The verge road was drier going west, the fork passed again, and the sun stood well up by the time Alderwatch's wall rose ahead of him, the tiles of the roofs beyond it catching the mid-morning light. Cart traffic at the gate was thinning toward lunchtime, and the streets ran busy and ordinary, the way a city does when its menaces die in the willows where they belong.

The Guild hall received him with its smell of ink and dust. The long counter was manned, and the free clerk was there — she glanced up, saw who it was, and her eyes went to his sleeve.

"That was quick," she said, and held out her hand for the slip. "The wolf?"

"One wolf. Big and gaunt, dens in the osier beds by the fork. Killed the cart dog it was eating before I got there."

She unrolled the slip, found the READY seal, and the counter-clerk at the ledger dipped a pen and made the entry beside it. "Forty gold for the contract, correct. Try not to bleed on the counter." She counted the coins out into two neat stacks, checked each one by habit as she pushed them across, and the forty joined what he carried.

The small pouch sat heavier by its weight. Forty gold for the wolf, on top of the seventy already in hand.

"Boards are through there," she said, already turning to the next matter on her desk. "Anything that wants you at your rank, it'll be on them."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Lone Wolf on the Verge","quest":"quest.lone_wolf_on_the_verge","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Lone Wolf on the Verge","quest":"quest.lone_wolf_on_the_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.lone_wolf_on_the_verge","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":3}
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.lone_wolf_on_the_verge","s":"pc","p":"completed_contract","o":"Lone Wolf on the Verge","since":{"turn":14,"minute":645},"until":null,"visibility":"public","importance":0.7,"hard":false… · REJECTED coin.gift:schema  · scene.entered {"id":"npc.perclerk_free","band":null} · scene.awareness {"id":"npc.perclerk_free","level":"aware"} · knowledge.gained {"who":"npc.perclerk_free","about":"f.pc.completed.quest.lone_wolf_on_the_verge","stance":"knows","source":"witnessed","turn":14,"minute":645} · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":645,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I wipe my blade clean and head back to the Adventurers' Guild in Alderwatch to turn in Lone Wolf on the Verge — o… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1300,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.osier_beds_by_the_river (osier beds by the river < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:30 → d0 10:45; gold 30 hp 83 xp 60 lvl 1 → gold 70 hp 83 xp 75 lvl 2; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]"]
**Player's next observation:** Stat list has no END; using AGI instead. There is a 'Erneut übernehmen' retry control for the incomplete world takeover.

## Turn 15 (chat 29/30, reply: system)
**Player (via text):** #assign STR 2 VIT 2 AGI 1
*HUD:* {"steps":[],"looks":[{"hud":["#assign STR 2 VIT 2 END 1"],"steps":[{"step":"#assign STR 2 VIT 2 END 1","ok":false,"problem":"no such control on the screen"}],"note":"\"#assign STR 2 VIT 2 END 1\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["tab-sheet"],"steps":[{"step":"tab-sheet","ok":true}]}],"problem":null}
*intent:* Spend the five free stat points as a warrior

**System panels:** [SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
AGI +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
AGI +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"AGI","amount":1}
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:45 → d0 10:45; gold 70 hp 83 xp 75 lvl 2 → gold 70 hp 83 xp 75 lvl 2; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]"]
**Player's next observation:** Note: a stray German label 'Erneut übernehmen' remains on the incomplete world takeover; stat assignment succeeded (STR 8, VIT 8, AGI 6).

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** I turn to the board and take the boars in the south orchard contract, then check the quest panel to confirm it's ACTIVE.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* Pick the next F-rank contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.boars_in_the_south_orchard","quote":"I turn to the board and take the boars in the south orchard contract"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Boars in the South Orchard" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 2 kills — counts: grown boar kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's two mature wild boars breaking through the fence rows of the southern cider orchards each night, uprooting trees and gouging the drainage ditches at southern cider orchards below Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (55 gold), XP, completed-contract credit and promotion remain engine-owned a…

**Narrator:** The board through the side door held its rows of slips, and the boar notice hung where he had seen it that morning, the paper crisp at the fold where other hands had lifted it and set it back. Two mature wild boars, southern cider orchards, fence rows broken and ditches gouged, fifty-five gold. He pulled it free and carried it back to the long counter.

The free clerk took the slip, glanced at it, and reached for the ledger without needing to be told. "Boars," she said, pen scratching. "The orchard men are tired of it. They've been complaining to the fruit exchange, the exchange to us, and meanwhile the trees keep coming up root and all." She stamped the counterfoil, made the entry, and slid the slip back across with the Guild seal on it. "It's yours now. Two grown boars, killed however you manage it — they don't want the carcasses brought in, the local buyers will haggle with whoever drags them out."

She looked at his sleeve again. "Get that seen to if it swells. Boar will ruin you worse than a wolf if they catch you square on, and there are two of them."

The seal on the slip sat fresh and dark, the contract active under it, and the paper went where the wolf's had gone. Outside the hall's windows, the morning was heading toward noon over the rooftops, and the south orchards lay a few miles off beyond the wall, downhill toward the river terraces.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.boars_in_the_south_orchard","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.boars_in_the_south_orchard","name":"Guild contract slip: Boars in the South Orchard","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.boars_in_the_south_orchard","s":"pc","p":"accepted_contract","o":"Boars in the South Orchard","since":{"turn":15,"minute":645},"until":null,"visibility":"public","importance":0.7,"hard"… · knowledge.gained {"who":"npc.perclerk_free","about":"f.pc.accepted.quest.boars_in_the_south_orchard","stance":"knows","source":"witnessed","turn":15,"minute":645} · fact.asserted {"fact":{"id":"f.t15.m32.d3.1","s":"npc.perclerk_free","p":"occupation","o":"Guild clerk logging contracts at the long counter","since":{"turn":15,"minute":645},"until":null,"visibility":"public","importance":0.5,"hard":… · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":645,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I turn to the board and take the boars in the south orchard contract, then check the quest panel to confirm it's … · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1464,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:45 → d0 10:45; gold 70 hp 83 xp 75 lvl 2 → gold 70 hp 83 xp 75 lvl 2; present ["guild clerk[npc.perclerk_free home loc.alderwatch.guild_hall]"]
**Player's next observation:** Boars quest confirmed ACTIVE 0/2; carcasses left for local buyers.

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I head out the south gate toward the cider orchards to hunt the two boars.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the boar contract area

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.southern_cider_orchards_below_alderwatch","quote":"I head out the south gate toward the cider orchards to hunt the two boars."}]]
**Engine lines to narrator:** 1. GOES — toward southern cider orchards below Alderwatch: on the way something stops him (THE ROAD below); southern cider orchards below Alderwatch is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric.

**Narrator:** The south gate let him out onto the river terrace road, and the city fell behind in stages — first the walls, then the whitewashed outer farms with their stacked firewood, then open grass going down toward the orchard country. The afternoon was warm, and his sleeve pulled at the bite with every long stride.

The orchards announced themselves before he could see them: a smell of crushed windfall, sweet and sour at once, drifting up the slope. Rows of gnarled cider apples came down the hillside in lines, grass between them thick and uncut, and down at the lowest rows, where a drainage ditch ran along a fence line, something had been at work. A whole apple tree, forty years old by the look of it, lay heaved over root ball skyward, roots torn and still green. Beyond it a second. The fence posts were smashed flat, the wire trampled into the mud.

Then the people, before the pigs. Three men stood by the ditch with a ladder and a spade, and the eldest — grey-bearded, sleeves rolled, a farm set in his shoulders — saw Alaric coming down the row and went still, then lifted his chin at the man beside him.

"Guild man," the younger one said, and the eldest looked him over once, plainly reading the sword.

"Whoever pays for it," he said, not greeting, "the two boars came through again last night. Smashed what you see here, and they'll be back tomorrow night, they always come the same way — down the ditch and into the windfalls at first dark." He shifted the spade. "Big as calves, the both of them. We've a stand of heifers up the far shed we can't leave, so if you're wanting to wait for them, the ditches is where they walk."

Down the slope, deeper into the orchard, a shape moved at the end of a row — then stopped. A boar, standing sideways in the grass between two apple trees, broad and grey-bristled and wrong to the eye, that low heavy front with the tusks. Forty paces off, head coming round, and it had wind.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland · moved → undefined · time +30 (travel) · entity+ npc.farmereldest farmer grey-bearded farm-set shoulders holds a spa… · scene.entered {"id":"npc.farmereldest","band":null} · fact.asserted {"fact":{"id":"f.npc_farmereldest.occupation.79bade0d.t16","s":"npc.farmereldest","p":"occupation","o":"farmer","since":{"turn":16,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · REJECTED person.new:ambient  · entity+ mon.boarorchardseen broad grey-bristled boar big as a calf tusked, low… · scene.entered {"id":"mon.boarorchardseen","band":null} · entity.updated {"id":"mon.boarorchardseen","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.boarorchardseen","set":{"variation":"strong"}} · entity.updated {"id":"mon.boarorchardseen","set":{"profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":49,"atk":13,"def":3,"mdef":1,"init":9,"att… · scene.position {"id":"mon.boarorchardseen","band":"MEDIUM","cover":"none"} · fact.asserted {"fact":{"id":"f.t16.m34.d8_4.1","s":"boars.orchard","p":"destroyed","o":"lowest orchard fence row, two apple trees and the wire fence","since":{"turn":16,"minute":675},"until":null,"visibility":"public","importance":0.5… · knowledge.gained {"who":"npc.farmereldest","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":675} · memory.recorded …
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[{"to":"loc.alderwatch.umland.southern_cider_orchards_below_alderwatch","name":"southern cider orchards below Alderwatch","cls":"halt","told":false,"partial":"loc.alderwatch.umland"}]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 10:45 → d0 11:15; gold 70 hp 83 xp 75 lvl 2 → gold 70 hp 83 xp 75 lvl 2; present ["farmer[npc.farmereldest]","broad grey-bristled boar*[mon.boarorchardseen]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** I close on the boar at the end of the row and attack.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.boarorchardseen","ok":true},{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* Engage Wild Boar A with basic attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.boarorchardseen","sprint":null,"quote":"I close on the boar at the end of the row"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.boarorchardseen","quote":"attack."}]]
**Engine lines to narrator:** 

**Narrator:** The boar did not wait to be approached. It came the moment he shifted toward the row — a low charging rush through the tall grass, two bounds that closed forty paces to nothing, and the grunt of it arrived the same instant as the animal, grey bristles and tusk and the smell of musk and crushed apple.

He met it with steel. The longsword came around as it closed and bit into the shoulder mass, a solid two-handed stroke that sank deep and turned the charge's weight; the boar shrieked, a high ripping squeal nothing like a pig, blood welling dark along its bristled flank.

Then the tusks. Its head whipped low and sideways, and a tusk caught him across the thigh — a short, savage tear through trouser and skin that burned like a brand and spun him half a step. The wound ran warm down his leg inside the armor's skirt, shallow but mean.

The boar wheeled a pace off, head low, blood pattering into the grass, its little eyes fixed on him. Behind, faintly, a man's voice shouted something down the rows — the farmer, distantly — but the boar filled the world. It dug one front hoof into the turf, once, and lowered its head again.

His sword stood between them, and his thigh throbbed with every heartbeat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t17","phase":"ACTIVE","round":0,"order":["mon.boarorchardseen","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2… · resource.changed {"id":"pc","resource":"hp","value":78} · resource.changed {"id":"pc","resource":"sta","value":90}
**World events:** scene.awareness {"id":"mon.boarorchardseen","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":995,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 11:15 → d0 11:15; gold 70 hp 83 xp 75 lvl 2 → gold 70 hp 78 xp 75 lvl 2; present ["farmer[npc.farmereldest]","broad grey-bristled boar*[mon.boarorchardseen]"]
**Player's next observation:** Combat panel already lists target and turn order; no engine bug seen.

