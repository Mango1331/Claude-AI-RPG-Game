# Digest 20261210-212703Z-nt_g_object_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Rogue as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pick Rogue class in creation menu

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Razor Cut and Piercing Thrust as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish character creation with two legal Rogue skills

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Ashbridge and head to the Adventurers' Guild to look for a retrieval contract.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Reach the Guild and find a retrieval job

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk into Ashbridge and head to the Adventurers' Guild"},{"seq":2,"type":"board.read","rank":null,"needs":1,"quote":"to look for a retrieval contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — …

**Narrator:** Morning found Ashbridge awake and working. Inside the walls the road widened into a proper street, and tanners' yards steamed beyond the eastern row — the sharp smell of lime and rendered fat carried on the wind — while carts piled with pale bone came rattling in from the north gate, headed for the glue-works by the river. At the stone bridge people coming in from the countryside, hunters with bundles on their backs, reached out and touched a blackened old beam set into the parapet as they passed. Alaric crossed with the flow of traffic and the Guild hall stood not far beyond it, a long low building of fieldstone with a heavy door and a carved sign above the lintel.

Inside it was cooler and smelled of lamp oil and old paper. A clerk scratched at a ledger behind the counter. Two other people read the notice wall in the corner, murmuring over one of the papers. Nobody paid Alaric more than a glance; the clerk looked up, marked him for a new face, and went back to her ledger without offering anything.

The Novice board stood at the near end of the notice wall, and several slips hung there, each bearing the faint shimmer of the Guild's light enchantment. One of the other readers finished her study, took a slip down, and carried it to the counter, where the clerk stamped it and sent her out the door toward the south road.

He read the board twice through. The work split neatly enough: a wolf cull out at the reedbanks near a ford south of the city, two heavy culls — boars in an orchard to the northwest and a serpent at a tarn a day's walk out — whose posted rewards were the largest, though the paper on each warned plainly of the reported size of the beasts. The last slip was not a cull at all. It was retrieval: a silver ring lost into the flood-drift at the Old Lockhouse landing, wanted back for the widow who had posted it.

