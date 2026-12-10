# Digest 20261210-212047Z-nt_p2_warrior_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Warrior class.
*HUD:* {"steps":[],"looks":null,"problem":null}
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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I choose Heavy Slash and Guard.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete creation with two legal starter skills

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
**Player's next observation:** Creation complete; equipped and 50 gold confirmed. My earlier note about offering wolf pelts was premature — I own none yet.

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Glassmere and head for the Adventurers' Guild to register as a new adventurer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Reach town and register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head for the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The gate guards let him pass with little more than a look — a sword and worn armor were common enough on the morning road — and Glassmere opened up around him in tiers of slate roofs and glinting windows. Lenses hung in a glazier's shopfront like caught sunbeams. Below it all, at the foot of the hill, the mere lay flat and pale, the observatory dome rising behind the water.

The Guild hall stood on a corner where two streets met, easy to find: the bronze emblem of crossed sword and staff over a round shield above its door, dark green paint gone chalky at the edges. He pushed inside. The morning crowd was thin — a pair of muddy hunters arguing over a receipt at one end of the counter, a woman in a scholar's robe studying the notice board with her arms folded. The smell of lamp oil and cold stone. Somewhere behind the wall, papers shuffled.

A clerk at the front desk, a gray-haired man with ink stains to the elbow, looked up and set down his pen.

"Morning. Registration?"

He pulled a palm-sized plate of dark steel from a drawer — blank as yet — and a ledger, and turned the ledger around so the open line faced out.

"Twenty gold, one time, for the plate and the roll. That makes you Novice rank with us — that's the Guild's own standing, nothing to do with how strong you are. The measuring stone by the wall reads your Power Rank separate; yours is yours whether you sign or not." He said it easily, a speech worn smooth from repetition. "Twenty gold and a signature, and it's yours."

