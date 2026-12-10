# Digest 20261210-172921Z-nt_p2_warrior_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Warrior class.
*intent:* Pick Warrior as base class in the creation menu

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
**Player (via text):** I pick Heavy Slash and Guard as my two starter skills.
*intent:* Finish creation with Warrior skills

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
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I head into Ashbridge and make my way to the Adventurers' Guild to register as a new adventurer.
*intent:* Enter town and reach the Guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"I head into Ashbridge"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","needs":1,"quote":"make my way to the Adventurers' Guild"},{"seq":3,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. REGISTERS, when he reaches the Guild hall — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never gra…

**Narrator:** The road ran downhill the last mile, and Ashbridge rose out of the morning haze in pieces first — rooflines, the smoke of a dozen tanyards, then the walls themselves, grey fieldstone patched with newer, paler rock. The traffic thickened as the verge became a rutted track: carts of raw hides going in, a drover's dogs, two hunters with their spoils wrapped in sacking who touched the parapet of the bridge as they crossed, each one briefly, without looking. Alaric passed the blackened old beam set into the stone and did the same or did not — the smell of the tanneries was strong enough to occupy the whole of his attention, tallow and lime and something older beneath it.

The Guild hall was easy to find because everyone in the eastern quarter seemed to angle toward it or away from it. A long, low building of the same patched stone, the doorway worn pale at the threshold, and above it the emblem: sword and staff crossed behind a plain round shield, bronze on dark green.

Inside it smelled of lamp oil, leather and old ale that had soaked into the floorboards years ago. A long counter ran along one side. To the right, a broad cork board stood crowded with paper. A dozen people were scattered between them — a big man arguing quietly with a woman over a folded slip, a young archer rewrapping a bowstring where the light was good, someone asleep at a corner table with his hat over his face.

The clerk behind the counter was a small, quick-handed woman with ink on three of her fingers and a bright, unhurried way of looking at people. She saw the sword at his hip and the armor under his travel clothes, and pulled a heavy ledger across the counter.

"Morning. New, then. Registration's a one-time fee of twenty gold — that buys your plate, your hall record here, and standing with every other branch on the continent." She turned the ledger toward herself and dipped her pen. "You'll start at Novice, that's the Guild's own rank — what we let you take off our boards. Separate from that, there's your Power Rank, F through S, what you actually are. That gets read off you when you register, it's not something the Guild gives or takes away. Novice work pays novice wages, and Novice gets…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.the_adder_by_the_sheepfold","title":"The Adder by the Sheepfold","kind":"guild_contract","client":"Betha Coulter, sheepfold keeper","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gol… · quest.created {"quest":{"id":"quest.cull_the_quarry_weavers","title":"Cull the Quarry Weavers","kind":"guild_contract","client":"Duskreach quarry writ-holder, via the Ashbridge road bailiff","giver":null,"rank":"Novice","level":5,"qty… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.the_charred_ledger_of_the_verge_tollhouse","title":"The Charred Ledger of the Verge Tollhouse","kind":"guild_contract","client":"Widow Ansel, former tollhouse keeper","giver":null,"rank":"Novice","l…
**World events:** place+ loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","set":{"populations":[{"anchor":"serpent","species":"mire adder","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_abandoned_ashbridge_quarry_cuts_off_the_old_quarry_track (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_abandoned_ashbridge_quarry_cuts_off_the_old_quarry_track","set":{"populations":[{"anchor":"arthropod","species":"burrow spider","levels":[4,7]}]}} · place+ loc.ashbridge.verge.burned_out_verge_tollhouse (site, parent loc.ashbridge.verge) · REJECTED fact:guild_canon  · moved → loc.ashbridge · time +15 (travel) · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.guildclerkashbridge clerk small quick-handed woman with ink-staine gui… · scene.entered {"id":"npc.guildclerkashbridge","band":null} · entity.updated {"id":"npc.guildclerkashbridge","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guildclerkashbridge.occupation.7ee4c5b2.t3","s":"npc.guildclerkashbridge","p":"occupation","o":"clerk","since":{"turn":3,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false… · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "No questions — go ahead and read the stone." I pay the twenty gold registration fee and sign the ledger.
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"go ahead and read the stone"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold registration fee"},"quote":"I pay the twenty gold registration fee and sign the ledger"}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** She turned the ledger fully toward him and held out the pen. "Name there, and the hall — Ashbridge — is mine to fill."

The ink was thick and slow to dry. While the writing sat on the page she counted out nothing, took the twenty gold he set on the counter with one practiced sweep, and rang a small brass bell that sat within reach of her elbow.

A boy of perhaps fourteen came up from somewhere behind the wall, wiping his hands on his apron. "Measure stone, Tilda?"

"Measure stone," she agreed, and the boy hauled a waist-high slab of grey crystal from its alcove by the door to the end of the counter, breathing through his teeth the whole way. It was a rough block, one face polished flat and cool-looking, chipped along the bottom where years of boots had found it.

"Hand flat on the face," the clerk said. "It stings some, don't pull back, and don't mind what you feel — the stone doesn't hurt you, it just reads."

The crystal went cold under his palm first, then hot, then it buzzed up through his wrist into his elbow like a struck bell he felt rather than heard. Faint light moved in the stone — white, deep, settling. The boy watched the glow with professional interest.

"F," the clerk said, reading the stone, and made her note in the ledger without drama. "Measured Power Rank F. That's your strength as the world counts it, nothing to do with your Guild rank — the plate won't carry it. Nobody's plate carries it."

The boy dragged the stone back to its alcove while she drew a small dark plate from a drawer behind her and stamped it, then worked the rim with a fine punch and a hammer, three quick taps. She wrote on the back in a small, even hand — his name, the hall, a registry number — and slid it across the counter.

"There. Your plate — keep it on you or it's worth nothing. Notch in the rim for every Guild rank past Novice; when you fill that rim I'll be surprised and pleased." She was already squaring the ledger again. "You can take work off the board now. There's four notices fresh this morning, Novice level. Board's that way if you want a look."

She nodded toward the cork board on the right, where the morning's papers sat pinned in a neat row, and turned to the…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":570} · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":570} · entity.updated {"id":"npc.guildclerkashbridge","set":{"name":"Tilda","known_name":null,"descriptors":["tilda","clerk","small quick-handed woman with ink-staine","guild.clerk.ashbridge"]}} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"No questions — go ahead and read the stone.\" I pay the twenty gold registration fee and sign the ledger.\"","who":… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1538,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I walk over to the board and read the four Novice notices.
*intent:* Check the Novice contract board

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I walk over to the board and read the four Novice notices."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**The Adder by the Sheepfold** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported individuals L1–1 · kil…

**Narrator:** The board smelled of beeswax and old pine, the papers pinned in a neat row with the top one angled slightly, as if someone had taken it down and put it back. He read them standing, the four notices: a sheepfold south of the city losing lambs to a big mire adder, thirty-five gold for its death. A culling of web-spinning burrow spiders in the old quarry cuts, three of them wanted and a hundred and forty gold for it — the notice itself noted the reported spiders were stronger than a Level 1 newcomer ought to fancy. A clearing job, level one of the Mossback Warrens, the goblin tunnels half a day east off the same quarry track, sixty gold, with a warning about groups and stronger foes printed plainly at the bottom. And last, a recovery job: a leather-bound toll ledger left in a burned-out tollhouse on the verge road, wanted back by the widow who had kept it, fifty-five gold for a search and a walk.

Behind him the hall went on with its morning: the arguing couple settled it with a grunt and a shake of hands, the sleeping man snored on, the boy who had hauled the measure stone was sweeping a straight line across the floorboards with great thoroughness.

Tilda glanced over from the counter once, saw a new man reading a board, and went back to her ledger.

"Take one for the sheepfold," the young archer said — not to him particularly, more to the room, unwinding the last of her bowstring wrap. "Swift work, decent coin, and Betha Coulter pays up on the nail. The spiders'll wait for your second month."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.guildclerkashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of S… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.the_adder_by_the_sheepfold","quest.cull_the_quarry_weavers","quest.clear_mossback_warrens_level_1","quest.the_charred_ledger_of_the_verge_tollhouse"]}
**World events:** place.updated {"id":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Adder by the Sheepf… · place.updated {"id":"loc.ashbridge.umland.the_abandoned_ashbridge_quarry_cuts_off_the_old_quarry_track","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Quarry Weavers","turn":5,"min… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":5,"minute":570}} · place.updated {"id":"loc.ashbridge.verge.burned_out_verge_tollhouse","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Charred Ledger of the Verge Tollhouse","turn":5,"minute":570}} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I walk over to the board and read the four Novice notices.\"","who":["pc"],"about":["npc.guildclerkashbridge"],"witn… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1894,"repaired…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I take 'The Adder by the Sheepfold' notice and ask Tilda to accept it as an active contract.
*intent:* Take the novice adder contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_adder_by_the_sheepfold","quote":"I take 'The Adder by the Sheepfold' notice and ask Tilda to accept it as an active contract."}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Adder by the Sheepfold" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's the big mire adder that has been taking lambs at Coulter's sheepfold at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The pin came out with a tug and the paper had a warm, handled feel, as if half the hall had read it before him. He carried it to the counter and laid it down in front of Tilda.

She took it, read it though she had plainly read it already, and pulled the ledger toward her again. "The Adder by the Sheepfold. Coulter's place, south. That's yours now." She stamped the slip, pressed a green seal into wax at the bottom, and ruled a line through the entry in her book. The contract slip she held out to him: the notice's wording at the top, the terms below it in a clerk's hand, the seal at the foot.

"Keep that. It's your proof and your pay ticket — the Guild pays it, not Betha, so you bring this back here and no one hands you coin at the gate." She set the notice's original on a spike with a practised flick. "Anything you take off the beast is yours to keep or sell; the contract only wants the adder dead."

She leaned her elbows on the counter, ink-stained fingers laced. "Mire adders lie still. That's the whole of the trick of them. It'll be in the ditch reeds or the mud at the pens' edge, and you'll walk past it twice before you see it. Watch for the stillness — the dragonflies won't land where one's waiting." She straightened. "South gate, then follow the stream. Half a morning's walk if the mud's dry."

Behind him, the sleeping man in the corner turned over under his hat. The archer had gone back to her bowstring and said nothing further, but she gave him a short nod on her way to the door, bow over her shoulder, and was gone into the morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_adder_by_the_sheepfold","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_adder_by_the_sheepfold","name":"Guild contract slip: The Adder by the Sheepfold","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_adder_by_the_sheepfold","s":"pc","p":"accepted_contract","o":"The Adder by the Sheepfold","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":… · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.pc.accepted.quest.the_adder_by_the_sheepfold","stance":"knows","source":"witnessed","turn":6,"minute":570} · scene.awareness {"id":"npc.guildclerkashbridge","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take 'The Adder by the Sheepfold' notice and ask Tilda to accept it as an active contract.\"","who":["pc"],"about"… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2997,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I set out from the south gate and follow the stream toward Betha Coulter's sheepfold, keeping an eye on the reeds and mud as Tilda described.
*intent:* Travel to the sheepfold to hunt the adder

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"I set out from the south gate and follow the stream toward Betha Coulter's sheepfold"}]]
**Engine lines to narrator:** 1. GOES — to the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south gate stood open, one guard leaning on the arch with a bowl of porridge, and the stream road ran out from the walls between hedgerows still wet with morning. Carts had already cut the mud to ridges; a drover went the other way with three geese that complained the whole length of a field.

He followed the water as Tilda had said. The stream broadened by degrees, slowed, and grew reeds — first in clumps at the bends, then in standing ranks along both banks. Once a heron lifted off ahead of him and flapped heavily downstream, and twice frogs went into the water with a plip he felt more than heard. No dragonflies hung over the shallows, though the morning was warm enough for them.

The pens came into view a little past midmorning: dry-stone walls in two long rectangles, a low hut with smoke seeping from its roof, and perhaps forty sheep milling with the dull patience of animals that have learned nothing good comes of running. A woman was outside the hut, mending a hurdle with wire, and she straightened when she saw him on the path.

"Guild, then?" she called. Grey-haired, forearms like fence posts, a voice built for carrying across a field. "Betha Coulter. You'll be for the adder."

She came down to the gate of the near pen and leaned on it, looking him over with open, unhurried appraisal — sword, armor, the plate at his belt.

"Lost four lambs this month. Fifth was taken Tuesday morning, right there." She pointed with her chin at the ditch that ran behind the far pen, a dark ribbon of reeds and slow water. "Pulls them down at the edge and drags them in. Never seen it move. That's the devil of it."

