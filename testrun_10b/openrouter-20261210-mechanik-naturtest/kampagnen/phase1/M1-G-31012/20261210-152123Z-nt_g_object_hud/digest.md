# Digest 20261210-152123Z-nt_g_object_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my Base Class.
*intent:* Choose Mage class in the creation menu

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane Ward [Defensive] | Cost 10 MP | Effect: create a Barrier with Barrier HP equal to: 6 + (WIL × 1.50). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
- Flame Lance [Offensive] | Cost 16 MP | Range LONG | Raw = 16 + INT × 2.375 + MATK
- Arcane Wave [Offensive] | Cost 14 MP | Range MEDIUM AREA chosen band | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 8 + INT × 1.25 + MATK | Effect: Choose a visible target within range. Resolve damage separately against opponents and explicitly attacked NPC targets in that target's Range Band after declared movement; bystanders are spared; no cluster or direction restriction. Other bands are not hit.
- Blink [Utility] | Cost 8 MP | Effect: instantly reposition by up to 1 Range Band to a plausible visible unoccupied position. No attack is included.
- Focused Ward [Defensive] | Cost 14 MP | Effect: create a Barrier with Barrier HP equal to: 10 + (WIL × 2.00). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
Starter Gear, equipped when Step 2 is complete: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Arcane Bolt and Arcane Ward as my two starter skills.
*intent:* Finish character creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 7 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Glassmere and head to the Guild hall to look for a novice item-retrieval contract.
*intent:* Travel to town and check the Guild board

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I walk into Glassmere"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"head to the Guild hall"},{"seq":3,"type":"board.read","rank":"novice","quote":"to look for a novice item-retrieval contract"}],[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I walk into Glassmere"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"head to the Guild hall"},{"seq":3,"type":"board.read","rank":"Novice","quote":"to look for a novice item-retrieval contract"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. READS the Novice board, when he reaches the Guild hall — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discus…
**Conditionals:** [{"seq":3,"kind":"board","condition":"arrive_guild_hall","hall":"loc.glassmere.guild_hall","branch":"loc.glassmere","rank":"Novice","listings":["quest.clear_the_saltfen_of_marsh_harriers","quest.three_goblins_rob_the_millrace_at_brackwater","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_wolf_at_sheep_pens_and_gorse_rise_off_the_north_road_near_glassmere","quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford"]}]

**Narrator:** The road into Glassmere ran down off the ridge between drystone walls, and by the time Alaric reached the gate the morning traffic had thickened: carts of wool bales, a tinker with a broken-wheeled barrow, two students in college grey arguing over a slate. Through a glazier's window near the gate he caught the flash of a grinding wheel and a spray of water off cut crystal. Above the rooftops the observatory dome sat pale against the morning, and beyond it, flat and silver-grey, the mere itself.

The Guild hall stood on a corner two streets in from the water, granite-quoined, its door propped open to the smell of ink, oiled leather and somebody's dropped breakfast. Inside, a clerk behind the counter was disputing a figure with a one-armed veteran; a trio of crossbowmen in mismatched leathers lounged by the hearth arguing about dice. Nobody looked up at a new face, or if they did, they looked away again just as fast. He was nobody yet.

The Novice board hung on the wall to the left of the counter, papers pinned in neat rows, some curled from older notices beneath. Alaric read down them.

Most of the postings were killing work, and the rewards told the story: marsh harriers stooping on lambs at the Saltfen, goblins raiding sacks at a mill half a day south, a wolf that had been working its way through a goatherd's pens off the North Road — all of them posted at levels well above his. One was a grotto clearing job, forty-five gold, taken out by the academy itself, with a warning about stronger foes printed bluntly at the bottom.

The last notice suited what he had come looking for. An orchardist named Brenna Dole had left her cider-press ledger — a fat bark-covered book bound in waxed cord — on a boulder at the Willow-Mark Ford before the rains came up. Ninety gold for bringing it back. The clerk's argument rattled on behind him; the dice men got louder over a disputed throw.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.clear_the_saltfen_of_marsh_harriers","title":"Clear the Saltfen of Marsh Harriers","kind":"guild_contract","client":"Glassmere wool-growers' commons association","giver":null,"rank":"Novice","level"… · quest.created {"quest":{"id":"quest.three_goblins_rob_the_millrace_at_brackwater","title":"Three Goblins Rob the Millrace at Brackwater","kind":"guild_contract","client":"Miller Ordwin of Brackwater mill","giver":null,"rank":"Novice",… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"Warden-Clerk Ferel of the Glassmere academy of magic","giver":null,"rank":"Novice","le… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_sheep_pens_and_gorse_rise_off_the_north_road_near_glassmere","title":"Cull one wolf at sheep pens and gorse rise off the North Road near Glassmere","kind":"guild_contract","client":… · quest.created {"quest":{"id":"quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","title":"Bring Back the Cider-Press Ledger from the Willow-Mark Ford","kind":"guild_contract","client":"Orchardist Brenna Dole, Glassmere… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.clear_the_saltfen_of_marsh_harriers","quest.three_goblins_rob_the_millrace_at_brackwater","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_wolf_at_shee…
**World events:** place+ loc.glassmere.umland.the_saltfen_reed_flats_east_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_saltfen_reed_flats_east_of_glassmere","set":{"populations":[{"anchor":"raptor","species":"marsh harrier","levels":[4,7]}]}} · place+ loc.glassmere.umland.brackwater_mill_and_the_millrace_bank_a_half_day_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.brackwater_mill_and_the_millrace_bank_a_half_day_south_of_glassmere","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.glassmere.umland.sheep_pens_and_gorse_rise_off_the_north_road_near_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.sheep_pens_and_gorse_rise_off_the_north_road_near_glassmere","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.glassmere.umland.willow_mark_ford (site, parent loc.glassmere.umland) · moved → loc.glassmere · time +15 (travel) · moved → loc.glassmere.guild_hall · place.updated {"id":"loc.glassmere.umland.the_saltfen_reed_flats_east_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Saltfen of Marsh Harriers","turn":3,"minute":555… · place.updated {"id":"loc.glassmere.umland.brackwater_mill_and_the_millrace_bank_a_half_day_south_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"writte…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I accept the "Bring Back the Cider-Press Ledger from the Willow-Mark Ford" contract at the board and confirm it with the clerk.
*intent:* Take the item-retrieval contract and get it registered ACTIVE

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","quote":"I accept the \"Bring Back the Cider-Press Ledger from the Willow-Mark Ford\" contract at the board and confirm it with the clerk."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "Bring Back the Cider-Press Ledger from the Willow-Mark Ford": he is not a Guild member.

**Narrator:** The clerk, a wiry woman with ink to her second knuckle, let the veteran win his argument first, then turned to Alaric with the flat look of someone who sums up strangers in half a second.

"Which one?"

He told her — the ledger, the Willow-Mark Ford.

She glanced at the notice, then back at him, and held out her hand, palm up. "Guild seal, then."

When none came, her palm dropped to the counter and she tapped it once with a fingernail. "Not registered. Can't take the paper, can't take the work. It's not me being difficult — the reward's deposited against a member's name, and there's no name to put yours under." She tugged a fresh sheet toward herself and began, pointedly, writing something that was not for him.

Behind him one of the dice men snorted into his cup.

The clerk paused mid-word, as if a thought had just caught up with her pen. "You can register. It's twenty gold, once, at any branch — you get the seal, the rolls, the right to take anything at your rank and below. Ledger like that one's novice work, well within it." She fished a blank registration form from a drawer and laid it on the counter between them, squared it with two fingers, and left it there.

"Else the board stays read-only. No offence meant." She was already half-turned to the next corner of her ledger. "I've a queue behind you this morning."

The form sat where she'd left it, blank lines waiting for a name. The hall murmured on around it — the veteran counting out coins, the hearth-herd arguing their dice again, the door letting in a draft of street noise and river smell.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t8.blank_registration_form","name":"blank registration form","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.guild_hall"},"marks":[],"for_quests":[],"s…
**World events:** REJECTED fact:guild_canon  · entity+ npc.clerk_glassmere guild clerk wiry woman with ink to her second knuc… · scene.entered {"id":"npc.clerk_glassmere","band":null} · entity.updated {"id":"npc.clerk_glassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere.occupation.51aabce2.t4","s":"npc.clerk_glassmere","p":"occupation","o":"Guild clerk","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":570} · memory.recorded {"memory":{"id":"m.t4.seen.npc.clerk_glassmere","turn":4,"minute":570,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.clerk_glassmere","pc"],"witnesses":["npc.clerk_glassmere"],"seen":["npc.cler… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I accept the \"Bring Back the Cider-Press Ledger from the Willow-Mark Ford\" contract at the board and confirm it wit… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3989,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I pay the twenty-gold registration fee, fill in the form with my name, and ask the clerk to register me with the Guild.
*intent:* Register as a Guild member so the ledger contract can be accepted

**Plan:** [[{"seq":1,"type":"take","object":"obj.t8.blank_registration_form","qty":1,"quote":"fill in the form"},{"seq":2,"type":"other","what":"filling in the registration form with his name","quote":"fill in the form with my name"},{"seq":3,"type":"pay","to":"npc.clerk_glassmere","amount_gold":20,"for":"Guild registration fee","money":{"quote":"twenty-gold"},"recipient_quote":"the clerk","quote":"I pay the twenty-gold registration fee"},{"seq":4,"type":"guild.register","quote":"ask the clerk to register me with the Guild"}]]
**Engine lines to narrator:** 1. TAKES — blank registration form along. / 2. DOES — "fill in the form with my name": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 3. NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed. / 4. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The clerk took the form back across the counter, read the name at the top, and gave him a second look — the longer kind this time, weighing the staff slung at his shoulder against the softness of someone who had clearly not walked many contracts yet.

"Alaric. Right." She turned the form around and set it on the counter between them, square again, and laid the fee beside it the way she might lay out a bill. "Twenty gold. Once, and it's yours for life — the seal, the rolls at every branch, the right to take work at your Guild rank and below. You'd start Novice, same as everyone does." She tapped the board notice still pinned behind her. "Ledger job like that one's a walk out to the ford and a walk back, if the rain's not drowned it. Well within Novice."

Somewhere behind him the veteran chuckled at something and let it die.

She held the form down with one fingertip, ink-stained, and waited. "Twenty gold and a signature, and the board's yours. Or I take the form back and you keep your coin. Your choice — I've still that queue."

The hall went on around the counter: the dice men arguing a throw, the door swinging with street noise, the smell of ink and wet wool off the last person through. The form waited under her finger, and the twenty gold waited with it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t8.blank_registration_form","to":{"entity":"pc"}} · offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":5,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** REJECTED learn:world_rule  · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pay the twenty-gold registration fee, fill in the form with my name, and ask the clerk to register me with the Gui… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3529,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I pay the twenty-gold fee and sign the form.
*intent:* Complete the Guild registration

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I pay the twenty-gold fee"},"quote":"I pay the twenty-gold fee and sign the form."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins counted out in a neat stack — twenty gold, a heavier weight leaving his pouch than he'd expected it to feel — and the clerk swept them into a drawer before the ink on his signature had dried. She read the name once more, lips moving slightly, and stamped the form with the Guild's black seal.

"Right. Welcome to the rolls." She lifted the hatch in the counter and nodded him along the wall to a waist-high block of pale crystal set on a stone pedestal, its surface worn glossy by ten thousand hands. "Hand on the stone. It reads your Power Rank — that's your measured strength, nothing to do with our ranks, don't confuse the two."

The crystal stayed clear a moment under his palm, then a slow pulse of light moved through it, faintly blue, and settled. The clerk read it without ceremony.

"F. Common as breakfast at your stage — everyone starts somewhere." She produced a Guild plate from a drawer: a palm-sized disc of grey metal, lightly enchanted — the runes along its rim stirred when he took it — stamped GLASSMERE and a fresh number. "Carry that. Any branch, any desk, it says who you are and where you stand. Novice rank, as of this minute. Lose it, it costs you to replace."

The crystal's afterglow faded, and the queue behind him had grown by two: the one-armed veteran, waiting with patient good humour, and a young woman in college grey with a satchel of what looked like beetle carcasses bundled in cloth.

The clerk squared the stamped registration in her ledger, then looked back up. "Now. The ledger at the Willow-Mark Ford, that's what you were reading when we got interrupted. Ninety gold, Brenna Dole's book, bring it back to this desk." She glanced at the door and the bright morning beyond it. "Half a day's walk west, the ford's marked on the notice board maps. Weather's been wet up that way — the rains came early. You wanting the paper or not? I've those two waiting."

Her pen hovered over the board, ready to pull the notice or leave it pinned.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":6}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t6","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.guild_rank.d0460f90.t6","stance":"knows","source":"witnessed","turn":6,"minute":570} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":6,"minute":570} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pay the twenty-gold fee and sign the form.\"","who":["pc"],"about":["npc.clerk_glassmere"],"witnesses":["pc"],"see… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2634,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Engine confirmed registration (−20 gold, 30 left). Clerk named reward 90 gold; must still confirm the contract itself is ACTIVE before travelling.

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** Now that I'm a registered Novice, I accept the "Bring Back the Cider-Press Ledger from the Willow-Mark Ford" contract and ask the clerk to make it active for me.
*intent:* Take the ledger retrieval contract now that registration is complete

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","quote":"I accept the \"Bring Back the Cider-Press Ledger from the Willow-Mark Ford\" contract and ask the clerk to make it active for me."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Bring Back the Cider-Press Ledger from the Willow-Mark Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The cider ledger is recovered from the willow-mark ford and handed in at the Guild hall to Brenna Dole's account.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH willow-mark ford; RECOVER cider-press account ledger (search: willow-mark ford)). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (90 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "That's the spirit. First one always feels bigger than it is." The clerk pulled the notice from the board, wrote his name and fresh registry number against it in her ledger, and passed him the contract slip — a narrow strip of stiff paper, the Guild's sword-and-staff seal stamped dark green at the head, the job's name inked beneath it. The paper gave a faint warmth against his fingers, the light enchantment in it waking as he took hold.

"The slip comes back to this desk when you've got the ledger. The seal on it turns READY once the work's done — don't ask me how, the paper knows, and I've stopped asking." She squinted past him at the queue. "Brenna Dole keeps her accounts at the ford ferry-house, or did. Rains came early up the west way, so mind the banks. Anything at the ford that isn't a ledger, you leave be."

She filed the board notice away and called, "Next," before the words had quite settled, already reaching past him for the college student's bundled beetles.

Alaric's plate sat cool against his palm, GLASSMERE and a number stamped in its rim, one smooth notch cut above the stamp. The hall carried on without him — the veteran hefting his coin, the dice men shouting over a throw, the door swinging open on morning traffic and the wet-stone smell of the street.

Through it, west, the ford waited half a day's walk out, somewhere marked on the notice board maps by the far wall.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","name":"Guild contract slip: Bring Back the Cider-Press Ledger from the Willow-Mark Ford","kind":"document","stack":false,"qty":1,"un…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","s":"pc","p":"accepted_contract","o":"Bring Back the Cider-Press Ledger from the Willow-Mark Ford","since":{"turn":7,"minute… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","stance":"knows","source":"witnessed","turn":7,"minute":570} · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":570,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"Now that I'm a registered Novice, I accept the \"Bring Back the Cider-Press Ledger from the Willow-Mark Ford\" contr… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3441,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I check the notice board maps for the route to Willow-Mark Ford, then set out west along the west road toward it.
*intent:* Travel to the ford for the ledger contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.willow_mark_ford","quote":"I check the notice board maps for the route to Willow-Mark Ford, then set out west along the west road toward it."}]]
**Engine lines to narrator:** 1. GOES — to willow-mark ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The maps by the board were charcoal rubies on heavy paper, half a dozen of them pinned over older ones. The west road ran out of Glassmere between hedged fields, thinned to a track past the last orchards, and dipped down toward the river at a place marked in careful block letters: WILLOW-MARK FORD. A ferry-house sat drawn beside the crossing, no more than a square and a roof. Half a day, the clerk had said. The morning was bright enough in the city, at least.

The rain found him an hour out — not the early downpour the clerk had warned of, just a steady grey drizzle that beaded on his robes and turned the track's edges soft. Fields gave way to wet pasture. A cart with a load of turnips passed him going the other way, the driver hooded and uninterested, and once, far off, something brown moved along a hedgerow and was gone. Cattle watched him from under a dripping oak. The staff rode his shoulder and the contract slip sat dry inside his shirt, faintly warm against his chest.

By early afternoon the ground had begun to speak of the river before the river showed itself: the track gone to mud the colour of milk-tea, grass at the verges flattened in the direction of the flow, old fence posts standing to their waists in standing water. Then the trees — willows first, properly named, their long whips trailing in water that should have been bank.

The ford was a wide, brown, fast-moving sprawl, running a hand-span from the top of its stone causeway. And the ferry-house stood just above it on a low rise: a solid timber building, slate roof intact, but the yard around it drowned in shin-deep water. The door stood open, swinging a little. A punt was moored to the porch rail, half-full of rain. Somewhere across the water a bird cried twice and quit.

No smoke from the chimney. No footprints but his own on the flooded step.

The ledger, if it was here, was somewhere inside that open door — or somewhere else entirely.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_glassmere","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.willow_mark_ford · place.updated {"id":"loc.glassmere.umland.willow_mark_ford","set":{"known":"visited","visited":{"turn":8,"minute":570}}} · time +60 (travel) · place+ loc.glassmere.umland.willow_mark_ferry_house (site, parent loc.glassmere.umland) · overreach.noted {"kind":"travel","what":"the reply took Alaric to Willow-Mark ferry-house without a step of his"} · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":630,"text":"willow-mark ford: {pc}: \"I check the notice board maps for the route to Willow-Mark Ford, then set out west along the west road toward it.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10168,"repaired":false,"deltas":3,"rejected":0,"snaps":[{"seq":1,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to Willow…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to Willow-Mark ferry-house without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list.","Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.umland.willow_mark_ford","atName":"willow-mark ford","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.willow_mark_ford (willow-mark ford < Glassmere countryside); d0 09:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Quest panel: REACH done, recovery at the ford still open; partial settlement of 45 gold available if recovery fails.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I step through the open door of the ferry-house and search inside thoroughly for Brenna Dole's cider-press ledger.
*intent:* Search the ferry-house for the ledger

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the ferry-house"},"relation":"enter","quote":"I step through the open door of the ferry-house"},{"seq":2,"type":"activity","kind":"search","what":"inside thoroughly for Brenna Dole's cider-press ledger","minutes":null,"until":null,"quote":"search inside thoroughly for Brenna Dole's cider-press ledger"}]]
**Engine lines to narrator:** 1. GOES — to the ferry-house, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES inside thoroughly for Brenna Dole's cider-press ledger for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 78) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The door swung on a low room, dark after the bright grey of the yard, and the smell hit first: cold ash, wet wool, apple cider gone sharp with time. Alaric stood a moment on the threshold letting it settle, then went in.

The main room was a ferry-house's life laid open — a long plank table, a smaller one by the hearth with two stools pushed back from it as if mid-meal, a bar counter with a shelf behind it holding mugs stacked two and three deep. A crock of candles. A nail with a woman's cloak still hanging on it, heavy with damp. The hearth held a bed of last week's ash, cold through.

He worked it methodically. Behind the bar: a strongbox, closed, its iron cold and empty of interest when he lifted the lid — a few papers, nothing bound in cord. The shelves, front and back, running his fingers along every spine and stack: mugs, a clay jug, a nest of account slips for oats and ferry-crossings, none of them the orchard book. The table's single drawer, the stool seats, the crock of knitting beside the hearth. The cloak on the nail he turned out gently — a hand-towel in the pocket, no ledger.

The back room was a kitchen and a small bedroom past it: a bed made, a chest of good rough clothing, a mirror on the wall gone spotty with damp. Under the bed, behind the chest, inside the cold bread-oven, along every shelf he could reach or shift. Water stood a finger deep across the kitchen floorboards, cold as the grave, and it hid nothing but grit.

He came back through the main room a second time, slower, crouching to check the dark gap under the bar, the chimney's throat, the space behind the rain barrel in the corner. A season of the Dole orchard's sales, a fat bark-covered ledger bound in waxed cord — there was nothing in the ferry-house it was hiding in, and nothing was hiding it here. The room simply did not have it.

Through the open door behind him, the flooded yard and the drowned punt; beyond the rise, the brown sprawl of the ford over its causeway, and the willows on the far bank keeping their own counsel.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"inside thoroughly for Brenna Dole's cider-press ledger","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":78,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umla…
**World events:** moved → loc.glassmere.umland.willow_mark_ferry_house · time +15 (travel) · time +25 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":670,"text":"Willow-Mark ferry-house: {pc}: \"I step through the open door of the ferry-house and search inside thoroughly for Brenna Dole's cider-press ledger.\"","who":["p… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2941,"repaired":false,"deltas":2,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.glassmere.umland.willow_mark_ferry_house","atName":"Willow-Mark ferry-house","focus":null,"missed":[]}
**State:** loc.glassmere.umland.willow_mark_ford (willow-mark ford < Glassmere countryside) → loc.glassmere.umland.willow_mark_ferry_house (Willow-Mark ferry-house < Glassmere countryside); d0 10:30 → d0 11:10; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Interior search failed (PER check); quest panel confirms recovery is still the open part, partial settlement of 45 gold available.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I go back outside and search the drowned yard, the punt, and the flooded porch thoroughly for the cider-press ledger.
*intent:* Search the ferry-house exterior for the ledger

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the drowned yard"},"relation":"exit","quote":"I go back outside"},{"seq":2,"type":"activity","kind":"search","what":"the drowned yard, the punt and the flooded porch for the cider-press ledger","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"search the drowned yard, the punt, and the flooded porch thoroughly for the cider-press ledger"}]]
**Engine lines to narrator:** 1. GOES — to the drowned yard, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the drowned yard, the punt and the flooded porch for the cider-press ledger for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 13) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The yard gave up its secrets slowly, the water doing half the work of hiding everything. Alaric waded it shin-deep, staff in hand to feel the ground ahead: a woodshed with its door ajar and nothing inside but split logs afloat; the slumped remains of a cider press under a tarp gone green, its screw furred with moss; a chicken run, empty, the wire bowed with flood debris snagged in it like brown hair.

