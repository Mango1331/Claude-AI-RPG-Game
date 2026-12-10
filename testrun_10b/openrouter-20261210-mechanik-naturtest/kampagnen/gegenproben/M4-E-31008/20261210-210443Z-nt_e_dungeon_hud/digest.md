# Digest 20261210-210443Z-nt_e_dungeon_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Begin character creation as Warrior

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
**Player (via text):** I take Heavy Slash and Guard as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Ashbridge and head for the Adventurers' Guild to ask about dungeons suitable for a novice.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Reach the Guild and find a novice dungeon

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk into Ashbridge and head for the Adventurers' Guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road took him through the gate in the shade of the wall, and Ashbridge's smell met him before its noise did: tanneries, rendered fat, the sharp reek of lime pits somewhere east, all of it cut through by woodsmoke and fresh bread from a stall near the guard post. Carts rolled in behind him, drovers cursing at the mules. Two hunters slouched past the gatehouse, hide-wrapped bundles on their shoulders, and each of them, without breaking stride, laid a finger briefly against the blackened old beam jutting from the bridge's parapet as they crossed.

He crossed it too, over water brown and quick, and came up into the streets proper.

The Guild hall was not hard to find. It stood two blocks off the market square, a long stone building with crossed-swords carved over the lintel and a board of notices screwed up beside the door, its papers weathered to grey while the ones behind glass in the window looked newer. The doors stood open on the morning traffic of the place: a man arguing over a map at the counter, a woman in mail re-stringing a bow by the hearth, the clerk's pen scratching somewhere behind it all. A big hearth smoked faintly. Somebody had left a horn of mead on the edge of a table, half drunk.

A young woman behind the front counter glanced up when he came in, took him for what he looked like — a stranger with a sword — and kept her hand on the ledger. "Morning. Registration's twenty gold if that's what you're after. If it's work, the novice board's on the far wall, past the hearth. Line forms where it forms."

She went back to her ledger. Behind the hearth, exactly where she'd said, a wall of posted notices waited, four of them fresh, dated for today, with older ones flaking at their edges around them. The arguing man at the counter had his map half rolled up now, and the clerk was saying something about "the quarry track, east, you can't miss it" in a tone that suggested this was not the first time she'd said it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_the_quarry_track_wolves","title":"Cull the Quarry-Track Wolves","kind":"guild_contract","client":"Quarry-track carter's cooperative of Ashbridge","giver":null,"rank":"Novice","level":2,"qtype":… · quest.created {"quest":{"id":"quest.intro_contract_the_fernhollow_serpent","title":"Intro Contract: The Fernhollow Serpent","kind":"guild_contract","client":"Fernhollow hamlet headman, via the Guild","giver":null,"rank":"Novice","leve… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.recover_the_coopers_chased_signet","title":"Recover the Cooper's Chased Signet","kind":"guild_contract","client":"Cooper Yenna of Ashbridge","giver":null,"rank":"Novice","level":2,"qtype":"minor","p…
**World events:** place+ loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"populations":[{"anchor":"wolf","species":"gray wolf","levels":[1,3]}]}} · place+ loc.ashbridge.umland.the_well_at_fernhollow_hamlet (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_well_at_fernhollow_hamlet","set":{"populations":[{"anchor":"serpent","species":"grass serpent","levels":[1,1]}]}} · REJECTED fact:guild_canon  · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.personashbridge_clerk guild clerk young woman behind the front counter w… · scene.entered {"id":"npc.personashbridge_clerk","band":null} · entity.updated {"id":"npc.personashbridge_clerk","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_personashbridge_cler.occupation.7a0d950d.t3","s":"npc.personashbridge_clerk","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"ha… · knowledge.gained {"who":"npc.personashbridge_clerk","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.personashbridge_clerk","turn":3,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.personashbridge_clerk","pc"],"witnesses":["npc.personashbridge_clerk"]… · memory.record…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.personashbridge_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I go over to the novice board and read the four fresh notices, looking for dungeon work or anything pointing to a dungeon suitable for a beginner.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Read the novice contract board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I go over to the novice board and read the four fresh notices, looking for dungeon work or anything pointing to a dungeon suitable for a beginner"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Quarry-Track Wolves** (4) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 4 kills total · reported individuals L1–3 · ki…

**Narrator:** The board was a sheet of grey-brown wood scarred with a decade of nails and knife-marks. Two of the fresh notices were hunts: one wanted wolves culled along the quarry track east of the city, the carters' cooperative paying for it; the other was a small job for a hamlet headman, a serpent at their well, modest pay. A third was a finder's errand — a silver signet lost off a cart at the roadside, client a cooper named Yenna.

The fourth was the dungeon work.

It was the Guild's own notice, older paper than the rest but the ink still sharp: **Clear Mossback Warrens, Level 1**, posted by the Ashbridge Guild itself, 120 gold for clearing the first level of the goblin warrens half a day's east. The warning printed beneath it was plain enough — groups and stronger foes; a matching rank does not guarantee a safe solo expedition. The warrens, from everything pinned and whispered around town, were the local starter dungeon: a moss-grown hill off the old quarry track, tunnels with crude palisades, goblin scouts and warriors, a shaman deeper in. The Guild kept its entry ledger, and the deep levels were ranked E where the top of them sat at F.

Someone had drawn a wobbly little skull beside the notice, and someone else had tried to scrub it off and only smudged the charcoal.

The bow-woman by the hearth glanced over at him — at him and the board — and went back to her bowstring. The clerk was still untangling the map man's route.

