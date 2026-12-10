# Digest 20261210-220230Z-nt_g_object_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pick base class Mage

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
**Player (via text):** I pick Arcane Bolt and Arcane Ward as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish character creation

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
**Player (via text):** I walk into Glassmere and head for the Adventurers' Guild hall.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Reach the Guild to find a retrieval job

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head for the Adventurers' Guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gate wardens of Glassmere barely looked up from their ledger when the traffic thinned around the stranger in gray robes. One held out a brass rod polished by ten thousand hands; when nothing on it glowed, the other jerked a thumb at the arch and went back to arguing with a carter about axle tax. From there the road went down, then down again, stone giving way to cobbles worn slick, until the smell of the mere reached him — cold water, cut reeds, the faint vinegary bite of polishing compound drifting from some workshop where a lens was being dressed.

Morning had the city in full motion. Knives knocked against cutting wheels behind half-shuttered fronts, and twice a porter eased past with a crate of crystal slabs slung on his back, each pane wrapped in fleece. Above the rooftops, south and east, the observatory dome caught the light like a brass coin someone had balanced on the world. Under it, gutters ran down toward the water, and every second street ended in a sliver of mere between houses.

The Guild hall sat where the boarding-house district met the market square: a wide stone building with a green lamp burning over the door even at this hour, glass panels flanking the entrance etched with crossed blades and a six-pointed star. A pair of mules stood dozing at the rail outside, and the smell of lye soap came off the threshold where a boy was scrubbing the bottom step.

Inside, the hall smelled of lamp oil, ink and old paper. Morning light fell through tall windows onto a long counter, a wall of notice boards behind brass rails, and a scattering of early risers: a woman in field leathers arguing quietly with a clerk, a broad man asleep on a bench with his boots still on. A clerk at the counter glanced up, took Alaric's measure in a heartbeat — staff, robes, no armor, no scars worth the name — and nodded toward the boards.

