# Digest partial (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via ?):** I choose Rogue as my base class.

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via ?):** I pick Razor Cut and Piercing Thrust as my two starter skills.

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Piercing Thrust (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Piercing Thrust (P1)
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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via ?):** I walk into Ashbridge and head for the Adventurers' Guild to register as an adventurer.

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk into Ashbridge and head for the Adventurers' Guild"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as an adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road to Ashbridge ran beside a lazy brown river, and the smell reached him before the walls did — tanneries, sharp and sour, mixing with woodsmoke from the morning fires. Carts rolled ahead of and behind him: a brewer's dray, a drover prodding six narrow-horned goats, a tinker whose pots clattered at every rut. Nobody gave the stranger a second look.

The gates stood open, a pair of watchmen leaning on halberds who glanced at his dagger, his pack-less hip, his unmarked clothes, and waved him through with the boredom of men who had waved through a thousand worse.

Inside, the city woke around him. Apprentice tanners hurried through the morning damp with slung hides. A woman sold hot barley rolls from a brazier by the fountain. Over a lane of workshop doors rose the stone bridge itself, and set into its parapet he passed a blackened old beam, half a palm's width of char smoothed shiny by countless hands. A tanner-boy crossing with a basket touched it in passing without even looking. A returning hunter just behind him did the same, lips moving on some short half-spoken charm.

The Guild hall sat two streets off the bridge square: a long stone building with the bronze sword-and-staff crossed behind a shield set above its door, dark green paint gone chalky with weather. He pushed inside. Warm air, tallow light, the scratch of a quill somewhere. A bulletin board ran along the left wall under a curl of papers; a long counter dominated the room, and behind it a broad woman with grey-shot braids and ink to her elbows was stamping a ledger. She finished her line, then looked up.

"Morning. Business?"

She listened to him, set down the stamp and pulled a fresh folio toward herself. "Right. Registration. I'll need a name for the book — spoken and then written, your hand if you've got one. You start at Novice rank, that's the bottom rung of ours, same as everyone. Doesn't say a thing about how strong you are — that gets read off you separately, and the plate stays quiet about it."

She turned the folio around and squared it on the counter.

"One-time fee, twenty gold, and that covers your plate, your registration here at Ashbridge hall, and access to the contract rolls a…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.lame_ewe_killer_on_the_south_pastures","title":"Lame Ewe-Killer on the South Pastures","kind":"guild_contract","client":"Goodwife Hessil, shepherd of the Ashbridge fold","giver":null,"rank":"Novice"… · quest.created {"quest":{"id":"quest.drive_off_the_quarry_spiders","title":"Drive Off the Quarry Spiders","kind":"guild_contract","client":"Foreman Aldric of the old Ashbridge quarry","giver":null,"rank":"Novice","level":4,"qtype":"sta… · quest.created {"quest":{"id":"quest.serpents_at_reedfen_pool","title":"Serpents at Reedfen Pool","kind":"guild_contract","client":"Reedfen cutters' association","giver":null,"rank":"Novice","level":3,"qtype":"standard","payout_gold":9… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens — Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard… · quest.created {"quest":{"id":"quest.the_coopers_adze_at_willow_ford","title":"The Cooper's Adze at Willow Ford","kind":"guild_contract","client":"Master Dannel Cooper, Ashbridge waterside","giver":null,"rank":"Novice","level":2,"qtype…
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · place+ loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures","set":{"populations":[{"anchor":"wolf","species":"grey scrub wolf","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_abandoned_workings_of_the_old_ashbridge_quarry (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_abandoned_workings_of_the_old_ashbridge_quarry","set":{"populations":[{"anchor":"arthropod","species":"web-legged quarry spider","levels":[4,7]}]}} · place+ loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","set":{"populations":[{"anchor":"serpent","species":"marsh serpent","levels":[1,3]}]}} · place+ loc.ashbridge.umland.willow_ford (site, parent loc.ashbridge.umland) · REJECTED fact:guild_canon  · REJECTED answer:schema  · entity+ npc.clerk_ashbridge_guild guild clerk broad woman with grey-shot braids and … · scene.entered {"id":"npc.clerk_ashbridge_guild","band":null} · entity.updated {"id":"npc.clerk_ashbridge_guild","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_ashbridge_guil.occupation.d702c3f4.t3","s":"npc.clerk_ashbridge_guild","p":"occupation","o":"Guild clerk","since":{"turn":3,"min…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via ?):** I write my name in the folio and pay the twenty gold registration fee.

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"I write my name in the folio"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"pay the twenty gold registration fee"}],[{"seq":1,"type":"guild.register","quote":"I write my name in the folio"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"the twenty gold registration fee"},"quote":"pay the twenty gold registration fee"}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk counted the twenty gold across her palm in two stacks, weighed them by feel, and swept them into a lockbox drawer. Then she read the name he'd written, copying it onto the register in her own careful hand while the quill scratched.

"Alaric." She said it once, like she was filing it. "Right."

From under the counter she lifted a shallow dish of dark stone, a palm's-width crystal set upright in it, and turned it toward him. "Hand on this. Just the one hand."

The crystal was cool under his palm for a breath, then warm, and a faint amber light crawled up inside it, dull as a coal.

"F," she said, reading it without ceremony. "That's your Power Rank — what you actually are, not what we call you. Everyone starts somewhere. Half the Master ranks in the province were F at a counter like this one."

She took the crystal away, and the warmth left his hand with it. Then she drew a small square of dark steel from a drawer and passed it over the counter: palm-sized, cooler than it looked, the crossed sword and staff behind a shield stamped in bronze on the face, the rim plain and unnotched. She turned it over briefly — his name, the Ashbridge hall, a registry number cut fine into the back — before he took it.

"Carry that. Not the pouch, the person. It's how the Guild knows who's owed, who's paid and who's in the ground." She said it flat, a line worn smooth by years of saying it. "You can take contracts up to Novice rank now, at any branch. Sit the board before you sit your purse somewhere: novice work is what the letters say it is."

She hooked a thumb at the left wall, where a narrow green board hung crowded with papers under a curl of notices.

"Five posted this morning. Hunts, a clearance, an odd job. Read what you like — tell me the one you want, and we'll make it yours." She was already stamping the next ledger line as she spoke; behind her a boy hauled a crate through a back door, and somewhere above them a floorboard creaked under someone's boots.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I write my name in the folio and pay the twenty gold registration fee.\"","who":["pc"],"about":["npc.clerk_ashbridge_… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2392,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via ?):** I go to the green board and read the five posted notices.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the green board"},"quote":"I go to the green board"},{"seq":2,"type":"board.read","rank":"Novice","quote":"read the five posted notices"}]]
**Engine lines to narrator:** 1. MOVES — to the green board, within Adventurers' Guild hall, Ashbridge: he stays at Adventurers' Guild hall, Ashbridge; no other place is reached by this step. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Lame Ewe-Ki…

**Narrator:** The board smelled of pipe smoke and old glue. Five notices hung there, pinned over older, faded ones: three hunts, a Dungeon clearance, a recovery job. He read them over while the hall went on behind him — a pair of Proven-rank men argued in low voices over a map spread on a bench, and the clerk's stamp kept up its slow beat.

A grey scrub wolf had been laming ewes at the south pastures; the shepherd wanted one hide's worth of justice, forty gold. The old quarry up the track had spiders in it, web-legged ones, and the foreman was paying well for three — but the notice itself noted they ran bigger than a first-day hunter. East of the quarry track lay Reedfen Pool, where the cutters were losing patience with marsh serpents, four of them for ninety gold. The Guild's own posting offered seventy for clearing the first level of the Mossback Warrens, the goblin hill half a day east — the notice didn't bother hiding that it meant warrens, which meant groups, which meant worse odds alone. And last, a quiet one: a cooper's journeymarked adze dropped in the shallows at Willow Ford on market day, fifty-five gold to whoever found it and brought it back.

A woman in a rain-stiff cloak reached past his shoulder and pulled the spider notice's wooden tally-slip off its nail, tucking it into her belt with a glance at the counter — but the paper stayed on the board behind her.

The clerk caught his eye over her ledger without pausing her stamping. "Anything take your fancy, or you want the shape of one before you bite?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk_ashbridge_guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.lame_ewe_killer_on_the_south_pastures","quest.drive_off_the_quarry_spiders","quest.serpents_at_reedfen_pool","quest.clear_mossback_warrens_level_1","quest.the_…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Lame Ewe-Killer on the South Pastures","turn":5,"mi… · place.updated {"id":"loc.ashbridge.umland.the_abandoned_workings_of_the_old_ashbridge_quarry","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Drive Off the Quarry Spiders","turn":5,"minute":… · place.updated {"id":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Serpents at Reedfen Pool","turn":5,"minute":555}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens — Level 1","turn":5,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.willow_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Cooper's Adze at Willow Ford","turn":5,"minute":555}} · REJECTED person.new:ambient  · REJECTED listing.gone:board_first_display  · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I go to the green board and read the five posted notices.\"","who":["pc"],"about":["npc.clerk_ashbridge_guild"],"wit… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":…
**Corrections:** ["The newly displayed Guild listing \"Drive Off the Quarry Spiders\" remains AVAILABLE to Alaric for this Guild day; background adventurers do not consume one of his five daily choices."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via ?):** I tell the clerk I'll take the Lame Ewe-Killer contract on the South Pastures and press the Annehmen option on that notice.

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.lame_ewe_killer_on_the_south_pastures","quote":"I'll take the Lame Ewe-Killer contract on the South Pastures"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Lame Ewe-Killer on the South Pastures" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's grey scrub wolf at the dry gully at the edge of the south pastures is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Aye, the ewe-killer." She pulled the notice's particulars from a folder, copied a line into her ledger, and drew a slip of stiff Guild paper toward her — the seal at its foot stamped in wax the color of old honey. "Contract's yours. Nobody else touches it now."

She passed it over the counter. The slip carried the job in a few plain lines: the south pastures, the shepherds' losses, forty gold on turn-in at a desk like this one. The seal sat dull for now, unlit.