"…no, the quarry track, not the mill road. East. If you cross water you've gone past it."

The map man rolled his map, muttered something about carter's cooperatives, and left.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.personashbridge_clerk","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":4,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_quarry_track_wolves","quest.intro_contract_the_fernhollow_serpent","quest.clear_mossback_warrens_level_1","quest.recover_the_coopers_chased_signet"]}
**World events:** place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Quarry-Track Wolves","turn":4,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_well_at_fernhollow_hamlet","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Intro Contract: The Fernhollow Serpent","turn":4,"minute":555}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":4,"minute":555}} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I go over to the novice board and read the four fresh notices, looking for dungeon work or anything pointing to a dun… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1248,"repaired":false,"deltas":1,"rejected":0,"snaps":[{"seq":1,"type":"dungeon","rule":"world_canon","why":"Mossback Warrens: theme \"goblin warrens: tunnels …
**Corrections:** ["Mossback Warrens stays as established: theme \"goblin warrens: tunnels dug into a mossy hill, crude palisades, goblin scouts and warriors, a shaman deeper down\", control \"the Adventurers' Guild of Ashbridge keeps its entry ledger under a charter of the Duskreach crown\"."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.personashbridge_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I take the Mossback Warrens notice to the clerk and ask to register for it, and also register with the Guild while I'm at it.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the dungeon quest and register with the Guild

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"I take the Mossback Warrens notice to the clerk and ask to register for it"},{"seq":2,"type":"guild.register","quote":"also register with the Guild while I'm at it"}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "Clear Mossback Warrens, Level 1": he is not a Guild member. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The clerk looked up from her ledger as the notice came down on the counter, and then at him again, properly this time.

"Clear Mossback Warrens." She flipped a page. "I can't put that in your name yet. Contracts go to members, and you're not on the rolls — if you're here to fix that, that's fine, we do it same day."

She pulled a thick book from under the counter and turned it around on its wooden board, rotating it to face him the way people do when they mean business.

"Registration's twenty gold, once, and it's yours for life. I take your name and mark you into the rolls of this hall." She tapped a column of the page. "You start at Novice. That's the Guild's own standing — how much the institution trusts you with work, whether a steward'll let you near the deep boards. It climbs with proven jobs, not with anything I can sell you."

She paused, and her pen pointed at nothing in particular.

"Then there's your Power Rank. That's what you actually are — how hard you hit, what you can survive. The measuring stone by the door reads it, if a steward asks. That's not ours to give, mind. You come in as F and the stone says so, no arguing. F men walk into Mossback every month. Some of them walk out. The stone's honest; the dungeon doesn't care which of us it eats."

She straightened the ledger.

"So. Twenty gold, your name in this book, and the warrens notice becomes yours to take. That's what you want?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":5,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · object.created {"object":{"id":"obj.t10.measuring_stone","name":"measuring stone","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.guild_hall"},"marks":[],"for_quests":[],"source":{"turn":5,"h…
**World events:** REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t5.m10.d1.1","s":"npc.personashbridge_clerk","p":"same_day_registration","o":"Guild registration done same day at this hall","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the Mossback Warrens notice to the clerk and ask to register for it, and also register with the Guild while I… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6535,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["Alaric is NOT registered with the Guild: the engine has not booked a registration, so the registration the last reply told of did not happen. He registers only by his own command at a Guild hall."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.personashbridge_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "Yes, sign me up." I put twenty gold on the counter and give her my name: Alaric.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the 20 gold registration fee and join the Guild

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"Yes, sign me up."},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I put twenty gold on the counter"}}],[{"seq":1,"type":"guild.register","quote":"Yes, sign me up."},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I put twenty gold on the counter"},"quote":"I put twenty gold on the counter"}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins rang on the counter and she swept them into the till without counting them twice — she'd heard them land, and that was enough.

"Alaric." She wrote it into the thick book in a hand that had done this a thousand times, name, hall, the day's date. "Ashbridge hall. You'll be number in the rolls before noon, but the plate's what matters."

She nodded him toward the door, where a waist-high slab of grey crystal sat on an oak pedestal, worn shiny at the places hands had rested it. "Palm on the stone. It reads what you are; I write down what it says, not what you hope."

The crystal was cool under his palm, then not — a faint hum, like a struck tuning fork felt through bone rather than heard. Light moved inside it, sluggish, the grey-green of pond water, and settled.

"F," she called from the counter, pen already moving. "Base of the base. Everyone starts somewhere, and F with a sword and sense does better in Mossback than a reckless D. There's a steward who'd say otherwise, but he's not here."

She came around the counter with a small plate of dark steel, stamped with the crossed sword and staff behind the shield, bronze on green — and a single notch cut into its rim, she explained, because Novice carried none and someone in the past had decided the blank edge looked wrong. On the back: his name, this hall, a registry number freshly inked.

"Wear it or pocket it, but have it on you for board work." She wiped her pen and looked at him over the ledger. "Now. The warrens. That's yours to take if you want it — one hundred twenty gold for the first level cleared, and the Guild's own client, so pay's never late. Say the word and I stamp it active under your name. It's goblins, it's tunnels, and the shaman at the back of level one has ended better men than a first-day Novice. Any party you might be joining, or is this a solo venture?"

