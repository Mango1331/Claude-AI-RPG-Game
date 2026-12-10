# Digest 20261210-023112Z-nt_d_hunt (digest v3, Architektur-Naturtest)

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
**Player:** I pick Heavy Slash and Guard as my two starter skills.
*intent:* Finish step 2 of creation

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
**Player's next observation:** Creation complete: Warrior with Heavy Slash and Guard, 50 gold on hand.

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I head into Glassmere and go straight to the Adventurers' Guild hall to register as an adventurer.
*intent:* Register at the Guild and find a novice hunting contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head into Glassmere and go straight to the Adventurers' Guild hall"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as an adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The gate wardens of Glassmere waved him through with the same boredom they gave the wool carts, and then the city had him. Streets climbed from the water in narrow terraces, and everywhere the trade of the place showed itself: a workshop front open to the morning, boys sorting milky quartz into baskets; a glazier's window full of lenses, some flat as coins, some bulging like drops; the smell of pitch and hot sand where a kiln vented into the alley. Slate roofs above, glass panes in almost every ground floor, and beyond it all, up on its hill, the pale dome of the observatory catching the sun.

He asked a limping carter where the Guild kept itself and got a thumb jerked uphill. Two turns more and the hall stood before him: dark green timber under a sword-and-staff shield in bronze, the emblem repeated on the board out front, on the doorplates, on the little steel plate worn by the guard dozing by the hearth just inside.

The hall smelled of oiled wood and old smoke. Morning made it busy — a woman arguing softly with a clerk over a ledger, two mud-caked men trading a lamed mule's complaints for silence — but the line at the front desk was one deep, and soon enough the clerk, a grey-haired woman with ink at the heel of her hand, looked up at him.

"New face. Registration?" At his nod she drew a thick book toward her and a sheet of pale paper that glimmered faintly, like frost that never melted. "Then hear the whole of it first. Twenty gold, once, and it's yours for life. You get the plate, the board, the brokerage, the roll of every branch from here to the coast." She tapped the sheet. "This slip is tied to your name. We read your measure on the stone — that's Power Rank, what you actually are, F at the bottom of that scale. Separate matter from your standing with us, which starts at Novice either way."

She turned the book around and laid a quill beside it.