"Seal wakes when the work's done," she said. "Bring the slip back here, or any branch, and you get your forty."

She leaned an elbow on the counter, and for a moment the ledger got none of her attention. "What the notice doesn't tell you: the south pastures are the ones by the river bend, south side, past the tanner yards — you'll see the folds, dry-stone walls, and the dogs will announce you long before you see a shepherd. The wolf's been working a dry gully at the edge of the grazing, so they say. Clever ones don't stay where they're say. Grey scrub wolf, grown, and it's been fed well all spring on mutton, so don't take it lightly."

Somewhere behind him the spider-woman was already gone out the door, cloak still dripping.

"That's the shape of it." The clerk straightened, and the stamp resumed its slow beat. "Anything else, or are you walking south?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.lame_ewe_killer_on_the_south_pastures","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.lame_ewe_killer_on_the_south_pastures","name":"Guild contract slip: Lame Ewe-Killer on the South Pastures","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[]…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.lame_ewe_killer_on_the_south_pastures","s":"pc","p":"accepted_contract","o":"Lame Ewe-Killer on the South Pastures","since":{"turn":6,"minute":555},"until":null,"visibility":"public","i… · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.accepted.quest.lame_ewe_killer_on_the_south_pastures","stance":"knows","source":"witnessed","turn":6,"minute":555} · scene.awareness {"id":"npc.clerk_ashbridge_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I tell the clerk I'll take the Lame Ewe-Killer contract on the South Pastures and press the Annehmen option on that … · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2307,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via ?):** I head south out of the Guild, past the tanner yards to the sheep pastures by the river bend, and look for the shepherds or the dry gully at the edge of the grazing.

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures","quote":"I head south out of the Guild, past the tanner yards to the sheep pastures by the river bend, and look for the shepherds or the dry gully at the edge of the grazing"}]]
**Engine lines to narrator:** 1. GOES — to the dry gully at the edge of the south pastures: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south gate let him out onto a cart track still muddy from the night's dew. Tanners' yards came first — the reek of lime and wet hides hanging over scrubbed gray pelts stretched on frames — and then the smell gave way to grass and the slow water of the river bending south. The pastures ran along its far side, dry-stone walls in long broken lines, and a fold of sheep stood huddled in one corner of them like a fist of wool.

The dogs announced him from a good quarter mile off, two of them, deep-chested voices carrying across the flat until a man's shout called them down. The shepherd himself stayed with his flock — a lean older fellow with a crook and a waxed coat — and called across the wall as Alaric passed.

"Guild man, is it?" A look at the slip in his hand answered the question. "Gully's that way, past the big thornbush, where the ground dips. Took three ewes this month. Leave the leg if you can — meat's meat." He turned back to his sheep before the sentence finished.

The thornbush marked it well enough: a black crowning of spikes, and past it the grass sank away into the gully, a dry winding channel of pale earth and fallen stones, maybe a man's height deep, running along the pasture's edge. If the wolf used it, it was a road with good walls of its own.

The bottom was tracked with sign. Not old: a line of prints in the soft earth, doglike but larger, a claw-gouged patch where something had scrabbled up the bank, and a flattened stretch of grass inside the channel where a body had waited. Downhill, further along the bend, the smell hit — the sour, thick reek of a spot something had been returning to, faint on the warm morning air.

Then the wind shifted, and from somewhere down the gully ahead came a single sound: not a howl. A short, low huff, like a breath drawn through a closed throat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_ashbridge_guild","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures · place.updated {"id":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · entity+ npc.shepherd_south_pastures shepherd lean older fellow with a crook and a wax · scene.entered {"id":"npc.shepherd_south_pastures","band":null} · fact.asserted {"fact":{"id":"f.npc_shepherd_south_pastu.occupation.e4ed04b6.t7","s":"npc.shepherd_south_pastures","p":"occupation","o":"shepherd","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"har… · fact.asserted {"fact":{"id":"f.t7.m14.d3_2.1","s":"npc.shepherd_south_pastures","p":"occupation","o":"shepherd of the south pastures","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · thread.set {"thread":{"id":"thread.t7.1","text":"A short, low huff, like a breath drawn through a closed throat, from somewhere down the gully ahead","kind":"sign","status":"open","since":{"turn":7,"minute":615},"updated":{"turn":7… · knowledge.gained {"who":"npc.shepherd_south_pastures","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":615} · memory.recorded {"memory":{"id":"m.t7.seen.npc.shepherd_south_pastures","turn":7,"minute":615,"text":"first saw {pc} at the dry gully at the edge of…
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures","atName":"the dry gully at the edge of the south pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures (the dry gully at the edge of the south pastures < Ashbridge countryside); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.shepherd_south_pastures]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via ?):** I draw my blade and move up the gully low and slow, keeping to the wall of the channel, to find the wolf before it finds me.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the sound of the huff down the gully"},"mark":"thread.t7.1","relation":"search","manner":{"kind":"stealth","scope":"action"},"quote":"I draw my blade and move up the gully low and slow, keeping to the wall of the channel, to find the wolf before it finds me"}]]
**Engine lines to narrator:** 1. SEARCHES the sound of the huff down the gully for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 99) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He went up the gully with his blade out, close along the bank where the shade was deepest, moving from stone to stone with his weight on his heels. The reek strengthened as he worked downhill — sour hide and old blood, a den smell — and twice he froze when a wren flushed from the thornbush above him. The huff did not come again.

He gave it a long while. The bend, the pale earth, the flattened wait-spot left behind him; ahead, another hundred paces of winding channel, the torn claw-mark on the bank, the wind failing and shifting and failing again. He stopped and listened until the quiet stopped being quiet and became just a field: sheep in the far grass, the river, a dog barking once and quitting.

Nothing moved in the gully. No tracks past the ones he'd already found, no fresh scrape, no thread of the smell any stronger than before. Where the huff had come from — if it had come from ahead at all, and not somewhere along the bank behind him — there was no sign of it now.

The morning was warm, and the water of the river made a soft glass on the slope above him. The gully went on around the bend, and the bend went on out of sight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the sound of the huff down the gully","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":99,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.ashbridge.umland.the_dry_gully_at_t…
**World events:** thread.set {"thread":{"id":"thread.t7.1","text":"The huff did not come again; no tracks, scrape or smell ahead — the sound may have come from the bank behind him","kind":"sign","status":"open","since":{"turn":7,"minute":615},"updat… · time +30 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":645,"text":"the dry gully at the edge of the south pastures: {pc}: \"I draw my blade and move up the gully low and slow, keeping to the wall of the channel, to find the wol… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2104,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures","atName":"the dry gully at the edge of the south pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures (the dry gully at the edge of the south pastures < Ashbridge countryside) → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures (the dry gully at the edge of the south pastures < Ashbridge countryside); d0 10:15 → d0 10:45; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.shepherd_south_pastures]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via ?):** I climb out of the gully and circle back along the bank behind me, checking the ground where the huff may have come from.

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the top of the bank"},"relation":"exit","quote":"I climb out of the gully"},{"seq":2,"type":"go","to":{"scene":"the bank behind him, where the huff may have come from"},"relation":"search","quote":"circle back along the bank behind me, checking the ground where the huff may have come from"}]]
**Engine lines to narrator:** 1. GOES — to the top of the bank, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He sheathed nothing but sheathed his noise — blade still out, he took the bank at an easy rise where the earth crumbled, and came up onto the pasture's edge above the channel. Then he turned back along the top, keeping off the rim a few paces so his shadow wouldn't break against the gully's far wall.

Twenty paces back he found it. A bed in the coarse grass just below the crest of the bank, broad and pressed flat, close enough to the edge that the animal lying in it would have had the whole channel below — the wait-spot, the winding bend, all of it — at the length of one downward glance. Prints around it told the same story: it had come up here often, the grass worn in a path no wider than a fox run, and a fresh scat near the path still held a curl of grey wool and a shred of cured hide.

The wind sat still now. From this spot the gully's whole hidden length lay open to whoever owned it, and Alaric stood square in the middle of the view.

The huff came again, close — one slope behind and above him, at the treeline where the pasture ground gave way to scrub and scattered pines. A shape broke from it in the same breath: grey, deep through the chest, running the crest parallel to the bank at an easy lope, head turned to keep him in one amber eye. It did not charge and it did not flee. It ran, watched, and began, very gradually, to fall behind the bend — as if measuring how far he'd let it go.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (site, parent loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures) · entity.updated {"id":"npc.shepherd_south_pastures","set":{"at":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures"}} · moved → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank · time +15 (travel) · entity+ mon.cgrey_scrub_wolf_crest deep-chested grey wolf, loping the crest c.grey_sc… · scene.entered {"id":"mon.cgrey_scrub_wolf_crest","band":null} · entity.updated {"id":"mon.cgrey_scrub_wolf_crest","set":{"habitat":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures","life_stage":"adult"}} · entity.updated {"id":"mon.cgrey_scrub_wolf_crest","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"atta… · scene.position {"id":"mon.cgrey_scrub_wolf_crest","band":"MEDIUM","cover":"none"} · fact.asserted {"fact":{"id":"f.t9.m18.d4_3.1","s":"the dry gully at the edge of the south pastures","p":"has","o":"a worn wolf watch-spot on the bank crest overlooking the whole channel","since":{"turn":9,"minute":660},"until":null,"v… · fact.asserted {"fact":{"id":"f.t9.m18.d5_4.1","s":"the dry gully at the edge of the south pastures","p":"yields","o":"fresh wolf scat on the crest holding a curl of grey wool and a shr…
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank","atName":"the top of the bank","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures (the dry gully at the edge of the south pastures < Ashbridge countryside) → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures); d0 10:45 → d0 11:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["deep-chested grey wolf, loping the crest*[mon.cgrey_scrub_wolf_crest]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: system)
**Player (via ?):** I close on the wolf and strike with my blade.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cgrey_scrub_wolf_crest","sprint":null,"quote":"I close on the wolf"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.cgrey_scrub_wolf_crest","quote":"strike with my blade"}]]
**Engine lines to narrator:** 

**System reply:** ```
Auswahlbindung fehlt oder ist doppelt
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures) → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures); d0 11:00 → d0 11:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["deep-chested grey wolf, loping the crest*[mon.cgrey_scrub_wolf_crest]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: system)
**Player (via ?):** I step closer and strike at the wolf.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cgrey_scrub_wolf_crest","sprint":null,"quote":"I step closer"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.cgrey_scrub_wolf_crest","quote":"strike at the wolf"}]]
**Engine lines to narrator:** 

**System reply:** ```
Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures) → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures); d0 11:00 → d0 11:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["deep-chested grey wolf, loping the crest*[mon.cgrey_scrub_wolf_crest]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: system)
**Player (via ?):** I ready my blade and open the combat controls to face the wolf.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cgrey_scrub_wolf_crest","sprint":null,"quote":null},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.cgrey_scrub_wolf_crest","quote":null}]]
**Engine lines to narrator:** 