The punt told him nothing but rainwater and a dead frog. Under the porch, though, where the flood had pooled darkest and the boards sagged on their footings, something was not nothing.

He went down on his knees on the wet step and reached into the cold gap between the porch's edge beams. Mud, a broken jug handle, a boot sole gone to rot — and wedged flat up under the flooring where only a hand could go, wrapped in oilcloth and tied with waxed cord, a shape the size of a psalter and twice as fat.

He drew it out and peeled the cloth back. Bark-covered boards, water-stained at one corner but sound, and on the front cover, burned into the grain in a careful farmwife's hand: DOLE — PRESS ACCOUNTS. Seasons of orchard sales, apple in, cider out, coin owed and coin paid. He thumbed a page: the ink had run a little at the edges but held.

It had not been lost in the flood. It had been put there — wrapped against the wet, wedged where a searcher standing would never think to grovel — by someone who meant to come back for it, or meant that nobody else should.

Across the yard, the ford ran brown and quick over its causeway, and the willows on the far bank stood dripping in the drizzle, keeping the rest of their story on the other side of the water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the drowned yard, the punt and the flooded porch for the cider-press ledger","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":13,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":… · object.created {"object":{"id":"obj.t20.dole_press_accounts_ledger","name":"Dole press accounts ledger","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":["quest.bring_bac…
**World events:** place+ loc.glassmere.umland.the_drowned_yard (site, parent loc.glassmere.umland) · moved → loc.glassmere.umland.the_drowned_yard · time +15 (travel) · time +45 (activity) · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":730,"text":"the drowned yard: {pc}: \"I go back outside and search the drowned yard, the punt, and the flooded porch thoroughly for the cider-press ledger.\"","who":["pc"… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3575,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["\"Bring Back the Cider-Press Ledger from the Willow-Mark Ford\" is NOT READY for turn-in yet: cider-press account ledger has not been found. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.glassmere.umland.the_drowned_yard","atName":"the drowned yard","focus":null,"missed":[]}
**State:** loc.glassmere.umland.willow_mark_ferry_house (Willow-Mark ferry-house < Glassmere countryside) → loc.glassmere.umland.the_drowned_yard (the drowned yard < Glassmere countryside); d0 11:10 → d0 12:10; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Engine confirmed ITEM: Dole press accounts ledger from under the porch; quest panel text not yet updated but the item result is newer.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** With the ledger recovered and wrapped back in its oilcloth, I set out on the east road back to Glassmere, and once there I go to the Guild hall to hand in the Dole cider-press ledger for the contract.
*intent:* Return to the Guild hall and turn in the recovered ledger

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I set out on the east road back to Glassmere"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","needs":1,"quote":"once there I go to the Guild hall"},{"seq":3,"type":"quest.turn_in","quest":"quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","partial":null,"needs":2,"quote":"to hand in the Dole cider-press ledger for the contract"}]]
**Engine lines to narrator:** 1. GOES — toward Glassmere: on the way something stops him (THE ROAD below); Glassmere is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric. / 2. NOT DONE — "once there I go to the Guild hall": what stopped him on the road in step 1 came first (THE ROAD); he decides again. Nothing of it was booked; do not tell it as done. / 3. NOT DONE — "to hand in the Dole cider-press ledger for the contract": what stopped him on the road in step 1 came first (THE ROAD); he decides again. Nothing of it was booked; do not tell it as done.

**Narrator:** The oilcloth went back around the ledger, the waxed cord knotted as it had been found, and it rode inside his shirt next to the contract slip, dry and solid against his chest. The drizzle had thinned to mist by the time Alaric came back up the rise from the flooded yard and took the east track, the willows and the drowned ferry-house dropping behind him through the trees.

Half an hour of wading through wet pasture, the light going flat and grey-green through the mist. The track here ran along a shallow dip between fields, and the flood had found it the way water finds everything low. He rounded a bend and stopped.

The dip had become a pond. A whole stretch of the track — thirty paces, maybe more — stood under brown water that reached well past his knees at the near edge and darkened beyond that to somewhere unfathomable in the middle, where a fence post stood to its shoulders and a hazel bush had gone under entirely. The water moved: a slow, patient creep eastward, spilling over the verges, carrying a floating hurdle and a scatter of dead grass. Whether the bottom of the dip was still track or had gone to soup, there was no telling. On the far side the ground rose clean and pale toward the hedged fields that meant Glassmere, close enough now that a tower's slate roof showed faint through the mist.

A wide detour around the flooded field would cost an hour or more across unknown ground; the water itself was a gamble with his boots, his robes and whatever lay under it. A boy's voice, thin with distance, called something from a farmstead off to the south — the first sign of other people since the turnip cart — and a dog answered it.

The ledger pressed warm against his chest. The water crept east, patient, and did not care.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.umland · moved → undefined · time +30 (travel) · place+ loc.glassmere.umland.farmstead_south_of_the_east_track (site, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.farmstead_south_of_the_east_track","set":{},"report":{"by":null,"how":"told","where":"off to the south of the flooded track","turn":11,"minute":760}} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":760,"text":"On the way to Glassmere: {pc}: \"With the ledger recovered and wrapped back in its oilcloth, I set out on the east road back to Glassmere, and once there I go… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":true,"kind":"obstacle","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":1,"fight":false,"re… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3010,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.umland","atName":"Glassmere countryside","focus":null,"missed":[{"to":"loc.glassmere","name":"Glassmere","cls":"halt","told":false,"partial":"loc.glassmere.umland"},{"to":"loc.glassmere.guild_hall","name":"Adventurers' Guild hall, Glassmere","cls":"unconfirmed","told":false,"partial":"loc.glassmere.umland"}]}
**State:** loc.glassmere.umland.the_drowned_yard (the drowned yard < Glassmere countryside) → loc.glassmere.umland (Glassmere countryside < Caelreth); d0 12:10 → d0 12:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Engine refused the combined return-and-turn-in as 'road halted' while travel is interrupted mid-route, so the hand-in must wait until arrival in Glassmere.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I turn toward the farmstead to the south and call out to the boy, asking if there's a way around the flooded dip or whether the water is safe to wade across.
*intent:* Ask the nearby boy about the flood on the track

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Alaric turned off the track and cut south across the wet grass, boots dark to the ankle, and stopped where the hedge broke to give a gap into the near field. The farmstead sat a quarter mile off, low and stone-built under a thatch gone mossy, cattle standing unhappily in the flooded corner of a further pasture. He called out — pitched his voice over the drizzle, asking about the dip on the track: whether there was a way around it, or whether the water was safe to wade.

A pause, then movement by the barn. A boy — twelve at the outside, sleeves rolled over skinny forearms, a dog of no pedigree at his heel — came out and squinted south down the field, shading his eyes. He came to the gate at a trot.

"There's a way round," he said, breathing quick. "You've got to go back west a bit, then take the Ivel track north — it's the lane with the stone cross at the turn. It's longer, see, but it goes by the high side of the dip. Folk from Glassmere come that way when the water's up."

He glanced past Alaric at the brown sheet of the flooded field.

"You're not thinking of wading that? Tom Wade's grandfather swears the old road's still under there — cartholes and all — but our dad says the middle's been scoured to gravel and sludge both, depending where the flood took it. Some years it's boot-deep, this year—" he shrugged. "Cattle were standing in it Tuesday up to their bellies. It's dropped since, but I'd not trust it."

The dog sniffed at the hem of Alaric's robe and lost interest.

"You want the Ivel track," the boy repeated. "Half an hour out of your way, maybe. You'll come into Glassmere by the sheep gate instead of the west bar — same thing, really."

Behind him, smoke stood up thin from the farmhouse chimney, and a woman's voice called something indistinct from within.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.boyfarm_south farm boy about twelve, skinny forearms, with a mo … · scene.entered {"id":"npc.boyfarm_south","band":null} · fact.asserted {"fact":{"id":"f.npc_boyfarm_south.occupation.ab9f79b5.t12","s":"npc.boyfarm_south","p":"occupation","o":"farm boy","since":{"turn":12,"minute":760},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · place+ loc.glassmere.umland.the_ivel_track (site, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_ivel_track","set":{},"report":{"by":"npc.boyfarm_south","how":"told","where":"back west a bit, the lane with the stone cross at the turn, passing the high side of the dip and into Glassmer… · fact.asserted {"fact":{"id":"f.t12.m24.d3_2.1","s":"npc.boyfarm_south","p":"warns","o":"the flooded dip at feat.2 is unsafe to wade — scoured gravel and sludge in the middle, cattle belly-deep on Tuesday","since":{"turn":12,"minute":7… · memory.recorded {"memory":{"id":"m.t12.m24.d4_3.1","turn":12,"minute":760,"text":"A farm boy at the hedge gap told {pc} the Ivel track by the stone cross is the safe way round the flooded dip, and warned against wading it.","who":["npc.… · knowledge.gained {"who":"npc.boyfarm_south","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":12,"minute":760} · memory.recorded {"memory":{"id":"m.t12.seen.npc.boyfarm_south","turn":12,"minute":760,"text":"first saw {pc} at On the way to Glassmere","who":["npc.boyfarm_south","pc"],"witnesses":["npc.boyfarm_…
**Turn end:** {"at":"loc.glassmere.umland","atName":"Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland (Glassmere countryside < Caelreth) → loc.glassmere.umland (Glassmere countryside < Caelreth); d0 12:40 → d0 12:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["farm boy[npc.boyfarm_south]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I thank the boy and take the Ivel track — back west to the stone cross at the turn, then north along the high side of the dip until I reach Glassmere by the sheep gate.
*intent:* Take the boy's detour to Glassmere

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"I thank the boy and take the Ivel track — back west to the stone cross at the turn, then north along the high side of the dip until I reach Glassmere by the sheep gate."}]]
**Engine lines to narrator:** 1. CONTINUES — toward Glassmere, his own goal "reach Glassmere" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "I set out on the east road back to Glassmere": that is still his way.