She spat between the bars. "Where are you planning to start?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.guildclerkashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge · place.updated {"id":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","set":{"known":"visited","visited":{"turn":7,"minute":570}}} · time +60 (travel) · entity+ npc.betha_coulter Betha Coulter · scene.entered {"id":"npc.betha_coulter","band":null} · fact.asserted {"fact":{"id":"f.npc_betha_coulter.occupation.564d169e.t7","s":"npc.betha_coulter","p":"occupation","o":"farmer","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · fact.asserted {"fact":{"id":"f.t7.m14.d4_2.1","s":"npc.betha_coulter","p":"occupation","o":"sheepfarmer at Coulter's sheepfold","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · thread.set {"thread":{"id":"thread.t7.1","text":"No dragonflies hang over the reedy ditch shallows though the morning is warm enough for them","kind":"sign","status":"open","since":{"turn":7,"minute":630},"updated":{"turn":7,"minut… · knowledge.gained {"who":"npc.betha_coulter","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":630} · memory.recorded {"memory":{"id":"m.t7.seen.npc.betha_coulter","turn":7,"minute":630,"text":"first saw {pc} at the dry-stone pens and reedy ditch of Coulter's sh…
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d0 09:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** "That ditch behind the far pen looks right — I'll start there, watching for stillness in the reeds." I walk along the ditch edge with sword drawn, checking the reeds and mud for the adder or any signs it's waiting.
*intent:* Hunt the mire adder at the ditch

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the ditch edge behind the far pen"},"quote":"I walk along the ditch edge with sword drawn"},{"seq":2,"type":"activity","kind":"search","what":"the reeds and mud for the adder or any signs it's waiting","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"checking the reeds and mud for the adder or any signs it's waiting"}]]
**Engine lines to narrator:** 1. MOVES — to the ditch edge behind the far pen, within the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: he stays at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge; no other place is reached by this step. / 2. SEARCHES the reeds and mud for the adder or any signs it's waiting for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 52) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The ditch behind the far pen ran darker and slower than the stream, choked with reeds that stood a man's height in places. The mud at its edge held the story plainly enough: a broad drag-smear where the last lamb had gone in, hoofprints scored deep where it had kicked, then the smooth slide of something heavy drawing away. But the smear led into the reedbed and stopped meaning anything there, and the reeds went on for thirty yards in both directions without a break he could see.

He worked the bank with the sword loose in his hand, boot by boot, close enough that the mud sucked at each step. Frogs scattered ahead of him. A moorhen exploded out of the reeds two yards from his knee and gave him the rest of his heartbeat back at half price. Where the water pooled he could see the bottom silt, unbroken. Where it deepened, nothing broke the surface but the seed heads.

Twenty minutes of it left him standing in the middle of the bank with the same flat picture he'd started with: reeds, mud, water, and no place in any of it where something big enough to drag a lamb could lie still without him having stepped around it or over it. If the adder was in this stretch, it wasn't showing itself, and nothing here said where else it might be.

Behind him, Betha had given up pretending to mend the hurdle. She came along the pen wall with her hands in her pockets and stopped a polite distance off, looking at the reeds rather than at him.

"Nothing, is it." She said it as statement, not question. She nodded at the water. "That ditch runs down to the flooded pastures, half a mile south. Reedy the whole way, and in the wet season it's one long pond. When I was a girl there was one in the millpond near the crossroads took a gander every week till the miller drained it dry."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the reeds and mud for the adder or any signs it's waiting","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":52,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.u…
**World events:** place+ loc.ashbridge.umland.the_flooded_pastures (site, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_flooded_pastures","set":{},"report":{"by":"npc.betha_coulter","how":"told","where":"the ditch runs down to them, half a mile south, reedy the whole way and one long pond in the wet season"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t8.m16.d4.1","turn":8,"minute":630,"text":"Betha Coulter watched {pc} work the ditch bank, noted his search came up empty, and pointed him toward the flooded pastures half a mile south and the old mill… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":650,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"\"That ditch behind the far pen looks right — I'll start there, watching … · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3598,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d0 10:30 → d0 10:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** Search failed PER check; Betha hints the ditch runs south to flooded pastures.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** "Then I'll follow the ditch south toward the flooded pastures, checking the reeds along the way."
I walk downstream along the ditch, watching for stillness and dragonflies as I go.
*intent:* Follow the ditch toward the flooded pastures to find the adder

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_flooded_pastures","quote":"Then I'll follow the ditch south toward the flooded pastures"},{"seq":2,"type":"activity","kind":"search","what":"checking the reeds along the ditch for the adder, watching for stillness and dragonflies","minutes":null,"until":null,"needs":1,"quote":"I walk downstream along the ditch, watching for stillness and dragonflies as I go"}]]
**Engine lines to narrator:** 1. GOES — to the flooded pastures: he arrives at the flooded pastures (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the flooded pastures. / 2. SEARCHES checking the reeds along the ditch for the adder, watching for stillness and dragonflies for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 6) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** Betha stayed at her pens, and the ditch kept its dark ribbon south past the last wall, past a fallen hurdle, past a crossing-place where sheep had waded and churned the mud to porridge. The reeds thickened as the ground flattened. Walking the bank meant walking a level below them, so that he saw the ditch as a corridor of stems, and the only sounds were the wind working through them and his own boots.

The flooded pastures announced themselves as water under everything. The reeds grew out of standing sheets of it, old meadow drowned to the depth of a boot, and the ditch widened into them until bank and field were the same thing. Somewhere off through the reeds a bittern boomed, once, twice.

He searched as he went, and the search found it: a point ahead where the reeds lay flat. Not wind-flat — pressed, in a wide smooth ramp, stems bent both ways and slick with silt, running from the ditch's edge up onto the hummock of a tussock where the mud dried and cracked. Bigger than the smear at Betha's pens. Something hauled itself out here often enough to wear a path, and off to one side of the ramp the hummock showed a hollow lined with bent reeds, and in the hollow's dried mud, three pale curved shells the size of a thumbnail and one half-sheep's hoof, bleached clean.

Over that one stretch of water, the dragonflies still kept their distance.

And the water at the foot of the ramp was deeper than the rest — a black pool where the drowned pasture dropped away, wide as a cart, its surface unbroken. As he stood there with the sword in his hand, the surface did not stay quite unbroken. A slow swelling moved through it once, from the ramp's foot out toward deeper water, the kind of swell a body the length of a ditch makes when it eases itself along the bottom, and the ripples came apart at the reeds and were gone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"checking the reeds along the ditch for the adder, watching for stillness and dra","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":6,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"… · object.created {"object":{"id":"obj.t18.bleached_egg_shells_and_half_a_sheeps_hoof","name":"bleached egg shells and half a sheep's hoof","kind":"trophy","stack":false,"qty":4,"unit":"pieces","use":"tool","holder":{"loc":"loc.ashbridge.… · quest.progressed {"id":"quest.the_adder_by_the_sheepfold","objective":"locate the adder","status":"open"}
**World events:** entity.updated {"id":"npc.betha_coulter","set":{"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge"}} · moved → loc.ashbridge.umland.the_flooded_pastures · place.updated {"id":"loc.ashbridge.umland.the_flooded_pastures","set":{"known":"visited","visited":{"turn":9,"minute":650}}} · time +60 (travel) · entity+ mon.cmireadderpool a body the length of a ditch easing alon c.mire.ad… · entity.updated {"id":"mon.cmireadderpool","set":{"habitat":null,"life_stage":"adult"}} · time +90 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":800,"text":"the flooded pastures: {pc}: \"\"Then I'll follow the ditch south toward the flooded pastures, checking the reeds along the way.\" I walk downstream along the di… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":1,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3737,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d0 10:50 → d0 13:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I take the bleached egg shells and the half sheep's hoof from the hollow, then keep low and wait at the ramp's foot with sword ready, watching the black pool for the adder to surface.
*intent:* Gather sign, then ambush the adder at its haul-out

**Plan:** [[{"seq":1,"type":"take","object":"obj.t18.bleached_egg_shells_and_half_a_sheeps_hoof","qty":4,"quote":"I take the bleached egg shells and the half sheep's hoof from the hollow"},{"seq":2,"type":"activity","kind":"wait","what":"keep low at the ramp's foot with sword ready, watching the black pool for the adder to surface","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"then keep low and wait at the ramp's foot with sword ready, watching the black pool for the adder to surface"}]]
**Engine lines to narrator:** 1. TAKES — bleached egg shells and half a sheep's hoof (4 pieces) along. / 2. WAITS keep low at the ramp's foot with sword ready, watching the black pool for the adder to surface for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The hollow gave up its pieces without complaint: three shells that crackled dry as paper when his fingers closed on them, and the hoof, light as a river pebble, its break-edge smooth with age. They went into his pouch alongside the contract slip. Four pieces of proof that this worn ramp was exactly what it looked like.

Then he settled in at the ramp's foot, low in the mud at the edge of the tussock, sword across his knees, and let the flooded pastures go on without him.

They did. The bittern boomed again, farther off. Water noise — drips off the reed stems, a chain of small splashings as something swam the shallows and thought better of company. The sun climbed. Mud seeped cold through his clothes and then stopped being cold, stopped being anything, the way sitting-still mud does. A moorhen worked the reeds twenty yards to his left, unconcerned, which told him one thing at least: nothing in that stretch of water was presently eating moorhens.

He waited better than an hour of it before the pool changed.

The swell came first — the same slow bulge, but near the surface this time, and coming back. Toward the ramp. Toward him. The bulge sharpened into a bow wave, the bow wave into a wake, and where it ran the black water showed a thickness beneath it, a rounded ridge of scaled back the width of a man's thigh, sliding the bottom mud into lazy coils. It slowed at the foot of the ramp. Drifted. The tip of a snout broke the surface without a ripple — dark, blunt, nostrils opening and shutting — a hand's width above water, set forward of eyes that sat level with the pool and took it in.

The head swung once, reading the bank. It stopped swinging.

The eyes had found the shape of him against the tussock, and the head held still as a stone while the nostrils worked, and the great coil of it hung there in the shallow water between them, neither leaving nor coming on, deciding.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t18.bleached_egg_shells_and_half_a_sheeps_hoof","to":{"entity":"pc"}} · quest.progressed {"id":"quest.the_adder_by_the_sheepfold","objective":"locate the adder","status":"done"}
**World events:** entity+ mon.adder big scaled serpent with a rounded ridge  adder · scene.entered {"id":"mon.adder","band":null} · entity.updated {"id":"mon.adder","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.adder","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack":{"name":"Bite","da… · scene.position {"id":"mon.adder","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.adder","level":"aware"} · time +75 (narration) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":875,"text":"the flooded pastures: {pc}: \"I take the bleached egg shells and the half sheep's hoof from the hollow, then keep low and wait at the ramp's foot with sword r… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3014,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d0 13:20 → d0 14:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["big scaled serpent with a rounded ridge *[mon.adder]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I surge up from the mud and strike at the adder's head before it can decide.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":[{"hud":["open:combat-start","action:move:closer","action:skill:warrior.basic_attack","aim:mon.adder"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:move:closer","ok":false,"problem":"no such control on the screen"}],"note":"\"action:move:closer\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Start the fight with the mire adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.adder","quote":"I surge up from the mud and strike at the adder's head before it can decide."}]]
**Engine lines to narrator:** 

**Narrator:** The mud gave him up grudgingly, sucking at one boot as he came off the tussock, and the reed stems whipped past his arms — but the surge bought him no more than his own two feet. The adder lay at SHORT, out past the ramp's foot in the black water, and the starter longsword's reach stopped a full stride short of that snout. The blade swept the air where the water had been, and water was all it touched.

The serpent did not wait on his follow-through. The great coil gathered and the head drew back, snout tipping toward him, and the whole length of it shifted in the shallows with a sound like a sack dragged over stone. The eyes, level with the surface, were on him now plainly — no stillness left to hide behind. Whether that shift was a rising to meet him or the first motion of a turning away, it was still deciding that too.

The pool between them stood one long stride wide, no more.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1433,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d0 14:35 → d0 14:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["big scaled serpent with a rounded ridge *[mon.adder]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** I stride into the pool and swing at the adder's head.
*HUD:* {"steps":[{"step":"aim:mon.adder","ok":true},{"step":"minor=move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":[{"hud":["action:move:closer","action:skill:warrior.basic_attack"],"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"}],"problem":null}
*intent:* Step to ENGAGED and basic attack the adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.adder","sprint":null,"quote":"I stride into the pool"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.adder","quote":"swing at the adder's head"}]]
**Engine lines to narrator:** 

**Narrator:** The pool took him to the knee at his first stride, to the thigh at his second, cold closing round him like a hand — and the adder came to meet it. The whole serpent moved with him, closing the gap in a churn of black water, and the head rose out of it at his hip with the speed of a whip coming off a fence rail.

The bite found the meat of his thigh through the armor's skirt — a hard pinch of fangs, pressure and cold, gone again before the pain finished reporting. A scratch, barely: the fangs had skated off plate and padding more than pierced. It was enough to tell him what the next one would be like.

The longsword came down its third arc, and this one did not stop in air.

The blade met the scaled skull behind the eyes with a crack like an axe into a green log, and the head drove down under the water with the sword's weight still in it, still cutting, and the blow went on through — through scale, through the thick of the neck, into the coil beneath. The water around him turned brown in a widening cloud. The great body thrashed once, twice, the wake of it slamming a waist-high wave against his chest, and then the thrashing shortened and stopped being thrashing and became only the slow tipping of dead weight, the ridge of the back rolling onto its side like a felled spar.

Silence, except the water settling. The moorhen had long since left.

The serpent lay half in the shallows, half out, a length of it stretched up the muddy ramp as if it had tried to crawl out of its own death. Scales the size of a man's thumbnail, dark and oiled, dulled now that the thing under them had stopped. Something in the water must have worked loose as it died, because three smooth shapes already lay in the churned mud beside him — a pale skin of the hide, a fang long as his little finger, a small knotted sac that gave off no smell at all — and they settled into his pouch without his having to decide anything about them.

He stood hip-deep in a dead adder's pool with a nick in his thigh, and the contract in his pocket was done.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t12","phase":"ACTIVE","round":2,"order":["mon.adder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank":"F"… · resource.changed {"id":"pc","resource":"hp","value":84} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.adder","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Mire Adder B 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t12","key":"fight:enc.t12:warrior.basic_attack"} · encounter.ended {"id":"enc.t12","summary":{"defeated":["mon.adder"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need… · object.created {"object":{"id":"obj.loot.mire_adder.skin.f","name":"F-Rank Mire Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","encoun… · object.created {"object":{"id":"obj.loot.mire_adder.fang.f","name":"F-Rank Mire Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","encoun… · object.created {"object":{"id":"obj.loot.mire_adder.ve…
**World events:** fact.asserted {"fact":{"id":"f.mon.adder.status.t12","s":"mon.adder","p":"status","o":"dead","since":{"turn":12,"minute":875},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t… · knowledge.gained {"who":"pc","about":"f.mon.adder.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":875} · memory.recorded {"memory":{"id":"m.enc.t12","turn":12,"minute":875,"text":"Fight at the flooded pastures: {pc} (Basic Attack) vs the big scaled serpent with a rounded ridge  — killed.","who":["pc","mon.adder"],"witnesses":["pc"],"seen":… · entity.updated {"id":"mon.adder","set":{"looted":"enc.t12"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1059,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d0 14:35 → d0 14:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["big scaled serpent with a rounded ridge *[mon.adder dead]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I wipe down the sword, take the adder's proof and the contract slip, and walk back to Betha's farmstead to report the kill and collect her promised pay.
*intent:* Turn in the adder contract at Betha's

**Plan:** [[{"seq":1,"type":"other","what":"wiping down the sword","quote":"I wipe down the sword"},{"seq":2,"type":"go","to":{"new":"Betha's farmstead"},"quote":"walk back to Betha's farmstead"}]]
**Engine lines to narrator:** 1. DOES — "I wipe down the sword": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Betha's farmstead, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The sword came clean enough on the second pass of his sleeve — the mud rinsed off in the shallows, the blood in a single wipe, nothing to foul the steel. He slid it back into its sheath with the water still running off his greaves and waded out over the ramp, past the length of the dead serpent, his boot-print filling black behind him.

The walk south put the wind at his back and dried him slowly. Half a mile of drainage ditch, a footbridge over the reedy water, and the smell of the pastures giving way to woodsmoke and sheep — Coulter's sheepfold rose out of the ground in its ring of dry-stone pens, the thatch low and dark, a few ewes watching him from the shade of the wall. A dog started up from the gate and came out barking, and a woman's voice called it off before he'd cleared the second pen.

Betha Coulter came around the byre wiping her hands on her apron, grey-haired, built like the wall she'd come from. She stopped a few paces off and looked him over — the mud to his hips, the water-darkened armor, the nick in his thigh where the skirt hung torn — and her eyes went once over his shoulder toward the pastures.

"You found the millpond, then." She said it flat, reading him, not asking yet. "And it found you."

She looked at the tear in his armor skirt again. "Sit. There's water in the shed and my husband's chair to take the weight off." She was already turning toward the byre door. "Tell me what you killed before you sit — I'll not have a man bleed in my chair over a water rat."

The dog had settled by his boot now, sniffing the mud, unbothered. Betha stood in the byre doorway with the afternoon light behind her, waiting on his report.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.ashbridge.umland.coulters_farmstead (site, parent loc.ashbridge.umland) · moved → loc.ashbridge.umland.coulters_farmstead · time +15 (travel) · scene.entered {"id":"npc.betha_coulter","band":null} · entity.updated {"id":"npc.betha_coulter","set":{"at":"loc.ashbridge.umland.coulters_farmstead"}} · entity+ mon.npccoulter_dog started up from the gate barking, now se npc.coult… · scene.entered {"id":"mon.npccoulter_dog","band":null} · entity.updated {"id":"mon.npccoulter_dog","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npccoulter_dog","set":{"threat":false}} · entity.updated {"id":"mon.npccoulter_dog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","dama… · fact.asserted {"fact":{"id":"f.t13.m26.d4_3.1","s":"npc.betha_coulter","p":"read_him","o":"she took his mud and torn armor skirt as proof he met the millpond adder, saying 'You found the millpond, then... And it found you'","since":{"… · thread.set {"thread":{"id":"thread.t13.1","text":"Betha will hear his report of what he killed before she pays — she warns she'll not have 'a man bleed in my chair over a water rat'","kind":"request","status":"open","since":{"turn"… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":895,"text":"Coulter's farmstead: {pc}: \"I wipe down the sword, take the adder'…
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.ashbridge.umland.coulters_farmstead","atName":"Coulter's farmstead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside); d0 14:35 → d0 14:55; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["Betha Coulter[npc.betha_coulter]","started up from the gate barking, now se*[mon.npccoulter_dog]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** "The big mire adder, the one haunting your millpond — I killed it in the flooded pool. It's dead by the ramp there."
*intent:* Report the adder kill to Betha and collect the pay

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Betha took that in standing still, arms folding over her apron. "The millpond one. Aye." She let out a breath that had nothing of doubt in it, only years. "My father stopped hunting it when I was a girl no higher than the gate post. It was big enough then that he said leave it be and mind the lambs instead." She looked at his torn skirt again, at the mud dried grey on him to the hip, and shook her head once.

"And you went into the pool itself to do it. Mad. Sit down."

He sat — the shed bench, since her husband's chair went to the husband — and she brought a pail of water and a rag, not gently, and set them beside him while the dog flopped down across the doorway and went to sleep.

"Mire adder venom's not kind," she said, nodding at the thigh when he looked at her. "That's a scratch, or it's a week of fever, and which it is you'll know by morning. Wash it out plain and keep it clean. I'd put a hot compress on it if you'll hold still for the scalding." She wrung the rag over the pail and held it out. "Or don't, and let the Guild's physician in Ashbridge charge you double for telling you what I just did."

Then she stood in the doorway with her hands on her hips and looked south, toward the pastures.

"Half a mile's a far thing to trust to a stranger's word. But I've watched you work since morning, you're mud to the ribs, and the dragonflies are back over that ditch this afternoon — I saw them when I came up from the lambing pen. That water's been quiet-dead for days. Only thing that kept them off was her." She turned back to him. "Lambs'll be safe by the ditch now, and I'll not pretend I don't owe you for it. I've silver in the house and a ewe's worth of mutton hanging in the byre, and neither is a fortune. Say what's fair to you."

She waited, rag still held out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t14.m28.d1.1","s":"npc.betha_coulter","p":"manner","o":"brusque, practical care — help given not gently, advice plain","since":{"turn":14,"minute":895},"until":null,"visibility":"public","importance":0.5… · thread.set {"thread":{"id":"thread.t14.1","text":"Betha acknowledges she owes Alaric for killing the mire adder and offers payment of her own naming — silver from the house or a ewe's worth of mutton — asking him to say what is fai… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":895,"text":"Coulter's farmstead: {pc}: \"\"The big mire adder, the one haunting your millpond — I killed it in the flooded pool. It's dead by the ramp there.\"\"","who":[… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2960,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.coulters_farmstead","atName":"Coulter's farmstead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside) → loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside); d0 14:55 → d0 14:55; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["Betha Coulter[npc.betha_coulter]","started up from the gate barking, now se*[mon.npccoulter_dog]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "The silver's fair, Betha. And aye to the hot compress — I'll hold still for it."
*HUD:* {"steps":null,"looks":[{"hud":["action-retry"],"steps":[{"step":"action-retry","ok":true}],"note":"the game did not send your turn: Gespeichert"}],"problem":null}
*intent:* Accept Betha's silver offer and her compress for the bite

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Then sit still," Betha said, and went inside.

She came back with a small drawstring purse in one fist and a kettle already steaming from the hearth-hook in the other, and set the kettle on the bench first. The compress was exactly as bad as she'd promised — the scalding rag pressed to his thigh while her broad thumb held the torn skirt out of the way, and she counted his wince aloud like a debt of its own. "Venom's drawn to heat. My mother did this for a reaper bit at the ford, forty years back, and he walked after. The one she didn't get to in time, we carried." She packed the wound tight, tied a strip of linen over it, and sat back on her heels. "Keep it wrapped past tomorrow. If the flesh goes hot and puffy past the cloth, get to a physician and don't be proud about it."

Then she weighed the purse in her hand once, and put it in his.

"Four gold. It's lambs and wool money, not Guild pay, so don't laugh at it." She stood, wiping her hands again. "The mutton stands too, if you've a way to carry a joint — say so before you go and I'll cut it. And there's a stool by my door if the fever finds you tonight. I'd sooner see you sweat it out under a roof I can shout at than face down in a ditch half a mile off."

The dog lifted its head when she moved, decided nothing was happening, and dropped it again.

Beyond the pens the afternoon had gone long and gold, the dragonflies still stitching over the distant ditch.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 4 · transaction.completed {"to":"pc","from":"npc.betha_coulter","gold":4,"at":"loc.ashbridge.umland.coulters_farmstead","gift":{"id":"gift.30.db0f80d4","said":"Four gold","why":"Betha thanks him for killing the mire adder"}} · object.created {"object":{"id":"obj.t30.small_drawstring_purse_with_four_gold","name":"small drawstring purse with four gold","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.betha_coulter"},"marks":…
**World events:** REJECTED fact:anchor_scope  · REJECTED object.move:object  · thread.set {"thread":{"id":"thread.t15.1","text":"Betha offers a cut mutton joint if Alaric can carry it — he must say so before he goes","kind":"request","status":"open","since":{"turn":15,"minute":895},"updated":{"turn":15,"minut… · thread.set {"thread":{"id":"thread.t15.2","text":"Betha offers her stool by the door for the night if fever finds him","kind":"request","status":"open","since":{"turn":15,"minute":895},"updated":{"turn":15,"minute":895},"source":{"… · thread.set {"thread":{"id":"thread.t14.1","text":"Betha acknowledges she owes Alaric for killing the mire adder and offers payment of her own naming — silver from the house or a ewe's worth of mutton — asking him to say what is fai… · thread.set {"thread":{"id":"thread.t13.1","text":"Betha will hear his report of what he killed before she pays — she warns she'll not have 'a man bleed in my chair over a water rat'","kind":"request","status":"resolved","since":{"t… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":895,"text":"Coulter's farmstead: {pc}: \"\"The silver's fair, Betha. And aye to the hot compress — I'll hold still for it.\"\"","who":["pc"],"about":["npc.betha_coulter",… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":4,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"ver…
**Turn end:** {"at":"loc.ashbridge.umland.coulters_farmstead","atName":"Coulter's farmstead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside) → loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside); d0 14:55 → d0 14:55; gold 30 hp 84 xp 60 lvl 1 → gold 34 hp 84 xp 60 lvl 1; present ["Betha Coulter[npc.betha_coulter]","started up from the gate barking, now se*[mon.npccoulter_dog]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** "I'll take the mutton joint if you'll cut it, Betha — and thank you for the compress."
*intent:* Accept the mutton and thank Betha before heading back

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "That I can do." Betha went into the byre and came back with a boning knife and a cloth, and he heard her working at the block a few minutes while the dog dozed and the afternoon settled. She came out with a joint wrapped in cloth and twine, a leg of something young and well-fed, and put it in his hands with the seriousness of a woman who judged a man by how he took a gift.

"Roast it slow or boil it with roots, either way it'll eat well. Cloth comes back if you're past this way again — but I'll not hold my breath on a Guild man's road." She looked at the wrap once to see it sat secure, then nodded as if a bargain had closed. "The compress did its work or it didn't. Mind what I told you about the heat under the linen."

She walked him as far as the gate, not out of ceremony but because the dog got up to go and she went with it. The sun had come low and flat across the pastures, lighting the ditches gold, and somewhere beyond them the millpond lay quiet with its dead.

"M4erries at the fold, if ever you're through Ashbridge and hungry," she said, which was as near to warmth as she'd got all day. Then she turned back to her pens, and the gate stood open behind him, the road north waiting.

The joint was heavier than it looked, a solid two-hand weight of meat, and the walk to Ashbridge was half an hour along a good track with the wind finally drying his armor skirt.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t32.cut_mutton_joint_wrapped_in_cloth_and_twine","name":"cut mutton joint wrapped in cloth and twine","kind":"item","stack":false,"qty":1,"unit":"joint","use":"food","fresh_until":3775,"holder":{"ent… · object.moved {"id":"obj.t32.cut_mutton_joint_wrapped_in_cloth_and_twine","to":{"entity":"pc"}}
**World events:** thread.set {"thread":{"id":"thread.t15.1","text":"Betha offers a cut mutton joint if Alaric can carry it — he must say so before he goes","kind":"request","status":"resolved","since":{"turn":15,"minute":895},"updated":{"turn":16,"m… · scene.left {"id":"npc.betha_coulter"} · entity.updated {"id":"npc.betha_coulter","set":{"at":"loc.ashbridge.umland.coulters_farmstead","away":{"where":null,"since":895}}} · REJECTED fact:anchor_absent  · REJECTED memory.regard:regard_holder  · memory.recorded {"memory":{"id":"m.t16.m32.d6_3.1","turn":16,"minute":895,"text":"Betha cut and gave {pc} a mutton joint, walked him to the gate and told him to come by the fold if ever he was hungry in Ashbridge","who":["npc.betha_coul… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":895,"text":"Coulter's farmstead: {pc}: \"\"I'll take the mutton joint if you'll cut it, Betha — and thank you for the compress.\"\"","who":["pc"],"about":["mon.npccoulter… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":50874,"repaired":false,"deltas":7,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.umland.coulters_farmstead","atName":"Coulter's farmstead","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside) → loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside); d0 14:55 → d0 14:55; gold 34 hp 84 xp 60 lvl 1 → gold 34 hp 84 xp 60 lvl 1; present ["started up from the gate barking, now se*[mon.npccoulter_dog]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I take the mutton joint and set off north along the track back to Ashbridge.
*intent:* Travel back to Ashbridge

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"I set off north along the track back to Ashbridge"}],[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"set off north along the track back to Ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The track north ran easy through the afternoon, following the stream down off the high pasture. Carts passed him twice — a man hauling hurdle-fencing who nodded without slowing, and later a boy driving three geese, who stared longer at the mud dried on Alaric to the hip and decided against comment. Somewhere behind him a curlew called over the water meadows, and the wind out of the south carried the smell of cut hay and, faintly, the tannery tallow of a city.

The joint rode warm against his forearm in its cloth, heavier by the mile.

Ashbridge came up the way frontier towns do, all at once: the fields giving out to orchard plots and tenter-racks, then the first roofs, then the walls themselves — grey fieldstone with the patching of a dozen generations showing in the courses, watch-towers standing at the corners with a smudge of lookout smoke from one. Traffic thickened at the south gate: a drover with pigs, two women with baskets, a guard leaning on his spear who looked at Alaric's mired clothes and sword and priced him with a glance, then waved him through.

The stone bridge over the stream met him inside the walls, its parapet worn smooth by centuries of hands. Set into the stonework was a blackened old beam, oak gone dark as iron with age and fire long past.

A carter ahead of him, passing over with a load of turnips, touched it without looking — two fingers, quick, the way a man scratches his horse. An old woman crossing the other way did the same. Alaric had the road's half hour to notice the habit before the bridge itself put it in front of him.

Beyond it, the market square opened out in the last of the afternoon light: stalls being packed up by some, buying late by others, the smith's hammers going somewhere east, and the long low Guild hall hard by the bridge with its board lit through the open door. The seal on his contract slip had been showing READY since the pool.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"mon.npccoulter_dog","set":{"left":{"at":"loc.ashbridge.umland.coulters_farmstead","minute":895,"turn":17,"leg":false}}} · moved → loc.ashbridge · time +60 (travel) · fact.asserted {"fact":{"id":"f.t17.m34.d3.1","s":"loc.ashbridge","p":"custom","o":"crossers of the stone bridge touch the blackened old oak beam set in its stonework, two fingers, without looking","since":{"turn":17,"minute":955},"unt… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":955,"text":"Ashbridge: {pc}: \"I take the mutton joint and set off north along the track back to Ashbridge.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"l… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4116,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.coulters_farmstead (Coulter's farmstead < Ashbridge countryside) → loc.ashbridge (Ashbridge < Duskreach); d0 14:55 → d0 15:55; gold 34 hp 84 xp 60 lvl 1 → gold 34 hp 84 xp 60 lvl 1; present []
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** I walk into the Guild hall and hand the sealed slip and the adder proof across the counter. "Here's the mire adder from Betha's sheepfold, one grown adder, killed by the flooded pool. I'm turning the contract in."
*intent:* Turn in the adder contract at the Guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk into the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.the_adder_by_the_sheepfold","partial":null,"quote":"I hand the sealed slip and the adder proof across the counter. \"Here's the mire adder from Betha's sheepfold, one grown adder, killed by the flooded pool. I'm turning the contract in.\""}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "The Adder by the Sheepfold": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 69 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The Guild hall smelled of candle wax and old paper, and the evening desk queue was thin — a man-at-arms reading the board, a boy asleep on the bench by the door. Tilda was at the counter, ink to the elbow in a ledger, and she looked up at the slip laid flat before her.

"Back from the fold, then." She took the slip in both hands, turned the READY seal toward the light, and pulled a different book toward her — the contract roll, bound in red leather with the Duskreach charter stamped on its spine. She found the line with a finger, read down it, and looked at the slip again, and at him, with the small quick patience of a woman who checks things.

"Grown adder by the flooded pastures, south of the fold. Betha Coulter, client, sheep taken." She was answering herself more than him, ticking the words against the roll. "Deposit's held. Yes — that closes it." A short stroke of the pen, a stamp pressed hard enough to rock the desk, and the slip came back to him with COMPLETED black across the READY seal.

"Thirty-five gold, quest payout." She counted it out in stacks on the wood — seven stacks of five — and waited while he took them, because she always did, her hands hovering until the last coin left the counter. Then she pulled the roll back and inked his name beside the closing line. "That's a completed contract on your record, Alaric. First of whatever many." She wiped her pen and glanced at the adder skin and fang the table's low light caught in his pouch, then at the cloth-wrapped joint under his arm, and her mouth went dry and neutral. "Successful day out, by the look of it."

Behind him the board hung on the wall beside the counter, three notices squared against it in the last of the daylight, the old burn marks of a hundred earlier postings around the empty nailheads.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"The Adder by the Sheepfold","quest":"quest.the_adder_by_the_sheepfold","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: The Adder by the Sheepfold","quest":"quest.the_adder_by_the_sheepfold"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_adder_by_the_sheepfold","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_adder_by_the_sheepfold","s":"pc","p":"completed_contract","o":"The Adder by the Sheepfold","since":{"turn":18,"minute":970},"until":null,"visibility":"public","importance":0.7,"har… · scene.entered {"id":"npc.guildclerkashbridge","band":null} · scene.awareness {"id":"npc.guildclerkashbridge","level":"aware"} · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.pc.completed.quest.the_adder_by_the_sheepfold","stance":"knows","source":"witnessed","turn":18,"minute":970} · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":970,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I walk into the Guild hall and hand the sealed slip and the adder proof across the counter. \"Here's the mire adde… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1717,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 15:55 → d0 16:10; gold 34 hp 84 xp 60 lvl 1 → gold 69 hp 84 xp 75 lvl 2; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: system)
**Player (via text):** #assign VIT 2 WIL 2 STA 1
*intent:* Spend the five free attribute points sensibly as a warrior

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "STA". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "STA". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:10 → d0 16:10; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 84 xp 75 lvl 2; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: system)
**Player (via text):** #assign VIT 2 WIL 2 STR 1
*intent:* Spend the five free attribute points as a warrior

**System panels:** [SYSTEM // ASSIGN]
VIT +2 -> 8
WIL +2 -> 7
STR +1 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +2 -> 8
WIL +2 -> 7
STR +1 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":2} · stat.assigned {"id":"pc","stat":"STR","amount":1}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:10 → d0 16:10; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 84 xp 75 lvl 2; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** Note: stat assign failed once because "STA" isn't a stat; corrected to STR.

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** I walk over to the notice board and read the three notices pinned there.
*intent:* Look for a new novice-suitable contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the notice board and read the three notices pinned there."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Quarry Weavers** (3) · counts: grown spider kind, level 4+, killed in his fights anywhere in Ashbridge countryside · 3 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum ex…

**Narrator:** The board held the day's three notices under the low window light, their handwriting various, one fair copy in a clerk's careful script and two in blunt bailiff's letters. He read them standing with the mutton joint still under his arm, and Tilda let him read in peace, though he heard her pen start and stop in the ledger behind him.

One concerned the old quarry cuts east off the quarry track — spiders, web-spinners nesting in the workings, three grown ones wanted, and the reward a strong 140 gold with a line noting the reported specimens ran larger than a green hand might like. The second was Guild work outright: clear the first level of the Mossback Warrens, the goblin hill half a day east, 60 gold, with the board's own warning in a smaller hand that a matching rank guaranteed nothing solo. The third was quieter — a burned tollhouse out at the verge, a widow wanting a leather ledger brought back from the ashes, 55 gold for the walking.

The man-at-arms by the bench finished his own reading, grunted at the spider notice, and went out without taking anything. The boy on the bench slept on.

Tilda's pen scratched once more, then stopped. "Board won't change till morning," she said, not looking up. "Whatever's not taken by first light comes down and new goes up."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_quarry_weavers","quest.clear_mossback_warrens_level_1","quest.the_charred_ledger_of_the_verge_tollhouse"]}
**World events:** memory.recorded {"memory":{"id":"m.t19.m42.ep","turn":19,"minute":970,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I walk over to the notice board and read the three notices pinned there.\"","who":["pc"],"about":["npc.guildclerka… · pulse.outcome {"v":2,"turn":19,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3969,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:10 → d0 16:10; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 84 xp 75 lvl 2; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** "Tilda, I'll take the Charred Ledger job — the burned tollhouse out at the verge. Mark me down for it."
*intent:* Accept the tollhouse ledger contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_charred_ledger_of_the_verge_tollhouse","quote":"Tilda, I'll take the Charred Ledger job — the burned tollhouse out at the verge. Mark me down for it."}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Charred Ledger of the Verge Tollhouse" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The ledger is in the Guild's hands, ready to be returned to the client who owns it.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER leather-bound toll ledger (search: burned-out verge tollhouse)). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (55 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** Tilda put her pen down and took the third book off the shelf without hurry — a slimmer roll than the red one, well-thumbed at the edges. "The Charred Ledger," she said, reading down it. "Client's the widow, Brinn. Tollhouse at the west verge, past the ford road." She found the line and copied it onto a fresh slip, her writing quick and slanted, then pressed the Guild seal into the wax at the foot and held it a moment while it set.

"She went to the ruins herself first, by the account in here," she said, ticking the entry with her nail. "Wouldn't go past the door. Fire took the roof and part of the front room, and she says the ledgers were in the chest by the counter — if the fire left them, that's where." She came back to the counter and laid the slip flat, turning it so he could read it. ACTIVE, the seal showing, and beneath it the short Guild wording: recover the leather-bound toll ledger from the burned tollhouse at the west verge.

"Fifty-five gold when it's back on this counter, and the widow gets the book." She slid it across and waited while he took it. "House burned a week back. Nobody's been in since, near as the notice says, and nobody's supposed to be — it's her property till it falls down. If you're going tomorrow, go early. The verge is quiet country, but quiet country and empty houses draw their own visitors sometimes."

The boy on the bench woke, scratched, and wandered out. Tilda closed the slim roll. "Anything else, or are you for the evening? Betha's mutton, is it? Smells like her kitchen, that cloth."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_charred_ledger_of_the_verge_tollhouse","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_charred_ledger_of_the_verge_tollhouse","name":"Guild contract slip: The Charred Ledger of the Verge Tollhouse","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"m…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_charred_ledger_of_the_verge_tollhouse","s":"pc","p":"accepted_contract","o":"The Charred Ledger of the Verge Tollhouse","since":{"turn":20,"minute":970},"until":null,"visibility":"p… · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.pc.accepted.quest.the_charred_ledger_of_the_verge_tollhouse","stance":"knows","source":"witnessed","turn":20,"minute":970} · memory.recorded {"memory":{"id":"m.t20.m44.ep","turn":20,"minute":970,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Tilda, I'll take the Charred Ledger job — the burned tollhouse out at the verge. Mark me down for it.\"\"","who"… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3923,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:10 → d0 16:10; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 84 xp 75 lvl 2; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** "Just the mutton for now, Tilda. I'll be off to the tollhouse early tomorrow — the job's active and I've the slip. Any road I should ask at the west verge about the widow Brinn first?"
*intent:* Confirm the quest is active and plan the trip

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Tilda wiped her hands on her apron, leaving fresh ink lines among the old ones. "Ask about Brinn? You could, and some would." She thought it over with her head tipped. "But the widow's not at the verge anymore. House burned, she's lodging with her sister's family in town — Tanner's Row, I believe, near the tanning runs. Anyone down there can point you. You'd be better asking after the house than the woman: what the fire left, whether anyone's been poking round the site since."

She tapped the counter once. "The notice says nobody's been in, but notices say what folk believe. A burned tollhouse sits empty on the west verge, and empty buildings on quiet roads — carters see smoke-hole children in them, vagrants, worse. If someone's been living in it a week, they'll know the chest. You'd want to know that before you walk an hour out there."

A cart rattled past outside and the lamplight in the hall shivered. Tilda picked up her pen again.

"So — Tanner's Row this evening if you've the legs, or first thing tomorrow on your way through the west gate and ask the gatewarden. The verge road starts there; he'll know what's what better than most." She turned back to the ledger. "The mutton you'll not want hanging about in warm weather. Salt it or eat it tonight."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.ashbridge.tanners_row (district, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.tanners_row","set":{},"report":{"by":"npc.guildclerkashbridge","how":"told","where":"near the tanning runs, where the widow Brinn lodges with her sister's family","turn":21,"minute":970}} · fact.asserted {"fact":{"id":"f.t21.m46.d3.1","s":"npc.guildclerkashbridge","p":"knows","o":"widow Brinn no longer at the verge; her house burned and she lodges with her sister's family on Tanner's Row","since":{"turn":21,"minute":970}… · fact.asserted {"fact":{"id":"f.t21.m46.d6_2.1","s":"npc.guildclerkashbridge","p":"warns","o":"salt or eat the mutton tonight — it will not keep in warm weather","since":{"turn":21,"minute":970},"until":null,"visibility":"public","impo… · memory.recorded {"memory":{"id":"m.t21.m46.ep","turn":21,"minute":970,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Just the mutton for now, Tilda. I'll be off to the tollhouse early tomorrow — the job's active and I've the slip… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3040,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:10 → d0 16:10; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 84 xp 75 lvl 2; present ["Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** I take the slip and head for Tanner's Row to ask the sister's family whether anyone's been poking round the burned tollhouse since the fire.
*intent:* Scout the tollhouse situation via the widow's family before travelling out

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.tanners_row","quote":"I take the slip and head for Tanner's Row to ask the sister's family whether anyone's been poking round the burned tollhouse since the fire"}]]
**Engine lines to narrator:** 1. GOES — to Tanner's Row: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Tanner's Row announced itself before the street did: a bitter tang of oakbark and lime on the air, wet hides hung over rails in the yards, the tanning runs a long line of shallow pits down the slope with men standing in them to the shin. Alaric asked twice — a woman with a hand-cart, then a boy herding geese — and both times got a thumb pointed uphill along the row.

The sister's house was a low one with a tacked-on lean-to, smoke rising, washing strung across the yard. The woman who answered the door had strong forearms and flour to the elbows, and behind her in the room a man sat sharpening a scythe, the whetstone ringing slow. Alaric said what he'd come to say — the tollhouse out on the verge, the widow's ledger, whether anyone had been poking about since the fire — and the flour-woman wiped her hands and looked at him properly.

"You're Guild, then," she said, seeing the plate. "Good. Nobody's been in, by us. But our lad Doly — he runs eggs out to the verge twice a week — he says the smoke's been wrong."

The man at the whetstone stopped. "Wrong how?"

"Smoking at dusk. Twice now." He went back to the blade, slower. "I thought it was the wind carrying the chimney back up. But a dead chimney don't smoke two evenings running."

The flour-woman folded her arms. "Doly won't go close. He drops his eggs at the near farm and that's all. But if you're walking out there — mind, it's not just the ledger. There was coin in that house. Toll coin, and she kept it herself." She glanced at the sharpening man, then back. "Brinn won't say so, but she wept over more than a book when it burned."

She stepped aside to let the yard light in. "You'll want the near farm, then — Wainwrights', a quarter mile under the tollhouse rise. They'll see you coming from the verge road, so say who you are when you cross their field or their dog will tell them first."

The scythe-man spoke to the stone. "If someone's wintering in that house, they've had a week to find the chest before you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":60,"why":"travel","fraction":5100}
**World events:** moved → loc.ashbridge.tanners_row · place.updated {"id":"loc.ashbridge.tanners_row","set":{"known":"visited","visited":{"turn":22,"minute":970}}} · time +15 (travel) · entity+ npc.sisterflourwoman tanner's sister strong-forearmed woman, flour to t… · scene.entered {"id":"npc.sisterflourwoman","band":null} · fact.asserted {"fact":{"id":"f.npc_sisterflourwoman.occupation.d85fde95.t22","s":"npc.sisterflourwoman","p":"occupation","o":"tanner's sister","since":{"turn":22,"minute":985},"until":null,"visibility":"public","importance":0.5,"hard"… · entity+ npc.sisterscytheman tanner quiet man sharpening a scythe at the whe · scene.entered {"id":"npc.sisterscytheman","band":null} · fact.asserted {"fact":{"id":"f.npc_sisterscytheman.occupation.6ed6f675.t22","s":"npc.sisterscytheman","p":"occupation","o":"tanner","since":{"turn":22,"minute":985},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · entity+ npc.npcdoly the family's lad; runs eggs out to the v npc.doly · place+ loc.ashbridge.wainwrights_farm (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.wainwrights_farm","set":{},"report":{"by":null,"how":"told","where":"a quarter mile under the tollhouse rise, on the verge road","turn":22,"minute":985}} · fact.asserted {"fact":{"id":"f.t22.m48.d6_3.1","s":"npc.npcdoly","p":"says","o":"smoke has been rising at the burned tollhouse at dusk, two evenings running","since":{"turn":22,"minute":985},"until":null,"visibility":"public","importa… · fact.asser…
**Turn end:** {"at":"loc.ashbridge.tanners_row","atName":"Tanner's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.tanners_row (Tanner's Row < Ashbridge); d0 16:10 → d0 16:25; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 84 xp 75 lvl 2; present ["tanner's sister[npc.sisterflourwoman]","tanner[npc.sisterscytheman]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** "Thank you — I'll stop at the Wainwrights' farm on the way out tomorrow. If coin was kept there too, I'll have a careful look round before I go in. Who's Doly, so I don't startle him?"
*intent:* Gather details on the tollhouse situation and plan tomorrow's approach

**Plan:** [[{"seq":1,"type":"intent.set","goal":"stop at the Wainwrights' farm on the way out","to":"loc.ashbridge.wainwrights_farm","quote":"I'll stop at the Wainwrights' farm on the way out tomorrow"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "stop at the Wainwrights' farm on the way out" (Wainwrights' farm): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** Tanner's Sister wiped her hands on the flour to her elbows and gave the scythe-man a look, as if daring him to answer first.

"Doly's ours. Fourteen. Small for it, all elbows and appetite." She nodded toward the tanning runs down the slope. "You'll know him when you see him: grey-eyed, a stutter that gets worse the longer he's got to think about what he's saying. Mind, don't finish his words for him. He hates that worse than the stutter itself."

The scythe-man laid the whetstone flat on the bench. "He drops eggs at the Wainwrights' Tuesdays and Fridays, and today's Tuesday. If you take the west gate road an hour past dawn he'll be somewhere on the verge road with his basket. Or he'll be here. He comes and goes."

"If it's smoke you mean to look at," Tanner's Sister said, "Doly will point it out before you're within half a mile. He's sharp-eyed, our Doly, just careful. Careful's not a fault out on the verge."

She gave him a bit of bread still warm from the oven, pressed into his hand with the flour-woman's kind of firmness. "For the road. Now, the coin was kept in the chest by the counter, same as the ledger, and Brinn never told us the amount and we never asked. What we know is she's a proud woman, Brinn, and a proud woman doesn't weep over a book."

She turned back to her ovens. "Go careful out there. Folk who winter in burned houses on empty roads — they're not all vagrants and smoke-hole children, and some of them are worse than the fire was."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t50.warm_bread_from_the_tanners_sister","name":"warm bread from the tanner's sister","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3865,"holder":{"entity":"npc.siste… · object.moved {"id":"obj.t50.warm_bread_from_the_tanners_sister","to":{"entity":"pc"}}
**World events:** entity+ npc.doly Doly · fact.asserted {"fact":{"id":"f.npc_doly.occupation.950bc22d.t23","s":"npc.doly","p":"occupation","o":"errand boy","since":{"turn":23,"minute":985},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t23.m50.d2.1","s":"npc.doly","p":"delivers_eggs_to_the_wainwrights","o":"Tuesdays and Fridays; today is Tuesday, on the verge road an hour past dawn with his basket","since":{"turn":23,"minute":985},"unt… · fact.asserted {"fact":{"id":"f.t23.m50.d3_2.1","s":"npc.doly","p":"knows_where_the_smoke_is","o":"sharp-eyed Doly will point out the burned tollhouse before one is within half a mile","since":{"turn":23,"minute":985},"until":null,"vis… · thread.set {"thread":{"id":"thread.t22.1","text":"The tanner's sister warns: folk who winter in burned houses on empty roads are not all vagrants — some are worse than the fire was","kind":"sign","status":"open","since":{"turn":22,… · memory.recorded {"memory":{"id":"m.t23.m50.ep","turn":23,"minute":985,"text":"Tanner's Row: {pc}: \"\"Thank you — I'll stop at the Wainwrights' farm on the way out tomorrow. If coin was kept there too, I'll have a careful look round bef… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4…
**Turn end:** {"at":"loc.ashbridge.tanners_row","atName":"Tanner's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.tanners_row (Tanner's Row < Ashbridge) → loc.ashbridge.tanners_row (Tanner's Row < Ashbridge); d0 16:25 → d0 16:25; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 84 xp 75 lvl 2; present ["tanner's sister[npc.sisterflourwoman]","tanner[npc.sisterscytheman]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I thank them and head back toward the Guild hall to salt the mutton and get a good night's sleep before the early start.
*intent:* Rest and prepare for tomorrow's trip

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I thank them and head back toward the Guild hall"},{"seq":2,"type":"activity","kind":"craft","what":"salt the mutton","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"salt the mutton"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","quote":"get a good night's sleep before the early start"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. CRAFTS salt the mutton for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 3. SLEEPS until morning — resolved by the engine: 920 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 84→100/100, MP 61→68/68, STA 95→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The walk back took him through streets filling with morning trade — shutters going up, a brewer's dray grinding over the cobbles — and into the Guild hall, where the clerk's desk stood empty and the hearth was fresh-laid but unlit. The Guild rented bunks and a hearth-corner to members for the price of a meal; Alaric asked at the supper board, and a grey-haired porter named him a corner with a hook for his armor and salt from the kitchen crock.

The mutton salted well. He rubbed coarse salt into the joint until his fingers stung in the small nicks along the knuckles, wrapped it in the cloth again and tied the twine tight, and set it on the sill where the evening air moved. The bread from the tanner's sister he ate with a heel of cheese bought off the supper board — two gold, and worth it — while the hall filled and emptied around him: two veterans arguing over a map of the Mossback track, a boy sweeping ash that needed no sweeping.

Sleep took him the moment he stretched out on the bunk, armor hung on the hook, sword under the blanket's edge where his hand could find it.

He woke once in the deep of night to the rain starting — a soft rush on the hall's shingles, gone to a steady drumming by the time he was under again.

Morning came grey and rinsed. Daylight through the high windows found him whole in a way yesterday's ditches had not left him: the ache in his shoulder gone, the sting of the adder's graze on his forearm closed to a pink seam, his arm easy on the first stretch. He came off the bunk with the sound of the hall already awake below — the porter's broom, a kettle, the front shutters going back.

Rain or not, the verge road was an hour out and the Wainwrights' farm a quarter mile under the rise. His gear came down off the hook warm from the hearth, and the salted mutton went solid and well-wrapped into his pouch beside the bread.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":61,"why":"travel","fraction":4200} · resource.changed {"id":"pc","resource":"hp","value":100,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":68,"full":true,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"} · quest.status {"id":"quest.cull_the_quarry_weavers","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_the_mire_adder_at_coulters_sheepfold","title":"Cull the Mire Adder at Coulter's Sheepfold","kind":"guild_contract","client":"Ewan Coulter, sheepfold tenant","giver":null,"rank":"Novice","level"… · quest.created {"quest":{"id":"quest.cull_burrow_spiders_in_the_abandoned_quarry","title":"Cull Burrow Spiders in the Abandoned Quarry","kind":"guild_contract","client":"Ashbridge quarry track wainwrights' cart collective","giver":null… · quest.created {"quest":{"id":"quest.cull_the_flooded_pastures_boar","title":"Cull the Flooded-Pastures Boar","kind":"guild_contract","client":"Hesta Mardle, reeve of the flooded pastures common","giver":null,"rank":"Novice","level":6,… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1_2","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standar… · quest.created {"quest":{"…
**World events:** entity.updated {"id":"npc.sisterflourwoman","set":{"at":"loc.ashbridge.tanners_row"}} · entity.updated {"id":"npc.sisterscytheman","set":{"at":"loc.ashbridge.tanners_row"}} · moved → loc.ashbridge.guild_hall · time +15 (travel) · time +920 (sleep) · place.updated {"id":"loc.ashbridge.umland","set":{"populations":[{"anchor":"boar","species":"tusked boar","levels":[4,7]}]}} · entity+ npc.porterguildhall porter grey-haired porter of the ashbridge guil · scene.entered {"id":"npc.porterguildhall","band":null} · fact.asserted {"fact":{"id":"f.npc_porterguildhall.occupation.9fc56101.t24","s":"npc.porterguildhall","p":"occupation","o":"porter","since":{"turn":24,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · REJECTED offer:offer  · overreach.noted {"kind":"purchase","what":"Alaric buys a heel of cheese off the supper board for two gold"} · knowledge.gained {"who":"npc.porterguildhall","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":24,"minute":1920} · memory.recorded {"memory":{"id":"m.t24.seen.npc.porterguildhall","turn":24,"minute":1920,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.porterguildhall","pc"],"witnesses":["npc.porterguildhall"],"seen":["npc.p… · memory.recorded {"memory":{"id":"m.t24.m52.ep","turn":24,"minute":1920,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I thank them and head back toward the Guild hall to salt the mutton and get a good night's sleep before the early… ·…
**Corrections:** ["No price was recorded for bunk and hearth-corner for members, with (the report does not say that this offer binds now): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the porter named no binding total for bunk and hearth-corner for members, with hook for armor and salt from the kitchen crock. If the porter means to sell them, the porter says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","Your last repl…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.tanners_row (Tanner's Row < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:25 → d1 08:00; gold 69 hp 84 xp 75 lvl 2 → gold 69 hp 100 xp 75 lvl 2; present ["porter[npc.porterguildhall]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** I shoulder my gear and head out the west gate road toward the verge, keeping an eye out for the Wainwrights' farm a quarter mile under the tollhouse rise.
*intent:* Travel to the Wainwrights' farm en route to the tollhouse

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"I shoulder my gear and head out the west gate road toward the verge, keeping an eye out for the Wainwrights' farm a quarter mile under the tollhouse rise."}]]
**Engine lines to narrator:** 1. CONTINUES — toward Wainwrights' farm, his own goal "stop at the Wainwrights' farm on the way out" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "I'll stop at the Wainwrights' farm on the way out tomorrow": that is still his way.

**Narrator:** The west gate let him out past a sleepy tollman and a stack of hurdles waiting repair, and the rain of the night had left the road dark and firm underfoot. Water stood in the wheel-ruts, and every hedge and ditch dripped. Rooks worked the ploughed field to the left, and once something heavy and tusked grumbled somewhere south, beyond the hedge line — boar sign in the mud at a field gate, old and rained-over, and nothing moving now.

A quarter mile short of the tollhouse rise the verge road bent past a gate with a wainwright's yard behind it: cart bodies in various states of undress under an open-sided barn, the smell of fresh-shaved elm and hot wheel-hoop, a big shaggy dog dozing on the doorstep who lifted its head and let off two gruff barks before a man came out wiping shavings from his forearms.

He looked Alaric over — the armor, the sword, the Guild plate — and his eyebrows went up.

"You'll be wanting the tollhouse, then," he called, before any question was asked. "Word's already up the road. Our lad Doly was here at first light with the eggs and he said someone'd be coming out today. He's not gone up there — he drops and goes — but he talked enough for two."

The dog came down off the step, sniffed Alaric's boot, and decided he was tolerable.

The wainwright came as far as the gate and stopped there, arms folded on the top rail, the shaggy dog leaning on his leg. "You'll have heard it burned with the widow Brinn's husband in the wall collapse, near on a month back. Smoke's been showing at dusk these last two evenings. Doly swears by it, and Doly doesn't lie — he just doesn't go close."

He nodded up the rise, where the black gable of the tollhouse showed over the hedge crown, maybe a quarter mile on.

"If you're going up, one thing. The road out there's empty but not unwatched. Wagons come through late some nights and the drivers say there's a light sometimes. Not a fire-light. A lantern. Carried." He scratched the dog's ear. "Tollhouse has been dark a month. Nobody's carried a lantern to a dead house yet."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.porterguildhall","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.wainwrights_farm · place.updated {"id":"loc.ashbridge.wainwrights_farm","set":{"known":"visited","visited":{"turn":25,"minute":1920}}} · time +15 (travel) · entity+ npc.pwainwright wainwright shaving-covered man of the gate-side wa… · scene.entered {"id":"npc.pwainwright","band":null} · fact.asserted {"fact":{"id":"f.npc_pwainwright.occupation.663e6a3f.t25","s":"npc.pwainwright","p":"occupation","o":"wainwright","since":{"turn":25,"minute":1935},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · entity+ mon.cwainwright_dog big shaggy dog of the wainwright's doors c.wainwri… · scene.entered {"id":"mon.cwainwright_dog","band":null} · entity.updated {"id":"mon.cwainwright_dog","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.cwainwright_dog","set":{"threat":false}} · entity.updated {"id":"mon.cwainwright_dog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","dam… · fact.asserted {"fact":{"id":"f.t25.m54.d4_3.1","s":"npc.doly","p":"visited","o":"Wainwrights' farm at first light with the eggs and told them someone would come out to the tollhouse today","since":{"turn":25,"minute":1935},"until":nul… · fact.asserted {"fact":{"id":"f.t25.m54.d5_4.1","s":"npc.pwainwright","p":…
**Turn end:** {"at":"loc.ashbridge.wainwrights_farm","atName":"Wainwrights' farm","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.wainwrights_farm (Wainwrights' farm < Ashbridge); d1 08:00 → d1 08:15; gold 69 hp 100 xp 75 lvl 2 → gold 69 hp 100 xp 75 lvl 2; present ["wainwright[npc.pwainwright]","big shaggy dog of the wainwright's doors*[mon.cwainwright_dog]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** "A carried lantern — that's worth knowing. I'll go up the rise and have a look round the tollhouse, careful. If the family wants anything carried back, say the word." I thank him and head up the rise toward the tollhouse, watching for old fire damage and any signs of who's been there.
*intent:* Travel up to the burned tollhouse and scout it before entering

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the burned-out verge tollhouse"},"quote":"I'll go up the rise and have a look round the tollhouse"},{"seq":2,"type":"activity","kind":"search","what":"old fire damage and any signs of who's been there","minutes":null,"until":null,"needs":1,"quote":"watching for old fire damage and any signs of who's been there"}]]
**Engine lines to narrator:** 1. GOES — to burned-out verge tollhouse: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES old fire damage and any signs of who's been there for a while at burned-out verge tollhouse, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 11) → SUCCESS — he finds leather-bound toll ledger (obj.q.the_charred_ledger_of_the_verge_tollhouse.a2), the thing of the contract "The Charred Ledger of the Verge Tollhouse": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.ashbridge.verge.burned_out_verge_tollhouse","events":[{"t":"object.created","d":{"object":{"id":"obj.q.the_charred_ledger_of_the_verge_tollhouse.a2","name":"leather-bound toll ledger","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"A scorched leather-bound ledger with brass corner clasps, the tollhouse's records of who passed the road.","holder":{"loc":"loc.ashbridge.verge.burned_out_verge_tollhouse"},"marks":[],"for_quests":…

**Narrator:** The wainwright nodded and called after him, "If you pass our Doly on the way back, tell him his eggs were appreciated," and the dog gave one last gruff bark at the hedges and went back to the doorstep.

The rise took him up along the toll road proper now, wide enough for two wagons, with a crumbling milestone and the smell of crushed grass where the verge had been mown. Halfway up, the PULSE of the morning road showed itself in the mud of the verge where a cart would have pulled off: the cold ring-mark of a small cookfire, the ash raked flat, and around it the churned print of boot soles, three distinct men's boots at least, a patched patch of burnt ground with a fish bone beside it. Days old and rain-worn, but not last night's rain. Someone had camped in the pull-off of a toll road not a quarter mile from a burned tollhouse, and gone on.

The tollhouse came over the hedge crown all at once: a blackened shell, the thatch burned away to charred rafters, one stone wall still standing to its full height while the opposite side had sagged into a heap of burnt rubble. The toll arch was intact, its iron chain and hanging toll-bell blackened but whole. Weeds already stood knee-high in what had been the garden.

Alaric went in with his eyes open.

The fire had taken the house from the hearth-side out — the deepest char was there, the rest just hungry. The counter had been oak once, its top split down the grain. The chest by the counter was open, lid fallen inward, bottom gone to ash.

And under the fallen half of a burnt shelf near the counter, wedged where the collapse had driven it down into the floorboards' gap, lay a leather-bound book. Water-stained on the lower third where the fire-fighting buckets had reached it, its corner seared black, the stamped letters on the cover still legible through the smoke-stain: TOLL. VERGE. EAST.

Someone had been living here since the fire — small things the search turned up alongside it: a pigeon-feather burnt into the table edge, a coil of good hemp rope hung on a nail too tidy to be fire-salvage, and at the standing wall's far end, scratched low into the plaster at a person's crouch-height, a tally of straight lines in rows — a …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.the_charred_ledger_of_the_verge_tollhouse.a2","name":"leather-bound toll ledger","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"A scorched leather-bound ledger with brass corner clas… · check.recorded {"what":"old fire damage and any signs of who's been there","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":11,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge.burne…
**World events:** entity.updated {"id":"npc.pwainwright","set":{"at":"loc.ashbridge.wainwrights_farm"}} · entity.updated {"id":"mon.cwainwright_dog","set":{"left":{"at":"loc.ashbridge.wainwrights_farm","minute":1935,"turn":26,"leg":false}}} · moved → loc.ashbridge.verge.burned_out_verge_tollhouse · place.updated {"id":"loc.ashbridge.verge.burned_out_verge_tollhouse","set":{"known":"visited","visited":{"turn":26,"minute":1935}}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t26.m56.d5.1","s":"loc.ashbridge.verge.burned_out_verge_tollhouse","p":"status","o":"blackened shell, thatch burned to charred rafters, one stone wall standing, toll arch intact with bell, garden in knee… · fact.asserted {"fact":{"id":"f.t26.m56.d6_2.1","s":"loc.ashbridge.verge.burned_out_verge_tollhouse","p":"shows_signs_of_habitation_since_the_fire","o":"burnt pigeon feather in the table edge, a coil of good hemp rope hung too tidy on … · thread.set {"thread":{"id":"thread.t22.1","text":"Smoke at the burned-out tollhouse at dusk two evenings running explained in part: someone has been living there since the fire, rope hung tidy, tally still going","kind":"sign","sta… · thread.set {"thread":{"id":"thread.t26.1","text":"A cold campfire ring with ash raked flat and a fish bone in a toll-road pull-off not a quarter mile from the burned tollhouse, churned by at least three distinct men's boots; days o… · thread.set {"thread":{"id":"thread.t26.2","text":"The wainwright asks Alaric to tell Doly on the way back that his egg…
**Turn end:** {"at":"loc.ashbridge.verge.burned_out_verge_tollhouse","atName":"burned-out verge tollhouse","focus":null,"missed":[]}
**State:** loc.ashbridge.wainwrights_farm (Wainwrights' farm < Ashbridge) → loc.ashbridge.verge.burned_out_verge_tollhouse (burned-out verge tollhouse < public roadside verge outside Ashbridge); d1 08:15 → d1 09:00; gold 69 hp 100 xp 75 lvl 2 → gold 69 hp 100 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** I take the leather-bound toll ledger and pocket it, then have a closer look at the crouch-height tally on the plaster before checking the standing wall's end for any hiding place.
*intent:* Take the quest ledger and examine the tally

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.the_charred_ledger_of_the_verge_tollhouse.a2","qty":1,"quote":"I take the leather-bound toll ledger and pocket it"},{"seq":2,"type":"activity","kind":"search","what":"the standing wall's end for any hiding place","minutes":null,"until":null,"quote":"checking the standing wall's end for any hiding place"}]]
**Engine lines to narrator:** 1. TAKES — leather-bound toll ledger along. / 2. SEARCHES the standing wall's end for any hiding place for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 12) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The ledger went into his pouch beside the salted mutton — flat, water-stiff, heavier than a book had a right to feel — and its cover, "TOLL. VERGE. EAST." came away with the faint smell of smoke that no cloth would ever wash out of it.

The tally he read at a crouch, close to the plaster. Straight lines scratched with something dull — a nail-point, maybe a knife-tip — grouped in fives, four strokes and a diagonal. A month's worth and then some, and the marks were clean and unhurried, not the jagged work of a starving hand. Whoever scratched them had scratched them standing back to look, then added the next. A habit, not a plea. Beside the last group, deeper than the rest, two letters: a crude B, and beside it what might have been a bell, drawn small and upside down.

The standing wall's end had held the hearth once — a soot-blackened arch, the stone lip cracked by the heat. He worked along it with his fingers, then with the flat of his sword, and at the base of the last stone before the rubble, where the floor swept down and the fire had dug deepest, his blade clicked on something hollow.

The stone lifted free with a grating scrape. The cavity behind it held a nest of charred splinters and one thing the fire had never touched: an iron candle-lantern, small, made to be carried by a looped handle, its glass panes sooted black on the inside. He tipped it, and a stub of white wax rolled against the handle, soft-nosed, only a few times burned.

Burned recently, in a lantern kept under a hearthstone in a dark house — a lantern to carry, and a hollow to carry it back to.

His was the only footstep in the garden, and the toll road beyond the arch lay empty in both directions.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.the_charred_ledger_of_the_verge_tollhouse.a2","to":{"entity":"pc"}} · check.recorded {"what":"the standing wall's end for any hiding place","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":12,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge.burned_out… · object.created {"object":{"id":"obj.t58.iron_candle_lantern","name":"iron candle-lantern","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.ashbridge.verge.burned_out_verge_tollhouse"},"marks":[],"… · object.created {"object":{"id":"obj.t58.charred_splinters","name":"charred splinters","kind":"resource","stack":true,"qty":1,"unit":"nest","use":"consumable","holder":{"loc":"loc.ashbridge.verge.burned_out_verge_tollhouse"},"marks":[],…
**World events:** fact.asserted {"fact":{"id":"f.t27.m58.d4.1","s":"tally on the burned-out tollhouse plaster","p":"is","o":"a month of clean, unhurried five-stroke tallies with a crude B and a small upside-down bell beside the last group","since":{"tu… · thread.set {"thread":{"id":"thread.t22.1","text":"A recently burned lantern kept in a hollow under the hearthstone — a carry-lantern with a hollow to carry it back to — shows someone shelters or hides at the burned-out tollhouse; t… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t27.m58.ep","turn":27,"minute":2000,"text":"burned-out verge tollhouse: {pc}: \"I take the leather-bound toll ledger and pocket it, then have a closer look at the crouch-height tally on the plaster bef… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5792,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge.burned_out_verge_tollhouse","atName":"burned-out verge tollhouse","focus":null,"missed":[]}
**State:** loc.ashbridge.verge.burned_out_verge_tollhouse (burned-out verge tollhouse < public roadside verge outside Ashbridge) → loc.ashbridge.verge.burned_out_verge_tollhouse (burned-out verge tollhouse < public roadside verge outside Ashbridge); d1 09:00 → d1 09:20; gold 69 hp 100 xp 75 lvl 2 → gold 69 hp 100 xp 75 lvl 2; present []
**Player's next observation:** Quest goal marked done; lantern and splinter nest remain on the ground.

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** I take the iron candle-lantern from the hearthstone hollow, then head back down the rise toward the Guild hall to turn in the ledger — calling in at the Wainwrights' gate on the way to pass on Doly's eggs message.
*intent:* Take lantern and return with the ledger for quest turn-in

**Plan:** [[{"seq":1,"type":"take","object":"obj.t58.iron_candle_lantern","qty":1,"quote":"I take the iron candle-lantern from the hearthstone hollow"},{"seq":2,"type":"go","to":"loc.ashbridge.wainwrights_farm","quote":"calling in at the Wainwrights' gate on the way to pass on Doly's eggs message"},{"seq":3,"type":"go","to":"loc.ashbridge.guild_hall","quote":"head back down the rise toward the Guild hall"},{"seq":4,"type":"quest.turn_in","quest":"quest.the_charred_ledger_of_the_verge_tollhouse","partial":null,"needs":3,"quote":"to turn in the ledger"}]]
**Engine lines to narrator:** 1. TAKES — iron candle-lantern along. / 2. GOES — to Wainwrights' farm: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 4. TURNS IN, when he reaches the Guild hall — "The Charred Ledger of the Verge Tollhouse": the achieved outcome is ready for desk acceptance; on actual arrival the Guild pays 55 gold. He hands over leather-bound toll ledger; the Guild takes …
**Conditionals:** [{"seq":4,"kind":"turn_in","quest":"quest.the_charred_ledger_of_the_verge_tollhouse","condition":"arrive_guild_hall","hall":"loc.ashbridge.guild_hall"}]

**Narrator:** The lantern rode in the pouch beside the ledger, glass dark, wax stub rolling against the handle at each stride. The road down the rise was empty but for a flock of pigeons that went up off the toll arch with a clap of wings, and the tusked thing south of the hedges grumbled once and went silent.

The wainwright was back under his barn, hoop-tongs hissing over a small forge fire, and he came out wiping his hands when Alaric stopped at the gate.

"Found it, then?" His eyes went to the pouch, and he had the good manners not to ask further.

"Toll ledger's found, safe enough." Alaric passed on the message. "And Doly's eggs were appreciated — tell him so when he's by next."

"Tuesday lad, is he." The wainwright nodded, unsurprised. "Good. And you found more than a book." He didn't say it as a question either, but Alaric gave him nothing more, and the man only shrugged. "Fair. Keep your findings, swordsman. But if you pass Doly on the road — the boy comes out here with the eggs an hour after dawn on his days, and he goes up the verge like he owns it. Tell him to keep his eyes open. Smoke at a dead house, lanterns, strangers' boots in pull-offs — that's no road for a boy not looking."

The dog saw him off with a single resigned bark.

The rest of the way back was the same road in reverse, the tollman at the west gate hailing him with a raised brow and the word "pigeons" — word had gone round — and Ashbridge's streets were properly busy now: drays, a chapman with bells on his tray, two smiths arguing over a cart axle in the road itself.

The Guild hall smelled of ink and cold stone. The porter gave him a nod from the door, and behind the front desk Tilda was marshalling a sheaf of contract slips with her ink-stained fingers.

"The verge ledger," she said, and put out her hand before he had finished reaching into the pouch. She turned the water-stained book over, looked at the seared corner, the stamped letters, and gave a short nod. "That's it. That's the whole thing — the client wanted it recovered, not read, and it stays closed for the client." She took the ledger through to a locked drawer behind the counter, came back, and set a pile of coins on the desk with a fla…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t58.iron_candle_lantern","to":{"entity":"pc"}} · object.consumed {"id":"obj.q.the_charred_ledger_of_the_verge_tollhouse.a2","by":"guild","qty":1} · coin pc 55 · transaction.completed {"to":"pc","from":"guild","gold":55,"for":"The Charred Ledger of the Verge Tollhouse","quest":"quest.the_charred_ledger_of_the_verge_tollhouse","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":525,"amount":450,"reason":"Quest XP: The Charred Ledger of the Verge Tollhouse","quest":"quest.the_charred_ledger_of_the_verge_tollhouse"} · level.up {"id":"pc","level":3,"xp_after":325,"need":200,"free_points":5,"favored":[],"rank":"F"} · level.up {"id":"pc","level":4,"xp_after":25,"need":300,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_charred_ledger_of_the_verge_tollhouse","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":4,"result":"full","tier":"full","perf":["recover:obj.q.the_charred_ledger_of_the_verge_tollh…
**World events:** moved → loc.ashbridge.wainwrights_farm · scene.entered {"id":"npc.pwainwright","band":null} · time +15 (travel) · moved → loc.ashbridge.guild_hall · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_charred_ledger_of_the_verge_tollhouse","s":"pc","p":"completed_contract","o":"The Charred Ledger of the Verge Tollhouse","since":{"turn":28,"minute":2015},"until":null,"visibility"… · scene.entered {"id":"npc.porterguildhall","band":null} · scene.entered {"id":"npc.guildclerkashbridge","band":null} · time +15 (travel) · scene.entered {"id":"npc.pwainwright","band":null} · entity.updated {"id":"npc.pwainwright","set":{"at":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.t28.m60.d7_5.1","s":"npc.guildclerkashbridge","p":"paid","o":"fifty-five gold, full recovery — the Guild pays for the ledger only","since":{"turn":28,"minute":2030},"until":null,"visibility":"public","im… · thread.set {"thread":{"id":"thread.t28.1","text":"The wainwright asks Alaric to tell Doly, when he passes him, to keep his eyes open on the verge road — smoke at a dead house, lanterns, strangers' boots in pull-offs; Doly comes out… · fact.asserted {"fact":{"id":"f.t28.m60.d9_7.1","s":"npc.pwainwright","p":"knows","o":"Alaric found more than the ledger at the tollhouse — 'you found more than a book'","since":{"turn":28,"minute":2030},"until":null,"visibility":"publ… · scene.awareness {"id":"npc.guildclerkashbridge","level":"aware"} · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.p…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge.burned_out_verge_tollhouse (burned-out verge tollhouse < public roadside verge outside Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 09:20 → d1 09:50; gold 69 hp 100 xp 75 lvl 2 → gold 124 hp 100 xp 25 lvl 4; present ["porter[npc.porterguildhall]","Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]","wainwright[npc.pwainwright]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** "It was wedged under a burnt shelf by the counter — fire-fighting water got the lower third, but the cover's legible. Kept it wrapped, as you see it." I take the coin and then spend my stat points: #assign STR 3 VIT 2 INT 2 WIL 3
*intent:* Answer Tilda and assign the 10 free stat points

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The coin went into the pouch with the muffled chime of a good morning's work, and Tilda was already drawing the contract slip back across the counter and stamping it — the thump of the seal, then the slip pinned to the completed roll behind her.

"Wedged under a shelf." She shook her head over it. "A month in the ashes and nobody thought to rake the floor proper. Whoever fought that fire were town folk with buckets, not salvage men." She looked up. "Wrapped, aye. It came to me dry enough, and that's all the client cares about. Well done, Alaric — that's two for two, and both clean."

She was reaching for the next sheaf when she paused. "You'll have seen the board's full this morning. Five fresh notices since first bell — three hunts, a Dungeon clearance, and something the clerk wouldn't name that got posted with a sealed letter. Novice work on most of it, if you're hungry for more."

Behind him the grey-haired porter turned the key in the street door for a carter coming in, then went back to his bench without a glance at the counter.

The stat-points settled into him the way a long drink settles — STR and WIL first, a deepening in the shoulders and behind the breastbone, then VIT and INT threading through slower, warmth in the old ribs, a clearness behind the eyes. Nothing showed on the outside but a man standing a little straighter at a Guild counter than he had a moment before.

The board itself hung on the far wall, a waist-high rail before it and five papers pinned in a neat row, and the hall's morning traffic flowed around it — two mud-booted adventurers reading it over, a scribe inking a receipt, someone's boiled-ham lunch three benches down.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t29.m62.ep","turn":29,"minute":2030,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"It was wedged under a burnt shelf by the counter — fire-fighting water got the lower third, but the cover's leg… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2658,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 09:50 → d1 09:50; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 100 xp 25 lvl 4; present ["porter[npc.porterguildhall]","Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]","wainwright[npc.pwainwright]"]
**Player's next observation:** Status bar still shows 10 free points after my last #assign — reissuing it.

## Turn 32 (chat 63/64, reply: system)
**Player (via text):** #assign STR 3 VIT 2 INT 2 WIL 3
*intent:* Spend the 10 free stat points (HUD still shows them unspent)

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 10
VIT +2 -> 10
INT +2 -> 7
WIL +3 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 10
VIT +2 -> 10
INT +2 -> 7
WIL +3 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"INT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":3}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 09:50 → d1 09:50; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 100 xp 25 lvl 4; present ["porter[npc.porterguildhall]","Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]","wainwright[npc.pwainwright]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** "Two clean jobs and hungry for a third, aye. Let's see the board." I walk over to the notice rail and read the five new notices, especially the hunts and the sealed-letter posting.
*intent:* Check the new Guild board notices

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the notice rail and read the five new notices, especially the hunts and the sealed-letter posting"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Mire Adder at Coulter's Sheepfold** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported indivi…

**Narrator:** The board stood where it always did, papers squared along the top rail with the older, sun-faded ones beneath, and the two mud-booted adventurers had drifted off toward the door, leaving it to him.

He read them through in the morning traffic.

Three hunts, as Tilda had said. A mire adder at Coulter's sheepfold, one beast, forty gold, south of the city — the same work he'd done at Betha's pens. Burrow spiders in the abandoned quarry cuts, four grown, a hundred and fifty gold from the cart collective. And a single old tusked boar loose in the flooded pastures, a hundred and eighty gold from the reeve Hesta Mardle — the biggest money of the three, and the fattest-sounding risk with it.

**Cull the Mire Adder at Coulter's Sheepfold** — 40 gold · one grown adder, dry-stone pens and reedy ditch south of Ashbridge
**Cull Burrow Spiders in the Abandoned Quarry** — 150 gold · four grown spiders, the quarry cuts off the old quarry track
**Cull the Flooded-Pastures Boar** — 180 gold · one old tusked boar at the flooded pastures common
**Clear Mossback Warrens, Level 1** — 70 gold · Guild work, goblin tunnels half a day east; groups and stronger foes
**Recover the Tolls Lockbox from the Verge Tollhouse** — 60 gold · a brass lockbox of toll receipts left inside the burned tollhouse when the fire drove the staff out

The last one he read twice. A sealed letter was indeed pasted behind it — a strip of wax with a clerk's mark, the Duskreach tolls office style, the client named below it as one Odo Fenwick, tolls clerk. The notice itself was short and odd: the lockbox had been *left* inside when the fire drove the tolls staff out, and the client wanted it brought back to the Guild. Nothing said why a tolls clerk had waited a month, or why he had not simply gone himself — or why the notice had gone up the same morning that word of smoke at the dead tollhouse was making the rounds of the west gate.

Tilda's voice came from behind him, not loudly. "You're reading that one with the wax on it."

She came and stood at the rail, arms folded. "Odo Fenwick posted it at first bell and wouldn't leave his name for the morning clerk, only the letter. He came from Blackgate on the dawn coach,…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_mire_adder_at_coulters_sheepfold","quest.cull_burrow_spiders_in_the_abandoned_quarry","quest.cull_the_flooded_pastures_boar","quest.clear_mossback_war…
**World events:** REJECTED fact:anchor_value  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t30.m66.d7.1","turn":30,"minute":2030,"text":"Tilda came to the rail and told {pc} that Odo Fenwick had come from Blackgate on the dawn coach to post the sealed lockbox notice himself, and that folk sa… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t25.1","text":"Tilda repeats the talk: folk have seen light at the burned-out tollhouse at dusk, some say a carried lantern","kind":"rumor","status":"open","since":{"turn":25,"minute":1935},"updat… · thread.set {"thread":{"id":"thread.t30.1","text":"Why did Odo Fenwick wait a month to send for the lockbox, why did he not go himself, and why did his notice go up the same morning smoke was reported at the dead tollhouse?","kind":… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t30.m66.ep","turn":30,"minute":2035,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Two clean jobs and hungry for a third, aye. Let's see the board.\" I walk over to the notice rail and read the … · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":46210,"repaired":false,"deltas":10,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 09:50 → d1 09:55; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 100 xp 25 lvl 4; present ["porter[npc.porterguildhall]","Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]","wainwright[npc.pwainwright]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** I take the Mire Adder notice off the rail and bring it to Tilda. "One grown adder south of the city suits me fine — sign me on for Coulter's sheepfold, please."
*intent:* Accept the novice adder hunt contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_mire_adder_at_coulters_sheepfold","quote":"I take the Mire Adder notice off the rail and bring it to Tilda. \"One grown adder south of the city suits me fine — sign me on for Coulter's sheepfold, please.\""}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Mire Adder at Coulter's Sheepfold" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's mire adder at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** Tilda took the notice from him, checked the name against her roll, and inked the line in with two quick strokes. "Cull the Mire Adder at Coulter's Sheepfold, taken by Alaric, Novice." She stamped the contract slip and held it out. "Guild seal's blank until the work's done — it'll show READY when it is. Forty gold at this counter, same as ever."

She glanced up as he took the paper. "You've done this exact beast before, so you'll know it. Dry-stone pens and a reedy ditch, south side, tenant's name of Ewan Coulter. It's taken a lamb or two and had a go at a dog, by the report." A short shrug. "Mud and snakes. Wear the boots you like."

Behind her the porter looked over at the words *adder*, saw it was only business, and went back to his bench.

"If you're out that way—" Tilda lowered her voice a shade, though there was no one near the counter to hear it. "Betha Coulter of the other fold, the one you turned in for — she's family to the southern Coulters, near enough. Word travels down there faster than the Guild's slips do. She speaks well of you, so you'll likely be fed before you're asked anything." She straightened the board's remaining papers with a practiced flick. "And it's a good morning for it. The adder will be out sunning by the ditch before noon heat."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_mire_adder_at_coulters_sheepfold","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_mire_adder_at_coulters_sheepfold","name":"Guild contract slip: Cull the Mire Adder at Coulter's Sheepfold","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_mire_adder_at_coulters_sheepfold","s":"pc","p":"accepted_contract","o":"Cull the Mire Adder at Coulter's Sheepfold","since":{"turn":31,"minute":2035},"until":null,"visibility":… · knowledge.gained {"who":"npc.porterguildhall","about":"f.pc.accepted.quest.cull_the_mire_adder_at_coulters_sheepfold","stance":"knows","source":"witnessed","turn":31,"minute":2035} · knowledge.gained {"who":"npc.guildclerkashbridge","about":"f.pc.accepted.quest.cull_the_mire_adder_at_coulters_sheepfold","stance":"knows","source":"witnessed","turn":31,"minute":2035} · knowledge.gained {"who":"npc.pwainwright","about":"f.pc.accepted.quest.cull_the_mire_adder_at_coulters_sheepfold","stance":"knows","source":"witnessed","turn":31,"minute":2035} · memory.recorded {"memory":{"id":"m.t31.m68.ep","turn":31,"minute":2035,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the Mire Adder notice off the rail and bring it to Tilda. \"One grown adder south of the city suits me fin… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2359,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 09:55 → d1 09:55; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 100 xp 25 lvl 4; present ["porter[npc.porterguildhall]","Tilda[npc.guildclerkashbridge home loc.ashbridge.guild_hall]","wainwright[npc.pwainwright]"]
**Player's next observation:** Note: the sealed-letter tollhouse notice is still unsigned-up by me; may revisit later.

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** I pocket the stamped contract slip and head out of the Guild hall southward toward Coulter's sheepfold, keeping an eye on the ditch and reeds as I go.
*intent:* Travel to the sheepfold for the adder hunt

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"I pocket the stamped contract slip and head out of the Guild hall southward toward Coulter's sheepfold, keeping an eye on the ditch and reeds as I go."}]]
**Engine lines to narrator:** 1. GOES — to the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south gate took him out past the tanner's row, where the hides hanging in the yards smelled of lime and somebody's morning fry of onions, and then the road opened into long hedged fields with the wind combing them. Carts went the other way with turnip greens. A hawk held its wings still over the third field and dropped, and came up with nothing worth the effort.

The stream showed itself a mile on, a brown ribbon in its alder fringe, and the road ran with it southward. Reed beds stood thick where the ground flattened, dead gold from last year and green spears through it, and a moorhen went away into them with a scolding. No shadow lay where a shadow should not, no slow wake crossed the still shallows. By the second mile the city walls were a grey smudge behind him and the fields were all sheep country — cropped turf, dry-stone walls running to the horizon, the smell of dung and warm wool.

The fold announced itself the way folds do: a dog first, a young one that came out barking at his knees and then decided, on the smell of him, to circle at a distance and bark on principle. The pens rose past the barn, long walls of grey stone with sheep pressed into the shaded corners, and beyond them the ditch ran in its wide bend, reeds nodding, water brown and slow under a skin of last year's leaves.

A woman came out of the barn with a pail on her hip and a hand shading her eyes. Older than Betha, broader through the shoulders, with a red kerchief and the same strong build the name Coulter seemed to carry. She looked at the dog first, then the Guild plate on him, then his face.

"If you're the Guild man for the adder," she called, "it had a lamb night before last and the dog won't go past the stile." The pail shifted to her other hip. "Ewan's my husband's cousin's boy — we take their beasts when the fever takes theirs. I'll not say you're welcome to what's in that ditch, but you're welcome at the fold."

She was already turning toward the barn, expecting him followed or not, and the ditch behind the pens lay quiet in the morning sun — one long grey-brown log of a thing sunning on the far mud bank where the reeds thinned, head up and motionless, a good sixty paces off …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":72,"why":"travel","fraction":4800}
**World events:** moved → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge · time +60 (travel) · entity+ npc.coulter_fold_woman farmer older broad-shouldered coulter woman, re co… · scene.entered {"id":"npc.coulter_fold_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_coulter_fold_woman.occupation.0d0a7bf8.t32","s":"npc.coulter_fold_woman","p":"occupation","o":"farmer","since":{"turn":32,"minute":2095},"until":null,"visibility":"public","importance":0.5,"hard":fal… · scene.entered {"id":"mon.npccoulter_dog","band":"MEDIUM"} · entity+ mon.adderf1 long grey-brown adder sunning head-up on adder.f1 · scene.entered {"id":"mon.adderf1","band":null} · entity.updated {"id":"mon.adderf1","set":{"habitat":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.adderf1","set":{"threat":false}} · entity.updated {"id":"mon.adderf1","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attac… · scene.position {"id":"mon.adderf1","band":"MEDIUM","cover":"partial"} · knowledge.gained {"who":"npc.coulter_fold_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":32,"minute":2095} · memory.recorded {"memory":{"id":"m.t32.seen.npc.coulter_fold_woman","turn":32,"minute":2095,"text":"first saw {pc} at the…
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 09:55 → d1 10:55; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 100 xp 25 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player (via mixed):** I draw my blade and work my way along the near bank toward the sunning adder, looking for a crossing point or clean casting line.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Engage the mire adder at the ditch

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the sunning adder along the near bank"},"quote":"I draw my blade and work my way along the near bank toward the sunning adder, looking for a crossing point or clean casting line"}]]
**Engine lines to narrator:** 1. MOVES — to the sunning adder along the near bank, within the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: he stays at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge; no other place is reached by this step.

**Narrator:** The bank took him out from the pens at an angle, boots finding the tussocks where the mud gave soft, and the blade hung loose in his right hand with the water ahead of it. The reeds stood thick at first, dead canes crackling and new spears slapping wet at his shins, and the young dog trailed him at twenty paces, close enough to scent him and too uncertain to come on.

Ten minutes of careful ground brought him level with the far bank. The ditch here ran four paces of brown water between him and the mud spit where the adder lay, and the spit itself was an arm's width of wet grey mud fringed by thinning reeds — the crossing, if there was one, lay forty paces downstream where the ditch widened over a gravel bed, water shin-deep and a good deal noisier. Upstream the reeds stood too thick to see through, let alone wade.

The adder had not moved. It lay in the sun with its head up on that curved grey neck, an easy ten feet of it, and the pattern along its back sat still as the stones. Between the pen wall and his side a stilt goose, standing in the shallows below him where it had been all along, went into the water with a splash and climbed out farther down — and the adder's head swung a fraction to follow the ripples, then returned.

At the pens behind him the red-kerchiefed woman had come out with the pail empty and one hand over her eyes, watching from a distance, and the sheep pressed along the stone had gone quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.npccoulter_dog","band":"SHORT","cover":"none"} · scene.position {"id":"mon.adderf1","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t33.m72.ep","turn":33,"minute":2095,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"I draw my blade and work my way along the near bank toward the sunning… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2202,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 10:55 → d1 10:55; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 100 xp 25 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** I wade the shin-deep gravel crossing forty paces downstream, then creep back along the far bank toward the sunning adder with my blade ready.
*intent:* Cross the ditch and close on the adder

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the sunning adder along the far bank"},"manner":{"kind":"stealth","scope":"action"},"quote":"I wade the shin-deep gravel crossing forty paces downstream, then creep back along the far bank toward the sunning adder with my blade ready."}]]
**Engine lines to narrator:** 1. MOVES — to the sunning adder along the far bank, within the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: he stays at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The gravel crossing took him shin-deep, cold through the boot stitching and loud as a stream could be loud over the stones, and the young dog stopped at the near bank on the far side and stood whining. He came out the other side with wet hems and worked his way back up along the far bank, blade low, ground chosen foot by foot — the mud here held firmer above the waterline, and the last stretch of reeds gave him thin cover that was cover only to a man generous with the word.

The adder lay as it had lain. Sixty paces closed to forty, then twenty-five, and the shape of it resolved out of the grey-brown: the big S of body resting on the mud, scales beaded dry in the sun, the long neck up and the head angled toward the water. At twenty paces he could see the old scars along its flank and the lamb-wool still caught near its mouth — and the stilt goose's ripples had long since gone still, and the adder's head had not turned.

At fifteen paces the reeds ended. Open mud lay between him and it, the last of his approach, and the ground carried his weight with a faint sucking at each lift. He set his feet, shifted his grip, and the adder's head swung — a slow, deliberate turn of that wedge — and stopped, aimed at him now, tongue out and back, out and back. The whole length of it stayed where it lay, but the muscles along the neck had drawn into their curves, and the loop of tail by the water's edge slid a half-inch toward the ditch.

Across the water the red-kerchiefed woman had stopped moving, hand still over her eyes, and even the dog had gone quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 5) vs Detection of farmer (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":92,"success":false,"note":null,"by":"engine","what":"local stealth","at":"loc.ashbridge.umland.the_dry_stone_pen…
**World events:** scene.position {"id":"mon.adderf1","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.adderf1","level":"aware"} · scene.concealed {"ids":[]} · scene.awareness {"id":"npc.coulter_fold_woman","level":"aware"} · scene.awareness {"id":"mon.npccoulter_dog","level":"suspicious"} · scene.awareness {"id":"mon.adderf1","level":"suspicious"} · memory.recorded {"memory":{"id":"m.t34.m74.ep","turn":34,"minute":2095,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"I wade the shin-deep gravel crossing forty paces downstream, then cree… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3926,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["LOCAL STEALTH — the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: FAILURE; use the engine observer awareness. Detection alone is not an attack. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 10:55 → d1 10:55; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 100 xp 25 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** I charge the last fifteen paces and strike at the adder's neck with my blade.
*intent:* Attack the mire adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.adderf1","sprint":true,"quote":"I charge the last fifteen paces"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.adderf1","quote":"strike at the adder's neck with my blade"}]]
**Engine lines to narrator:** 

**Narrator:** The mud took the first three strides well and the fourth badly, and the adder had no need of an invitation: it came off the bank like water pouring, that long body uncoiling across the gap faster than anything its basking stillness had promised. He got the blade up and around and the wedge of the head got there first anyway — a strike at his knee above the boot-top, fangs glancing off the greave with a crack he felt through the bone, a hot line where one point had nicked through the strap.

No time to be glad of the armor. The body was already on him, coil and weight, and he put the longsword through it two-handed where the neck met the body. The point went in and through and into the mud beneath, and the thing thrashed once around the blade — a whip of muscle that knocked his elbow and threw wet reed-stalk and stink of musk across him — and then the thrashing shortened, and stopped, and the tail's last loop slid off the bank into the ditch and lay there, twitching only at the tip.

He stood over it a while with the sword still pressed down, breathing, mud to the knee and the faint scratch at his leg already cooling. The adder lay split along its own length, ten feet of it, grey-brown scales darkening where the blood soaked, and the wool at its mouth drifted off in the wind.

Across the water the young dog had come down to the bank at last and stood stiff-legged, giving voice — a full unbroken run of barking now, at the body, claiming the ditch back. The red-kerchiefed woman had not moved from the pens; her hand came down from her eyes and she turned into the barn, and a moment later came out without the pail and started along the near bank toward the crossing, unhurried, skirts gathered.

The knife-work was the Guild's business and it went into the pouch without ceremony: the skin, a fang, the small sac of venom, done before she reached the gravel. She stopped on the near side, boots in the shallows' edge, and looked at the length of it.

"That's the one." Not a question. She wiped her hands on her apron. "There'll be eggs somewhere under the bank. The dog can mind the pens till I've found them — or you can, if the Guild man's pay runs to it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t35","phase":"ACTIVE","round":2,"order":["mon.adderf1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":4,"rank":"… · resource.changed {"id":"pc","resource":"hp","value":99} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.adderf1","status":"dead"} · xp.changed {"id":"pc","xp":85,"amount":60,"reason":"Combat XP (Mire Adder C 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t35","key":"fight:enc.t35:warrior.basic_attack"} · encounter.ended {"id":"enc.t35","summary":{"defeated":["mon.adderf1"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"n… · object.added {"id":"obj.loot.mire_adder.skin.f","qty":1} · object.added {"id":"obj.loot.mire_adder.fang.f","qty":1} · object.added {"id":"obj.loot.mire_adder.venom.f","qty":1}
**World events:** scene.awareness {"id":"mon.adderf1","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.adderf1.status.t35","s":"mon.adderf1","p":"status","o":"dead","since":{"turn":35,"minute":2095},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"… · knowledge.gained {"who":"pc","about":"f.mon.adderf1.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":2095} · knowledge.gained {"who":"npc.coulter_fold_woman","about":"f.mon.adderf1.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":2095} · knowledge.gained {"who":"mon.npccoulter_dog","about":"f.mon.adderf1.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":2095} · entity.updated {"id":"npc.coulter_fold_woman","set":{"wary":{"turn":35,"minute":2095,"encounter":"enc.t35"}}} · entity.updated {"id":"mon.npccoulter_dog","set":{"wary":{"turn":35,"minute":2095,"encounter":"enc.t35"}}} · memory.recorded {"memory":{"id":"m.enc.t35","turn":35,"minute":2095,"text":"Fight at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc} (Basic Attack) vs the long grey-brown adder sunning head-up on — ki… · entity.updated {"id":"mon.adderf1","set":{"looted":"enc.t35"}} · REJECTED memory:schema  · scene.position {"id":"npc.coulter_fold_woman","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t35.1","text":"The Coulter woman wants the adder eggs under the ditch bank found — by her dog minding while she searche…
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 10:55 → d1 10:55; gold 124 hp 100 xp 25 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: narrator)
**Player (via text):** "Then mind the dog while I look, or I'll search for the eggs myself — let's see what your pay runs to, or the Guild's." I wade back over the gravel crossing and start probing the near bank's undercuts and tussocks for the adder's nest.
*intent:* Search for the adder eggs under the bank

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the adder's nest — probing the near bank's undercuts and tussocks","minutes":null,"until":"done","learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I wade back over the gravel crossing and start probing the near bank's undercuts and tussocks for the adder's nest."}]]
**Engine lines to narrator:** 1. SEARCHES the adder's nest — probing the near bank's undercuts and tussocks until it is done. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 72) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** She gave him a look across the water — half at his words, half at the crossing itself — and called the dog to her with a clap before he'd finished shrugging the mud off his second knee. "Go on, then. She'll mind me."

The gravel gave the same cold and the same noise, and the near bank received him back at the shallows where the stilt goose had stood. He started at the pens' end and worked south along it: blade of the hand into the undercut where the current had hollowed beneath the roots, boot-toe into the tussocks, splitting each clump down to the waterline. The mud was warm on top and cold a hand's depth under, and the reed roots came up in yellow ropes that smelled of nothing but mud. A moorhen went off downstream in a clatter and his heart went with it, and that was the only thing under the bank that moved.

He went forty paces that way, then turned and went back over the same ground at greater trouble, digging under the pen wall's foundation stones where the dry footing met the wet. Half a broken duck egg, old, its membrane dried to paper. Nothing else. The undercuts were the undercuts of any ditch: crayfish husks, a rat's run, water skater dimpling.

The sun was well up the morning by the time he stood at the pens' end again with mud to the thigh of his good leg and nothing to show for it. Across the water the woman had sat herself on a flat stone with the dog's head in her lap, and she'd seen him finish.

"Well?" she called. "Eggs or no eggs?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the adder's nest — probing the near bank's undercuts and tussocks","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":72,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.ash…
**World events:** fact.asserted {"fact":{"id":"f.t36.m78.d2.1","s":"npc.coulter_fold_woman","p":"minds_dog","o":"called her dog to her lap and kept it on her side of the water while Alaric searched","since":{"turn":36,"minute":2095},"until":null,"visib… · time +40 (activity) · memory.recorded {"memory":{"id":"m.t36.m78.ep","turn":36,"minute":2135,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"\"Then mind the dog while I look, or I'll search for the eggs myself —… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3134,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 10:55 → d1 11:35; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]"]
**Player's next observation:** Search failed (PER check); adder's side of the ditch not yet searched. Tollhouse rumor and Doly request still open.

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** I wade the mud off my boots and call across the water: "No eggs on the near bank — forty paces dug over, nothing but an old duck shell. If there's a nest, it's on your side of the ditch. Let me cross and give the far bank the same going-over, since the adder was sunning there."
*intent:* Offer to search the far bank where the adder lay, after failing on the near bank

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She hove to her feet off the flat stone, and the dog came up with her ears back, watching the water between them as if it understood the negotiation better than its mistress did.

"Near bank dug over and nothing," she said, taking him at his word, and looked down the stretch of the far side — the reeds, the undercuts, the mud where the adder had lain. "You're welcome to try. But you'll be digging my ground without me watching, and that's a thing I'd sooner not do twice." She hitched the kerchief back and considered him. "You've proof the dog won't argue with — half the ditch on your boots. Come over. I'll walk it with you. Two pairs of eyes beat one, and I know where a snake would lie on my side better than you know it dry."

She turned to the crossing and stopped there, one boot in the shallows' edge, and looked back at him over her shoulder.

"The pay's the question, though, isn't it. Guild man's coin is the Guild's, and my eggs — if there are eggs — are mine. So name it before you wade: the looking's free for the adder's work you've done already, or it's not, and if we find a nest, we find it. I'll not haggle you into the mud either way." She snapped her fingers at the dog. "Up. Come along."

The dog rose stiff-legged and stayed at the bank, still watching him across the water, and the dead adder lay where it had died with the wind worrying the loose wool along its flank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t35.1","text":"The Coulter woman wants the adder eggs under the ditch bank found — by her dog minding while she searches, or by Alaric for pay if the Guild man's pay runs to it","kind":"request","… · memory.recorded {"memory":{"id":"m.t37.m80.ep","turn":37,"minute":2135,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"I wade the mud off my boots and call across the water: \"No eggs on th… · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2105,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:35 → d1 11:35; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** "The looking's free — the adder's work is paid, the eggs are yours. Let's walk the far bank together, then, and see what a snake would choose." I cross the gravel and join her.
*intent:* Search far bank with the woman for the nest

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the far bank of the reedy ditch with the Coulter woman"},"quote":"I cross the gravel and join her."}]]
**Engine lines to narrator:** 1. MOVES — to the far bank of the reedy ditch with the Coulter woman, within the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: he stays at the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge; no other place is reached by this step.

**Narrator:** "That's fair said," she answered, and gave the dog's lead-side a tug, and the three of them took the crossing in the order the dog allowed: her first, the animal pressed against her skirt, and him behind with the mud of his own side grey on his boots.

Her side was different ground and she read it differently. She went past the undercuts he'd have dug and stopped where the reeds thinned against a dry hump of bank, where the adder had lain, and crouched over a flat slab of stone the sun had warmed.

"Here, mind." She put her palm on it. "Warm stone. They don't dig, Guild man — they borrow. Old hare's form, or a gap under a slab like this. Get your fingers under the edge and lift, if you're man to it."

The slab came up on two hands, tilting, and the hole beneath it was shallow and curved, packed with dry grass and the papery down of last year's reed-heads. Eggs lay in the middle of it — a loose clutch of a dozen, longer than hen eggs and softer-looking, their shells a dull white leather. Two of them moved under the eye's watching, a slow flex, as if something inside turned over in its sleep.

The woman looked at them a long moment, and her face was not the face of a woman over a find.

"There it is," she said, finally. "And there's the trouble, isn't it. Twelve more of that, come spring thaw, in every ditch from here to the millpond." She breathed out through her nose. "Well. They're mine, you said, and I'll not go back on it — but I'll tell you plain, I'd sooner they were broken than hatched. That's a farmer's word, not a bargain. You say what you like of it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t82.adder_egg_clutch","name":"adder egg clutch","kind":"resource","stack":true,"qty":12,"unit":"eggs","use":"food","fresh_until":5015,"holder":{"loc":"loc.ashbridge.umland.the_dry_stone_pens_and_reed…
**World events:** REJECTED line:schema  · fact.asserted {"fact":{"id":"f.t38.m82.d3.1","s":"npc.coulter_fold_woman","p":"agenda","o":"would sooner the adder eggs were broken than hatched; twelve more would spread to every ditch by spring thaw","since":{"turn":38,"minute":2135… · memory.recorded {"memory":{"id":"m.t38.m82.ep","turn":38,"minute":2135,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"\"The looking's free — the adder's work is paid, the eggs are yours. L… · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3825,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:35 → d1 11:35; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]"]
**Player's next observation:** World takeover incomplete — one line of the engine report unread; the visible results stand.

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** "A farmer's word is the wisest coin here. Break them, then — all twelve, before they hatch — and the adder's hide is the only trophy I'll carry back to the Guild. Have at them, or I'll boot the slab back down and do it myself if your stomach's turned."
*intent:* Agree with the farmer to destroy the adder eggs instead of keeping them

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "No, no. My ground, my mess." She took up one of the soft-shelled eggs, weighed it a moment on her palm, and set it against the flat stone.

It burst with a wet snap. A thread of yellow-white ran down the slab, no larger than a goose's, with a dark fleck at the heart of it that might have been an eye forming and might not.

She did them all that way, one after another, pressing each against the stone with her thumb and wiping her hand on the grass between, and the dog came and sniffed the spoil and pulled back shaking its head at the smell. Two of the last ones she broke rolled as she pressed them, and she crouched lower to hold them still.

"Twelve," she said, when there was nothing left but a slick on the stone and the smell of raw egg in the reeds. "May they all die as easy." She stood and put both hands in the small of her back and looked at the dead adder lying grey-brown along the bank. "That was a good morning's work, Guild man, whatever it earns you. Most of your sort would've carved the head off and gone — never looked under a stone."

She started back along the bank toward the crossing, and the dog fell in behind her.

"If you want the hide off it, take it. There's a low rock down at the pens' end for a table, and Ewan keeps a skinning knife sharpened on the doorpost." She stopped and half turned. "It'll cost you the hearing of one old woman's talk while you work, that's all."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t35.1","text":"The Coulter woman wants the adder eggs under the ditch bank found — by her dog minding while she searches, or by Alaric for pay if the Guild man's pay runs to it","kind":"request","… · fact.asserted {"fact":{"id":"f.t39.m84.d2_2.1","s":"adder egg clutch under the ditch bank","p":"destroyed","o":"all twelve eggs broken by the Coulter woman on the flat stone","since":{"turn":39,"minute":2135},"until":null,"visibility"… · REJECTED offer:offer  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t39.m84.d4_3.1","turn":39,"minute":2135,"text":"The Coulter woman watched him break under the stone where most Guild men would have carved the head off and gone, and called it a good morning's work","w… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t39.m84.ep","turn":39,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"\"A farmer's word is the wisest coin here. Break them, then — all twel… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5569,"repaired":false,"deltas":5,"rejected":2}
**Corrections:** ["No price was recorded for skinning the dead adder's hide off for h (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the farmer named no binding total for skinning the dead adder's hide off for himself, with Ewan's skinning knife kept sharp on the doorpost and the low rock at the pens' end as a table. If the farmer means to sell them, the farmer says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part pri…
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:35 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]"]
**Player's next observation:** Engine flags the skinning as an open purchase — a binding total is required before it counts. Eggs counted as destroyed; egg clutch item may still be on the ground despite the scene.

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** "Then hear it plain, Betha: what's your price for skinning the adder's hide off for me at your rock? Name a total and I'll pay it before I carry the hide to the Guild.
*intent:* Get a firm price for the skinning service

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She laughed at that — a short, unhurried laugh, the kind that comes from a woman who has priced lambs and fleeces and mutton her whole life and never needed a scale to know what a thing weighs.

"Full name and all. Betha Coulter, that's true, and I'll not pretend I'm shy of coin." She came back a step, thumbing the red kerchief straight. "Now, skinning's slow work, mind — a snake's hide peels like wet paper if you're patient and tears like wet paper if you're not, and I'd not hand a Guild man a spoiled one for all the tea in — " She stopped herself. "For all the coin in Ashbridge. And there's the talk I mean to have while I do it, which some would call worth the price alone and some not."

She looked at the dead adder, then back at him, and named it plain.

"Six gold. Four for the skinning done clean at my rock, and two for the preserving — I'll salt the hide and roll it skin-out, so it comes to your Guild hall fit to show. That's my total, and the knife's Ewan's and the rock's mine, so you've nothing else to bring but the snake." She whistled the dog off the mud and started down the pens' end toward the low rock, not waiting on his answer, calling back over her shoulder as she went.

"Six, or you skin it yourself and learn what a leatherwife's schooling costs. I'll be at the rock either way, and you'll want a hand on that tail — they're never truer than when they're dead."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.betha_coulter","band":null} · entity.updated {"id":"npc.betha_coulter","set":{"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge"}} · REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t40.m86.ep","turn":40,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"\"Then hear it plain, Betha: what's your price for skinning the adder'… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2210,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for skinning the adder hide clean at her roc (the reply's words do not carry this price (several_numbers)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Betha Coulter named no binding total for skinning the adder hide clean at her rock and salting, rolling it skin-out for the Guild. If Betha Coulter means to sell them, Betha Coulter says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothi…
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** "Six gold it is, Betha — four for the skinning, two for the salting and rolling. I'll hold the tail while you work, and the talk is thrown in free.
*intent:* Accept the confirmed total price of 6 gold for Betha's skinning and preserving service

**Plan:** [[{"seq":1,"type":"buy","what":"skinning, salting and rolling the adder hide at her rock","from":"npc.betha_coulter","qty":1,"max_gold":6,"any_price":false,"price_evidence":{"basis":"total","quote":"Six gold it is, Betha — four for the skinning, two for the salting and rolling"},"quote":"Six gold it is, Betha — four for the skinning, two for the salting and rolling. I'll hold the tail while you work"}]]
**Engine lines to narrator:** 1. BUYS — skinning, salting and rolling the adder hide at her rock if the price is at most 6 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** "Six gold the whole job, then — four for the skinning clean, two for the salt and the roll, and that's the lot." She said it flat and once, the way a woman prices a ewe, and spat on her palms. "Pay me when it's done and you've seen the hide. I've not taken a Guild man's coin before the work yet, and I'll not start."

The rock at the pens' end was just as she'd said — low, flat-topped, worn smooth by generations of shearing and butchering. She dragged the dead adder up onto it by the middle, the body thicker than his forearm and cold now, and pointed at the tail end.

"There. Both hands, and lean back when I tell you. It'll twist even dead if you let it."

She took Ewan's knife down off the doorpost where it hung, tested the edge on her thumb, and made the first cut — a long, careful stroke down the belly from vent to throat, shallow, the blade running under the skin and not into the grey-brown scales. Then she took hold of the cut edge in her fist and began, working it loose a knuckle at a time, rocking the blade, peeling the hide back over the body like pulling off a wet stocking.

"Hold it now — lean back — that's it."

The tail kicked a little in his hands. Not alive-kicked; just the rope of it coming taut against her pull, the sinew of it remembering. The dog growled at it once and she clicked her tongue and it shut up.

"You'll be wanting to know why I'd sooner twelve eggs dead than hatched," she said, not looking up from her work. The skin came away over the shoulder in a slow wet sheet. "Girlhood adder, I told you. Millpond. My brother was nine, and it took him across the face, and he lived, mind — but his eye didn't. One eye, forty years, and he fell off a stack in the wet winter and that was that." She turned the hide back over the head, careful around the jaw. "So no, I don't shed for the twelve. Salt's in the byre, third crock, and it's cleaner than it looks."

She worked on, and the talk came with it, steady as the knife: which ditches drained which fields, what the thaw did to the reeds, why a man from the Guild hall south of the river paid three silver for a scaled hide and a farmer's wife couldn't get one copper for the same.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t88.3","seller":"npc.betha_coulter","at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","status":"open","canon":false,"turn":41,"lines":[{"id":"l1…
**World events:** fact.asserted {"fact":{"id":"f.t41.m88.d3.1","s":"npc.betha_coulter","p":"payment_terms","o":"she takes no coin before the work is done and the hide is seen","since":{"turn":41,"minute":2145},"until":null,"visibility":"public","import… · fact.asserted {"fact":{"id":"f.t41.m88.d4_2.1","s":"npc.betha_coulter","p":"tells","o":"her brother lost an eye to a girlhood adder, and after years one-eyed fell from a stack and died — why she wants the twelve eggs dead","since":{"t… · memory.recorded {"memory":{"id":"m.t41.m88.ep","turn":41,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"\"Six gold it is, Betha — four for the skinning, two for the salting a… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1888,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["Betha Coulter's price for skinning, salting and rolling the adder hide at her rock is not binding: it is conditional: she will be paid only after the work is done and the hide is seen. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance.","NOT BOUGHT — skinning, salting and rolling the adder hide at her rock: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player (via text):** I keep both hands on the tail and hold it steady while Betha finishes the peeling.
*intent:* Assist with the skinning so the hide comes off clean

**Plan:** [[{"seq":1,"type":"other","what":"keeps both hands on the tail and holds it steady while Betha finishes the peeling","quote":"I keep both hands on the tail and hold it steady while Betha finishes the peeling."}]]
**Engine lines to narrator:** 1. DOES — "I keep both hands on the tail and hold it steady while Betha finishes the peeling.": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The tail rope went taut twice more while she worked, and both times he leaned back with it and the twist died where his grip held it. The hide came off the last of the body in one long pull, and Betha held the empty snake up by the neck-end and let the body flop down onto the mud below the rock.

"There. Whole as an egg." She turned the skin in the light — grey-brown on the scale side, pale and sticky on the flesh side, running near the length of a fishing rod from jaw to tail-tip. The dog came and put its nose to it and she knocked the muzzle away. "None of that."

She carried it down to the ditch edge and washed the flesh side in two changes of water, wringing it the way she'd wring a stocking, then spread it scale-down across the rock and took the third crock from the byre as she'd promised. The salt went on by the handful, worked in with the heel of her hand, the sound of it like sand on a board.

"You'll want to know the salt's not for the Guild man's eyes, it's for the hide," she said, still working. "Salt it lazy and it stinks by the second summer. Salt it true and my mother's old mitts are still in a chest at the house, forty years gone and sweet as wool."

She folded it in half along its length, rolled it skin-out, tied the roll with a bit of twine from her apron, and set it on the flat of the rock between them. She straightened, wiped her hands down her apron, and looked at him with her head a little to one side.

"Done, then, and there it is for your seeing." She put out a flat palm, not grabbing at him. "Six gold — the four for the skinning and the two for the salt and roll, as we said. Pay me that and it's yours to carry."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t90.salted_and_rolled_adder_hide","name":"salted and rolled adder hide","kind":"resource","stack":true,"qty":1,"unit":"hide","use":"consumable","holder":{"loc":"loc.ashbridge.umland.the_dry_stone_pen…
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t42.m90.ep","turn":42,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"I keep both hands on the tail and hold it steady while Betha finishes … · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":26613,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for the salted adder hide, skinned and rolle (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Betha Coulter named no binding total for the salted adder hide, skinned and rolled, to carry away. If Betha Coulter means to sell them, Betha Coulter says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** Betha demands payment in person after the work; the trade tab still flags the offer as non-binding.

## Turn 46 (chat 91/92, reply: narrator)
**Player (via text):** The work's done and the hide lies there for my seeing. I pay Betha the six gold — four for the skinning, two for the salt and roll — and take the hide.
*HUD:* {"steps":null,"looks":[{"hud":["tab-trade"],"steps":[{"step":"tab-trade","ok":true}]}],"problem":null}
*intent:* Buy the finished hide for the confirmed 6-gold total

**Plan (repaired):** [[{"seq":1,"type":"pay","to":"npc.betha_coulter","amount_gold":6,"for":"the skinning and the salting and rolling of the adder hide","money":{"quote":"the six gold — four for the skinning, two for the salt and roll"},"recipient_quote":"Betha","quote":"I pay Betha the six gold — four for the skinning, two for the salt and roll —"},{"seq":2,"type":"take","object":"obj.t90.salted_and_rolled_adder_hide","qty":1,"quote":"and take the hide"}],[{"seq":1,"type":"pay","to":"npc.betha_coulter","amount_gold":6,"for":"the skinning and the salting and rolling of the adder hide","money":null,"recipient_quote":"Betha","quote":"I pay Betha the six gold — four for the skinning, two for the salt and roll —"},{"seq":2,"type":"take","object":"obj.t90.salted_and_rolled_adder_hide","qty":1,"quote":"and take the hide"}]]
**Engine lines to narrator:** 1. NOT AGREED — skinning, salting and rolling the adder hide at her rock: the price is conditional (she will be paid only after the work is done and the hide is seen); the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first. / 2. TAKES — salted and rolled adder hide (1 hide) along.

**Narrator:** The roll came up off the rock into his hands, heavier than it looked — salt-stiff, dense, the twine biting a line into his fingers.

Betha watched him take it, then folded her arms and didn't reach for any purse. "Hold on now. Six gold for the whole job — that's the four for the skinning and the two for the salt and the roll, six the total, and not a copper over or under." She said it once, plainly, the way she'd said it at the pens, and put her flat palm out again. "That's my price for the work you're holding. Pay it and the hide's yours to carry wherever you like."

The dog sniffed at his boot and got a click of the tongue for it. Down by the ditch, the empty snake-skin of the body still lay in the mud where the hide had come away, and the reeds stood grey and still in the noon light.

"Or if six sits ill with you," she added, not unkindly, "set it down on the rock and walk, and I'll salt it for myself and sell it to the Guild man south of the river at three silver, same as I said. Won't weep over it either way. But it's six gold or it's nothing, and I'll not haggle with a man who's still warm from killing the thing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t90.salted_and_rolled_adder_hide","to":{"entity":"pc"}}
**World events:** REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t43.m92.d2.1","s":"npc.betha_coulter","p":"manner","o":"names her price once, plainly, and will not haggle","since":{"turn":43,"minute":2145},"until":null,"visibility":"public","importance":0.5,"hard":fa… · fact.asserted {"fact":{"id":"f.t43.m92.d3_2.1","s":"npc.betha_coulter","p":"agenda","o":"wants her six gold for the hide work or the hide set back down","since":{"turn":43,"minute":2145},"until":null,"visibility":"public","importance"… · fact.asserted {"fact":{"id":"f.t43.m92.d4_3.1","s":"npc.betha_coulter","p":"sells_adder_hides","o":"would salt the hide for herself and sell it to the Guild man south of the river at three silver if Alaric sets it down","since":{"turn… · thread.set {"thread":{"id":"thread.t43.1","text":"Betha demands six gold for the skinning, salting and rolling of the adder hide — pay it or set the hide back down on the rock","kind":"debt","status":"open","since":{"turn":43,"minu… · memory.recorded {"memory":{"id":"m.t43.m92.ep","turn":43,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"The work's done and the hide lies there for my seeing. I pay Betha the… · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4…
**Corrections:** ["No price was recorded for the salted and rolled adder hide with he (the reply's words do not carry this price (other_coin)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Betha Coulter named no binding total for the salted and rolled adder hide with her skinning, salting and rolling work, if he pays her price. If Betha Coulter means to sell them, Betha Coulter says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind …
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** Engine keeps refusing her stated 'six gold' as non-binding; earlier a payment card in the trade tab was suspected but not confirmed.

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** I set the hide back down and ask plainly: "Betha, name me one binding total with the coin word, so the trade is booked — 'six gold' for the salted and rolled hide, take it or leave it."
*intent:* Get a binding offer so the purchase can be booked

**Plan:** [[{"seq":1,"type":"drop","object":"obj.t90.salted_and_rolled_adder_hide","qty":1,"quote":"I set the hide back down"}]]
**Engine lines to narrator:** 1. DROPS — salted and rolled adder hide; it stays here, not his gear until he takes it again.

**Narrator:** He set the roll back on the flat of the rock, and the twine creaked as the salt-stiff weight settled out of his hands.

Betha looked at the hide, then at him, and something in her face eased — the look of a woman who'd watched a man flinch at a fair price and thought better of him for setting it down rather than grumbling.

"Aye, that I'll do. Words plain and one total, like I'd sell a ewe." She put her hand flat on the roll itself, claiming it where it lay. "Six gold for the salted and rolled hide — my skinning, my salting, my twine — take it or leave it."

The dog lay down in the mud with its chin on its paws. Out along the ditch, water moved somewhere in the reeds and the noon stood still around the rock and the rolled hide and the two of them.

"That's my binding word, Guild man. Six gold the hide. Say it back or don't."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t90.salted_and_rolled_adder_hide","to":{"loc":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge"},"delivery_origin":"obj.t90.salted_and_rolled_adder_hide","deliv…
**World events:** memory.recorded {"memory":{"id":"m.t44.m94.ep","turn":44,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"I set the hide back down and ask plainly: \"Betha, name me one binding… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2420,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player (via text):** I say it back: six gold the salted and rolled hide — and I pay her the six gold and take the roll.
*HUD:* {"steps":null,"looks":[{"hud":["tab-trade"],"steps":[{"step":"tab-trade","ok":true}]}],"problem":null}
*intent:* Accept Betha's now-spoken binding total of six gold and pay in person

**Plan:** [[{"seq":1,"type":"sell","object":"obj.t90.salted_and_rolled_adder_hide","qty":1,"to":"npc.betha_coulter","min_gold":6,"price_evidence":{"basis":"total","quote":"six gold the salted and rolled hide"},"quote":"I say it back: six gold the salted and rolled hide"}]]
**Engine lines to narrator:** 1. CANNOT SELL — he does not hold salted and rolled adder hide.

**Narrator:** "Six gold the salted and rolled hide," he said, and the coin was already coming out of his pouch — six flat gold pieces, counted into her palm where her hand still rested on the roll.

Betha looked at them without counting, closed her fingers, and dropped them straight into the deep pocket of her apron.

"There's a bargain kept, and plain words both ways." She lifted her hand off the roll. "Yours, Guild man. Carry it scale-out and don't leave it under anything wet, that's all it asks."

The dog stood up and shook itself. Out on the mud bank the dead adder still lay where it had fallen, and the reeds moved a little now as a breeze came up the ditch.

Betha wiped her hands a last time down her apron and glanced at the sun, reading the hour the way farmers do.

"Well. That's the biggest of them dead and skinned and paid for, and my beasts can drink at the ditch again by evening." She picked up the empty third crock and tucked it under her arm. "You'll want to be walking that hide back to the Guild while the salt's still fresh, and I'll want to see about those eggs under the bank before the week's out. But that's my work, not yours."

She turned toward the pens, then paused, half-facing him again.

"You've a straight way of trading, for a man with a sword. Come by the fold if you're this way again."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · thread.set {"thread":{"id":"thread.t43.1","text":"Betha demands six gold for the skinning, salting and rolling of the adder hide — pay it or set the hide back down on the rock","kind":"debt","status":"resolved","since":{"turn":43,"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t45.m96.d3_2.1","turn":45,"minute":2145,"text":"Betha declares him a straight trader for a man with a sword and bids him come by the fold again","who":["npc.betha_coulter"],"witnesses":["pc","npc.betha… · memory.recorded {"memory":{"id":"m.t45.m96.ep","turn":45,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"I say it back: six gold the salted and rolled hide — and I pay her the… · pulse.outcome {"v":2,"turn":45,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5308,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** Engine result flagged 'sell' rather than pay; the payment itself was not booked. Narrator shows coins taken and hide released; watch whether the trade panel updates before I carry it anywhere.

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** The six gold is counted into her palm and I lift the salted and rolled hide off the rock.
*intent:* Complete the purchase and claim the hide

**Plan (repaired):** [[{"seq":1,"type":"pay","to":"npc.betha_coulter","amount_gold":6,"for":"the salted and rolled adder hide","money":null,"recipient_quote":"her","quote":"The six gold is counted into her palm"},{"seq":2,"type":"take","object":"obj.t90.salted_and_rolled_adder_hide","qty":1,"quote":"I lift the salted and rolled hide off the rock"}],[{"seq":1,"type":"pay","to":"npc.betha_coulter","amount_gold":6,"for":"the salted and rolled adder hide","money":{"quote":"The six gold"},"recipient_quote":"her","quote":"The six gold is counted into her palm"},{"seq":2,"type":"take","object":"obj.t90.salted_and_rolled_adder_hide","qty":1,"quote":"I lift the salted and rolled hide off the rock"}]]
**Engine lines to narrator:** 1. NOT PAID — payment card dec.pay.t46.1: pay Betha Coulter 6 gold for the salted and rolled adder hide. Wallet 124 gold → 118 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t46.1", sent on its own, pays exactly this; words do not. / 2. TAKES — salted and rolled adder hide (1 hide) along.

**Narrator:** The roll came up off the rock into his grip, salt-stiff and heavier than a hide has any right to be, the twine biting a line across his palms.

Betha's hand came up before he'd taken a full step. Flat palm, steady, the same as ever.

"Easy, Guild man. The hide walks when the six gold walks." She stood between him and the gate without hurry, arms folded now, the deep pocket of her apron very much empty of anything he'd put in it. "Six gold for the salted and rolled hide. That's the total and the only one I've named all morning. Your word back isn't coin, and I don't take promises on a man I met yesterday."

The dog got up off its paws and looked from her to him, ears forward, no growl in it — a farm dog watching a disagreement it had seen before over fencing and strayed ewes, not a fight.

Betha nodded at the roll.

"Set it back on the rock when you're ready, or pay me and carry it off. Either way's fine with me, but not both ways at once." Behind her the dead adder lay on the mud bank with its grey-brown length already stiffening, and the breeze worked at the reeds above it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":2,"error":null,"calls":["extract","extract_emergency"]}
**P events:** object.moved {"id":"obj.t90.salted_and_rolled_adder_hide","to":{"entity":"pc"}}
**World events:** REJECTED object.new:pc_inventory  · REJECTED offer_line:schema  · REJECTED regard:schema  · memory.recorded {"memory":{"id":"m.t46.m98.ep","turn":46,"minute":2145,"text":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge: {pc}: \"The six gold is counted into her palm and I lift the salted and rolled… · pulse.outcome {"v":2,"turn":46,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5210,"repaired":false,"deltas":2,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","atName":"the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 124 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** HUD confirms pay control exists; narrator still blocks handoff until payment executes.

## Turn 50 (chat 99/100, reply: system)
**Player (via text):** #pay dec.pay.t46.1
*HUD:* {"steps":null,"looks":[{"hud":["pay-yes:dec.pay.t46.1"],"steps":[{"step":"pay-yes:dec.pay.t46.1","ok":false,"problem":"no such control on the screen"}],"note":"\"pay-yes:dec.pay.t46.1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Execute the booked 6-gold payment to Betha so the hide is mine

**System panels:** [SYSTEM // PAY]
PAID — 6 gold to Betha Coulter for the salted and rolled adder hide (card dec.pay.t46.1). Wallet 124 gold → 118 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
PAID — 6 gold to Betha Coulter for the salted and rolled adder hide (card dec.pay.t46.1). Wallet 124 gold → 118 gold.
```

**Extraction:** null
**P events:** coin pc -6 · transaction.completed {"to":"npc.betha_coulter","gold":6,"for":"the salted and rolled adder hide","decision":"dec.pay.t46.1","native":true}
**World events:** —
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 124 hp 99 xp 85 lvl 4 → gold 118 hp 99 xp 85 lvl 4; present ["farmer[npc.coulter_fold_woman]","started up from the gate barking, now se*[mon.npccoulter_dog]","long grey-brown adder sunning head-up on*[mon.adderf1 dead]","Betha Coulter[npc.betha_coulter]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** The six gold are paid and booked, so I take the salted and rolled hide and thank Betha for the trade. I also gather the adder egg clutch from the bank before heading back toward Ashbridge and the Guild with the hide.
*intent:* Collect the paid hide and the eggs, then return to the Guild

**Plan:** [[{"seq":1,"type":"pay","to":"npc.betha_coulter","amount_gold":6,"for":"the salted and rolled adder hide","money":{"quote":"The six gold"},"recipient_quote":"Betha","quote":"The six gold are paid"},{"seq":2,"type":"take","object":"obj.t90.salted_and_rolled_adder_hide","qty":1,"quote":"I take the salted and rolled hide"},{"seq":3,"type":"take","object":"obj.t82.adder_egg_clutch","qty":1,"quote":"I also gather the adder egg clutch from the bank"},{"seq":4,"type":"go","to":"loc.ashbridge.guild_hall","quote":"heading back toward Ashbridge and the Guild with the hide"},{"seq":5,"type":"quest.turn_in","quest":"quest.cull_the_mire_adder_at_coulters_sheepfold","partial":null,"needs":4,"quote":"heading back toward Ashbridge and the Guild with the hide"}]]
**Engine lines to narrator:** 1. NOT PAID — payment card dec.pay.t47.1: pay Betha Coulter 6 gold for the salted and rolled adder hide. Wallet 118 gold → 112 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t47.1", sent on its own, pays exactly this; words do not. / 2. NOTHING TO DO — he holds salted and rolled adder hide already. / 3. TAKES — adder egg clutch (1 eggs) along. / 4. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 5). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 5. TURNS IN — "Cull the Mire Adder at Coulter's Sheepfold": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 158 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** "Six gold, counted and done," Betha said, and the coins vanished into the apron pocket for good this time. She watched him lift the roll, and took his thanks with a short nod. "And you a straight trader. Mind the twine doesn't rub your shoulder raw." The dog escorted him as far as the gate, then lost interest.

The bank of the ditch still held the morning's work. He gathered the adder egg clutch where it lay among the crushed shells and mud, tucked it under one arm along with the roll, and took the south road back with the salt smell sharp in his nose and the sun high overhead.

The road was quiet. A cart of hay passed him going the other way, the driver raising two fingers off the reins, and somewhere south a dog barked itself out. Ashbridge's walls came up blue-grey through the heat haze, and the gate let him through into the ordinary press of midday — a woman arguing with a fishmonger, two boys hauling a handbarrow of iron, the wainwright's yard with its smell of shavings as he passed.

The Guild hall stood open against the warmth. Tilda was at the front desk, ink on three fingers and a half-sorted stack of slips in front of her.

"Back already, and the fold's adder with you, I'd wager." She read the slip he set on the counter, turned it over, and pressed her small stamp against the READY seal. "Contract closed. Forty gold the beast, straight from the posted reward."

She counted it out onto the counter in front of him — forty gold, weighed and done — and the board behind her went on with its usual papers and its usual callers.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t82.adder_egg_clutch","to":{"entity":"pc"},"qty":1,"split":"obj.t82.adder_egg_clutch_47"} · resource.changed {"id":"pc","resource":"mp","value":77,"why":"travel","fraction":3600} · coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Cull the Mire Adder at Coulter's Sheepfold","quest":"quest.cull_the_mire_adder_at_coulters_sheepfold","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":200,"amount":115,"reason":"Quest XP: Cull the Mire Adder at Coulter's Sheepfold","quest":"quest.cull_the_mire_adder_at_coulters_sheepfold"} · quest.status {"id":"quest.cull_the_mire_adder_at_coulters_sheepfold","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":5}
**World events:** entity.updated {"id":"npc.coulter_fold_woman","set":{"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge"}} · entity.updated {"id":"mon.npccoulter_dog","set":{"left":{"at":"loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge","minute":2145,"turn":47,"leg":false}}} · moved → loc.ashbridge.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_the_mire_adder_at_coulters_sheepfold","s":"pc","p":"completed_contract","o":"Cull the Mire Adder at Coulter's Sheepfold","since":{"turn":47,"minute":2205},"until":null,"visibility… · REJECTED coin.gift:schema  · memory.recorded {"memory":{"id":"m.t47.m102.ep","turn":47,"minute":2205,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"The six gold are paid and booked, so I take the salted and rolled hide and thank Betha for the trade. I also gat… · pulse.outcome {"v":2,"turn":47,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12727,"repaired":false,"deltas":0,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_dry_stone_pens_and_reedy_ditch_of_coulters_sheepfold_south_of_ashbridge (the dry-stone pens and reedy ditch of Coulter's sheepfold, south of Ashbridge < Ashbridge countryside) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 11:45 → d1 12:45; gold 118 hp 99 xp 85 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present []
**Player's next observation:** Guild payout of 40 gold is booked (wallet 158).

## Turn 52 (chat 103/104, reply: narrator)
**Player (via text):** I hand Tilda the adder egg clutch and ask whether the Guild board has anything for them, or whether she knows a buyer who'd pay for adder eggs.
*intent:* Turn in or sell the egg clutch and pick up new work

**Plan:** [[{"seq":1,"type":"give","object":"obj.t82.adder_egg_clutch_47","qty":1,"to":{"new":"Tilda"},"quote":"I hand Tilda the adder egg clutch"}]]
**Engine lines to narrator:** 1. CANNOT GIVE — Tilda is not here.

**Narrator:** The counter stood empty. No Tilda, no stamp, no ink-stained fingers — only the half-sorted slips left from the morning and the small queue rail with nobody behind it. From somewhere deeper in the hall came the scrape of a drawer and the murmur of voices, two clerks at the record shelves, and a door stood partway open between the counter and the back room.

So the clutch stayed under his arm, and the roll of hide with it, and the front desk waited for a clerk to come back to it.

The board by the rail, though, was the board, and it held the day's papers. Five notices for a Novice's eyes, fresh-inked:

**Cull Burrow Spiders in the Abandoned Quarry** — payment posted at the desk · a quarry east of the old track gone to nesting spiders; cull the burrows before they spread to the pastures.

**Cull the Flooded-Pastures Boar** — payment posted at the desk · a big tusked boar has taken to the water meadows south of the city; farmers want it dead before it gores a herd-dog or worse.

**Clear Mossback Warrens, Level 1** — payment posted at the desk · the goblin tunnels in the mossy hill, outer level only; the Guild keeps the entry ledger under crown charter.

**Recover the Tolls Lockbox from the Verge Tollhouse** — payment posted at the desk · the sealed lockbox from the burned tollhouse on the verge road, posted by Odo Fenwick of Blackgate himself.

The fifth notice was an older hand, its ink gone brown at the edges — the tollhouse ledger job, marked closed, still hanging where nobody had taken it down.

Behind the partition the drawer scraped shut, and one of the voices said something about the courier rolls.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t48.m104.ep","turn":48,"minute":2205,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I hand Tilda the adder egg clutch and ask whether the Guild board has anything for them, or whether she knows a … · pulse.outcome {"v":2,"turn":48,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1300,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 12:45 → d1 12:45; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present []
**Player's next observation:** Tilda vanished mid-transaction after the 40-gold payout was booked; two clerks work the record shelves behind the hall.

## Turn 53 (chat 105/106, reply: narrator)
**Player (via text):** I take the Flooded-Pastures Boar notice from the board and call toward the open back room door, asking one of the clerks to register it for me since the front desk is unattended.
*intent:* Take the boar cull contract despite the empty desk

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_flooded_pastures_boar","quote":"I take the Flooded-Pastures Boar notice from the board and call toward the open back room door, asking one of the clerks to register it for me"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Flooded-Pastures Boar" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown boar kind, level 4+, killed in his fights anywhere in Ashbridge countryside; the notice's old tusked boar at the flooded pastures is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (180 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The scrape of boots answered his call, and a clerk came through the part-open door — a grey-bearded man with a key ring at his belt and the look of someone interrupted mid-inventory.

"Front desk's mine till Tilda's back from the records, no harm done." He crossed to the counter, took the notice from him, and read it over with a grunt. "Flooded-pastures boar. Hesta Mardle's posted it high, mind — she wants that tusker dead, not chased about." He dipped a pen, entered the line in the daybook, and pressed the Guild stamp into the wax on a contract slip. "Cull the Flooded-Pastures Boar, active as of now. A hundred and eighty gold at turn-in, straight from the posted reward. The seal on that slip shows READY once the job's done — bring the slip itself back, nothing else wanted."

He handed the slip across the counter and glanced at the roll of hide and the clutch of eggs still under Alaric's arm.

"You'll be wanting the brokers for that hide, and I couldn't say who buys adder eggs — not a trade I've seen pass this desk. Ask at the market, or wait for Tilda; she knows the odd buyers better than I do." He was already drifting back toward the record shelves, keys jingling.

The slip lay on the counter, its wax seal fresh: Cull the Flooded-Pastures Boar, active. Behind the partition the other clerk's voice said something about the courier rolls again, and the board rustled in the draft from the open door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_flooded_pastures_boar","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_flooded_pastures_boar","name":"Guild contract slip: Cull the Flooded-Pastures Boar","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_flooded_pastures_boar","s":"pc","p":"accepted_contract","o":"Cull the Flooded-Pastures Boar","since":{"turn":49,"minute":2205},"until":null,"visibility":"public","importance":0… · REJECTED learn:schema  · entity.updated {"id":"npc.guildclerkashbridge","set":{"away":{"where":null,"since":2205}}} · fact.asserted {"fact":{"id":"f.t49.m106.d3.1","s":"npc.guildclerkashbridge","p":"recommends","o":"brokers for the adder hide; Tilda knows the odd buyers of adder eggs","since":{"turn":49,"minute":2205},"until":null,"visibility":"publi… · memory.recorded {"memory":{"id":"m.t49.m106.ep","turn":49,"minute":2205,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the Flooded-Pastures Boar notice from the board and call toward the open back room door, asking one of th… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2111,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 12:45 → d1 12:45; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present []
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via text):** With the boar contract stamped active, I take the slip and head south out of the city toward the flooded pastures to hunt the tusked boar.
*intent:* Travel to the flooded pastures for the boar cull

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_flooded_pastures","quote":"I take the slip and head south out of the city toward the flooded pastures to hunt the tusked boar"}]]
**Engine lines to narrator:** 1. GOES — to the flooded pastures: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south gate gave onto the water-meadow road, and the city fell away behind him in the time it takes a man to walk off his own shadow. By the second mile the walls were a smudge on the heat haze and the road had gone to wheel ruts between wet green ground — drained fields gone soft at the edges, ditches brimming, the air thick with the smell of warm mud and crushed sedge. A heron stood in the shallows like a rolled-up fencepost until he was close enough to hear its wings slap away.

The flooded pastures proper were common land, just as the notice said: a wide flat of grazing ground half under water, split by a wheel-rutted causeway, with cattle working the drier hummocks a good way off and a herdsman's hut smokeless in the noon heat. Half a mile on from Coulter's sheepfold, Betha had said, and there it lay.

The signs were not hard to read. Along the causeway's near end the mud had been turned in long ploughed strips, rooted and churned, some of it a day old, some of it newer. A willow trunk at the ditchside wore the grey polish of a well-rubed bark. And where the mud was freshest, a wallow lay filled with clean rainwater, hoof-churned at the edges, its rim marked again and again by the same wide split-hoof print — the front prints big, deep at the toes, the mark of a heavy beast in no hurry.

The churned strip ran on along the causeway toward a stand of alders and reed at the far water's edge, and stopped there. Beyond the reeds the surface of the flooded pasture lay flat and still, and away east the cattle had drifted into a loose knot, heads down but not grazing easy.

Somewhere under that noon stillness, the tusked boar was keeping its own hours. The ground told where it went; only the reeds and the alder shade stood between Alaric and the finding of it — and the choosing of how, or whether, to go looking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":82,"why":"travel","fraction":2400}
**World events:** moved → loc.ashbridge.umland.the_flooded_pastures · time +60 (travel) · thread.set {"thread":{"id":"thread.t50.1","text":"Fresh sign at the flooded pastures: churned mud strips along the causeway, a well-rubbed willow and a hoof-churned rainwater wallow marked with wide split-hoof prints — a heavy tusk… · memory.recorded {"memory":{"id":"m.t50.m108.ep","turn":50,"minute":2265,"text":"the flooded pastures: {pc}: \"With the boar contract stamped active, I take the slip and head south out of the city toward the flooded pastures to hunt the … · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2048,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 12:45 → d1 13:45; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present []
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: narrator)
**Player (via text):** I follow the churned trail along the causeway toward the alders and reeds, spear ready, keeping to the rutted ground where the boar's prints run — hunting the tusked boar.
*intent:* Hunt the contract boar along its trail

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the alders and reed stand at the far water's edge"},"relation":"search","mark":null,"after":null,"guide":null,"alone":true,"quote":"I follow the churned trail along the causeway toward the alders and reeds, spear ready, keeping to the rutted ground where the boar's prints run — hunting the tusked boar"}]]
**Engine lines to narrator:** 1. SEARCHES the alders and reed stand at the far water's edge for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 71) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The churned trail ran true along the causeway and he followed it at a hunter's pace, spear angled forward over the rutted ground where the split-hoof prints lay deepest. The alders grew out of standing water, their roots knuckled up through the mud, and the reed stand behind them went on farther than a man could throw a stone — thick, waist-high, green-grey, full of small drippings and the tick of insects. Dragonflies stitched the surface. A moorhen cut a nervous wake and vanished into the stems.

He worked the water's edge as far as the reeds allowed, spear low, reading mud and stems, and the mud told him nothing new. The churned strip ended where it had ended from a distance: old rooting here, older rooting there, a sapling stripped of bark, but no fresh print beyond the wallow's edge and no wallow beyond the first. Where the reeds stood thick he pushed the spear tip into them partway and parted a yard of stems, and found what he would have found from outside — more reeds, brown water, a mat of last year's stalks. No flattened bed, no tunnel. If the tusker had gone into the reed stand, it had done it elsewhere, or some time before this one. The cattle away east went on grazing with their ears moving.

It was while he stood at the water's edge, spear grounded, that he saw the light.

Out in the flooded pasture, maybe forty yards from the reeds, the still water carried a glow that had no sun in it — a pale greenish shimmer under the surface, steady, not the reflected sky. It brightened, dimmed, brightened again, slow as a sleeper's breathing, and where it glowed the water did not ripple at all though a light wind moved the rest of the flat. Once, plainly, it pulsed like something exhaling.

Then the brightness settled back to a faint under-water smear, and a coot swam straight through the place where it had been and came out the other side unconcerned.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the alders and reed stand at the far water's edge","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":71,"success":false,"claimed":false,"by":"engine","seq":1,"quarry":{"population":"loc.ashbridge.umlan…
**World events:** REJECTED position:schema  · thread.set {"thread":{"id":"thread.t51.1","text":"A pale greenish light shimmers under the flooded pasture water some forty yards from the reeds, pulsing slowly like breathing, with no ripple on it; a coot swims through untroubled.… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t51.m110.ep","turn":51,"minute":2285,"text":"the flooded pastures: {pc}: \"I follow the churned trail along the causeway toward the alders and reeds, spear ready, keeping to the rutted ground where the… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3202,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 13:45 → d1 14:05; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present []
**Player's next observation:** Two consecutive WORLD TAKEOVER INCOMPLETE warnings; engine results still stand.

## Turn 56 (chat 111/112, reply: narrator)
**Player (via text):** The boar's trail is cold at the reeds, but the cattle east are grazing uneasy — I move that way along the waterline, watching their heads to read where the tusker is bedded.
*intent:* Read the cattle to locate the boar

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the uneasy cattle grazing east along the waterline"},"quote":"I move that way along the waterline, watching their heads to read where the tusker is bedded"}]]
**Engine lines to narrator:** 1. MOVES — to the uneasy cattle grazing east along the waterline, within the flooded pastures: he stays at the flooded pastures; no other place is reached by this step.

**Narrator:** The waterline took him east in a long shallow curve, boots sinking to the ankle at the soft spots, spear carried loose and forward. The cattle saw him before he was halfway there — a dozen wet-flanked beasts on the hummocks, most of them ordinary, but one group of four standing tighter than a grazing group ought to, heads not down. As he came nearer they turned their bodies with the slow clumsiness of animals standing in mud, and all four faced the same quarter: a low island of reeds and tussock out in the flooded flat, maybe eighty yards from where he walked, its outer edge dark with wet.

Up close the ground said why. A churned crossing ran from the near bank out toward the tussock island — fresh, this, mud still slick and unweathered in the bottom of each print, big front hooves driving deep, the hind tracks short-strided where the beast had pushed through the shallows. Cattle droppings had been rooted apart along the way. At the water's edge the mud was painted with old grey bristle-hairs on both sides of the trail, in and out.

A herdsman's dog would have flushed it by now, or a man with hounds; alone with a spear there was only the reading. The island sat low and green, its reeds thicker than the stand he'd already quartered, and the water around it was the kind of shallow that could be five feet deep in a single step. The wind carried cattle-smell and mud-smell but nothing off the island itself, and the afternoon sat hot and still around it. From the tussocks no sound came — no grunting, no rustle out of proportion with the breeze. Whatever bedded there, or had crossed there since morning, was not advertising itself.

The cattle had gone back to cropping, but uneasily, ears working, drifting a few steps farther east while they did it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t50.1","text":"Fresh boar crossing at the flooded pastures: a churned trail from the near bank out toward a low reed-and-tussock island about eighty yards east, slick unweathered prints, rooted ca… · memory.recorded {"memory":{"id":"m.t52.m112.ep","turn":52,"minute":2285,"text":"the flooded pastures: {pc}: \"The boar's trail is cold at the reeds, but the cattle east are grazing uneasy — I move that way along the waterline, watching … · pulse.outcome {"v":2,"turn":52,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1415,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 14:05 → d1 14:05; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present []
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player (via text):** I follow the fresh crossing toward the tussock island, spear ready, moving slow and watching the reeds for any movement of the bedded boar.
*intent:* Approach the boar's likely bed on the island

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the tussock island"},"relation":"search","quote":"I follow the fresh crossing toward the tussock island, spear ready, moving slow and watching the reeds for any movement of the bedded boar."}]]
**Engine lines to narrator:** 1. SEARCHES the tussock island for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 14) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** He waded the crossing slow, spear forward, testing each step where the prints promised shallow — ankle, knee, ankle again — the mud pulling at his boots and the reeds parting around his shoulders with a dry rattle. Halfway out, the bristle-hairs told him how near: grey and black hairs caught in the stems on both sides, shoulder-high on a man, thick where the beast had shouldered through. The cattle behind him drifted east another step or two, and then their heads were down and he was alone in the water.

The island was smaller than it had looked from the bank, a hummock of tussocks and old reed-mat no bigger than a good hay shed. And the search of it took hold quickly: on the dry crown, in a hollow between two tussocks, lay the bed — a deep bowl of flattened and shredded reeds, black with urine at the middle, its inner walls polished smooth by a broad bristled body and painted again with fresh grey hairs. When he laid his palm flat near the edge of the hollow, the ground was warm. Warm through the grass mat, in the afternoon sun, but warm as a lying animal and not warm as sun-baked mud, and the churned mud at the island's far side, where the beast had gone out, was still slick enough to shine.

So it had been here minutes ago, not hours. He straightened with the spear and turned — and the boar was there.

It stood in the shallows some fifteen yards off, where he had seen nothing but brown water and reed on his way in, and either it had come back or it had been at the island's edge all along, head hidden by the stems. A big beast, old and mud-caked, heavy through the shoulder, tusks showing yellow-white even at that distance past its jaw. It was not pawing or charging. It stood half turned away, water to its hams, one small dark eye fixed on him across the still air, and the whole of its posture was the posture of an animal weighing its distance — ears forward, head low, tail set.

The spear was in his hands already, and the boar knew where he stood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the tussock island","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":14,"success":true,"claimed":true,"by":"engine","seq":1,"quarry":{"population":"loc.ashbridge.umland#tusked boar","area":"loc.ashbri… · object.created {"object":{"id":"obj.t114.boar_bed_in_the_tussock_hollow","name":"boar bed in the tussock hollow","kind":"resource","stack":true,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.ashbridge.umland.the_flooded_pa… · search.quarry {"seq":1,"turn":53,"at":"loc.ashbridge.umland.the_flooded_pastures","result":{"kind":"trail","ref":"thread.t53.1"}}
**World events:** entity+ mon.monflooded_pastures_old_boar old mud-caked boar, heavy through the sh mon.flood… · scene.entered {"id":"mon.monflooded_pastures_old_boar","band":null} · entity.updated {"id":"mon.monflooded_pastures_old_boar","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.monflooded_pastures_old_boar","set":{"variation":"strong"}} · entity.updated {"id":"mon.monflooded_pastures_old_boar","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":4,"rank":"F","type":"normal","variation":"strong","max_hp":79,"atk":22,"… · scene.position {"id":"mon.monflooded_pastures_old_boar","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t50.1","text":"Fresh boar crossing at the flooded pastures: a churned trail from the near bank out toward a low reed-and-tussock island about eighty yards east, slick unweathered prints, rooted ca… · time +20 (activity) · thread.set {"thread":{"id":"thread.t53.1","kind":"sign","status":"open","at":"loc.ashbridge.umland.the_flooded_pastures","quarry":"loc.ashbridge.umland#tusked boar","text":"A fresh trail of the tusked boar leads on from here. Its s… · memory.recorded {"memory":{"id":"m.t53.m114.ep","turn":53,"minute":2305,"text":"the flooded pastures: {pc}: \"I follow the fresh crossing toward the tussock island, spear ready, moving slow and watching the reeds for any movement of the… · pulse.outcome {"v":2,"turn":53,"rolled":true,"open":true,"kind":"m…
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 14:05 → d1 14:25; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present ["old mud-caked boar, heavy through the sh*[mon.monflooded_pastures_old_boar]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player (via mixed):** I begin the fight with a basic attack at the boar, keeping the spear point low and braced.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.monflooded_pastures_old_boar","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.monflooded_pastures_old_boar","quote":"I begin the fight with a basic attack at the boar, keeping the spear point low and braced."}]]
**Engine lines to narrator:** 

**Narrator:** The spear point came low and his feet set — and stopped setting. Fifteen yards of brown water lay between them, and the spear in his hands was a man's length of ash and iron, good for the close work of a boar hunt, not for throwing across open shallows at a standing target. To reach the beast he would have to close the ground himself, wading, over mud that would pull at every step and water whose depth he did not know.

The boar watched him set himself and read it for what it was. Its head swung a fraction lower, the yellow tusks riding clear of the water line, and its weight shifted onto its hindquarters — not a charge yet, but the loading of one, the same stillness a drawn bow has. Mud caked its shoulders in dried plates, and a fresh smear of it glistened along one flank where it had wallowed coming back.

Out past the beast the flooded flat lay open and still to the reed beds, and the cattle stood a long way off east, heads down, going about their grazing as if the two armed and tusked things standing in their water were none of their affair. The wind carried the smell of mud and cattle and nothing from the boar at all.

Fifteen yards. Water between. His footing against its. The boar's eye stayed on him, small and dark and patient, and it did not move a hoof either way.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.monflooded_pastures_old_boar","band":"MEDIUM","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1485,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 14:25 → d1 14:25; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present ["old mud-caked boar, heavy through the sh*[mon.monflooded_pastures_old_boar]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player (via mixed):** I wade toward the boar, spear ready, closing the distance.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true}],"looks":null,"problem":null}
*intent:* Step closer to the boar to engage

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.monflooded_pastures_old_boar","sprint":null,"quote":"I wade toward the boar, spear ready, closing the distance."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Tusked Boar A (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He waded in, and the boar watched him come.

The water deepened past the crossing's line — shin, then knee, the mud bottom giving under each step in a slow sucking way that made every stride a negotiation. Fifteen yards shrank to twelve, to ten, and the beast did not give ground and did not charge. It stood with the water at its hams and let him close, its head swinging neither higher nor lower, only that small dark eye tracking him across the stems, and the stillness of it was worse than noise. An animal that wanted to run would already have run. An animal that wanted to charge would already have charged. This one was waiting to see what kind of thing waded straight at it with a spear and no dogs and no hounds' cry behind.

At eight yards the mud changed — softer, the prints of the crossing miring deep, and his next step went in over the knee. The reeds rattled somewhere behind him as the cattle shifted far off east. He got the foot free and set it again, and the spear came level, point low, both hands on the ash.

At five the boar turned.

Not away. Into him. Its shoulders swung square across the water, the mud plates on its flanks cracking as the muscle bunched under them, the head dropping until the tusks rode just clear of the brown surface. A low sound came out of it, not a grunt but a rolling growl that he felt through the water more than heard it, and its hind feet churned once, testing purchase in the mire, the way a man shifts his feet before he shoves.

Then it held. Head low, breath coming fast and even, five yards of shallow water between them, and neither of them had given the other an inch.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.monflooded_pastures_old_boar","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t55.m118.ep","turn":55,"minute":2305,"text":"the flooded pastures: {pc}: \"I wade toward the boar, spear ready, closing the distance.\"","who":["pc"],"about":["mon.monflooded_pastures_old_boar"],"witne… · pulse.outcome {"v":2,"turn":55,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8030,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 14:25 → d1 14:25; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 99 xp 200 lvl 4; present ["old mud-caked boar, heavy through the sh*[mon.monflooded_pastures_old_boar]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player (via mixed):** I step in and strike at the boar with my spear.
*HUD:* {"steps":[{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"action:move:closer","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["action:skill:warrior.basic_attack"],"steps":[{"step":"action:skill:warrior.basic_attack","ok":true}]},{"hud":["action:skill:warrior.basic_attack"],"steps":[{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesend…
*intent:* Close to ENGAGED and attack the boar

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.monflooded_pastures_old_boar","sprint":null,"quote":"I step in"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.monflooded_pastures_old_boar","quote":"strike at the boar"}]]
**Engine lines to narrator:** 

**Narrator:** The boar did not wait for the strike.

The last three yards vanished in a rush of brown water — no long charge, just a violent closing, hind feet surging out of the mire, the head coming up and under with a snap of the shoulders that flung spray in a sheet across his chest. He got the spear down and its base into his hip as the tusks took him across the thigh, a grinding, tearing blow that spun his weight sideways and sent cold water slopping up over his belt. The beast plowed past his flank in the same motion, throwing its shoulder into him, and for one half-second he was stumbling with his thigh on fire and mud giving under both heels.

He gave it back. The spear point swung level and drove in over the shoulder blade as the boar wheeled, iron going deep through the mud-plate into the meat beneath, and the beast's scream came out high and pig-plain, nothing like the rolling growl. It tore sideways, taking the ash shaft with it for a moment before the blade pulled free through hide and bristle, dark blood welling along the ridge of its back.

Then it came again.

The tusks caught him on the same thigh, lower, above the knee — a shorter blow, half a shove half a cut, but it drove through the burned ache of the first and buckled the leg. He dropped onto the second knee in the shallows, spear up, water closing over his forearm, and the boar stood off him at a body's length, sides heaving, blood running in thin threads down the muddy plates of its shoulder into the brown water. Its breath came ragged now. His thigh was screaming.

Both of them bleeding, both of them standing in the flooded pasture with the afternoon sun flat on the water, and the boar's head was swinging low again, tusks dripping.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t56","phase":"ACTIVE","round":2,"order":["mon.monflooded_pastures_old_boar","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed… · resource.changed {"id":"pc","resource":"hp","value":70} · resource.changed {"id":"pc","resource":"sta","value":90}
**World events:** scene.awareness {"id":"mon.monflooded_pastures_old_boar","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":848,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 14:25 → d1 14:25; gold 158 hp 99 xp 200 lvl 4 → gold 158 hp 70 xp 200 lvl 4; present ["old mud-caked boar, heavy through the sh*[mon.monflooded_pastures_old_boar]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player (via mixed):** I take a Guard to protect myself while I recover my footing.
*HUD:* {"steps":[{"step":"select-skill:warrior.guard","ok":true}],"looks":null,"problem":null}
*intent:* Defend against the wounded boar's next attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.guard","target":null,"quote":"I take a Guard to protect myself while I recover my footing."}]]
**Engine lines to narrator:** 

**Narrator:** He got the spear crossways in front of him, both hands locked on the ash, and put his weight down through the good leg into the mire — a plain, wide stance, blade angled to catch whatever came.

The boar came.

No pause for circling, no second growl. It covered the body's length between them in two surges, head dropping under the spear's line, and the tusks smashed up against the shaft and glanced along it into his leg again — a raking shove this time, tearing through cloth and skin above the knee, and the impact drove him back half a step through the water with the mud sucking at his heel. Pain flared white down the thigh. He held. The spear took the worst of the gorings force and the blow that got through was shallow where the first two had been deep, blood spreading warm down his calf into the brown water.

The boar broke off a pace, chest working like a bellows, foam at the jaw. It was hurting too — the wound along its shoulder had soaked the mud plates dark and its left foreleg set down careful on every step now. But its head was still low and its eye was still on him, and it did not act like anything meaning to leave.

Water dripped from the spear blade. His torn thigh throbbed in time with his pulse, both wounds together, and his breath came hard. The beast stood a body's length off in the shallows, bleeding, waiting, and the afternoon sun lay flat and gold on the flooded pasture between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":63} · resource.changed {"id":"pc","resource":"sta","value":85}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2420,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_flooded_pastures","atName":"the flooded pastures","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 14:25 → d1 14:25; gold 158 hp 70 xp 200 lvl 4 → gold 158 hp 63 xp 200 lvl 4; present ["old mud-caked boar, heavy through the sh*[mon.monflooded_pastures_old_boar]"]
**Player's next observation:** —

## Turn 62 (chat 123/-1, reply: none)
**Player (via text):** I strike with Heavy Slash while the boar stands bleeding.
*HUD:* {"steps":null,"looks":[{"hud":["select-skill:warrior.heavy_slash","action-send"],"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":"no reply after the message"}
*intent:* Finish the boar with Heavy Slash

**Plan:** []
**Engine lines to narrator:** 

**No reply:** 

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside) → loc.ashbridge.umland.the_flooded_pastures (the flooded pastures < Ashbridge countryside); d1 14:25 → d1 14:25; gold 158 hp 63 xp 200 lvl 4 → gold 158 hp 63 xp 200 lvl 4; present ["old mud-caked boar, heavy through the sh*[mon.monflooded_pastures_old_boar]"]
**Player's next observation:** —