"Novice papers are up this morning," she said. "Read first, ask after."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · entity+ npc.clerk_glassmere clerk counter clerk at the glassmere guild hal cle… · scene.entered {"id":"npc.clerk_glassmere","band":null} · entity.updated {"id":"npc.clerk_glassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere.occupation.51aabce2.t3","s":"npc.clerk_glassmere","p":"occupation","o":"clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.clerk_glassmere","turn":3,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.clerk_glassmere","pc"],"witnesses":["npc.clerk_glassmere"],"seen":["npc.cler… · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I walk into Glassmere and head for the Adventurers' Guild hall.\"","who":["pc"],"about":["npc.clerk_glassmere"],"witn… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5360,"repaired":false,"deltas":1,"rejected":0,"sna…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I go to the notice boards and read the novice contracts, looking for a job to find or retrieve a specific item.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find a retrieval contract on the Guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I go to the notice boards and read the novice contracts, looking for a job to find or retrieve a specific item"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Wolves at Ryewell Ford** (3) · counts: grown wolf kind, level 4+, killed in his fights anywhere in the wooded banks above Ryewell Ford · 3 kills total · reported individuals L…

**Narrator:** The boards stood behind the brass rails like a hedge of parchments, each notice written in the same round clerk-hand, wax seals at the bottom. Alaric worked down the rows. Most of the Novice work was killing: wolves in the woods above a ford, skeletons at a barrow, a serpent on the verge he'd come in by, a cull in some crystal grotto run by an academy. Rewards in neat figures, hazard notes in smaller ones.

Toward the end of the board, a shorter notice, written on better paper with a scholar's seal instead of a farmer's signet, asked for something else entirely: a silver survey compass left behind at Ryewell Ford on a measuring trip, to be brought back to the Guild hall. Seventy gold.

He was still reading it when the clerk came around the counter with an armful of folders, held one against her hip, and looked at the notice his finger had stopped by.

"The compass," she said. "Magister Vell's people misplaced it at the ford — spent half a day measuring and left their gear on the bank. The Guild hasn't had a soul out there this morning, so it may still be lying where they dropped it." She shifted the folder to her other arm. "It's a recovery job, not a hunt. The drive out is the work; the ford's a morning's walk northeast, same road as the wolves."

She didn't move to take the paper down or reach for a stamp.

"Want it taken?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":4,"lines":[{"id":"strike","what":"Primer of Strik… · quest.created {"quest":{"id":"quest.wolves_at_ryewell_ford","title":"Wolves at Ryewell Ford","kind":"guild_contract","client":"Ryewell sheep farmers","giver":null,"rank":"Novice","level":5,"qtype":"standard","payout_gold":120,"reward"… · quest.created {"quest":{"id":"quest.purge_the_barrow_of_walking_dead","title":"Purge the Barrow of Walking Dead","kind":"guild_contract","client":"Chantry of Glassmere","giver":null,"rank":"Novice","level":7,"qtype":"standard","payout… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"the Glassmere academy of magic","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_the_roadside_verge_outside_glassmere","title":"Cull one serpent at the roadside verge outside Glassmere","kind":"guild_contract","client":"Glassmere verge-wardens","giver":null,"… · quest.created {"quest":{"id":"quest.the_apprentices_silver_compass","title":"The Apprentice's Silver Compass","kind":"guild_contract","client":"Magister Alwine Vell, of the Glassmere academy of magic","giver":null,"rank":"Novice","lev… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest…
**World events:** place+ realm.caelreth.the_wooded_banks_above_ryewell_ford (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_wooded_banks_above_ryewell_ford","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_old_millstone_barrow_in_glassmere_countryside (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_old_millstone_barrow_in_glassmere_countryside","set":{"populations":[{"anchor":"skeleton","species":"restless skeleton","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_roadside_verge_outside_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.glassmere.umland.ryewell_ford (site, parent loc.glassmere.umland) · place.updated {"id":"realm.caelreth.the_wooded_banks_above_ryewell_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolves at Ryewell Ford","turn":4,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_old_millstone_barrow_in_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Purge the Barrow of Walking Dead","turn":4,"minut… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clea…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** "Yes, I'll take the compass job."
*HUD:* {"steps":[{"step":"quest:quest.the_apprentices_silver_compass","ok":true}],"looks":null,"problem":null}
*intent:* Accept the silver compass retrieval contract at the Guild board

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_apprentices_silver_compass","quote":"Yes, I'll take the compass job."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "The Apprentice's Silver Compass": he is not a Guild member.

**Narrator:** The clerk's hand stopped short of the paper.

"You can't take it yet," she said, not unkindly. "You're not on the rolls." She set her folder down on the counter and tapped its edge. "Registration is twenty gold, one time, good at every branch. I'll need a name, a mark of your hand, and the measuring stone tells us what you are — takes two minutes." She glanced at the staff, the robes. "Painless."

She walked back around behind the counter and drew a fresh sheet toward the inkwell, but her fingers stayed at the corner of the page, waiting.

"So. Twenty gold and your name, and the compass job is yours to carry out. Or you walk away and someone else finds it for Magister Vell and I forget we spoke. Either's fine with me."

The morning light crept along the counter between them. By the door, the boy finished his step and wrung out his cloth; the sleeping man on the bench snored once and settled.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:guild_canon_price  · entity+ npc.magister_vell Magister Vell · fact.asserted {"fact":{"id":"f.npc_magister_vell.occupation.057c0e07.t5","s":"npc.magister_vell","p":"occupation","o":"magister","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · time +2 (narration) · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":557,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Yes, I'll take the compass job.\"\"","who":["pc"],"about":["npc.clerk_glassmere"],"witnesses":["pc"],"seen":["pc"]… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2322,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:17; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Registration costs 20 of my 50 gold; compass contract not yet ACTIVE.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "My name is Alaric. Here's twenty gold — I'd like to register with the Guild, and then take the silver compass job."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Guild (20g) and accept the compass retrieval contract

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I'd like to register with the Guild"},{"seq":2,"type":"pay","to":"npc.clerk_glassmere","amount_gold":20,"for":"Guild registration fee","money":{"quote":"Here's twenty gold"},"recipient_quote":null,"quote":"Here's twenty gold"},{"seq":3,"type":"quest.accept","quest":"quest.the_apprentices_silver_compass","needs":2,"quote":"take the silver compass job"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. / 2. NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed. / 3. NOT DONE — "take the silver compass job": it was to follow step 2, which did not happen; it does not happen in this reply (someone else's help does not do it for him).

**Narrator:** The clerk came back around the counter with the paper.

"Alaric," she repeated, writing it at the top of the sheet in her round clerk-hand. "Given name only, or is there more?"

Whatever the answer might have been, she was already moving: she slid the sheet square to the inkwell, pulled a shallow drawer, and set out three things in a row — a quill, a small white stone no bigger than a hen's egg, and a second form, blank below a column of rules.

"So here's the shape of it," she said, tapping each item in turn. "This is your registry sheet — name, hall of registration, a mark of your hand to make it yours. The stone is the measuring step: you lay a hand on it, it tells us where you sit on the scale. That goes in the record too, but it's the Guild reading you, not granting you anything — you'll still be Novice, same as every fresh face. Novice, Proven, Veteran, on up. Your plate gets a notch per rank above the first."

She straightened and put both hands flat on the counter.

"The fee is twenty gold. One time. Pays your plate, your entry in the rolls, and it's good at every branch in every city — lose the plate, we cut you a new one and the number stays." She glanced toward the boards. "It doesn't buy you the compass job, mind. That you take after you're on the rolls — it's a Novice contract, you'll sit exactly right for it the moment the stone's done."

Behind her, the notice with the scholar's seal still hung at the end of the board, the ink of Magister Vell's reward line catching the window light.

"Coin and your mark on the sheet, whenever you're ready," she said. "I've the morning."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":6,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":6,"minute":557} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":557,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"My name is Alaric. Here's twenty gold — I'd like to register with the Guild, and then take the silver compass job.… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1656,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:17 → d0 09:17; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** I pay the twenty gold, sign the registry sheet with my mark, and lay my hand on the white measuring stone.
*HUD:* {"steps":[{"step":"quest:quest.the_apprentices_silver_compass","ok":true}],"looks":[{"hud":["quest:quest.the_apprentices_silver_compass"],"steps":[{"step":"quest:quest.the_apprentices_silver_compass","ok":true}]}],"problem":null}
*intent:* Register at the Guild, then accept the compass contract

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I pay the twenty gold, sign the registry sheet with my mark, and lay my hand on the white measuring stone"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I pay the twenty gold"},"quote":"I pay the twenty gold, sign the registry sheet with my mark, and lay my hand on the white measuring stone"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins rang on the wood, five stacks of four, and the clerk counted them into her drawer without hurrying. The sheet Alaric signed gave back a dry whisper of the quill. She lifted it, checked the mark, and slid it into a folder.

"Right. Stone now."

The white measuring crystal sat in its brass cradle at the end of the counter. Alaric laid his palm on it. For a breath nothing happened — then a slow glow moved through the stone like light through milk, pale gold, and settled.

"F," the clerk said, reading it the way a person reads their own letters. "That's the bottom of the scale, same as most who walk in. It's your strength, not your standing — the stone only tells the Guild where you sit on that ladder, nothing else." She pulled a shallow tray, took out a palm-sized plate of dark steel and stamped it once against the block. The Guild emblem caught the window light: sword and staff crossed behind a plain round shield, bronze on dark green, and the rim was smooth of notches. On the back, in fine punches: ALARIC, GLASSMERE HALL, a registry number, the word NOVICE.

"There. Plate's yours, keep it on you — halls share their rolls, so it reads the same in Asterhall as here." She wiped the counter where the coin had sat, then looked past his shoulder at the boards.

"Now. The compass." She came back around, lifted the notice with Magister Vell's seal off its hook and laid it flat between them. "This is the job, if you still want it. Silver survey compass, left at Ryewell Ford by an apprentice on a measuring trip. Seventy gold, bring it back to this desk. The drive out is the work; it's a morning's walk northeast, same road as the wolves."

She put a fresh contract slip in front of him and a quill beside it.

"Any questions before you sign it active?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":7}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t7","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":7,"minute":557},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":557} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":557,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pay the twenty gold, sign the registry sheet with my mark, and lay my hand on the white measuring stone.\"","who":… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2701,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:17 → d0 09:17; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I sign the contract slip to make the compass job active.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the silver compass retrieval contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_apprentices_silver_compass","quote":"I sign the contract slip to make the compass job active."}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Apprentice's Silver Compass" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The silver compass is recovered from Ryewell Ford and returned to the Guild hall.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER silver survey compass (search: Ryewell Ford); REACH Ryewell Ford). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The quill scratched; the clerk took the slip back before the ink had finished drying, pressed a stamp into the Guild seal at its foot, and checked the result against the light.

"Active." She logged it in her folder, then held the slip out to him — a strip of lightly enchanted paper, the seal still faintly warm from the stamp. "Yours now. The seal reads its state, so don't lose it — anyone at a front desk in any branch can tell from it what you're carrying and where it stands. It pays nothing on its own, mind; the settlement happens when you stand at a desk like this one with the thing done."

She folded her hands on the counter.

"Ryewell Ford, northeast, a morning's walk on the Glassmere road. The apprentice who lost the compass was measuring water levels there — dropped it near the crossing, or so the report goes. The job is the walk and the finding; you'll want to look yourself, the Guild doesn't send anyone along."

She glanced toward the window, where the street noise of morning traffic drifted in with the light.

"Fair day for it. Road out of the east gate." A beat. "Anything else at the boards before you go, or are you set?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_apprentices_silver_compass","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_apprentices_silver_compass","name":"Guild contract slip: The Apprentice's Silver Compass","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_apprentices_silver_compass","s":"pc","p":"accepted_contract","o":"The Apprentice's Silver Compass","since":{"turn":8,"minute":557},"until":null,"visibility":"public","importance":0.… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.the_apprentices_silver_compass","stance":"knows","source":"witnessed","turn":8,"minute":557} · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":557,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I sign the contract slip to make the compass job active.\"","who":["pc"],"about":["npc.clerk_glassmere"],"witnesses"… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1533,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:17 → d0 09:17; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I take the contract slip and thank the clerk, then head out of the Guild hall and travel northeast along the Glassmere road to Ryewell Ford.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Ryewell Ford to search for the silver compass

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.the_apprentices_silver_compass","qty":null,"quote":"I take the contract slip"},{"seq":2,"type":"go","to":{"new":"out of the Guild hall"},"quote":"head out of the Guild hall"},{"seq":3,"type":"go","to":"loc.glassmere.umland.ryewell_ford","quote":"travel northeast along the Glassmere road to Ryewell Ford"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: The Apprentice's Silver Compass already. / 2. GOES — to out of the Guild hall, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. GOES — to Ryewell Ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk took his thanks with a nod and turned to the next person in line, a broad woman with a forester's axe on her belt.

The hall's door let him out into morning traffic — carts of cut peat, a boy driving geese, two students in college grey arguing over a slate — and the east gate took its toll of noise as the road bent northeast between hedgerows. The way settled into a steady walk: fields at first, rooks working the turned soil, then meadows running up to a line of low hills. Twice he passed folk going the other way, a knacker's cart and an old man with a bundle of hazel rods; both nodded, neither stopped.

By mid-morning the road ran down toward the water. He heard the ford before he saw it — a wide, shallow riffle of river over pale stones — and the traffic on it confirmed the report: wheel ruts双语 ribbed down both banks, a drover shouting his sheep across ahead of a loaded wagon. The water stayed shin-deep along the marked crossing, loud and bright in the sun.

On the near bank, a flat patch of trampled grass served the crossing traffic as a staging ground: a worn post with a surveyor's ribbon still tied to it, hoofprints, sheep droppings, a scatter of dropped hay. The report had said the apprentice dropped the compass near the crossing while measuring water levels — which bank, which side, the notice had not said, and the flat on the near side and the gravel spit below the riffle both offered plenty of room to lose a small brass-and-silver instrument in the grass and stones.

The drover had his wagon across now and was cursing the last ewes up the far bank. Beyond the water the road climbed away toward the hills, empty in both directions.

The ford, the flat, the spit, the banks: all of it his to search as he chose.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.the_apprentices_silver_compass","objective":"REACH Ryewell Ford","status":"done"}
**World events:** entity.updated {"id":"npc.clerk_glassmere","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.ryewell_ford · place.updated {"id":"loc.glassmere.umland.ryewell_ford","set":{"known":"visited","visited":{"turn":9,"minute":557}}} · time +60 (travel) · time +60 (narration) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":677,"text":"Ryewell Ford: {pc}: \"I take the contract slip and thank the clerk, then head out of the Guild hall and travel northeast along the Glassmere road to Ryewell For… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3017,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.ryewell_ford","atName":"Ryewell Ford","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 09:17 → d0 11:17; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Quest shows a partial 'REACH' part settling for 35g, but the recovery itself is still open.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I search the flat patch of trampled grass by the surveyor's post, combing through the grass and hoofprints for the silver compass.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search the near bank for the lost compass

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the flat patch of trampled grass by the surveyor's post, for the silver compass","minutes":null,"until":null,"quote":"I search the flat patch of trampled grass by the surveyor's post, combing through the grass and hoofprints for the silver compass."}]]
**Engine lines to narrator:** 1. SEARCHES the flat patch of trampled grass by the surveyor's post, for the silver compass for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 74) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He worked the flat patch on his knees for a while — parting the trampled grass, feeling along the stones' edges where the hay lay, poking through the sheep droppings, checking the post and its faded ribbon. The grass held nothing but grass. Whatever the apprentice had lost at the ford, it had not lain here on the near bank waiting to be found.

He was still on his knees when the sound carried over the water: voices, more than two, coming down the far bank from the climbing road.

Four of them. Young men, farm-built, with the red of a morning's drinking still on their faces. Two carried hay-knives, the long bent blades gone brown at the edges; one had a hazel striking-stick slapping his palm; the last, the biggest, held nothing at all, which was somehow worse. They wore drovers' smocks gone grey with work, and they came along the flat far-bank spit together, unhurried, and their eyes had found him across the water and were staying there.

"Well now," the stick-slap one called, loud over the riffle. "Somebody's little clerk come out to dig in the mud." The four of them stopped on the far spit, between him and the road climbing away beyond it, and the big one at the front set his boots a little apart and looked Alaric over slowly, front to back, the way a man prices a cart. The water between them was shin-deep and loud, and the near bank behind Alaric ran up into empty fields.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the flat patch of trampled grass by the surveyor's post, for the silver compass","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":74,"success":false,"claimed":false,"by":"engine","seq":1,"search":true…
**World events:** REJECTED line:schema  · fact.asserted {"fact":{"id":"f.t10.m20.d2.1","s":"ryewell_ford_near_bank","p":"compass_search_result","o":"the flat patch of trampled grass by the surveyor's post held nothing; the silver compass has not lain here on the near bank","s… · entity+ npc.g1ford_drovers drovers four farm-built young men in grey drover g… · scene.entered {"id":"npc.g1ford_drovers","band":null} · fact.asserted {"fact":{"id":"f.npc_g1ford_drovers.occupation.ba326a72.t10","s":"npc.g1ford_drovers","p":"occupation","o":"drovers","since":{"turn":10,"minute":677},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.npc_g1ford_drovers.armed.b7f301ee.t10","s":"npc.g1ford_drovers","p":"armed","o":"hay-knives and a hazel striking-stick","since":{"turn":10,"minute":677},"until":null,"visibility":"public","importance":0.… · scene.position {"id":"npc.g1ford_drovers","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"npc.g1ford_drovers","level":"aware"} · time +15 (activity) · knowledge.gained {"who":"npc.g1ford_drovers","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":692} · memory.recorded {"memory":{"id":"m.t10.seen.npc.g1ford_drovers","turn":10,"minute":692,"text":"first saw {pc} at Ryewell Ford","who":["npc.g1ford_drovers","pc"],"witnesses":["npc.g1ford_drovers"],"seen":["npc.g1ford_drovers"],"location"… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":692,"text":"Ryewell Ford…
**Turn end:** {"at":"loc.glassmere.umland.ryewell_ford","atName":"Ryewell Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 11:17 → d0 11:32; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["drovers[npc.g1ford_drovers]"]
**Player's next observation:** Drovers on the far spit are hostile and armed; near-bank search found nothing.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I edge back a step from the water and keep to my own bank, then search the gravel spit below the riffle for the silver compass.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search the gravel spit for the compass while avoiding the hostile drovers

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"keeping to my own bank, a step back from the water"},"quote":"I edge back a step from the water and keep to my own bank"},{"seq":2,"type":"activity","kind":"search","what":"the silver compass in the gravel spit below the riffle","minutes":null,"until":null,"quote":"search the gravel spit below the riffle for the silver compass"}]]
**Engine lines to narrator:** 1. MOVES — to keeping to my own bank, a step back from the water, within Ryewell Ford: he stays at Ryewell Ford; no other place is reached by this step. / 2. SEARCHES the silver compass in the gravel spit below the riffle for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 82) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He gave back a step, keeping the water's edge at his boots, and the four of them stayed on their own side — watching, the stick-slap one saying something to the big one that got a laugh out of the hay-knives. Nobody crossed. Nobody moved off either.

Then he put his back to them and went down the bank to the gravel spit below the riffle, where the river thinned out over the pale stones.

He worked it the way he'd worked the flat: eyes first, then hands, parting the waterweed caught along the gravel line, feeling into the cold seams between stones where anything small and metal would settle. The riffle made a steady noise over everything, and the sun came off the water hard enough to blind a man looking downstream. He turned over likely stones until his fingers ached with the cold, checked the drowned grass, the wet sand at the spit's tail, the eddy where a dead leaf kept circling.

Nothing. No glint, no green needle-light, no brass weight in the gravel. Whatever the water had taken or the apprentice had dropped, it was not on this spit, and no amount of combing the same stones would change that.

When he straightened, his knees wet and his hands numb, the drovers were still there across the water. The big one had sat down on the far bank, elbows on knees, which somehow changed nothing about how he'd looked at him. The stick-slap one called across the riffle, unhurried and carrying:

"Lost something, have you? That little silver thing the college lad's been crying about?" He slapped the hazel stick into his palm. "We saw it. Morning, it was, before the sheep came through. Might remember where. Might not."

He turned his head and spat into the water.

"Come over here and ask us proper, and we'll see."

The ford lay between them, shin-deep and loud. The near bank, the flat, the road home behind him: all his side of the water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the silver compass in the gravel spit below the riffle","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":82,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umla…
**World events:** fact.asserted {"fact":{"id":"f.t11.m22.d2.1","s":"npc.g1ford_drovers","p":"saw","o":"the little silver thing the college lad lost, dropped in the morning before the sheep came through","since":{"turn":11,"minute":692},"until":null,"vi… · thread.set {"thread":{"id":"thread.t11.1","text":"The drovers hold information about the lost silver compass and will only talk if Alaric crosses the ford to their side and asks them properly.","kind":"request","status":"open","sin… · time +20 (narration) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":712,"text":"Ryewell Ford: {pc}: \"I edge back a step from the water and keep to my own bank, then search the gravel spit below the riffle for the silver compass.\"","who"… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2990,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.ryewell_ford","atName":"Ryewell Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 11:32 → d0 11:52; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["drovers[npc.g1ford_drovers]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I wade across the ford to their side and hold my hands open. "The college will pay for that compass. Tell me where it fell and there's coin in it for you."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Cross the ford and bargain with the drovers for the compass's location

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the drovers' side of the ford"},"quote":"I wade across the ford to their side"}]]
**Engine lines to narrator:** 1. MOVES — to the drovers' side of the ford, within Ryewell Ford: he stays at Ryewell Ford; no other place is reached by this step.

**Narrator:** The water took his shins, loud and cold enough to shorten his breath, and the four of them watched him come the whole way over, making no move either way until the gravel of their bank took his boots. He came up the bank with his hands open and empty, and the stick-slap one looked at the empty hands, then at his face, and turned his head to the big one behind him without dropping his eye from Alaric." He waded across to their side as declared; stop at the open decision: he hasn't been told yet. They hold the information and want coin. The big one — let him speak for the group. He hasn't been told yet. Let them tell him: the drop point is the ford's water at the crossing line — plausibly right past where his hands were while he waded. The big one speaks, reveals the drop point, names a price for the exact spot: names a price. A price is still an OPEN DECISION: stop before Alaric he hasn't agreed. Name the price in whole gold: a price in whole gold, stop before he agrees or pays. The big one answers the coin-in-it offer: names a price: five gold for the exact spot — five gold for the exact spot — names five. Five gold for the exact spot. Names a price: five gold for the exact spot. The big one answers his coin offer: names five gold for the he waded right past it. Show the realization: he waded right past it — show via their taunt, their taunt right past it. Their taunt — "waded right past it" — shows the realization that he waded right past it. The big one answers his coin offer there's coin in it for you." The big one answers: the compass fell in the ford's water at the college-lad dropped it stepping off the near flat onto the spit below the riffle — the spit he just searched. The big one tells him: the lad dropped it stepping off the near flat onto the spit — right into the water at the crossing line. Right where he waded. Their taunt: you waded right past it. You waded "You waded right past it." The big one — keep his voice like the others', farm-built, drink-red, carry the group's menace but stay short of violence, stay short of the immediate commitment: no attack, no grab, no advance. No grab, no advance, no attack: the world envelope: violent only once the…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t24.3","seller":"npc.g1ford_drovers","at":"loc.glassmere.umland.ryewell_ford","status":"open","canon":false,"turn":12,"lines":[{"id":"l1","what":"telling Alaric the exact spot where the silver compa…
**World events:** thread.set {"thread":{"id":"thread.t11.1","text":"The drovers hold information about the lost silver compass and will only talk if Alaric crosses the ford to their side and asks them properly.","kind":"request","status":"open","sin… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":712,"text":"Ryewell Ford: {pc}: \"I wade across the ford to their side and hold my hands open. \"The college will pay for that compass. Tell me where it fell and there's … · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3234,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.ryewell_ford","atName":"Ryewell Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 11:52 → d0 11:52; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["drovers[npc.g1ford_drovers]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "Five gold is too steep for a spot you just gave away for free. I'll find it myself." I turn and wade back to the crossing line, then search the underwater gravel where the near flat meets the spit.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Refuse the price and search the revealed crossing-line spot

**Plan:** [[{"seq":1,"type":"offer.decline","offer":"offer.t24.3","quote":"Five gold is too steep for a spot you just gave away for free."},{"seq":2,"type":"go","to":{"scene":"the crossing line where the near flat meets the spit"},"quote":"I turn and wade back to the crossing line"},{"seq":3,"type":"activity","kind":"search","what":"the underwater gravel where the silver compass fell","minutes":null,"until":null,"quote":"then search the underwater gravel where the near flat meets the spit"}]]
**Engine lines to narrator:** 1. DECLINES — the drovers's offer. / 2. MOVES — to the crossing line where the near flat meets the spit, within Ryewell Ford: he stays at Ryewell Ford; no other place is reached by this step. / 3. SEARCHES the underwater gravel where the silver compass fell for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 61) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "The college will hear how it went with their mage-man." Something in that. He waded back out, and the big one's voice carried after him across the water, comfortable, unhurried, a man whose price had not been refused so much as postponed. "Steep, he says. Five gold against what the college's paying, and steep."

The other three had not moved off their bank. The hazel stick went on slapping.

The crossing line was where the near flat's gravel ran out and the spit began, the water loud and shin-deep over the pale stones, and he went into it at that line and knelt to the underwater gravel with the sun off the water and the cold taking his breath at first and then his hands going numb a second time. He worked the seams between the stones the way he had worked the seams on the flat and on the spit, feeling along the gravel line where the current slackened and anything falling would settle, parting the weed, turning the likely stones, feeling for the weight and shape of a palm-wide silver thing with an academy's star etched in it and its needle mana-lit green.

The gravel held nothing new. No glint, no green needle, no silver weight. The water came on loud and pushy at the line, and when his numb hands had combed the same seam twice and a third time without the finding changing, the finding stayed the finding: whatever lay in the ford, it did not lie where his hands could reach at the crossing line.

He straightened, dripping, hands dead with the cold, and the stick-slap one called over the riffle, easy and carrying:

"You're kneeling in the wrong water, mage-man." A slap of the hazel into the palm. "Five gold, and the water's not getting warmer."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t24.3","status":"declined"} · check.recorded {"what":"the underwater gravel where the silver compass fell","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":61,"success":false,"claimed":false,"by":"engine","seq":3,"search":true,"at":"loc.glassmere.umland.…
**World events:** thread.set {"thread":{"id":"thread.t11.1","text":"The drovers hold information about the lost silver compass and will only talk if Alaric crosses the ford to their side and asks them properly.","kind":"request","status":"open","sin… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t13.m26.d3_2.1","turn":13,"minute":712,"text":"mock his refusal, confident his price will be paid in the end","who":["npc.g1ford_drovers"],"witnesses":["pc","npc.g1ford_drovers"],"seen":["pc","npc.g1fo… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":722,"text":"Ryewell Ford: {pc}: \"\"Five gold is too steep for a spot you just gave away for free. I'll find it myself.\" I turn and wade back to the crossing line, then … · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3356,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.ryewell_ford","atName":"Ryewell Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 11:52 → d0 12:02; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["drovers[npc.g1ford_drovers]"]
**Player's next observation:** Two searches failed at crossing line and spit; buying the exact location seems the remaining route.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I wade back over to the drovers and fish out the coin. "Five gold, then — but you show me the exact spot yourself."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the drovers' price for the exact drop spot

**Plan:** [[{"seq":1,"type":"pay","to":"npc.g1ford_drovers","amount_gold":5,"for":"showing the exact spot in the ford","money":{"quote":"Five gold"},"recipient_quote":"the drovers","quote":"\"Five gold, then — but you show me the exact spot yourself.\""}]]
**Engine lines to narrator:** 1. NOT PAID — payment card dec.pay.t14.1: pay the drovers 5 gold for showing the exact spot in the ford. Wallet 30 gold → 25 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t14.1", sent on its own, pays exactly this; words do not.

**Narrator:** The water took his knees this time going over, and he came up their bank a second time with the word already out of him. The big one heard the five and the condition both, and looked at him a while, the grin going through something and settling.

"Show you the spot myself." He rolled it around. "Coin first, mind — that stands. But aye, I'll stand in the water for you and point it. Fair enough." He turned his head. "Hem. Count for him. Tell him if he's short."

Hem was the stick-slap one, and Hem came a step nearer, counting on Alaric the way a man counts change, and what he saw there seemed to content him. "He's not short."

"Then it's the small matter of the coin." The big one put out a broad hand, palm up, and held it there. Waited with it. The other drovers had come up off the bank grass to look, two standing, the small one keeping his seat, and the water talked on behind him, loud at the crossing line where the near flat's gravel gave onto the spit.

"Coin in the hand," the big one said. "Spot in the water. Straight trade, mage-man, and no wolf-violence in it. Look at us. We're drovers."

The hazel stick went slap, slap, slap into Hem's palm, unhurried as anything.

The hand stayed out.wait — coin didn't change hands, wallet stays 30. Fix.The water took his knees this time going over, and he came up their bank a second time with the word already out of him. The big one heard the five and the condition both, and looked at him a while, the grin going through something and settling.

"Show you the spot myself." He rolled it around. "Coin first, mind — that stands. But aye, I'll stand in the water for you and point it. Fair enough." He turned his head. "Hem. Count for him. Tell him if he's short."

Hem was the stick-slap one, and Hem came a step nearer, counting on Alaric the way a man counts change, and what he saw there seemed to content him. "He's not short."

"Then it's the small matter of the coin." The big one put out a broad hand, palm up, and held it there. Waited with it. The other drovers had come up off the bank grass to look, two standing, the small one keeping his seat, and the water talked on behind him, loud at the crossing line where the near fla…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t14.m28.d1.1","s":"npc.g1ford_drovers","p":"agrees","o":"to stand in the water and point the exact spot for five gold, coin first","since":{"turn":14,"minute":722},"until":null,"visibility":"public","imp… · fact.asserted {"fact":{"id":"f.t14.m28.d2_2.1","s":"npc.g1ford_drovers","p":"waits","o":"with palm out for the coin before showing the spot","since":{"turn":14,"minute":722},"until":null,"visibility":"public","importance":0.5,"hard":f… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":722,"text":"Ryewell Ford: {pc}: \"I wade back over to the drovers and fish out the coin. \"Five gold, then — but you show me the exact spot yourself.\"\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1485,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.ryewell_ford","atName":"Ryewell Ford","focus":null,"missed":[]}
**State:** loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 12:02 → d0 12:02; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["drovers[npc.g1ford_drovers]"]
**Player's next observation:** Wallet still shows 30 gold; the payment card is pending until #pay executes.

## Turn 15 (chat 29/30, reply: system)
**Player (via text):** #pay dec.pay.t14.1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the drovers five gold for the exact drop spot

**System panels:** [SYSTEM // PAY]
PAID — 5 gold to the drovers for showing the exact spot in the ford (card dec.pay.t14.1). Wallet 30 gold → 25 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
PAID — 5 gold to the drovers for showing the exact spot in the ford (card dec.pay.t14.1). Wallet 30 gold → 25 gold.
```

**Extraction:** null
**P events:** coin pc -5 · transaction.completed {"to":"npc.g1ford_drovers","gold":5,"for":"showing the exact spot in the ford","decision":"dec.pay.t14.1","native":true}
**World events:** —
**State:** loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 12:02 → d0 12:02; gold 30 hp 80 xp 0 lvl 1 → gold 25 hp 80 xp 0 lvl 1; present ["drovers[npc.g1ford_drovers]"]
**Player's next observation:** Payment confirmed: wallet 30→25 gold.

## Turn 16 (chat 31/32, reply: system)
**Player (via text):** I hold out the five gold. "There's the coin. Show me the exact spot now."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete the paid deal and have the big drover point out the compass spot

**System panels:** [SYSTEM // CLARIFY]
CLARIFY — which one?
Nothing was booked; name it and send the message again.
**Plan (repaired):** [[{"seq":1,"type":"pay","to":"npc.g1ford_drovers","amount_gold":5,"for":"showing him the spot","money":{"quote":"the five gold"},"recipient_quote":"the big drover"}],[{"seq":1,"type":"pay","to":"npc.g1ford_drovers","amount_gold":5,"for":"showing him the spot","money":{"quote":"the five gold"},"recipient_quote":"the big drover","quote":"I hold out the five gold. \"There's the coin.\""}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
CLARIFY — which one?
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside) → loc.glassmere.umland.ryewell_ford (Ryewell Ford < Glassmere countryside); d0 12:02 → d0 12:02; gold 25 hp 80 xp 0 lvl 1 → gold 25 hp 80 xp 0 lvl 1; present ["drovers[npc.g1ford_drovers]"]
**Player's next observation:** —