**Narrator:** The boy waved him off toward the west and went back to whatever the voice from the house wanted, dog trotting after.

The stone cross showed itself where the boy had said, a squat weathered finger at a gate turn, lichen on its northern face. The Ivel track beyond it ran north along the ridge side of the dip — dry underfoot, mostly, the flood sprawled out below to the left through the trees, brown and patient, a floating hurdle drifting slowly along its length. Once, where the track bent close to the water's edge, Alaric passed a carter walking the other way with two panniers of wet-turnip smell and a nod; a wren worked the hedge; a kestrel held steady over the far fields into Glassmere's outskirts. The mist thinned to nothing and the midday light came out watery but real, and the slate roofs gathered themselves street by street below him.

He came in by the sheep gate on the south side, past a drover leaning on the rail and a pen of unhappy ewes, and the lanes of Glassmere took him in — dripping eaves, a knife-grinder's wheel singing somewhere off to the left, the smell of woodsmoke and wet stone and, briefly, fresh bread. The Guild hall stood where he had left it that morning, its front door open to the street, the plain leaf-and-hammer mark over the lintel.

Inside: the familiar smells of wax and boot leather and old paper. The front desk, the clerk behind it — the same man who had taken his registration that morning, thin at the temples, spectacles pushed up into grey hair, a pile of contract slips squared beside his elbow. He looked up, took in the wet boots and the shape wrapped in oilcloth inside the visitor's shirt, and set down his pen.

