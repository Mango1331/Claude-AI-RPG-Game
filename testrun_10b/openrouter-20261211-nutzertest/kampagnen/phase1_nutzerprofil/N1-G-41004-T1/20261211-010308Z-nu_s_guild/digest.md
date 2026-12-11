# Digest 20261211-010308Z-nu_s_guild (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** *i pick the warrior class*
*HUD:* {"steps":[],"looks":[{"hud":["base-class=Warrior"],"steps":[{"step":"base-class=Warrior","ok":false,"problem":"no such control on the screen"}],"note":"\"base-class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* choose warrior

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
**Player (via text):** heavy slash and guard *i pick those two*
*HUD:* {"steps":[],"looks":[{"hud":["<skill_1=heavy slash>","<skill_2=guard>"],"steps":[{"step":"<skill_1=heavy slash>","ok":false,"problem":"no such control on the screen"}],"note":"\"<skill_1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* finish character creation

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
**Player's next observation:** no travel control visible in draft, only tabs

## Turn 3 (chat 5/6, reply: narrator)
**Player (via mixed):** *i make my way to the adventurers guild in Ashbridge*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* find the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i make my way to the adventurers guild in Ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road gave him to the city the way all roads did: ruts first, then the smell — tallow and wet hides and woodsmoke from the tanneries, thick enough to taste. Ashbridge sat low against its river, walls patched with newer stone than the towers, watch-fires still smoking on the morning wind.

At the bridge he joined a small queue of carts. Under him the water ran brown and quick. Set into the parapet, flush with the old masonry, was a single beam of wood gone black as iron, worn smooth in the middle where hands had touched it. A woman ahead of him, leading a mule loaded with skins, dragged two fingers across it without looking — an old habit, done the way people cross a threshold. She glanced at the stranger who didn't, decided nothing of it, and walked on.

Inside the walls the morning was already loud: a smith hammering before his shutters were fully open, a boy shouting the price of eggs, two hired men arguing about a wolf bounty near the moor road. A chalked sign — *MONSTER PARTS BOUGHT, FAIR WEIGHT* — hung over a door near the market row. A guard at the first corner took his measure in one look, saw a sword on a hip and armor under travel stains, and looked past him again.

The Guild hall stood where the main street bent toward the river: a wide stone building, doors propped open, the smell of lamp oil and old paper spilling out with the noise of morning trade. Inside, a long counter, a clerk sorting slips, and against the left wall a great corkboard thick with pinned notices, five of them fresh, dated today. Two hunters stood before it, talking low over one of the papers.

The clerk looked up at the new arrival, pen still in hand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_the_verge_wolf_pack","title":"Cull the Verge Wolf Pack","kind":"guild_contract","client":"The verge-cutters and haywards of the Ashbridge countryside","giver":null,"rank":"Novice","level":4,"qt… · quest.created {"quest":{"id":"quest.boars_in_the_riverside_scrub","title":"Boars in the Riverside Scrub","kind":"guild_contract","client":"Smallholders of the Ashbridge countryside","giver":null,"rank":"Novice","level":5,"qtype":"dang… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"The Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"stand… · quest.created {"quest":{"id":"quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","title":"Cull one feline predator at the old quarry track east of Ashbridge","kind":"guild_contract","client":"Haulers of the old … · quest.created {"quest":{"id":"quest.the_quarry_agents_ledger_at_the_boundary_stone","title":"The Quarry Agent's Ledger at the Boundary Stone","kind":"guild_contract","client":"Verrin Hale, quarry agent of the Ashbridge cart road","giv…
**World events:** place.updated {"id":"loc.ashbridge.umland","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_river_scrub_south_of_the_ashbridge_countryside (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_river_scrub_south_of_the_ashbridge_countryside","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"populations":[{"anchor":"feline","species":"feline predator","levels":[1,1]}]}} · place+ loc.ashbridge.umland.boundary_stone_on_the_old_quarry_track (site, parent loc.ashbridge.umland) · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.clerk_ashbridge guild clerk sorting slips at the long counter, pen… · scene.entered {"id":"npc.clerk_ashbridge","band":null} · entity.updated {"id":"npc.clerk_ashbridge","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_ashbridge.occupation.97847664.t3","s":"npc.clerk_ashbridge","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello im alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"hello im alaric and im here to register"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.1: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.1"), pay exactly this fee and register him.

**Narrator:** "Register." The clerk set his pen down and looked Alaric over the way the guard had, but longer — sword, armor, the travel stains. "Right. Welcome to the Ashbridge hall."

He pulled a heavy ledger across the counter and opened it to a fresh page. "It's twenty gold, one time, and then you're in for life. You start at Novice — that's the Guild's own ladder, Novice up to Legend. Work the contracts, close them clean, and the plate climbs."

From under the counter he took a palm-sized plate of dark steel, blank for now, and laid it beside the ledger. The emblem was already cut into its face: a sword and a staff crossed behind a plain round shield, bronze on the dark metal.

"This gets your name and a registry number once you've paid, and the rim gets notched as you go up. It says nothing about how strong you actually are — that's a different thing entirely. Power Rank, F through S, the measuring stone reads it, and the Guild only writes down what it reads. Doesn't grant it, doesn't take it away. Plenty of Novices could break me in half, and plenty of Veterans couldn't."

He tapped the ledger twice with one blunt finger. "So. Twenty gold, your name in the book, and we'll put you on the stone while we're at it. The board's got five fresh notices this morning if you want work after."

Behind Alaric, one of the two hunters at the corkboard gave a low whistle and said something to her companion about the Dungeon posting; the other laughed and said nothing doing.

The clerk waited, hand resting on the ledger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and say* hello im alaric and im here to register\"","who":["pc"],"about":["npc.clerk_ashbri… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":891,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** *i nod and pay the 20 gold*
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.1","ok":true}],"looks":null,"problem":null}
*intent:* pay registration fee

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"i nod and pay the 20 gold"},"quote":"i nod and pay the 20 gold"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Twenty even." The clerk counted the coins twice, raked them into a drawer, and turned the ledger around for the signature. "Alaric. Just that? Some keep a trade name for the book." Whatever he decided, the pen was offered, and the ink was blotted with sand before the clerk pulled the ledger back.

The measuring stone sat at the counter's end: a pillar of cloudy crystal, chest-high, its face scrubbed dull by ten thousand hands. "Palm flat, don't grip," the clerk said, and touched it himself first, showing nothing. Under Alaric's hand the crystal warmed faintly, and light moved in it like smoke in water — one slow pulse, settling.

The clerk read the shade and wrote a line in the margin. "F. Right where most start." He said it without weight, a fact like the weather, and took up a fine chisel. On the plate he stamped the name, the hall, a registry number; then two short blows of a hammer set a single notch in the rim — Novice.

He slid the plate across the counter. "Yours. It doesn't leave your body, that plate. Lost plate costs a month's fee to replace, so mind your purse." A shallow wooden tray of contract slips sat between them on the counter, and the clerk tapped the corkboard behind him with the chisel. "Board's through there. Five up as of this morning. Read before you pull — a paper taken is a paper owed."

The PULSE — while the chisel was still ringing, a boy in a leather apron came in from the street with cold air on his coat and touched his cap toward the counter. "Any in for the tallow-run?" he asked the clerk, then spotted Alaric's fresh plate on the wood and sized him up frankly. "You're new. I cart guild goods to the gates most mornings — a copper a parcel, anywhere in the city. Cheaper than carrying them hot off the counter yourself." He waited, thumbs in his apron, not pushing it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · entity+ npc.boycarter errand boy leather-aproned boy who carts guild goo… · scene.entered {"id":"npc.boycarter","band":null} · fact.asserted {"fact":{"id":"f.npc_boycarter.occupation.c4b92cb0.t5","s":"npc.boycarter","p":"occupation","o":"errand boy","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · thread.set {"thread":{"id":"thread.t5.1","text":"The errand boy offers to carry guild goods anywhere in the city for a copper a parcel","kind":"other","status":"open","since":{"turn":5,"minute":555},"updated":{"turn":5,"minute":555… · knowledge.gained {"who":"npc.boycarter","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.seen.npc.boycarter","turn":5,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.boycarter","pc"],"witnesses":["npc.boycarter"],"seen":["npc.boycarter"],"location"… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i nod and pay the 20 gold*\"","who":["…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","errand boy[npc.boycarter]"]
**Player's next observation:** no explicit board control listed, tab-quests may show contracts

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** no thanks im good *i say to the errand boy and walk over to the board to look at the five notices*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the questboard

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"walk over to the board to look at the five notices"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Verge Wolf Pack** (4) · counts: grown wolf kind, level 4+, killed in his fights anywhere in Ashbridge countryside · 4 kills total · reported individuals L4–7 · kills …

**Narrator:** The boy pulled his thumbs from his apron and drifted off toward the stalls, no offense taken, and the hall's noise swallowed him.

The board was a battlefield of old pin-holes with five fresh slips over them. Paper, wax seals, the Guild's bronze emblem stamped at each head. Alaric read:

Two beast culls topped the pay. The first wanted four grown wolves off the roadside verge, where a pack had been pulling down sheep — 110 gold, posted by the verge-cutters and haywards. A note in the clerk's hand flagged it: reported beasts run larger than a Novice's first fight, and groups may travel together. Below it, two tusker boars in the riverside scrub, 140 gold from the smallholders south of the city, same warning about company.

The third was the one the hunters had laughed over: Mossback Warrens, level one — goblin tunnels dug into a mossy hill half a day east, off the old quarry track. Ninety gold, posted by the Guild itself, with the risk line stating plainly that groups and stronger foes waited below and rank promised nothing.

The last two were quarry-road work. A single feline predator prowling the old quarry track east of the city, one kill, 30 gold from the haulers — the modest slip. Beside it, a recovery job: a quarry agent named Verrin Hale had left his tally ledger at the boundary stone on that same track, and 45 gold would see it brought back to the Guild for him.

While he read, the two hunters finished their talk and one of them — a broad woman with a crossbow case slung across her back — peeled the Mossback slip off the board with a crisp tug of wax. "Ours," she told her companion, not to Alaric, and they went to the counter to log it. Four papers remained.

Behind him the clerk's pen scratched on, waiting on nothing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk_ashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_verge_wolf_pack","quest.boars_in_the_riverside_scrub","quest.clear_mossback_warrens_level_1","quest.cull_one_feline_predator_at_the_old_quarry_track_e…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_river_scrub_south_of_the_ashbridge_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars in the Riverside Scrub","turn":6,"minute":… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":6,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one feline predator at the old quarry track east of Ash… · place.updated {"id":"loc.ashbridge.umland.boundary_stone_on_the_old_quarry_track","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Quarry Agent's Ledger at the Boundary Stone","turn":6,"m… · entity+ npc.huntress_mossback hunter broad woman with a crossbow case slung a · scene.entered {"id":"npc.huntress_mossback","band":null} · fact.asserted {"fact":{"id":"f.npc_huntress_mossback.occupation.4b470bfb.t6","s":"npc.huntress_mossback","p":"occupation","o":"hunter","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · fact.asserted {"fact":{"id":"f.t6.m12.d7_2.1","s":"npc.huntress_mossback","p":"agenda","o":"peeling the Mossback Warrens slip off the board to log it with her companion","since":{"turn":6,"minute":555},"until":null,…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","errand boy[npc.boycarter]","hunter[npc.huntress_mossback]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** the cat cull and the ledger job look right for me *i say to the clerk and take both slips*
*HUD:* {"steps":[{"step":"quest:quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","ok":true},{"step":"quest:quest.the_quarry_agents_ledger_at_the_boundary_stone","ok":true}],"looks":null,"problem":null}
*intent:* take two novice jobs on the quarry track

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","quote":"the cat cull and the ledger job look right for me"},{"seq":2,"type":"quest.accept","quest":"quest.the_quarry_agents_ledger_at_the_boundary_stone","quote":"take both slips"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one feline predator at the old quarry track east of Ashbridge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown predator kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's feline predator at the old quarry track east of Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in. / 2. ACCEPTS — "The Quarry Agent's Ledger at the Boundary Stone" at th…

**Narrator:** "Both at once." The clerk took the slips back a moment, stamped each with the hall's seal, and logged them in a third ledger — two lines, two dates. "Cat cull and the ledger recovery. Same track, that's convenient." He handed both papers over, the wax seals still warm from the stamp. "The predator's the smaller job at thirty gold; the ledger's forty-five for getting the agent's tally book back here. Turn either one in at any front desk when it's done."

He weighed the pen in his hand, considering. "Word to the wise, since you're fresh off the stone: the feline's been seen at the track's east end, past the boundary stone. One kill so far, a draught animal. It won't come at you in the open like a wolf would — cats like cover and patience. Keep your back to the rock." He went back to his sorting, done talking.

At the counter's far end, the broad hunter was laughing her companion into agreeing the Warrens paid ninety for a reason, crossbow case swinging as she leaned on the wood. Neither of them looked Alaric's way again.

The two slips crackled faintly in Alaric's hand — one reading Cull one feline predator at the old quarry track east of Ashbridge, the other The Quarry Agent's Ledger at the Boundary Stone — and out through the hall's open doors came the sound of Ashbridge at its morning: cartwheels on stone, a smith's hammer somewhere left of the square, and eastward, past the rooftops, the grey line of hills where the old quarry track ran.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","name":"Guild contract slip: Cull one feline predator at the old quarry track east of Ashbridge","kind":"document","stack":fal… · quest.status {"id":"quest.the_quarry_agents_ledger_at_the_boundary_stone","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.the_quarry_agents_ledger_at_the_boundary_stone","name":"Guild contract slip: The Quarry Agent's Ledger at the Boundary Stone","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entit…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","s":"pc","p":"accepted_contract","o":"Cull one feline predator at the old quarry track east of Ashbridge","since":{"t… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.accepted.quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.boycarter","about":"f.pc.accepted.quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.huntress_mossback","about":"f.pc.accepted.quest.cull_one_feline_predator_at_the_old_quarry_track_east_of_ashbridge","stance":"knows","source":"witnessed","turn":7,"minute":555} · fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_quarry_agents_ledger_at_the_boundary_stone","s":"pc","p":"accepted_contract","o":"The Quarry Agent's Ledger at the Boundary Stone","since":{"turn":7,"minute":555},"until":null,"visi… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.accepted.quest.the_quarry_agents_ledger_at_the_boundary_stone","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.boycarter","about":"f.pc.accepted.quest.the_quarry_agents_ledger_at_the_boundary_stone","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.huntress_mossba…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]","errand boy[npc.boycarter]","hunter[npc.huntress_mossback]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i take both slips and head out the east gate onto the old quarry track*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* set out for the jobs

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","quote":"i take both slips and head out the east gate onto the old quarry track"}]]
**Engine lines to narrator:** 1. GOES — to the old quarry track east of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The east gate gave onto the cart road under a high white morning, and the guards in its shadow barely looked up from their brazier — one noted the sword at his hip and the fresh plate, and that was all the ceremony a Novice got.

The track ran out of Ashbridge past hayfields still wet at their edges, then climbed gently through thinning scrub toward the grey hills. Traffic thinned with it: a drover with six geese, a sledge loaded with firewood drawn by a stumpy mare, and then nobody. Rooks worked the turned earth of a fallow field. Somewhere upslope a woodpecker hammered and quit, hammered and quit. Twice the road passed places where wolf-sign might have been — a dog trotting a fence line, a sheep fold with new netting on its gate — but nothing crossed his path, and the hour went by on the plain business of walking.

The old quarry track branched off where the ground started to rise, an older, stonier way cut eastward through the scrub. Wheel ruts ran deep in it, and a low heap of tailings showed grey between the gorse a hundred paces on. The morning had warmed. Bittern smell hung off the crushed stone, and the wind came down off the hills in slow pulses.

The boundary stone stood where the notice had promised: a waist-high block set where the track bent around a rise, its carved face worn to a few stubborn letters, a cloth bundle, string-tied, sitting in its shadow.

And down-slope of it, off the track where the gorse thickened, something else. Half-hidden, half-eaten: a draught animal, mule or scrub-pony by the size of it, belly opened, the ground about it dark and well worked. No bird was on it. The flies were.

The wind held steady, coming down the hill. Nothing moved in the gorse.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t16.cloth_bundle","name":"cloth bundle","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge"},"marks":[],"for_que…
**World events:** entity.updated {"id":"npc.clerk_ashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · entity.updated {"id":"npc.boycarter","set":{"at":"loc.ashbridge.guild_hall"}} · entity.updated {"id":"npc.huntress_mossback","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"known":"visited","visited":{"turn":8,"minute":555}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t8.m16.d4.1","s":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","p":"carcass","o":"half-eaten draught animal, mule or scrub-pony, belly opened, off the track down-slope of the boundary sto… · REJECTED quest.progress:quest_goal  · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":615,"text":"the old quarry track east of Ashbridge: {pc}: \"*i take both slips and head out the east gate onto the old quarry track*\"","who":["pc"],"about":[],"witnesses":… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3473,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["\"The Quarry Agent's Ledger at the Boundary Stone\" is NOT READY for turn-in yet: he has not arrived at Boundary stone on the old quarry track since he took the contract. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","atName":"the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside); d0 09:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via mixed):** *i take the cloth bundle and check it*
*HUD:* {"steps":[{"step":"tab-inventory","ok":true}],"looks":null,"problem":null}
*intent:* pick up the ledger bundle

**Plan:** [[{"seq":1,"type":"take","object":"obj.t16.cloth_bundle","qty":null,"quote":"i take the cloth bundle and check it"}]]
**Engine lines to narrator:** 1. TAKES — cloth bundle along.

**Narrator:** The bundle came up light in one hand, string-tied, the cloth a scrap of sacking stained at one corner where it had lain in the damp. Inside, wrapped around a thick board cover, was a tally ledger — squarish, heavy paper, the kind carters keep. The outer pages were smeared with a dried clay thumbprint and one long grease mark, but the binding held.

Alaric turned to the first page. A fair hand, unhurried: *Verrin Hale, agent, Ashbridge cart-road quarries — reckoning book, spring half.* Columns followed, neat as plough furrows — loads out, tonnage, men's names against days worked, deductions for bread and lamp-oil. Three pages in, the handwriting cramped and hurried, as if the last entries had been made standing up.

The wind pushed down off the hill again, and the gorse down-slope moved with it — all of it, the whole thicket, in one slow shrug. The flies kept at the carcass. Nothing else changed.

The stone stood beside him with its worn letters, the track bent away eastward past the rise toward where the tailings showed grey, and the ledger sat solid and real in his hand, string and sacking and all — the forty-five gold, as far as the Guild would care, one step nearer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t16.cloth_bundle","to":{"entity":"pc"}}
**World events:** REJECTED object.new:pc_inventory  · entity+ npc.verrin_hale Verrin Hale · fact.asserted {"fact":{"id":"f.npc_verrin_hale.occupation.52ec79ec.t9","s":"npc.verrin_hale","p":"occupation","o":"quarry agent","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · place.updated {"id":"loc.ashbridge.umland.boundary_stone_on_the_old_quarry_track","set":{},"report":{"by":null,"how":"seen","where":null,"turn":9,"minute":615}} · overreach.noted {"kind":"travel","what":"the reply took Alaric to Boundary stone on the old quarry track without a step of his"} · fact.asserted {"fact":{"id":"f.t9.m18.d7.1","s":"npc.verrin_hale","p":"occupation","o":"quarry agent for the Ashbridge cart-road quarries","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":fals… · REJECTED quest.progress:quest_goal  · REJECTED quest.progress:quest_goal  · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":615,"text":"the old quarry track east of Ashbridge: {pc}: \"*i take the cloth bundle and check it*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"r… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extrac…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to Boundary stone on the old quarry track without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list.","\"The Quarry Agent's Ledger at the Boundary Stone\" is NOT READY for turn-in yet: Agent's tally ledger has not been found. Do not tell it as done or ready; the contract and its goal stay as they are.","\"The Quarry Agent's Ledger at the Boundary Stone\" is NOT READY for turn-in yet: he has not arrived at Boundary stone on the old quarry track since he took the contract. Do not…
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","atName":"the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside); d0 10:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i put the ledger away, draw my sword and head east past the stone, watching the gorse*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head east hunting the cat

**Plan:** [[{"seq":1,"type":"go","to":{"new":"east along the quarry track past the stone"},"quote":"head east past the stone"}]]
**Engine lines to narrator:** 1. GOES — to east along the quarry track past the stone, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The track bent past the stone and ran eastward into rougher country. Wheel ruts gave way to bare stone and then to old cuttings, the rock flanking the way in shoulder-high shelves; gorse and scrub filled every shelf's lip, and the tailings slopes showed pale grey between the slopes of the hill. A good place to lie low, and looking it. Alaric kept his eyes working the gorse as he went — the far side first, then the near, then the dark under the cuttings — and the wind held its slow rhythm off the hill, so that anything upwind of him breathed at him down the track.

The carcass dropped behind. A kestrel put up from a fence post and was gone east. Then the track climbed through a cutting where the hill pinched close, rock on both sides, gorse thick along the top of the left-hand shelf, and the sun fell into the cut and made it warm.

He was halfway through the pinch when the gorse on the left shelf quit moving with the wind.

It moved against it — a slow, single push of stems about thirty paces ahead and above, then stillness, then nothing again. A heartbeat later a smell reached him down the cut, musky and strong like a tomcat carried to the size of a dog.

The stems shifted once more, closer to the shelf's edge this time, and past them, low between the gorse crowns, a shape lay flat and still and watching him: tawny, heavy-shouldered, a long tail laid straight along its body with the last third of it twitching, tip only, the way a cat's does when the rest of it is done waiting. It had a clear line down the slope to the track ahead of him — not behind, ahead — and it lay there choosing.

The cut stood hot and quiet around them both. Thirty paces of broken stone between them, uphill.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +7 (travel) · entity+ mon.creaturefeline_predator_track tawny, heavy-shouldered, long tail twitc creature.… · scene.entered {"id":"mon.creaturefeline_predator_track","band":null} · entity.updated {"id":"mon.creaturefeline_predator_track","set":{"habitat":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.creaturefeline_predator_track","set":{"anchor":"feline","profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","max_hp":30,"atk":10,"def":0,"mdef":0,… · scene.position {"id":"mon.creaturefeline_predator_track","band":"LONG","cover":"partial"} · scene.awareness {"id":"mon.creaturefeline_predator_track","level":"aware"} · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":622,"text":"the old quarry track east of Ashbridge: {pc}: \"*i put the ledger away, draw my sword and head east past the stone, watching the gorse*\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3949,"repaired":false,"deltas":4,"rejected":0,"moves":{"halt":1}}
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","atName":"the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside); d0 10:15 → d0 10:22; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["tawny, heavy-shouldered, long tail twitc*[mon.creaturefeline_predator_track]"]
**Player's next observation:** combat-start is a folded section, so the screen will likely come back before attacks

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** there you are *i draw up short, raise my shield and get ready*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* start the fight with the cat

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "There you are," low, and the cat's ear tipped toward the sound — it heard, and gave nothing else.

The shield came up off his shoulder and settled on his arm, and he planted his feet where the track widened enough to let him. Broken stone under his boots, rock at his back, the shelf and the gorse ahead. The word had come out of him quiet and even, and the cut carried it.

The predator stayed flat a moment longer. Then it rose — not up onto all fours the way a hound would, but fluidly, front paws first, the long body unfolding out of the gorse crowns until it stood broadside along the shelf's lip. Bigger seen whole. Tawny where the light caught it, darker along the spine, a head that was all cheek and jaw and two pale eyes fixed down on him. The tail hung and flicked its tip, unhurried.

It did not charge and it did not withdraw. It padded two steps along the shelf — leftward, keeping the gorse between itself and the track where it could — and stopped, and looked again. Testing, maybe. Working for a line down the slope that was not the one it had.

Wind came down the cut and brought the musk with it, strong now. Thirty paces of rock and broken slope between them, and the cat in no hurry at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.creaturefeline_predator_track","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.creaturefeline_predator_track","level":"aware"} · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":622,"text":"the old quarry track east of Ashbridge: {pc}: \"there you are *i draw up short, raise my shield and get ready*\"","who":["pc"],"about":["mon.creaturefeline_pr… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1230,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","atName":"the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside); d0 10:22 → d0 10:22; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["tawny, heavy-shouldered, long tail twitc*[mon.creaturefeline_predator_track]"]
**Player's next observation:** combat-start is a folded section i need to open first

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** *i open the combat section and ready my attack*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"}],"looks":null,"problem":null}
*intent:* start the fight

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The longsword came clear of the scabbard with a soft rasp and held the morning light along its edge. Shield arm forward, blade angled past its rim, weight dropped into his knees — the stance every drill yard in Duskreach starts with, and the rock close at his back now, the way the Guild clerk had said to keep it.

The cat saw the steel. Its tail stopped flicking.

For a long moment nothing on that shelf moved but the gorse, bending and straightening in the wind around a body that had gone perfectly still. The pale eyes stayed on him, on the shield, then — a slow blink, one and then the other — back to him. Its weight shifted, subtle, onto its hindquarters. Gathered. Not leaving.

The musk hung thick in the cut. Thirty paces of broken stone and slope, and the thing at the top of them coiling by fractions, choosing its moment, working out whether the shield was a wall or a target.

The wind came down again. On the shelf, the gorse swayed — and the cat stood fixed inside the moving stems, all its attention on the blade.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED intent:attack_commitment  · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":622,"text":"the old quarry track east of Ashbridge: {pc}: \"*i open the combat section and ready my attack*\"","who":["pc"],"about":["mon.creaturefeline_predator_track"],… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2324,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["the tawny, heavy-shouldered, long tail twitc has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","atName":"the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside); d0 10:22 → d0 10:22; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["tawny, heavy-shouldered, long tail twitc*[mon.creaturefeline_predator_track]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** *i step up the slope toward it, shield high, and swing as i come in*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":[{"hud":["aim:mon.creaturefeline_predator_track","action:skill:warrior.basic_attack"],"steps":[{"step":"aim:mon.creaturefeline_predator_track","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Feline Predator A is at LONG; Basi…
*intent:* close in and attack the cat

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creaturefeline_predator_track","sprint":null,"quote":"i step up the slope toward it"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.creaturefeline_predator_track","quote":"swing as i come in"}]]
**Engine lines to narrator:** 

**Narrator:** The gorse parted with a crash of stems.

The cat came off the shelf in two long bounds and hit the slope, and it did not stop at the track — it came the last of the way through the air, jaws open, and the shield took the check of it square. Weight slammed through his arm and set his boots skidding in the broken stone; a claw raked past the rim and found the back of his wrist, a hot line of it, before he got his point up and drove it in under the thing's shoulder as its own charge carried it onto the blade.

Steel went deep. The cat tore loose with a sound like a gull's scream and a smell of hot blood, and the two of them reeled apart along the track — it settling onto its haunches a blade's length away, hindquarters under it, and the blood already welling dark on its tawny flank.

Alaric held. Shield high, sword wet to the grip, breath coming hard. The wrist burned where the claw had laid it open, a thin line of red running down under the shield strap.

Blade's length apart they stood, and the cat gathered again — coiling slower now, jaw working, the pale eyes gone fixed on him with something older than hunger in them. The musk of it filled the cut. Blood dripped from its flank onto the stone, tick and tick, and the tail flicked its tip once and stilled.

His turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t13","phase":"ACTIVE","round":0,"order":["mon.creaturefeline_predator_track","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fix… · resource.changed {"id":"pc","resource":"hp","value":82} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1482,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","atName":"the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside); d0 10:22 → d0 10:22; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 82 xp 0 lvl 1; present ["tawny, heavy-shouldered, long tail twitc*[mon.creaturefeline_predator_track]"]
**Player's next observation:** combat panel lists german labels for movement options though my input is english

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** *i put my weight into it and swing hard*
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}
*intent:* finish it with heavy slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.creaturefeline_predator_track","quote":"*i put my weight into it and swing hard*"}]]
**Engine lines to narrator:** 

**Narrator:** He set his boots and put everything behind it — hip, shoulder, both arms — and brought the sword around in a flat, heavy arc.

The cat sprang to meet him and got the blade instead. Steel caught it high in the chest where it was committed and could not turn, bit through, and carried its own momentum onto the edge. The weight of it struck his shield and glanced off, but the swing had already done the work: the cat went past him sideways, hit the slope, and rolled half a turn before it stopped. One hind leg kicked against the stone, twice, and stilled.

Then the cut was quiet. Just wind through the gorse and his own breathing, rough in his ears.

Alaric stood over it a while before he lowered the shield. Blood on the blade, blood down the slope between the rocks, the long tail lying straight with its tip bent against a stone. Bigger dead than it had looked alive.

The wrist throbbed where the claw had opened it, shallow and ugly but not deep. He unwound the strap, checked the line of it, wiped the sword clean on the gorse and sheathed it.

Up the track, the boundary stone stood where he had passed it on the way in, and beyond it the slope fell away toward the broken ground where the half-eaten mule lay in the grass with the flies on it.

In the magic pouch, without his ever having taken the time, the pelt and claws and fangs were already stowed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.creaturefeline_predator_track","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Feline Predator A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:warrior.heavy_slash"} · encounter.ended {"id":"enc.t13","summary":{"defeated":["mon.creaturefeline_predator_track"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":… · object.created {"object":{"id":"obj.loot.feline_predator.pelt.f","name":"F-Rank Feline Predator Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":14,"how":"loo… · object.created {"object":{"id":"obj.loot.feline_predator.claw.f","name":"F-Rank Feline Predator Claw","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":14,"how":"loo… · object.created {"object":{"id":"obj.loot.feline_predator.fang.f","name":"F-Rank Feline Predato…
**World events:** fact.asserted {"fact":{"id":"f.mon.creaturefeline_predator_track.status.t14","s":"mon.creaturefeline_predator_track","p":"status","o":"dead","since":{"turn":14,"minute":622},"until":null,"visibility":"public","importance":0.9,"hard":t… · knowledge.gained {"who":"pc","about":"f.mon.creaturefeline_predator_track.status.t14","stance":"knows","source":"witnessed","turn":14,"minute":622} · memory.recorded {"memory":{"id":"m.enc.t13","turn":14,"minute":622,"text":"Fight at the old quarry track east of Ashbridge: {pc} (Basic Attack, Heavy Slash) vs the tawny, heavy-shouldered, long tail twitc — killed.","who":["pc","mon.cre… · entity.updated {"id":"mon.creaturefeline_predator_track","set":{"looted":"enc.t13"}} · REJECTED quest.progress:quest_goal  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2755,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"The Quarry Agent's Ledger at the Boundary Stone\" is NOT READY for turn-in yet: he has not arrived at Boundary stone on the old quarry track since he took the contract. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","atName":"the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (the old quarry track east of Ashbridge < Ashbridge countryside); d0 10:22 → d0 10:22; gold 30 hp 82 xp 0 lvl 1 → gold 30 hp 82 xp 60 lvl 1; present ["tawny, heavy-shouldered, long tail twitc*[mon.creaturefeline_predator_track dead]"]
**Player's next observation:** —