"Twenty gold, and your name. It goes no cheaper."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.viper_at_the_verge","title":"Viper at the Verge","kind":"guild_contract","client":"Glassmere town wardens","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":35,"reward":"35 gold",… · quest.created {"quest":{"id":"quest.cull_the_millbrook_wolves","title":"Cull the Millbrook Wolves","kind":"guild_contract","client":"Millbrook sheep graziers' common fund","giver":null,"rank":"Novice","level":4,"qtype":"standard","pay… · quest.created {"quest":{"id":"quest.marsh_weavers_in_the_eel_sheds","title":"Marsh Weavers in the Eel Sheds","kind":"guild_contract","client":"Glassmere eel-fishers' wharf association","giver":null,"rank":"Novice","level":5,"qtype":"s… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep","title":"Clear the Outer Grottos of Glimmerdeep","kind":"guild_contract","client":"Glassmere academy of magic, cleft steward's office","giver":null,"rank":"No… · quest.created {"quest":{"id":"quest.marsh_harriers_taken_livestock","title":"Marsh Harriers Taken Livestock","kind":"guild_contract","client":"Glassmere poultry commoners' association","giver":null,"rank":"Novice","level":4,"qtype":"s…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place.updated {"id":"loc.glassmere.umland","set":{"populations":[{"anchor":"serpent","species":"adder","levels":[1,1]}]}} · place+ realm.caelreth.sandpit_scrub_off_the_millbrook_track_in_the_glassmere_countryside (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.sandpit_scrub_off_the_millbrook_track_in_the_glassmere_countryside","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ loc.glassmere.umland.eel_fishers_drying_sheds_on_the_fen_edge_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.eel_fishers_drying_sheds_on_the_fen_edge_south_of_glassmere","set":{"populations":[{"anchor":"arthropod","species":"giant marsh weaver spider","levels":[4,7]}]}} · place+ realm.caelreth.fen_reedbeds_south_of_the_eel_sheds_glassmere_countryside (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.fen_reedbeds_south_of_the_eel_sheds_glassmere_countryside","set":{"populations":[{"anchor":"raptor","species":"marsh harrier","levels":[4,7]}]}} · REJECTED fact:guild_canon  · REJECTED answer:schema  · entity+ npc.clerk_glassmere guild clerk grey-haired woman with ink at the heel… · scene.entered {"id":"npc.clerk_glassmere","band":null} · entity.updated {"id":"npc.clerk_glassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere.occupation.51aabce2.t3","s":"npc.clerk_gl…
**Corrections:** ["\"Viper at the Verge\" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Narrator quoted 20 gold fee; spending 50→30 gold if confirmed.

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I sign the book and pay the twenty gold to register.
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I sign the book and pay the twenty gold to register"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"pay the twenty gold"}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The quill scratched his name into the ledger, and she took the coins one by one, biting the nearest out of habit before it went into the drawer. "Right. Stone's through there." A nod toward a side alcove where a waist-high crystal stood on a plinth, veined with faint light, a plain stone worn smooth by ten thousand palms set before it.

He laid his hand on it. The veins kindled along their length, cool under his palm, then settled into a steady, even glow — nothing more. The clerk glanced at it from the desk without rising.

"F," she said. "Fresh measure, first band. Most start there, so don't take it as an insult." A drawer opened; she set out a palm-sized plate of dark steel, the sword-and-staff shield stamped on its face and NOVICE around the rim. She turned it over and wrote his name on the back with the registry number, then pushed it across the counter along with a length of cord.

"Plate shows our rank, never your strength — folk who try to read more into it than that get corrected fast. Don't lose it; replacement's not free." She was already turning the ledger back around. "That's you. Board's on the far wall. Novice work sits on the low rows, and the desk takes anything you finish. Doors open to sundown."

Behind him the two mud-caked men had given up on the mule and were watching him with the mild interest of men between jobs. The board itself stood half again his height, papers pinned in ranks, the lowest rows at a newcomer's reach.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I sign the book and pay the twenty gold to register.\"","who":["pc"],"about":["npc.clerk_glassmere"],"witnesses":["pc… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3161,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I go to the board and look over the low rows for a novice hunting contract.
*intent:* Find a suitable monster-hunting contract on the Guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I go to the board and look over the low rows for a novice hunting contract"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Viper at the Verge** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Glassmere t…

**Narrator:** The low rows were papered thick, most of it older work: lost dogs, a dispute over a fence line, firewood wanted. The hunting notices sat apart, pinned on fresh slips with the warden's wax or a merchant's seal at the corner, and he read while the hall's morning went on around him — the clerk's pen scratching, someone out back calling for a scale-master.

Five contracts on the hunting line. A big adder out on the verge by the milestones, town warden's business. Wolves in a sandpit off the Millbrook track, four wanted. Something the fishers called marsh weavers fouling their eel sheds on the south fen. Marsh harriers striking duck pens. And a dungeon clearance up at Glimmerdeep, the name he'd half heard from the carter — crystal caves, an academy holding them, outer grottos opened to Guild work.

The clerk's voice reached him from the desk without her looking up. "If a notice says four of something, that's the count for the whole contract, not what you'll meet at once. Packs travel in packs." The pen went on scratching.

The two men by the hearth had drifted nearer the board as well, close enough to read over a shoulder, but they kept their hands in their pockets and said nothing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.viper_at_the_verge","quest.cull_the_millbrook_wolves","quest.marsh_weavers_in_the_eel_sheds","quest.clear_the_outer_grottos_of_glimmerdeep","quest.marsh_harrie…
**World events:** place.updated {"id":"realm.caelreth.sandpit_scrub_off_the_millbrook_track_in_the_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Millbrook Wolves","turn":5,"m… · place.updated {"id":"loc.glassmere.umland.eel_fishers_drying_sheds_on_the_fen_edge_south_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Marsh Weavers in the Eel Sheds","turn":… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Outer Grottos of Glimmerdeep","turn":5,"minute":555}} · place.updated {"id":"realm.caelreth.fen_reedbeds_south_of_the_eel_sheds_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Marsh Harriers Taken Livestock","turn":5,"minut… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I go to the board and look over the low rows for a novice hunting contract.\"","who":["pc"],"about":["npc.clerk_glas… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2486,"repaired":false,"delta…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I take the Viper at the Verge notice to the clerk and accept the contract.
*intent:* Accept the level 1 viper hunt and verify it is active

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.viper_at_the_verge","quote":"I take the Viper at the Verge notice to the clerk and accept the contract."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Viper at the Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge killed at public roadside verge outside Glassmere.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the slip from his hand, ran her pen along the register line, and pressed the little Guild seal into its corner. The wax went dull red, then caught a faint sheen as the enchantment settled.

"Viper at the Verge," she said, sliding it back to him. "One large adder nesting in the sunny gravel by the milestones, on the road out the east gate. It's the warden's complaint — carter nearly lost a horse's nose to it last week. Thirty-five gold when it's done; bring the slip back here and no parts needed, the seal knows." She rubbed the last of the ink from her pen. "It'll read READY once the work's real. Don't come back with a garden snake. This one's grown fat on ducklings and it'll stand its ground."

She was already reaching past him for the next paper in the stack, and the line behind him had grown to three.

Outside, the east gate road ran out between kitchen gardens and drystone walls, the milestones standing pale in the mid-morning light where the city gave way to verge. Warmth off the gravel, rabbit-scut, the dry rattle of grasshoppers in the long grass — and along the sun-baked shoulder, out by the third stone, a low heap that might have been a shadow among the weeds, except that shadows don't gleam like oiled leather.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.viper_at_the_verge","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.viper_at_the_verge","name":"Guild contract slip: Viper at the Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.viper_at_the_ver…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.viper_at_the_verge","s":"pc","p":"accepted_contract","o":"Viper at the Verge","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.viper_at_the_verge","stance":"knows","source":"witnessed","turn":6,"minute":555} · entity+ mon.cradder_verge a low gleaming heap like oiled leather i cr.adder_… · scene.entered {"id":"mon.cradder_verge","band":null} · entity.updated {"id":"mon.cradder_verge","set":{"habitat":"loc.glassmere.umland","life_stage":"adult"}} · entity.updated {"id":"mon.cradder_verge","set":{"variation":"strong"}} · entity.updated {"id":"mon.cradder_verge","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,"def":1,"mdef":2,"init":… · REJECTED time:time_authority  · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Viper at the Verge notice to the clerk and accept the contract.\"","who":["pc"],"about":["npc.clerk_glass… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":f…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]","a low gleaming heap like oiled leather i*[mon.cradder_verge]"]
**Player's next observation:** Contract is confirmed active in HUD (0/1); viper visible at third milestone.

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I take the slip, head out the east gate to the milestones, and attack the large adder by the third stone with Heavy Slash.
*intent:* Hunt the viper for the active contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.verge","mark":"loc.glassmere.verge","after":null,"guide":null,"alone":null,"relation":null,"quote":"head out the east gate to the milestones"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The east gate let him out onto packed earth worn smooth by cart traffic, and the road ran east past kitchen gardens, then walls, then nothing but verge — long grass, thorn scrub, and the pale milestones standing in the sun with their numbers worn to shallow dents. Grasshoppers rattled. A cart had passed recently; he could see the wet line of its wheel ruts crossing the gravel, and somewhere behind him a dog barked itself out in the city.

The third milestone sat ahead with a spill of weeds around its base, and the heap among them lay exactly as the clerk had implied it would: long, low, and gleaming where the light caught the scales. It did not stir as he came along the shoulder. Where it met the gravel, the earth had been pushed and hollowed — nesting ground, thick with the fine white scatter of old eggshell among the roots.

Sword out of its sheath, the edge took the sun. The adder's head still lay on the far side of the coils, pointed away from him, and the whole length of it must have run thicker than his arm — oiled leather, as the fisher's description had it, the hide taut over the great lazy coils of a creature that had never needed to hurry on this stretch of gravel in all its life.

He raised the blade and stepped up onto the gravel with Heavy Slash.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_glassmere","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"mon.cradder_verge","set":{"left":{"at":"loc.glassmere.guild_hall","minute":555,"turn":7,"leg":false}}} · moved → loc.glassmere.verge · time +15 (travel) · REJECTED hostile:attack_commitment  · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":570,"text":"public roadside verge outside Glassmere: {pc}: \"I take the slip, head out the east gate to the milestones, and attack the large adder by the third stone with H… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1815,"repaired":false,"deltas":2,"rejected":1,"snaps":[{"seq":2,"type":"position","rule":"presence","why":"the a low gleaming heap like oiled leather i not her…
**Corrections:** ["the a low gleaming heap like oiled leather i has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:15 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I attack the large adder with Heavy Slash, aiming for its head.
*intent:* Kill the contract viper

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":{"new":"the large adder"},"quote":"I attack the large adder with Heavy Slash, aiming for its head.","unlisted":{"kind":"creature","name":"the large adder","here":true}}]]
**Engine lines to narrator:** 

**Narrator:** The gravel crunched under his boots as he came off the verge, sword up, and the adder did not stir — not at the sound, not at his shadow crossing the weed stems. Sun had baked the nesting hollow warm; the smell of it reached him now, dry dust and something ranker underneath, old kills gone back into the earth.

He measured the swing with his eyes before he let it go. That was what saved it from being thrown away. The adder's head lay a full stride past his reach — ten feet of serpent between blade and skull, and Heavy Slash was a cut for a foe standing close enough to touch. Where he stood, the edge would bite gravel and nothing else.

The blade stayed high and the distance stayed true. Somewhere behind him the wind moved the long grass; the heap of oiled scales lay gleaming and quiet among the weeds, whether asleep or merely unhurried he couldn't say, and the whole open shoulder of the road offered no cover for the last steps in.

The strike was his to make — closer, though, if it was to land.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.large_adder large adder · scene.entered {"id":"mon.large_adder","band":"MEDIUM"} · scene.position {"id":"mon.large_adder","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1671,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:30 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["large adder*[mon.large_adder]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I step right up to the coils and attack the adder's head with Heavy Slash.
*intent:* Close to ENGAGED range and strike the contract viper

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.large_adder","sprint":null,"quote":"I step right up to the coils"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.large_adder","quote":"attack the adder's head with Heavy Slash"}]]
**Engine lines to narrator:** 

**Narrator:** The head came up.

Not slowly, either — one instant the heap was sun-drunk scales among the weeds, and the next the flat skull was on him, mouth open, the whole front third of the serpent lunging off the coils with a dry rasp of gravel. He caught a flash of pale throat-lining and the black fork of its tongue before the strike. Two needle fangs raked across the back of his forearm where his sleeve had ridden up — a hot shallow line, hardly more than a scratch, but quick as a whip lash and it stung like one.

Then it was beside him, ten feet of muscle gone taut and coiling back for another throw, and his step closed the rest of the gap in the same heartbeat.

Heavy Slash came down through it.

The edge took the adder just behind the skull, at the joint where the neck rose from the hood, and carried on through — through the taut hide, the great ropes of muscle beneath, and into the vertebra, with a sound like an axe biting green wood. The blade went half its width deep before the gravel stopped it, and the head was a separate thing on the warm stones, the mouth working once at nothing.

The rest of the body betrayed its own death slowly. The coils heaved, slackened, and slowly unwound — a last loop dragging itself off the milestone's base, the tail lashing once among the eggshell, and then just the long body shivering in the grass and going still a length at a time. The smell of it rose properly now: musk, blood, warm guts opened to the sun.

He straightened with his forearm stinging and the sword dripping red onto the gravel.

And the contract, for its part, seemed already to know: somewhere at his belt the sealed slip gave off a faint tick of warmth, its wax seal shifting — the mark of work made real. Into the magic pouch went what the kill owed him by way of hide, fang and sac, gone before he'd thought to reach for them.

That was the verge, and the third milestone, and morning traffic still passing on the road behind him — a cart coming through the gate, a woman leading a mule, no one stopping.

Thirty-five gold waited at the Guild hall when he cared to walk it back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t9","phase":"ACTIVE","round":2,"order":["mon.large_adder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank… · resource.changed {"id":"pc","resource":"hp","value":84} · resource.changed {"id":"pc","resource":"sta","value":93} · entity.status {"id":"mon.large_adder","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Large Adder B 60)"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t9","key":"fight:enc.t9:warrior.heavy_slash"} · encounter.ended {"id":"enc.t9","summary":{"defeated":["mon.large_adder"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"… · object.created {"object":{"id":"obj.loot.large_adder.skin.f","name":"F-Rank Large Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":9,"how":"loot","encou… · object.created {"object":{"id":"obj.loot.large_adder.fang.f","name":"F-Rank Large Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":9,"how":"loot","encou… · object.created {"object":{"id":"obj.loot.large_adder…
**World events:** entity.updated {"id":"mon.large_adder","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack":{"name":"Bit… · scene.awareness {"id":"mon.large_adder","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.large_adder.status.t9","s":"mon.large_adder","p":"status","o":"dead","since":{"turn":9,"minute":570},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encount… · knowledge.gained {"who":"pc","about":"f.mon.large_adder.status.t9","stance":"knows","source":"witnessed","turn":9,"minute":570} · memory.recorded {"memory":{"id":"m.enc.t9","turn":9,"minute":570,"text":"Fight at public roadside verge outside Glassmere: {pc} (Heavy Slash) vs the large adder — killed.","who":["pc","mon.large_adder"],"witnesses":["pc"],"seen":["pc"],… · entity.updated {"id":"mon.large_adder","set":{"looted":"enc.t9"}} · REJECTED object:schema  · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2094,"repaired":false,"deltas":1,"rejected":2}
**Corrections:** ["\"Viper at the Verge\" is still IN PROGRESS: the engine counts 0 of 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:30 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["large adder*[mon.large_adder dead]"]
**Player's next observation:** Viper defeated (60 XP, loot in pouch), but HUD still shows Viper at the Verge 0/1 — turn-in result needs confirming.

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I walk back through the east gate to the Adventurers' Guild hall and tell the clerk the contract viper is dead, presenting the sealed slip to turn in Viper at the Verge for the reward.
*intent:* Turn in the completed viper hunt at the Guild for the 35 gold reward

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk back through the east gate to the Adventurers' Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.viper_at_the_verge","partial":null,"quote":"tell the clerk the contract viper is dead, presenting the sealed slip to turn in Viper at the Verge for the reward"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Viper at the Verge": the desk refuses it, the engine counts 0 of 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge.

**Narrator:** The walk back was twenty minutes of warming road, the third milestone dwindling behind him and the traffic thickening toward the gate — a brewer's dray, two boys with fishing poles, the smell of bread ovens reaching him from inside the walls. The sting on his forearm had settled to a dull burn by the time he came through the east gate arch.

The Guild hall was busier than when he'd left it. A woman in muddy leathers argued pleasantly with the man at the far end of the counter about the price of a boar tusk; a boy swept grit from between the flagstones with an air of having done it a hundred times today. The grey-haired clerk looked up from her ledger when Alaric set the sealed slip on the counter, and there was a faint ink-smudge at the heel of her hand where she'd been writing.

"The viper's dead," she repeated, and took the slip, turning it over.

Her thumb found the Guild seal at its base. She looked at it a moment longer than was comfortable, then set the slip flat on the counter between them, seal up.

"It hasn't set," she said. "The seal's still showing active — the ready-mark hasn't come through on it." She tapped the wax once with a fingernail. "These slips don't guess. The Guild's record shows the work not yet done, and the wax agrees with the record, not with either of us." A small shrug, not unkind. "I can't pay out against a slip in that state. Whoever's posting this wants a fat adder gone from that verge, and until the record says it's gone, it's not gone."

She slid the slip back across the counter toward him.

"If the big one's dead, something else may be nesting out there under its name — the little ones hide in the same gravel. Or the record's lagging and it'll set by afternoon." She picked her pen back up. "Either way, the desk can't close it today as it stands."

Behind him the woman with the boar tusk won her argument, laughing, and the boy's broom scraped on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · scene.entered {"id":"npc.clerk_glassmere","band":null} · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":585,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I walk back through the east gate to the Adventurers' Guild hall and tell the clerk the contract viper is dead, pr… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7591,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:30 → d0 09:45; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** The defeated Large Adder B didn't count; the contract names a different large adder, and the HUD still shows 0/1.

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I take the slip back and head out the east gate to the milestones to find the actual large adder the contract wants.
*intent:* Re-hunt the contract target since the turn-in counted 0/1

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.viper_at_the_verge","qty":1,"quote":"I take the slip back"},{"seq":2,"type":"go","to":"loc.glassmere.verge","quote":"head out the east gate to the milestones"},{"seq":3,"type":"activity","kind":"search","what":"the actual large adder the contract wants","minutes":null,"until":null,"quote":"to find the actual large adder the contract wants"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Viper at the Verge already. / 2. GOES — to public roadside verge outside Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. SEARCHES the actual large adder the contract wants for a while at public roadside verge outside Glassmere, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 81) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":3,"kind":"search","condition":"arrive","at":"loc.glassmere.verge","events":[{"t":"check.recorded","d":{"what":"the actual large adder the contract wants","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":81,"success":false,"claimed":false,"by":"engine","seq":3,"search":true,"at":"loc.glassmere.verge","focus":["actual","large","adder","contract","wants"],"found":null,"sig":""}}]}]

**Narrator:** The east gate let him out onto the same warm road, and the third milestone came up exactly as he'd left it — except that the dead adder had company now. Flies, a shifting knot of them at the wound, and a crow on the fence post beyond, head tilted, waiting for the flies to do the introduction.

Nothing else had changed. The eggshells still littered the gravel, pale arcs crushed flat. The weeds stood where they stood.

He gave it a proper half hour.

He walked the sunny verge from the milestone to the ditch and back, boots grinding, parting the weed stems with the flat of his sword and watching each gap between the stones. He circled the whole hollow where the coils had lain, checked the underside of the milestone itself, poked through the dry grass at the verge's edge where it gave over to a rain ditch gone to brown sedge. He looked for tracks in the soft mud of the ditch bank, for shed skin snagged in the stems, for the pale scatter of a second clutch of eggs — anything a nesting snake leaves behind when it isn't actually sitting on the nest.

The gravel gave him nothing. No second hollow. No fresh track but his own boot prints crossing the old ones. A fence lizard bolted up a post and glared at him, and that was the most alive thing on the verge besides the crow.

By the end of it he stood in the middle of the warm gravel with the dead serpent cooling at his back, and the honest truth of the place was that it looked empty. Whatever the Guild's seal was waiting on, the verge wasn't showing him where. The crow called down once from its post, rasping, and the road went on passing behind him — wheels, a bell on a donkey, the ordinary morning — as if a fat adder had never owned this spot at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the actual large adder the contract wants","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":81,"success":false,"claimed":false,"by":"engine","seq":3,"search":true,"at":"loc.glassmere.verge","focus":["…
**World events:** moved → loc.glassmere.verge · time +15 (travel) · time +30 (activity) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":630,"text":"public roadside verge outside Glassmere: {pc}: \"I take the slip back and head out the east gate to the milestones to find the actual large adder the contract… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4113,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:45 → d0 10:30; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present []
**Player's next observation:** Turn 10 turn-in failed because the contract counts kills, and the seal had not set at turn-in time; the kill happened after the seal read it, so the record may need the kill redone or may lag until afternoon.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I dig through the warm gravel and crushed eggshells in the hollow with my sword point, searching for the adder the contract counts as still alive.
*intent:* Find the nesting adder the record still counts

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the nesting hollow in the gravel for the adder the contract counts as alive","minutes":null,"until":null,"quote":"I dig through the warm gravel and crushed eggshells in the hollow with my sword point, searching for the adder the contract counts as still alive."}]]
**Engine lines to narrator:** 1. SEARCHES the nesting hollow in the gravel for the adder the contract counts as alive for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 14) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The sword point went into the hollow where the coils had lain, and the gravel gave up its first secret almost at once: the crushed eggshells weren't a day old. Dry, pale, still smelling of something other than rot. Fresh shell.

He worked outward from that. Stone by stone, the point prying, the flat scraping, the sun climbing as the pile of turned gravel grew around him — and the hollow was sitting on something. A plate-sized patch of gravel that didn't scatter when he raked it, but shifted, all together, like a lid.

Because it was a lid.

He got the point under the edge of it and lifted, and the ground under the verge came apart into a shallow scooped bowl — a nest hollow dug into the cool under-soil beneath the warmed stones, deep enough that its walls had held their shape, floored with thin layers of shed skin pressed flat like tissue paper, and behind the skin, backed into the furthest curve of the bowl with a third of her body still vanishing down a narrow hole that ran deeper toward the ditch bank, lay the adder.

Not the one he'd killed.

This one was half again as thick through the hood, dull bronze-grey with a black zigzag running the length of her, old enough that the scales on her head were scuffed matte, and she had laid herself into the cool dark while her sisters — the one dead in the sun behind him, the snake he'd mistaken for the whole job — basked and got hunted for it. Her head came out of the shadow of the bowl. The tongue flicked once. Twice. The black vertical pupils found him standing over her nursery with a bloody sword.

The coils under the gravel began to move — a slow gathering, muscle loading beneath the stones — and a low dry hiss came up out of the hole like water going down a grate.

She was between him and the deep burrow, and she had eggs in it, and she was done pretending to be a stone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the nesting hollow in the gravel for the adder the contract counts as alive","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":14,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":…
**World events:** entity+ mon.crenest_adder second adder, half again as thick, dull  cre.nest_… · scene.entered {"id":"mon.crenest_adder","band":null} · entity.updated {"id":"mon.crenest_adder","set":{"habitat":"loc.glassmere.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crenest_adder","set":{"variation":"strong"}} · entity.updated {"id":"mon.crenest_adder","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,"def":1,"mdef":2,"init":… · fact.asserted {"fact":{"id":"f.t12.m24.d3_2.1","s":"mon.crenest_adder","p":"nests","o":"in a scooped hollow under a shifting gravel lid in the verge, guarding eggs","since":{"turn":12,"minute":630},"until":null,"visibility":"public","… · scene.position {"id":"mon.crenest_adder","band":"ENGAGED","cover":"partial"} · scene.awareness {"id":"mon.crenest_adder","level":"aware"} · time +25 (activity) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":655,"text":"public roadside verge outside Glassmere: {pc}: \"I dig through the warm gravel and crushed eggshells in the hollow with my sword point, searching for the adde… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extracto…
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 10:30 → d0 10:55; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["second adder, half again as thick, dull *[mon.crenest_adder]"]
**Player's next observation:** Large Adder C revealed HP 24/24, ENGAGED, partial cover; kills are a total contract goal per HUD, so her death should count.

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I strike at Large Adder C's head with Heavy Slash, staying out of her strike range as I press the attack.
*intent:* Kill the nesting contract adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.crenest_adder","quote":"I strike at Large Adder C's head with Heavy Slash"}]]
**Engine lines to narrator:** 

**Narrator:** She came out of the bowl faster than anything that size had a right to move.

The gravel lid didn't scatter so much as erupt, and her head was already through — a flat bronze blur that took him just above the wrist where his sleeve rode up, fangs raking a hot line across the tendons before he'd finished the swing he'd started. The strike pulled short of a true bite, a backhand of teeth more than a lock of jaws, but it burned like scalded skin, and there was no time to feel it because his Heavy Slash was already falling.

The blade came down through the place her head had to cross and met it there, mid-strike. The edge went through the scuffed matte scales at the back of the skull and bit into the under-soil of the nest with a sound like a cleaver through a melon. The rest of her went on moving for a handful of seconds — a body's worth of muscle with nothing steering it, coils thrashing the gravel, the tail whipping once against his boot — and then that too wound down, and the hollow was still except for the dust settling.

She was longer than the first one. It took the slack out of the light to see the whole of her: the black zigzag running from skull to tail-tip, three strides of snake folded around the nest she'd never left. Down in the bowl, past the torn shed-skin lining, the pale ovals of her eggs sat undisturbed in their burrow, warm from the ground.

His forearm throbbed where the fangs had opened a shallow seam, two thin lines welling dark. Not deep. It would stiffen, and it would keep.

The crow came down off the fence post at last, and it had opinions about the whole arrangement.

And then the change came, quiet as the morning after the fight: something in the way the verge sat in his vision sharpened, the ache in his arm receding to the edge of things, a settling in his body like a held stance finally finding its balance. Level two, arriving on its own schedule whether he wanted it or not. In the magic pouch, without ceremony, the take presented itself — the wide F-rank hide, a hooked fang the length of his little finger, and the little blister of a venom sac, warm and intact.

The Guild's seal, wherever the magic lived in it, would be reading this as…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t13","phase":"ACTIVE","round":2,"order":["mon.crenest_adder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"r… · resource.changed {"id":"pc","resource":"hp","value":81} · resource.changed {"id":"pc","resource":"sta","value":86} · entity.status {"id":"mon.crenest_adder","status":"dead"} · xp.changed {"id":"pc","xp":135,"amount":75,"reason":"Combat XP (Large Adder C 75)"} · level.up {"id":"pc","level":2,"xp_after":35,"need":100,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:warrior.heavy_slash"} · encounter.ended {"id":"enc.t13","summary":{"defeated":["mon.crenest_adder"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":3… · object.added {"id":"obj.loot.large_adder.skin.f","qty":1} · object.added {"id":"obj.loot.large_adder.fang.f","qty":1} · object.added {"id":"obj.loot.large_adder.venom.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.crenest_adder.status.t13","s":"mon.crenest_adder","p":"status","o":"dead","since":{"turn":13,"minute":655},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","e… · knowledge.gained {"who":"pc","about":"f.mon.crenest_adder.status.t13","stance":"knows","source":"witnessed","turn":13,"minute":655} · memory.recorded {"memory":{"id":"m.enc.t13","turn":13,"minute":655,"text":"Fight at public roadside verge outside Glassmere: {pc} (Heavy Slash) vs the second adder, half again as thick, dull  — killed.","who":["pc","mon.crenest_adder"],… · entity.updated {"id":"mon.crenest_adder","set":{"looted":"enc.t13"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1930,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Viper at the Verge\" is still IN PROGRESS: the engine counts 0 of 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 10:55 → d0 10:55; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 81 xp 35 lvl 2; present ["second adder, half again as thick, dull *[mon.crenest_adder dead]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: system)
**Player:** #assign VIT 3 WIL 2
*intent:* Spend the new level-up points before turning the hunt in

**System panels:** [SYSTEM // ASSIGN]
VIT +3 -> 9
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +3 -> 9
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 10:55 → d0 10:55; gold 30 hp 81 xp 35 lvl 2 → gold 30 hp 81 xp 35 lvl 2; present ["second adder, half again as thick, dull *[mon.crenest_adder dead]"]
**Player's next observation:** Assign succeeded: VIT 9, WIL 7, 0 points left. Large Adder C defeated for 75 XP and loot; contract still showed 0/1 in the HUD but the kill total is 1.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I head back through the east gate to the Adventurers' Guild hall and tell the clerk Large Adder C is defeated, asking to turn in the Viper at the Verge contract.
*intent:* Turn in the completed adder hunt for the reward

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head back through the east gate to the Adventurers' Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.viper_at_the_verge","partial":null,"quote":"tell the clerk Large Adder C is defeated, asking to turn in the Viper at the Verge contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Viper at the Verge": the desk refuses it, the engine counts 0 of 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge.

**Narrator:** The road took him back through the gate and up the hill to the hall, and the clerk was at the desk again, grey hair pinned, ink at the heel of her hand, ruling lines into a ledger with the patience of someone who had been ruling lines into ledgers for thirty years.

She looked up when the contract slip came down on the counter.

"Viper at the Verge," she said, and took it, turning it so the seal caught the light from the window. Her thumb rested on it. The light caught it. Nothing about the seal changed.

She set the slip face-up between them and tapped the verge entry with one finger. "The adder by the milestones is still showing on the roll as alive, love. Alive-and-nesting, same entry it came in under." She said it without drama, the way she'd have said the ink was low — a thing the record said, not an accusation.

She looked up at him properly then, over the top of the counter. His sleeve was stiffening at the forearm where the fang lines had dried dark, and her eyes went to it and stayed a moment.

"Whatever you killed out there — and I'll grant you've been killing *something*, by the look of that arm — the contract isn't reading it. The seal pays out when the Guild's own working confirms the animal at that verge is dead. It isn't confirming." She pushed the slip back toward him across the polished wood. "Slip stays with you. Keep it on you. When the desk reads it done, we pay thirty-five gold, same as posted, and not before."

Behind him the hall went about its morning — boots on the boards, someone arguing amiably about a cart fee two desks down.

"So. Either there's more than one snake out there, or the one the contract wants is still drawing breath in the sun by that milestone," she said, already reaching for her pen. "Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":60,"why":"travel","fraction":5100}
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · scene.entered {"id":"npc.clerk_glassmere","band":null} · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":670,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I head back through the east gate to the Adventurers' Guild hall and tell the clerk Large Adder C is defeated, ask… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7536,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:55 → d0 11:10; gold 30 hp 81 xp 35 lvl 2 → gold 30 hp 81 xp 35 lvl 2; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Turn-in refused again despite HUD showing 1 kills total vs 0/1 defeated — contradictory counts. Checking the contract panel once before deciding next step.

## Turn 16 (chat 31/32, reply: system)
**Player:** #quest Viper at the Verge
*intent:* Inspect the contract to see why the kill isn't counting

**System panels:** [SYSTEM // QUEST] Viper at the Verge
Status: active | Quest Rank: Novice
Task: Kill 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge at public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
- The adder nests in the sunny gravel by the milestones on the road out the east gate; a carter…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // QUEST] Viper at the Verge
Status: active | Quest Rank: Novice
Task: Kill 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge at public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
- The adder nests in the sunny gravel by the milestones on the road out the east gate; a carter nearly lost a horse's nose to it. It has grown fat on ducklings and will stand its ground; the clerk warns not to return with a garden snake.
- the first adder killed was not the nesting one; a second, larger adder shares the nest and a burrow runs deeper toward the ditch bank
- The desk refuses turn-in: the contract slip's seal does not show READY; the Guild's roll still lists the adder by the milestones as alive-and-nesting. The clerk asks whether there is more than one snake or the contract's adder still lives.
  Day 1, 09:15 (morning): listed
  Day 1, 09:15 (morning): active
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:10 → d0 11:10; gold 30 hp 81 xp 35 lvl 2 → gold 30 hp 81 xp 35 lvl 2; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Contract says only engine-recorded kills of the nesting adder count; a second larger adder shares the nest and a burrow runs toward the ditch bank.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I take the slip and head back out the east gate to the milestone verge, following the deep burrow toward the ditch bank to hunt down the true nesting adder.
*intent:* Find and kill the contract's nesting adder via the burrow

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.verge","quote":"I take the slip and head back out the east gate to the milestone verge"},{"seq":2,"type":"activity","kind":"search","what":"the deep burrow toward the ditch bank for the true nesting adder","minutes":null,"until":null,"quote":"following the deep burrow toward the ditch bank to hunt down the true nesting adder"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the deep burrow toward the ditch bank for the true nesting adder for a while at public roadside verge outside Glassmere, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 71) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.glassmere.verge","events":[{"t":"check.recorded","d":{"what":"the deep burrow toward the ditch bank for the true nesting adder","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":71,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.verge","focus":["deep","burrow","toward","ditch","bank","true","nesting","adder"],"found":null,"sig":""}}]}]

**Narrator:** The clerk's question followed him down the hill and out the east gate faster than his boots did. *Either there's more than one snake out there, or the one the contract wants is still drawing breath.* By the milestone, past the town's last slate roofs, the verge looked exactly as he'd left it — torn gravel, the first adder still dead in the sun where the crows were working on her, the nest bowl gaping open under its lifted lid.

He went into the burrow.

It took him by the shoulder first, kneeling at the hole with the sword as a probe, then again with his sleeve wrapped over his hand. The tunnel ran down under the verge's stony crust, a body-width of packed earth angling toward the ditch bank, warm at the mouth and cool three feet in, and it went on and on — long enough that the light failed before the digging did. He worked along it in the dark with his fingertips, following the smooth-worn floor where a fat serpent had gone in and out all season.

Shed skin. More of it, pressed into the walls like old wallpaper, some of it small, some of it wide enough to be months old. A duckling skull, picked clean, wedged in a kink of the tunnel. A beetle colony already at work in the deepest curl where the floor widened into a chamber — beetles, and the dry crushed smells of a place abandoned.

No snake.

He came back out with dirt in his cuffs and the sun higher, and went over the whole stretch again on his feet — the ditch bank itself, the reeds at the water's lip where the marsh adders could hide, the other side of the road's verge, the under-hang of the bank where a hole could open into water. Nothing gave him a track, a fresh coil-print in the soft mud, a basking shape, anything. The burrow ended in earth and beetles. The nests held their pale eggs. The crows went on with the first adder.

Whatever the Guild's roll was reading as alive by that milestone, it wasn't in the burrow, and it wasn't in the ditch, and he hadn't laid eyes on it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the deep burrow toward the ditch bank for the true nesting adder","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":71,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glas… · resource.changed {"id":"pc","resource":"mp","value":61,"why":"travel","fraction":4200}
**World events:** moved → loc.glassmere.verge · time +15 (travel) · time +60 (activity) · memory.recorded {"memory":{"id":"m.t15.m34.ep","turn":15,"minute":745,"text":"public roadside verge outside Glassmere: {pc}: \"I take the slip and head back out the east gate to the milestone verge, following the deep burrow toward the … · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3005,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 11:10 → d0 12:25; gold 30 hp 81 xp 35 lvl 2 → gold 30 hp 81 xp 35 lvl 2; present []
**Player's next observation:** Burrow ended in an abandoned chamber — no snake inside. Search last failed narrowly (PER 5 vs 6).

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I search the sunny gravel by the milestones again for the nesting adder, lifting the nest bowl lid and checking every warm basking spot on the verge.
*intent:* Retry the failed search for the true nesting adder

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the sunny gravel by the milestones for the nesting adder — lifting the nest bowl lid, checking the warm basking spots on the verge","minutes":null,"until":null,"quote":"I search the sunny gravel by the milestones again for the nesting adder, lifting the nest bowl lid and checking every warm basking spot on the verge."}]]
**Engine lines to narrator:** 1. SEARCHES the sunny gravel by the milestones for the nesting adder — lifting the nest bowl lid, checking the warm basking spots on the verge for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 28) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** He started at the third milestone and worked the gravel a strip at a time, the way he'd have beaten a carpet: sword point under the crust, lift, look, move on. The first nest was still open from the morning, the second bowl he'd torn into sat empty of anything but eggs and shed skin, and the sun-warmed patches between gave him nothing but heat rising off stone and the dry tick of grasshoppers.

It was the warm patch he wasn't meant to find that gave her away.

Not a hollow at all — a broad, flat run of gravel between the second milestone and the ditch, no lid, no rim, no torn shell litter. Just a slope of sun-baked stones that looked like every other slope of sun-baked stones, except that the grass along its lower edge lay flattened in a long S-curve, as if something very heavy came and went that way every day, and a scatter of pale shell fragments had been pushed *under* the slope's lip, hidden rather than dropped.

He put the point in at the top of the slope and lifted.

The whole stretch of gravel shifted — not collapsed the way the nest lid had, but slid, stones rattling over stones, and under it, in a shallow dug into the warm earth with her own body, she lay coiled around her eggs and looking up at him.

Half again as thick as either snake he'd killed. Dull all over, a matte brown-black with the zigzag gone nearly grey, old scales worn smooth like river stones, and a head as wide as his two fists side by side resting on the coil's top ring. She hadn't struck. She hadn't moved at all yet, beyond the slow swell of her sides — a big old hen caught in the open with the roof of her house lifted off, dark eyes tracking the sword point, deciding.

The gravel was still trickling down her flanks when the coil's rear third began, very slowly, to gather underneath her.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the sunny gravel by the milestones for the nesting adder — lifting the nest bowl","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":28,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,…
**World events:** entity+ mon.crenesting_adder_hen big old nesting hen, half again as thick cre.nesti… · scene.entered {"id":"mon.crenesting_adder_hen","band":null} · entity.updated {"id":"mon.crenesting_adder_hen","set":{"habitat":"loc.glassmere.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crenesting_adder_hen","set":{"variation":"strong"}} · entity.updated {"id":"mon.crenesting_adder_hen","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,"def":1,"mdef":2,… · scene.position {"id":"mon.crenesting_adder_hen","band":"ENGAGED","cover":"none"} · fact.asserted {"fact":{"id":"f.t16.m36.d4_3.1","s":"mon.crenesting_adder_hen","p":"nests","o":"coiled around her eggs in a shallow dug beneath a slope of sun-baked stones between the second milestone and the ditch, hidden under slidin… · time +25 (activity) · memory.recorded {"memory":{"id":"m.t16.m36.ep","turn":16,"minute":770,"text":"public roadside verge outside Glassmere: {pc}: \"I search the sunny gravel by the milestones again for the nesting adder, lifting the nest bowl lid and checki… · pulse.outcome {"v":2,"turn":16,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4969,"repaired":false…
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 12:25 → d0 12:50; gold 30 hp 81 xp 35 lvl 2 → gold 30 hp 81 xp 35 lvl 2; present ["big old nesting hen, half again as thick*[mon.crenesting_adder_hen]"]
**Player's next observation:** Found the real nesting adder under a disguised gravel slide — Large Adder D, HP 24/24, engaged and preparing to strike.

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I thrust my sword down at the head of the adder as she gathers to strike, aiming to pin her before she can get off a bite.
*intent:* Kill the true nesting adder D for the contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.crenesting_adder_hen","quote":"I thrust my sword down at the head of the adder as she gathers to strike, aiming to pin her before she can get off a bite."}]]
**Engine lines to narrator:** 

**Narrator:** The sword went down and she was faster than a body that fat had any right to be.

Her head came off the coil and met him halfway — fangs raking across the back of his wrist before his point had finished its drop, two hot lines opened through the dried blood of the morning's marks. Then the blade landed.

It caught her squarely behind the skull, the weight of the stroke driving through worn scale into the gravel beneath, and the whole front of her flattened under it — a blow that should have ended anything her size. Her jaws still worked. Her sides still heaved. But she was pinned the way a boot is pinned under a cart wheel, head pressed into the shallow of her own nest, the great body writhing back along itself in an S behind the blade's reach.

The rear coils lashed once, sprays of gravel rattling off the milestone, and came around low and fast — the last strength of her lifting up off the eggs to get her teeth into him anyway. She got his forearm across the wrist-bone, the same arm, another pair of punctures burning through the leather wrap, before the muscle of her could spend itself.

And then it did. The coil sagged. The lashing stopped. She lay under the sword with her head wedged in the earth, barely lifting her own weight, eyes still open and fixed on him out of the wreck of her nest — shell fragments and shoved gravel and the pale curve of eggs pressed flat under her own flanks, everything she had been brooding all season gone to ruin around her.

The sun was high and hot on his neck. The crows had gone quiet, watching from the ditch willow.

She was still breathing — shallow, ragged, dying on the blade — but breathing. One more stroke or none, and the choice was his, sword hilt in his hand, her head pinned under the flat of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t17","phase":"ACTIVE","round":2,"order":["mon.crenesting_adder_hen","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"leve… · resource.changed {"id":"pc","resource":"hp","value":77} · resource.changed {"id":"pc","resource":"sta","value":81}
**World events:** scene.awareness {"id":"mon.crenesting_adder_hen","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6446,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 12:50 → d0 12:50; gold 30 hp 81 xp 35 lvl 2 → gold 30 hp 77 xp 35 lvl 2; present ["big old nesting hen, half again as thick*[mon.crenesting_adder_hen]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I finish her with a Heavy Slash to the head, then check whether the contract kill is recorded.
*intent:* Kill Large Adder D to complete the contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.crenesting_adder_hen","quote":"I finish her with a Heavy Slash to the head"}]]
**Engine lines to narrator:** 

**Narrator:** The stroke came down through her, heavy as a fence post driven home, and the worn-old scales split under it. Her jaws gaped once at the gravel, an inch from his boot, and then the great sides heaved once more and went still. The crows shifted in the willow and one dropped to the ditch bank to look.

The magic pouch at his belt had gone briefly warm, as it did — skin, fang, and venom sac settled somewhere in its plenty alongside the morning's three. He wiped the blade on the wet grass and stood looking at the ruin of gravel and broken shell, then drew out the contract slip.

The Guild seal had changed.

Where the wax had shown the small stamped ring all morning, it now sat glossy and dark, the enchanted surface re-formed around a single impressed word: **READY**. He tilted it in the sun — the same paper, the same terms, the same Viper at the Verge — but the seal read clean, the way the clerk's ledger read the world. Whatever the roll had been counting by that milestone, it was finished counting.

Up the road, a carter with a load of turnips slowed to look at the flattened nest and the dead bulk of her, said something under his breath about the size of it, and clicked his horse on.

The wounds on his wrist and forearm throbbed where the sun touched them — three bites, two days of drying blood, and a city full of apothecaries between him and the 35 gold at the front desk.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":74} · entity.status {"id":"mon.crenesting_adder_hen","status":"dead"} · xp.changed {"id":"pc","xp":110,"amount":75,"reason":"Combat XP (Large Adder D 75)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t17","key":"fight:enc.t17:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t17","key":"fight:enc.t17:warrior.heavy_slash"} · encounter.ended {"id":"enc.t17","summary":{"defeated":["mon.crenesting_adder_hen"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1… · object.added {"id":"obj.loot.large_adder.skin.f","qty":1} · object.added {"id":"obj.loot.large_adder.fang.f","qty":1} · object.added {"id":"obj.loot.large_adder.venom.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.crenesting_adder_hen.status.t18","s":"mon.crenesting_adder_hen","p":"status","o":"dead","since":{"turn":18,"minute":770},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kin… · knowledge.gained {"who":"pc","about":"f.mon.crenesting_adder_hen.status.t18","stance":"knows","source":"witnessed","turn":18,"minute":770} · memory.recorded {"memory":{"id":"m.enc.t17","turn":18,"minute":770,"text":"Fight at public roadside verge outside Glassmere: {pc} (Basic Attack, Heavy Slash) vs the big old nesting hen, half again as thick — killed.","who":["pc","mon.cr… · entity.updated {"id":"mon.crenesting_adder_hen","set":{"looted":"enc.t17"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2308,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Viper at the Verge\" is still IN PROGRESS: the engine counts 0 of 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 12:50 → d0 12:50; gold 30 hp 77 xp 35 lvl 2 → gold 30 hp 77 xp 110 lvl 2; present ["big old nesting hen, half again as thick*[mon.crenesting_adder_hen dead]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** The contract slip reads READY, so I head back through the east gate to the Adventurers' Guild hall and turn in Viper at the Verge for the 35 gold reward.
*intent:* Turn in the completed contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head back through the east gate to the Adventurers' Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.viper_at_the_verge","partial":null,"needs":1,"quote":"turn in Viper at the Verge for the 35 gold reward"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Viper at the Verge": the desk refuses it, the engine counts 0 of 1 one large adder nesting in the sunny gravel by the milestones on the roadside verge.

**Narrator:** The east gate let him back into the midday crush of carts and fish-sellers, and the Guild hall stood cool as always, slate-roofed and smelling of lamp oil and old paper. The grey-haired clerk looked up from her ledger with the ink still on her heel of hand.

"Back twice before noon. Either you're quick or it's gone badly."

He laid the slip on the counter. She took it, turned it to the light, and ran her thumbnail over the seal — the dark glossy READY he'd seen on the road — and her mouth went sideways.

"That's the enchanted face reading the contract's own terms, not the roll." She pulled the big ledger toward her, wet a thumb, and found the page. "The roll's what I pay against, love, and here's the trouble. It has the adder at the milestones alive and still nesting. Two killed this morning — those entries I'll grant you, word of it came up the road already, the turnip man talks. But the contract names *the* nesting adder, one, and the roll hasn't lost her."

She turned the ledger around and set it where he could see: a neat inked line, the milestones, the words *alive — brooding* beside them, undisturbed.

"So either there's more than one big hen on that verge, and you've been killing the wrong ones — which happens, they travel to nest — or the one you finished this noon wasn't at the milestones at all. Slope of stones past the second marker, was it? Between the ditch and the road?" She tapped the line. "That's not where this one's den sits. Different ground entirely."

She closed the ledger and slid the slip back across the counter to him.

"Take the walk back and look. If there's another, the roll will let go the moment it's done. If there isn't, come tell me so, and we'll sort what the contract actually means. But I can't pay 35 gold against a line that says brooding."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":62,"why":"travel","fraction":3300}
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · REJECTED fact:engine_owned_fact  · REJECTED answer:schema  · scene.entered {"id":"npc.clerk_glassmere","band":null} · fact.asserted {"fact":{"id":"f.t19.m42.d4_2.1","s":"npc.clerk_glassmere","p":"explains","o":"the slip's READY seal reads the contract's own terms, not the Guild roll she pays against","since":{"turn":19,"minute":785},"until":null,"vis… · memory.recorded {"memory":{"id":"m.t19.m42.ep","turn":19,"minute":785,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"The contract slip reads READY, so I head back through the east gate to the Adventurers' Guild hall and turn in Vip… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8509,"repaired":false,"deltas":4,"rejected":2}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 12:50 → d0 13:05; gold 30 hp 77 xp 110 lvl 2 → gold 30 hp 77 xp 110 lvl 2; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Turn-in refused again: engine counts 0/1 despite two adder kills; clerk claims the contract's nesting adder dens on different ground than the two killed. Last-turn limit reached mid-task.

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I take the slip and head back out to the verge, searching the stony slope past the second milestone between the ditch and the road — the different ground the clerk described — for the true nesting adder's den.
*intent:* Find the true nesting adder on the newly described ground and complete the contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.verge","quote":"I take the slip and head back out to the verge"},{"seq":2,"type":"activity","kind":"search","what":"the stony slope past the second milestone between the ditch and the road for the true nesting adder's den","minutes":null,"until":null,"quote":"searching the stony slope past the second milestone between the ditch and the road — the different ground the clerk described — for the true nesting adder's den"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the stony slope past the second milestone between the ditch and the road for the true nesting adder's den for a while at public roadside verge outside Glassmere, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 57) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.glassmere.verge","events":[{"t":"check.recorded","d":{"what":"the stony slope past the second milestone between the ditch and the road for the","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":57,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.verge","focus":["stony","slope","past","second","milestone","between","ditch","road","true","nesting","adder","den"],"found":null,"sig":""}}]}]

**Narrator:** The walk back out through the east gate was hotter than the walk in, the road dust hanging in the light, and the verge lay quiet when he reached it — the two flattened nests already ants' work, the first one crawling with them, the noon kill buzzing under the willow where the crows had started in on her.

He went past the second milestone to the stony slope, the band of sun-baked rock between the ditch and the road, and worked it the way a man works ground he means to search: the base first, then the top, then the middle, lifting the loose slabs, poking the sword point into every shadow between the stones, walking the ditch bank twice on both sides. The gravel slid and rattled under his boots and gave nothing back. Where a stone came up, there was damp earth and worm-holes and no den; where the scree lay thick against the road's shoulder, it lay thick all the way down, packed by winters of frost-heave into a slope no serpent had shifted.

He stood in the full afternoon heat with his wrist throbbing and tried the old man's way a while — eyes only, no boots — looking for a flat-headed trail dragged through the grit, the shining rope-mark a big body leaves. The verge had been churned to soup by two dead hens, his own boots, the turnip cart. Whatever trail there might ever have been, it was gone into the general ruin.

The sun came down. A kestrel hung over the ditch, dropped, came up with nothing.

The stones held their lie. If a third adder brooded on this slope, she was under something no hand had moved yet, or she was nowhere on it at all — the ground said only that, and said it the same on the fourth pass as on the first.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the stony slope past the second milestone between the ditch and the road for the","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":57,"success":false,"claimed":false,"by":"engine","seq":2,"search":tru… · resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":2400}
**World events:** moved → loc.glassmere.verge · time +15 (travel) · time +60 (activity) · memory.recorded {"memory":{"id":"m.t20.m44.ep","turn":20,"minute":860,"text":"public roadside verge outside Glassmere: {pc}: \"I take the slip and head back out to the verge, searching the stony slope past the second milestone between t… · pulse.outcome {"v":2,"turn":20,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1586,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.verge","atName":"public roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 13:05 → d0 14:20; gold 30 hp 77 xp 110 lvl 2 → gold 30 hp 77 xp 110 lvl 2; present []
**Player's next observation:** —