"The ledger," he said. Not quite a question. He held out one hand for the contract slip, the other flat on the counter, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.boyfarm_south","set":{"at":"loc.glassmere.umland"}} · moved → loc.glassmere · time +60 (travel) · REJECTED place:schema  · entity+ npc.clerk_glassmere_guild guild clerk thin at the temples, spectacles pushed… · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · entity.updated {"id":"npc.clerk_glassmere_guild","set":{"home":"loc.glassmere"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere_guil.occupation.56002b2a.t13","s":"npc.clerk_glassmere_guild","p":"occupation","o":"guild clerk","since":{"turn":13,"minute":820},"until":null,"visibility":"public","importance":0.5,"… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":820} · memory.recorded {"memory":{"id":"m.t13.seen.npc.clerk_glassmere_guild","turn":13,"minute":820,"text":"first saw {pc} at Glassmere","who":["npc.clerk_glassmere_guild","pc"],"witnesses":["npc.clerk_glassmere_guild"],"seen":["npc.clerk_gla… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":820,"text":"Glassmere: {pc}: \"I thank the boy and take the Ivel track — back west to the stone cross at the turn, then north along the high side of the dip until I reach… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"v…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland (Glassmere countryside < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 12:40 → d0 13:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I hand the clerk the contract slip and set the oilcloth-wrapped ledger on the counter. "Here's Dole's cider-press ledger, recovered from the ferry-house at Willow-Mark Ford. Ready to hand in."
*intent:* Turn in the ledger at the Guild hall

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","partial":null,"quote":"I hand the clerk the contract slip and set the oilcloth-wrapped ledger on the counter. \"Here's Dole's cider-press ledger, recovered from the ferry-house at Willow-Mark Ford. Ready to hand in.\""}]]
**Engine lines to narrator:** 1. CANNOT TURN IN — "Bring Back the Cider-Press Ledger from the Willow-Mark Ford": contracts are turned in at a Guild hall.

**Narrator:** The clerk took the slip first, squared it against the pile, and ran his thumb along the contract's stamp. Then he drew the oilcloth back on the counter.

The ledger underneath was swollen with damp, its boards warped, the string having cut a pale groove into the cover where it had been knotted for who knew how long. The clerk turned it over, found the spine, and opened it one-handed, pages hisking past under his thumb. He went slowly. Then he stopped, flipped back three, went forward again, and took his spectacles down out of his hair.

"Where did you say?" he asked, not looking up. "The ferry-house at Willow-Mark. Yes." He read a line to himself, lips moving, then another. He closed the book and laid one hand flat on it.

"This isn't Dole's cider-press ledger." He said it without any particular unkindness, the way a man says a scale is off. "The Dole press keeps its accounts in the Guild's standard farm form — I've handled three of them through this desk. Columns for fruit weight, pressing date, cask count, the bottler's mark. What you've brought me is a toll book. Run of the ferry. Passages, fees, dates." He turned it around so the open page faced Alaric: two neat columns of names and small sums, week by week, the ink gone brown. "Useful to someone, I don't doubt. But the contract names the cider-press accounts, and the desk can only close against what the client deposited for. If I paid out ninety gold on this, the shortfall would come out of somebody's wage — likely mine."

He straightened the oilcloth over the book and slid it back across the counter, along with the contract slip.

"The recovery half stands — you reached the ford, that's worth something if the full goal dies. But I can't close it as done, and I won't pretend otherwise." He sat back. "It's still active, if you want to keep at it. Dole's press is south of the ford somewhere, past the flooded ground. Or you take the partial and we're finished. Your choice."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t14.m28.d1.1","s":"npc.clerk_glassmere_guild","p":"identified_ledger_as","o":"a ferry toll book, not Dole's cider-press ledger","since":{"turn":14,"minute":820},"until":null,"visibility":"public","import… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":820,"text":"Glassmere: {pc}: \"I hand the clerk the contract slip and set the oilcloth-wrapped ledger on the counter. \"Here's Dole's cider-press ledger, recovered from t… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3753,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 13:40 → d0 13:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere]"]
**Player's next observation:** The clerk refused the turn-in as the wrong item (toll book, not the press ledger), but the engine refused the same action as 'not at a Guild hall' while I was at the desk — a contradiction to retest once the correct item is found.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "Then I'll keep at it. Can you tell me exactly where Dole's press stands south of the ford?"
*intent:* Get the precise location of Dole's press from the clerk

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk drew the toll book back toward himself, opened it to the last written page, and tapped a line with one finger.

"Well. This helps after all. Look here." The entry, a week before the ink went brown: *Dole, press-run, cart and two casks, south bank.* "He was a regular. And any ferryman knows where he lands." He straightened up and gave it plainly, the way a man gives directions he's given before. "South side of the ford, the press sits on the low rise where the orchard ground starts — Willow-Mark's the last farm before the flood meadow, and Dole's the next holding past it, half a mile on, maybe less if the paths are dry. You'll know it by the press house: stone walls, big slate roof, and the wheel-ruts of a cider cart worn into the lane like a riverbed. There's a windbreak of poplars on the north side — you'll see the tops from the ford when the leaves are on, and it's bare enough now."

He took the spectacles off and folded them.

"Mind the ground between, though. That's the same wet country as the dip you came round — the flood backs up off the ford and spreads through the low fields south of it. The ferry-landing path keeps to the ridge, so the folk here tell me, but I've paid out on contracts that went badly in that stretch." He squared the book and slip together on the counter, back within Alaric's reach. "Contract stays active against the ninety. If you come back with the right book, that's the full payment. If you come back with nothing more — or worse news — we settle at the forty-five for the crossing itself."

Outside, the wheel of the knife-grinder ground to a stop somewhere down the street, and a handcart started up instead, slow and squealing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.doles_press_farm_south_of_the_ford (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.doles_press_farm_south_of_the_ford","set":{},"report":{"by":"npc.clerk_glassmere_guild","how":"told","where":"south side of the ford, half a mile past Willow-Mark farm, known by the stone press house… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":820,"text":"Glassmere: {pc}: \"\"Then I'll keep at it. Can you tell me exactly where Dole's press stands south of the ford?\"\"","who":["pc"],"about":["npc.clerk_glassmer… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3831,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 13:40 → d0 13:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere]"]
**Player's next observation:** Clerk confirmed the recovered book is a toll book; the press sits half a mile past Willow-Mark farm on the south-bank ridge path.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I take the contract slip and toll book back, and set out south again from Glassmere — through the sheep gate, down to Willow-Mark Ford, then along the ferry-landing ridge path to the low rise where Dole's press house stands among the poplar windbreak.
*intent:* Travel to Dole's press south of the ford to search for the real ledger

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","qty":1,"quote":"I take the contract slip"},{"seq":2,"type":"take","object":"obj.t20.dole_press_accounts_ledger","qty":1,"quote":"and toll book back"},{"seq":3,"type":"go","to":"loc.glassmere.doles_press_farm_south_of_the_ford","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"set out south again from Glassmere — through the sheep gate, down to Willow-Mark Ford, then along the ferry-landing ridge path to the low rise where Dole's press house stands among the poplar windbreak"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Bring Back the Cider-Press Ledger from the Willow-Mark Ford already. / 2. NOTHING TO DO — he holds Dole press accounts ledger already. / 3. GOES — to Dole's press farm south of the ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road back through Glassmere ran with the dinner-hour crowd — porters with baskets, two students in college grey arguing over a slate — and out through the sheep gate the lanes thinned to mud and hedgerow again. The ford showed brown and swollen in its bed, but the stone shallows below the crossing took him at boot-top depth, cold seeping in at the seams, and the far bank was cattle-trampled mud and then ridge grass.

The ferry-landing path ran south along the high ground as the clerk had said, the flood spread wide below it through the withies, quiet now. A heron stood hip-deep in the middle distance and ignored him. Half a mile on, the poplar tops came up bare and black above a hedgeline, and the lane bent down toward them, its ruts worn deep and full of rainwater.

Dole's holding sat on the rise exactly as described: stone press house with a big slate roof, an older timber farmhouse beside it, orchard rows running down the slope, a cider cart drawn up under the eave with its shafts on the ground. Woodsmoke was rising from the farmhouse chimney.

But the orchard gate hung open, and between the gate and the press-house door the ground told its own story — wheel-ruts turning wrong, cut deep and scored sideways, a boot-print or two pressed into the churned mud of the doorway path. The press-house door stood a hand's width open on darkness. A woman's voice came from the farmhouse, sharp, calling someone's name, once, and then the yard was quiet again except for a dog chain rattling loose on a plank somewhere out back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_glassmere_guild","set":{"at":"loc.glassmere"}} · moved → loc.glassmere.doles_press_farm_south_of_the_ford · place.updated {"id":"loc.glassmere.doles_press_farm_south_of_the_ford","set":{"known":"visited","visited":{"turn":16,"minute":820}}} · time +15 (travel) · REJECTED place:schema  · fact.asserted {"fact":{"id":"f.t16.m32.d3.1","s":"loc.glassmere.doles_press_farm_south_of_the_ford","p":"disturbed","o":"orchard gate open, wheel-ruts cut and scored sideways, churned boot-prints at the press-house doorway","since":{"… · fact.asserted {"fact":{"id":"f.t16.m32.d4_2.1","s":"loc.glassmere.doles_press_farm_south_of_the_ford","p":"press_house_door","o":"standing a hand's width open on darkness","since":{"turn":16,"minute":835},"until":null,"visibility":"pu… · thread.set {"thread":{"id":"thread.t16.1","text":"A woman's voice called someone's name sharply from Dole's farmhouse, then the yard fell quiet; signs of a wrong-turned, scored cart and strangers' boot-prints at the press house","k… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":835,"text":"Dole's press farm south of the ford: {pc}: \"I take the contract slip and toll book back, and set out south again from Glassmere — through the sheep gate, dow… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject…
**Turn end:** {"at":"loc.glassmere.doles_press_farm_south_of_the_ford","atName":"Dole's press farm south of the ford","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere); d0 13:40 → d0 13:55; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** HUD confirms I'm at Dole's press farm. Strangers' boot-prints and a wrong-turned cart suggest someone got here before me.

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I approach the press-house door cautiously, check the churned mud for fresh prints, then peer inside for the ledger.
*intent:* Search the press house for the cider-press ledger

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the press-house door"},"quote":"I approach the press-house door cautiously"},{"seq":2,"type":"activity","kind":"search","what":"the press house for the ledger","minutes":null,"until":null,"quote":"then peer inside for the ledger"}]]
**Engine lines to narrator:** 1. MOVES — to the press-house door, within Dole's press farm south of the ford: he stays at Dole's press farm south of the ford; no other place is reached by this step. / 2. SEARCHES the press house for the ledger for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 87) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The churned mud at the doorway path held the story plainly enough: at least two men, heavy boots, one set older and half-filled with rain, the other crisp-edged — this morning's work or last night's. Deeper in, along the scored wheel-ruts, a horse had stood and turned. Nothing small or nimble. Nothing that walked quietly.

He put his shoulder to the door and pushed it the rest of the way open. Daylight went in a little way and stopped.

Inside was the press house: the great screw-press with its crossbeam, a floor of oak boards stained dark with a decade of cider, crushed-apple sweetness gone sour and stale in the cold. And disorder. Not the honest disorder of work — barrels hauled out from the wall and left at bad angles, a shelf dragged forward, the drawer of the trestle table pulled clean out and set upside down on the boards. Someone had gone through the place with patience and then stopped caring what it looked like.

He worked the room thoroughly. Under the press, behind the barrels, in the empty drawer and under its lining paper, along the shelf joints where a thin book might stand unnoticed. He came up with a dead rat's nest of dust, a rusted hinge-pin, and a child's wooden apple, split, under the far end of the shelf. Nothing written at all — no accounts, no letter, not so much as a chalk tally. Whatever papers the house held had been taken or carried off, and the ledger he was owed was not among them here.

The chain out back rattled again, and the old dog gave two flat barks at nothing.

Then the farmhouse door opened, boards scraping on stone, and the woman's voice again — closer now, steady but tight. "If you've come for more, there's nothing left to take. And if it's something else, stand where I can see you and say it to my face."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the press house for the ledger","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":87,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.doles_press_farm_south_of_th…
**World events:** fact.asserted {"fact":{"id":"f.t17.m34.d2.1","s":"doorway mud","p":"shows","o":"two heavy-booted men, one older set rain-filled, one crisp-edged, plus a horse standing and turning along the wheel-ruts","since":{"turn":17,"minute":835}… · fact.asserted {"fact":{"id":"f.t17.m34.d4_2.1","s":"press house","p":"ransacked","o":"barrels hauled out, shelf dragged forward, trestle drawer pulled out upside down","since":{"turn":17,"minute":835},"until":null,"visibility":"public… · fact.asserted {"fact":{"id":"f.t17.m34.d5_3.1","s":"press house papers","p":"missing","o":"no accounts, letters or chalk tallies remain; whatever papers the house held were taken or carried off","since":{"turn":17,"minute":835},"until… · fact.asserted {"fact":{"id":"f.t17.m34.d6_4.1","s":"press house","p":"holds","o":"a child's wooden apple, split, under the far end of the shelf","since":{"turn":17,"minute":835},"until":null,"visibility":"public","importance":0.5,"har… · entity+ npc.dole_woman Dole woman · scene.entered {"id":"npc.dole_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_dole_woman.occupation.88dd9066.t17","s":"npc.dole_woman","p":"occupation","o":"farmer","since":{"turn":17,"minute":835},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · fact.asserted {"fact":{"id":"f.t17.m34.d8_6.1","s":"npc.dole_woman","p":"says","o":"if you've come for more, there's nothing left to take; stand where I can see you and say it to my face","since":{"turn":17,"minute":835},"…
**Turn end:** {"at":"loc.glassmere.doles_press_farm_south_of_the_ford","atName":"Dole's press farm south of the ford","focus":null,"missed":[]}
**State:** loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere) → loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere); d0 13:55 → d0 14:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Dole woman[npc.dole_woman]"]
**Player's next observation:** Search failed (PER roll) and the ledger is definitively not in the press house; the farmhouse woman confronted me first, so talking her round is the only route to information.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** I step back into plain view in the yard, hands away from my sides. "I'm with the Glassmere Guild, here on contract for Dole's cider-press ledger — not for valuables. Someone got here before me, and the press house has been emptied of every paper. Can you tell me what they took, or where Dole kept his account book?"
*intent:* Question the woman about the missing ledger

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"plain view in the yard"},"quote":"I step back into plain view in the yard, hands away from my sides"}]]
**Engine lines to narrator:** 1. MOVES — to plain view in the yard, within Dole's press farm south of the ford: he stays at Dole's press farm south of the ford; no other place is reached by this step.

**Narrator:** She stayed in the doorway while he spoke, a thin woman in an apron with flour on one hip of it, a long carving knife held low against her skirt — not raised, just kept. Over her shoulder, half-hidden in the dark of the passage behind her, a boy of perhaps ten stood on a stool to see out past her, and she shifted to block him without looking back.

"Guild." She said the word the way she might have said plague or magistrate. "Then show me the slip."

She came two steps out into the yard to read it, close enough that her voice dropped when she had. She looked at his staff, his boots, the mud on them, then back at the slip. "Him and his ledgers," she said, half to herself. "Seven days he's been gone, and the Guild sends a boy with a stick."

She handed it back, and the knife-hand wiped itself on the apron.

"What they took, I can tell you that plain, since you're stood in it. They took the cart. That's his cider cart, there by the eave, and they left it — no, they took the mule and left the cart. Two casks of pressed cider off the last run, and every paper out of the press house and the big chest in the house besides. I'd been at my sister's over the ford when it happened. Came back to the chest stood open and the bed pulls out."

She glanced back at the doorway, at the boy.

"Dole's my man. Dole's been gone since the same day. Nobody's said where." Her jaw set. "The ledger you're after — the big one, the accounts — he kept it in the press house because that's where the money's counted. If it's not there now…" She looked past Alaric at the press-house door hanging open. "It was there at harvest. I saw it."

The boy's voice came small from the passage. "Mam. The dog's loose."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory:schema  · fact.asserted {"fact":{"id":"f.npc_dole_woman.armed.06fd99ba.t18","s":"npc.dole_woman","p":"armed","o":"carving knife","since":{"turn":18,"minute":845},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · entity+ npc.dole_boy boy dole's son, about ten stood on a stool in the … · scene.entered {"id":"npc.dole_boy","band":null} · entity.updated {"id":"npc.dole_woman","set":{"known_name":null}} · fact.asserted {"fact":{"id":"f.npc_dole_boy.occupation.d66441fe.t18","s":"npc.dole_boy","p":"occupation","o":"boy","since":{"turn":18,"minute":845},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · fact.asserted {"fact":{"id":"f.t18.m36.d4_2.1","s":"npc.dole_woman","p":"missing","o":"seven days, nobody has said where","since":{"turn":18,"minute":845},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · fact.asserted {"fact":{"id":"f.t18.m36.d5_3.1","s":"npc.dole_woman","p":"reports","o":"raiders took Dole's mule, two casks of pressed cider, every paper from the press house and the big chest in the house; the cart was left","since":{… · thread.set {"thread":{"id":"thread.t18.1","text":"The Dole boy calls out from the farmhouse passage: the dog is loose.","kind":"sign","status":"open","since":{"turn":18,"minute":845},"updated":{"turn":18,"minute":845},"source":{"ki… · time +5 (narration) · knowledge.gained {"who":"npc.dole_boy","about":"f.pc.appearance","stance"…
**Turn end:** {"at":"loc.glassmere.doles_press_farm_south_of_the_ford","atName":"Dole's press farm south of the ford","focus":null,"missed":[]}
**State:** loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere) → loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere); d0 14:05 → d0 14:10; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Dole woman[npc.dole_woman]","boy[npc.dole_boy]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** I turn to the boy in the doorway. "Did you see the men who took the cart and the papers? Which way did they go?"
*intent:* Question the boy about the thieves' direction

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The woman half turned at the boy's call, and Alaric's question hung a moment while she decided which of us came first. "Answer him," she said, quiet, and the boy came out onto the doorstep, barefoot, arms wrapped round himself against the cold.

"I saw the horses." His voice had the flatness of a thing told many times. "Four men. Well — three men and the tall one, and I don't count him, 'cause Mam says he wasn't there. But he was. Grey cloak. I saw him from the top field, at the hedge, when I was bringing in the strays." He looked at the woman quickly, then back. "They loaded the casks on the mule and one of them carried the box under his arm like a chicken. Then the tall one wrote on a scrap — he had a little pencil thing — and gave the paper to the others, and they went."

"Which way," Alaric asked.

The boy pointed, arm straight. Not down the ferry ridge road, not back toward the ford. "Over the sheep-bridge. The footbridge past the orchard, where the track's too narrow for wheels. They took the mule up it single file and led the cart down the low lane empty, the wrong way — Will said that was stupid, but they did it anyway." He frowned. "The grey one didn't go with them. He went off along the ridge, north. Toward the ford road. On foot."

"Two days past," the woman said. "Before the rain. The prints you're reading are mine and the constable's man, and me hauling the chest out to see what was left. Which was nothing." She folded her arms over the knife. "If the Guild means to follow over the sheep-bridge, mind the far side. That track runs through the wood, and there's been strangers on it since, or so the shepherd claims."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t19.m38.d2.1","s":"npc.dole_boy","p":"witnessed","o":"four men (three men and a tall grey-cloaked one) loaded the casks on a mule and one carried the ledger box away, two days past before the rain","sinc… · fact.asserted {"fact":{"id":"f.t19.m38.d3_2.1","s":"npc.dole_boy","p":"saw_them_go","o":"they took the mule over the sheep-bridge footbridge single file and led the empty cart down the low lane; the grey one went alone along the ridge… · place+ loc.glassmere.sheep_bridge_footbridge_past_the_orchard (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.sheep_bridge_footbridge_past_the_orchard","set":{},"report":{"by":"npc.dole_boy","how":"told","where":"a footbridge past the orchard where the track is too narrow for wheels","turn":19,"minute":850}} · thread.set {"thread":{"id":"thread.t19.1","text":"Strangers have been on the track through the wood beyond the sheep-bridge since the robbery, or so the shepherd claims.","kind":"threat","status":"open","since":{"turn":19,"minute":… · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":850,"text":"Dole's press farm south of the ford: {pc}: \"I turn to the boy in the doorway. \"Did you see the men who took the cart and the papers? Which way did they go?\… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":fal…
**Turn end:** {"at":"loc.glassmere.doles_press_farm_south_of_the_ford","atName":"Dole's press farm south of the ford","focus":null,"missed":[]}
**State:** loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere) → loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere); d0 14:10 → d0 14:10; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Dole woman[npc.dole_woman]","boy[npc.dole_boy]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** I thank the woman and the boy, then head for the sheep-bridge past the orchard to follow the thieves' trail through the wood.
*intent:* Track the thieves over the sheep-bridge into the wood

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.sheep_bridge_footbridge_past_the_orchard","quote":"head for the sheep-bridge past the orchard"},{"seq":2,"type":"activity","kind":"search","what":"the thieves' trail through the wood","minutes":null,"until":null,"needs":1,"quote":"to follow the thieves' trail through the wood"}]]
**Engine lines to narrator:** 1. GOES — to Sheep-bridge footbridge past the orchard: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the thieves' trail through the wood for a while at Sheep-bridge footbridge past the orchard, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 19) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.glassmere.sheep_bridge_footbridge_past_the_orchard","events":[{"t":"check.recorded","d":{"what":"the thieves' trail through the wood","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":19,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.sheep_bridge_footbridge_past_the_orchard","focus":["thieves","trail","through","wood"],"found":null,"sig":""}}]}]

