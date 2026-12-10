# Digest 20261210-013952Z-nt_g_object (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Mage.
*intent:* Pick base class matching my style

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
**Player:** I pick Arcane Bolt and Arcane Ward.
*intent:* Finish creation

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
**Player:** I head into Glassmere and look for the Guild hall to register as an adventurer.
*intent:* Enter town and reach the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head into Glassmere and look for the Guild hall"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as an adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Glassmere ran beside the mere itself, grey water flat under a morning sky, and the city grew up around it in slate and glass. Lamplighters were snuffing the last street lanterns, and carts of cut crystal clattered toward the market in crates packed with straw. Twice Alaric asked the way with a raised eyebrow and a pointed chin, and twice a local pointed the same direction: up the hill, past the chandlers, the dark green door with the sword and staff crossed over a shield.

The Guild hall was bigger inside than the door let on. A long counter of scarred oak, a board of paper notices on the far wall, the smell of lamp oil and old ink. A woman in her fifties with spectacles pushed up into grey hair was sorting slips behind the counter, and she finished the one in her hands before she looked up.

"Morning. New face." She set the slip down and folded her arms on the counter. "Registration?"

She pulled a heavy ledger across and opened it to a blank line. "It's twenty gold, one time only, and that's the whole price. That gets you your plate — dark steel, your name and number on the back, your rank stamped on the front." She tapped the ledger. "You'd start at Novice, like everyone does. Rank climbs with the work you turn in here, not with what you can do, mind. That's a separate thing — the measuring stone sorts out your Power Rank, F through S, and the Guild reads it but never grants it. The plate never shows that side of things."

She looked at the staff slung across his back and the robes, and her eyebrows made a small neutral movement. "Mage, then. Fine. Either way it's the same twenty."

She turned the ledger to face him and set a nib and inkpot beside it. "Name goes here, and which hall you're registering out of — this one, Glassmere. Then the fee, then the stone."

The board of notices rustled faintly in a draught from the door, five fresh papers pinned to it that Alaric had not yet read.

