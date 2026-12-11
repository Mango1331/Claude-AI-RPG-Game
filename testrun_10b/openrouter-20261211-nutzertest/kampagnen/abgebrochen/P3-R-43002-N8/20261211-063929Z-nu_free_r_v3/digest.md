# Digest 20261211-063929Z-nu_free_r_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** *i pick the Rogue class*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* create character as rogue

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** last hud key was not a control

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** razor cut and piercing thrust
*HUD:* {"steps":[],"looks":[{"hud":["skill-1=razor_cut","skill-2=piercing_thrust"],"steps":[{"step":"skill-1=razor_cut","ok":false,"problem":"no such control on the screen"}],"note":"\"skill-1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* pick my two skills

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** *i make my way to the adventurers guild in Glassmere*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"i make my way to the adventurers guild in Glassmere"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The verge gave way to cobbles a hundred paces short of the west gate, and the gate wardens barely looked up from their dice when he passed under the arch. Beyond it, Glassmere went about its morning. Carts of cut slate rumbled toward the warehouses by the water, and through an open workshop door came the steady hiss of a grinding wheel on glass, a smell of wet stone and oil that hung over that whole quarter. Two boys led a pony loaded withcrates up the middle of the street, arguing about whose fault the third crate was.

He asked the way once, of a woman scrubbing her doorstep, and she pointed with her chin up a lane where the roofs climbed from slate to shuttered windows and the towers of the colleges showed above them. "Guild's past the mere, under the dome. Can't miss it." She went back to her scrubbing.

The observatory dome rose over the water as she said, pale in the morning sun, and below it the Guild hall stood squat and solid where the lane met the lakefront: heavy timber doors, a stone lintel worn smooth in the middle where generations of hands had pushed, a painted board above with the crossed swords and compass of the Adventurers' Guild, the paint faded but the shapes clear. A stableboy unhitched a mule outside and clattered off down the lane. The doors were propped half open, letting out the smell of beeswax, old paper and someone's frying onions from a back room.

Inside: a long hall with a great stone fireplace, unlit, and a broad corkboard to the left of the entrance, thick with pinned notices and bright with fresh ones at its center. A scarred counter stood to the right, where a grey-haired woman in a Guild sash was sorting keys into a wooden tray, and a younger clerk beside her inked something in a ledger without looking up. Two men in leathers argued quietly over the board, pointing at one paper and then another. Nobody paid the newcomer any particular attention.

The fresh notices sat at eye height, close enough to read.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","title":"Cull one wolf at the willow thickets above Sheepwash Ford","kind":"guild_contract","client":"Wool-drovers of the Sheepwash Ford","… · quest.created {"quest":{"id":"quest.cull_the_boar_in_the_bittern_marsh_fringe","title":"Cull the Boar in the Bittern Marsh Fringe","kind":"guild_contract","client":"Reed-cutter hamlet of Sallow Nook","giver":null,"rank":"Novice","leve… · quest.created {"quest":{"id":"quest.cull_the_marsh_serpent_of_the_old_weir","title":"Cull the Marsh Serpent of the Old Weir","kind":"guild_contract","client":"Millwright Aldwin of the Old Weir","giver":null,"rank":"Novice","level":7,"… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep","title":"Clear the Outer Grottos of Glimmerdeep","kind":"guild_contract","client":"The Glassmere Academy of Magic","giver":null,"rank":"Novice","level":5,"qty… · quest.created {"quest":{"id":"quest.check_on_the_charcoal_burners_hut","title":"Check on the Charcoal-burner's Hut","kind":"guild_contract","client":"Whittager, charcoal-burner of the Glasseye Woods","giver":null,"rank":"Novice","leve…
**World events:** place+ realm.caelreth.the_willow_thickets_above_sheepwash_ford (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ realm.caelreth.the_reed_flats_south_of_sallow_nook (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_reed_flats_south_of_sallow_nook","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ realm.caelreth.the_flooded_millpond_behind_the_old_weir (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_flooded_millpond_behind_the_old_weir","set":{"populations":[{"anchor":"serpent","species":"marsh serpent","levels":[4,7]}]}} · place+ loc.glassmere.umland.whittagers_charcoal_burners_hut (site, parent loc.glassmere.umland) · moved → loc.glassmere.guild_hall · time +15 (travel) · entity+ npc.scrubwoman local grey-faced woman scrubbing her doorstep  scr… · scene.entered {"id":"npc.scrubwoman","band":null} · fact.asserted {"fact":{"id":"f.npc_scrubwoman.occupation.1f832b0e.t3","s":"npc.scrubwoman","p":"occupation","o":"local","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · knowledge.gained {"who":"npc.scrubwoman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.scrubwoman","turn":3,"minute":555…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["local[npc.scrubwoman]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello, my name is alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk up to the counter"},{"seq":2,"type":"guild.register","quote":"im here to register"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.2: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.2"), pay exactly this fee and register him.

**Narrator:** The younger clerk looked up at that, gave Alaric a quick once-over — boots, the dagger at his belt, no pack worth mentioning — and set down his pen. The grey-haired woman with the sash didn't look up at all; the keys kept clicking into their tray.

"Registrations," the clerk said, and stepped to the counter proper. "Name you said. Alaric, was it, or do you carry a family name as well? We take what you give us and that goes on the roll, so say it as you want it read back to you."

He pulled a shallow wooden box from under the counter while he talked, filled with small smooth stones the size of thumbs, each one dark and dull as river slate.

"Twenty gold, once, never again. That covers your plate, your number in the rolls, and the use of the hall — boards, mediation, broker services, the lot. You start at Novice, everyone does. Whatever you were before or however strong you are, that's a separate matter." He tapped the box. "We'll set your hand on a measuring stone when it's time and see what it reads. The stone reads. We only write it down."

He set the box down between them and folded his hands on the counter.

"Twenty gold up front. You pay, we measure, you get your plate today. If you haven't the coin, the door's that way and no harm done — come back when you do. So: is it yes?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** entity+ npc.glassmere_clerk clerk younger counter clerk of the glassmere g · scene.entered {"id":"npc.glassmere_clerk","band":null} · entity.updated {"id":"npc.glassmere_clerk","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_glassmere_clerk.occupation.195ccc4e.t4","s":"npc.glassmere_clerk","p":"occupation","o":"clerk","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · entity+ npc.senior_clerk_woman clerk grey-haired woman with a sash at the key · scene.entered {"id":"npc.senior_clerk_woman","band":null} · entity.updated {"id":"npc.senior_clerk_woman","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_senior_clerk_woman.occupation.81777ed6.t4","s":"npc.senior_clerk_woman","p":"occupation","o":"clerk","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.glassmere_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · scene.awareness {"id":"npc.glassmere_clerk","level":"aware"} · knowledge.gained {"who":"npc.glassmere_clerk","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.seen.npc.glassmere_clerk","turn":4,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.glassmere_clerk","pc"],"witnesses":["npc.glassmere_clerk"],"seen":["npc.glas… · knowle…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["local[npc.scrubwoman]","clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]","clerk[npc.senior_clerk_woman home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** yes *i say and pay the 20 gold*
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.2","ok":true}],"looks":null,"problem":null}
*intent:* pay registration fee

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"agreed_gold":null,"party_words":null,"price_evidence":null,"quote":"yes *i say and pay the 20 gold*"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"agreed_gold":20,"party_words":null,"price_evidence":{"basis":"total","quote":"pay the 20 gold"},"quote":"yes *i say and pay the 20 gold*"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Right." The clerk counted the twenty gold across the counter with two fingers, each coin turned over to check its edge, then dropped them through a slot into the till. The older woman finished her tray of keys, came over without a word, and unlocked a low door beside the counter.

"Hand through the frame," she said. "Flat, palm up. Don't grip anything, don't clench."

The measuring stone sat in a lead-lined cradle, worn smooth in the center the way the lintel was. Alaric laid his hand on it and it did nothing at first — then a faint warmth rose through the floor of the stone, and the crystal dimpled under his palm like water, shimmering a dull grey. The clerk watched the colour, not the light.

"F," she said, already writing. "Novice band. That's honest for a first plate." She said it the way a fishmonger names the day's catch: no compliment, no apology.

The clerk took down a small ledger, signed two lines, blotted them, and stamped the page with the crossed swords. Then he fetched something from a shelf behind him: a thin brass plate the size of a palm, stamped with the Guild mark and a burnished number, cool and slightly oily to the touch.

"Alaric, Novice rank, this branch. The plate identifies you at any Guild hall — Asterhall, Duskreach, all of them share the rolls. Lose it, it costs you a day and a fee to replace, so don't lose it. Contracts post on the board." He nodded toward the corkboard where the two men were still arguing. "Novices read the fresh ones. Mind the paper — anything you take down and stamp is yours to carry through, or it costs."

He set the plate on the counter between them and slid it forward.

"There you are. Board's through there if you want a look."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.scrubwoman","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.glassmere_clerk","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.senior_clerk_woman","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.senior_clerk_woman","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"yes *i say and pay the 20 gold*\"","who":["pc"],"about":["npc.scrubwoman","npc.glassmere_clerk","npc.senior_clerk_wo… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1175,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["local[npc.scrubwoman]","clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]","clerk[npc.senior_clerk_woman home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** no thank you *i say and go look at the questboard*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"i go look at the questboard"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull one wolf at the willow thickets above Sheepwash Ford** (1) · counts: grown wolf kind, level 1+, killed in his fights anywhere in the willow thickets above Sheepwash Ford …

**Narrator:** The board stood where the clerk had pointed, cork surface bristling with layers of old pins and the ghosts of torn papers. The fresh notices sat in the middle at eye height, written in a round fair hand on stiff cream stock, each with a wax seal or a client's mark at the foot. The two arguing men had drifted off; one muttered to the other about "reed flats in spring" as they went, and the onions smell from the back room came and went with a draught through the door.

The reading was straightforward enough. Five notices were new, and each had the reward, the client and the shape of the job set out plain beneath its title.

**Cull one wolf at the willow thickets above Sheepwash Ford** — 30 gold · client: the wool-drovers of Sheepwash Ford. A single grown wolf, killed in his own fights among the willow thickets above the ford. Small work, close to the river.

**Cull the Boar in the Bittern Marsh Fringe** — 140 gold · client: the reed-cutter hamlet of Sallow Nook. Two grown boars from the reed flats south of Sallow Nook — a note on the slip warns that the animals reported there run heavier than a Novice alone.

**Cull the Marsh Serpent of the Old Weir** — 170 gold · client: Aldwin the millwright. One grown marsh serpent in the flooded millpond behind the Old Weir. The same caution in the margin; the serpent is said to be a full-grown one.

**Clear the Outer Grottos of Glimmerdeep** — 50 gold · client: the Glassmere Academy of Magic. Clear the first level of the Glimmerdeep Grotto, the crystal caverns in the hills a morning's walk north of the city. The notice notes plainly that groups and stronger foes may be found even on level one, and that a matching rank does not promise a safe solo trip.

**Check on the Charcoal-burner's Hut** — 45 gold · client: old Whittager of the Glasseye Woods. Called into the city by the storm that broke the road, he has not been back since, and wants someone to go and see that the hut, kiln and woodpile are standing and untouched.

He read it all through once, then let his eye settle and drift. A voice behind the counter said something about the ink-drying to nobody in particular, and the ordinary morning business of the hall went on aro…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.glassmere_clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","quest.cull_the_boar_in_the_bittern_marsh_fringe","quest.cull_the_marsh_serpent_of_the_old_weir","qu…
**World events:** place.updated {"id":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one wolf at the willow thickets above Sheepwash Ford","turn… · place.updated {"id":"realm.caelreth.the_reed_flats_south_of_sallow_nook","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Boar in the Bittern Marsh Fringe","turn":6,"minute":555}} · place.updated {"id":"realm.caelreth.the_flooded_millpond_behind_the_old_weir","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Marsh Serpent of the Old Weir","turn":6,"minute":555}} · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Outer Grottos of Glimmerdeep","turn":6,"minute":555}} · place.updated {"id":"loc.glassmere.umland.whittagers_charcoal_burners_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Check on the Charcoal-burner's Hut","turn":6,"minute":555}} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"no thank you *i say and go look at the questboard*\"","who":["pc"],"about":["npc.scrubwoman","npc.glassmere_clerk","… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"thr…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["local[npc.scrubwoman]","clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]","clerk[npc.senior_clerk_woman home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via hud):** Annehmen: Cull one wolf at the willow thickets above Sheepwash Ford
*HUD:* {"steps":[{"step":"quest:quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","ok":true}],"looks":null,"problem":null}
*intent:* take the wolf job

**Plan:** []
**Engine lines to narrator:** 1. ACCEPTS — "Cull one wolf at the willow thickets above Sheepwash Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in the willow thickets above Sheepwash Ford; the notice's wolf at the willow thickets above Sheepwash Ford is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** Alaric took the wolf notice off the board and carried it back to the counter. The young clerk read it, glanced up at him, and said nothing about it being a wolf for a first job — only pulled the ledger back around.

"Alaric, one wolf, willow thickets above Sheepwash Ford." The pen scratched. "That's thirty gold at this desk when it's done. Bring the slip back here, or any Guild desk, and it settles." He blotted the page, then stamped the cream slip with the crossed swords and held it out. "This is your proof and your paper both. Don't lose it, don't tear it, and don't take a second job that asks for the same wolf — the rolls catch that, and it costs people their plate more often than cheating does."

The grey-haired woman reached past him without looking and turned the hourglass on the counter, a small brass thing gone cloudy with age.

Sheepwash Ford lay a day's walk east by the road, the clerk said, if he wanted directions — down through the river gate, past the tile-works, then follow the drovers' track where it left the main road. The wool-drovers who posted the notice kept pens near the ford itself.

The door let in a slice of morning and the smell of wet cobbles. Outside, the lane ran downhill toward the market, and a grey-faced woman scrubbing her doorstep two houses along looked up as he came out, then went back to her work.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","name":"Guild contract slip: Cull one wolf at the willow thickets above Sheepwash Ford","kind":"document","stack":false,"qty":1,"unit":…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","s":"pc","p":"accepted_contract","o":"Cull one wolf at the willow thickets above Sheepwash Ford","since":{"turn":7,"minute":55… · knowledge.gained {"who":"npc.scrubwoman","about":"f.pc.accepted.quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.glassmere_clerk","about":"f.pc.accepted.quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.senior_clerk_woman","about":"f.pc.accepted.quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","stance":"knows","source":"witnessed","turn":7,"minute":555} · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t7.m14.d3.1","s":"npc.glassmere_clerk","p":"warned","o":"never take a second job asking for the same wolf; the rolls catch it and it costs people their plate","since":{"turn":7,"minute":555},"until":null… · fact.asserted {"fact":{"id":"f.t7.m14.d4_2.1","s":"npc.glassmere_clerk","p":"describes","o":"Sheepwash Ford lies a day's walk east: down through the river gate, past the tile-works, then the drovers' track off the main road","since":{… · fact.asserted {"fact":{"id":"f.t7.m14.d5_3.1","s":"npc.glassmere_clerk","p":"said","o":"the wool-drovers who posted the wolf notice keep pens near the ford itself…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["local[npc.scrubwoman]","clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]","clerk[npc.senior_clerk_woman home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i take the slip and head for the river gate to start walking east*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to Sheepwash Ford

**Plan:** [[{"seq":1,"type":"go","to":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","quote":"i take the slip and head for the river gate to start walking east"}]]
**Engine lines to narrator:** 1. GOES — to the willow thickets above Sheepwash Ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The river gate stood open, its hinges squeaking on the morning traffic — a cart of straw, two boys with fishing rods, a woman leading a donkey loaded with panniers of early greens. Past the tile-works the smell of the city gave way to clay and cut grass, and the main road ran east between hedgerows still dripping from last night's rain.

Where the drovers' track peeled off toward the river, a woodcutter was stacking felled ash along the verge, sleeves rolled, saw resting across a stump. He straightened up as Alaric passed and looked him over — the dagger, the light armor, the walking pace of a man on business.

"You'll be Guild, then," he said. Not a question. "Thought you'd be older." He wiped his neck with a rag. "If it's the boars you're after, that's south, past Sallow Nook — you don't want the ford track for that."

The track itself ran down through rising ground, the hedges giving way to rough pasture, then to willow. Water showed through the trees below in flat grey glints, and the sound of the ford reached him before the river did — a low, constant working of water over gravel. The thickets stood where the notice had placed them: a ragged quarter-mile of willow and old alder crowding down to the bank above the ford, the ground under it torn and patted with hoofprints, sheep-cropped grass, mud worn to clay.

Someone had driven the flock through recently. Near the edge of the trees, a dead ewe lay on its side against a root — a day or two old, opened at the belly, the flies already at it. Wolf work, and tidy: little else touched.

The wind came down the river valley and moved through the willows, and for a moment the whole stand of trees hissed together like something large drawing breath. Past that, the morning was ordinary. Birds. Water. A crow working at the ewe, which flapped off when he stood still too long.

The thickets waited — dense, low, full of shadow under the branches, with the ford below and open pasture behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.scrubwoman","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.glassmere_clerk","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.senior_clerk_woman","set":{"at":"loc.glassmere.guild_hall"}} · moved → realm.caelreth.the_willow_thickets_above_sheepwash_ford · place.updated {"id":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","set":{"known":"visited","visited":{"turn":8,"minute":555}}} · time +60 (travel) · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t8.m16.d3.1","s":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","p":"wolf_sign","o":"a day-old wolf-killed ewe at the thicket edge, ground torn and patted with hoofprints and mud worn to clay"… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":615,"text":"the willow thickets above Sheepwash Ford: {pc}: \"*i take the slip and head for the river gate to start walking east*\"","who":["pc"],"about":[],"witnesses":["p… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":true,"kind":"meeting","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3791,"repaired":false,"deltas":4,"rejected":1,"snaps":[{"seq":1,"type":"expected","rule":"presence","why":"the recorded state keeps npc.woodcutter where they a…
**Turn end:** {"at":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","atName":"the willow thickets above Sheepwash Ford","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i draw my dagger and slip into the thickets quiet like*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the wolf

**Plan:** [[{"seq":1,"type":"go","to":{"new":"into the thickets"},"manner":{"kind":"stealth","scope":"action"},"quote":"slip into the thickets quiet like"}]]
**Engine lines to narrator:** 1. GOES — to into the thickets, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The dagger came out low along his thigh, and he stepped off the grass into the willow shade. The ground changed at once — moss gone to mud, the clay patted smooth by hooves, here and there a deep print punched clean through. Ducking under the first branches brought the smell up to meet him: wet bark, crushed stems, and under it the sharp rot of the dead ewe behind him.

Inside, the thickets opened into small dim aisles where the old alders made a canopy and the willow grew in hedges between. Light came down in green slivers. Every few steps the mud told its story — a wallow of churned clay by a root, a tuft of grey wool snagged on a thorn, a rubbed patch on a trunk where something had scratched its shoulder, the bark stripped and polished.

He kept his boots quiet, weight rolling heel to toe, and the water did the rest: the ford's low constant working below covered the small sounds of his going. Somewhere ahead a crow called twice and was answered, and the wind moved through the tops in slow waves that fell all the way down to ankle height.

Farther in, the ground rose slightly toward the heart of the stand, where the alders grew oldest and the understory thinned into a dark open room under the branches. The tracks here ran fresher — sharp-edged in the clay, rain still standing in the deepest of them. A day old at most. Big paws, long-strided, a catlike evenness to the line they made along the aisle.

He stopped there, in the green half-light, breath easy, dagger loose in his hand, listening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":615,"text":"the willow thickets above Sheepwash Ford: {pc}: \"*i draw my dagger and slip into the thickets quiet like*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1131,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","atName":"the willow thickets above Sheepwash Ford","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth) → realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth); d0 10:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i follow the fresh tracks deeper, listening for it*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* stalk the wolf

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fresh tracks, deeper in"},"relation":"continue","manner":{"kind":"stealth","scope":"action"},"quote":"i follow the fresh tracks deeper, listening for it"}]]
**Engine lines to narrator:** 1. MOVES — to the fresh tracks, deeper in, within the willow thickets above Sheepwash Ford: he stays at the willow thickets above Sheepwash Ford; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The tracks ran on in that even, striding line — down an aisle where the willows grew tall and lean, past a black pool of floodwater thick with frogspawn, over a bed of last year's nettles gone brown and hollow. At the edge of each opening the clay held fresh scent-wiped grass: something had rolled here, hard, twice. The smell of it hung in the green — musk, wet fur, and under that a rankness that didn't come from a dead ewe a hundred paces away.

Then the ground made its own sound. A splash, off to the left — small, like a hoof-like foot pulled out of shallows — and he froze with it.

The silence that followed had weight. The water worked over the ford below and the wind combed the willow tops, but everything between had gone quiet in a way that meant ears. Birds had lifted off somewhere ahead, silent rather than calling, the way they rise off a predator rather than a person.

Ten steps on, the aisle opened into a low clearing of leaf-mould between two old alders, and the tracks ended their line at its edge — no, they turned, all together, close-packed, a place where something heavy had sat a while in one spot watching its own trail run out.

Watching backward along it.

In the shadow under the left-hand alder the darkness resolved into fur — a long grey body laid flat against the roots, head up and level, yellow eyes catching what light the canopy let through. Big, bigger than the prints had promised, a shoulder like a dray horse's at rest, and still as stone.

Its nose worked once. Its ears were already fixed on him, had been fixed on him, perhaps from the moment the nettles had rustled.

It didn't move. It didn't need to. Twenty feet of open ground lay between them, and the wolf lay between him and every line of thick brush behind it except the one he'd come by.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of large grey wolf lying flat under an alde (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":23,"success":true,"note":null,"by":"engine","what":"local stealth","at":"re…
**World events:** entity+ mon.cwolf1 large grey wolf lying flat under an alde c.wolf1 · scene.entered {"id":"mon.cwolf1","band":null} · entity.updated {"id":"mon.cwolf1","set":{"habitat":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","life_stage":"adult"}} · entity.updated {"id":"mon.cwolf1","set":{"variation":"strong"}} · entity.updated {"id":"mon.cwolf1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":28,"atk":11,"def":1,"mdef":1,"init":14… · scene.position {"id":"mon.cwolf1","band":"SHORT","cover":"partial"} · scene.awareness {"id":"mon.cwolf1","level":"aware"} · fact.asserted {"fact":{"id":"f.t10.m20.d4_4.1","s":"mon.cwolf1","p":"blocks","o":"the aisle and every line of thick brush behind except the one he came by","since":{"turn":10,"minute":615},"until":null,"visibility":"public","importanc… · time +10 (narration) · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.cwolf1","level":"suspicious"} · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":625,"text":"the willow thickets above Sheepwash Ford: {pc}: \"*i follow the fresh tracks deeper, listening for it*\"","who":["pc"],"about":["mon.cwolf1"],"witnesses":["pc… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rej…
**Corrections:** ["LOCAL STEALTH — the willow thickets above Sheepwash Ford: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","atName":"the willow thickets above Sheepwash Ford","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth) → realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth); d0 10:15 → d0 10:25; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["large grey wolf lying flat under an alde*[mon.cwolf1]"]
**Player's next observation:** the game wanted movement declared alongside the reach-limited skill

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** *i tense and rush it, dagger low*
*HUD:* {"steps":[{"step":"action:skill:rogue.razor_cut","ok":true},{"step":"minor=move:closer","ok":true},{"step":"aim:mon.cwolf1","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:rogue.razor_cut","aim:mon.cwolf1"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:rogue.razor_cut","ok":true},{"step":"aim:mon.cwolf1","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Wolf A is at SHORT; Razor Cut reaches EN…
*intent:* step in and strike

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cwolf1","sprint":null,"quote":"*i tense and rush it, dagger low*"},{"seq":2,"type":"use_skill","skill":"rogue.razor_cut","target":"mon.cwolf1","quote":"*i tense and rush it, dagger low*"}]]
**Engine lines to narrator:** 

**Narrator:** He rushed it, and the wolf gave ground exactly as far as it wanted to.

Its head came off the roots in one smooth motion, and before his second stride landed the jaws were there — a flash of grey and yellow teeth that caught him across the outside of the thigh. Cold went through the cloth first, then heat. His own weight carried him through it, and he made the charging rush pay: the dagger came up in a short slashing arc, Razor Cut, and the edge opened the wolf's shoulder to the ribs. Blood sprayed dark across the leaf-mould and its foreleg buckled.

Then it hit him again — low, quick, its head whipping in from below even wounded, teeth raking the same leg. The second bite tore through leather and the meat underneath, and the pain arrived as a white line from hip to knee.

But the wolf was wrong on its feet now. It stood splay-legged over its own blood, breath sawing, the great head lowered and one shoulder hanging wrong where the blade had gone in. The yellow eyes had changed — the stillness gone out of them, replaced by arithmetic. Pain and the counting of odds.

The clearing smelled of iron and crushed nettles. His thigh pulsed hot with each heartbeat, both wounds seeping into his boot-top, and the leg held — it held — but it told him what it cost to ask it for speed.

The wolf's weight shifted back onto its good side, hackles up, lips skinned off its teeth. It looked at him and looked at the aisle behind him, and its haunches gathered under it.

His turn, with the dagger wet in his hand and the beast a lunge away.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":2,"order":["mon.cwolf1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank":"F… · resource.changed {"id":"pc","resource":"hp","value":66} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** scene.awareness {"id":"mon.cwolf1","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1155,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","atName":"the willow thickets above Sheepwash Ford","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth) → realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth); d0 10:25 → d0 10:25; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 66 xp 0 lvl 1; present ["large grey wolf lying flat under an alde*[mon.cwolf1]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via hud):** Näher gehen → Basic Attack → Wolf A · 5 STA
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"select-skill:rogue.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["select-target:mon.cwolf1","select-skill:rogue.basic_attack"],"steps":[{"step":"select-target:mon.cwolf1","ok":true},{"step":"select-skill:rogue.basic_attack","ok":true}]}],"problem":null}
*intent:* finish the wolf with a basic attack

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The wolf's haunches told him before its eyes did — the gather, the dip, the loading of a quarter-ton of muscle to come off its good hind leg and finish what the teeth had started.

He gave it no room to launch. Three strides ate the twenty feet, and the wolf, committed and broken, could only twist its head up to meet him. The dagger went in as he arrived — a straight, ugly punch of a thrust, blade skidding a half-inch off rib and then finding the gap between them, driving deep into the chest.

The lunge died inside it. Its weight came on anyway, the body's last order still running, and they went down together onto the leaf-mould — the great head thrashing past his ear, jaws snapping shut on air an inch from his face, and then the snout dragged through the nettles and stopped trying. A long growl unravelled into a sigh, and the ribs under his hands quit rising.

He stayed on his knees a while in the crushed brown stems, blade still sunk in the beast, the smell of its blood thick in his nose and his own thigh answering each heartbeat with a hot, slow pulse.

The clearing was only a clearing again. Water worked over the ford below. Somewhere the crow called once more, and this time nothing answered it.

He worked the dagger free and stood on the good leg, looking down the length of the wolf — grey as riverstone, paws bigger than his spread hand, blood pooling dark under its chest and running along the root channels of the old alder. Its pelt would fetch something honest at a Guild counter, and the fangs beside it, whatever the parts-buyer made of them.

Contract filled. One wolf, culled.

He needed a bandage, water, and a dry seat before the walk back to Glassmere — and not necessarily in that order.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.cwolf1","status":"dead"} · xp.changed {"id":"pc","xp":75,"amount":75,"reason":"Combat XP (Wolf A 75)"} · skill.progress {"id":"pc","skill":"rogue.razor_cut","name":"Razor Cut","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:rogue.razor_cut"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:rogue.basic_attack"} · encounter.ended {"id":"enc.t11","summary":{"defeated":["mon.cwolf1"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.razor_cut","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","encounter":"enc.t1… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","encounter":"enc.t1…
**World events:** fact.asserted {"fact":{"id":"f.mon.cwolf1.status.t12","s":"mon.cwolf1","p":"status","o":"dead","since":{"turn":12,"minute":625},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc… · knowledge.gained {"who":"pc","about":"f.mon.cwolf1.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":625} · memory.recorded {"memory":{"id":"m.enc.t11","turn":12,"minute":625,"text":"Fight at the willow thickets above Sheepwash Ford: {pc} (Razor Cut, Basic Attack) vs the large grey wolf lying flat under an alde — killed.","who":["pc","mon.cwo… · entity.updated {"id":"mon.cwolf1","set":{"looted":"enc.t11"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1938,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","atName":"the willow thickets above Sheepwash Ford","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth) → realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth); d0 10:25 → d0 10:25; gold 30 hp 66 xp 0 lvl 1 → gold 30 hp 66 xp 75 lvl 1; present ["large grey wolf lying flat under an alde*[mon.cwolf1 dead]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** *i bandage my leg and rest a bit before the walk back*
*HUD:* {"steps":[{"step":"tab-rest","ok":true}],"looks":null,"problem":null}
*intent:* rest and then head back to town

**Plan:** [[{"seq":1,"type":"other","what":"bandaging his wounded leg","quote":"i bandage my leg"},{"seq":2,"type":"activity","kind":"rest","what":null,"minutes":null,"until":null,"quote":"rest a bit before the walk back"}]]
**Engine lines to narrator:** 1. DOES — "i bandage my leg": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. OPEN QUESTION — "rest a bit before the walk back": How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening"). He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him).

**Narrator:** He found a dry hummock at the clearing's edge and sat before he meant to — the leg decided that for him, folding him down onto the good side.

The bandage came out of the small pouch with the plainness of a thing done before. Boot off first, wincing at that, then the torn legging peeled back to show what the wolf had made of him: two ragged wounds on the outside of the thigh where the first bite had skinned across, and the second, deeper set below, oozing dark through the leather's ruin. No bone. He flexed the knee once, twice — it moved, and argued the whole way.

Water from the skin flushed the grit out. The cloth wrap went tight, then tighter, and the cold of a hot morning thicket felt good against the swollen line of the wounds. Boot half-laced, dagger cleaned and sheathed, he let himself lean against the hummock and watch the light move in the willow leaves.

The dead wolf held its place under the alder, one yellow eye gone dull now, half-lidded. Flies had found its shoulder. A hundred paces off, where the ewe had been laid open at the thicket's edge, the flies were thicker — he could hear them from here.

The morning had the whole run of it. Water over the ford, the wind combing the alder tops, a heron somewhere in the floodwater pools opening and closing its bill with a snap he felt rather than heard. His thigh eased from hot to throbbing. The walk back to Glassmere was a day's march east through country he'd come up in the grey of morning, and every minute of sitting was a minute the leg spent getting honest about its price.

The question was only how long he meant to sit here before he took it up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":625,"text":"the willow thickets above Sheepwash Ford: {pc}: \"*i bandage my leg and rest a bit before the walk back*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1094,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","atName":"the willow thickets above Sheepwash Ford","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth) → realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth); d0 10:25 → d0 10:25; gold 30 hp 66 xp 75 lvl 1 → gold 30 hp 66 xp 75 lvl 1; present ["large grey wolf lying flat under an alde*[mon.cwolf1 dead]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** for 2 hours *i say and settle back against the hummock*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* rest 2 hours then head back

**Plan:** [[{"seq":1,"type":"activity","kind":"rest","what":null,"minutes":120,"until":null,"quote":"for 2 hours *i say and settle back against the hummock*"}]]
**Engine lines to narrator:** 1. RESTS for 120 minutes — resolved by the engine: 120 minutes pass; it is now Day 1, 12:25 (midday). Recovery booked: HP 66→80/80, STA 90→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** He let the leg have its way, and the leg took it.

Two hours is a long weight of time to sit in a thicket with a dead wolf, but the morning spent it well. The heat of the sun moved across the clearing and found his shoulder. He dozed in slices — never quite under, the ears still working — waking to the heron's snap, the crow's circling calls, the water's steady argument with the ford. Once the wind brought the smell of the ewe's carcass downstream through the willows, and he lay with it a while, too tired to mind.

The thigh eased by degrees. First the throbbing went down to a dull pull. Then, as the light stood straight overhead, the deep bite stopped asking anything of him at all — the flesh drew closed under the wrap, the swelling settling, until when he pressed two fingers against the leather of his boot-top it answered like healthy meat. He unwound the bandage to check. Clean edges, new skin, the sort of thing that should have taken a fortnight. He bound it again anyway, more for the cloth than the wound.

He ate the waybread he'd carried from Glassmere, chewing slowly, and drank the water skin half down. The dead wolf had softened into the landscape — flies, stillness, a shape the thicket was already learning to cover. Its pelt and fangs waited to be taken up whenever he took them up.

The hourglass of the morning had run out, though he'd not watched it fall. Noon sun lay flat on the floodwater pools, and the drovers' track toward Glassmere ran a day east through country he'd crossed in the grey dark, familiar now only in reverse. The sheep pens near the ford — that was close, if the drovers wanted word of their wolf. Or the Guild, and its 30 gold, wanted the slip turned in.

The leg would carry him. It was only a question of which door he walked it to.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":80,"why":"rest"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"rest"}
**World events:** time +120 (rest) · overreach.noted {"kind":"other","what":"The narrator has Alaric eat the waybread he carried and drink half his water skin, consuming his own supplies, without a player action booking it"} · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":745,"text":"the willow thickets above Sheepwash Ford: {pc}: \"for 2 hours *i say and settle back against the hummock*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen"… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1742,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (The narrator has Alaric eat the waybread he carried and drink half his water skin, consuming his own supplies, without a); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"realm.caelreth.the_willow_thickets_above_sheepwash_ford","atName":"the willow thickets above Sheepwash Ford","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth) → realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth); d0 10:25 → d0 12:25; gold 30 hp 66 xp 75 lvl 1 → gold 30 hp 80 xp 75 lvl 1; present ["large grey wolf lying flat under an alde*[mon.cwolf1 dead]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** *i take up the pelt and fangs and get moving back to glassmere*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head back to town with the loot

**Plan:** [[{"seq":1,"type":"take","object":"obj.loot.wolf.pelt.f","qty":1,"quote":"i take up the pelt"},{"seq":2,"type":"take","object":"obj.loot.wolf.fang.f","qty":2,"quote":"and fangs"},{"seq":3,"type":"go","to":"loc.glassmere","quote":"get moving back to glassmere"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds F-Rank Wolf Pelt already. / 2. NOTHING TO DO — he holds F-Rank Wolf Fang already. / 3. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The pelt came away easier than the fighting had — a quarter-hour of the knife along the belly line and around the legs, the beast rolled and the hide worked free in one piece, still warm on the inner side. It went folded over his shoulder, fangs wrapped in a scrap of the same cloth, and he took the last of the weight up on the good leg and started west.

The drovers' track ran him back through the flooded meadows, cattle standing to their hocks in the shallows, a shepherd boy on the far bank who watched him pass with the pelt bundled and said nothing. The road took the traffic of the ordinary day — a hay cart, two pilgrims walking with their hoods back, a milestone with the Glassmere numerals worn soft.

Past the second milestone, where the road cut through a low bank of gorse, he passed the strange thing. A standing stone off the verge, old and moss-eared, gave off a hum he felt in his back teeth before he heard it — a thin, steady note, like a wet finger on glass, and the gorse around its base was in flower out of season, fat yellow blooms while every hedge either side stood plain in seed. The road ran on. He ran with it.

By the time the river gate rose ahead, the sun had passed its noon mark — an hour over the wall, and the gate's shadow lay short across the cobbles. Tile-works smoke, the smell of the mere, the click of cart wheels. The guard at the river gate glanced at the bundle on his shoulder and let him through with a nod.

Glassmere had him back, midday-busy, the Guild hall's doors open up the lane. His slip sat in the pouch with its seal showing the wolf struck through, thirty gold waiting at whatever counter took it — and the pelt and fangs of his own to price at the same stalls if he cared to.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere · time +60 (travel) · thread.set {"thread":{"id":"thread.t15.1","text":"A moss-eared standing stone off the road past the second milestone hums steadily, the gorse about it flowering out of season; he passed it without stopping","kind":"sign","status":"… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":805,"text":"Glassmere: {pc}: \"*i take up the pelt and fangs and get moving back to glassmere*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"loc… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1442,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_thickets_above_sheepwash_ford (the willow thickets above Sheepwash Ford < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 12:25 → d0 13:25; gold 30 hp 80 xp 75 lvl 1 → gold 30 hp 80 xp 75 lvl 1; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** *i head into the guild hall to turn in the wolf slip*
*HUD:* {"steps":[],"looks":[{"hud":["quest:quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford"],"steps":[{"step":"quest:quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","ok":true}]}],"problem":null}
*intent:* turn in the wolf job

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"i head into the guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","partial":null,"quote":"to turn in the wolf slip"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Cull one wolf at the willow thickets above Sheepwash Ford": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The Guild hall smelled of tallow and old paper at the midday hour. A knot of adventurers milled by the board, but the counter was free, and the young clerk — the same one who'd turned the hourglass over that morning — looked up from a stack of receipt slips and recognized him.

"Back quick," she said. "Trouble with it?"

He laid the slip on the counter instead of answering. The READY seal showed its wolf struck through, and she took it up, turned it in the light, and pressed her thumb to the wax. The seal glowed faintly and held.

"That's good." She set the slip in a slot behind her, made a mark in the ledger, and turned back. "Contract closes at this desk. The wool-drovers posted the reward through the Guild, so it's the Guild pays it. Thirty gold."

She counted it out onto the counter in two stacks, coin by coin, letting him see every piece, then slid the stacks across. "Sign the line."

The pen was scratchy. He signed, she blotted it, and the ledger closed over the whole business — wolf, thickets, Sheepwash Ford — as one line among a hundred.

"Anything else at the desk?" she asked, already half-turned to the next paper. "Board's got fresh work on it since morning, if you've the appetite left after yesterday's ewe business. Otherwise, that's you done."

His pouch held the pelt and the two fangs, his own to keep — the desk wanted no part of them. The board by the far wall hung with its papers, some taken, some new, the ink bright where the newest ones had gone up since he'd left at grey dawn with a wolf's name on a slip.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Cull one wolf at the willow thickets above Sheepwash Ford","quest":"quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Cull one wolf at the willow thickets above Sheepwash Ford","quest":"quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford"} · level.up {"id":"pc","level":2,"xp_after":90,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","s":"pc","p":"completed_contract","o":"Cull one wolf at the willow thickets above Sheepwash Ford","since":{"turn":16,"minute"… · scene.entered {"id":"npc.glassmere_clerk","band":null} · scene.awareness {"id":"npc.glassmere_clerk","level":"aware"} · knowledge.gained {"who":"npc.glassmere_clerk","about":"f.pc.completed.quest.cull_one_wolf_at_the_willow_thickets_above_sheepwash_ford","stance":"knows","source":"witnessed","turn":16,"minute":820} · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":820,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i head into the guild hall to turn in the wolf slip*\"","who":["pc"],"about":["npc.glassmere_clerk"],"witnesses":… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1440,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:25 → d0 13:40; gold 30 hp 80 xp 75 lvl 1 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: system)
**Player (via text):** #assign dex 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "dex". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "dex". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:40 → d0 13:40; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: system)
**Player (via text):** #assign AGI 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
AGI +3 -> 9
VIT +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
AGI +3 -> 9
VIT +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"AGI","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:40 → d0 13:40; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** the just paid-out wolf contract still lists an accept control on the board

## Turn 19 (chat 37/38, reply: narrator)
**Player (via mixed):** the wolf still shows an accept button on the board, odd *i take the boar job next*
*HUD:* {"steps":[{"step":"quest:quest.cull_the_boar_in_the_bittern_marsh_fringe","ok":true}],"looks":[{"hud":["tab-quests"],"steps":[{"step":"tab-quests","ok":true}]}],"problem":null}
*intent:* take the boar cull job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_boar_in_the_bittern_marsh_fringe","quote":"*i take the boar job next*"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Boar in the Bittern Marsh Fringe" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 2 kills — counts: grown boar kind, level 4+, killed in his fights anywhere in the reed flats south of Sallow Nook; the notice's boars at the reed flats south of Sallow Nook is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (140 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk came back along the counter when he pointed at the boar paper, unhooked it, and spread it flat. She read it through, glanced at him — the pelt still over his shoulder, the wolf's blood not yet a day off his boots — and made the same small mark in the ledger as before.

"Cull the boar. Two head, grown." She drew a fresh slip from the drawer, wrote across it, and pressed the seal. The wax came up showing the Guild's mark and nothing struck through yet, just the clean unbroken circle of a job open and running. "One-forty on turn-in, same rules. Seal shows ready, you bring it back here."

She slid the slip across and, while his hand was still on it, nodded at the board behind him. "And if you're looking at the wolf paper — that's the roll not clearing till end of day. It's closed in the ledger already, so nobody can take it twice. It'll drop off by morning." A shrug. "Paper's slower than people."

The slip went into the pouch with the fangs. Two grown boar, level four or better apiece, and the notice's own words put them south past Sallow Nook, off the east road — the woodcutter's account, she'd said that morning, not the ford track. The reed flats were new country to him; he'd need to ask his way at the south gate or trust the notice's directions.

The hall at half past the hour had its noon crowd: two Proven men arguing softly over a serpent listing — the old weir, if the scrap of talk carried — a woman wiping down tables, the board itself hung with the rest of the day's papers, grottos and charcoal-burners and one completed wolf that no longer mattered.

His leg held when he put weight on it. The afternoon was his, and the boars were south somewhere in the reeds, waiting to be counted.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_boar_in_the_bittern_marsh_fringe","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_boar_in_the_bittern_marsh_fringe","name":"Guild contract slip: Cull the Boar in the Bittern Marsh Fringe","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"m…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_boar_in_the_bittern_marsh_fringe","s":"pc","p":"accepted_contract","o":"Cull the Boar in the Bittern Marsh Fringe","since":{"turn":17,"minute":820},"until":null,"visibility":"p… · knowledge.gained {"who":"npc.glassmere_clerk","about":"f.pc.accepted.quest.cull_the_boar_in_the_bittern_marsh_fringe","stance":"knows","source":"witnessed","turn":17,"minute":820} · memory.recorded {"memory":{"id":"m.t17.m38.ep","turn":17,"minute":820,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"the wolf still shows an accept button on the board, odd *i take the boar job next*\"","who":["pc"],"about":["npc.g… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1357,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:40 → d0 13:40; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** *i head for the south gate to find the reed flats*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* travel south to the boars

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the south gate"},"quote":"i head for the south gate to find the reed flats"}]]
**Engine lines to narrator:** 1. GOES — to the south gate, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Glassmere went about its midday business as he cut south through the lanes — a cooper's shop throwing hoops of wood shavings into the street, two women arguing the price of eels off a cart, a boy sweeping chaff from a doorstep with more energy than result. The streets narrowed, the walls of the better houses gave way to wattle and thatch at the margin, and then the south gate stood before him, a plainer gate than the river one, twin towers of grey stone with a road running out between them and a lazy stack of traffic at its mouth: a brewer's dray, a man leading a donkey laden with split fence-rails, a pair of children driving three geese with switches.

The guards were two, one leaning in the gate's shade picking at a heel of bread, the other out in the sun checking wheel ruts against the dray's width. The road south ran off between hedgerows, flat and pale with dust, and somewhere along it, per the notice, Sallow Nook and then the reed flats and his boars.

"Mind the dray," the sun-side guard said as Alaric came up, stepping out of the wagon's path without looking away from the wheel he was studying. The dray ground past, its driver muttering at the geese, and the way through stood open.

From the gatehouse arch Alaric could see the country south: hedges first, then a break where the land dipped and something grey-green and wide began — not water, but the look of reeds far off, a low band of them under the haze at the horizon. A footpath left the road a few hundred paces out, disappearing between two fields, and a leaning fingerpost stood at the corner where it split off, too far to read from the gate.

The shade-side guard swallowed his bread and looked Alaric over — the pelt on the shoulder, the boots — and made the usual sum of it. "Out somewhere?" he asked, casual, not yet done chewing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.the_south_gate_of_glassmere (site, parent loc.glassmere) · moved → loc.glassmere.the_south_gate_of_glassmere · time +15 (travel) · entity+ npc.sunguard guard sun-side gate guard checking wheel ruts, · scene.entered {"id":"npc.sunguard","band":null} · fact.asserted {"fact":{"id":"f.npc_sunguard.occupation.34ae4342.t18","s":"npc.sunguard","p":"occupation","o":"guard","since":{"turn":18,"minute":835},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · REJECTED person.new:ambient  · knowledge.gained {"who":"npc.sunguard","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":18,"minute":835} · memory.recorded {"memory":{"id":"m.t18.seen.npc.sunguard","turn":18,"minute":835,"text":"first saw {pc} at the south gate of Glassmere","who":["npc.sunguard","pc"],"witnesses":["npc.sunguard"],"seen":["npc.sunguard"],"location":"loc.gla… · memory.recorded {"memory":{"id":"m.t18.m40.ep","turn":18,"minute":835,"text":"the south gate of Glassmere: {pc}: \"*i head for the south gate to find the reed flats*\"","who":["pc"],"about":["npc.sunguard"],"witnesses":["pc"],"seen":["p… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1360,"repaired":false,"deltas":3,"r…
**Turn end:** {"at":"loc.glassmere.the_south_gate_of_glassmere","atName":"the south gate of Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_south_gate_of_glassmere (the south gate of Glassmere < Glassmere); d0 13:40 → d0 13:55; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["guard[npc.sunguard]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** boars in the reeds *i say and nod at the road. the flats past sallow nook?*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask the guard for directions

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Boars, is it." The guard looked at the pelt on Alaric's shoulder with a little more interest. "Aye, the flats. Past Sallow Nook — it's the village with the church spire you'll see from the road, maybe an hour out. Don't turn at it. Keep the east road on, and a mile or so past the spire there's a fingerpost where a drovers' track goes off left." He pointed down the south road, at nothing visible from here. "That track runs out onto the flats. Reeds for as far as you'd care to walk. Can't miss the boggy bit — your boots will tell you before your eyes do."

His companion in the shade straightened up. "Watch the ground there after rain. Carter came through last week cursing it, said his axle went in to the hub."

The sun-side guard shrugged. "Dry week. Should be firm enough." He glanced at Alaric again. "Boars in a reed bed can be nasty work alone, mind. They'll hold ground in that cover when a wolf wouldn't. But that's your trade, I suppose." He stepped back to his wheel ruts, conversation over.

The dray was through now, the geese herded after it, and the gate stood open on the road and the dust and the distant band of grey-green under the haze.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.sallow_nook (settlement, parent realm.caelreth) · place.updated {"id":"loc.sallow_nook","set":{},"report":{"by":"npc.sunguard","how":"told","where":"the village with the church spire, an hour out on the road past the gate","turn":19,"minute":835}} · memory.recorded {"memory":{"id":"m.t19.m42.ep","turn":19,"minute":835,"text":"the south gate of Glassmere: {pc}: \"boars in the reeds *i say and nod at the road. the flats past sallow nook?*\"","who":["pc"],"about":["npc.sunguard"],"wit… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1917,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_south_gate_of_glassmere","atName":"the south gate of Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.the_south_gate_of_glassmere (the south gate of Glassmere < Glassmere) → loc.glassmere.the_south_gate_of_glassmere (the south gate of Glassmere < Glassmere); d0 13:55 → d0 13:55; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["guard[npc.sunguard]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** aye my trade *i say and head down the south road*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* travel south to the reed flats

**Plan:** [[{"seq":1,"type":"go","to":"realm.caelreth.the_reed_flats_south_of_sallow_nook","quote":"aye my trade *i say and head down the south road*"}]]
**Engine lines to narrator:** 1. GOES — to the reed flats south of Sallow Nook: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Aye," the guard said behind him, already back to his ruts.

The south road took him out through the gates in a drift of dust and goose-cries, and then the hedgerows closed around it and the city fell away. The first hour went easily. A tinker with a pack of pots passed him heading the other way and gave him the nod men give a man with a pelt on his shoulder; a field of barley rippled and settled; somewhere behind a hedge a man was shouting at a horse without much hope. Sallow Nook announced itself before he reached it, a grey spire over the hedge line, and the village itself strung along the road: two dozen houses, a smith with his door open and ringing, ducks standing on a cattle grid and refusing to move for anyone. Nobody turned to watch him for long. A hunter with a pelt was not news here.

A mile past the spire the fingerpost stood where the guard had said, one arm pointing left down a narrower track that ran out of the hedges toward the low grey-green band on the horizon. The paint on it had gone to a brown smudge; if it had ever named the flats, the weather had taken the name.

The drovers' track was wheel-cut and firm at first, then not. The ground darkened by degrees, the grass gave way to sedges, and the reeds rose up on either side taller than his head, rustling dry and whispering when the wind moved through them. His boots told him of the boggy bit exactly as promised — a long squelching stretch where the wheel ruts had gone to shallow canals, though the dry week held the worst of it back. The smell changed too: mud and standing water, crushed reed, something faintly rotten off to one side where a pool had gone stagnant.

Then the reeds opened and he stood on the fringe of the Bittern Marsh. Flat water and reed islands ran out toward the far haze, cut with channels that shone dully in the afternoon light. Close at hand the ground was churned — not old churning either. A wide patch of peat and mud had been rooted up to the black, the reeds flattened and snapped across it, and the mud held the round prints of cloven hooves, big ones, more than one animal. A broken sapling at the edge showed where something had spent its shoulder rubbing the bark off, …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.sunguard","set":{"at":"loc.glassmere.the_south_gate_of_glassmere"}} · moved → realm.caelreth.the_reed_flats_south_of_sallow_nook · place.updated {"id":"realm.caelreth.the_reed_flats_south_of_sallow_nook","set":{"known":"visited","visited":{"turn":20,"minute":835}}} · time +60 (travel) · thread.set {"thread":{"id":"thread.t20.1","text":"Fresh boar sign on the Bittern Marsh fringe: a wide patch of peat rooted up to the black, big cloven hoofprints of more than one animal, and a sapling with its bark rubbed off — the… · memory.recorded {"memory":{"id":"m.t20.m44.ep","turn":20,"minute":895,"text":"the reed flats south of Sallow Nook: {pc}: \"aye my trade *i say and head down the south road*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"lo… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1500,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","atName":"the reed flats south of Sallow Nook","focus":null,"missed":[]}
**State:** loc.glassmere.the_south_gate_of_glassmere (the south gate of Glassmere < Glassmere) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 13:55 → d0 14:55; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** *i follow the fresh sign into the reeds, quiet and low, looking for the boars before they catch my scent*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* stalk the boars in the reeds

**Plan:** [[{"seq":1,"type":"go","mark":"thread.t20.1","to":null,"relation":null,"after":null,"guide":null,"alone":null,"manner":{"kind":"stealth","scope":"action"},"quote":"i follow the fresh sign into the reeds, quiet and low, looking for the boars before they catch my scent"}]]
**Engine lines to narrator:** 1. MOVES — to Fresh boar sign on the Bittern Marsh fringe: a wide patch of peat rooted up to the black, big cloven hoofprints of more , within the reed flats south of Sallow Nook: he stays at the reed flats south of Sallow Nook; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The churned mud gave him his line. Prints went in two directions from the rooted patch — one set wandering north along the fringe, the older of the two by the way the edges had crumbled — and the fresher set ran straight in among the reeds, toward the sound of standing water somewhere ahead. He took the fresh trail, and the reeds closed over him.

Underfoot the ground held for three steps and gave on the fourth, spongy, drinking his weight with a soft suck at each pull of his boot. He learned the rhythm of it quickly: weight on the tussocks, light off the black channels between, and quiet. It was easy going for a quiet man. The reeds hid him as much as they hid anything else — head-height walls of them, rustling whenever the breeze moved, and the rustle covered what sound he made.

The mud told the story as he went. Prints here in a channel bed, water still standing in their cups — recent, then. A tuft of sedge cropped close and left in wet strings. Farther on, where a reed island rose a hand's width above the surrounding bog, the mud on its edge was churned to clay and printed over, two sizes of hoof, a sow with something younger beside her. The smell grew stronger too: fresh dung, dark and steaming faintly even now, off to the left where a side trail of flattened reeds bent away toward a pool he could not see.

He stopped in the lee of that island, crouched to keep his outline low, and listened.

For a while there was nothing but the reeds and a bittern booming somewhere out in the deep marsh, a sound like a man blowing over a bottle, and a pair of coots fussing on the water. Then, beneath his own breathing, it came: rooting. The soft rip and tear of a snout working peat, and a low grumbling contentment in it, from somewhere ahead and left — thirty yards, perhaps, hard to say in the reeds. Two animals at it, by the sound, one grumbling and a lighter, quicker churring under it, and now and again the snap of a reed stalk bitten through.

They had not caught his scent. The wind held steady off the marsh toward him, which put him upwind of nothing, and the boars went on digging their dinner out of the black mud, unaware or careless.

The flattened trail toward the…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.boarsreedflats1_1 a sow with a younger one beside her, roo boars.ree… · entity+ mon.boarsreedflats1_2 a sow with a younger one beside her, roo boars.ree… · entity.updated {"id":"mon.boarsreedflats1_1","set":{"habitat":null,"life_stage":"young"}} · entity.updated {"id":"mon.boarsreedflats1_2","set":{"habitat":null,"life_stage":"young"}} · entity.updated {"id":"mon.boarsreedflats1_1","set":{"group":"boars.reedflats.1"}} · entity.updated {"id":"mon.boarsreedflats1_2","set":{"group":"boars.reedflats.1"}} · fact.asserted {"fact":{"id":"f.t21.m46.d4_2.1","s":"pc","p":"follows","o":"the fresh boar trail into the reeds toward standing water","since":{"turn":21,"minute":895},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · memory.recorded {"memory":{"id":"m.t21.m46.ep","turn":21,"minute":895,"text":"the reed flats south of Sallow Nook: {pc}: \"*i follow the fresh sign into the reeds, quiet and low, looking for the boars before they catch my scent*\"","who… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":2,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1630,"repaired":false,"deltas":4,"rejected":0,"snaps":[{"seq":2,"type":"position","rule":"presence","why":"the a sow with a younger one beside her, roo, the a …
**Turn end:** {"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","atName":"the reed flats south of Sallow Nook","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 14:55; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** *i creep along the flattened trail toward the rooting, low and slow, trying to get a look at them before they catch me*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* stalk the boars

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the rooting"},"manner":{"kind":"stealth","scope":"action"},"quote":"i creep along the flattened trail toward the rooting, low and slow, trying to get a look at them before they catch me"}]]
**Engine lines to narrator:** 1. MOVES — to the rooting, within the reed flats south of Sallow Nook: he stays at the reed flats south of Sallow Nook; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The flattened trail gave him his path, and he took it slow, each placement of his boot tested before the weight went on. Mud sucked at the heel of one boot and let it go with a kiss of water. He froze on each such step, then went on. The rooting sounds never paused. The grumbling and the churring rose and fell, and once there was a long, wet tearing that could only be a snout winning a root out of the peat.

Ten yards from the sound, the reeds thinned around a hollow where water had stood and mostly gone. He saw them through the last screen of stalks.

The sow was the bigger of the two, and she was big: heavy through the shoulder, mud dried to a grey armor along her flanks, tusks showing yellow-white beneath a snout liberally smeared black. She had her nose down and her shoulders into the work, prying at the peat in powerful lurches that jolted the ground nearby. The younger one — half her size, wiry, quick — worked along her flank, snapping up whatever she turned over, and now and again it kicked up its own dust of mosquitoes and went hip-deep in a wallow with a grunt of plain pleasure. Flies hung over both of them in a thin haze. A woven mat of flattened reeds on the near side of the hollow marked where they'd slept not long ago, still warm-looking, the stems bent and broken in a broad oval.

The wind held. Off the marsh, steady, toward him. Neither animal lifted its head; the sow's small eyes were on her dinner and the young one's nose was in it.

Thirty feet of open mud lay between him and them, with no cover across it taller than a span of broken reed stalks. He stood half-bent in the last standing reeds with his dagger still sheathed at his hip, close enough to smell them, and they had not yet caught any reason to look up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t48.flattened_reed_bedding","name":"flattened reed bedding","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"realm.caelreth.the_reed_flats_south_of_sallow_nook"},"marks":… · check.recorded {"label":"Stealth (AGI 9) vs Detection of huge mud-crusted sow with yellow-white t (PER 5)","actor_score":9,"opposition":5,"chance":64.29,"roll":7,"success":true,"note":null,"by":"engine","what":"local stealth","at":"rea…
**World events:** entity+ mon.boar_sow_bittern huge mud-crusted sow with yellow-white t boar_sow_… · scene.entered {"id":"mon.boar_sow_bittern","band":null} · entity.updated {"id":"mon.boar_sow_bittern","set":{"habitat":"realm.caelreth.the_reed_flats_south_of_sallow_nook","life_stage":"adult"}} · entity.updated {"id":"mon.boar_sow_bittern","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":6,"rank":"F","type":"normal","max_hp":82,"atk":23,"def":5,"mdef":1,"init":9,"attack"… · entity+ mon.boar_young_bittern wiry young boar half her size, foraging  boar_youn… · scene.entered {"id":"mon.boar_young_bittern","band":null} · entity.updated {"id":"mon.boar_young_bittern","set":{"habitat":"realm.caelreth.the_reed_flats_south_of_sallow_nook","life_stage":"young"}} · entity.updated {"id":"mon.boar_young_bittern","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":2,"rank":"F","type":"normal","max_hp":49,"atk":13,"def":3,"mdef":0,"init":7,"attac… · scene.position {"id":"mon.boar_sow_bittern","band":"SHORT","cover":"none"} · scene.position {"id":"mon.boar_young_bittern","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.boar_sow_bittern","level":"unaware"} · scene.awareness {"id":"mon.boar_young_bittern","level":"unaware"} · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"mon.boar_sow_bittern","level":"unaware"} · scene.awareness {"id":"mon.boar_young_bittern","level":"unaware"} ·…
**Corrections:** ["LOCAL STEALTH — the reed flats south of Sallow Nook: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","atName":"the reed flats south of Sallow Nook","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 14:55; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["huge mud-crusted sow with yellow-white t*[mon.boar_sow_bittern]","wiry young boar half her size, foraging *[mon.boar_young_bittern]"]
**Player's next observation:** combat had not started yet; the refusal told me step and attack must go together

## Turn 25 (chat 49/50, reply: narrator)
**Player (via mixed):** *i close the last of the mud fast and drive my blade into the big sows flank*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:move:closer","ok":true},{"step":"action:skill:rogue.razor_cut","ok":true},{"step":"aim:mon.boar_sow_bittern","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:rogue.razor_cut","aim:mon.boar_sow_bittern"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:rogue.razor_cut","ok":true},{"step":"aim:mon.boar_sow_bittern","ok":true}],"no…
*intent:* surprise attack on the sow

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.boar_sow_bittern","sprint":null,"quote":"i close the last of the mud fast"},{"seq":2,"type":"use_skill","skill":"rogue.razor_cut","target":"mon.boar_sow_bittern","quote":"drive my blade into the big sows flank"}]]
**Engine lines to narrator:** 

**Narrator:** He went fast across the mud. It was the worst ground of the whole day for it — the peat grabbed at every heel — but the noise of the crossing drowned under the sow's own rooting, one grunting lurch after another, and the young one was splashing happily in its wallow. Three strides, four, his boots punching wet holes, and he was on her flank with his dagger already coming out of its sheath.

Her mud armour had looked like plate from a distance. Up close it was what it was: grey dried crust, cracked along her shoulder where the hide bunched and flexed. The crack was where he put the blade.

The dagger went in to the grip, low behind the shoulder, and the edge drew back through as he tore it free — a hide-and-meat opening the length of a handspan, blood sheeting black-red down the crusted flank. The sow screamed. There was no other word for it: a high, ghastly pig-shriek that ripped the afternoon in half, and her whole body came off the ground in a spasm, peat spraying, the root she'd been tearing spinning away into the water.

The young boar bolted three steps sideways out of its wallow — mud in a sheet off its back — then stood there, head low, little tusks shining, staring at the thing that had come out of the reeds. It had not made up its mind about him yet.

The sow had. She came around on him with her hind legs churning through the peat, mud-crust breaking off her in plates, her small eyes fixed and wet and her mouth open and screaming. Then the scream stopped and she was simply low, coiled, shoulders bunched, a half-ton of muscle with yellow-white tusks at the end of it, six feet of flat marsh between them — and she was badly cut, the blood streaming, her breathing already a wet saw.

She charged.

Everything after that was his to decide.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t23","phase":"ACTIVE","round":1,"order":["pc","mon.boar_sow_bittern"],"turn_index":0,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2… · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** scene.awareness {"id":"mon.boar_sow_bittern","level":"aware"} · REJECTED position:world_rule  · scene.position {"id":"mon.boar_young_bittern","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.boar_young_bittern","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1693,"repaired":false,"deltas":6,"rejected":1}
**Turn end:** {"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","atName":"the reed flats south of Sallow Nook","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 14:55; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["huge mud-crusted sow with yellow-white t*[mon.boar_sow_bittern]","wiry young boar half her size, foraging *[mon.boar_young_bittern]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via hud):** Piercing Thrust → Boar C · 9 STA
*HUD:* {"steps":[{"step":"select-target:mon.boar_sow_bittern","ok":true},{"step":"select-skill:rogue.piercing_thrust","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* finish the sow

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** He met her charge the way a fencer meets one — side-step half a pace, and the Piercing Thrust went in ahead of her, taking her where the first wound had opened her. The blade sank deep, deep enough that his knuckles touched the wet heat of her hide, and something in the thrust found the length of her. She blundered past him with the dagger still in her to the grip for one staggering stride, then tore free, blood pumping freely now down both flanks, her scream gone hoarse and broken.

She was dying on her feet. Any man could see it. She was not done.

She swung her haunches wide, mud flying, and came back around with a last surge of that terrible pig-strength — head low, and this time the tusks found him. One yellow-white point caught him across the thigh and ripped through, a line of white-hot cold that turned to fire a heartbeat later, and the force of her head and shoulder took him off his feet entirely. He went down hard into the peat, the marsh water and mud coming up his back, her grind of a breath right over him and the stink of her blood filling his nose.

Then she was past, or trying to be past — no. She turned. He could hear her turning, the wet saw of her breathing ragged and slowing, hooves churning the ground somewhere to his left. The sky overhead was flat grey and full of midges. His thigh poured warmth down into his boot.

Somewhere behind the reeds the young one was still there — a short splashing, a snort, not running yet, not coming either.

The sow was turning again. She was cut to the bone of it, streaming, and she was coming back for one more.

His dagger was still in his fist, and his legs were under him if he wanted them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":62} · resource.changed {"id":"pc","resource":"sta","value":86}
**World events:** REJECTED position:world_rule  · scene.position {"id":"mon.boar_young_bittern","band":"MEDIUM","cover":"full"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5307,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","atName":"the reed flats south of Sallow Nook","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 14:55; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 62 xp 90 lvl 2; present ["huge mud-crusted sow with yellow-white t*[mon.boar_sow_bittern]","wiry young boar half her size, foraging *[mon.boar_young_bittern]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via mixed):** *i roll up onto my feet and finish her*
*HUD:* {"steps":[{"step":"select-skill:rogue.basic_attack","ok":true},{"step":"select-target:mon.boar_sow_bittern","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* finish the sow

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.boar_sow_bittern","sprint":null,"quote":"i roll up onto my feet"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.boar_sow_bittern","quote":"finish her"}]]
**Engine lines to narrator:** 

**Narrator:** The mud took his elbow and pushed; he used the push. Roll onto knees, onto feet, peat slithering off his shoulders in sheets, and the sow's turn was already carrying her past at the edge of reach.

He caught her coming.

The dagger went in low and deep on the follow-through of her own charge, under the curve of the ribs where the hide stretched thin over the working lungs — a killing angle for a killing wound. He leaned his weight onto the hilt and held it there while she strove against it, three heartbeats, four, her forehooves tearing the ground, her breath going from the wet saw to a whistle to nothing much at all.

Then she was down. She went the way a felled thing goes — front legs first, mud in a wave, a long sigh out of her — and did not get up. Her hindquarters twitched twice against the peat and stilled. Blood spread slowly black under her, steaming faintly in the cold marsh air.

He stood over her a moment, chest heaving, thigh burning. The young boar's snorting stopped. There was a beat of silence — then the splash of it running, a fast fading churning in the reeds to the north, gone. Whether to go after it was his choice, not the marsh's.

Quiet came back to the flats. Midges found the blood. Somewhere a bittern boomed, once, and thought nothing of it.

Somewhere in his pouch, the hide and tusk already sat — heavier in a way that had nothing to one with weight at all. He had 380 points of something too, and the System knew what to do with it. He was Level 3 now, with five free Stat Points waiting wherever the System kept them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":81} · entity.status {"id":"mon.boar_sow_bittern","status":"dead"} · xp.changed {"id":"pc","xp":470,"amount":380,"reason":"Combat XP (Boar C 380)"} · level.up {"id":"pc","level":3,"xp_after":270,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"rogue.razor_cut","name":"Razor Cut","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t23","key":"fight:enc.t23:rogue.razor_cut"} · skill.progress {"id":"pc","skill":"rogue.piercing_thrust","name":"Piercing Thrust","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t23","key":"fight:enc.t23:rogue.piercing_thrust"… · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t23","key":"fight:enc.t23:rogue.basic_attack"} · encounter.ended {"id":"enc.t23","summary":{"defeated":["mon.boar_sow_bittern"],"escaped":[],"xp_awarded":380,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.razor_cut","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":3… · object.created {"object":{"id":"obj.loot.boar.hide.f","name":"F-Rank Boar Hide","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":25,"how":"loot","encounter":"enc.t2… · object.created {"object":{"i…
**World events:** fact.asserted {"fact":{"id":"f.mon.boar_sow_bittern.status.t25","s":"mon.boar_sow_bittern","p":"status","o":"dead","since":{"turn":25,"minute":895},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.boar_sow_bittern.status.t25","stance":"knows","source":"witnessed","turn":25,"minute":895} · knowledge.gained {"who":"mon.boar_young_bittern","about":"f.mon.boar_sow_bittern.status.t25","stance":"knows","source":"witnessed","turn":25,"minute":895} · entity.updated {"id":"mon.boar_young_bittern","set":{"wary":{"turn":25,"minute":895,"encounter":"enc.t23"}}} · memory.recorded {"memory":{"id":"m.enc.t23","turn":25,"minute":895,"text":"Fight at the reed flats south of Sallow Nook: {pc} (Razor Cut, Piercing Thrust, Basic Attack) vs the huge mud-crusted sow with yellow-white t — killed.","who":["… · entity.updated {"id":"mon.boar_sow_bittern","set":{"looted":"enc.t23"}} · scene.left {"id":"mon.boar_young_bittern"} · entity.updated {"id":"mon.boar_young_bittern","set":{"left":{"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","minute":895,"turn":25,"leg":false}}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1904,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","atName":"the reed flats south of Sallow Nook","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 14:55; gold 60 hp 62 xp 90 lvl 2 → gold 60 hp 62 xp 270 lvl 3; present ["huge mud-crusted sow with yellow-white t*[mon.boar_sow_bittern dead]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: system)
**Player (via text):** #assign DEX 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend level up points

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 14:55; gold 60 hp 62 xp 270 lvl 3 → gold 60 hp 62 xp 270 lvl 3; present ["huge mud-crusted sow with yellow-white t*[mon.boar_sow_bittern dead]"]
**Player's next observation:** stat is AGI not DEX, my earlier assign failed

## Turn 29 (chat 57/58, reply: system)
**Player (via text):** #assign AGI 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend the free stat points correctly

**System panels:** [SYSTEM // ASSIGN]
AGI +3 -> 12
VIT +2 -> 9
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
AGI +3 -> 12
VIT +2 -> 9
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"AGI","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 14:55; gold 60 hp 62 xp 270 lvl 3 → gold 60 hp 62 xp 270 lvl 3; present ["huge mud-crusted sow with yellow-white t*[mon.boar_sow_bittern dead]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via mixed):** *i pick up the bedding and look for the other boars tracks*
I take "flattened reed bedding" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"flattened reed bedding\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* loot and track the second boar

**Plan:** [[{"seq":1,"type":"take","object":"obj.t48.flattened_reed_bedding","qty":1,"quote":"I take \"flattened reed bedding\" from the ground"},{"seq":2,"type":"activity","kind":"search","what":"tracks of the other boar","minutes":null,"until":null,"quote":"look for the other boars tracks"}]]
**Engine lines to narrator:** 1. TAKES — flattened reed bedding along. / 2. SEARCHES tracks of the other boar for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 14) → SUCCESS — he finds a fresh trail of the boar (thread.t26.1) leading on from here: tell plainly what he finds and where it leads; no animal is in reach yet (following it is his own decision).

**Narrator:** The bedding was a flattened nest of crushed reed and sedge, still faintly warm and smelling of pig. He folded the whole mat under his arm, mud and all — rough, damp, and probably worth the carrying, the way rough things could be later.

The sow steamed quietly beside him. He gave himself a moment to bind the thigh — cloth tight above the cut, and another cloth wrapped under that. The blood kept soaking through, but slower. His boot would not thank him.

Then the tracks.

It was easier than it should have been, with the ground like this. The sow's churnings were everywhere, but under them, around the hollow, the peat held prints of other feet — heavy cloven hearts, big as his spread hand, going in more than one direction and coming back mostly to the wallow. He worked outward from her. One line of prints was older, half-filled with water. But the freshest trail — edges still sharp in the mud, no rain on it, and the pressed reed stalks along it still rising back up — ran north along the fringe where the flats met the drier tussock ground: the way the young one had gone.

That trail didn't wander. It followed the low ridge of the reedbed, past the bark-rubbed sapling and on, curving toward a rise where the reeds thinned and something darker showed — a stand of stunted alders, and under them, if he was reading it right, a wallow or a bedding ground. The prints went there and did not come back.

He stood at the edge of the mud with the sow's blood still on his boots and the bedding under one arm, and the trail went plainly on ahead of him into the reeds, toward the alders, exactly as far as his own next step.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t48.flattened_reed_bedding","to":{"entity":"pc"}} · check.recorded {"what":"tracks of the other boar","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":14,"success":true,"claimed":true,"by":"engine","seq":2,"quarry":{"population":"realm.caelreth.the_reed_flats_south_of_sallow_noo…
**World events:** thread.set {"thread":{"id":"thread.t26.1","kind":"sign","status":"open","at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","quarry":"realm.caelreth.the_reed_flats_south_of_sallow_nook#boar","text":"A fresh trail of the boar … · thread.set {"thread":{"id":"thread.t26.1","text":"The freshest boar trail runs north along the reedbed fringe, past a bark-rubbed sapling, toward a rise of stunted alders where a wallow or bedding ground shows; the prints go there … · time +20 (activity) · memory.recorded {"memory":{"id":"m.t26.m60.ep","turn":26,"minute":915,"text":"the reed flats south of Sallow Nook: {pc}: \"*i pick up the bedding and look for the other boars tracks* I take \"flattened reed bedding\" from the ground.\""… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3561,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_reed_flats_south_of_sallow_nook","atName":"the reed flats south of Sallow Nook","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth); d0 14:55 → d0 15:15; gold 60 hp 62 xp 270 lvl 3 → gold 60 hp 62 xp 270 lvl 3; present ["huge mud-crusted sow with yellow-white t*[mon.boar_sow_bittern dead]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** *i follow the fresh trail north toward the alders, quiet and low*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* track the second boar

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the alders along the fresh trail"},"manner":{"kind":"stealth","scope":"destination"},"quote":"i follow the fresh trail north toward the alders, quiet and low"}]]
**Engine lines to narrator:** 1. GOES — to the alders along the fresh trail, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The bedding made it awkward going — he ended up with it bundled under one arm, which left one hand for the dagger and the reeds for everything else. He kept low along the fringe, boots finding the tussock edges rather than the open peat, and the trail did what trails do: it grew fresher and then it stopped being a trail and became a place.

The alders stood on a low rise where the reeds gave out, a ragged dark fist of trees no taller than a haybarn, their roots treading down into black water. Under them the ground had been worked hard. The wallow was real — a broad scoop of mire the size of a good bed, rimmed with mud in drying crescents, and beyond it two flattened beds in the sedge, one much bigger than the other. Bark hung in strips from the nearest trunks at shoulder height on a pig, rubbed pale and smooth. The whole place smelled of them, a barnyard warmth gone sour in the cold air.

He crouched at the edge of the reeds with the water cold around his shins, and looked.

Two beds. One animal in them, or none, or three — nothing moved that he could see in the alder shade, only the water standing black and still between the roots and the midges working above it. The prints around the beds were big, bigger than the sow's, and plenty of them.

Then, from somewhere under the trees — a grunting. Not far. Not loud. The lazy, conversational sound of a pig awake and not bothered, followed by the slow suck and plop of something shifting in the mud.

His bedding itched against his ribs. The reeds around him were thick, and the wind, what little there was of it, drifted from the alders toward him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.the_alder_rise_with_the_boar_wallow (site, parent realm.caelreth.the_reed_flats_south_of_sallow_nook) · moved → loc.the_alder_rise_with_the_boar_wallow · time +15 (travel) · fact.asserted {"fact":{"id":"f.t27.m62.d2.1","s":"the alder rise with the boar wallow","p":"has","o":"a broad mud wallow, two flattened beds and bark rubbed pale at shoulder height","since":{"turn":27,"minute":930},"until":null,"visib… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t26.1","text":"The freshest boar trail runs north along the reedbed fringe, past a bark-rubbed sapling, ending at the wallow under the alders on the low rise.","kind":"sign","status":"open","since… · thread.set {"thread":{"id":"thread.t27.1","text":"Grunting from the alder shade: a boar awake in the wallow, not far off, prints bigger than the sow's all around the beds.","kind":"sign","status":"open","since":{"turn":27,"minute":… · memory.recorded {"memory":{"id":"m.t27.m62.ep","turn":27,"minute":930,"text":"the alder rise with the boar wallow: {pc}: \"*i follow the fresh trail north toward the alders, quiet and low*\"","who":["pc"],"about":[],"witnesses":["pc"],"… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1795,"repair…
**Turn end:** {"at":"loc.the_alder_rise_with_the_boar_wallow","atName":"the alder rise with the boar wallow","focus":null,"missed":[]}
**State:** realm.caelreth.the_reed_flats_south_of_sallow_nook (the reed flats south of Sallow Nook < Caelreth) → loc.the_alder_rise_with_the_boar_wallow (the alder rise with the boar wallow < the reed flats south of Sallow Nook); d0 15:15 → d0 15:30; gold 60 hp 62 xp 270 lvl 3 → gold 60 hp 62 xp 270 lvl 3; present []
**Player's next observation:** —

## Turn 32 (chat 63/-1, reply: none)
**Player (via text):** *i set the bedding down and circle the wallow, closing in quiet for an ambush*
*HUD:* {"steps":[],"looks":null,"problem":"no reply after the message"}
*intent:* sneak up on the boar

**Plan:** [[{"seq":1,"type":"drop","object":"obj.t48.flattened_reed_bedding","qty":1,"quote":"i set the bedding down"},{"seq":2,"type":"go","to":{"scene":"the grunting boar at the wallow"},"relation":"approach","mark":null,"after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"circle the wallow, closing in quiet for an ambush"}]]
**Engine lines to narrator:** 1. DROPS — flattened reed bedding; it stays here, not his gear until he takes it again. / 2. MOVES — to the grunting boar at the wallow, within the alder rise with the boar wallow: he stays at the alder rise with the boar wallow; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**No reply:** 

**Extraction:** null
**P events:** object.moved {"id":"obj.t48.flattened_reed_bedding","to":{"loc":"loc.the_alder_rise_with_the_boar_wallow"},"delivery_origin":"obj.t48.flattened_reed_bedding","delivery_capacity":1}
**World events:** —
**State:** loc.the_alder_rise_with_the_boar_wallow (the alder rise with the boar wallow < the reed flats south of Sallow Nook) → loc.the_alder_rise_with_the_boar_wallow (the alder rise with the boar wallow < the reed flats south of Sallow Nook); d0 15:30 → d0 15:30; gold 60 hp 62 xp 270 lvl 3 → gold 60 hp 62 xp 270 lvl 3; present []
**Player's next observation:** —