**Narrator:** The orchard ran down the slope in rows gone wild at the edges, windfalls rotting under the grass, and the track beyond it narrowed to a path a man could walk two abreast and a mule one. The sheep-bridge itself was a plank span on dry-stone footings over a stream running brown with recent rain, and a ewe watched him cross it from the far bank with frank impertinence.

The wood on the far side was alder and hazel, wet and dark, the track a ribbon of old leaves. Where the trees closed in he stopped and worked the ground the way the mud at the press house had taught him to.

It took a while, but the trail was there. The mule's shoes — one hind thrown, a good plain mark — came through the wood single file exactly as the boy had said, two days old and rain-softened. Alongside and over them, fresher, unmistakably newer: three sets of boots and the long toes of a fourth, lighter man, all moving the same way, deeper into the wood. And on the rain-dark leaves near the bridge end something pale. He bent and picked it out: a scrap of paper gone damp and curled, cheap rag stock, and the water had done its work on the words — but the last line held, a column of figures and one clear word written small and neat in pencil: *ledger*.

So the grey man's note had not all gone with the others.

Beyond the bridge the mule prints and the boots ran on together, but at forty paces in, where the track forked around a big moss-grown alder, the fresh boots had not stayed with the mule. The mule's track, two days old, kept right along the low ground. The three newer sets of boots took the left fork, uphill, toward where the wood climbed and thinned — and the tall man's long stride was not among them. Four boots where three should have been, going the mule's way, and the three turning up the hill, and the wet scrap told him which of them had been here to see the mule pass.