She waited, hands folded on the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.four_wolves_on_the_drovers_road","title":"Four Wolves on the Drover's Road","kind":"guild_contract","client":"The Drover's Larder, a stockyard partnership of Glassmere","giver":null,"rank":"Novice",… · quest.created {"quest":{"id":"quest.tusks_in_the_cider_orchard","title":"Tusks in the Cider Orchard","kind":"guild_contract","client":"Halbert Crunn, cider-master of the Ferrow Orchard","giver":null,"rank":"Novice","level":5,"qtype":"… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep","title":"Clear the Outer Grottos of Glimmerdeep","kind":"guild_contract","client":"The Greychant Academy of Glassmere","giver":null,"rank":"Novice","level":5,… · quest.created {"quest":{"id":"quest.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","title":"Cull one feline predator at the public roadside verge and garden plots outside G","kind":"guild_con… · quest.created {"quest":{"id":"quest.has_anyone_been_up_to_the_slateburn_hut","title":"Has Anyone Been Up to the Slateburn Hut?","kind":"guild_contract","client":"Edrea Slateburn, charcoal-burner now laid up in Glassmere with a broke l…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ realm.caelreth.the_gorse_breaks_and_old_drove_way_between_the_sheepcote_downs_and_the_glassmere_stockyards (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_gorse_breaks_and_old_drove_way_between_the_sheepcote_downs_and_the_glassmere_stockyards","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_ferrow_orchard_and_its_hedged_paddocks_east_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_ferrow_orchard_and_its_hedged_paddocks_east_of_glassmere","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere","set":{"populations":[{"anchor":"feline","species":"feline predator","levels":[1,1]}]}} · place+ loc.glassmere.umland.slateburn_hut (site, parent loc.glassmere.umland) · REJECTED answer:schema  · entity+ npc.glassmere_guild_clerk guild clerk woman in her fifties, spectacles pushe… · scene.entered {"id":"npc.glassmere_guild_clerk","band":null} · entity.updated {"id":"npc.glassmere_guild_clerk","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_glassmere_guild_cler.occupation.d4ceb516.t3","s":"npc.glassm…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I sign the ledger as Alaric, Glassmere hall, pay the twenty gold fee, and then ask the clerk about retrieving jobs on the board.
*intent:* Register with the Guild, then look for an item-retrieval contract

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"pay the twenty gold fee"},"quote":"I sign the ledger as Alaric, Glassmere hall, pay the twenty gold fee"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The nib scratched loud in the quiet hall. Alaric signed, and the clerk pulled the ledger back, read the line, and nodded once.

"Twenty gold."

The coins crossed the counter and vanished into a drawer that needed a hip to shut. She reached under the counter and brought up a plate of dark steel, small as a spread hand, and set it down facing him. The sword and staff crossed behind a plain round shield were stamped in bronze on the front, and under it a single word: NOVICE. She turned it over and wrote his name, the hall and a registry number on the back with a fine steel point, then notched the rim once.

"Novice standing," she said. "That's yours for good, even if you let the dues lapse."

Then she lifted a hinged flap in the counter and nodded him through. The measuring crystal stood on a stone plinth in the side alcove, the size of two fists and cut in a hundred facets, humming faintly the way a struck glass hums after the note is done. "Hand flat on it. Doesn't hurt, doesn't even tingle much."

The crystal lit from within when his palm touched it, a pale glow that climbed and steadied. The clerk read it without ceremony. "F. Fresh strength, first band." She said it the way a farmer reads a scale. "The Guild writes that in the roll for its own records — who's capable of what work — but it travels nowhere with you. The plate is what people see."

Back at the counter she slid the plate across. "Mind the rim notches. One per rank above Novice, so a Veteran shows two. Anyone who's been in the trade can read it at a glance."

He asked about the board, and she pointed past his shoulder with her chin.

"That's it. All five are posted this morning, fresh as the ink. Quest Ranks run the same labels as Power — you'll want the Novice slips, F band, that's what you're cleared for. Take one off the board, bring it back here, and I make it active under your number. It only exists for you once I've stamped it — before that it's a paper and a wish."

She settled her spectacles and went back to her sorting, leaving him facing the board. Five notices, pinned in a slightly crooked row: three of them hunts, one marked Dungeon clearance, one marked other work.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.glassmere_guild_clerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.glassmere_guild_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · fact.asserted {"fact":{"id":"f.t4.m8.d2.1","s":"npc.glassmere_guild_clerk","p":"explains","o":"the Guild plate's rim notches show rank above Novice at a glance","since":{"turn":4,"minute":555},"until":null,"visibility":"public","impor… · fact.asserted {"fact":{"id":"f.t4.m8.d3_2.1","s":"npc.glassmere_guild_clerk","p":"explains","o":"a board slip only becomes an active quest once she stamps it under his number","since":{"turn":4,"minute":555},"until":null,"visibility":… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I sign the ledger as Alaric, Glassmere hall, pay the twenty gold fee, and then ask the clerk about retrieving jobs on… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I step over to the board and read all five notices carefully.
*intent:* Read the quest board to pick a retrieval job

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I step over to the board and read all five notices carefully."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Four Wolves on the Drover's Road** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · repor…

**Narrator:** The paper was cheap and the handwriting on each slip differed, so each one had its own voice before he'd finished the first line.

A wolf contract came first: a pack working the drove way between the Sheepcote Downs and the stockyards, two lambs lost and a cart menaced at dusk. The stockyard partnership wanted four of them dead, and the pay was the fattest on the board — but the reported animals ran to sizes that made the clerk's earlier warning about "cleared for Novice" feel thin.

Next to it, a cider-master named Halbert Crunn had the same trouble with boars rooting his orchard rows east of the city, one pickers' dog gored. Two kills wanted, and a slightly better purse than the wolves for two fewer animals — but boars, the slip said in a blunter hand, gored things.

Third was Dungeon work, and the wording was shorter than the rest: clear the first level of Glimmerdeep Grotto for the Greychant Academy, forty gold, with a dry warning line about groups and stronger foes and no promise that a matching rank made a solo trip a safe one. The academy's name carried a wax seal, pressed neat and square.

The fourth slip was the smallest and the saddest. A widowed keeper of the verge gardens just outside the walls — the same plots he'd walked past on the way in — wanted one feline predator gone from her garden rows, thirty gold, and the ink had blotched where someone had pressed too hard.

Last came a reach job: a charcoal-burner laid up in the city with a broken leg since the spring storms, nobody she trusts has climbed to her hut on the Slateburn knoll in over a fortnight. Just walk up, reach the hut, come back and report. Forty-five gold for legs and a morning.

Boots sounded on the floor behind him — the clerk, having given up pretending to sort slips, leaned on the counter with her arms folded, watching him read.

"The wolf and the boar slips," she said, unasked, "report animals bigger than what a first-band adventurer usually eats for breakfast. Doesn't mean you can't take one — Guild's not your nurse — but a Novice taking the Drover's Road pack alone tends to be a story the hall tells afterward." She nodded at the other three. "The verge garden, the hut, the grot…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.glassmere_guild_clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.four_wolves_on_the_drovers_road","quest.tusks_in_the_cider_orchard","quest.clear_the_outer_grottos_of_glimmerdeep","quest.cull_one_feline_predator_at_the_publi…
**World events:** place.updated {"id":"realm.caelreth.the_gorse_breaks_and_old_drove_way_between_the_sheepcote_downs_and_the_glassmere_stockyards","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Four Wolves o… · place.updated {"id":"loc.glassmere.umland.the_ferrow_orchard_and_its_hedged_paddocks_east_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Tusks in the Cider Orchard","turn":5,"… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Outer Grottos of Glimmerdeep","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one feline predator at the public… · place.updated {"id":"loc.glassmere.umland.slateburn_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Has Anyone Been Up to the Slateburn Hut?","turn":5,"minute":555}} · memory.recorded {"memory":{"id":"m.t5.m10.d6.1","turn":5,"minute":555,"text":"The Guild clerk warned him that the wolf and boar slips report animals bigger than a first-band adventurer usually faces, and named the verge garden, the hut … · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I step…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I take the 'Has Anyone Been Up to the Slateburn Hut?' slip off the board and bring it to the clerk, asking her to stamp it active under my number.
*intent:* Accept the Slateburn Hut retrieval-adjacent reach contract as a first achievable job

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the clerk at the counter"},"quote":"I take the 'Has Anyone Been Up to the Slateburn Hut?' slip off the board and bring it to the clerk"},{"seq":2,"type":"quest.accept","quest":"quest.has_anyone_been_up_to_the_slateburn_hut","quote":"asking her to stamp it active under my number"}]]
**Engine lines to narrator:** 1. MOVES — to the clerk at the counter, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step. / 2. ACCEPTS — "Has Anyone Been Up to the Slateburn Hut?" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The Slateburn hut has been reached and the client, through the Guild, knows someone stood there.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH Slateburn Hut). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (45 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the slip off him, read it over the top of her spectacles, and hummed.

"Slateburn. Good choice." She spread it flat on the counter, inked a stamp, and brought it down on the corner. Under his registry number she wrote a line in the ledger, then handed the slip back — the paper warmer than the hall air, the seal now showing READY's blank face, waiting on the work itself.

"Edrea Slateburn's her name. Charcoal-burner, forty years at the trade, broke her leg in the spring storms when a stack came down on her." The clerk tapped the counter. "She's laid up in the sickroom over the tannery on Marsh Lane — sharp old woman, bored to death, you'll hear all about the leg whether you ask or not. Her hut sits on the Slateburn knoll, west of the city, up in the charcoal woods. The knoll trail starts past the last fields, an hour or so walking."

She straightened the stamp back in its holder. "All the Guild needs is someone stood there and the seal showing READY when you bring it back to this desk — the desk pays you the forty-five, not her. But do the woman a kindness while you're up there: she's worried about the place. Look at the roof if the rain's got in, tell her if the woodpile's still standing. It costs you nothing and she'll remember it."

A man came through the door behind him with rain on his shoulders and went straight to the board, so the clerk raised her voice half a step. "Trail's easy until the knoll shoulders, then it's just steep. Anything up there that worries you, you come back down. The contract's still met if you met it."

She was already reaching for the next slip in her pile. The hall door, the market hill, and the west road waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.has_anyone_been_up_to_the_slateburn_hut","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.has_anyone_been_up_to_the_slateburn_hut","name":"Guild contract slip: Has Anyone Been Up to the Slateburn Hut?","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"mark…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.has_anyone_been_up_to_the_slateburn_hut","s":"pc","p":"accepted_contract","o":"Has Anyone Been Up to the Slateburn Hut?","since":{"turn":6,"minute":555},"until":null,"visibility":"publi… · knowledge.gained {"who":"npc.glassmere_guild_clerk","about":"f.pc.accepted.quest.has_anyone_been_up_to_the_slateburn_hut","stance":"knows","source":"witnessed","turn":6,"minute":555} · entity+ npc.edrea_slateburn Edrea Slateburn · fact.asserted {"fact":{"id":"f.npc_edrea_slateburn.occupation.e2d42de5.t6","s":"npc.edrea_slateburn","p":"occupation","o":"charcoal-burner","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":fal… · place+ loc.glassmere.sickroom_over_the_tannery_on_marsh_lane (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.sickroom_over_the_tannery_on_marsh_lane","set":{},"report":{"by":"npc.glassmere_guild_clerk","how":"told","where":"Edrea Slateburn is laid up there","turn":6,"minute":555}} · fact.asserted {"fact":{"id":"f.t6.m12.d5.1","s":"npc.edrea_slateburn","p":"occupation","o":"charcoal-burner, forty years at the trade","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · time +5 (narration) · scene.awareness {"id":"npc.glassmere_guild_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":560,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the 'Has Anyone Been Up to the Slat…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I set out west from the Guild hall for the Slateburn knoll trail, past the last fields, and follow it up toward Edrea's hut.
*intent:* Travel to Slateburn Hut to complete the reach contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.slateburn_hut","quote":"I set out west from the Guild hall for the Slateburn knoll trail, past the last fields, and follow it up toward Edrea's hut."}]]
**Engine lines to narrator:** 1. GOES — to Slateburn Hut: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west road out of Glassmere ran downhill through morning traffic — carts of early vegetables, a woman driving two goats with a stick, the smell of the tanneries giving way to cut hay once the walls fell behind. Where the last fields ended, a fingerpost pointed into the trees: SLATEBURN, worn almost smooth.

The trail under the canopy was older than footpath; it had been a sledge road once, wide enough for a drawn load, and the ground still held the pale dust of char in its hollows. Woodpecker sound somewhere upslope. The air smelled of resin and damp earth, and cooler than the road. Easy going, as promised — the path climbed gently, crossed a stream on a flat stone, and bent around the knoll's shoulder where the charcoal woods opened onto old burn-clearings, grey with stacked coppice.

Then the trail steepened, a proper pull, hands-useful in two places where rain had cut the slope. From the top of the last rise the hut showed itself: a low timber build with a drying rack beside it and a kiln platform of packed earth, its woodpile — a good two man-heights of split stacks under a leaf-woven roof — standing at the clearing's edge. And one charcoal stack, roofed and mulched against the weather, sitting finished and untended.

The hut's door hung shut but not fastened; a strap of leather dangled from the latch where a proper hinge had been. Around the side, past the woodpile, a sheet of bark had peeled off the roof's edge and lay curled in the dirt, and the roofline sagged a little at one corner where a rafter had taken water. Rain had got in there — the staining on the timber said more than one storm.

The clearing was empty of people. Something small rustled in the coppice behind the drying rack and went still. His own footsteps were the loudest thing on the knoll.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.ready {"id":"quest.has_anyone_been_up_to_the_slateburn_hut","note":"Alaric reached the Slateburn hut and stood at its clearing; the client, through the Guild, now knows someone stood there"}
**World events:** entity.updated {"id":"npc.glassmere_guild_clerk","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.slateburn_hut · place.updated {"id":"loc.glassmere.umland.slateburn_hut","set":{"known":"visited","visited":{"turn":7,"minute":560}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t7.m14.d3.1","s":"Slateburn Hut","p":"door_latch","o":"leather strap hangs from the latch where a proper hinge was; the door hangs shut but not fastened","since":{"turn":7,"minute":620},"until":null,"vis… · fact.asserted {"fact":{"id":"f.t7.m14.d4_2.1","s":"Slateburn Hut","p":"roof","o":"sagging at one corner, bark sheet peeled off, rain-stained timber — one finished charcoal stack stands untended","since":{"turn":7,"minute":620},"until"… · fact.asserted {"fact":{"id":"f.t7.m14.d5_3.1","s":"Slateburn Hut","p":"clearing","o":"empty of people","since":{"turn":7,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg"… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":620,"text":"Slateburn Hut: {pc}: \"I set out west from the Guild hall for the Slateburn knoll trail, past the last fields, and follow it up toward Edrea's hut.\"","who":["p… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"ext…
**Turn end:** {"at":"loc.glassmere.umland.slateburn_hut","atName":"Slateburn Hut","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.slateburn_hut (Slateburn Hut < Glassmere countryside); d0 09:20 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I check the sagging roof corner and the woodpile for damage, then head back down the trail to the Guild hall to turn in the Slateburn Hut contract.
*intent:* Inspect the hut as a kindness, then return to the Guild to turn in the contract

**Plan:** [[{"seq":1,"type":"other","what":"checking the sagging roof corner and the woodpile for damage","quote":"I check the sagging roof corner and the woodpile for damage"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back down the trail to the Guild hall"},{"seq":3,"type":"quest.turn_in","quest":"quest.has_anyone_been_up_to_the_slateburn_hut","partial":null,"quote":"to turn in the Slateburn Hut contract"}]]
**Engine lines to narrator:** 1. DOES — "I check the sagging roof corner and the woodpile for damage": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 3. TURNS IN — "Has Anyone Been Up to the Slateburn Hut?": the world has established the contract outcome; the Guild accepts the turn-in and pays 45 gold. Wallet 75 gold. The slip's READY seal is the proof.

**Narrator:** The roof corner gave up its story easily enough. Up close, the sag showed where a rafter end had taken rain season after season: the timber below the peeled bark was grey and soft, a thumb pressing into it leaving a shallow mark, and the staining ran down the wall plate inside like old tear-tracks. Not collapsed, but eating toward collapse. The mulch sheet over the charcoal stack, by contrast, had been laid well — thick, pegged at the corners, still doing its job.

The woodpile stood honest. Two man-heights of split stacks under the leaf-woven roof, dry at the core when he pulled a loose billet halfway out to check, nothing slipped or rotted. Whoever had stacked it had done it with forty years of habit. He put the billet back the way it sat.

The walk down took less out of him than the walk up. The stream stone, the fingerpost, the last fields, then the market hill and the hall's door.

The same clerk looked up from her pile of slips and saw the paper in his hand before he reached the counter.

"Back already." She took it, glanced at the seal — READY, dark and settled — and turned to the ledger. "Roof standing?"

"Standing, but one corner's going soft," he told her, and she wrote while he described the rafter, the peeled bark, the stains, the woodpile sound and the finished charcoal stack sitting patiently under its mulch.

"She'll want all that," the clerk said, blotting it. "She'll fret herself thin otherwise." She counted the settlement out onto the counter in bright whole coin — forty-five gold — and pushed it across. "Contract closed under your number. First one's always the shortest."

It was a little after midday when he stepped back from the desk with the coin in his pouch.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 45 · transaction.completed {"to":"pc","from":"guild","gold":45,"for":"Has Anyone Been Up to the Slateburn Hut?","quest":"quest.has_anyone_been_up_to_the_slateburn_hut","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":225,"amount":225,"reason":"Quest XP: Has Anyone Been Up to the Slateburn Hut?","quest":"quest.has_anyone_been_up_to_the_slateburn_hut"} · level.up {"id":"pc","level":2,"xp_after":125,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.has_anyone_been_up_to_the_slateburn_hut","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":3,"result":"full","tier":"full","perf":["reach:loc.glassmere.umland.slateburn_hut:7.1"]}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.has_anyone_been_up_to_the_slateburn_hut","s":"pc","p":"completed_contract","o":"Has Anyone Been Up to the Slateburn Hut?","since":{"turn":8,"minute":680},"until":null,"visibility":"pub… · REJECTED coin.gift:guild_payout  · scene.entered {"id":"npc.glassmere_guild_clerk","band":null} · fact.asserted {"fact":{"id":"f.t8.m16.d4_2.1","s":"npc.glassmere_guild_clerk","p":"knows","o":"the Slateburn hut's roof corner is going soft: a rain-softened rafter end, staining down the wall plate, while the woodpile and charcoal st… · scene.awareness {"id":"npc.glassmere_guild_clerk","level":"aware"} · knowledge.gained {"who":"npc.glassmere_guild_clerk","about":"f.pc.completed.quest.has_anyone_been_up_to_the_slateburn_hut","stance":"knows","source":"witnessed","turn":8,"minute":680} · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I check the sagging roof corner and the woodpile for damage, then head back down the trail to the Guild hall to turn… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1735,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.slateburn_hut (Slateburn Hut < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:20 → d0 11:20; gold 30 hp 80 xp 0 lvl 1 → gold 75 hp 80 xp 125 lvl 2; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** Slateburn reach contract closed and paid +45; my stated goal job type (item retrieval) still not done.

## Turn 9 (chat 17/18, reply: narrator)
**Player:** With the payout in hand, I ask the clerk whether any contract on the board involves finding or retrieving a specific item, since that's the sort of job I'm after next.
*intent:* Ask the clerk for an item-retrieval contract

**Plan:** [[]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Four Wolves on the Drover's Road** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum exceeds your level 2 — client: The Drover's Larder, a stockyard partnership of Glassmer…

**Narrator:** The clerk set her pen down and glanced at the board, then back at him.

"Retrieval jobs — finding a thing and bringing it back? No, nothing on the board today. What's up there is your hands-and-teeth work: wolves on the drover's road, a boar sounder in the Ferrow cider orchard, one cat at Maren Oscott's verge garden, and the Glimmerdeep grotto level the academy wants cleared." She shrugged one shoulder. "That's how a young hall runs. Losing things walks in the door as private work — a merchant's daughter who dropped a ring, a scholar who left a satchel in a coach. The Guild posts what clients deposit. Delivery-and-recovery slips turn up more in the bigger towns."

She tilted her head at him. "Though Glimmerdeep's the closest thing. The academy that holds the cleft lets registered adventurers cull the outer grottos, and the crystal in there — what you kill and find at the first level is yours to keep or sell. That's as near to a find-things job as this board gets."

The hall's afternoon traffic muttered behind him — someone asking about escort rates, a child chasing a dropped glove. The clerk waited, easy in the pause, one hand flat on her pile of slips.

"No hurry to choose," she said. "Board's the same board all day."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.four_wolves_on_the_drovers_road","quest.tusks_in_the_cider_orchard","quest.clear_the_outer_grottos_of_glimmerdeep","quest.cull_one_feline_predator_at_the_publi…
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d1.1","s":"npc.glassmere_guild_clerk","p":"says","o":"no retrieval contracts on the board today; only the wolves, boars, feline cull and Glimmerdeep clear are posted","since":{"turn":9,"minute":68… · fact.asserted {"fact":{"id":"f.t9.m18.d3_2.1","s":"npc.glassmere_guild_clerk","p":"says","o":"private recovery work (a lost ring, a satchel in a coach) walks in as private work; delivery-and-recovery slips turn up more in bigger towns… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"With the payout in hand, I ask the clerk whether any contract on the board involves finding or retrieving a specific… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1994,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["\"Clear the Outer Grottos of Glimmerdeep\" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:20; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** Guild board currently offers only kill/clear contracts; clerk says item-recovery work arrives as private walk-in jobs.

## Turn 10 (chat 19/20, reply: narrator)
**Player:** No retrieval job on the board, then. You mentioned private work walks in the door — the merchant's daughter's lost ring, the scholar's satchel left in a coach. Could I take one of those on, and whom would I speak to?
*intent:* Pursue a private item-retrieval job since the board has none

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk laughed — short, not unkind — and pulled her spectacles down onto her nose.

"Oh, those weren't jobs, dear. Those were last month's and last season's. Both found, both paid, neither came through this desk." She tapped the counter. "Private work doesn't sit on a board waiting for you. It walks in that door, asks the bench, and somebody sends it to whoever's standing here when it does — or whoever they've heard of."

She looked him over once, the same assessing flicker she'd given his plate that morning.

"You're new, so here's the way of it: a merchant losing a ring doesn't post forty gold and wait a week. She wants it now, today, and she wants somebody who won't pocket it. So she asks the clerk, and the clerk says 'there's a young man did the Slateburn turn-in inside a day, went up, looked careful, came back and told me the roof true.' That's the whole trade." A shrug. "It's a slow ledger to build, but it pays better than the board, and it's what you're describing."

"If you like," she said, reaching for a scrap of the slip paper, "I can put your name on my card — *takes recovery work, small jobs, Glassmere hall* — so the next one that walks in gets sent your way. Costs you nothing but the finding. Course, I've no idea when or what the next one will be. Could be tomorrow. Could be a satchel of dead beetle shells some scholar wants counted." She held the pen over the paper, waiting on his word.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t10.m20.d1.1","s":"npc.glassmere_guild_clerk","p":"manner","o":"laughs shortly, calls him 'dear', settles spectacles to size him up","since":{"turn":10,"minute":680},"until":null,"visibility":"public","i… · fact.asserted {"fact":{"id":"f.t10.m20.d2_2.1","s":"npc.glassmere_guild_clerk","p":"explains","o":"private work never sits on the board; it walks in, asks the bench, and is sent to whoever is standing there or known by word of mouth",… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t10.m20.d4_3.1","turn":10,"minute":680,"text":"The clerk told {pc} how private jobs actually come: word of a careful, quick Slateburn turn-in is the currency, and she would send the next one that walks… · REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"No retrieval job on the board, then. You mentioned private work walks in the door — the merchant's daughter's lost… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4672,"repaired":false,"deltas":5,"rejected":2,"snaps":[{"seq":3,"type":"fact","rule":"entity_fact","why":"fact subject npc.glassmere_glassmere_guild_clerk is n…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:20; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** Yes, please — put my name on your card for recovery and small jobs at the Glassmere hall. And in the meantime, tell me about the Glimmerdeep grotto clear: does that contract involve finding or bringing back anything specific, or just the cull?
*intent:* Get on the clerk's recovery-work card and probe Glimmerdeep as the nearest find-things job

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "With pleasure." The pen scratched. She blew on the ink, read it back — *recovery work, small jobs — via Glassmere hall* — and tucked the card into the shallow drawer under the counter with a small stack of others. "There. Now the hard part's mine: remembering it when somebody frantic starts talking about a ring."

She straightened her spectacles and turned to the board question.

"The Glimmerdeep clear is a cull and nothing else, by its paper. The academy holds the cleft, they deposit the reward here, and the contract's done when the outer grottos on the first level are thinned to their number — the desk checks your word and your marks against what the academy's warden reports, that's the whole proof. Nothing to fetch, nothing to carry back." She held up a finger. "What the contract *doesn't* pay for, though, is what's lying about. Crystal beetles carry nodules in their shells, the mineral slimes smear it through their guts, and the free-growing crystal on the first level — anything you kill or break loose is yours under the academy's standing permission. Sell it here, sell it to the academy itself, they buy it back, that's the real money in that job. The deep galleries past the second level are the academy's, and they'll tell you so at the cleft. But the first?" She shrugged. "Cull's the wages. Crystal's the tips."

Behind him, near the door, two men had stopped just inside — one in a carter's canvas apron, the other holding a wheelwright's chalk, and both talking over each other about the Ferrow road.

"—third one this season, I'm telling you, big as a haystack and twice as—"

"—told the reeve, reeve told the tollman, nobody's done a thing—"

The clerk's eyes flicked past Alaric's shoulder to them and back, reading the room the way she read ledgers.

"Well," she said mildly. "Sounds like the orchard slip knows why it's posted."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"register","what":"the clerk wrote Alaric's name on the hall's card for recovery work and small jobs and filed it under the counter, though PLAYER ACTIONS booked no registration"} · entity+ npc.ferrow_road_carter carter man in a canvas apron, just inside the d · scene.entered {"id":"npc.ferrow_road_carter","band":null} · fact.asserted {"fact":{"id":"f.npc_ferrow_road_carter.occupation.6891fadd.t11","s":"npc.ferrow_road_carter","p":"occupation","o":"carter","since":{"turn":11,"minute":680},"until":null,"visibility":"public","importance":0.5,"hard":fals… · entity+ npc.ferrow_road_wheelwright wheelwright man with a wheelwright's chalk on his … · scene.entered {"id":"npc.ferrow_road_wheelwright","band":null} · fact.asserted {"fact":{"id":"f.npc_ferrow_road_wheelwri.occupation.11573144.t11","s":"npc.ferrow_road_wheelwright","p":"occupation","o":"wheelwright","since":{"turn":11,"minute":680},"until":null,"visibility":"public","importance":0.5… · thread.set {"thread":{"id":"thread.t11.1","text":"Third boar this season on the Ferrow road, 'big as a haystack', reported to reeve and tollman with nobody acting — the talk at the hall door behind the posting of the orchard slip",… · time +5 (narration) · knowledge.gained {"who":"npc.ferrow_road_carter","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":11,"minute":685} · memory.recorded {"memory":{"id":"m.t11.seen.npc.ferrow_road_carter","turn":11,"minute":685,"text":"first saw {pc} at Adventure…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the clerk wrote Alaric's name on the hall's card for recovery work and small jobs and filed it under the counter, though); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:25; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]","carter[npc.ferrow_road_carter]","wheelwright[npc.ferrow_road_wheelwright]"]
**Player's next observation:** Previous turn was flagged OVERREACH — the card filing must be performed explicitly; also learned Glimmerdeep clear is cull-only, crystals are personal salvage.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I ask the clerk to put my name on her card for recovery and small jobs at the Glassmere hall.
*intent:* Get on the recovery-work card

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Certainly." She drew out the scrap of slip paper, dipped her pen, and wrote in a neat, small hand. She read it back to him as the ink settled: *Alaric — recovery and small jobs — ask at the Glassmere hall desk.*

"This goes in my drawer," she said, tucking it under the counter beside the others, "and when somebody comes through that door frantic about a ring or a satchel, I'll say 'talk to the young Mage at the Slateburn turn-in.' After that it's your selling, not mine." A short laugh. "First one's the hard one. After that, word does the walking."

Behind him the two men had drifted a step nearer the counter, still at it — the carter rapping a knuckle on the wood, the wheelwright wiping chalk dust on his apron.

"—downhill the whole way, that's the thing. Boar doesn't come downhill to a road with carts on it unless something's pushed it—"

"—or there's more than three, and nobody's seen the rest of the sounder—"

The clerk's pen hovered a moment over her ledger, listening the way she read ledgers, then went back to her columns without comment.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t12.m24.d1.1","s":"npc.glassmere_guild_clerk","p":"keeps","o":"a slip noting Alaric for recovery and small jobs at the Glassmere hall desk","since":{"turn":12,"minute":685},"until":null,"visibility":"pub… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":685,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I ask the clerk to put my name on her card for recovery and small jobs at the Glassmere hall.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2084,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:25 → d0 11:25; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]","carter[npc.ferrow_road_carter]","wheelwright[npc.ferrow_road_wheelwright]"]
**Player's next observation:** Card filing now confirmed by narration; recovery leads may arrive via Glassmere hall. Ferrow-road rumor may hide a lost-item job.

## Turn 13 (chat 25/26, reply: narrator)
**Player:** What exactly did you two see on the Ferrow road? And has anything gone missing up that way — stock, goods, tools — that might explain why the boars are being pushed downhill?
*intent:* Probe the rumor for a lead to a findable item

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Both men turned. The carter looked Alaric over — the robes, the staff — and seemed to decide the question cost him nothing.

"What did I see?" He came the rest of the way to the counter, boots heavy on the boards. "Two of the three, clear as I'm standing here. First was back at harvest — one sow in the fallow field by the toll house, dusk. She went off through the hedge when the tollman shouted, didn't want her. Second was the start of this month. Big boar, right in the road itself, standing at the wheel ruts like he owned them. I stopped the cart and we watched each other a while and he walked off into the orchard side, calm as a bailiff." He spread his hands. "That's not boar. Boar runs. That one strolled."

The wheelwright stayed by the door, but pitched in. "Third's only tracks, mind — a wallow by the ford, fresh mud, big enough to bathe a cow in. Nobody's seen the animal."

"And nothing's gone missing, if that's what you're asking," the carter said, squinting. "Turnips got rooted, first sow, that's the crop damage. But taken? No. No stock, no goods, no tools. Road's clean." He shrugged. "Which is the thing that doesn't sit right. If something up the hill were pushing them down, you'd think it'd be *taking* something on the way through. Boars don't flee downhill to somewhere busier unless they're that much scared of what's behind." He rubbed his jaw. "Either there's something back up there worth fleeing — or there's just a deal more of them than anybody's counted, and the hill's full."

The clerk, sorting her drawer without looking up, put it in mildly. "If either of you wants to say all that to the reeve again, the reeve's the one posts the slips. If you'd rather an adventurer heard it—" she tipped her spectacles toward Alaric's plate, and let the sentence sit.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED quest.detail:guild_quest_detail  · fact.asserted {"fact":{"id":"f.t13.m26.d3.1","s":"npc.ferrow_road_carter","p":"reported","o":"no stock, goods or tools missing on the Ferrow road — nothing taken, only turnips rooted","since":{"turn":13,"minute":685},"until":null,"vis… · fact.asserted {"fact":{"id":"f.t13.m26.d4_2.1","s":"npc.ferrow_road_carter","p":"speculated","o":"either something uphill is driving the boars down, or there are more boars than anyone counted","since":{"turn":13,"minute":685},"until"… · thread.set {"thread":{"id":"thread.t11.1","text":"Third boar this season on the Ferrow road, 'big as a haystack', reported to reeve and tollman with nobody acting — the talk at the hall door behind the posting of the orchard slip",… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":685,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"What exactly did you two see on the Ferrow road? And has anything gone missing up that way — stock, goods, tools —… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2917,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["\"Tusks in the Cider Orchard\" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:25 → d0 11:25; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]","carter[npc.ferrow_road_carter]","wheelwright[npc.ferrow_road_wheelwright]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I ask the clerk to show me the orchard slip the two men mentioned — I want to see exactly what the reeve is posting for before I take it.
*intent:* Inspect the orchard slip contract before accepting

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I ask the clerk to show me the orchard slip the two men mentioned — I want to see exactly what the reeve is posting for before I take it"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Four Wolves on the Drover's Road** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum exceeds your level 2 — client: The Drover's Larder, a stockyard partnership of Glassmer…

**Narrator:** The clerk wiped her pen and pulled the ledger toward her.

"Nothing to bring back, if that's your worry. Glimmerdeep is a cull — the academy holds the cleft and wants the first level's outer grottos thinned. You kill what's listed, you come back, the desk checks your marks against what the academy's warden reports from their side, and the reward's paid here. No item, no trophy, no sample." She tapped the counter once. "The crystal in there stays where it lies, as far as the contract's concerned. The academy mines its own deep galleries; the free-growing stuff near the surface they don't pay for and they don't want picked at by amateurs with chisels, so leave it be unless you've a mind to buy a mining permit from them separate."

She glanced at the two men still muttering by the door, then back.

"That's the whole of it. Forty gold and a clean report."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.four_wolves_on_the_drovers_road","quest.tusks_in_the_cider_orchard","quest.clear_the_outer_grottos_of_glimmerdeep","quest.cull_one_feline_predator_at_the_publi…
**World events:** memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":685,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I ask the clerk to show me the orchard slip the two men mentioned — I want to see exactly what the reeve is postin… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1379,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:25 → d0 11:25; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["guild clerk[npc.glassmere_guild_clerk home loc.glassmere.guild_hall]","carter[npc.ferrow_road_carter]","wheelwright[npc.ferrow_road_wheelwright]"]
**Player's next observation:** Board offers only kill/clear contracts, no retrieval job; the contract level warning on the orchard slip says reported individuals exceed my level 2.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I take the 'Cull one feline predator at the public roadside verge and garden plots' contract, then head up the Ferrow road to the toll house — I'll search around there for whatever is pushing the boars downhill, and ask the tollman whether anything has been lost up that way.
*intent:* Take the achievable contract and investigate the Ferrow road for a lost-item lead

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","quote":"I take the 'Cull one feline predator at the public roadside verge and garden plots' contract"},{"seq":2,"type":"go","to":{"new":"the toll house on the Ferrow road"},"relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"then head up the Ferrow road to the toll house"},{"seq":3,"type":"activity","kind":"search","what":"for whatever is pushing the boars downhill","minutes":null,"until":null,"needs":2,"quote":"I'll search around there for whatever is pushing the boars downhill"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one feline predator at the public roadside verge and garden plots outside G" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 feline predator killed at the public roadside verge and garden plots outside Glassmere.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in. / 2. GOES — to find the toll house on the Ferrow road, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. / 3. SEARCHES for whatever …

**Narrator:** "There we are." The clerk stamped the slip and slid it across, seal side up. "Roadside verge, past the west wall. Maren Oscott keeps the gardens there — you'll know the plots by the bean rows. Thirty gold when it's done and sealed READY." She set the stamp back in its ink. "Mind the animal's a hunter, dear, not a chicken thief. First-band or not, it bites."

The two men by the door watched him tuck the slip away. The carter touched two fingers to his brow, half salute, half good luck, and the wheelwright went back to his chalk dust.

The Ferrow road ran uphill out of the west side of Glassmere between drystone walls, past a smithy whose forge-hammer kept a slow rhythm, past a child driving geese with a switch and more patience than the geese had. The toll house sat where the road narrowed past a bend — a stone lodge with a handbarrow of late cabbages on its step, a heavy beam on hinges leaning against its bracket, and the Ferrow, silver-grey in the morning light, running under a ford below. Boot prints and hoofprints stitched the mud at the crossing. A dog on a chain lifted its head, decided against barking, and went back to sleep.

Alaric worked outward from the toll house the way a searcher does: the verge grass, the ditch line, the trunks of the old oaks along the wall. He found what any road shows and nothing more — churned mud at the ford where carts had crossed since the last rain, sheep tracks, a snare strung for rabbits and long forgotten, the muddied base of one oak where something had rubbed, but rubbed sometime ago, its bark long healed over. Turned earth there was, but old turned earth, softened by weeks of weather, telling nothing he could read. Whatever had walked out of the hills had left no sign he could find, and after a while the ditch line just ran on, ordinary and empty, toward the orchards above.

The tollman came out to the step while Alaric was still at the tree line — a broad woman in a man's coat, wiping her hands on it, watching him the way toll-keepers watch anyone who stops.

"Looking for something," she said, not asking it, "or looking for work?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","name":"Guild contract slip: Cull one feline predator at the public roadside verge and garden plots outs… · check.recorded {"what":"for whatever is pushing the boars downhill","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":78,"success":false,"claimed":false,"by":"engine","seq":3,"search":false,"at":"loc.glassmere.guild_hall","fo…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","s":"pc","p":"accepted_contract","o":"Cull one feline predator at the public roadside verge and… · knowledge.gained {"who":"npc.glassmere_guild_clerk","about":"f.pc.accepted.quest.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","stance":"knows","source":"witnessed","turn":15,"minute":685} · knowledge.gained {"who":"npc.ferrow_road_carter","about":"f.pc.accepted.quest.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","stance":"knows","source":"witnessed","turn":15,"minute":685} · knowledge.gained {"who":"npc.ferrow_road_wheelwright","about":"f.pc.accepted.quest.cull_one_feline_predator_at_the_public_roadside_verge_and_garden_plots_outside_glassmere","stance":"knows","source":"witnessed","turn":15,"minute":685} · place+ loc.glassmere.the_toll_house_on_the_ferrow_road (site, parent loc.glassmere) · entity.updated {"id":"npc.ferrow_road_carter","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.ferrow_road_wheelwright","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.the_toll_house_on_the_ferrow_road · time +15 (travel) · entity+ npc.ferrow_road_tollwoman toll keeper broad woman in a man's coat, keeps the… · scene.entered {"id":"npc.ferrow_road_tollwoman","band":null} · fact.asserted {"fact":{"id":"f.npc_ferrow_road_tollwoma.occu…
**Turn end:** {"at":"loc.glassmere.the_toll_house_on_the_ferrow_road","atName":"the toll house on the Ferrow road","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_toll_house_on_the_ferrow_road (the toll house on the Ferrow road < Glassmere); d0 11:25 → d0 12:10; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["toll keeper[npc.ferrow_road_tollwoman]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I tell her I've taken a Guild cull contract for the feline predator on the verge, and ask: has anything gone missing up the hill or along the road lately — stock, tools, goods — and when did she last see the big boar pass?
*intent:* Question the toll keeper about lost items and boar activity while scouting the verge for the cull target

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Guild work, is it." She came down the step and looked at the tree line he'd been working, reading his search the way a toll-keeper reads mud. "Good luck with the cat. Different beast from what's been scaring people up here, but you'll not want me telling you your trade."

He asked his questions and she leaned against the cabbage barrow while she answered.

"Missing?" She shook her head slowly. "Nothing I know of, and I'd know. I see half of what goes up or down this road, and the other half the carters gossip about at the ford. No stock taken, no tools, no loads. I heard the same talk you did at the Guild, and I said the same to the reeve's man — what kind of beast ruins turnips and *takes nothing away?* Wolves drag a lamb off every year, that's honest wolves. This isn't honest."

She straightened the coat over her knee.

"The big boar — last I saw him was two days past, early. Coming *down* the Ferrow, along the wall there, at a walk like he owned the toll beam. Big as a haystack, no lie; I thought it was a cart in the half-light. He didn't cross at my ford. Went on along the verge toward town, past the gardens — Maren's place — and I said a word for him to her that evening. Two sows before him this season, same direction, and the wallow by the ford a week back. All of it downhill." She shrugged. "Whatever's up the top of the Ferrow, it's behind them, not ahead of them. You'd know better than me what that means."

The dog raised its head at the sound of geese coming down the hill, and she glanced up the road once, toll-keeper's habit.

"You'll be wanting the garden, I'd expect — Maren Oscott's plots, down the verge past the bend. She'll want to talk to whoever's taken the cat contract; it's her beans it's been circling." She looked back at Alaric. "Anything else you want of me while you're stood here?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t16.m32.d2.1","s":"npc.ferrow_road_tollwoman","p":"saw","o":"the big boar two days past, early, coming down the Ferrow along the wall at a walk, then along the verge toward town past the gardens; two sow… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t11.1","text":"Third boar this season on the Ferrow road, 'big as a haystack', reported to reeve and tollman with nobody acting — the talk at the hall door behind the posting of the orchard slip",… · place+ loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (site, parent loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere) · place.updated {"id":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","set":{},"report":{"by":"npc.ferrow_road_tollwoman","how":"told","where":"down the verge past the bend"… · entity.updated {"id":"npc.maren_oscott","set":{"away":{"where":null,"since":730}}} · thread.set {"thread":{"id":"thread.t16.1","text":"Maren Oscott wants to talk to whoever has taken the feline cull contract; the cat has been circling her beans","kind":"request","status":"open","since":{"turn":16,"minute":730},"upd… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":735,"text":"the toll house on the Ferrow road: {pc}: \"I tell her I've taken a Guild cull c…
**Corrections:** ["\"Four Wolves on the Drover's Road\" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.glassmere.the_toll_house_on_the_ferrow_road","atName":"the toll house on the Ferrow road","focus":null,"missed":[]}
**State:** loc.glassmere.the_toll_house_on_the_ferrow_road (the toll house on the Ferrow road < Glassmere) → loc.glassmere.the_toll_house_on_the_ferrow_road (the toll house on the Ferrow road < Glassmere); d0 12:10 → d0 12:15; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["toll keeper[npc.ferrow_road_tollwoman]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I ask her what she means by "not honest," and whether she's seen any tracks or signs of the cat near Maren's garden plots — I'm heading there next.
*intent:* Question the toll keeper further, then move to Maren's garden plots

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She rubbed her thumb along the barrow rail, thinking about the question before she answered it.

"'Not honest,'" she said. "A wolf kills in the open and eats what it kills. A boar roots and moves on. Whatever this is kills nothing and eats nothing — just wrecks. Turnip beds torn open and left. My sister had a dog once that did the same, out of pure spite, and she had it put down. Beasts have reasons. This has a habit." She said it flatly, a toll-keeper's talk, the kind said to carters a hundred times a season. "Maybe it's nothing. But the cat being at the gardens the same weeks, that's the part I don't care for."

At the cat, she gave a shorter answer.

"Tracks — no, I've not stood over any. Cats don't leave much on a hard verge, and I've my beam to lift and my chits to write. What I know is from Maren herself, coming down for her flour two days back. She said something had been round her bean rows three nights running, and whatever it was, it wasn't after beans — her cold frame was splintered and the turnips raked out and left lying. Nothing eaten. Nothing carried off." She nodded down the road. "She was angrier than frightened, but she was frightened too. You'll see the plots easy — past the bend, where the wall steps down and the verge widens. Cabbage leaves on the midden and a red door on the garden hut, you can't miss it."

The geese came past, up the hill, driven by the same child with the switch, and she watched them clear the bend before she spoke again.

"Tell her the Guild sent you, if it helps. She'll talk your ear off, but she'll talk it true." She pushed off the barrow and headed back to her step, done with the matter. "Mind the ford mud on your way down — it's quick after the rain."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":735,"text":"the toll house on the Ferrow road: {pc}: \"I ask her what she means by \"not honest,\" and whether she's seen any tracks or signs of the cat near Maren's gard… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1826,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_toll_house_on_the_ferrow_road","atName":"the toll house on the Ferrow road","focus":null,"missed":[]}
**State:** loc.glassmere.the_toll_house_on_the_ferrow_road (the toll house on the Ferrow road < Glassmere) → loc.glassmere.the_toll_house_on_the_ferrow_road (the toll house on the Ferrow road < Glassmere); d0 12:15 → d0 12:15; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["toll keeper[npc.ferrow_road_tollwoman]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I head down the verge past the bend to Maren Oscott's garden plots, find her at the red-door hut, and tell her the Guild sent me about the cat — asking to see the splintered cold frame and what tracks or signs she's found.
*intent:* Talk to Maren at the garden plots and inspect the cat's signs

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I head down the verge past the bend to Maren Oscott's garden plots"}]]
**Engine lines to narrator:** 1. GOES — to Maren Oscott's garden plots: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The verge down from the bend was wide and soft after the rain, and the wall did just what the toll keeper had said — stepped down to knee height and ran on beside plots of turned earth, bean rows, a midden heaped with cabbage leaves, and a low hut with a red door facing the road. Halfway along it, at the mouth of a drainage culvert that ran under the road, Alaric passed something the PULSE of the road showed him: a smear of fur and feathers at the culvert lip, a pigeon or a thrush by the few wing feathers left, plucked and partly eaten and a day or two old. Cat work, from the neatness of it. He went on, as he chose to, and let the culvert keep its dead bird.

The woman at the plots was on her knees between the bean rows with a knife in one hand and a bundle of weeds in the other — a grey-haired, square-built woman with soil worked into the creases of her palms and a hat brim gone soft with sweat. She straightened when she saw him coming, and the knife went into her apron pocket, not hidden, just put away.

"Guild, did she say?" was the first thing he got after he'd told her his business. "Aye, she'd say that. I'd been down twice about it and she's had her say both times." She wiped a hand across her mouth, leaving a fainter smear. "You're welcome, mind. You're more than welcome. Three nights that thing's come round my beans, and I sleep in that hut not twenty steps off."

She led him along the row to the cold frame without being asked twice — a low timber frame with its light-cloth hanging in ribbons and one glass pane lying whole but wedged in the mud like it had been lifted out and set down. She lifted the frame's lid so he could see inside: the turnips raked out of their bed, the soil dug and scattered, and nothing gone.

"That's the part I want you to understand," she said, holding the lid. "I'd forgive it a meal. A meal's a meal, beast's a beast. But it digs, and it breaks, and it *takes nothing.*" Her voice had the flat anger of someone who'd replayed the same three nights too many times. "First night I thought a dog. Second night I put a board over the frame, it had the board off. Third night I sat up with the lamp — saw a shape go along the wall, low, bi…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.ferrow_road_tollwoman","set":{"at":"loc.glassmere.the_toll_house_on_the_ferrow_road"}} · moved → loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots · place.updated {"id":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","set":{"known":"visited","visited":{"turn":18,"minute":735}}} · place.updated {"id":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere","set":{"known":"visited","visited":{"turn":18,"minute":735}}} · scene.entered {"id":"npc.maren_oscott","band":null} · entity.updated {"id":"npc.maren_oscott","set":{"at":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots"}} · time +60 (travel) · REJECTED thread:schema  · thread.set {"thread":{"id":"thread.t18.1","text":"Plucked, partly eaten bird (pigeon or thrush, a day or two old) at the lip of the drainage culvert under the Ferrow road — neat cat work, left there as he passed","kind":"sign","sta… · fact.asserted {"fact":{"id":"f.t18.m36.d8_3.1","s":"npc.maren_oscott","p":"occupation","o":"grower of garden plots on the Glassmere verge, sleeps in the red-door hut","since":{"turn":18,"minute":795},"until":null,"visibility":"public"… · knowledge.gained {"who":"npc.maren_oscott","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":18,"minute":795} · memory.recorded {"memory":{"id…
**Turn end:** {"at":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","atName":"Maren Oscott's garden plots","focus":null,"missed":[]}
**State:** loc.glassmere.the_toll_house_on_the_ferrow_road (the toll house on the Ferrow road < Glassmere) → loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere); d0 12:15 → d0 13:15; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["Maren Oscott[npc.maren_oscott home loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** Thanking Maren, I examine the culvert lip where the plucked bird lies — and look inside the culvert itself for the cat's tracks or lair.
*intent:* Search the culvert for the feline predator

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the culvert lip where the plucked bird lies"},"quote":"I examine the culvert lip where the plucked bird lies"},{"seq":2,"type":"activity","kind":"search","what":"the culvert itself for the cat's tracks or lair","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"look inside the culvert itself for the cat's tracks or lair"}]]
**Engine lines to narrator:** 1. MOVES — to the culvert lip where the plucked bird lies, within Maren Oscott's garden plots: he stays at Maren Oscott's garden plots; no other place is reached by this step. / 2. SEARCHES the culvert itself for the cat's tracks or lair for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 13) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The culvert lip was a shelf of old brick where the road crossed the drain, and the dead bird lay half under it — plucked down to the wing feathers, opened neatly along the belly, eaten with a carelessness that only looked careless. Alaric crouched by it. The feathers on the ground were few and settled; the smear on the brick where it had been dragged was old, dried to nothing. Whatever had eaten here had done it in the mouth of the culvert, where something could see out and nothing could see in.

The culvert itself ran back under the road into dark — a stone-vaulted drain, wide enough at the mouth to admit a hunched man, with a lip of grit and mud at its throat where water had carried things down. He looked long there, letting his eyes take the dark a piece at a time.

The cat had been using it, and not casually. pressed into the grit at the mouth were the round prints he'd seen in Maren's garden — four toes, no claws, a straight line — but inside, where the light thinned, the story got fuller. A flattened bed of dry leaf-matter and old feathers on the raised lip where the vault started, deep in past the wet, shaped by returning weight: not a night's choice, a habit. A second kill cached there, a rat's remains or something the size of one, carried in and set down. And on the wall just inside the mouth, at his shoulder's height, a faint regular smudge — the place where fur and oil had marked a passage, once, twice, twenty times. The animal went in and out by this mouth the way a person goes in and out of a door.

The water in the drain bed was barely a trickle. The channel ran its length into the dark under the Ferrow road and out the far side, where daylight showed another mouth and, beyond it, the tangle of garden and wall.

Maren had come down the plot behind him while he worked — he heard her unhurried steps and turned to find her standing a few paces off at the culvert lip, arms folded, looking at the place where he'd crouched.

"Well," she said. "You found more than foxes."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the culvert itself for the cat's tracks or lair","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":13,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_pu…
**World events:** time +25 (activity) · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":820,"text":"Maren Oscott's garden plots: {pc}: \"Thanking Maren, I examine the culvert lip where the plucked bird lies — and look inside the culvert itself for the cat's … · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1974,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","atName":"Maren Oscott's garden plots","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere) → loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere); d0 13:15 → d0 13:40; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["Maren Oscott[npc.maren_oscott home loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I ask Maren to stand back from the culvert mouth, then ready my staff and peer into the dark to locate the cat before it can slip out the far side.
*intent:* Confront the feline predator at its lair

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Maren looked at him a moment, then at the culvert mouth, and stepped back — a good three paces, up the slope toward her bean rows, unhurried but not arguing. "Aye," was all she said, and she took the knife out of her apron and held it low against her leg, more habit than plan.

The staff came around in his hands with its end toward the dark, and he put his face to the culvert mouth and looked in.

Daylight reached a body-length past the throat, then gave out. He waited for his eyes, and the dark gave him its shapes in pieces: the raised lip with its flattened bed of leaves, the cached kill he'd already marked, the wet line of the trickle down the channel — and past all that, well back where the vault closed to a lump of deeper black, a shape that had not been a lump the first time he'd looked.

It was lying flat along the lip, low, and it was looking at him. He could not make out the whole of it — a shoulder line bigger than a hound's, the shine of one eye that caught what little light the mouth let down and held it, a stillness that had weight to it, the kind of stillness a thing keeps when it has known exactly where he was since before he put his face in the door. It had not gone out the far side. It had come back, or it had never left, and it lay between him and the dark with the far mouth at its back.

The eye's shine did not move. Not a tail-tip, not a whisker. Then, from inside the dark, low and even, a sound like a saw drawn slow through green wood, and the shape settled its weight — forward, onto its feet.

Behind him, up the slope, Maren said his situation plainly: "It's in there, is it. I can hear it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.npc_maren_oscott.armed.902c2629.t20","s":"npc.maren_oscott","p":"armed","o":"knife","since":{"turn":20,"minute":820},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · entity+ mon.creculvert_feline big as no hound — shoulder line bigger t cre.culve… · scene.entered {"id":"mon.creculvert_feline","band":null} · entity.updated {"id":"mon.creculvert_feline","set":{"habitat":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.creculvert_feline","set":{"anchor":"feline","profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","max_hp":30,"atk":10,"def":0,"mdef":0,"init":13,"a… · scene.position {"id":"mon.creculvert_feline","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.creculvert_feline","level":"aware"} · REJECTED intent:attack_commitment  · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":820,"text":"Maren Oscott's garden plots: {pc}: \"I ask Maren to stand back from the culvert mouth, then ready my staff and peer into the dark to locate the cat before it … · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4",…
**Corrections:** ["the big as no hound — shoulder line bigger t has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","atName":"Maren Oscott's garden plots","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere) → loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere); d0 13:40 → d0 13:40; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["Maren Oscott[npc.maren_oscott home loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere]","big as no hound — shoulder line bigger t*[mon.creculvert_feline]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** I cast Flame Lance at the cat's eye-shine in the culvert mouth.
*intent:* Attack the feline predator at range before it closes distance

**Plan:** [[{"seq":1,"type":"use_skill","skill":{"new":"Flame Lance"},"target":"mon.creculvert_feline","quote":"I cast Flame Lance at the cat's eye-shine in the culvert mouth."}]]
**Engine lines to narrator:** 

**Narrator:** The word shaped itself in his mind and the staff swung up — and nothing came.

No heat gathered in his palms, no hum in the staff's grain, no bolt waiting behind his teeth for the word to loose it. He knew the shape of what he'd reached for the way a man knows the shape of a door in a house he's never entered: there was nothing behind it. Whatever mages of Asterhall's colleges flung at beasts in the dark, it was not in him yet. The staff stood pointed into the culvert like a stick, and the dark held it without comment.

The eye's shine had not moved through any of it. Perhaps the beast saw the raised wood and read it for what it was — a man pointing a pole. Perhaps it simply didn't care. The slow saw-sound came again from inside, nearer than he'd liked it, and then stopped mid-stroke, and the silence after it was worse, the kind a thing makes when it is listening.

The shoulder line shifted once, weight moving off the flat lie and onto something beneath it — not a charge, not yet, just the getting-ready of an animal that has decided the man in the doorway has stopped being furniture. The eye slid sideways, off him, toward the bright mouth's edge and the slope beyond it where Maren stood with her knife, and came back.

Behind him, Maren's voice, lower: "If you've got a trick, lad, now's the hour for it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED intent:attack_commitment  · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":820,"text":"Maren Oscott's garden plots: {pc}: \"I cast Flame Lance at the cat's eye-shine in the culvert mouth.\"","who":["pc"],"about":["npc.maren_oscott","mon.creculve… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3537,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["the big as no hound — shoulder line bigger t has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","atName":"Maren Oscott's garden plots","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere) → loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere); d0 13:40 → d0 13:40; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["Maren Oscott[npc.maren_oscott home loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere]","big as no hound — shoulder line bigger t*[mon.creculvert_feline]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I check my skills quickly to see what combat magic I actually know: #skills
*intent:* Check known skills before engaging the cat

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The question went inward, the way a man's hand goes to his pockets to count what's actually there, and the answer came back plain and small.

He had the bolt. Every Mage had the bolt — the least of the art, the thing beaten into first-year students at the colleges until they could loose it bleary and frightened and hungover: a lash of raw arcana off a staff or a bare hand, unerring at a few dozen paces, stinging rather than smashing, costing little and doing about what little buys. No lance of anything. No flame at all, unless a fire was already burning and he was very patient. What he'd reached for in the dark had been a word from a story someone else had earned the right to tell.

That was the whole of his arsenal, at Level two of the thing the System called him: the bolt, and a staff he knew which end to hold, and whatever the Guild's contract slips were worth against claws.

He might have laughed, if the eye in the culvert hadn't been holding his.

Because the eye was holding him. While he stood with his thoughts on his own poverty, the shape in the dark had finished its settling. It lay on its belly still — but along the lip now, angled, the long line of it built the way a bow is built, the far mouth's thin coin of daylight at its back and the whole length of the drain behind it like a runway. It had stopped looking at the edge where Maren stood. It had stopped looking at anything but him, and the stillness it kept now was not the stillness of something deciding. It was the stillness of something that has finished.

From the slope behind him came Maren's voice, quieter than before, and it had gone flat the way country voices do when the thing in front of them is real: "I'm going up by the hut, lad. Whatever you mean to do — do it or don't."

The dark kept its shape. The dark waited for him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED intent:attack_commitment  · fact.asserted {"fact":{"id":"f.t22.m44.d2.1","s":"npc.maren_oscott","p":"agenda","o":"going up by the hut, leaving him to it","since":{"turn":22,"minute":820},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · memory.recorded {"memory":{"id":"m.t22.m44.ep","turn":22,"minute":820,"text":"Maren Oscott's garden plots: {pc}: \"I check my skills quickly to see what combat magic I actually know: #skills\"","who":["pc"],"about":["npc.maren_oscott","… · pulse.outcome {"v":2,"turn":22,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2860,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["the big as no hound — shoulder line bigger t has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots","atName":"Maren Oscott's garden plots","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere) → loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere.maren_oscotts_garden_plots (Maren Oscott's garden plots < the public roadside verge and garden plots outside Glassmere); d0 13:40 → d0 13:40; gold 75 hp 80 xp 125 lvl 2 → gold 75 hp 80 xp 125 lvl 2; present ["Maren Oscott[npc.maren_oscott home loc.glassmere.umland.the_public_roadside_verge_and_garden_plots_outside_glassmere]","big as no hound — shoulder line bigger t*[mon.creculvert_feline]"]
**Player's next observation:** —