**System reply:** ```
Auswahlbindung fehlt oder ist doppelt
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures) → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures); d0 11:00 → d0 11:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["deep-chested grey wolf, loping the crest*[mon.cgrey_scrub_wolf_crest]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via ?):** I face the grey scrub wolf and close in with a basic attack.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cgrey_scrub_wolf_crest","sprint":null,"quote":"close in"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.cgrey_scrub_wolf_crest","quote":"basic attack"}]]
**Engine lines to narrator:** 

**Narrator:** He turned to face it, and the wolf read the turn for what it was. It stopped falling behind and came on — two strides of flat sprint down the crest, chest-low, ears back, closing the length of the slope without a sound. No snarl, no warning. It simply arrived.

The lunge came high, jaws for the throat and the blade met it there on the angle — steel driven up through the soft underside of the neck as the animal's own weight carried it onto the edge. The wolf's forepaws hit his chest, a shove like a thrown sack of grain, and its mouth clicked shut a hand's width from his ear. Then all that weight went slack at once.

He let it down onto the grass. It kicked once, twice, and was still — a big animal, deeper through the chest than the prints had promised, grey and silver with a scarred old muzzle. Dead where the bank dropped away beneath it, one amber eye gone dull.

Blood darkened the grass around it. The sheep dogs far off at the fold had started barking and not stopped.

The pelt and the two fangs weighed nothing at all by the time he looked down again — the pouch's quiet trick, work done and tidied in the same moment. The morning sun stood high over the river bend. The contract slip in his pocket, when he thought of it, would want a walk back to the Guild to be worth anything, and the shepherd had asked his one favor about the leg.

The wolf's body lay where it fell, whole, meat on the bone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t10","phase":"ACTIVE","round":0,"order":["mon.cgrey_scrub_wolf_crest","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"l… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.cgrey_scrub_wolf_crest","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Grey Scrub Wolf A 60)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:rogue.basic_attack"} · encounter.ended {"id":"enc.t10","summary":{"defeated":["mon.cgrey_scrub_wolf_crest"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1… · object.created {"object":{"id":"obj.loot.grey_scrub_wolf.pelt.f","name":"F-Rank Grey Scrub Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loo… · object.created {"object":{"id":"obj.loot.grey_scrub_wolf.fang.f","name":"F-Rank Grey Scrub Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loo…
**World events:** scene.awareness {"id":"mon.cgrey_scrub_wolf_crest","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.cgrey_scrub_wolf_crest.status.t10","s":"mon.cgrey_scrub_wolf_crest","p":"status","o":"dead","since":{"turn":10,"minute":660},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{… · knowledge.gained {"who":"pc","about":"f.mon.cgrey_scrub_wolf_crest.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":660} · memory.recorded {"memory":{"id":"m.enc.t10","turn":10,"minute":660,"text":"Fight at the top of the bank: {pc} (Basic Attack) vs the deep-chested grey wolf, loping the crest — killed.","who":["pc","mon.cgrey_scrub_wolf_crest"],"witnesses… · entity.updated {"id":"mon.cgrey_scrub_wolf_crest","set":{"looted":"enc.t10"}} · thread.set {"thread":{"id":"thread.t9.1","text":"A grey scrub wolf is shadowing Alaric along the crest, loping, watching, and gradually falling behind as if measuring how far he'll let it go","kind":"sign","status":"resolved","sinc… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1205,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank","atName":"the top of the bank","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures) → loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures); d0 11:00 → d0 11:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["deep-chested grey wolf, loping the crest*[mon.cgrey_scrub_wolf_crest dead]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via ?):** I wipe my blade clean and travel back to the Adventurers' Guild hall in Duskreach to turn in the completed wolf contract.

**Plan:** [[{"seq":1,"type":"other","what":"wipes his blade clean","quote":"I wipe my blade clean"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","quote":"travel back to the Adventurers' Guild hall in Duskreach"},{"seq":3,"type":"quest.turn_in","quest":"quest.lame_ewe_killer_on_the_south_pastures","partial":null,"needs":2,"quote":"turn in the completed wolf contract"}]]
**Engine lines to narrator:** 1. DOES — "I wipe my blade clean": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 3. TURNS IN — "Lame Ewe-Killer on the South Pastures": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 70 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** He wiped the blade on the wolf's own flank — it was already done, the edge clean — and left the dead animal for the crows and the shepherd to find, meat on the bone as it was.

The road back went easy. Midday now, the sun high and the wind warm off the river, the pastures loud with flies and the fold's dogs quieted to a grumble. A hay cart met him on the track above the tanner yards, and the driver touched his cap without slowing. Ashbridge's gate took his coin of nothing and let him through into the smell of bread and hot wood, and the Guild hall stood open, cool inside, the board out front where a few bored readers shuffled.

He drew the contract slip from his pocket and took it to the counter.

The clerk — broad woman, grey-shot braids, ink to the elbows — glanced up, recognized him, and held out her hand for the slip. She touched the seal, read the READY across it, and set a small iron weight on the paper out of habit.

"The ewe-killer," she said. "And a quick job of it too, by the day." She turned to her ledger, wrote two lines, and counted out the coin — forty gold, stacked in fat towers on the counter's worn wood. "There. Clean proof, no haggling. The board's got fresh work if you want another look." She pushed the coin across and was already reaching past him for the next person's paper.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Lame Ewe-Killer on the South Pastures","quest":"quest.lame_ewe_killer_on_the_south_pastures","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Lame Ewe-Killer on the South Pastures","quest":"quest.lame_ewe_killer_on_the_south_pastures"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.lame_ewe_killer_on_the_south_pastures","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":3}
**World events:** moved → loc.ashbridge.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.lame_ewe_killer_on_the_south_pastures","s":"pc","p":"completed_contract","o":"Lame Ewe-Killer on the South Pastures","since":{"turn":11,"minute":720},"until":null,"visibility":"public"… · REJECTED coin.gift:guild_payout  · memory.recorded {"memory":{"id":"m.t11.m28.ep","turn":11,"minute":720,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I wipe my blade clean and travel back to the Adventurers' Guild hall in Duskreach to turn in the completed wolf co… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1958,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_gully_at_the_edge_of_the_south_pastures.the_top_of_the_bank (the top of the bank < the dry gully at the edge of the south pastures) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:00 → d0 12:00; gold 30 hp 80 xp 60 lvl 1 → gold 70 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via ?):** I take a look at the fresh work on the Guild board.

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I take a look at the fresh work on the Guild board."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Drive Off the Quarry Spiders** (3) · counts: grown spider kind, level 4+, killed in his fights anywhere in Ashbridge countryside · 3 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minim…

**Narrator:** The board held four notices where he'd taken the fifth that morning. He read them standing, coin heavy in his pocket.

The first wanted spiders driven off the old quarry workings — three kills, a quarry foreman's coin behind it, and the clerk's ledger had put the reported beasts at sizes no F-rank should court lightly. The second was Reedfen Pool, east along the quarry track: marsh serpents, four of them, a cutters' association paying ninety gold for a clean pool. The third was the Guild's own standing work — a clearance of Mossback Warrens, level one, the mossy hill half a day east that every local spoke of the same way. Seventy gold, and the word risk written plain.

The last was smaller and stranger: a cooper's adze, journeymarked, lost crossing Willow Ford on market day. Find it in the ford's shallows or its banks, bring it back to the hall. Fifty-five gold for wading and looking.

A board reader beside him shifted, chewing the end of a pencil. "Spider work pays best," the man said, mostly to himself. "If you've got the level for it." He took down nothing and wandered off toward the door.

The notice papers hung where they hung, none of them claimed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.drive_off_the_quarry_spiders","quest.serpents_at_reedfen_pool","quest.clear_mossback_warrens_level_1","quest.the_coopers_adze_at_willow_ford"]}
**World events:** memory.recorded {"memory":{"id":"m.t12.m30.ep","turn":12,"minute":720,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take a look at the fresh work on the Guild board.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"l… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2498,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:00 → d0 12:00; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via ?):** I take the Serpents at Reedfen Pool contract from the board and accept it at the counter.

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.serpents_at_reedfen_pool","quote":"I take the Serpents at Reedfen Pool contract from the board and accept it at the counter."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Serpents at Reedfen Pool" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown serpent kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's marsh serpents at Reedfen Pool east of the quarry track is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (90 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** He pulled the serpent notice from its nail and carried it back to the counter.

The clerk with the grey braids was still there, mid-figure in someone else's ledger line. She took the paper, read it without ceremony, and turned to her rolls. "Reedfen Pool. That's the cutters' money — ninety, and they've asked twice this month, so mind the reeds where the water goes still." She dipped a pen, wrote his name against the line, and pressed the Guild seal into warm wax at the bottom of the slip. "Four of them, grown ones, seen in the pool proper east of the quarry track. They bask of an afternoon, if the sun holds." She held the slip out over the counter. "Seal shows ready when the work's done. Bring it back here."

The wax was still tacky when he took it — the Guild's mark, the words Serpents at Reedfen Pool, and a small rune at the corner not yet lit.

Outside, midday heat had settled thick over Ashbridge. The quarry track ran east past the gate, and past the quarry fork it went on toward the fen, half a day's walking by what the road-worn had always said of it. The wolves' coin still sat heavy in his pocket, and his shoulder carried the shallow bite-mark ache where the armor had held, mostly.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.serpents_at_reedfen_pool","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.serpents_at_reedfen_pool","name":"Guild contract slip: Serpents at Reedfen Pool","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.serp…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.serpents_at_reedfen_pool","s":"pc","p":"accepted_contract","o":"Serpents at Reedfen Pool","since":{"turn":13,"minute":720},"until":null,"visibility":"public","importance":0.7,"hard":fal… · scene.entered {"id":"npc.clerk_ashbridge_guild","band":null} · scene.awareness {"id":"npc.clerk_ashbridge_guild","level":"aware"} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.accepted.quest.serpents_at_reedfen_pool","stance":"knows","source":"witnessed","turn":13,"minute":720} · memory.recorded {"memory":{"id":"m.t13.m32.ep","turn":13,"minute":720,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the Serpents at Reedfen Pool contract from the board and accept it at the counter.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3863,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:00 → d0 12:00; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: system)
**Player (via ?):** #assign WIL 2 VIT 2 INT 1

**System panels:** [SYSTEM // ASSIGN]
WIL +2 -> 7
VIT +2 -> 7
INT +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
WIL +2 -> 7
VIT +2 -> 7
INT +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"WIL","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"INT","amount":1}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:00 → d0 12:00; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via ?):** I leave Ashbridge by the east gate and follow the quarry track toward Reedfen Pool, keeping an eye out for the fork past the quarry.

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","guide":null,"alone":true,"mark":null,"after":null,"quote":"I leave Ashbridge by the east gate and follow the quarry track toward Reedfen Pool, keeping an eye out for the fork past the quarry"}]]
**Engine lines to narrator:** 1. GOES — to Reedfen Pool east of the quarry track: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The east gate was busier at midday than it had been at dawn — carts of cut stone coming the other way, a boy driving goats, two travelers in the dust of the road sharing a water skin. The quarry track itself was well worn, rutted deep by the wagons, and the noise of the quarry reached him before he saw it: the ringing tap of chisels, a shout, the groan of a block being levered loose.

Past the quarries, the fork showed itself plainly — the wagon way bending up toward the workings, and the older path running on east into the wet ground. He took the fen path.

The air changed within a quarter mile. The heat of the road gave way to a cooler, greener damp, the smell of rotting sedge and standing water. Reeds thickened on either side of the path until it ran between them like a trench, and frogs went silent ahead of his boots and started up again behind him. A heron lifted off from a channel somewhere to his left, unhurried, wings low. Once something big turned over in the water — a slow slap and ripple — but nothing showed itself and nothing followed, and he passed it by.

The reeds opened at last onto the pool proper: a broad dark sheet of water sitting low in the fen, maybe a hundred paces across, edged with mud banks and flat stones warm in the noon sun. The stillness there was different from the channel's — heavier. At the near edge, a patch of reeds lay flattened where something broad had dragged itself through, the mud printed with a long belly-trail, dry at its rim, older, and one fresher line of it running down into the water at the stone shelf where the afternoon sun struck.

The light lay bright on the water. Nothing moved on the surface.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":4800}
**World events:** moved → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track · place.updated {"id":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","set":{"known":"visited","visited":{"turn":14,"minute":720}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t14.m36.d3.1","s":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","p":"sign","o":"fresh and old belly-trails of something broad at the stone shelf","since":{"turn":14,"minute":780},"until":n… · memory.recorded {"memory":{"id":"m.t14.m36.ep","turn":14,"minute":780,"text":"Reedfen Pool east of the quarry track: {pc}: \"I leave Ashbridge by the east gate and follow the quarry track toward Reedfen Pool, keeping an eye out for the … · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1490,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 12:00 → d0 13:00; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via ?):** I stay low in the reeds at the pool's edge and watch the water and the warm stone shelf for signs of the serpents, studying the freshest belly-trail first.

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the water and the warm stone shelf for signs of the serpents, studying the freshest belly-trail","minutes":null,"until":null,"quote":"I stay low in the reeds at the pool's edge and watch the water and the warm stone shelf for signs of the serpents, studying the freshest belly-trail first."}]]
**Engine lines to narrator:** 1. SEARCHES the water and the warm stone shelf for signs of the serpents, studying the freshest belly-trail for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 91) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He crouched into the reeds where the mud was soft and cold under his shins, and gave the fresh trail his full attention.

It earned him little. The line of the belly-drag ran down the mud to the stone shelf and into the water, and there the story ended — the edge of the shelf went dark a hand's breadth under the surface, and what lay past it the water kept to itself. He looked for scales caught on stone, a torn reed-root, any print of a second beast alongside the first. The mud held only that one trail, and the flattened patch beyond it, and nothing the trail itself had not already told him.

The pool gave him the same silence. He watched the water and the sunstruck shelf until the light moved a finger's width along the stones. The surface stayed unbroken — no rise, no wake, no slow V trailing out from the bank, not even the ring of a fish taking a fly. The frogs of the channel had gone quiet somewhere behind him, but nothing out in the pool answered their stillness.

Whatever had come down that fresh trail was either deep, or gone, or patient in a way he could not match from the reeds.

The afternoon sun sat warm on the stone shelf, and the water lay as flat as a table.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the water and the warm stone shelf for signs of the serpents, studying the fresh","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":91,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"…
**World events:** time +20 (activity) · memory.recorded {"memory":{"id":"m.t15.m38.ep","turn":15,"minute":800,"text":"Reedfen Pool east of the quarry track: {pc}: \"I stay low in the reeds at the pool's edge and watch the water and the warm stone shelf for signs of the serpen… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":783,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 13:00 → d0 13:20; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via ?):** I wade into the shallows along the mud bank, drawing my blade, and probe the reed roots and dark water under the stone shelf, ready to strike if the serpent shows.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shallows along the mud bank"},"quote":"I wade into the shallows along the mud bank"},{"seq":2,"type":"activity","kind":"search","what":"the reed roots and dark water under the stone shelf for the serpent","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"probe the reed roots and dark water under the stone shelf"}]]
**Engine lines to narrator:** 1. MOVES — to the shallows along the mud bank, within Reedfen Pool east of the quarry track: he stays at Reedfen Pool east of the quarry track; no other place is reached by this step. / 2. SEARCHES the reed roots and dark water under the stone shelf for the serpent for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 69) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The water took him to the knee before it turned cold, and then to the thigh before it stopped getting deeper. He kept to the mud bank's edge, blade low, and worked his way toward the stone shelf one slow step at a time, feeling each foot down before he put weight on it.

Under the shelf the dark water gave up nothing. He reached down with the dagger and probed the reed roots along the shelf's face — thick, woven masses of root that came apart in his fingers like old rope, soft with rot, home to water snails and a fleeing minnow and nothing larger. He worked the length of the shelf, pushing the blade into the black gaps between root and stone, and the silt beneath puffed up in slow clouds around his wrists until he was stirring murk with his own hands and seeing less than before.

He tried the open water past the shelf's end, stamping the shallows, watching for any shift in the silt below. The pool floor there was bare mud and a scatter of sunken leaves. Small claws — crayfish, nothing more — pinched a dead reed when he turned it over.

By the time he waded back to the bank, the clouds he'd raised were still settling over the shelf, and the water he'd troubled showed him nothing it hadn't shown from the reeds. His boots squelched. The knee of his trouser leg bled a little clear fen-water down into the mud.

The flattened reeds and the two trails lay as he'd left them, and the pool lay flat and quiet under the afternoon sun, keeping its bottom to itself.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the reed roots and dark water under the stone shelf for the serpent","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":69,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashb…
**World events:** time +25 (activity) · memory.recorded {"memory":{"id":"m.t16.m40.ep","turn":16,"minute":825,"text":"Reedfen Pool east of the quarry track: {pc}: \"I wade into the shallows along the mud bank, drawing my blade, and probe the reed roots and dark water under th… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":613,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 13:20 → d0 13:45; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via ?):** I climb out of the mud and settle back into cover on the bank downwind of the shelf, blade ready, waiting to see what returns to the fresh trail.

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"in cover on the bank downwind of the shelf, waiting for what returns to the fresh trail","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I climb out of the mud and settle back into cover on the bank downwind of the shelf, blade ready, waiting to see what returns to the fresh trail"}]]
**Engine lines to narrator:** 1. WAITS in cover on the bank downwind of the shelf, waiting for what returns to the fresh trail for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He found his spot twenty paces down the bank, where a tussock of sedge grew tall enough to break his outline and the wind — what little there was of it — came off the water toward him, carrying the smell of mud and sun-warmed stone. He settled into the cold muck with his blade across his knee and made himself patient.

The pool taught him its small clock. Damselflies stitched over the reed tips. A coot worked the far edge, bobbing, diving, surfacing. The sun crawled off the stone shelf a shade at a time, and the shadow of the reed line grew long across the water, and still the fresh trail lay empty and the dark water under the shelf gave back nothing but the reflection of the sky going amber.

Time thinned. He ate nothing, drank nothing, shifted twice to keep his legs from locking, and watched.

The light was going low and gold when the water under the shelf changed. Not a wake — just a wrongness in the reflection, as if something had risen beneath the mirror without breaking it. The coot fled across the surface in a clatter of feet and did not come back.

The serpent came up the shelf the way a rope slides off a table. It was longer than a man, thicker through the middle than his forearm, its scales oiled black-green with a pale seam running the length of its belly. It poured onto the warm stone and lay in a loose curve in the last of the sun, exactly where the fresh trail ended, and it rested there with its small wedge of a head raised, tongue flickering at the air.

The tongue stopped. The head turned — unhurried, deliberate — toward the reed clump where he sat, no more than thirty paces off, and held there.

The wedge of the head lowered, the coils gathered beneath it, and the pale seam of its belly began to slide down the mud toward the water's edge, quick and silent, gathering to strike.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cserpentreedfenl1 longer than a man, oiled black-green sca c.serpent… · scene.entered {"id":"mon.cserpentreedfenl1","band":null} · entity.updated {"id":"mon.cserpentreedfenl1","set":{"habitat":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","life_stage":"adult"}} · entity.updated {"id":"mon.cserpentreedfenl1","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init"… · scene.position {"id":"mon.cserpentreedfenl1","band":"MEDIUM","cover":"none"} · time +120 (activity) · memory.recorded {"memory":{"id":"m.t17.m42.ep","turn":17,"minute":945,"text":"Reedfen Pool east of the quarry track: {pc}: \"I climb out of the mud and settle back into cover on the bank downwind of the shelf, blade ready, waiting to se… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1555,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 13:45 → d0 15:45; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present ["longer than a man, oiled black-green sca*[mon.cserpentreedfenl1]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via ?):** I charge from the reeds and strike at the serpent before it can slide back into the water.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.cserpentreedfenl1","quote":"I charge from the reeds and strike at the serpent before it can slide back into the water."}]]
**Engine lines to narrator:** 

**Narrator:** He came out of the sedge at a dead run, boots throwing sheets of mud, and the serpent answered him in kind.

It did not slide for the water. It came off the shelf at him — two terrible quick surges of that pale-bellied body, mud spraying, closing the thirty paces between them with a speed that made the charge a meeting instead of a strike. There was no time to turn the run into anything else. He dropped his shoulder, found the reach, and put his blade into it at the base of the wedge of the head as the coils came thrashing past his shins.

The point went in behind the jaw-plates and through. The head snapped once at the air, found nothing, and the whole long body convulsed around the steel — a whip-crack of muscle that knocked a hiss of breath out of him and nearly the blade out of its own wound — and then the strength ran out of it the way water runs out of a holed boat. The coils sagged into the mud, twitched, and were still.

He stood over it a moment in the drained quiet, blade still in the carcass, heart hammering, the fen silent all around as if it had been holding the same breath. The pale belly seam lay against the mud he'd churned, and the oiled scales were already losing their wet shine where the sun had gone off them.

The serpent came loose when he worked the dagger free, and the hide and the long curved fang went with it — the good parts coming away easier than he'd have guessed — and that was that. One serpent of the four, done in a single blow, his blade working better than he'd any right to expect.

The pool lay empty again. Somewhere behind him the frogs were starting up once more.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t18","phase":"ACTIVE","round":0,"order":["mon.cserpentreedfenl1","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level"… · resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.cserpentreedfenl1","status":"dead"} · xp.changed {"id":"pc","xp":135,"amount":60,"reason":"Combat XP (Marsh Serpent A 60)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t18","key":"fight:enc.t18:rogue.basic_attack"} · encounter.ended {"id":"enc.t18","summary":{"defeated":["mon.cserpentreedfenl1"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp… · object.created {"object":{"id":"obj.loot.marsh_serpent.skin.f","name":"F-Rank Marsh Serpent Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":18,"how":"loot","… · object.created {"object":{"id":"obj.loot.marsh_serpent.fang.f","name":"F-Rank Marsh Serpent Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":18,"how":"loot","…
**World events:** scene.awareness {"id":"mon.cserpentreedfenl1","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.cserpentreedfenl1.status.t18","s":"mon.cserpentreedfenl1","p":"status","o":"dead","since":{"turn":18,"minute":945},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"en… · knowledge.gained {"who":"pc","about":"f.mon.cserpentreedfenl1.status.t18","stance":"knows","source":"witnessed","turn":18,"minute":945} · memory.recorded {"memory":{"id":"m.enc.t18","turn":18,"minute":945,"text":"Fight at Reedfen Pool east of the quarry track: {pc} (Basic Attack) vs the longer than a man, oiled black-green sca — killed.","who":["pc","mon.cserpentreedfenl1… · entity.updated {"id":"mon.cserpentreedfenl1","set":{"looted":"enc.t18"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2265,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 15:45 → d0 15:45; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 135 lvl 2; present ["longer than a man, oiled black-green sca*[mon.cserpentreedfenl1 dead]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via ?):** I clean my blade on the dead serpent's coils, then move quietly back to the reed line and settle into cover to watch the pool for the next one.

**Plan:** [[{"seq":1,"type":"other","what":"cleans his blade on the dead serpent's coils","quote":"I clean my blade on the dead serpent's coils"},{"seq":2,"type":"go","to":{"scene":"the reed line"},"manner":{"kind":"stealth","scope":"action"},"quote":"move quietly back to the reed line"},{"seq":3,"type":"activity","kind":"wait","what":"in cover watching the pool for the next serpent","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"settle into cover to watch the pool for the next one"}]]
**Engine lines to narrator:** 1. DOES — "I clean my blade on the dead serpent's coils": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. MOVES — to the reed line, within Reedfen Pool east of the quarry track: he stays at Reedfen Pool east of the quarry track; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment. / 3. WAITS in cover watching the pool for the next serpent for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He wiped the blade on the dead coils, the black-green scales smearing the steel with something worse than blood, and worked it clean twice more on the inside of his sleeve before it looked like steel again. The fang and the length of hide went into his pouch, and he left the carcass where it lay on the churned mud — not worth dragging, and a dead serpent lying in the open was its own kind of bait.

Then back to the reeds. He chose the far side of his old watch-spot, a little lower into the sedge where the fen-water seeped cold against his shins, and set himself to waiting again. The mud had his shape by now; it took him like an old coat.

The pool went through its evening rounds. The coot came warily back, then left again. Swallows cut low over the water and were gone. The light on the stone shelf turned from gold to copper, and the shadow of the reed line swallowed it whole, and the water under it stayed dark and giving back nothing. Frogs started up from three sides, stopped, started again. His legs grew cold from the knee down and he let them.

He was near two hours into it when the new sound came — not from the water. From the quarry track behind him: the squelch of boots that knew the mud, slow and unhurried, and then a low wooden clatter, the knock of a wicker creel against a hip.

A woman came down to the pool's edge through the reeds not thirty paces off, a spare grey-headed figure in patched wool with a tall creel on her back and a short eel-spear in one fist. She saw the dead serpent first, and stopped dead at the reed line, spear coming up half-cocked.

Then she saw him, and the mud, and the shape he'd been sitting in, and her mouth thinned.

"Well," she said, not lowering the spear all the way. "That's one of the brood, that is. And there's you been sitting in my cutting-water this whole while." She nodded at the pool, then at him, eyes working over the blade and the mud to the elbows. "You after the rest of them, then? Guild-fellow?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of eel fisher (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":43,"success":true,"note":null,"by":"engine","what":"local stealth","at":"loc.ashbridge.umland.reedfen_poo…
**World events:** entity+ npc.weelerreedfen eel fisher spare grey-headed woman in patched wool… · scene.entered {"id":"npc.weelerreedfen","band":null} · fact.asserted {"fact":{"id":"f.npc_weelerreedfen.occupation.5b774d40.t19","s":"npc.weelerreedfen","p":"occupation","o":"eel fisher","since":{"turn":19,"minute":945},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · fact.asserted {"fact":{"id":"f.npc_weelerreedfen.armed.65e130f0.t19","s":"npc.weelerreedfen","p":"armed","o":"eel-spear","since":{"turn":19,"minute":945},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · scene.position {"id":"npc.weelerreedfen","band":"MEDIUM","cover":"none"} · thread.set {"thread":{"id":"thread.t19.1","text":"The eel fisher asks whether Alaric is hunting the rest of the serpent brood at her cutting-water","kind":"request","status":"open","since":{"turn":19,"minute":945},"updated":{"turn"… · time +120 (activity) · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"npc.weelerreedfen","level":"unaware"} · memory.recorded {"memory":{"id":"m.t19.m46.ep","turn":19,"minute":1065,"text":"Reedfen Pool east of the quarry track: {pc}: \"I clean my blade on the dead serpent's coils, then move quietly back to the reed line and settle into cover to… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fig…
**Corrections:** ["LOCAL STEALTH — Reedfen Pool east of the quarry track: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 15:45 → d0 17:45; gold 70 hp 80 xp 135 lvl 2 → gold 70 hp 80 xp 135 lvl 2; present ["longer than a man, oiled black-green sca*[mon.cserpentreedfenl1 dead]","eel fisher[npc.weelerreedfen]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via ?):** "That's right, Guild work — I'm after three more of the brood. Is this cutting-water the best place to catch them, or should I be looking elsewhere?"

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Guild work, is it." The spear came down to rest on the crook of her arm, and she looked him over once more — the mud to the elbows, the blade — and seemed to make up her mind about something. "Well. You've done one already, so I'll not complain."

She came a few steps nearer the carcass, keeping the water at her back, and prodded the coils once with the butt of the spear, quick and wary.

"This shelf's as good as any. This is where they lay up of an evening — sun on the stone, deep water under, frogs to pick at." She straightened, grey head nodding at the pool. "But there's not all four of them coming to one stone, mind. I've seen the big one — and I mean big, longer than that by half — down at the south end where the cut drains through the reeds. That's where the water's running and the eels go, so that's where it hunts." She shifted the creel on her back. "Two more I've only seen traces of. Belly-trails in the mud along the old quarry track, morning-side. They cross over from the fen ditches, is my thinking, and the shelf's just the dining table."

She squinted at the light going down over the water.

"You're welcome to sit my cutting-water, such as you've been doing in it unasked." No anger in it now — something drier, almost a joke. "But that's a basking spot, not a hunting one. If it's quick work you want, watch the drain at the south end at first light, when the eels move. That's when the big one feeds." She paused, then added, "And it's the one I'd rather was dead, if you're picking which. It takes my eels out of the traps whole. Half a creel's worth since spring."

She glanced at the sky, then back at him. "It'll be dark within the hour. You meaning to sit the night here, or going back over the track?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t20.m48.ep","turn":20,"minute":1065,"text":"Reedfen Pool east of the quarry track: {pc}: \"\"That's right, Guild work — I'm after three more of the brood. Is this cutting-water the best place to catch … · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1543,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 17:45 → d0 17:45; gold 70 hp 80 xp 135 lvl 2 → gold 70 hp 80 xp 135 lvl 2; present ["longer than a man, oiled black-green sca*[mon.cserpentreedfenl1 dead]","eel fisher[npc.weelerreedfen]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via ?):** "Dark inside the hour, then — I'll not sit the night. First light I'll be at the south drain after your big one. Which way's the nearest dry bed and a meal — back along the track to Duskreach?"

**Plan:** [[{"seq":1,"type":"intent.set","goal":"be at the south drain at first light to hunt the big marsh serpent","to":{"new":"the south drain of Reedfen Pool"},"quote":"First light I'll be at the south drain after your big one"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "be at the south drain at first light to hunt the big marsh serpent": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Duskreach's a long day's walk, and you'd not make it before dark on these roads," she said. "Ashbridge is your place. Back along the quarry track the way you'll have come — keep left where it forks at the broken kiln, and it's a mile and a bit of dry going, or dry as we get. There's a posting inn on the market square, the Broken Spear. Cooks past eight this time of year, and the eel pie's mine when it's on the menu, so you know it's honest."

She swung the creel higher on her back and paused at the reed line, looking at the dead serpent one last time.

"I'll get my traps in before full dark and be home the same way, so mind the fork in the morning." She leveled the spear at the south end of the pool, where the reeds stood thicker and darker and the evening had already gone quiet. "First light. The eels come through when the water's cold and the light's grey, and it feeds with its head out of the drain-current. You'll hear it more than see it — the reeds go silent first, then the water. If you hear the silence, you're in the right place."

She turned to go, then glanced back once, briskly.

"There's dry grass and a fire-ring on the quarry side if you're wanting to sit out near the drain instead of walking in again — folk who hunt it use it. But that's your business."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.weelerreedfen"} · entity.updated {"id":"npc.weelerreedfen","set":{"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","away":{"where":null,"since":1065}}} · place+ loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear (site, parent loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track) · place.updated {"id":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","set":{},"report":{"by":"npc.weelerreedfen","how":"told","where":"a posting inn on the market square in Ashbridge, cooks past eight","tu… · fact.asserted {"fact":{"id":"f.t21.m50.d4_2.1","s":"npc.weelerreedfen","p":"tells","o":"Ashbridge lies back along the quarry track, keep left at the fork by the broken kiln, a mile and a bit of dry going","since":{"turn":21,"minute":1… · memory.recorded {"memory":{"id":"m.t21.m50.ep","turn":21,"minute":1065,"text":"Reedfen Pool east of the quarry track: {pc}: \"\"Dark inside the hour, then — I'll not sit the night. First light I'll be at the south drain after your big o… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2589,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d0 17:45 → d0 17:45; gold 70 hp 80 xp 135 lvl 2 → gold 70 hp 80 xp 135 lvl 2; present ["longer than a man, oiled black-green sca*[mon.cserpentreedfenl1 dead]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via ?):** I head back along the quarry track, keep left at the broken kiln, and walk to Ashbridge. If I arrive before full dark, I go to the Broken Spear inn on the market square, take a room for the night and a hot meal — the eel pie if it's on.

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"I head back along the quarry track, keep left at the broken kiln, and walk to Ashbridge"},{"seq":2,"type":"go","to":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","after":"arrival before full dark","quote":"If I arrive before full dark, I go to the Broken Spear inn on the market square"},{"seq":3,"type":"buy","what":"a room for the night and a hot meal","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"needs":2,"quote":"take a room for the night and a hot meal"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to the Broken Spear: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only after what he waits for (arrival before full dark): unless the story shows it happen first, he stays at Ashbridge. / 3. NOT DONE — "take a room for the night and a hot meal": it was to follow at the end of his way of step 2, which goes only after arrival before full dark. Whether that happens is the sto…

**Narrator:** The track gave him back the afternoon. He kept left at the broken kiln as she'd said, past a kiln fallen in on itself so long ago that birch grew out of the brickwork, and the mud of the fen gave way to gravel, then to the worn ruts of a cart road. A herd boy driving two shaggy cattle the other way gave him a look, noted the mud to his elbows and the blade, and moved on. Rooks called over the fields. The sun went down behind the western hills while he walked, and the light came up gold off the palisade of Ashbridge before it failed.

The gate wardens were lighting their evening lamp and took no more from him than a glance — one man, one blade, walking in before dark like half the fen-folk did. Inside, the market square still had its stalls being folded away, and the smell of woodsmoke and frying onions came off the inn on the north side: a long, low building with a sign of a snapped spear over the door and light in the windows.

The common room was half full — carters eating early, a pair of drovers arguing over dice, a girl hauling a barrel of water across the floor. Behind the counter stood a broad, red-faced woman with her sleeves rolled, wiping tankards in a rhythm that suggested she'd done it since before the walls were young.

"Evening," she said, taking him in the same way the gate had — mud, boots, a blade worn honest. "You'll be wanting feeding, by the look of you. There's stew with barley, two gold, and there's eel pie today, three, and none of your reed-mud in it either, I'll swear to that on the fisher's name."

She set the last tankard down and nodded at the stairs.

"Beds is two gold the night, clean straw, warm room, and if you're wanting breakfast early there's porridge from the fifth bell. What's it to be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":67,"why":"travel","fraction":3600} · resource.changed {"id":"pc","resource":"mp","value":71,"why":"travel","fraction":2400} · offer.created {"offer":{"id":"offer.t52.3","seller":"npc.innkeeper_broken_spear","at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","status":"open","canon":false,"turn":22,"lines":[{"id":"l1","what":"ee…
**World events:** moved → loc.ashbridge · time +60 (travel) · moved → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear · place.updated {"id":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","set":{"known":"visited","visited":{"turn":22,"minute":1125}}} · time +60 (travel) · entity+ npc.innkeeper_broken_spear innkeeper broad, red-faced woman, rolled sleeves,  · scene.entered {"id":"npc.innkeeper_broken_spear","band":null} · entity.updated {"id":"npc.innkeeper_broken_spear","set":{"home":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_broken_spe.occupation.03574b60.t22","s":"npc.innkeeper_broken_spear","p":"occupation","o":"innkeeper","since":{"turn":22,"minute":1185},"until":null,"visibility":"public","importance":0.5,"… · knowledge.gained {"who":"npc.innkeeper_broken_spear","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":22,"minute":1185} · memory.recorded {"memory":{"id":"m.t22.seen.npc.innkeeper_broken_spear","turn":22,"minute":1185,"text":"first saw {pc} at the Broken Spear","who":["npc.innkeeper_broken_spear","pc"],"witnesses":["npc.innkeeper_broken_spear"],"seen":["np… · memory.recorded {"memory":{"id":"m.t22.m52.ep","turn":22,"minute":1185,"text":"the Broken Spear: {pc}: \"I head back along the quarry track, keep left at the broken kiln, and walk to Ashbridge. If I arrive before full dark, I go to the … · pulse.outcome {"v":2,"turn"…
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear (the Broken Spear < Reedfen Pool east of the quarry track); d0 17:45 → d0 19:45; gold 70 hp 80 xp 135 lvl 2 → gold 70 hp 80 xp 135 lvl 2; present ["innkeeper[npc.innkeeper_broken_spear home loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: system)
**Player (via ?):** "I'll take the eel pie and a bed for the night — five gold total, and the porridge at fifth bell if you've it ready."

**System panels:** [SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t52.3","lines":["l1","l3"],"qty":null,"agreed_gold":5,"party_words":"innkeeper, broad","price_evidence":{"basis":"total","quote":"five gold total"},"quote":"I'll take the eel pie and a bed for the night — five gold total"}],[{"agreed_gold":5,"lines":["l1","l3"],"offer":"offer.t52.3","party_words":null,"price_evidence":{"basis":"total","quote":"five gold total"},"qty":null,"quote":"I'll take the eel pie and a bed for the night — five gold total"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear (the Broken Spear < Reedfen Pool east of the quarry track) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear (the Broken Spear < Reedfen Pool east of the quarry track); d0 19:45 → d0 19:45; gold 70 hp 80 xp 135 lvl 2 → gold 70 hp 80 xp 135 lvl 2; present ["innkeeper[npc.innkeeper_broken_spear home loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via ?):** "I'll buy the eel pie at three gold and a bed for the night at two gold — five gold total to you, innkeeper. I'll also take the porridge at fifth bell if it's included."

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t52.3","lines":["l1","l3"],"qty":null,"price_evidence":{"basis":"total","quote":"five gold total to you, innkeeper"},"party_words":"innkeeper","quote":"I'll buy the eel pie at three gold and a bed for the night at two gold — five gold total to you, innkeeper"}],[{"seq":1,"type":"offer.accept","offer":"offer.t52.3","lines":["l1","l3"],"qty":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"five gold total to you, innkeeper"},"party_words":"innkeeper","quote":"I'll buy the eel pie at three gold and a bed for the night at two gold — five gold total to you, innkeeper"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — eel pie, bed for the night, clean straw, warm room for 5 gold; he pays the innkeeper.

**Narrator:** "Done," the innkeeper said, and held out a flat hand for the five gold, counting it into her apron pocket without ceremony. "Bed's up the stairs, first door on the left, and the porridge is a gold come morning — bed buys you the straw and the roof, not the cook's labor. Tell her at the fifth bell and she'll fill you a bowl."

She turned and called it back through the serving hatch — "Pie for the fen-man!" — and went back to her tankards while the room went on with its evening. One of the drovers lost a throw, swore amiably, and the dice rattled on again. The water-girl wrung out her rag. Somewhere behind the wall, the kitchen bell clanked twice.

The pie came in its own small dish, the pastry browned dark at the rim, and it was as good as she'd promised — the eel sweet under the crust, no trace of the mud it had grown in, and enough of it to fill the hollow the day's walking had left. He ate it at the end of a bench near the fire, and nobody troubled him except to reach past for the salt.

The stair creaked under him. The room was small and warm and honest, as promised: a straw tick on a rope frame, a blanket that smelled of lavender and old smoke, a candle stub on a stool. The window gave onto the market square, where a lantern burned over the well and two late carters were unloading by its light, their voices a low murmur under the wind coming off the fens.

Downstairs, the common room went on murmuring — the dice, the fire, someone laughing at the counter — and the sounds thinned as the evening wore on, until it was just the wind and the occasional creak of the inn settling, and the grey of very early morning a long way off yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t52.3","lines":["l1","l3"],"gold":5,"seller":"npc.innkeeper_broken_spear"} · coin pc -5 · object.created {"object":{"id":"obj.t55.eel_pie","name":"eel pie","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":4065,"profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":… · service.granted {"service":"lodging","what":"bed for the night, clean straw, warm room","by":"npc.innkeeper_broken_spear","at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","turn":23,"offer":"offer.t52.3"… · offer.closed {"id":"offer.t52.3","status":"accepted","lines":["l1","l3"]} · offer.created {"offer":{"id":"offer.t56.4","seller":"npc.innkeeper_broken_spear","at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","status":"open","canon":false,"turn":23,"lines":[{"id":"l1","what":"po…
**World events:** memory.recorded {"memory":{"id":"m.t23.m56.ep","turn":23,"minute":1185,"text":"the Broken Spear: {pc}: \"\"I'll buy the eel pie at three gold and a bed for the night at two gold — five gold total to you, innkeeper. I'll also take the po… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3177,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["the innkeeper's price for porridge come morning is not binding: it is conditional: served at the fifth bell come morning. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear (the Broken Spear < Reedfen Pool east of the quarry track) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear (the Broken Spear < Reedfen Pool east of the quarry track); d0 19:45 → d0 19:45; gold 70 hp 80 xp 135 lvl 2 → gold 65 hp 80 xp 135 lvl 2; present ["innkeeper[npc.innkeeper_broken_spear home loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via ?):** I climb the stairs to the first door on the left and sleep through the night until morning.

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the first door on the left upstairs"},"quote":"I climb the stairs to the first door on the left"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"sleep through the night until morning"}]]
**Engine lines to narrator:** 1. GOES — to the first door on the left upstairs, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SLEEPS until morning — resolved by the engine: 735 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 80→95/95, MP 71→76/76, STA 90→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Sleep took him fast and held him deep. He woke once in the black of the night — the wind off the fens pressing at the window, a cart groaning somewhere below — and went down again without opening his eyes properly.

When he surfaced for good, the light through the shutter-crack was already well up the wall, grey-white and settled: past first light, past the fifth bell, into the honest morning. The market square below was loud with it — wheels on cobbles, a woman calling a price, the ring of the smith across the way already at work. Downstairs the common room had its morning voices, bench-scrape and crockery, and under it all the smell of a fire being fed.

He sat up and the night's stiffness was simply gone from his shoulders; the walking of the day before had worked itself out in the straw while he slept, and his hands felt quick on the first try. The blanket smelled of lavender when he moved it. On the stool where he'd left them, his things sat as he'd laid them — the Guild plate, the rolled pelt, the fangs, the contract slip with its seal, and the wrapped portion of eel pie he'd kept from the night before. Through the wall, faintly, someone drew water at the well.

The house was awake around him and the day was already an hour or two old. Below, the innkeeper's voice carried up the stairwell, flat and businesslike, taking an order from someone at the counter.

The morning, and the south drain, waited on him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":95,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":76,"full":true,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +735 (sleep) · place+ loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs (site, parent loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track) · entity.updated {"id":"npc.innkeeper_broken_spear","set":{"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear"}} · moved → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs · time +15 (travel) · memory.recorded {"memory":{"id":"m.t24.m58.ep","turn":24,"minute":1935,"text":"the first door on the left upstairs: {pc}: \"I climb the stairs to the first door on the left and sleep through the night until morning.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1905,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs","atName":"the first door on the left upstairs","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_broken_spear (the Broken Spear < Reedfen Pool east of the quarry track) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs (the first door on the left upstairs < Reedfen Pool east of the quarry track); d0 19:45 → d1 08:15; gold 65 hp 80 xp 135 lvl 2 → gold 65 hp 95 xp 135 lvl 2; present []
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via ?):** I go down to the counter and tell the cook I'm ready for my bowl of porridge, then eat it before heading out.

**Plan (repaired):** [[{"seq":1,"type":"buy","what":"a bowl of porridge","from":"the cook","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I go down to the counter and tell the cook I'm ready for my bowl of porridge"},{"seq":2,"type":"use","object":{"new":"the bowl of porridge"},"qty":1,"quote":"then eat it"}],[{"seq":1,"type":"buy","what":"a bowl of porridge","from":{"new":"the cook"},"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I go down to the counter and tell the cook I'm ready for my bowl of porridge"},{"seq":2,"type":"use","object":{"new":"the bowl of porridge"},"qty":1,"quote":"then eat it"}]]
**Engine lines to narrator:** 1. WANTS — a bowl of porridge; no price is known. / 2. CANNOT USE — he does not hold the bowl of porridge.

**Narrator:** The stairs let him down into the morning noise. The common room had emptied of carters — one or two remained over the last of the bread — and behind the counter the innkeeper was stacking plates with the clatter of a woman who owned the morning. A younger woman, sleeves and flour to the elbows, was stirring at the great pot by the hearth.

"That's the cook," the innkeeper said, catching his look, and went back to her plates.

He put it to the cook plain: a bowl of porridge, as promised at the fifth bell.

She looked him over — the same mud, the same blade — and jerked her chin at the bench nearest the fire. "Bowl of porridge is one gold, with honey two. This late after the bell it's sat on the pot all morning, so it's thick as thatch, but that's porridge for you. One gold plain, or two with honey and cream off yesterday. Which is it to be?"

The pot smelled honest enough, barley and salt. The bench by the fire was free, and beyond the window the market square was filling — stalls going up, a dray of firewood, the smith's hammer keeping its steady time across the way. South of town, past the gate, the fens waited with their first-light feeding done an hour or two ago and the day's hunting after that.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t60.5","seller":"npc.personbroken_spear_cook","at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs","status":"open","canon":false,"turn":25,"lines":[{…
**World events:** entity+ npc.personbroken_spear_innkeeper innkeeper woman stacking plates behind the counter… · scene.entered {"id":"npc.personbroken_spear_innkeeper","band":null} · entity.updated {"id":"npc.personbroken_spear_innkeeper","set":{"home":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs"}} · fact.asserted {"fact":{"id":"f.npc_personbroken_spear_i.occupation.8f26e627.t25","s":"npc.personbroken_spear_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":25,"minute":1935},"until":null,"visibility":"public","importance"… · entity+ npc.personbroken_spear_cook cook younger woman, sleeves and flour to the  pers… · scene.entered {"id":"npc.personbroken_spear_cook","band":null} · fact.asserted {"fact":{"id":"f.npc_personbroken_spear_c.occupation.d3f86f5c.t25","s":"npc.personbroken_spear_cook","p":"occupation","o":"cook","since":{"turn":25,"minute":1935},"until":null,"visibility":"public","importance":0.5,"hard… · knowledge.gained {"who":"npc.personbroken_spear_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":25,"minute":1935} · memory.recorded {"memory":{"id":"m.t25.seen.npc.personbroken_spear_innkeeper","turn":25,"minute":1935,"text":"first saw {pc} at the first door on the left upstairs","who":["npc.personbroken_spear_innkeeper","pc"],"witnesses":["npc.perso… · knowledge.gained {"who":"npc.personbroken_spear_cook","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":25,"minute":1935} …
**Corrections:** ["NOT BOUGHT — a bowl of porridge: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs","atName":"the first door on the left upstairs","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs (the first door on the left upstairs < Reedfen Pool east of the quarry track) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs (the first door on the left upstairs < Reedfen Pool east of the quarry track); d1 08:15 → d1 08:15; gold 65 hp 95 xp 135 lvl 2 → gold 65 hp 95 xp 135 lvl 2; present ["innkeeper[npc.personbroken_spear_innkeeper home loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs]","cook[npc.personbroken_spear_cook]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via ?):** I take the bowl with honey and cream at two gold, and I'll pay it to the cook now.

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t60.5","lines":["l2"],"qty":null,"price_evidence":null,"party_words":"the cook","agreed_gold":2,"quote":"I take the bowl with honey and cream at two gold, and I'll pay it to the cook now"}],[{"seq":1,"type":"offer.accept","offer":"offer.t60.5","lines":["l2"],"qty":null,"price_evidence":{"basis":"total","quote":"two gold"},"party_words":"the cook","agreed_gold":2,"quote":"I take the bowl with honey and cream at two gold, and I'll pay it to the cook now"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bowl of porridge with honey and cream for 2 gold; he pays the cook.

**Narrator:** "Two with honey, then." The cook ladled deep, and the bowl she set before him was thick and pale, a spiral of honey and a slop of yesterday's cream folding into it as she broke the surface with the spoon standing upright in the middle. "Honey's at the bottom. That's the way of it."

Two gold crossed her floury palm and vanished somewhere into her apron without her counting it, and she was back at the pot before he'd taken the first spoonful.

It was as she'd warned — heavy as thatch, needing a proper push against the bowl's curve — but the honey had sunk through it in threads and the cream had gone a little sharp, and it was the kind of breakfast that sat down in a man and stayed. He ate by the fire with the spoon scraping wood. The smith's hammer kept its time across the square; a stall-board dropped somewhere with a clatter; two girls went past the window with an armload of onions between them, arguing about the price of onions.

He set the spoon down in the emptied bowl. The morning was well and truly up now, the good grey of first light long spent — whatever fed at the south drain at first light had fed and gone by now, if it fed at all, and the day's hunting after that was what the fens offered. The Guild slip and the wrapped eel pie sat where he'd left them, and the road out the south gate was a walk down the market square and through the morning traffic, nothing more.

The cook took the bowl without a word. The door of the Broken Spear stood open to the noise of the square.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t60.5","lines":["l2"],"gold":2,"seller":"npc.personbroken_spear_cook"} · coin pc -2 · object.created {"object":{"id":"obj.t61.bowl_of_porridge_with_honey_and_cream","name":"bowl of porridge with honey and cream","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":22095,"profile":null,"holder"… · offer.closed {"id":"offer.t60.5","status":"accepted","lines":["l2"]}
**World events:** memory.recorded {"memory":{"id":"m.t26.m62.ep","turn":26,"minute":1935,"text":"the first door on the left upstairs: {pc}: \"I take the bowl with honey and cream at two gold, and I'll pay it to the cook now.\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":996,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs","atName":"the first door on the left upstairs","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs (the first door on the left upstairs < Reedfen Pool east of the quarry track) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs (the first door on the left upstairs < Reedfen Pool east of the quarry track); d1 08:15 → d1 08:15; gold 65 hp 95 xp 135 lvl 2 → gold 63 hp 95 xp 135 lvl 2; present ["innkeeper[npc.personbroken_spear_innkeeper home loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs]","cook[npc.personbroken_spear_cook]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via ?):** I finish my porridge, gather my things, and head out through the south gate toward the fens to continue hunting the serpent brood.

**Plan:** [[{"seq":1,"type":"use","object":"obj.t61.bowl_of_porridge_with_honey_and_cream","qty":1,"quote":"I finish my porridge"},{"seq":2,"type":"go","to":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","quote":"head out through the south gate toward the fens to continue hunting the serpent brood"}]]
**Engine lines to narrator:** 1. EATS — 1 portion of bowl of porridge with honey and cream; none left. No other meal is eaten or used up. / 2. GOES — to Reedfen Pool east of the quarry track: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The last of the honey went down with the final scrape of the spoon, and he gathered his things from the stool and the counter. The innkeeper took his look at the door as goodbye enough. The morning square swallowed him — stalls up now, a fish-wife crying eels from a barrel not ten yards from where he'd slept, two drovers arguing a bullock through the crowd — and the south gate took him out of it all in a few minutes' walk.

The track ran between drained fields and gorse, the frost of the night before already gone soft in the early sun. A cart overtook him going the other way before he'd cleared sight of the walls, and after that the road belonged to birds and the wind off the fens. At the fork past the quarry he kept the eastward path, and the ground began to give under his boots the way fen ground does, with a little give and a suck of water.

He came to Reedfen Pool at about the half-hour, the quarry-side bank rising on his right and the pool opening out grey-green beyond its fringe of reed. The cutting-water lay off to the south end, the drain-current there running slow and glassy in the morning light. No one worked it now. The eel fisher's punt was not at its mooring, whether out on her rounds or not yet come at all, and the pool kept its own counsel — a coot scheme in the near reeds, the flag of a heron rising off the far bank, nothing else.

On the quarry side near the drain the dry grass stood thick, and the old fire-ring sat among it, charred bones of past hunts and a blackened kettle-hook still hanging on its forked stick. The reeds along the south end stood dense and silent in the way he'd been told of, a wall of them six feet high between the grass and the water, and the day was warm enough now that the mist was burning off the pool's surface a yard at a time.

From the grass by the fire-ring he could have seen a man-height of the drain-current where it fed the pool — if a man watched from there at first light, that was the spot. The light had two hours gone past first, though, and the water showed him nothing now but its own slow shine.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t61.bowl_of_porridge_with_honey_and_cream","by":"pc"}
**World events:** entity.updated {"id":"npc.personbroken_spear_innkeeper","set":{"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs"}} · entity.updated {"id":"npc.personbroken_spear_cook","set":{"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs"}} · moved → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track · time +15 (travel) · memory.recorded {"memory":{"id":"m.t27.m64.ep","turn":27,"minute":1950,"text":"Reedfen Pool east of the quarry track: {pc}: \"I finish my porridge, gather my things, and head out through the south gate toward the fens to continue huntin… · pulse.outcome {"v":2,"turn":27,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":34379,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track.the_first_door_on_the_left_upstairs (the first door on the left upstairs < Reedfen Pool east of the quarry track) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d1 08:15 → d1 08:30; gold 63 hp 95 xp 135 lvl 2 → gold 63 hp 95 xp 135 lvl 2; present []
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player (via ?):** I set up at the fire-ring by the drain and wait patiently, watching the water and the reed fringe for any sign of serpent movement.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fire-ring by the drain"},"quote":"I set up at the fire-ring by the drain"},{"seq":2,"type":"activity","kind":"wait","what":"patiently, watching the water and the reed fringe for any sign of serpent movement","minutes":null,"until":null,"quote":"wait patiently, watching the water and the reed fringe for any sign of serpent movement"}]]
**Engine lines to narrator:** 1. MOVES — to the fire-ring by the drain, within Reedfen Pool east of the quarry track: he stays at Reedfen Pool east of the quarry track; no other place is reached by this step. / 2. WAITS patiently, watching the water and the reed fringe for any sign of serpent movement for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He settled into the dry grass at the fire-ring with the sun on his back and the kettle-hook's shadow on his boot, and made himself into a thing that did not move.

The pool gave him its ordinary half hour first. Coots worked the near reeds with their small splashing quarrels; the heron came back to the far bank and stood on one leg like something nailed there; a moorhen cut across the open water in a straight, busy line. The mist finished burning off, and the drain-current at the south end showed itself plainly — a slow, glassy run of water sliding out of the reed wall, no wider than a man is long, and empty.

The reeds kept their noise, which was its own message. What the fisher had told him to listen for was the other thing: reeds gone silent, then water. He watched and waited and let the mid-morning come on warm, the sweat starting between his shoulders, a damselfly using his knee as a perch. Once, near the hour's turn, something broke water out in the middle of the pool — a fish, by the flash of it — and the heron did not so much as turn its head, and he marked that down as nothing.

The birds gave it away.

The coots went first, a sudden scatter of splashing and alarm out of the near reeds, and then everything that had been calling along the southern fringe stopped at once — the sedge-warblers, the moorhen, all of it — so that the quiet ran down the reed wall toward the drain like something tangible. He came up off his heel slowly, and the water in the drain-current went still in a moving way, the stillness travelling upstream along the run, and then the reeds at the mouth of the drain began to lean.

They parted in a slow rope-like push, a body-thickness of them bending aside, and out of the wall of green came a head — dark, flat-crowned, older-looking than the dead one had been, riding the current with its chin on the water. It slid clear of the reeds into the run, and then a yard of oiled black-green body followed it, and another, and the belly-trails of the quarry track put themselves into scale for him: this was a serpent that had made those.

It came down the drain-current toward the pool, moving with the water, and it was level with the fire-ring, no…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cbigmarshserpent large dark flat-crowned serpent, older-l c.bigmars… · scene.entered {"id":"mon.cbigmarshserpent","band":null} · entity.updated {"id":"mon.cbigmarshserpent","set":{"habitat":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","life_stage":"adult"}} · entity.updated {"id":"mon.cbigmarshserpent","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":3,"rank":"F","type":"normal","max_hp":28,"atk":12,"def":0,"mdef":2,"init"… · scene.position {"id":"mon.cbigmarshserpent","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.cbigmarshserpent","level":"aware"} · fact.asserted {"fact":{"id":"f.t28.m66.d5_4.1","s":"mon.cbigmarshserpent","p":"made_the_belly_trails","o":"the belly-trails of the quarry track","since":{"turn":28,"minute":1950},"until":null,"visibility":"public","importance":0.5,"ha… · time +60 (activity) · memory.recorded {"memory":{"id":"m.t28.m66.ep","turn":28,"minute":2010,"text":"Reedfen Pool east of the quarry track: {pc}: \"I set up at the fire-ring by the drain and wait patiently, watching the water and the reed fringe for any sign… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5373,"repaired":f…
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d1 08:30 → d1 09:30; gold 63 hp 95 xp 135 lvl 2 → gold 63 hp 95 xp 135 lvl 2; present ["large dark flat-crowned serpent, older-l*[mon.cbigmarshserpent]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via ?):** I draw my blade and strike at the serpent while it's still in the drain-current, then step back out of its reach.

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.cbigmarshserpent","quote":"I draw my blade and strike at the serpent while it's still in the drain-current"},{"seq":2,"type":"move","dir":"away","target":null,"sprint":null,"quote":"then step back out of its reach"}]]
**Engine lines to narrator:** 

**Narrator:** The eyes held him, and the water ran off the jaw, and nothing else moved.

His hand found the dagger hilt — and the distance found him first. Two bow-lengths of running water lay between the fire-ring and the serpent, and the blade in his fist reached a man's arm and no more. It was a wide, clear gap of glassy current and open grass between them, not a step of ground but a wade and a half, and the flat-crowned head sat there at the edge of it with its chin still on the water, patient as stone.

A yard of the dark body lay coiled in the run behind the head, another yard of it still inside the reed wall, the stalks still easing back against its passing. If it came on, it would come up the current toward him and the grass would be under them both soon enough. If it went the other way, back into the reeds, there would be nothing left to strike but the hole it left.

It hung between the two, tasting the air over the water with a slow curl of the tongue, the thread of white still spinning off its jaw into the current. The coots had gone quiet entirely. Somewhere behind him the heron lifted off the far bank with two flat beats.

The blade's weight lay in his hand, short and useless across that stretch of water, and the serpent watched him from the near side of it.

**Extraction:** {"status":"failed","incomplete":true,"emergency":false,"repaired":false,"dropped":0,"error":"Remote completion is unknown. No automatic retry was sent.","calls":["extract"]}
**P events:** —
**World events:** extract.failed {"error":"Remote completion is unknown. No automatic retry was sent.","ms":435}
**Turn end:** {"at":"loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track","atName":"Reedfen Pool east of the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside) → loc.ashbridge.umland.reedfen_pool_east_of_the_quarry_track (Reedfen Pool east of the quarry track < Ashbridge countryside); d1 09:30 → d1 09:30; gold 63 hp 95 xp 135 lvl 2 → gold 63 hp 95 xp 135 lvl 2; present ["large dark flat-crowned serpent, older-l*[mon.cbigmarshserpent]"]
**Player's next observation:** —