The ewe stamped and went on grazing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the thieves' trail through the wood","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":19,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.sheep_bridge_footbridge_p… · object.created {"object":{"id":"obj.t40.damp_scrap_of_paper_with_the_word_ledger","name":"damp scrap of paper with the word 'ledger'","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],…
**World events:** entity.updated {"id":"npc.dole_woman","set":{"at":"loc.glassmere.doles_press_farm_south_of_the_ford"}} · entity.updated {"id":"npc.dole_boy","set":{"at":"loc.glassmere.doles_press_farm_south_of_the_ford"}} · moved → loc.glassmere.sheep_bridge_footbridge_past_the_orchard · place.updated {"id":"loc.glassmere.sheep_bridge_footbridge_past_the_orchard","set":{"known":"visited","visited":{"turn":20,"minute":850}}} · time +15 (travel) · overreach.noted {"kind":"take","what":"Alaric picks up the damp scrap of paper near the bridge end without the player booking it"} · thread.set {"thread":{"id":"thread.t19.1","text":"The strangers' trail through the wood past the sheep-bridge splits at the fork by the big moss-grown alder forty paces in: mule and four boot-sets (two days old) keep right along th… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":885,"text":"Sheep-bridge footbridge past the orchard: {pc}: \"I thank the woman and the boy, then head for the sheep-bridge past the orchard to follow the thieves' trail … · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9468,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric picks up the damp scrap of paper near the bridge end without the player booking it); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.sheep_bridge_footbridge_past_the_orchard","atName":"Sheep-bridge footbridge past the orchard","focus":null,"missed":[]}
**State:** loc.glassmere.doles_press_farm_south_of_the_ford (Dole's press farm south of the ford < Glassmere) → loc.glassmere.sheep_bridge_footbridge_past_the_orchard (Sheep-bridge footbridge past the orchard < Glassmere); d0 14:10 → d0 14:45; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** An overreach note said my earlier reply wrongly booked picking up the scrap; the engine confirmed the ITEM only via the SEARCH result, so I rely on that. Quest panel offers a 45-gold settlement option if the ledger can't be recovered.

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** I follow the right fork along the low ground, tracking the mule and the four sets of boots deeper into the wood, reading the ground carefully as I go.
*intent:* Track the thieves' party along the low-ground fork toward wherever the ledger was taken

**Plan:** [[{"seq":1,"type":"go","to":{"new":"deeper into the wood along the low ground"},"quote":"I follow the right fork along the low ground"},{"seq":2,"type":"activity","kind":"search","what":"tracking the mule and the four sets of boots, reading the ground carefully","minutes":null,"until":null,"needs":1,"quote":"tracking the mule and the four sets of boots deeper into the wood, reading the ground carefully as I go"}]]
**Engine lines to narrator:** 1. GOES — to deeper into the wood along the low ground, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES tracking the mule and the four sets of boots, reading the ground carefully for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 80) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The right fork took him down onto ground the rain had had two days to work on. The track ran along the bottom of a shallow vale where water had pooled and drained and pooled again, and what had been mud on the day the mule passed it was now a churned ribbon of standing water and collapsed hummocks. He read it as carefully as he knew how, going slow, crouching at the likeliest stretches, following the mule's thrown hind shoe where he could and the boots beside it where he could not.

The rain had won. Every print was a shapeless dimple after the first quarter mile, and past that the low ground gave him nothing — no shoe, no boot edge, no dropped cask-stave or scratched bark. He quartered the track and both its verges, worked ahead and back, and the wood gave him alder roots, a badger's worn path cutting off through the fern, and two hours' walking for it.

Where the vale narrowed and the track began to climb out of the wet toward a stile in a drystone wall, the trail simply ended as a trail. Something had come this way two days ago with a mule and four men, and the ground had closed over it, and it had not opened again.

By then the afternoon had gone grey overhead; through the thinning trees to the north, downslope and maybe half a mile off, he could see theWillow — the willow-mark ford's grey ribbon of water, and on the far bank the low lane where an empty cart had been led down. The track by the stile ran on toward it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"tracking the mule and the four sets of boots, reading the ground carefully","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":80,"success":false,"claimed":false,"by":"engine","seq":2,"search":false,"at…
**World events:** place+ loc.glassmere.deeper_into_the_wood_along_the_low_ground (site, parent loc.glassmere) · moved → loc.glassmere.deeper_into_the_wood_along_the_low_ground · time +15 (travel) · thread.set {"thread":{"id":"thread.t19.1","text":"The strangers' trail through the wood past the sheep-bridge splits at the fork; along the right fork over the low ground two days of rain have erased every print — the trail ends as… · fact.asserted {"fact":{"id":"f.t21.m42.d4_2.1","s":"world","p":"trail_low_ground_right_fork","o":"erased by two days of rain past the first quarter mile; ends near the stile in the drystone wall","since":{"turn":21,"minute":900},"unti… · time +120 (activity) · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":1020,"text":"deeper into the wood along the low ground: {pc}: \"I follow the right fork along the low ground, tracking the mule and the four sets of boots deeper into the… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2309,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.deeper_into_the_wood_along_the_low_ground","atName":"deeper into the wood along the low ground","focus":null,"missed":[]}
**State:** loc.glassmere.sheep_bridge_footbridge_past_the_orchard (Sheep-bridge footbridge past the orchard < Glassmere) → loc.glassmere.deeper_into_the_wood_along_the_low_ground (deeper into the wood along the low ground < Glassmere); d0 14:45 → d0 17:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Quest panel shows a confirmed partial: the ford-reached part settles for 45 gold if chosen. Trail erased by rain; only the fork's left uphill branch remains unexplored.

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** The trail is gone with the rain. I head back over the stile toward the Willow-Mark ford road and return to Glassmere to settle the contract for the partial 45 gold at the Guild hall.
*intent:* Return to Glassmere Guild and turn in the quest for the partial settlement

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I head back over the stile toward the Willow-Mark ford road and return to Glassmere"},{"seq":2,"type":"quest.turn_in","quest":"quest.bring_back_the_cider_press_ledger_from_the_willow_mark_ford","partial":true,"needs":1,"quote":"to settle the contract for the partial 45 gold at the Guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere: he arrives at Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Glassmere. / 2. CANNOT TURN IN — "Bring Back the Cider-Press Ledger from the Willow-Mark Ford": contracts are turned in at a Guild hall.

**Narrator:** The way back was three hours of road and the light going long before he reached it. He crossed the ford by the willow with the water loud and brown, took the ferry ridge road past the press farm — the woman was not at her gate, but somewhere a dog was barking at nothing — and walked into the crowd of Glassmere with the lamps being lit and the stallholders crying their last prices.

The Guild hall stood its usual self on the corner, windows warm, and the desk inside had the wiry clerk with ink to her second knuckle.

Alaric set the contract slip and the damp scrap on the counter and asked for the partial settlement.

The clerk read the scrap, turned it over, read it again, and did not reach for the drawer. "Reach the ford, and the ledger's gone," she said. "That's what your slip says, and that's the half." She tapped the wet paper. "This says it isn't gone. It says it went up a mule with somebody keeping accounts as he goes. And your own report has the trail splitting at a fork by an alder." She pushed the scrap back to him. "The full goal isn't impossible, friend. It's a day's walking uphill from where you stopped. The Guild doesn't pay forty-five for half a job when the other half is still warm."

She slid the slip back across the counter, unclosed. "Bring me the ledger, or bring me word it's burnt, sunk or emptied into a press, and you'll be paid in full."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere · time +15 (travel) · REJECTED answer:schema  · fact.asserted {"fact":{"id":"f.t22.m44.d2.1","s":"npc.clerk_glassmere","p":"occupy","o":"Guild clerk at the Glassmere hall desk, refuses half-settlements while the goal is still reachable","since":{"turn":22,"minute":1035},"until":nul… · REJECTED thread:thread_source  · memory.recorded {"memory":{"id":"m.t22.m44.ep","turn":22,"minute":1035,"text":"Glassmere: {pc}: \"The trail is gone with the rain. I head back over the stile toward the Willow-Mark ford road and return to Glassmere to settle the contrac… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3183,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.deeper_into_the_wood_along_the_low_ground (deeper into the wood along the low ground < Glassmere) → loc.glassmere (Glassmere < Caelreth); d0 17:00 → d0 17:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