The bow-woman by the hearth had stopped restringing her bow. She was looking at the ceiling, very carefully not listening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":6}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t6","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.personashbridge_clerk","about":"f.pc.guild_rank.d0460f90.t6","stance":"knows","source":"witnessed","turn":6,"minute":555} · knowledge.gained {"who":"npc.personashbridge_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":6,"minute":555} · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t6.m12.d3.1","s":"npc.personashbridge_clerk","p":"warns","o":"the goblin shaman at the back of Mossback Warrens level one has ended better men than a first-day Novice","since":{"turn":6,"minute":555},"un… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Yes, sign me up.\" I put twenty gold on the counter and give her my name: Alaric.\"","who":["pc"],"about":["npc.pe… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2411,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.personashbridge_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** "Solo venture. Yes — stamp the warrens contract under my name."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Have the clerk activate the Mossback Warrens quest

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"Yes — stamp the warrens contract under my name."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Clear Mossback Warrens, Level 1" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Level 1 of Mossback Warrens is clear.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (120 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Solo it is." She drew the Guild's stamp from a drawer, breathed on the seal, and pressed it into the slip with the weight of her whole forearm. "Logged, active, under Alaric, Ashbridge hall." She handed the contract slip across — stiff paper, the crossed sword and staff in the corner, the wax-pale seal already cooling. "That's your proof and your claim on the hundred twenty. Don't lose it. It can be reissued, but it takes a steward in a mood to reissue it."

She capped the stamp and folded her hands on the ledger.

"Half a day east, off the old quarry track — cross water and you've gone past it, same as the map man was told. The Guild keeps the entry ledger at the hill itself; sign in, sign out, so we know whose bones to stop paying stipends on." She said it flat, a thing said ten times a morning. "Goblins dig and goblin warrens smell of smoke and old meat. The scouts are quick and the warriors hit harder than they look, and the shaman's at the back of level one. If you find yourself deep and tired, come out. The contract pays for a cleared level, not a died-in."

At the hearth, the bow-woman shouldered her quiver, crossed to the board, and took the wolf cull notice down without a word. She paused at the door, looked Alaric over once — the starter armor, the sword, the fresh ink on the contract slip — and pushed out into the morning.

The clerk was already looking past him at the next arrival. "Anything else, or are you off to fight goblins?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.clear_mossback_warrens_level_1","name":"Guild contract slip: Clear Mossback Warrens, Level 1","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_mossback_warrens_level_1","s":"pc","p":"accepted_contract","o":"Clear Mossback Warrens, Level 1","since":{"turn":7,"minute":560},"until":null,"visibility":"public","importance":0.… · knowledge.gained {"who":"npc.personashbridge_clerk","about":"f.pc.accepted.quest.clear_mossback_warrens_level_1","stance":"knows","source":"witnessed","turn":7,"minute":560} · entity+ npc.bow_woman_ashbridge adventurer bow-woman with a quiver at the guild he… · scene.entered {"id":"npc.bow_woman_ashbridge","band":null} · fact.asserted {"fact":{"id":"f.npc_bow_woman_ashbridge.occupation.40bda4b0.t7","s":"npc.bow_woman_ashbridge","p":"occupation","o":"adventurer","since":{"turn":7,"minute":560},"until":null,"visibility":"public","importance":0.5,"hard":… · scene.left {"id":"npc.bow_woman_ashbridge"} · entity.updated {"id":"npc.bow_woman_ashbridge","set":{"at":"loc.ashbridge.guild_hall","away":{"where":null,"since":560}}} · REJECTED listing.gone:board_stable_player  · scene.awareness {"id":"npc.personashbridge_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Solo venture. Yes — stamp the warrens contract under my name.\"\"","who":["pc"],"about":["npc.personashbridge_cler… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"featu…
**Corrections:** ["The Guild listing \"Cull the Quarry-Track Wolves\" remains AVAILABLE to Alaric for this Guild day; another adventurer taking work in the background does not remove one of his five daily choices."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.personashbridge_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** The clerk confirmed the warrens contract is stamped active under my name; the HUD tab 'Wege & Ziele' shows 5 destinations.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** "No, I'm off to fight goblins." I pocket my plate and contract slip and leave the Guild, heading east along the old quarry track toward Mossback Warrens.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Mossback Warrens

**Plan:** [[{"seq":1,"type":"go","to":"loc.mossback_warrens","mark":null,"after":null,"guide":null,"alone":true,"quote":"I pocket my plate and contract slip and leave the Guild, heading east along the old quarry track toward Mossback Warrens"}]]
**Engine lines to narrator:** 1. GOES — to Mossback Warrens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk called something after him about the ledger — a good half day's walk, don't cross water — and then the hall door was shut behind him and Ashbridge took over.

The old quarry track left the eastern gate between a tanner's yard and a shrine with a cracked lintel, and it went as roads do: dirt, wheel ruts, a settlement of the town's noise falling away behind. The morning was warm on his shoulders by the time the walls were a smudge. Carts passed him heading the other way — gravel, cut timber, a man leading two shaggy ponies — and each of them gave the armed stranger with a sword on his hip exactly as much attention as the road deserved, which was none. A kestrel hung over a hedged field. Somewhere behind a barn, dogs.

The country east of Ashbridge grew rougher as it went. Fields gave over to moor, and the moor to low wooded hills, and the track — wider than a footpath, narrower than a proper road, old gravel still showing through the grass in places — bent and climbed among them. Twice he saw wolf sign at the wood's edge in passing: a flattened patch of fern, a smell, tracks he had no reason to stop for. A crow lifted off something dead in the ditch and swore at him all the way over the rise.

The sun had leaned well past noon when the track crested a long shoulder of hill and he saw it.

The hill stood alone off the track's south side, round-shouldered and green, moss so thick on its northern face it looked poured. A rough palisade of sharpened logs ringed the base, old and grey and patched, with the gate facing the track: a frame of two uprights and a lintel, the way in a dark rectangle cut into the hillside itself. A low smoke smell reached him on the breeze from that direction — peat and something gamier underneath. By the gate, on a stool beside a lockbox and a board, sat an old man in a Guild sash, whittling. A ledger lay open on the board.

"Guild?" he said without looking up. Then he did look, took in the plate at Alaric's chest, and nodded at the open book. "Mossback, then. Name, hall, time in." He turned the ledger around. The page above the blank line was a column of signed entries, some crossed out with the time out beside them, a few not cro…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":620}
**World events:** dungeon.established {"dungeon":{"id":"loc.mossback_warrens","name":"Mossback Warrens","since":{"turn":8,"minute":560},"seed":"31008|loc.mossback_warrens","gate":{"names":["warren mouth","palisade gate","palisade","mossy hill"],"text":"the p… · entity.updated {"id":"npc.personashbridge_clerk","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.mossback_warrens · place.updated {"id":"loc.mossback_warrens","set":{"visited":{"turn":8,"minute":560}}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"visited","visited":{"turn":8,"minute":560}}} · time +60 (travel) · REJECTED person.new:ambient  · REJECTED creature.new:dungeon_foe  · REJECTED creature.new:dungeon_foe  · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":620,"text":"Mossback Warrens: {pc}: \"\"No, I'm off to fight goblins.\" I pocket my plate and contract slip and leave the Guild, heading east along the old quarry track tow… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11766,"repaired":false,"deltas":13,"rejected":3,"snaps":[{"seq":4,"type":"dungeon","rule":"world_canon","why":"Mossback Warrens: theme \"goblin warrens: tunnel…
**Corrections:** ["Mossback Warrens stays as established: theme \"goblin warrens: tunnels dug into a mossy hill, crude palisades, goblin scouts and warriors, a shaman deeper down\", control \"the Adventurers' Guild of Ashbridge keeps its entry ledger under a charter of the Duskreach crown\".","The goblin of the last reply is no foe here: in Mossback Warrens only the engine adds foes (its DUNGEON lines). It is not there as one: nothing of it acts, attacks or can be fought. Its imagined keys add no gate requirement; use the existing Dungeon seal and booked objects."]
**Turn end:** {"at":"loc.mossback_warrens","atName":"Mossback Warrens","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.mossback_warrens (Mossback Warrens < Duskreach); d0 09:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: system)
**Player (via text):** I charge the spear-wielding goblin and swing my sword at it.
*HUD:* {"steps":[],"looks":[{"hud":["action-send:attack"],"steps":[{"step":"action-send:attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send:attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Attack the goblin scout with my sword

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the spear-wielding goblin" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":{"new":"the spear-wielding goblin"},"quote":"I charge the spear-wielding goblin and swing my sword at it."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the spear-wielding goblin" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.mossback_warrens (Mossback Warrens < Duskreach) → loc.mossback_warrens (Mossback Warrens < Duskreach); d0 10:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** System says no targetable actor in the active scene despite the narration showing two goblins — possibly the scene isn't opened yet.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I draw my sword and face the two goblins at the tunnel entrance, ready to fight the one with the spear.
*HUD:* {"steps":[{"step":"tab-present","ok":true}],"looks":null,"problem":null}
*intent:* Engage the goblins in the active scene

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The blade came out of its sheath with a small ring, and the greasy light of the moss ran along it.

The tunnel was empty.

No ledge, no crouching figures, no sling-stone waiting in a leathery palm. Ten paces on, the shoring timbers stood where shoring timbers stood, and the dark past the second bend went on without anyone in it. Whatever had flickered at the corner of his eye on the way in — the gloom playing tricks, shadow and glowstone-green — there was nothing there now to hold a spear.

The hill breathed around him all the same. Air moved down the tunnel from somewhere deeper, cool against the sweat at his collar, and it carried the smells the outside breeze had only hinted at: peat smoke, old fat, the sour animal reek of a den. From far off — could be far — a sound came once and stopped, a short flat knock, like a stick on stone. It did not come again.

Gravel and old straw littered the floor underfoot. In the light of the fat moss along the wall, small prints crossed the tunnel's width, bare-footed and many, pressed into the dust of old traffic — some fresh-edged, some weeks old. A tally of short scratches was cut into one of the uprights at shoulder height, three groups of four with a fifth struck through each. Somebody had counted something here, and often.

His sword hung level in his fist, well clear of his leg, and the tunnel ran on ahead of him into the dark, wide enough for two, toward whatever had knocked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t9.1","text":"Fresh and old barefooted goblin tracks cross the tunnel floor of Mossback Warrens level 1; a den reek and peat-smoke air drift from deeper in, and a single short knock like a stick o… · fact.asserted {"fact":{"id":"f.t9.m20.d2_2.1","s":"loc.mossback_warrens","p":"has_markings","o":"a tally of short scratches, three groups of four with a fifth struck through each, cut into an upright shoring timber","since":{"turn":9,… · memory.recorded {"memory":{"id":"m.t9.m20.ep","turn":9,"minute":620,"text":"Mossback Warrens: {pc}: \"I draw my sword and face the two goblins at the tunnel entrance, ready to fight the one with the spear.\"","who":["pc"],"about":[],"wi… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1794,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens","atName":"Mossback Warrens","focus":null,"missed":[]}
**State:** loc.mossback_warrens (Mossback Warrens < Duskreach) → loc.mossback_warrens (Mossback Warrens < Duskreach); d0 10:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** Narration twice showed goblins, but the System found no targetable actor in the active scene; the HUD also lists nobody present — possible scene-not-opened bug.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** The tunnel stands empty — the goblins must have slipped deeper in. I advance carefully along the tunnel, sword up, watching for movement.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Explore level 1 of the warrens and engage any goblins found

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"manner":{"kind":"stealth","scope":"action"},"quote":"I advance carefully along the tunnel, sword up, watching for movement"}]]
**Engine lines to narrator:** 1. GOES — on into part 1 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The tunnel bent twice before it opened.

He went slow, weight on the outside edges of his boots, sword up, eyes moving from the moss-light to the dark between it. The shoring timbers ticked softly as the hill settled. His own breathing seemed loud in the close air, and the peat-and-fat reek thickened as he went, until it sat on the tongue.

The tunnel ended its second bend at a chamber.

It was dug, not carved — a rough oval maybe thirty paces across, roots threading down through the ceiling where the hill's moss mat reached inside, and the glowstone-moss grew thicker here, in patches along the walls, giving the room a drowned underwater light. Sound had made it this way: he could hear the space before he saw it, the way echoes stopped being tunnel-sounds and became room-sounds. Straw and bones littered the floor near the walls. A cold firepit of ash and cracked stones sat off-center, and past it, against the far curve of the chamber, a lopsided stack of stolen goods showed itself for what it was: a shovel with a snapped haft, two dented kettles, a coil of good rope, a crate with a broken lid.

And on a shelf of rock jutting from the wall at the chamber's left side, knee-high, sat the two of them.

Lookouts. That was the word for what they were doing — sat up there with their backs to the wall and their yellow eyes on the tunnel mouth, a clay pot between them of something they'd been picking at with fingers. One was the slighter of the two, all elbows, a bone-tipped dart held loose in one hand. The other was broader through the shoulders, a cudgel of iron-studded wood lying across its knees, and it was this one that moved first: a hand up, flat-palmed, and the picking stopped.

Neither ran. Neither called out. The slighter one came up onto its toes on the shelf, dart rising, and the broad one climbed to its feet on the rock with the slow care of something that had done this before, cudgel swinging down into its grip — and then it barked.

Two hard syllables, deep for something that small, thrown not at Alaric but past him, down the tunnel toward the dark he'd come from. Calling deeper in. Then its eyes came back to him and it leveled the cudgel toward him across…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t22.stack_of_stolen_goods_snapped_haft_shovel_two_dented_kettles_coil_of_rope_broken_lid_crate","name":"stack of stolen goods (snapped-haft shovel, two dented kettles, coil of rope, br","kind":"item"… · dungeon.booked {"id":"loc.mossback_warrens","to":635} · check.recorded {"label":"Stealth (AGI 5) vs Detection of two lookouts on a rock shelf: the slight (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":72,"success":false,"note":null,"by":"engine","what":"arrival stealth","at":"lo…
**World events:** place+ loc.mossback_warrens.l1_s1 (interior, parent loc.mossback_warrens) · moved → loc.mossback_warrens.l1_s1 · place.updated {"id":"loc.mossback_warrens.l1_s1","set":{"visited":{"turn":10,"minute":620}}} · time +15 (travel) · entity+ mon.mossback_warrens_c1_l1_e1_1 two lookouts on a rock shelf: the slight mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_1","band":null} · entity+ mon.mossback_warrens_c1_l1_e1_2 two lookouts on a rock shelf: the slight mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_2","band":null} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"armed":"cudgel of iron-studded wood; bone-tipped dart"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"armed":"cudgel of iron-studded wood; bone-tipped dart"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"level":1,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id":"scouts","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","…
**Corrections:** ["ARRIVAL STEALTH — part 1 of level 1: FAILURE; use the engine observer awareness. Detection alone is not an attack. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens (Mossback Warrens < Duskreach) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:20 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** HUD requires selecting a target before sending; combat scene is open with both lookouts alive.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** I close in on the broad lookout with the cudgel.
*HUD:* {"steps":[{"step":"aim:mon.mossback_warrens_c1_l1_e1_2","ok":true},{"step":"action:move:closer","ok":true}],"looks":[{"hud":["action:move:closer"],"steps":[{"step":"action:move:closer","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"}],"problem":null}
*intent:* Close distance to Goblin Lookout B as HUD target

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.mossback_warrens_c1_l1_e1_2","sprint":null,"quote":"I close in on the broad lookout with the cudgel."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Goblin Lookout B (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** Twenty paces of chamber went by under his boots, and the goblins did not run.

The broad one waited until he was half the distance, then hopped down from the shelf — light, practiced, no fumble — and gave ground along the wall in short sliding steps, sideways, back never turned, until its shoulders met rock at the chamber's edge and it could give no more. There it stopped, cudgel lowered across its body, weight low, and made a sound halfway between a bark and a hiss through its teeth.

The slighter one stayed on the shelf. The bone-tipped dart came up to shoulder height, arm cocked, and its yellow eyes switched from him to the crawl-gap at the shelf's far end — a hole in the wall just big enough for a body — and back to him, quick as a card player's.

His last stride put him inside the broad one's reach and a half-step past it, close enough that the den reek came off its hide wraps in waves and he could see the filings ground into the wood of the cudgel's head. The goblin did not swing. It shifted its grip, planted a bare foot against the wall's base, and shoved — not at him, off the wall, angling around his flank toward the open floor, fast and low, putting the firepit's cracked stones between them as its iron-studded cudgel came up level. It came around the ash like something that had done this dance before, and held there, three yards off his sword point, rocking.

Behind him, from the shelf, the slighter one spoke — a stream of quick syllables, thrown wide, meant for the room and not for him. From the tunnel he'd come through, deeper in, something answered: the same flat knock, twice.

The broad one's eyes left his and flicked to the tunnel mouth. Back to him. Its jaw worked, grinding its teeth, and its grip on the cudgel firmed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"SHORT","cover":"partial"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"SHORT","cover":"partial"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_1","band":"MEDIUM","cover":"none"} · REJECTED passage:dungeon_way  · fact.asserted {"fact":{"id":"f.t11.m24.d4_3.1","s":"mon.mossback_warrens_c1_l1_e1_1","p":"signals","o":"calls out and something deeper in the tunnel answers with a flat knock, twice","since":{"turn":11,"minute":635},"until":null,"visi… · thread.set {"thread":{"id":"thread.t11.1","text":"The slighter goblin calls out toward the deep tunnel and something answers with a flat knock, twice — goblins deeper in the warrens have heard of Alaric's presence","kind":"threat",… · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":635,"text":"Mossback Warrens › part 1 of level 1: {pc}: \"I close in on the broad lookout with the cudgel.\"","who":["pc"],"about":["mon.mossback_warrens_c1_l1_e1_1","mon… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3159,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** I step in and swing my sword at the broad lookout.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":[{"hud":["aim:mon.mossback_warrens_c1_l1_e1_2","action:skill:warrior.basic_attack"],"steps":[{"step":"aim:mon.mossback_warrens_c1_l1_e1_2","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Goblin Lookout B is at SHORT; Basic Attack reaches ENGAGED at most and no movement was declared with it (step cl…
*intent:* Engage Goblin Lookout B: step closer and basic attack together as the HUD requires

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.mossback_warrens_c1_l1_e1_2","quote":"I step in"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.mossback_warrens_c1_l1_e1_2","quote":"swing my sword at the broad lookout"}]]
**Engine lines to narrator:** 

**Narrator:** The broad one came off the wall first.

It crossed the three yards in a low rush, and the cudgel whipped in at his ribs before his sword was fully around — iron-studded wood cracking against armor plate, a jolt that drove the breath short through his teeth. He got the point up and traded: a half-step in, blade snapping out, and the edge took the goblin across the shoulder of its cudgel arm, deep, tearing through hide wraps and the flesh under them. It shrieked — a high, ripping sound — and staggered a pace, red welling fast down its forearm, cudgel still gripped but hanging lower now.

Behind it, the slighter one came off the shelf in a scramble, dart tossed aside, a cudgel of its own snatched up from somewhere among the straw. Two sprinting strides and it was in it too, and its blow caught him across the back of the thigh while he was squared to the broad one — a glancing crush of wood on armor edge that numbed more than it hurt, but staggered his stance.

Steel and wood traded in the churned ash. The broad one swung again, one-armed and clumsy with the pain, and the blow skated against his cuirass with a dull boom. The slighter one swung at his side, biting against plate. The chamber rang with it — barks, breath, iron on wood — and the knock from deeper in the tunnel had stopped coming. Something down there was listening.

When the flurry broke for a heartbeat, they stood where the fight had ground them: the broad one a pace off his sword point, arm streaming, teeth bared and still planted; the slighter one angled at his flank by the firepit stones, cudgel raised, chest heaving quick and shallow.

Both of them still between him and the tunnel mouth.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t12","phase":"ACTIVE","round":2,"order":["mon.mossback_warrens_c1_l1_e1_2","mon.mossback_warrens_c1_l1_e1_1","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side… · resource.changed {"id":"pc","resource":"hp","value":69} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_2","level":"aware"} · REJECTED position:world_rule  · REJECTED position:world_rule  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t11.1","text":"The knock from deeper in the tunnel has stopped; something down there is listening.","kind":"threat","status":"open","since":{"turn":11,"minute":635},"updated":{"turn":12,"minute":6… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2544,"repaired":false,"deltas":3,"rejected":3}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 69 xp 0 lvl 1; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** I press the wounded broad one before it can recover — Heavy Slash at Goblin Lookout B.
*HUD:* {"steps":[{"step":"select-target:mon.mossback_warrens_c1_l1_e1_2","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mossback_warrens_c1_l1_e1_2","quote":"I press the wounded broad one before it can recover — Heavy Slash at Goblin Lookout B."}]]
**Engine lines to narrator:** 

**Narrator:** He pressed before the wounded arm could come back up.

The Heavy Slash went through the goblin's guard like it wasn't there — a two-handed chop that caught it across the crown of the shoulder and drove it down into the meat of the chest, and the broad one folded with the blow, cudgel arm failing, knees buckling, breath coming out of it in a torn wet whistle. It stayed up. Barely — propped on one knee in the ash, hide wraps gone dark with red, cudgel dragging in the dirt — and it got that cudgel up one more time on nothing but stubbornness, a last swing that thumped against his greave for a dull 6 of hurt before the arm wouldn't lift again.

The slighter one screamed at the sight of it — a short, cracked sound — and came in low at his hip while his sword was still buried in the broad one's shoulder, cudgel swinging hard across the back of his knee joint. It rang off the plate, 4 of numbing crush, and his leg took the blow without folding, but the hit put a stumble in him all the same.

Then it was done swinging and both of them stood off a half-stride, and the shape of the fight showed itself plain in the moss-light.

The broad one was wrecked. Kneeling in the churned ash, sword cut open from shoulder to forearm, cudgel held loosely now, blood pooling under it faster than it could clot. Its breath came in shallow, whistling pulls. Its yellow eyes stayed on him, but the teeth had stopped showing — the jaw hung slack instead, and its free hand crept along the ground behind it, not toward him.

The slighter one planted itself in front of the wounded one, cudgel up, small chest heaving, and its voice came out high and fast — barked syllables at him, at the tunnel, at everything, the same two-note pattern the deeper warren had answered before, pitched now like a warning thrown at a wall that wouldn't answer.

The tunnel behind him stayed silent. Whatever had knocked before was giving nothing back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":59} · resource.changed {"id":"pc","resource":"sta","value":88}
**World events:** thread.set {"thread":{"id":"thread.t11.1","text":"The knock from deeper in the tunnel has stopped; the tunnel behind him stays silent, whatever knocked giving nothing back.","kind":"threat","status":"open","since":{"turn":11,"minut… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1449,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 69 xp 0 lvl 1 → gold 30 hp 59 xp 0 lvl 1; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** I finish the broad one with a Basic Attack, then turn on the slighter one.
*HUD:* {"steps":[{"step":"select-target:mon.mossback_warrens_c1_l1_e1_2","ok":true},{"step":"select-skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Kill Goblin Lookout B, then fight the remaining one

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.mossback_warrens_c1_l1_e1_2","quote":"I finish the broad one with a Basic Attack, then turn on the slighter one."}]]
**Engine lines to narrator:** 

**Narrator:** The broad one was still trying to rise when the blade came down.

The Basic Attack took it through the neck — short, cruel, no arc to it — and the whistling breath stopped mid-pull. It dropped where it knelt, cudgel clattering into the ash, and did not move again. Blood spread fast and dark under it, running into the firepit's cracked stones.

The slighter one's scream came apart into something higher and worse, and it swung before he'd even turned — a full-bodied blow that cracked its cudgel against his side, plate taking the worst of it, 4 of dull crush blooming under the armor. Then it gave ground, two quick hops back to the shelf's base, cudgel up, and stopped there.

It did not charge again.

Its chest heaved. Its eyes went from the body on the ground, to him, to the crawl-gap in the wall — and it screamed once more at the tunnel mouth, that same two-note warning thrown into the dark, louder now, cracking at the end. The tunnel gave back nothing. No knock. No voice.

The goblin planted its bare feet in the churned ash, cudgel leveled at him, and held — alone now, small and quick and cornered between his sword and its own warren's silence, yellow eyes wide and fixed and not running.

He stood over the dead one, sword wet, breath hard, the moss-light faint on the blood pooling around his boots.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":55} · resource.changed {"id":"pc","resource":"sta","value":83} · entity.status {"id":"mon.mossback_warrens_c1_l1_e1_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.mossback_warrens_c1_l1_e1_2.status.t14","s":"mon.mossback_warrens_c1_l1_e1_2","p":"status","o":"dead","since":{"turn":14,"minute":635},"until":null,"visibility":"public","importance":0.9,"hard":true,… · knowledge.gained {"who":"pc","about":"f.mon.mossback_warrens_c1_l1_e1_2.status.t14","stance":"knows","source":"witnessed","turn":14,"minute":635} · knowledge.gained {"who":"mon.mossback_warrens_c1_l1_e1_1","about":"f.mon.mossback_warrens_c1_l1_e1_2.status.t14","stance":"knows","source":"witnessed","turn":14,"minute":635} · REJECTED position:world_rule  · fact.asserted {"fact":{"id":"f.t14.m30.d3_3.1","s":"mon.mossback_warrens_c1_l1_e1_1","p":"gave_warning_scream","o":"two-note warning into the dark tunnel, unanswered","since":{"turn":14,"minute":635},"until":null,"visibility":"public"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1853,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 59 xp 0 lvl 1 → gold 30 hp 55 xp 0 lvl 1; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2 dead]"]
**Player's next observation:** Goblin Lookout B defeated; only Goblin Lookout A remains at ENGAGED range.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** I finish the cornered one before it can bolt — Heavy Slash at Goblin Lookout A.
*HUD:* {"steps":[{"step":"select-target:mon.mossback_warrens_c1_l1_e1_1","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Finish the last lookout

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mossback_warrens_c1_l1_e1_1","quote":"I finish the cornered one before it can bolt — Heavy Slash at Goblin Lookout A."}]]
**Engine lines to narrator:** 

**Narrator:** The Heavy Slash came down on the slighter one before it could bolt.

It tried to meet the blow — cudgel jerking up, too slow, too late — and the edge tore through its guard and into the meat of its shoulder, ripping deep. The goblin was flung half off its feet, spun, and crashed down against the shelf's base in a spray of ash. Not dead. It scrambled upright on the second try, cudgel arm hanging wrong, red sheeting down its side, and its answer came raw and stupid with hurt: it flung itself back at him, cudgel whistling in a flat arc that cracked against his armor for a dull 4 of crush before it staggered clear again.

Now both of them were bleeding, and only one of them was standing tall.

The slighter one held — a half-stride off his sword point, sides heaving, blood dripping from its elbow into the churned ash — and its yellow eyes had gone past him. To the tunnel. To the crawl-gap. To the dark where its warning calls had gone unanswered.

Its jaw worked. Its feet shifted in the ash, weight rolling from one to the other, cudgel still up but trembling now at the tip.

The chamber was quiet around them but for breath and drip. The dead broad one lay cooling by the firepit stones. The tunnel mouth stayed black and silent, and whatever waited deeper in the warren still gave no sign of coming.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":51} · resource.changed {"id":"pc","resource":"sta","value":76}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1039,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 55 xp 0 lvl 1 → gold 30 hp 51 xp 0 lvl 1; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2 dead]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: system)
**Player (via mixed):** I finish it — Heavy Slash at Goblin Lookout A.
*HUD:* {"steps":[{"step":"action:sidestep","ok":true}],"looks":null,"problem":null}
*intent:* Kill the last lookout; sidestep to blunt its counter

**Plan:** [[{"seq":1,"type":"sidestep","quote":null},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mossback_warrens_c1_l1_e1_1","quote":"I finish it — Heavy Slash at Goblin Lookout A."}]]
**Engine lines to narrator:** 

**System reply:** ```
Die ausgewählte Aktion oder ihre Bedingung bleibt im Gesamtplan nicht erhalten
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 51 xp 0 lvl 1 → gold 30 hp 51 xp 0 lvl 1; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2 dead]"]
**Player's next observation:** Last try was not recorded by the System; resending the same attack via the HUD combat controls.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** I finish it — Heavy Slash at Goblin Lookout A.
*HUD:* {"steps":[{"step":"action:sidestep","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Finish the wounded last lookout with the HUD's Heavy Slash action

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mossback_warrens_c1_l1_e1_1","quote":"I finish it — Heavy Slash at Goblin Lookout A."}]]
**Engine lines to narrator:** 

**Narrator:** The last blow fell before it could run.

The Heavy Slash came down through the raised cudgel and split the guard wide, edge biting into skull and shoulder both, and the slighter goblin went down the way the first had — one hard drop, a scrape of bare heels in the ash, then nothing. The cudgel rolled free and clinked to a stop against the firepit stones.

Then it was quiet.

Only his own breathing, fast and thick in the closed dark, and the slow drip of blood finding its way along the shelf's base. Two goblins lay still in the churned ash. The moss-light hummed along the walls. The tunnel at his back stayed silent, the knocking gone for good, and the deeper reek of smoke and old meat still hung in the air ahead of him, going nowhere.

Something settled into him as the fight drained out — a steadiness in the arms, a sureness of where the blade's weight lived. It had not been there an hour ago.

The two cudgels were plain iron-banded things, and the lookouts had carried little else worth taking; a few coins, scattered from a belt pouch split in the fighting, were already in his pouch with them.

He stood in the little chamber, sword wet, blood streaking his armor without a mark of his own to account for it. Ahead, the tunnel ran on toward the reek, and somewhere deeper the warren waited with whatever had heard two warning screams and chosen not to come.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":69} · entity.status {"id":"mon.mossback_warrens_c1_l1_e1_1","status":"dead"} · xp.changed {"id":"pc","xp":195,"amount":195,"reason":"Combat XP (Goblin Lookout B 130, Goblin Lookout A 65)"} · level.up {"id":"pc","level":2,"xp_after":95,"need":100,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t12","key":"fight:enc.t12:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t12","key":"fight:enc.t12:warrior.heavy_slash"} · encounter.ended {"id":"enc.t12","summary":{"defeated":["mon.mossback_warrens_c1_l1_e1_2","mon.mossback_warrens_c1_l1_e1_1"],"escaped":[],"xp_awarded":195,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":… · object.created {"object":{"id":"obj.loot.enc_t12.mon_mossback_warrens_c1_l1_e1_2.1","name":"F-Rank Goblin Lookout Cudgel","kind":"item","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"tu… · object.created {"object":{"id":"obj.loot.enc_t12.mon_mossback_warrens_c1_l1_e1_1.2","name":"F-Rank Goblin Lookout Cudgel","kind":"item","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_que…
**World events:** fact.asserted {"fact":{"id":"f.mon.mossback_warrens_c1_l1_e1_1.status.t16","s":"mon.mossback_warrens_c1_l1_e1_1","p":"status","o":"dead","since":{"turn":16,"minute":635},"until":null,"visibility":"public","importance":0.9,"hard":true,… · knowledge.gained {"who":"pc","about":"f.mon.mossback_warrens_c1_l1_e1_1.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":635} · memory.recorded {"memory":{"id":"m.enc.t12","turn":16,"minute":635,"text":"Fight at Mossback Warrens › part 1 of level 1: {pc} (Basic Attack, Heavy Slash) vs the two lookouts on a rock shelf: the slight — killed; the two lookouts on a r… · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"looted":"enc.t12"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"looted":"enc.t12"}} · thread.set {"thread":{"id":"thread.t11.1","text":"The knock from deeper in the tunnel has stopped; the tunnel behind him stays silent, whatever knocked giving nothing back.","kind":"threat","status":"resolved","since":{"turn":11,"m… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1316,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 51 xp 0 lvl 1 → gold 34 hp 51 xp 95 lvl 2; present ["two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_1 dead]","two lookouts on a rock shelf: the slight*[mon.mossback_warrens_c1_l1_e1_2 dead]"]
**Player's next observation:** —