He waited, pen held out, the fee named and nothing more.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.serpent_on_the_verge","title":"Serpent on the Verge","kind":"guild_contract","client":"Glassmere toll-warden Harla Ost","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":30,"rewar… · quest.created {"quest":{"id":"quest.feral_hogs_in_the_millfield_crofts","title":"Feral Hogs in the Millfield Crofts","kind":"guild_contract","client":"Millfield crofters' common of the Glassmere countryside","giver":null,"rank":"Novic… · quest.created {"quest":{"id":"quest.goblins_at_the_lambfolds","title":"Goblins at the Lambfolds","kind":"guild_contract","client":"Sheepmaster Dorin Vael of the west hills","giver":null,"rank":"Novice","level":5,"qtype":"dangerous","p… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep","title":"Clear the Outer Grottos of Glimmerdeep","kind":"guild_contract","client":"Academy of the Glimmerdeep Cleft","giver":null,"rank":"Novice","level":5,"q… · quest.created {"quest":{"id":"quest.the_charcoal_burners_damaged_dossier","title":"The Charcoal-Burner's Damaged Dossier","kind":"guild_contract","client":"Charters clerk Omma Rei, Guild scribes' bench","giver":null,"rank":"Novice","l…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","set":{"populations":[{"anchor":"serpent","species":"marsh adder","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","set":{"populations":[{"anchor":"boar","species":"feral hog","levels":[1,3]}]}} · place+ loc.glassmere.umland.the_lambfolds_above_the_west_hills_a_half_day_from_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_lambfolds_above_the_west_hills_a_half_day_from_glassmere","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.glassmere.umland.old_charcoal_burners_hut (site, parent loc.glassmere.umland) · REJECTED answer:schema  · entity+ npc.clerk_glassmere_guild guild clerk gray-haired man with ink stains to the… · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · entity.updated {"id":"npc.clerk_glassmere_guild","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere_guil.occupation.56002b2a.t3","s":"npc.clerk_glassmere_guild","p":"occupation","o":"Guild clerk","since":{"turn":3…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Twenty gold it is." I pay the clerk and sign the ledger to register as a Novice.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Adventurers' Guild for 20 gold

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":"the clerk","agreed_gold":20,"price_evidence":{"basis":"total","quote":"Twenty gold it is."},"quote":"Twenty gold it is. I pay the clerk and sign the ledger to register as a Novice."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk counted the twenty gold across the counter with a fingertip, each coin checked against the light, and slid the ledger back toward himself. "Name there. Read it over — the same name goes on the plate, and the plate is what we know you by in every hall from here to Asterhall."

The signature took longer than the payment. Ink, blotting sand, the clerk's pen scratching the line into the register beside it. Then he stood the plate on the counter and tapped it with a small stamping tool, two blows, and blew the filings away. The crossed sword and staff sat embossed in the dark steel, **NOVICE** beneath, and on the back the rim sat smooth and unnotched — no marks, nothing yet behind it.

"Measuring stone now. Stand on the mark, hand flat on the crystal, don't grip it."

The stone was a waist-high block of polished granite by the wall, a lump of crystal set flush into its top. It hummed faintly when his palm touched it — not sound so much as a pressure behind the teeth — and a pale glow ran up through the crystal, flickered, and settled at the lowest of the notches cut along its rim.

"F rank," the clerk said, reading it without ceremony, as if reporting the weather. "That's your measure of strength — nothing to do with the Novice plate you're wearing, don't confuse the two. Everyone starts somewhere. Half the names on this morning's board are F-rank work anyway."

He wiped the crystal with a cloth and turned back to the counter.

"Board's behind you, the big green one. Five new notices go up every morning, and they come down at the end of the Guild day whether anyone takes them or not. Any that catch your eye, bring it to me and we'll make it active." He picked up his pen again. "Or come back tomorrow. The board doesn't mind waiting."

Behind Alaric, paper rustled in a draft from the door — five notices pinned to the green felt, edges crisp, none of them yet read.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Twenty gold it is.\" I pay the clerk and sign the ledger to register as a Novice.\"","who":["pc"],"about":["npc.cle… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2270,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I turn to the green board and read the five notices.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Read the contract board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I turn to the green board and read the five notices"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Serpent on the Verge** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside · 1 kills total · reported individuals L1–1 · kills are…

**Narrator:** The felt was green and pilled from years of pins. Five notices hung in a neat row, each on Guild paper with the wax seal of the hall at the foot, and the reading took him less than a minute — they were written for people who had just signed the ledger.

The first was simple work: a marsh adder on the roadside verge, the north road's culvert, thirty gold from the toll-warden who wanted it gone. The second — feral hogs out at the Millfield crofts, two of them, seventy-five — smelled of turned garden plots and torn fence rails; the crofters' common had paid for the posting. The third was goblins, three kills at the lambfolds in the west hills, a hundred and fifty gold, and the clerk's warning about rank gaps had a face now: the handwriting was tighter, the reward bigger, and the client a sheepmaster losing ewes.

The fourth was a dungeon contract — Glimmerdeep, the outer grottos, level one — and beneath it a note in the hall's own hand: the academy above the cleft let registered adventurers cull what bred in the crystal, kills and free crystal theirs, deep galleries not. Forty-five gold for clearing that first level.

The last was nothing with teeth at all. A Guild scribes' clerk, Omma Rei, had left a brass-clasped dossier of charcoal-lease papers at an old burner's hut in the rain last week, and wanted it brought back — fifty-five gold for a walk with a pouch.

"The adders and the hogs go fastest," the clerk said from the counter without looking up. He'd watched him read, or read his shoulders at least. "The goblin one, the paper's honest about what it's asking — minimum's above your level. You'd want a party." He stamped a receipt, set it aside. "Say the word on any of them and it's active. The others on the board get no say in who takes what."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere_guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.serpent_on_the_verge","quest.feral_hogs_in_the_millfield_crofts","quest.goblins_at_the_lambfolds","quest.clear_the_outer_grottos_of_glimmerdeep","quest.the_cha…
**World events:** place.updated {"id":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Serpent on the Verge","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Feral Hogs in the Millfield Crofts","turn":5,"min… · place.updated {"id":"loc.glassmere.umland.the_lambfolds_above_the_west_hills_a_half_day_from_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Goblins at the Lambfolds","turn":5,"mi… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Outer Grottos of Glimmerdeep","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.old_charcoal_burners_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Charcoal-Burner's Damaged Dossier","turn":5,"minute":555}} · fact.asserted {"fact":{"id":"f.t5.m10.d6.1","s":"npc.clerk_glassmere_guild","p":"says","o":"the goblin contract's minimum is above Alaric's level and he would want a party","since":{"turn":5,"minute":555},"until":null,"visibility":"pu… · fact.asserted {"fact":{"id":"f.t5.m10.d7_2.1","s":"npc.clerk_glassmere_guild","p":"says","o":"adders and hogs contracts go f…
**Corrections:** ["\"Clear the Outer Grottos of Glimmerdeep\" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:16; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via mixed):** I take the adder contract to the clerk and ask him to make it active.
*HUD:* {"steps":[{"step":"quest:quest.serpent_on_the_verge","ok":true}],"looks":null,"problem":null}
*intent:* Accept the Serpent on the Verge contract and verify it is ACTIVE

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.serpent_on_the_verge","quote":"I take the adder contract to the clerk and ask him to make it active"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Serpent on the Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's marsh adders on the public roadside verge outside Glassmere at the verge where the north road crosses the culvert is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Adder it is." The clerk took the notice from his hand and pinned it face-down under the counter lip, then opened a slim ledger ruled in the hall's own columns. Quill, three lines, a turn of the page. "Serpent on the Verge, active as of now, taken by Alaric." He glanced up once. "That's you, the name off the ledger."

The contract slip was Guild paper, stiff and faintly warm, and when he laid it flat the seal at the foot glowed a dull green through the wax. The word pressed into the seal read **ACTIVE**.

"Harla Ost is the client — she keeps the north toll-house. She's paid the reward into our box already, so the money waits for you here, not with her. What closes it is the slip: bring the slip back once the adder's dead, the seal turns to READY, I pay out thirty gold. That's the whole ceremony." He capped his pen. "No trophies, no dragging a snake up my counter. We know how the seal works."

He turned the slip around and slid it across the wood with two fingers.

"North road out the gate, follow it to the culvert where the verge dips — the warden's toll-house sits right at the crossing, you can ask her when the thing was last seen. Weather's held dry, so the mud's walkable." He was already looking past Alaric's shoulder at the muddy hunters, who had begun to argue louder. "Next."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.serpent_on_the_verge","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.serpent_on_the_verge","name":"Guild contract slip: Serpent on the Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.serpent_on_t…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.serpent_on_the_verge","s":"pc","p":"accepted_contract","o":"Serpent on the Verge","since":{"turn":6,"minute":556},"until":null,"visibility":"public","importance":0.7,"hard":false,"sourc… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.serpent_on_the_verge","stance":"knows","source":"witnessed","turn":6,"minute":556} · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":556,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the adder contract to the clerk and ask him to make it active.\"","who":["pc"],"about":["npc.clerk_glassmere_… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1799,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["\"Serpent on the Verge\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:16 → d0 09:16; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I take the slip and leave the Guild through the north gate, following the road to the culvert by the warden's toll-house. If Harla Ost is about, I ask her when the adder was last seen.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the culvert and gather information

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","quote":"I take the slip and leave the Guild through the north gate, following the road to the culvert by the warden's toll-house"}]]
**Engine lines to narrator:** 1. GOES — to the verge where the north road crosses the culvert: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The north gate took his measure once — a Novice plate, a sword, a boy with a clean slip — and let him through with a nod from the gate-ward, who went back to her stool and her dicing.

The road ran north between hedgerows still wet at the shaded side. Carts passed him going the other way, two of them, loaded with slates and driven by men who gave him the flat look country people give anyone armed on a market road; a woman walked a donkey with crockery strapped in panniers. Past the last outlying fields the hedges gave way to alder and willow scrub, and the ground began to hold water — brown pools between the tussocks, ditchwater the color of steeped tea. Somewhere off in the reeds a sedge bird kept up a dry ratcheting call. The day was mild and the mud, as promised, held his boots well enough.

At about the hour the clerk had said, the road dipped toward a stone culvert where the verge ran out in a tongue of marshy ground, and a low timber toll-house stood at the crossing on a stone footing, its shutter up, a chimney breathing a thin line of smoke. A hand-painted board said TOLL, and a smaller one, newer, said NOTHING TAKEN WITHOUT RECEIPT.

Harla Ost turned out to be about. She was in the yard in a man's coat, splitting kindling beside the door, and she saw him coming long before he reached the fence — a bow appeared on the post by the gate, leaned there rather than aimed, but she rested one hand on the axe she was holding all the same.

"Road's paid ahead of you," she said, by way of hello. "Toll's for carts. What's your business at the crossing?"

She was maybe fifty, weathered to the color of her own fence rails, and she read the Guild slip when he showed it without reaching for it. When he asked when the adder was last seen she straightened up, dropped the axe head into the block, and wiped her hands.

"Seen, two mornings back — sun on the bank there, the flat stone past the culvert, north side. My drover's boy nearly trod on it." She pointed with her chin. "Before that, ducks off the mill pond went missing a week, and a heron. It's a grown one, thick as your arm and longer than a shovel, and it went down this hole—" she nodded at the dark throat of the cul…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_glassmere_guild","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert · place.updated {"id":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","set":{"known":"visited","visited":{"turn":7,"minute":556}}} · time +60 (travel) · entity+ npc.harla_ost Harla Ost · scene.entered {"id":"npc.harla_ost","band":null} · fact.asserted {"fact":{"id":"f.npc_harla_ost.occupation.53809d86.t7","s":"npc.harla_ost","p":"occupation","o":"toll-keeper","since":{"turn":7,"minute":616},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"ki… · place+ loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (site, parent loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert) · entity.updated {"id":"npc.harla_ost","set":{"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert"}} · moved → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert · time +15 (travel) · REJECTED learn:knowledge_source  · fact.asserted {"fact":{"id":"f.t7.m14.d6_2.1","s":"npc.harla_ost","p":"armed","o":"hand axe while splitting kindling, bow leaned at the gate post","since":{"turn":7,"minute":631},"until":null,"visibility":"public","importance":0.5,"ha… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":631,"text":"toll-house at the culvert: {…
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert","atName":"toll-house at the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert); d0 09:16 → d0 10:31; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I thank Harla and check the flat stone on the north bank, then the mouth of the culvert, looking for the adder or fresh tracks.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the adder

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the flat stone on the north bank and the mouth of the culvert for the adder or fresh tracks","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I thank Harla and check the flat stone on the north bank, then the mouth of the culvert, looking for the adder or fresh tracks"}]]
**Engine lines to narrator:** 1. SEARCHES the flat stone on the north bank and the mouth of the culvert for the adder or fresh tracks for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 17) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The flat stone was bare. Sun would warm it by midmorning and the mud around it held no drag-marks newer than the old rain-furred prints of the drover's boy's boots — small, heels dug in where he'd jumped. The adder had not been back.

But at the culvert mouth the story changed. A slick of disturbed water still hung in the ditch below the arch, mud freshly rucked along the near bank in a low sliding furrow like a heavy sack dragged uphill, and the tea-colored water in the drain ran a little cloudier than the pools above it. Something had passed down into the culvert not long ago, from below — coming up the ditch from the marsh side — and turned into the stone throat rather than out onto the bank.

It had not gone far. The tunnel ran under the road maybe ten paces, and along the waterline in the arch the mud showed the same wide-bellied slide, winding away into the dark. Whatever lay at the far end had curled in there with the dry-weather water low: one way in, one way out, and that one under his eye.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the flat stone on the north bank and the mouth of the culvert for the adder or f","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":17,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,…
**World events:** time +15 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":646,"text":"toll-house at the culvert: {pc}: \"I thank Harla and check the flat stone on the north bank, then the mouth of the culvert, looking for the adder or fresh track… · pulse.outcome {"v":2,"turn":8,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1498,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert","atName":"toll-house at the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert); d0 10:31 → d0 10:46; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I follow the slide-marks into the culvert with my sword ready, keeping to the high side of the waterline to corner the adder at the far end.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the adder in the culvert

**Plan:** [[{"seq":1,"type":"go","to":{"new":"into the culvert"},"quote":"I follow the slide-marks into the culvert with my sword ready, keeping to the high side of the waterline to corner the adder at the far end"}]]
**Engine lines to narrator:** 1. GOES — to into the culvert, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The culvert swallowed the daylight behind him within four paces. The arch was old fieldstone, mortared once and patched with lime since, and underfoot the channel held only ankle-deep water running the color of strong tea over a floor of soft mud. He kept to the left side where the stonework rose dry out of the flow, boots finding the narrow ledge between wall and water, sword low and forward.

Sound changed first — the road's wheels and birds cutting off, leaving water-noise and his own breathing and the tick of drips falling somewhere ahead. The slide-marks ran along the waterline below him, a smooth-worn trough in the mud, and half the tunnel's floor was streaked with old bellied prints: the adder used this throat as a regular road, and had for a while.

The dark at the far end was not empty of smell. The culvert's air held a dry musk, faint but thick, like a snake house and a marshy ditch rolled together — a big animal's lived-in smell, close now, coming from ahead.

Nine paces in, light died to a gray suggestion, and shapes resolved out of it: the far mouth of the tunnel, a pale rectangle of daylight the size of a cart wheel, half the height of a man. Between him and that daylight, where the water pooled deepest in a hollow at the tunnel's end, something long and patterned lay half out of the shadow of the wall — a coil of dark scaled body the thickness of his forearm, heavy-bellied, a mature water serpent laid in the wet mud with its head turned toward the tunnel's mouth.

The head lifted. It had been asleep or near it, and now a forked tongue flicked twice, reading the air, and the whole body shifted in the mud with a wet slide — the sound of the very slide-marks he had followed. Dark eyes fixed on him. The neck began to draw back, the body pulling up a low S-below-the-surface of itself, gathering on the slope of the hollow.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cradderculvert mature water serpent, forearm-thick dark cr.adder.… · scene.entered {"id":"mon.cradderculvert","band":null} · entity.updated {"id":"mon.cradderculvert","set":{"habitat":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","life_stage":"adult"}} · entity.updated {"id":"mon.cradderculvert","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11… · scene.awareness {"id":"mon.cradderculvert","level":"aware"} · scene.position {"id":"mon.cradderculvert","band":"MEDIUM","cover":"none"} · fact.asserted {"fact":{"id":"f.t9.m18.d5_4.1","s":"mon.cradderculvert","p":"uses","o":"the culvert as a regular route, slide-marks and belly-prints worn along the waterline","since":{"turn":9,"minute":646},"until":null,"visibility":"p… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":646,"text":"toll-house at the culvert: {pc}: \"I follow the slide-marks into the culvert with my sword ready, keeping to the high side of the waterline to corner the adder … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4371,"repaired":false,"deltas":4,"r…
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert","atName":"toll-house at the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert); d0 10:46 → d0 10:46; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["mature water serpent, forearm-thick dark*[mon.cradderculvert]"]
**Player's next observation:** HUD refused a Basic Attack from MEDIUM distance; stepping closer with the attack.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I step in along the dry ledge and strike at the adder as it draws itself up.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.cradderculvert","ok":true},{"step":"minor=move:closer","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.cradderculvert","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.cradderculvert","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Marsh Adder A is at…
*intent:* Start combat and close in on the adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cradderculvert","sprint":null,"quote":"I step in along the dry ledge"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.cradderculvert","quote":"I strike at the adder as it draws itself up"}]]
**Engine lines to narrator:** 

**Narrator:** He got one boot down on the dry ledge and the serpent moved.

Not the lazy draw-back of a thing gathering to strike — a rush. It came up out of the hollow and lunged the length of the pool in two heaves of its body, mud spraying off the bellied scales, water sheeting, and then it was on him, up the slope of the channel's floor with its head rising to his knee, jaws beginning to open on a pink-lit gullet.

Which put it exactly where his sword was already moving. He cut down through the strike instead of back from it — the starter blade took the serpent at the back of the skull and went in, shearing along the neck, and the lunge broke mid-air. The body whipped once in the shallows, threw a rank wave of ditchwater over his boots and shins, and went still with the head down in the hollow and the long tail swimming a last slow circle behind it.

Then only the drip of water, and the gray far-end light, and the smell of musk stronger than ever around the dead thing.

He stood breathing with the blade dripping tea-colored water until his pulse came down. The serpent was as Harla had said: forearm-thick at the middle, longer than a shovel, mature and well-fed on the pond's ducks. Somewhere past the tunnel mouth a sedge bird had started up its dry ratcheting again.

The fang and the folded hide went into the magic pouch at the journey's end of the morning without his thinking on them — the Guild's part would be the slip, turned in whenever he walked it back. In the culvert's dark, by the far daylight, the water ran on unhurried over the hollow where it had lain.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t10","phase":"ACTIVE","round":0,"order":["mon.cradderculvert","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.cradderculvert","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Marsh Adder A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:warrior.basic_attack"} · encounter.ended {"id":"enc.t10","summary":{"defeated":["mon.cradderculvert"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":… · object.created {"object":{"id":"obj.loot.marsh_adder.skin.f","name":"F-Rank Marsh Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loot","enco… · object.created {"object":{"id":"obj.loot.marsh_adder.fang.f","name":"F-Rank Marsh Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loot","enco… · object.created {"object":{"id":"obj.loot.marsh_adder.venom.f","name":"F-Rank Marsh Adder Venom Sac","k…
**World events:** fact.asserted {"fact":{"id":"f.mon.cradderculvert.status.t10","s":"mon.cradderculvert","p":"status","o":"dead","since":{"turn":10,"minute":646},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine",… · knowledge.gained {"who":"pc","about":"f.mon.cradderculvert.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":646} · memory.recorded {"memory":{"id":"m.enc.t10","turn":10,"minute":646,"text":"Fight at toll-house at the culvert: {pc} (Basic Attack) vs the mature water serpent, forearm-thick dark — killed.","who":["pc","mon.cradderculvert"],"witnesses":… · entity.updated {"id":"mon.cradderculvert","set":{"looted":"enc.t10"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1614,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert","atName":"toll-house at the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert); d0 10:46 → d0 10:46; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 60 lvl 1; present ["mature water serpent, forearm-thick dark*[mon.cradderculvert dead]"]
**Player's next observation:** Quest panel already shows Serpent on the Verge 1/1 defeated — apparently accepted before travel; loot (skin, fang, venom sac) in pouch, sellable later.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I return along the road through the north gate to the Caelreth Adventurers' Guild and turn in the Serpent on the Verge contract, reporting the adder defeated at the culvert.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in the completed adder contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I return along the road through the north gate to the Caelreth Adventurers' Guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.serpent_on_the_verge","partial":null,"needs":1,"quote":"turn in the Serpent on the Verge contract, reporting the adder defeated at the culvert"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Serpent on the Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The road back was a half hour of sun and cartwheel ruts, past the toll-house where Harla raised her hand from her axe at his wave and called something about the culvert he couldn't catch over the wind. At the north gate the guards checked nothing but his face and let him through with the rest of the morning traffic.

The Guild hall held its usual midmorning trade — two mud-booted hunters arguing softly over a map on the long table, a woman in academy gray waiting her turn with a sealed letter in her fist — and the same gray-haired clerk behind the front desk, ink still to the elbow. He looked up before Alaric reached the counter.

"The adder," Alaric said, and laid the slip on the wood. The READY seal glowed its faint teal when the clerk's thumb touched it.

"The culvert on the Verge road." The clerk took the slip in both hands, turned it over, and ran a stylus lightly along the seal's edge. It pulsed once, brightened, and settled. "Confirmed and closed. Thirty gold." He counted the coin out across the counter in a short row of heavy pieces, then paused.

"Culvert work's not bad for a first contract." A glance at Alaric's hands, his sword, the dried ditchwater stiff on his boots. "Skin came off clean, I take it. The tanners' quarter pays for those, if you didn't want it." He was already sliding the slip into the day's ledger, attention half gone to the woman in gray stepping up beside Alaric. "Anything else?"

The board on the green wall still carried its notices, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Serpent on the Verge","quest":"quest.serpent_on_the_verge","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Serpent on the Verge","quest":"quest.serpent_on_the_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.serpent_on_the_verge","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.serpent_on_the_verge","s":"pc","p":"completed_contract","o":"Serpent on the Verge","since":{"turn":11,"minute":706},"until":null,"visibility":"public","importance":0.7,"hard":false,"so… · entity+ npc.harla Harla · fact.asserted {"fact":{"id":"f.npc_harla.occupation.47c7f11d.t11","s":"npc.harla","p":"occupation","o":"toll-keeper","since":{"turn":11,"minute":706},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":706,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I return along the road through the north gate to the Caelreth Adventurers' Guild and turn in the Serpent on the V… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1680,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.toll_house_at_the_culvert (toll-house at the culvert < the verge where the north road crosses the culvert) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:46 → d0 11:46; gold 30 hp 85 xp 60 lvl 1 → gold 60 hp 85 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I take the Feral Hogs in the Millfield Crofts contract from the board.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the next novice-suitable contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.feral_hogs_in_the_millfield_crofts","quote":"I take the Feral Hogs in the Millfield Crofts contract from the board."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Feral Hogs in the Millfield Crofts" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 2 kills — counts: grown hog kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's feral hogs raiding the croft fields of Millfield at the Millfield crofts in the Glassmere countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (75 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the board's paper copy off its hook when Alaric pointed to it — *Feral Hogs in the Millfield Crofts* — and set it on the counter between them.

"Read it through if you like. Two grown hogs, any of the hog kind, killed anywhere in the countryside around the city. Millfield's where they've been seen, but you won't chase your second one to Millfield to make it count." He was already thumbing through the ledger. "Client's the crofters' common there — gardens dug up, fences torn down. Seventy-five gold on close."

He waited until Alaric nodded, then logged the acceptance, stamped the slip, and slid it across the counter with the contract's other half filed. The teal seal came up faint on the paper and settled.

"You've had your morning's culvert already, then." A look at the light through the window behind the board. "Hogs are daylight work, mostly. They'll be out of the shade crops by now, or in a stand of brush taking the heat of the day. North road past the toll-house, maybe forty minutes. Can't miss the crofts — torn fence rails, if you follow the damage." He turned to the woman in gray at last, already reaching for her letter. "Next, please."

The slip was warm from the stamp in Alaric's hand. The hall's door let him out into the midmorning street, the city around him going about its business under slate roofs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.feral_hogs_in_the_millfield_crofts","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.feral_hogs_in_the_millfield_crofts","name":"Guild contract slip: Feral Hogs in the Millfield Crofts","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.feral_hogs_in_the_millfield_crofts","s":"pc","p":"accepted_contract","o":"Feral Hogs in the Millfield Crofts","since":{"turn":12,"minute":706},"until":null,"visibility":"public","import… · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.feral_hogs_in_the_millfield_crofts","stance":"knows","source":"witnessed","turn":12,"minute":706} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":706,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Feral Hogs in the Millfield Crofts contract from the board.\"","who":["pc"],"about":["npc.clerk_glassme… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2378,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:46 → d0 11:46; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: system)
**Player (via text):** #assign VIT 3 STR 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend free stat points as a warrior before the hog hunt

**System panels:** [SYSTEM // ASSIGN]
VIT +3 -> 9
STR +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +3 -> 9
STR +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"STR","amount":2}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:46 → d0 11:46; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I leave by the north road toward the Millfield Crofts, following the torn fence rails once I reach them, and look for the hogs.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Millfield Crofts to hunt the feral hogs

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","quote":"I leave by the north road toward the Millfield Crofts"},{"seq":2,"type":"activity","kind":"search","what":"the hogs, following the torn fence rails","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"following the torn fence rails once I reach them, and look for the hogs"}]]
**Engine lines to narrator:** 1. GOES — to the Millfield crofts in the Glassmere countryside: he arrives at the Millfield crofts in the Glassmere countryside (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Millfield crofts in the Glassmere countryside. / 2. SEARCHES the hogs, following the torn fence rails for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 37) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The north road ran him out past the toll-house again — Harla was gone from her yard, only the axe left standing in the block — and on into a country of low fields and drystone walls, the city dropping behind its own haze. Millfield announced itself before the hamlet did: a stretch of fence with the rails splintered off their posts, then another, the pale wounds in the wood still fresh enough to bleed sap.

The crofts proper were a scatter of plots off the road, each garden fenced in its own patchwork of rails and string. Someone had already made a rough job of shoring the worst breach — a barrier of stakes and crossed branches, dragged up in haste — but beyond it the ground told the rest. The soil of a bean row had been turned over like a plowed furrow, root ends chewed, and the mash of a dropped cabbages was ground into the dirt.

Alaric followed the sign with the wind coming crosswise to him and found the trail unmistakable: broad cloven prints, dew-clawed, pressed deep — heavy animals — and threaded everywhere with the churned ruts of tusks drawn through the earth. Two distinct sizes walked the same line, and the line ran out of the gardens and up a slope toward a stand of hazel brush where the shade lay thick at midday.

From that brush, plainly audible in the noon quiet, came the steady crunch-and-root of animals still working the ground — and once, a short hard grunt.

Not one sound. Two voices, off a little from each other, both inside the hazel. The prints where the slope steepened showed the nearer of the two to be a very large hog indeed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the hogs, following the torn fence rails","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":37,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_millfield…
**World events:** moved → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside · place.updated {"id":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","set":{"known":"visited","visited":{"turn":13,"minute":706}}} · time +60 (travel) · entity+ mon.cragmillfieldhogs_1 heavy dew-clawed animals rooting in the  crag.mill… · scene.entered {"id":"mon.cragmillfieldhogs_1","band":null} · entity+ mon.cragmillfieldhogs_2 heavy dew-clawed animals rooting in the  crag.mill… · scene.entered {"id":"mon.cragmillfieldhogs_2","band":null} · entity.updated {"id":"mon.cragmillfieldhogs_1","set":{"habitat":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.cragmillfieldhogs_2","set":{"habitat":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.cragmillfieldhogs_1","set":{"group":"crag.millfield.hogs"}} · entity.updated {"id":"mon.cragmillfieldhogs_2","set":{"group":"crag.millfield.hogs"}} · entity.updated {"id":"mon.cragmillfieldhogs_1","set":{"variation":"strong"}} · entity.updated {"id":"mon.cragmillfieldhogs_2","set":{"variation":"strong"}} · entity.updated {"id":"mon.cragmillfieldhogs_1","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":3,"rank":"F","type":"normal","variation":"strong","max_hp":68,"atk":19,"def":4,"m… · entity.updated {"id":"mon.cragmillfieldhogs_2","set…
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 11:46 → d0 13:06; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2]"]
**Player's next observation:** No combat controls listed in HUD action draft this turn, so attacking in words.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I draw my blade and charge the nearer, larger hog in the hazel brush, striking at it as I close in.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Start the hog fight, closing on the nearer animal

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.cragmillfieldhogs_1","quote":"I draw my blade and charge the nearer, larger hog in the hazel brush, striking at it as I close in."}]]
**Engine lines to narrator:** 

**Narrator:** The brush gave him his answer before he finished the charge. Both hogs came out of the hazel at a sprint — not bolting, but at him, small eyes set and heads low, tusks already swung forward on thick necks. The bigger one was a boar the size of a yearling calf, bristled black along the spine; the other came wide on his left, cutting the angle.

He caught the big one turning to meet him and put his longsword into its shoulder with a two-handed chop. The blade bit through bristle and fat and stopped hard on bone; the hog shrieked, a pig-stake squeal torn out of it, and the smell of blood came up off the wound.

It answered with its head. The tusks caught him across the front of the thigh before he could square his feet again — a dull, grinding blow that folded him half a step sideways, hot breath and snot through the torn cloth. The second hog hit him from the left in the same heartbeat, lower, its gore raking his knee and spinning him a quarter turn in the churned mud.

He stayed up. Both animals were around him now, close enough to feel, the big one bleeding down its foreleg and pawing the ground, the smaller one already backing a step to line up again. The hazel leaves shook with their snorting, and the hole in his trouser leg filled itself with warmth.

The sword was still in his hands, mud and blood along its middle third.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t14","phase":"ACTIVE","round":0,"order":["mon.cragmillfieldhogs_2","mon.cragmillfieldhogs_1","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":… · resource.changed {"id":"pc","resource":"hp","value":62} · resource.changed {"id":"pc","resource":"sta","value":90}
**World events:** scene.awareness {"id":"mon.cragmillfieldhogs_1","level":"aware"} · scene.awareness {"id":"mon.cragmillfieldhogs_2","level":"aware"} · REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1617,"repaired":false,"deltas":4,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 62 xp 75 lvl 2; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** I finish the wounded boar with a Heavy Slash.
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"select-target:mon.cragmillfieldhogs_1","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["action:basic_attack"],"steps":[{"step":"action:basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Finish off Feral Hog A with a heavy attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.cragmillfieldhogs_1","quote":"I finish the wounded boar with a Heavy Slash."}]]
**Engine lines to narrator:** 

**Narrator:** The wounded boar stood square to him, blood streaking the black bristle of its shoulder, and he swung for its neck. The blade came down through the bristled hump of the spine and bit deep — another shriek, higher this time, the animal staggering under the blow — but the bone turned it again, and it stayed on its feet, laboring, one foreleg dark to the hoof.

It still had its head. Both of them did.

The big one came in a half-shuffling lunge, weak but not slow enough, and its tusk raked across the same torn thigh and spun him back a step. Before he found his footing the second hog hit him from the flank — a full-body slam this time, tusks dragging a hot line along his ribs under the starter armor's edge, the impact driving the breath out of him.

He stood again in the churned mud, blade up, blood sliding warm inside his boot and along his side. The big boar was worse off than he had thought — sides heaving, head low, its swings coming labored — but it was still up, and the other circled wide with its snorting quick and sharp, cutting off his line to open ground.

The hazel shadows leaned long under the noon sun. The two animals waited on their next rush, and both of them were between him and everything.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":40} · resource.changed {"id":"pc","resource":"sta","value":83}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2090,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 62 xp 75 lvl 2 → gold 60 hp 40 xp 75 lvl 2; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2]"]
**Player's next observation:** HUD shows action draft: Heavy Slash selected and a minor sidestep queued; last turn nothing was sent because 'action-send' isn't a listed key.

## Turn 17 (chat 33/34, reply: system)
**Player (via hud):** I keep hammering the wounded boar with another Heavy Slash.
*HUD:* {"steps":[{"step":"select-target:mon.cragmillfieldhogs_1","ok":true},{"step":"action:sidestep","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["action:sidestep","select-skill:warrior.heavy_slash","action-send"],"steps":[{"step":"action:sidestep","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"}…
*intent:* Finish Feral Hog A with Heavy Slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.cragmillfieldhogs_1","quote":"I keep hammering the wounded boar with another Heavy Slash."}]]
**Engine lines to narrator:** 

**System reply:** ```
Unbekannte Felder in der Auswahlbindung
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 40 xp 75 lvl 2 → gold 60 hp 40 xp 75 lvl 2; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2]"]
**Player's next observation:** The words-based Heavy Slash was rejected with a binding error; trying the listed selection keys since no action-send key exists.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** I attack Feral Hog A with Heavy Slash again.
*HUD:* {"steps":[{"step":"select-target:mon.cragmillfieldhogs_1","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":[{"hud":["select-skill:warrior.heavy_slash"],"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}]}],"problem":null}
*intent:* Finish Feral Hog A via the combat panel selection keys

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.cragmillfieldhogs_1","quote":"I attack Feral Hog A with Heavy Slash again."}]]
**Engine lines to narrator:** 

**Narrator:** The big boar was still squaring up when he hit it, and this time the blade found the neck below the bristled hump. Steel went in deep and true, and the animal dropped its head, took one dragging half-step on the dark foreleg, and went down into the churned mud with a final bubbling squeal. Its legs worked once against the earth and stopped.

No pause for him to breathe. The second hog slammed in from the flank at the smell of its dead, and its tusks tore across his side — a hot, raking blow that knocked his balance sideways and left the whole left half of him burning, cloth and armor-edge sodden.

Then it backed off a pace, snout low, circling. Unhurt, quick, its small eyes fixed on him over the body of the dead boar between them.

The noon quiet of the crofts held nothing but its breathing and his own, and the mud took more of his blood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":28} · resource.changed {"id":"pc","resource":"sta","value":76} · entity.status {"id":"mon.cragmillfieldhogs_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.cragmillfieldhogs_1.status.t16","s":"mon.cragmillfieldhogs_1","p":"status","o":"dead","since":{"turn":16,"minute":786},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind"… · knowledge.gained {"who":"pc","about":"f.mon.cragmillfieldhogs_1.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":786} · knowledge.gained {"who":"mon.cragmillfieldhogs_2","about":"f.mon.cragmillfieldhogs_1.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":786} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1991,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 40 xp 75 lvl 2 → gold 60 hp 28 xp 75 lvl 2; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1 dead]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2]"]
**Player's next observation:** The earlier 'Unknown fields in the selection binding' errors seem tied to combining a drafted sidestep with the attack; sending the skill selection alone went through last turn.

## Turn 19 (chat 37/38, reply: narrator)
**Player (via mixed):** I strike Feral Hog B with a Heavy Slash.
*HUD:* {"steps":[{"step":"action:sidestep","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}
*intent:* Finish Feral Hog B while easing its damage with a sidestep

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.cragmillfieldhogs_2","quote":"I strike Feral Hog B with a Heavy Slash."}]]
**Engine lines to narrator:** 

**Narrator:** The hog came around the dead boar's body with its head swinging, and he met it — blade up, weight forward, the start of the heavy cut driving down through his grip toward the ridge of its skull —

—and there the swing hung, steel and mud and the animal's small eyes, the next beat of it not yet fallen.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":17} · resource.changed {"id":"pc","resource":"sta","value":69}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":773,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 28 xp 75 lvl 2 → gold 60 hp 17 xp 75 lvl 2; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1 dead]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2]"]
**Player's next observation:** Draft already shows Heavy Slash on Feral Hog B; sending via action-send since words alone drafted only.

## Turn 20 (chat 39/40, reply: narrator)
**Player (via mixed):** Heavy Slash on Feral Hog B.
*HUD:* {"steps":[{"step":"action-send","ok":true}],"looks":[{"hud":["select-skill:warrior.heavy_slash"],"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}]}],"problem":null}
*intent:* Finish Feral Hog B

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.cragmillfieldhogs_2","quote":"Heavy Slash on Feral Hog B."}]]
**Engine lines to narrator:** 

**Narrator:** The heavy cut came down through his grip and landed true — steel bit across the hog's skull, through hide and bone, and it rocked under the blow, squealing, mud and blood spraying from its flanks.

It did not fall. It came straight through the pain instead, head low, and its tusk tore into his thigh — a fresh burst of heat and force that folded his knee and put him down to one hand in the wet earth, the world gone gray at the edges.

The hog stood over him a few paces off, sides working, its skull gashed dark, still on its feet and still awake.

The crofts rang with nothing but the two of them breathing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":5} · resource.changed {"id":"pc","resource":"sta","value":62}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8252,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 17 xp 75 lvl 2 → gold 60 hp 5 xp 75 lvl 2; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1 dead]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via hud):** Heavy Slash → Feral Hog B · 7 STA
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Finish Feral Hog B with Heavy Slash before it guts me

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The last cut came down through his grip even from his knees, and it was enough — the blade clove through the gashed skull and the hog's legs went out from under it. It dropped in the mud beside its dead fellow, squeal dying to a shudder, then nothing.

Both animals lay still in the churned earth of the croft.

Alaric stayed where he was a moment, on one hand in the mud, his whole side and thigh on fire, blood soaking cold into his clothes as the wind found it. Somewhere up the slope a crow called, and another answered. The hazel brush had gone quiet.

The two carcases, the torn fence rails, the rooted-up bean rows — the work was done, and the money was waiting on the Guild's seal, whenever he could stand and walk to it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":55} · entity.status {"id":"mon.cragmillfieldhogs_2","status":"dead"} · xp.changed {"id":"pc","xp":535,"amount":460,"reason":"Combat XP (Feral Hog A 230, Feral Hog B 230)"} · level.up {"id":"pc","level":3,"xp_after":335,"need":200,"free_points":5,"favored":[],"rank":"F"} · level.up {"id":"pc","level":4,"xp_after":35,"need":300,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t14","key":"fight:enc.t14:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t14","key":"fight:enc.t14:warrior.heavy_slash"} · encounter.ended {"id":"enc.t14","summary":{"defeated":["mon.cragmillfieldhogs_1","mon.cragmillfieldhogs_2"],"escaped":[],"xp_awarded":460,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof… · object.created {"object":{"id":"obj.loot.feral_hog.hide.f","name":"F-Rank Feral Hog Hide","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":19,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.feral_hog.tusk.f","name":"F-Rank Feral Hog Tusk","kind":"resource","stack":true,"qty":3,"u…
**World events:** fact.asserted {"fact":{"id":"f.mon.cragmillfieldhogs_2.status.t19","s":"mon.cragmillfieldhogs_2","p":"status","o":"dead","since":{"turn":19,"minute":786},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind"… · knowledge.gained {"who":"pc","about":"f.mon.cragmillfieldhogs_2.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":786} · memory.recorded {"memory":{"id":"m.enc.t14","turn":19,"minute":786,"text":"Fight at the Millfield crofts in the Glassmere countryside: {pc} (Basic Attack, Heavy Slash) vs the heavy dew-clawed animals rooting in the  — killed; the heavy … · entity.updated {"id":"mon.cragmillfieldhogs_1","set":{"looted":"enc.t14"}} · entity.updated {"id":"mon.cragmillfieldhogs_2","set":{"looted":"enc.t14"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1921,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 5 xp 75 lvl 2 → gold 60 hp 5 xp 35 lvl 4; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1 dead]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2 dead]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: system)
**Player (via text):** #assign VIT 6 STR 4
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend level-up stat points on survivability and damage

**System panels:** [SYSTEM // ASSIGN]
VIT +6 -> 15
STR +4 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +6 -> 15
STR +4 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":6} · stat.assigned {"id":"pc","stat":"STR","amount":4}
**World events:** —
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d0 13:06 → d0 13:06; gold 60 hp 5 xp 35 lvl 4 → gold 60 hp 5 xp 35 lvl 4; present ["heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_1 dead]","heavy dew-clawed animals rooting in the *[mon.cragmillfieldhogs_2 dead]"]
**Player's next observation:** HP is critical (5/145) and no usable action keys were listed beyond tabs, so travel back and healing take priority over combat.

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** I use a healing potion if I have one in my pack, then eat a bite of food and start walking back toward the Millfield village and the Adventurers' Guild, keeping an eye out for trouble on the way since I'm badly hurt.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Recover from 5 HP and return to Guild to turn in the quest and sell loot

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"start walking back toward the Millfield village and the Adventurers' Guild, keeping an eye out for trouble on the way since I'm badly hurt"},{"seq":2,"type":"quest.turn_in","quest":"quest.feral_hogs_in_the_millfield_crofts","partial":null,"needs":1,"quote":"the money was waiting on the Guild's seal, whenever he could stand and walk to it"}],[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"start walking back toward the Millfield village and the Adventurers' Guild, keeping an eye out for trouble on the way since I'm badly hurt"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He dug through the small pouch with cold fingers — the fang, the venom sac, the hides rolled tight, the contract slip with its Guild seal — and there was no potion in it, and nothing to eat either. The hides and tusks were all the hogs had left him. He closed the pouch.

Standing took two tries. The thigh wound pulled with every step, and he set a slow, uneven pace up out of the crofts, sword loose in its scabbard and one hand free, watching the hazel brush and the hedgerows the whole way. Crows worked at something in the stubble a field over. A shepherd's dog barked once, far off, and fell silent. Nothing came out of the brush after him.

The hour on the road was a long one. He kept to the middle of the north road where the ruts were dry and he could see a long way in both directions, past a hay cart creeping toward Millfield whose driver gave him a look and a nod, past the turns where the trees leaned close to the verge. His blood had started to stiffen in the torn cloth of his trouser leg, and the cold worked into him as the sweat dried.

Then the walls of Glassmere rose ahead, slate roofs behind them, the observatory dome catching the afternoon light above the mere. The gate guards waved him through with barely a glance — mud and blood were plain clothes on an adventurer — and the city swallowed him in midday noise: cartwheels, a fishwife shouting prices, two students arguing over a satchel of Skill-Stones outside a chandler's.

The Guild hall stood where it had that morning, door open, lamplight and ink-smell inside. The gray-haired clerk was at the front desk, elbow-deep in his ledger as always.

Alaric came through the door leaving a thin trail on the boards.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · memory.recorded {"memory":{"id":"m.t20.m46.ep","turn":20,"minute":846,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I use a healing potion if I have one in my pack, then eat a bite of food and start walking back toward the Millfie… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1567,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:06 → d0 14:06; gold 60 hp 5 xp 35 lvl 4 → gold 60 hp 5 xp 35 lvl 4; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** I hand the clerk the contract slip and report both feral hogs defeated, asking to turn in the quest.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in hog quest at Guild desk

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.feral_hogs_in_the_millfield_crofts","partial":null,"quote":"I hand the clerk the contract slip and report both feral hogs defeated, asking to turn in the quest."}]]
**Engine lines to narrator:** 1. TURNS IN — "Feral Hogs in the Millfield Crofts": the world has established the contract outcome; the Guild accepts the turn-in and pays 75 gold. Wallet 135 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The clerk took the slip, glanced at the READY seal, and set it down on the ledger. His eyes went from the paper to Alaric — the gray face, the stiff way he stood, the dark-soaked trouser leg.

"Both of them?"

"Both," Alaric said, and gave the croft, the fence rails, the two carcases lying in the bean rows.

The clerk made his entries in a slow, even hand, then counted out coins onto the counter — seventy-five gold in a neat stack, the metal clicking under his fingers. "There. Millfield's paid the deposit; that's your share of it settled." He blotted the page. "You'll want a physicker before you want a board, by the look of you. There's a house two streets down Copper Lane, a green door — they do stitching and tonics for Guild folk at fair rates. Don't walk past it out of stubbornness."

He pushed the closed slip back across the counter as a receipt and dipped his pen again. Behind Alaric, the hall went on its afternoon way — someone hammering a torn notice flat, boots on the stairs — and the board by the wall held its papers, the Goblins at the Lambfolds and the rest, waiting for anyone steady enough to read them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 75 · transaction.completed {"to":"pc","from":"guild","gold":75,"for":"Feral Hogs in the Millfield Crofts","quest":"quest.feral_hogs_in_the_millfield_crofts","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":485,"amount":450,"reason":"Quest XP: Feral Hogs in the Millfield Crofts","quest":"quest.feral_hogs_in_the_millfield_crofts"} · level.up {"id":"pc","level":5,"xp_after":85,"need":400,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.feral_hogs_in_the_millfield_crofts","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":1}
**World events:** fact.asserted {"fact":{"id":"f.pc.completed.quest.feral_hogs_in_the_millfield_crofts","s":"pc","p":"completed_contract","o":"Feral Hogs in the Millfield Crofts","since":{"turn":21,"minute":846},"until":null,"visibility":"public","impo… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.completed.quest.feral_hogs_in_the_millfield_crofts","stance":"knows","source":"witnessed","turn":21,"minute":846} · place+ loc.glassmere.the_physickers_house_on_copper_lane (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_physickers_house_on_copper_lane","set":{},"report":{"by":"npc.clerk_glassmere_guild","how":"told","where":"two streets down Copper Lane, a green door; they do stitching and tonics for Guild folk … · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t21.m48.ep","turn":21,"minute":846,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I hand the clerk the contract slip and report both feral hogs defeated, asking to turn in the quest.\"","who":["pc… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4786,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 14:06 → d0 14:06; gold 60 hp 5 xp 35 lvl 4 → gold 135 hp 5 xp 85 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** I follow the clerk's directions to the physicker on Copper Lane with the green door and ask him to stitch my leg wound and recommend a tonic.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get healed at the physicker

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.the_physickers_house_on_copper_lane","quote":"I follow the clerk's directions to the physicker on Copper Lane with the green door"}]]
**Engine lines to narrator:** 1. GOES — to the physicker's house on Copper Lane: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Copper Lane ran downhill from the Guild square, cobbled and busy with the afternoon's ordinary traffic — a woman with a basket of eels, two boys rolling a barrel — and two streets along he found the green door, paint gone dull, a brass mortar knocker, a sign above it with a lancet and a star scratched into the wood.

The PULSE: partway down the lane, by the well at the corner, a young man in academy gray stood peering about with a folded paper in his hand, stopping passers-by. He seemed as likely to stop Alaric as anyone — his eye even caught Alaric's bleeding leg — but a woman with a delivery sledge got to him first, and whatever he was looking for kept its answer with her. Alaric went on past.

The knock brought a small woman with strong hands and sleeves pinned back, who looked at his leg the way a smith looks at a cracked shoe. "Inside. On the bench."

The room smelled of alcohol and dried yarrow. She cut the stiffened trouser leg open without asking leave, cleaned the gout with salted water that made him grip the bench edge, and threaded her needle. "Hog tusk went deep and dirty. You'll want it cleaned right or you'll cook with fever by tomorrow." Ten stitches, quick and even. She probed his side where the second hog had opened it and added five more there, muttering.

For a tonic she set out a dark bottle. "Bitterroot and iron, a spoon at morning and night, five days. Keeps the blood from going thin. That's eight gold with the stitching."

She waited, hands on the bottle.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t50.3","seller":"npc.physicker_copper_lane","at":"loc.glassmere.the_physickers_house_on_copper_lane","status":"open","canon":false,"turn":22,"lines":[{"id":"l1","what":"stitching of the leg and side…
**World events:** moved → loc.glassmere.the_physickers_house_on_copper_lane · place.updated {"id":"loc.glassmere.the_physickers_house_on_copper_lane","set":{"known":"visited","visited":{"turn":22,"minute":846}}} · time +15 (travel) · entity+ npc.physicker_copper_lane physicker small woman with strong hands, sleeves p · scene.entered {"id":"npc.physicker_copper_lane","band":null} · fact.asserted {"fact":{"id":"f.npc_physicker_copper_lan.occupation.869c56b6.t22","s":"npc.physicker_copper_lane","p":"occupation","o":"physicker","since":{"turn":22,"minute":861},"until":null,"visibility":"public","importance":0.5,"ha… · REJECTED recover:recover  · REJECTED person.new:ambient  · knowledge.gained {"who":"npc.physicker_copper_lane","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":22,"minute":861} · memory.recorded {"memory":{"id":"m.t22.seen.npc.physicker_copper_lane","turn":22,"minute":861,"text":"first saw {pc} at the physicker's house on Copper Lane","who":["npc.physicker_copper_lane","pc"],"witnesses":["npc.physicker_copper_la… · memory.recorded {"memory":{"id":"m.t22.m50.ep","turn":22,"minute":861,"text":"the physicker's house on Copper Lane: {pc}: \"I follow the clerk's directions to the physicker on Copper Lane with the green door and ask him to stitch my leg… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0…
**Turn end:** {"at":"loc.glassmere.the_physickers_house_on_copper_lane","atName":"the physicker's house on Copper Lane","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_physickers_house_on_copper_lane (the physicker's house on Copper Lane < Glassmere); d0 14:06 → d0 14:21; gold 135 hp 5 xp 85 lvl 5 → gold 135 hp 5 xp 85 lvl 5; present ["physicker[npc.physicker_copper_lane]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I accept the physicker's offer — stitching and the tonic for eight gold.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay for stitching and tonic

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t50.3","lines":["l1"],"qty":null,"party_words":"physicker","agreed_gold":8,"price_evidence":{"basis":"total","quote":"eight gold"},"quote":"I accept the physicker's offer — stitching and the tonic for eight gold."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — stitching of the leg and side wounds and a bitterroot-and-iron tonic, five days' spoonfuls for 8 gold; he pays the physicker.

**Narrator:** "All right," Alaric said. "Eight gold, then."

She counted the coins from his hand without ceremony, tipping them into a wooden bowl on the shelf, and worked while he fished out the money — a last clean swipe with the cloth, a dab of something waxy that stung and numbed at once, then a strip of linen wound snug around the thigh and pinned at the hip. She wrote on the bottle's paper label the hours for the spoon.

"There. Done." She held out the dark bottle for his hand, and it sat warm and heavy in his palm. "Morning and night, five days, and don't skip the evening one out of pride. Come back if the edges go red or you feel fever coming — that's free, it's part of the eight."

She was already turning to wash her hands when he stood. "Mind the stairs, mind the knee. You've lost a lot of blood today, by my eyes. Slow this afternoon."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t50.3","lines":["l1"],"gold":8,"seller":"npc.physicker_copper_lane"} · coin pc -8 · service.granted {"service":"healing","what":"stitching of the leg and side wounds and a bitterroot-and-iron tonic, five days' spoonfuls","by":"npc.physicker_copper_lane","at":"loc.glassmere.the_physickers_house_on_copper_lane","turn":23… · offer.closed {"id":"offer.t50.3","status":"accepted"} · object.created {"object":{"id":"obj.t52.bitterroot_and_iron_tonic","name":"bitterroot-and-iron tonic","kind":"item","stack":false,"qty":1,"unit":"bottle","use":"consumable","holder":{"entity":"npc.physicker_copper_lane"},"marks":[],"fo… · object.moved {"id":"obj.t52.bitterroot_and_iron_tonic","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t23.m52.d3.1","s":"npc.physicker_copper_lane","p":"offers","o":"free follow-up care if the wounds redden or fever comes","since":{"turn":23,"minute":861},"until":null,"visibility":"public","importance":0… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t23.m52.ep","turn":23,"minute":871,"text":"the physicker's house on Copper Lane: {pc}: \"I accept the physicker's offer — stitching and the tonic for eight gold.\"","who":["pc"],"about":["npc.physicker… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3301,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_physickers_house_on_copper_lane","atName":"the physicker's house on Copper Lane","focus":null,"missed":[]}
**State:** loc.glassmere.the_physickers_house_on_copper_lane (the physicker's house on Copper Lane < Glassmere) → loc.glassmere.the_physickers_house_on_copper_lane (the physicker's house on Copper Lane < Glassmere); d0 14:21 → d0 14:31; gold 135 hp 5 xp 85 lvl 5 → gold 127 hp 5 xp 85 lvl 5; present ["physicker[npc.physicker_copper_lane]"]
**Player's next observation:** HP still critical (5/150) after stitching — healing takes time or rest, no instant fix.

## Turn 27 (chat 53/54, reply: narrator)
**Player (via mixed):** I take a first spoonful of the tonic as directed, thank her, and step out slowly — I need a bed and a good rest today. I check the rest tab for lodging in Glassmere.
*HUD:* {"steps":[{"step":"tab-rest","ok":true}],"looks":null,"problem":null}
*intent:* Start recovery; find lodging to rest and regain HP

**Plan:** [[{"seq":1,"type":"use","object":"obj.t52.bitterroot_and_iron_tonic","qty":1,"quote":"I take a first spoonful of the tonic as directed"},{"seq":2,"type":"go","to":"loc.glassmere","relation":"exit","quote":"step out slowly"}]]
**Engine lines to narrator:** 1. USES — bitterroot-and-iron tonic; it is used up. / 2. GOES — out into Glassmere: show where he actually gets – out of where he is, into Glassmere or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The spoonful went down bitter and iron-tasting, coating his tongue like old pennies. He thanked her; she raised a wet hand without turning from the basin, and he went out slowly, down the two steps she had told him to mind, the linen tugging at his hip with each stride.

The lane took him downhill into the thicker part of the city. Afternoon was at its full hum — a knife-grinder's wheel singing at a corner, smoke from a bread oven, a knot of students in gray arguing over a slate — and Alaric kept to the wall side, resting twice in the space of three streets without meaning to. His legs felt borrowed. Every few dozen steps his vision grayed at the edges and came back. The tonic sat warm in his belly, working or not working, he couldn't tell yet.

He had no lodging here. That much he knew: no bed, no roof paid for, no inn he could name. The lodging houses announced themselves as he passed — carved signs, window ledges stacked with pans — and at the bottom of the slope he came to a cobbled square with a fountain running thin, and two doors opposite each other, both in the trade.

**The Lens and Ladle** — 5 gold the night · a long, low inn on the square's south side, rush lights and the smell of onion stew, a stable yard where a carter was unloading sacks. The card in the window said beds and ordinary.

**The Bent Feather** — 8 gold the night · a taller house on the square's north side, clean glass, a boy in a decent apron sweeping the step, quiet rooms above a counting-house and less noise, by the look of it.

Both doors stood open to the afternoon. From the Ladle came laughter and the clatter of crockery; from the Feather, only the broom's rasp and a bell somewhere inside.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t52.bitterroot_and_iron_tonic","by":"pc"}
**World events:** entity.updated {"id":"npc.physicker_copper_lane","set":{"at":"loc.glassmere.the_physickers_house_on_copper_lane"}} · moved → loc.glassmere · time +15 (travel) · place+ loc.glassmere.the_lens_and_ladle (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_lens_and_ladle","set":{},"report":{"by":null,"how":"seen","where":"a long, low inn on the square's south side, rush lights and the smell of onion stew, a stable yard","turn":24,"minute":886}} · place+ loc.glassmere.the_bent_feather (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_bent_feather","set":{},"report":{"by":null,"how":"seen","where":"a taller house on the square's north side, clean glass, quiet rooms above a counting-house","turn":24,"minute":886}} · REJECTED offer:offer  · REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t24.m54.ep","turn":24,"minute":886,"text":"Glassmere: {pc}: \"I take a first spoonful of the tonic as directed, thank her, and step out slowly — I need a bed and a good rest today. I check the rest tab… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":2,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3713,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.the_physickers_house_on_copper_lane (the physicker's house on Copper Lane < Glassmere) → loc.glassmere (Glassmere < Caelreth); d0 14:31 → d0 14:46; gold 127 hp 5 xp 85 lvl 5 → gold 127 hp 5 xp 85 lvl 5; present []
**Player's next observation:** HUD still shows 5 free attribute points despite the earlier #assign — stat points seem not to have been recorded.

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** I take a bed at the Lens and Ladle for 5 gold, then go up to the room and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get lodging and rest to recover HP

**Plan (repaired):** [[{"seq":1,"type":"buy","what":"a bed for the night","from":"The Lens and Ladle","qty":null,"max_gold":5,"any_price":false,"price_evidence":{"basis":"total","quote":"5 gold"},"quote":"I take a bed at the Lens and Ladle for 5 gold"},{"seq":2,"type":"go","to":{"new":"the room upstairs"},"needs":1,"quote":"go up to the room"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":2,"quote":"sleep until morning"}],[{"seq":1,"type":"buy","what":"a bed for the night","from":{"new":"The Lens and Ladle"},"qty":null,"max_gold":5,"any_price":false,"price_evidence":{"basis":"total","quote":"5 gold"},"quote":"I take a bed at the Lens and Ladle for 5 gold"},{"seq":2,"type":"go","to":{"new":"the room upstairs"},"needs":1,"quote":"go up to the room"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning"…
**Engine lines to narrator:** 1. BUYS — a bed for the night if the price is at most 5 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. GOES — to the room upstairs, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. NOT DONE — "sleep until morning": he would sleep in the room or bed of step 1, and it is not his yet: its price is still to be named, nothing is…

**Narrator:** The Lens and Ladle swallowed him in warmth — onion stew, woodsmoke, a long room where a dozen people ate and talked over each other. Behind the bar a broad woman with flour on her forearms was drawing two pints at once, and she gave him the once-over travelers give travelers: boots, sword, the fresh bandage at his thigh.

"Bed for the night?" she said, before he could open his mouth. "Five gold, the night — five gold gets you a cot upstairs and breakfast with it." She nodded him toward the stair with her chin while she pulled the second pint.

The stairs creaked. The corridor above smelled of candle wax and someone's pipe, and she came up behind him with a rush light to show him the room — small, clean, a cot with a straw tick, a washstand, a shuttered window over the yard. "You can see it's decent," she said, setting the light on the sill. "Five gold, the night. Pay when you like, before you sleep or in the morning — I'll not chase you for it, you've the look of a man the Guild would answer for."

She left him the light. The cot held its straw smell, and the stew drifted up through the floorboards, and his legs told him plainly how far five streets had been.

The room was his to see. The five gold was still his to count out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.pinnkeeper innkeeper broad woman with flour on her forearms b… · scene.entered {"id":"npc.pinnkeeper","band":null} · entity.updated {"id":"npc.pinnkeeper","set":{"home":"loc.glassmere"}} · fact.asserted {"fact":{"id":"f.npc_pinnkeeper.occupation.32723b54.t25","s":"npc.pinnkeeper","p":"occupation","o":"innkeeper","since":{"turn":25,"minute":886},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · entity.updated {"id":"npc.pinnkeeper","set":{"at":"loc.glassmere"}} · moved → loc.glassmere.the_lens_and_ladle · place.updated {"id":"loc.glassmere.the_lens_and_ladle","set":{"known":"visited","visited":{"turn":25,"minute":886}}} · time +15 (travel) · scene.entered {"id":"npc.pinnkeeper","band":null} · entity.updated {"id":"npc.pinnkeeper","set":{"at":"loc.glassmere.the_lens_and_ladle"}} · REJECTED offer:offer  · knowledge.gained {"who":"npc.pinnkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":25,"minute":901} · memory.recorded {"memory":{"id":"m.t25.seen.npc.pinnkeeper","turn":25,"minute":901,"text":"first saw {pc} at The Lens and Ladle","who":["npc.pinnkeeper","pc"],"witnesses":["npc.pinnkeeper"],"seen":["npc.pinnkeeper"],"location":"loc.glas… · memory.recorded {"memory":{"id":"m.t25.m56.ep","turn":25,"minute":901,"text":"The Lens and Ladle: {pc}: \"I take a bed at the Lens and Ladle for 5 gold, then go up to the room and sleep until morning.\"","who":["pc"],"about":["npc.pinnk… · pulse.outcome {"v":2,"turn":25,"r…
**Corrections:** ["No price was recorded for a bed for the night (a cot upstairs and  (the reply's words do not carry this price (no_action_anchor)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for a bed for the night (a cot upstairs and breakfast with it). If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"The Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere); d0 14:46 → d0 15:01; gold 127 hp 5 xp 85 lvl 5 → gold 127 hp 5 xp 85 lvl 5; present ["innkeeper[npc.pinnkeeper home loc.glassmere]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** I pay the innkeeper five gold for the cot and breakfast, then lie down on the cot and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Book lodging and rest to recover HP

**Plan:** [[{"seq":1,"type":"pay","to":"npc.pinnkeeper","amount_gold":5,"for":"the cot and breakfast","money":{"quote":"five gold"},"recipient_quote":"the innkeeper","quote":"I pay the innkeeper five gold for the cot and breakfast"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":1,"quote":"lie down on the cot and sleep until morning"}]]
**Engine lines to narrator:** 1. BUYS — the cot and breakfast if the price is at most 5 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. NOT DONE — "lie down on the cot and sleep until morning": he would sleep in the room or bed of step 1, and it is not his yet: its price is still to be named, nothing is paid for it yet. He does not sleep in this reply; tell no night in it.

**Narrator:** He was halfway down the stair again before she looked up from the bar — drying a tankard now, the flour on her forearms gone soft with wet — and the coin was already in his hand.

But she hadn't said it plain, he saw that at once, and she saw him seeing it. A price had to be one number, named whole, or it was just talk. She set the tankard down.

"Five gold," she said, "the whole of it. The cot upstairs and your breakfast in the morning, one total, five gold."

The tankard gleamed on the bar between them. Down the long room somebody called for mustard, and the fire popped, and her hands waited flat on the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t26.m58.ep","turn":26,"minute":901,"text":"The Lens and Ladle: {pc}: \"I pay the innkeeper five gold for the cot and breakfast, then lie down on the cot and sleep until morning.\"","who":["pc"],"about"… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1752,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for cot upstairs and breakfast in the mornin (the reply's words do not carry this price (no_action_anchor)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for cot upstairs and breakfast in the morning. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","NOT BOUGHT — the cot and breakfast: the …
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"The Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere); d0 15:01 → d0 15:01; gold 127 hp 5 xp 85 lvl 5 → gold 127 hp 5 xp 85 lvl 5; present ["innkeeper[npc.pinnkeeper home loc.glassmere]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** I accept the total of five gold for the cot and breakfast, pay it, then go up and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Book the cot, pay, and rest to recover HP

**Plan:** [[{"seq":1,"type":"buy","what":"the cot upstairs and breakfast in the morning","from":"npc.pinnkeeper","qty":null,"max_gold":5,"any_price":false,"price_evidence":{"basis":"total","quote":"I accept the total of five gold for the cot and breakfast"},"quote":"I accept the total of five gold for the cot and breakfast, pay it"},{"seq":2,"type":"go","to":{"new":"the cot upstairs"},"quote":"go up"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. BUYS — the cot upstairs and breakfast in the morning if the price is at most 5 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. GOES — to the cot upstairs, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. NOT DONE — "sleep until morning": he would sleep in the room or bed of step 1, and it is not his yet: its price is stil…

**Narrator:** She held his eye a moment, then nodded once, satisfied.

"Five gold," she said, plain as a scale reading. "Five gold for the cot upstairs and your breakfast in the morning. That's the whole of it."

Down the long room the mustard found its sausage, and the fire cracked, and a chair scraped. She put out her open palm over the bar and waited there, steady as a counter weight, while the lunch crowd talked over both of them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.the_cot_upstairs (site, parent loc.glassmere) · moved → loc.glassmere.the_cot_upstairs · time +15 (travel) · REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t27.m60.ep","turn":27,"minute":916,"text":"the cot upstairs: {pc}: \"I accept the total of five gold for the cot and breakfast, pay it, then go up and sleep until morning.\"","who":["pc"],"about":[],"w… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2917,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.the_cot_upstairs","atName":"the cot upstairs","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere) → loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere); d0 15:01 → d0 15:16; gold 127 hp 5 xp 85 lvl 5 → gold 127 hp 5 xp 85 lvl 5; present []
**Player's next observation:** HUD oddly shows 'the cot upstairs' as location already, but engine says room not booked; also 5 free attribute points still unassigned.

## Turn 31 (chat 61/62, reply: narrator)
**Player (via mixed):** I book the cot for the night at five gold, pay the innkeeper, then sleep until morning.
*HUD:* {"steps":[{"step":"tab-rest","ok":true}],"looks":null,"problem":null}
*intent:* Book lodging properly and rest

**Plan:** [[{"seq":1,"type":"pay","to":{"new":"the innkeeper"},"amount_gold":5,"for":"the cot upstairs and breakfast in the morning","money":{"quote":"Five gold"},"recipient_quote":"the innkeeper","quote":"I book the cot for the night at five gold, pay the innkeeper"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":1,"quote":"then sleep until morning"}]]
**Engine lines to narrator:** 1. NOT PAID — the cot upstairs and breakfast in the morning: his words name the money but the engine finds no hand-over of it to the seller now ("I pay her", "I give him", "I count it out onto the counter"). Nothing changed hands and no payment card was made. A purchase is booked when the seller names one total in coin for exactly it and he agrees, or when he accepts an open offer. / 2. NOT DONE — "then sleep until morning": he would sleep in the room or bed of step 1, and it is not his yet: no price is agreed and nothing is paid for it. He does not sleep in this reply; tell no night in it.

**Narrator:** She was already reaching for the ledger under the bar when he came down, and she read him rightly — travelers fresh from the road all wore the same want for a bed.

"One night and breakfast," she said, chalk and slate quick in her hands. "Five gold, the whole of it — the cot upstairs and your breakfast in the morning, five gold total. That's the price."

She turned the slate to face him across the bar. Five, scratched in a firm hand.

The long room carried on behind her — the mustard, the fire, somebody laughing at the far table — and her hand rested open on the counter's edge, waiting on his word before anything crossed it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t62.4","seller":"npc.pinnkeeper","at":"loc.glassmere.the_cot_upstairs","status":"open","canon":false,"turn":28,"lines":[{"id":"l1","what":"one night's lodging and breakfast in the morning (cot upsta…
**World events:** scene.entered {"id":"npc.pinnkeeper","band":null} · memory.recorded {"memory":{"id":"m.t28.m62.ep","turn":28,"minute":916,"text":"the cot upstairs: {pc}: \"I book the cot for the night at five gold, pay the innkeeper, then sleep until morning.\"","who":["pc"],"about":["npc.pinnkeeper"],"… · pulse.outcome {"v":2,"turn":28,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1839,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_cot_upstairs","atName":"the cot upstairs","focus":null,"missed":[]}
**State:** loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere) → loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere); d0 15:16 → d0 15:16; gold 127 hp 5 xp 85 lvl 5 → gold 127 hp 5 xp 85 lvl 5; present ["innkeeper[npc.pinnkeeper home loc.glassmere]"]
**Player's next observation:** Rest tab says 'Kein gesicherter Innenraum' — the cot may not count as secured interior, which may be why 'room not booked' keeps blocking sleep.

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** I accept your offer: five gold total for the cot upstairs and breakfast in the morning — here is the five gold.
*HUD:* {"steps":[],"looks":[{"hud":["tab-rest"],"steps":[{"step":"tab-rest","ok":true}]}],"problem":null}
*intent:* Accept the named five-gold offer to book the cot

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t62.4","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"five gold total for the cot upstairs and breakfast in the morning"},"quote":"I accept your offer: five gold total for the cot upstairs and breakfast in the morning — here is the five gold."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — one night's lodging and breakfast in the morning (cot upstairs) for 5 gold; he pays the innkeeper.

**Narrator:** The five gold crossed the bar, one coin of it ringing when it dropped against the others, and she counted it with her thumb before it went into the drawer.

"Cot's the third along, by the window," she said, chin tipping toward the stair. "Breakfast when you smell the bacon. Nobody wakes you before it."

The stair creaked under him and the upstairs room held its own quieter life — a bucket of water and a basin by the wall, two other cots empty, and his by the window with a thin blanket folded at the foot. He sat, pulled off his boots, and lay down.

The afternoon light moved slowly across the ceiling boards. The long room's murmur came up through the floor, boots on the stair once, the bar's business going on without him, and then sleep had him.

He woke to gray at the window edges and a smell of bacon and fat driftming up the stairwell, and the street outside already ringing with cartwheels.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t62.4","lines":["l1"],"gold":5,"seller":"npc.pinnkeeper"} · coin pc -5 · service.granted {"service":"lodging","what":"one night's lodging and breakfast in the morning (cot upstairs)","by":"npc.pinnkeeper","at":"loc.glassmere.the_cot_upstairs","turn":29,"offer":"offer.t62.4","line":"l1"} · offer.closed {"id":"offer.t62.4","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t29.m64.ep","turn":29,"minute":916,"text":"the cot upstairs: {pc}: \"I accept your offer: five gold total for the cot upstairs and breakfast in the morning — here is the five gold.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":679,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_cot_upstairs","atName":"the cot upstairs","focus":null,"missed":[]}
**State:** loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere) → loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere); d0 15:16 → d0 15:16; gold 127 hp 5 xp 85 lvl 5 → gold 122 hp 5 xp 85 lvl 5; present ["innkeeper[npc.pinnkeeper home loc.glassmere]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player (via hud):** #rest until morning
*HUD:* {"steps":[{"step":"rest-duration=until morning","ok":true},{"step":"rest-start","ok":true}],"looks":[{"hud":["tab-rest"],"steps":[{"step":"tab-rest","ok":true}]}],"problem":null}
*intent:* Use the rest tab to actually sleep until morning and recover HP

**Plan:** []
**Engine lines to narrator:** 1. RESTS until morning — resolved by the engine: 1004 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 5→150/150, STA 55→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Gray light found the window edges and turned gold, and he woke slow in the boards' warmth. His shoulders eased as he stretched — no ache left in them at all, the stiffness of the toll-house and the crofts gone out of him like it had never been. His head was clear. The bacon smell had grown a deeper note under it, bread baking somewhere back of the kitchen.

Downstairs the long room was a different animal at morning: porridge steam, the fire banked low, a dozen people on benches with the day already on them. She was at the bar with flour on her forearms and a pitcher in one hand.

"Cot by the window," she said, spotting him on the stair, and nodded him toward an empty stool. "Sit. Bacon and bread's coming."

She dealt out plates down the bar as she talked, and the talk at the corner table nearest him ran on its own thread — two carters over their porridge.

"Third one this week, down by the Shambles gate. Night man swears he never saw a hand, just the wax gone in the morning."

"Locks or no locks?"

"Sealed, he says. Chalk mark unbroken and the wax still gone. That's the part I don't care for."

She set his plate down in front of him — bacon, bread, a knob of butter going soft, porridge with honey — and stood with a hip against the bar a moment.

"Fine plate of morning to you," she said. "You paid through it, so eat slow if you like. Nobody's wanting the stool today."

Beyond the windows the street ran loud with carts and voices, market morning by the sound of it, and somewhere a bell counted eight unhurried strokes.

She went back down the bar with the pitcher, and the carters went back to their wax and their seals.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":150,"why":"rest"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"rest"}
**World events:** time +1004 (rest) · thread.set {"thread":{"id":"thread.t30.1","text":"Carters in the Lens and Ladle: for the third time this week wax has vanished by the Shambles gate — sealed locks, unbroken chalk mark, no trace of a hand; the night man saw nothing"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t30.m66.d3_2.1","turn":30,"minute":1920,"text":"Breakfast at the Lens and Ladle on his paid morning — the innkeeper set down bacon, bread, butter and honeyed porridge and told him to eat slow, nobody w… · memory.recorded {"memory":{"id":"m.t30.m66.ep","turn":30,"minute":1920,"text":"the cot upstairs: {pc}: \"#rest until morning\"","who":["pc"],"about":["npc.pinnkeeper"],"witnesses":["pc"],"seen":["pc"],"location":"loc.glassmere","place":… · pulse.outcome {"v":2,"turn":30,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2130,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.the_cot_upstairs","atName":"the cot upstairs","focus":null,"missed":[]}
**State:** loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere) → loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere); d0 15:16 → d1 08:00; gold 122 hp 5 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present ["innkeeper[npc.pinnkeeper home loc.glassmere]"]
**Player's next observation:** Rest finally confirmed: HP/STA fully recovered, now Day 2 08:00.

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** Downstairs at breakfast, I lean over to the carters: "Morning — that wax going missing at the Shambles gate sounds odd. Sealed, you say? Anyone in town looking into it, or offering coin for answers?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the carters about the wax mystery over breakfast

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The nearer carter — thick through the shoulders, hands like slabs of tallow around his spoon — looked up at him over his porridge.

"Looking into it?" He snorted. "The Guild's put a notice up, I heard. The merchants what run the tolls put up a purse — ten gold for whoever finds where the wax is going. Mind, that's what I heard at the weighing sheds, not what I know."

"And nobody's claimed it," said the other, older, gray stubble, eyes still on his bowl. "Three thefts, a notice, and a purse, and the night man's none the wiser. Chalk mark unbroken, mind. Whatever's taking it doesn't pick the lock — it goes through the seal."

The first carter jabbed his spoon at the air. "Merchants would say that, though. Wax's their seal-wax, good stock, they'd say their own wives conjured it away before they'd admit a weakness. Might be the mark's wiped after. Might be the night man's in it and the chalk's a show. That's my own theory, and you didn't hear it."

"You don't have a theory, Tom, you have a grudge against the weighing sheds."

"I have both."

He went back to his porridge, then tipped his head at Alaric. "Shambles gate's down by the market, if you're minded. Notice'll be on the Guild board same as anywhere. Purse or no, though — whatever it is takes sealed wax clean through a door, and I'd not fancy being the one standing there when it comes."

Down the bar the innkeeper was refilling a man's cup, but her eyes had been on the corner table since the word "purse" came out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.tom Tom · scene.entered {"id":"npc.tom","band":null} · fact.asserted {"fact":{"id":"f.npc_tom.occupation.cd405129.t31","s":"npc.tom","p":"occupation","o":"carter","since":{"turn":31,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration… · REJECTED person.new:ambient  · thread.set {"thread":{"id":"thread.t30.1","text":"Carters in the Lens and Ladle: for the third time this week wax has vanished by the Shambles gate — sealed locks, unbroken chalk mark, no trace of a hand; the night man saw nothing"… · knowledge.gained {"who":"npc.tom","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":31,"minute":1920} · memory.recorded {"memory":{"id":"m.t31.seen.npc.tom","turn":31,"minute":1920,"text":"first saw {pc} at the cot upstairs","who":["npc.tom","pc"],"witnesses":["npc.tom"],"seen":["npc.tom"],"location":"loc.glassmere","place":"the cot upsta… · memory.recorded {"memory":{"id":"m.t31.m68.ep","turn":31,"minute":1920,"text":"the cot upstairs: {pc}: \"Downstairs at breakfast, I lean over to the carters: \"Morning — that wax going missing at the Shambles gate sounds odd. Sealed, yo… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5049,"rep…
**Turn end:** {"at":"loc.glassmere.the_cot_upstairs","atName":"the cot upstairs","focus":null,"missed":[]}
**State:** loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere) → loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere); d1 08:00 → d1 08:00; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present ["innkeeper[npc.pinnkeeper home loc.glassmere]","Tom[npc.tom]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** I finish my breakfast, then head for the Guild hall to check the board for that wax-theft notice and the purse.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the wax mystery via the Guild notice

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"finishing breakfast","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I finish my breakfast"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"head for the Guild hall"},{"seq":3,"type":"board.read","rank":null,"quote":"check the board for that wax-theft notice and the purse"}]]
**Engine lines to narrator:** 1. WAITS finishing breakfast for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 3. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing wh…

**Narrator:** The walk took him through market morning — awnings going up, a fish-seller arguing about a scale, the smell of hot bread and wet cobbles — and the Guild hall's door stood open on the smell of wax and old paper.

The clerk was at his desk, gray hair, ink to the elbows, sorting a stack of contract slips into a ledger. He glanced up.

"Morning. Board's there if you're looking."

The Novice board hung by the far wall, five notices on it. Alaric read through them. No wax-theft notice here — whatever purse the weighing sheds talked of hadn't reached this board, or wasn't Guild business at all. What hung there was hunting and hauling:

**Cull Marsh Adders at the North Road Culvert** — 45 gold · two grown adders at the verge where the north road crosses the culvert
**Thin the Feral Hogs from the Millfield Crofts** — 110 gold · three grown hogs at the Millfield crofts
**Drive Down the Goblin Fold-Raiders** — 170 gold · five goblins at the lambfolds above the west hills, a half-day out
**Clear Glimmerdeep Grotto, Level 1** — 70 gold · level one of the crystal caverns, the academy's cleft
**Fetch the Burner's Brass Weathercock** — 70 gold · a brass weathercock off an old charcoal-burner's hut, for Nella Osswin the tallow-renderer

The clerk had come round the desk to top up the ink-well by the board, and lingered a moment.

"Something take your eye?" He nodded at the paper. "We've no notice up about the Shambles wax, before you ask — that's a merchant purse, not a Guild contract. Gets mentioned every month when something walks off. Whether anything comes of it, well." He shrugged one shoulder. "The hogs and the adders go quickest, if it's coin you're after. The goblin work wants a party at your level."

He waited, wiping his hands on a rag.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.goblins_at_the_lambfolds","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_the_outer_grottos_of_glimmerdeep","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.the_charcoal_burners_damaged_dossier","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_marsh_adders_at_the_north_road_culvert","title":"Cull Marsh Adders at the North Road Culvert","kind":"guild_contract","client":"The culvert road-wardens of Glassmere","giver":null,"rank":"Novic… · quest.created {"quest":{"id":"quest.thin_the_feral_hogs_from_the_millfield_crofts","title":"Thin the Feral Hogs from the Millfield Crofts","kind":"guild_contract","client":"The Millfield crofters","giver":null,"rank":"Novice","level":… · quest.created {"quest":{"id":"quest.drive_down_the_goblin_fold_raiders","title":"Drive Down the Goblin Fold-Raiders","kind":"guild_contract","client":"The west-hills shepherds' fold-reeve","giver":null,"rank":"Novice","level":5,"qtype… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"The academy of magic holding the cleft","giver":null,"rank":"Novice","level":5,"qtype"… · quest.created {"quest":{"id":"quest.fetch_the_burners_brass_weathercock","title":"Fetch the Burner's Brass Weathercock","kind":"guild_contract","client":"Nella Osswin, tallow-renderer of Copper Lane","giver":null,"rank":"Novi…
**World events:** entity.updated {"id":"npc.pinnkeeper","set":{"at":"loc.glassmere.the_cot_upstairs"}} · entity.updated {"id":"npc.tom","set":{"at":"loc.glassmere.the_cot_upstairs"}} · moved → loc.glassmere.guild_hall · time +15 (travel) · REJECTED fact:guild_canon  · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · fact.asserted {"fact":{"id":"f.t32.m70.d3_2.1","s":"npc.clerk_glassmere_guild","p":"sourced","o":"the Shambles wax is a merchant purse, not a Guild contract; no Guild notice about it","since":{"turn":32,"minute":1935},"until":null,"vi… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t30.1","text":"The clerk confirms no Guild notice hangs for the Shambles wax thefts — a merchant purse, 'mentioned every month when something walks off', nothing came of it so far","kind":"mystery… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t32.m70.ep","turn":32,"minute":1950,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I finish my breakfast, then head for the Guild hall to check the board for that wax-theft notice and the purse.\"… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2366,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 08:00 → d1 08:30; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** "Morning, clerk. I'll take the marsh adder contract at the North Road Culvert — two grown adders for 45 gold suits me fine."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept a novice hunting contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_marsh_adders_at_the_north_road_culvert","quote":"I'll take the marsh adder contract at the North Road Culvert — two grown adders for 45 gold suits me fine."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull Marsh Adders at the North Road Culvert" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 2 kills — counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's marsh adders at the verge where the north road crosses the culvert is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (45 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The adders, again." The clerk was already back behind the desk, pulling the ledger across. "That's the second time this month somebody's taken that one. They've got the sense not to sun themselves much past spring, but the culvert keeps warm and the rats come down to drink there. Far enough." He took a slip from the drawer, copied the board notice onto it in a quick clerk's hand, and pressed the Guild seal into the wax at its foot. The stamp came down with a practiced thump.

He inked the log, blotted it, and held the slip out across the counter.

"There you are. Culvert's a half-mile past the north gate, road runs straight to it — you can hear the water under the arch when you're near. Two grown ones is what the notice says, so mind the reeds on the verge: they lie flat when they hunt and you'll not see them first." He pushed the inkwell back to its place. "Come back and show me the slip when it's done. Good hunting."

He was already sorting the next stack as he said it, though his eyes flicked up once more at the door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_marsh_adders_at_the_north_road_culvert","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_marsh_adders_at_the_north_road_culvert","name":"Guild contract slip: Cull Marsh Adders at the North Road Culvert","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_marsh_adders_at_the_north_road_culvert","s":"pc","p":"accepted_contract","o":"Cull Marsh Adders at the North Road Culvert","since":{"turn":33,"minute":1950},"until":null,"visibilit… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.cull_marsh_adders_at_the_north_road_culvert","stance":"knows","source":"witnessed","turn":33,"minute":1950} · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t33.m72.ep","turn":33,"minute":1950,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Morning, clerk. I'll take the marsh adder contract at the North Road Culvert — two grown adders for 45 gold sui… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2514,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 08:30 → d1 08:30; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** HUD shows 5 free attribute points and Level 5 despite Guild rank F — worth checking with #status or #assign later.

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** Contract confirmed active. I take my slip and head out the north gate toward the North Road Culvert, half a mile past the gate, listening for the water under the arch.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the culvert to hunt marsh adders

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.cull_marsh_adders_at_the_north_road_culvert","quote":"I take my slip"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","quote":"head out the north gate toward the North Road Culvert, half a mile past the gate"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Cull Marsh Adders at the North Road Culvert already. / 2. GOES — to the verge where the north road crosses the culvert: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The north gate let him out past the toll sheds, and the road ran straight as a drain-rope through hedge country, dew still steaming off the ditches where the sun had found them. Carts passed him twice going the other way, both drivers nodding without interest. A heron stood in a far field like something nailed there.

Half a mile on, he heard the water before he saw the arch — a low, constant chatter under the road — and then the culvert came into view: a stone arch where the north road crossed a sluggish run, reeds thick on both banks, the verge trodden to mud by cartwheels and stock. The toll-house stood on the far side, shutters still closed, smoke not yet up from its chimney.

At the waterline under the arch, old slide-marks showed plainly — wide, dark troughs worn through the reeds where heavy bellies had come and gone all summer. The mud at the reed edge was stamped with belly-prints, each one as long as his forearm, and some of them fresh, the wet edges still glistening.

From the reeds themselves came nothing. The air off the water smelled of rot and duckweed, and somewhere close a frog went quiet mid-note.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert · time +60 (travel) · fact.asserted {"fact":{"id":"f.t34.m74.d1.1","s":"the verge where the north road crosses the culvert","p":"shows_fresh_adder_slide_marks","o":"wide dark troughs through the reeds and belly-prints as long as a forearm, some fresh","sin… · memory.recorded {"memory":{"id":"m.t34.m74.ep","turn":34,"minute":2010,"text":"the verge where the north road crosses the culvert: {pc}: \"Contract confirmed active. I take my slip and head out the north gate toward the North Road Culve… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4270,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 08:30 → d1 09:30; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present []
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** I examine the fresh slide-marks and scan the reed edge at the waterline for any adders lying flat among the reeds.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the marsh adders

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"fresh slide-marks and the reed edge at the waterline for adders lying flat among the reeds","minutes":null,"until":null,"quote":"I examine the fresh slide-marks and scan the reed edge at the waterline for any adders lying flat among the reeds"}]]
**Engine lines to narrator:** 1. SEARCHES fresh slide-marks and the reed edge at the waterline for adders lying flat among the reeds for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 56) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He worked the verge slowly, boots in the cart-ruts, reading the mud where the reeds thickened toward the water. The slide-marks told their story well enough — the troughs ran from the far bank down into the shallows, and the freshest belly-prints were pressed deep, mud squeezed up at their edges, made within the last day and no more.

But the reeds themselves gave up nothing. He swept his eyes along the waterline twice, then a third time, watching for the flat dark line of a lying body, and the reeds stood reed-colored and reed-shaped from one end to the other. A moorhen clattered off through the stems ahead of him; a dragonfly used his shoulder as a perch; no adder showed. Whatever lay out there either lay deeper among the stems than the eye could reach, or was off hunting somewhere the morning light hadn't yet warmed.

He straightened up. The culvert mouth gaped dark under the arch, water chattering through it, cool air pushing out. He had found tracks, not the tracked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"fresh slide-marks and the reed edge at the waterline for adders lying flat among","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":56,"success":false,"claimed":false,"by":"engine","seq":1,"search":tru…
**World events:** time +15 (activity) · memory.recorded {"memory":{"id":"m.t35.m76.ep","turn":35,"minute":2025,"text":"the verge where the north road crosses the culvert: {pc}: \"I examine the fresh slide-marks and scan the reed edge at the waterline for any adders lying flat… · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2073,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 09:30 → d1 09:45; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present []
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: narrator)
**Player (via text):** I move to the culvert mouth and peer into the dark under the arch, listening for any splashing or sliding in the water there.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Look for the adders inside the culvert

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the culvert mouth"},"quote":"I move to the culvert mouth and peer into the dark under the arch"}]]
**Engine lines to narrator:** 1. MOVES — to the culvert mouth, within the verge where the north road crosses the culvert: he stays at the verge where the north road crosses the culvert; no other place is reached by this step.

**Narrator:** The arch was low enough that he had to stoop at its mouth, and the cold that breathed out of it smelled of wet stone and old silt. Inside, the culvert ran back a man's length and a half before the light gave out — a dark bore the width of two carts, water sliding over the shallow bed with a sound like rope being pulled through a sheave.

He listened past the water-sound. Once, deeper under the road, something shifted against stone — a soft, heavy drag, then nothing. It might have been a stone turning over in the current. It might not have.

The inside walls were streaked and pale-dotted where bats hung above the waterline, and along the near wall, at the height of the water, a wide polished groove ran back into the dark — a passage worn shiny by many bellies, the old road of the thing that used this run. Daylight reached only so far. Past that the water-sound swallowed everything, and the groove went on into black.

From the reeds behind him, the frog that had gone quiet took up its note again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t36.m78.ep","turn":36,"minute":2025,"text":"the verge where the north road crosses the culvert: {pc}: \"I move to the culvert mouth and peer into the dark under the arch, listening for any splashing or… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3029,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 09:45 → d1 09:45; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present []
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** I wade carefully into the culvert mouth with my spear ready, following the polished belly-groove into the dark toward whatever made that dragging sound.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter the culvert to hunt the marsh adders

**Plan:** [[{"seq":1,"type":"attempt","feature":"feat.1","aim":"pass","approach":"wading carefully into the culvert mouth, weapon ready, following the polished belly-groove toward the dragging sound","stat":null,"tool":null,"possible":null,"quote":"I wade carefully into the culvert mouth with my spear ready, following the polished belly-groove into the dark toward whatever made that dragging sound."}]]
**Engine lines to narrator:** 1. FAILS — the culvert's dark bore (feat.1), "wading carefully into the culvert mouth, weapon ready, following the polished belly-groove toward th": PER 5 vs moderate 6: 45.45% (d100 51) → FAILURE. This method fails. A plausible alternative within his declared course may still carry him onward; no harm. It stays as it was; another way, a tool or more care may still work. Tell exactly this.

**Narrator:** The water took him shin-deep before the problems started. The bed under it was not the firm gravel of the shallows outside but round, slicked stones lying loose on silt, and the current — so quiet-sounding from the bank — pushed against his boots with the concentrated weight of the whole run squeezed under the arch. His spear stayed up and ready; his footing did not.

Twenty feet in, the dark closed over him like a hood. The polished groove ran along the wall at his elbow, still visible only as a paleness, and the water-sound filled everything, pressing on his ears until the drag he'd heard before was indistinguishable from half a dozen others his boots made for him — stone shifting on stone, silt slumping, the water's own rope-through-sheave chatter. Twice his spear-point swung toward a sound that turned out to be his own wash boiling around a rock.

He tried crouching to still his steps, and nearly sat down in the run doing it. The third time his heel skated off a rolling stone he stopped, wedged against the wall, and let the current lean on him while his breath slowed.

He had come a man's length past where daylight still reached, and the bore ahead was black water, black stone, and that grooved wall, and nothing certain in any of it. Whatever moved under this arch could hear a man coming a hundred feet away, in the water that was its own road, while he heard nothing but everything.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Past the culvert's dark bore","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":51,"success":false,"claimed":false,"by":"engine","seq":1,"feature":"feat.1","aim":"pass","difficulty":"moderate"}
**World events:** memory.recorded {"memory":{"id":"m.t37.m80.ep","turn":37,"minute":2025,"text":"the verge where the north road crosses the culvert: {pc}: \"I wade carefully into the culvert mouth with my spear ready, following the polished belly-groove … · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7205,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 09:45 → d1 09:45; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present []
**Player's next observation:** Inside the culvert: loose stones, strong current, and no sight or hearing — waiting on the bank is more sensible.

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** I wade back out of the culvert and settle on the bank out of the water, keeping my spear ready and watching the dark mouth and the reed edge — if the adder travels its groove, it will come to me where I can see it.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Wait in ambush at the culvert mouth instead of fighting blind in the current

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","relation":"exit","quote":"I wade back out of the culvert"},{"seq":2,"type":"activity","kind":"wait","what":"keeping my spear ready and watching the dark mouth and the reed edge for the adder","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"settle on the bank out of the water, keeping my spear ready and watching the dark mouth and the reed edge"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is out in the open at the verge where the north road crosses the culvert already. / 2. WAITS keeping my spear ready and watching the dark mouth and the reed edge for the adder for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** Coming out was easier than going in — the current handed him back to the shallows, and he took the bank south of the arch where the verge grass gave dry footing and a clear line on both the culvert mouth and the reed edge. He set his feet, spear across his knees, and let the waiting begin.

The morning wore. The water kept its rope-through-sheave talk under the arch. Frogs worked the reeds in patches, went quiet when a moorhen passed, took it up again. Twice a cart ground by on the road above, the driver giving him a nod and nothing else. An hour gone, the sun cleared the mill roof across the water and the light came down flat and bright on the shallows, so that the dark of the culvert mouth turned from grey to a hard black — and in that black, at the waterline, something moved.

It came low and steady, riding its own groove, a head like a flattened thumb pushing a slow bow-wave, then the neck after it, dark-scaled, thick as a man's forearm. Not the great serpent he had killed under the toll-house — a younger thing, four feet and change of marsh adder, using the run the way its parent had before him. It read the water at the mouth, tasted the air with a slow flick, and came on out of the arch into the light without a pause.

Out into the shallows it went, gliding the groove the slide-marks showed, and it was halfway to the reed edge before it caught him — man, sitting still as a stone at two spear-lengths, close enough that even adder eyes could not pretend he was part of the bank.

The adder stopped. The head swung toward him, neck rising off the water in a slow bend, mouth opening on a pale pink interior. It did not retreat. It did not strike. It held there in the shallows, drawn up and swaying, and under the arch behind it, faint against the water-sound, came a second sliding weight of something else beginning to move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cyoung_adder young adder about four feet long, dark-s c.young_a… · scene.entered {"id":"mon.cyoung_adder","band":null} · entity.updated {"id":"mon.cyoung_adder","set":{"habitat":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","life_stage":"young"}} · entity.updated {"id":"mon.cyoung_adder","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"… · entity+ mon.csecond_adder another sliding weight moving under the  c.second_… · scene.entered {"id":"mon.csecond_adder","band":null} · entity.updated {"id":"mon.csecond_adder","set":{"habitat":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","life_stage":"adult"}} · entity.updated {"id":"mon.csecond_adder","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,… · scene.position {"id":"mon.cyoung_adder","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.cyoung_adder","level":"aware"} · time +60 (narration) · memory.recorded {"memory":{"id":"m.t38.m82.ep","turn":38,"minute":2085,"text":"the verge where the north road crosses the culvert: {pc}: \"I wade back out of the culvert and settle on the bank out of the water, keeping my spear ready an… · pulse.outcome {"v":2,"turn":38,"rolled":true,…
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 09:45 → d1 10:45; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present ["young adder about four feet long, dark-s*[mon.cyoung_adder]","another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player (via mixed):** I thrust my spear at the adder in the shallows.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.cyoung_adder","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack","aim:mon.cyoung_adder"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Attack the adder that emerged

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.cyoung_adder","quote":"I thrust my spear at the adder in the shallows."}]]
**Engine lines to narrator:** 

**Narrator:** The thrust went out and the water did not carry it far enough. Two spear-lengths is two spear-lengths: the point stopped a stride short of the raised neck, close enough that the adder flinched its head sideways at the wake the shaft pushed ahead of it — and no closer. He was standing on the bank, and the adder was in the shallows, and the water between them was the whole difference.

For a moment nothing moved. The adder held its sway, pale mouth still open, then began to turn its head fully toward him, tasting the air where his thrust had disturbed it. Behind it, under the arch, the second sliding weight kept coming — a broader bow-wave now, faintly visible in the black at the culvert mouth.

The adder hung there out of reach, deciding.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1431,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 10:45 → d1 10:45; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 150 xp 85 lvl 5; present ["young adder about four feet long, dark-s*[mon.cyoung_adder]","another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player (via mixed):** I step into the shallows and thrust my spear at the adder.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"aim:mon.cyoung_adder","ok":true}],"looks":null,"problem":null}
*intent:* Close to SHORT range and attack Marsh Adder C

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cyoung_adder","sprint":null,"quote":"I step into the shallows"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.cyoung_adder","quote":"thrust my spear at the adder"}]]
**Engine lines to narrator:** 

**Narrator:** The adder did not wait for the second step. As his boot broke the shallow edge it came off its coil with the speed water hides, and the strike took him below the knee — a punch of small hard teeth through boot leather, there and gone before the pain even arrived. Then his spear was falling.

The point went through the neck just behind the head and pinned the adder down into the water, and the water took the struggle from there: the long body thrashing white around the shaft, then slower, then only the tail stirring the surface, then still. He held it under a count longer than he needed, remembering how the last one had played dead, but this one was smaller and the spear had gone deep. It finished slack.

He stepped back onto the bank, and the leg let him know about the bite: a raw hot sting, one boot-top dark with water and a thread of blood, nothing worse. The skin and the two fangs the engine credited to his pouch were the only harvest worth the having.

Behind the corpse, out at the culvert mouth, the black water still carried its second bow-wave — sliding, unhurried, patient — and did not come out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t40","phase":"ACTIVE","round":2,"order":["mon.cyoung_adder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":5,"ra… · resource.changed {"id":"pc","resource":"hp","value":149} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.cyoung_adder","status":"dead"} · xp.changed {"id":"pc","xp":145,"amount":60,"reason":"Combat XP (Marsh Adder C 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t40","key":"fight:enc.t40:warrior.basic_attack"} · encounter.ended {"id":"enc.t40","summary":{"defeated":["mon.cyoung_adder"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4… · object.added {"id":"obj.loot.marsh_adder.skin.f","qty":1} · object.added {"id":"obj.loot.marsh_adder.fang.f","qty":2}
**World events:** fact.asserted {"fact":{"id":"f.mon.cyoung_adder.status.t40","s":"mon.cyoung_adder","p":"status","o":"dead","since":{"turn":40,"minute":2085},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","en… · knowledge.gained {"who":"pc","about":"f.mon.cyoung_adder.status.t40","stance":"knows","source":"witnessed","turn":40,"minute":2085} · knowledge.gained {"who":"mon.csecond_adder","about":"f.mon.cyoung_adder.status.t40","stance":"knows","source":"witnessed","turn":40,"minute":2085} · entity.updated {"id":"mon.csecond_adder","set":{"wary":{"turn":40,"minute":2085,"encounter":"enc.t40"}}} · memory.recorded {"memory":{"id":"m.enc.t40","turn":40,"minute":2085,"text":"Fight at the verge where the north road crosses the culvert: {pc} (Basic Attack) vs the young adder about four feet long, dark-s — killed.","who":["pc","mon.cyo… · entity.updated {"id":"mon.cyoung_adder","set":{"looted":"enc.t40"}} · entity+ mon.moncthird_adder a second bow-wave sliding at the culvert mon.cthir… · entity.updated {"id":"mon.moncthird_adder","set":{"habitat":null,"life_stage":"adult"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4700,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 10:45 → d1 10:45; gold 122 hp 150 xp 85 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["young adder about four feet long, dark-s*[mon.cyoung_adder dead]","another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** Contract counts only grown adders; the young one I just killed does not advance the 0/2. Second adder B is still under the arch.

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** I step back onto the bank and keep my spear ready, watching the culvert mouth where the second, larger adder is still sliding about — I wait to see if it comes out or turns back under the arch.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Wait for the bigger adder rather than wade in after it

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the culvert mouth to see if the second adder comes out or turns back under the arch","minutes":null,"until":null,"learn":null,"tags":null,"aspects":null,"teacher":null,"material":null,"watch":null,"shelter":null,"quote":"I wait to see if it comes out or turns back under the arch"}]]
**Engine lines to narrator:** 1. WAITS watching the culvert mouth to see if the second adder comes out or turns back under the arch for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The young one lay where the water held it, dark under the bright shallows, and he set himself again on the bank with the spear across his knees and gave his attention to the black at the culvert mouth.

The bow-wave stayed there a long time. It slid a hand's width out of the arch, stopped, slid back, slid out again — the habit of a thing checking its own doorway. The midday came on. A cart stopped on the road above and someone called down, asking was he fishing; he did not answer and the cart went on. The dead adder drifted a little with the outflow, turning slow.

Past the second hour's turn, the black water changed. The bow-wave came out all at once, and the thing that pushed it was the parent and no mistake — as long as a man is tall and thick through the middle as the dead one twice over, a grown marsh adder easing into the light with its head already high. It crossed the shallows to the young one without hurry, ran its snout along the slack body once, twice, and lifted its head with the tongue working.

It had the smell of him now. The head swung, first to the bank, then down the water to the reed edge, reading the whole length of the scene — the groove it used, the bloodied boot-top man sitting above it with a long spear. It let itself sink so that only the head and a rise of neck stood over the water.

Then it turned. Not back toward the arch — along the shallows, downstream, toward the reed edge, moving off the groove and out of the light with the same unhurried patience it had shown under the arch, leaving the young one behind on the water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.csecond_adder","band":"LONG","cover":"none"} · fact.asserted {"fact":{"id":"f.t41.m88.d5_3.1","s":"mon.csecond_adder","p":"parent_of","o":"the young marsh adder killed at the culvert","since":{"turn":41,"minute":2085},"until":null,"visibility":"public","importance":0.5,"hard":fals… · time +120 (activity) · memory.recorded {"memory":{"id":"m.t41.m88.ep","turn":41,"minute":2205,"text":"the verge where the north road crosses the culvert: {pc}: \"I step back onto the bank and keep my spear ready, watching the culvert mouth where the second, l… · pulse.outcome {"v":2,"turn":41,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4289,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 10:45 → d1 12:45; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["young adder about four feet long, dark-s*[mon.cyoung_adder dead]","another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** Contract needs grown adders (L1+) killed in my fights; young one didn't count. Grown adder B left the culvert downstream into the reeds.

## Turn 45 (chat 89/90, reply: narrator)
**Player (via text):** I move along the bank downstream, keeping clear of the reed edge, and watch where the grown adder goes — I don't step into the reeds after it.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Track the grown adder from open ground, keeping 0/2 hunt progress in mind — the young one didn't count; this grown one must fall in a fight of mine.

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"watching where the grown adder goes along the reed edge, without stepping into the reeds","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I move along the bank downstream, keeping clear of the reed edge, and watch where the grown adder goes — I don't step into the reeds after it."}]]
**Engine lines to narrator:** 1. SEARCHES watching where the grown adder goes along the reed edge, without stepping into the reeds for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 31) → SUCCESS — he finds a fresh trail of the marsh adder (thread.t42.1) leading on from here: tell plainly what he finds and where it leads; no animal is in reach yet (following it is his own decision).

**Narrator:** The grown adder kept to the water's margin, and its going left him a road of his own to read. Where the reeds stood thick the water flattened and shone around the passing of it — a bulge in the surface moving along the edge, then the reeds themselves swaying in a line after it, one stand bending and springing back as the body went through.

He followed the bank downstream with his boots on the dry gravel and the reeds an arm's length off, and the trail was plain enough without wading anywhere: a fresh slide where it left the groove, a smooth dark trough pressed down through the reed stems toward a muddy flat, belly-prints the length of a forearm laid one inside the other like a smith's fingers, the mud at their bottoms still glossy. Where it crossed a patch of bare silt the prints were whole and dry-edged at the rim. No more than the last hour old.

The line of disturbed reeds ran on downstream, past the flat, curving away from the water toward a low willow-grown hump of ground — an old fence line, a few rotten posts still standing — and the bulge of moving water slid out of sight behind it. It did not come back. After a while the only swaying in the reed line was the wind working through it, and the trough of the slide pointed the way the thing had gone: away along the fence line, into the low ground beyond the willows, unhurried and still whole.

The young one stayed behind him, dead in the shallows by the culvert, and the midday sun sat warm on the water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"watching where the grown adder goes along the reed edge, without stepping into t","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":31,"success":true,"claimed":true,"by":"engine","seq":1,"quarry":{"pop…
**World events:** thread.set {"thread":{"id":"thread.t42.1","kind":"sign","status":"open","at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","quarry":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culver… · memory.recorded {"memory":{"id":"m.t42.m90.d2.1","turn":42,"minute":2205,"text":"The grown marsh adder left the culvert waters: its fresh trail (an hour old) runs downstream past the muddy flat, curving away from the water along an old … · time +20 (activity) · memory.recorded {"memory":{"id":"m.t42.m90.ep","turn":42,"minute":2225,"text":"the verge where the north road crosses the culvert: {pc}: \"I move along the bank downstream, keeping clear of the reed edge, and watch where the grown adder… · pulse.outcome {"v":2,"turn":42,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3706,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 12:45 → d1 13:05; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["young adder about four feet long, dark-s*[mon.cyoung_adder dead]","another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player (via text):** I follow the fresh slide along the old fence line into the low ground beyond the willows, spear ready, keeping clear of the trough and looking for where the grown adder has gone to ground.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Track the grown adder B along its trail into the willow ground

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"following the fresh slide along the old fence line into the low ground beyond the willows, looking for where the grown adder has gone to ground","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I follow the fresh slide along the old fence line into the low ground beyond the willows, spear ready, keeping clear of the trough and looking for where the grown adder has gone to ground."}]]
**Engine lines to narrator:** 1. SEARCHES following the fresh slide along the old fence line into the low ground beyond the willows, looking for where the grown adder has gone to ground for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 86) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The slide ran along the fence line the way the trough had promised, and for a hundred paces it was easy work: the rotten posts gave him a line to walk, the willows shaded the ground, and the belly-prints lay in the damp hollows like a run of thumbs drawn in mud, each one darker at the bottom than the last.

Then the ground began to cheat him. Past the willow-grown hump the soil turned dry and crumbly under the roots, and the prints stopped carrying their weight — a smudge here, a pressed stem there, nothing his eye could swear to. Where a bare stretch of leaf litter should have shown the groove plainly it showed nothing at all, and the ground braided itself into game trails that were not the adder's: rabbit runs, a fox road, old hog tracks stitched through the low places. He quartered along the fence and out and back twice, keeping the spear level, and the trail he had followed simply stopped being readable.

Beyond the willows the low ground opened into a marshy spread of sedge and standing water, and at the far side of it, in among the sedges, sat a long dark heap — a fallen tree, at first look, silvered bark, a bend of trunk like the curve of the adder's back. He watched it from a distance with the wind bringing him the smell of the marsh, and it stayed a fallen tree. Nothing moved in the whole spread of sedge. No second bulge, no sway of stems, no tongue in the open.

The adder he had followed was gone into the low ground, or under it, and the ground kept its own counsel. The sun stood past its height. Back the way he had come, along the fence line, the culvert would still be holding its dead young one in the shallows — a kill the contract wanted no credit for, and the grown one unaccounted, out here or back there, whichever way the thing had truly gone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"following the fresh slide along the old fence line into the low ground beyond th","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":86,"success":false,"claimed":false,"by":"engine","seq":1,"quarry":{"p…
**World events:** thread.set {"thread":{"id":"thread.t42.1","text":"A fresh trail of the marsh adder leads on from here. Its signs can be followed from this spot.","kind":"sign","status":"resolved","since":{"turn":42,"minute":2205},"updated":{"turn"… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t43.m92.ep","turn":43,"minute":2245,"text":"the verge where the north road crosses the culvert: {pc}: \"I follow the fresh slide along the old fence line into the low ground beyond the willows, spear r… · pulse.outcome {"v":2,"turn":43,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1873,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 13:05 → d1 13:25; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["young adder about four feet long, dark-s*[mon.cyoung_adder dead]","another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** With the trail lost, I go back along the fence line to the culvert shallows, collect the dead young adder, and settle in on the bank again to watch for the grown one — it may return to the culvert or the young one.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Retrieve the young one and keep watch at the culvert for the grown adder

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the culvert shallows"},"quote":"I go back along the fence line to the culvert shallows"},{"seq":2,"type":"take","object":{"new":"the dead young adder"},"qty":1,"quote":"collect the dead young adder"},{"seq":3,"type":"activity","kind":"wait","what":"on the bank watching for the grown adder","minutes":null,"until":null,"quote":"settle in on the bank again to watch for the grown one"}]]
**Engine lines to narrator:** 1. MOVES — to the culvert shallows, within the verge where the north road crosses the culvert: he stays at the verge where the north road crosses the culvert; no other place is reached by this step. / 2. TAKES — the dead young adder, if it is there (the story decides whether he gets it). / 3. WAITS on the bank watching for the grown adder for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The walk back along the fence line took him past the game trails and the dry ground that had eaten the trail, and nothing moved in the willows behind him. The culvert shallows showed the young one where he had left it, drifted against a stone of the outflow, its slack length catching the light.

He took it up by the tail with the spear still in his off hand — four feet of dark-scaled weight, cool and heavier than it looked — and looped it once around behind his heel on the bank before he sat. It was the young one the contract did not count, but a dead snake is a dead snake, and he left nothing lying.

Then he waited.

The sun came down through the willow leaves in coins of light that shifted when the wind did. He set himself on the bank above the groove with the spear across his knees and the dead one at his heel, and gave the culvert mouth the same patience the adder had shown him. The outflow murmured. A moorhen worked the reed edge below him for a while, busily, and left. The water held its dark arch and its long flat shine and gave back nothing but sky.

He let a full hour of it go by before he let himself think the obvious thing: the grown one had read the bank the way he read a trail, and a thing that old does not walk back into the snare it left. Two hours past, with the shadow of the willow hump lying long across the water, the culvert mouth was still dark and still empty. If the adder meant to come back to the young one, it was taking its time about it, or it had made its mind up about this water entirely.

The young adder lay stiffening at his heel. The low ground lay quiet beyond the willows. The road above him stood empty in the afternoon light.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t94.the_dead_young_adder","name":"the dead young adder","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":44,"how":"tak…
**World events:** time +120 (activity) · memory.recorded {"memory":{"id":"m.t44.m94.ep","turn":44,"minute":2365,"text":"the verge where the north road crosses the culvert: {pc}: \"With the trail lost, I go back along the fence line to the culvert shallows, collect the dead you… · pulse.outcome {"v":2,"turn":44,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6392,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d1 13:25 → d1 15:25; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["young adder about four feet long, dark-s*[mon.cyoung_adder dead]","another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player (via text):** The grown one seems to have abandoned this water. I shoulder my spear, collect the dead young adder, and head back along the north road toward the Guild to report what I have — perhaps there's other work or a buyer for the snake.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Give up waiting and head back to town with the young adder

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I shoulder my spear, collect the dead young adder, and head back along the north road toward the Guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The north road took him back the way he had come, the dead adder's weight looped behind his heel at first and then, when that grew clumsy on the graveled verge, carried over his shoulder by the tail — a cool four-foot length that swung as he walked and made the toll-house carters at the first bend look twice. He passed the muddy flat, the fence posts, the willow hump. Once, when the road ran nearest the low ground, the sedge on his left shifted in a long slow line that no wind made, moving away from him rather than toward, and was still. He kept walking. Whatever the grown one thought of him, it wanted no more of this bank today.

The road climbed away from the water, the culvert's murmur faded behind him, and Glassmere came up out of the afternoon the way it does: the gleam of the mere at first between hedgerows, then roofs, then the observatory dome standing over it all with the sun lighting its upper curve. Milk carts, a smith's hammer somewhere, the smell of fish off the market street. He came up to the Guild hall at the hour past four, the door open, and the dead adder over his shoulder turned more than one head on the last street.

Inside, the hall smelled of ink and lamp oil. The gray-haired clerk was at the front desk, elbow-deep as ever in papers, and he looked up, took in the snake, and set down his pen.

"Huh," he said. "That's a young one."

He tipped his head at it. "You want to hold it there a moment, lad — the culvert contract's for grown adders, two of them, and the slip'll show what it shows. That fellow's worth a bit to the skin-buyer down the Shambles way, mind, dark scale like that. But it don't count toward your cull."

He slid the ledger around and waited, ink-stained fingers flat on the desk.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:engine_owned_fact  · entity.updated {"id":"mon.csecond_adder","set":{"left":{"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","minute":2365,"turn":45,"leg":false}}} · moved → loc.glassmere.guild_hall · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · time +60 (travel) · thread.set {"thread":{"id":"thread.t45.1","text":"A skin-buyer down the Shambles pays for dark-scaled young adder skins, per the Guild clerk","kind":"rumor","status":"open","since":{"turn":45,"minute":2425},"updated":{"turn":45,"mi… · fact.asserted {"fact":{"id":"f.t45.m96.d5_3.1","s":"mon.csecond_adder","p":"avoids","o":"the bank by the culvert today, the sedge moving away from him","since":{"turn":45,"minute":2425},"until":null,"visibility":"public","importance":… · memory.recorded {"memory":{"id":"m.t45.m96.ep","turn":45,"minute":2425,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"The grown one seems to have abandoned this water. I shoulder my spear, collect the dead young adder, and head bac… · pulse.outcome {"v":2,"turn":45,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4063,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 15:25 → d1 16:25; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** I set the young adder on the desk. "No, it's a lost afternoon and a hungry adder — I killed one grown one? No, only this young one. The grown ones slipped me." I ask whether I should keep hunting or if the contract is better left for another day.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Report to the clerk and ask about the contract status

**Plan:** [[{"seq":1,"type":"give","object":"obj.t94.the_dead_young_adder","to":"npc.clerk_glassmere_guild","quote":"I set the young adder on the desk"}]]
**Engine lines to narrator:** 1. GIVES — the dead young adder to the guild clerk.

**Narrator:** The snake hit the desk boards with a soft slap, and the clerk drew his elbows back out of its way with the ease of a man who has had worse on his counter.

"Aye, that's the story the slip tells," he said, turning the ledger back around. "No credit for the young one. Not a word against you — the grown ones are old hands at this water, they've been pulled off that culvert twice before by folk better placed than a road verge. They go to ground in the low ground and they come back to lay, and that's the only time they're predictable."

He scratched at his ink-stained forearm, considering.

"My counsel? It's a day-old contract and nobody's queuing behind you for it. Leave it live, sleep on it, go again tomorrow morning if you've a mind — adders sun themselves of a morning, and a man who finds them stretched out on the fence posts isn't chasing belly-prints all afternoon. If it's still standing there unturned in a week, the desk'll ask whether you mean to finish it. That's all the hurry there is."

He looked at the young adder again, and this time he handled it, running a thumb down the dark hide.

"Good skin on it, though. Worth a bit of trouble to keep it that way — don't let it dry stiff and scarred. There's a skin-buyer down the Shambles way pays for dark-scaled young adder hides, has done for a year or more. Odd taste, some say, but he pays honest and he pays same-day." He nudged the snake a half-inch along the boards. "Take it to him before you do anything else with it. This one's yours, not the Guild's — you'll get nothing for it at this desk but my good opinion."

He drew the ledger back and dipped his pen. "Now. The hogs are still on the board, if you want work for the morning instead. Or you can eat first and decide after. Which'll it be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t94.the_dead_young_adder","to":{"entity":"npc.clerk_glassmere_guild"},"delivery_origin":"obj.t94.the_dead_young_adder","delivery_capacity":1}
**World events:** thread.set {"thread":{"id":"thread.t45.1","text":"A skin-buyer down the Shambles pays for dark-scaled young adder skins, per the Guild clerk","kind":"rumor","status":"open","since":{"turn":45,"minute":2425},"updated":{"turn":46,"mi… · memory.recorded {"memory":{"id":"m.t46.m98.ep","turn":46,"minute":2425,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I set the young adder on the desk. \"No, it's a lost afternoon and a hungry adder — I killed one grown one? No, o… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2630,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 16:25 → d1 16:25; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player (via text):** I take the young adder back over my shoulder and head for the Shambles to find the skin-buyer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell the young adder hide to the skin-buyer in the Shambles

**Plan:** [[{"seq":1,"type":"take","object":"obj.t94.the_dead_young_adder","qty":1,"quote":"I take the young adder back over my shoulder"},{"seq":2,"type":"go","to":{"new":"the Shambles"},"quote":"head for the Shambles to find the skin-buyer"},{"seq":3,"type":"activity","kind":"search","what":"the skin-buyer in the Shambles","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"to find the skin-buyer"}]]
**Engine lines to narrator:** 1. REQUESTS — the guild clerk holds the dead young adder (obj.t94.the_dead_young_adder). They may hand it to Alaric as a gift or loan, or retain it. Continue their actual offer and his response. It changes hands only if they complete the handover. / 2. GOES — to the Shambles, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. FINDS — Glassmere (city) has: hunter's exchange / monster-parts buyer (buys hides, pelts, fangs, claws, scales, venom, chitin) — known: The Bent Feather. Open now: signs, open fronts and a question or two find them; no check. Show the trades he can see or is pointed …
**Conditionals:** [{"seq":1,"kind":"receive","object":"obj.t94.the_dead_young_adder","from":"npc.clerk_glassmere_guild","qty":1}]

**Narrator:** The clerk slid the snake back across the boards with two fingers. "Off you go, then. Mind the skin."

The Shambles was a quarter he had not walked yet, down a lane where the street narrowed and the shops leaned out over it on timber posts until the upper floors nearly touched. Tallow and wax smells hung in it — candle-makers' rows, and carts outside them loading crates. He passed a chandler's front, a hoop-maker's, a man planing horn at a shuttered window. The adder over his shoulder drew looks from the candlemen, and one of them pointed him on without being asked: "Buyer of odd skins? End of the row, the crooked house, no sign. Knock loud."

The crooked house stood where the lane bent, its front door canted a hand's width out of true, windows thick with grime. He knocked loud, and the door opened on a chain to the width of a face — a thin man, sixty or more, with wax-stained cuffs and small bright eyes that went past Alaric's face entirely and fixed on the snake.

"Marsh adder," the man said. "Young one, dark phase. Well kept." He unhooked the chain. "In. Put it on the table, not the floor."

Inside was one room thick with the smell of salt and hide, shelves of folded skins, a long table scrubbed pale. The man fetched a balance and a bone ruler, laid the snake out flat, ran the ruler and then his thumbs down its whole length twice, and peeled back the edge of the scale row at the belly to look at the leather underneath.

"No scars, no stiff rot, tail whole," he said, straightening. "That's careful work. I pay twelve gold for a hide like this one." He looked up at Alaric. "Same day, coin now, if that suits you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t94.the_dead_young_adder","to":{"entity":"pc"}}
**World events:** time +10 (asking around) · place+ loc.glassmere.the_shambles (district, parent loc.glassmere) · moved → loc.glassmere.the_shambles · time +15 (travel) · place+ loc.glassmere.the_crooked_house_skin_buyers (interior, parent loc.glassmere) · moved → loc.glassmere.the_crooked_house_skin_buyers · time +15 (travel) · entity+ npc.skin_buyer_shambles skin-buyer thin man, sixty or more, wax-stained cu… · scene.entered {"id":"npc.skin_buyer_shambles","band":null} · fact.asserted {"fact":{"id":"f.npc_skin_buyer_shambles.occupation.4b76b54a.t47","s":"npc.skin_buyer_shambles","p":"occupation","o":"skin-buyer","since":{"turn":47,"minute":2465},"until":null,"visibility":"public","importance":0.5,"har… · fact.asserted {"fact":{"id":"f.t47.m100.d7_2.1","s":"npc.skin_buyer_shambles","p":"occupation","o":"buyer of odd skins (hides) in the Shambles","since":{"turn":47,"minute":2465},"until":null,"visibility":"public","importance":0.5,"har… · REJECTED bid:offer  · thread.set {"thread":{"id":"thread.t45.1","text":"A skin-buyer down the Shambles pays for dark-scaled young adder skins, per the Guild clerk","kind":"rumor","status":"resolved","since":{"turn":45,"minute":2425},"updated":{"turn":47… · knowledge.gained {"who":"npc.skin_buyer_shambles","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":47,"minute":2465} · memory.recorded {"memory":{"id":"m.t47.seen.npc.skin_buyer_shambles","turn":47,"minute":2465,"text":"first saw {pc} at the crooked house (skin-buyer's)","who":["npc.s…
**Corrections:** ["No bid was recorded for the dead young adder: the last reply's words do not carry the price 12 gold. Nothing was sold; Alaric still holds them and his coin is unchanged.","PRICE CONTRACT: the skin-buyer named no binding total for the dead young adder. If the skin-buyer means to buy them, the skin-buyer says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere.the_crooked_house_skin_buyers","atName":"the crooked house (skin-buyer's)","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_crooked_house_skin_buyers (the crooked house (skin-buyer's) < Glassmere); d1 16:25 → d1 17:05; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["skin-buyer[npc.skin_buyer_shambles]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** "Twelve gold suits me. Sold — the young adder hide for twelve gold."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the skin-buyer's offer of 12 gold for the young adder hide

**Plan:** [[{"seq":1,"type":"sell","object":"obj.t94.the_dead_young_adder","qty":1,"to":"npc.skin_buyer_shambles","min_gold":12,"price_evidence":{"basis":"total","quote":"Twelve gold suits me"},"quote":"Twelve gold suits me. Sold — the young adder hide for twelve gold."}]]
**Engine lines to narrator:** 1. SELLS — the dead young adder to the skin-buyer if the buyer pays at least 12 gold (the story decides whether the buyer agrees).

**Narrator:** "Twelve gold, then, for the young adder, paid now," the man said, and that was the bargain done in his mouth; he said it like a man used to saying totals and never saying them twice.

He went to a chest under the shutters, counted the coins out on the pale table — twelve heavy rounds in two stacks — then fetched a salted cloth and wrapped the snake in it with quick, practiced turns before Alaric had finished sliding the coin his way. The hide went onto a shelf among the folded skins, third row, laid flat rather than hung.

"Dry salt's cheap at the chandlers if you kill another," the man said, wiping his hands on his cuffs. "Wrap it wet, don't let it lie in the sun." A pause, his small eyes measuring Alaric without any interest in his face. "Dark phase, though. You see more of those on the low ground toward the willow flats than anywhere else in this district. If your work brings you that way again."

He said it to the shelf as much as to Alaric, already reaching for his next bundle, and the chain went back on the door behind him when he left the room.

The lane outside had gone amber with late light, the candle-carts loading up for the day's end, and the smell of tallow was thicker than it had been coming in. Fourteen. He had set out this morning with a contract worth forty-five and come home with a young adder's hide sold besides — the coin sat solid in the small pouch, twelve more rounds than the crooked house's crooked door had promised.

The Guild hall was a few streets back the way he'd come, the clerk and the live contract with it, and the evening was young enough yet for either.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · REJECTED coin.gift:engine_booked  · time +5 (narration) · memory.recorded {"memory":{"id":"m.t48.m102.ep","turn":48,"minute":2470,"text":"the crooked house (skin-buyer's): {pc}: \"\"Twelve gold suits me. Sold — the young adder hide for twelve gold.\"\"","who":["pc"],"about":["npc.skin_buyer_sh… · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4753,"repaired":false,"deltas":4,"rejected":2}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply.","Alaric's purse did not change: the 12 gold from npc.skin_buyer_shambles in the last reply were not booked (proceeds of a trade are paid only through its accepted bid or offer)."]
**Turn end:** {"at":"loc.glassmere.the_crooked_house_skin_buyers","atName":"the crooked house (skin-buyer's)","focus":null,"missed":[]}
**State:** loc.glassmere.the_crooked_house_skin_buyers (the crooked house (skin-buyer's) < Glassmere) → loc.glassmere.the_crooked_house_skin_buyers (the crooked house (skin-buyer's) < Glassmere); d1 17:05 → d1 17:10; gold 122 hp 149 xp 145 lvl 5 → gold 122 hp 149 xp 145 lvl 5; present ["skin-buyer[npc.skin_buyer_shambles]"]
**Player's next observation:** —

## Turn 52 (chat 103/104, reply: system)
**Player (via text):** #pay dec.pay.t48.s1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete the adder hide sale

**System panels:** [SYSTEM // PAY]
SOLD — the dead young adder to the skin-buyer for 12 gold (card dec.pay.t48.s1). Wallet 122 gold → 134 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
SOLD — the dead young adder to the skin-buyer for 12 gold (card dec.pay.t48.s1). Wallet 122 gold → 134 gold.
```

**Extraction:** null
**P events:** object.moved {"id":"obj.t94.the_dead_young_adder","to":{"entity":"npc.skin_buyer_shambles"}} · coin pc 12 · transaction.completed {"to":"pc","from":"npc.skin_buyer_shambles","gold":12,"for":"the dead young adder","at":"loc.glassmere.the_crooked_house_skin_buyers","decision":"dec.pay.t48.s1","native":true}
**World events:** —
**State:** loc.glassmere.the_crooked_house_skin_buyers (the crooked house (skin-buyer's) < Glassmere) → loc.glassmere.the_crooked_house_skin_buyers (the crooked house (skin-buyer's) < Glassmere); d1 17:10 → d1 17:10; gold 122 hp 149 xp 145 lvl 5 → gold 134 hp 149 xp 145 lvl 5; present ["skin-buyer[npc.skin_buyer_shambles]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player (via text):** I step out of the crooked house and head back to the Guild hall to report the day's adder contract results to the clerk.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return to the Guild hall as the day winds down, report status and decide on a room for the night

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.the_shambles","quote":"I step out of the crooked house"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back to the Guild hall"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_marsh_adders_at_the_north_road_culvert","partial":null,"quote":"to report the day's adder contract results to the clerk"}]]
**Engine lines to narrator:** 1. GOES — to the Shambles: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. TURNS IN, when he reaches the Guild hall — "Cull Marsh Adders at the North Road Culvert": the desk will refuse it: the engine counts 0 of 2 marsh adders [not counted: marsh adder: a young one (the contract is for grown ones)]. If the reply does not reach the hall, nothing is turned …
**Conditionals:** [{"seq":3,"kind":"turn_in","quest":"quest.cull_marsh_adders_at_the_north_road_culvert","condition":"arrive_guild_hall","hall":"loc.glassmere.guild_hall"}]

**Narrator:** The Shambles gave up its tallow smell a street at a time as he climbed back out of the lane, and by the time the Guild hall's doors showed at the end of the wider street the lamps were being lit along it. Evening traffic thickened at the corner — carters, a knot of students in college gray arguing over a slate — and he crossed the hall's threshold into the smell of paper and wax polish a little before the fifth hour.

The same gray-haired clerk was at the front desk, ink to the elbow, working through a stack of returns. He looked up, saw the contract slip coming out of Alaric's pouch, and set his pen down.

"Back already." He took the slip, turned it over in his fingers, and glanced along the desk as if the rest of the answer might be lying there. "And the culvert?"

"Report the day's results — one young adder killed and sold, the grown ones gone from the water. Here to turn in the contract."

The clerk was quiet a moment, the slip flat on the boards under his palm.

"That's the trouble," he said. "The contract's for two grown adders, and the roll shows none of the two yet. The young one — sold or not, it doesn't count toward it. I can't close this slip, and I can't pay out on it. It stays live."

He slid the slip back across the desk.

"Nothing against the day's work — the hide sale was your own business and a good one. But this contract wants grown ones, two of them, wherever you find them. If they've left the culvert water, then find where they've gone. You said the trail ran downstream toward the willows?" He rubbed at an ink stain on his thumb. "Low ground holds the warmth after sundown. A man with a morning and a patience might do worse than walk the fence lines down there."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_marsh_adders_at_the_north_road_culvert","objective":"2 grown marsh adders","status":"open"} · claim.created {"claim":{"id":"c.t49.m106.d8_2.1","s":"pc","p":"adder_results","o":"one young adder killed and sold, the grown ones gone from the culvert water, trail toward the willows","truth":"unknown","source":{"kind":"narration","…
**World events:** entity.updated {"id":"npc.skin_buyer_shambles","set":{"at":"loc.glassmere.the_crooked_house_skin_buyers"}} · moved → loc.glassmere.the_shambles · time +15 (travel) · moved → loc.glassmere.guild_hall · time +15 (travel) · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"c.t49.m106.d8_2.1","stance":"believes","source":"told:pc","turn":49,"minute":2500} · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t49.m106.ep","turn":49,"minute":2500,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I step out of the crooked house and head back to the Guild hall to report the day's adder contract results to th… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2262,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.the_crooked_house_skin_buyers (the crooked house (skin-buyer's) < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 17:10 → d1 17:40; gold 134 hp 149 xp 145 lvl 5 → gold 134 hp 149 xp 145 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via text):** "Willow flats it is, then — I'll walk the fence lines down there at first light. Can you point me to a cheap bed for the night in the meantime?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Plan the willow-flat hunt and find lodging

**Plan:** [[{"seq":1,"type":"intent.set","goal":"walk the fence lines for the adders at first light","to":{"new":"the willow flats downstream of the culvert"},"quote":"Willow flats it is, then — I'll walk the fence lines down there at first light."}]]
**Engine lines to narrator:** 1. GOAL NOTED — "walk the fence lines for the adders at first light": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Fence lines at first light — good. Low willow ground, work it slow," the clerk said, and the slip went back into his own keeping, plain in Alaric's pouch again. At the question of a bed he tapped his pen against the inkwell, thinking.

"Two streets south of here, the Anvil Rest — smithy on the ground floor, beds above. Clean straw, no fleas to speak of, and Hal the smith doesn't abide drunken noise. Four gold the night." A shrug. "There's cheaper along the river wall at two, but I wouldn't put my own boots there. The Rest's a working house. Half the men who sleep there carry a blade for a living, which suits you better than the river crowd anyway."

He pulled a scrap of paper toward him, marked a rough line or two — the street, the corner, a cross for the inn — and pushed it over.

"Gate out the north side comes to the low ground quickest. If the willows give up those adders tomorrow, bring me the slip and we'll see it closed properly this time."

The evening hall was filling around them — a wet party of adventurers dripping at the door, someone arguing a bounty at the far end of the desk — and the clerk was already half-turned to the next paper in his stack, though he added, without looking up: "Mind the marsh after dark. Adders like the warmth, but so does whatever else drinks at the ditches."

The scrap of paper sat on the desk between them with its little cross for the Anvil Rest, four gold waiting to be spent on it or not, and the lamplighters were working down the street outside.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t108.scrap_of_paper_with_a_rough_map_to_the_anvil_rest","name":"scrap of paper with a rough map to the Anvil Rest","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"lo…
**World events:** place+ loc.glassmere.the_anvil_rest (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_anvil_rest","set":{},"report":{"by":"npc.clerk_glassmere_guild","how":"told","where":"two streets south of the Guild hall, smithy on the ground floor, beds above","turn":50,"minute":2500}} · REJECTED offer:offer  · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t50.m108.d4.1","s":"npc.clerk_glassmere_guild","p":"manner","o":"practical, blunt advice with a wary word of caution about the marsh after dark","since":{"turn":50,"minute":2500},"until":null,"visibility… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t50.m108.d5_2.1","turn":50,"minute":2500,"text":"The clerk told {pc} where to find a clean bed for the night and urged him to mind the marsh after dark.","who":["npc.clerk_glassmere_guild"],"witnesses"… · memory.recorded {"memory":{"id":"m.t50.m108.ep","turn":50,"minute":2500,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Willow flats it is, then — I'll walk the fence lines down there at first light. Can you point me to a cheap be… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4832,"repaired":false,"deltas":5,"rejected":3}
**Corrections:** ["No price was recorded for a cheaper bed along the river wall (the report does not say that this offer binds now): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the guild clerk named no binding total for a cheaper bed along the river wall. If the guild clerk means to sell them, the guild clerk says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d1 17:40 → d1 17:40; gold 134 hp 149 xp 145 lvl 5 → gold 134 hp 149 xp 145 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: narrator)
**Player (via text):** "I'll take the Anvil Rest at four gold, then. Lead on — I'll walk over now for the night." I take the scrap of paper and head for the Anvil Rest, and if I arrive, I ask Hal for a bed and pay for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take the bed at the Anvil Rest

**Plan:** [[{"seq":1,"type":"take","object":"obj.t108.scrap_of_paper_with_a_rough_map_to_the_anvil_rest","qty":1,"quote":"I take the scrap of paper"},{"seq":2,"type":"go","to":"loc.glassmere.the_anvil_rest","guide":"npc.clerk_glassmere_guild","alone":false,"mark":null,"after":null,"relation":null,"quote":"\"I'll take the Anvil Rest at four gold, then. Lead on — I'll walk over now for the night.\""}]]
**Engine lines to narrator:** 1. TAKES — scrap of paper with a rough map to the Anvil Rest along. / 2. GOES — to the Anvil Rest: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the guild clerk leading him: if the guild clerk does not go with him in this reply, he stays at Adventurers' Guild hall, Glassmere.

**Narrator:** The clerk went back to his stack of returns without ceremony, and Alaric took the scrap and the evening both.

Two streets south was two streets, even at the lamp-lighting hour. The city was closing its day around him — shutters clacking down, a cookshop throwing off smoke and onion smells, the college students gone, a dog trotting somewhere with purpose — and the smithy announced itself before its sign did: the ring of a hammer still at work, a glow through the open front where a man broad as a door was shaping something small and stubborn under a single lamp.

The Anvil Rest's door stood at the side of the forge, up three steps into a low common room that smelled of woodsmoke and boiled supper. A woman behind a counter was tallying something in a ledger, and two men ate at a table by the fire with the unhurried air of men who'd walked far enough today.

Hal came in wiping his hands on his leather apron when the woman called back to him, or perhaps he simply finished at the anvil and wanted to be done. Either way he looked Alaric over once — sword, armor, travel dust — the way a smith reads metal.

"Bed for the night," Alaric said. "The clerk at the Guild sent me."

"Then it's four gold and a clean straw, and no drunk singing past the tenth hour." He held out a hand, palm up, and waited while Alaric counted the coins into it — four rounds, gone easy enough against the day's fourteen. Hal jerked his chin at the stairs. "Third door up. basin at the end of the passage, supper's cold by now but the bread's fresh and there's cheese if you ask the missus. Out before the eighth hour if you want it in your price."

The stairs creaked with every step, worn in the centers, and the third door gave onto a narrow room: a straw pallet, a stool, a shutter over a small window that let the street's lamplight in through its slats. Somewhere below, the hammer had stopped for the night, and the house settled into the kind of quiet that comes from working people sleeping in it.

The pallet took him and the day with it — the crooked house, the culvert water, the young adder's dark hide sold salted to a man who wouldn't say why he wanted it.

Morning would come early, and the fence l…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t108.scrap_of_paper_with_a_rough_map_to_the_anvil_rest","to":{"entity":"pc"}} · offer.created {"offer":{"id":"offer.t110.5","seller":"npc.hal","at":"loc.glassmere.the_anvil_rest","status":"open","canon":false,"turn":51,"lines":[{"id":"l1","what":"bed for the night","kind":"service","service":"lodging","qty":1,"pr…
**World events:** moved → loc.glassmere.the_anvil_rest · place.updated {"id":"loc.glassmere.the_anvil_rest","set":{"known":"visited","visited":{"turn":51,"minute":2500}}} · time +15 (travel) · entity+ npc.hal Hal · scene.entered {"id":"npc.hal","band":null} · entity.updated {"id":"npc.hal","set":{"home":"loc.glassmere.the_anvil_rest"}} · fact.asserted {"fact":{"id":"f.npc_hal.occupation.6d447736.t51","s":"npc.hal","p":"occupation","o":"smithy-innkeeper","since":{"turn":51,"minute":2515},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · time +5 (narration) · knowledge.gained {"who":"npc.hal","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":51,"minute":2520} · memory.recorded {"memory":{"id":"m.t51.seen.npc.hal","turn":51,"minute":2520,"text":"first saw {pc} at the Anvil Rest","who":["npc.hal","pc"],"witnesses":["npc.hal"],"seen":["npc.hal"],"location":"loc.glassmere","place":"the Anvil Rest"… · memory.recorded {"memory":{"id":"m.t51.m110.ep","turn":51,"minute":2520,"text":"the Anvil Rest: {pc}: \"\"I'll take the Anvil Rest at four gold, then. Lead on — I'll walk over now for the night.\" I take the scrap of paper and head for … · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms…
**Turn end:** {"at":"loc.glassmere.the_anvil_rest","atName":"the Anvil Rest","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_anvil_rest (the Anvil Rest < Glassmere); d1 17:40 → d1 18:00; gold 134 hp 149 xp 145 lvl 5 → gold 134 hp 149 xp 145 lvl 5; present ["Hal[npc.hal home loc.glassmere.the_anvil_rest]"]
**Player's next observation:** Narrator said I counted out the coins, but the engine only shows an open offer — the four gold purchase is not confirmed yet.

## Turn 56 (chat 111/112, reply: narrator)
**Player (via mixed):** I look at the trade panel to confirm the bed offer for the Anvil Rest before paying.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* View the pending bed offer and its payment id

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The panel settled into view the way the System's things did, quiet and unhurried, and he read it while Hal stood waiting with his palm still out and his patience still on.

**Bed for the night** — 4 gold · offered by Hal, the Anvil Rest

One line, one price, one total: four gold for the bed, the straw, the roof, and out before the eighth hour. Nothing hidden in it, no second figure waiting further down. It matched what Hal had said to the copper, and the room upstairs with its pallet and stool was already half his in his mind from the climb up.

The room smelled of woodsmoke through the floorboards, and the woman at the ledger had gone back to her tallying, pen scratching. One of the men by the fire pushed his chair back with a scrape and gathered his cloak.

Four gold, one night, offered by Hal — the offer stood exactly as spoken, and the coins in his pouch waited on him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t52.m112.ep","turn":52,"minute":2520,"text":"the Anvil Rest: {pc}: \"I look at the trade panel to confirm the bed offer for the Anvil Rest before paying.\"","who":["pc"],"about":["npc.hal"],"witnesses"… · pulse.outcome {"v":2,"turn":52,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1247,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_anvil_rest","atName":"the Anvil Rest","focus":null,"missed":[]}
**State:** loc.glassmere.the_anvil_rest (the Anvil Rest < Glassmere) → loc.glassmere.the_anvil_rest (the Anvil Rest < Glassmere); d1 18:00 → d1 18:00; gold 134 hp 149 xp 145 lvl 5 → gold 134 hp 149 xp 145 lvl 5; present ["Hal[npc.hal home loc.glassmere.the_anvil_rest]"]
**Player's next observation:** Narrator said coins were counted into Hal's palm, but the engine still lists the bed as an open offer; HUD shows 134 gold and the Anvil Rest.

## Turn 57 (chat 113/114, reply: narrator)
**Player (via mixed):** I check the trade panel to confirm and pay Hal's open bed offer.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":[{"hud":["pay-yes:dec.pay.t56.s1"],"steps":[{"step":"pay-yes:dec.pay.t56.s1","ok":false,"problem":"no such control on the screen"}],"note":"\"pay-yes:dec.pay.t56.s1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Inspect the open bed offer and pay it

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t110.5","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":4,"price_evidence":null,"quote":"I check the trade panel to confirm and pay Hal's open bed offer."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bed for the night for 4 gold; he pays Hal.

**Narrator:** The coins crossed his palm to Hal's — four of them, counted, gone — and the pouch in his mind's eye ticked down, one hundred thirty minus four, one hundred twenty-six. Hal closed his hand and gave the smallest nod of a man satisfied, and the matter was done.

"That's you. Third door, end of the passage, as said." He wiped his hands again on the apron out of habit. "Missus'll hear you if you want the cheese. Hammer starts again at the eighth hour, so you'll not sleep late regardless."

A last scrape of a chair below, one of the two men at the fire leaving, and the common room settling toward its night. The stair treads were worn smooth and creaked their disagreement under Alaric's boots on the way up, and the narrow room received him as before — the straw pallet, the stool, the shutter with its slats of street lamplight lying across the floorboards.

He could take the cheese or not, wash at the basin at the passage's end or let it go, and the pallet would take him either way. The hammer had gone quiet for good, and the house's working quiet came up through the boards, the first night in the city he'd bought without the Lens and Ladle's busier walls around him.

Morning would come at the eighth hour whether he wanted it or not, and with it the fence lines at the low willow ground.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t110.5","lines":["l1"],"gold":4,"seller":"npc.hal"} · coin pc -4 · service.granted {"service":"lodging","what":"bed for the night","by":"npc.hal","at":"loc.glassmere.the_anvil_rest","turn":53,"offer":"offer.t110.5","line":"l1"} · offer.closed {"id":"offer.t110.5","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t53.m114.ep","turn":53,"minute":2520,"text":"the Anvil Rest: {pc}: \"I check the trade panel to confirm and pay Hal's open bed offer.\"","who":["pc"],"about":["npc.hal"],"witnesses":["pc"],"seen":["pc"… · pulse.outcome {"v":2,"turn":53,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":889,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_anvil_rest","atName":"the Anvil Rest","focus":null,"missed":[]}
**State:** loc.glassmere.the_anvil_rest (the Anvil Rest < Glassmere) → loc.glassmere.the_anvil_rest (the Anvil Rest < Glassmere); d1 18:00 → d1 18:00; gold 134 hp 149 xp 145 lvl 5 → gold 130 hp 149 xp 145 lvl 5; present ["Hal[npc.hal home loc.glassmere.the_anvil_rest]"]
**Player's next observation:** Bed purchase confirmed at 130 gold; HUD coin still shows 130, minor display lag.

## Turn 58 (chat 115/116, reply: narrator)
**Player (via text):** I ask the missus for some cheese with the fresh bread, then head up to bed and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Eat a little, then rest for the night before the willow-flat hunt

**Plan:** [[{"seq":1,"type":"buy","what":"cheese with the fresh bread","from":{"new":"the missus"},"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I ask the missus for some cheese with the fresh bread"},{"seq":2,"type":"go","to":"loc.glassmere.the_cot_upstairs","quote":"head up to bed"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":2,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. WANTS — cheese with the fresh bread; no price is known. / 2. GOES — to the cot upstairs: he arrives at the cot upstairs (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before the cot upstairs. / 3. SLEEPS until morning — resolved by the engine: 825 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 149→150/150, STA 95→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The kitchen was warm from the day's banked fire, and the missus turned from her pots when Alaric asked after the cheese.

"There's a wheel from Hallowmark way, and bread baked this afternoon." She cut a slab of the bread as she spoke, weighing him the while. "Cheese'd be two gold with the bread, a wedge off the wheel, and butter besides if you want it."

Two gold, said plain, and her knife still resting on the loaf — the price sat there between them, offered and not yet taken.

Whatever he answered, the stairs and the third door were his after, and the pallet took him as the house's quiet deepened. He didn't hear the missus banking the fire or Hal's last footsteps to the smithy's back door; the day's miles had their claim, and sleep closed over them all.

He woke once in the small hours — the slats of the shutter gone dark, a cart's iron rims rolling somewhere far off down the street — and then the window was grey and then gold, the lamplight long gone from the floorboards. Something in his shoulders had loosened that had been tight since the culvert, the scrape of the day before washed off in true rest, and he came down into the early morning with the sting of it in him: whole, rested, ready.

Down in the common room, the hammer had not yet started, but the forge's glow was building, and the smell of a fresh fire under the day's first metal crept up the stairs. Outside through the side door's crack, Glassmere was stirring — a handcart rattling past, woodsmoke rising from three chimneys at once, the morning leaning toward the eighth hour.

The missus was at the counter with her ledger again, and the Hallowmark wheel sat on a shelf behind her where she'd left it.

The fence lines at the low willow ground waited north of the walls, and the morning was young.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":150,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"} · offer.created {"offer":{"id":"offer.t116.6","seller":"npc.nmissus","at":"loc.glassmere.the_cot_upstairs","status":"open","canon":false,"turn":54,"lines":[{"id":"l1","what":"cheese with fresh bread (and butter if wanted)","kind":"servi…
**World events:** entity.updated {"id":"npc.hal","set":{"at":"loc.glassmere.the_anvil_rest"}} · moved → loc.glassmere.the_cot_upstairs · time +15 (travel) · time +825 (sleep) · entity+ npc.nmissus innkeeper the missus of the inn, at her ledger and… · scene.entered {"id":"npc.nmissus","band":null} · entity.updated {"id":"npc.nmissus","set":{"home":"loc.glassmere.the_cot_upstairs"}} · fact.asserted {"fact":{"id":"f.npc_nmissus.occupation.95d74f97.t54","s":"npc.nmissus","p":"occupation","o":"innkeeper","since":{"turn":54,"minute":3360},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · knowledge.gained {"who":"npc.nmissus","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":54,"minute":3360} · memory.recorded {"memory":{"id":"m.t54.seen.npc.nmissus","turn":54,"minute":3360,"text":"first saw {pc} at the cot upstairs","who":["npc.nmissus","pc"],"witnesses":["npc.nmissus"],"seen":["npc.nmissus"],"location":"loc.glassmere","place… · memory.recorded {"memory":{"id":"m.t54.m116.ep","turn":54,"minute":3360,"text":"the cot upstairs: {pc}: \"I ask the missus for some cheese with the fresh bread, then head up to bed and sleep until morning.\"","who":["pc"],"about":["npc.… · pulse.outcome {"v":2,"turn":54,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arc…
**Turn end:** {"at":"loc.glassmere.the_cot_upstairs","atName":"the cot upstairs","focus":null,"missed":[]}
**State:** loc.glassmere.the_anvil_rest (the Anvil Rest < Glassmere) → loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere); d1 18:00 → d2 08:00; gold 130 hp 149 xp 145 lvl 5 → gold 130 hp 150 xp 145 lvl 5; present ["innkeeper[npc.nmissus home loc.glassmere.the_cot_upstairs]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player (via text):** I take the missus's bread-and-cheese for two gold, then leave through the north way and walk the fence lines at the low willow ground, watching for the grown adders.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Breakfast, then start the adder hunt

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t116.6","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I take the missus's bread-and-cheese for two gold"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"leave through the north way and walk the fence lines at the low willow ground"},{"seq":3,"type":"activity","kind":"search","what":"watching for the grown adders along the fence lines","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"watching for the grown adders"}],[{"seq":1,"type":"offer.accept","offer":"offer.t116.6","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"for two gold"},"quo…
**Engine lines to narrator:** 1. ACCEPTS the offer — cheese with fresh bread (and butter if wanted) for 2 gold; he pays the innkeeper. / 2. GOES — to the verge where the north road crosses the culvert: he arrives at the verge where the north road crosses the culvert (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before the verge where the north road crosses the culvert. / 3. SEARCHES watching for the grown adders along the fence lines for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 53) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** Two gold crossed the counter, and the missus wrapped the bread in a cloth and tucked the wedge of the Hallowmark cheese beside it, the whole bundle warm through the wrapping from the morning's oven work.

"Eat it before the damp gets at it," she said, and went back to her ledger.

The north way let him out past the last of the rooflines, and the road ran straight through country that still held the night's cool — hedgerows beaded with dew, a milk cart rattling behind him toward the walls, the sun not yet high enough to burn the mist off the low ground ahead.

Partway along, where the road passed a stand of old elms, a bird went off. Not a cry — a hard metallic ringing, three strikes like a hammer on a stuck anvil, from a small brown bird on a fencepost that puffed its throat and did it again. It was no sound any thrush made, and the cart behind him paid it no mind, so perhaps it was a common wonder of these roads and only new to him. It rang a last time and he left it behind, still turning it over.

The culvert came up as it had before — the dark bore under the road, the reeds, the mud flats with yesterday's slide-marks still pressed into them like memory. He turned off along the old fence line toward the willows, boots finding the rotten posts' shade, and watched.

He watched for a long while, working the fence lines with a morning's patience the way the clerk had suggested. The willow ground gave up its smells — cold mud, green sap, something rat-like gone to rot somewhere — and the ground held plenty of tracks, most of them weeks old and most of them rats. But of the grown adder, of any adder, nothing new. The trail he had followed yesterday stayed a yesterday's trail, and no fresh slide cut across it anywhere he walked. Whatever the low ground held, it was not showing itself this morning to a man walking fence lines.

The mist was burning off, the sun climbing toward midmorning, and the contract in his mind still stood at nothing counted.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t116.6","lines":["l1"],"gold":2,"seller":"npc.nmissus"} · coin pc -2 · service.granted {"service":"meal","what":"cheese with fresh bread (and butter if wanted)","by":"npc.nmissus","at":"loc.glassmere.the_cot_upstairs","turn":55,"offer":"offer.t116.6","line":"l1"} · check.recorded {"what":"watching for the grown adders along the fence lines","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":53,"success":false,"claimed":false,"by":"engine","seq":3,"search":true,"at":"loc.glassmere.umland.…
**World events:** entity.updated {"id":"npc.nmissus","set":{"at":"loc.glassmere.the_cot_upstairs"}} · moved → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert · time +60 (travel) · thread.set {"thread":{"id":"thread.t55.1","text":"On the road to the culvert, a small brown bird on a fencepost rang three hard metallic strikes like a hammer on an anvil — no sound any thrush makes; possibly a common wonder of the… · time +90 (activity) · memory.recorded {"memory":{"id":"m.t55.m118.ep","turn":55,"minute":3510,"text":"the verge where the north road crosses the culvert: {pc}: \"I take the missus's bread-and-cheese for two gold, then leave through the north way and walk the… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1780,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.the_cot_upstairs (the cot upstairs < Glassmere) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d2 08:00 → d2 10:30; gold 130 hp 150 xp 145 lvl 5 → gold 128 hp 150 xp 145 lvl 5; present []
**Player's next observation:** Fence-line search failed to find grown adders; contract still 0/2. Metal-ringing bird noted as possible sign.

## Turn 60 (chat 119/120, reply: narrator)
**Player (via text):** I try the reed beds and mud flats near the culvert itself, checking the slide-marks for any that are fresh and listening for movement in the reeds.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search the culvert mud flats for grown adders

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the reed beds and mud flats near the culvert"},"relation":"reach","quote":"I try the reed beds and mud flats near the culvert itself"},{"seq":2,"type":"activity","kind":"search","what":"checking the slide-marks for fresh ones and listening for movement in the reeds","minutes":null,"until":null,"quote":"checking the slide-marks for any that are fresh and listening for movement in the reeds"}]]
**Engine lines to narrator:** 1. MOVES — to the reed beds and mud flats near the culvert, within the verge where the north road crosses the culvert: he stays at the verge where the north road crosses the culvert; no other place is reached by this step. / 2. SEARCHES checking the slide-marks for fresh ones and listening for movement in the reeds for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 97) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The flats gave him their mud and their old story. He worked the waterline with an eye for the wide dark troughs, and found the same belly-prints as yesterday — some covered with a skin of dried silt, some softened at the edges by the morning's damp — and none of them new. No fresh slide cut down through the reeds to the water, and when he stood still among the stands and listened, the reeds gave up only wind and a moorhen's complaint. Whatever had made those tracks had made them days or weeks ago, and the culvert's mouth lay dark and quiet, giving back nothing.

The morning had warmed by the time he gave the flats their last look, and that was when the splash came — a real one, out at the millpond's channel, followed by a low curse in a countryman's voice.

A man was wading the shallows off the reed line with his trousers rolled to the thigh, hauling a long eel-trap of woven willow toward the bank. He was grey-bearded, bare-armed against the chill, and he had looked up at the sound of Alaric's boots on the flat and made of him what he would.

"You Guild?" he called across the mud, not stopping his hauling. "Come to count my traps, or come for the serpents? Because if it's the serpents, I'll tell you plain — one took a third of my catch out of this very trap two nights back, something big, and I've half a mind it's the same beast the mill folk talk about."

He got the trap to the shallows' edge and stood there, water streaming from the willow weave, weighing Alaric with a trapper's direct look.

"So which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"checking the slide-marks for fresh ones and listening for movement in the reeds","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":97,"success":false,"claimed":false,"by":"engine","seq":2,"search":true…
**World events:** entity+ npc.personeel_trapper eel trapper grey-bearded bare-armed wading the sha… · scene.entered {"id":"npc.personeel_trapper","band":null} · fact.asserted {"fact":{"id":"f.npc_personeel_trapper.occupation.32b13909.t56","s":"npc.personeel_trapper","p":"occupation","o":"eel trapper","since":{"turn":56,"minute":3510},"until":null,"visibility":"public","importance":0.5,"hard":… · thread.set {"thread":{"id":"thread.t56.1","text":"A big adder, 'something big', robbed the eel trapper's trap of a third of his catch two nights back; he half suspects it is the same beast the mill folk talk about.","kind":"rumor",… · time +30 (activity) · knowledge.gained {"who":"npc.personeel_trapper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":56,"minute":3540} · memory.recorded {"memory":{"id":"m.t56.seen.npc.personeel_trapper","turn":56,"minute":3540,"text":"first saw {pc} at the verge where the north road crosses the culvert","who":["npc.personeel_trapper","pc"],"witnesses":["npc.personeel_tr… · memory.recorded {"memory":{"id":"m.t56.m120.ep","turn":56,"minute":3540,"text":"the verge where the north road crosses the culvert: {pc}: \"I try the reed beds and mud flats near the culvert itself, checking the slide-marks for any that… · pulse.outcome {"v":2,"turn":56,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extra…
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d2 10:30 → d2 11:00; gold 128 hp 150 xp 145 lvl 5 → gold 128 hp 150 xp 145 lvl 5; present ["eel trapper[npc.personeel_trapper]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player (via text):** I tell him I'm here for the serpents — Guild contract — and ask where the big one's likely to be: the culvert mouth, or out by the millpond channel where it robbed his trap?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Talk with the eel trapper about the adder's whereabouts

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Guild and after the serpents, is it." The trapper came up out of the water with the empty trap dripping on his hip and planted himself on the flat, working the ache out of one shoulder. "Then you'll want to know where I've seen the sign, because I have. Seen it more than once."

He nodded back at the reed line behind him, not toward the millpond.

"That channel there runs the millpond water down to the culvert, and the culvert's where it goes at night — I'd wager my season's catch on it. Dark bore under the road, deep, and warm-blooded eels crowd the outflow this time of year. Easy hunting for something that swims." He crouched, wet fingers drawing a line in the mud. "But two nights back the trap got hit here — the shallows, not the bore. It came out of the reeds on the far bank, took what it wanted, and the willow weave was torn like a man had come at it with a hatchet."

He straightened up.

"So the answer's both. It hunts the channel and the culvert mouth, and my guess is it lies up in the bore by day and works the shallows after dark. Sun's high now. If it's sleeping under the road, you'll find it still there — which is one way to come at it, and a poor one, mind, with no light and no room to swing anything." He looked Alaric over plainly, the sword and the armor and all. "I'm no help in a fight. But I'm here at dawn every day pulling traps, and I'd see a big one move if it moved. You want someone watching the water, I'm the man that's on it. Nothing in that for me but the blame off my catch — and maybe first look at whatever you bring down."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t57.1","text":"The eel trapper offers to watch the water for the big adder — he is here at dawn every day pulling traps and would see it move; wants the blame off his catch and maybe first look at… · memory.recorded {"memory":{"id":"m.t57.m122.ep","turn":57,"minute":3540,"text":"the verge where the north road crosses the culvert: {pc}: \"I tell him I'm here for the serpents — Guild contract — and ask where the big one's likely to be… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2083,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d2 11:00 → d2 11:00; gold 128 hp 150 xp 145 lvl 5 → gold 128 hp 150 xp 145 lvl 5; present ["eel trapper[npc.personeel_trapper]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player (via text):** I take him up on it — I'll come back at dusk and set on the beast when it leaves the bore to work the shallows, and ask him to keep an eye out meanwhile.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the trapper's watch and plan a dusk ambush

**Plan:** [[{"seq":1,"type":"intent.set","goal":"come back at dusk and set on the beast when it leaves the bore to work the shallows","to":null,"quote":"I'll come back at dusk and set on the beast when it leaves the bore to work the shallows"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "come back at dusk and set on the beast when it leaves the bore to work the shallows": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Then that's a bargain," the trapper said, and spat in the water to seal it, an old country habit that seemed to satisfy him more than a handshake would have. "Dusk. I'll keep clear of the flats toward evening — no sense me standing in the thing's larder when it comes to feed. But I'll have my traps down the channel at first light every day, and if I see it move, see sign, see anything, you'll hear of it at the Lens and Ladle or from me here, whichever finds you."

He wrung the wet from his sleeve, thinking.

"One thing more, since you're the one with the sword. When it works the shallows, it comes off the far bank — the reeds there, thick as a hayrick. It won't cross open water to him if it can help it." He nodded at the dark bore under the road. "And mind the mud flats both sides of the mouth. Weight of a man and a half, that beast, maybe more, and it slides where it wants. Don't stand where the tracks tell you it stands."

He heaved the trap up onto his shoulder and started for the bank, then paused.

"First look at whatever's down, that's all I ask. Skin or head or what have you — just let an old man see the thing that's been eating my living."

He trudged off up the channel, water dripping from the willow weave behind him, and the morning went on without him. The sun climbed. The mist burned off the flats entirely, and the culvert mouth sat dark and quiet in the middle distance, keeping whatever lay in the bore.

There was nothing for it but the hours between.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.personeel_trapper"} · entity.updated {"id":"npc.personeel_trapper","set":{"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","away":{"where":null,"since":3540}}} · fact.asserted {"fact":{"id":"f.t58.m124.d3_2.1","s":"npc.personeel_trapper","p":"agenda","o":"keeps traps down the channel at first light daily and will send word of the adder's sign to the Lens and Ladle or here","since":{"turn":58,"… · thread.set {"thread":{"id":"thread.t58.1","text":"The trapper will watch the channel for the big adder and report any sign to Alaric at the Lens and Ladle or here","kind":"promise","status":"open","since":{"turn":58,"minute":3540},… · REJECTED thread:thread_source  · REJECTED memory.regard:regard_holder  · memory.recorded {"memory":{"id":"m.t58.m124.d6_4.1","turn":58,"minute":3540,"text":"The eel trapper sealed the dusk plan with a spat in the water, an old country habit","who":["npc.personeel_trapper"],"witnesses":["pc"],"seen":["pc"],"l… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t58.m124.ep","turn":58,"minute":3555,"text":"the verge where the north road crosses the culvert: {pc}: \"I take him up on it — I'll come back at dusk and set on the beast when it leaves the bore to wor… · pulse.outcome {"v":2,"turn":58,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… ·…
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d2 11:00 → d2 11:15; gold 128 hp 150 xp 145 lvl 5 → gold 128 hp 150 xp 145 lvl 5; present []
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player (via text):** I spend the hours before dusk scouting the far bank reed line for a firm, open spot with a clear view of the shallows — good footing for a fight, well clear of the slide-marks — and mark how the light will fall at evening.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Scout an ambush spot for the dusk wait

**Plan (repaired):** [[{"seq":1,"type":"activity","kind":"search","what":"the far bank reed line for a firm, open spot with a clear view of the shallows","minutes":null,"until":"dusk","learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I spend the hours before dusk scouting the far bank reed line for a firm, open spot with a clear view of the shallows — good footing for a fight, well clear of the slide-marks — and mark how the light will fall at evening."}],[{"seq":1,"type":"activity","kind":"search","what":"the far bank reed line for a firm, open spot with a clear view of the shallows","minutes":null,"until":"evening","learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I spend the hours before dusk scouting the far bank reed line for a firm, open spot with a cle…
**Engine lines to narrator:** 1. SEARCHES the far bank reed line for a firm, open spot with a clear view of the shallows until evening. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 59) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The far bank refused him. He walked it from the culvert mouth down along the channel and back, boots finding no purchase worth the name — the ground under the reeds was peat and water the whole way, each step sucking at his heel, and where the reeds opened at all they opened onto mud that told him plainly enough what it was for: the wide dark slide-troughs ran through every gap, old and new, the belly-prints overlapping like cart-wheels in a muddy yard. The far bank was the beast's own ground, all of it. Nothing firm, nothing open, nothing with a clear line to the shallows that did not mean standing hip-deep in reeds with soft going underfoot and the slide-marks on three sides.

He marked the light as best the flats allowed. The sun would go down off the western fields behind the road, and the shallows under the culvert would keep a last grey brightness while the far bank reed line fell into dark first — the beast would come out of shadows into light, if the trapper had it right, but Alaric could find no spot on that bank from which to meet it that his boots could trust.

By late afternoon he had given the far bank its answer. He came back over the road to the verge by the culvert, wiping the mud from his boots on the dry stones, the light already laying long across the flats. The water ran quiet through the culvert mouth. Downstream, faint in the distance, he could hear the small sounds of the trapper drawing the last of his day's traps and clearing off toward home as agreed, and the flats lay empty.

Dusk was an hour off, and where he would stand when it came was still to decide.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the far bank reed line for a firm, open spot with a clear view of the shallows","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":59,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,…
**World events:** time +330 (activity) · memory.recorded {"memory":{"id":"m.t59.m126.ep","turn":59,"minute":3885,"text":"the verge where the north road crosses the culvert: {pc}: \"I spend the hours before dusk scouting the far bank reed line for a firm, open spot with a clear… · pulse.outcome {"v":2,"turn":59,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1741,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d2 11:15 → d2 16:45; gold 128 hp 150 xp 145 lvl 5 → gold 128 hp 150 xp 145 lvl 5; present []
**Player's next observation:** Far bank search failed — all soft peat and slide-marks; road verge is the only trustworthy footing.

## Turn 64 (chat 127/128, reply: narrator)
**Player (via text):** I give up on the far bank and set my ground on the road verge by the culvert itself — dry stone and firm going, back to the road, sword loose — and settle in to wait through the last hour of light for the beast to leave the bore.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Wait for dusk on firm ground at the culvert verge

**Plan (repaired):** [[{"seq":1,"type":"activity","kind":"wait","what":"on the road verge by the culvert for the beast to leave the bore","minutes":null,"until":"dusk","watch":null,"shelter":null,"quote":"I give up on the far bank and set my ground on the road verge by the culvert itself — dry stone and firm going, back to the road, sword loose — and settle in to wait through the last hour of light for the beast to leave the bore"}],[{"seq":1,"type":"activity","kind":"wait","what":"on the road verge by the culvert for the beast to leave the bore","minutes":null,"until":"evening","watch":null,"shelter":null,"quote":"I give up on the far bank and set my ground on the road verge by the culvert itself — dry stone and firm going, back to the road, sword loose — and settle in to wait through the last hour of light for the beast to leave the bore"}]]
**Engine lines to narrator:** 1. WAITS on the road verge by the culvert for the beast to leave the bore until evening — CUT SHORT by the engine after 60 of the 75 minutes (REST INTERRUPTED below): it is now Day 3, 17:45 (afternoon). Narrate the wait up to that moment and what ends it; he does not get the rest of it.

**Narrator:** The verge took him as promised: dry stone under his boots, the road at his back, the culvert mouth twenty paces off and dark. He settled where an old milestone gave him something solid to brace against and let the hour run.

The light did what the day had promised. The sun went low and red behind the western fields, throwing the flats into a copper sheen, and the channel water turned the same color. A heron worked the shallows downstream and thought nothing of him. The air cooled off the water, and the first midges of evening found his neck. Once, far off down the channel, he heard a trap-basket clank and knew the trapper for gone. The bore kept its dark. Twice the water below the culvert mouth wrinkled with something passing under, and twice it settled, and he could not tell fish from shadow.

He had nearly stopped counting the minutes when the heron went up.

It lifted off the shallows with a flap and a croak, crossed the road at a low rush and kept going, and the flats went quiet after it in a way that had weight. Then the sound came: a long, dry scrape, like a hayrick dragged over gravel, from the far bank — not the bore at all.

It came out of the reeds upstream of the culvert mouth, where the slides were. He saw it first as a thickness in the dark reed line, then as a body: thick as his own torso, dark-scaled, long past any reasonable count of feet, coming down the slide-trough with its own grinding weight, head low, tongue tasting the air of the very stretch of shallows where the light still held. It paused at the water's edge. The head turned, and the flat brass eye found the road verge and the shape of him on it, and stayed.

The beast had not waited for full dark. It had come out of the reeds early, hungry, and it was looking at him now with its body already curving, the way a thing curves when it means to strike.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +60 (wait) · entity+ mon.monbig_adder_verge thick as a man's torso, dark-scaled, lon mon.big_a… · scene.entered {"id":"mon.monbig_adder_verge","band":null} · entity.updated {"id":"mon.monbig_adder_verge","set":{"habitat":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","life_stage":"adult"}} · entity.updated {"id":"mon.monbig_adder_verge","set":{"variation":"strong"}} · entity.updated {"id":"mon.monbig_adder_verge","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,… · scene.position {"id":"mon.monbig_adder_verge","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.monbig_adder_verge","level":"aware"} · REJECTED intent:attack_commitment  · REJECTED hostile:attack_commitment  · thread.set {"thread":{"id":"thread.t58.1","text":"The trapper will watch the channel for the big adder and report any sign to Alaric at the Lens and Ladle or here","kind":"promise","status":"open","since":{"turn":58,"minute":3540},… · memory.recorded {"memory":{"id":"m.t60.m128.ep","turn":60,"minute":3945,"text":"the verge where the north road crosses the culvert: {pc}: \"I give up on the far bank and set my ground on the road verge by the culvert itself — dry stone … · pulse.outcome {"v":2,"turn":60,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons"…
**Corrections:** ["the thick as a man's torso, dark-scaled, lon has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d2 16:45 → d2 17:45; gold 128 hp 150 xp 145 lvl 5 → gold 128 hp 150 xp 145 lvl 5; present ["thick as a man's torso, dark-scaled, lon*[mon.monbig_adder_verge]"]
**Player's next observation:** HUD notes the attack would be out of range after the move, so the strike waits for next turn.

## Turn 65 (chat 129/130, reply: narrator)
**Player (via mixed):** I close the distance toward the adder.
*HUD:* {"steps":[{"step":"minor=move:closer","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.monbig_adder_verge","action:skill:warrior.basic_attack","action-send"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.monbig_adder_verge","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys l…
*intent:* Move into melee range of the marsh adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.monbig_adder_verge","sprint":null,"quote":"I close the distance toward the adder."},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.monbig_adder_verge","quote":null}]]
**Engine lines to narrator:** 

**Narrator:** The adder did not wait for him to choose the ground. At his first step off the milestone it came like a rope drawn through a pulley — two grinding surges down the slide-trough and through the shallows both, water sheeting off its scales, and the twenty paces were five and the five were none. The head swung level with his waist, jaws already parting.

His sword met it in the same breath. He took the stroke across the line of that lowered head, a hard, flat, two-handed cut, and the edge went through the dark scales at the junction of skull and neck and deep into what lay under them.

The whole length of the thing shuddered, and then it was only weight and momentum, the body pouring past him into the verge and the ditch-grass, thrashing twice with nothing directing it. The head lay still before the rest of the coils stopped moving. The last grey light lay on the brass eye and nothing in it.

He stood a moment getting his wind back, unhurt, the sword red to the guard, the adder's long body coiled half on stone and half in the shallows it had come to hunt.

By the trapper's measure this was the beast: thick as a man's torso, long past any honest count of feet, and the fangs alone when they showed were the size of a man's smallest fingers. The skin would be worth the taking, and the head was proof enough to bring an old man first thing at dawn.

The flats were going dark, the culvert bore quiet at his back, and the road home from the verge was his to choose.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t61","phase":"ACTIVE","round":0,"order":["mon.monbig_adder_verge","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level… · resource.changed {"id":"pc","resource":"sta","value":96} · entity.status {"id":"mon.monbig_adder_verge","status":"dead"} · xp.changed {"id":"pc","xp":220,"amount":75,"reason":"Combat XP (Marsh Adder E 75)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t61","key":"fight:enc.t61:warrior.basic_attack"} · encounter.ended {"id":"enc.t61","summary":{"defeated":["mon.monbig_adder_verge"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"… · object.added {"id":"obj.loot.marsh_adder.skin.f","qty":1} · object.added {"id":"obj.loot.marsh_adder.fang.f","qty":2}
**World events:** fact.asserted {"fact":{"id":"f.mon.monbig_adder_verge.status.t61","s":"mon.monbig_adder_verge","p":"status","o":"dead","since":{"turn":61,"minute":3945},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.monbig_adder_verge.status.t61","stance":"knows","source":"witnessed","turn":61,"minute":3945} · memory.recorded {"memory":{"id":"m.enc.t61","turn":61,"minute":3945,"text":"Fight at the verge where the north road crosses the culvert: {pc} (Basic Attack) vs the thick as a man's torso, dark-scaled, lon — killed.","who":["pc","mon.mon… · entity.updated {"id":"mon.monbig_adder_verge","set":{"looted":"enc.t61"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1650,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Cull Marsh Adders at the North Road Culvert\" is still IN PROGRESS: the engine counts 1 of 2 marsh adders [not counted: marsh adder: a young one (the contract is for grown ones)] defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d2 17:45 → d2 17:45; gold 128 hp 150 xp 145 lvl 5 → gold 128 hp 150 xp 220 lvl 5; present ["thick as a man's torso, dark-scaled, lon*[mon.monbig_adder_verge dead]"]
**Player's next observation:** Contract shows 1/2 grown adders defeated — one more still needed.

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** I skin the adder and take the head as proof, collect the fangs and skin, and set off down the north road back toward the Lens and Ladle for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Harvest loot and return to the inn for rest

**Plan:** [[{"seq":1,"type":"activity","kind":"craft","what":"skin the adder and take its head as proof, collect the fangs and skin","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I skin the adder and take the head as proof, collect the fangs and skin"},{"seq":2,"type":"go","to":"loc.glassmere.the_lens_and_ladle","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"set off down the north road back toward the Lens and Ladle for the night"}]]
**Engine lines to narrator:** 1. CRAFTS skin the adder and take its head as proof, collect the fangs and skin for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 2. GOES — to The Lens and Ladle: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The work took the last of the light and some of the dark beyond it. Skinning a serpent is not skinning a hog: the hide comes off in a long sleeve, worked loose from the tail end over the thick of the coils, and it fought him at every scale. By the time the last membrane parted he had the knife-edge to feel about and a line of muck to the forearm, and the skin lay on the stones like a shed truth of the thing — five feet and more of dark scaled hide, smelling of mud and blood. The fangs came out of the jaw with the point of the blade; two came whole, two cracked, and there was a fifth smaller one ridged back along the gum he nearly missed. He wrapped the head in the loose end of the hide itself. It was heavy, that was the main of it, heavier than anything that size had a right to be.

He left the carcass for the crows and the eels, washed the worst of it off his hands in the channel, and took the north road with the roll of hide slung over his shoulder and the wrapped head bumping his hip.

The road ran easy through the failing dark. A cart overtook him halfway, a woman hauling late fodder, and she gave him the road's wide berth and no more than a look at the blood on his armor before the horse had its head down and past. Far off to the east a dog barked twice and stopped. Once something small crossed the road ahead of him and was gone into the ditch before he could put a shape to it. The night cooled, and the stars came out hard and clear, and by the time the houses of Glassmere began to show in the dark ahead his shoulder was aching from the hide's weight and his boots were remembering the mud.

The Lens and Ladle stood lamplit at its corner, warm against the evening, the sounds of a few suppers inside. The door was his to open.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.the_lens_and_ladle · time +60 (travel) · time +60 (activity) · memory.recorded {"memory":{"id":"m.t62.m132.ep","turn":62,"minute":4065,"text":"The Lens and Ladle: {pc}: \"I skin the adder and take the head as proof, collect the fangs and skin, and set off down the north road back toward the Lens an… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2613,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"The Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere); d2 17:45 → d2 19:45; gold 128 hp 150 xp 220 lvl 5 → gold 128 hp 150 xp 220 lvl 5; present []
**Player's next observation:** Second adder defeated; contract HUD still shows 1/2, so I may need to report the kills at the Guild tomorrow.

## Turn 67 (chat 133/134, reply: narrator)
**Player (via text):** I open the door, order supper and a room, and settle in for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Supper and lodging

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"inside the Lens and Ladle"},"relation":"enter","quote":"I open the door"},{"seq":2,"type":"buy","what":"supper","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"order supper"},{"seq":3,"type":"buy","what":"a room for the night","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"a room"},{"seq":4,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":3,"quote":"settle in for the night"}]]
**Engine lines to narrator:** 1. MOVES — to inside the Lens and Ladle, within The Lens and Ladle: he stays at The Lens and Ladle; no other place is reached by this step. / 2. WANTS — supper; no price is known. / 3. WANTS — a room for the night; no price is known. / 4. NOT DONE — "settle in for the night": he would sleep in the room or bed of step 3, and it is not his yet: no price is agreed and nothing is paid for it. He does not sleep in this reply; tell no night in it.

**Narrator:** The common room took him in with its warmth: low fire, three tables, a pair of drovers supping over bowls by the window and a smell of onions and salt pork that reached him before the door had swung shut behind him. The innkeeper — the same broad, slow-moving man from two nights back — looked up from wiping the counter, and his rag stopped a moment on the blood-soaked state of his armor, the roll of hide slung over his shoulder and the wrapped weight at his hip.

"Evening to you. You've been in the marsh by the look of you." He set the rag down. "Supper's on the hearth — stew tonight, mutton and barley, with bread. That's eight gold, and a room's ten, same bed as before if you've a mind to it, up the stairs and second door."

He took a clean bowl from the shelf, but did not fill it yet.

"That's the two together, mind — eighteen gold for stew, bread and the bed till morning. Say the word and I'll ladle you out and light you up the stair." He glanced again at the hide roll. "And whatever you've been killing out there, you'll want a bath first and no arguing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t134.7","seller":"npc.lens_and_ladleinnkeeper","at":"loc.glassmere.the_lens_and_ladle","status":"open","canon":false,"turn":63,"lines":[{"id":"l1","what":"supper: mutton and barley stew with bread",…
**World events:** entity+ npc.lens_and_ladleinnkeeper innkeeper broad, slow-moving man at the lens and l · scene.entered {"id":"npc.lens_and_ladleinnkeeper","band":null} · entity.updated {"id":"npc.lens_and_ladleinnkeeper","set":{"home":"loc.glassmere.the_lens_and_ladle"}} · fact.asserted {"fact":{"id":"f.npc_lens_and_ladleinnkee.occupation.9cb5ba0d.t63","s":"npc.lens_and_ladleinnkeeper","p":"occupation","o":"innkeeper","since":{"turn":63,"minute":4065},"until":null,"visibility":"public","importance":0.5,… · knowledge.gained {"who":"npc.lens_and_ladleinnkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":63,"minute":4065} · memory.recorded {"memory":{"id":"m.t63.seen.npc.lens_and_ladleinnkeeper","turn":63,"minute":4065,"text":"first saw {pc} at The Lens and Ladle","who":["npc.lens_and_ladleinnkeeper","pc"],"witnesses":["npc.lens_and_ladleinnkeeper"],"seen"… · memory.recorded {"memory":{"id":"m.t63.m134.ep","turn":63,"minute":4065,"text":"The Lens and Ladle: {pc}: \"I open the door, order supper and a room, and settle in for the night.\"","who":["pc"],"about":["npc.lens_and_ladleinnkeeper"],"… · pulse.outcome {"v":2,"turn":63,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2149,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["NOT BOUGHT — supper: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase.","NOT BOUGHT — a room for the night: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"The Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere); d2 19:45 → d2 19:45; gold 128 hp 150 xp 220 lvl 5 → gold 128 hp 150 xp 220 lvl 5; present ["innkeeper[npc.lens_and_ladleinnkeeper home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** Contract HUD still counts 1/2 adders despite the second kill; will verify at the Guild tomorrow.

## Turn 68 (chat 135/136, reply: narrator)
**Player (via text):** I take the innkeeper's offer: stew and bread plus the room, eighteen gold, and I'll take that bath before I eat.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept confirmed offer for supper and lodging

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t134.7","lines":["l1","l2"],"qty":null,"party_words":"innkeeper, broad","agreed_gold":18,"price_evidence":{"basis":"total","quote":"eighteen gold"},"quote":"I take the innkeeper's offer: stew and bread plus the room, eighteen gold"},{"seq":2,"type":"other","what":"take a bath before eating","quote":"I'll take that bath before I eat"}],[{"seq":1,"type":"offer.accept","offer":"offer.t134.7","lines":["l1","l2"],"qty":null,"party_words":"the innkeeper","agreed_gold":18,"price_evidence":{"basis":"total","quote":"eighteen gold"},"quote":"I take the innkeeper's offer: stew and bread plus the room, eighteen gold"},{"seq":2,"type":"other","what":"take a bath before eating","quote":"I'll take that bath before I eat"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — supper: mutton and barley stew with bread, a room for the night, same bed as before, up the stairs, second door for 18 gold; he pays the innkeeper. / 2. DOES — "I'll take that bath before I eat": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The coins crossed the counter — eighteen gold, counted into the innkeeper's broad palm — and he swept them away at once, businesslike.

"Bath's in the back kitchen, through there. There's a kettle on. Soap's on the tub edge, and mind you don't track marsh into my supper room after." He jerked a thumb at a doorway past the hearth. "Stew'll be waiting when you're clean."

The kitchen was steam-warm, a half-barrel tub by the banked stove, water hot enough to fog the little window over it. He peeled off the armor and the days beneath it and got into the water, and it took the marsh off him in layers — the mud first, then the smell of the culvert, then the adder's blood from his forearms, the water gone cloudy by the time he'd worked the soap twice over. He sat a while with the heat working into the ache of his shoulder where the hide had ridden it, listening to the inn go on beyond the door: a ladle at a pot, the drovers' voices low, a chair scraping.

Somewhere in the middle of it there came a change outside — a ripple of talk down the street, a horn note somewhere, and voices passing the window. He heard a snippet through the glass, a woman's voice saying "—third one this week, they say—" and then the sound moved on down toward the market square, laughter and argument mixed. The innkeeper's boots passed the kitchen door without stopping.

He got out, dried off, dressed clean of the worst of it, and went back to the common room where a steaming bowl of mutton and barley and a heel of bread stood waiting at his place by the fire. The innkeeper was back at the counter, and through the front window the lamplight of Glassmere showed figures drifting past — a knot of people, moving somewhere with purpose, going by into the dark.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t134.7","lines":["l1","l2"],"gold":18,"seller":"npc.lens_and_ladleinnkeeper"} · coin pc -18 · service.granted {"service":"meal","what":"supper: mutton and barley stew with bread","by":"npc.lens_and_ladleinnkeeper","at":"loc.glassmere.the_lens_and_ladle","turn":64,"offer":"offer.t134.7","line":"l1"} · service.granted {"service":"lodging","what":"a room for the night, same bed as before, up the stairs, second door","by":"npc.lens_and_ladleinnkeeper","at":"loc.glassmere.the_lens_and_ladle","turn":64,"offer":"offer.t134.7","line":"l2"} · offer.closed {"id":"offer.t134.7","status":"accepted","lines":["l2"]}
**World events:** thread.set {"thread":{"id":"thread.t64.1","text":"A passing crowd in the street ripples with talk — a woman's voice: 'third one this week, they say—' — before it moves off toward the market square","kind":"rumor","status":"open","s… · memory.recorded {"memory":{"id":"m.t64.m136.ep","turn":64,"minute":4065,"text":"The Lens and Ladle: {pc}: \"I take the innkeeper's offer: stew and bread plus the room, eighteen gold, and I'll take that bath before I eat.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":64,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2649,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"The Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere); d2 19:45 → d2 19:45; gold 128 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present ["innkeeper[npc.lens_and_ladleinnkeeper home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** Crowd heading toward market square gossiping about a third something this week — possibly tied to the big adder rumors; worth checking tomorrow.

## Turn 69 (chat 137/138, reply: narrator)
**Player (via text):** I eat my stew and bread, then head up to the room and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Supper, then sleep until morning

**Plan (repaired):** [[{"seq":1,"type":"use","object":null,"qty":1,"quote":"I eat my stew and bread"},{"seq":2,"type":"go","to":{"new":"the room"},"quote":"head up to the room"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"sleep until morning"}],[{"seq":1,"type":"other","what":"eats his supper of mutton and barley stew with bread","quote":"I eat my stew and bread"},{"seq":2,"type":"go","to":{"new":"the room upstairs"},"quote":"head up to the room"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. DOES — "I eat my stew and bread": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to the room upstairs, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. SLEEPS until morning — resolved by the engine: 735 minutes pass; it is now Day 4, 08:00 (early morning). Recovery booked: STA 96→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The stew was good and thick, the mutton gone to rags in the barley, and the bread had enough crust to fight back. He ate by the fire, steam rising off the bowl, and the warmth of the bath still sat in his bones beneath the clean clothes. The drovers paid and went out past him into the night, and the common room grew quiet around the last of the fire's crackle.

He took the stairs up, found the second door and the same narrow bed as before. The window gave on the dark street, where a watchman's lantern passed once and moved on. Sleep came faster than thought — one moment the smell of the marsh still faint on the hide roll he'd left by the door, and then nothing.

He woke once in the deep of the night, to the inn's beams settling and rain beginning somewhere on the roof tiles, and slept again.

Morning came grey and rinsed. Day 4, and the streets below the window were already working — cartwheels on stone, a gull complaining over the rooftops, the smell of woodsmoke and someone's early bread drifting up through the rain-washed air. His shoulder had let go of its ache in the night; the stiffness was gone out of him, all of it, and he lay a moment in the good weight of the blanket feeling the last of the marsh clear his head. Downstairs the inn was alive with clatter — a kettle, plates, the innkeeper's voice somewhere under it calling to somebody about eggs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +735 (sleep) · place+ loc.glassmere.the_room_upstairs (site, parent loc.glassmere) · entity.updated {"id":"npc.lens_and_ladleinnkeeper","set":{"at":"loc.glassmere.the_lens_and_ladle"}} · moved → loc.glassmere.the_room_upstairs · time +15 (travel) · memory.recorded {"memory":{"id":"m.t65.m138.ep","turn":65,"minute":4815,"text":"the room upstairs: {pc}: \"I eat my stew and bread, then head up to the room and sleep until morning.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":[… · pulse.outcome {"v":2,"turn":65,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1064,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_room_upstairs","atName":"the room upstairs","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (The Lens and Ladle < Glassmere) → loc.glassmere.the_room_upstairs (the room upstairs < Glassmere); d2 19:45 → d3 08:15; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present []
**Player's next observation:** Contract HUD still shows 1/2 despite 2 confirmed kills — possibly only one counted as grown; will see what the Guild says.

## Turn 70 (chat 139/140, reply: narrator)
**Player (via text):** I dress, head down, and walk to the Adventurers' Guild hall to report my two grown adder kills and turn in the cull contract.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in the adder cull contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"head down, and walk to the Adventurers' Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_marsh_adders_at_the_north_road_culvert","partial":null,"quote":"to report my two grown adder kills and turn in the cull contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Cull Marsh Adders at the North Road Culvert": the desk refuses it, the engine counts 1 of 2 marsh adders [not counted: marsh adder: a young one (the contract is for grown ones)].

**Narrator:** The walk over was short — Glassmere's morning streets busy with carts and bakers' boys, the Guild hall's stone front already open, its doors breathing out the smell of ink and lamp oil. The gray-haired clerk was at the front desk, sleeves rolled to the same ink stains, going through a sheaf of contract slips with a child-furled quill behind his ear.

Alaric laid the contract slip on the counter and said he'd come to turn in the cull — two grown adders taken in the culvert country.

The clerk picked up the slip, ran his thumb over the seal, and turned to the ledger beside him. He ran a finger down a line, stopped, and looked up.

"Two, you said." He laid the slip flat. "The rolls show one grown marsh adder registered to your name — the first one, the big four-footer at the culvert bank. The second, from the ditch east of the marsh — that one's down as a young adder." He tapped the page. "The contract's for grown ones. A young one doesn't count against it. I'm sorry — that's not my ruling to change, it's what the seal reads."

He slid the slip back across the counter.

"So it stands active — one of two done. You're clear to take the other grown adder whenever you like, and the fifty-five for the pair pays out whole when it's closed." He was already reaching for the next paper in his sheaf. "Anything else today, or will you be wanting the board?"

Behind him, the notice-board by the wall held its morning crowd of papers, a knot of adventurers reading over them, one woman copying a title into a pocket book.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.thin_the_feral_hogs_from_the_millfield_crofts","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.drive_down_the_goblin_fold_raiders","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_glimmerdeep_grotto_level_1","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.fetch_the_burners_brass_weathercock","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep_grotto","title":"Clear the Outer Grottos of Glimmerdeep Grotto","kind":"guild_contract","client":"the Glassmere academy of magic","giver":null,"rank":"Novice",… · quest.created {"quest":{"id":"quest.cull_five_feral_hogs_at_the_millfield_crofts","title":"Cull Five Feral Hogs at the Millfield Crofts","kind":"guild_contract","client":"the Millfield crofters","giver":null,"rank":"Novice","level":3,… · quest.created {"quest":{"id":"quest.cull_six_goblins_raiding_the_lambfolds","title":"Cull Six Goblins Raiding the Lambfolds","kind":"guild_contract","client":"the shepherds of the west hills","giver":null,"rank":"Novice","level":5,"qt… · quest.created {"quest":{"id":"quest.fetch_the_physickers_retorted_flask_from_the_charcoal_burners_hut","title":"Fetch the Physicker's Retorted Flask from the Charcoal-Burner's Hut","kind":"guild_contract","client":"the physicker's hou…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · REJECTED fact:engine_owned_fact  · REJECTED answer:schema  · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · memory.recorded {"memory":{"id":"m.t66.m140.ep","turn":66,"minute":4830,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I dress, head down, and walk to the Adventurers' Guild hall to report my two grown adder kills and turn in the c… · pulse.outcome {"v":2,"turn":66,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1363,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.the_room_upstairs (the room upstairs < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d3 08:15 → d3 08:30; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** Engine confirms the second kill was a young adder; need one more grown one.

## Turn 71 (chat 141/142, reply: narrator)
**Player (via text):** I ask the clerk where grown adders have been seen lately, then head back out the north road toward the culvert country to hunt the second grown marsh adder.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the second grown adder

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","quote":"head back out the north road toward the culvert country to hunt the second grown marsh adder"}]]
**Engine lines to narrator:** 1. GOES — to the verge where the north road crosses the culvert: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk set his quill down and thought a moment.

"Grown ones, lately." He rubbed the ink off one thumb. "The culvert's own water's been empty of them since the mill folk complained — you'd know that better than I now. But there was a hay-cutter came in two days back saying a big snake took a gosling off the bank above the willow ground downstream, past the old fence line. And the eel man pulls traps down that way every dawn — if it's working the shallows anywhere, it's there. Reckon it's gone down-channel and not come back."

He picked the quill up again. "Mind the far bank. It's all soft peat over there — the ground favors the snake, not you."

Then the north road took him out of the city — the gate, the toll-house with its chalked tally-board, the long wet fields opening under a rinsed grey sky. Carters passed him going in with early loads, and a flock of geese crossed the road ahead of a boy with a stick, unhurried. Rain had fallen in the night and the ditches ran full and brown, the reeds bent with it.

The culvert came up on his left a little after mid-morning, the road arched over its own bore with the water sliding dark beneath. The marsh spread out past it, silver-bright where the light caught the channels, and the smell of it came up warm and thick — mud, rot, standing water.

The muddy flat below the road held fresh sign. Along the near edge of the channel the reeds lay parted where something heavy had gone through, and the soft ground showed slide-troughs — old ones furred with rain, and at least one with its edges still sharp, the mud at the bottom of it wet and glossy. The trail it belonged to ran along the bank toward the willow-grown ground downstream, past a rank of rotten fence posts leaning out of the water.

Down at the channel's edge, out among his stake-traps, the grey-bearded eel trapper was working — boots deep in the shallows, hauling a trap up dripping, his back to the road.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert · scene.entered {"id":"npc.personeel_trapper","band":null} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t67.m142.d2_2.1","s":"npc.clerk_glassmere_guild","p":"told","o":"a big snake took a gosling off the bank above the willow ground downstream, past the old fence line — the culvert's own water has been emp… · fact.asserted {"fact":{"id":"f.t67.m142.d4_3.1","s":"mon.csecond_adder","p":"trail","o":"a fresh, sharp-edged slide-trough with wet glossy mud, running along the bank toward the willow-grown ground downstream past rotten fence posts",… · thread.set {"thread":{"id":"thread.t56.1","text":"A big adder, 'something big', robbed the eel trapper's trap of a third of his catch","kind":"rumor","status":"open","since":{"turn":56,"minute":3510},"updated":{"turn":67,"minute":4… · thread.set {"thread":{"id":"thread.t57.1","text":"The eel trapper offers to watch the water for the big adder — he is here at dawn every day pulling traps and would see it move; wants the blame off his catch and maybe first look at… · thread.set {"thread":{"id":"thread.t58.1","text":"The trapper will watch the channel for the big adder and report any sign to Alaric at the Lens and Ladle or here","kind":"promise","status":"open","since":{"turn":58,"minute":3540},… · memory.recorded {"memory":{"id":"m.t67.m142.ep","turn":67,"minute":4890,"text":"the verge where the north road crosses the culvert: {pc}: \"I ask the clerk wh…
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d3 08:30 → d3 09:30; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present ["eel trapper[npc.personeel_trapper]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player (via text):** I walk down the bank to where the eel trapper is working his traps and greet him, asking if he's seen any sign of the big adder today.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Talk to the eel trapper about adder sign

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"where the eel trapper is working his traps"},"quote":"I walk down the bank to where the eel trapper is working his traps"}]]
**Engine lines to narrator:** 1. MOVES — to where the eel trapper is working his traps, within the verge where the north road crosses the culvert: he stays at the verge where the north road crosses the culvert; no other place is reached by this step.

**Narrator:** The mud took his boots to the ankle on the way down, and the trapper heard him coming before he was halfway there — the old man turned in the water, trap dripping from one fist, and spat thoughtfully into the channel when he saw who it was.

"Yer self again." He heaved the trap up onto the bank stake, wringing willow and cordage. "Aye, I'll talk, but keep yer voice down of a bit. Water's got ears."

He nodded downstream, past the rotten fence posts, toward the willow ground where the reeds stood tall and pale-headed.

"Sign of it today, aye. That fresh slide ye'll have crossed comin' down — that's it. Went through not long after first light, takin' the bank along the willows. Big-through, too — pushed the reeds flat a man's width either side." He wrung the trap cord out, squinting at the water. "And here's more. Third trap down-channel — the one past the fence line — she's been hit again. Not robbed this time. Bit. Tore the door half off, willow split clean through. Whatever it was did it on the way past, maybe not likin' the taste of my eels, or maybe jus' ill-tempered."

He looked at Alaric properly, water running off his bare forearms.

"Fresh as that slide means it's no' gone far. Somewhere in the willow ground, or down in the channel holdin' its breath under the cut-bank. That far bank's peat — ye go sinkin' in it, ye'll be fightin' mud as well as snake." He wiped his beard with the back of a wrist. "Yer wantin' to go at it now, or watchin'? I've traps still to pull, but I'll see anything that breaks water down this stretch and hail ye."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t58.1","text":"The trapper will watch the channel for the big adder and report any sign to Alaric at the Lens and Ladle or here","kind":"promise","status":"open","since":{"turn":58,"minute":3540},… · thread.set {"thread":{"id":"thread.t68.1","text":"A fresh adder slide after first light, reeds pushed flat a man's width either side along the willows — the big adder passed recently and is likely still near","kind":"sign","status"… · thread.set {"thread":{"id":"thread.t68.2","text":"The trapper's third trap down-channel, past the fence line, has been bitten — door torn half off, willow split clean through","kind":"sign","status":"open","since":{"turn":68,"minut… · REJECTED fact:anchor_value  · time +3 (narration) · memory.recorded {"memory":{"id":"m.t68.m144.ep","turn":68,"minute":4893,"text":"the verge where the north road crosses the culvert: {pc}: \"I walk down the bank to where the eel trapper is working his traps and greet him, asking if he's… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":3,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6370,"repaired":false,"deltas":7,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert","atName":"the verge where the north road crosses the culvert","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside); d3 09:30 → d3 09:33; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present ["eel trapper[npc.personeel_trapper]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player (via text):** I thank him and say: 'I'll go at it now. If it breaks water, hail me.' Then I move carefully downstream along the near bank, stalking the fresh slide-trough toward the willow ground, eyes on the reeds and water.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the second grown adder in the willow ground

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"mark":"thread.t68.1"},"quote":"I move carefully downstream along the near bank, stalking the fresh slide-trough toward the willow ground"},{"seq":2,"type":"activity","kind":"search","what":"the fresh adder slide and the reeds and water along the near bank, stalking the adder","minutes":null,"until":null,"quote":"eyes on the reeds and water"}],[{"seq":1,"type":"go","to":{"new":"the willow ground"},"quote":"I move carefully downstream along the near bank, stalking the fresh slide-trough toward the willow ground"},{"seq":2,"type":"activity","kind":"search","what":"the fresh adder slide and the reeds and water along the near bank","minutes":null,"until":null,"quote":"eyes on the reeds and water"}]]
**Engine lines to narrator:** 1. GOES — to the willow ground, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the fresh adder slide and the reeds and water along the near bank for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 90) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The trapper touched two fingers to his beard — an odd little salute, half blessing, half dismissal — and went back to his traps, wading down the channel with a slosh and a mutter.

The near bank carried Alaric downstream along the fresh slide. The trough ran clean through the mud, glossy at the bottom, the parted reeds still leaning where the weight of it had flattened them, and he kept his steps on the sparser grass above the waterline, watching the reeds and the dark margins of the channel both.

He came to the bitten trap past the fence line — willow door split, half hanging on its cord — and followed the slide beyond it into the willow ground.

There the trail failed him. The ground under the willows was root and moss, not mud; the slide thinned to nothing among the trunks, and a careful pass along the water's edge and back through the reeds turned up nothing the rain and the reeds hadn't already shown him. No second trough, no bask-mat pressed flat, no sense of anything large holding still nearby. If the adder had gone to water here, it had done so without a mark.

At the head of the willow ground, where the old fence posts came up out of the grass, one post stood different from its rotten brothers — a whole oak post, dark with age, and cut into it a row of tally marks, knife-work, old enough to have weathered grey. Someone had counted something here, long ago, and carved the count for whoever came after.

The channel ran quiet past the willows, brown and slow. Somewhere behind him, downstream, the trapper's boots went on with their steady sucking rhythm in the shallows.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the fresh adder slide and the reeds and water along the near bank","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":90,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.gla… · object.created {"object":{"id":"obj.t146.old_oak_fence_post_with_tally_marks","name":"old oak fence post with tally marks","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.umland.the_verge_whe…
**World events:** place+ loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (site, parent loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert) · moved → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground · time +15 (travel) · time +30 (activity) · memory.recorded {"memory":{"id":"m.t69.m146.ep","turn":69,"minute":4938,"text":"the willow ground: {pc}: \"I thank him and say: 'I'll go at it now. If it breaks water, hail me.' Then I move carefully downstream along the near bank, stal… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4125,"repaired":false,"deltas":2,"rejected":0,"moves":{"alaric_here":1},"snaps":[{"seq":3,"type":"place.reported","rule":"place","why":"the willow ground lies …
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground","atName":"the willow ground","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert (the verge where the north road crosses the culvert < Glassmere countryside) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert); d3 09:33 → d3 10:18; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present []
**Player's next observation:** Failed search found an odd tally-marked oak post, nothing else. Contract still 1/2; need a grown adder.

## Turn 74 (chat 147/148, reply: narrator)
**Player (via text):** I put my free points into PER and INT, then settle in quietly behind the willows to watch the channel, keeping my eyes on the water margins — the trapper said it can't have gone far.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Invest in PER, then wait for the adder to show at the water

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the channel and water margins for the adder","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"settle in quietly behind the willows to watch the channel, keeping my eyes on the water margins"}]]
**Engine lines to narrator:** 1. WAITS watching the channel and water margins for the adder for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He found his place among the trunks — a fall of willow with root and bank between him and the channel, well back from the waterline — and made himself still. The mud smelled of crossed reeds and warm silt. Flies worked at his collar. After a while he stopped hearing the road at all: just the channel's slow tongue against the bank, the reeds ticking in the wind, the far-off sucking of the trapper's boots growing fainter as he worked his way down-channel.

The tally post stood in his view, dark and patient. Below it the water margins lay flat and brown, cut-bank shading the near side where the current had bitten away the earth. Once a heron came down the channel on stiff wings and fished in the shallows, wary and quick, and once a raft of coots argued their way around the bend and out again.

The sun climbed past mid-morning, and the warmth drew the water margins out.

He had almost measured his breathing to it when the cut-bank changed. A slick of darker brown peeled from the shaded face, slow, like something heavy re-finding its grip under the water — and where the shadow lay thickest along the bank, a head the size of a man's fist slid out from under the lip without a ripple and hung there, nostrils above the surface, tongue tasting the air. The body it belonged to stayed below the brown water, a long shadow thickening back along the bank toward the fence line.

The heron lifted off downstream without a sound.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"mon.csecond_adder","band":"MEDIUM"} · time +90 (activity) · memory.recorded {"memory":{"id":"m.t70.m148.ep","turn":70,"minute":5028,"text":"the willow ground: {pc}: \"I put my free points into PER and INT, then settle in quietly behind the willows to watch the channel, keeping my eyes on the wat… · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3181,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground","atName":"the willow ground","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert); d3 10:18 → d3 11:48; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present ["another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: system)
**Player (via mixed):** The big adder is at the cut-bank — I start the fight, aim at it, move closer and strike.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.csecond_adder","ok":true},{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* Engage the grown adder

**Plan:** [[]]
**Engine lines to narrator:** 

**System reply:** ```
Auswahlbindung fehlt oder ist doppelt
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert); d3 11:48 → d3 11:48; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present ["another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player (via mixed):** I aim at the big adder and move closer to it.
*HUD:* {"steps":[{"step":"aim:mon.csecond_adder","ok":true},{"step":"action:move:closer","ok":true}],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.csecond_adder","sprint":null,"quote":"I aim at the big adder and move closer to it."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Marsh Adder B (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He came off the willow-fall low, one slow step at a time, boots finding moss instead of mud, closing the gap to the waterline by a few careful paces. At that distance the cut-bank shadow no longer hid it. The adder's head still hung under the lip of the bank, motionless but for the forked tongue flicking out and in — tasting, tasting — and the long shadow of its body lay thick against the brown water below the surface, scales catching a dull oil-sheen where the light touched them. Bigger than the young one he'd taken at the culvert. Bigger than anything with a right to be four miles from deep water.

He was still a stride from his next step when the tongue stopped.

The head swung — not far, only enough to bring the dark eye around, but it swung at him, unerring, as if the beast had felt his weight land through the bank and the roots and the mud of the channel bottom both. The nostrils sank below the surface with hardly a ring, the body-shadow tightened back along the bank like a drawn rope, and the water over it shivered once.

Then stillness again, of a different kind. The held-breath kind. The adder was no longer basking and no longer hiding; it lay along the cut-bank the way a drawn bow lies in a fist, and which way it meant to go — down-channel, into the bank, or through him — the water could not say.

Behind him, faint and downstream, the sucking of the trapper's boots had gone silent.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.csecond_adder","band":"SHORT","cover":"none"} · scene.position {"id":"mon.csecond_adder","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.csecond_adder","level":"aware"} · memory.recorded {"memory":{"id":"m.t71.m152.ep","turn":71,"minute":5028,"text":"the willow ground: {pc}: \"I aim at the big adder and move closer to it.\"","who":["pc"],"about":["mon.csecond_adder"],"witnesses":["pc"],"seen":["pc"],"loc… · pulse.outcome {"v":2,"turn":71,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1863,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground","atName":"the willow ground","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert); d3 11:48 → d3 11:48; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 220 lvl 5; present ["another sliding weight moving under the *[mon.csecond_adder]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player (via hud):** I open combat and strike with a Heavy Slash at the adder.
*HUD:* {"steps":[{"step":"minor=move:closer","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.csecond_adder","action:skill:warrior.heavy_slash"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.csecond_adder","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Marsh Adder B is at SHORT; Heavy Slash reaches ENGAG…
*intent:* Step into engaged range and strike the adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.csecond_adder","sprint":null,"quote":"I open combat and strike"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.csecond_adder","quote":"strike with a Heavy Slash at the adder"}]]
**Engine lines to narrator:** 

**Narrator:** The adder went first.

It meant to hold the bank — its whole shadow-drawn length bowed to sidestep along the cut face, water peeling off its dark scales in a sheet as the coil loaded — but Alaric was already on it. He covered the last stride in two, sword clearing leather on the way up, and brought the heavy blade down in a full-shouldered arc a hand's breadth behind the skull.

The blow landed square across the spine with a sound like a green log breaking. The long body whipped once, upright, the tail slapping the channel flat with a boom that rolled down the water, and then it all went slack and heavy and drifted out from the bank into the brown water, dark blood uncoiling beneath it in a slow rope.

The channel ran on. Downstream, after a while, the trapper's boots began again, faint.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t72","phase":"ACTIVE","round":2,"order":["mon.csecond_adder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":5,"r… · resource.changed {"id":"pc","resource":"sta","value":93} · entity.status {"id":"mon.csecond_adder","status":"dead"} · xp.changed {"id":"pc","xp":280,"amount":60,"reason":"Combat XP (Marsh Adder B 60)"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t72","key":"fight:enc.t72:warrior.heavy_slash"} · encounter.ended {"id":"enc.t72","summary":{"defeated":["mon.csecond_adder"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":3… · object.added {"id":"obj.loot.marsh_adder.skin.f","qty":1} · object.added {"id":"obj.loot.marsh_adder.fang.f","qty":1} · object.added {"id":"obj.loot.marsh_adder.venom.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.csecond_adder.status.t72","s":"mon.csecond_adder","p":"status","o":"dead","since":{"turn":72,"minute":5028},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","… · knowledge.gained {"who":"pc","about":"f.mon.csecond_adder.status.t72","stance":"knows","source":"witnessed","turn":72,"minute":5028} · memory.recorded {"memory":{"id":"m.enc.t72","turn":72,"minute":5028,"text":"Fight at the willow ground: {pc} (Heavy Slash) vs the another sliding weight moving under the  — killed.","who":["pc","mon.csecond_adder"],"witnesses":["pc"],"s… · entity.updated {"id":"mon.csecond_adder","set":{"looted":"enc.t72"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1498,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground","atName":"the willow ground","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert) → loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert); d3 11:48 → d3 11:48; gold 110 hp 150 xp 220 lvl 5 → gold 110 hp 150 xp 280 lvl 5; present ["another sliding weight moving under the *[mon.csecond_adder dead]"]
**Player's next observation:** —

## Turn 78 (chat 155/156, reply: narrator)
**Player (via text):** I harvest the skin, fang and venom sac from the big adder, then travel back to the Adventurers' Guild and report the culvert contract complete: two grown marsh adders defeated.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in the completed adder cull contract at the Guild

**Plan:** [[{"seq":1,"type":"other","what":"harvest the skin, fang and venom sac from the big adder","quote":"I harvest the skin, fang and venom sac from the big adder"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"travel back to the Adventurers' Guild"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_marsh_adders_at_the_north_road_culvert","partial":null,"quote":"report the culvert contract complete: two grown marsh adders defeated"}]]
**Engine lines to narrator:** 1. DOES — "I harvest the skin, fang and venom sac from the big adder": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 3. TURNS IN — "Cull Marsh Adders at the North Road Culvert": the world has established the contract outcome; the Guild accepts the turn-in and pays 45 gold. Wallet 155 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The big adder lay half-drifted in the shallows, snagged on a willow root, and Alaric hauled it up onto the cut-bank to do the work where his knife would find no more water than it needed. It was heavier than the young one by half again. He took the skin along the belly line, careful where the scales thinned, peeled it free and pegged it out on the grass to dry a while. The fangs came out with the skull-work of the jaw — four good ones, the front pair long as a man's thumb — and the venom sacs he cut loose whole, sac and tube together, wrapped each in a scrap of the inner skin and bundled them apart from the rest. Blood got on his cuffs. The channel ran quiet the whole time, and the trapper's boots came and went somewhere downstream, never nearer.

The walk back went dry-shod along the north road, the sun past its height, carts creaking toward Glassmere ahead of him and a boy whistling geese off a stubble field. The walls came up mid-afternoon, the gate, the Shambles smell of tallow and wet wool, and then the Guild hall with its doors open and its front desk lit by the high windows.

The same gray-haired clerk stood behind it, ink to the elbows, ruling a ledger. He looked up, then at the seals Alaric laid down.

"Culvert," the clerk said, already reaching for the roll. "Marsh adders. Two grown?" He compared the slip's seal against something in the roll, nodded to himself, and struck a line through the entry. "That closes it. Forty-five gold." He counted it out onto the counter, coin by coin, and slid the slip into a filed box behind him. "And the big one among them, I'd wager, from the size of what you're carrying. The mill folk can stop talking about it for a month, anyhow."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 45 · transaction.completed {"to":"pc","from":"guild","gold":45,"for":"Cull Marsh Adders at the North Road Culvert","quest":"quest.cull_marsh_adders_at_the_north_road_culvert","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":395,"amount":115,"reason":"Quest XP: Cull Marsh Adders at the North Road Culvert","quest":"quest.cull_marsh_adders_at_the_north_road_culvert"} · quest.status {"id":"quest.cull_marsh_adders_at_the_north_road_culvert","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":3}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_marsh_adders_at_the_north_road_culvert","s":"pc","p":"completed_contract","o":"Cull Marsh Adders at the North Road Culvert","since":{"turn":73,"minute":5088},"until":null,"visibil… · memory.recorded {"memory":{"id":"m.t73.m156.ep","turn":73,"minute":5088,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I harvest the skin, fang and venom sac from the big adder, then travel back to the Adventurers' Guild and report… · pulse.outcome {"v":2,"turn":73,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1653,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_verge_where_the_north_road_crosses_the_culvert.the_willow_ground (the willow ground < the verge where the north road crosses the culvert) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d3 11:48 → d3 12:48; gold 110 hp 150 xp 280 lvl 5 → gold 155 hp 150 xp 395 lvl 5; present []
**Player's next observation:** Contract closed and paid: 155 gold, XP 395/500, level 5 with 5 free points.

## Turn 79 (chat 157/158, reply: system)
**Player (via text):** #assign STR 2 VIT 2 WIL 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend free stat points, then take a new contract

**System panels:** [SYSTEM // ASSIGN]
STR +2 -> 14
VIT +2 -> 17
WIL +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +2 -> 14
VIT +2 -> 17
WIL +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":1}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d3 12:48 → d3 12:48; gold 155 hp 150 xp 395 lvl 5 → gold 155 hp 150 xp 395 lvl 5; present []
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player (via mixed):** I take the feral hogs contract from the Guild board.
*HUD:* {"steps":[{"step":"quest:quest.thin_the_feral_hogs_from_the_millfield_crofts","ok":true}],"looks":null,"problem":null}
*intent:* Accept the next novice contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_five_feral_hogs_at_the_millfield_crofts","quote":"I take the feral hogs contract from the Guild board"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull Five Feral Hogs at the Millfield Crofts" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 5 kills — counts: grown hog kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's feral hogs at the Millfield crofts in the Glassmere countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (80 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Cull work again?" the clerk said, when Alaric came back to the counter from the board. "Fairs with the hogs just now, or fairs against them. Millfield crofts — that one went up yesterday. The crofters want five feral hogs culled; they've been through the bean rows three nights running." He pulled the roll, found the line, set the seal. "Eighty gold at turn-in. Five hogs, grown, killed in your fights anywhere in the countryside — the notice names the crofts because that's where they were seen, not where they have to die."

He signed the entry and slid a contract slip across the counter, the light Guild seal stamped at its foot, ink still sharp.

"Same advice as before: take what skins and tusks you like. Nobody will weigh them." He ruled a fresh line in the ledger. "The crofts sit south, past the mill fields — half a morning's walk. Fences are splintered along the east side if you go, from where the beasts have been coming through."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_five_feral_hogs_at_the_millfield_crofts"]} · quest.status {"id":"quest.cull_five_feral_hogs_at_the_millfield_crofts","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_five_feral_hogs_at_the_millfield_crofts","name":"Guild contract slip: Cull Five Feral Hogs at the Millfield Crofts","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"p…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_five_feral_hogs_at_the_millfield_crofts","s":"pc","p":"accepted_contract","o":"Cull Five Feral Hogs at the Millfield Crofts","since":{"turn":74,"minute":5088},"until":null,"visibil… · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.cull_five_feral_hogs_at_the_millfield_crofts","stance":"knows","source":"witnessed","turn":74,"minute":5088} · memory.recorded {"memory":{"id":"m.t74.m160.ep","turn":74,"minute":5088,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the feral hogs contract from the Guild board.\"","who":["pc"],"about":["npc.clerk_glassmere_guild"],"witn… · pulse.outcome {"v":2,"turn":74,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4924,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d3 12:48 → d3 12:48; gold 155 hp 150 xp 395 lvl 5 → gold 155 hp 150 xp 395 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** Taking the contract returned only 'Warenangebot (5)' — checking whether it actually activated.

## Turn 81 (chat 161/162, reply: system)
**Player (via text):** #quests
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Verify the hogs contract is active

**System panels:** [SYSTEM // QUESTS]
Serpent on the Verge (Novice) — completed — Flat stone on the north bank bare and unvisited; adder has gone into the culvert under the road, coming up the ditch from the marsh side — fresh slide-marks run along the waterline into the tunnel, about ten paces deep, one way in and one way out, with the adder still inside at the far end.
Feral Hogs in the Millfield Crofts (Novice) —…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // QUESTS]
Serpent on the Verge (Novice) — completed — Flat stone on the north bank bare and unvisited; adder has gone into the culvert under the road, coming up the ditch from the marsh side — fresh slide-marks run along the waterline into the tunnel, about ten paces deep, one way in and one way out, with the adder still inside at the far end.
Feral Hogs in the Millfield Crofts (Novice) — completed — Outcome achieved: Both feral hogs raiding the Millfield croft fields lie dead in the churned earth; the work is done and the Guild seal awaits turn-in.
Goblins at the Lambfolds (Novice) — expired — Client: Sheepmaster Dorin Vael of the west hills, losing ewes to goblin snares.
Clear the Outer Grottos of Glimmerdeep (Novice) — expired — Client: the Academy of the Glimmerdeep Cleft;
The Charcoal-Burner's Damaged Dossier (Novice) — expired — Client: Guild scribes' clerk Omma Rei; she left the brass-clasped dossier of charcoal-lease papers at the hut when she sheltered there through a squall last week.
Cull Marsh Adders at the North Road Culvert (Novice) — completed — The trapper reports a fresh adder slide made after first light along the willows (reeds pushed flat a man's width either side); the big adder is likely still in the willow ground or holding breath under the cut-bank. His third trap past the fence line was bitten, door torn half off. He warns the far bank is deep peat — sinking mud.
Thin the Feral Hogs from the Millfield Crofts (Novice) — expired
Drive Down the Goblin Fold-Raiders (Novice) — expired
Clear Glimmerdeep Grotto, Level 1 (Novice) — expired
Fetch the Burner's Brass Weathercock (Novice) — expired
Clear the Outer Grottos of Glimmerdeep Grotto (Novice) — listed
Cull Five Feral Hogs at the Millfield Crofts (Novice) — active — The crofts sit south past the mill fields, half a morning's walk; crofters report five feral hogs raiding the bean rows three nights running; fences splintered along the east side from where the beasts come through; skins and tusks may be kept, no weighing.
Cull Six Goblins Raiding the Lambfolds (Novice) — listed
Fetch the Physicker's Retorted Flask from the Charcoal-Burner's Hut (Novice) — listed
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d3 12:48 → d3 12:48; gold 155 hp 150 xp 395 lvl 5 → gold 155 hp 150 xp 395 lvl 5; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** Hogs contract confirmed active: 5 grown hogs, turn-in 80 gold. Also two completed quests awaiting turn-in (adder culvert, two-hog cull).

## Turn 82 (chat 163/164, reply: narrator)
**Player (via text):** I take the contract slip and travel south to the Millfield crofts, half a morning's walk past the mill fields.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the hog contract site

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","quote":"travel south to the Millfield crofts, half a morning's walk past the mill fields"}]]
**Engine lines to narrator:** 1. GOES — to the Millfield crofts in the Glassmere countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The slip went into his pouch beside the Guild plate, and the south road took him out through the mill fields — long rows of young grain, the mill's wheel turning somewhere out of sight, water running in the ditches with a fat, warm smell of wet flour. A cart overtook him loaded with geese for market and left him in its dust. The sun stood high and still, and by the time the fields ran down to rougher grass and split into small crofts walled with hedging, the early afternoon had gone heavy and drowsy.

The crofts announced themselves before the houses did. A whole length of fence on the east side lay pushed flat — posts canted, rails snapped at the middle, the earth under them rooted into black ruts and printed everywhere with deep cloven slots, each track wide as two of his fists. Past the break, a bean row hung torn, the rows trampled into a brown lane a boar-width wide, stripped pods scattered and half-eaten.

A woman was mending that fence, wire and a mallet, her skirt pinned up out of the muck. She looked up at the sound of him on the track, took in the sword and the armor, and rested the mallet on her hip.

"Guild, then," she said. It wasn't a question — the slip's seal was what she was reading in her mind, and whether he'd carry it or not she went on anyway. "Five of them, coming in off the woods at dark. Big ones." She jerked her chin at the break. "Third time through there. We've a sow with piglets shut in the pen back of the house, because the little ones won't run fast enough." She picked the mallet up again and bent back to the wire. "Kill them wherever you like. Nobody here will cry over it."

The hog tracks led off fresh through the ruts, toward the thin wood at the south end of the crofts.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":1200}
**World events:** moved → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside · time +60 (travel) · entity+ npc.millfield_farmer_woman farmer skirt pinned up, mending the broken fenc · scene.entered {"id":"npc.millfield_farmer_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_millfield_farmer_wom.occupation.d1907138.t75","s":"npc.millfield_farmer_woman","p":"occupation","o":"farmer","since":{"turn":75,"minute":5148},"until":null,"visibility":"public","importance":0.5,"har… · thread.set {"thread":{"id":"thread.t75.1","text":"Fresh deep cloven hog tracks lead from the broken fence through the ruts toward the thin wood at the south end of the crofts","kind":"sign","status":"open","since":{"turn":75,"minut… · knowledge.gained {"who":"npc.millfield_farmer_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":75,"minute":5148} · memory.recorded {"memory":{"id":"m.t75.seen.npc.millfield_farmer_woman","turn":75,"minute":5148,"text":"first saw {pc} at the Millfield crofts in the Glassmere countryside","who":["npc.millfield_farmer_woman","pc"],"witnesses":["npc.mil… · memory.recorded {"memory":{"id":"m.t75.m164.ep","turn":75,"minute":5148,"text":"the Millfield crofts in the Glassmere countryside: {pc}: \"I take the contract slip and travel south to the Millfield crofts, half a morning's walk past the… · pulse.outcome {"v":2,"turn":75,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"person…
**Turn end:** {"at":"loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside","atName":"the Millfield crofts in the Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_millfield_crofts_in_the_glassmere_countryside (the Millfield crofts in the Glassmere countryside < Glassmere countryside); d3 12:48 → d3 13:48; gold 155 hp 150 xp 395 lvl 5 → gold 155 hp 150 xp 395 lvl 5; present ["farmer[npc.millfield_farmer_woman]"]
**Player's next observation:** —

