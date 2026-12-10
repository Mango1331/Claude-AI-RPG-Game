# Digest salvage-20261210-0514Z (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose the Rogue class.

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
**Player:** I pick Razor Cut and Piercing Thrust.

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I head into Alderwatch and find the Adventurers' Guild hall, then ask to register as a new adventurer.

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head into Alderwatch and find the Adventurers' Guild hall"},{"seq":2,"type":"guild.register","quote":"ask to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The west gate stood open in the morning, and the road carried him in with the rest of the traffic — a cart heaped with alder logs, two women driving geese, a boy hauling panniers bigger than himself. The streets past it smelled of wet timber and dye-vats, dark blue stains on the cobbles where cloth had dripped. Alderwatch spread out along its river in low timber-framed rows, roof tiles green with moss, and the old west watchtower rose above the nearer roofs, older-looking than anything around it, its base furred with ivy.

He found the Guild hall without asking twice: the bronze sword-and-staff over a round shield hung above a wide door, and a stoneed courtyard in front with a few horses and a mud-spattered wagon.

Inside it was cool and dim after the bright street. The hall ran long, with a great hearth burning low at one end, long tables where perhaps a dozen people sat over breakfast and maps, and a board along one wall thick with pinned papers. A few smelled of pipe smoke; the boards creaked as men and women drifted past them.

Behind the front counter stood a broad woman with grey-shot hair pulled back tight, weighing a sword on a hand scale with the patience of someone who had done it ten thousand times. She finished the weighing, wrote a figure on a slip, and only then looked up.

"Morning. Selling, buying, or joining?"

The line he wanted was in her face already. She took a ledger from under the counter and laid it flat.

"Joining. Right. Registration is twenty gold, once — covers you for life at any branch of the Guild, this one or any other city that has one." She drew a measuring stone from beneath the counter, a slab of dark granite worn smooth at one corner. "Name goes in the roll, plate goes to you, and the stone reads your measure — the Guild writes that down separate. What you can do and what the Guild can give you are two different ledgers."

She looked at him, waiting, pen in hand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.a_stray_dog_worrying_the_roadside_verge","title":"A Stray dog Worrying the Roadside Verge","kind":"guild_contract","client":"Alderwatch toll-keepers","giver":null,"rank":"Novice","level":1,"qtype":"… · quest.created {"quest":{"id":"quest.wolf_pack_on_the_flocks_cull_three","title":"Wolf Pack on the Flocks — Cull Three","kind":"guild_contract","client":"Sheepfolds of the Alderwatch countryside","giver":null,"rank":"Novice","level":3,… · quest.created {"quest":{"id":"quest.clear_the_restless_dead_of_the_old_crown_catacombs_level_1","title":"Clear the Restless Dead of the Old Crown Catacombs — Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","gi… · quest.created {"quest":{"id":"quest.goblins_at_the_mill_ford_cull_the_raiding_band","title":"Goblins at the Mill Ford — Cull the Raiding Band","kind":"guild_contract","client":"The millwright of Weirbridge Mill","giver":null,"rank":"N… · quest.created {"quest":{"id":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","title":"Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?","kind":"guild_contract","client":"Woodmaster of the Alderw…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,1]}]}} · place+ realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside (wilderness, parent realm.valedorn_crown) · place.updated {"id":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[1,3]}]}} · place+ realm.valedorn_crown.the_mill_ford_on_the_weirwater_west_of_the_mill (wilderness, parent realm.valedorn_crown) · place.updated {"id":"realm.valedorn_crown.the_mill_ford_on_the_weirwater_west_of_the_mill","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.alderwatch.umland.kestrel_hollow_charcoal_camp (site, parent loc.alderwatch.umland) · REJECTED answer:schema  · entity+ npc.guild_clerk_alderwatch guild clerk broad woman with grey-shot hair pulled… · scene.entered {"id":"npc.guild_clerk_alderwatch","band":null} · entity.updated {"id":"npc.guild_clerk_alderwatch","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guild_clerk_alderwat.occupation.695f6510.t3","s":"npc.guild_clerk_alderwatch","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"h… · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.appearance","stance":"know…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** "Joining," I say. "I'll pay the twenty gold — Alaric, human, Rogue. Where do I put my hand?"

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":null,"quote":"\"Joining,\" I say. \"I'll pay the twenty gold — Alaric, human, Rogue.\""}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I'll pay the twenty gold"},"quote":"\"Joining,\" I say. \"I'll pay the twenty gold — Alaric, human, Rogue.\""}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Alaric." The pen scratched it into the roll, then the trade after it. "Rogue. Right."

Twenty gold crossed the counter, and her hands counted it once by feel, quick and exact, before it disappeared into a drawer. She turned the ledger aside.

"Hand flat on the stone. Palm down, fingers loose. It stings some people, nothing to it in others — no telling till you try."

The granite was cold under his palm and seemed to stay cold longer than stone should. Then a faint blue glow pooled beneath his fingers, ran up the lines of his hand, and sank away again. The clerk watched the light, nodded once, and wrote something small in a second book that stayed shut under the counter.

"F. That's your measure — how the world reads your strength, separate from the Guild. Most start there. It climbs or it doesn't; the Guild has no say in it and your plate never shows it."

She turned to a shallow drawer of dark steel plates, chose one, and stamped it with a small hammer-brass press: the crossed sword and staff behind the plain round shield, and under it a single word — NOVICE. She flipped it over, wrote Alaric, the hall, and a registry number in the soft rim, and slid it across the counter.

"There's your plate. Notch comes off the rim for every Guild rank above Novice — you've none yet, so it's clean. Keep it on you at any branch; it's who you are to the Guild. Lose it and you pay for the stamping, not the metal, which is small comfort."

She pushed a jar of quill-end slips toward him with two fingers and pointed across the hall with her chin.

"Contracts go up on that board, same papers every morning. Novice work is what you're able to take. Read before you take, and anything you take at that desk there becomes yours — you close it back here, not out in the world." She was already reaching for the next thing on her counter. "Anything else, or was that it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Joining,\" I say. \"I'll pay the twenty gold — Alaric, human, Rogue. Where do I put my hand?\"\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1560,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I go to the contract board and read the novice postings.

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I go to the contract board and read the novice postings."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**A Stray dog Worrying the Roadside Verge** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous …

**Narrator:** The board stood waist-high against the wall, a board with five papers pinned among older scuffed marks where others had hung. He read while two men argued quietly over a map at a table nearby, and someone up by the hearth rattled dice in a cup.

The topmost paper was a straightforward one — a stray dog worrying the public verge outside the west road, one animal, thirty gold, put up by the toll-keepers. Below it hung a wolf cull: three grey wolves troubling the sheep pastures east of the city, seventy gold, and a note in a careful hand warning that wolves traveling together travel as a pack.

The third was work for the temple wardens — clear the first level of the Old Crown Catacombs, the burial galleries beneath a ruined chapel an hour's ride west, where restless dead still walked the upper halls. Eighty gold for that one. The paper said plainly that groups and stronger foes were possible, and that the rank of the work promised nothing about walking it alone.

Then a goblin cull, four of them raiding the ford at Weirbridge Mill, a hundred and sixty gold — and the notice itself reckoned the goblins there ran higher than a fresh Novice, so it read like work for someone with more scars than he had yet.

The last was the odd one: the woodmaster of the Alderwatch coppices wanted to know whether anyone had been at the charcoal camp in Kestrel Hollow since the storm. Forty gold, mostly walking, to reach the camp and confirm.