The board waited, four papers glinting faintly in the lamplight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":0,"error":null,"calls":["extract","extract_emergency"]}
**P events:** quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_willow_flats_and_reedbanks_around_the_millweir_ford_two_hours_south_of_ashbridge","title":"Cull one wolf at the willow flats and reedbanks around the Millweir Ford, two ho","kin… · quest.created {"quest":{"id":"quest.cull_4_bristleback_boars_in_the_vetch_orchards","title":"Cull 4 Bristleback Boars in the Vetch Orchards","kind":"guild_contract","client":"Hesta Furrowbright, orchard-keeper","giver":null,"rank":"No… · quest.created {"quest":{"id":"quest.cull_the_marsh_serpent_of_rushy_tarn","title":"Cull the Marsh Serpent of Rushy Tarn","kind":"guild_contract","client":"Cutter Redmond, eel-fisher","giver":null,"rank":"Novice","level":6,"qtype":"dan… · quest.created {"quest":{"id":"quest.the_drowned_ring","title":"The Drowned Ring","kind":"guild_contract","client":"Widow Maren of the Lockhouse","giver":null,"rank":"Novice","level":3,"qtype":"standard","payout_gold":110,"reward":"110… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_one_wolf_at_the_willow_flats_and_reedbanks_around_the_millweir_ford_two_hours_south_of_ashbridge","quest.cull_4_bristleback_boars_in_the_vetch_orchards","…
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · place+ loc.ashbridge.umland.the_willow_flats_and_reedbanks_around_the_millweir_ford_two_hours_south_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_willow_flats_and_reedbanks_around_the_millweir_ford_two_hours_south_of_ashbridge","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_vetch_orchards_on_the_river_terraces_northwest_of_ashbridge_where_the_old_strip_fields_end (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_vetch_orchards_on_the_river_terraces_northwest_of_ashbridge_where_the_old_strip_fields_end","set":{"populations":[{"anchor":"boar","species":"bristleback boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_reed_shallows_of_rushy_tarn_a_days_walk_southeast_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_reed_shallows_of_rushy_tarn_a_days_walk_southeast_of_ashbridge","set":{"populations":[{"anchor":"serpent","species":"marsh serpent","levels":[4,7]}]}} · place+ loc.ashbridge.umland.old_lockhouse_landing (site, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_willow_flats_and_reedbanks_around_the_millweir_ford_two_hours_south_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one wolf … · place.updated {"id":"loc.…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_guildhall home loc.ashbridge.guild_hall]"]
**Player's next observation:** World takeover was incomplete; accepting via the HUD quest control to confirm it registers.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via mixed):** I take down the slip for The Drowned Ring and accept the contract to recover the widow's silver ring.
*HUD:* {"steps":[{"step":"quest:quest.the_drowned_ring","ok":true}],"looks":null,"problem":null}
*intent:* Accept the retrieval contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_drowned_ring","quote":"I take down the slip for The Drowned Ring and accept the contract to recover the widow's silver ring."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "The Drowned Ring": he is not a Guild member.

**Narrator:** The slip came free of its nail with a small tug, and the counter took it out of his hand almost before he had turned.

"You'll be wanting to register first," the clerk said. She had the paper flat on the counter, the ink end of the Guild's stamp hovering, and she was looking at him with the mild patience of someone who had this conversation several times a week. "The contract — registration costs twenty gold, one time, and then the roll is open to you. I can't stamp a slip for a name that isn't in the book."

She turned the slip around so the face of it showed him plainly. THE DROWNED RING, and beneath it the client's line: a silver ring lost into the flood-drift at the Old Lockhouse landing, wanted back for the widow who had posted the reward, payment laid down here at the desk.

"It'll take a minute," she said. "Name, mark of a hand on the register, and the measuring stone against the wall there tells us what the Guild's rolls should show for you. I'd have to take the twenty first, mind." She glanced at the small pouch at his belt with nothing more than habit. "If that's not for you today, the slip hangs back on the board and it'll still be there when it is."

She left the stamp where it was and waited, hands resting on the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:guild_canon_price  · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take down the slip for The Drowned Ring and accept the contract to recover the widow's silver ring.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1661,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_guildhall home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** I pay the twenty gold and register with the Guild — name Alaric, hand on the register — then accept The Drowned Ring contract.
*HUD:* {"steps":[{"step":"quest:quest.the_drowned_ring","ok":true}],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I pay the twenty gold and register with the Guild — name Alaric, hand on the register"},{"seq":2,"type":"pay","to":"npc.clerk_guildhall","amount_gold":20,"for":"Guild registration fee","money":{"quote":"the twenty gold"},"recipient_quote":null,"quote":"I pay the twenty gold"},{"seq":3,"type":"quest.accept","quest":"quest.the_drowned_ring","quote":"then accept The Drowned Ring contract"}]]
**Engine lines to narrator:** 1. REGISTERS — he asks to be registered and pays the fee at once (below). / 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it. / 3. ACCEPTS — "The Drowned Ring" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The silver ring is recovered from the Old Lockhouse landing and handed in at the Guild hall.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER Silver ring (search: Old Lockhouse landing); REACH Old Lockhouse landing). Nothing else is required; a thing to recover is handed ove…

**Narrator:** The twenty gold came out of the pouch in worn coins, and the clerk counted them without ceremony, sliding them into a drawer beneath the counter. Then she swung the ledger around and spun it to a blank line.

"Name written in your own hand," she said, and turned a stub of pencil toward him. "Alaric, is it? Just that, or a family name as well?"

Whatever he gave her, she copied nothing — the ledger took the original. She blotted it, spun the book back, and nodded at a slab of grey crystal set against the wall at the end of the counter, no bigger than a paving stone and worn smooth at the edges.

"Hand flat on the stone. It reads what you carry; the Guild just writes down what it says."

The crystal flickered faintly at his touch, a cold prickling along the palm that was gone before he could decide whether he liked it. The clerk read the light that answered it, made a small note, and reached under the counter again.

"Power Rank F," she said, in the flat tone of someone reading a number off a page. "That's the other scale — what you can actually do, not what the Guild calls you. The plate shows your Guild Rank, which is Novice, and nothing else."

She set the plate on the counter face-up: dark steel, palm-sized, the sword and staff crossed behind the plain round shield stamped in bronze on the front. His name and the Ashbridge hall's registry number were engraved along the back, the rim unnotched.

"The Drowned Ring," she said, and pulled the slip back toward her. The stamp came down once, she copied a line into a second ledger, and then the slip crossed the counter to him, the Guild's seal drying at its foot. "Silver ring, lost into the flood-drift at the Old Lockhouse landing. Client's the widow who posted it — she paid the reward here, so you don't deal with her at all. You bring the ring back to this desk and we settle it. Bring back proof you reached the landing and nothing more, and there's a lesser payment, but that's your call to make and I'd rather you didn't."

She turned the ledger back around and picked up her pencil.

"The Old Lockhouse is downriver, on the old towpath. Ask at the bridge for the landing and anyone can point you." Her pencil paused. "Y…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":5,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"… · quest.status {"id":"quest.the_drowned_ring","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":3} · object.created {"object":{"id":"obj.slip.the_drowned_ring","name":"Guild contract slip: The Drowned Ring","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.the_drowned_ring"],"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_guildhall","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.clerk_guildhall","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_drowned_ring","s":"pc","p":"accepted_contract","o":"The Drowned Ring","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kin… · knowledge.gained {"who":"npc.clerk_guildhall","about":"f.pc.accepted.quest.the_drowned_ring","stance":"knows","source":"witnessed","turn":5,"minute":555} · time +15 (narration) · scene.awareness {"id":"npc.clerk_guildhall","level":"aware"} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I pay the twenty gold and register with the Guild — name Alaric, hand on the register — then accept The Drowned Ring… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_guildhall home loc.ashbridge.guild_hall]"]
**Player's next observation:** Registration and contract confirmed in HUD: quest active with both objectives open, 30 gold left.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I leave the Guild and follow the towpath downriver to the Old Lockhouse landing, asking at the bridge for directions.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the Old Lockhouse landing to search for the ring

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.old_lockhouse_landing","guide":null,"alone":true,"quote":"I leave the Guild and follow the towpath downriver to the Old Lockhouse landing, asking at the bridge for directions"}]]
**Engine lines to narrator:** 1. GOES — to Old Lockhouse landing: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** A woman selling early apples at the bridge knew it without thinking. "Old Lockhouse? Towpath, river side, follow it past the willows and the water-meadow, maybe the hour's walk. Landing's got a broken crane at it, can't miss that." She handed over his apples and turned to the next customer.

The towpath left the town behind quickly. Gravel and worn flagstones underfoot, the river sliding brown and slow on his left, hedgerows and a couple of small fields on his right where a boy was frightening crows off a turned bed. A barge came upriver partway, poled by a man and a woman who nodded at him without stopping; later two men walked the other way with fishing rods over their shoulders and a string of dace between them.

The willows gave way to a water-meadow loud with frogs, then back to willows, and at about half the hour a concrete-silled sluice stood across the current with a rusty rack of paddles. Past that the path narrowed, the bank lower here, willow roots stepping down into the water, and the flood's mark was plain — a dirty brown line a hand's width up every stem, and drift caught in it: grass, twigs, a dead crow bloating in the shallows a little downstream.

Then the lockhouse itself. Low stone building, roof gone mossy, one window shuttered, the great oak gates of the old lock hanging half open with their timbers grey and split. Beside it the landing: a short stone quay running out from the bank, and at its far end the stub of a broken crane, one iron chain hanging down into the water and swinging faintly.

The drift had piled thick along the quay's landward side and against the crane's base, a soft brown mattress of it, soggy and steaming faintly in the morning sun. The river ran quiet, the crickets sawed away in the meadow, and nothing on the landing moved but the chain, turning slowly in the current.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_guildhall","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.old_lockhouse_landing · place.updated {"id":"loc.ashbridge.umland.old_lockhouse_landing","set":{"known":"visited","visited":{"turn":6,"minute":570}}} · time +60 (travel) · REJECTED person.new:ambient  · overreach.noted {"kind":"purchase","what":"the apple seller hands over his apples — a purchase the player never booked"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":630,"text":"Old Lockhouse landing: {pc}: \"I leave the Guild and follow the towpath downriver to the Old Lockhouse landing, asking at the bridge for directions.\"","who":["… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2650,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the apple seller hands over his apples — a purchase the player never booked); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 09:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I kneel at the drift piled against the quay's landward side and search through it carefully for the silver ring.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search the flood-drift for the widow's ring

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the drift piled against the quay's landward side, for the silver ring","minutes":null,"until":null,"quote":"I kneel at the drift piled against the quay's landward side and search through it carefully for the silver ring."}]]
**Engine lines to narrator:** 1. SEARCHES the drift piled against the quay's landward side, for the silver ring for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 40) → SUCCESS — he finds Silver ring (obj.q.the_drowned_ring.a2), the thing of the contract "The Drowned Ring": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).

**Narrator:** The drift gave under his knees like wet sponge, cold water seeping through to the skin. He worked through it in handfuls — grass rotted to grey mush, twigs, a spine of some small fish, a leather strap gone green — piling the refuse on the flagstones beside him as the pile beside him grew. Mud got up past his wrists. A frog burst out of a clump near his hand and startled him more than it should have.

It was a glint, that first time — a coin-sized flicker of light against the brown — and then it was in his fingers, sieved out of a mat of roots at the edge of the quay stone: a silver ring, plain band, a small oval bezel worn nearly smooth, no bigger than a thumbnail. Water beaded on it. It was exactly where the flood had dropped it, half sunk in the drift not ten paces from the broken crane.

He turned it in the light.

"Morning to you."

Three men had come up the towpath behind him. He had heard nothing over the frogs. They stopped at the landward end of the quay, close enough that the path was theirs, and the one who had spoken stood a little ahead of the other two — a big man with a filleting knife stuck through his belt, hands loose at his sides, river boots dark to the knee. Behind him one had a hand-axe hanging from his fist, head down but not put away. The third was younger, thin, and he was looking not at Alaric but at the little heap of refuse Alaric had raked out of the drift, and at his belt pouch.

"Fisherman," the big man said, easy. "You're the Guild lad off the morning coach, are you? That's widow's silver you're grubbing for. Bad luck if it's gone to the wrong pocket."

He did not step aside. The path behind him ran away through the willows, and the two behind him had begun, without hurry, to walk apart — one drifting toward the water's edge, one toward the bank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.the_drowned_ring.a2","name":"Silver ring","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"A plain silver band, worn smooth, with no stone or mark","holder":{"loc":"loc.ashbridge.umlan… · check.recorded {"what":"the drift piled against the quay's landward side, for the silver ring","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":40,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.ashb…
**World events:** fact.asserted {"fact":{"id":"f.t7.m14.d2.1","s":"world","p":"ring_owner","o":"the widow's silver: the ring Alaric was sent to find belongs to a widow","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.5… · entity+ npc.manlead_fisher fisherman big man, filleting knife through his bel… · scene.entered {"id":"npc.manlead_fisher","band":null} · fact.asserted {"fact":{"id":"f.npc_manlead_fisher.occupation.d0824095.t7","s":"npc.manlead_fisher","p":"occupation","o":"fisherman","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.npc_manlead_fisher.armed.33c167ef.t7","s":"npc.manlead_fisher","p":"armed","o":"filleting knife","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · REJECTED person.new:ambient  · REJECTED person.new:ambient  · scene.position {"id":"npc.manlead_fisher","band":"SHORT","cover":"none"} · scene.awareness {"id":"npc.manlead_fisher","level":"aware"} · time +20 (activity) · knowledge.gained {"who":"npc.manlead_fisher","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":650} · memory.recorded {"memory":{"id":"m.t7.seen.npc.manlead_fisher","turn":7,"minute":650,"text":"first saw {pc} at Old Lockhouse landing","who":["npc.manlead_fisher","pc"],"witnesses":["npc.manlead_fisher"],"seen":["npc.manlead_fisher"],"lo… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7…
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:30 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["fisherman[npc.manlead_fisher]"]
**Player's next observation:** Ring found and on the ground; three men blocking the towpath, lead one hostile with knife.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via mixed):** I pick up the silver ring and stand, backing toward the water's edge but keeping my eyes on them. "Guild lad, right enough — and the silver's staying in my pouch. You'll want to walk away."
*HUD:* {"steps":[{"step":"action:move:away","ok":true}],"looks":null,"problem":null}
*intent:* Secure the ring and avoid a fight

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.the_drowned_ring.a2","qty":1,"quote":"I pick up the silver ring"},{"seq":2,"type":"move","dir":"away","target":null,"sprint":null,"quote":"stand, backing toward the water's edge but keeping my eyes on them"}]]
**Engine lines to narrator:** 1. TAKES — Silver ring along. / 2. MOVES — one step back from Fisherman A (SHORT → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The ring went into the pouch, the strings drawn tight, and he put a step of open ground between himself and the three of them, boots slipping on wet flagstone until his heels found the quay's edge and the brown water slid close behind.

The big man watched him do it without hurry. Then he laughed, short and without much humour in it, and spat past the quay's edge into the river.

"Walk away," he said, tasting it. "That's a fair offer for a lad on his own." He pulled the filleting knife from his belt and held it down along his leg, the blade catching the morning light, not pointed at anything yet. "But here's the other way of it. River's been good to us and cruel to her, and that silver sits in her purse, not ours — but three of us worked that drift for two days last week and got nothing but wet to show. Then the Guild sends one boy, and inside the hour he's holding it." He shook his head slowly. "Toll, friend. Half of it, walked to your hand and no hard feelings. Or all of it, and we've our own way of weighing a man."

Behind him the one with the hand-axe had stopped drifting and stood still now, the axe head swinging loose at his knee, watching the space between Alaric and the water like a man who has run down this arithmetic before. The thin one stayed where he was, and his eyes had gone from the pouch back to Alaric's face, and there was something in it that was not quite the others' ease.

"Half," the big man said again. "Or make us come and take it. One of those is cheaper for you."

The frogs sawed on in the meadow. The chain clinked against the crane stub, turning, turning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.the_drowned_ring.a2","to":{"entity":"pc"}}
**World events:** scene.position {"id":"npc.manlead_fisher","band":"MEDIUM","cover":"none"} · fact.asserted {"fact":{"id":"f.npc_manlead_fisher.armed.33c167ef.t8","s":"npc.manlead_fisher","p":"armed","o":"filleting knife held down along his leg","since":{"turn":8,"minute":650},"until":null,"visibility":"public","importance":0.… · entity+ npc.fisher_axe fisherman the one with the hand-axe, stopped drift… · scene.entered {"id":"npc.fisher_axe","band":null} · fact.asserted {"fact":{"id":"f.npc_fisher_axe.occupation.7c705779.t8","s":"npc.fisher_axe","p":"occupation","o":"fisherman","since":{"turn":8,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"ki… · fact.asserted {"fact":{"id":"f.npc_fisher_axe.armed.55582d9b.t8","s":"npc.fisher_axe","p":"armed","o":"hand-axe swinging loose at his knee","since":{"turn":8,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":fal… · entity+ npc.fisher_thin fisherman the thin one, staying where he was, unea… · scene.entered {"id":"npc.fisher_thin","band":null} · fact.asserted {"fact":{"id":"f.npc_fisher_thin.occupation.837c2bfa.t8","s":"npc.fisher_thin","p":"occupation","o":"fisherman","since":{"turn":8,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · fact.asserted {"fact":{"id":"f.t8.m16.d4_3.1","s":"npc.manlead_fisher","p":"demands","o":"half of the silver as toll, or he and his two companions will take all of it","since":{"turn":8,"minute":650},"until":null…
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["fisherman[npc.manlead_fisher]","fisherman[npc.fisher_axe]","fisherman[npc.fisher_thin]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** "The ring's not coin, it's the widow's piece, and it goes back to her. Come take it if you like." I put a hand on my knife and hold my ground at the quay's edge.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Refuse the toll and ready for a fight

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The knife came out of his belt with a soft whisper of leather, and the big man's smile went with it.

"So that's the way of it," he said, and the easy tone was gone; what was left was flat and river-cold. "Guild lad, hand on steel, telling three rivermen what's ours." He turned his head a fraction. "You hear that, Dell?"

The axe-man grunted. He had stopped swinging the head at his knee. Both hands held it now, loosely, and he came up along the bank-side, boots quiet on the wet flagstones, closing the gap between the big man and the water's edge. Not running. Walking, the way a man walks when he has done this before and it worked.

The thin one had not moved. His eyes went from the knife in Alaric's hand to the pouch at his belt and back, and his mouth worked once, and he said, low, to no one in particular: "It's the widow's, Tam. He said the widow's. You told me this was salvage."

"It's whatever the river gives and we can hold," the big man said without looking back. "Same as it's always been."

He came on a step himself, the filleting knife riding level now, not far, not threatening yet — just no longer hanging at his leg. The morning sun came off the water and made the blade flicker.

"Last offer, and then it stops being an offer," he said. "Drop the pouch on the stone. Pouch only, you keep your hide and your Guild slip, and we all walk home dry." A pause, and his boots took another half-step of wet flagstone, the two of them fanning out wider — one at the bank, one at the water — so the quay's narrow length had no good side to give. "Or don't. Your call, Guild man. Make it quick."

The chain clinked against the crane stub behind him. The frogs had gone quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.manlead_fisher","set":{"name":"Tam","known_name":null,"descriptors":["tam","fisherman","big man, filleting knife through his bel","man.lead_fisher"]}} · entity.updated {"id":"npc.fisher_axe","set":{"name":"Dell","known_name":null,"descriptors":["dell","fisherman","the one with the hand-axe, stopped drift","fisher_axe"]}} · scene.position {"id":"npc.fisher_axe","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t9.m18.d4_2.1","s":"npc.manlead_fisher","p":"agenda","o":"take Alaric's pouch by threat of drawn steel","since":{"turn":9,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t8.1","text":"Tam and Dell press Alaric with a final demand: drop his pouch on the stone and walk away, or it stops being an offer; the two fan out to leave him no good side","kind":"threat","stat… · memory.recorded {"memory":{"id":"m.t9.m18.d6_4.1","turn":9,"minute":650,"text":"Tam and Dell drew steel and closed in over a disputed ring at the Lockhouse quay; the thin fisherman wavered, muttering 'It's the widow's'","who":["pc","npc… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":650,"text":"Old Lockhouse landing: {pc}: \"\"The ring's not coin, it's the widow's piece, and it goes back to her. Come take it if you like.\" I put a hand on my knife and … · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null…
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","fisherman[npc.fisher_thin]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** "No. Come and take it."
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Refuse the toll and open combat, then attack Tam next turn

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Come and take it," Tam repeated, like a man weighing the words. "Well. You asked."

He didn't rush. That was the worst of it — no wild charge, just the two of them unfolding the way they'd practised the spacing. Tam came straight along the quay, knife riding level now, weight low on the wet stones. Dell came wide, off the bank side, the axe head rising from his knee in a short, economical arc until it hung at his shoulder. Between the two of them and the river behind his heels, the flagstones Alaric stood on had gotten very small.

The thin one cried out — "Tam, for God's sake, it's the widow's, they'll hang you for—" and got cut off by a hiss from the big man without his looking round.

"Keep out of it, Neff."

Two steps. One. Tam's boots found the dry line of the quay's crown and stopped there, and for one long moment the three of them held — knife level, axe raised, water moving dark and quiet past the pilings below — and Dell said, quiet, almost friendly:

"Off the edge or over the edge, lad. Your pick."

And then it stopped being a choice for anyone but the big man's temper. Tam's weight shifted onto his front foot.

The knife came up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.fisher_thin","set":{"name":"Neff","known_name":null,"descriptors":["neff","fisherman","the thin one, staying where he was, unea","fisher_thin"]}} · fact.asserted {"fact":{"id":"f.npc_manlead_fisher.armed.33c167ef.t10","s":"npc.manlead_fisher","p":"armed","o":"knife held level","since":{"turn":10,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · fact.asserted {"fact":{"id":"f.npc_fisher_axe.armed.55582d9b.t10","s":"npc.fisher_axe","p":"armed","o":"hand-axe raised at his shoulder","since":{"turn":10,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":false… · scene.position {"id":"npc.manlead_fisher","band":"SHORT","cover":"none"} · scene.position {"id":"npc.fisher_axe","band":"SHORT","cover":"none"} · REJECTED hostile:envelope  · REJECTED hostile:envelope  · REJECTED intent:envelope  · REJECTED intent:envelope  · REJECTED attitude:attitude_social  · REJECTED attitude:attitude_social  · fact.asserted {"fact":{"id":"f.t10.m20.d11_3.1","s":"npc.fisher_thin","p":"agenda","o":"protests the attack on Alaric, mentions the widow's claim","since":{"turn":10,"minute":650},"until":null,"visibility":"public","importance":0.5,"h… · thread.set {"thread":{"id":"thread.t8.1","text":"Tam and Dell press Alaric with a final demand: drop his pouch on the stone and walk away, or it stops being an offer; the two fan out to leave him no good side","kind":"threat","stat… · REJECTED memory.regard:regard_evidence  · m…
**Corrections:** ["Tam did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him.","Dell did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him."]
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** Last send was refused: Basic Attack needs a step closer first; retrying with combined move and attack.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I step in and drive my knife at Tam.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:rogue.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:npc.manlead_fisher","action:skill:rogue.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:npc.manlead_fisher","ok":true},{"step":"action:skill:rogue.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Tam is at SHORT; Basic Attack reaches ENGAGED at mos…
*intent:* Step closer and attack Tam

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"npc.manlead_fisher","quote":"I step in"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"npc.manlead_fisher","quote":"drive my knife at Tam"}]]
**Engine lines to narrator:** 

**Narrator:** Tam's knife was still climbing when Alaric stepped inside it.

He gave up the water at his back and closed the half-step between them, and his blade went in low, under the big man's forearm, and found meat above the hip. The feel of it came up his wrist — the brief resistance, then the give — and Tam made a sound like a man who has hammered his thumb and taken it.

Then the filleting knife came down.

Not a wild swing. Tam turned the wounded side away and put the point of it into Alaric's side with the whole weight of a big man's arm behind it, and the starter armor took the worst of the shape off it and none of the force. Fire opened along Alaric's ribs and he felt his own breath go wet and hot where it shouldn't.

They broke apart the way wounded men do — one staggering step each, knives up again, close enough that Tam's river-stink and blood-breath filled the space between. Above his hip, where Alaric's blade had gone in, the big man's shirt showed a dark spreading band, and he put a hand flat against it and looked at the wet fingers with something like surprise.

"Right," Tam said. His voice had gone quiet and flat, and it was worse than the shouting. "Right, then." He shifted his grip on the knife, lowered it, and came on again.

Behind him, off the bank side, Dell's axe was still hanging at his shoulder, and the big man's eyes flicked to it once — a short, hard glance, the kind two men give each other over the body of a plan — and the axe began to move.

Neff's voice, thin and high from the crane-stub end of the quay: "Tam. Tam, the widow's piece, Tam, there's a Guild plate on the lad—"

The chain clinked. The river ran.

Alaric's knife dripped onto the stone between his boots.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":2,"order":["pc","npc.manlead_fisher"],"turn_index":0,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"… · resource.changed {"id":"pc","resource":"hp","value":63} · resource.changed {"id":"pc","resource":"sta","value":95} · claim.created {"claim":{"id":"c.t11.m22.d6_5.1","s":"npc.manlead_fisher","p":"alaric_wears_a_guild_plate","o":"Guild plate","truth":"unknown","source":{"kind":"narration","msg":22}}}
**World events:** REJECTED position:world_rule  · scene.position {"id":"npc.fisher_axe","band":"ENGAGED","cover":"none"} · REJECTED hostile:envelope  · knowledge.gained {"who":"npc.manlead_fisher","about":"c.t11.m22.d6_5.1","stance":"believes","source":"told:npc.fisher_thin","turn":11,"minute":650} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2771,"repaired":false,"deltas":6,"rejected":2}
**Corrections:** ["Dell did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him."]
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 63 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via hud):** Piercing Thrust → Tam · 9 STA
*HUD:* {"steps":[{"step":"select-target:npc.manlead_fisher","ok":true},{"step":"select-skill:rogue.piercing_thrust","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Attack Tam with Piercing Thrust

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The thrust went home before the axe finished its arc. Alaric's knife took Tam high in the belly, a straight punch of a thrust, and this time there was no give at all — just depth, and the big man folding around it, his own blade grazing out along Alaric's ribs instead of biting, the starter armor and a half-turn of his body spending most of the stroke.

Tam staggered back a step, and the axe behind him never came down.

Because it didn't need to. Dell stood there with the thing hanging at his shoulder, watching his man reel, and the fight went out of the arithmetic all at once — one fisherman bleeding through his fingers on the quay stones, the other a boy in travel-worn leather with a wet knife.

"Tam." Neff came off the crane stub at last, hands out, not touching anybody. "Tam, sit down. Sit down before you fall down, you great fool."

The big man didn't answer him. He'd put his free hand flat against his stomach and sat — not by choice, more that the stones came up to meet him — and above his hip the first wound and this one had turned his shirt black from belt to chest. His knife lay where his grip had let it go, ringing once on the flagstone.

Dell lowered the axe by degrees. He looked at it, and at Tam, and his jaw worked, and what he said was: "River took worse men for less." Quiet, to nobody who'd asked.

Neff crouched by his man, tearing a strip off the man's own sacking apron, and looked up at Alaric across the three paces of wet stone between them. His throat moved.

"The widow's silver," he said. "It's hers. Take it and go, lad. Just — go."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":45} · resource.changed {"id":"pc","resource":"sta","value":86} · object.created {"object":{"id":"obj.t24.tams_knife","name":"Tam's knife","kind":"item","stack":false,"qty":1,"unit":null,"use":"equipment","profile":{"kind":"gear","base":"martial_weapon","title":null,"rank":"F","quality":"common","bal…
**World events:** REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m24.d6_4.1","turn":12,"minute":650,"text":"{pc}'s thrust left Tam bleeding gravely on the quay stones; the fisherman fight ended with Dell's axe lowered and Neff begging him to take the widow's sil… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5215,"repaired":false,"deltas":6,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 63 xp 0 lvl 1 → gold 30 hp 45 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** Combat still running despite Tam sitting wounded; trying Flucht to disengage.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** I back off the quay toward the road, keeping my knife up and my eyes on Dell.
*HUD:* {"steps":[{"step":"action:flee","ok":true}],"looks":[{"hud":["action:move:away"],"steps":[{"step":"action:move:away","ok":true}]}],"problem":null}
*intent:* Leave the fight now that Tam is down and Neff has told me to take the ring and go

**Plan:** [[{"seq":1,"type":"flee","quote":"I back off the quay toward the road, keeping my knife up and my eyes on Dell."}]]
**Engine lines to narrator:** 

**Narrator:** He gave ground the way he meant to — sidling, blade up, boots finding the crowned line of the quay where the stones were driest — and the retreat lasted exactly as far as Tam's reach.

Because the big man came with him.

Blood-loss should have slowed him; it didn't. Tam lumbered after him on the wounded side, knife low, and Alaric's heel found the quay's edge-stone wrong, half a stumble, and that was all Tam needed. The filleting knife flicked up under his guard and opened him from hip to ribs — a long, raking line, quick and deep, the leather parting like wet paper. Pain went through Alaric white and total, and his own cry came out of him before he could stop it, ragged and short.

He caught his footing on the next stone. That was the whole of it — the stumble, the cut, the catching. He was still on the quay, still inside it, the road and the bend of the bank no farther than when he'd started.

Neff was shouting something — the widow's name, maybe, or just no, no — and Tam stood swaying over his own spread of blood on the stones, chest heaving, the knife red to the guard.

"Where you walking, lad," he got out, between breaths. "Finish your— your looking."

Behind him, Dell had come round the bank side again, the axe riding low and patient at his knee, closing the third side of a triangle that had no water in it after all — because there was the water, at Alaric's back, dark and moving past the pilings.

Cold off the river touched the wet on his side. The ring's chain clinked somewhere in his pouch with his heartbeat.

Tam shifted his weight onto his front foot.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":26}
**World events:** REJECTED position:world_rule  · scene.position {"id":"npc.fisher_axe","band":"SHORT","cover":"none"} · REJECTED hostile:envelope  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2646,"repaired":false,"deltas":5,"rejected":2}
**Corrections:** ["Dell did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him."]
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 45 xp 0 lvl 1 → gold 30 hp 26 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** Last flee rolled 80 vs 60; if escape fails again I may have to finish Tam instead.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** I try again to break away, sprinting for the bend of the bank away from Dell.
*HUD:* {"steps":[{"step":"action:flee","ok":true}],"looks":null,"problem":null}
*intent:* Escape the fight at low HP

**Plan:** [[{"seq":1,"type":"flee","quote":"I try again to break away, sprinting for the bend of the bank away from Dell."}]]
**Engine lines to narrator:** 

**Narrator:** He turned and ran, and the quay ran with him for two full strides — boots on wet stone, the bend of the bank coming up ahead, Dell swinging wide to cut it off. Then Tam's hand closed on the leather at his shoulder.

Not a grab that missed. A grab that caught. It spun Alaric half round with the pull of it, and in the same motion the big man's knife came across in a short, ugly backhand that he had no guard left to meet.

It took him across the forearm as his own blade came up, and the shock of it went to the bone — a flat, cracking blow of steel on steel on flesh that knocked the dagger's point wide and left his arm ringing numb to the elbow. The cut on his side tore open all over again beneath the ruined leather. His legs went watery under him. He stayed up by nothing but the grip on his shoulder refusing to let him fall cleanly.

Tam held him there a moment, chest to chest, close enough to smell the blood on both of them, and the big man's breath was a wet, dragging thing now. He was gray around the mouth. But his grip didn't waver.

"Thief," he said, and it cost him most of a breath to say it.

Down the quay, Neff had both fists pressed to his mouth. Dell had stopped his flanking run — stopped it dead — and stood with the axe hanging, looking from Tam's gray face to the boy he held up, and something was working in the big fisherman's face that might have been the first doubt of the whole morning.

The water slid dark past the pilings. Tam's fingers stayed shut on the shoulder leather.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":6}
**World events:** REJECTED position:world_rule  · scene.position {"id":"npc.fisher_axe","band":"SHORT","cover":"none"} · scene.position {"id":"npc.fisher_thin","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t14.m28.d4_4.1","s":"npc.manlead_fisher","p":"holds","o":"Alaric by the shoulder leather, refusing to let go","since":{"turn":14,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t14.m28.d5_5.1","s":"npc.manlead_fisher","p":"wounded_badly","o":"gray around the mouth, wet dragging breath","since":{"turn":14,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t14.m28.d6_6.1","s":"npc.fisher_axe","p":"stopped_flanking","o":"stood with axe hanging, wavering in the accusation","since":{"turn":14,"minute":650},"until":null,"visibility":"public","importance":0.5,"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t14.m28.d7_7.1","turn":14,"minute":650,"text":"calls {pc} a thief to his face","who":["npc.manlead_fisher"],"witnesses":["pc","npc.manlead_fisher"],"seen":["pc","npc.manlead_fisher"],"location":"realm.… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t14.m28.d8_8.1","turn":14,"minute":650,"text":"first doubt of the whole morning looking at Tam and the boy","who":["npc.fisher_axe"],"witnesses":["pc","npc.fisher_axe"],"seen":["pc","npc.fisher_axe"],"… · extract.applied {"version":"extract-6.0-exp-arc…
**Turn end:** {"at":"loc.ashbridge.umland.old_lockhouse_landing","atName":"Old Lockhouse landing","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 26 xp 0 lvl 1 → gold 30 hp 6 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** Escape failed twice more; only 6 HP left, so capitulating is the only sane play.

## Turn 15 (chat 29/30, reply: system)
**Player (via mixed):** I drop my knife. "Enough — you win. I surrender."
*HUD:* {"steps":[{"step":"action:surrender","ok":true}],"looks":[{"hud":["select-skill:rogue.piercing_thrust"],"steps":[{"step":"select-skill:rogue.piercing_thrust","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"}],"problem":null}
*intent:* Surrender at 6 HP rather than die

**Plan:** [[{"seq":1,"type":"surrender","target":"npc.manlead_fisher","terms":[],"quote":"Enough — you win. I surrender."}]]
**Engine lines to narrator:** 

**System reply:** ```
Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 6 xp 0 lvl 1 → gold 30 hp 6 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** System says the plan changed the selection's target, ability or item — the surrender is confirmed as my current declared action.

## Turn 16 (chat 31/32, reply: system)
**Player (via mixed):** I drop my knife and raise both empty hands. "Enough — you win. I surrender."
*HUD:* {"steps":[{"step":"action:surrender","ok":true}],"looks":null,"problem":null}
*intent:* Surrender via the combat panel at 6 HP

**Plan:** [[{"seq":1,"type":"surrender","target":null,"terms":[{"object":"worn.weapon","qty":1,"mode":"drop","quote":"I drop my knife"}],"quote":"I drop my knife and raise both empty hands. \"Enough — you win. I surrender.\""}]]
**Engine lines to narrator:** 

**System reply:** ```
Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 6 xp 0 lvl 1 → gold 30 hp 6 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via mixed):** I hold out my empty hands, too weak to fight on.
*HUD:* {"steps":[{"step":"action-send","ok":true}],"looks":[{"hud":["action:surrender"],"steps":[{"step":"action:surrender","ok":true}]}],"problem":null}
*intent:* Surrender via the combat panel

**Plan:** [[{"seq":1,"type":"surrender","target":null,"terms":[],"quote":"I hold out my empty hands, too weak to fight on."}]]
**Engine lines to narrator:** 

**Narrator:** His hands came up, empty, palms out — and stayed there, because there was nothing left in his legs to bargain with. The knife hung loose from his fingers. Blood ran warm down inside the leather at his side and dripped off his hem, quick, one drop after another onto the stones between his boots.

"Take it," he got out. That was all the strength had left to say it with.

Tam kept his grip a moment longer, looking at those open hands. Then down at his own black shirt, and at the boy's face going gray an inch from his.

"Neff." The thin man came three steps nearer, hands still up. Tam nodded at the pouch at Alaric's belt — not at the ring alone, at all of it. "Off him. All of it."

"Tam, the lad's done, he's—"

"Off him." A wet breath. "He stuck me twice. He can crawl home poorer for it."

Neff's fingers, when they worked at Alaric's belt, were gentle as a man unhooking a trout. The pouch came free — the ring's little weight and the purse with it, thirty gold earned on the road and not one coin of it now — and Neff held it a beat, not giving it to Tam, not keeping it, just holding.

And Tam let go of the shoulder leather.

It nearly put Alaric on the stones anyway; he caught himself on a knee, then up, swaying, arm cradled against the forearm that had taken the flat of the parry. Tam stood off a pace, his own knife lowering by inches, gray to the lips but upright.

"Walk," the big man said. "West road, and don't look back at this landing."

Dell hadn't moved. The axe stayed at his knee and his eyes stayed on Tam — on how the big man swayed too, and on Neff holding the pouch like it might bite — and he said nothing at all.

The bend of the bank waited ten strides off, and nobody stood in it.

**Extraction:** {"status":"failed","incomplete":true,"emergency":true,"repaired":false,"dropped":0,"error":"Identify the addressed speaker and their exact decision.","calls":["extract","extract_emergency"]}
**P events:** —
**World events:** extract.failed {"error":"Identify the addressed speaker and their exact decision.","ms":6606}
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 6 xp 0 lvl 1 → gold 30 hp 6 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** Tam's group took my pouch — the 30 gold and the ring are gone; my surrender_offer is still pending confirmation, and the status bar still says Kampf läuft.

## Turn 18 (chat 35/36, reply: system)
**Player (via text):** I keep my hands raised and back away toward the bend, then take the west road as ordered.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* End the fight by surrendering and leaving as told

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the west road past the bend of the bank"},"quote":"I keep my hands raised and back away toward the bend, then take the west road as ordered."}]]
**Engine lines to narrator:** 

**System reply:** ```
Antwort steht aus. Den Erzählzug wiederholen oder die Verhandlung abbrechen.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 6 xp 0 lvl 1 → gold 30 hp 6 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** System says the takeover was incomplete and the surrender answer is still pending; retry is offered.

## Turn 19 (chat 37/38, reply: system)
**Player (via mixed):** I surrender, dropping my knife and backing away without the pouch.
*HUD:* {"steps":[{"step":"action-retry","ok":true}],"looks":null,"problem":null}
*intent:* Confirm the surrender after the failed takeover

**Plan:** [[{"seq":1,"type":"surrender","target":"npc.manlead_fisher","terms":[{"object":"worn.weapon","qty":1,"mode":"drop","quote":"dropping my knife"}],"quote":"I surrender, dropping my knife and backing away without the pouch."}]]
**Engine lines to narrator:** 

**System reply:** ```
Antwort steht aus. Den Erzählzug wiederholen oder die Verhandlung abbrechen.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 6 xp 0 lvl 1 → gold 30 hp 6 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** Narrator says Tam's group took the pouch with the 30 gold and the ring; status bar still shows 30 gold until the takeover is confirmed.

## Turn 20 (chat 39/40, reply: system)
**Player (via mixed):** I keep my hands raised and back away toward the bend, leaving the pouch, then take the west road as ordered.
*HUD:* {"steps":[{"step":"action-retry","ok":true}],"looks":null,"problem":null}
*intent:* Get the pending surrender/withdrawal confirmed and leave the fight alive

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the bend of the bank, then the west road"},"quote":"I keep my hands raised and back away toward the bend, leaving the pouch, then take the west road as ordered."}]]
**Engine lines to narrator:** 

**System reply:** ```
Antwort steht aus. Den Erzählzug wiederholen oder die Verhandlung abbrechen.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside) → loc.ashbridge.umland.old_lockhouse_landing (Old Lockhouse landing < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 6 xp 0 lvl 1 → gold 30 hp 6 xp 0 lvl 1; present ["Tam[npc.manlead_fisher]","Dell[npc.fisher_axe]","Neff[npc.fisher_thin]"]
**Player's next observation:** —

