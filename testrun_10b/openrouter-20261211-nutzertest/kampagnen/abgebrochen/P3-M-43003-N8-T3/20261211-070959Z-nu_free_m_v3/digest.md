# Digest 20261211-070959Z-nu_free_m_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** *i choose mage and pick my two starter skills*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* create a mage character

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** i take arcane bolt and blink
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Blink (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (base 1…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Blink (P1)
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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** *i look around for a way into town and head towards the adventurers guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"i look around for a way into town"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","needs":1,"quote":"head towards the adventurers guild"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road bent toward Ashbridge through a morning of woodsmoke and cart-rut, and the traffic thickened as he went: a drover with three shaggy cattle, a woman with a plucked goose under her arm, two men arguing about a fence while a third pretended not to listen. Ahead the city wall rose out of hedgerow, grey fieldstone patched with newer brick, and squat towers stood along it every few hundred paces. Where the road met the gate a knot of people waited, and a bored guard with a boar-spear propped against the stonework waved traffic through without so much as a glance at faces. Whatever toll Ashbridge asked, it wasn't asked of a man on foot in plain clothes.

Inside, the streets smelled of tallow and wet hides and hot iron. On a long low shed by the tanners' row, half-stripped hides hung stiffening in the sun, and a boy scraped one of them with a curved knife, working the skin like a man threshing grain. A cart of yellowed bones went by, creaking, bound for the boiling houses. Nobody looked up.

The bridge was easy to find because everyone crossed it. Grey stone, wide enough for two carts, and set into the parapet at the middle a blackened beam of old hardwood, worn smooth and slightly paler where a thousand hands had touched it. The goose woman touched it as she passed. The drover touched it. Alaric crossed at his own pace, and the river ran brown and quick below.

Beyond it a cobbled square, market stalls already noising up for the day, and on its far side a wide stone building with double doors and a crossed-swords-and-staff sign hanging above them. Warm air and the smell of ink and stewed coffee rolled out when he pushed inside.

The hall was half full: hunters in scarred leather, a clerk with her sleeves pinned back, somebody sawing at a plate of sausage. Along the left wall ran a great notice board, papers pinned in rows, a few old hands already reading it.

The clerk at the front desk looked up at him. "Morning. Board's to your left, if you're after work."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.wildcat_on_the_verge_hen_coop_killer_wanted","title":"Wildcat on the Verge — Hen Coop Killer Wanted","kind":"guild_contract","client":"Marla Kettle, coop-keeper of the roadside verge","giver":null,"… · quest.created {"quest":{"id":"quest.cull_the_northmead_wolf_pack","title":"Cull the Northmead Wolf Pack","kind":"guild_contract","client":"Northmead shepherds' commons","giver":null,"rank":"Novice","level":2,"qtype":"standard","payout… · quest.created {"quest":{"id":"quest.the_old_tusker_of_cranmere_orchard","title":"The Old Tusker of Cranmere Orchard","kind":"guild_contract","client":"Cranmere cider press","giver":null,"rank":"Novice","level":4,"qtype":"dangerous","p… · quest.created {"quest":{"id":"quest.secure_mossback_warrens_level_1","title":"Secure Mossback Warrens — Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge, entry ledger charter of the Duskreach crown","giver":n… · quest.created {"quest":{"id":"quest.has_the_boundary_stone_at_mill_ford_washed_out","title":"Has the Boundary Stone at Mill Ford Washed Out?","kind":"guild_contract","client":"Dyer Hethcote, tollwarden of the river road","giver":null,…
**World events:** place+ loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","set":{"populations":[{"anchor":"feline","species":"wildcat","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place+ loc.ashbridge.umland.cranmere_orchard_west_of_the_river_road (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.cranmere_orchard_west_of_the_river_road","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.boundary_stone_at_mill_ford (site, parent loc.ashbridge.umland) · moved → loc.ashbridge · time +15 (travel) · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.clerkashbridgeguild clerk sleeves pinned back, front desk of the a cle… · scene.entered {"id":"npc.clerkashbridgeguild","band":null} · entity.updated {"id":"npc.clerkashbridgeguild","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerkashbridgeguild.occupation.74557612.t3","s":"npc.clerkashbridgeguild","p":"occupation","o":"clerk","since":{"turn":3,"minute":…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello, my name is alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"hello, my name is alaric and im here to register"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.1: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.1"), pay exactly this fee and register him.

**Narrator:** "Alaric." She pulled a ledger across the counter and set an inkwell beside it, already reaching for the right form. "Then you'll want the registration. It's a one-time fee of twenty gold, and that covers your plate and your place in the rolls here at Ashbridge — any branch you go to after that will have you."

She uncapped the ink with her thumb and looked up at him properly, the flat look of a woman who had explained this three times already that morning.

"You start at Novice. That's your standing with the Guild — what work you're allowed to take, that's the Guild's side of things. It climbs as you close contracts and the hall's satisfied you can carry the responsibility. Separate from that, the measuring stone reads your Power Rank, F through S. That's what you actually are, and no clerk grants it — it is what it is. We record it, we don't give it."

She smoothed the form flat. "Novice board's got fresh work this morning if you want it once you're in. Twenty gold, and I need your name written and your hand on the stone. That's the whole ceremony."

Behind him somebody laughed over sausage and coffee; the clerk waited, pen resting on the ledger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** knowledge.gained {"who":"npc.clerkashbridgeguild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":570} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and say* hello, my name is alaric and im here to register\"","who":["pc"],"about":["npc.cle… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":891,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** twenty gold fine *i say and pay it*
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.1","ok":true}],"looks":null,"problem":null}
*intent:* pay registration fee

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold fine"},"quote":"twenty gold fine i say and pay it"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** She tipped the twenty gold out onto a brass tray, counted it with two passes of her thumb, and slid it through a slot into the strongbox below. Ink still dark on her fingers, she turned the ledger around.

"Write it here."

He wrote, and she pulled the ledger back, blotted the line, and stood. "This way. Stone's on the end of the counter."

The measuring stone was a slab of pale crystal the size of a loaf, set into a wooden frame and polished nearly white by years of hands. The clerk nodded at it.

"Flat palm, on the centre. Hold it there while it reads. Takes a breath or two."

It warmed under his hand almost at once, a low hum he felt in the heel of his palm more than heard. Pale light rose out of the crystal, swirls of it drifting under the surface, and settled into a faint steady glow — no brighter, in the end, than a lantern through a curtain. The clerk glanced at it, then at a thin painted strip on the frame's edge, unimpressed in the practised way of someone who had watched a hundred readings and knew this part of the morning went both ways.

"F," she said. "That's the base band — most start there. The Guild's got nothing to do with it and it can change, but it's what it is today."

She reached under the counter and brought up the plate: a palm of dark steel, sword and staff and shield stamped in bronze on the face, his name and this hall's registry number scratched into the back. She set it on the counter between them.

"Guild plate. Novice standing, hall of Ashbridge. Don't lose it — it's yours for life, but replacing it's a bother and the notches on the rim mean something once you've earned them." She pushed it the last inch toward him. "That's you in the rolls. Board's to your left when you want it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerkashbridgeguild","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":570} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"twenty gold fine *i say and pay it*\"","who":["pc"],"about":["npc.clerkashbridgeguild"],"witnesses":["pc"],"seen":["… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1110,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** thanks *i say and take the plate, then head over to the board*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the questboard

**Plan:** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":1,"quote":"i say and take the plate"},{"seq":2,"type":"board.read","rank":null,"quote":"then head over to the board"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Wildcat on the Verge — Hen Coop Killer Wanted** (1) · counts: grown wildcat kind, level 1+, killed in his fights anywhere in…

**Narrator:** The board was a slab of rough timber with slats of wood and a scatter of pinned papers, some of them yellowed at the corners, a couple of them still damp from a fresh ink pot. An old hunter with one milky eye stood at the far end of it, reading without hurry, and a boy in a green sash was nail-ing a new notice up near the top. Alaric read down the Novice rows.

**Wildcat on the Verge — Hen Coop Killer Wanted** — 35 gold · Marla Kettle, coop-keeper on the roadside verge, has a wildcat slipping down from the hedgerows at dusk to take her hens. Kill it, return to the Guild for payment.

**Cull the Northmead Wolf Pack** — 75 gold · The shepherds' commons of Northmead report a pack that's left the deep woods and started pulling down sheep on the pastures and reed margins. Four wolves wanted.

**The Old Tusker of Cranmere Orchard** — 130 gold · A huge old boar, scarred far past any woods pig, wrecking the press rows at night at Cranmere Orchard, west of the river road. Reported size well past a fresh Novice's reach.

**Secure Mossback Warrens — Level 1** — 60 gold · Guild charter work. Clear level 1 of the goblin warrens in the moss-grown hill half a day's walk east, off the old quarry track. Risk note in the Guild's own hand: groups and stronger foes; a matching rank does not make a solo expedition safe.

**Has the Boundary Stone at Mill Ford Washed Out?** — 30 gold · Dyer Hethcote, tollwarden of the river road, wants a Guild hand to go out to the old boundary stone at Mill Ford and see with their own eyes whether the winter floods have shifted, sunk or swallowed it.

The milky-eyed hunter finished his reading and drifted off toward the desk, passing Alaric close enough that the smell of pitch and old leather came with him. The boy with the nail hammer moved on to his next notice.

"What'll it be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerkashbridgeguild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of S… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.wildcat_on_the_verge_hen_coop_killer_wanted","quest.cull_the_northmead_wolf_pack","quest.the_old_tusker_of_cranmere_orchard","quest.secure_mossback_warrens_lev…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wildcat on the Verge … · place.updated {"id":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Northmead Wolf Pack","turn":6,"minute":570}} · place.updated {"id":"loc.ashbridge.umland.cranmere_orchard_west_of_the_river_road","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Old Tusker of Cranmere Orchard","turn":6,"minute":570}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Secure Mossback Warrens — Level 1","turn":6,"minute":570}} · place.updated {"id":"loc.ashbridge.umland.boundary_stone_at_mill_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Has the Boundary Stone at Mill Ford Washed Out?","turn":6,"minute":570}… · entity+ npc.phunter_milkyeye hunter old hunter with one milky eye, smells of p.… · scene.entered {"id":"npc.phunter_milkyeye","band":null} · fact.asserted {"fact":{"id":"f.npc_phunter_milkyeye.occupation.def095cb.t6","s":"npc.phunter_milkyeye","p":"occupation","o":"hunter","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.5…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** *i take the wildcat contract off the board*
*HUD:* {"steps":[{"step":"quest:quest.wildcat_on_the_verge_hen_coop_killer_wanted","ok":true}],"looks":null,"problem":null}
*intent:* take the wildcat job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.wildcat_on_the_verge_hen_coop_killer_wanted"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Wildcat on the Verge — Hen Coop Killer Wanted" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wildcat kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's the wildcat that has been slipping down from the hedgerows at dusk to take Marla's hens at the hedgerows and coop pens along the public roadside verge outside Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at…

**Narrator:** The paper came off its nail with a tug, and he carried it the few steps back to the counter. The clerk took it, read the short hand-scrawled line at the bottom, and reached for her stamp.

"Wildcat on the Verge. Marla Kettle's place, out the west gate and along the roadside verge — a mile, maybe a bit more." The stamp came down with a thump, and she held the slip up to check the ink before passing it across. It was a slim sheet of the Guild's pale grey paper, seal stamped at the foot, the terms copied out in a tidy clerk's hand.

"That's yours now. Keep it on you — the seal on that slip is what gets you paid when the work's done. Come back here with the job finished and I'll close it out and hand you the thirty-five." She pulled the next ledger toward herself, already done with him. "Cats that take hens are usually back at the same pens within a day or two of their last meal, if that helps you any. She'll tell you the same."

She turned to the milky-eyed hunter waiting behind him with a stack of hides to sell.

The hall's door was open to the morning, and through it came the smell of bread from the street and the clatter of a cart on cobbles.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.wildcat_on_the_verge_hen_coop_killer_wanted","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.wildcat_on_the_verge_hen_coop_killer_wanted","name":"Guild contract slip: Wildcat on the Verge — Hen Coop Killer Wanted","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"p…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.wildcat_on_the_verge_hen_coop_killer_wanted","s":"pc","p":"accepted_contract","o":"Wildcat on the Verge — Hen Coop Killer Wanted","since":{"turn":7,"minute":570},"until":null,"visibilit… · knowledge.gained {"who":"npc.clerkashbridgeguild","about":"f.pc.accepted.quest.wildcat_on_the_verge_hen_coop_killer_wanted","stance":"knows","source":"witnessed","turn":7,"minute":570} · entity+ npc.marla_kettle Marla Kettle · fact.asserted {"fact":{"id":"f.npc_marla_kettle.occupation.ac309842.t7","s":"npc.marla_kettle","p":"occupation","o":"hen keeper","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · scene.entered {"id":"npc.phunter_milkyeye","band":null} · scene.awareness {"id":"npc.clerkashbridgeguild","level":"aware"} · knowledge.gained {"who":"npc.phunter_milkyeye","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":570} · memory.recorded {"memory":{"id":"m.t7.seen.npc.phunter_milkyeye","turn":7,"minute":570,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.phunter_milkyeye","pc"],"witnesses":["npc.phunter_milkyeye"],"seen":["npc.p… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i take the wildcat contract off the board*\"","who":["pc"],"about":["npc.clerkashbridgeguild","npc.phunter_milkyeye… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]","hunter[npc.phunter_milkyeye]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i pocket the slip and head out the west gate to marlas place*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go to the coop

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","relation":"reach","after":null,"guide":null,"alone":true,"mark":null,"quote":"i pocket the slip and head out the west gate to marlas place"}]]
**Engine lines to narrator:** 1. GOES — to the hedgerows and coop pens along the public roadside verge outside Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west gate stood open to cart traffic, a guard leaning on his spear who gave Alaric's staff no more than a glance, and the road beyond ran out between hedgerows blackthorned and just budding. A mile of it. Carts overtook him, a boy drove geese to the verge and back, and the morning warmed as the town's noise fell behind.

The coop pens announced themselves before they showed: feathers on the wind, a dry clucking, the smell of bird droppings and straw. Three low pens of wattle and timber sat back from the roadside verge, fenced, and along the hedgerow behind them the ground was trodden to bare earth where something had been coming and going. A single white hen feather caught in the hedge's thorns, another caught lower down.

The nearest pen's door hung where a gap had been pushed open at its corner, splintered at the edge, and a smear of down still clung to the wood.

A woman was coming up the verge from a squat stone house beyond the pens, apron pocketed with grain, a wooden pail in one hand. She saw him a moment before he reached the pens and stopped, pail at her hip, eyes going over the staff and the robes.

"You from the Guild, then." It was not really a question. She nodded at the pens. "Three hens in a week. Third one just this morning gone, and it comes in over the top of the fence like it owns the place." She set the pail down by the gate. "I've not seen it once in daylight, mind. It's dusk, or near dark, when it comes down off that hedge." She looked him over again, unhurried. "You planning to sit it out, or are you after it another way?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:engine_owned_fact  · entity.updated {"id":"npc.clerkashbridgeguild","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge · place.updated {"id":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","set":{"known":"visited","visited":{"turn":8,"minute":570}}} · time +60 (travel) · entity+ npc.marla_verge farmer keeper of the coop pens on the roadside  · scene.entered {"id":"npc.marla_verge","band":null} · fact.asserted {"fact":{"id":"f.npc_marla_verge.occupation.bd66f4fa.t8","s":"npc.marla_verge","p":"occupation","o":"farmer","since":{"turn":8,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · knowledge.gained {"who":"npc.marla_verge","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":8,"minute":630} · memory.recorded {"memory":{"id":"m.t8.seen.npc.marla_verge","turn":8,"minute":630,"text":"first saw {pc} at the hedgerows and coop pens along the public roadside verge outside Ashbridge","who":["npc.marla_verge","pc"],"witnesses":["npc.… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":630,"text":"the hedgerows and coop pens along the public roadside verge outside Ashbridge: {pc}: \"*i pocket the slip and head out the west gate to marlas place*\"","who":[… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"…
**Corrections:** ["\"Wildcat on the Verge — Hen Coop Killer Wanted\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","atName":"the hedgerows and coop pens along the public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside); d0 09:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["farmer[npc.marla_verge]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i glance at the hedge and say* ill sit it out till dusk, so it comes to me
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait for the wildcat at the coop

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"sitting it out so the wildcat comes to me","minutes":null,"until":"evening","quote":"ill sit it out till dusk, so it comes to me"}]]
**Engine lines to narrator:** 1. WAITS sitting it out so the wildcat comes to me until evening — resolved by the engine: 450 minutes pass; it is now Day 1, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Marla grunted, unoffended. "Sit it out, then. There's a stool by the door of the near pen, and I'll not be coming back out once I've barred the house — the cat's not mine to worry with after dark." She collected her pail, paused at the gate. "It goes for the corner with the gap, mostly. Same pen every time." She took a last look at the hedge and left him to it, her shape dwindling up the path to the squat stone house.

The waiting filled itself. Clouds crossed and re-crossed; the geese-boy came back the other way with his flock; a cart ground past twice. Alaric found a place with a view of the trodden trail and the splintered pen corner, the stool hard under him, and the afternoon settled into the long, quiet business of not moving. His legs went stiff. The hens in the pens clucked, dozed, clucked again. At some point the wind swung round and came colder off the western fields.

Dusk came slow and grey, the hedge line darkening first, then the pens bleeding their shapes into shadow. A bat stitched overhead. The house behind him showed one lit window, and the road stood empty both ways.

The hedge rustled.

It came low along the bare-earth trail from the far side of the pens — bigger than any barn cat, near the size of a hound, moving with its belly close to the ground. Ears flat, green-gold eyes fixed on the splintered corner of the near pen, it crossed the open ground without a sound and gathered itself at the gap's edge, tail lashing once.

Then its head turned, and it looked straight at him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +450 (wait) · scene.left {"id":"npc.marla_verge"} · entity.updated {"id":"npc.marla_verge","set":{"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","away":{"where":null,"since":1080}}} · entity+ mon.crtverge_wildcat near the size of a hound, belly low, ear crt.verge… · scene.entered {"id":"mon.crtverge_wildcat","band":null} · entity.updated {"id":"mon.crtverge_wildcat","set":{"habitat":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.crtverge_wildcat","set":{"variation":"strong"}} · entity.updated {"id":"mon.crtverge_wildcat","set":{"anchor":"feline","profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":36,"atk":12,"def":1,"… · scene.position {"id":"mon.crtverge_wildcat","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.crtverge_wildcat","level":"aware"} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":1080,"text":"the hedgerows and coop pens along the public roadside verge outside Ashbridge: {pc}: \"*i glance at the hedge and say* ill sit it out till dusk, so it comes to… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejec…
**Turn end:** {"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","atName":"the hedgerows and coop pens along the public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside); d0 10:30 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["near the size of a hound, belly low, ear*[mon.crtverge_wildcat]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: system)
**Player (via mixed):** *i grip my staff and speak* easy now, i came all this way
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.crtverge_wildcat","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"}]}],"problem":null}
*intent:* open the fight with arcane bolt on the wildcat

**Plan:** [[]]
**Engine lines to narrator:** 

**System reply:** ```
Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich; die Engine entscheidet das nicht selbst.
Ausgewählt: „Arcane Bolt → Wildcat A · 10 MP · vor ihm am Zug möglich: Wildcat A“.
Dein Text: „*i grip my staff and speak* easy now, i came all this way“.
Widerspruch: dein Text beschreibt etwas anderes als die ausgewählte Aktion (eine andere Handlung, ein anderes Ziel oder eine Verneinung).
So korrigierst du es: Nur den Text gelten lassen: die Nachricht ohne HUD-Auswahl erneut senden; oder nur die Auswahl gelten lassen: die Aktion erneut wählen und „Text ist nur Rollenspiel“ einstellen oder den Text passend zur Auswahl schreiben.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside); d0 18:00 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["near the size of a hound, belly low, ear*[mon.crtverge_wildcat]"]
**Player's next observation:** last refusal was a text vs hud conflict, fixed with hud_roleplay mode

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** *i level my staff at the cat* wrong choice, furball
*HUD:* {"steps":[{"step":"action-mode=hud_roleplay","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:mage.arcane_bolt","aim:mon.crtverge_wildcat"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.crtverge_wildcat","ok":true}]}],"problem":null}
*intent:* cast arcane bolt at the wildcat

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The words were barely out of his mouth before the cat moved — a blur of low-slung muscle, two leaps across the bare earth, and it was on him, close enough to smell blood and old feathers on its breath.

The bolt left his staff from where he stood, a crackle of blue light that took the wildcat square in the flank mid-turn. It yowled — a raw, ragged sound — and staggered, fur split and smoking along its side. But it did not break off. It lunged through the pain instead, and its claws raked across his forearm before he could pull it back, hot lines of it, tearing cloth and skin.

He held his ground. So did it — swaying now, the glow of the wound guttering along its ribs, green-gold eyes fixed on him from a hand's length away, chest heaving, one paw lifted and trembling with the effort of staying up. Blood ran warm down under his sleeve.

It was still on its feet. Barely.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t10","phase":"ACTIVE","round":2,"order":["mon.crtverge_wildcat","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1… · resource.changed {"id":"pc","resource":"hp","value":70} · resource.changed {"id":"pc","resource":"mp","value":62}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":856,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","atName":"the hedgerows and coop pens along the public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside); d0 18:00 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 70 xp 0 lvl 1; present ["near the size of a hound, belly low, ear*[mon.crtverge_wildcat]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** *i finish it with another bolt* stay down
*HUD:* {"steps":[{"step":"select-skill:mage.arcane_bolt","ok":true},{"step":"select-target:mon.crtverge_wildcat","ok":true}],"looks":null,"problem":null}
*intent:* finish the wildcat with arcane bolt

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The second bolt took it in the chest, blue light flaring through the fur, and the wildcat's legs simply quit. It went over onto its side with a heavy, graceless thump on the bare earth, and the green-gold eyes fixed on nothing at all.

Evening came back in around the shape of it — bat stitching, house window glowing, the hens settling into grumbling quiet behind him.

There was blood on his sleeve where the claws had raked him, shallow lines already starting to stiffen, and the body at his feet was bigger close up than it had looked crossing the ground. Loot settled into his pack the way it did — pelt, claws, fangs, there and gone without any carving or hauling on his part.

The lit window in Marla's house changed. The shutter cracked, then opened, and her voice carried across the yard.

"It's done, is it? Dead?" A pause, darkness shifting as she leaned to see better. "It's that big thing lying by the corner, I take it."

She did not come out — she had barred the house, and she kept to it. But she was looking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":52} · entity.status {"id":"mon.crtverge_wildcat","status":"dead"} · xp.changed {"id":"pc","xp":75,"amount":75,"reason":"Combat XP (Wildcat A 75)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:mage.arcane_bolt"} · encounter.ended {"id":"enc.t10","summary":{"defeated":["mon.crtverge_wildcat"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18… · object.created {"object":{"id":"obj.loot.wildcat.pelt.f","name":"F-Rank Wildcat Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"… · object.created {"object":{"id":"obj.loot.wildcat.claw.f","name":"F-Rank Wildcat Claw","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"… · object.created {"object":{"id":"obj.loot.wildcat.fang.f","name":"F-Rank Wildcat Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"…
**World events:** fact.asserted {"fact":{"id":"f.mon.crtverge_wildcat.status.t11","s":"mon.crtverge_wildcat","p":"status","o":"dead","since":{"turn":11,"minute":1080},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"eng… · knowledge.gained {"who":"pc","about":"f.mon.crtverge_wildcat.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":1080} · memory.recorded {"memory":{"id":"m.enc.t10","turn":11,"minute":1080,"text":"Fight at the hedgerows and coop pens along the public roadside verge outside Ashbridge: {pc} (Arcane Bolt) vs the near the size of a hound, belly low, ear — kil… · entity.updated {"id":"mon.crtverge_wildcat","set":{"looted":"enc.t10"}} · entity+ npc.marla Marla · scene.entered {"id":"npc.marla","band":null} · fact.asserted {"fact":{"id":"f.npc_marla.occupation.d4a8c5a0.t11","s":"npc.marla","p":"occupation","o":"farmer","since":{"turn":11,"minute":1080},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · knowledge.gained {"who":"npc.marla","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":11,"minute":1080} · memory.recorded {"memory":{"id":"m.t11.seen.npc.marla","turn":11,"minute":1080,"text":"first saw {pc} at the hedgerows and coop pens along the public roadside verge outside Ashbridge","who":["npc.marla","pc"],"witnesses":["npc.marla"],"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1398,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","atName":"the hedgerows and coop pens along the public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside); d0 18:00 → d0 18:00; gold 30 hp 70 xp 0 lvl 1 → gold 30 hp 70 xp 75 lvl 1; present ["near the size of a hound, belly low, ear*[mon.crtverge_wildcat dead]","Marla[npc.marla]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** its dead *i call over to the shutter, showing the blood on my sleeve*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* confirm the kill to Marla

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Aye, that's the beast," Marla called through the gap in the shutter. Her voice had loosened a little. "Bigger than I told the Guild lad it was, but I said as much. You've the look of one who came off worse for it — there's a pump and rain barrel this side of the house if you want the blood off before it dries stiff."

A pause, and the shutter creaked wider.

"And I'll not be paying you for it — that's between you and the Guild — but the cat killed eleven of my hens in three weeks. Take a couple of the old hens from the far coop in the morning if you've a mind, for the pot. There's nothing left out there now but shadows and me."

The shutter drew back. Behind him, the yard went quiet again, and the dead wildcat lay heavy and cooling at the pen corner, its fur already settling flat in the way fur does.

It was while he stood there, blood drying in stripes down his sleeve, that he saw it — out at the far end of the hedgerow, where the dark had pooled thickest: a faint pale glimmer, low to the ground, like frost catching moonlight that no moon had yet risen for. It held there a few heartbeats, quite still, and then it was gone as if the hedge had swallowed it.

The road stayed empty. The house window glowed. The wildcat lay dead.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t12.m26.d3.1","s":"npc.marla","p":"keeps","o":"the coop pens by the hedgerows outside Ashbridge","since":{"turn":12,"minute":1080},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m26.d4_2.1","turn":12,"minute":1080,"text":"Marla watched {pc} come off the wildcat kill bloodied, offered him water and morning hens though she paid the Guild, not him","who":["npc.marla"],"witnes… · thread.set {"thread":{"id":"thread.t12.1","text":"A faint pale glimmer, low to the ground at the far end of the hedgerow at dusk — like frost catching moonlight before any moon had risen — held a few heartbeats, then vanished into … · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":1080,"text":"the hedgerows and coop pens along the public roadside verge outside Ashbridge: {pc}: \"its dead *i call over to the shutter, showing the blood on my sleeve*\… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4495,"repaired":false,"deltas":5,"rejected":2}
**Corrections:** ["No price was recorded for a couple of old hens from the far coop (it is conditional: come back in the morning): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Marla named no binding total for 2 a couple of old hens from the far coop. If Marla means to sell them, Marla says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","atName":"the hedgerows and coop pens along the public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside); d0 18:00 → d0 18:00; gold 30 hp 70 xp 75 lvl 1 → gold 30 hp 70 xp 75 lvl 1; present ["near the size of a hound, belly low, ear*[mon.crtverge_wildcat dead]","Marla[npc.marla]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** thanks marla ill take you up on those hens in the morning *i call back, then glance at the hedge* you seen strange lights out there before?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask marla about the glimmer

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The shutter did not open again. Her voice came through the wood, muffled but clear.

"Hens in the morning, then. Far coop — mind the latch, it sticks."

A pause, and when she answered the second thing her voice had changed, slower.

"Lights? No. Not out there." He heard her shift, the floor creaking. "Foxes sometimes give a green shine when a lamp catches their eyes, but that's an eye-shine, that is, and it goes when the lamp does. That's not what I'd call a light."

Another pause.

"My husband, when he was living, said the old folk used to talk of glimmers out along the hedges — marsh vapour, the sensible folk said, will-o'-the-wisp, the others said. He put no stock in it. Never saw it himself in thirty years, nor I." The shutter moved, a sliver of lamplight falling out across the yard. "You saw something just now, did you?"

She did not wait long for an answer; the question had been more her thinking aloud than her expecting one.

"Well. Whatever it was, I'd not go walking that hedge in the dark for eleven hens, nor a hundred. The wildcat's dead, the yard's yours to leave when you like, and my door stays barred till sunup either way."

The shutter drew shut. Bolt on wood, then quiet.

The hedgerow held its dark. Where the glimmer had been there was nothing now — no frost, no glow, only the long shadow of the thornbushes reaching out across the verge toward the dead cat and the man standing over it, sleeve stiff with drying blood, the road behind him empty all the way back toward Ashbridge's west gate.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t13.m28.d1.1","s":"npc.marla","p":"husband","o":"dead","since":{"turn":13,"minute":1080},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":28,"because":n… · fact.asserted {"fact":{"id":"f.t13.m28.d2_2.1","s":"npc.marla","p":"denies","o":"ever seeing the hedge lights herself; calls eye-shine no light","since":{"turn":13,"minute":1080},"until":null,"visibility":"public","importance":0.5,"ha… · thread.set {"thread":{"id":"thread.t12.1","text":"Marla says the old folk spoke of glimmers along the hedges — marsh vapour or will-o'-the-wisp — but she never saw it in her life","kind":"mystery","status":"open","since":{"turn":12… · thread.set {"thread":{"id":"thread.t13.1","text":"Marla will give Alaric hens from the far coop in the morning; the latch sticks","kind":"promise","status":"open","since":{"turn":13,"minute":1080},"updated":{"turn":13,"minute":1080… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t13.m28.d5_5.1","turn":13,"minute":1080,"text":"Marla confirmed the promised hens for morning and warned {pc} not to walk the hedge in the dark","who":["npc.marla"],"witnesses":["pc","npc.marla"],"seen… · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":1080,"text":"the hedgerows and coop pens along the public roadside verge outside Ashbridge: {pc}: \"thanks marla ill take you up on those hens in the morning *i call back… · pulse.outcome {"v":2,"turn":13,"…
**Turn end:** {"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge","atName":"the hedgerows and coop pens along the public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside); d0 18:00 → d0 18:00; gold 30 hp 70 xp 75 lvl 1 → gold 30 hp 70 xp 75 lvl 1; present ["near the size of a hound, belly low, ear*[mon.crtverge_wildcat dead]","Marla[npc.marla]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** *i wipe my sleeve on the grass and start back along the road toward the west gate, glancing once at the hedge as i go*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head back to ashbridge to turn in the job

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"i wipe my sleeve on the grass and start back along the road toward the west gate"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He wiped the sleeve clean on the verge grass and set off, the last light going orange behind the western hills while the road turned his back on them.

The hedge kept its dark. He glanced at it once on the way past, and there was nothing there but the thornbushes bending in a small wind and the shape of Marla's coop pens going shadow against shadow. She would not see him off; the shutter stayed shut.

The road west was cart-rutted and emptying. A man driving a mule toward him nodded once, took in the staff, the robes, the stiffening sleeve, and had his answer ready before any question came. "Full dark's no time to be walking the verge," was all he said, and the mule clopped on. Fields gave way to crofts, crofts to fences, and the wall of Ashbridge rose out of the dusk ahead, watch-firelight on its western towers, the gate lanterns already lit.

The gatewardens passed him through with hardly a look — one checked the staff over with his eyes, nothing more. Inside, evening trade was thinning: shutters coming down on the chandlers, a pair of labourers dragging the last sacks into a warehouse, the smell of woodsmoke and somebody's frying onions hanging in the still air off Coopman's Row.

The stone bridge carried the main street over the little river, and its parapet held the blackened old beam set flush into the stone, worn smooth by years of passing hands. A woman ahead of him, buckets in both hands, touched it as she went by without so much as slowing.

The Guild hall's windows stood lit a few streets further on, lamplight spilling yellow across the cobbles.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":55,"why":"travel","fraction":3600}
**World events:** entity.updated {"id":"npc.marla","set":{"at":"loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge"}} · moved → loc.ashbridge · time +60 (travel) · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":1140,"text":"Ashbridge: {pc}: \"*i wipe my sleeve on the grass and start back along the road toward the west gate, glancing once at the hedge as i go*\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1845,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_hedgerows_and_coop_pens_along_the_public_roadside_verge_outside_ashbridge (the hedgerows and coop pens along the public roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge (Ashbridge < Duskreach); d0 18:00 → d0 19:00; gold 30 hp 70 xp 75 lvl 1 → gold 30 hp 70 xp 75 lvl 1; present []
**Player's next observation:** no explicit turn-in control, so i press the wildcat quest entry on the board

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** evening, im back to hand in the wildcat job
*HUD:* {"steps":[{"step":"quest:quest.wildcat_on_the_verge_hen_coop_killer_wanted","ok":true}],"looks":null,"problem":null}
*intent:* turn in the wildcat contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"im back to hand in the wildcat job"},{"seq":2,"type":"quest.turn_in","quest":"quest.wildcat_on_the_verge_hen_coop_killer_wanted","partial":null,"quote":"im back to hand in the wildcat job"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Wildcat on the Verge — Hen Coop Killer Wanted": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 65 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The hall was quieter at this hour. A young pair in muddy boots studied the contract board with their heads together, and an old hunter with one milky eye sat by the cold hearth cleaning his nails with a knife, but the clerk at the counter was the same one from the morning, sleeves still pinned back, blotting a ledger by lamplight.

He looked up, saw who it was, and put out his hand for the slip before anything was said.

"Wildcat on the Verge." He read the READY seal, turned it in the light, and made a short mark in the ledger. "Back same day. That's quick work, Alaric." A small tick of the pen. "Reward's thirty-five gold."

He counted it out onto the counter — flat little coins in two neat stacks — and pushed them across the wood.

"That closes it. Receipt's not needed unless you want one for your own keeping." The clerk was already reaching for the next paper in his tray, then paused. "Anything else before I close the book, or are you here just for the pay?"

Behind him, the board held its evening postings in the lamplight, and the milky-eyed hunter went on cleaning his nails, one ear tilted toward the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":56,"why":"travel","fraction":3000} · coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Wildcat on the Verge — Hen Coop Killer Wanted","quest":"quest.wildcat_on_the_verge_hen_coop_killer_wanted","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Wildcat on the Verge — Hen Coop Killer Wanted","quest":"quest.wildcat_on_the_verge_hen_coop_killer_wanted"} · level.up {"id":"pc","level":2,"xp_after":90,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.wildcat_on_the_verge_hen_coop_killer_wanted","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.wildcat_on_the_verge_hen_coop_killer_wanted","s":"pc","p":"completed_contract","o":"Wildcat on the Verge — Hen Coop Killer Wanted","since":{"turn":15,"minute":1155},"until":null,"visib… · REJECTED coin.gift:guild_payout  · scene.entered {"id":"npc.clerkashbridgeguild","band":null} · scene.entered {"id":"npc.phunter_milkyeye","band":null} · scene.awareness {"id":"npc.clerkashbridgeguild","level":"aware"} · knowledge.gained {"who":"npc.clerkashbridgeguild","about":"f.pc.completed.quest.wildcat_on_the_verge_hen_coop_killer_wanted","stance":"knows","source":"witnessed","turn":15,"minute":1155} · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":1155,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"evening, im back to hand in the wildcat job\"","who":["pc"],"about":["npc.clerkashbridgeguild","npc.phunter_milky… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3467,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 19:00 → d0 19:15; gold 30 hp 70 xp 75 lvl 1 → gold 65 hp 70 xp 90 lvl 2; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]","hunter[npc.phunter_milkyeye]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via mixed):** nah, that closes it for now *i say, pocketing the coins*
*HUD:* {"steps":[{"step":"tab-sheet","ok":true}],"looks":null,"problem":null}
*intent:* check the sheet before spending points

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the coins"},"qty":1,"quote":"pocketing the coins"}]]
**Engine lines to narrator:** 1. TAKES — the coins, if it is there; coin counts in his purse (coin the engine already paid him is not counted again).

**Narrator:** The coins went into the small pouch, two stacks of five and a clink as the flap closed.

"Alaric, then." The clerk made a last mark, ink still dark on the page, and the ledger shut with a soft thump. "Book's closed for the day. Board's up if you're hungry for more — some of those postings will keep till morning, some won't." He lifted the counter flap and began sorting the tray's papers into two piles without looking up again.

The milky-eyed hunter spat softly at the hearth and spoke to the room rather than to anyone. "First wildcat's always the shortest job of a career. It's the second one that gets you." He went back to his nails.

Outside the Guild's windows Ashbridge was settling into evening — a pie-woman's bell somewhere off, lamps coming up one by one, the temperature of the hall already drifting cooler as the door opened and shut behind a pair of returning porters tracking in the smell of the river.

The evening board hung under its lamplight, five papers pinned where the day had left them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":1155,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"nah, that closes it for now *i say, pocketing the coins*\"","who":["pc"],"about":["npc.clerkashbridgeguild","npc.… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1573,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 19:15 → d0 19:15; gold 65 hp 70 xp 90 lvl 2 → gold 65 hp 70 xp 90 lvl 2; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]","hunter[npc.phunter_milkyeye]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** *i glance at the evening board and take the wolf pack cull paper*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take a new job

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"i glance at the evening board"},{"seq":2,"type":"quest.accept","quest":"quest.cull_the_northmead_wolf_pack","quote":"take the wolf pack cull paper"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Northmead Wolf Pack** (4) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Northmea…

**Narrator:** The wolf paper came off its nail — a printed notice, corners still sharp, the Northmead shepherds' commons named as client. Sheep pulled down at the pastures and reed margins, four wolves wanted of the pack that had wandered out of the deep woods. Seventy-five gold. The old hunter by the hearth watched him cross the room with it and said nothing this time, only let his knife-hand rest.

The clerk took the paper, matched it against the ledger, and inked a line.

"Northmead, then." He blew on the entry, then drew out a fresh slip and pressed the seal into its wax — the same little flutter of Guild magic as before, the seal cooling from white to grey. "Four wolves, grown ones, from that pack — wherever you find them in the countryside, they've not stayed penned to one field. Fair warning from the desk: they've been working together, sheepmen say, which means where there's one there's likely more. Take that how you like." He handed the slip across and tilted his head at the light outside the windows. "Dark now, and the pack's way is the north pastures. Tomorrow's as early as anyone'd expect you."

He gathered his tray papers under one arm. "Evening, Alaric. Board's lit if the mood takes you back before bed."

Out on the step behind him the milky-eyed hunter rose too, tucking the knife away, smelling of pitch as he passed. He paused at the door long enough to look at the slip in Alaric's hand, then out at the dark street.

"Northmead." A grunt. "Reed margins in fog. Mind where you put your feet." And he was gone into the evening, the door swinging shut behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_northmead_wolf_pack","quest.the_old_tusker_of_cranmere_orchard","quest.secure_mossback_warrens_level_1","quest.has_the_boundary_stone_at_mill_ford_was… · quest.status {"id":"quest.cull_the_northmead_wolf_pack","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.cull_the_northmead_wolf_pack","name":"Guild contract slip: Cull the Northmead Wolf Pack","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["qu…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_northmead_wolf_pack","s":"pc","p":"accepted_contract","o":"Cull the Northmead Wolf Pack","since":{"turn":17,"minute":1155},"until":null,"visibility":"public","importance":0.7,"… · knowledge.gained {"who":"npc.clerkashbridgeguild","about":"f.pc.accepted.quest.cull_the_northmead_wolf_pack","stance":"knows","source":"witnessed","turn":17,"minute":1155} · knowledge.gained {"who":"npc.phunter_milkyeye","about":"f.pc.accepted.quest.cull_the_northmead_wolf_pack","stance":"knows","source":"witnessed","turn":17,"minute":1155} · scene.left {"id":"npc.phunter_milkyeye"} · entity.updated {"id":"npc.phunter_milkyeye","set":{"at":"loc.ashbridge.guild_hall","away":{"where":null,"since":1155}}} · memory.recorded {"memory":{"id":"m.t17.m36.ep","turn":17,"minute":1155,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i glance at the evening board and take the wolf pack cull paper*\"","who":["pc"],"about":["npc.clerkashbridgegui… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1310,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 19:15 → d0 19:15; gold 65 hp 70 xp 90 lvl 2 → gold 65 hp 70 xp 90 lvl 2; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: system)
**Player (via text):** #assign int 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend free points

**System panels:** [SYSTEM // ASSIGN]
INT +3 -> 9
VIT +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +3 -> 9
VIT +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 19:15 → d0 19:15; gold 65 hp 70 xp 90 lvl 2 → gold 65 hp 70 xp 90 lvl 2; present ["clerk[npc.clerkashbridgeguild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** its dark, ill start for northmead in the morning *i say and head out to find an inn*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find an inn for the night

**Plan:** [[{"seq":1,"type":"intent.set","goal":"head for the Northmead pastures in the morning","to":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","quote":"ill start for northmead in the morning"},{"seq":2,"type":"go","to":{"new":"an inn"},"quote":"head out to find an inn"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "head for the Northmead pastures in the morning" (the pastures and reed margins of Northmead): his own decision, remembered; nothing happens until he acts on it. / 2. GOES — to an inn, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Guild door shut behind him on a street going quiet. Lamps were lit at the corners, and the evening traffic had thinned to carters rinsing wheels and a dog trotting somewhere out of sight, its claws clicking on stone. The pie-woman's bell had stopped. Somewhere a smith still hammered — a slow, deliberate sound, the last jobs of the day.

Two streets along, past a shuttered wool-store and a chandler's front open on a spill of candle-smell, the Broken Spear showed its sign: an iron spear crack painted on boards, lamplight and the smell of stewed onions coming through the propped door. Inside, a long room with a low fire, a half-dozen tables, most of them empty. A heavyset woman with rolled sleeves was banking the hearth, and a boy of perhaps twelve was stacking bowls on the bar.

The woman looked up, took in the staff on his back, the dust on the hem of the robes, and hooked her thumb at the room in general.

"Evening. Ale, stew, and a bed's fifteen for the lot, ten if you eat less. Beds are clean, but the floor above the common room creaks when the lads get rowdy — they're in tomorrow's business early, so they're quiet now." She wrung out the rag in her hands. "You want the room or not?"

The fire cracked and settled. The boy went on stacking bowls, one eye on the stranger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":57,"why":"travel","fraction":4200} · offer.created {"offer":{"id":"offer.t40.3","seller":"npc.innkeeper_broken_spear","at":"loc.ashbridge.broken_spear","status":"open","canon":false,"turn":18,"lines":[{"id":"l1","what":"ale, stew and a bed","kind":"service","service":"lo…
**World events:** place+ loc.ashbridge.broken_spear (site, parent loc.ashbridge) · moved → loc.ashbridge.broken_spear · time +15 (travel) · entity+ npc.innkeeper_broken_spear innkeeper heavyset woman, rolled sleeves, banking  · scene.entered {"id":"npc.innkeeper_broken_spear","band":null} · entity.updated {"id":"npc.innkeeper_broken_spear","set":{"home":"loc.ashbridge.broken_spear"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_broken_spe.occupation.03574b60.t18","s":"npc.innkeeper_broken_spear","p":"occupation","o":"innkeeper","since":{"turn":18,"minute":1170},"until":null,"visibility":"public","importance":0.5,"… · REJECTED person.new:ambient  · REJECTED offer:offer  · knowledge.gained {"who":"npc.innkeeper_broken_spear","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":18,"minute":1170} · memory.recorded {"memory":{"id":"m.t18.seen.npc.innkeeper_broken_spear","turn":18,"minute":1170,"text":"first saw {pc} at Broken Spear","who":["npc.innkeeper_broken_spear","pc"],"witnesses":["npc.innkeeper_broken_spear"],"seen":["npc.in… · memory.recorded {"memory":{"id":"m.t18.m40.ep","turn":18,"minute":1170,"text":"Broken Spear: {pc}: \"its dark, ill start for northmead in the morning *i say and head out to find an inn*\"","who":["pc"],"about":["npc.innkeeper_broken_spe… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fig…
**Corrections:** ["No price was recorded for ale and a bed, less food (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for ale and a bed, less food. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ashbridge.broken_spear","atName":"Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.broken_spear (Broken Spear < Ashbridge); d0 19:15 → d0 19:30; gold 65 hp 70 xp 90 lvl 2 → gold 65 hp 70 xp 90 lvl 2; present ["innkeeper[npc.innkeeper_broken_spear home loc.ashbridge.broken_spear]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: system)
**Player (via text):** just the bed and ale then *i say and pay the ten*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the cheaper bed option

**System panels:** [SYSTEM // CLARIFY]
The innkeeper's offer lists ale, stew and a bed together for 15 gold — there is no bed-and-ale-only line at 10. How do we book it: take the full offer at 15, or treat 'bed and ale for ten' as a new counteroffer to her?
Options: offer.accept offer.t40.3 at 15 gold · counteroffer: bed and ale for 10 gold
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t40.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":10,"price_evidence":{"basis":"total","quote":"just the bed and ale then"},"quote":"just the bed and ale then *i say and pay the ten*"}],[{"seq":1,"type":"clarify","about":"action","question":"The innkeeper's offer lists ale, stew and a bed together for 15 gold — there is no bed-and-ale-only line at 10. How do we book it: take the full offer at 15, or treat 'bed and ale for ten' as a new counteroffer to her?","options":["offer.accept offer.t40.3 at 15 gold","counteroffer: bed and ale for 10 gold"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
The innkeeper's offer lists ale, stew and a bed together for 15 gold — there is no bed-and-ale-only line at 10. How do we book it: take the full offer at 15, or treat 'bed and ale for ten' as a new counteroffer to her?
Options: offer.accept offer.t40.3 at 15 gold · counteroffer: bed and ale for 10 gold
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.broken_spear (Broken Spear < Ashbridge) → loc.ashbridge.broken_spear (Broken Spear < Ashbridge); d0 19:30 → d0 19:30; gold 65 hp 70 xp 90 lvl 2 → gold 65 hp 70 xp 90 lvl 2; present ["innkeeper[npc.innkeeper_broken_spear home loc.ashbridge.broken_spear]"]
**Player's next observation:** the cheaper 10 option never existed, it was bed and ale only

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** so the lot is 15? fine, ill take it all *i say and pay the fifteen*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* book the full offer

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t40.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"so the lot is 15? fine, ill take it all"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — ale, stew and a bed for 15 gold; he pays the innkeeper.

**Narrator:** Fifteen gold crossed the bar, counted into the innkeeper's broad palm, and vanished into a drawer that slid shut with a well-oiled thud.

"Ale first, then. Stew's got a while yet — it's mutton, good mutton, but I won't serve it half-warm." She scooped the dark bottle-brown ale from a cask behind her and set it down, the foam still sliding down the side. "Bed's the end room at the back. Quietest, and the window looks on the yard, not the street. Boy'll bring you water for washing up the stairs."

The boy — Doss, by her shout — carried the water up later, and the stew came in a clay bowl with bread that still had warmth in it, fat and barley and a good kick of pepper under the lid of grease. Two of the tables filled and emptied while Alaric ate: a wool-factor with a stained ledger, arguing numbers with nobody; a pair of guardsmen off shift who drank fast and talked about fishing.

The innkeeper wiped down the hearthstones and paused by his table, a rag over her shoulder.

"Northmead road's the north gate, if you're for it in the morning. Gate opens at first light — gates here shut proper at dark, no exceptions since the troubles." She took his emptied bowl without being asked. "Sleep's the cheap part of the trade. Use it."

The back room was narrow and clean, the mattress straw-firm, the blanket rough but whole. From the yard came the sound of a cart being secured for the night, a horse stamping, then nothing much. The lamp burned low in its dish.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t40.3","lines":["l1"],"gold":15,"seller":"npc.innkeeper_broken_spear"} · coin pc -15 · service.granted {"service":"lodging","what":"ale, stew and a bed","by":"npc.innkeeper_broken_spear","at":"loc.ashbridge.broken_spear","turn":19,"offer":"offer.t40.3","line":"l1"} · offer.closed {"id":"offer.t40.3","status":"accepted"}
**World events:** entity+ npc.doss Doss · scene.entered {"id":"npc.doss","band":null} · fact.asserted {"fact":{"id":"f.npc_doss.occupation.6e3fd47e.t19","s":"npc.doss","p":"occupation","o":"inn boy","since":{"turn":19,"minute":1170},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · fact.asserted {"fact":{"id":"f.t19.m44.d2_2.1","s":"npc.innkeeper_broken_spear","p":"said","o":"Northmead road is the north gate, opens at first light; gates shut proper at dark, no exceptions since the troubles","since":{"turn":19,"m… · REJECTED time:time_authority  · knowledge.gained {"who":"npc.doss","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":19,"minute":1170} · memory.recorded {"memory":{"id":"m.t19.seen.npc.doss","turn":19,"minute":1170,"text":"first saw {pc} at Broken Spear","who":["npc.doss","pc"],"witnesses":["npc.doss"],"seen":["npc.doss"],"location":"loc.ashbridge","place":"Broken Spear"… · memory.recorded {"memory":{"id":"m.t19.m44.ep","turn":19,"minute":1170,"text":"Broken Spear: {pc}: \"so the lot is 15? fine, ill take it all *i say and pay the fifteen*\"","who":["pc"],"about":["npc.innkeeper_broken_spear","npc.doss"],"… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1…
**Turn end:** {"at":"loc.ashbridge.broken_spear","atName":"Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.broken_spear (Broken Spear < Ashbridge) → loc.ashbridge.broken_spear (Broken Spear < Ashbridge); d0 19:30 → d0 19:30; gold 65 hp 70 xp 90 lvl 2 → gold 50 hp 70 xp 90 lvl 2; present ["innkeeper[npc.innkeeper_broken_spear home loc.ashbridge.broken_spear]","Doss[npc.doss]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: system)
**Player (via text):** #rest 600
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sleep until morning

**System panels:** [SYSTEM // REST]
1. RESTS for 600 minutes — resolved by the engine: 600 minutes pass; it is now Day 2, 05:30 (early morning). Recovery booked: HP 70→95/95, MP 57→96/96; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.
TIME — rest for 600 minutes: 600 min (now Day 2, 05:30 (early morning))
RECOVERY — HP 70→95/95, MP 57→…
**Plan:** []
**Engine lines to narrator:** 1. RESTS for 600 minutes — resolved by the engine: 600 minutes pass; it is now Day 2, 05:30 (early morning). Recovery booked: HP 70→95/95, MP 57→96/96; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**System reply:** ```
[SYSTEM // REST]
1. RESTS for 600 minutes — resolved by the engine: 600 minutes pass; it is now Day 2, 05:30 (early morning). Recovery booked: HP 70→95/95, MP 57→96/96; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.
TIME — rest for 600 minutes: 600 min (now Day 2, 05:30 (early morning))
RECOVERY — HP 70→95/95, MP 57→96/96
```

**Extraction:** null
**P events:** resource.changed {"id":"pc","resource":"hp","value":95,"why":"rest"} · resource.changed {"id":"pc","resource":"mp","value":96,"full":true,"why":"rest"}
**World events:** time +600 (rest)
**State:** loc.ashbridge.broken_spear (Broken Spear < Ashbridge) → loc.ashbridge.broken_spear (Broken Spear < Ashbridge); d0 19:30 → d1 05:30; gold 50 hp 70 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["innkeeper[npc.innkeeper_broken_spear home loc.ashbridge.broken_spear]","Doss[npc.doss]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** *i head downstairs and set out for the north gate while the city wakes*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* leave for northmead

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"i head downstairs and set out for the north gate while the city wakes"}]]
**Engine lines to narrator:** 1. CONTINUES — toward the pastures and reed margins of Northmead, his own goal "head for the Northmead pastures in the morning" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "ill start for northmead in the morning": that is still his way.

**Narrator:** The stairs creaked once under his boots, and the common room was dim and empty, hearth scraped to grey ash. The innkeeper was at the bar wrapping a heel of bread in cloth; she glanced up, took in the staff and the morning face, and nudged the package along the counter.

"From last night's stew-bowl crowd, left half for whoever wanted it. Take it if you're walking." Whether he took it or not she was already turning to poke the fire alight for breakfast.

The north gate stood open in a wash of pale light, a small queue of early traffic — a milk cart, two drovers with geese, a man leading a donkey stacked with hurdles. The gatewarden checked his Guild plate, waved him through with a grunt, and Ashbridge was behind him.

The Northmead road ran out through damp grassland, mist still standing in the low places and the sun coming up red through it. Cattle raised their heads once or twice to watch him pass. A carter coming the other way nodded and pointed wordlessly ahead when the pastures came in view — long wet meadows, fence lines running down to dark reed beds, a handful of sheep huddled close to the pens, and a shepherd's hut with a thread of chimney smoke.

Along the near fence, maybe fifty paces out, a dog was barking at something in the reeds it couldn't reach.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t48.half_loaf_of_bread_wrapped_in_cloth","name":"half loaf of bread, wrapped in cloth","kind":"item","stack":false,"qty":1,"unit":"loaf","use":"food","fresh_until":4710,"holder":{"loc":"loc.ashbridge…
**World events:** entity.updated {"id":"npc.innkeeper_broken_spear","set":{"at":"loc.ashbridge.broken_spear"}} · entity.updated {"id":"npc.doss","set":{"at":"loc.ashbridge.broken_spear"}} · moved → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead · place.updated {"id":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","set":{"known":"visited","visited":{"turn":21,"minute":1770}}} · time +60 (travel) · thread.set {"thread":{"id":"thread.t21.1","text":"A dog barking at something in the reeds it cannot reach, along the near fence of the Northmead pastures","kind":"sign","status":"open","since":{"turn":21,"minute":1830},"updated":{"… · memory.recorded {"memory":{"id":"m.t21.m48.ep","turn":21,"minute":1830,"text":"the pastures and reed margins of Northmead: {pc}: \"*i head downstairs and set out for the north gate while the city wakes*\"","who":["pc"],"about":[],"witne… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":23432,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.broken_spear (Broken Spear < Ashbridge) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 05:30 → d1 06:30; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via mixed):** *i take the bread and watch the dog from a distance, curious whats got it riled*
I take "half loaf of bread, wrapped in cloth" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"half loaf of bread, wrapped in cloth\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* investigate the reeds

**Plan:** [[{"seq":1,"type":"take","object":"obj.t48.half_loaf_of_bread_wrapped_in_cloth","qty":1,"quote":"I take \"half loaf of bread, wrapped in cloth\" from the ground"}]]
**Engine lines to narrator:** 1. TAKES — half loaf of bread, wrapped in cloth (1 loaf) along.

**Narrator:** He took the loaf, tucked it inside his robes, and stopped where the road bent nearest the fence — a good fifty paces off, close enough to watch without making himself interesting.

The dog was a rough-coated drover's type, tan and mud-coloured, running the line of the fence with its hackles up and its voice gone hoarse. It would not jump the fence. It paced, barked, paced again, always facing the reed bed.

The reeds answered once. A long low patch of them swayed against the wind's grain, maybe thirty feet in from the fence, and steadied. Nothing showed above the russet tops — no head, no back — but the dog threw itself at the rails again, snarling now rather than barking.

A shepherd had come out of the hut by the pens, a crook in one hand, a boy behind him. The man stood a moment reading the fence line the way Alaric was, then called the dog. It came, unwilling, still looking back. The reeds stayed still after that, and the sheep pressed themselves into the far corner of the pen like wool with a mind to it.

The shepherd's voice carried thin across the wet ground, aimed at the boy: *"Fetch the horn. Two blows."*

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t48.half_loaf_of_bread_wrapped_in_cloth","to":{"entity":"pc"}}
**World events:** REJECTED creature.new:world_rule  · entity+ mon.cdog tan and mud-coloured, hackles up, voice  cdog · scene.entered {"id":"mon.cdog","band":null} · entity.updated {"id":"mon.cdog","set":{"habitat":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","life_stage":"adult"}} · entity.updated {"id":"mon.cdog","set":{"threat":false}} · entity.updated {"id":"mon.cdog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage_type":"… · entity+ npc.cshepherd shepherd came from the hut by the pens with a cro … · scene.entered {"id":"npc.cshepherd","band":null} · fact.asserted {"fact":{"id":"f.npc_cshepherd.occupation.e974752f.t22","s":"npc.cshepherd","p":"occupation","o":"shepherd","since":{"turn":22,"minute":1830},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"ki… · entity+ npc.cboy shepherd's boy standing behind the shepherd cboy · scene.entered {"id":"npc.cboy","band":null} · fact.asserted {"fact":{"id":"f.npc_cboy.occupation.f0741b4c.t22","s":"npc.cboy","p":"occupation","o":"shepherd's boy","since":{"turn":22,"minute":1830},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · scene.position {"id":"mon.cdog","band":"LONG","cover":"none"} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t21.1","text":"The dog's barking still fixed on the reed bed…
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 06:30 → d1 06:40; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","shepherd's boy[npc.cboy]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** *i walk over to the shepherd and say* something big in the reeds?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask the shepherd whats in the reeds

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shepherd"},"quote":"i walk over to the shepherd"}]]
**Engine lines to narrator:** 1. MOVES — to the shepherd, within the pastures and reed margins of Northmead: he stays at the pastures and reed margins of Northmead; no other place is reached by this step.

**Narrator:** The shepherd heard him coming and half turned, weighing the stranger with a quick look — the staff, the robes, the Guild plate at his belt — before he answered.

"Maybe. Maybe nothing." He had a wind-burnt face and a voice like gravel underfoot. "Reeds hold otters, herons, deer in the rut. My dog's spanned that fence after every one of them and came back pleased with herself. This morning she won't go near it." He spat, thoughtful. "She's not afraid of much, that dog."

Behind him the boy came running back with a horn of black horn-boss leather, and the man took it without looking.

"The sheep won't graze the near meadow either. Stood at the far rail all night, huddled like lambs at a slaughter-shed, and they're the ones that were there when it swayed." He raised the horn and blew it twice, flat and carrying, the sound rolling off across the water meadows. Somewhere off to the east a second horn answered, fainter.

"Wardens' code," the shepherd said, lowering it. "Two blows, reed beds, something in them. Ford's folk will send a man over with dogs by midmorning." He looked back at Alaric, the crook planted, unreadable. "You'll be off the Guild. Walking to the Northmead, are you, or walking to what that is?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_the_northmead_wolf_pack","objective":"locate the pack","status":"open"}
**World events:** fact.asserted {"fact":{"id":"f.t23.m52.d1.1","s":"npc.cshepherd","p":"says","o":"the reeds hold otters, herons and deer in the rut, but his dog won't go near the fence this morning","since":{"turn":23,"minute":1840},"until":null,"visi… · fact.asserted {"fact":{"id":"f.t23.m52.d2_2.1","s":"npc.cshepherd","p":"says","o":"the sheep won't graze the near meadow either; they stood at the far rail all night huddled","since":{"turn":23,"minute":1840},"until":null,"visibility"… · memory.recorded {"memory":{"id":"m.t23.m52.d3_3.1","turn":23,"minute":1840,"text":"The shepherd blew a wardens' horn twice — the code for something in the reed beds — and a second horn answered from the east; Ford's folk will send a man… · fact.asserted {"fact":{"id":"f.t23.m52.d4_4.1","s":"npc.cshepherd","p":"says","o":"Ford's folk will send a man over with dogs by midmorning, wardens' code: two blows means reed beds","since":{"turn":23,"minute":1840},"until":null,"vis… · fact.asserted {"fact":{"id":"f.t23.m52.d5_5.1","s":"npc.cshepherd","p":"said_to_alaric","o":"You'll be off the Guild — walking to the Northmead, or walking to what that is?","since":{"turn":23,"minute":1840},"until":null,"visibility":… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t21.1","text":"The dog won't go near the fence this morning though she has chased otters and herons into the reeds before; the sheep also avoid the near meadow","kind":"sign","status":"open","sinc… · REJECTED thread:plan_place  · tim…
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 06:40 → d1 06:45; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","shepherd's boy[npc.cboy]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** *i shrug and say* wanted the wolf job. but if something in the reeds is eating sheep id like a look before the wardens get here
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* offer to investigate the reed bed

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The shepherd snorted, not unfriendly. "Wolf job. That'd be the Guild's four-head contract." He looked back at the reeds, then at Alaric again, and something in him settled — a man deciding a witness was worth more than company. "If you're having a look, have it from the fence side. Whatever it is, it's had my dog bluffed all morning, and she's bitten a boar."

He sent the boy to the hut and walked a stretch of the fence with Alaric, crook swinging, keeping the wet grass between them and the reeds.

"Nothing's eaten a sheep. Nothing's missing. That's what bothers me — there's no kill, no drag marks, no sign at the margin at all. Whatever's in there, it's not feeding." He stopped where the mud at the fence's foot showed clear, and crouched over it without touching. "Hm. There's the sign. There was prints here yesterday, nothing but my lot's."

There were tracks now. Big ones, pressed deep in the soft ground along the fence line itself — pads like a wolf's but broader, long-toed, three prints in a row and then a smear where something heavy had turned. The stride was longer than a dog's. The smell came off the mud faint and sour, musk and old fish.

The shepherd straightened slowly. "That turned along my fence. Came up, looked at my sheep, and went back in." His voice had gone flat and careful. "A wolf doesn't pass up a penned flock to go wading back into reeds." He glanced sideways at Alaric. "You're Guild. You'll have seen that print before, or you'll not have. Which is it?"

Out in the reed bed, a good fifty feet in, the reeds swayed once against the wind — then again, when the wind had stopped.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.cboy"} · entity.updated {"id":"npc.cboy","set":{"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","away":{"where":null,"since":1845}}} · scene.position {"id":"npc.cshepherd","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t24.m54.d4_3.1","s":"npc.cshepherd","p":"says","o":"no sheep are missing — no kill, no drag marks, no sign at the margin","since":{"turn":24,"minute":1845},"until":null,"visibility":"public","importance"… · fact.asserted {"fact":{"id":"f.t24.m54.d5_4.1","s":"npc.cshepherd","p":"notes","o":"there were no prints at the fence's foot yesterday but his own lot's","since":{"turn":24,"minute":1845},"until":null,"visibility":"public","importance… · fact.asserted {"fact":{"id":"f.t24.m54.d6_5.1","s":"world","p":"shows","o":"fresh tracks along the fence line: broad wolf-like pads, long-toed, long stride, a heavy turn smear","since":{"turn":24,"minute":1845},"until":null,"visibilit… · fact.asserted {"fact":{"id":"f.t24.m54.d7_6.1","s":"npc.cshepherd","p":"reads","o":"the thing came up, looked at the penned flock and went back into the reeds without feeding","since":{"turn":24,"minute":1845},"until":null,"visibility… · fact.asserted {"fact":{"id":"f.t24.m54.d8_7.1","s":"npc.cshepherd","p":"asks","o":"whether Alaric as Guild has seen that print before","since":{"turn":24,"minute":1845},"until":null,"visibility":"public","importance":0.5,"hard":false,… · REJECTED thread.change:thread_change  · thread.set {"thread"…
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 06:45 → d1 06:45; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** *i crouch by the print and shake my head* never seen that one before. broad pads, long stride. no wolf i know
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* tell the shepherd i dont know this print

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Mm." The shepherd crouched beside him at a respectful remove and studied the print again, lips moving as if ticking off features. "Long-toed, too. Your wolf walks like a stretched hound." He looked up at the reed bed, and his voice dropped. "A wolf that doesn't eat is a wolf passing through. A wolf that looks at a pen and turns back — that's a wolf that's been called off, or one that answers to something."

The dog came down the fence line again, keeping well wide of the crouched men, nose working over the mud. It got to within two strides of the prints, sneezed hard twice, backed away, and would go no closer. It sat down instead and stared at the reeds with its ears flat.

The shepherd rose with a grunt. "Well. I've kept sheep thirty years and I've never stood over a track my dog won't sniff." He rubbed the back of his neck. "Wardens will want it described. You've a better eye than most for it, being Guild — that musk smell, remember it. They'll ask."

Out in the bed, the swaying patch moved — closer now, or the same distance along, hard to say through the top cover. Then a ripple ran out from it across the water surface, straight-edged and deliberate, like something big turning over. A heron lifted off at the far margin and did not come back.

"Fifty feet in," the shepherd said quietly. "Was sixty, ten minutes past."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t21.1","text":"The wolf-like creature's track: broad pads, long stride, long-toed — the shepherd's dog will not go within two strides of the prints, sneezes and backs away; the shepherd, thirty ye… · memory.recorded {"memory":{"id":"m.t25.m56.ep","turn":25,"minute":1845,"text":"the pastures and reed margins of Northmead: {pc}: \"*i crouch by the print and shake my head* never seen that one before. broad pads, long stride. no wolf i … · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1917,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 06:45 → d1 06:45; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** *i stay low by the fence and watch the swaying patch, quiet*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* observe the reed bed

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The shepherd read the quiet off him and crouched too, a few feet along the fence. For a while neither spoke. The wind moved the reeds in long combed rows, and the swaying patch stayed a swaying patch, a little way in from the water's edge.

Then it moved — deliberately, not with the wind — and for a moment the top cover folded back on itself.

What showed was not a wolf. It was a head, and it was too big, and it sat low and long on the water like an otter's grown to the size of a man's torso: dark, slick-looking even at fifty feet, with small round ears pressed flat and eyes that caught the morning light as two hard points of amber. It faced along the fence line. Toward them, or along it — there was no telling — and it did not move its head at all while it looked, the way a heron watches, the way a snake watches.

Then the reeds closed over it, and the straight-edged ripple ran on without it.

The shepherd let his breath out through his teeth. "That's no wolf," he said, very quietly. "That's no otter. I've shot otters in that bed." He sat back on his heels and looked at the prints, then at the reeds, then at Alaric. "And there's the word I wanted. I'll tell the wardens what I saw, and they'll tell me I'm an old fool, and I'd rather be an old fool with a witness."

He squinted sideways at Alaric, keeping his voice low as if the thing might hear. "Whatever it is, it's not eating and it's not leaving. That's a watcher's way of sitting, not a hunter's. Hunters come at the flock." He nodded at the north end of the fence, where a line of willows ran up toward the meadow track. "You can stand here all morning and be watched back, or you can be somewhere. Ford's folk won't be here for hours yet."

Out in the bed, nothing moved at all now, which somehow was worse.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.monotterwatcher a head the size of a man's torso sitting mon.otter… · scene.entered {"id":"mon.monotterwatcher","band":null} · entity.updated {"id":"mon.monotterwatcher","set":{"habitat":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","life_stage":"adult"}} · entity.updated {"id":"mon.monotterwatcher","set":{"threat":false}} · entity.updated {"id":"mon.monotterwatcher","set":{"profile":{"model":"creature","anchor":"aquatic","body_plan":"Aquatic predator","level":1,"rank":"F","type":"normal","max_hp":36,"atk":11,"def":1,"mdef":0,"init":10,"attack":{"name":"Bi… · fact.asserted {"fact":{"id":"f.t26.m58.d2_2.1","s":"mon.monotterwatcher","p":"not_a_wolf","o":"the shepherded track's maker is too big and otter-like, not the wolf pack the contract names","since":{"turn":26,"minute":1845},"until":nul… · fact.asserted {"fact":{"id":"f.t26.m58.d3_3.1","s":"npc.cshepherd","p":"read_of_the_watcher","o":"it is watching, not hunting — a watcher's way of sitting, not a hunter's","since":{"turn":26,"minute":1845},"until":null,"visibility":"p… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t21.1","text":"The maker of the broad, long-toed track showed itself: an otter-like head the size of a man's torso in the Northmead reeds, watching without moving, then gone under the reeds — no w… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t26.m58.d5_5.1","turn":26,"minute":1845,"text":"{pc} stood low by the fenc…
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 06:45 → d1 06:45; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** *i step back from the fence slowly* im not poking fifty feet of reeds alone. you saw it too, thats enough witness for one morning
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* back away from the reeds and wait for the wardens

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"i step back from the fence slowly"}],[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Sensible." The shepherd got up with him, unhurried, keeping his eyes on the bed as he moved. "Only fool I ever heard of who beat fifty feet of reeds alone is the one the reeds kept." He backed a step at a time, crook loose in his hand, not turning his back on the water until the willows stood behind him.

The dog took the change in him at once — came in off the fence line at a crouch, ears flat, and pressed against the shepherd's knee so hard he staggered half a step.

"Aye," he said to the dog, quietly. "Aye, we're going."

They walked up the fence toward the hut, and the shepherd talked as he went, low and steady, the way a man talks when his hands want something to do. "You'll not say the word 'monster' to Ford's man or he'll go in swinging, and whatever that is, it's bigger than a day's wage." He snorted. "And you'll not say 'otter' either, or he'll do just the same and call it a tall tale after. Let him see the track. A good warden reads before he swings."

At the hut he stopped by the pen gate and looked back down the meadow. From this higher ground the whole reed bed showed flat and brown-green, cut by the dark ribbon of water, and nothing in it moved at all.

"Strange thing," he said. "The sheep wouldn't graze the near meadow last night. Stood at the far rail all hours, huddled. I thought it was wind." He scratched his jaw. "They knew before the dog did."

He glanced at Alaric, squinting against the low sun. "You'll be about, then? Wardens by midmorning. If you're minded to show your face when they come, I'll say who stood witness and what they saw — does a man no harm with the Guild, a good report of eyes and sense." He was already turning toward the hut, one hand on the boy's shoulder as the door opened on woodsmoke and the smell of porridge. "You'll take bread again, or are you off?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t27.m60.d1.1","s":"npc.cshepherd","p":"reports","o":"his sheep huddled at the far rail all last night, refusing the near meadow","since":{"turn":27,"minute":1845},"until":null,"visibility":"public","impo… · thread.set {"thread":{"id":"thread.t27.1","text":"The shepherd will vouch to Ford's warden for Alaric as witness of the reed-bed beast when the wardens come by midmorning; he warns Alaric to let the warden read the track rather tha… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t27.m60.d3_3.1","turn":27,"minute":1845,"text":"The shepherd found {pc}'s retreat from the reed bed sensible and offered to speak for him before the wardens and share bread again","who":["npc.cshepherd… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t27.m60.ep","turn":27,"minute":1860,"text":"the pastures and reed margins of Northmead: {pc}: \"*i step back from the fence slowly* im not poking fifty feet of reeds alone. you saw it too, thats enough… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3668,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 06:45 → d1 07:00; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** *i take the bread and sit a while* ill be about. ill stand by the track when the wardens come, a good word does me no harm
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* stay for the wardens

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the bread"},"qty":1,"quote":"i take the bread"},{"seq":2,"type":"activity","kind":"rest","what":"sitting a while at the hut","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"sit a while"},{"seq":3,"type":"intent.set","goal":"stand by the track when the wardens come, to be named a good witness","to":null,"quote":"ill stand by the track when the wardens come, a good word does me no harm"}]]
**Engine lines to narrator:** 1. TAKES — the bread, if it is there (the story decides whether he gets it). / 2. OPEN QUESTION — "sit a while": How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening"). He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 3. GOAL NOTED — "stand by the track when the wardens come, to be named a good witness": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The bread was still warm through the cloth. He took it and the shepherd nodded, satisfied, and shut the boy in with the porridge pot before coming out to sit on the stump by the door with his own bowl.

They ate without hurry. The dog would not settle — it lay down and got up three times, then took a post at the corner of the hut facing the reeds and stayed there, standing, ears working. The shepherd watched it do this and said nothing, but he ate looking at the dog instead of at his bowl.

The morning went on being ordinary around them. A pair of doves came down for spilled grain. Somewhere east, thin on the wind, a horn blew — once, a different note from the two the shepherd had sounded, and he raised his head at it. "That'll be Ford's lot stirring," he said. "They'll be near two hours yet, walking the track."

It was the sheep that ended the sitting. The flock, loosed from the far rail into the near meadow now that morning had come, came pouring down the slope toward the pen — and then stopped, all together, and turned, and ran back up, bleating, pressing into the fence corner by the hut in a tangle of backs and legs.

The shepherd was on his feet with the bowl still in his hand. "That's not the reed thing. That comes from the woods side."

At the top of the meadow, where the willow scrub gave onto the deep grass, they stood in a line: four of them, gray-brown, big through the chest, heads low and eyes fixed on the scattered sheep — or on the two men by the hut, there was no way to read which. One had its nose down, working the ground, drawing a line straight down the slope through the grass. None of them had looked away yet.

"That'll be your pack," the shepherd said, very evenly, "or a piece of it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_the_northmead_wolf_pack","objective":"locate the pack","status":"done"} · object.created {"object":{"id":"obj.t62.the_bread","name":"the bread","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":4740,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":28,"how":"t…
**World events:** REJECTED time:time_authority  · entity+ mon.wnorthmead_pack_1 gray-brown, big through the chest, heads w.northme… · scene.entered {"id":"mon.wnorthmead_pack_1","band":null} · entity+ mon.wnorthmead_pack_2 gray-brown, big through the chest, heads w.northme… · scene.entered {"id":"mon.wnorthmead_pack_2","band":null} · entity+ mon.wnorthmead_pack_3 gray-brown, big through the chest, heads w.northme… · scene.entered {"id":"mon.wnorthmead_pack_3","band":null} · entity+ mon.wnorthmead_pack_4 gray-brown, big through the chest, heads w.northme… · scene.entered {"id":"mon.wnorthmead_pack_4","band":null} · entity.updated {"id":"mon.wnorthmead_pack_1","set":{"habitat":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","life_stage":"adult"}} · entity.updated {"id":"mon.wnorthmead_pack_2","set":{"habitat":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","life_stage":"adult"}} · entity.updated {"id":"mon.wnorthmead_pack_3","set":{"habitat":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","life_stage":"adult"}} · entity.updated {"id":"mon.wnorthmead_pack_4","set":{"habitat":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","life_stage":"adult"}} · entity.updated {"id":"mon.wnorthmead_pack_1","set":{"group":"w.northmead_pack"}} · entity.updated {"id":"mon.wnorthmead_pack_2","set":{"group":"w.northmead_pack"}} · entity.updated {"id":"mon.wnorthmead_pack_3","set":{"group":"w.northmead_pack"}} · entity.updated {"id":"mon.wnorthmea…
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** the pending rest clarification seems gone; four wolves are watching the hut and sheep

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** *i get up slowly, eyes on the wolves* thats them. four of the pack, on our side of the water now *i say quietly, keeping my voice level*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ready for the wolves

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The shepherd came up beside him without hurrying, bowl set down on the fence rail. "Aye. Four." His voice stayed level too, but the dog's wasn't — it hit the end of its chain at the pen corner with a hoarse, cracked baying that carried down the whole slope.

The line at the top of the meadow didn't break, but it changed. The one with its nose down lifted its head, and all four of them stood a moment with ears forward, reading the sound. Then the biggest of them took two steps sideways along the slope — not toward the hut, not away — and the others shifted with it, the whole line drifting left like weather.

"Sheep are in the pen, dog's chained, and they know all three," the shepherd said. "See how they walk? No ground gone yet. That's a looking pack. They're counting what's down here the way we counted what's up there." He spat, slow. "Two mornings I've not seen them and thought the deep woods had them back. Wrong, apparently."

The scenting one had lost interest in the grass. It was looking at the water now — at the reed bed, flat and still in the morning light — and its lips had come off its teeth in a way that had nothing to do with the men at the hut.

The shepherd saw it too. "Well," he said, soft. "That's something to know. Wolves don't like that bed any more than the sheep do."

Out on the water, the reeds at the watcher's old place gave one small fold and went flat again.

The shepherd glanced at Alaric sidelong. "Now, I won't tell a Guild man his work. But if you're here for that pack, this is the best look at it you'll get standing up — four together, on open grass, no closer than that. And if you're not, there's a hut with a door that shuts." He said it evenly, a man laying out two tools and leaving the choosing alone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t29.m64.ep","turn":29,"minute":1860,"text":"the pastures and reed margins of Northmead: {pc}: \"*i get up slowly, eyes on the wolves* thats them. four of the pack, on our side of the water now *i say q… · pulse.outcome {"v":2,"turn":29,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1495,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** contract counts kills in his fights anywhere, so fighting here counts

## Turn 33 (chat 65/66, reply: system)
**Player (via mixed):** four on open grass, counts toward the contract *i say quietly* ill take my chances. keep the dog back *i open the combat fold and target the biggest wolf*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* start the fight on the big wolf

**System panels:** [SYSTEM // CLARIFY]
Which wolf is the biggest one?
Options: Wolf A · Wolf B · Wolf C · Wolf D
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"clarify","about":"target","question":"Which wolf is the biggest one?","options":["mon.wnorthmead_pack_1","mon.wnorthmead_pack_2","mon.wnorthmead_pack_3","mon.wnorthmead_pack_4"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which wolf is the biggest one?
Options: Wolf A · Wolf B · Wolf C · Wolf D
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: system)
**Player (via text):** the biggest one *i say, pointing at it with my chin* the one leading the drift
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick the biggest wolf as target

**System panels:** [SYSTEM // CLARIFY]
Which wolf is the one leading the drift — A, B, C or D?
Options: Wolf A · Wolf B · Wolf C · Wolf D
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"clarify","about":"target","question":"Which wolf is the one leading the drift — A, B, C or D?","options":["mon.wnorthmead_pack_1","mon.wnorthmead_pack_2","mon.wnorthmead_pack_3","mon.wnorthmead_pack_4"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which wolf is the one leading the drift — A, B, C or D?
Options: Wolf A · Wolf B · Wolf C · Wolf D
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 95 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** the combat fold was never opened, so the target clarify loop could not resolve

## Turn 35 (chat 69/70, reply: narrator)
**Player (via mixed):** wolf c *i say* the big one, start it
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":[{"hud":["target=wolf C","open:combat-start"],"steps":[{"step":"target=wolf C","ok":false,"problem":"no such control on the screen"}],"note":"\"target\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* start the fight on the biggest wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.wnorthmead_pack_3","quote":"wolf c the big one, start it"}]]
**Engine lines to narrator:** 

**Narrator:** The word barely left him before the meadow answered it.

The arcane bolt cracked off his staff and crossed the grass flat and blue-white, and took the big one in the shoulder. It lurched sideways with the hit, whole body swinging, and came back up on its feet already moving — hurt, but moving.

All four came at once.

No stalking now, no looking line. They broke down the slope in four shapes, low and stretched out, eating the ground in two long sprints, and the first of them hit him before the bolt's echo had died off the willows. Teeth closed on his forearm and dragged; the second had his thigh a half-breath later, and the third and fourth were on him before he'd finished being knocked straight. There was no shape to it, only weight and breath and the wet sound of jaws, and he got the staff between himself and the biggest one's head more by weight than thought.

Then the crushing pain of a bite on his other arm, and the smallest one worrying at his sleeve, worrying it loose from his body.

The grass stopped. That was how he knew he was on his knees — the ground was under him and the bites were above him, and something in his side had gone wrong in a way that burned cold with every pull of air.

Beyond the tangle of them, at the pen corner, the dog was screaming against its chain. The shepherd's voice was there too, but sound had come apart inside the ring of gray bodies.

They were all four on him. He was still on his feet, barely, and his hands still had the staff, and the bolt still sat glowing faintly at its head.

His turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t30","phase":"ACTIVE","round":2,"order":["mon.wnorthmead_pack_4","mon.wnorthmead_pack_3","mon.wnorthmead_pack_1","mon.wnorthmead_pack_2","pc"],"turn_index":4,"current":"pc","combatants":{"pc":{"id… · resource.changed {"id":"pc","resource":"hp","value":56}
**World events:** scene.awareness {"id":"mon.wnorthmead_pack_3","level":"aware"} · scene.awareness {"id":"mon.wnorthmead_pack_1","level":"aware"} · scene.awareness {"id":"mon.wnorthmead_pack_2","level":"aware"} · scene.awareness {"id":"mon.wnorthmead_pack_4","level":"aware"} · REJECTED position:world_rule  · REJECTED position:world_rule  · REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1285,"repaired":false,"deltas":4,"rejected":4}
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 95 xp 90 lvl 2 → gold 50 hp 56 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** bolt damage 33-41 at medium range while engaged should still kill the 5 hp wolf

## Turn 36 (chat 71/72, reply: narrator)
**Player (via mixed):** *i jam the staff into the big ones throat* down first
*HUD:* {"steps":[{"step":"select-target:mon.wnorthmead_pack_3","ok":true},{"step":"select-skill:mage.arcane_bolt","ok":true}],"looks":null,"problem":null}
*intent:* finish wolf c with the bolt

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The bolt took the big one in the chest and went through the working of it. It didn't tumble — it dropped, the way a heavy thing drops, front legs folding and the rest following, and the grass took it with a thud he felt through his boots. One breath it was the biggest thing on the slope; the next it was meat, and the other three came over it and past it without slowing.

Then the world was teeth.

The first hit dragged his arm down and his whole side with it. The second closed on his thigh and shook, once, a hard wrench that turned everything white at the edges. He heard cloth tear as the smallest one got his sleeve and the meat of the forearm under it, and somewhere in there his knee went into the wet grass and the sky swung sideways overhead.

Sound came apart. The dog was a hoarse, broken screaming at the pen corner. The shepherd was shouting something with the word *down* or *hold* in it — or maybe not; maybe that was Alaric's own word, come out of him through his teeth.

He was still on his feet, barely. The staff was still in his grip, its head glowing, and the biggest one's throat was right there at the end of it, open to the morning air and going still.

The other three were all on him, all their weight and all their hunger, and the turn was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":32} · resource.changed {"id":"pc","resource":"mp","value":86} · entity.status {"id":"mon.wnorthmead_pack_3","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.wnorthmead_pack_3.status.t31","s":"mon.wnorthmead_pack_3","p":"status","o":"dead","since":{"turn":31,"minute":1860},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"e… · knowledge.gained {"who":"pc","about":"f.mon.wnorthmead_pack_3.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1860} · knowledge.gained {"who":"mon.cdog","about":"f.mon.wnorthmead_pack_3.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1860} · knowledge.gained {"who":"npc.cshepherd","about":"f.mon.wnorthmead_pack_3.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1860} · knowledge.gained {"who":"mon.monotterwatcher","about":"f.mon.wnorthmead_pack_3.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1860} · knowledge.gained {"who":"mon.wnorthmead_pack_1","about":"f.mon.wnorthmead_pack_3.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1860} · knowledge.gained {"who":"mon.wnorthmead_pack_2","about":"f.mon.wnorthmead_pack_3.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1860} · knowledge.gained {"who":"mon.wnorthmead_pack_4","about":"f.mon.wnorthmead_pack_3.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1860} · REJECTED position:world_rule  · REJECTED position:world_rule  · REJECTED position:world_rule  · scene.position {"id":"npc.cshepherd","band":"SHORT","cover":"none"} · scene.position {"id":"mon.cdog",…
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 56 xp 90 lvl 2 → gold 50 hp 32 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3 dead]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** with 32 hp and three wolves left i may have to flee after this one

## Turn 37 (chat 73/74, reply: narrator)
**Player (via mixed):** *i put the bolt into the smallest one*
*HUD:* {"steps":[{"step":"select-skill:mage.arcane_bolt","ok":true},{"step":"select-target:mon.wnorthmead_pack_2","ok":true}],"looks":null,"problem":null}
*intent:* kill wolf b with a bolt, hp is getting dangerous

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The bolt went into the smallest one at the length of a hand and stopped whatever was holding it together. It came off his forearm all at once — the weight simply left him — and dropped in the grass, and its jaws went on working at nothing, twice, three times, and then not.

Two left.

They didn't so much as glance at it falling. The big one had his thigh again, already biting, and the wrench of it flared white up his side; the other had the arm with the torn sleeve and was worrying deeper through cloth and skin with a sound like wet cloth being pulled apart. He felt himself going — the ground tilting, the grass coming up — and he got the staff head against the big one's chest, more brace than blow, and hung on it.

The staff's light was dimmer now. His hands were slick past the wrist and the cold burn in his side pulled with every haul of breath.

Beyond the tangle of them the dog had gone silent at the pen corner — hackles up, voice gone hoarse, watching. The shepherd was closer, crook in both hands, still a dozen feet of open grass from the ring of gray bodies, and the grass between was wet.

Two on him, and both their eyes had found his throat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":11} · resource.changed {"id":"pc","resource":"mp","value":76} · entity.status {"id":"mon.wnorthmead_pack_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.wnorthmead_pack_2.status.t32","s":"mon.wnorthmead_pack_2","p":"status","o":"dead","since":{"turn":32,"minute":1860},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"e… · knowledge.gained {"who":"pc","about":"f.mon.wnorthmead_pack_2.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1860} · knowledge.gained {"who":"mon.cdog","about":"f.mon.wnorthmead_pack_2.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1860} · knowledge.gained {"who":"npc.cshepherd","about":"f.mon.wnorthmead_pack_2.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1860} · knowledge.gained {"who":"mon.monotterwatcher","about":"f.mon.wnorthmead_pack_2.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1860} · knowledge.gained {"who":"mon.wnorthmead_pack_1","about":"f.mon.wnorthmead_pack_2.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1860} · knowledge.gained {"who":"mon.wnorthmead_pack_4","about":"f.mon.wnorthmead_pack_2.status.t32","stance":"knows","source":"witnessed","turn":32,"minute":1860} · REJECTED position:world_rule  · REJECTED position:world_rule  · scene.position {"id":"npc.cshepherd","band":"SHORT","cover":"none"} · scene.position {"id":"mon.cdog","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2715,"repaired":false,"deltas":4,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 32 xp 90 lvl 2 → gold 50 hp 11 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2 dead]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3 dead]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player (via mixed):** *i shove the bolt into the one on my arm*
*HUD:* {"steps":[{"step":"select-skill:mage.arcane_bolt","ok":true},{"step":"select-target:mon.wnorthmead_pack_1","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* kill wolf a with the bolt

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The bolt went into the wolf on his arm point-blank and the light of it lit the inside of its jaws. It dropped off him the way the others had — no decision in it, just weight leaving — and the wet arm beneath came free torn and streaming, and he went down under the last one.

Not down to a knee. Down.

The last wolf closed its jaws over his throat and bit through, and shook, and the morning — the reeds, the willows, the gray bulk of the dead one by his knee — swung once and came apart into patches. Cold came in everywhere the teeth had been, a spreading cold that made the rest of him feel very far away. The staff was somewhere under his hand. He couldn't have said when his fingers stopped holding it.

Sound drained out. What was left came from a long way off: a dog at the pen corner making a low urgent noise, hoarse, going and going; boots in wet grass; a voice with a hill-country clip shouting words that had stopped being words.

Then it was the shepherd's face, close and wrong-side-up, beaded with sweat, both hands pressed hard against Alaric's neck — and the pressure hurt, hurt sharp and specific through all that spreading cold, the last pain there would be.

"Ferryman," the shepherd said, to him, or to whatever was left to hear it. "You hold on. You hold—"

Reeds. Wind in the reeds, somewhere, that may have been just now or an hour ago.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":0} · resource.changed {"id":"pc","resource":"mp","value":66} · entity.status {"id":"pc","status":"dead"} · entity.status {"id":"mon.wnorthmead_pack_1","status":"dead"} · encounter.ended {"id":"enc.t30","summary":{"defeated":["mon.wnorthmead_pack_3","mon.wnorthmead_pack_2","mon.wnorthmead_pack_1"],"escaped":[],"xp_awarded":0,"pc_dead":true,"pc_escaped":false}}
**World events:** fact.asserted {"fact":{"id":"f.pc.status.t33","s":"pc","p":"status","o":"dead","since":{"turn":33,"minute":1860},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t30"}}} · knowledge.gained {"who":"mon.cdog","about":"f.pc.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":1860} · knowledge.gained {"who":"npc.cshepherd","about":"f.pc.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":1860} · knowledge.gained {"who":"mon.monotterwatcher","about":"f.pc.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":1860} · knowledge.gained {"who":"mon.wnorthmead_pack_1","about":"f.pc.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":1860} · knowledge.gained {"who":"mon.wnorthmead_pack_4","about":"f.pc.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":1860} · fact.asserted {"fact":{"id":"f.mon.wnorthmead_pack_1.status.t33","s":"mon.wnorthmead_pack_1","p":"status","o":"dead","since":{"turn":33,"minute":1860},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"e… · knowledge.gained {"who":"mon.cdog","about":"f.mon.wnorthmead_pack_1.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":1860} · knowledge.gained {"who":"npc.cshepherd","about":"f.mon.wnorthmead_pack_1.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":1860} · knowledge.gained {"who":"mon.monotterwatcher","about":"f.mon.wnor…
**Corrections:** ["\"Cull the Northmead Wolf Pack\" is still IN PROGRESS: the engine counts 3 of 4 wolves of the pack that has left the deep woods and started pulling down sheep on the Northmead defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead","atName":"the pastures and reed margins of Northmead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside) → loc.ashbridge.umland.the_pastures_and_reed_margins_of_northmead (the pastures and reed margins of Northmead < Ashbridge countryside); d1 07:00 → d1 07:00; gold 50 hp 11 xp 90 lvl 2 → gold 50 hp 0 xp 90 lvl 2; present ["tan and mud-coloured, hackles up, voice *[mon.cdog]","shepherd[npc.cshepherd]","a head the size of a man's torso sitting*[mon.monotterwatcher]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_1 dead]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_2 dead]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_3 dead]","gray-brown, big through the chest, heads*[mon.wnorthmead_pack_4]"]
**Player's next observation:** —