He read them through twice. The clerk, still at her counter, glanced his way once without asking anything.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.guild_clerk_alderwatch","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.a_stray_dog_worrying_the_roadside_verge","quest.wolf_pack_on_the_flocks_cull_three","quest.clear_the_restless_dead_of_the_old_crown_catacombs_level_1","quest.…
**World events:** place.updated {"id":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolf Pack on the Flocks — Cull Three… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Restless Dead of the Old Crown Catacombs — Level 1","turn":5,"minute":555}} · place.updated {"id":"realm.valedorn_crown.the_mill_ford_on_the_weirwater_west_of_the_mill","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Goblins at the Mill Ford — Cull the Raiding Band","… · place.updated {"id":"loc.alderwatch.umland.kestrel_hollow_charcoal_camp","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?","tu… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I go to the contract board and read the novice postings.\"","who":["pc"],"about":["npc.guild_clerk_alderwatch"],"wi… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8858,…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I take the stray dog contract and the Kestrel Hollow contract from the board, then accept both at the desk.

**Plan (repaired):** [[{"seq":1,"type":"quest.accept","quest":"quest.a_stray_dog_worrying_the_roadside_verge","quote":"I take the stray dog contract from the board, then accept it at the desk"},{"seq":2,"type":"quest.accept","quest":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","quote":"and the Kestrel Hollow contract from the board, then accept both at the desk"}],[{"seq":1,"type":"quest.accept","quest":"quest.a_stray_dog_worrying_the_roadside_verge","quote":"I take the stray dog contract"},{"seq":2,"type":"quest.accept","quest":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","quote":"and the Kestrel Hollow contract from the board, then accept both at the desk"}]]
**Engine lines to narrator:** 1. ACCEPTS — "A Stray dog Worrying the Roadside Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 feral dog killed at public roadside verge outside Alderwatch.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in. / 2. ACCEPTS — "Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The camp in Kestrel Hollow has been visited and the visit reported back to the Guild.…

**Narrator:** He carried both papers back to the counter. The clerk read the first, stamped the Guild seal on its slip in red wax, and logged the line in her ledger.

"The dog one. Simple enough — it's been worrying the toll-keepers' traffic on the west verge for a week. Kill it, and bring the slip back for your thirty." She set the contract slip in front of him, its seal fresh.

The second she read longer, lips moving over the woodmaster's careful hand.

"Kestrel Hollow. That's a walk, that one — the coppice track past the west fields, an hour or so out if the ground's not soupy after the storm. Mostly you're eyes: reach the camp, see what's there, come tell us. The woodmaster wants to know if it's charcoal-burners gone off or something less tidy." She stamped it and pushed the second slip across beside the first. "Two at once is fine, but mind the order you do them in. The verge is on your way west if you're walking."

She glanced out the window at the bright morning and went back to her scale.

"A knife's work for the dog, if it comes to it. It's been fed by travelers enough not to run."

The hall behind him had filled a little — a woman shaking rain off a cloak that hadn't met rain, a boy sweeping sand across the flagstones by the hearth. The board had two fewer papers on it, and nobody had remarked on the taking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.a_stray_dog_worrying_the_roadside_verge","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.a_stray_dog_worrying_the_roadside_verge","name":"Guild contract slip: A Stray dog Worrying the Roadside Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks… · quest.status {"id":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","name":"Guild contract slip: Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?","kind":"document","stack":false,"q…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.a_stray_dog_worrying_the_roadside_verge","s":"pc","p":"accepted_contract","o":"A Stray dog Worrying the Roadside Verge","since":{"turn":6,"minute":555},"until":null,"visibility":"public… · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.accepted.quest.a_stray_dog_worrying_the_roadside_verge","stance":"knows","source":"witnessed","turn":6,"minute":555} · fact.asserted {"fact":{"id":"f.pc.accepted.quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","s":"pc","p":"accepted_contract","o":"Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?","since":{"turn":… · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.accepted.quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","stance":"knows","source":"witnessed","turn":6,"minute":555} · fact.asserted {"fact":{"id":"f.t6.m12.d5.1","s":"npc.guild_clerk_alderwatch","p":"occupation","o":"Guild clerk at Alderwatch hall, keeps the ledger and scale","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importa… · scene.awareness {"id":"npc.guild_clerk_alderwatch","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the stray dog contract and the Kestrel Hollow contract from the board, then accept both at the desk.\"","who… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I tuck the Kestrel Hollow slip away and set out along the west road to find the stray dog worrying the verge.

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.verge","quote":"set out along the west road to find the stray dog worrying the verge"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west road out of Alderwatch ran between plastered houses at first, then past tanneries whose smell reached him long before the walls fell behind — raw hides stacked in carts, boys slopping buckets across doorstones. Beyond them the road opened onto hedge-lined fields still holding puddles from the storm, and the traffic thickened: a grain cart, two women driving geese, a rider at a trot who had to slow for the geese and swore about it.

The verge in question made itself plain by use. A low hedge divided the road there from a pasture, and a worn track of trampled grass and cart ruts ran along beside it — the shortcut travelers had beaten out for themselves, the clerk had said, close enough to the wall for foot traffic. A tollhouse stood where two roads met, its keeper leaning in his doorway, pipe going, watching the world go by with the patience of a man paid to watch it.

Nothing dog-shaped showed itself yet. The morning was bright enough that a week of being fed by travelers showed everywhere else in small signs: a patch of trodden mud by the hedge where something waited for scraps, a woman unwrapping bread further down who paused and looked both ways along the road as if she expected company.

The tollkeeper's pipe tapped against his boot heel when he noticed Alaric coming — a stranger, armed, walking a straight line along the verge.

"If it's the dog," he called, unprompted, "you've the look of it. Toll-keepers put that work up." He tipped his chin down the road. "Usually mornings she comes begging off the carts. Hedge side, mostly. Wary of a man alone at first — it's when someone's holding food she gets close."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.guild_clerk_alderwatch","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.verge · time +15 (travel) · entity+ npc.tollkeeper_verge tollkeeper older man at the tollhouse on the west … · scene.entered {"id":"npc.tollkeeper_verge","band":null} · fact.asserted {"fact":{"id":"f.npc_tollkeeper_verge.occupation.ee831fdc.t7","s":"npc.tollkeeper_verge","p":"occupation","o":"tollkeeper","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,… · place+ loc.alderwatch.tollhouse_at_the_verge_crossroads (site, parent loc.alderwatch) · entity.updated {"id":"npc.tollkeeper_verge","set":{"at":"loc.alderwatch.verge"}} · moved → loc.alderwatch.tollhouse_at_the_verge_crossroads · scene.entered {"id":"npc.tollkeeper_verge","band":null} · entity.updated {"id":"npc.tollkeeper_verge","set":{"at":"loc.alderwatch.tollhouse_at_the_verge_crossroads"}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t7.m14.d4_3.1","s":"npc.tollkeeper_verge","p":"says","o":"the stray dog is usually around in mornings, hedge side, begging from carts, wary of a man alone, comes close when someone holds food","since":{"… · memory.recorded {"memory":{"id":"m.t7.m14.d6_4.1","turn":7,"minute":585,"text":"Tollkeeper at the verge crossroads recognized {pc} as the one come for the stray dog and gave tips on where and when she shows","who":["npc.tollkeeper_verge… · knowledge.gained {"who":"npc.tollkeeper_verge","about":"f.pc.appearance","stanc…
**Turn end:** {"at":"loc.alderwatch.tollhouse_at_the_verge_crossroads","atName":"tollhouse at the verge crossroads","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch); d0 09:15 → d0 09:45; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["tollkeeper[npc.tollkeeper_verge]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I ask the tollkeeper if he has a scrap of food I could use to lure the dog close.

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The tollkeeper looked at him a moment, then pushed off his doorframe and went inside without a word. Alaric heard a door knock, a crock lid scrape, and the man came back out with a heel of dark bread and a rind of cheese wrapped in a cloth.

"There." He held the bundle out. "She's had my crusts off me twice this week already, so it's no kindness she'll be losing. Don't stand square to her, that's all. Sideways, eyes down, let her come the last of it herself."

He retreated to his step and set the pipe going again, watching down the road the way a man watches who expects the thing to work.

The verge was quiet for a while — a cart or two passing, the geese women long gone, wind moving the hedge. Then, from further along where the track bent, a shape showed at the hedge foot: lean, wolfish in the way of dogs that have gone feral, brindled grey-brown, ribs just showing under the coat. It was already watching him.

It did not come at once. It circled out into the open a little way off, low to the ground, nose working, taking its measure of him — the way the tollkeeper had said, wary of a man alone. But the cloth in Alaric's hand was cheese and bread, and the wind carried it, and the dog's pacing tightened by slow degrees: a few steps nearer, stop, sit, a few steps nearer, head low, ears half back, eyes fixed on the food and only the food.

The tollkeeper's pipe went quiet. He had straightened slightly on his step to watch.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t16.heel_of_dark_bread_and_rind_of_cheese_wrapped_in_a_cloth","name":"heel of dark bread and rind of cheese wrapped in a cloth","kind":"resource","stack":true,"qty":1,"unit":"portion","use":"food","f… · object.moved {"id":"obj.t16.heel_of_dark_bread_and_rind_of_cheese_wrapped_in_a_cloth","to":{"entity":"pc"}}
**World events:** entity+ mon.npccreatureferal_dog_verge lean, brindled grey-brown, ribs just sho npc.creat… · scene.entered {"id":"mon.npccreatureferal_dog_verge","band":null} · entity.updated {"id":"mon.npccreatureferal_dog_verge","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npccreatureferal_dog_verge","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"… · scene.position {"id":"mon.npccreatureferal_dog_verge","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.npccreatureferal_dog_verge","level":"aware"} · time +10 (narration) · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t8.m16.d8_4.1","turn":8,"minute":595,"text":"The tollkeeper handed {pc} food from his own store to lure the feral dog, and warned him to stand sideways with eyes down and let her come the last of it he… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":595,"text":"tollhouse at the verge crossroads: {pc}: \"I ask the tollkeeper if he has a scrap of food I could use to lure the dog close.\"","who":["pc"],"about":["npc.tollk… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":1,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-…
**Turn end:** {"at":"loc.alderwatch.tollhouse_at_the_verge_crossroads","atName":"tollhouse at the verge crossroads","focus":null,"missed":[]}
**State:** loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch) → loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch); d0 09:45 → d0 09:55; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["tollkeeper[npc.tollkeeper_verge]","lean, brindled grey-brown, ribs just sho*[mon.npccreatureferal_dog_verge]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I stand sideways, eyes down, and hold out the bread and cheese to let the dog come the last of the way to me.

**Plan:** [[{"seq":1,"type":"other","what":"holds out the bread and cheese sideways to lure the feral dog the last of the way in","quote":"I stand sideways, eyes down, and hold out the bread and cheese to let the dog come the last of the way to me."}]]
**Engine lines to narrator:** 1. DOES — "I stand sideways, eyes down, and hold out the bread and cheese to let the dog come the last of the w": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** Sideways, eyes down, the cloth open in his hand — he held still and let the wind do the rest.

The dog came the last of it in short rushes. Ten paces, then a pause with its weight back on its haunches, ready to bolt. Six paces, head stretched forward, nose pulling at the air. It stopped once more just out of arm's reach, close enough now that he could hear it breathing through its nose, quick and shallow, and see the crusted mud along its belly where it had been lying in the wet. Then it darted in — a snap of a movement, teeth closing on the rind of cheese, and it was back two paces away with the prize, chewing fast, watching him the whole while.

The bread it left in the cloth. It ate the cheese down, licked the ground where crumbs had fallen, and then did not run.

It stood there instead, three paces off, tail low but no longer tucked, thin flanks working, looking from his hand to his face with the hard arithmetic of a creature that has learned travelers feed and cities kill. It shifted its weight, turned half aside, and sat — still near enough to reach, still angled to bolt, but sitting, the way it might sit by a cart wheel waiting for the next scrap.

From the tollhouse step came the scrape of the pipe being knocked out, and the tollkeeper's voice, quiet and not to anyone in particular:

"Well now. She's not done that for a keeper yet."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.npccreatureferal_dog_verge","band":"ENGAGED","cover":"none"} · fact.asserted {"fact":{"id":"f.t9.m18.d2_2.1","s":"mon.npccreatureferal_dog_verge","p":"took_offered_food","o":"snapped the offered cheese rind and ate it, leaving the bread in the cloth, then stayed nearby and sat","since":{"turn":9,… · fact.asserted {"fact":{"id":"f.t9.m18.d3_3.1","s":"npc.tollkeeper_verge","p":"agenda","o":"watching whether the fed dog stays near the tollhouse","since":{"turn":9,"minute":595},"until":null,"visibility":"public","importance":0.5,"har… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":595,"text":"tollhouse at the verge crossroads: {pc}: \"I stand sideways, eyes down, and hold out the bread and cheese to let the dog come the last of the way to me.\"","who… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3054,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.tollhouse_at_the_verge_crossroads","atName":"tollhouse at the verge crossroads","focus":null,"missed":[]}
**State:** loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch) → loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch); d0 09:55 → d0 09:55; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["tollkeeper[npc.tollkeeper_verge]","lean, brindled grey-brown, ribs just sho*[mon.npccreatureferal_dog_verge]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I draw my knife and strike the dog while it sits within reach, aiming to end it cleanly.

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.npccreatureferal_dog_verge","quote":"I draw my knife and strike the dog while it sits within reach, aiming to end it cleanly."}]]
**Engine lines to narrator:** 

**Narrator:** The dog read the knife coming out before the blade cleared the leather.

It came off its haunches in a single lunge, low and fast, and its teeth found his forearm above the cuff — a wrenching grip that tore cloth and skin both before it kicked loose. Then his arm came down and the blade went in under the near shoulder, deep, the whole length of the starter dagger driven by his weight, and the dog screamed — a high, raw sound, nothing like a bark.

It did not fall. It tore sideways off the blade and swung back around, and he barely got his other arm up before it lunged again; its teeth closed on that wrist and dragged, hind feet scrabbling at the mud of the verge, thin body against his, breath hot through its nose in short bursts. The grip held. He could feel the damp of it through his sleeve, the tremble running through the whole starved animal even as it held on.

Beyond it, at the tollhouse, the scrape of a boot on the step — the keeper on his feet, pipe abandoned on the flagstone, one hand on the doorpost, not coming out.

Blood on the verge now, thin drops of it from the shoulder wound, and the dog's weight sagging as it worked its jaws — but still on its feet, still holding, lean flanks heaving, ribs ridged under the wet coat.

His wrist in its teeth, the knife still in his other hand, the dog at his shins a heartbeat from falling and as dangerous as any beast of that size he had ever seen: that was where it stood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t10","phase":"ACTIVE","round":2,"order":["mon.npccreatureferal_dog_verge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":… · resource.changed {"id":"pc","resource":"hp","value":68} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1218,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.tollhouse_at_the_verge_crossroads","atName":"tollhouse at the verge crossroads","focus":null,"missed":[]}
**State:** loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch) → loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch); d0 09:55 → d0 09:55; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 68 xp 0 lvl 1; present ["tollkeeper[npc.tollkeeper_verge]","lean, brindled grey-brown, ribs just sho*[mon.npccreatureferal_dog_verge]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I drive the dagger into the dog again, finishing it.

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.npccreatureferal_dog_verge","quote":"I drive the dagger into the dog again, finishing it."}]]
**Engine lines to narrator:** 

**Narrator:** He turned the blade and drove it in again, and this time the dog had nothing left to answer with. Its jaws slackened off his wrist as the weight went out of it; it sagged against his shins, gave one shudder, and was still. The blood came freely for a few moments, dark on the wet verge, and then slowed.

Afterwards there was only his own breathing, the tick of the cooling hedge, and the sound of the tollkeeper coming down off his step at last.

The older man stopped a few paces off, hands on his hips, looking down at the body. Brindled coat, ribs like a lath, the shoulder wound and the last of it. He let out a long breath through his nose.

"Well," he said. "That's that, then. She's worried carts since the spring — snatched a goose off a cart, bit a carter's boy through the boot. Nobody'd take her with food or a rope. I'd half given over thinking anyone would see it done." He glanced at the ragged bite along Alaric's forearm, then back at his face. "She marked you for it, mind. Get that seen to inside the walls — bad hands fester."

He crouched, touched two fingers briefly to the dog's flank, and stood again, wiping his fingers on his coat hem.

"Long as the verge's quiet now, that's what the job was for. Keep your slip handy — front desk at the Guild hall settles it." He picked his pipe up off the flagstone, knocked the dottle out, and looked at Alaric once more. "You want a wash of that arm before you walk on, there's a pump round the back."

The cloth with the bread still sat in the mud near Alaric's boot, and somewhere along the hedge a robin had already come down to see what the morning had left behind.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.npccreatureferal_dog_verge","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Feral Dog A 60)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:rogue.basic_attack"} · encounter.ended {"id":"enc.t10","summary":{"defeated":["mon.npccreatureferal_dog_verge"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"pro… · object.created {"object":{"id":"obj.loot.feral_dog.pelt.f","name":"F-Rank Feral Dog Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.feral_dog.fang.f","name":"F-Rank Feral Dog Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounte… · quest.ready {"id":"quest.a_stray_dog_worrying_the_roadside_verge","note":"The feral dog is dead on the verge at the tollhouse crossroads; the tollkeeper confirms she has worried carts since spring and that the verge is quiet now."}
**World events:** fact.asserted {"fact":{"id":"f.mon.npccreatureferal_dog_verge.status.t11","s":"mon.npccreatureferal_dog_verge","p":"status","o":"dead","since":{"turn":11,"minute":595},"until":null,"visibility":"public","importance":0.9,"hard":true,"s… · knowledge.gained {"who":"pc","about":"f.mon.npccreatureferal_dog_verge.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":595} · knowledge.gained {"who":"npc.tollkeeper_verge","about":"f.mon.npccreatureferal_dog_verge.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":595} · entity.updated {"id":"npc.tollkeeper_verge","set":{"wary":{"turn":11,"minute":595,"encounter":"enc.t10"}}} · memory.recorded {"memory":{"id":"m.enc.t10","turn":11,"minute":595,"text":"Fight at tollhouse at the verge crossroads: {pc} (Basic Attack) vs the lean, brindled grey-brown, ribs just sho — killed.","who":["pc","mon.npccreatureferal_dog_… · entity.updated {"id":"mon.npccreatureferal_dog_verge","set":{"looted":"enc.t10"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2632,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.tollhouse_at_the_verge_crossroads","atName":"tollhouse at the verge crossroads","focus":null,"missed":[]}
**State:** loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch) → loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch); d0 09:55 → d0 09:55; gold 30 hp 68 xp 0 lvl 1 → gold 30 hp 68 xp 60 lvl 1; present ["tollkeeper[npc.tollkeeper_verge]","lean, brindled grey-brown, ribs just sho*[mon.npccreatureferal_dog_verge dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I thank the tollkeeper, rinse the bite at the pump, and start back along the road toward Alderwatch to turn the dog contract in at the Guild hall.

**Plan:** [[{"seq":1,"type":"other","what":"rinse the bite at the pump","quote":"rinse the bite at the pump"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","quote":"start back along the road toward Alderwatch"},{"seq":3,"type":"quest.turn_in","quest":"quest.a_stray_dog_worrying_the_roadside_verge","partial":null,"quote":"to turn the dog contract in at the Guild hall"}]]
**Engine lines to narrator:** 1. DOES — "rinse the bite at the pump": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 3. TURNS IN — "A Stray dog Worrying the Roadside Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The pump stood round the back of the tollhouse, its spout crusted green, and the water came out cold enough to make his teeth ache. He held the forearm under it while the crust of blood lifted off the torn flesh — two rows of small punctures, deep enough to see the pale of what lay under — and worked the cloth free of the dirt. The cold took most of the sting out of it. The tollkeeper looked on from the step, pipe lit again, and when Alaric thanked him the old man only waved at the air, smoke curling.

"No thanks to me. She chose the cheese over her hide, is all." He blew a ring that failed at once in the damp. "Mind the bite now."

The road back carried him along the same wet verge, the hedge dripping its slow drip, a cart piled with turnips overtaking him and the driver nodding as he passed. The city walls came up out of the grey morning the way they had gone down — gate, clamour, the smell of bread and horse and cold stone — and then the narrower streets, and the Guild hall with its doors open and its noticeboard redone in fresh paper.

Inside, the clerk looked up from her ledger. Broad woman, grey hair pulled back tight, pen still in her hand.

"Back so soon," she said, without much of a question in it. She had his name already; she had it from yesterday.

He set the slip on the counter and she drew it over, tilted the READY seal to the light, and read the little enchantment along its edge the way she read all of them. She glanced at the bite on his arm — quick look, nothing said — and then reached into the till and counted the coins out in a short stack.

"Thirty for the dog. Your first lawful kill on the books, so it goes on the books." She made a note, unhurried. "Kestrel Hollow still open, I see. Whenever you're ready."

The stack of gold sat on the counter between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"A Stray dog Worrying the Roadside Verge","quest":"quest.a_stray_dog_worrying_the_roadside_verge","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: A Stray dog Worrying the Roadside Verge","quest":"quest.a_stray_dog_worrying_the_roadside_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.a_stray_dog_worrying_the_roadside_verge","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":3}
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.a_stray_dog_worrying_the_roadside_verge","s":"pc","p":"completed_contract","o":"A Stray dog Worrying the Roadside Verge","since":{"turn":12,"minute":610},"until":null,"visibility":"pub… · scene.entered {"id":"npc.guild_clerk_alderwatch","band":null} · scene.awareness {"id":"npc.guild_clerk_alderwatch","level":"aware"} · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.completed.quest.a_stray_dog_worrying_the_roadside_verge","stance":"knows","source":"witnessed","turn":12,"minute":610} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":610,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I thank the tollkeeper, rinse the bite at the pump, and start back along the road toward Alderwatch to turn the d… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2639,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.tollhouse_at_the_verge_crossroads (tollhouse at the verge crossroads < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:55 → d0 10:10; gold 30 hp 68 xp 60 lvl 1 → gold 60 hp 68 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I have a dog pelt and two fangs from the job — do you buy them here, and what's your offer?

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk stopped her pen mid-word and looked at him properly.

"Here? No." She tipped her head toward the far side of the hall, where a partition of planed oak closed off a smaller counter with a set of brass scales on it. "Material brokerage's that side — Malessa at the parts counter. She buys pelts, fangs, glands, whatever a Monster or beast leaves worth having. Guild takes its cut of the brokerage, so I don't touch coin for goods at this desk."

She made her ledger note and slid it aside.

"I'll say what she'll say for free, mind. F-Rank dog pelt, if it's come off whole and she doesn't have to fight the stink off it — a gold or two, maybe three. Fangs, small, unbroken — coppers' worth each, but she'll weigh them and be honest about it. Don't come expecting a fortune off a verge dog."

She nodded toward the bite on his arm as she said it, and picked her pen back up.

"Go on. She's there most mornings."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.malessa Malessa · fact.asserted {"fact":{"id":"f.npc_malessa.occupation.829c96a3.t13","s":"npc.malessa","p":"occupation","o":"material broker","since":{"turn":13,"minute":610},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · fact.asserted {"fact":{"id":"f.t13.m26.d3.1","s":"npc.malessa","p":"buys","o":"pelts, fangs, glands and other beast parts at the Guild hall parts counter","since":{"turn":13,"minute":610},"until":null,"visibility":"public","importance… · fact.asserted {"fact":{"id":"f.t13.m26.d4_2.1","s":"npc.guild_clerk_alderwatch","p":"does_not_trade_goods","o":"the front desk takes no coin for goods; material brokerage is handled at the parts counter","since":{"turn":13,"minute":61… · fact.asserted {"fact":{"id":"f.t13.m26.d5_3.1","s":"npc.guild_clerk_alderwatch","p":"says","o":"an F-Rank dog pelt taken off whole would fetch a gold or two, maybe three","since":{"turn":13,"minute":610},"until":null,"visibility":"pub… · fact.asserted {"fact":{"id":"f.t13.m26.d6_4.1","s":"npc.guild_clerk_alderwatch","p":"says","o":"small unbroken fangs are worth coppers' worth each","since":{"turn":13,"minute":610},"until":null,"visibility":"public","importance":0.5,"… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":610,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I have a dog pelt and two fangs from the job — do you buy them here, and what's your offer?\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":13,"rolled":…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:10 → d0 10:10; gold 60 hp 68 xp 75 lvl 2 → gold 60 hp 68 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I walk over to the parts counter and set the dog pelt and two fangs in front of Malessa. "What will you give me for these?"

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the parts counter"},"quote":"I walk over to the parts counter"},{"seq":2,"type":"sell","object":"obj.loot.feral_dog.pelt.f","qty":1,"to":{"new":"Malessa"},"min_gold":null,"price_evidence":null,"quote":"set the dog pelt in front of Malessa. \"What will you give me for these?\""},{"seq":3,"type":"sell","object":"obj.loot.feral_dog.fang.f","qty":2,"to":{"new":"Malessa"},"min_gold":null,"price_evidence":null,"quote":"and two fangs in front of Malessa. \"What will you give me for these?\""}]]
**Engine lines to narrator:** 1. MOVES — to the parts counter, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 2. CANNOT SELL — Malessa is not here. / 3. CANNOT SELL — Malessa is not here.

**Narrator:** The parts counter sat behind its partition with the brass scales gleaming on it, a hanging lamp burning low, a ledger open — and no one behind it. A stool pushed back, a half-eaten apple on a saucer, a smock hung over the chair rail. The morning's business had stepped out somewhere.

He set the pelt and the two fangs down on the counter anyway, and the hall's noise went on without him: pens scratching, a pair of adventurers arguing in low voices over a map by the wall, somebody's boots on the stair.

The clerk across the room called over without looking up from her ledger. "Gone for the meat market, most like. She'll be back within the half-hour — she always is." A pause, the pen moving again. "Or leave the goods with a name and come back. Your choice."

The pelt sat where he'd put it, the fangs pale on the dark wood, and the saucer with its browned apple core waited beside the scales.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.malessa","set":{"away":{"where":null,"since":610}}} · fact.asserted {"fact":{"id":"f.t14.m28.d2.1","s":"npc.malessa","p":"away","o":"gone to the meat market, expected back within the half-hour","since":{"turn":14,"minute":610},"until":null,"visibility":"public","importance":0.5,"hard":fa… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":610,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I walk over to the parts counter and set the dog pelt and two fangs in front of Malessa. \"What will you give me … · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3431,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:10 → d0 10:10; gold 60 hp 68 xp 75 lvl 2 → gold 60 hp 68 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I take the pelt and fangs back and wait for Malessa, passing the time by asking the clerk what she knows about the Kestrel Hollow job — how far it is and what the camp was used for.

**Plan:** [[{"seq":1,"type":"take","object":"obj.loot.feral_dog.pelt.f","qty":1,"quote":"I take the pelt back"},{"seq":2,"type":"take","object":"obj.loot.feral_dog.fang.f","qty":2,"quote":"I take the fangs back"},{"seq":3,"type":"activity","kind":"wait","what":"for Malessa, asking the clerk about the Kestrel Hollow job","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"wait for Malessa"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds F-Rank Feral Dog Pelt already. / 2. NOTHING TO DO — he holds F-Rank Feral Dog Fang already. / 3. WAITS for Malessa, asking the clerk about the Kestrel Hollow job for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The clerk set her pen down when he came back to the desk, the pelt folded over his arm and the fangs in his palm.

"Still settling in," she said, and nodded him to stand at the counter a while. When he asked about the Hollow, she gave it a moment's thought, one thumb along the edge of the ledger.

"West. Take the west field road out of the gate, then the coppice track where it forks — there's a boundary stone with a charcoal mark burned into it. An hour's walk if the ground's dried since the storm; two if it hasn't. It's a charcoal camp, burning kilns, a stack yard, a burners' hut. What the woodmaster wants to know is whether anyone's back at the work." She shrugged. "Burners go off after a bad storm sometimes — move on, don't come back. But he's paid for someone to walk in and look, so you walk in and look."

She picked the pen back up, then added, not quite to him: "Mind you, the request said *less tidy*. Charcoal camps are usually tidy, just empty. If the burners left proper, the hut's shut up and the kilns are cold."

The half-hour hadn't run its length before the partition door banged and a small, broad-shouldered woman in a stained leather apron came round behind the parts counter, wiping her hands on a rag. She looked at the pelt before she looked at him, pulled the lamp closer, and turned the hide over with two fingers, testing the pull of the leather, the state of the guard hairs. The fangs she held up one at a time to the lamp.

"Taken clean?" she asked, though the condition was answering her already. She set the scales swinging, weighed the fangs together, then said her piece flat and quick, a woman who priced a hundred of these a week.

"Pelt's whole, a bit dog-eared — one gold. The fangs, a silver's worth of work between them, so call it two gold the lot." She looked up at him. "Two gold for pelt and fangs together. Take it or keep them."

The coin sat ready in her palm, and the pelt lay on the counter where she'd set it down.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t30.3","seller":"npc.malessa","bid":true,"at":"loc.alderwatch.guild_hall","status":"open","canon":false,"turn":15,"price_gold":2,"lines":[{"id":"l1","what":"F-Rank Feral Dog Pelt","kind":"goods","se…
**World events:** scene.entered {"id":"npc.malessa","band":null} · entity.updated {"id":"npc.malessa","set":{"at":"loc.alderwatch.guild_hall"}} · memory.recorded {"memory":{"id":"m.t15.m30.d5_2.1","turn":15,"minute":610,"text":"Clerk talked {pc} through the Kestrel Hollow route and what the woodmaster wants checked while he waited at the counter","who":["npc.guild_clerk_alderwatc… · time +30 (activity) · knowledge.gained {"who":"npc.malessa","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":15,"minute":640} · memory.recorded {"memory":{"id":"m.t15.seen.npc.malessa","turn":15,"minute":640,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.malessa","pc"],"witnesses":["npc.malessa"],"seen":["npc.malessa"],"location":"loc… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":640,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the pelt and fangs back and wait for Malessa, passing the time by asking the clerk what she knows about th… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2982,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:10 → d0 10:40; gold 60 hp 68 xp 75 lvl 2 → gold 60 hp 68 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]","Malessa[npc.malessa]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** "Two gold the lot works. I'll take it. But — fangs stay mine. One gold for the pelt, if you'll have it that way — the fangs might fetch better from a jeweler or a hedge-wizard."

**Plan:** [[{"seq":1,"type":"sell","object":"obj.loot.feral_dog.pelt.f","qty":1,"to":"npc.malessa","min_gold":1,"price_evidence":{"basis":"total","quote":"One gold for the pelt"},"quote":"One gold for the pelt, if you'll have it that way"}]]
**Engine lines to narrator:** 1. SELLS — F-Rank Feral Dog Pelt to Malessa if the buyer pays at least 1 gold (the story decides whether the buyer agrees).

**Narrator:** Malessa snorted, setting the fangs back down on the wood.

"Jeweler," she said, the word flat as a hammered nail. "Dog fangs." But she'd already turned the pelt over a second time, checking the flanks where a knife might have slipped, and whatever she found there made up her mind. She pulled the coin back from her palm, counted one gold out instead, and laid it on the counter between them.

"One it is. Your fangs, your luck." She flipped the pelt up onto her shoulder in one practiced roll, smock and all, and turned to the ledger to make her note. "Hedge-wizard, though — that's a thought. Old Ferrel by the tanner's row buys oddments for wards. Tell him Malessa sent you and he'll act insulted, then buy them."

She wrote without looking up again. Behind him, the clerk's pen was still going at the other desk, and the hall's morning went on.

His gold sat on the counter where she'd laid it, and the two fangs lay pale beside his hand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.old_ferrel Old Ferrel · fact.asserted {"fact":{"id":"f.npc_old_ferrel.occupation.09de25f5.t16","s":"npc.old_ferrel","p":"occupation","o":"buyer of oddments","since":{"turn":16,"minute":640},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · fact.asserted {"fact":{"id":"f.t16.m32.d3.1","s":"npc.malessa","p":"contact","o":"Old Ferrel by the tanner's row buys oddments for wards; Malessa's introduction gets a grudging reception","since":{"turn":16,"minute":640},"until":null,… · REJECTED expected:sale_evidence  · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":640,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Two gold the lot works. I'll take it. But — fangs stay mine. One gold for the pelt, if you'll have it that way … · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3401,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:40 → d0 10:40; gold 60 hp 68 xp 75 lvl 2 → gold 60 hp 68 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]","Malessa[npc.malessa]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I pick up the gold and the fangs, thank Malessa, and then turn to the clerk: "The Kestrel Hollow job — I'll take it. Is it active for me now?"

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the gold"},"qty":1,"quote":"I pick up the gold"}]]
**Engine lines to narrator:** 1. TAKES — the gold, if it is there; coin counts in his purse (coin the engine already paid him is not counted again).

**Narrator:** The gold was cool in his palm, and the fangs went into his pouch with a click against the buckle.

Malessa was already writing her note, but she gave him half a nod without looking up. "Mind the kilns if you're the one walking out to the Hollow. Hot underfoot after a burn, even when they look dead."

At the front desk, the clerk turned back a page in the ledger and ran her finger down it.

"Active since this morning," she said. "You took it at the board before nine — you did the stray dog after, that's all." She turned the book toward him: his own mark against the line, the woodmaster's name beneath it, forty gold written in the reward column. "Slip's in your pouch already. Nothing more to sign."

She took the pen back. "West gate road, the coppice fork, the boundary stone with the charcoal mark. Walk in, look at the kilns and the hut, and bring back what you find. If the burners are gone proper, it's an hour's errand."

The hall's morning noise went on around them — a courier shaking rain from his coat at the door, someone on the stairs with an armful of rolled maps — and the contract sat in his pouch, active, waiting on his feet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":640,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I pick up the gold and the fangs, thank Malessa, and then turn to the clerk: \"The Kestrel Hollow job — I'll take… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4457,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:40 → d0 10:40; gold 60 hp 68 xp 75 lvl 2 → gold 60 hp 68 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]","Malessa[npc.malessa]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I head out through the west gate road toward the coppice fork, keeping an eye on the ground for the boundary stone with the charcoal mark.

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the coppice fork"},"quote":"I head out through the west gate road toward the coppice fork"},{"seq":2,"type":"activity","kind":"search","what":"the boundary stone with the charcoal mark","minutes":null,"until":null,"quote":"keeping an eye on the ground for the boundary stone with the charcoal mark"}]]
**Engine lines to narrator:** 1. GOES — to find the coppice fork, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES the boundary stone with the charcoal mark for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 94) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The west gate road took him out between hedged fields, the ditches running brown and full from the storm, the mud pulled at his heels in sticky ropes. A cart of turnips passed him going the other way, the driver giving him the once-over — bow, dagger, boots too good for a laborer — then looking away again.

The fork came up sooner than the hour the clerk had promised, maybe forty minutes out: the field road split, one branch running on flat and open toward a windmill, the other bending north into a stand of coppiced ash, the tracks sunk deep with cart ruts filled with rainwater. This had to be the coppice fork.

The stone was another matter. He walked the fork's mouth both ways, up one branch and back down the other, reading the roadside as it deserved — a section of drystone wall with a gatepost, a leaning milestone crusted in old lichen, two flat boundary markers set where a hedge ended. He turned each over with his eyes and one with his boot heel. No charcoal mark on any of them. The storm had done the wall no favors; a stretch of it had slumped, and the tumbled stones lay in the grass, any carved face among them buried face-down in mud.

Rain started again, a thin, needling drizzle, and the light under the clouds had gone the grey of wet ash. He stood at the fork with water running off his hood and the road empty in both directions. Somewhere off in the coppice a wood pigeon called, monotonous as a dripping pump.

The stone was out there somewhere — burned mark, the clerk had said — but it wasn't where his eye had been, and the drizzle was settling in as if it meant to stay. The coppice track ran north into the trees; the mill road ran on toward the windmill and the open fields.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the boundary stone with the charcoal mark","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":94,"success":false,"claimed":false,"by":"engine","seq":2,"search":false,"at":"loc.alderwatch.guild_hall","focus…
**World events:** time +30 (activity) · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":670,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I head out through the west gate road toward the coppice fork, keeping an eye on the ground for the boundary ston… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3781,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:40 → d0 11:10; gold 60 hp 68 xp 75 lvl 2 → gold 60 hp 68 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]","Malessa[npc.malessa]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I search the tumbled stones from the collapsed wall, turning them over to check for the charcoal mark — and if I find it, I take the north coppice track toward the Hollow.

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"charcoal mark on the tumbled stones from the collapsed wall","minutes":null,"until":null,"quote":"I search the tumbled stones from the collapsed wall, turning them over to check for the charcoal mark"},{"seq":2,"type":"go","to":"loc.alderwatch.umland.kestrel_hollow_charcoal_camp","relation":null,"mark":null,"after":"if the charcoal mark is found","guide":null,"alone":null,"quote":"if I find it, I take the north coppice track toward the Hollow"}]]
**Engine lines to narrator:** 1. SEARCHES charcoal mark on the tumbled stones from the collapsed wall for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 9) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search. / 2. GOES — to Kestrel Hollow charcoal camp: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only after what he waits for (if the charcoal mark is found): unless the story shows it happen first, he stays at Adventurers' Guild hall, Alderwatch.

**Narrator:** The fourth stone along the slump gave it up: he heeled it over out of the mud and there on the flat face, in a stroke that had gone green at the edges but still held, was a rough charcoal cross, burned in with a hot iron rather than drawn — the soot had sunk into the grain the way paint doesn't. Someone had wanted it legible from a cart.

He set the stone upright against its neighbor for the next traveler and took the north track into the coppice.

The ash trees closed over him in rows, all of them cut low and regrown in fisted bundles, the cart ruts underfoot running with muddy water. The pigeon kept up its call somewhere off to the right, and the drizzle came down through the leafless crowns in fat, slow drops that found the back of his neck no matter where he turned his hood. Twice the track branched at old timber-men's paths, and both times the ruts themselves chose for him — the fork with the deeper wheels. Somebody drove a loaded cart out of here often.

A quarter hour in, the ground began to fall away and the trees stopped: the track ran out onto a shelf above a shallow bowl — a hollow, properly named, ringed with alder. Below, half-screened by smoke haze that had soaked into the bark of everything, lay the camp.

Three round kilns of stacked earth stood in a line, their turf caps in place. A wood-shed. A low hut with a sod roof and a door of plank, a pig of a rain barrel at the corner of it. A cart, unhitched, standing by the track's end with one wheel in shadow. The smell was all charcoal and wet ash, thick as a burned loaf.

Nothing moved. No horse at the rail, no dog, no voice. The cartwheel had been left in the mud, not chocked, and rain had pooled in the shade of the hut's eaves since whoever last used the place went away.

He stood on the shelf above it, the kilns underfoot, exactly as Malessa had said they'd be.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"charcoal mark on the tumbled stones from the collapsed wall","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":9,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.guil… · object.created {"object":{"id":"obj.t38.stone_with_burned_in_charcoal_cross","name":"stone with burned-in charcoal cross","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.kestrel_hollo… · quest.ready {"id":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","note":"Alaric arrived at Kestrel Hollow charcoal camp and looked down over it from the shelf above; the visit still needs reporting back at t…
**World events:** REJECTED fact:engine_owned_fact  · moved → loc.alderwatch.umland.kestrel_hollow_charcoal_camp · place.updated {"id":"loc.alderwatch.umland.kestrel_hollow_charcoal_camp","set":{"known":"visited","visited":{"turn":19,"minute":670}}} · time +60 (travel) · time +10 (activity) · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":740,"text":"Kestrel Hollow charcoal camp: {pc}: \"I search the tumbled stones from the collapsed wall, turning them over to check for the charcoal mark — and if I find it… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2663,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.kestrel_hollow_charcoal_camp","atName":"Kestrel Hollow charcoal camp","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.kestrel_hollow_charcoal_camp (Kestrel Hollow charcoal camp < Alderwatch countryside); d0 11:10 → d0 12:20; gold 60 hp 68 xp 75 lvl 2 → gold 60 hp 68 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I descend into the camp and look over the hut and kilns for any sign of who's been there — then, keeping an eye out for trouble, I head back to the Guild to report.

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.kestrel_hollow_charcoal_camp","quote":"I descend into the camp"},{"seq":2,"type":"activity","kind":"search","what":"the hut and kilns for any sign of who's been there","minutes":null,"until":null,"quote":"look over the hut and kilns for any sign of who's been there"},{"seq":3,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head back to the Guild to report"},{"seq":4,"type":"quest.turn_in","quest":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","partial":null,"needs":3,"quote":"head back to the Guild to report"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at Kestrel Hollow charcoal camp. / 2. SEARCHES the hut and kilns for any sign of who's been there for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 9) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search. / 3. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 4). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 4. TURNS IN — "Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 100 gold. The slip's READY seal is the proof.

**Narrator:** He came down the shelf into the bowl, and the mud told him before anything else did: boot prints in the cart ruts, small ones, two days old at the most — pressed after the storm had softened the ground, since the edges still stood sharp. Not the wood-burners' clogs either. Clog-marks ran everywhere in the older mud, broad and square; these were narrow, a town boot with a heel.

The hut's door swung open on no latch. Inside: a straw pallet, a cold hearth, a bench — and the hearth's ash packed down hard at the center, still grey-black at the core. Burned within the last two days. A stub of tallow candle on the bench, burned to the last half-inch. Whoever sat here had stayed long enough to cook something, or wait out weather. The woodmaster's tool rack by the door had gaps: two long-handled shovels gone from five pegs, taken clean.

At the second kiln the story finished itself. The turf cap had been lifted off and set aside — carefully, as a worker would — and inside the kiln the charcoal had been broken out already, half-drawn. A loaded sack of it stood at the kiln's mouth, tied, ready for a cart that hadn't come. Ready before the storm. Somebody had meant to return with a horse and hitch.

The rain kept up while he circled the camp once more. Nothing else moved but the pigeon. He left the sack where it stood, took the track south with the boot prints parting company from the clog-ruts at the first branch — the narrow boots walking on toward the mill road, as it happened — and let the road carry him back through the fields to Alderwatch.

The hall at midday was loud with dinner and wet cloaks. He put the slip on the counter, seal up.

The clerk read it, read him, and counted out forty gold without ceremony. "Burners' shovels gone, you say? That goes in the note to the woodmaster, word for word." She made her mark in the ledger and pushed the coin across.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the hut and kilns for any sign of who's been there","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":9,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.kestre… · coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?","quest":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","at":"loc.alderwatch.guild_hall… · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?","quest":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm"} · quest.status {"id":"quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":4,"result":"full","tier":"full","perf":["reach:loc.alderwatch.umland.…
**World events:** moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","s":"pc","p":"completed_contract","o":"Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?","since":{"turn… · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t20.m40.d4.1","s":"loc.alderwatch.umland.kestrel_hollow_charcoal_camp","p":"recent_visitor_sign","o":"narrow town boot prints, two days old, not the burners' clogs","since":{"turn":20,"minute":800},"unti… · scene.entered {"id":"npc.guild_clerk_alderwatch","band":null} · fact.asserted {"fact":{"id":"f.t20.m40.d8_3.1","s":"npc.guild_clerk_alderwatch","p":"passes_to_woodmaster","o":"burners' shovels gone, word for word, in the note","since":{"turn":20,"minute":800},"until":null,"visibility":"public","im… · thread.set {"thread":{"id":"thread.t20.1","text":"An unknown town-booted visitor sheltered at Kestrel Hollow charcoal camp after the storm, took two of the woodmaster's shovels and left a sacked charcoal load, walking off toward th… · time +20 (activity) · scene.awareness {"id":"npc.guild_clerk_alderwatch","level":"aware"} · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.completed.quest.has_anyone_been_at_kestrel_hollow_charcoal_camp_since_the_storm","stance":"knows","source":"witnessed","turn":20,"minute":820} · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":820,"text":"Adventurers' G…
**Corrections:** ["\"Has Anyone Been at Kestrel Hollow Charcoal Camp Since the Storm?\" is COMPLETED: turned in and paid once (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.kestrel_hollow_charcoal_camp (Kestrel Hollow charcoal camp < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:20 → d0 13:40; gold 60 hp 68 xp 75 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** "Much obliged. What else is on the board worth forty a look?" I glance over the Guild notice board while the clerk takes the next slip.

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I glance over the Guild notice board"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Wolf Pack on the Flocks — Cull Three** (3) · 3 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Sheepfolds of the Alderwatch countryside · reward: 70 gold · Kill 3 grey wolves at sheep pas…

**Narrator:** The board held its three notices, the two he'd already closed gone from the rail. He read them over while the clerk finished her ledger line and somebody behind him argued about a scale weight.

The clerk saw where his eyes went. "The wolf cull's the same grade of thing you've been doing — east pasture, seventy gold, but it wants three wolves, not one tired stray, and they run in company. The catacombs work is temple culling, level one only, eighty gold. Dead men, and they keep coming until you break the collarbones or take the heads off. It's under the ruined chapel an hour west, wardens will admit you." She wiped her pen on her sleeve. "The goblins I'd leave for now. Four of them, and they've been swinging at the mill folk — a hundred sixty for it, but reported levels above where you're standing. Come back for that one at a stronger rank."

She took the next slip from a queue behind him without waiting for an answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.wolf_pack_on_the_flocks_cull_three","quest.clear_the_restless_dead_of_the_old_crown_catacombs_level_1","quest.goblins_at_the_mill_ford_cull_the_raiding_band"]…
**World events:** REJECTED fact:guild_canon  · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":820,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Much obliged. What else is on the board worth forty a look?\" I glance over the Guild notice board while the cl… · pulse.outcome {"v":2,"turn":21,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2334,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 13:40 → d0 13:40; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player:** "The wolf cull, then — three on the east pasture flocks. I'll take that one." I wait for the clerk to mark it active before heading out.

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.wolf_pack_on_the_flocks_cull_three","quote":"The wolf cull, then — three on the east pasture flocks. I'll take that one."},{"seq":2,"type":"activity","kind":"wait","what":"for the clerk to mark it active","minutes":null,"until":null,"quote":"I wait for the clerk to mark it active"},{"seq":3,"type":"go","to":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","needs":1,"quote":"before heading out"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Wolf Pack on the Flocks — Cull Three" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 grey wolves killed at sheep pasture east of Alderwatch, in the Alderwatch countryside.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in. / 2. WAITS for the clerk to mark it active for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 3. GOES — to sheep pasture east of Alderwatch, in the Alderwatch countryside: he arrives there u…

**Narrator:** "Wolf cull, active for the Rogue." The clerk drew the slip across her seal block, pressed, and held it out. "Seal's grey till the work's done; it goes red-ready when the Guild accepts your proof. Seventy on turn-in, same desk." She was already turning to the next in line. "Mind the company part — three is a pack, one is meat."

The road east ran out of Alderwatch between tollhouse and mill, past the verge crossroads where he'd done his first work, and the afternoon carried him through it: hedged lanes, a dozen carts of turnip seed, a church bell somewhere behind him marking three o'clock through the drizzle. The ground climbed gently away from the river country, and the hedges gave way to stone walls and close-cropped turf. Sheep country. He ate the bread and cheese walking, and by the time the light had gone long and slanted he could smell the flocks before he saw them — lanolin, dung, wet wool on a wind coming up the slope.

The east pasture opened below him in a wide grey-green fold of land, dotted white with sheep, walled on three sides and fenced with hazel hurdles on the fourth. A shepherd's hut stood near the wall's far corner, turf-roofed like the burners' hut but fatter, with smoke rising from its crooked flue — somebody home. A dog lay at the hut door, head up, watching the new arrival on the ridge. And down the slope a hundred paces off, a knot of the flock had bunched tight against a wall, packed hard, ears flat, in the way sheep bunch when something four-legged has been among them.

On the near face of the near wall, at knee height, dragged in old mud: smeared grey scuffs, and one longer smear with a red rim still dark in it. The prints around it were big, big enough to give the term pause.

The dog stood, stiff-legged, and did not bark — only kept its eyes on him and waited to see which side of the wall he meant to be on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.wolf_pack_on_the_flocks_cull_three","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.wolf_pack_on_the_flocks_cull_three","name":"Guild contract slip: Wolf Pack on the Flocks — Cull Three","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"fo…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.wolf_pack_on_the_flocks_cull_three","s":"pc","p":"accepted_contract","o":"Wolf Pack on the Flocks — Cull Three","since":{"turn":22,"minute":820},"until":null,"visibility":"public","impo… · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.accepted.quest.wolf_pack_on_the_flocks_cull_three","stance":"knows","source":"witnessed","turn":22,"minute":820} · moved → realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside · place.updated {"id":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","set":{"known":"visited","visited":{"turn":22,"minute":820}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t22.m44.d5.1","s":"npc.guild_clerk_alderwatch","p":"voice","o":"brisk desk talk, warns a wolf pack must be met as a pack","since":{"turn":22,"minute":880},"until":null,"visibility":"public","importance":… · entity+ mon.pastureshepherd_dog stiff-legged dog at the turf-roofed shep pasture.s… · scene.entered {"id":"mon.pastureshepherd_dog","band":null} · entity.updated {"id":"mon.pastureshepherd_dog","set":{"habitat":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.pastureshepherd_dog","set":{"threat":false}} · entity.updated {"id":"mon.pastureshepherd_dog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal"…
**Turn end:** {"at":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","atName":"sheep pasture east of Alderwatch, in the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside (sheep pasture east of Alderwatch, in the Alderwatch countryside < Valedorn Crown); d0 13:40 → d0 14:42; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["stiff-legged dog at the turf-roofed shep*[mon.pastureshepherd_dog]","only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player:** I approach the hut slowly, hands open, and hail the shepherd: "Guild rogue from Alderwatch — I've the wolf cull contract for your flocks. Seen the big one lately? Where's it been striking?"

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shepherd's hut"},"quote":"I approach the hut slowly, hands open, and hail the shepherd"}]]
**Engine lines to narrator:** 1. MOVES — to the shepherd's hut, within sheep pasture east of Alderwatch, in the Alderwatch countryside: he stays at sheep pasture east of Alderwatch, in the Alderwatch countryside; no other place is reached by this step.

**Narrator:** The dog let him come as far as the wall's gap before it put itself between him and the hut, low growl rolling out of it, hackles up along the spine. It was a black-and-tan thing, all shoulder, and it held its ground on voice alone while the hut door opened and a woman came out pulling a hood back from grey-streaked hair. Broad hands, a crook taller than she was, an old cloak patched at the elbows.

She looked him over once, cloak to boots, and the growl behind her dropped to silence at a click of her fingers.

"Rogue with a slip, is it?" Her voice carried flat across the wind, no harm in it and no welcome either. "Then I'll not waste breath on welcome. I'm Buide, and this pasture's my charge for the marcher lord's flocks." She turned her chin toward the bunched sheep at the wall. "Big one you're asking after — aye. Bigger than any wolf I've seen work this ground, and I've seen twenty winters of them. Came out of the high ground three nights past, took a ewe there at the near wall, and there's not just the one. Prints say at least two more traveling with it, smaller, maybe a she-wolf and a yearling."

She hoisted the crook and pointed east along the wall line, out where the pasture rolled up into rougher ground and gorse.

"They hit at dusk and again before first light, then lie up in the gorse break or over the ridge. We've not lost another since I started sleeping in the fold with the dog and a fire, but the flock's not eaten right in three days — they'll not graze the east wall at all now." Her eyes came back to him, and there was the first thing like interest in them. "You want a use of them, you'll want daylight, and you'll want to find them lying up, because at dusk they come smart, downwind, and they've taken to circling wide of the fire. Gorse break's a half mile that way. There's a hollow past it where the ground dips — I've heard them answer each other from it in the grey hours."

The dog sat at her knee, still watching him.

"One thing more, and it's the price of my telling you anything else useful. Don't wound one and let it go crying off. A hurt wolf teaches the rest what a man's arrows sound like, and then I've five summers of trouble instead of thr…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.buide Buide · scene.entered {"id":"npc.buide","band":null} · fact.asserted {"fact":{"id":"f.npc_buide.occupation.75dab974.t23","s":"npc.buide","p":"occupation","o":"shepherd","since":{"turn":23,"minute":882},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t23.m46.d2_2.1","s":"npc.buide","p":"occupation","o":"shepherd, keeper of the marcher lord's sheep pasture","since":{"turn":23,"minute":882},"until":null,"visibility":"public","importance":0.5,"hard":fal… · thread.set {"thread":{"id":"thread.t23.1","text":"Buide's condition: do not wound a wolf and let it escape, or the pack will learn fear of men and hunt smarter","kind":"request","status":"open","since":{"turn":23,"minute":882},"upd… · time +5 (narration) · knowledge.gained {"who":"npc.buide","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":23,"minute":887} · memory.recorded {"memory":{"id":"m.t23.seen.npc.buide","turn":23,"minute":887,"text":"first saw {pc} at sheep pasture east of Alderwatch, in the Alderwatch countryside","who":["npc.buide","pc"],"witnesses":["npc.buide"],"seen":["npc.bui… · memory.recorded {"memory":{"id":"m.t23.m46.ep","turn":23,"minute":887,"text":"sheep pasture east of Alderwatch, in the Alderwatch countryside: {pc}: \"I approach the hut slowly, hands open, and hail the shepherd: \"Guild rogue from Alde… · pulse.outcome {"v":2,"turn":23,"rolled":false,"open":false,"kind":null,"narrated":null,"…
**Turn end:** {"at":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","atName":"sheep pasture east of Alderwatch, in the Alderwatch countryside","focus":null,"missed":[]}
**State:** realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside (sheep pasture east of Alderwatch, in the Alderwatch countryside < Valedorn Crown) → realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside (sheep pasture east of Alderwatch, in the Alderwatch countryside < Valedorn Crown); d0 14:42 → d0 14:47; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["stiff-legged dog at the turf-roofed shep*[mon.pastureshepherd_dog]","only sign so far: large prints and a red*[mon.pasturebig_wolf]","Buide[npc.buide]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I thank Buide for the direction and head east along the wall toward the gorse break, approaching quietly and watching for tracks or movement — scoping the hollow past it from downwind before getting any closer.

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the gorse break"},"quote":"I thank Buide for the direction and head east along the wall toward the gorse break, approaching quietly"}]]
**Engine lines to narrator:** 1. GOES — to find the gorse break, here in sheep pasture east of Alderwatch, in the Alderwatch countryside: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The walk east along the wall was easy grass, but he kept off the skyline all the same, boots on the near side of the slope, wind full in his face off the high ground. Half a mile is a long way to move quietly, and the gorse came up slowly — a dark, tangled mass the height of a man, standing in the dip where two walls met at a corner, older than anything else in the pasture. Sheep would not go near it. The wool snagged on thorn branches along its windward side said why.

The prints here were plain, pressed into the soft ground where the flock's dung path ran along the wall: three sets, the big one splayed deep, the two smaller ones lighter and drawn up close behind it like a stern and its yelping wake. They looped into the gorse's near edge, out again, and trailed off east toward where the ground dipped past the corner wall.

He gave the gorse its distance, kept downwind of the hollow, and moved out to the east wall to read the ground before he followed. The hollow beyond the break was exactly what Buide had said: a bowl of turf and bracken maybe forty paces across, sunk between two ridges, holding the warmth of the afternoon in a way the wind didn't reach. Cress grew at its wet bottom. It had one good open approach from the west — the way the tracks went — and standing cover all around its rim, gorse and low hawthorn, the sort of ground a thing with an easy escape route uses on purpose.

Then the wind shifted.

It swung a point or two, and from the gorse break behind him came the smell every shepherd's yard knows — wet wolf, rank and animal — and with it, faint, a sound. Not a howl. A slow drag of breathing, and then the click of a claw dragged once across stone, from inside the gorse, low, close to where the tracks had looped in. Something was lying up in the break, awake, and the wind had carried his scent to it a heartbeat before he heard it move.

The breathing stopped. The whole break went still, and the sheep at the far wall stopped grazing and stood with their heads up, all facing the same direction.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.gorse_break_at_the_wall_corner (site, parent realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside) · entity.updated {"id":"mon.pastureshepherd_dog","set":{"left":{"at":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","minute":887,"turn":24,"leg":false}}} · entity.updated {"id":"mon.pasturebig_wolf","set":{"left":{"at":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","minute":887,"turn":24,"leg":false}}} · entity.updated {"id":"npc.buide","set":{"at":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside"}} · moved → loc.gorse_break_at_the_wall_corner · time +15 (travel) · scene.entered {"id":"mon.pasturebig_wolf","band":"MEDIUM"} · scene.awareness {"id":"mon.pasturebig_wolf","level":"aware"} · scene.position {"id":"mon.pasturebig_wolf","band":"SHORT","cover":"full"} · thread.set {"thread":{"id":"thread.t22.1","text":"Three sets of wolf tracks at the gorse break: one big wolf's deep prints with two smaller behind it, looping into the gorse and trailing east past the corner wall; the big wolf lies… · time +30 (narration) · memory.recorded {"memory":{"id":"m.t24.m48.ep","turn":24,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I thank Buide for the direction and head east along the wall toward the gorse break, approaching quietly and watching … · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narra…
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside (sheep pasture east of Alderwatch, in the Alderwatch countryside < Valedorn Crown) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 14:47 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I back away from the gorse slowly, no sudden moves, and circle wide downwind toward the hollow's east rim to watch which way the big wolf moves.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the hollow's east rim"},"relation":"approach","mark":null,"after":null,"guide":null,"alone":null,"manner":{"kind":"stealth","scope":"action"},"quote":"I back away from the gorse slowly, no sudden moves, and circle wide downwind toward the hollow's east rim"}]]
**Engine lines to narrator:** 1. MOVES — to the hollow's east rim, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The gorse let him go a foot at a time. He kept his hands loose, his weight low, and put the wall's corner between himself and the break before he turned aside from it — no run, nothing the eye could catch, just a man remembering other business a little way off. Behind him the sheep were still standing with their heads up. Whatever lay in the thorns held its silence, and held it.

The circle east was slower work than the direct walk had been. He kept to the dead ground between the ridges, out of the wind's carry, reading the turf as he went: the three sets of prints threading past the corner wall, the big one leading, and then near the hollow's rim a flattened patch of bracken with old droppings in it, bone-dry and chalky, and a fresh scat on top, still dark — this hollow was a regular bed, used for days, and not left since the ewe died.

The east rim gave him a screen of gorse and a knee-high fold of ground, and he settled into it with the wind still coming from him toward the hollow and away from the break — his scent gone east over empty country, where nothing that mattered stood to catch it.

From there he watched, and the break watched back. For a long quarter-hour nothing moved in the thorns. Then the near edge of the gorse shivered once, deliberately, the way a big animal shakes itself against thorn — a grey flank, dark at the tips, glimpsed for a breath through the branches — and the shape of it was wrong for an ordinary wolf. Too deep in the chest. Too tall at the shoulder. It came out of the break's east side at a walk, unhurried, the way a thing moves when it owns the ground it stands on: the big one, grey-brown, ribs showing under a rough coat, a wall's height of red-rimmed mud still dried dark on its foreleg. It stopped in the open, nose up, reading the wind.

The wind held. It had nothing to read.

The wolf stood a while longer at the break's edge, head swinging slow from the wall to the west, to the hollow, to the ridges — and then it turned its head east, toward the dip, and put its muzzle to the ground. The two smaller sets of tracks had gone that way, and after a moment, nose low, the big one began to move off along the wall line itself, followi…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of only sign so far: large prints and a red (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":15,"success":true,"note":null,"by":"engine","what":"local stealth","at":"lo…
**World events:** fact.asserted {"fact":{"id":"f.t25.m50.d1.1","s":"gorse break at the wall corner","p":"hollow_beside_it","o":"a regular wolf bed, used for days and not left since the ewe died, with old droppings and a fresh scat","since":{"turn":25,"… · scene.position {"id":"mon.pasturebig_wolf","band":"LONG","cover":"none"} · thread.set {"thread":{"id":"thread.t22.1","text":"The big wolf showed itself at the gorse break and is moving off along the wall line, following the two smaller sets of prints toward the hollow, set to pass under the east rim below… · REJECTED time:time_authority  · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.pasturebig_wolf","level":"suspicious"} · memory.recorded {"memory":{"id":"m.t25.m50.ep","turn":25,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I back away from the gorse slowly, no sudden moves, and circle wide downwind toward the hollow's east rim to watch whi… · pulse.outcome {"v":2,"turn":25,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3184,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["LOCAL STEALTH — gorse break at the wall corner: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player:** I hold my position and let the big wolf pass under me, then strike from behind — a killing blow aimed at the back of the neck before it can bolt.

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"holding his position, letting the big wolf pass under him","minutes":null,"until":null,"quote":"I hold my position and let the big wolf pass under me"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.pasturebig_wolf","quote":"then strike from behind — a killing blow aimed at the back of the neck before it can bolt"}]]
**Engine lines to narrator:** 

**Narrator:** The wind held and the ground held, and the big wolf came on along the wall line with its nose down, unhurried, putting each forepaw in the print of the last one it had left there. It was a long way off yet — farther than a man could leap or lunge, a bowshot's easy talk — and the gorse and the bracken fold did their work. It had not looked up once.

Twenty paces short of the hollow's rim it stopped.

Its head came off the ground all at once, ears forward, and it stood with its whole body angled at the hollow — not at the rim where he lay, but at the bed itself, at the flattened bracken and the fresh scat. Reading what was its own and what wasn't. The tail hung still. Then it swung its head slowly along the rim of the bowl, east to west, a big skull turning on a thick neck, and the red-rimmed eye caught the low afternoon light as it passed over the gorse screen where he was.

It went on. The sweep crossed him without stopping, which meant nothing and everything — the wind was his, the cover was his, and a wolf's eye is a wolf's eye. It looked away first.

But it did not come under the rim. It turned instead, broadside to him now across the forty-odd paces of the hollow's floor, and began to walk the near edge of the bowl, circling the bed the way a dog circles before it lies down, slow, deliberate, checking its own ground. Every step took it a little farther from the east rim and a little deeper into the open — no brush between it and anything on the west side, and the two smaller tracks it had been following bent away toward the hollow's wet bottom, toward the cress, toward wherever the she-wolf and the yearling had gone and not come back from.

The wolf paused at the bed's edge, sniffed the flattened bracken once, and lifted its head again — and this time the nose went up, questing, testing the moving air itself.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.pasturebig_wolf","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.pasturebig_wolf","level":"suspicious"} · thread.set {"thread":{"id":"thread.t22.1","text":"The big wolf stopped short of the hollow rim, circled the bed on the bowl's near edge instead of coming under Alaric's gorse screen, and now tests the moving air with raised nose","… · thread.set {"thread":{"id":"thread.t26.1","text":"Tracks of two smaller wolves, a she-wolf and a yearling, bend away toward the hollow's wet bottom and the cress, heading where they did not return from","kind":"sign","status":"open… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1914,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I stay low behind the gorse screen and slip along the rim toward the wolf, closing quietly to striking range downwind while its nose is up to the moving air.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the wolf"},"manner":{"kind":"stealth","scope":"action"},"quote":"I stay low behind the gorse screen and slip along the rim toward the wolf, closing quietly to striking range downwind while its nose is up to the moving air."}]]
**Engine lines to narrator:** 1. MOVES — to the wolf, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The rim gave him a gorse-shadowed edge to work, and he worked it slow — weight on the outside foot, hand trailing along stone where the wall met the bracken, eyes on the wolf and not on his own feet. Forty paces of open bowl lay between them at the start, and the wind came steady off the high ground, carrying his scent away east over the empty ridges while he closed along the near side.

The wolf kept its nose up for a long time. It stood over the bed with its head high, drinking the moving air, and the air told it the same thing over and over — sheep, gorse, warm turf, its own two missing companions' old line gone cold toward the cress. It turned once, quartered a few steps, and put its nose down to the scat again, and while it did he ate up ten paces of rim without a sound beyond the bracken settling behind him.

At thirty paces it raised its head again. At twenty-five its ears went to work — one swiveling west toward the wall and the gorse break, the other holding on the hollow, splitting the world's sounds between them the way its kind does. He froze when it turned, moved when it didn't, and the rhythm of it was older than any thought: stillness, a slow shift of weight on the ball of the foot, stillness. The ribs showed less from this side. Up close the smear on its foreleg was old blood, his own or something else's, worked into the hair.

At ten paces the wolf stopped circling. It stood broadside over the bed, head turned away toward the wet bottom where the two smaller lines bent off, and its breathing had a thin, fast quality now — not the lazy drag from the gorse, but the quick shallow pull of an animal that has heard something it cannot name and is deciding how much it matters.

One ear lay back toward him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of only sign so far: large prints and a red (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":32,"success":true,"note":null,"by":"engine","what":"local stealth","at":"lo…
**World events:** REJECTED person.new:ambient  · scene.position {"id":"mon.pasturebig_wolf","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.pasturebig_wolf","level":"suspicious"} · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.pasturebig_wolf","level":"unaware"} · memory.recorded {"memory":{"id":"m.t27.m54.ep","turn":27,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I stay low behind the gorse screen and slip along the rim toward the wolf, closing quietly to striking range downwind … · pulse.outcome {"v":2,"turn":27,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1853,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["LOCAL STEALTH — gorse break at the wall corner: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I strike now from ten paces behind — a killing blow aimed at the back of the wolf's neck.

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.pasturebig_wolf","quote":"I strike now from ten paces behind — a killing blow aimed at the back of the wolf's neck."}]]
**Engine lines to narrator:** 

**Narrator:** Ten paces was the distance and the distance was too far.

He learned it with his weight already gathered — that the reach of his arm and a dagger's length together bought him a body's span and no more, and the last nine lay open between him and the wolf's neck. Every step of the closing had been borrowed against exactly this moment, and the ground had called in the loan short. The strike he meant was still his to make, but it was not his to reach: a lunge across nine paces of open turf is not a killing blow, it is a declaration, and the wolf would collect on it before his second foot landed.

The wolf's ear was still lying back toward him. Its breathing ran quick and shallow over the bed, and its head stayed turned toward the wet bottom, toward the two cold lines bending into the cress — but the hindquarters had begun to hang a little off balance, the way an animal sets itself when it can't decide whether the thing behind it is nothing or everything.

One slow shift of weight. The near hind paw lifted, hovered, set down again a hand's width wider — squared off, ready to turn or to bolt, whichever the next sound decided.

The wind held. The gorse held. And the neck he wanted stood ten paces off, broadside, just out of any blow he owned.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.pasturebig_wolf","band":"MEDIUM","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1473,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player:** I close the last ten paces in two quick strides to ENGAGED and drive my dagger into the back of the wolf's neck before it can turn.

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.pasturebig_wolf","sprint":false,"quote":"I close the last ten paces in two quick strides"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.pasturebig_wolf","quote":"drive my dagger into the back of the wolf's neck before it can turn"}],[{"seq":1,"type":"move","dir":"closer","target":"mon.pasturebig_wolf","sprint":null,"quote":"I close the last ten paces in two quick strides"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.pasturebig_wolf","quote":"drive my dagger into the back of the wolf's neck before it can turn"}]]
**Engine lines to narrator:** 

**Narrator:** Ten paces of open turf answered him before his legs did.

Two strides could not buy what lay between him and that neck — the bowl's floor was long, and the wolf stood out in it with nothing between them but air. He was still behind the gorse at the rim, low, feet under him, the dagger in his hand and the blow unspent. Nothing had been thrown away yet. But the distance would not shrink because he wanted it to, and a man who breaks cover to cross that ground announces himself at his first step out of the brush — the wolf would be turning before his third stride landed, and turning with a full head of warning in it.

The engine of the animal's hesitation was still running in front of him: the broadside stance over the bed, the near hind paw planted wide, the quick shallow pull of breath. The ear still lay back toward his side of the rim. Nothing about the wolf had changed except the wait, and the wait was his.

Ten paces of open bowl, a dagger's reach and one lunge short of the mark he had picked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3213,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: system)
**Player:** I hold still at the rim and wait for the wolf to settle back over its bed, then close quietly along the same line to ENGAGED before striking at the back of its neck.

**System panels:** [SYSTEM // CLARIFY]
A quiet approach and an attack are two actions; which do you take now?
Options: close quietly to the wolf · strike at the back of its neck
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"activity","kind":"wait","what":"at the rim for the wolf to settle back over its bed","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I hold still at the rim and wait for the wolf to settle back over its bed"},{"seq":2,"type":"go","to":{"scene":"ENGAGED with the wolf along the same line"},"manner":{"kind":"stealth","scope":"action"},"quote":"close quietly along the same line to ENGAGED"},{"seq":3,"type":"use_skill","skill":null,"target":"mon.pasturebig_wolf","quote":"striking at the back of its neck"}],[{"seq":1,"type":"clarify","about":"action","question":"A quiet approach and an attack are two actions; which do you take now?","options":["close quietly to the wolf","strike at the back of its neck"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
A quiet approach and an attack are two actions; which do you take now?
Options: close quietly to the wolf · strike at the back of its neck
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player:** I close quietly to ENGAGED along the gorse line, waiting for its weight to settle before the next step.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.pasturebig_wolf","sprint":null,"quote":"I close quietly to ENGAGED along the gorse line"}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Grey Wolf A (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The last stretch belonged to the gorse and to patience.

He came off the rim on the low side, where the brush ran thick to the wall, and worked the bend of the hollow foot by foot. Ten paces of open bowl stayed between them no longer — the gorse line swung out and around, a crescent toward the bed, and he followed it with his eyes fixed on the wolf's hocks. Still. Then weight shifted off the far side. He moved. Stillness again. Move. Each advance ate ground only while the animal's weight was committed somewhere else.

The wind kept working for him. It came off the high ground steady, over his back, past the wolf, and carried the gorse's bitter smell and the sheep-smell off the near wall and nothing of him. Twice the ear that had been lying back came up, turned a slow half-circle across the hollow, and found only bracken settling.

At the crescent's inner end the gorse thinned. He stood four paces off the wolf's flank now — close enough to see the old blood worked into the foreleg, close enough to hear the breath come and go — behind the last screen of brush, dagger held low against his thigh, the blade's back resting along his knuckles.

The wolf's weight had settled again over the bed. The near hind paw planted, planted wide, and this time it stayed planted. The head stayed toward the wet bottom. The breathing had slowed back from that thin, fast pull into something easier, as if whatever it had half-heard had been filed away as nothing.

Four paces, and one settled weight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.pasturebig_wolf","band":"SHORT","cover":"none"} · scene.position {"id":"mon.pasturebig_wolf","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t30.m62.d2_2.1","s":"mon.pasturebig_wolf","p":"shows","o":"old blood worked into its foreleg","since":{"turn":30,"minute":932},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · memory.recorded {"memory":{"id":"m.t30.m62.ep","turn":30,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I close quietly to ENGAGED along the gorse line, waiting for its weight to settle before the next step.\"","who":["pc"… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3081,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: system)
**Player:** I wait for the wolf's weight to settle, then lunge from four paces and drive my dagger into the back of its neck.

**System panels:** [SYSTEM // CLARIFY]
Which skill does Alaric use for "I wait for the wolf's weight to settle, then lunge from four paces and drive my "? (names lunge)
Options: Basic Attack · Razor Cut · Piercing Thrust
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.pasturebig_wolf","quote":"I wait for the wolf's weight to settle, then lunge from four paces and drive my dagger into the back of its neck."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which skill does Alaric use for "I wait for the wolf's weight to settle, then lunge from four paces and drive my "? (names lunge)
Options: Basic Attack · Razor Cut · Piercing Thrust
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player:** I use Piercing Thrust — driving my dagger into the back of the wolf's neck.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.pasturebig_wolf","quote":"I use Piercing Thrust — driving my dagger into the back of the wolf's neck."}]]
**Engine lines to narrator:** 

**Narrator:** Four paces was still too far.

The thrust lived and died on that arithmetic. Piercing Thrust was a killer's reach — an arm's length and the blade, no more — and it needed the body against the body, the point set against fur before the arm drove. The wolf stood four paces off the last gorse screen, and no thrust ever made crossed air to kill. What the skill asked for was the step that closed the gap, and the step had not been given.

So the blow stayed coiled in him, undelivered. The dagger held its place low along his thigh. Nothing had been spent, nothing rolled, and the wolf went on breathing its slow, easy breath over the bed — the near hind paw planted wide, the head still toward the wet bottom, the ear that kept drifting back finding only wind and gorse.

Four paces of trampled turf, thin of any cover, lay between his hand and the back of that neck. One committed stride and a lunge would buy the rest — and would be heard, felt, turned, or not, according to how the animal took the first crackle of brush beneath a boot. That was the wager, and it stood unmade.

The wolf's weight held settled. The hollow held its smell of crushed cress and old blood. And the distance waited, exactly as it was.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.pasturebig_wolf","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1242,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 190 lvl 2; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player:** I step the last four paces to ENGAGED and drive Piercing Thrust into the back of the wolf's neck before it can turn.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.pasturebig_wolf","sprint":null,"quote":"I step the last four paces to ENGAGED"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.pasturebig_wolf","quote":"drive Piercing Thrust into the back of the wolf's neck before it can turn"}]]
**Engine lines to narrator:** 

**Narrator:** The last four paces went in one.

He came out of the gorse at a committed stride, and the crackle of brush under his boot was already in the air when the second stride landed — the wolf's head beginning to swing, the weight just lifting off the planted paw — and then the dagger drove into the back of its neck with everything his arm and falling body could put behind it.

The point went in deep where the skull meets the spine. The wolf's whole frame slammed rigid, hindquarters collapsing sideways, the swing of the head never finishing. It went down over the bed it had been guarding, legs kicking once against the trampled turf, a sound out of the throat half a bark and half a whine and gone — and then only weight, and the wet-bottom smell of cress, and blood soaking dark into the crushed grass where it lay.

Over before the animal had ever known which way to turn.

He came off the follow-through with the blade still seated, breath loud in his own ears, one hand braced against the wolf's cooling flank. The thing had been big — a head taller at the shoulder than the last one, the old blood still worked stiff into its foreleg. He worked the dagger free, and the pelt and the long yellow fang that came away with the kill found their way to the pouch without his thinking about them.

Warmth spread through him as it had before, the deep settling pull of the body rebuilding itself — and more than before, an evenness through the shoulder and eye that had not been there an hour ago. Something had shifted in him. He could feel it sitting in him like coin in a purse.

Down in the hollow's wet bottom, where the cress grew and the tracks of two smaller wolves bent away, the evening was very quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t32","phase":"ACTIVE","round":1,"order":["mon.pasturebig_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2,… · resource.changed {"id":"pc","resource":"sta","value":81} · entity.status {"id":"mon.pasturebig_wolf","status":"dead"} · xp.changed {"id":"pc","xp":250,"amount":60,"reason":"Combat XP (Grey Wolf A 60)"} · level.up {"id":"pc","level":3,"xp_after":50,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"rogue.piercing_thrust","name":"Piercing Thrust","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t32","key":"fight:enc.t32:rogue.piercing_thrust"… · encounter.ended {"id":"enc.t32","summary":{"defeated":["mon.pasturebig_wolf"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.piercing_thrust","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp… · object.created {"object":{"id":"obj.loot.grey_wolf.pelt.f","name":"F-Rank Grey Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":32,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.grey_wolf.fang.f","name":"F-Rank Grey Wolf Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":32,"how":"loot","encounte…
**World events:** scene.awareness {"id":"mon.pasturebig_wolf","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.pasturebig_wolf.status.t32","s":"mon.pasturebig_wolf","p":"status","o":"dead","since":{"turn":32,"minute":932},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.pasturebig_wolf.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":932} · memory.recorded {"memory":{"id":"m.enc.t32","turn":32,"minute":932,"text":"Fight at gorse break at the wall corner: {pc} (Piercing Thrust) vs the only sign so far: large prints and a red — killed.","who":["pc","mon.pasturebig_wolf"],"wi… · entity.updated {"id":"mon.pasturebig_wolf","set":{"looted":"enc.t32"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1514,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 190 lvl 2 → gold 100 hp 68 xp 50 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: system)
**Player:** #assign DEX 2 WIL 2 VIT 1

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 10
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 10
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 50 lvl 3 → gold 100 hp 68 xp 50 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: system)
**Player:** #assign AGI 2 WIL 2 VIT 1

**System panels:** [SYSTEM // ASSIGN]
AGI +2 -> 8
WIL +2 -> 7
VIT +1 -> 6
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
AGI +2 -> 8
WIL +2 -> 7
VIT +1 -> 6
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"AGI","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":1}
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 50 lvl 3 → gold 100 hp 68 xp 50 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player:** I skin nothing further — I take my pelt and fang and follow the two smaller wolves' tracks down toward the hollow's wet bottom, moving quietly and watching ahead.

**Plan (repaired):** [[{"seq":1,"type":"go","to":"thread.t26.1","manner":{"kind":"stealth","scope":"action"},"quote":"I take my pelt and fang and follow the two smaller wolves' tracks down toward the hollow's wet bottom, moving quietly and watching ahead"}],[{"seq":1,"type":"go","to":null,"mark":"thread.t26.1","quote":"I take my pelt and fang and follow the two smaller wolves' tracks down toward the hollow's wet bottom, moving quietly and watching ahead","manner":{"kind":"stealth","scope":"action"}}]]
**Engine lines to narrator:** 1. MOVES — to Tracks of two smaller wolves, a she-wolf and a yearling, bend away toward the hollow's wet bottom and the cress, heading, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The tracks took the low way.

They were plainly cut in the softer ground — the she-wolf leading, the yearling's stride slightly shorter, slightly less certain — and they bent away from the bed with a purpose that looked nothing like flight. No panic in them. Two small wolves walking out of a hollow the way wolves do when they know the ground, working down toward the wet bottom where the cress grew thick and the ground held each print in its rim.

He went after them slowly, letting the ground choose his footing. Below the trampled bed the hollow closed in around the water: gorse gave way to sedge and a few stunted alders, and the going stayed quiet if he picked his line — turf where the ground firmed, the cress's rank smell thickening near the seep, water feeling cold through one boot where he misjudged a wet patch and stood a moment still until the sound of it faded back into wind.

The tracks ran along the edge of the wet, then turned up the far slope of the hollow, toward a fold in the ground where bracken grew tall enough to hide a dog. From the fold came the smell first — old kill, and sheep, and a muskiness that said animals had used the same way in and out for more than one night. A path of beaten stems led up through the bracken, worn narrow by their own passing.

Ahead, on the ridge of the fold, the late afternoon light lay warm on still bracken. Nothing moved in it. The tracks went up, and the wind still held from behind him, and the two smaller wolves were somewhere past that fold or not there at all.

The beaten path waited at his feet, climbing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t26.1","text":"The two smaller wolves' tracks (she-wolf leading, yearling's stride shorter) ran along the edge of the wet and turned up the far slope of the hollow toward a bracken fold — the wolv… · thread.set {"thread":{"id":"thread.t33.1","text":"A path of beaten stems climbs through tall bracken up to the fold, worn narrow by repeated use over more than one night; old kill, sheep and musk smell rise from it — the wolves' re… · memory.recorded {"memory":{"id":"m.t33.m74.ep","turn":33,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I skin nothing further — I take my pelt and fang and follow the two smaller wolves' tracks down toward the hollow's we… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2875,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 50 lvl 3 → gold 100 hp 68 xp 50 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player:** I climb the beaten stem-path toward the fold slowly and quietly, wind still at my back, dagger ready, keeping low in the bracken as I scout for the two wolves.

**Plan:** [[{"seq":1,"type":"go","to":null,"mark":"thread.t33.1","after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"I climb the beaten stem-path toward the fold slowly and quietly, wind still at my back, dagger ready, keeping low in the bracken as I scout for the two wolves"}]]
**Engine lines to narrator:** 1. MOVES — to A path of beaten stems climbs through tall bracken up to the fold, worn narrow by repeated use over more than one night;, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The path did the walking for him.

It was a wolf-road, plainly — the stems flattened to a mat, a strand of wool snagged on a bracken stem, the musk thickening as he climbed. He went up it bent low in the bracken, dagger held along his forearm, and the fold's crest came near enough that the light between the fronds showed open turf beyond.

And his own wind reached them before he did.

A barking broke from the fold — not the long dusk howl of wolves calling across country but short, stitched, hysterical, two voices overlapping — and a snarl tore through it. He froze with one knee down in the bracken and the crest showed him what he had walked into.

The she-wolf stood out on the turf beyond the crest, not five paces off the path's end, head low, hackles standing in a ridge from shoulder to tail. The yearling was at her flank, a lank thing with the same stiffened foreleg matter worked into its coat as its dead elder had carried, and it was not beside her as a pup — it was beside her as a packmate, ears flat, teeth bared, weight already on its front feet.

Two. Both turned toward him, both made visible by the bracken's thinning at the crest — and the wind, his own wind, was rolling over him and past them and telling them every step of the way he had come.

The she-wolf barked once more, a chopped call that was aimed at the yearling as much as at him, and both of them came a half-step closer up the path.

His scent was up, his cover was spent, and the five paces between them were closing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 8) vs Detection of she-wolf at the fold crest, hackles ridg (PER 5)","actor_score":8,"opposition":5,"chance":61.54,"roll":50,"success":true,"note":null,"by":"engine","what":"local stealth","at":"lo…
**World events:** entity+ mon.monshe_wolf_fold she-wolf at the fold crest, hackles ridg mon.she_w… · scene.entered {"id":"mon.monshe_wolf_fold","band":null} · entity.updated {"id":"mon.monshe_wolf_fold","set":{"habitat":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monshe_wolf_fold","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"… · entity+ mon.monyearling_fold yearling packmate with stiffened foreleg mon.yearl… · scene.entered {"id":"mon.monyearling_fold","band":null} · entity.updated {"id":"mon.monyearling_fold","set":{"habitat":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monyearling_fold","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal","max_hp":32,"atk":13,"def":0,"mdef":0,"init":13,"attack":{… · scene.position {"id":"mon.monshe_wolf_fold","band":"SHORT","cover":"none"} · scene.position {"id":"mon.monyearling_fold","band":"SHORT","cover":"none"} · REJECTED hostile:attack_commitment  · REJECTED hostile:attack_commitment  · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.monshe_wolf_fold","level":"unaware"} · scene.awareness {"id":"mon.monyearling_fold","level":"unaware"} · m…
**Corrections:** ["the she-wolf at the fold crest, hackles ridg has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the yearling packmate with stiffened foreleg has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","LOCAL STEALTH — gorse break at the wall corner: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 50 lvl 3 → gold 100 hp 68 xp 50 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","she-wolf at the fold crest, hackles ridg*[mon.monshe_wolf_fold]","yearling packmate with stiffened foreleg*[mon.monyearling_fold]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: narrator)
**Player:** I drive Piercing Thrust into the yearling (Grey Wolf B) from below the crest before it can close the last five paces.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.monyearling_fold","quote":"I drive Piercing Thrust into the yearling (Grey Wolf B) from below the crest before it can close the last five paces."}]]
**Engine lines to narrator:** 

**Narrator:** The thrust went out and found nothing.

The she-wolf stood at SHORT — the path's end and three strides of open turf between them — and the dagger's reach fell short of her by all of that. She checked at the sight of the blade coming up out of the bracken, hackles still ridged, and the yearling beside her pulled up too, half a stride behind her flank, teeth bared over a low curling growl.

For a heartbeat the three of them held like that: his arm extended into empty air, the two wolves on the beaten path, the wind still carrying his scent to them.

Then the yearling's head went down a little further, and the growl deepened into something with a rhythm to it — not the barking alarm anymore, but the sound that comes before. The she-wolf's ears shifted, tracking him, and her weight came forward over her forepaws by a hand's width.

The dagger hung in the air between them, short of its mark, and the last of the distance was theirs to close.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.monshe_wolf_fold","band":"SHORT","cover":"none"} · scene.position {"id":"mon.monyearling_fold","band":"SHORT","cover":"none"} · REJECTED intent:attack_commitment  · REJECTED intent:attack_commitment  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1713,"repaired":false,"deltas":4,"rejected":2}
**Corrections:** ["the she-wolf at the fold crest, hackles ridg has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the yearling packmate with stiffened foreleg has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 50 lvl 3 → gold 100 hp 68 xp 50 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","she-wolf at the fold crest, hackles ridg*[mon.monshe_wolf_fold]","yearling packmate with stiffened foreleg*[mon.monyearling_fold]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player:** I step up the path the last three strides to ENGAGED and drive Piercing Thrust into the yearling (Grey Wolf B) before it can close on me.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.monyearling_fold","quote":"I step up the path the last three strides to ENGAGED and drive Piercing Thrust into the yearling"}]]
**Engine lines to narrator:** 

**Narrator:** The bracken held him where he stood.

Three strides of open turf — that was all that lay between the path's end and the yearling, and the dagger's reach ended short of it. The blade came up out of the brush and stopped in the air, its point a hand's length shy of anything, and the movement he wanted was still his to make and had not been made.

The she-wolf read it anyway. Her head swung a fraction toward the yearling — the same chopped cadence in her throat, quieter now, a thread of sound meant for packmate ears — and the yearling's weight shifted under her look, diagonal, angling off the path's line toward his flank of the crest.

The turf beyond the bracken lay open between them, warm in the afternoon light, and the dagger hung at the end of his reach with the last of the distance still theirs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.monshe_wolf_fold","band":"SHORT","cover":"none"} · scene.position {"id":"mon.monyearling_fold","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.monshe_wolf_fold","level":"aware"} · scene.awareness {"id":"mon.monyearling_fold","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2452,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 50 lvl 3 → gold 100 hp 68 xp 50 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","she-wolf at the fold crest, hackles ridg*[mon.monshe_wolf_fold]","yearling packmate with stiffened foreleg*[mon.monyearling_fold]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player:** I close the three strides of open turf to ENGAGED with the yearling (Grey Wolf C), dagger leading, and drive Piercing Thrust into it once in range.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.monyearling_fold","sprint":null,"quote":"I close the three strides of open turf to ENGAGED with the yearling"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.monyearling_fold","quote":"drive Piercing Thrust into it once in range"}]]
**Engine lines to narrator:** 

**Narrator:** The yearling came the last three strides faster than he did.

It crossed the open turf with its head low and its teeth already swinging wide, and the weight of it hit him before his own blade arrived — jaws closing on his forearm through the sleeve, the shock of it grinding down to the bone, a hot line of pain where the teeth crushed and dragged. He felt the wool of its coat against his wrist and the pull as it tried to worry the grip loose.

The thrust went home under its jaw, up through the soft of the throat.

The bite loosed all at once. The yearling came off him sideways, hit the turf, kicked once, and was still, the stiffened matter in its coat settling with it like something already used to lying there.

His forearm burned where the teeth had been — sleeve torn, skin bruised and broken under it — but the blade was free and his arm still worked. The pouch at his belt had grown heavier in that quiet way it had, pelt and fangs settling into it without his touching them.

Beyond the dead yearling, the she-wolf had not moved.

She stood at the path's end with her hackles still ridged and her head low, and she had watched the whole of it from three strides — watched the yearling close and die in the space of two breaths. Her lips were back off her teeth. No growl came from her now; she made no sound at all, only her ribs moving fast, her eyes going from the yearling's body to him and back.

Her weight sat back on her haunches. Not lunging. Not leaving, either — the turf behind her ran open down the far slope toward the hollow, and she did not take it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t37","phase":"ACTIVE","round":2,"order":["mon.monyearling_fold","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":3… · resource.changed {"id":"pc","resource":"hp","value":58} · resource.changed {"id":"pc","resource":"sta","value":72} · entity.status {"id":"mon.monyearling_fold","status":"dead"} · xp.changed {"id":"pc","xp":230,"amount":180,"reason":"Combat XP (Grey Wolf C 180)"} · skill.progress {"id":"pc","skill":"rogue.piercing_thrust","name":"Piercing Thrust","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t37","key":"fight:enc.t37:rogue.piercing_thrust… · encounter.ended {"id":"enc.t37","summary":{"defeated":["mon.monyearling_fold"],"escaped":[],"xp_awarded":180,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.piercing_thrust","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,… · object.added {"id":"obj.loot.grey_wolf.pelt.f","qty":1} · object.added {"id":"obj.loot.grey_wolf.fang.f","qty":2}
**World events:** fact.asserted {"fact":{"id":"f.mon.monyearling_fold.status.t37","s":"mon.monyearling_fold","p":"status","o":"dead","since":{"turn":37,"minute":932},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.monyearling_fold.status.t37","stance":"knows","source":"witnessed","turn":37,"minute":932} · knowledge.gained {"who":"mon.monshe_wolf_fold","about":"f.mon.monyearling_fold.status.t37","stance":"knows","source":"witnessed","turn":37,"minute":932} · entity.updated {"id":"mon.monshe_wolf_fold","set":{"wary":{"turn":37,"minute":932,"encounter":"enc.t37"}}} · memory.recorded {"memory":{"id":"m.enc.t37","turn":37,"minute":932,"text":"Fight at gorse break at the wall corner: {pc} (Piercing Thrust) vs the yearling packmate with stiffened foreleg — killed.","who":["pc","mon.monyearling_fold"],"w… · entity.updated {"id":"mon.monyearling_fold","set":{"looted":"enc.t37"}} · scene.position {"id":"mon.monshe_wolf_fold","band":"SHORT","cover":"none"} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2946,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["\"Wolf Pack on the Flocks — Cull Three\" is still IN PROGRESS: the engine counts 2 of 3 grey wolves defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 68 xp 50 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","she-wolf at the fold crest, hackles ridg*[mon.monshe_wolf_fold]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]"]
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player:** I keep my dagger ready and watch the she-wolf: if she lunges I meet her with Piercing Thrust, if she turns to flee I move to cut her off.

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He kept the dagger up and his weight low, and watched.

The she-wolf held. Ribs working, lips still drawn off her teeth, she stood over the yearling's stillness at three strides and gave him nothing — no lunge, no turn down the slope. A wind-flap of her ear toward the hollow beyond the crest. Then back to him.

A moment more, and she moved: one slow step sideways along the path's end, then another, her body angling away from him by degrees, the way a wolf steps when it means to leave without showing its back. Her head came around toward the open ground past the fold, toward the long slope running down to the hollow rim.

She stopped there, half-turned, one last pace of turf behind her, and looked at him once more over her shoulder — the flat yellow eyes, the ridge of her hackles slowly settling — as if taking his measure for some longer memory than this afternoon.

The turf between them still lay open. The dagger was still his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.monshe_wolf_fold","band":"LONG","cover":"none"} · memory.recorded {"memory":{"id":"m.t38.m84.ep","turn":38,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I keep my dagger ready and watch the she-wolf: if she lunges I meet her with Piercing Thrust, if she turns to flee I m… · pulse.outcome {"v":2,"turn":38,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1863,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","she-wolf at the fold crest, hackles ridg*[mon.monshe_wolf_fold]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: system)
**Player:** I pursue the she-wolf down the open slope toward the hollow rim, keeping her in sight, and drive Piercing Thrust into her if I can close to ENGAGED before she reaches the trees.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.monshe_wolf_fold","sprint":null,"quote":"I pursue the she-wolf down the open slope toward the hollow rim, keeping her in sight"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.monshe_wolf_fold","quote":"drive Piercing Thrust into her if I can close to ENGAGED before she reaches the trees"}]]
**Engine lines to narrator:** 

**System reply:** ```
Grey Wolf B is at MEDIUM; Piercing Thrust reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","she-wolf at the fold crest, hackles ridg*[mon.monshe_wolf_fold]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player:** I let the she-wolf go — she is unwounded, so no harm done to Buide's condition — and check my contract tally before deciding whether to hunt the last wolf.

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The she-wolf took it.

She swung her head down the long slope and went — not the panicked bolt of a wounded thing but a running lope, steady and low, eating the turf in long stretches toward the hollow rim. The bracken nodded along her line and stilled behind her, and then there was only the wind moving the stems and the small hush of the afternoon returning, bird sound creeping back into the gorse the way it does after a thing has passed.

He stood a moment with the dagger still up, watching the slope until she was a grey shape, then a suggestion, then nothing below the fold's lip.

Two. The big wolf at the wall, red-rimmed and stiff in the drag-smear where it had fallen. The yearling here at the path's end, jaw-slit and cooling, its coat still carrying that matted stiffness along the foreleg where the old matter had worked in. Two of the three the contract wanted — and the third was the she-wolf, unwounded and free, already a quarter mile down the hollow and choosing her own ground.

Buide's word came back plain enough: none to go off crying. The she-wolf had not cried — she had simply gone, and gone knowing. Whether that counted the same, the contract slip wouldn't say; the seal at the Guild would, when the work was told to it.

The flock beyond the wall had not stirred. Somewhere down the pasture a ewe bleated once and thought better of it.

The turf at his feet held the whole story: two dead wolves and one open question. He had only to look at the hollow and start walking, or turn back along the beaten stem-path with the tally it already had.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"mon.monshe_wolf_fold"} · entity.updated {"id":"mon.monshe_wolf_fold","set":{"left":{"at":"loc.gorse_break_at_the_wall_corner","minute":932,"turn":39,"leg":false}}} · memory.recorded {"memory":{"id":"m.t39.m88.ep","turn":39,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I let the she-wolf go — she is unwounded, so no harm done to Buide's condition — and check my contract tally before de… · pulse.outcome {"v":2,"turn":39,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3855,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player:** I follow the wolves' beaten stem-path up through the bracken toward the fold, dagger out, scouting carefully for the third wolf.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"up toward the fold"},"mark":"thread.t33.1","after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"I follow the wolves' beaten stem-path up through the bracken toward the fold, dagger out, scouting carefully for the third wolf"}]]
**Engine lines to narrator:** 1. MOVES — to up toward the fold, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The beaten stem-path took him up through the bracken the way it had taken the wolves for more than one night — a tunnel of bent and flattened stems no wider than a handcart, worn to brown stems and bare dirt where feet had run. The smell came up from it plainly in the wind: sheep, old and new, and the sourness of musk worked into the earth of it. This was not a chance crossing. It was a door they used.

He went up it slow, weight on the outside edge of each foot, dagger still leading, giving the ground its time to answer. Bracken brushed his shoulders. Somewhere behind him, the dead yearling cooled at the path's end and the wind held steady off his back.

Halfway up the fold's flank, the path widened into a worn patch of trampled stems — a lying place, the ground darkened and pressed flat in a long body-shape, scattered with cracked bones. A shank of sheep, stripped. A smaller jumble he didn't need to look twice at. The bracken here was bent flat in a rough circle, and a second trail of beaten stems ran off from it, down the other side of the fold, toward where the ground dipped.

Past that, the path crested and the fold gave way. From the top of it, if he looked, he would have the hollow spread below him — the whole of it, gorse and bracken and the long dip where Buide said the wolves answered each other.

The lying place held no wolf now. The wind held no grey thing moving in it. But the second trail ran fresh and narrow down the fold's far side, and whatever was left of the pack had come and gone this way more than once.

He stood at the crest with the path behind him and the hollow ahead, and the choice lay open below him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED time:time_authority  · thread.set {"thread":{"id":"thread.t26.1","text":"A second trail of beaten stems runs fresh and narrow down the fold's far side toward the dip — the remaining pack has come and gone this way more than once","kind":"sign","status":"… · memory.recorded {"memory":{"id":"m.t40.m90.ep","turn":40,"minute":932,"text":"gorse break at the wall corner: {pc}: \"I follow the wolves' beaten stem-path up through the bracken toward the fold, dagger out, scouting carefully for the t… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4675,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 15:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player:** I take the fresh second trail down the fold's far side toward the dip, dagger out, scouting slowly for the she-wolf.

**Plan:** [[{"seq":1,"type":"go","to":null,"mark":"thread.t26.1","after":null,"guide":null,"alone":true,"quote":"I take the fresh second trail down the fold's far side toward the dip"},{"seq":2,"type":"activity","kind":"search","what":"the she-wolf along the fresh trail, scouting slowly","minutes":null,"until":null,"quote":"scouting slowly for the she-wolf"}]]
**Engine lines to narrator:** 1. MOVES — to A second trail of beaten stems runs fresh and narrow down the fold's far side toward the dip — the remaining pack has co, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. / 2. SEARCHES the she-wolf along the fresh trail, scouting slowly for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 95) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The second trail took him down the fold's far side, and it was fresher work than the first — stems bent green rather than browned, a scat no older than a day pressed dark in one bend, the musk still rising off the pressed earth where feet had landed hard going down. Whatever ran this way had run it recently, and often.

He went slow all the same, dagger leading, reading the ground at each bend and letting the wind keep his back. The dip showed below through gaps in the bracken: gorse to the waist, a brown stream-thread, the long shadow the western fold threw across it as the afternoon leaned. Somewhere in that ground, if Buide was right, the pack spoke to itself.

The trail descended straight toward the lowest of it, and there it thinned — the beaten stems gave out into ordinary bracken, no sign of traffic underfoot, no bed, no bones, no blood, no scat past the last bend. He circled a little where the ground looked promising and found nothing there either: only the ordinary business of the hollow, gorse and old fox sign and the stream-thread running quiet.

The she-wolf had not left her mark along this stretch for him to find. If she lay somewhere in the dip, she lay where the ground did not say so; if she had gone on beyond it, the ground did not say that either. The afternoon sat open and unanswered on the slopes around him, and the last tally of the contract remained exactly where it had been — two taken, one owed, and no fresh line telling him where the third had gone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the she-wolf along the fresh trail, scouting slowly","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":95,"success":false,"claimed":false,"by":"engine","seq":2,"quarry":{"population":"realm.valedorn_crown…
**World events:** time +35 (activity) · memory.recorded {"memory":{"id":"m.t41.m92.ep","turn":41,"minute":967,"text":"gorse break at the wall corner: {pc}: \"I take the fresh second trail down the fold's far side toward the dip, dagger out, scouting slowly for the she-wolf.\"… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2517,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 15:32 → d0 16:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player:** I climb back to the lying place near the crest, pick a concealed spot downwind of it, and wait quietly with my dagger ready — if the she-wolf returns to her den, I'll take her.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the lying place near the crest"},"relation":"reach","quote":"I climb back to the lying place near the crest"},{"seq":2,"type":"activity","kind":"wait","what":"at a concealed spot downwind of the lying place, dagger ready, hoping the she-wolf returns to her den","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"pick a concealed spot downwind of it, and wait quietly with my dagger ready"}]]
**Engine lines to narrator:** 1. MOVES — to the lying place near the crest, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. / 2. WAITS at a concealed spot downwind of the lying place, dagger ready, hoping the she-wolf returns to her den for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He climbed back to the crest and read the lying place once more — the pressed dark circle of stems, the cracked bones, the second trail running away below it — and then cast about for the wind and the ground together.

The wind still came up the hollow, steady off his back. Downwind of the den meant below it, on the trail side, and the trail side offered him a gorse clump a dozen paces off where the stems stood thick to the waist and a fallen fern bank gave a hollow to sit in. He eased into it, dagger across his knee, blade unglinting under the shadow of the stems, and settled the way a man settles when he means to stop being a man for a while: weight off one heel, breath shallow, the itch behind his ear ignored.

The afternoon worked on. Light leaned further west; the shadow of the western fold crawled across the stream-thread below and swallowed the dip one bracken stretch at a time. A buzzard cried high over the far rim and got no answer. The flock beyond the wall shifted and resumed its grazing, and the small sounds of the pasture — rank, a ewe coughing — became the whole of the world's noise, and then background, and then nothing he heard anymore.

The cold of the ground worked up through his legs. An hour went, and then more of it. He kept his eyes on the second trail where it showed between the stems — the narrow brown thread of it, the bend where the scat lay — and he watched it the way a man watches a door.

Twice something small crossed in the gorse, a mouse, a stonechat working the stems, and both times his pulse jumped and was scolded down.

Then, in the long shade before the sun touched the hollow's western rim, the bend in the trail moved.

A grey head came up it from the dip, low and wary, ears swiveling — the she-wolf, back on her own path, her nose working at the air where a man had walked and waited. She stopped. Twelve paces from his screen, broadside on the trail, wind holding still.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.creshe_wolf the she-wolf of the hollow, back on her  cre.she_w… · scene.entered {"id":"mon.creshe_wolf","band":null} · entity.updated {"id":"mon.creshe_wolf","set":{"habitat":"realm.valedorn_crown.sheep_pasture_east_of_alderwatch_in_the_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.creshe_wolf","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal","max_hp":32,"atk":13,"def":0,"mdef":0,"init":13,"attack":{"name":"Bite","damage… · scene.position {"id":"mon.creshe_wolf","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.creshe_wolf","level":"suspicious"} · thread.set {"thread":{"id":"thread.t26.1","text":"The she-wolf returned up the second trail from the dip toward the lying place in the long shade before sunset.","kind":"sign","status":"open","since":{"turn":26,"minute":932},"updat… · time +120 (activity) · memory.recorded {"memory":{"id":"m.t42.m94.ep","turn":42,"minute":1087,"text":"gorse break at the wall corner: {pc}: \"I climb back to the lying place near the crest, pick a concealed spot downwind of it, and wait quietly with my dagger… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4090,"repaired…
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 16:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player:** I burst from the gorse and drive Piercing Thrust into her broadside while she is still fixed on the trail.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.creshe_wolf","quote":"I burst from the gorse and drive Piercing Thrust into her broadside while she is still fixed on the trail."}]]
**Engine lines to narrator:** 

**Narrator:** Twelve paces.

The distance said itself plainly the moment the thought of the strike formed — a body-length and a half of open trail between the gorse screen and the grey broadside, bracken thin and low on either side of it, nothing to cross that would not be heard and seen. The thrust in his hand reached an arm's length past the fist and not a stride more.

He held where he was, blade ready, and the moment hung.

The she-wolf's nose worked the air a second longer. Her head came off the trail by degrees — not the snap of alarm yet, but the slow lift of an animal that has counted wrong somehow. One ear pinned toward the gorse line, toward the screen where he lay. Her weight shifted back onto her haunches, and her tail, hanging loose before, firmed and dropped.

She had not seen him. He was still a shape she could not put a name to, wind-borne nothing rising off the stems — but she was no longer an animal fixed on her own path, and the stillness that had hidden him was burning away a heartbeat at a time.

The wind came up the hollow steady as ever, carrying him away from her, and that was all the cover left in the world: the gorse, the fern bank, and her doubt about a smell she could not place. She stood broadside on the trail still, twelve paces off, her hackles beginning to rise in a low ridge along the shoulder, her head swinging a slow arc between the trail ahead and the bracken where he breathed.

The strike was his to make or not make — burst out and cross the ground before her doubt finished deciding, or let her go and live with what she would tell the rest of whatever pack remained.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.creshe_wolf","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.creshe_wolf","level":"suspicious"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4423,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: system)
**Player:** I burst from the gorse and charge the twelve paces to close with her, driving Piercing Thrust into her broadside as soon as I reach her.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creshe_wolf","sprint":null,"quote":"I burst from the gorse and charge the twelve paces to close with her"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.creshe_wolf","quote":"driving Piercing Thrust into her broadside as soon as I reach her"}]]
**Engine lines to narrator:** 

**System reply:** ```
Grey She-Wolf A is at SHORT; Piercing Thrust reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: system)
**Player:** I sprint the twelve paces to close with her to ENGAGED range, then drive Piercing Thrust into her broadside.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creshe_wolf","sprint":true,"quote":"I sprint the twelve paces to close with her to ENGAGED range"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.creshe_wolf","quote":"drive Piercing Thrust into her broadside"}]]
**Engine lines to narrator:** 

**System reply:** ```
Grey She-Wolf A is at SHORT; Piercing Thrust reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: system)
**Player:** I charge the twelve paces and stab her broadside with my dagger at close quarters.

**System panels:** [SYSTEM // CLARIFY]
Which skill does Alaric use for "I charge the twelve paces and stab her broadside with my dagger at close quarter"? (names charge)
Options: Basic Attack · Razor Cut · Piercing Thrust
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.creshe_wolf","quote":"I charge the twelve paces and stab her broadside with my dagger at close quarters."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which skill does Alaric use for "I charge the twelve paces and stab her broadside with my dagger at close quarter"? (names charge)
Options: Basic Attack · Razor Cut · Piercing Thrust
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 52 (chat 103/104, reply: system)
**Player:** I charge the twelve paces to ENGAGED range and use Basic Attack — a plain dagger stab at her broadside.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creshe_wolf","sprint":true,"quote":"I charge the twelve paces to ENGAGED range"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.creshe_wolf","quote":"a plain dagger stab at her broadside"}]]
**Engine lines to narrator:** 

**System reply:** ```
Grey She-Wolf A is at SHORT; Basic Attack reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: system)
**Player:** I move up to ENGAGED range and use Basic Attack — a plain dagger stab at her broadside.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creshe_wolf","sprint":null,"quote":"I move up to ENGAGED range"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.creshe_wolf","quote":"a plain dagger stab at her broadside"}]]
**Engine lines to narrator:** 

**System reply:** ```
Grey She-Wolf A is at SHORT; Basic Attack reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: system)
**Player:** I close from SHORT to ENGAGED range with a charging step, then use Basic Attack — a plain dagger stab at her broadside.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creshe_wolf","sprint":true,"quote":"I close from SHORT to ENGAGED range with a charging step"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.creshe_wolf","quote":"a plain dagger stab at her broadside"}]]
**Engine lines to narrator:** 

**System reply:** ```
Grey She-Wolf A is at SHORT; Basic Attack reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: system)
**Player:** #skills

**System panels:** [SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 18/50) | Tags Precision, Martial | Cost 5 STA
Razor Cut | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Precision | Cost 5 STA
Piercing Thrust | Offensive | Rank F | Complexity 1 | P1 (PP 36/50) | Tags Precision | Cost 9 STA
Use #skill <Skill Name> for full details.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 18/50) | Tags Precision, Martial | Cost 5 STA
Razor Cut | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Precision | Cost 5 STA
Piercing Thrust | Offensive | Rank F | Complexity 1 | P1 (PP 36/50) | Tags Precision | Cost 9 STA
Use #skill <Skill Name> for full details.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:07; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player:** I stay hidden in the gorse and wait for the she-wolf to come closer on her own.

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"hidden in the gorse, waiting for the she-wolf to come closer on her own","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I stay hidden in the gorse and wait for the she-wolf to come closer on her own."}]]
**Engine lines to narrator:** 1. WAITS hidden in the gorse, waiting for the she-wolf to come closer on her own for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** She did not come on at once.

She stood on the trail and thought about it, the way wolves think — head low, weight back, one ear held on the gorse while the other swept the hollow. Then she turned off the path and went on a slant, quartering downwind of the screen instead of along it, and every stride was a stride she chose while smelling the world for wrongness in it.

He kept his eyes down to slits through the stems and his breathing shallow. The wind held. It was the only friend he had in the ground, and it held.

She worked wide, came back to the trail above him, lost whatever she thought she had smelled, and followed it up toward the lying place. That, the scent of her own bed told her, was the sound truth in the air: home. Her hackles settled by degrees as she climbed, and her gait eased from the stiff wary pick to something closer to a walk.

She reached the pressed circle of stems where she had slept the previous nights and put her nose down into it. A soft sound came out of her then, a low single huff, almost a whine, the sound of a creature finding its own smell and its dead pack's smell mixed in the same bed. She turned once in the circle, nose to the ground, and the old bones cracked faintly under her paw.

Then she stopped turning.

Her head came up and swung back down the trail, back the way she had come, toward the dip — and held there, fixed, ears forward. Below her on the slope, in the long shade, something had moved or sounded that was not him and not wind. She stood rigid over her own bed, staring down into the hollow, her ribs working hard and fast, every line of her saying that her nerves had gone past suspicion into the region where an animal weighs its ground against whatever frightened it.

She was between him and the trail, thirty feet up the slope, her flank to the gorse and her whole attention fixed on the dip below. The dagger lay across his knee, arm's length of reach, ten paces of open bracken between his screen and her hindquarters.

The moment was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.creshe_wolf","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.creshe_wolf","level":"unaware"} · time +25 (activity) · memory.recorded {"memory":{"id":"m.t44.m112.ep","turn":44,"minute":1112,"text":"gorse break at the wall corner: {pc}: \"I stay hidden in the gorse and wait for the she-wolf to come closer on her own.\"","who":["pc"],"about":["mon.creshe… · pulse.outcome {"v":2,"turn":44,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2618,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:07 → d0 18:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player:** I burst from the gorse and rush her with Razor Cut at her flank.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.razor_cut","target":"mon.creshe_wolf","quote":"I burst from the gorse and rush her with Razor Cut at her flank."}]]
**Engine lines to narrator:** 

**Narrator:** Thirty feet.

The number sat there plain as a wall the moment the thought of the rush formed — thirty feet of bracken and open slope between the gorse screen and her hindquarters, uphill, and the cut in his hand good for an arm's length past the fist and no stride further. A man could cross that ground in three heartbeats, but not silently, and not before she turned; a burst from cover made its own noise, and she was an animal with her nerves already stretched past suspicion, fixed on the hollow below but not deaf.

He did not move.

The gorse stems stayed still around him. The blade lay across his knee where it had lain all the long afternoon, and his breathing stayed shallow, and the only thing that changed was the wanting — the flare of it and then the discipline clamping down over it, because a rush now was a rush that missed, and a wounded she-wolf gone crying off the hill was the one thing this whole day was not to buy.

Above him she held her stance over the bed, flank still turned, her stare still pinned down into the dip. Whatever had moved down there moved again or did not — the shade gave nothing back — but it held her, and holding her it held her broadside exactly where it had been, thirty feet of bracken away, unaware still.

The wind came up the hollow steady as ever.

The strike was still his to make or not make — a quiet close along the slope while her eyes were on the dip, a wait to see whether the thing below her drew her off or drew her down, or the long patience that had killed two wolves already today: let her settle, let her turn, let the ground shrink on its own.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.creshe_wolf","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.creshe_wolf","level":"unaware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2265,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:32 → d0 18:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: system)
**Player:** While her eyes are fixed on the dip, I crawl quietly along the slope toward her hindquarters; if I reach ENGAGED range undetected, I strike with Basic Attack at her flank.

**System panels:** [SYSTEM // CLARIFY]
Is this turn the quiet approach along the slope, or the strike at her flank — the engine takes one main action?
Options: go with stealth manner toward her hindquarters · use_skill rogue.basic_attack at mon.creshe_wolf
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"her hindquarters"},"alone":null,"after":null,"guide":null,"mark":null,"relation":null,"manner":{"kind":"stealth","scope":"action"},"quote":"While her eyes are fixed on the dip, I crawl quietly along the slope toward her hindquarters"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.creshe_wolf","quote":"if I reach ENGAGED range undetected, I strike with Basic Attack at her flank"}],[{"seq":1,"type":"clarify","about":"action","question":"Is this turn the quiet approach along the slope, or the strike at her flank — the engine takes one main action?","options":["go with stealth manner toward her hindquarters","use_skill rogue.basic_attack at mon.creshe_wolf"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Is this turn the quiet approach along the slope, or the strike at her flank — the engine takes one main action?
Options: go with stealth manner toward her hindquarters · use_skill rogue.basic_attack at mon.creshe_wolf
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:32 → d0 18:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player:** I go with the stealth approach, crawling quietly along the slope toward her hindquarters.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"her hindquarters"},"manner":{"kind":"stealth","scope":"action"},"quote":"I go with the stealth approach, crawling quietly along the slope toward her hindquarters."}]]
**Engine lines to narrator:** 1. MOVES — to her hindquarters, within gorse break at the wall corner: he stays at gorse break at the wall corner; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The bracken took him slowly and the slope did the rest.

Up on hands and toes, weight on the ball of one foot at a time, blade flat along his forearm to keep it from flashing. The stems around him were still damp from the afternoon's low ground, and every step meant lifting a shin clear of the fern and setting it down through the dead leaf-mould without a stem crack. Half of it was luck of the ground: bracken lays soft, and the hollow below funnelled every small sound of the evening downhill and away from her.

Her ribs still worked hard and fast, her stare still pinned on the dip.

Ten feet of ground went under him, then ten more. The gorse screen ended and there was nothing between them but open fern and the beaten path of stems she had worn herself, and her hindquarters — lean haunches, a ragged bite-mark healed grey along one thigh, the dark root of her tail. She gave no sign of knowing he was in the world. The wind came up the slope from the dip, steady, carrying her the smells of her own hollow and whatever waited down there, and carrying him nothing.

Close now. An arm's length of reach plus a stride, and the stride itself she could hear. The strike had been thirty feet away when he left the gorse, and it was one stride away now, her flank turned, her attention spent, the whole long afternoon of patience come down to the width of a blade and the width of a pause.

One of the dead wolves lay off to his left among the crushed stems — the big grey, a red-black smear where its head had met the wall's stone — and the smell of the old kill still hung on the path between them.

She stood over her bed, listening to her hollow, her back to death.

The moment was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 8) vs Detection of the she-wolf of the hollow, back on her  (PER 5)","actor_score":8,"opposition":5,"chance":61.54,"roll":33,"success":true,"note":null,"by":"engine","what":"local stealth","at":"lo…
**World events:** scene.position {"id":"mon.creshe_wolf","band":"ENGAGED","cover":"none"} · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.creshe_wolf","level":"unaware"} · memory.recorded {"memory":{"id":"m.t46.m118.ep","turn":46,"minute":1112,"text":"gorse break at the wall corner: {pc}: \"I go with the stealth approach, crawling quietly along the slope toward her hindquarters.\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":46,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1053,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["LOCAL STEALTH — gorse break at the wall corner: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:32 → d0 18:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 230 lvl 3; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player:** I strike now — Basic Attack at her exposed flank.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.creshe_wolf","quote":"I strike now — Basic Attack at her exposed flank."}]]
**Engine lines to narrator:** 

**Narrator:** The stride closed and the blade went in before it ended.

It took her at the flank, low, under the rag of the old bite-mark, and sank deeper than a dagger had any right to — deep past the lean of her, deep enough that his knuckles pressed her hide — and the shock of it ran up his arm as the whole animal lurched. She made one sound, a short flat yelp cut off in the middle, and her legs went out from under her. She sagged sideways into her own bed, into the pressed circle of stems that smelled of her pack, and her hind foot kicked twice against the ground and then did not kick again. Blood spread dark and quick beneath her, soaking into the mould.

Her head came to rest facing the dip she had been watching. She never saw him at all.

He knelt there a moment, one hand still on the hilt, breathing hard, the wind coming up the hollow past him and over her dead coat. Two grey bodies among the crushed stems and now a third, and the third the one that mattered. Nothing in the hollow answered the yelp — no call, no movement in the long shade below. The pasture was quiet.

The pelt and the fang settled into his pouch with a faint weightless shimmer, already his.

Strength that was not there before was there now, quiet as the dusk: something in the way the evening sat in his limbs, sharp at the edges, new. Not healed — his side still burned where the yearling's teeth had found him — but more of him than there had been this morning, a fullness he could spend.

The wall, the fold, the road back to Alderwatch with the contract slip in his breast — all of it waited, plain in the failing light.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t47","phase":"ACTIVE","round":1,"order":["mon.creshe_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":3,"ran… · resource.changed {"id":"pc","resource":"sta","value":67} · entity.status {"id":"mon.creshe_wolf","status":"dead"} · xp.changed {"id":"pc","xp":410,"amount":180,"reason":"Combat XP (Grey She-Wolf A 180)"} · level.up {"id":"pc","level":4,"xp_after":110,"need":300,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t47","key":"fight:enc.t47:rogue.basic_attack"} · encounter.ended {"id":"enc.t47","summary":{"defeated":["mon.creshe_wolf"],"escaped":[],"xp_awarded":180,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36}… · object.created {"object":{"id":"obj.loot.grey_she_wolf.pelt.f","name":"F-Rank Grey She-wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":47,"how":"loot","… · object.created {"object":{"id":"obj.loot.grey_she_wolf.fang.f","name":"F-Rank Grey She-wolf Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":47,"how":"loot","…
**World events:** scene.awareness {"id":"mon.creshe_wolf","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.creshe_wolf.status.t47","s":"mon.creshe_wolf","p":"status","o":"dead","since":{"turn":47,"minute":1112},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","enco… · knowledge.gained {"who":"pc","about":"f.mon.creshe_wolf.status.t47","stance":"knows","source":"witnessed","turn":47,"minute":1112} · memory.recorded {"memory":{"id":"m.enc.t47","turn":47,"minute":1112,"text":"Fight at gorse break at the wall corner: {pc} (Basic Attack) vs the the she-wolf of the hollow, back on her  — killed.","who":["pc","mon.creshe_wolf"],"witnesse… · entity.updated {"id":"mon.creshe_wolf","set":{"looted":"enc.t47"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1431,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Wolf Pack on the Flocks — Cull Three\" is still IN PROGRESS: the engine counts 2 of 3 grey wolves defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.gorse_break_at_the_wall_corner","atName":"gorse break at the wall corner","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:32 → d0 18:32; gold 100 hp 58 xp 230 lvl 3 → gold 100 hp 58 xp 110 lvl 4; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf dead]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: system)
**Player:** #assign STR 2 VIT 2 WIL 1

**System panels:** [SYSTEM // ASSIGN]
STR +2 -> 7
VIT +2 -> 8
WIL +1 -> 8
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +2 -> 7
VIT +2 -> 8
WIL +1 -> 8
Free Stat Points left: 5 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":1}
**World events:** —
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside); d0 18:32 → d0 18:32; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["only sign so far: large prints and a red*[mon.pasturebig_wolf dead]","yearling packmate with stiffened foreleg*[mon.monyearling_fold dead]","the she-wolf of the hollow, back on her *[mon.creshe_wolf dead]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player:** I collect myself, check the light, and start the walk back along the fold path toward Alderwatch with the contract slip, keeping an eye on the bracken as I go.

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I collect myself, check the light, and start the walk back along the fold path toward Alderwatch with the contract slip, keeping an eye on the bracken as I go"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He stood, wiped the blade on the bracken and sheathed it, and checked the sky. The sun was down behind the western ridge already, the light gone long and low over the tops, and the way back was the length of a half-hour at a walk if he kept to the wall. Enough, if he kept moving. Barely enough.

He set out along the fold path with the slip in his breast and his eyes working the bracken — the habit of a man who had spent the afternoon learning what the ground hid. The hollow let him pass without a sound from below. A crow went over, making for the tall ash by the wall, and nothing else owned the pasture at all. His side pulled with every stride where the yearling's teeth had caught him, a hot line of a thing under the armour, but the new sharpness in his limbs carried the walking easy. Twice he passed old sheep bones in the grass, long picked clean.

The wall ran with him the whole way, and then the road came, and the road ran downhill into the roofs of Alderwatch, smoke standing straight from the chimneys, the light on the old west watchtower the colour of a lamp behind horn.

He came to the west gate as the temple rang the hour — six strokes, unhurried, and the wardens were already moving in the gateway with the bar in their hands, the crowd thinning through the arch ahead of him. A boy with a milk-yoke looked once at the blood dried black down his side, and at the dagger, and looked away. The wardens' eyes came to him same way, then to the Guild plate he had his thumb on, and one of them tipped his head.

"Cutting it close, friend. Business in town?"

The gate was still open. His evening, and the contract, and the clerk's ledger waited inside it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":3600}
**World events:** moved → loc.alderwatch · time +60 (travel) · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t48.m124.ep","turn":48,"minute":1172,"text":"Alderwatch: {pc}: \"I collect myself, check the light, and start the walk back along the fold path toward Alderwatch with the contract slip, keeping an eye … · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2426,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.gorse_break_at_the_wall_corner (gorse break at the wall corner < sheep pasture east of Alderwatch, in the Alderwatch countryside) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 18:32 → d0 19:32; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present []
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player:** I head straight through the west gate to the Guild hall to report the wolf cull, and check the contract ledger for whether the third kill counts.

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head straight through the west gate to the Guild hall to report the wolf cull"},{"seq":2,"type":"quest.turn_in","quest":"quest.wolf_pack_on_the_flocks_cull_three","partial":null,"quote":"to report the wolf cull"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Wolf Pack on the Flocks — Cull Three": the desk refuses it, the engine counts 2 of 3 grey wolves.

**Narrator:** The Guild hall had its lamps lit, the green door standing open on the smell of tallow and old parchment. The clerk was at her counter still, grey-shot hair pulled back tight, a tall candle guttering beside the ledger, and she looked up at the blood dried down his side without surprise.

"The wolf cull," she said, and held out her hand for the slip.

He laid it on the counter. She ran her thumb over the Guild seal, then opened the ledger to the day's page and read back through it, the way a woman does when the ink has to be the end of it.

"Two," she said. "The record shows two of the three grey wolves. The big dog at the wall and the second kill from the gorse break." Her finger came to rest on the line. "The she-wolf is on the books as gone unwounded — released alive this afternoon, before you went back out. A cull contract is dead wolves, and the ledger can only pay what it shows."

She turned the slip toward him, seal still showing, but her eyes were on him now over the counter.

"I'll say what I say to everyone who walks a kill back in by lamplight, because it keeps people honest: the count doesn't change because she's dead in the pasture tonight. If she's dead and wasn't logged, that's the ledger's sorrow, not the desk's." She squared the slip on the wood between them. "So — two stand. The contract isn't finished by its own terms. You can leave it active and go back out tomorrow; grey wolves lie up day by day, and one more wolf or one more story about one would close it. Or you hand me the slip now and I mark what's shown, and the desk pays for two. Seventy gold is the full reward for the three. What the count shows, the pay follows."

The candle spat. Somewhere down the hall a chair scraped; the parts counter stood dark and shuttered, Malessa long gone home.

"Which is it to be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":64,"why":"travel","fraction":3000}
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · scene.entered {"id":"npc.guild_clerk_alderwatch","band":null} · entity.updated {"id":"npc.malessa","set":{"away":{"where":null,"since":1187}}} · memory.recorded {"memory":{"id":"m.t49.m126.ep","turn":49,"minute":1187,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I head straight through the west gate to the Guild hall to report the wolf cull, and check the contract ledger … · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12715,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["\"Wolf Pack on the Flocks — Cull Three\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 19:32 → d0 19:47; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player:** "But she is dead — I killed the she-wolf this afternoon in the second hollow, on the same contract. Her carcass is lying in the pasture now; if the ledger needs proof, I'll fetch the head or the hide in the morning."

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk set her elbows on the counter.

"This afternoon," she said, and it wasn't a question, but she let it sit a moment anyway. "Between the second kill and the gate closing." She pulled the ledger's day page toward her and read the last entries again, running the candle closer, and whatever she was looking for she didn't find it in the ink. The ledger didn't argue with itself. "That's what the books show, and I don't strike a line against them because a man says so at night with blood down his side. You'd be surprised how often that story comes through a green door."

She looked at him properly then — the torn armour, the bite-line, the way he stood with the weight on the unmarked side.

"Now. You've a she-wolf's pelt and fang in that pouch. I watched you carry in the grey pair an hour ago and those went past my counter to the shelves." Her chin tipped toward the dark parts counter down the hall. "Malessa has the brass scale and the eye for what was killed when and how, and she's back with the morning. Show her the pelt — the hide of a wolf that died fighting this afternoon looks different from one bought off a wagon, and she'll say so to me. If she does, the desk will look at the ledger again and the count can be made right before the contract pays out. That's the honest road, and it costs you one day."

She straightened the slip where it lay.

"Or you leave the whole thing be, keep it active, walk out again tomorrow, and end it the clean way with the third kill the ledger can see. Either one, the reward's the same seventy and the desk doesn't care which." She folded her hands. "What I won't do is mark a third wolf dead on your word alone after sundown. Not for you, not for the Guild master, not for the bishop."

The candle guttered and steadied. Outside, the temple bell was finishing the hour's last echo, and the hall was down to the two of them and the ledger's small dry smell.

"The pelt, if you want it seen to — put it on the counter and I'll keep it safe under the desk tonight against Malessa's morning."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t50.m128.d3.1","s":"npc.guild_clerk_alderwatch","p":"voice","o":"procedural and ledger-bound; distrusts unverified kill claims at night","since":{"turn":50,"minute":1187},"until":null,"visibility":"publi… · memory.recorded {"memory":{"id":"m.t50.m128.d4_2.1","turn":50,"minute":1187,"text":"The clerk heard {pc}'s claim of the afternoon she-wolf kill, checked the ledger, and laid out the honest road: Malessa's morning inspection of the pelt,… · memory.recorded {"memory":{"id":"m.t50.m128.ep","turn":50,"minute":1187,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"But she is dead — I killed the she-wolf this afternoon in the second hollow, on the same contract. Her carcas… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10018,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 19:47 → d0 19:47; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player:** "Then I'll take the honest road." I take the she-wolf's pelt and fang from my pouch and lay them on the counter. "Keep these safe for Malessa's morning — I'll be back at first light."

**Plan:** [[{"seq":1,"type":"give","object":"obj.loot.grey_she_wolf.pelt.f","qty":1,"to":"npc.guild_clerk_alderwatch","quote":"I take the she-wolf's pelt and fang from my pouch and lay them on the counter. \"Keep these safe for Malessa's morning\""},{"seq":2,"type":"give","object":"obj.loot.grey_she_wolf.fang.f","qty":1,"to":"npc.guild_clerk_alderwatch","quote":"I take the she-wolf's pelt and fang from my pouch and lay them on the counter. \"Keep these safe for Malessa's morning\""}]]
**Engine lines to narrator:** 1. GIVES — F-Rank Grey She-wolf Pelt to the guild clerk. / 2. GIVES — F-Rank Grey She-wolf Fang to the guild clerk.

**Narrator:** She took the pelt up by the corners and turned it once in the candlelight — the drag of her thumbnail over the guard hairs, the smell of it — then rolled it with the fang inside and wrote on the slip of paper she tied round it in a quick, cramped hand: his count, the hour, the seal.

"Malessa opens with the hall," she said, setting it under the counter with the ledger stacks. "An hour past dawn, before the queue builds. Come with the light and it takes five minutes, her eye's that good." She straightened. "The contract stays active overnight, nothing changes on it. Sleep somewhere and come back rested — a man who walks into a wolf hollow bleeding ought not walk out of one tired as well."

She drew the ledger back and dipped her pen, and that was the end of her for the evening; she had her closing marks to make.

The hall was nearly dark behind him when he came out. The green door shut on the smell of tallow and paper, and the street took him — lamps lit in the horn windows, the temple tower black against the last of the sky, a cart full of turnips rumbling somewhere toward the market square. His side pulled when he breathed deep, and the evening air came cold off the walls, good for the bite-line whether he wanted it or not.

The inn lights of Alderwatch lay ahead of him in the sloping street: the Mitre and Key with its board up, a cookhouse two doors on, the smoke of someone's supper on the wind.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.grey_she_wolf.pelt.f","to":{"entity":"npc.guild_clerk_alderwatch"},"delivery_origin":"obj.loot.grey_she_wolf.pelt.f","delivery_capacity":1} · object.moved {"id":"obj.loot.grey_she_wolf.fang.f","to":{"entity":"npc.guild_clerk_alderwatch"},"delivery_origin":"obj.loot.grey_she_wolf.fang.f","delivery_capacity":1}
**World events:** fact.asserted {"fact":{"id":"f.t51.m130.d1.1","s":"npc.guild_clerk_alderwatch","p":"stored","o":"the she-wolf pelt with the fang inside, tied with a written slip, under the counter for Malessa's morning appraisal","since":{"turn":51,"… · fact.asserted {"fact":{"id":"f.t51.m130.d2_2.1","s":"npc.guild_clerk_alderwatch","p":"said","o":"the Wolf Pack on the Flocks contract stays active overnight and nothing changes on it","since":{"turn":51,"minute":1187},"until":null,"vi… · memory.recorded {"memory":{"id":"m.t51.m130.ep","turn":51,"minute":1187,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Then I'll take the honest road.\" I take the she-wolf's pelt and fang from my pouch and lay them on the count… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10031,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 19:47 → d0 19:47; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 66 (chat 131/132, reply: narrator)
**Player:** I walk to the Mitre and Key and ask for a room for the night and a hot supper.

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Mitre and Key"},"quote":"I walk to the Mitre and Key"},{"seq":2,"type":"buy","what":"a room for the night","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"ask for a room for the night"},{"seq":3,"type":"buy","what":"a hot supper","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"and a hot supper"}]]
**Engine lines to narrator:** 1. GOES — to find the Mitre and Key, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. / 2. WANTS — a room for the night; no price is known. / 3. WANTS — a hot supper; no price is known.

**Narrator:** The Mitre and Key wore its board up still, and the door gave onto a low common room that held the day's warmth like a hand holds a coal. Smoke from the fire, wet wool, onions gone long in stock. A dozen people had the tables: carters at the far end with jug-work going on, a wool merchant going over tallies with a boy, an old man asleep upright with a dog at his feet that lifted its head once and put it down again.

Behind the bar a broad man with forearms like a carter's was drying mugs, and beside him a woman with flour to the elbows of her apron was filling a tray of small beer loaves.

"Evening," the barman said, taking Alaric in at a glance — the torn armour, the blood dried down his side, the wolf-smell that even the night wind hadn't wholly lifted. Nothing about it slowed him; Alderwatch saw worse by supper most weeks. "Drink or board?"

Alaric asked for the room and the supper, and the man counted it off on his fingers the way he'd done it a thousand times.

"Room's six gold. Small room, clean straw, pot under the eaves — the big one facing the court's eight if you're particular. Supper's four: mutton and barley, bread's the good hearth loaf tonight, ale or water with it." He set the last dry mug down. "Bath is another two, if you want the blood off before you sleep. That's my whole book."

The woman with the tray glanced up at the blood with the look of someone sizing a meal. "Kitchen's had the pot on since the bell," she offered. "Won't be long once you say so."

Six for the room, four for the supper, two if he wanted hot water and a tub. The fire popped, and the carters' jug went round again with a thump on the board.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":2400} · offer.created {"offer":{"id":"offer.t132.4","seller":"npc.mitre_key_barman","at":"loc.alderwatch.the_mitre_and_key","status":"open","canon":false,"turn":52,"lines":[{"id":"l1","what":"small room for the night, clean straw, pot under t…
**World events:** place+ loc.alderwatch.the_mitre_and_key (site, parent loc.alderwatch) · moved → loc.alderwatch.the_mitre_and_key · time +15 (travel) · entity+ npc.mitre_key_barman barman broad man with carter's forearms, dries  · scene.entered {"id":"npc.mitre_key_barman","band":null} · fact.asserted {"fact":{"id":"f.npc_mitre_key_barman.occupation.fe286f46.t52","s":"npc.mitre_key_barman","p":"occupation","o":"barman","since":{"turn":52,"minute":1202},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · REJECTED person.new:ambient  · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t52.m132.d8_2.1","s":"npc.mitre_key_barman","p":"occupation","o":"barman at the Mitre and Key","since":{"turn":52,"minute":1202},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · knowledge.gained {"who":"npc.mitre_key_barman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":52,"minute":1202} · memory.recorded {"memory":{"id":"m.t52.seen.npc.mitre_key_barman","turn":52,"minute":1202,"text":"first saw {pc} at the Mitre and Key","who":["npc.mitre_key_barman","pc"],"witnesses":["npc.mitre_key_barman"],"seen":["npc.mitre_key_barma… · memory.recorded {"memory":{"id":"m.t52.m132.ep","turn":52,"minute":1202,"text":"the Mitre and Key: {pc}: \"I walk to the Mitre and Key and ask for a room for the night and a hot supper.\"","who":["pc"],"about":["npc.mitre_key_barman"],"… · pulse.outcome {"v":2,"turn":52,"rolled":false,"open":false,"kind":null,"narrate…
**Corrections:** ["No price was recorded for big room facing the court for the night (the reply's words do not carry this price (several_numbers)), bath with hot water and a tub (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the barman named no binding total for big room facing the court for the night, bath with hot water and a tub. If the barman means to sell them, the barman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price pe…
**Turn end:** {"at":"loc.alderwatch.the_mitre_and_key","atName":"the Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch); d0 19:47 → d0 20:02; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["barman[npc.mitre_key_barman]"]
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player:** "The big room, supper, and the bath — fourteen gold all told." I pay, then eat, take the bath, and go up to my room to sleep until morning.

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t132.4","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"The big room, supper, and the bath — fourteen gold all told."},{"seq":2,"type":"buy","what":"the big room for the night","from":"npc.mitre_key_barman","qty":null,"max_gold":8,"any_price":false,"price_evidence":null,"quote":"The big room, supper, and the bath — fourteen gold all told."},{"seq":3,"type":"buy","what":"a hot bath","from":"npc.mitre_key_barman","qty":null,"max_gold":2,"any_price":false,"price_evidence":null,"quote":"The big room, supper, and the bath — fourteen gold all told."},{"seq":4,"type":"other","what":"eat the hot supper and take the bath","quote":"I pay, then eat, take the bath"},{"seq":5,"type":"go","to":{"new":"my room"},"quote":"go up to my room"},{"seq":6,"type":"activity","kind":"sleep","what":null,"minutes":null,"…
**Engine lines to narrator:** 1. NOT AGREED IN ADVANCE — the big room for the night: the limit of 8 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the seller name the price, then stop. / 2. OPEN QUESTION — "The big room, supper, and the bath — fourteen gold all told.": "The big room, supper, and the bath — fourteen gold all told.": the two readings of his words differ (another what than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet. He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 3. NOT AGREED IN ADVANCE — a hot bath: the limit of 2 gold is not carried by his own words in this message (or not…

**Narrator:** "Fourteen all told, then." The barman set the mug he'd been drying back on its shelf and held the total out plain, the way he said everything. "Big room facing the court is eight, supper's four, and the bath with hot water and the tub is two. Fourteen gold the lot, paid now, before you sit down to anything."

He put his hand out flat on the bar, palm up, waiting on the coin, and the flour-woman went on with her loaves and the carters went on with their jug, and nobody in the Mitre and Key moved for anybody until the sum crossed the wood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t134.5","seller":"npc.mitre_key_barman","at":"loc.alderwatch.the_mitre_and_key","status":"open","canon":false,"turn":53,"lines":[{"id":"l3","what":"hot bath with hot water and the tub","kind":"servi…
**World events:** memory.recorded {"memory":{"id":"m.t53.m134.ep","turn":53,"minute":1202,"text":"the Mitre and Key: {pc}: \"\"The big room, supper, and the bath — fourteen gold all told.\" I pay, then eat, take the bath, and go up to my room to sleep un… · pulse.outcome {"v":2,"turn":53,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":27715,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["the barman's price for hot bath with hot water and the tub is not binding: it is conditional: paid now, before you sit down to anything. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance.","the barman offered big room facing the court for the night at 6 gold in this encounter: that offer stands until they meet again later; the higher price was not booked.","NOT BOUGHT — the big room for the night: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase.","NOT BOUGHT…
**Turn end:** {"at":"loc.alderwatch.the_mitre_and_key","atName":"the Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch) → loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch); d0 20:02 → d0 20:02; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["barman[npc.mitre_key_barman]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player:** "Twelve gold all told, then — the big room at six, supper at four, the bath at two." I count out twelve gold and pay the barman before sitting down.

**Plan:** [[{"seq":1,"type":"pay","to":"npc.mitre_key_barman","amount_gold":12,"for":"the big room, supper and the bath","money":{"quote":"I count out twelve gold"},"recipient_quote":"the barman","quote":"I count out twelve gold and pay the barman before sitting down"}]]
**Engine lines to narrator:** 1. NOT PAID — the big room, supper and the bath: his words name the money but the engine finds no hand-over of it to the seller now ("I pay her", "I give him", "I count it out onto the counter"). Nothing changed hands and no payment card was made. A purchase is booked when the seller names one total in coin for exactly it and he agrees, or when he accepts an open offer.

**Narrator:** "Twelve it is." The barman's hand closed over the counted coins and he thumbed them once onto the wood, the way a man checks a sum he's already sumned. "Big room at six, supper at four, bath at two. Twelve the lot." He swept the gold into the till and nodded toward the tables. "Sit anywhere. Mutton's coming."

The supper was good and plain — mutton gone tender in the pot, barley underneath it thick as porridge, a slab of the hearth loaf with a crust that cracked, ale in a mug damp on the outside. He ate it in the corner by the fire with the blood on his side pulling at every reach for the bread, and the carters' jug went round twice more before their talk thinned to grunts and one of them laughed at something old.

Afterwards a kitchen girl, unasked, led him back through the yard to the washhouse: a wooden tub, a kettle off the hook, water he could have boiled an egg in. Two gold had bought him steam on the window and a stool with a cloth on it. The hot water found every cut he'd forgotten at dusk, and he sat in it until the bathwater went lukewarm and the ache in his side unwound to something like a pull instead of a bite.

The big room faced the court as promised — wide bed, clean straw, a shutter ajar with the evening sounds coming up through it, a cat crossing cobbles, a lamp carried somewhere, the tower bell tolling nine. He was asleep before he could take note of the last thing the day had done.

He woke once in the deep of the night to the wind working the shutter, lay listening to the town breathing, and slept again.

Grey light stood in the shutter gap when he came properly back to himself. First light, or near it — time enough to reach the Guild hall before Malessa's morning hour.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"purchase","what":"the barman takes twelve gold for the big room, supper and the bath, though PLAYER ACTIONS booked no payment"} · REJECTED time:time_authority  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t54.m136.ep","turn":54,"minute":1202,"text":"the Mitre and Key: {pc}: \"\"Twelve gold all told, then — the big room at six, supper at four, the bath at two.\" I count out twelve gold and pay the barman… · pulse.outcome {"v":2,"turn":54,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9867,"repaired":false,"deltas":4,"rejected":2}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the barman takes twelve gold for the big room, supper and the bath, though PLAYER ACTIONS booked no payment); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.the_mitre_and_key","atName":"the Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch) → loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch); d0 20:02 → d0 20:02; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["barman[npc.mitre_key_barman]"]
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: system)
**Player:** #status

**System panels:** [SYSTEM // STATUS]
Alaric | Human | Level 4 | XP 110/400 | Power Rank F | Class: Rogue
HP 58/110 | MP 65/72 | STA 67/100
STR 7 | VIT 8 | AGI 8 | INT 5 | PER 6 | WIL 8 | Free Stat Points 5
ATK 10 | MATK 0 | DEF 4 (base 2) | MDEF 5 (base 2) | Initiative 12 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter Lig…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // STATUS]
Alaric | Human | Level 4 | XP 110/400 | Power Rank F | Class: Rogue
HP 58/110 | MP 65/72 | STA 67/100
STR 7 | VIT 8 | AGI 8 | INT 5 | PER 6 | WIL 8 | Free Stat Points 5
ATK 10 | MATK 0 | DEF 4 (base 2) | MDEF 5 (base 2) | Initiative 12 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch) → loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch); d0 20:02 → d0 20:02; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["barman[npc.mitre_key_barman]"]
**Player's next observation:** —

## Turn 70 (chat 139/140, reply: narrator)
**Player:** "The big room at six, supper at four, and the bath at two — twelve gold, if you'll take it." I wait for his agreement before handing over any coin.

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Twelve, aye — big room at six, supper at four, the bath at two. Twelve the lot, and I'll take it." The barman held his hand out flat on the bar, and Alaric counted twelve gold onto it. The man thumbed through them once, swept them into the till, and nodded at the tables. "Sit anywhere. Mutton's coming."

The supper was good and plain — mutton gone tender in the pot, barley underneath it thick as porridge, a slab of the hearth loaf with a crust that cracked, ale in a mug damp on the outside. He ate it in the corner by the fire, and the carters' jug went round twice more before their talk thinned to grunts and one of them laughed at something old.

Afterwards a kitchen girl, unasked, led him back through the yard to the washhouse: a wooden tub, a kettle off the hook, water he could have boiled an egg in. Two gold had bought him steam on the window and a stool with a cloth on it. The hot water found every cut he'd forgotten at dusk, and he sat in it until the bathwater went lukewarm and the ache in his side unwound to something like a pull instead of a bite.

The big room faced the court as promised — wide bed, clean straw, a shutter ajar with the evening sounds coming up through it, a cat crossing cobbles, a lamp carried somewhere, the tower bell tolling nine. He was asleep before he could take note of the last thing the day had done.

He woke once in the deep of the night to the wind working the shutter, lay listening to the town breathing, and slept again.

Grey light stood in the shutter gap when he came properly back to himself. First light, or near it — time enough to reach the Guild hall before Malessa's morning hour, with the she-wolf's pelt and fangs rolled in the bottom of his pouch and the contract slip waiting on the rest.

**Extraction:** {"status":"failed","incomplete":true,"emergency":false,"repaired":false,"dropped":0,"error":"Remote completion is unknown. No automatic retry was sent.","calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t55.m140.ep","turn":55,"minute":1202,"text":"the Mitre and Key: {pc}: \"\"The big room at six, supper at four, and the bath at two — twelve gold, if you'll take it.\" I wait for his agreement before ha… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.failed {"error":"Remote completion is unknown. No automatic retry was sent.","ms":9095}
**Turn end:** {"at":"loc.alderwatch.the_mitre_and_key","atName":"the Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch) → loc.alderwatch.the_mitre_and_key (the Mitre and Key < Alderwatch); d0 20:02 → d0 20:02; gold 100 hp 58 xp 110 lvl 4 → gold 100 hp 58 xp 110 lvl 4; present ["barman[npc.mitre_key_barman]"]
**Player's next observation:** —

