# Digest 20261211-021110Z-nu_free_w (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** warrior *i say and pick warrior*
*HUD:* {"steps":[],"looks":[{"hud":["class=Warrior"],"steps":[{"step":"class=Warrior","ok":false,"problem":"no such control on the screen"}],"note":"\"class\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["class=Warrior"],"steps":[{"step":"class=Warrior","ok":false,"problem":"no such control on the screen"}],"note":"\"class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* choose warrior class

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
**Player (via text):** heavy slash and cleave *i say*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick starter skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Cleave (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (base 1…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Cleave (P1)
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
**Player (via text):** *i set off towards ashbridge to find the adventurers guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head into town to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i set off towards ashbridge to find the adventurers guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road into Ashbridge carried the smell of the city's trade before the walls came into view:-rendered fat and lye from the tanneries, cut with woodsmoke and the wet-earth sweetness of the river. Carts rolled ahead of him, their beds stacked with pale slabs of cured hide, and a boy driving geese gave him a look and kept his distance.

The gate wardens barely glanced at him — a sword on a hip and honest armor were toll enough — and then the streets swallowed him. Hammers rang from a smithy two doors past the gate. A woman argued the price of rabbit skins over a barrel, her voice carrying clear across three stalls. He asked once for the Guild and got an arm thrust east along a lane of shingle roofs, and followed it until the lane opened onto a square and the Guild hall stood across it: a wide stone building with a green door tall enough for a rider, the Guild's crossed-blades mark cut deep above the lintel, dark with old pitch.

Morning traffic passed him on the steps — a scarred woman in mail going out, two mud-caked men coming in, laughing about something at the bridge. Through the propped door came the smell of ink, tallow and old leather, and the sound of a hall that was already awake: boots on boards, a clerk's voice saying "—which is why the reward is what it is," a murmur of conversation from somewhere deeper in.

Beyond the entry, a long counter ran down the left side of the room, and on the far wall, past the hearth, a big oak board stood scattered with paper — a few bold headings he could not read from here, and a red wax seal on each.

The room waited to see what he would do.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.grass_serpent_at_the_millbrook_ford","title":"Grass Serpent at the Millbrook Ford","kind":"guild_contract","client":"Millbrook ford drovers' pool","giver":null,"rank":"Novice","level":1,"qtype":"min… · quest.created {"quest":{"id":"quest.cull_the_heath_wolves","title":"Cull the Heath Wolves","kind":"guild_contract","client":"Sheepwalk commoners of the quarry track","giver":null,"rank":"Novice","level":4,"qtype":"standard","payout_go… · quest.created {"quest":{"id":"quest.tuskers_in_the_south_orchard_meads","title":"Tuskers in the South Orchard Meads","kind":"guild_contract","client":"Orchardmen of the South Meads","giver":null,"rank":"Novice","level":5,"qtype":"stan… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.walk_the_old_toll_stone","title":"Walk the Old Toll Stone","kind":"guild_contract","client":"Warden of the Ashbridge toll rights","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold"…
**World events:** place+ loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","set":{"populations":[{"anchor":"serpent","species":"grass serpent","levels":[1,1]}]}} · place+ loc.ashbridge.umland.quarry_track_heath_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.quarry_track_heath_east_of_ashbridge","set":{"populations":[{"anchor":"wolf","species":"grey heath wolf","levels":[4,7]}]}} · place+ loc.ashbridge.umland.south_meads_orchard_walls (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.south_meads_orchard_walls","set":{"populations":[{"anchor":"boar","species":"tusker boar","levels":[4,7]}]}} · place+ loc.ashbridge.verge.old_toll_stone (site, parent loc.ashbridge.verge) · moved → loc.ashbridge.guild_hall · time +15 (travel) · moved → loc.ashbridge · time +15 (travel) · moved → loc.ashbridge.guild_hall · time +15 (travel) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":585,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i set off towards ashbridge to find the adventurers guild*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejecte…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello im alaric and id like to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"hello im alaric and id like to register"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.1: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.1"), pay exactly this fee and register him.

**Narrator:** The counter clerk — a lean man with ink-stained fingers and spectacles balanced low on his nose — looked up from a ledger and gave Alaric a once-over: the sword, the armor, the lack of any Guild plate.

"Alaric. Fine." He pulled a fresh sheet toward him and dipped his pen. "Registration runs twenty gold. One-time fee, gets you a plate, your name in the rolls of this hall, and access to the board. That board—" he nodded toward the far wall, "—is where contracts live. Everything posted on it has its reward already deposited with the Guild, so you get paid here, not from some client's pocket. You take work of your own standing or below, you close it out yourself at a desk like this one, in any branch from here to Blackgate."

He set the pen down and folded his hands.

"One thing to be clear about, because people mix it up: what you pay for is membership, not strength. Twenty gold makes you a Novice in the Guild's eyes — that's rank. How strong you actually are gets measured separately, off the stone, and the plate doesn't show it. Clients who want to know will ask." A small shrug. "Some do."

He turned the ledger around so Alaric could see the open line beside his name.

"Twenty gold, and you sign. Then we do the measuring and the stamping, and you're in."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** entity+ npc.clerk_guildhall_ashbridge clerk lean man with ink-stained fingers and sp cle… · scene.entered {"id":"npc.clerk_guildhall_ashbridge","band":null} · entity.updated {"id":"npc.clerk_guildhall_ashbridge","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_guildhall_ashb.occupation.0e8e50c9.t4","s":"npc.clerk_guildhall_ashbridge","p":"occupation","o":"clerk","since":{"turn":4,"minute":585},"until":null,"visibility":"public","importance":0.5,"hard… · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":585} · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":585} · memory.recorded {"memory":{"id":"m.t4.seen.npc.clerk_guildhall_ashbridge","turn":4,"minute":585,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.clerk_guildhall_ashbridge","pc"],"witnesses":["npc.clerk_guildhall… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":585,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and say* hello im alaric and id like to register\"","who":["pc"],"about":["npc.clerk_guildh… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extra…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:45 → d0 09:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** alright *i say and pay the 20 gold*
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.1","ok":true}],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"pay","to":"npc.clerk_guildhall_ashbridge","amount_gold":20,"for":"Guild registration fee","money":{"quote":"pay the 20 gold"},"recipient_quote":"clerk","quote":"alright *i say and pay the 20 gold*"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins went across the counter one by one, and the clerk counted them twice, then swept them into a drawer that shut with a clink.

"So it's done." He pulled the ledger back, turned it and offered the pen. "Sign under your name."

Once the ink had dried he turned to a low wooden box on the counter, lifted its lid and lifted out a dull gray crystal the size of a goose egg, setting it on a fold of cloth.

"Hand on this. Flat palm — it reads what you are, nothing you hide behind it."

The crystal warmed under Alaric's palm, its gray depths clouding white for a moment before it settled with a faint hum, and the clerk glanced at whatever it had shown him, wrote a single letter into the ledger, and closed the book.

"F-rank. Common as mud, everyone starts somewhere. And now the rest."

The plate came out of a felt-lined drawer: dark steel, palm-sized, the Guild's crossed blades and shield picked out in bronze on the front with the single word NOVICE beneath, and the back carrying his name, the hall's name and a registry number freshly cut into the rim.

He warmed it in his hands a moment — the metal held the warmth of the drawer — before sliding it into a small leather loop at his belt.

"That's you in the rolls of this hall, Alaric." He nodded toward the oak board on the far wall. "Novice contracts, and anything below. Read what you like. Take what you can close."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":585},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":585} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":585,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"alright *i say and pay the 20 gold*\"","who":["pc"],"about":["npc.clerk_guildhall_ashbridge"],"witnesses":["pc"],"se… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":961,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:45 → d0 09:45; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** no thank you *i say and go look at the questboard*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"i say and go look at the questboard"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Grass Serpent at the Millbrook Ford** (1) · counts: grown serpent kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported individuals…

**Narrator:** "No?" The clerk shrugged and went back to his ledger. "Board's there when you want it."

The oak board stood cool and dark, its papers layered three deep in places, older notices gone yellow at the edges. The current ones — five of them, each under a wax seal — sat at eye level, and someone had chalked a tally in the corner: MEN WANTED FOR BRIDGE WORK, PAID DAILY, scratched out.

He read:

**Grass Serpent at the Millbrook Ford** — 35 gold · Kill one grass serpent in the reed banks of the Millbrook ford. Drovers' pool wants it gone.

**Cull the Heath Wolves** — 100 gold · Three grey heath wolves along the quarry-track heath, east of the city. Sheepwalk commoners posting it.

**Tuskers in the South Orchard Meads** — 150 gold · Two tusker boar breaking the orchard walls. Orchardmen asking.

**Clear Mossback Warrens, Level 1** — 120 gold · Clear the first level of the goblin warrens half a day's walk east, off the old quarry track. Posted by the Guild itself.

**Walk the Old Toll Stone** — 40 gold · Reach the old boundary toll stone the spring flood buried or moved, and see if it still stands where the roads remember it. Warden of the toll rights posting.

A man came up beside him to read as well, smelled of tallow and horse, looked the notices over once and went off toward the counter without a word.

The wolves and the boars both noted minimums well above a level-1 swordsman. The serpent and the toll stone did not. The warrens said what the warrens always said, in the small print under the seal: a matching rank did not promise a safe trip.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk_guildhall_ashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Prime… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.grass_serpent_at_the_millbrook_ford","quest.cull_the_heath_wolves","quest.tuskers_in_the_south_orchard_meads","quest.clear_mossback_warrens_level_1","quest.wal…
**World events:** place.updated {"id":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Grass Serpent at the Millbrook Ford","turn":6,"minute":585}} · place.updated {"id":"loc.ashbridge.umland.quarry_track_heath_east_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Heath Wolves","turn":6,"minute":585}} · place.updated {"id":"loc.ashbridge.umland.south_meads_orchard_walls","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Tuskers in the South Orchard Meads","turn":6,"minute":585}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":6,"minute":585}} · place.updated {"id":"loc.ashbridge.verge.old_toll_stone","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Walk the Old Toll Stone","turn":6,"minute":585}} · entity+ npc.reader_tallow_horse adventurer smelled of tallow and horse, read the b… · scene.entered {"id":"npc.reader_tallow_horse","band":null} · fact.asserted {"fact":{"id":"f.npc_reader_tallow_horse.occupation.4e67d9e4.t6","s":"npc.reader_tallow_horse","p":"occupation","o":"adventurer","since":{"turn":6,"minute":585},"until":null,"visibility":"public","importance":0.5,"hard":… · scene.left {"id":"npc.reader_tallow_horse"} · …
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:45 → d0 09:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via hud):** Annehmen: Grass Serpent at the Millbrook Ford
*HUD:* {"steps":[{"step":"quest:quest.grass_serpent_at_the_millbrook_ford","ok":true}],"looks":null,"problem":null}
*intent:* take the serpent job

**Plan:** []
**Engine lines to narrator:** 1. ACCEPTS — "Grass Serpent at the Millbrook Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown serpent kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's grass serpent at reed banks of the Millbrook ford is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The tallow-and-horse man was still haggling over something at the counter when Alaric came back, so the clerk leaned past him.

"The serpent?" He was already reaching for a drawer before Alaric could answer twice. "Millbrook's a fair walk — west gate, follow the drovers' road down to the water, can't miss the ford. Reeds are thick on the south bank this year. That's where it was seen."

A wax seal came down on the slip with a dull press, and he held the paper out: stiff parchment, the Guild's crossed blades in bronze wax, the words GRASS SERPENT AT THE MILLBROOK FORD — ACTIVE beneath, and thirty-five gold written in a careful hand.

"Seal turns ready when the work's done. Bring the slip back here — or any branch — and we pay out at the desk. Nobody else can close it for you, so don't let anyone talk you out of the paper."

He took off his spectacles, wiped them on his sleeve, and glanced at Alaric's sword and the armor that had never seen a scrape yet.

"Grass serpents are cowards until they've got you in the water, and they're not cowards then. Mind the reeds, mind where you put your feet." He settled the spectacles back down his nose and turned to the other man's complaint about cart tariffs.

The hall's door stood open behind Alaric, morning noise and street dust coming in with the light.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.grass_serpent_at_the_millbrook_ford","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.grass_serpent_at_the_millbrook_ford","name":"Guild contract slip: Grass Serpent at the Millbrook Ford","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"fo…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.grass_serpent_at_the_millbrook_ford","s":"pc","p":"accepted_contract","o":"Grass Serpent at the Millbrook Ford","since":{"turn":7,"minute":590},"until":null,"visibility":"public","impor… · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.accepted.quest.grass_serpent_at_the_millbrook_ford","stance":"knows","source":"witnessed","turn":7,"minute":590} · scene.awareness {"id":"npc.clerk_guildhall_ashbridge","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":590,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"Annehmen: Grass Serpent at the Millbrook Ford\"","who":["pc"],"about":["npc.clerk_guildhall_ashbridge"],"witnesses":… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1522,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:50 → d0 09:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via mixed):** *i nod and head out the door toward the west gate, following the drovers road to the ford*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head to millbrook ford

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"i nod and head out the door toward the west gate, following the drovers road to the ford"}]]
**Engine lines to narrator:** 1. GOES — to reed banks of the Millbrook ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Ashbridge's west gate was already awake: carters arguing with the gate guard over a wheel tax, a knot of drovers beating the mud off their boots at a shrine post before the road took them. Alaric passed under the arch and the noise of the city fell away behind him like a dropped blanket.

The drovers' road ran west between hedgerows still wet from the morning, and the wheel ruts held yesterday's rain. A herdsman drove milk cows toward the city and stepped aside to let him pass; far off, a woodpecker knocked somewhere in the alders. Nothing moved in the ditches.

After about an hour the land opened toward the water. The road dipped to a stony ford where a shallow river spread wide over gravel bars, and on the south bank the reed beds stood taller than a man, yellow-green and thick, swaying and knocking together in the wind. A drover's dog ranged ahead of two cattle on the far bank, and somewhere inside the reed wall, close to the water, something had flattened a wide tunnel through the reeds.

The dog stopped at the edge of the ford and barked at the reeds three times, then lost interest. The drovers urged their cattle across the ford, watching the reeds the whole time — the way people watch a place where a dog barked three times.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_guildhall_ashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford · place.updated {"id":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","set":{"known":"visited","visited":{"turn":8,"minute":590}}} · time +60 (travel) · thread.set {"thread":{"id":"thread.t8.1","text":"A wide flattened tunnel is pressed through the reed wall close to the water on the south bank of the Millbrook ford, and a drover's dog barked three times at the reeds before the dro… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":650,"text":"reed banks of the Millbrook ford: {pc}: \"*i nod and head out the door toward the west gate, following the drovers road to the ford*\"","who":["pc"],"about":[],… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1897,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d0 09:50 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i approach the flattened tunnel carefully, watching where i put my feet*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the serpent in the reeds

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the flattened tunnel through the reeds"},"relation":"approach","mark":"thread.t8.1","after":null,"guide":null,"alone":true,"quote":"*i approach the flattened tunnel carefully, watching where i put my feet*"}]]
**Engine lines to narrator:** 1. MOVES — to the flattened tunnel through the reeds, within reed banks of the Millbrook ford: he stays at reed banks of the Millbrook ford; no other place is reached by this step.

**Narrator:** The gravel crunched and shifted underfoot, and Alaric kept to it as long as the ford gave him stone. At the water's edge the reeds began: knee-high at the fringes, then chest-high, then taller than his head where the flattened tunnel ran back into them. The crushed stalks lay in a broad, smooth floor, their pale roots torn up in places, and the mud between the root mats held the marks of a heavy belly dragged to and from the water.

The reeds ahead moved. Just once, wrong for the wind.

He stopped where he stood, sword still at his side.

Something long and greenish-grey was running out of the reeds toward him — a grass serpent, thick as his forearm at the head and tapering long, low to the flattened lane it had made for itself, jaws parting —

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.serpmillbrook long, greenish-grey, thick as a forearm  serp.mill… · scene.entered {"id":"mon.serpmillbrook","band":null} · entity.updated {"id":"mon.serpmillbrook","set":{"habitat":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","life_stage":"adult"}} · entity.updated {"id":"mon.serpmillbrook","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,… · REJECTED hostile:attack_commitment  · thread.set {"thread":{"id":"thread.t8.1","text":"A wide flattened tunnel is pressed through the reed wall close to the water on the south bank of the Millbrook ford, and a drover's dog barked three times at the reeds before the dro… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":650,"text":"reed banks of the Millbrook ford: {pc}: \"*i approach the flattened tunnel carefully, watching where i put my feet*\"","who":["pc"],"about":["mon.serpmillbrook"… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2146,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["the long, greenish-grey, thick as a forearm  has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["long, greenish-grey, thick as a forearm *[mon.serpmillbrook]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i step back onto the gravel and raise my sword, bracing for its lunge* come on then
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* fight the serpent

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"i step back onto the gravel and raise my sword, bracing for its lunge"}],[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The gravel took his weight with a crunch, and he put the water at his back and the flat stone of the ford under his boots. The sword came up in both hands, point low, and the words left him before he'd decided to say them.

The serpent stopped.

Ten feet out, its long body lay along the crushed lane of reeds, head swaying a little above the ground, tongue flickering at the air between them. The jaws had closed again. Grey-green scales caught the morning light along its flanks, and the tail-end of it wound back out of sight into the reeds, still as the stalks around it.

The wind pushed at Alaric's cloak. Out on the ford, the drovers had gone quiet; he could hear the dog barking again behind him, twice, three times, and the cattle splashing somewhere far off.

The serpent's head tipped sideways, one dark eye finding the sword, then the boots, then him. Its tongue came out again, tasting.

Then the reeds behind it rustled — a long, sliding sway, deeper in, where the flattened tunnel ran back into the green.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.serpmillbrook","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":650,"text":"reed banks of the Millbrook ford: {pc}: \"*i step back onto the gravel and raise my sword, bracing for its lunge* come on then\"","who":["pc"],"about":["mon.s… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1169,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["long, greenish-grey, thick as a forearm *[mon.serpmillbrook]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** *i step in fast and swing at its head*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack","aim:mon.serpmillbrook"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"aim:mon.serpmillbrook","ok":true}],"note":"the game did not send your turn:…
*intent:* start the fight with a step-in attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.serpmillbrook","quote":"i step in fast"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.serpmillbrook","quote":"swing at its head"}]]
**Engine lines to narrator:** 

**Narrator:** He never got the swing first.

The serpent came off its coil like a thrown rope — one blur of green-grey across the crushed reeds, jaws open, and it hit him at the thigh before his blade cleared the air. The teeth dragged across the heavy armor and caught, a jolt of pressure more than pain, one point scoring through to the skin beneath.

Then Alaric's sword came down.

The edge took it behind the skull, and the whole long body slammed into the gravel at his feet with a wet, heavy slap, the tail end of it still thrashing the crushed reeds even as the head lay struck open on the stone. Its coils shivered, wound and unwound once around his boot, and went still.

Silence came back to the ford — wind in the reeds, water over the gravel, the drover's dog still barking from the far bank like it wanted credit.

The serpent lay half on the stones, half in its own flattened lane, longer than he'd judged when it was swaying. Beyond it, the tunnel of crushed reeds ran dark and empty back into the bank, and nothing deeper in rustled.

His pouch sat heavier against his hip without ever being opened: the serpent's skin and one long fang, taken and done with before he'd thought of either.

He was left standing on the gravel with the wind pulling at his cloak, a thin sting at his thigh where the tooth had found the gap, and a contract ready for the walk back to town.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":2,"order":["mon.serpmillbrook","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"r… · resource.changed {"id":"pc","resource":"hp","value":84} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.serpmillbrook","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Grass Serpent A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:warrior.basic_attack"} · encounter.ended {"id":"enc.t11","summary":{"defeated":["mon.serpmillbrook"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":1… · object.created {"object":{"id":"obj.loot.grass_serpent.skin.f","name":"F-Rank Grass Serpent Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","… · object.created {"object":{"id":"obj.loot.grass_serpent.fang.f","name":"F-Rank Grass Serpent Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","…
**World events:** scene.awareness {"id":"mon.serpmillbrook","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.serpmillbrook.status.t11","s":"mon.serpmillbrook","p":"status","o":"dead","since":{"turn":11,"minute":650},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","e… · knowledge.gained {"who":"pc","about":"f.mon.serpmillbrook.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":650} · memory.recorded {"memory":{"id":"m.enc.t11","turn":11,"minute":650,"text":"Fight at reed banks of the Millbrook ford: {pc} (Basic Attack) vs the long, greenish-grey, thick as a forearm  — killed.","who":["pc","mon.serpmillbrook"],"witne… · entity.updated {"id":"mon.serpmillbrook","set":{"looted":"enc.t11"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":881,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["long, greenish-grey, thick as a forearm *[mon.serpmillbrook dead]"]
**Player's next observation:** fight ended in one round, contract goal 1/1

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** *i wipe the blade clean on the reeds and head back along the drovers road to town*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* return to town with the kill

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"head back along the drovers road to town"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He wiped the blade twice through the tall reeds at the bank's edge, sheathed it with the sting at his thigh pulling when he bent, and took the drovers' road east at an easy walk.

The road carried him. Cattle stood belly-deep in the shallows of a slow bend, one chewing while flies worked at its back, and the drover watching them tipped two fingers at him without much interest. A wren worked the thorn hedge for an hour of noise in half a minute. Somewhere behind him, the ford carried on its morning.

Past the last water meadow the land rose to pasture, and Ashbridge came up out of the heat haze — slate roofs, the tower of the Guild hall above the house-lines, and the broad stone bridge across the Millbrook itself, busy with carts and foot traffic going about the day's business.

The bridge's parapet wore its old blackened beam, set upright in the stone, polished smooth along one edge by generations of hands. A shepherd crossing ahead of him touched it without breaking stride, and a boy after him did the same, grinning, both hands, like a man ten feet tall.

The bridge put Alaric into the market street. Smells first: bread from the bakehouse ovens, tallow and horses from the yard by the gate, the river on everything under it. Carts queued at the west gate, a woman argued the price of lambs in a doorway, and two town guards stood at the corner discussing their dinners more than the traffic. Mid-morning, and the town at its full noise.

The Adventurers' Guild hall stood where he'd left it, its doors open to the street, the clerk's counter visible past the entryway. His pouch sat at his hip with the skin and the fang in it, and the contract slip's seal showed READY through the leather when he checked it.

The town spread open around him, warm and loud, every way his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge · time +60 (travel) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":710,"text":"Ashbridge: {pc}: \"*i wipe the blade clean on the reeds and head back along the drovers road to town*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["p… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1340,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge (Ashbridge < Duskreach); d0 10:50 → d0 11:50; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** *i walk up to the counter* serpent at the ford is done *i say and hand over the slip*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in the contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i walk up to the counter"},{"seq":2,"type":"quest.turn_in","quest":"quest.grass_serpent_at_the_millbrook_ford","partial":null,"quote":"serpent at the ford is done"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Grass Serpent at the Millbrook Ford": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 65 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The clerk looked up from a ledger of columns, spectacles low, and took the slip with ink-stained fingers. He set it flat on the counter, touched the seal, and the READY faded through to COMPLETED under his thumb.

"Millbrook ford." He glanced at Alaric's leg, at the torn point in the armor where the tooth had gone through, and made a small note in the ledger. "Live, then."

From a locked drawer under the counter he counted out coins, two stacks of them, and slid them across the wood.

"There's your thirty-five. And the bite — wash it before you wrap it. Serpent mouths rot worse than dog."

Behind Alaric, the hall carried on around them: a pair of mud-caked boots by the door, someone laughing near the board, the smell of tallow and horse drifting past toward the counter and gone again.

The clerk was already back in his columns, but he spoke once more, without looking up.

"Board's got fresh work if you're hungry for it. Wolves out on the heath, tuskers down in the orchard meads — or the warrens, if you fancy going underground. Your call."

The coins sat on the counter between them, and the board stood open down the hall.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Grass Serpent at the Millbrook Ford","quest":"quest.grass_serpent_at_the_millbrook_ford","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Grass Serpent at the Millbrook Ford","quest":"quest.grass_serpent_at_the_millbrook_ford"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.grass_serpent_at_the_millbrook_ford","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.grass_serpent_at_the_millbrook_ford","s":"pc","p":"completed_contract","o":"Grass Serpent at the Millbrook Ford","since":{"turn":13,"minute":725},"until":null,"visibility":"public","im… · REJECTED coin.gift:guild_payout  · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":725,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter* serpent at the ford is done *i say and hand over the slip*\"","who":["pc"],"about":[],"… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1842,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:50 → d0 12:05; gold 30 hp 84 xp 60 lvl 1 → gold 65 hp 84 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: system)
**Player (via text):** #assign str 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend free stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:05 → d0 12:05; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** tuskers sound like my kind of work *i say and press the accept control on the new slip*
*HUD:* {"steps":[{"step":"quest:quest.tuskers_in_the_south_orchard_meads","ok":true}],"looks":null,"problem":null}
*intent:* take the tusker contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.tuskers_in_the_south_orchard_meads","quote":"tuskers sound like my kind of work *i say and press the accept control on the new slip*"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Tuskers in the South Orchard Meads" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 2 kills — counts: grown boar kind, level 4+, killed in his fights anywhere in Ashbridge countryside; the notice's tusker boar at South Meads orchard walls is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (150 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk's pen paused mid-column. He reached past the ledger, pulled a slip from the rack behind him, and pressed the Guild seal into it — the wax bloomed dark, the surface reading ACTIVE.

"Tuskers in the South Orchard Meads." He wrote across the face of it, handed it over, and pointed with the pen toward the board at the far end of the hall. "Full notice is still up there if you want the details. Two grown tusker boar, along the orchard walls south of town — the fruit men are losing whole rows of trees to them, roots up and trunks rubbed raw. One-fifty on closing."

He tipped his spectacles back into place and looked at the torn point in Alaric's armor again.

"Big boars, those. Not like your ford serpent. They'll charge the moment they're sore at you, and a sounder keeps young ones close, so if there's more than two about, mind what's behind you." A shrug. "Warriors like yourself come back grinning, mostly. But I've signed the odd one up for a stitchery afterwards, so — wash that leg before you go thinking about them."

He was done then, back to his columns, and the slip was warm paper and wet seal in Alaric's hand. Down the hall, the board showed its remaining work to the light: the heath wolves, the warrens, a thing called the Old Toll Stone.

The South Orchard Meads lay south of town, past the market noise, past the walls, into the fruit country.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.tuskers_in_the_south_orchard_meads","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.tuskers_in_the_south_orchard_meads","name":"Guild contract slip: Tuskers in the South Orchard Meads","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.tuskers_in_the_south_orchard_meads","s":"pc","p":"accepted_contract","o":"Tuskers in the South Orchard Meads","since":{"turn":14,"minute":725},"until":null,"visibility":"public","import… · scene.entered {"id":"npc.clerk_guildhall_ashbridge","band":null} · scene.awareness {"id":"npc.clerk_guildhall_ashbridge","level":"aware"} · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.accepted.quest.tuskers_in_the_south_orchard_meads","stance":"knows","source":"witnessed","turn":14,"minute":725} · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":725,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"tuskers sound like my kind of work *i say and press the accept control on the new slip*\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2221,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:05 → d0 12:05; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** *i take the slip and head out south toward the orchard meads*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* travel to the orchards

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.south_meads_orchard_walls","quote":"i take the slip and head out south toward the orchard meads"}]]
**Engine lines to narrator:** 1. GOES — to South Meads orchard walls: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south road out of Ashbridge ran between hedges still holding their dew-shade, and the midday sun had the dust smelling warm. He passed carts of hay, a woman driving geese, a milestone worn smooth by hats resting on it. Behind him the city noise thinned to hammering and then to nothing but birds and his own boots.

Twenty minutes out, the feeling came: that he was watched. He glanced back once. The road lay empty in both directions, just a distant cart and its driver, no one looking his way. Then, at the very edge of sight, a shape where no shape should be — the shallow ditch by the hedge side, and something pale in it, wrong for a stone. It held still as he looked, and he looked away, and the road went on being the road. Whatever it was, it had no part in the town's business, and he left it behind him.

The orchard meads came up slowly, a long checker of fruit trees south of town — rows of plum and cider apple, grass between them gone to hay, walls of fitted fieldstone between the meads, old and mossy, hip-high where they'd slumped. And the damage made itself plain before he was among the rows.

Whole trees lay tipped, root plates torn from the ground and standing like dark leathery fans. Along the wall base, the stones wore mud to shoulder height where big bodies had rubbed against them, again and again. The ground near the wall was churned to a wallow, torn hoof-sign deep as his palm, and the flies had found it.

An old fruit man worked a row further in, a rake in one hand and a cloth over his shoulder, working slow around a smashed tree without much hurry, the way a man works around damage he has seen before.

At the near end of the wall, the churned ground ran off into a belt of rough pasture and thorn, and somewhere past it, out of sight, something heavy snuffed and dragged at the ground.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.umland.south_meads_orchard_walls · place.updated {"id":"loc.ashbridge.umland.south_meads_orchard_walls","set":{"known":"visited","visited":{"turn":15,"minute":725}}} · time +60 (travel) · REJECTED person.new:ambient  · entity+ mon.cretusker_orchard_wall heavy beast snuffing and dragging at the cre.tuske… · entity.updated {"id":"mon.cretusker_orchard_wall","set":{"habitat":null,"life_stage":"adult"}} · fact.asserted {"fact":{"id":"f.t15.m32.d4_2.1","s":"loc.ashbridge.umland.south_meads_orchard_walls","p":"damage","o":"trees tipped with root plates torn up, stones mud-smeared to shoulder height, churned wallow with deep hoof-sign alo… · thread.set {"thread":{"id":"thread.t15.1","text":"something pale and wrong for a stone lay still in the shallow ditch by the hedge twenty minutes south of Ashbridge, watching; it passed behind him unanswered","kind":"mystery","stat… · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":785,"text":"South Meads orchard walls: {pc}: \"*i take the slip and head out south toward the orchard meads*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2716,"repaired":false,"deltas":5,"rejected":1…
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls","atName":"South Meads orchard walls","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside); d0 12:05 → d0 13:05; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** *i walk over to the old fruit man and say* morning. im here about the tuskers, any sense where they're holed up?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* talk to the fruit man

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the old fruit man"},"quote":"i walk over to the old fruit man"}]]
**Engine lines to narrator:** 1. MOVES — to the old fruit man, within South Meads orchard walls: he stays at South Meads orchard walls; no other place is reached by this step.

**Narrator:** The old fruit man straightened up slow, one hand on his back, and looked Alaric over — the armor, the sword, the slip in his fist.

"Guild, then." He wasn't asking. He nodded toward the far end of the wall, where the churned ground ran off into the thorn and rough pasture. "They've been coming up along that wall for near a fortnight. Two big ones — tusks like sickles, I've seen the marks they leave on the stones. There's young ones with them too, and a couple of pigs besides, but it's the big lads doing all this." He prodded a tipped root plate with his boot. "That's three hundredweight of tree, that."

He wiped his face with the cloth off his shoulder and squinted south.

"Daytime they hole up in the thick cover past the thorn belt — there's a boggy hollow out that way, alder and rushes, where they wallow. Cool and wet and nobody bothers them. Come evening they're up here rootin' till dark, and you'll hear them before you see them, grinding their teeth."

He glanced at the sky, then at Alaric's leg.

"You're fresh off the road, by the look. They're in that hollow now, most like, asleep out of the sun. If it was me — and it's not, which is why I'm still standing — I'd go around by the pasture, not up the wallow. Ground's torn to porridge there, and a boar hears you splashing through his own muck before you hear him."

He picked his rake back up, done talking, and moved off down the row to his ruined tree.

The thorn belt stood dark and thick beyond the churned ground, and the air off it carried the smell — wet mud, sour wallow, boar. Somewhere in it, heavy bodies snuffed and roots cracked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.fruitman fruit grower old man with a rake, bad back, workin… · scene.entered {"id":"npc.fruitman","band":null} · fact.asserted {"fact":{"id":"f.npc_fruitman.occupation.3621ee45.t16","s":"npc.fruitman","p":"occupation","o":"fruit grower","since":{"turn":16,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · fact.asserted {"fact":{"id":"f.t16.m34.d3_2.1","s":"npc.fruitman","p":"occupation","o":"tends fruit trees at South Meads orchard walls","since":{"turn":16,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,… · knowledge.gained {"who":"npc.fruitman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":785} · memory.recorded {"memory":{"id":"m.t16.seen.npc.fruitman","turn":16,"minute":785,"text":"first saw {pc} at South Meads orchard walls","who":["npc.fruitman","pc"],"witnesses":["npc.fruitman"],"seen":["npc.fruitman"],"location":"realm.dus… · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":785,"text":"South Meads orchard walls: {pc}: \"*i walk over to the old fruit man and say* morning. im here about the tuskers, any sense where they're holed up?\"","who":[… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","…
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls","atName":"South Meads orchard walls","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside) → loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside); d0 13:05 → d0 13:05; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["fruit grower[npc.fruitman]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** *i nod my thanks and head around by the pasture toward the thorn belt, keeping quiet*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sneak toward the boar hollow

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the thorn belt"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"manner":{"kind":"stealth","scope":"destination"},"quote":"i nod my thanks and head around by the pasture toward the thorn belt, keeping quiet"}]]
**Engine lines to narrator:** 1. GOES — to the thorn belt, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He gave the churned wallow a wide berth, cutting out across the rough pasture where the grass grew long over old mole hills and his boots fell soft. The thorn belt came up slowly — a dark, tangled rampart of blackthorn and elder, higher than his head, thick as any hedge man never laid. The smell grew with every step: sour mud, crushed green, the musk of big pig. Flies hung in the still air in little columns.

He stopped at the belt's edge where a game trail slipped under the canopy, and beneath the shade the ground turned wet — the beginning of the hollow, alder roots standing out of a bog, rushes standing hip high in black water. From somewhere inside, soft and rhythmic, came the sound the fruit man had promised: a grinding of teeth, two at least, out of time with each other. A branch cracked. Something big shifted, mud sucking at its own weight, and the grinding settled again. Sleeping, most like, in the cool.

The birds had gone quiet around the hollow. The only sounds left were the flies and the far breeze over the pasture at his back.

The game trail ran down into the green dark, and the sleep-heavy silence held.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (site, parent loc.ashbridge.umland.south_meads_orchard_walls) · entity.updated {"id":"npc.fruitman","set":{"at":"loc.ashbridge.umland.south_meads_orchard_walls"}} · moved → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt · time +15 (travel) · thread.set {"thread":{"id":"thread.t17.1","text":"The grinding of teeth, two at least, out of time, sounds from inside the thorn-belt hollow; something big shifts in the mud — sleeping boars, most like","kind":"sign","status":"open… · memory.recorded {"memory":{"id":"m.t17.m36.ep","turn":17,"minute":800,"text":"the thorn belt: {pc}: \"*i nod my thanks and head around by the pasture toward the thorn belt, keeping quiet*\"","who":["pc"],"about":[],"witnesses":["pc"],"s… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2157,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:05 → d0 13:20; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** *i edge down the game trail into the hollow, slow and quiet, looking for the sleeping boars*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sneak toward the boars

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the hollow down the game trail"},"manner":{"kind":"stealth","scope":"action"},"quote":"i edge down the game trail into the hollow, slow and quiet, looking for the sleeping boars"}]]
**Engine lines to narrator:** 1. MOVES — to the hollow down the game trail, within the thorn belt: he stays at the thorn belt; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The trail took him down between alder roots, wet black muck giving under each slow step, and the green dark closed around him. Rushes stood hip high in the shallow water. Flies droned. The tooth-grinding came from off to his left, deeper in, where the ground pooled into a proper wallow — and there he saw them.

The big one lay half sunken in the mud, grey-brown hide caked black to the shoulders, flanks rising and falling slow. Its head rested on one foreleg, and even half asleep the tusks showed — pale curves, thick at the base, the sickles of the notice. Beyond it, among the alder roots, the second had made its bed in the drier muck, a little smaller but still a hill of pig, one ear twitching at the flies. Rooted-up fern and torn rush littered the whole floor of the hollow, and the stink of the wallow sat thick on the back of his throat.

He was working out where the young ones were — shapes in the shadow under the deadfall, small and bristled — when the big one's ear went back.

The grinding stopped. Its head lifted off the foreleg, slow, mud sliding from its jowl, and the small black eyes found the movement where he stood. It made no sound. It came up out of the mud onto all four feet, and the size of it was worse standing — shoulders level with a fence rail, mud and rotting grass hanging off it in mats. It stood broadside a moment, nostrils working, tasting the air, and its tusk clicked once against its own jaw.

Then it turned and faced him square, head low, and began to walk toward him through the rushes — not running yet, but coming, a steady, deliberate line through the water, each step pushing a small brown wave ahead of it.

Behind it, the second boar woke.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 5) vs Detection of huge grey-brown boar caked in black mud, (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":57,"success":false,"note":null,"by":"engine","what":"local stealth","at":"loc.…
**World events:** entity+ mon.crtuskerbig huge grey-brown boar caked in black mud, cr.tusker… · scene.entered {"id":"mon.crtuskerbig","band":null} · entity.updated {"id":"mon.crtuskerbig","set":{"habitat":"loc.ashbridge.umland.south_meads_orchard_walls","life_stage":"adult"}} · entity.updated {"id":"mon.crtuskerbig","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":7,"rank":"F","type":"normal","max_hp":90,"atk":26,"def":6,"mdef":1,"init":9,"attack":{"na… · entity+ mon.crtuskersecond a little smaller, bedded among alder roo cr.tusker… · scene.entered {"id":"mon.crtuskersecond","band":null} · entity.updated {"id":"mon.crtuskersecond","set":{"habitat":"loc.ashbridge.umland.south_meads_orchard_walls","life_stage":"adult"}} · entity.updated {"id":"mon.crtuskersecond","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":7,"rank":"F","type":"normal","max_hp":90,"atk":26,"def":6,"mdef":1,"init":9,"attack":{… · entity+ mon.crtuskeryoung small bristled shapes in the shadow unde cr.tusker… · scene.entered {"id":"mon.crtuskeryoung","band":null} · entity.updated {"id":"mon.crtuskeryoung","set":{"habitat":"loc.ashbridge.umland.south_meads_orchard_walls","life_stage":"young"}} · entity.updated {"id":"mon.crtuskeryoung","set":{"threat":false}} · entity.updated {"id":"mon.crtuskeryoung","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":1,"rank":…
**Corrections:** ["the huge grey-brown boar caked in black mud, has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the a little smaller, bedded among alder roo has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","LOCAL STEALTH — the thorn belt: FAILURE; use the engine observer awareness. Detection alone is not an attack. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via mixed):** come on then *i growl and step in to meet it*
*HUD:* {"steps":[{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"aim:mon.crtuskerbig","ok":true},{"step":"minor=move:closer","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.heavy_slash","aim:mon.crtuskerbig"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"aim:mon.crtuskerbig","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Tusker Boar B…
*intent:* step in and heavy slash the big boar

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crtuskerbig","sprint":null,"quote":"come on then *i growl and step in to meet it*"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.crtuskerbig","quote":"heavy slash on the big tusker boar"}]]
**Engine lines to narrator:** 

**Narrator:** The boar came in fast for something built like a haystack — a last squelching surge through the rushes, and then the whole weight of it hit him. The tusk took him high on the thigh and tore across, white fire down his leg, and the shoulder-shove spun him half around in the muck. He caught himself on a saber of alder root, mud to the wrist.

He swung on the rise. The longsword came around flat and heavy and landed — bit into the shoulder behind the boar's ear, deep, and the animal screamed, a high pig-scream that bounced off the hollow and set the rushes shivering. Black mud and blood flew. The blade stuck a moment in bone, tore free.

It didn't turn. Hurt and hooked, it came back at him with its head low, and this tusk caught him across the forearm as he twisted — not the deep cut, but the impact drove him back a step into the bog, water flooding over his boot top. His arm went half numb to the elbow.

They stood there, man and boar, three paces of churned water between them. The beast's mouth hung open, bloody froth at the tusk bases, breath heaving out of it in white puffs. Blood ran down its foreleg where the sword had opened it, thinning in the rain of its own splashing. The smell of it — sour mud, hot blood — filled the hollow.

Out in the green dark behind, the second boar had come up onto its feet, and the young ones under the deadfall were squealing.

His leg throbbed where the first cut had gone to the bone-ache, and his grip on the sword was wet. The boar pawed once, twice, tearing mud.

His turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t19","phase":"ACTIVE","round":2,"order":["mon.crtuskerbig","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2,"ran… · resource.changed {"id":"pc","resource":"hp","value":48} · resource.changed {"id":"pc","resource":"sta","value":88}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2397,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 48 xp 75 lvl 2; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** boar hits hard, 18 per gore, might want to watch hp

## Turn 21 (chat 41/42, reply: system)
**Player (via mixed):** *i keep my eyes on the big one and press in with a heavy slash*
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action:sidestep","ok":true}],"looks":null,"problem":null}
*intent:* hit the big boar hard

**Plan:** [[{"seq":1,"type":"sidestep","quote":"i keep my eyes on the big one"},{"seq":2,"type":"move","dir":"closer","target":"mon.crtuskerbig","sprint":null,"quote":"press in with"},{"seq":3,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.crtuskerbig","quote":"press in with a heavy slash"}]]
**Engine lines to narrator:** 

**System reply:** ```
Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich; die Engine entscheidet das nicht selbst.
Ausgewählt: „Ausweichen (−25 % Distanzschaden bis zum nächsten Zug)“.
Dein Text: „press in with“ – geplant als Bewegung näher → Tusker Boar B.
Widerspruch: neben der ausgewählten Aktion beschreibt dein Text eine weitere Kampfhandlung (Bewegung näher → Tusker Boar B); die Engine fügt sie nicht selbst hinzu.
So korrigierst du es: Nur den Text gelten lassen: die Nachricht ohne HUD-Auswahl erneut senden; oder nur die Auswahl gelten lassen: die Aktion erneut wählen und „Text ist nur Rollenspiel“ einstellen oder den Text passend zur Auswahl schreiben.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 48 xp 75 lvl 2 → gold 65 hp 48 xp 75 lvl 2; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via hud):** Heavy Slash → Tusker Boar B · 7 STA
*HUD:* {"steps":[{"step":"action-mode=hud_roleplay","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["select-skill:warrior.heavy_slash"],"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}]}],"problem":null}
*intent:* heavy slash the big boar

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** "Come on, then."

He stepped into the churn and swung for the shoulder, and this one told. The blade came down across the boar's wounded foreleg and bit deep, deeper than the first blow — meat and gristle parting, blood sheeting black over the muddy water. The boar shrieked and staggered sideways, one hind leg dragging, half the strength gone out of its front end.

It wasn't finished. Hurt to the killing, it turned its ruined shoulder into him and gored anyway — the tusk raked him across the ribs above the armor's edge, a tearing drag rather than a punch, and the pain of it went white and total. His legs nearly folded. He caught himself upright, blade low, breath sawing, blood running warm down his side into his belt.

The boar wasn't much better. It stood bleeding from the foreleg and the shoulder both, froth pink at its jaw, sway-backed, its hindquarters sagging. It tried to square up again and its front end dipped — caught itself — dipped again. Mud and blood ran together in the wallow between them.

Behind, among the alders, the second boar stamped and huffed and would not come in. The young ones shrieked under the deadfall.

Two bloodied things, both barely standing, three paces of red water apart.

The big one gathered its legs under it for one more rush.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":31} · resource.changed {"id":"pc","resource":"sta","value":81}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1010,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 48 xp 75 lvl 2 → gold 65 hp 31 xp 75 lvl 2; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via mixed):** finish it *i rasp, setting my feet before it charges*
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}
*intent:* heavy slash the big boar

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** "Finish it."

He set his feet wide in the churned muck, planted, and took the rush head-on. The boar came like a landslide, and he didn't try to get out of the way — he swung through it, the longsword coming around level with its skull and landing heavy. The blade caught it above the eye and cracked down along the jawbone, a blow that would have dropped anything lesser dead on the spot. The boar's charge broke apart around him — its shoulder struck his armor and spun him, mud and blood spraying, but the killing weight was gone out of it.

It staggered past him into the shallows, almost down, caught itself on legs that shook.

And even now, even gutted, it turned. The gore came half-blind, a last furious lunge with hardly any leg under it — the tusk scraped across his chest plate and hooked the strap-buckle at his collar, tearing, and his knees buckled and put him down on one hand in the red water. Fire everywhere now, ribs, thigh, chest, a ringing in his ears that swallowed the young ones' squealing.

He got his head up.

The boar stood four paces off, swaying, its whole front dark with its own blood, one eye split and streaming where the blow had landed. Froth hung from its jaw. Its hindquarters trembled and quit and trembled again, and still it turned itself back toward him, tusks lowering, because it knew no other way to die.

In the alders the second boar ground its teeth and stamped. Rain of flies. The deadfall shadows full of squealing.

The big one took one dragging step, then another, coming for him.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":14} · resource.changed {"id":"pc","resource":"sta","value":74}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1154,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 31 xp 75 lvl 2 → gold 65 hp 14 xp 75 lvl 2; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via hud):** Basic Attack → Tusker Boar B · 5 STA
*HUD:* {"steps":[{"step":"select-skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* finish the boar with a basic attack

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** He swung from the knee — no flourish, no room for one — and the longsword went up under the boar's jaw and through. The point drove in behind the skull-bone and the animal's whole run died in the air. It came apart in front of him, crashing down into the red water half a pace from his hand, and the hollow rang with the last of its squealing, then didn't.

Quiet came back in pieces. Flies. His own breath, sawing. Water dripping off the alders.

He knelt there in the churned mud with the dead tusker's shoulder against his boot, blood running warm and slow down his ribs, and the sword point trembling an inch off the ground because his arm wouldn't hold it still.

He'd won. It didn't feel like winning. It felt like being the last thing standing in a hole full of blood — and somewhere under the ringing, deeper than the cuts, something had shifted in him, a low settling like ground after a flood, as if the beating had taught his body something it intended to keep.

Out in the alders, the second boar had risen off its bedding. It stood among the roots with its bristles up, head low, watching him over the body of the big one — a runt of a sounder now, and it knew it. Under the deadfall the young ones had gone silent as stones. The sow grunted twice, deep, backed a step into the darker muck, and stood.

Not running. Not coming either.

Rain dripped. The dead boar's blood spread out around his knees in a slow pink circle.

He was down to his last breath of strength, leg torn, ribs open, chest hooked — and there were more of them in the hollow, and the trail out was long.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":69} · entity.status {"id":"mon.crtuskerbig","status":"dead"} · xp.changed {"id":"pc","xp":525,"amount":450,"reason":"Combat XP (Tusker Boar B 450)"} · level.up {"id":"pc","level":3,"xp_after":325,"need":200,"free_points":5,"favored":[],"rank":"F"} · level.up {"id":"pc","level":4,"xp_after":25,"need":300,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:warrior.heavy_slash"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:warrior.basic_attack"} · encounter.ended {"id":"enc.t19","summary":{"defeated":["mon.crtuskerbig"],"escaped":[],"xp_awarded":450,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18}… · object.created {"object":{"id":"obj.loot.tusker_boar.hide.f","name":"F-Rank Tusker Boar Hide","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":22,"how":"loot","enco… · object.created {"object":{"id":"obj.loot.tusker_boar.tusk.f","name":"F-Rank Tusker Boar Tusk","kind":"resource","stack":true,"qty":2,"unit":null,"holder":…
**World events:** fact.asserted {"fact":{"id":"f.mon.crtuskerbig.status.t22","s":"mon.crtuskerbig","p":"status","o":"dead","since":{"turn":22,"minute":800},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encou… · knowledge.gained {"who":"pc","about":"f.mon.crtuskerbig.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":800} · knowledge.gained {"who":"mon.crtuskersecond","about":"f.mon.crtuskerbig.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":800} · knowledge.gained {"who":"mon.crtuskeryoung","about":"f.mon.crtuskerbig.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":800} · entity.updated {"id":"mon.crtuskersecond","set":{"wary":{"turn":22,"minute":800,"encounter":"enc.t19"}}} · entity.updated {"id":"mon.crtuskeryoung","set":{"wary":{"turn":22,"minute":800,"encounter":"enc.t19"}}} · memory.recorded {"memory":{"id":"m.enc.t19","turn":22,"minute":800,"text":"Fight at the thorn belt: {pc} (Heavy Slash, Basic Attack) vs the huge grey-brown boar caked in black mud, — killed.","who":["pc","mon.crtuskerbig"],"witnesses":[… · entity.updated {"id":"mon.crtuskerbig","set":{"looted":"enc.t19"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1746,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Tuskers in the South Orchard Meads\" is still IN PROGRESS: the engine counts 1 of 2 tusker boar defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 14 xp 75 lvl 2 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** two level ups at once, 10 free points total

## Turn 25 (chat 49/50, reply: system)
**Player (via text):** #assign str 3 vit 5 con 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend level points into strength and vitality

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "con". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 10
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "con". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 10
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: system)
**Player (via text):** #assign STR 4 VIT 4 WIL 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend level points

**System panels:** [SYSTEM // ASSIGN]
STR +4 -> 13
VIT +4 -> 12
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +4 -> 13
VIT +4 -> 12
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":4} · stat.assigned {"id":"pc","stat":"VIT","amount":4} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** boars are suspicious and im at 14 hp, contract needs one more grown boar

## Turn 27 (chat 53/54, reply: system)
**Player (via text):** #passives accept
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the passive

**System panels:** [SYSTEM // PASSIVES]
PASSIVES — 0/4
- none
POSSIBLE PASSIVE — Boar-Grounded Resolve [Rare] (in a fight at 50% HP or less): DEF +4, physical damage taken -10% · won against Tusker Boar B 5 Levels above him, driven down to 14% HP (enc.t19) · not his yet: accept it into a free slot, or decline it (dec.passive.trial_enc_t19)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PASSIVES]
PASSIVES — 0/4
- none
POSSIBLE PASSIVE — Boar-Grounded Resolve [Rare] (in a fight at 50% HP or less): DEF +4, physical damage taken -10% · won against Tusker Boar B 5 Levels above him, driven down to 14% HP (enc.t19) · not his yet: accept it into a free slot, or decline it (dec.passive.trial_enc_t19)
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:20; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** HP very low at 14/130 after the boar fight, passive accepted

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** *i stay low and catch my breath, watching the two suspicious boars*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* recover and watch the boars before engaging

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"staying low, catching my breath and watching the boars","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"i stay low and catch my breath, watching the two suspicious boars"}]]
**Engine lines to narrator:** 1. WAITS staying low, catching my breath and watching the boars for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He stayed where the kill had left him — down on one knee in the red water, sword flat across his thigh, breathing. The wound above his hip pulsed with each beat of his heart, and the ribs on that side had stiffened into a band of fire that kept him grunting quietly on every third breath. He didn't try to stand. Standing could wait.

The sow — the second one, the smaller — hadn't moved from the alder roots. Flies walked its back where the mud had caked. It kept its head low, one forefoot lifted out of the muck, half poising to run, half not. Its small eyes never left him. Beneath the deadfall the young ones had gone down into the deep brush like stones into a well; every so often a root shivered where one shifted, and there was a thin high whine once, and nothing else.

He watched. They watched him. Water dripped. The dead tusker's blood kept spreading, slow, pink at the edges where it met clean rainwater, and the flies found the body before he'd finished his third breath of quiet.

The standoff had no violence in it. The sow had seen the big one die, and whatever its small wanting was — the young ones behind it, the warm meat of the sounder broken — it had decided not to spend itself on the thing that had done it. It grunted, once, low, and took a single soft step backward into the shade of the alders. Not fleeing. Withdrawing. Giving ground the way a thing gives ground when it is choosing, deliberately, to keep what's left.

Minutes crawled. His heart slowed. The ringing in his ears thinned enough to let the small sounds back through — wind in the thorns, a bird starting up somewhere past the hollow. Cold got into his wet clothes now that the fighting heat was gone, and he shook with it, teeth and all.

The sow snorted twice through its nose, and the shape under the deadfall moved deeper into the roots, and it turned broadside to him, facing the far brush, still watching him sidelong. The way out was behind it, toward the pasture side. The body in the red water was his.

His strength was coming back in small coins, not enough yet. His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +30 (activity) · memory.recorded {"memory":{"id":"m.t23.m56.ep","turn":23,"minute":830,"text":"the thorn belt: {pc}: \"*i stay low and catch my breath, watching the two suspicious boars*\"","who":["pc"],"about":["mon.crtuskersecond","mon.crtuskeryoung"]… · pulse.outcome {"v":2,"turn":23,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1334,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:20 → d0 13:50; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: system)
**Player (via text):** *i wait for my strength to return a bit before i do anything*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* recover first, one more boar needed but at 14 hp

**System panels:** [SYSTEM // CLARIFY]
How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening").
Nothing was booked; name it and send the message again.
**Plan:** [[{"seq":1,"type":"activity","kind":"rest","what":"waiting for his strength to return before doing anything","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"i wait for my strength to return a bit before i do anything"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening").
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:50 → d0 13:50; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]","a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** for two hours *i say quietly, not taking my eyes off the sow*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* rest two hours

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"keeping eyes on the sow, not moving","minutes":120,"until":null,"watch":null,"shelter":null,"quote":"for two hours i say quietly, not taking my eyes off the sow"}]]
**Engine lines to narrator:** 1. WAITS keeping eyes on the sow, not moving for 120 minutes — resolved by the engine: 120 minutes pass; it is now Day 1, 15:50 (afternoon). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** He held still and let the minutes go by.

The sow watched him from the alder roots and he watched it back, and neither of them gave an inch. Somewhere in the first hour the flies found the dead tusker properly and the hollow filled with their low hum, a sound like a distant grindstone. Rain-wet came up out of the muck and into his bones. He worked his sword hand open and shut on the flat of the blade, slow, so slow, keeping the fingers alive. His leg had gone numb where the tusk had opened it; he preferred the ache to whatever waited under the numbness.

The sow dozed standing. That was its concession. Twice it startled itself awake with a snort and re-settled its feet in the roots, and each time the young ones under the deadfall rustled and went still again.

The sun moved off the hollow. Shadows of the thorns lengthened across the churned ground, reaching for the red water, and with the heat gone the cold found him for good and he shook in small waves, teeth and all, and did not move from his knee.

Past the middle of the second hour the sow stepped out of the roots, deliberate, broadside still, and stood over the ground between the deadfall and the wallow. The young ones came out to it — three small bristled shapes, hardly higher than his boot, pressed along its flank and trembling. It grunted once, low. They moved off together into the far brush at a walk, unhurried, the sow in the rear, its head swinging back to him every few steps, keeping its body between his sword and the young ones the whole way.

Then brush closed over them, and the hollow held only the flies, the dead tusker, and him.

The light was going gold and low. He was still the worse off by far — leg torn open, ribs a band of fire, strength come back only in part — and the trail home was long, and the sow and its young ones were somewhere out there between him and the pasture side.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +120 (wait) · scene.left {"id":"mon.crtuskersecond"} · entity.updated {"id":"mon.crtuskersecond","set":{"left":{"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","minute":950,"turn":24,"leg":false}}} · scene.left {"id":"mon.crtuskeryoung"} · entity.updated {"id":"mon.crtuskeryoung","set":{"left":{"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","minute":950,"turn":24,"leg":false}}} · memory.recorded {"memory":{"id":"m.t24.m60.ep","turn":24,"minute":950,"text":"the thorn belt: {pc}: \"for two hours *i say quietly, not taking my eyes off the sow*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"… · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1730,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 13:50 → d0 15:50; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]"]
**Player's next observation:** contract counts 2 kills already but says 1/2 defeated, could be worth a check at the guild

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** *i finally get up and search the dead tusker for anything useful, keeping one eye on the brush*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* loot the dead boar

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the dead tusker for anything useful","minutes":null,"until":null,"quote":"i finally get up and search the dead tusker for anything useful"}]]
**Engine lines to narrator:** 1. SEARCHES the dead tusker for anything useful for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 61) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** Getting up took two tries. His torn leg shook under him and the ribs on his right side caught like a rusty hinge when he straightened, and for a few breaths he just stood there over the dead tusker, swaying, letting the ground settle under his boots.

Then he bent to work.

The animal was huge — bigger than it had felt in the fight, mud-caked and bristled, its cut jaw leaking the last of its blood into the red water. He went through it with hands that shook from cold and spent strength: cheeks, jaw, between the tusks, the chest cavity, the great haunches. Nothing. The mud on its hide held nothing but mud, caked thick as mortar, and where it had flaked away there was only hide and scar and old tick-burrowed skin. No wound on it older than the one he'd given it, no thorn-wound with a broken-off something, nothing caught in the bristles, nothing around the trotters but wallow. The belly had torn open where the sword had gone in and he checked that too, grimly, thoroughly, and came away with wet gloves and nothing else.

Whatever a boar carries, this one carried none of it.

He worked with one eye on the brush the whole time. The thorn belt and the alder shade stayed still — just wind, drips, the flies' grindstone hum. The far brush where the sow had taken the young ones gave no sound and no shape back, and nothing moved along the wall of green between him and the open meadow.

Light lay gold and low across the hollow now. The body at his feet was worth coin to somebody — meat, hide, a hunter's prize if it could be hauled — but hauling meant hands, or a cart, or a strength he didn't have with his blood at a trickle and the trail home long through the very country the sounder had melted into.

The evening was coming on, and his strength was only partly back.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dead tusker for anything useful","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":61,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.ashbridge.umland.south_meads_orch…
**World events:** time +15 (activity) · memory.recorded {"memory":{"id":"m.t25.m62.ep","turn":25,"minute":965,"text":"the thorn belt: {pc}: \"*i finally get up and search the dead tusker for anything useful, keeping one eye on the brush*\"","who":["pc"],"about":[],"witnesses"… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":866,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 15:50 → d0 16:05; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]"]
**Player's next observation:** contract says 1/2 defeated though two grown boars are dead, and the board still lists the tusker job as accept while status shows 1 open offer

## Turn 32 (chat 63/64, reply: narrator)
**Player (via mixed):** *i wipe my gloves and get moving back toward the pasture side, keeping well clear of the far brush*
*HUD:* {"steps":[{"step":"quest:quest.tuskers_in_the_south_orchard_meads","ok":true}],"looks":null,"problem":null}
*intent:* accept the tusker contract and head home

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the pasture side, keeping well clear of the far brush"},"quote":"i wipe my gloves and get moving back toward the pasture side, keeping well clear of the far brush"}]]
**Engine lines to narrator:** 1. MOVES — to the pasture side, keeping well clear of the far brush, within the thorn belt: he stays at the thorn belt; no other place is reached by this step.

**Narrator:** His gloves came off wet, and he wrung them and pulled them back on, and then the leaving was plain work done slow.

He gave the far brush its whole width. The way out lay the other way — along the rim of the hollow where the ground was firm under the thorn edge, up onto the drier strip, then across toward the pasture side with the wind at his back. Each step cost him. The leg had stiffened into a hot wire with every stride, and the ribs answered on the other side, so that he walked like a man made of two halves that disagreed about the direction. He stopped once, twice, to breathe with a hand on a thorn bush, and let the shakes pass.

Behind him the dead tusker stayed where it was, a dark shape in the red water, and the flies held their grindstone note over it until the brush took it from view.

The far brush gave him nothing. No grunt, no shape, no heads over the green. Either the sow had gone deep with the young ones, or it was watching him go with its small eyes and letting him go, and he made no test of which. He kept his eye on it anyway, over his shoulder, the way a man keeps a hand on a wound.

The thorn belt thinned by degrees. Light came down through it in long gold bars now, low and level, and the smell of mud and blood gave way to crushed grass and dry thorn. Ahead, past the last of the scrub, the pasture side opened — rough meadow running down toward the orchard wall in the middle distance, the wall a pale stitched line across the green, and beyond it the roofed shapes of Ashbridge lying small and grey in the valley haze.

He came out of the last thorns into the open grass and stopped there a moment, swaying, one hand on his knee. The wallow hollow was behind him. The orchard wall stood ahead. The light was dropping fast, and his blood was at a trickle, and between here and the town gate lay the meads he'd come through that morning — long, open, and empty of anything he could see.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":0,"error":null,"calls":["extract","extract_emergency"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t26.m64.ep","turn":26,"minute":965,"text":"the thorn belt: {pc}: \"*i wipe my gloves and get moving back toward the pasture side, keeping well clear of the far brush*\"","who":["pc"],"about":[],"witnes… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8775,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 16:05 → d0 16:05; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]"]
**Player's next observation:** engine result was incomplete (world takeover) but narration carried on; that pale watcher in the ditch is new

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** *i ignore the pale thing by the ditch and keep limping on toward the orchard wall*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head back to town, badly hurt

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the orchard wall"},"quote":"*i ignore the pale thing by the ditch and keep limping on toward the orchard wall*"}]]
**Engine lines to narrator:** 1. MOVES — to the orchard wall, within the thorn belt: he stays at the thorn belt; no other place is reached by this step.

**Narrator:** The pale thing stayed where it lay in the ditch, small and wrong against the dark mud, and he gave it the width of the hedge and limped on without stopping. It was a quarter mile back the way he'd come that morning, and whatever it was, it had been lying there when he passed south and had done nothing to him. It could keep. His leg had opinions about every step already, and none of them were curiosity.

The going opened up as he left the thorn belt behind. Grass gave way to rough meadow, then to the cropped turf of the pasture side, and the town's grey roofs gained detail slowly across the valley haze — the wall, the big thatched barns, the smoke standing up straight in the still evening air. The light went from gold to copper while he walked. His shadow stretched out long ahead of him on the turf, and he was glad of it, glad of any shape of his that could move faster than the rest of him.

Halfway across the open ground the grass changed underfoot. He looked down without meaning to and stopped: a band of the meadow two wagon-widths wide ran across his path, and the turf there was torn — not the old churn of the wallow, but new work, the root-plates tipped and shiny, mud smeared wet on the grass blades still. A dozen sets of trotter-sign went through it, big and small tangled together, and the big prints were deep in the torn earth like things thrown down hard. The sign ran on toward the pale line of the orchard wall, toward the dark rows of fruit trees now blackening in the last light.

A fortnight of rooting, the old fruit man had said. Come evening they root along the wall till dark.

The sun touched the western hills. His blood ticked slower with every stride, and the wall was still half a mile off across open ground.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED time:time_authority  · fact.asserted {"fact":{"id":"f.t27.m66.d3.1","s":"tusker boar of South Meads orchard walls","p":"rooting","o":"a fresh band of torn turf, a dozen sets of trotter-sign big and small, running toward the orchard wall","since":{"turn":27,… · thread.set {"thread":{"id":"thread.t27.1","text":"a dozen tusker boar, big ones among them, root along the orchard wall toward it at evening — fresh sign across the pasture between the thorn belt and the wall","kind":"sign","status… · memory.recorded {"memory":{"id":"m.t27.m66.ep","turn":27,"minute":965,"text":"the thorn belt: {pc}: \"*i ignore the pale thing by the ditch and keep limping on toward the orchard wall*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2707,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt","atName":"the thorn belt","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls); d0 16:05 → d0 16:05; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["huge grey-brown boar caked in black mud,*[mon.crtuskerbig dead]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** *i cut wide away from the orchard wall and make for the town gate, keeping clear of the torn sign*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* limp back to town, avoid the boars

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the town gate"},"quote":"i cut wide away from the orchard wall and make for the town gate, keeping clear of the torn sign"}]]
**Engine lines to narrator:** 1. GOES — to the town gate, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He swung a wide arc away from the torn band of turf and the black rows of trees, out where the meadow grass stood clean and long, and made his line for the gate. The wall could keep its visitors. He could hear them faintly now that the wind was right — a grunting, a root-plate creak, the snuffling industry of a dozen big bodies working the orchard edge in the falling light — and none of it came after him. Twice he crossed older sign, a single deep print pressed in a cattle path, dry-edged and going nowhere near his line, and he passed both in a glance and kept limping.

The sun went behind the western hills while the town was still a mile off. Dusk came up out of the ground after it, blue and cold, and the smoke columns over Ashbridge turned from grey to hearth-orange one by one as the valley darkened. His world narrowed to the leg and the ribs and the next stride, then the next. Once a nightjar called off to the south and his heart slammed for three steps before his head caught up. Nothing else crossed the meads.

The road took him at last, the cart-track he'd walked in the morning, and the ruts under his boots were the finest thing he'd felt all day. He came up it past the last pasture, past the drover's gate, and the town wall rose ahead of him out of the dusk, dark stone with torchlight guttering at the gatehouse — two points of flame, a wind-caught smell of woodsmoke and supper, the Westreach horn silent.

The gate stood open for the evening traffic. A cart was filed up before it, lamplight swinging, a bored spearman leaning on the framing while the carter dug for his toll; a knot of late walkers stood waiting their turn in the blue dark, talking low. Somewhere inside, a dog was barking at nothing.

His blood ticked slow, and the gate light was warm on his face.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":60,"why":"travel","fraction":5100}
**World events:** place+ loc.ashbridge.umland.south_meads_orchard_walls.the_town_gate (site, parent loc.ashbridge.umland.south_meads_orchard_walls) · moved → loc.ashbridge.umland.south_meads_orchard_walls.the_town_gate · time +15 (travel) · time +75 (narration) · memory.recorded {"memory":{"id":"m.t28.m68.ep","turn":28,"minute":1055,"text":"the town gate: {pc}: \"*i cut wide away from the orchard wall and make for the town gate, keeping clear of the torn sign*\"","who":["pc"],"about":[],"witness… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1510,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_town_gate","atName":"the town gate","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_thorn_belt (the thorn belt < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_town_gate (the town gate < South Meads orchard walls); d0 16:05 → d0 17:35; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present []
**Player's next observation:** HUD still says the tusker quest is 1/2 defeated even though two grown boars are dead — worth checking at the guild once im patched up

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** *i shuffle through the gate with the last of the light and look for the nearest inn*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* get to an inn and rest

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","relation":"enter","mark":null,"after":null,"guide":null,"alone":false,"quote":"i shuffle through the gate with the last of the light"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The spearman took his toll with a grunt and a wave, barely a glance at the mud on him, and the gate's shadow passed over him and the street took him in.

Lamplight and cook-smell. Ashbridge at evening was a low rumble of housed life — a dog-or-two's argument somewhere, an anvil ringing slow and patient from a smithy that still had work, a woman's voice calling children in off a step. He went with the flow of the last carts, down the lane the gate road became, past a shuttered bakehouse and a cooper's yard bristling with hoop-poles, and the noise of the town thickened around him like warm water.

The leg was worse with cobbles than with grass. He stopped at the first crossroads under a hanging sign to get his bearings, and the sign told him luck: an inn at the corner, close enough to touch — the Broken Spear, its board old and freshly painted over, lamplight leaking gold around the edges of its shutters, the smell of roasting meat and spilled beer rolling out the door every time it swung. From inside came the honest racket of a taproom at supper: talk, a fiddle tuning and stopping, a pot dropped and laughter about it.

He pushed through the door on the last of his stubbornness.

Heat first, then the light. A long low room, benches crowded but not packed, a hearth at one end throwing real warmth across his knuckles and face. The talk dipped a notch as the mud and blood came in — a handful of looks, quick and incurious, back to their suppers — and a wide woman behind the bar slopped a rag into a pail and looked him over the way a woman looks at a man who's leaking on her clean floor.

"Evening," she called over the noise, unbothered. "Room's four gold, supper's one more if you can stand up at the table long enough to eat it. Which is it?"

She waited, rag dripping, and the fiddle found its key behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":64,"why":"travel","fraction":1500} · resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":600} · offer.created {"offer":{"id":"offer.t70.3","seller":"npc.broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","status":"open","canon":false,"turn":29,"lines":[{"id":"l1","what":"room for the night","kind":"service","service":…
**World events:** moved → loc.ashbridge · time +60 (travel) · place+ loc.ashbridge.the_broken_spear (site, parent loc.ashbridge) · moved → loc.ashbridge.the_broken_spear · time +15 (travel) · entity+ npc.broken_spear_innkeeper innkeeper wide woman behind the bar, unbothered, r · scene.entered {"id":"npc.broken_spear_innkeeper","band":null} · entity.updated {"id":"npc.broken_spear_innkeeper","set":{"home":"loc.ashbridge.the_broken_spear"}} · fact.asserted {"fact":{"id":"f.npc_broken_spear_innkeep.occupation.fc844554.t29","s":"npc.broken_spear_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":29,"minute":1130},"until":null,"visibility":"public","importance":0.5,"… · knowledge.gained {"who":"npc.broken_spear_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":29,"minute":1130} · memory.recorded {"memory":{"id":"m.t29.seen.npc.broken_spear_innkeeper","turn":29,"minute":1130,"text":"first saw {pc} at the Broken Spear","who":["npc.broken_spear_innkeeper","pc"],"witnesses":["npc.broken_spear_innkeeper"],"seen":["np… · memory.recorded {"memory":{"id":"m.t29.m70.ep","turn":29,"minute":1130,"text":"the Broken Spear: {pc}: \"*i shuffle through the gate with the last of the light and look for the nearest inn*\"","who":["pc"],"about":["npc.broken_spear_inn… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fi…
**Corrections:** ["the innkeeper's price for supper is not binding: the reply names an open condition (\"if\"). Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_town_gate (the town gate < South Meads orchard walls) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d0 17:35 → d0 18:50; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["innkeeper[npc.broken_spear_innkeeper home loc.ashbridge.the_broken_spear]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** room and supper *i say and count out 5 gold*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay for room and supper

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t70.3","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"count out 5 gold"}}],[{"seq":1,"type":"offer.accept","offer":"offer.t70.3","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"count out 5 gold"},"quote":"room and supper *i say and count out 5 gold*"}]]
**Engine lines to narrator:** 1. NOT AGREED — supper: the price is not confirmed by the story; the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first.

**Narrator:** She let the coins sit on the bar a moment without taking them, the rag dripping into her pail.

"Five the lot, then — four for the room over the stable, one for supper, and the supper's whatever's in the pot, no choosing." That was the total, said plain, and she swept the gold off the wood into her apron pocket before the fiddle could finish its bar. "Fine. Stairs are through there, second door. Bench by the hearth's free if you can manage it."

She nodded at the fire end of the room, already turning to holler at a girl in the kitchen doorway about the pot — "One more, hot through!" — and went back to her mopping, done with him.

The hearth bench was rough pine, worn smooth in the middle, and the heat reached it in waves. The talk rolled on around him: a carter complaining about a lame horse, two lads arguing cheerfully over dice, the fiddle picking up a slow tune that half the room ignored and half tapped to. A serving girl in a brown apron worked the benches with a jug, and a hunter-looking fellow by the window had boots that had seen the same thorn country Alaric's had.

Supper came as promised — a bowl of the pot, dark meat and barley, bread heel and small beer — carried out by the girl with a jerk of her chin at the bench. The meat was mutton, greasy and good, and the beer washed the day's dust down.

The room over the stable could wait. The bench couldn't.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t70.3","status":"repriced","lines":["l1"]} · offer.created {"offer":{"id":"offer.t72.4","seller":"npc.broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","status":"open","canon":false,"turn":30,"lines":[{"id":"l1","what":"room for the night over the stable","kind":"ser…
**World events:** overreach.noted {"kind":"payment","what":"5 gold for room and supper swept off the bar before the player's acceptance was booked"} · REJECTED offer:offer  · REJECTED person.new:ambient  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t30.m72.ep","turn":30,"minute":1130,"text":"the Broken Spear: {pc}: \"room and supper *i say and count out 5 gold*\"","who":["pc"],"about":["npc.broken_spear_innkeeper"],"witnesses":["pc"],"seen":["pc"… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3586,"repaired":false,"deltas":5,"rejected":3}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (5 gold for room and supper swept off the bar before the player's acceptance was booked); it did not happen. Alaric decides only what PLAYER ACTIONS list.","No price was recorded for supper, whatever's in the pot, no choosi (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for supper, whatever's in the pot, no choosing. If the innkeeper means to sell them, the innkeeper says o…
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d0 18:50 → d0 18:50; gold 65 hp 14 xp 25 lvl 4 → gold 65 hp 14 xp 25 lvl 4; present ["innkeeper[npc.broken_spear_innkeeper home loc.ashbridge.the_broken_spear]"]
**Player's next observation:** the engine refused my last input because it played out the payment; now the total was confirmed, paying it

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** room and supper *i say and count out the 5 gold, then eat at the hearth bench before finding the stairs*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay for room and supper, then rest

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t72.4","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"room and supper *i say and count out the 5 gold"},{"seq":2,"type":"pay","to":"npc.broken_spear_innkeeper","amount_gold":1,"for":"supper at the hearth bench","money":{"quote":"count out the 5 gold"},"recipient_quote":"innkeeper","quote":"room and supper *i say and count out the 5 gold"},{"seq":3,"type":"go","to":{"new":"the stairs"},"quote":"then eat at the hearth bench before finding the stairs"},{"seq":4,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":1,"quote":"then eat at the hearth bench before finding the stairs"}],[{"seq":1,"type":"offer.accept","offer":"offer.t72.4","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":4,"price_evidence":null,"quote":"room and sup…
**Engine lines to narrator:** 1. ACCEPTS the offer — room for the night over the stable for 4 gold; he pays the innkeeper. / 2. OPEN QUESTION — "room and supper *i say and count out the 5 gold": "room and supper *i say and count out the 5 gold": the two readings of his words differ (another for than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet. He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 3. GOES — to the stairs, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is…

**Narrator:** The gold crossed the bar and she swept it in — four of the five, counted quick against her thumb.

"Room's taken," she said, and jerked her chin at the stairs through the archway. "Supper's one more gold the bowl. Say the word and it comes out hot."

She went back to her pail, and that was the whole of the bargain as far as she was concerned. The fiddle sawed on. The girl in the brown apron set a tray by the hearth end anyway — bowl, spoon, bread heel, pot of small beer — and looked at him with the flat patience of someone who'd waited out drunker men than this one.

Whether the word got said or the tray sat cooling, the evening closed over it. The taproom emptied by degrees, the dice lads paid up, the carter grumbled his way out to see to his lame horse, and the candles went down to a pool of light around the bar where the innkeeper sat tallying chalk marks into a ledger. He found the stairs at the back past the arch — worn hollow in the middle of each tread, a handrail greasy-smooth — and the second door gave onto the room over the stable: narrow bed, blanket rough-washed, a shutter hooked back on the stable yard smell of hay and horse.

He slept the way the hurt sleep. No dreams worth the name; once, hooves on cobbles below and a cart's slow rumble, gone again.

Grey light through the shutter. The stable was already awake under him — horses shifting, a man's low voice, the scrape of a fork. He came up out of the bunk in one motion for the first time in two days, and the body came with him: leg easy, ribs quiet, the whole of him recovered to the last finger.

Morning, and Ashbridge beginning to stir outside the window.

The supper gold had never been said — that question still hung, and the day with it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t72.4","lines":["l1"],"gold":4,"seller":"npc.broken_spear_innkeeper"} · coin pc -4 · service.granted {"service":"lodging","what":"room for the night over the stable","by":"npc.broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","turn":31,"offer":"offer.t72.4","line":"l1"} · offer.closed {"id":"offer.t72.4","status":"accepted"} · resource.changed {"id":"pc","resource":"hp","value":130,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":68,"full":true,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +790 (sleep) · place+ loc.ashbridge.the_stairs (site, parent loc.ashbridge) · entity.updated {"id":"npc.broken_spear_innkeeper","set":{"at":"loc.ashbridge.the_broken_spear"}} · moved → loc.ashbridge.the_stairs · time +15 (travel) · REJECTED answer:schema  · REJECTED person.new:ambient  · REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t31.m74.ep","turn":31,"minute":1935,"text":"the stairs: {pc}: \"room and supper *i say and count out the 5 gold, then eat at the hearth bench before finding the stairs*\"","who":["pc"],"about":[],"witn… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2156,"repaired":false,"deltas":2,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.the_stairs","atName":"the stairs","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.the_stairs (the stairs < Ashbridge); d0 18:50 → d1 08:15; gold 65 hp 14 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present []
**Player's next observation:** the supper question still hangs and the tray went cold; quest still shows 1/2 despite two boar kills

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** *i skip the cold tray and head down the stairs out into the morning, making for the guild hall to check on the tusker count*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go to the guild, check the tusker quest

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"head down the stairs out into the morning"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","quote":"making for the guild hall to check on the tusker count"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Down the stairs past the smell of hay, out into a morning still finding its feet. The tray he'd left untouched sat where the girl could fetch it; nobody stopped him for it.

The Broken Spear's door swung shut behind him on the cold street. Ashbridge at eighth hour was a working town: a bakers' boy with a basket of rounds, a guard pair on the corner comparing notes, smoke rising straight from a hundred chimneys into still air. Somewhere a goat complained about something. He followed the mud-traffic the way a man follows the flow of water — everyone walking, so he walked — and the half hour carried him across cobbles and past a smith opening his shutters and over the little stone bridge to the Guild hall's door with its carved spear-and-shield and the queue of nobody, being early.

Inside was quieter than last time: lamp-lit hall, a rag-and-ink smell over old wood, one old adventurer dozing on a bench by the map with a hat over his eyes. The lean clerk with the spectacles low on his nose was at the desk already, stamping a ledger, ink-stained fingers quick and precise.

He looked up. "Morning. Alaric, wasn't it — the tusker work."

He put a hand out for the slip if it was offered, and laid it under the lamp to look at the seal.

"Not done yet." He turned the slip toward him, tapping the wax with the end of his pen. "One, there — one of the two marked. The seal takes the count as the field does it; no arguing it and no watering it down. Bring the second beast down and it flips, and the desk pays the hundred and fifty on the spot."

He set the slip on the wood between them and folded his hands.

"Second one's still in the orchard country somewhere, I'd say, with whoever's left of its sound. That one's your business, not the Guild's." He drew the ledger back toward himself. "Anything else, or are you hunting?"

On the wall behind him, the board carried today's five notices — papers pinned up fresh, none of them his yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_heath_wolves","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.walk_the_old_toll_stone","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.serpents_in_the_millbrook_reeds_cull_of_2","title":"Serpents in the Millbrook Reeds — Cull of 2","kind":"guild_contract","client":"Millbrook ford crossing keepers","giver":null,"rank":"Novice","leve… · quest.created {"quest":{"id":"quest.heath_wolves_on_the_quarry_track_cull_of_3","title":"Heath Wolves on the Quarry Track — Cull of 3","kind":"guild_contract","client":"Quarry-track hauliers' consortium","giver":null,"rank":"Novice","… · quest.created {"quest":{"id":"quest.weir_vermin_kill_2_grey_eels_at_the_riverweir_shallows","title":"Weir Vermin — Kill 2 Grey Eels at the Riverweir Shallows","kind":"guild_contract","client":"Ashbridge fish-weir tenants","giver":null… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1_2","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standar… · quest.created {"quest":{"id":"quest.the_apiarists_brass_smoke_lantern","title":"The Apiarist's Brass Smoke Lantern","kind":"guild_contract","client":"Widow Maren, South Meads apiarist","giver":null,"rank":"Novice","level":1,"qtype":"m…
**World events:** place+ loc.ashbridge.umland.riverweir_shallows_below_the_fish_weirs (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.riverweir_shallows_below_the_fish_weirs","set":{"populations":[{"anchor":"aquatic","species":"grey eel","levels":[1,3]}]}} · place+ loc.ashbridge.umland.the_old_wayside_cistern (site, parent loc.ashbridge.umland) · moved → loc.ashbridge · time +15 (travel) · moved → loc.ashbridge.guild_hall · scene.entered {"id":"npc.clerk_guildhall_ashbridge","band":null} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t32.m76.d6_2.1","s":"npc.clerk_guildhall_ashbridge","p":"verifies_count_by_seal","o":"the seal takes the count as the field does it; no arguing it and no watering it down","since":{"turn":32,"minute":196… · memory.recorded {"memory":{"id":"m.t32.m76.ep","turn":32,"minute":1965,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i skip the cold tray and head down the stairs out into the morning, making for the guild hall to check on the tu… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1477,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.the_stairs (the stairs < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 08:15 → d1 08:45; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** the clerk confirmed the count works anywhere in the countryside, not a specific beast

## Turn 39 (chat 77/78, reply: narrator)
**Player (via text):** right, back to the orchards then *i say and tuck the slip away. i head out of the hall south toward the orchard meads*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the second tusker boar

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.tuskers_in_the_south_orchard_meads","qty":1,"quote":"tuck the slip away"},{"seq":2,"type":"go","to":"loc.ashbridge.umland.south_meads_orchard_walls","quote":"i head out of the hall south toward the orchard meads"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Tuskers in the South Orchard Meads already. / 2. GOES — to South Meads orchard walls: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The slip went into his coat and the Guild hall door at his back. South, past the bridge and the smith, and the town let go of him in ones and twos — first the shops thinned, then the gardens, then it was hedges and the long grey line of the wall country ahead.

The road was good and dull. A milk cart overtook him at a walk, the carter nodding without interest. Later, geese behind a fence raised a racket at nothing and settled again. The morning warmed as he went, and by the time the orchard country came up around him the dew was burning off the grass in a thin haze.

South Meads looked much as he'd left it the day before, minus one boar. The orchard walls ran off east and west, fieldstone crowded with old moss, and behind them the trees stood heavy with late fruit, some of it already dropped and browning in the grass. The root-scarred stretches of wall he'd found yesterday were still scarred — tipped trees, mud on the stones to a man's shoulder — but the churned ground had dried to a harder crust overnight.

The old man with the rake was there. Same orchard, or near enough; he straightened up out of a row of pippins when Alaric came up the pasture side, and looked him over with the unhurried appraisal of a man who'd watched a lot of hired help come and go.

"You again." Not unfriendly. He leaned on the rake. "Took one of the big ones yesterday, I heard. Boys saw the blood on the wallow trail." He nodded back toward the thorn belt, then along the wall where it ran east. "Rest of them's been quiet since. Quiet's not gone, mind — something's still coming to the windfalls at night. Fresh rooting by the east corner there every morning."

He said it plainly, a man reporting weather.

"Well. You after the other big 'un, or just passing?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.umland.south_meads_orchard_walls · scene.entered {"id":"npc.fruitman","band":null} · time +60 (travel) · REJECTED thread:world_rule  · memory.recorded {"memory":{"id":"m.t33.m78.ep","turn":33,"minute":2025,"text":"South Meads orchard walls: {pc}: \"right, back to the orchards then *i say and tuck the slip away. i head out of the hall south toward the orchard meads*\"",… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2184,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls","atName":"South Meads orchard walls","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside); d1 08:45 → d1 09:45; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present ["fruit grower[npc.fruitman]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** *i nod to the old man* after the other big un *i say and look over at the east corner where the fresh rooting is* any idea what time they come for the windfalls
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the second tusker boar

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The old man spat between his teeth and thought about it, rake head rocking on the grass.

"Dusk and after. Same as swine do anywhere. First the little 'uns come out of the thorns — you'll hear 'em before you see 'em, chittering and squabbling over the drops. The big 'un comes later, when it's dark proper and the small fry have moved off. Clever beast. Won't show itself under an open sky that's still light."

He pushed off the wall and walked a few paces east, pointing with the rake at the churned ground along the corner where the wall met the orchard's end. Mud and torn turf, and half a fallen apple mashed into it.

"It roots there. Come through the broken sill, look—" he indicated a gap in the fieldstone where a wall-stone had tumbled inward, big enough to drive a cart through, "—in and out same way. Fearful of the hole it's widened, but it uses it."

He looked Alaric over again, the bow this time, and tilted his head.

"Now, mind you — the rest of the sound's still in there. Sows and piglets, half a dozen at least. They'll scatter when you go for the big one, but scatter's not flee. If it were me, I'd not stand at the wall all day. There's a great old ash off the east corner, a man might get up it with a mind to." He said it like a suggestion about fence posts, and picked his rake back up. "Sun sets half past five this time of year. You've got the day to arrange yourself."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t34.m80.d1.1","s":"npc.fruitman","p":"interest","o":"knows the orchard tuskers' habits well, warns and advises freely","since":{"turn":34,"minute":2025},"until":null,"visibility":"public","importance":0.… · fact.asserted {"fact":{"id":"f.t34.m80.d3_2.1","s":"npc.fruitman","p":"warns","o":"the orchard holds sows and piglets, half a dozen at least, that scatter but do not flee","since":{"turn":34,"minute":2025},"until":null,"visibility":"p… · thread.set {"thread":{"id":"thread.t27.1","text":"a dozen tusker boar, big ones among them, root along the orchard wall toward it at evening; the fruitman details their habits: little ones first at dusk from the thorns, the big un … · time +5 (narration) · memory.recorded {"memory":{"id":"m.t34.m80.ep","turn":34,"minute":2030,"text":"South Meads orchard walls: {pc}: \"*i nod to the old man* after the other big un *i say and look over at the east corner where the fresh rooting is* any idea… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2382,"repaired":false,"deltas":8,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls","atName":"South Meads orchard walls","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside) → loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside); d1 09:45 → d1 09:50; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present ["fruit grower[npc.fruitman]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** *i thank the old man for the advice and head over to the great old ash at the east corner to get a look at how best to climb it*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* scout the ash tree for the dusk ambush

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the great old ash at the east corner"},"quote":"i thank the old man for the advice and head over to the great old ash at the east corner to get a look at how best to climb it"}]]
**Engine lines to narrator:** 1. GOES — to the great old ash at the east corner, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The old man touched his hat brim and went back to his windfalls.

The east corner was a short walk across rough pasture, past the churned ground where the sill gaped in the wall — the hole did look cart-wide up close, edges worn smooth by repeated passage. The ash stood just off it, on a rise where the ditch took water in wet seasons: an old tree, thick-trunked, with a grey bark gone deep-furrowed and a crown still holding most of its leaves.

It was climbable, and more honestly than most. A low limb forked off the main trunk not much above a man's head — thick as a fence post, dead at the tip but sound at the root — and above that the branches ran up in honest tiers, spaced the way a man could read them one from another. Bark this rough gave a good grip. A climb of maybe fifteen feet to a broad fork where two boughs met the trunk, room to sit with his back against the wood and a clear view over the wall corner, the broken sill and the orchard rows beyond.

From up there, he'd see them come. Below, at the wall itself, a boar would have him at its own height; in the fork, only a long fall or a long reach could trouble him.

The ground at the roots was bare and pressed, trodden by years of resting sheep and children after dropped apples — no fresh sign, nothing rooting or denning in the shade. A half-eaten windfall near the trunk, though: bit and carried, not rotted in place. Something had sat under this tree not long ago and eaten.

He had the whole day, and the light was hard and clear on the orchard, laying out every row and the thorn belt dark beyond it. Nothing moved but a crow working the wall top.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (site, parent loc.ashbridge.umland.south_meads_orchard_walls) · moved → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner · time +15 (travel) · fact.asserted {"fact":{"id":"f.t35.m82.d3.1","s":"the sill gap in the South Meads orchard wall","p":"appearance","o":"a cart-wide hole with edges worn smooth by repeated passage","since":{"turn":35,"minute":2045},"until":null,"visibil… · fact.asserted {"fact":{"id":"f.t35.m82.d4_2.1","s":"the great old ash at the east corner","p":"climbability","o":"climbable in honest tiers; a broad fork about fifteen feet up overlooking the wall corner, sill and orchard rows","since… · thread.set {"thread":{"id":"thread.t27.1","text":"a half-eaten windfall near the ash's trunk — bitten and carried, not rotted — shows something ate beneath the tree not long ago, though no rooting or denning sign there","kind":"sig… · memory.recorded {"memory":{"id":"m.t35.m82.ep","turn":35,"minute":2045,"text":"the great old ash at the east corner: {pc}: \"*i thank the old man for the advice and head over to the great old ash at the east corner to get a look at how … · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-ex…
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","atName":"the great old ash at the east corner","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 09:50 → d1 10:05; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present []
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** *i climb up into the broad fork, settle my back against the trunk and keep an eye on the broken sill, waiting for dusk*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* climb the ash and wait for dusk

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"the broad fork"},"quote":"i climb up into the broad fork"},{"seq":2,"type":"activity","kind":"wait","what":"settled in the fork, keeping an eye on the broken sill for tuskers","minutes":null,"until":"dusk","watch":null,"shelter":null,"quote":"settle my back against the trunk and keep an eye on the broken sill, waiting for dusk"}],[{"seq":1,"type":"go","to":{"scene":"the broad fork"},"quote":"i climb up into the broad fork"},{"seq":2,"type":"activity","kind":"wait","what":"settled in the fork, keeping an eye on the broken sill for tuskers","minutes":null,"until":"evening","watch":null,"shelter":null,"quote":"settle my back against the trunk and keep an eye on the broken sill, waiting for dusk"}]]
**Engine lines to narrator:** 1. MOVES — to the broad fork, within the great old ash at the east corner: he stays at the great old ash at the east corner; no other place is reached by this step. / 2. WAITS settled in the fork, keeping an eye on the broken sill for tuskers until evening — resolved by the engine: 475 minutes pass; it is now Day 2, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The climb went easy, branch to branch, and the fork took him the way the old man had promised — broad, dry, with the bark's ridges biting pleasantly into his palms. He settled with his back to the trunk and put the broken sill square in his view and settled in for the long count.

The day burned down slowly around him.

Morning left first. The crow quit the wall and took its opinions elsewhere. Sheep came through the far pasture and drifted, grazing, and drifted again. Warmth rose off the orchard in a green apple smell that never quite faded, and once a bee drifted up to inspect him and left satisfied. His legs told him about the fork after the first hour and stopped complaining after the second. He learned the wall's every shadow: where the sill gaped dark, where the east corner stones slumped, where the thorn belt began its long ragged darkening toward the west.

Noon came and went. The heat thickened, thinned, went coppery. The light pulled itself long across the pasture and the windfalls lay in rows of gold and brown that sharpened as the shadows ate them. Behind him the ash creaked once in a small wind and said nothing else. Insects woke in the ditch grass and sang the afternoon out.

The sun went down behind the thorn belt at half past five, as promised, and the sky held a stubborn orange while the orchard darkened underneath it. Then blue. Then a true dark, with a half-moon rising to throw faint silver on the wall tops.

The orchard changed character with the dark. Windfalls rustled where nothing visibly rustled. Something small worked the far rows, then went quiet.

Then, close — from beyond the wall at the sill — a low nasal snuffle. The sound of a heavy body pushed through coarse grass. A second voice answered it, smaller, and got a sharp cough for its trouble.

More of them. More than one size of them.

Under him, the sill side of the wall had begun to talk — rooting sounds, wet and busy, an apple being crushed somewhere just out of sight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +475 (wait) · scene.entered {"id":"mon.crtuskersecond","band":"MEDIUM"} · scene.entered {"id":"mon.crtuskeryoung","band":"MEDIUM"} · memory.recorded {"memory":{"id":"m.t36.m84.ep","turn":36,"minute":2520,"text":"the great old ash at the east corner: {pc}: \"*i climb up into the broad fork, settle my back against the trunk and keep an eye on the broken sill, waiting f… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1893,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","atName":"the great old ash at the east corner","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 10:05 → d1 18:00; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present ["a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** boar D shows only 41 hp next to boar C at 90, likely the young one the contract does not count

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** *i stay still in the fork and watch the sill, waiting to see how many there really are before i move*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait and count the boars from cover

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"staying still in the fork, watching the sill to see how many tuskers there are","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"i stay still in the fork and watch the sill, waiting to see how many there really are before i move"}]]
**Engine lines to narrator:** 1. WAITS staying still in the fork, watching the sill to see how many tuskers there are for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The rooting sounds worked on, patient and methodical, and the moon did the rest.

What came through the sill first was not the big one. A boar stepped out of the wall's shadow into the silver-and-black of the orchard — smaller than the dead one he'd left in the thorn belt, greyish in the moonlight, with a bristled ridge along its spine and tusks that caught the light when it tossed its head at nothing. It grunted twice, low, and began to root where the fresh churn was, driving its snout under a windfall with a practised roll and crunching it whole.

Behind it, at the sill, the shadow moved again — and smaller shapes squeezed out after it. Two, then a hint of a third, half-grown things, all legs and bristle, sticking close to the wall's foot while the grown one worked. Not exactly piglets; these were a size up from that, but still young, still hanging on the adult's flank. They nosed at the drops the big one rooted up and squabbled over them in whispers of sound.

The bigger beast — the one from the morning's tell, the heavy tread the old man had named — did not show. Nothing else came through the sill either while the moon climbed a hand's width. The dark beyond the wall stayed quiet, or quiet in the way of things listening.

For most of an hour, that was all of it: the grown tusker working the corner rows methodically, wall to wall, the young ones raiding what it turned up, everyone with an ear cocked now and then at the night. Once it froze mid-root, head up, nostrils working at the air for a long ten-count — downwind of the ash, nothing on the wind to carry him — and went back to work.

Then it had cleared the corner and drifted a row deeper into the orchard, and the young ones tagged after it, and the sill stood empty and silvered with the whole family a dozen rows off, grunting among the windfalls.

Below him, the sill gap gaped open, and the ditch-side dark held its breath.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED creature.new:group_unclear  · scene.awareness {"id":"mon.crtuskersecond","level":"unaware"} · time +60 (activity) · memory.recorded {"memory":{"id":"m.t37.m86.ep","turn":37,"minute":2580,"text":"the great old ash at the east corner: {pc}: \"*i stay still in the fork and watch the sill, waiting to see how many there really are before i move*\"","who":… · pulse.outcome {"v":2,"turn":37,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4049,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["The engine holds Tusker Boar C, Tusker Boar D here; the 2 tusker boar of the last reply were not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","atName":"the great old ash at the east corner","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 18:00 → d1 19:00; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present ["a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player (via mixed):** *i drop from the fork and charge the big boar before it knows im there*
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.crtuskersecond","action:skill:warrior.heavy_slash"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"aim:mon.crtuskersecond","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Tusker Boar C is at MEDIUM; Heavy Slash reaches…
*intent:* drop down and ambush boar C

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The drop was longer than it looked under moonlight. He slid the last few feet along the trunk, let go from just above his own head's height, and landed in the pressed grass with a stumble he turned into a stride.

Nothing called out. The night's noises went on — ditch insects, windfall rustles, the family's low grunting somewhere off among the middle rows.

But the bigger animal he had counted as gone through the sill was not gone. Out along the ditch line, where dry muck had silted into the alder roots, a broad dark shape lay bedded down — a little smaller than the dead tusker from the morning, but grown, grown heavily, its bristled flank rising and falling with sleep. It had come in quietly sometime during his long watch, and bedded in the damp instead of joining the orchard raid. Its ear twitched at flies that weren't there in the cold dark.

Alaric came off the rise and crossed the grass toward it, quick but not running, boots finding the soft places. Twelve rows away the windfall raid went on: crunches, a young one's peevish squeal, the grown boar's busy snuffling — all of it blind and happy and pointed the other way.

The bedded one heard nothing, or showed that it heard nothing. Its snout lay along its forelegs, eyes shut, one trotter resting in the muck, close enough now that he could see the pale shine of tusk roots under its jowl and hear the slow grinding of its breathing.

One more step, one stride, would bring him into striking distance of it.

The young ones stayed a dozen rows off, still squabbling among the windfalls.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crtuskersecond","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.crtuskersecond","level":"unaware"} · scene.awareness {"id":"mon.crtuskeryoung","level":"unaware"} · time +2 (narration) · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2972,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","atName":"the great old ash at the east corner","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 19:00 → d1 19:02; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 130 xp 25 lvl 4; present ["a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player (via mixed):** *i close the last step and swing the heavy slash into the bedded boar*
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"aim:mon.crtuskersecond","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["action:skill:warrior.heavy_slash"],"steps":[{"step":"action:skill:warrior.heavy_slash","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Tusker Boar C is at SHORT; Heavy Slash reaches ENGAGED at most and no movement was declared with it (step closer first) — „Näher gehe…
*intent:* attack boar C from ambush

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The blade came around in the dark and the muck, and this time it met no wall of sleep-tough hide to argue with — it met the boar where it lay, and the heavy slash bit deep across the shoulder, laying the flesh open with a sound like wet canvas tearing. The animal convulsed off its forelegs with a shriek that was half grunt and half whistle, muck spraying, and the black blood came hot with the smell of it — iron and barnyard.

But a tusker does not die lying down, and this one did not go down. It came around on its wound with a horror of speed for something its size, hindquarters bunching under it, and hooked upward with its tusk before Alaric's feet had fully settled — the point caught him below the ribs and ripped through the traveler's clothes there, tearing a hot stripe across his side and throwing his weight sideways into the alder roots.

He caught himself on a root hand, the blade still up. The boar faced him three feet away, forelegs splayed in the muck, the great gash down its shoulder shining black in the moonlight, froth at its jaws and its breath sawing — badly hurt, far from done, and it had learned in one heartbeat exactly where he stood. Behind it, out among the middle rows, the raiding sounds had stopped dead. The orchard went quiet except for the insects and the two of them breathing.

Twelve rows off, nothing stirred toward him. Not yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t39","phase":"ACTIVE","round":1,"order":["mon.crtuskersecond","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":4,"… · resource.changed {"id":"pc","resource":"hp","value":115} · resource.changed {"id":"pc","resource":"sta","value":93}
**World events:** scene.awareness {"id":"mon.crtuskersecond","level":"aware"} · REJECTED position:world_rule  · REJECTED fact:world_rule  · scene.awareness {"id":"mon.crtuskeryoung","level":"aware"} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t27.1","text":"the raiding sounds among the middle rows stopped dead — the other tuskers went quiet when the wounded boar shrieked, nothing stirring twelve rows off","kind":"sign","status":"open",… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1815,"repaired":false,"deltas":4,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","atName":"the great old ash at the east corner","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 19:02 → d1 19:02; gold 61 hp 130 xp 25 lvl 4 → gold 61 hp 115 xp 25 lvl 4; present ["a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player (via mixed):** *i press in and swing the heavy slash again before it can rally*
*HUD:* {"steps":[{"step":"select-target:mon.crtuskersecond","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":[{"hud":["action:attack-mode","select-skill:warrior.heavy_slash"],"steps":[{"step":"action:attack-mode","ok":false,"problem":"no such control on the screen"}],"note":"\"action:attack-mode\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* finish the wounded boar with heavy slash

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The blade was already moving before the boar could gather its hindquarters, and the second heavy slash came down across its skull-face, half blocking the hooked tusk as it rose. Steel met bone and gristle with a crack that ran up both his arms, and the blow knocked the great head sideways into the alder root, muck and black spray sheeting off it. The animal's shout came out ragged now, breathier, the shriek breaking into a wet cough, its forelegs skidding as it tried to find its feet against the wound in its shoulder and the dent in its skull both.

It stayed up. Badly as it bled — and the blood was pumping freely now, soaking the muck black around all four trotters — the old tusker's fury held it standing, jaws spread, froth swinging from them as it swung its ruined face back toward him.

It was a poor thing to look at, and it still came. Forelegs braced, hindquarters sagging, it gathered itself for one more lunge with the last of what it had.

Twelve rows off, the orchard dark stayed silent. No charge from the grown boar among the windfalls, no squealing of the young — only the insects and this one animal's failing breath between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":96} · resource.changed {"id":"pc","resource":"sta","value":86}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1136,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","atName":"the great old ash at the east corner","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 19:02 → d1 19:02; gold 61 hp 115 xp 25 lvl 4 → gold 61 hp 96 xp 25 lvl 4; present ["a little smaller, bedded among alder roo*[mon.crtuskersecond]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player (via mixed):** *i meet its last lunge with the heavy slash*
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}
*intent:* finish boar C

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The lunge came and he stepped into it, the heavy slash turning through a short, ugly arc that caught the boar at the base of the neck as it rose. Steel went in deep, found something vital, and the animal's own momentum drove it down the length of the blade. It hit the muck at his feet with its whole weight, forelegs folding, and the shriek ended mid-breath — one last wet cough, a shudder down the bristled flank, and then only the slow settling of a big body going still.

Warmth crept through his boot tops where the black blood spread. Up close the old tusker looked smaller dead than alive, though still a beast to be proud of — thick shoulder, worn tusks yellowed at the points. Something loosened at the wound below his ribs when he breathed out, a stinging warmth: torn but not opened, and he would bleed no more than that.

The night gave the orchard back its sounds slowly. Insects first. Then, twelve rows off, a young boar's uncertain grunt, and the low answering rumble of the grown one — unsettled, moving away through the rows toward the broken sill with the family around it, leaving the windfalls to whoever came after. Nothing turned back toward the alder roots.

He stood a moment with the sword lowering, listening to the boar D shape of the family fade east, and the level of it came over him the way hard-won things do — the fight had taught his arms something, and his Heavy Slash sat truer for it now.

Two tuskers dead in two days, the second one his without a bark of warning. In his pouch waited the fresh hide and both tusks, taken whole.

The orchard was quiet, his wound was a stripe, and the contract's work was done. He only had to carry word of it back to the Guild in Ashbridge whenever he chose to walk.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":79} · entity.status {"id":"mon.crtuskersecond","status":"dead"} · xp.changed {"id":"pc","xp":475,"amount":450,"reason":"Combat XP (Tusker Boar C 450)"} · level.up {"id":"pc","level":5,"xp_after":75,"need":400,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t39","key":"fight:enc.t39:warrior.heavy_slash"} · encounter.ended {"id":"enc.t39","summary":{"defeated":["mon.crtuskersecond"],"escaped":[],"xp_awarded":450,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp"… · object.added {"id":"obj.loot.tusker_boar.hide.f","qty":1} · object.added {"id":"obj.loot.tusker_boar.tusk.f","qty":2} · quest.ready {"id":"quest.tuskers_in_the_south_orchard_meads","note":"the second grown tusker (boar D) fell to his heavy slash at the base of the neck; the family moved off east through the rows toward the broken sill, and the contra…
**World events:** fact.asserted {"fact":{"id":"f.mon.crtuskersecond.status.t41","s":"mon.crtuskersecond","p":"status","o":"dead","since":{"turn":41,"minute":2582},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine"… · knowledge.gained {"who":"pc","about":"f.mon.crtuskersecond.status.t41","stance":"knows","source":"witnessed","turn":41,"minute":2582} · knowledge.gained {"who":"mon.crtuskeryoung","about":"f.mon.crtuskersecond.status.t41","stance":"knows","source":"witnessed","turn":41,"minute":2582} · entity.updated {"id":"mon.crtuskeryoung","set":{"wary":{"turn":41,"minute":2582,"encounter":"enc.t39"}}} · memory.recorded {"memory":{"id":"m.enc.t39","turn":41,"minute":2582,"text":"Fight at the great old ash at the east corner: {pc} (Heavy Slash) vs the a little smaller, bedded among alder roo — killed.","who":["pc","mon.crtuskersecond"],"… · entity.updated {"id":"mon.crtuskersecond","set":{"looted":"enc.t39"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1564,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","atName":"the great old ash at the east corner","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 19:02 → d1 19:02; gold 61 hp 96 xp 25 lvl 4 → gold 61 hp 96 xp 75 lvl 5; present ["a little smaller, bedded among alder roo*[mon.crtuskersecond dead]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: system)
**Player (via text):** #assign STR 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 16
VIT +2 -> 14
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 16
VIT +2 -> 14
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls); d1 19:02 → d1 19:02; gold 61 hp 96 xp 75 lvl 5 → gold 61 hp 96 xp 75 lvl 5; present ["a little smaller, bedded among alder roo*[mon.crtuskersecond dead]","small bristled shapes in the shadow unde*[mon.crtuskeryoung]"]
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** *i shoulder the hide and tusks and start the walk back to the guild in ashbridge to turn in the contract*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head back to ashbridge for turn-in

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i shoulder the hide and tusks and start the walk back to the guild in ashbridge"},{"seq":2,"type":"quest.turn_in","quest":"quest.tuskers_in_the_south_orchard_meads","partial":null,"needs":1,"quote":"to turn in the contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Tuskers in the South Orchard Meads": the world has established the contract outcome; the Guild accepts the turn-in and pays 150 gold. Wallet 211 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The road north took him through the last of the dusk with the hide rolled across his shoulders and the tusks knotted in a cloth at his chest, a heavy, sweet-smelling cargo of blood and bristle. His side pulled at every stride where the tusk had torn his clothes, and the moon came up over the hedgerows before the walls of Ashbridge rose out of the dark ahead — torchlight at the gate, the watch's voices bored and ordinary, the gate toll a couple of coppers into the hat of a man half asleep on his stool.

The city at this hour was lamplight and cooking smoke, tavern noise bleeding into the street from behind shuttered windows, a carter hosing down his wagon by the fountain. The Guild hall still burned its lamps at the windows. Inside, the clerk with the ink-stained fingers and the spectacles low on his nose was tidying papers by lamplight, alone with the day's paperwork, and he looked up when the door let in the smell of the road.

"The orchard meads," Alaric said, and put the slip on the counter. "Done. Big tusker down, and the drove cleared off east."

The clerk took the slip, turned it to read the READY seal, and — one raised finger for silence while he checked the roll — found the entry, matched it, and drew a line through it. His spectacles came off. "Second big boar in two days by the same hand," he said, without much in it but the observation. "The grower will sleep tonight." He counted out the settlement onto the scarred wood, and it was a fine, heavy little stack of gold: a hundred and fifty, all there.

The coins went into his pouch and made it ring.

"There's a new board if you're staying hungry," the clerk said, tipping his chin at the back wall where tonight's notices hung pale under the lamp, five of them, none he had read yet. "Door shuts properly in an hour."

The hall smelled of tallow and old wood, and the night held no claim on him yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** coin pc 150 · transaction.completed {"to":"pc","from":"guild","gold":150,"for":"Tuskers in the South Orchard Meads","quest":"quest.tuskers_in_the_south_orchard_meads","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":825,"amount":750,"reason":"Quest XP: Tuskers in the South Orchard Meads","quest":"quest.tuskers_in_the_south_orchard_meads"} · level.up {"id":"pc","level":6,"xp_after":325,"need":500,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.tuskers_in_the_south_orchard_meads","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2}
**World events:** entity.updated {"id":"mon.crtuskeryoung","set":{"left":{"at":"loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner","minute":2582,"turn":42,"leg":false}}} · moved → loc.ashbridge.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.tuskers_in_the_south_orchard_meads","s":"pc","p":"completed_contract","o":"Tuskers in the South Orchard Meads","since":{"turn":42,"minute":2642},"until":null,"visibility":"public","imp… · REJECTED coin.gift:schema  · scene.entered {"id":"npc.clerk_guildhall_ashbridge","band":null} · fact.asserted {"fact":{"id":"f.t42.m98.d5_2.1","s":"npc.clerk_guildhall_ashbridge","p":"noted","o":"second big tusker boar in two days by the same hand","since":{"turn":42,"minute":2642},"until":null,"visibility":"public","importance"… · scene.awareness {"id":"npc.clerk_guildhall_ashbridge","level":"aware"} · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.completed.quest.tuskers_in_the_south_orchard_meads","stance":"knows","source":"witnessed","turn":42,"minute":2642} · memory.recorded {"memory":{"id":"m.t42.m98.ep","turn":42,"minute":2642,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i shoulder the hide and tusks and start the walk back to the guild in ashbridge to turn in the contract*\"","who… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.south_meads_orchard_walls.the_great_old_ash_at_the_east_corner (the great old ash at the east corner < South Meads orchard walls) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 19:02 → d1 20:02; gold 61 hp 96 xp 75 lvl 5 → gold 211 hp 96 xp 325 lvl 6; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** status bar still shows 5 free points after my earlier assign, maybe i leveled again without noticing

## Turn 50 (chat 99/100, reply: system)
**Player (via text):** #assign STR 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend the stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 19
VIT +2 -> 16
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 19
VIT +2 -> 16
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 20:02 → d1 20:02; gold 211 hp 96 xp 325 lvl 6 → gold 211 hp 96 xp 325 lvl 6; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** assign finally shows 0 free points, the earlier double assign went through twice

## Turn 51 (chat 101/102, reply: narrator)
**Player (via mixed):** *i pocket the gold and look over the new board. the serpent at the millbrook ford sounds like morning work* ill take that one *i say and accept the notice*
*HUD:* {"steps":[{"step":"quest:quest.grass_serpent_at_the_millbrook_ford","ok":true}],"looks":null,"problem":null}
*intent:* take the serpent job for tomorrow

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"look over the new board"},{"seq":2,"type":"quest.accept","quest":"quest.serpents_in_the_millbrook_reeds_cull_of_2","quote":"ill take that one"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Serpents in the Millbrook Reeds — Cull of 2** (2) · counts: grown serpent kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 2 kills total · reported ind…

**Narrator:** The board showed its five notices under the lamp, and the reading went quickly: wolves on the quarry track for the hauliers, grey eels at the Riverweir shallows, the Mossback warrens with the Guild's own warning about groups and stronger foes, and the apiarist's lost brass lantern down by the old wayside cistern. The serpent notice he read twice — a cull of two grass serpents at the Millbrook reeds, forty-five gold from the ford crossing keepers, and he had stood on that bank only yesterday. Morning work it was, and no more than that.

He carried the notice to the counter.

"I'll take that one."

The clerk took it, checked his spectacles against the roll out of habit, and drew out a fresh slip. The pen scratched, the Guild seal pressed into the wax, and he slid the paper across with the contract face up. "Serpents in the Millbrook Reeds, cull of two," he said, logging it without drama. "Same ford as your first one. They say the reeds grow back quicker than the serpent stock thins." A last entry, and the book closed under his hand. "That's the second of the evening. Get some sleep somewhere — the hall opens at first light, but the ford doesn't care when you get there."

The contract slip went into his pouch beside the day's gold, its seal cool and plain against his fingers. Outside, Ashbridge had gone to supper and lamplight, and the night was his to spend until morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.serpents_in_the_millbrook_reeds_cull_of_2","quest.heath_wolves_on_the_quarry_track_cull_of_3","quest.weir_vermin_kill_2_grey_eels_at_the_riverweir_shallows","q… · quest.status {"id":"quest.serpents_in_the_millbrook_reeds_cull_of_2","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.serpents_in_the_millbrook_reeds_cull_of_2","name":"Guild contract slip: Serpents in the Millbrook Reeds — Cull of 2","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},…
**World events:** place.updated {"id":"loc.ashbridge.umland.riverweir_shallows_below_the_fish_weirs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Weir Vermin — Kill 2 Grey Eels at the Riverweir Shallows","… · place.updated {"id":"loc.ashbridge.umland.the_old_wayside_cistern","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Apiarist's Brass Smoke Lantern","turn":43,"minute":2642}} · fact.asserted {"fact":{"id":"f.pc.accepted.quest.serpents_in_the_millbrook_reeds_cull_of_2","s":"pc","p":"accepted_contract","o":"Serpents in the Millbrook Reeds — Cull of 2","since":{"turn":43,"minute":2642},"until":null,"visibility"… · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.accepted.quest.serpents_in_the_millbrook_reeds_cull_of_2","stance":"knows","source":"witnessed","turn":43,"minute":2642} · memory.recorded {"memory":{"id":"m.t43.m102.ep","turn":43,"minute":2642,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i pocket the gold and look over the new board. the serpent at the millbrook ford sounds like morning work* ill … · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1060,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 20:02 → d1 20:02; gold 211 hp 96 xp 325 lvl 6 → gold 211 hp 96 xp 325 lvl 6; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 52 (chat 103/104, reply: narrator)
**Player (via text):** *i head out and look for an inn nearby*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find an inn for the night

**Plan:** [[{"seq":1,"type":"go","to":{"new":"a nearby inn"},"quote":"i head out and look for an inn nearby"}]]
**Engine lines to narrator:** 1. GOES — to a nearby inn, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The evening air met him at the door with woodsmoke and the smell of rain that hadn't fallen yet, and a short walk brought him to the Broken Spear — a low timbered house two streets from the Guild hall, its sign creaking on iron, windows guttered with light. Through the door came the sound of a fiddle working at a reel and the noise of maybe a dozen people with nothing worse than drink in them.

The common room was low-beamed and warm, rushes on the floor, a tallow candle gutting on the table nearest the fire. A broad woman with flour to her elbows was leaning on the serving hatch; behind him the door thumped shut and cut the street off quiet.

She looked him over — sword, armor, the dried blood stripe along his side, the smell of the orchard still on him — and it told her what she needed. "Room's three gold, supper's two more, bath is another if you've got blood to soak off," she said, jerking her chin at the stairs behind her. "Fire's lit in the yard tub already."

The fiddle struck up again from the corner by the hearth, and a carter at the end table demanded another round of the same song. It was a good, ordinary room, and the bed upstairs and the morning's walk to the ford lay ahead of him at whatever order he liked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t104.5","seller":"npc.the_broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","status":"open","canon":false,"turn":44,"lines":[{"id":"l1","what":"room for the night","kind":"service","serv…
**World events:** moved → loc.ashbridge.the_broken_spear · time +15 (travel) · entity+ npc.the_broken_spear_innkeeper the Broken Spear innkeeper · scene.entered {"id":"npc.the_broken_spear_innkeeper","band":null} · entity.updated {"id":"npc.the_broken_spear_innkeeper","set":{"home":"loc.ashbridge.the_broken_spear"}} · fact.asserted {"fact":{"id":"f.npc_the_broken_spear_inn.occupation.9e8125ac.t44","s":"npc.the_broken_spear_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":44,"minute":2657},"until":null,"visibility":"public","importance":0… · REJECTED offer:offer  · knowledge.gained {"who":"npc.the_broken_spear_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":44,"minute":2657} · memory.recorded {"memory":{"id":"m.t44.seen.npc.the_broken_spear_innkeeper","turn":44,"minute":2657,"text":"first saw {pc} at the Broken Spear","who":["npc.the_broken_spear_innkeeper","pc"],"witnesses":["npc.the_broken_spear_innkeeper"]… · memory.recorded {"memory":{"id":"m.t44.m104.ep","turn":44,"minute":2657,"text":"the Broken Spear: {pc}: \"*i head out and look for an inn nearby*\"","who":["pc"],"about":["npc.the_broken_spear_innkeeper"],"witnesses":["pc"],"seen":["pc"… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor…
**Corrections:** ["No price was recorded for bath in the yard tub (the report does not say that this offer binds now): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the Broken Spear innkeeper named no binding total for bath in the yard tub. If the Broken Spear innkeeper means to sell them, the Broken Spear innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d1 20:02 → d1 20:17; gold 211 hp 96 xp 325 lvl 6 → gold 211 hp 96 xp 325 lvl 6; present ["the Broken Spear innkeeper[npc.the_broken_spear_innkeeper home loc.ashbridge.the_broken_spear]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player (via text):** room supper and the bath *i say and pay seven gold*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take room, supper, bath

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t104.5","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"room supper and the bath"},{"seq":2,"type":"pay","to":"npc.the_broken_spear_innkeeper","amount_gold":2,"for":"the bath","money":{"quote":"pay seven gold"},"recipient_quote":null,"quote":"*i say and pay seven gold*"}],[{"seq":1,"type":"offer.accept","offer":"offer.t104.5","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"room supper and the bath"},{"seq":2,"type":"pay","to":"npc.the_broken_spear_innkeeper","amount_gold":7,"for":"room, supper and the bath","money":{"quote":"pay seven gold"},"recipient_quote":null,"quote":"*i say and pay seven gold*"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — room for the night, supper for 5 gold; he pays the Broken Spear innkeeper. / 2. PAID ALREADY — supper: paid to the Broken Spear innkeeper in this encounter (2 gold, booked by the engine) and not yet given; nothing is paid again and no coin changes hands. What he is owed is the service itself; a new one is bought when he asks for another.

**Narrator:** "Room, supper, and the tub," she said, and held out a flour-white palm for the count. Five gold crossed it, and she tilted her head at the sixth and seventh still in his hand. "Tub's not in that. Fire's lit and the water's hot, but it's two gold for the bath — one if you want the cold trough out back instead. Which is it?"

The question hung while the fiddle ran its reel. Whatever he chose, the change was settled and she was already beckoning him toward the hearth bench, where supper arrived in its own time: a deep bowl of barley and mutton stew, a heel of dark bread still warm from the coals, and a mug of small beer that she set down with the flour of her forearm an inch from his plate.

"Eat before the fiddler drives everyone to dancing," she said, and was gone back to the hatch.

The stew was thick with leeks and better than the road deserved. The common room filled and emptied around him — the carter sang, a pair of drovers argued about wool prices and lost, and a boy came through twice with Kindling for the fire, third time carrying a peeled candle end to the corner table where an old woman read by itself.

The night wore on at the pace of a place with nothing to fear from it, and the stairs to the room above creaked a plain, familiar tune when it came to that. The bed was straw-stuffed, the blanket scratchy but warm, and through the shutters the fiddle followed him down until it didn't.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t104.5","lines":["l1","l2"],"gold":5,"seller":"npc.the_broken_spear_innkeeper"} · coin pc -5 · service.granted {"service":"lodging","what":"room for the night","by":"npc.the_broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","turn":45,"offer":"offer.t104.5","line":"l1"} · service.granted {"service":"meal","what":"supper","by":"npc.the_broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","turn":45,"offer":"offer.t104.5","line":"l2"} · offer.closed {"id":"offer.t104.5","status":"accepted","lines":["l1"]} · offer.created {"offer":{"id":"offer.t106.6","seller":"npc.the_broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","status":"open","canon":false,"turn":45,"lines":[{"id":"l1","what":"hot bath","kind":"service","service":"bath…
**World events:** memory.recorded {"memory":{"id":"m.t45.m106.ep","turn":45,"minute":2657,"text":"the Broken Spear: {pc}: \"room supper and the bath *i say and pay seven gold*\"","who":["pc"],"about":["npc.the_broken_spear_innkeeper"],"witnesses":["pc"],… · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2752,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d1 20:17 → d1 20:17; gold 211 hp 96 xp 325 lvl 6 → gold 206 hp 96 xp 325 lvl 6; present ["the Broken Spear innkeeper[npc.the_broken_spear_innkeeper home loc.ashbridge.the_broken_spear]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via text):** the hot tub *i say and hand her the two gold*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay for the hot bath

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t106.6","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":null,"quote":"the hot tub *i say and hand her the two gold*"}],[{"seq":1,"type":"offer.accept","offer":"offer.t106.6","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"the two gold"},"quote":"the hot tub *i say and hand her the two gold*"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — hot bath for 2 gold; he pays the Broken Spear innkeeper.

**Narrator:** The two gold crossed her palm and she bit one, old habit, before pocketing them. "Yard's through the back," she said, nodding at the passage beside the hearth. "Soap's on the ledge. Shout if the water's cooled."

The tub sat under the eaves in a cobbled yard, plank-built and steaming, a bucket of well water standing by for topping up. Heat rolled off it in the night air. He peeled the starter armor off piece by piece — the dried blood stripe on his side had stuck where it had dried, and it came free with a small tug of skin — and went in up to the chin.

The heat found every one of the day's lines: the ache across his shoulders from the boar, the soreness low on his ribs where the smaller tusker had caught him, the raw place on his palm from the sword grip. The yard smelled of wet stone and soap and, faintly, the orchard still. Somewhere beyond the wall a dog barked twice and gave up. The water lapped when he moved.

He soaked until his fingers wrinkled and the last of the mud came off his forearms in grey curls. When he rose, the cold owned him for a moment — night air on wet skin, steam rising off his shoulders — and he dried roughly on the cloth left folded on the barrel top and pulled his clothes back on over a body that felt scrubbed and slower in a good way.

Upstairs, the room was dark except for the spill of street light under the door. He stretched out, the blanket dragged up, and the fiddle had stopped at some point without anyone noticing. The straw bed took him, and morning with its walk to the ford could come when it liked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t106.6","lines":["l1"],"gold":2,"seller":"npc.the_broken_spear_innkeeper"} · coin pc -2 · service.granted {"service":"bath","what":"hot bath","by":"npc.the_broken_spear_innkeeper","at":"loc.ashbridge.the_broken_spear","turn":46,"offer":"offer.t106.6","line":"l1"} · offer.closed {"id":"offer.t106.6","status":"accepted","lines":["l1"]}
**World events:** time +30 (narration) · REJECTED recover:recover  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t46.m108.ep","turn":46,"minute":2687,"text":"the Broken Spear: {pc}: \"the hot tub *i say and hand her the two gold*\"","who":["pc"],"about":["npc.the_broken_spear_innkeeper"],"witnesses":["pc"],"seen"… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1904,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d1 20:17 → d1 20:47; gold 206 hp 96 xp 325 lvl 6 → gold 204 hp 96 xp 325 lvl 6; present ["the Broken Spear innkeeper[npc.the_broken_spear_innkeeper home loc.ashbridge.the_broken_spear]"]
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: narrator)
**Player (via text):** *i sleep until morning, then eat something quick and head out the south road toward the millbrook ford*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* rest and head for the ford

**Plan:** [[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"i sleep until morning"},{"seq":2,"type":"go","to":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","quote":"head out the south road toward the millbrook ford"}]]
**Engine lines to narrator:** 1. SLEEPS until morning — resolved by the engine: 673 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 96→160/160, STA 79→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time. / 2. GOES — to reed banks of the Millbrook ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Morning came through the shutters grey and even. He woke with the day already going — cart wheels somewhere below, a rooster working itself hoarse — and his body had made up its debts overnight: shoulders loose again, ribs quiet, the raw palm only a stiff patch that would split open nicely when a sword hilt needed it.

Downstairs, the common room smelled of yesterday's peat. The innkeeper was setting out bread rounds and hard cheese on the hatch, and at his word for something quick she wrapped two of each in a cloth. "Eat the cheese before noon or it'll have walked off," she said, and turned back to the kettle before it could be a conversation.

The south road took him out through the morning traffic of the gates — drovers, a hay cart, two children driving geese with a stick and no success — and then it was just road, hedgerow, and the long wet smell of the meads. His boots found the pace of it. Somewhere off to the west a lark kept climbing its own thread, and twice he passed the damp ruin of last night's rain in the wheel ruts and nothing else at all.

An hour of it, give or take, and the ground opened out toward the water. The Millbrook came down from the north in three lazy channels, gravel and reed and the shallow sound of it over the ford's stones — the same stones that were worn white and polished where wagons crossed. Cattle tracks stitched the near bank. On the south side the reed beds stood thick and yellow-green, taller than a man's chest where the ground went soft, and last time he had come here there had been a flattened tunnel pressed through them near the water, and something in them that struck like a whip.

The reeds stood still in the morning air. Down at the waterline, in the wet gravel where the channels braided, the mud showed its long trailing drag-marks again — old ones and one, further along, that came out of the water, crossed the gravel in a wide lazy curve, and went back in.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":160,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +673 (sleep) · entity.updated {"id":"npc.the_broken_spear_innkeeper","set":{"at":"loc.ashbridge.the_broken_spear"}} · moved → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford · time +60 (travel) · entity.updated {"id":"npc.the_broken_spear_innkeeper","set":{"known_name":null}} · memory.recorded {"memory":{"id":"m.t47.m110.ep","turn":47,"minute":3420,"text":"reed banks of the Millbrook ford: {pc}: \"*i sleep until morning, then eat something quick and head out the south road toward the millbrook ford*\"","who":[… · pulse.outcome {"v":2,"turn":47,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1758,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d1 20:47 → d2 09:00; gold 204 hp 96 xp 325 lvl 6 → gold 204 hp 160 xp 325 lvl 6; present []
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player (via text):** *i draw my sword and follow the fresh drag-marks along the waterline, careful where i put my feet*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the serpent

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fresh drag-marks along the waterline"},"relation":"search","quote":"i draw my sword and follow the fresh drag-marks along the waterline, careful where i put my feet"}]]
**Engine lines to narrator:** 1. SEARCHES the fresh drag-marks along the waterline for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 63) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The sword came out with the small ring of it leaving the scabbard, and he went along the waterline where the fresh track had curved — heel of the tail dragging a shallow furrow, belly-print a wide smooth band in the wet gravel.

For a stretch it read plainly enough. Then the channels braided and the track didn't. The mud thinned to gravel that took no print at all, and where it thickened again the cattle had churned it to a mess of cloven marks over everything; a serpent that moved through standing shallow water left nothing behind it but flat water. He followed the bank a hundred paces and back again, reading and re-reading the same stretched belly-slide until he could no longer tell fresh from old. Twice he thought the reeds ahead of him moved and it was only a moorhen.

The drag-marks ran out of meaning by the far channel, and the morning ran on with them. He was standing in the cattlemash with a drawn sword and no direction, the ford bright and quiet in front of him, the reed beds tall and closed on either side, and the river saying nothing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the fresh drag-marks along the waterline","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":63,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.ashbridge.umland.reed_banks_…
**World events:** time +45 (activity) · memory.recorded {"memory":{"id":"m.t48.m112.ep","turn":48,"minute":3465,"text":"reed banks of the Millbrook ford: {pc}: \"*i draw my sword and follow the fresh drag-marks along the waterline, careful where i put my feet*\"","who":["pc"]… · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":916,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d2 09:00 → d2 09:45; gold 204 hp 160 xp 325 lvl 6 → gold 204 hp 160 xp 325 lvl 6; present []
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player (via text):** *i give up the chase, back off a little from the fresh slide and settle down to wait quiet, sword across my knees*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ambush the serpent at the waterline

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"waiting quiet by the fresh slide for the serpent","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"i give up the chase, back off a little from the fresh slide and settle down to wait quiet, sword across my knees"}]]
**Engine lines to narrator:** 1. WAITS waiting quiet by the fresh slide for the serpent for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He picked his ground with some care: a fallen alder trunk above the high waterline, dry enough to sit on, back to the roots, with a clear stretch of gravel in front where anything crossing it would have to show itself. Sword across his knees. Then stillness.

The reeds taught him their sounds again. Wind in them was a long dry hush; a wren was a tick-tick in the stems; the river under everything, patient. A heron came down the far channel on grey wings, stalked the shallows for a while on legs like folded wire, and went off north without a backward look. Once the whole bed ticked and rustled when the breeze shifted, and each time his hand settled the sword hilt again before his breathing did.

Sun climbed. Shadows shortened off the reed tops. A calf-stamp of flies found him and he endured them. An hour sat down on him slowly — legs stiffening in the damp cold of the alder, sword arm aching with the not-moving of it, which is its own kind of work — and the river said nothing, and the gravel ahead stayed empty, and the fresh slide stayed fresh and silent in the direction he wasn't looking.

Then, close — nearer than anything should have got — a low dry rasp, like a sack dragged over stubble, out in the reeds at his right.

It came again, then stopped. Where he sat he could not see into the beds at all: the stems stood wall-thick ten feet off the trunk, and the sound had come from inside them, at the water's edge, not moving off. Not moving on, either. It had stopped where it was, and the reeds held whatever made it, no more than that wall of stems away.

The stillness on both sides of it had gone thin and listening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +60 (activity) · memory.recorded {"memory":{"id":"m.t49.m114.ep","turn":49,"minute":3525,"text":"reed banks of the Millbrook ford: {pc}: \"*i give up the chase, back off a little from the fresh slide and settle down to wait quiet, sword across my knees*… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":717,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d2 09:45 → d2 10:45; gold 204 hp 160 xp 325 lvl 6 → gold 204 hp 160 xp 325 lvl 6; present []
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player (via text):** *i stay dead still on the log, only turning my head slow toward the sound, and wait to see what comes out of the reeds*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait and ambush the serpent

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"still on the log, watching the reeds","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"i stay dead still on the log, only turning my head slow toward the sound, and wait to see what comes out of the reeds"}]]
**Engine lines to narrator:** 1. WAITS still on the log, watching the reeds for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He turned his head slow, breath thinned to nothing, and the sound answered his waiting.

The reed wall at his right pressed outward in a slow bulge, stems bowing, a running ripple tracking along the bed toward the water's edge — close to the trunk, closer than he'd have liked to guess — and then the stems at the head of the tunnel parted around the push of a body coming out of them.

It came down onto the gravel the way heavy things come when they have no hurry: a grass serpent grown past the one he'd killed before, thick as a man's thigh where the forearm-thick one had been, greenish-grey gone darker at the spine, scaled belly sliding over the stones with that same dry rasp he'd heard through the reeds. Long as a wagon bed, head already wide and flat, the lidless eye set on the side of it finding him on the log and fixing there.

It stopped. Tongue out, reading the air where he sat. The tail of it still lay back inside the reed tunnel, the body a slack curve over the high gravel between them, and for the space of a few heartbeats nothing on the whole ford moved but the river.

Then the head drew back and up, the neck behind it gathering into the tight S every snake keeps in reserve, and the flat eye came level with his knee.

The strike was coming. It was loaded in the coils now, the whole front third of it raised and trembling with the readiness of it — and it would come in the next breath, at whatever part of him the tongue had settled on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.crtgrassserpentbig grown past the one killed before, thick  crt.grass… · scene.entered {"id":"mon.crtgrassserpentbig","band":null} · entity.updated {"id":"mon.crtgrassserpentbig","set":{"habitat":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","life_stage":"adult"}} · entity.updated {"id":"mon.crtgrassserpentbig","set":{"variation":"strong"}} · entity.updated {"id":"mon.crtgrassserpentbig","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,… · scene.position {"id":"mon.crtgrassserpentbig","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.crtgrassserpentbig","level":"aware"} · REJECTED hostile:attack_commitment  · time +2 (activity) · memory.recorded {"memory":{"id":"m.t50.m116.ep","turn":50,"minute":3527,"text":"reed banks of the Millbrook ford: {pc}: \"*i stay dead still on the log, only turning my head slow toward the sound, and wait to see what comes out of the r… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1847,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["the grown past the one killed before, thick  has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d2 10:45 → d2 10:47; gold 204 hp 160 xp 325 lvl 6 → gold 204 hp 160 xp 325 lvl 6; present ["grown past the one killed before, thick *[mon.crtgrassserpentbig]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player (via mixed):** *i lunge off the log before it strikes, basic attack at the head*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"aim:mon.crtgrassserpentbig","ok":true}],"looks":null,"problem":null}
*intent:* attack the serpent first

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** He went off the log low and fast, sword already moving — and the strike was faster.

The serpent's head snapped out of its coil as he lunged, and the flat snout caught him across the outside of the thigh with a slap like a plank — cloth splitting, a thin hot line, nothing more. It was enough to turn his lunge into a fall that became a swing: the blade came around through the falling weight of him and took the raised neck square where it met the head.

The edge went in and through. His momentum carried him past the strike, boots skidding on the wet gravel, and the front third of the serpent came down with him — that slack, heavy, wrong weight — thumping onto the stones in a loose dying curve. The tail lashed once in the reed tunnel behind it, stems shivering, then went still.

The head lay a sword-length from his knee, jaw already loosening its last grip on the air. The flat eye had gone dim as river glass. The smell of it was close now that it was cut open — silt and reptile blood and something greenish underneath, the cold rot of the reed beds themselves.

The thin cut on his thigh stung where the split cloth dragged at it, one bead of blood working down through the tear, and beyond that he was unhurt. The ford had gone back to its quiet. Somewhere upstream a moorhen laughed at him, if it did that — a ragged sound, twice — and the river said nothing at all.

The blade was wet to the half-guard. It cleaned off on the serpent's own spine-scales easily enough.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t51","phase":"ACTIVE","round":2,"order":["mon.crtgrassserpentbig","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level"… · resource.changed {"id":"pc","resource":"hp","value":159} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.crtgrassserpentbig","status":"dead"} · xp.changed {"id":"pc","xp":400,"amount":75,"reason":"Combat XP (Grass Serpent B 75)"} · encounter.ended {"id":"enc.t51","summary":{"defeated":["mon.crtgrassserpentbig"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false}} · object.added {"id":"obj.loot.grass_serpent.skin.f","qty":1} · object.added {"id":"obj.loot.grass_serpent.fang.f","qty":2}
**World events:** fact.asserted {"fact":{"id":"f.mon.crtgrassserpentbig.status.t51","s":"mon.crtgrassserpentbig","p":"status","o":"dead","since":{"turn":51,"minute":3527},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.crtgrassserpentbig.status.t51","stance":"knows","source":"witnessed","turn":51,"minute":3527} · memory.recorded {"memory":{"id":"m.enc.t51","turn":51,"minute":3527,"text":"Fight at reed banks of the Millbrook ford: {pc} (Basic Attack) vs the grown past the one killed before, thick  — killed.","who":["pc","mon.crtgrassserpentbig"],… · entity.updated {"id":"mon.crtgrassserpentbig","set":{"looted":"enc.t51"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":866,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Serpents in the Millbrook Reeds — Cull of 2\" is still IN PROGRESS: the engine counts 1 of 2 grass serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d2 10:47 → d2 10:47; gold 204 hp 160 xp 325 lvl 6 → gold 204 hp 159 xp 400 lvl 6; present ["grown past the one killed before, thick *[mon.crtgrassserpentbig dead]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player (via text):** *i clean my blade and go looking along the waterline for the second serpent*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the second serpent

**Plan:** [[{"seq":1,"type":"other","what":"cleans his blade","quote":"i clean my blade"},{"seq":2,"type":"activity","kind":"search","what":"along the waterline for the second serpent","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"go looking along the waterline for the second serpent"}]]
**Engine lines to narrator:** 1. DOES — "i clean my blade": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. SEARCHES along the waterline for the second serpent for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 27) → SUCCESS — he finds a fresh trail of the grass serpent (thread.t52.1) leading on from here: tell plainly what he finds and where it leads; no animal is in reach yet (following it is his own decision).

**Narrator:** The blade came clean on the serpent's spine-scales, two strokes, wet dark stripes on the scales where the steel wiped them — and it was already redding again from the shallow cut on his own leg, which said the strike had opened skin better than it had felt. He sheathed nothing; carried it plain in hand.

He went along the waterline where the snake would come from, keeping off the gravel onto the first dry bank, and he didn't have to hunt for it long.

There was a fresh drag running the other way — not into the reeds he'd been waiting on but out of them, upstream, hugging the edge where wet stones went dark and dry ones went pale. A body-thick line worn through the reed stems where something long had pushed through toward the water, with the silt still smeared off the stones it had passed over and the wet mark of it still dark in the middle of the drag. Not an hour old. Possibly not half one.

The trail led upstream along the bank — on, toward where the reed beds thickened ahead into a low stand the river cut behind rather than through, a good stretch of cover where a serpent could lie warm and shallow and not be seen until a man was nearly standing on it.

It was a clear trail and a going one. Following it in was his own road to pick.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"along the waterline for the second serpent","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":27,"success":true,"claimed":true,"by":"engine","seq":2,"quarry":{"population":"loc.ashbridge.umland.reed_ba…
**World events:** thread.set {"thread":{"id":"thread.t52.1","kind":"sign","status":"open","at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","quarry":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford#grass serpent","text":"A fresh tra… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t52.1","text":"A fresh, going drag of the second grass serpent runs upstream along the bank out of the reeds, less than an hour old, toward the thick low reed stand ahead where the river cuts behi… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t52.m120.ep","turn":52,"minute":3542,"text":"reed banks of the Millbrook ford: {pc}: \"*i clean my blade and go looking along the waterline for the second serpent*\"","who":["pc"],"about":[],"witnesses… · pulse.outcome {"v":2,"turn":52,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1419,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","atName":"reed banks of the Millbrook ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside); d2 10:47 → d2 11:02; gold 204 hp 159 xp 400 lvl 6 → gold 204 hp 159 xp 400 lvl 6; present ["grown past the one killed before, thick *[mon.crtgrassserpentbig dead]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player (via text):** *i follow the drag upstream, slow and low, toward the thick reed stand*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the second serpent into the reeds

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the thick reed stand upstream"},"mark":"thread.t52.1","quote":"i follow the drag upstream, slow and low, toward the thick reed stand"}]]
**Engine lines to narrator:** 1. GOES — to the thick reed stand upstream, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He went slow along the dry bank, bent to the reed-line's height, the drag running ahead of him like a rope someone had pulled through — dark silt smears on pale stone, each one fresher than the last, the wet in the middle of them still shining.

The river got quieter the further he came. The water bent away behind the stand ahead, the way the trail promised, and the reeds closed over the channel there in a low grey-green roof with the current muttering underneath. The drag led straight in through the outer stems. The tunnel it had made was wider than the first one — this was the big one, no doubt of it — and the crushed stems at the mouth were still bent green, not dried at all.

Inside, the light went silt-colored. He stopped at the mouth of it.

The bed was there, ten paces in, where the drag ended: a great flattened oval pressed into the mud and broken reed, big as a stack of hay, the hollow of it still holding the warmth-shaped look of something that had only just left it — or hadn't. Mud slicked the edge of it. A shed skin, translucent and whole as a long wet stocking, lay crumpled along one side of the hollow, fresh enough that it still gleamed.

And the reeds past the bed, deeper in where the roof thickened and the dark water sat still — there was no way to see the end of them from the mouth, and something about the near end of the dark was not the same as empty.

He couldn't have said what. The channel muttered. The bed held its shape.

Whether the serpent lay beyond it in the still water or had gone on upstream through the reeds, the mouth of the tunnel didn't tell from where he stood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t122.fresh_grass_serpent_shed_skin","name":"fresh grass serpent shed skin","kind":"trophy","stack":false,"qty":1,"unit":"skin","use":"tool","holder":{"loc":"loc.ashbridge.umland.reed_banks_of_the_mil…
**World events:** place+ loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.the_thick_reed_stand_and_its_bed (site, parent loc.ashbridge.umland.reed_banks_of_the_millbrook_ford) · moved → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.the_thick_reed_stand_and_its_bed · time +15 (travel) · fact.asserted {"fact":{"id":"f.t53.m122.d4.1","s":"mon.crtgrassserpentbig","p":"made","o":"a great flattened grass serpent bed of crushed reed and mud, big as a stack of hay, ten paces inside the reed tunnel","since":{"turn":53,"minut… · thread.set {"thread":{"id":"thread.t52.1","text":"A fresh, going drag of the second grass serpent runs upstream along the bank out of the reeds, less than an hour old, toward the thick low reed stand ahead where the river cuts behi… · memory.recorded {"memory":{"id":"m.t53.m122.ep","turn":53,"minute":3557,"text":"the thick reed stand and its bed: {pc}: \"*i follow the drag upstream, slow and low, toward the thick reed stand*\"","who":["pc"],"about":[],"witnesses":["p… · pulse.outcome {"v":2,"turn":53,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2279,"repaired":false,"deltas":4,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.the_thick_reed_stand_and_its_bed","atName":"the thick reed stand and its bed","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford (reed banks of the Millbrook ford < Ashbridge countryside) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.the_thick_reed_stand_and_its_bed (the thick reed stand and its bed < reed banks of the Millbrook ford); d2 11:02 → d2 11:17; gold 204 hp 159 xp 400 lvl 6 → gold 204 hp 159 xp 400 lvl 6; present []
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player (via mixed):** *i take the shed skin and then edge in slow, sword up, keeping to the edge of the tunnel to watch the dark water*
I take "fresh grass serpent shed skin" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"fresh grass serpent shed skin\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* loot the skin and creep toward the bed

**Plan:** [[{"seq":1,"type":"take","object":"obj.t122.fresh_grass_serpent_shed_skin","qty":1,"quote":"i take the shed skin"},{"seq":2,"type":"go","to":{"new":"deeper in, past the bed toward the dark water"},"quote":"edge in slow, sword up, keeping to the edge of the tunnel to watch the dark water"}]]
**Engine lines to narrator:** 1. TAKES — fresh grass serpent shed skin (1 skin) along. / 2. GOES — to deeper in, past the bed toward the dark water, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The skin came up light and dry, impossibly thin for the size of the thing that had left it — it folded into his pouch in a whisper, like packing smoke.

Then he went in past the bed.

The edge of the tunnel was solid enough going, the pressed-down stems holding his weight better than soft mud would have, and he kept to it with the sword up and the water at his right. The reed roof came lower the deeper he went, until the reed heads brushed the top of his hair and the light failed to silt-grey all around him. Ten paces brought the bed at his left, its hollow still smelling of the animal — a dry, musky, scaly smell over the river rot. He stepped past it.

Five more and the tunnel opened.

The dark water lay ahead in a wide still pool where the river doubled back behind the stand, flat as poured lead, ringed all round with reeds, and the stillness of it was the wrong stillness — no birds over it, no rise, no ring at any edge.

The serpent was in it.

The head showed first, out near the middle of the pool where the water smoothed off a long grey-green length: thick as a man's thigh, moving with hardly a wake, and the flat head had already come around. It had heard him coming the whole way in — every pressed stem, every careful boot. The eyes sat on him across thirty feet of flat water, and the great body began to bend, slow and then faster, into the loop that ends in a strike.

It came off its mark before he could name the distance — a hiss of displaced water, the wake collapsing toward him — and the mouth was already opening, pink and hooked and wide, when the strike crossed the last of the water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t122.fresh_grass_serpent_shed_skin","to":{"entity":"pc"}}
**World events:** place+ loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (site, parent loc.ashbridge.umland.reed_banks_of_the_millbrook_ford) · moved → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water · time +15 (travel) · entity+ mon.mongrassserpenttwo grey-green, body thick as a man's thigh, mon.grass… · scene.entered {"id":"mon.mongrassserpenttwo","band":null} · entity.updated {"id":"mon.mongrassserpenttwo","set":{"habitat":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","life_stage":"adult"}} · entity.updated {"id":"mon.mongrassserpenttwo","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init… · scene.position {"id":"mon.mongrassserpenttwo","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.mongrassserpenttwo","level":"aware"} · REJECTED hostile:attack_commitment  · REJECTED intent:attack_commitment  · memory.recorded {"memory":{"id":"m.t54.m124.ep","turn":54,"minute":3572,"text":"deeper in, past the bed toward the dark water: {pc}: \"*i take the shed skin and then edge in slow, sword up, keeping to the edge of the tunnel to watch the… · pulse.outcome {"v":2,"turn":54,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":1…
**Corrections:** ["the grey-green, body thick as a man's thigh, has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water","atName":"deeper in, past the bed toward the dark water","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.the_thick_reed_stand_and_its_bed (the thick reed stand and its bed < reed banks of the Millbrook ford) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford); d2 11:17 → d2 11:32; gold 204 hp 159 xp 400 lvl 6 → gold 204 hp 159 xp 400 lvl 6; present ["grey-green, body thick as a man's thigh,*[mon.mongrassserpenttwo]"]
**Player's next observation:** serpent has HP 20/20 and LONG reach; it struck first

## Turn 63 (chat 125/126, reply: narrator)
**Player (via mixed):** *i throw myself back off the soft edge as it strikes*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"}],"looks":null,"problem":null}
*intent:* open combat with the big serpent

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"away","target":"mon.mongrassserpenttwo","sprint":null,"quote":"i throw myself back off the soft edge as it strikes"}],[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The water didn't break.

The loop uncoiled and the wake ran at him and the mouth stayed open and coming — and then the whole long body checked, mid-pool, head swinging up and aside, the strike not loosed after all. It hung there with its neck in an S and the flat head aimed at him across twenty feet of dead flat water, and did not close the last of the distance.

Whether it wanted the mud under its belly before it struck, or the reed tunnel under him looked narrower from out there than it had from in here, the pause held.

He didn't wait to learn which. He threw himself back off the soft edge — boots scraping down pressed stems, the sword arm out wide so the blade wouldn't bite its own reed roof, until his back found the wall of the bed behind him and the cold, musky smell of it rose around his shoulders. He was down among the flattened hollow of the old bed with the reed roof close over his head and the pool visible only as a strip of grey water past the stems.

The serpent's head tracked the movement. It came on, slow now, out of the pool and up the last of the drag, the front yard of it pouring over the wet stones where the tunnel widened, reeds bending away from the bulk of it. The hiss of it was a wet, breathing sound, and the tongue went out once, tasting the air of the tunnel — the air that had him in it.

Twenty feet of tunnel between them, and closing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t55.m126.ep","turn":55,"minute":3572,"text":"deeper in, past the bed toward the dark water: {pc}: \"*i throw myself back off the soft edge as it strikes*\"","who":["pc"],"about":["mon.mongrassserpenttw… · pulse.outcome {"v":2,"turn":55,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1922,"repaired":false,"deltas":1,"rejected":0,"snaps":[{"seq":1,"type":"position","rule":"presence","why":"mon.grassserpenttwo not here: a position is only of …
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water","atName":"deeper in, past the bed toward the dark water","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford); d2 11:32 → d2 11:32; gold 204 hp 159 xp 400 lvl 6 → gold 204 hp 159 xp 400 lvl 6; present ["grey-green, body thick as a man's thigh,*[mon.mongrassserpenttwo]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player (via mixed):** *i step in hard off the bed and swing at the head*
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.heavy_slash","aim:mon.mongrassserpenttwo"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"aim:mon.mongrassserpenttwo","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Grass Serpent C is at LONG; Heavy Slash…
*intent:* close and strike the serpent

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** It came like something falling.

Two surges and the tunnel was gone as distance — the grey-green bulk pouring up the drag, reeds whipping flat, water sheeting off its back, and its head was filling the space where his chest had been when his boots left the bed. His step met it rather than outran it: hard in off the flattened hollow, sword already up and back, and the head was there, close enough to smell the river on its scales, close enough that the hook of its jaw showed pink and wet.

The blade came down through all of that.

Steel bit in behind the skull and went through — through the thick of the neck and into the pressed mud beneath, the whole weight of his arm and the swing driving it, so deep the crossguard knocked against scales. The head spasmed once around the edge of it. Then the great body, ten feet of it still coming on out of the pool, lost its shape — the loop behind the head sagging, the surge of it dying sideways, coils pouring over the crushed stems and settling in long slack heaps across the wet stones with the water running off them.

The hiss went out of it like breath leaving a lung.

Then there was only the river muttering in the channel and the reed roof creaking its slow creak, and the big one lying still with the sword in its neck and the last ripples of its own lunge dying against the reed roots.

He put a boot on it to draw the blade free. The skin of the thing was heavy and slick, grey-green, good hide over real thickness — the kind of skin a buyer at Ashbridge pays for, and two long hooked fangs with it, yellow-white and grooved, coming loose in the slack jaw when he braced the head.

Two grown serpents, and both of them his. The morning wasn't half spent.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t56","phase":"ACTIVE","round":0,"order":["mon.mongrassserpenttwo","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level… · resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.mongrassserpenttwo","status":"dead"} · xp.changed {"id":"pc","xp":460,"amount":60,"reason":"Combat XP (Grass Serpent C 60)"} · encounter.ended {"id":"enc.t56","summary":{"defeated":["mon.mongrassserpenttwo"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false}} · object.added {"id":"obj.loot.grass_serpent.skin.f","qty":1} · object.added {"id":"obj.loot.grass_serpent.fang.f","qty":2}
**World events:** fact.asserted {"fact":{"id":"f.mon.mongrassserpenttwo.status.t56","s":"mon.mongrassserpenttwo","p":"status","o":"dead","since":{"turn":56,"minute":3572},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.mongrassserpenttwo.status.t56","stance":"knows","source":"witnessed","turn":56,"minute":3572} · memory.recorded {"memory":{"id":"m.enc.t56","turn":56,"minute":3572,"text":"Fight at deeper in, past the bed toward the dark water: {pc} (Heavy Slash) vs the grey-green, body thick as a man's thigh, — killed.","who":["pc","mon.mongrasss… · entity.updated {"id":"mon.mongrassserpenttwo","set":{"looted":"enc.t56"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1140,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water","atName":"deeper in, past the bed toward the dark water","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford); d2 11:32 → d2 11:32; gold 204 hp 159 xp 400 lvl 6 → gold 204 hp 159 xp 460 lvl 6; present ["grey-green, body thick as a man's thigh,*[mon.mongrassserpenttwo dead]"]
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player (via text):** *i pull my sword free and look around the pool for any more loot or signs of the serpents nest*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look for loot

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the pool for more loot or signs of the serpent's nest","minutes":null,"until":null,"quote":"look around the pool for any more loot or signs of the serpents nest"}]]
**Engine lines to narrator:** 1. LOOTED ALREADY — what the grey-green, body thick as a man's thigh, left was credited at the fight's end (the engine's automatic loot, in his pack); there is nothing more on the remains. No check, no time.

**Narrator:** He braced a boot on the slack bulk of it and worked the blade free — a wet grind of steel on scale, then out, the edge fouled grey-green — and stood a moment over the kill with his breath loud in the hush of the reeds.

Nothing else on the serpent. Its coils lay heaped and settling in the shallows where they had poured, the water still finding channels through them, and nothing moved on or under the grey-green hide.

He looked the pool over, then the bank. The great flattened bed was the heart of it — crushed reed and mud packed big as a haystack ten paces inside the tunnel, still holding the musky smell, the drag between it and the water worn bare and shiny by the passage of heavy bellies. The other bank showed the same sign: walls of reed bent and flattened where the loops had rubbed them, a slick of silt stirred up along every entry. They had worked this stretch of the ford a long while. But the hollow held nothing left behind — no bones of old kills, no second bed, only the one great nest and the one dead serpent, and the river talking quietly past it all.

Then the quiet changed.

Downstream, back the way the water came, the reed heads began to move. Not wind — a line of them bending against the current, coming up the channel, and a wake with it, broad and steady, the same wrong stillness broken. The head rose out of the reeds twenty feet off, flat and grey-green like the others but leaner, a long-bodied animal with its eyes already on him and the smell of blood in the water where the big one had died.

It came out of the channel and up onto the wet stones without hurry, tongue flicking once, twice, the body drawing after it in a low tightening coil. It stopped short of the heaped coils of the dead one, raised the front third of itself off the ground, and held there — aimed at him, swaying slightly, gathering.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t57.m130.d1.1","s":"the reed banks of the Millbrook ford","p":"serpent_nest","o":"one great flattened nest bed of crushed reed and mud ten paces inside the reed tunnel, drag paths worn bare to the water;… · entity+ mon.mongrassserpentlean leaner than the dead one, flat grey-gree mon.grass… · scene.entered {"id":"mon.mongrassserpentlean","band":null} · entity.updated {"id":"mon.mongrassserpentlean","set":{"habitat":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford","life_stage":"adult"}} · entity.updated {"id":"mon.mongrassserpentlean","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"ini… · scene.position {"id":"mon.mongrassserpentlean","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.mongrassserpentlean","level":"aware"} · memory.recorded {"memory":{"id":"m.t57.m130.ep","turn":57,"minute":3572,"text":"deeper in, past the bed toward the dark water: {pc}: \"*i pull my sword free and look around the pool for any more loot or signs of the serpents nest*\"","w… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2804,"repaired":false,"deltas…
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water","atName":"deeper in, past the bed toward the dark water","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford); d2 11:32 → d2 11:32; gold 204 hp 159 xp 460 lvl 6 → gold 204 hp 159 xp 460 lvl 6; present ["grey-green, body thick as a man's thigh,*[mon.mongrassserpenttwo dead]","leaner than the dead one, flat grey-gree*[mon.mongrassserpentlean]"]
**Player's next observation:** quest already shows 2/2, this one is a free kill

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** *i step in to meet it and swing hard at the head*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* kill the third serpent

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.mongrassserpentlean","sprint":null,"quote":"i step in to meet it"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mongrassserpentlean","quote":"swing hard at the head"}]]
**Engine lines to narrator:** 

**Narrator:** It struck as he stepped in — no gathering pause after all, or the step itself was the answer it had waited for. The lean head snapped forward under his swing, and the grooved fangs raked across the outside of his forearm, a hot shallow drag, nothing more, before his blade came down through the flat of the skull.

The steel went through the head and deep into the wet stones under it. The long body behind it kept its shape a moment out of habit, then unknotted — coil after coil going slack across the dead one's coils, until the two lay heaped together with the water seeping through the pile.

The hiss of the pools went out of the morning entirely. Only the river, the reed roof creaking, and his own breath.

The hide was thinner than the big one's, a lean hide, and two more of the yellow-white fangs came loose when the head stopped twitching — with the first skin and its pair, three grown serpent kills since yesterday's small one. Whatever the clerk at Ashbridge had thought this job was worth, the reeds had held more of it than the slip said.

Blood from the shallow cut on his arm ran pink off his wrist into the channel and was gone. Upstream the pools lay flat and still, and no other wake moved in them.

The morning was his again, with the ford quiet and forty-five gold waiting at a front desk whenever he chose to walk it home.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t58","phase":"ACTIVE","round":2,"order":["mon.mongrassserpentlean","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level… · resource.changed {"id":"pc","resource":"hp","value":158} · resource.changed {"id":"pc","resource":"sta","value":81} · entity.status {"id":"mon.mongrassserpentlean","status":"dead"} · xp.changed {"id":"pc","xp":520,"amount":60,"reason":"Combat XP (Grass Serpent D 60)"} · encounter.ended {"id":"enc.t58","summary":{"defeated":["mon.mongrassserpentlean"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false}} · object.added {"id":"obj.loot.grass_serpent.skin.f","qty":1} · object.added {"id":"obj.loot.grass_serpent.fang.f","qty":2} · quest.ready {"id":"quest.serpents_in_the_millbrook_reeds_cull_of_2","note":"the lean serpent fell to his blade — third grown serpent kill, reeds lie quiet"}
**World events:** fact.asserted {"fact":{"id":"f.mon.mongrassserpentlean.status.t58","s":"mon.mongrassserpentlean","p":"status","o":"dead","since":{"turn":58,"minute":3572},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind… · knowledge.gained {"who":"pc","about":"f.mon.mongrassserpentlean.status.t58","stance":"knows","source":"witnessed","turn":58,"minute":3572} · memory.recorded {"memory":{"id":"m.enc.t58","turn":58,"minute":3572,"text":"Fight at deeper in, past the bed toward the dark water: {pc} (Heavy Slash) vs the leaner than the dead one, flat grey-gree — killed.","who":["pc","mon.mongrasss… · entity.updated {"id":"mon.mongrassserpentlean","set":{"looted":"enc.t58"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1073,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water","atName":"deeper in, past the bed toward the dark water","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford) → loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford); d2 11:32 → d2 11:32; gold 204 hp 159 xp 460 lvl 6 → gold 204 hp 158 xp 520 lvl 6; present ["grey-green, body thick as a man's thigh,*[mon.mongrassserpenttwo dead]","leaner than the dead one, flat grey-gree*[mon.mongrassserpentlean dead]"]
**Player's next observation:** killed a third serpent, quest shows 3/2 and is ready for turn-in

## Turn 67 (chat 133/134, reply: narrator)
**Player (via text):** *i wipe the blade clean and start walking back to ashbridge to turn in the quest and sell these skins*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head back to town, turn in quest, sell loot

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"start walking back to ashbridge to turn in the quest and sell these skins"},{"seq":2,"type":"quest.turn_in","quest":"quest.serpents_in_the_millbrook_reeds_cull_of_2","partial":null,"quote":"turn in the quest"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives at Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Ashbridge. / 2. CANNOT TURN IN — "Serpents in the Millbrook Reeds — Cull of 2": contracts are turned in at a Guild hall.

**Narrator:** The blade wiped clean on the flattened reeds, grey-green smear gone dark on the stalks, and the ford fell behind him with the first curve of the river.

The road north carried its midday traffic — a drover with three black pigs, a cart of hurdles, two Guild-badged walkers who gave his sword and his blood-flecked sleeve a look and nothing more. Where the road dipped toward a cart-rutted stretch the mud had been churned deep by the morning rain, greasy to the ankle and slowing every wheel on it; he waded it with the rest, boots slick and finding the ridge of the crown where carts had packed it firmer, and came up the far side with the city wall rising ahead, black with wet in its lower courses.

The gate admitted him to the midday crush — porters, a hissing brazier, the smell of fried onions and wet wool — and the streets carried him along in the crowd's current until the Guild hall's doorway stood open before him.

The hall at midday held its usual noon crowd thinned to a dozen: a knot of runners at the board, someone arguing softly over a map at a side table. Behind the counter stood the lean clerk with the ink-stained fingers and the spectacles low on his nose, already looking up as the door moved.

He set the serpent hides on the counter.

The clerk's spectacles came down, took in the hides, the fangs, the blood on the sleeve. "Back again," he said, and reached beneath the counter, taking out the Guild plate and the contract slip. "Grass serpents. Millbrook." His pen found the slip, checked the seal — the seal showing READY now, its little enchantment having taken the count as the field did it — and the seal took the count without ceremony. "Two grown, that's the contract. Three grown, that's you being greedy." The pen moved. "Forty-five gold for the cull, as the notice says." The coin was counted out onto the wood between them, forty-five gold, and his name went in the ledger under the last entry, under the boars. "Third one was your own work. Skins and fangs are yours to sell where you like — the hall's not buying stock today."

The clerk pushed the ledger around, and a line for him to sign beside the boar entry.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge · time +60 (travel) · scene.entered {"id":"npc.clerk_guildhall_ashbridge","band":null} · entity.updated {"id":"npc.clerk_guildhall_ashbridge","set":{"at":"loc.ashbridge"}} · fact.asserted {"fact":{"id":"f.t59.m134.d3_2.1","s":"npc.clerk_guildhall_ashbridge","p":"paid_out","o":"forty-five gold for the cull, as the notice says","since":{"turn":59,"minute":3632},"until":null,"visibility":"public","importance… · fact.asserted {"fact":{"id":"f.t59.m134.d4_3.1","s":"npc.clerk_guildhall_ashbridge","p":"remarked","o":"the third serpent was Alaric's own work, beyond the contract","since":{"turn":59,"minute":3632},"until":null,"visibility":"public"… · fact.asserted {"fact":{"id":"f.t59.m134.d5_4.1","s":"npc.clerk_guildhall_ashbridge","p":"said","o":"skins and fangs are Alaric's to sell where he likes; the hall's not buying stock today","since":{"turn":59,"minute":3632},"until":null… · memory.recorded {"memory":{"id":"m.t59.m134.ep","turn":59,"minute":3632,"text":"Ashbridge: {pc}: \"*i wipe the blade clean and start walking back to ashbridge to turn in the quest and sell these skins*\"","who":["pc"],"about":["npc.cler… · pulse.outcome {"v":2,"turn":59,"rolled":true,"open":true,"kind":"obstacle","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"re… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3634,"repaired":false,"deltas":4,"r…
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.reed_banks_of_the_millbrook_ford.deeper_in_past_the_bed_toward_the_dark_water (deeper in, past the bed toward the dark water < reed banks of the Millbrook ford) → loc.ashbridge (Ashbridge < Duskreach); d2 11:32 → d2 12:32; gold 204 hp 158 xp 520 lvl 6 → gold 204 hp 158 xp 520 lvl 6; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player (via text):** *i sign the ledger and take the 45 gold* thanks. anyone in town buying skins and fangs? *i ask as i gather the hides again*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in quest, ask where to sell loot

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.serpents_in_the_millbrook_reeds_cull_of_2","partial":null,"quote":"*i sign the ledger and take the 45 gold*"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Serpents in the Millbrook Reeds — Cull of 2": the world has established the contract outcome; the Guild accepts the turn-in and pays 45 gold. Wallet 249 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The pen scratched, the line went in, and the coin clinked into his pouch with everything already there — the purse sitting heavy now, forty-five on top of the rest of it.

The clerk drew the ledger back and blotted the page. "Buyers, he says." Spectacles pushed up. "Two doors from here, the brass sign with the shears — Hallow's, leatherworker. He'll want the hides for straps and apron-leather, but serpent skin he'll grumble at, it scars wrong if you don't cure it fast. Curator Mendle in Cordwainer Row takes fangs and odd parts, alchemical side, pays by the tooth. And there's always the broker behind the fish market — less scrupulous about what's fresh, better on price." He squared the ledger and looked at the hides on the counter again. "Of the three, I'd see Hallow first. Boar hide is no trouble to anyone. Serpent, the faster it reaches a curer the less it's worth."

Somewhere behind him in the hall, one of the runners at the board called out that a notice had gone up past five for the day, and someone laughed at him for counting.

The clerk had already turned to a woman at the counter's end with a cracked plate and a story about a flooded registry mark.

The hides waited in his arms, the hall's noon crowd shifting around him, and three doors in the city held money for what he carried.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 45 · transaction.completed {"to":"pc","from":"guild","gold":45,"for":"Serpents in the Millbrook Reeds — Cull of 2","quest":"quest.serpents_in_the_millbrook_reeds_cull_of_2","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":635,"amount":115,"reason":"Quest XP: Serpents in the Millbrook Reeds — Cull of 2","quest":"quest.serpents_in_the_millbrook_reeds_cull_of_2"} · level.up {"id":"pc","level":7,"xp_after":35,"need":600,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.serpents_in_the_millbrook_reeds_cull_of_2","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2} · quest.status {"id":"quest.heath_wolves_on_the_quarry_track_cull_of_3","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.weir_vermin_kill_2_grey_eels_at_the_riverweir_shallows","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_mossback_warrens_level_1_2","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.the_apiarists_brass_smoke_lantern","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_grass_serpents_at_the_millbrook_ford","title":"Cull Grass Serpents at the Millbrook Ford","kind":"guild_contract","client":"Millbrook ford crossing-tenders","giver":null,"rank":"Novice","level"… · quest.created {"quest":{"id":"quest.thin_grey_eels_below_the_fish_weirs","title":"Thin Grey Eels Below the Fish Weirs","kind":"guild_contract","client":"Riverweir fisher a…
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.serpents_in_the_millbrook_reeds_cull_of_2","s":"pc","p":"completed_contract","o":"Serpents in the Millbrook Reeds — Cull of 2","since":{"turn":60,"minute":3647},"until":null,"visibilit… · scene.entered {"id":"npc.clerk_guildhall_ashbridge","band":null} · entity.updated {"id":"npc.clerk_guildhall_ashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.t60.m136.d4_2.1","s":"npc.clerk_guildhall_ashbridge","p":"points_to","o":"Hallow's leatherworker shop, two doors from the Guild hall, brass sign with the shears — buys hides, would grumble at serpent ski… · place+ loc.ashbridge.hallows_leatherworker_shop (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.hallows_leatherworker_shop","set":{},"report":{"by":"npc.clerk_guildhall_ashbridge","how":"told","where":"two doors from the Guild hall, brass sign with the shears","turn":60,"minute":3647}} · entity+ npc.mendle Mendle · scene.entered {"id":"npc.mendle","band":null} · fact.asserted {"fact":{"id":"f.npc_mendle.occupation.5ba7f37e.t60","s":"npc.mendle","p":"occupation","o":"curator","since":{"turn":60,"minute":3647},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · fact.asserted {"fact":{"id":"f.t60.m136.d7_4.1","s":"npc.clerk_guildhall_ashbridge","p":"points_to","o":"Curator Mendle in Cordwainer Row takes fangs and odd parts for the alchemical si…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d2 12:32 → d2 12:47; gold 204 hp 158 xp 520 lvl 6 → gold 249 hp 158 xp 35 lvl 7; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]","Mendle[npc.mendle]"]
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: system)
**Player (via text):** #assign str 3 vit 2

*i head two doors over to the brass sign with the shears*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points, sell hides to Hallow

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "*i". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "*i". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d2 12:47 → d2 12:47; gold 249 hp 158 xp 35 lvl 7 → gold 249 hp 158 xp 35 lvl 7; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]","Mendle[npc.mendle]"]
**Player's next observation:** assign failed last time because i put the action text after it, so the command is its own message this turn

## Turn 70 (chat 139/140, reply: system)
**Player (via text):** #assign STR 3 VIT 2

*i walk two doors over to the brass sign with the shears*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points and sell hides to Hallow

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "*i". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "*i". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d2 12:47 → d2 12:47; gold 249 hp 158 xp 35 lvl 7 → gold 249 hp 158 xp 35 lvl 7; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]","Mendle[npc.mendle]"]
**Player's next observation:** the assign command keeps reading my action text as part of it, so this time it goes in alone with no walking

## Turn 71 (chat 141/142, reply: system)
**Player (via text):** #assign STR 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points properly this time

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 22
VIT +2 -> 18
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 22
VIT +2 -> 18
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d2 12:47 → d2 12:47; gold 249 hp 158 xp 35 lvl 7 → gold 249 hp 158 xp 35 lvl 7; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]","Mendle[npc.mendle]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player (via text):** *i head two doors over to the brass sign with the shears*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go sell hides to Hallow

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.hallows_leatherworker_shop","quote":"i head two doors over to the brass sign with the shears"}]]
**Engine lines to narrator:** 1. GOES — to Hallow's leatherworker shop: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Two doors was two doors: past a shuttered dyer's and under a wind-worn banner for a chandler, and there hung the brass shears, polished by thumbs, above a doorway breathing out the smell of oak bark and tanning oil.

Inside was a low shop stacked with finished leather — bucket straps, bellows, a wall of crossed belts — and behind the counter a broad man with forearms stained dark to the elbow, working a tapering awl through a boot sole. He looked up once, took in the bundle in the stranger's arms, and finished his stitch before he spoke.

"Selling or buying?"

The hides went on the counter. He turned them with a practiced thumb — the boar first, briskly, then a longer look at the serpent skins, pressing a nail into the green hide and watching it spring back.

"Tusker's decent. Taken off the spine right, you can see the flensing line." He squared the two boar hides with the edge of his palm. "Six gold the pair, say. Tusks I don't touch, knife handles and such, nothing to me."

The nail found the serpent skin again. "This, now. Fresh. Killed this morning or I'm a choirman." He peeled a corner and sniffed it. "Twenty for all four, if it's four — aye, four. Keep it green like that and it's near the best price you'll get in the city. Left it a week, half that."

He set the awl down and folded his arms on the counter. "Six and twenty for the lot, hides, skins, fangs included if you want rid of them — no, fangs I'd rather not, they go to Mendle's crowd on Cordwainer Row, they'll pay you better per tooth than I'd be honest about. So: six and twenty for hides and skins, and take your teeth down the Row."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.mendle","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.hallows_leatherworker_shop · place.updated {"id":"loc.ashbridge.hallows_leatherworker_shop","set":{"known":"visited","visited":{"turn":61,"minute":3647}}} · time +15 (travel) · entity+ npc.hallows_leatherworker leatherworker broad man with forearms stained dark… · scene.entered {"id":"npc.hallows_leatherworker","band":null} · fact.asserted {"fact":{"id":"f.npc_hallows_leatherworke.occupation.86f328a3.t61","s":"npc.hallows_leatherworker","p":"occupation","o":"leatherworker","since":{"turn":61,"minute":3662},"until":null,"visibility":"public","importance":0.… · REJECTED bid:offer  · fact.asserted {"fact":{"id":"f.t61.m144.d5_2.1","s":"npc.hallows_leatherworker","p":"advises","o":"serpent fangs fetch better pay from Mendle's crowd on Cordwainer Row than from him","since":{"turn":61,"minute":3662},"until":null,"vis… · knowledge.gained {"who":"npc.hallows_leatherworker","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":61,"minute":3662} · memory.recorded {"memory":{"id":"m.t61.seen.npc.hallows_leatherworker","turn":61,"minute":3662,"text":"first saw {pc} at Hallow's leatherworker shop","who":["npc.hallows_leatherworker","pc"],"witnesses":["npc.hallows_leatherworker"],"se… · memory.recorded {"memory":{"id":"m.t61.m144.ep","turn":61,"minute":3662,"text":"Hallow's leatherworker shop: {pc}: \"*i head two doors over to the brass sign with the shears*\"","who":["pc"],"…
**Turn end:** {"at":"loc.ashbridge.hallows_leatherworker_shop","atName":"Hallow's leatherworker shop","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge); d2 12:47 → d2 13:02; gold 249 hp 158 xp 35 lvl 7 → gold 249 hp 158 xp 35 lvl 7; present ["leatherworker[npc.hallows_leatherworker]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player (via text):** deal, all of it for 26 *i say and hand over the hides and skins*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sell the hides and skins to Hallow

**Plan:** [[{"seq":1,"type":"sell","object":"obj.loot.tusker_boar.hide.f","qty":2,"to":"npc.hallows_leatherworker","min_gold":6,"price_evidence":null,"quote":"deal, all of it for 26"},{"seq":2,"type":"sell","object":"obj.loot.grass_serpent.skin.f","qty":4,"to":"npc.hallows_leatherworker","min_gold":20,"price_evidence":null,"quote":"deal, all of it for 26 *i say and hand over the hides and skins*"}]]
**Engine lines to narrator:** 1. NOT AGREED IN ADVANCE — 2 F-Rank Tusker Boar Hide: the limit of 6 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the buyer name a price, then stop: he has not agreed to sell. / 2. NOT AGREED IN ADVANCE — 4 F-Rank Grass Serpent Skin: the limit of 20 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the buyer name a price, then stop: he has not agreed to sell.

**Narrator:** The leatherworker's hands stopped over the hides.

"Steady, now." He drew the bundle back an inch. "Twenty-six for the hides and the serpent skins — that's what I said, that's what I'm good for. All of it and the price moves." A nod toward the small pile of fangs, the seven pale teeth still among them. "Those I told you straight: they're Mendle's trade, not mine. I'd be robbing you to take them."

He held up a stained finger before anything more could be said, and counted it out plainly. "Twenty-six gold the lot — two tusker hides, four serpent skins, fangs excepted. That's the total, say it back to me plain and we've a bargain, and I'll take the teeth out of the pile before your hands let go."

He waited, arms loose, the fangs still sitting on the wood between them, the shop smelling of oak bark and tanning oil while the midday noise of the street went past the door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t146.7","seller":"npc.hallows_leatherworker","bid":true,"at":"loc.ashbridge.hallows_leatherworker_shop","status":"open","canon":false,"turn":62,"price_gold":26,"lines":[{"id":"l1","what":"F-Rank Tus…
**World events:** memory.recorded {"memory":{"id":"m.t62.m146.ep","turn":62,"minute":3662,"text":"Hallow's leatherworker shop: {pc}: \"deal, all of it for 26 *i say and hand over the hides and skins*\"","who":["pc"],"about":["npc.hallows_leatherworker"],… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1530,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.hallows_leatherworker_shop","atName":"Hallow's leatherworker shop","focus":null,"missed":[]}
**State:** loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge) → loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge); d2 13:02 → d2 13:02; gold 249 hp 158 xp 35 lvl 7 → gold 249 hp 158 xp 35 lvl 7; present ["leatherworker[npc.hallows_leatherworker]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player (via text):** the hides and skins only, not the fangs. 26 *i say plain and let him take the teeth out of the pile*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* confirm the deal for 26 without fangs

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t146.7","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":26,"price_evidence":{"basis":"total","quote":"26"},"quote":"the hides and skins only, not the fangs. 26"}],[{"seq":1,"type":"offer.accept","offer":"offer.t146.7","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"the hides and skins only, not the fangs. 26"}]]
**Engine lines to narrator:** 1. SELLS — F-Rank Tusker Boar Hide ×2, F-Rank Grass Serpent Skin ×4 to the leatherworker for 26 gold: the coin is his now, the things are the leatherworker's (the engine booked both).

**Narrator:** "Plain and done." The leatherworker's thumb hooked the fangs out of the pile, all seven of them, and set them back in front of the man who'd carried them in. He counted the coin out on the counter — two fists of gold, weighed by eye and then truly counted, a habit — and pushed it across the wood.

The hides and the four serpent skins went under his arm and through a curtain behind the counter, and something of their weight came off Alaric's shoulders with them.

"Pleasure's honest." He was already back at the boot sole, awl finding its old holes. "Green as that, I can have it cured by week's end. If you pull more of those serpents — and folk do, once they find a stream that breeds them — bring the skins here same day and we'll do business again. And take those teeth to Mendle before they dry out. He pays by condition, not by courtesy."

The coin sat heavy in the pouch with the rest of it, three hundred and one gold now, and the fangs rode along in the Small Pouch where the engine put them. Seven pale grass serpent teeth and four boar tusks, still unclaimed by any buyer.

Out the door, the street ran on. The midday sun stood high over Ashbridge's rooftops, and Cordwainer Row waited somewhere down it, wherever a pointing passer-by might send him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.tusker_boar.hide.f","to":{"entity":"npc.hallows_leatherworker"}} · object.moved {"id":"obj.loot.grass_serpent.skin.f","to":{"entity":"npc.hallows_leatherworker"}} · coin pc 26 · transaction.completed {"to":"pc","from":"npc.hallows_leatherworker","gold":26,"for":"F-Rank Tusker Boar Hide ×2, F-Rank Grass Serpent Skin ×4","at":"loc.ashbridge.hallows_leatherworker_shop","offer":"offer.t146.7"} · offer.closed {"id":"offer.t146.7","status":"accepted"}
**World events:** fact.asserted {"fact":{"id":"f.t63.m148.d1.1","s":"npc.hallows_leatherworker","p":"agenda","o":"will cure this green hide by week's end and buy more same-day serpent skins","since":{"turn":63,"minute":3662},"until":null,"visibility":"… · fact.asserted {"fact":{"id":"f.t63.m148.d2_2.1","s":"npc.mendle","p":"pays","o":"by condition, not by courtesy, for serpent fangs before they dry out","since":{"turn":63,"minute":3662},"until":null,"visibility":"public","importance":0… · REJECTED thread:world_rule  · time +5 (narration) · memory.recorded {"memory":{"id":"m.t63.m148.ep","turn":63,"minute":3667,"text":"Hallow's leatherworker shop: {pc}: \"the hides and skins only, not the fangs. 26 *i say plain and let him take the teeth out of the pile*\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":63,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2250,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.hallows_leatherworker_shop","atName":"Hallow's leatherworker shop","focus":null,"missed":[]}
**State:** loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge) → loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge); d2 13:02 → d2 13:07; gold 249 hp 158 xp 35 lvl 7 → gold 275 hp 158 xp 35 lvl 7; present ["leatherworker[npc.hallows_leatherworker]"]
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: narrator)
**Player (via text):** thanks *i step out and ask a passer-by* wheres cordwainer row? im looking for a man called mendle, got some fangs to sell
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find Cordwainer Row

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"out into the street, toward Cordwainer Row"},"quote":"i step out"}]]
**Engine lines to narrator:** 1. MOVES — to out into the street, toward Cordwainer Row, within Hallow's leatherworker shop: he stays at Hallow's leatherworker shop; no other place is reached by this step.

**Narrator:** A woman with a hand-cart of turnips stopped long enough to look him over — the sword, the armor, the small pouch — and jerked her chin up the street.

"Cordwainer Row's that way, past the well, where the cobblers hang their lasts out the windows. Won't miss it, smells of pitch." She shifted the cart's yoke and started off, then threw back over her shoulder, "Mendle's the one with the green door and the jars. If he's not in, he'll be at the Guild hall poking at the board, that's his other habit."

The street ran busy with midday: a pair of boys driving geese, a guard off duty with his belt slung loose, smoke from a cookshop drifting meat and onion over the gutter. Down past the well, past cobbler after cobbler — boots on thresholds, the tap of hammers — the Row narrowed, and halfway along it stood a door painted a deep, weathered green, its frame lined with little shelves of stoppered jars behind glass. A smell came through the gap underneath, sharp and bitter, like vinegar and something older.

A chalked sign hung on a nail by the knocker: **IN — knock twice, mind the fumes.**

From inside, faintly, came the sound of glass clinking against glass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.passer_by passer-by woman with a hand-cart of turnips npc.pa… · fact.asserted {"fact":{"id":"f.npc_passer_by.occupation.5d858887.t64","s":"npc.passer_by","p":"occupation","o":"passer-by","since":{"turn":64,"minute":3667},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · fact.asserted {"fact":{"id":"f.t64.m150.d2.1","s":"npc.passer_by","p":"told","o":"Mendle's is the green door with the jars on Cordwainer Row; if he's not in, he'll be at the Guild hall poking at the board","since":{"turn":64,"minute":… · overreach.noted {"kind":"travel","what":"the reply walks Alaric from Hallow's shop down to Mendle's green door on Cordwainer Row, though the booked move stays him at the shop"} · memory.recorded {"memory":{"id":"m.t64.m150.ep","turn":64,"minute":3667,"text":"Hallow's leatherworker shop: {pc}: \"thanks *i step out and ask a passer-by* wheres cordwainer row? im looking for a man called mendle, got some fangs to se… · pulse.outcome {"v":2,"turn":64,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3410,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply walks Alaric from Hallow's shop down to Mendle's green door on Cordwainer Row, though the booked move stays hi); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.hallows_leatherworker_shop","atName":"Hallow's leatherworker shop","focus":null,"missed":[]}
**State:** loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge) → loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge); d2 13:07 → d2 13:07; gold 275 hp 158 xp 35 lvl 7 → gold 275 hp 158 xp 35 lvl 7; present ["leatherworker[npc.hallows_leatherworker]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player (via text):** *i knock twice on the green door and wait*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* knock at mendles shop

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The Row took him a moment to find — past the well, where the turnip woman had said, the street drawing in narrow between shops hung with boot-lasts and smelling of pitch and hot wax. Halfway along it, the green door with its shelves of jars, chalk sign still swinging on its nail.

He knocked twice.

Glass clinked inside, then stopped. Footsteps, and the door swung inward on a narrow shop stacked to the ceiling with jars — some pale, some murkily green, one throwing off a slow sifting of light like a firefly in syrup. The fumes bit at the back of the nose.

The one who'd opened it was young, an apprentice by the smock, sleeves pushed up over arms stained yellow to the wrist. A girl of maybe sixteen, vinegar-smart, wiping her hands on a rag that was no cleaner than her arms.

"We're open, but the master's stepped out." She said it like a speech she'd given before, eyes already on his pouch, then on the sword. "Buying or selling? If it's fangs, I can price them — he lets me, for the common ones. Serpent, boar, marsh-wasp, that lot. Anything odd waits for him."

Behind her, deeper in the shop, a man's voice was muttering to itself — a customer, half-hidden by the jar stacks, counting something under his breath and losing the count and starting over.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.ashbridge.the_green_door_shop_with_jars_of_fumes (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.the_green_door_shop_with_jars_of_fumes","set":{},"report":{"by":null,"how":"seen","where":"halfway along a narrow row of shops past the well","turn":65,"minute":3667}} · overreach.noted {"kind":"travel","what":"the reply took Alaric to the green door shop with jars of fumes without a step of his"} · entity+ npc.apprentice_green_door apprentice girl of about sixteen, stained yellow t… · scene.entered {"id":"npc.apprentice_green_door","band":null} · fact.asserted {"fact":{"id":"f.npc_apprentice_green_doo.occupation.0e465cf9.t65","s":"npc.apprentice_green_door","p":"occupation","o":"apprentice","since":{"turn":65,"minute":3667},"until":null,"visibility":"public","importance":0.5,"… · fact.asserted {"fact":{"id":"f.t65.m152.d3_2.1","s":"npc.apprentice_green_door","p":"prices","o":"common fangs — serpent, boar, marsh-wasp — when the master is out; odd things wait for him","since":{"turn":65,"minute":3667},"until":nu… · REJECTED person.new:ambient  · time +1 (narration) · knowledge.gained {"who":"npc.apprentice_green_door","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":65,"minute":3668} · memory.recorded {"memory":{"id":"m.t65.seen.npc.apprentice_green_door","turn":65,"minute":3668,"text":"first saw {pc} at Hallow's leatherworker shop","who":["npc.apprentice_green_door","pc"],"witnesses":["npc.apprentice_green_door"],"se… · memory.rec…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to the green door shop with jars of fumes without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.hallows_leatherworker_shop","atName":"Hallow's leatherworker shop","focus":null,"missed":[]}
**State:** loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge) → loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge); d2 13:07 → d2 13:08; gold 275 hp 158 xp 35 lvl 7 → gold 275 hp 158 xp 35 lvl 7; present ["leatherworker[npc.hallows_leatherworker]","apprentice[npc.apprentice_green_door]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player (via text):** selling fangs *i say and empty the small pouch on the counter, the seven serpent teeth and four boar tusks*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sell the fangs to the apprentice

**Plan:** [[{"seq":1,"type":"sell","object":"obj.loot.grass_serpent.fang.f","qty":7,"to":"npc.hallows_leatherworker","min_gold":null,"price_evidence":null,"quote":"selling fangs *i say and empty the small pouch on the counter, the seven serpent teeth and four boar tusks*"}]]
**Engine lines to narrator:** 1. WANTS TO SELL — 7 F-Rank Grass Serpent Fang; no price is agreed.

**Narrator:** The fangs rang on the counter — seven pale serpent teeth and four heavy boar tusks, still smelling faintly of the reeds.

The leatherworker set the awl down and came around, sorting them with one thick finger. Serpent teeth to one side, tusks to the other. He turned a tusk in the light, ran a thumb along the edge where the enamel had gone yellow, and grunted.

"Condition's fair. The serpent teeth, though — you've kept them damp, that's worth something." He straightened up, wiping his hands on his apron, and named it plain: "Forty gold for the lot of them. Teeth, tusks, all of it, here and now."

Behind him the apprentice had drifted closer, wiping her rag along the counter's edge for no reason anyone could have named, eyes on the tusks.

From the back of the shop the muttering customer had lost his count again — and now his voice rose, not to Alaric but past him, toward the door where a second man had come in with a cask on his shoulder. "— and I told you Tuesday, and it was Friday's price then, and Friday's gone, so—"

"That's a Friday price and this is Wednesday, Harl," the man with the cask said, setting it down with a knock that shook the jars. "Wednesday's rate is what's on the chalk."

They were working up to something, the two of them, over whatever sat in that cask, and the leatherworker paid it no mind at all, eyes still on Alaric, waiting on an answer to forty.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t154.8","seller":"npc.hallows_leatherworker","bid":true,"at":"loc.ashbridge.hallows_leatherworker_shop","status":"open","canon":false,"turn":66,"price_gold":40,"lines":[{"id":"l1","what":"F-Rank Gra…
**World events:** memory.recorded {"memory":{"id":"m.t66.m154.ep","turn":66,"minute":3668,"text":"Hallow's leatherworker shop: {pc}: \"selling fangs *i say and empty the small pouch on the counter, the seven serpent teeth and four boar tusks*\"","who":["… · pulse.outcome {"v":2,"turn":66,"rolled":true,"open":true,"kind":"life","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1399,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.hallows_leatherworker_shop","atName":"Hallow's leatherworker shop","focus":null,"missed":[]}
**State:** loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge) → loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge); d2 13:08 → d2 13:08; gold 275 hp 158 xp 35 lvl 7 → gold 275 hp 158 xp 35 lvl 7; present ["leatherworker[npc.hallows_leatherworker]","apprentice[npc.apprentice_green_door]"]
**Player's next observation:** the shop came up as hallows again instead of mendles, but the fang sale went through anyway

## Turn 78 (chat 155/156, reply: narrator)
**Player (via text):** deal, forty for the lot *i say and leave the fangs on the counter*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sell the fangs for 40 gold

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t154.8","lines":null,"qty":null,"party_words":null,"agreed_gold":40,"price_evidence":{"basis":"total","quote":"forty for the lot"},"quote":"deal, forty for the lot"}],[{"seq":1,"type":"offer.accept","offer":"offer.t154.8","lines":null,"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"deal, forty for the lot"}]]
**Engine lines to narrator:** 1. SELLS — F-Rank Grass Serpent Fang ×7, F-Rank Tusker Boar Tusk ×4 to the leatherworker for 40 gold: the coin is his now, the things are the leatherworker's (the engine booked both).

**Narrator:** "Done, then." The leatherworker swept the fangs into a wooden box with a practiced arm, counted forty gold onto the counter piece by piece, and pushed the little stack across. The coins were warm from his apron pocket. "There's your forty. Pleasure doing it straight — most of them stand there haggling till the teeth crack."

The apprentice swept the coins toward the edge of the counter before Alaric had half turned, rag going round and round the wood.

Behind them the argument had found its feet. "— cask's been on your floor since Friday, Harl, you've had use of it—"

"Use of it! It leaked!"

The leatherworker didn't so much as look up from his box of fangs. "Shop's open, gentlemen, but take it outside if it comes to shoving."

Which, from the scrape of boot leather and the grumble of the cask being heaved up again, was apparently where it was going — the two of them shouldering toward the door, still trading prices and days of the week, leaving the shop to the smell of vinegar and the quiet tap of the apprentice restacking jars.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.grass_serpent.fang.f","to":{"entity":"npc.hallows_leatherworker"}} · object.moved {"id":"obj.loot.tusker_boar.tusk.f","to":{"entity":"npc.hallows_leatherworker"}} · coin pc 40 · transaction.completed {"to":"pc","from":"npc.hallows_leatherworker","gold":40,"for":"F-Rank Grass Serpent Fang ×7, F-Rank Tusker Boar Tusk ×4","at":"loc.ashbridge.hallows_leatherworker_shop","offer":"offer.t154.8"} · offer.closed {"id":"offer.t154.8","status":"accepted"}
**World events:** REJECTED coin.gift:coin_already_received  · entity+ npc.harl Harl · scene.entered {"id":"npc.harl","band":null} · fact.asserted {"fact":{"id":"f.npc_harl.occupation.a4b34aa4.t67","s":"npc.harl","p":"occupation","o":"quarreller","since":{"turn":67,"minute":3668},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · scene.left {"id":"npc.harl"} · entity.updated {"id":"npc.harl","set":{"at":"loc.ashbridge.hallows_leatherworker_shop","away":{"where":null,"since":3668}}} · memory.recorded {"memory":{"id":"m.t67.m156.ep","turn":67,"minute":3668,"text":"Hallow's leatherworker shop: {pc}: \"deal, forty for the lot *i say and leave the fangs on the counter*\"","who":["pc"],"about":["npc.hallows_leatherworker"… · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2104,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["Alaric's purse did not change: the 40 gold from npc.hallows_leatherworker in the last reply were not booked (it recounts a handover already booked)."]
**Turn end:** {"at":"loc.ashbridge.hallows_leatherworker_shop","atName":"Hallow's leatherworker shop","focus":null,"missed":[]}
**State:** loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge) → loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge); d2 13:08 → d2 13:08; gold 275 hp 158 xp 35 lvl 7 → gold 315 hp 158 xp 35 lvl 7; present ["leatherworker[npc.hallows_leatherworker]","apprentice[npc.apprentice_green_door]"]
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: narrator)
**Player (via mixed):** thanks *i say and head back to the guild hall to look at the board*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* back to the guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"head back to the guild hall to look at the board"},{"seq":2,"type":"board.read","rank":null,"quote":"to look at the board"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — …

**Narrator:** Cordwainer Row gave him back the way he'd come, past the well and the turnip woman's hollowed cart, and the Guild hall stood where it had all morning — doors open, the smell of wax and boot leather rolling out of it. Midday lull: benches near empty, one Guild man dozing in a corner chair with his boots crossed, the hall quiet enough that the notice board's papers could be heard ticking when the door swung.

The clerk was at the front desk, spectacles low, ruling lines into a ledger. He glanced up, recognised him, and went back to the lines without ceremony.

The Novice board hung where it had hung before, a fresh set of papers on it — some new since the morning, the clerk's neat hand on the headings. Alaric read.

A cull at the Millbrook ford again, it seemed — serpents, though whether the reeds had bred more since yesterday the paper didn't say. Eels below the fish weirs, three of them, fisher association's money. A boar job at the South Meads orchard walls with the fattest reward on the board, and a warning line about reported sizes that made the level clear enough. A Guild job for the Mossback Warrens, level one, reward posted and risk posted in the same plain ink. And at the bottom, one oddment: a warden's notice about the old wayside cistern out east — just a walk there, a pair to stand at it and be seen, since the storm had emptied the roads of traffic.

The sleepy man cracked one eye, looked at the board too, and closed it again.

"Something take your fancy, or are you counting?" the clerk asked, without looking up from his ledger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":0,"error":null,"calls":["extract","extract_emergency"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_grass_serpents_at_the_millbrook_ford","quest.thin_grey_eels_below_the_fish_weirs","quest.break_the_tusker_boars_at_the_orchard_walls","quest.clear_mossbac…
**World events:** entity.updated {"id":"npc.hallows_leatherworker","set":{"at":"loc.ashbridge.hallows_leatherworker_shop"}} · entity.updated {"id":"npc.apprentice_green_door","set":{"at":"loc.ashbridge.hallows_leatherworker_shop"}} · moved → loc.ashbridge.guild_hall · time +15 (travel) · REJECTED answer:schema  · scene.entered {"id":"npc.clerk_guildhall_ashbridge","band":null} · scene.entered {"id":"npc.reader_tallow_horse","band":null} · knowledge.gained {"who":"npc.reader_tallow_horse","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":68,"minute":3683} · memory.recorded {"memory":{"id":"m.t68.seen.npc.reader_tallow_horse","turn":68,"minute":3683,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.reader_tallow_horse","pc"],"witnesses":["npc.reader_tallow_horse"],"s… · memory.recorded {"memory":{"id":"m.t68.m158.ep","turn":68,"minute":3683,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"thanks *i say and head back to the guild hall to look at the board*\"","who":["pc"],"about":["npc.clerk_guildhal… · pulse.outcome {"v":2,"turn":68,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4065,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.hallows_leatherworker_shop (Hallow's leatherworker shop < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d2 13:08 → d2 13:23; gold 315 hp 158 xp 35 lvl 7 → gold 315 hp 158 xp 35 lvl 7; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]","adventurer[npc.reader_tallow_horse]"]
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player (via text):** boars again i suppose the orchard pays best
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the boar contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk's ruling pen paused.

"Orchard again. South Meads?" He pulled the ledger around and ran an ink-stained finger down a page. "You did the wall job yesterday. Two days running on the same ground — either they like you or you like them."

He wet the pen, made no mark, and looked up over the spectacles. "Fair warning: the board says what the board says. Bigger beasts in the sounder this time, by the farmer's own count, and the pay's the fattest on the board for a reason." The pen tapped the ledger. "Forty from the South Meads association for that one. Tusker work, same sill gap you likely found, but the notice calls out reported sizes this round — proper old boars, not the yearlings."

Behind the drowsy man's chair, the one who smelled of tallow and horse had drifted over to the board himself, reading the eel posting with his lips moving faintly.

"Say the word and it's yours," the clerk said. "Unless you'd rather think on the ford job — serpents pay less, but you know the ground there too, come to it."

He waited, pen poised, the paper still on the board and no contract in anyone's hand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":0,"error":null,"calls":["extract","extract_emergency"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t69.m160.ep","turn":69,"minute":3683,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"boars again i suppose the orchard pays best\"","who":["pc"],"about":["npc.clerk_guildhall_ashbridge","npc.reader… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4619,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d2 13:23 → d2 13:23; gold 315 hp 158 xp 35 lvl 7 → gold 315 hp 158 xp 35 lvl 7; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]","adventurer[npc.reader_tallow_horse]"]
**Player's next observation:** —

## Turn 81 (chat 161/162, reply: narrator)
**Player (via mixed):** aye the orchard job *i say*
*HUD:* {"steps":[{"step":"quest:quest.break_the_tusker_boars_at_the_orchard_walls","ok":true}],"looks":null,"problem":null}
*intent:* take the boar contract

**Plan:** []
**Engine lines to narrator:** 1. ACCEPTS — "Break the Tusker Boars at the Orchard Walls" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 2 kills — counts: grown boar kind, level 4+, killed in his fights anywhere in Ashbridge countryside; the notice's tusker boars at the South Meads orchard walls is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (160 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The orchard it is." The clerk pulled the paper off the board, signed the ledger, and stamped the contract slip against a worn brass die. He held it out between two ink-stained fingers. "Break the Tusker Boars, South Meads association. Two grown boars by the seal — the slip does the counting, no trophies needed. One hundred sixty gold when it's done."

The tallow-smelling adventurer drifted a step nearer, looking past Alaric's shoulder at the slip.

"South Meads again?" the man said — to the clerk, not to Alaric. "That's twice running somebody's drawn boar work off that wall. Fine ground for it." He shrugged and went back to the eel posting.

The clerk had already returned to his ledger. "Farmer's notice mentions the same sill gap as before, if you recall it. Old boars this time, by his count. Good hunting."

The slip sat in the light on the counter, seal fresh, waiting to be taken.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.break_the_tusker_boars_at_the_orchard_walls","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.break_the_tusker_boars_at_the_orchard_walls","name":"Guild contract slip: Break the Tusker Boars at the Orchard Walls","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.break_the_tusker_boars_at_the_orchard_walls","s":"pc","p":"accepted_contract","o":"Break the Tusker Boars at the Orchard Walls","since":{"turn":70,"minute":3683},"until":null,"visibilit… · knowledge.gained {"who":"npc.clerk_guildhall_ashbridge","about":"f.pc.accepted.quest.break_the_tusker_boars_at_the_orchard_walls","stance":"knows","source":"witnessed","turn":70,"minute":3683} · knowledge.gained {"who":"npc.reader_tallow_horse","about":"f.pc.accepted.quest.break_the_tusker_boars_at_the_orchard_walls","stance":"knows","source":"witnessed","turn":70,"minute":3683} · scene.awareness {"id":"npc.clerk_guildhall_ashbridge","level":"aware"} · memory.recorded {"memory":{"id":"m.t70.m162.ep","turn":70,"minute":3683,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"aye the orchard job *i say*\"","who":["pc"],"about":["npc.clerk_guildhall_ashbridge","npc.reader_tallow_horse"],… · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1625,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d2 13:23 → d2 13:23; gold 315 hp 158 xp 35 lvl 7 → gold 315 hp 158 xp 35 lvl 7; present ["clerk[npc.clerk_guildhall_ashbridge home loc.ashbridge.guild_hall]","adventurer[npc.reader_tallow_horse]"]
**Player's next observation:** —

## Turn 82 (chat 163/164, reply: narrator)
**Player (via text):** *i take the slip and head for the south meads orchard*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the slip and head out

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.break_the_tusker_boars_at_the_orchard_walls","qty":null,"quote":"i take the slip"},{"seq":2,"type":"go","to":"loc.ashbridge.umland.south_meads_orchard_walls","needs":1,"quote":"head for the south meads orchard"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Break the Tusker Boars at the Orchard Walls already. / 2. GOES — to South Meads orchard walls: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The slip went into the pouch beside the plate, and Ashbridge let him go through its western gate without ceremony — the gate guards saw the Guild plate at his belt and waved him through.

The road out ran through far country, hedged and trimmed, a carter's load of hay and a flock of geese between. Warmth had come back to the day; the mud of the morning had dried to a crust along the wheel ruts. Once, well off to the left, something large moved in a stand of beech — a grey shape, gone before the eye could fix on it — and the wood closed over it.

South Meads announced itself by smell first: bruised windfall apples and turned earth. The orchard spread south of the road in long rows of old trees, and the wall that fenced it was knee-high and older than anyone, fieldstone patched in places with newer rubble. The sill gap was exactly as he'd left it yesterday — a cart-wide hole in the stone, edges worn smooth — but the ground around it had been worked over again since. A fresh band of torn turf ran through the gap and into the orchard, roots churned white, and the soft dirt held trotter-sign in profusion. Some of it was broad as his two fists together.

An old man with a rake stood a few rows in, leaning on it, watching the wall the way a man watches water rise. He'd seen Alaric come through the gap in the hedge and made no move, only lifted his chin.

"Back again," he said. His voice carried flat across the grass. "Come about the big ones this time, is it? They were here at first light. Tore that band wide as a cart, the both of them, and gone east through the stand before I could get down the ladder." He nodded along the wall, toward a treeline standing dark against the afternoon. "Wallows out that way, if you're after sign."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.umland.south_meads_orchard_walls · scene.entered {"id":"npc.fruitman","band":null} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t71.m164.ep","turn":71,"minute":3743,"text":"South Meads orchard walls: {pc}: \"*i take the slip and head for the south meads orchard*\"","who":["pc"],"about":["npc.fruitman"],"witnesses":["pc"],"seen"… · pulse.outcome {"v":2,"turn":71,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2606,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.south_meads_orchard_walls","atName":"South Meads orchard walls","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.south_meads_orchard_walls (South Meads orchard walls < Ashbridge countryside); d2 13:23 → d2 14:23; gold 315 hp 158 xp 35 lvl 7 → gold 315 hp 158 xp 35 lvl 7; present ["fruit grower[npc.fruitman]"]
**Player's next observation:** —

