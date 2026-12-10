# Digest 20261210-215849Z-nt_d_hunt_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Rogue as my base class.
*HUD:* {"steps":[],"looks":[{"hud":["base_class=Rogue"],"steps":[{"step":"base_class=Rogue","ok":false,"problem":"no such control on the screen"}],"note":"\"base_class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Pick Rogue in the creation menu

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Razor Cut and Evasive Step as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish character creation with two Rogue pool skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1)…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk from the roadside into Alderwatch and head to the Adventurers' Guild to register as a new adventurer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter Alderwatch and find the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I walk from the roadside into Alderwatch"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","quote":"head to the Adventurers' Guild"},{"seq":3,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. REGISTERS, when he reaches the Guild hall — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never g…

**Narrator:** The road into Alderwatch ran between low hedgerows and drainage ditches, and the morning traffic thickened as it went: carts of alder logs, a drover's geese, two women with baskets of dark-dyed cloth balanced on their hips. The west gate stood open at that hour, a warden leaning on the post beside it, and past it the street smelled of cut wood and wet river stone. Shavings drifted in the gutters. Somewhere a millwheel turned, its creak arriving a half-second behind each stroke.

He followed the traffic toward the marketplace square, where a tiled roof hung out over a wide door and the Guild emblem showed above it — sword and staff crossed behind a round shield, bronze on green, the paint fresh enough to catch the light. A man in leather apron came out backwards, arguing cheerfully with someone inside, then thought better of it and went off toward the tanneries.

Inside, the hall was cooler and smelled of lamp oil and paper. A long counter divided the entry from the working side, where a clerk with ink-stained cuffs was stamping something at a lectern. Behind her, a board of notices stood in a wooden frame, five slips of parchment pinned to it, unread from here. An older adventurer sat on a bench by the wall, cleaning the dirt from his boot-heel with a knife, paying the room no mind.

The clerk looked up, set her stamp down.

"Morning. First visit?" She was already drawing a heavy ledger across the counter. "Registration's a one-time fee — twenty gold. That gets you your plate, your rank, and access to the contracts board, the rolls and our brokerage. We start you at Novice. There's a measuring stone for the registry too — stands to the left there, takes a moment, nothing to it." She turned the ledger around so it faced him, a blank line waiting at the top of the page, and set a nibbed pen beside it.

"Twenty gold, and it's yours for life. Whenever you're ready."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.cull_the_geese_ripping_marsh_hawks_at_millward_ford","title":"Cull the Geese-Ripping Marsh Hawks at Millward Ford","kind":"guild_contract","client":"Millward Ford commons, via the ford keeper","give… · quest.created {"quest":{"id":"quest.break_the_barrow_boars_rooting_ground","title":"Break the Barrow-Boars' Rooting Ground","kind":"guild_contract","client":"Barleyholt farmsteads of the Alderwatch countryside","giver":null,"rank":"No… · quest.created {"quest":{"id":"quest.clear_the_upper_galleries_of_old_crown_catacombs","title":"Clear the Upper Galleries of Old Crown Catacombs","kind":"guild_contract","client":"Temple Wardens of Alderwatch","giver":null,"rank":"Novi… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","title":"Cull one wolf at the roadside verge outside Alderwatch","kind":"guild_contract","client":"Roads Commission of Alderwatch","giver":nul… · quest.created {"quest":{"id":"quest.the_ford_keepers_bell_back_from_the_willows","title":"The Ford Keeper's Bell Back From the Willows","kind":"guild_contract","client":"The ford keeper of Millward Ford","giver":null,"rank":"Novice","…
**World events:** place+ loc.alderwatch.umland.the_commons_and_willow_banks_of_millward_ford (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_commons_and_willow_banks_of_millward_ford","set":{"populations":[{"anchor":"raptor","species":"marsh hawk","levels":[4,7]}]}} · place+ loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland","set":{"populations":[{"anchor":"boar","species":"barrow-boar","levels":[4,7]}]}} · place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.alderwatch.umland.millward_ford (site, parent loc.alderwatch.umland) · moved → loc.alderwatch · time +15 (travel) · moved → loc.alderwatch.guild_hall · time +15 (travel) · entity+ npc.personguild_clerk_a clerk guild clerk with ink-stained cuffs at th per… · scene.entered {"id":"npc.personguild_clerk_a","band":null} · entity.updated {"id":"npc.personguild_clerk_a","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_personguild_clerk_a.occupation.6f12abcf.t3","s":"npc.personguild_clerk_a","p":"occupation","o":"clerk","since":{"turn":3,"minute":570},"until":null,"visibility"…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (The reply has the ledger turned to a blank line and pen set out as if Alaric were about to sign, though his registration); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.personguild_clerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** An OVERREACH retell is available from the last turn; registration itself not yet confirmed.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I pay the twenty gold fee and sign the ledger, then touch the measuring stone to complete my registration.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Adventurers' Guild

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I pay the twenty gold fee"}}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I pay the twenty gold fee"},"quote":"I pay the twenty gold fee"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** Twenty gold crossed the counter in two stacks of ten, and the clerk counted them with a thumb's quick motion before sweeping them into a drawer that ran the width of the desk. The pen scratched through the ledger — name, hall, a registry number she read aloud once to confirm the spelling — and then she tipped her head toward the left wall.

The measuring stone stood waist-high on a carved plinth, a palm-sized crystal set flush in grey slate, older than the shelf it sat on. He laid his hand on it. For a heartbeat the crystal stayed cold and dead, then a pale glow crawled up under its surface, felt more than seen, like standing on the near bank of a deep river. It faded. A soft chime, two notes, and the clerk was already looking up from her side of the ledger.

"F. That's your starting strength — it's our own scale here, separate from what the Guild gives you." She dipped the pen again, wrote one line under his name, then reached beneath the counter and brought up a plate of dark steel, palm-sized, the sword-and-staff emblem stamped bright on its face. **NOVICE**, in clean punchwork. She turned it over and pressed it briefly against a wax seal on the desk; when it came up, the back carried his name, *Alderwatch hall*, and a registry number, the rim plain, not a notch on it yet.

"Yours for life." She slid it across. "Dark green board's the Novice work — contracts rank Novice and below, so nothing on the wrong side of it should kill you if you're sensible. Weigh each notice yourself. The Guild posts what's asked; it doesn't promise it's easy."

She was already drawing the ledger back to her side, but paused with her stamp in hand. "Welcome to the hall, Rogue. Board's behind me when you want a look."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.personguild_clerk_a","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":570} · knowledge.gained {"who":"npc.personguild_clerk_a","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":570} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I pay the twenty gold fee and sign the ledger, then touch the measuring stone to complete my registration.\"","who":… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1903,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.personguild_clerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I step up to the board and read the five notices, looking for a monster or pest-hunt contract suitable for a Novice.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Choose a novice hunting contract from the Guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I step up to the board and read the five notices, looking for a monster or pest-hunt contract suitable for a Novice"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Geese-Ripping Marsh Hawks at Millward Ford** (2) · counts: grown hawk kind, level 4+, killed in his fights anywhere in Alderwatch countryside · 2 kills total · report…

**Narrator:** The board stood in its green-painted frame, five slips pinned under brass heads, and the parchment carried the faint sweet smell of the light enchantment that made every Guild slip the same — the same border, the same emblem stamped small in the corner, whatever the work asked. He read them through twice.

Two were culling work out in the farm country: hawks at Millward Ford, two of them, and boars at the old barrow field — three. Both notices were frank about the quarry being grown beasts, past the size of anything a first-day blade should count on. A third asked for a single wolf on the roadside verge he'd walked in from that same morning — small pay, small work, but written plainly enough for a first contract. The fourth wanted the upper galleries of the Old Crown Catacombs cleared, temple wardens' name on it, and a warning line at the bottom about going down alone. The fifth wasn't a hunt at all: a brass warning bell lost at Millward Ford since the flood, last seen somewhere in the willows, recovery pay at ninety-five.

Behind him, the clerk had come out from the counter to refill a lamp and paused on her way past, reading over his shoulder with the ease of someone who'd read the board a hundred times.

"Slow week," she said. "Millward's got two postings up, as you see — keeper's a nervous sort since the flood. Wolf notice's the least of them, if you want to see what the work feels like before you take on a barrow-boar." She straightened the lamp glass and moved on. "Take any that interests you to the desk and I'll make it active. You'll want to know it's yours before you go."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.personguild_clerk_a","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_the_geese_ripping_marsh_hawks_at_millward_ford","quest.break_the_barrow_boars_rooting_ground","quest.clear_the_upper_galleries_of_old_crown_catacombs","q…
**World events:** place.updated {"id":"loc.alderwatch.umland.the_commons_and_willow_banks_of_millward_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Geese-Ripping Marsh Hawks at Millward Ford"… · place.updated {"id":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Break the Barrow-Boars' Rooting Ground","… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Upper Galleries of Old Crown Catacombs","turn":5,"minute":570}} · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one wolf at the roadside verge outside Alderwatch","tur… · place.updated {"id":"loc.alderwatch.umland.millward_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Ford Keeper's Bell Back From the Willows","turn":5,"minute":570}} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I step up to the board and read the five notices, looking for a monster or pest-hunt contract suitable for a Novice… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persis…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.personguild_clerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** Registration was confirmed by purchase; the wolf contract is level 1, best fit for a novice.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via mixed):** I take the wolf cull notice to the clerk and ask her to make it active for me.
*HUD:* {"steps":[{"step":"quest:quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","ok":true}],"looks":null,"problem":null}
*intent:* Accept the wolf hunt contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","quote":"I take the wolf cull notice to the clerk and ask her to make it active for me"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one wolf at the roadside verge outside Alderwatch" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's wolf at the roadside verge outside Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** Write the acceptance, the slip, terms as story.The clerk took the slip from him — the wolf notice, its parchment gone soft at the corners from being handled — and laid it flat on the counter. She opened the ledger to a fresh page, wrote his registry number beside the contract's, then pressed the Guild's wax stamp down on the slip's seal. When she lifted it, the emblem in the wax had taken the ink, and she blew on it once, briefly, out of habit more than need.

"There." She slid the slip back across the counter. "It's yours now — logged active under your name. Bring the slip back here when the work's done, seal turned to READY, and the desk pays out thirty gold. No trophy wanted, nothing to carry back but the slip itself." She capped the stamp. "Wolf was seen on the verge you'd have come in by, the western road, dusk before last. Keeper at the ford says it took a goose from his pen and went back toward the trees. Grown one, by the tracks — not a young rangy thing. Take it sensible."

The old adventurer on the bench had stopped cleaning his boot to watch the stamping, and now put the knife away and spat into a spittoon by the wall, unhurried.

The slip lay on the counter between them, the seal still faintly warm.30 gold on turn-in, ink and wax, nothing else. The morning was still out there past the door, the western road he'd walked in on, and the desk had nothing more to say about it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","name":"Guild contract slip: Cull one wolf at the roadside verge outside Alderwatch","kind":"document","stack":false,"qty":1,"unit":null,"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","s":"pc","p":"accepted_contract","o":"Cull one wolf at the roadside verge outside Alderwatch","since":{"turn":6,"minute":570},"un… · knowledge.gained {"who":"npc.personguild_clerk_a","about":"f.pc.accepted.quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","stance":"knows","source":"witnessed","turn":6,"minute":570} · REJECTED person.new:ambient  · scene.awareness {"id":"npc.personguild_clerk_a","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the wolf cull notice to the clerk and ask her to make it active for me.\"","who":["pc"],"about":["npc.person… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6019,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.personguild_clerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** Wolf contract confirmed ACTIVE in HUD; reward 30 gold on turn-in.

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I thank the clerk and head west along the road out of Alderwatch toward the roadside verge, watching for wolf tracks as I go.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the wolf hunt area and scout the verge

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","quote":"I thank the clerk and head west along the road out of Alderwatch toward the roadside verge, watching for wolf tracks as I go"}]]
**Engine lines to narrator:** 1. GOES — to the roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gate road ran him out through Alderwatch's western arch under the portcullis's shadow, past a wallow of cart traffic and the smell of the tanneries, and then it was field country. Limestone walls ran the road on either side, split and patched, with arms carved over the odd gatehouse — a plough here, a heron there — and the morning still held its coolness under thin cloud. A woman driving two geese ahead of her on a string pulled them close to the wall and watched him pass, and took the string up short when she saw the dagger at his belt. Otherwise the road gave him cows, a distant harvest already cut, and the sound of the ford somewhere ahead, water over stones.

An hour of it, easy walking, and the verge began where the walls gave out and the trees came down to within a dozen strides of the road's edge. Willows first, then darker timber behind. He watched the ground as he went, and the ground answered soon enough: a gap in the verge-side sward where something heavy had pushed through, and deeper on, pressed into the damp leaf-mold under the willows, the prints themselves — dog-shaped but wider, the size of a man's spread hand, claws dimpled ahead of each toe. Old enough to have lost their edges, not so old as the last rain. They ran along the verge a little way and went into the trees.

The goose-pen smell wasn't there anymore, but the keeper's story was: a scatter of white feathers by the wall-gap, blown to the rearmost fence posts, and one pen rail newer than its neighbors, pale where the mending was.

The trees held still. A chaffinch somewhere worked through its four notes and stopped. And then, deeper in, between the trunks, a shape that had been part of the shadow resolved and wasn't: grey-brown, low, level-eyed, standing just inside the tree line with its head low and its ears forward, watching him back. Grown, as promised — no rangy yearling but a solid, big-footed animal, twenty-some paces off and perfectly still, the way a thing stands when it has already been watching for a while.

The verge was his. The wolf hadn't moved.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.personguild_clerk_a","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"known":"visited","visited":{"turn":7,"minute":570}}} · time +60 (travel) · entity+ mon.wolf_verge_alpha grown grey-brown wolf, low head, ears fo wolf_verg… · scene.entered {"id":"mon.wolf_verge_alpha","band":null} · entity.updated {"id":"mon.wolf_verge_alpha","set":{"habitat":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","life_stage":"adult"}} · entity.updated {"id":"mon.wolf_verge_alpha","set":{"threat":false}} · entity.updated {"id":"mon.wolf_verge_alpha","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"… · scene.position {"id":"mon.wolf_verge_alpha","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.wolf_verge_alpha","level":"aware"} · fact.asserted {"fact":{"id":"f.t7.m14.d6_4.1","s":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","p":"wolf_sign","o":"old wide wolf tracks along the verge running into the trees under the willows","since":{"turn":7,"min… · thread.set {"thread":{"id":"thread.t7.1","text":"a scatter of white feathers and a newly mended pen rail mark where the wolf struck the goose pen at the wall-gap","kind":"sign","status":"open","si…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 09:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["grown grey-brown wolf, low head, ears fo*[mon.wolf_verge_alpha]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via mixed):** I ready my blade and begin the fight, watching the wolf for its first move.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Engage the wolf in combat

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.wolf_verge_alpha","sprint":null,"quote":"I ready my blade and begin the fight, watching the wolf for its first move"}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf A (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The dagger came out of his belt with a small whisper of leather, and he brought his grip up and his weight low and took one long step off the verge, onto the soft ground under the willows. Twenty paces became ten.

The wolf's answer was to lower its head further, and its lips drew back off its teeth — not a growl he could hear so much as one he could see, the slow working of the jaw, the ears folding half back. Its hindquarters gathered. Grass shifted where a hind paw slid a hand's width for purchase, and the animal's weight came forward onto its shoulders like a bow bending.

Ten paces of torn leaf-mold lay between them, and the wolf was done holding still.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.wolf_verge_alpha","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":630,"text":"the roadside verge outside Alderwatch: {pc}: \"I ready my blade and begin the fight, watching the wolf for its first move.\"","who":["pc"],"about":["mon.wolf_ve… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":922,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["grown grey-brown wolf, low head, ears fo*[mon.wolf_verge_alpha]"]
**Player's next observation:** Combat panel not yet opened; using the HUD control to start the exchange.

## Turn 9 (chat 17/18, reply: system)
**Player (via mixed):** I strike at the wolf as it lunges, keeping my blade low and sidestepping its charge.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Attack the wolf with my dagger as it closes in

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.wolf_verge_alpha","quote":"I strike at the wolf as it lunges, keeping my blade low"},{"seq":2,"type":"use_skill","skill":"rogue.evasive_step","target":null,"quote":"sidestepping its charge"}]]
**Engine lines to narrator:** 

**System reply:** ```
Wolf A is at SHORT; Basic Attack reaches ENGAGED at most and no movement was declared with it (step closer first)
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["grown grey-brown wolf, low head, ears fo*[mon.wolf_verge_alpha]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I close the remaining distance to ENGAGED, dagger up, and strike at the wolf as it comes.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":[{"hud":["action-send","atmo:mute"],"steps":[{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Open the combat panel and step in to attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.wolf_verge_alpha","sprint":null,"quote":"I close the remaining distance to ENGAGED"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.wolf_verge_alpha","quote":"strike at the wolf as it comes"}]]
**Engine lines to narrator:** 

**Narrator:** The wolf closed the gap in three bounds and came in low. Its jaws hit his forearm as his dagger came up — teeth through the sleeve, heat and pressure, a wrench that took his weight sideways and dragged a grunt out of him. He gave the arm, turned with the pull rather than against it, and drove the dagger's point down into the muscle over its shoulder. Steel went in deep and tore coming half back out; the wolf's whole near side shuddered and it lost its grip to spin free.

Blood streaked dark over the grey of its foreleg. It came back anyway, faster and uglier, a lower snap that caught his thigh above the knee and squeezed — another line of fire — before he stamped on its hind paw and it broke away again.

They stood a stride apart now, both breathing hard. The wolf's head had dropped on the wounded side, its lips still peeled off its teeth, breath sawing through them. Its hindquarters were no longer gathering; the animal held itself on three sound legs and one that wanted to fold, and something in its eyes had changed — the watching had gone out of it, and what was left stood its ground because it had none to give up.

He had taken its measure in the exchange: one more clean hit. One more hit and it was his.

The dagger was wet to the guard. His arm and his thigh burned where the teeth had gone through cloth, and the smell of the blood — his and its — hung in the cool under the willows. The wolf swayed where it stood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t9","phase":"ACTIVE","round":2,"order":["mon.wolf_verge_alpha","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,… · resource.changed {"id":"pc","resource":"hp","value":66} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1173,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 66 xp 0 lvl 1; present ["grown grey-brown wolf, low head, ears fo*[mon.wolf_verge_alpha]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I finish the swaying wolf with one more Basic Attack.
*HUD:* {"steps":[{"step":"action-send","ok":true}],"looks":[{"hud":["action:send"],"steps":[{"step":"action:send","ok":false,"problem":"no such control on the screen"}],"note":"\"action:send\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["action:send","select-skill:rogue.basic_attack"],"steps":[{"step":"action:send","ok":false,"problem":"no such control on the screen"}],"note":"\"action:send\" is no control on the screen (use only the keys listed); nothing was sent…
*intent:* Kill Wolf A and complete the contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.wolf_verge_alpha","quote":"I finish the swaying wolf with one more Basic Attack."}]]
**Engine lines to narrator:** 

**Narrator:** He stepped in as the wolf gathered what was left of itself, and the dagger went in under the ribs and up. The animal took it standing, one full-body shudder, then its legs went and it settled onto the leaf-mold with a sound like a saw giving out. Its head dropped. The hind leg that had been holding it kicked twice at nothing and was still.

Then the willows were just willows, and the chaffinch started up again somewhere like nothing had happened.

He stood a moment getting his breath. Blood on his sleeve, blood drying tacky on his thigh where the teeth had gone through; the cuts beneath were punctures, ugly but shallow, the kind that would stiffen on the walk back. The wolf was a big one up close, bigger than it had looked in the shadows, its coat rough and grey-brown with winter coming in at the roots.

The pelt and the fangs were already taken care of, folded away without him bending — the work of the fight's ending, nothing more. A smear of blood on his hand, his own, from gripping the wet hilt.

The verge was quiet. Down toward the road the goose feathers still scattered by the wall-gap, and the ford muttered on over its stones. The tracks that had run along the verge into the trees ended here, at the wolf that made them.

Sun was climbing past the thin cloud. Alderwatch lay an easy hour back east, and the contract slip in his pouch bore its Guild seal, ready to be turned in whenever he stood at a front desk again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.wolf_verge_alpha","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Wolf A 60)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t9","key":"fight:enc.t9:rogue.basic_attack"} · encounter.ended {"id":"enc.t9","summary":{"defeated":["mon.wolf_verge_alpha"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":1… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loot","encounter":"enc.t9… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loot","encounter":"enc.t9… · quest.ready {"id":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","note":"The wolf was finished with a final Basic Attack; it lies dead at the verge."}
**World events:** fact.asserted {"fact":{"id":"f.mon.wolf_verge_alpha.status.t10","s":"mon.wolf_verge_alpha","p":"status","o":"dead","since":{"turn":10,"minute":630},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.wolf_verge_alpha.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":630} · memory.recorded {"memory":{"id":"m.enc.t9","turn":10,"minute":630,"text":"Fight at the roadside verge outside Alderwatch: {pc} (Basic Attack) vs the grown grey-brown wolf, low head, ears fo — killed.","who":["pc","mon.wolf_verge_alpha"]… · entity.updated {"id":"mon.wolf_verge_alpha","set":{"looted":"enc.t9"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1590,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 66 xp 0 lvl 1 → gold 30 hp 66 xp 60 lvl 1; present ["grown grey-brown wolf, low head, ears fo*[mon.wolf_verge_alpha dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I head back east along the road to Alderwatch and turn the wolf contract in at the Adventurers' Guild front desk for the reward.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return to Guild and turn in the contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head back east along the road to Alderwatch"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","partial":null,"quote":"turn the wolf contract in at the Adventurers' Guild front desk for the reward"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Cull one wolf at the roadside verge outside Alderwatch": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The road east was an hour of sun through thin cloud and the stiffening walk he had predicted; by the time the wall-gap came up on his right, goose feathers still wicking in the ditch, his thigh was setting its pace for him. A carter on the way in nodded at his bloody sleeve and asked nothing.

Alderwatch took him in with its midmorning noise — the bell over the tanner's row marking the half-hour, the smell of bread off a baker's door, two boys driving a pig ahead of them by main force. Inside the Guild hall the morning crowd had thinned; a pair of adventurers sat over maps at the long table, and the clerk with the ink-stained cuffs was at her place behind the counter, ruling something in a ledger.

She saw him coming and set the pen down. The contract slip came out of his pouch still bearing its READY seal, and she ran her thumb over it, looked at him — the sleeve, the damp dark streak on his trousers — and looked back at the seal.

"Verge wolf," she said. "Grown one, by the sign of you."

Her pen moved through three lines. She counted the reward out onto the counter in flat rounds of gold, thirty of them in a short stacked column, and slid the little hand-bell at her elbow a foot sideways without ringing it.

"That closes it. You'll want those teeth seen to before night — punctures go bad quicker than cuts." The slip went into her drawer, done with. "Board's got fresh work if you're for more."

She was already reaching for the next ledger as she said it, and the hall went on around him: the map pair arguing in low voices over a route west, the door swinging behind somebody new coming in with road dust on their boots. The gold sat in a neat pile on the counter before him, his to scoop.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Cull one wolf at the roadside verge outside Alderwatch","quest":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Cull one wolf at the roadside verge outside Alderwatch","quest":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","s":"pc","p":"completed_contract","o":"Cull one wolf at the roadside verge outside Alderwatch","since":{"turn":11,"minute":690},… · REJECTED coin.gift:guild_payout  · scene.entered {"id":"npc.personguild_clerk_a","band":null} · memory.recorded {"memory":{"id":"m.t11.m24.d5_2.1","turn":11,"minute":690,"text":"The clerk warned him to have the bite marks seen to before night.","who":["npc.personguild_clerk_a","pc"],"witnesses":["pc","npc.personguild_clerk_a"],"se… · scene.awareness {"id":"npc.personguild_clerk_a","level":"aware"} · knowledge.gained {"who":"npc.personguild_clerk_a","about":"f.pc.completed.quest.cull_one_wolf_at_the_roadside_verge_outside_alderwatch","stance":"knows","source":"witnessed","turn":11,"minute":690} · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":690,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I head back east along the road to Alderwatch and turn the wolf contract in at the Adventurers' Guild front desk … · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3818,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:30 → d0 11:30; gold 30 hp 66 xp 60 lvl 1 → gold 60 hp 66 xp 75 lvl 2; present ["clerk[npc.personguild_clerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I scoop up the gold and tell the clerk, "The board, then — anything with claws or fangs suits me. Which of these is it?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Check the fresh board offers

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The gold went into his pouch a handful at a time, thirty rounds, a weight that pulled the drawstring tight. The clerk tipped her head at the far wall.

"Board's there. Read them yourself — I don't guess for folk."

The board stood where the hall light fell on it through the tall window, papers pinned in two rows. The map pair's argument droned on behind him. He ran his eye down the notices.

**Cull the Geese-Ripping Marsh Hawks at Millward Ford** — reward 40 gold · Marsh hawks at the ford take geese off the water; cull them at the nesting stands in the reed beds.

**Break the Barrow-Boars' Rooting Ground** — reward 35 gold · Old boars have taken to rooting out a barrow field east of the river; drive them off or kill them, and the farmer's barley gets a chance.

**Clear the Upper Galleries of Old Crown Catacombs** — reward 45 gold · The temple wardens want the upper burial galleries culled of restless dead; Rank F–E, an hour's ride west.

**The Ford Keeper's Bell Back From the Willows** — reward 20 gold · The ford keeper's bit bell was cut down by parties unknown and carried into the willow brake; fetch it back, by strength or by cunning.

"Claws and fangs," the clerk said from her counter, not looking up from her ledger, "that's the hawks or the boars. Catacombs are claws, after a fashion, but dead ones — temple work, deeper rank. The bell's no beast at all, unless the river's grown teeth lately." Her pen paused. "Hawks is for Millward Ford way — half a day out, reed beds. Boars is nearer, and boars is meaner."

She let that stand and went back to her ruling line.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t12.m26.d5.1","s":"npc.personguild_clerk_a","p":"manner","o":"curt, terse — points folk at the board and won't guess for them","since":{"turn":12,"minute":690},"until":null,"visibility":"public","importa… · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":690,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I scoop up the gold and tell the clerk, \"The board, then — anything with claws or fangs suits me. Which of these… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3211,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:30 → d0 11:30; gold 60 hp 66 xp 75 lvl 2 → gold 60 hp 66 xp 75 lvl 2; present ["clerk[npc.personguild_clerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** I take the barrow-boars contract — nearer, and claws or fangs suit me fine.
*HUD:* {"steps":[{"step":"quest:quest.break_the_barrow_boars_rooting_ground","ok":true}],"looks":null,"problem":null}
*intent:* Accept the boar contract from the board

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.break_the_barrow_boars_rooting_ground","quote":"I take the barrow-boars contract — nearer, and claws or fangs suit me fine."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Break the Barrow-Boars' Rooting Ground" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 kills — counts: grown barrow-boar kind, level 4+, killed in his fights anywhere in Alderwatch countryside; the notice's barrow-boar at the old barrow field on the south edge of the ploughland is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (160 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The boars, then." He carried the notice back to the counter.

The clerk took it, read it over though she had plainly read it before, and pulled the ledger toward her. Pen through three lines again, the date beside them, and she reached under the counter for a fresh slip — this one longer than the wolf's, its seal blank.

"Break the Barrow-Boars' Rooting Ground. Three of the grown kind, killed, or driven off so they stop rooting — most folk kill them, since driven boars have a way of coming back by August." She pressed the seal down and the wax took the Guild's mark. "Sixty from the deposit's already with us; the rest waits on the farmer's word when you close it. Total's one hundred sixty."

She handed the slip across and her pen went back to work.

"Field's south edge of the ploughland, east side of the river. Old burial barrows there — the boars root the earth between them, and it's the barley the farmer minds." She glanced up once, brief. "They're not wolves. A big tusker opens a leg, and they don't run when the sounder's with young. Won't guess more than that."

Somewhere behind him the door swung again and cold road air moved through the hall. The slip sat in his hand, seal still warm from her thumb, and the midmorning light was already tilting toward noon across the floorboards.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.break_the_barrow_boars_rooting_ground","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.break_the_barrow_boars_rooting_ground","name":"Guild contract slip: Break the Barrow-Boars' Rooting Ground","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.break_the_barrow_boars_rooting_ground","s":"pc","p":"accepted_contract","o":"Break the Barrow-Boars' Rooting Ground","since":{"turn":13,"minute":690},"until":null,"visibility":"public",… · knowledge.gained {"who":"npc.personguild_clerk_a","about":"f.pc.accepted.quest.break_the_barrow_boars_rooting_ground","stance":"knows","source":"witnessed","turn":13,"minute":690} · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":690,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the barrow-boars contract — nearer, and claws or fangs suit me fine.\"","who":["pc"],"about":["npc.persong… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1585,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:30 → d0 11:30; gold 60 hp 66 xp 75 lvl 2 → gold 60 hp 66 xp 75 lvl 2; present ["clerk[npc.personguild_clerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** Contract requires 3 grown boars, level 4+, and I am only level 2 — the clerk warned they are dangerous.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I leave Alderwatch by the south edge of the ploughland and head for the barrow field on the east side of the river, scouting for fresh boar sign as I go.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the boar contract area and scout

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland","quote":"I leave Alderwatch by the south edge of the ploughland and head for the barrow field on the east side of the river"},{"seq":2,"type":"activity","kind":"search","what":"fresh boar sign","minutes":null,"until":null,"quote":"scouting for fresh boar sign as I go"}]]
**Engine lines to narrator:** 1. GOES — to the old barrow field on the south edge of the ploughland: he arrives at the old barrow field on the south edge of the ploughland (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the old barrow field on the south edge of the ploughland. / 2. SEARCHES fresh boar sign for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 78) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The south road out of Alderwatch ran between hedges just beginning to green, and the ploughland opened beyond them in long brown ridges, the barley of the notice still a field ahead of its sowing. A crow worked the furrows at its leisure. Once he passed a woman driving a donkey cart the other way, and she gave him the look strangers were given — a glance at the weapons, then the road again — and was gone.

The river showed itself in slivers through the east-bank willows. Where the ferry track bent down to a landing there was a crossing, a flat-bottomed punt on a rope, nobody at it; further on the ground rose into a low shoulder of unploughed grass, and the shoulder was dotted with mounds.

The barrow field, then. Old earthworks, waist-high, some crowned with thorn, the grass over them coarser than the surrounding turf. And the grass on the south side was torn — not fresh. Old rootings, weeks past, the turned earth weathered grey, the hoof-marks softened with rain. A wallow among the barrows held rainwater and a skin of duckweed.

He worked south along the field edge with the light behind him, reading the ground as he went. It stayed old. The rootings all carried the same weathered look; the tracks in the mud of the wallow had dried through their edges and gone indistinct; nothing anywhere showed the sheen or the smell or the freshly cut edge of boar work from this week. He crossed twice more among the barrows and the ground kept its silence. Whatever had rooted here had gone elsewhere, and it had gone some while ago.

The midday sun stood high over the mounds, and the field held nothing moving but a hare that raced off over the crest of the largest barrow and vanished.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"fresh boar sign","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":78,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge…
**World events:** moved → loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland · place.updated {"id":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland","set":{"known":"visited","visited":{"turn":14,"minute":690}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t14.m30.d3.1","s":"the old barrow field on the south edge of the ploughland","p":"rootings","o":"old, weeks past; no fresh boar sign anywhere in the field","since":{"turn":14,"minute":750},"until":null,"… · thread.set {"thread":{"id":"thread.t14.1","text":"Whatever rooted the barrow field has gone elsewhere some while ago; the boars are not at the field now","kind":"mystery","status":"open","since":{"turn":14,"minute":750},"updated":{… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":770,"text":"the old barrow field on the south edge of the ploughland: {pc}: \"I leave Alderwatch by the south edge of the ploughland and head for the barrow field on the … · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1355,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland","atName":"the old barrow field on the south edge of the ploughland","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland (the old barrow field on the south edge of the ploughland < Alderwatch countryside); d0 11:30 → d0 12:50; gold 60 hp 66 xp 75 lvl 2 → gold 60 hp 66 xp 75 lvl 2; present []
**Player's next observation:** Boars are not at the barrow field; contract counts kills anywhere in the countryside. Reported level 4–7 exceeds my level 2 — risky.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** The sign here is all weeks old — the sounder has moved on. I check the travel tab for other places around the Alderwatch countryside where boars might be rooting now.
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* Find where the boars went

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The slip in his pouch told him nothing about where the boars had gone; the Guild had said "east of the river" and no more. There was no ledger of beast movements, no map in his pack. What he had was the contract's own logic: the rooting ground was here, and the barley was here, and it was the farmer of that barley who had carried the complaint to the Guild in the first place.

The farmhouse showed itself on the ploughland's near side when he turned back — a low stone longhouse with a barn roofed in thatch going thin along one slope, a dog yard, a woodpile. Smoke from the chimney. Fields of ploughed earth running down to the road, the boundary hedge to the barrow field thrown across in a gap where the turf had been broken and trampled flat, and beyond the gap the damage the notice had complained of: the corners of the nearest barley strip stripped and churned where the mounds came close, the ground black and rooted over, though that too was old ground now.

No one was in the yard. Somewhere behind the longhouse came the slow knock of someone splitting wood, unhurried, an axe and a rest between strokes, and the dog in its yard lifted its head once at the fence line and put it down again.

Midday light lay flat over the whole valley. The old signs among the barrows said the sounder had not been here in weeks, and the road, the farmhouse and the splitting axe were the only things the field had to show him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field (site, parent loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland) · place.updated {"id":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field","set":{},"report":{"by":null,"how":"seen","where":null,"turn":15,"minute":770}} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":770,"text":"the old barrow field on the south edge of the ploughland: {pc}: \"The sign here is all weeks old — the sounder has moved on. I check the travel tab for other … · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1900,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland","atName":"the old barrow field on the south edge of the ploughland","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland (the old barrow field on the south edge of the ploughland < Alderwatch countryside) → loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland (the old barrow field on the south edge of the ploughland < Alderwatch countryside); d0 12:50 → d0 12:50; gold 60 hp 66 xp 75 lvl 2 → gold 60 hp 66 xp 75 lvl 2; present []
**Player's next observation:** Boars absent from the barrow field despite the contract's wording — need a current location; contract counts kills anywhere in the countryside.

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I walk to the longhouse and call out to the man splitting wood behind it: "Morning — I'm from the Guild, about the boar contract. Your barley field's empty; they've rooted it weeks ago and moved on. Any idea where the sounder went?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the farmer where the boars went now

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field","quote":"I walk to the longhouse"}]]
**Engine lines to narrator:** 1. GOES — to the farmer's longhouse by the barrow field: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The dog stood up when Alaric came through the gate and gave two flat barks toward the yard, and the axe stopped. Boots on gravel behind the longhouse, and a man came round the corner wiping his hands on his apron — broad through the shoulders, fifty-odd, grey at the temples, an old scar worked into the knuckles of his right hand.

"Guild, is it." He looked at the plate, then at Alaric's face. "You're the second this week. First one took a look at the field and went home."

Alaric gave him the state of it: the field empty, the rooting weeks old, the sounder gone. The farmer heard it through with his jaw set, then spat past the corner of the house.

"Aye, that'd be right. They cleared off after the last full moon — that'd be near a month now." He nodded back the way Alaric had come. "That's why the chopping's thin out there, you'll have seen it. I'd stopped wasting the seed on churned ground."

He leaned the axe against the wall and folded his arms.

"Where'd they go, then. That I can tell you and it's worth the telling." He pointed west, past the river, up the valley. "Holleran's meadow, upriver a mile or so — there's an old orchard gone wild under the hill there, apples nobody picks since Holleran died. Wife of the ferryman's seen them come down to the water at dusk to drink. Sows with young among them, she said." He rubbed at the scar on his knuckles. "So mind yourself. A sounder with piglets in it won't run from a man the way a lone boar does."

He looked back at the stripped barley corner, then at Alaric again.

"You'll want them dead, I'd wager, else come August they'll be back on my corners like as not. The Guild pays on the kill, I'm told. Field's yours to work however you mean to work it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.break_the_barrow_boars_rooting_ground","objective":"locate the barrow-boar sounder","status":"done"}
**World events:** REJECTED fact:engine_owned_fact  · moved → loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field · place.updated {"id":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field","set":{"known":"visited","visited":{"turn":16,"minute":770}}} · time +15 (travel) · entity+ npc.farmerbarrowfield farmer broad-shouldered man, fifty-odd, grey at fa… · scene.entered {"id":"npc.farmerbarrowfield","band":null} · fact.asserted {"fact":{"id":"f.npc_farmerbarrowfield.occupation.bb16fe41.t16","s":"npc.farmerbarrowfield","p":"occupation","o":"farmer","since":{"turn":16,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,… · entity+ mon.dogbarrowfield brown working dog, gave two flat barks a dog.barro… · scene.entered {"id":"mon.dogbarrowfield","band":null} · entity.updated {"id":"mon.dogbarrowfield","set":{"habitat":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland","life_stage":"adult"}} · entity.updated {"id":"mon.dogbarrowfield","set":{"threat":false}} · entity.updated {"id":"mon.dogbarrowfield","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","dama… · place+ loc.alderwatch.umland.hollerans_meadow_with_the_wild_orchard_under_the_hill (site, parent loc.alderwatch.umlan…
**Turn end:** {"at":"loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field","atName":"the farmer's longhouse by the barrow field","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland (the old barrow field on the south edge of the ploughland < Alderwatch countryside) → loc.alderwatch.umland.the_old_barrow_field_on_the_south_edge_of_the_ploughland.the_farmers_longhouse_by_the_barrow_field (the farmer's longhouse by the barrow field < the old barrow field on the south edge of the ploughland); d0 12:50 → d0 13:05; gold 60 hp 66 xp 75 lvl 2 → gold 60 hp 66 xp 75 lvl 2; present ["farmer[npc.farmerbarrowfield]","brown working dog, gave two flat barks a*[mon.dogbarrowfield]"]
**Player's next observation:** —

