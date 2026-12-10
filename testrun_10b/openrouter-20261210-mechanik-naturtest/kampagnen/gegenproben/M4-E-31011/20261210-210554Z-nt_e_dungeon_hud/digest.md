# Digest 20261210-210554Z-nt_e_dungeon_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my base class.
*HUD:* {"steps":[],"looks":[{"hud":["C1=Mage"],"steps":[{"step":"C1=Mage","ok":false,"problem":"no such control on the screen"}],"note":"\"C1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Pick Mage in the creation menu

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
**Player (via text):** I choose Arcane Bolt and Arcane Ward as my two starter skills.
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
**Player's next observation:** Creation complete; starter gear equipped as confirmed by System. HUD draft keys are audio-only, so I act via plain messages.

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Glassmere and head for the Adventurers' Guild to ask about dungeons suitable for a novice.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Guild to find a novice dungeon

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head for the Adventurers' Guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road bent with the morning traffic — carts of cut slate, a drover's dogs, two students in college grey arguing over a satchel — and the gate took its toll of pushing and smell: wet stone, tallow, fish from the mere. Glassmere rose in tiers from the water, glass in its upper windows catching the light, the observatory dome pale above the roofs.

The Adventurers' Guild hall sat a street back from the waterfront, broad-doored, its lintel carved with crossed spears gone soft with weather. Inside smelled of lamp oil and old paper. A long counter, a rack of contract slips behind a grille, and a morning crowd of perhaps a dozen: a woman oiling the head of a hammer, a boy scribbling receipts, two veterans in muddy boots arguing softly over a map.

The clerk behind the grille — a round man with ink to his elbows — looked up. "Help you?"

Alaric asked about dungeons fit for a novice.

"Dungeons, is it." The clerk wiped his hands on a rag. "Well. There's one everyone works, and it's common enough talk: Glimmerdeep Grotto, a cleft in the hills north of the city, where the stream runs out of the rock. Crystal caverns, Rank F in the outer grottos. Crystal beetles, mineral slimes — nothing that thinks, mostly. The Third College holds the cleft, and they let registered adventurers cull the outer grottos: what you kill and the free crystal's yours, the deep galleries stay theirs. Morning's walk to get there."

He tapped the grille. "But the College wants registered adventurers, mind. And anything beyond the outer grottos is a different beast — nobody posts a rank on what they haven't mapped."

He nodded past Alaric's shoulder at the noticeboard on the side wall, four slips of enchanted paper pinned among older ones. "And there's today's novice board, if you've a mind to read it. First, though — are you registered with the Guild? That's twenty gold, once, and it's before anything else gets done."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.rabid_hound_on_the_verge","title":"Rabid Hound on the Verge","kind":"guild_contract","client":"Glassmere verge-keeper Oda Fenwick","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold… · quest.created {"quest":{"id":"quest.tuskgore_boar_afield","title":"Tuskgore Boar Afield","kind":"guild_contract","client":"Hamlet of Eastmere farms in the Glassmere countryside","giver":null,"rank":"Novice","level":3,"qtype":"standard… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"The Academy of the Shining Cleft, Glassmere","giver":null,"rank":"Novice","level":5,"q… · quest.created {"quest":{"id":"quest.walk_to_the_shepherds_stone_shelter","title":"Walk to the Shepherd's Stone Shelter","kind":"guild_contract","client":"Shepherd Merrin Doss of Eastmere","giver":null,"rank":"Novice","level":1,"qtype"…
**World events:** place.updated {"id":"loc.glassmere.umland","set":{"populations":[{"anchor":"wolf","species":"stray hound","levels":[1,1]}]}} · place+ loc.glassmere.umland.trampled_beanfields_south_of_eastmere_glassmere_countryside (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.trampled_beanfields_south_of_eastmere_glassmere_countryside","set":{"populations":[{"anchor":"boar","species":"tuskgore boar","levels":[1,3]}]}} · place+ loc.glassmere.umland.shepherds_stone_shelter (site, parent loc.glassmere.umland) · moved → loc.glassmere.guild_hall · time +15 (travel) · REJECTED quest:schema  · entity+ npc.clerk_glassmere guild clerk round man, ink to his elbows, behind t… · scene.entered {"id":"npc.clerk_glassmere","band":null} · entity.updated {"id":"npc.clerk_glassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere.occupation.51aabce2.t3","s":"npc.clerk_glassmere","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":"npc.clerk_glassmere","how":"told","where":"a cleft in the hills north of the city, where the stream runs out of the rock","turn":3,"minute":555}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc…
**Corrections:** ["Glimmerdeep Grotto stays as established: theme \"crystal caverns: glittering grottos of mana-fed crystal, crystal beetles and mineral slimes\", control \"a Glassmere academy of magic holds the cleft and lets registered adventurers cull its outer grottos; what they kill and the free crystal there is theirs, the deep galleries the academy's\"."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** Clerk confirmed Glimmerdeep Grotto (Rank F outer grottos) needs Guild registration first; registration costs 20 gold, leaving 30.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** Yes, I'd like to register — here's twenty gold.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the 20 gold Guild registration so I can take a novice dungeon contract

**Plan:** [[{"seq":1,"type":"guild.register","quote":"Yes, I'd like to register"},{"seq":2,"type":"pay","to":"npc.clerk_glassmere","amount_gold":20,"for":"Guild registration fee","money":{"quote":"here's twenty gold"},"recipient_quote":"Guild clerk","quote":"here's twenty gold"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. / 2. NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed.

**Narrator:** The clerk pulled a ledger across the counter, its spine cracked pale with use, and dipped his pen. "Right, then. Registration." He said it the way a man says a thing he has said four hundred times.

"Twenty gold, once, and it's yours for life — any branch in any kingdom, same emblem, same rolls." He turned the ledger toward the counter's edge. "I write your name, the hall — Glassmere — and the registry gives you a number. You get a plate, dark steel, the sword and staff and shield stamped on the face, your rank on it and your name on the back. Notches on the rim as you climb. Lose it, it costs you a replacement and a scolding."

He tapped the pen against the inkwell. "Two things the plate won't tell anyone. It shows Guild standing, that's Novice to start, everyone does. It doesn't show what you can actually do — that's your own measure, and the stone reads it separate." He nodded at a waist-high block of grey stone standing against the wall by the door, its face worn smooth where a thousand hands had rested. "Firm hand on the measuring stone, that's all. The Guild reads it and writes nothing down. Power's your own affair."

Behind the grille, the woman with the hammer glanced over once and went back to her oil rag.

"So." The clerk held out a flat palm, patient, and set the pen down beside the ledger. "Name for the book, and the twenty gold — then the stone, and you're a member."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"Yes, I'd like to register — here's twenty gold.\"","who":["pc"],"about":["npc.clerk_glassmere"],"witnesses":["pc"],"s… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1502,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** My name is Alaric — here's the twenty gold for the registration, then I'll put my hand on the measuring stone.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete Guild registration

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"here's the twenty gold for the registration"},{"seq":2,"type":"other","what":"puts his hand on the measuring stone","quote":"then I'll put my hand on the measuring stone"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"here's the twenty gold for the registration"},"quote":"here's the twenty gold for the registration"},{"seq":2,"type":"other","what":"puts his hand on the measuring stone","quote":"then I'll put my hand on the measuring stone"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it. / 2. DOES — "then I'll put my hand on the measuring stone": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** "Alaric." The clerk wrote it into the ledger in a cramped, sure hand, then counted the twenty gold across the counter's scratch-marked wood — twice, thumb ticking each coin — before it vanished into the drawer beneath. "There. Glassmere hall, and you're in the book."

The measuring stone waited by the door, and he came around the grille to stand beside it. "Flat of the hand, firm, and hold it a moment. It doesn't hurt."

The stone was cool and faintly rough under Alaric's palm, worn to a shallow polish in the middle. For a breath nothing happened. Then a slow pulse moved up out of the block, through his arm and back down again, like a pebble dropped down a well, and a thin line of pale light traced the carved channels in its face before settling.

The clerk read it without ceremony. "F. Lowest of the bands, and no shame in it — everyone starts somewhere, and it tells you and nobody else what you're working from." He fetched the plate from a drawer behind the grille: dark steel, palm-sized, the crossed sword and staff behind the shield stamped small in bronze on the face, NOVICE cut neat along the bottom edge. He turned it over to show the back — Alaric, Glassmere, and a long registry number — before he set it on the counter. "Rim stays smooth till you climb. Keep it on you; doors open with it and contracts close with it."

He wiped his pen and nodded at the side wall. "Now. You said dungeons, and I told you about Glimmerdeep. Board's over there if you want today's work first — a morning's read, and the desk does the taking."

The board held four fresh slips among the older papers, their ink still bright.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"My name is Alaric — here's the twenty gold for the registration, then I'll put my hand on the measuring stone.\"","w… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1693,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I read the four novice board slips, then return to the clerk and ask him to take a contract for Glimmerdeep Grotto — culling the outer grottos.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take a novice dungeon contract

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I read the four novice board slips"},{"seq":2,"type":"quest.accept","quest":"quest.clear_glimmerdeep_grotto_level_1","quote":"ask him to take a contract for Glimmerdeep Grotto — culling the outer grottos"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Rabid Hound on the Verge** (1) · counts: grown hound kind, level 1+, killed in his fights anywhere in Glassmere countryside · 1 kills total · reported individuals L1–1 · kills…

**Narrator:** The board's slips gave up their ink one line at a time, the little enchantment in the paper sharpening the letters as his eye crossed them. A rabid hound on the roadside verge. A boar in the beanfields south of Eastmere. The Grotto cull. And a walk up a ridge for a shepherd who wanted to know if her stone shelter still stood. Around him the hall went on with its morning — the map argument behind the counter had turned to elevations, the boy with receipts was chewing his pen.

He took his question back to the grille.

"Glimmerdeep, level one." The clerk pulled the ledger back and flipped to a fresh line. "Bold first choice for a Novice — it's the deepest water on the novice board, if depth's the right word for going under a hill." He wrote, then held out a hand for the plate, touched it briefly to a stamp pad of green ink, and pressed the contract slip against its face. The seal came away crisp: the crossed sword and staff, and beneath it the word ACTIVE. "There. Slip's your proof — keep it dry, and when the level's cleared the seal turns READY and the desk pays out. Ninety gold for it, from the Guild, not from the College."

He slid the slip across with the plate. "Now, what I know and what you'll want to know. The cleft's a morning's walk north — follow the stream road out the north gate and it takes you there, the water runs out of the hill itself. The College's stewards keep a hut by the mouth; show them the plate and they'll wave you in. The outer grottos are beetle country, mostly, and the crystal slime. The free crystal you break is yours to carry, and the mineral buyers by the waterfront will weigh it same day."

He leaned an elbow on the counter. "Groups, mind. The beetles drift in clusters when the light disturbs them, and level one has its heavier things nearer the stair down — nobody pretends a matching rank means a quiet afternoon. You'll want your staff loose in your hand before you're past the steward's hut, not after."

The woman with the hammer had stopped oiling and was watching him now, openly enough, with something between appraisal and amusement.

"Anything else before you set off — or are you straight out the north gate?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.rabid_hound_on_the_verge","quest.tuskgore_boar_afield","quest.clear_glimmerdeep_grotto_level_1","quest.walk_to_the_shepherds_stone_shelter"]} · quest.status {"id":"quest.clear_glimmerdeep_grotto_level_1","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.clear_glimmerdeep_grotto_level_1","name":"Guild contract slip: Clear Glimmerdeep Grotto, Level 1","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_que…
**World events:** place.updated {"id":"loc.glassmere.umland.trampled_beanfields_south_of_eastmere_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Tuskgore Boar Afield","turn":6,"minute"… · place.updated {"id":"loc.glassmere.umland.shepherds_stone_shelter","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Walk to the Shepherd's Stone Shelter","turn":6,"minute":555}} · fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_glimmerdeep_grotto_level_1","s":"pc","p":"accepted_contract","o":"Clear Glimmerdeep Grotto, Level 1","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.clear_glimmerdeep_grotto_level_1","stance":"knows","source":"witnessed","turn":6,"minute":555} · REJECTED memory:engine_owned_memory  · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I read the four novice board slips, then return to the clerk and ask him to take a contract for Glimmerdeep Grotto —… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** HUD quest panel already shows the Grotto contract ACTIVE, so the seal took.

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I pocket the plate and slip, thank the clerk, and head out the north gate, following the stream road north toward Glimmerdeep Grotto. If I reach the steward's hut by the mouth, I show my plate and ask to be let in.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Glimmerdeep Grotto with the active contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glimmerdeep_grotto","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"head out the north gate, following the stream road north toward Glimmerdeep Grotto"}]]
**Engine lines to narrator:** 1. GOES — to Glimmerdeep Grotto: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The north gate let him out onto a cart track that kept the stream on its left, and the city fell behind in stages — first the walls, then the smoke, then the sound. What stayed was water noise, constant and low, the stream running brown and quick beside the road the whole way. Somebody's geese occupied the ford for a while and had to be waited around rather than argued with. Past the last fields the hills came down close on both sides, thorn and gorse, and the track narrowed to packed earth worn hollow by feet and rain.

By late morning the stream went ahead into the hill and did not come out the other side. The cleft stood open in the rock face, twice the height of a man, the water sliding into it with a sound like a held breath. Light near the mouth had a faint color to it, blue-green, and the air coming out was cold and tasted faintly of wet stone and something sweeter underneath, like cut apples.

The steward's hut crouched a stone's throw from the mouth, drystone walls, a slate roof furred with moss, washing on a line that swayed in the cleft's draft. A woman was splitting kindling at the block by the door when Alaric came up the last stretch of track. She straightened, hand still on the hatchet's handle, and looked him over — boots, clothes, the staff, the face.

"Guild?" she said.

He showed the plate. She came and turned it in her fingers, read the back, and the bronze stamp of the contract seal seemed to satisfy her more than the name did.

"Alaric. Level one." She handed it back and nodded at the cleft. "In you go, then. Outer grottos are yours to clear; the gallery past the stair down is the academy's, and the seal on that door means what it says." She wiped her palms on her apron. "Light disturbs the beetles — they drift toward it, in clusters, so keep yours wide and keep your back to the water. Stewards take no part in what's yours, and we bury what's ours."

She picked the kindling back up. "Quiet day for it. Anybody come out behind you?"

The mouth of the cleft waited across the trampled grass, exhaling its cold, faintly sweet air.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.glimmerdeep_grotto","to":615}
**World events:** dungeon.established {"dungeon":{"id":"loc.glimmerdeep_grotto","name":"Glimmerdeep Grotto","since":{"turn":7,"minute":555},"seed":"31011|loc.glimmerdeep_grotto","gate":{"names":["cleft","rock cleft","stream cleft","academy gate"],"text":"the… · entity.updated {"id":"npc.clerk_glassmere","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glimmerdeep_grotto · place.updated {"id":"loc.glimmerdeep_grotto","set":{"visited":{"turn":7,"minute":555}}} · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · REJECTED place.reported:dungeon_way  · entity+ npc.wsteward steward woman keeping the glimmerdeep grotto ste w… · scene.entered {"id":"npc.wsteward","band":null} · fact.asserted {"fact":{"id":"f.npc_wsteward.occupation.e98fd1fe.t7","s":"npc.wsteward","p":"occupation","o":"steward","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · fact.asserted {"fact":{"id":"f.npc_wsteward.armed.ef834152.t7","s":"npc.wsteward","p":"armed","o":"hatchet","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration",… · REJECTED learn:world_rule  · knowledge.gained {"who":"npc.wsteward","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":615} · memory.recorded {"memory":{"id":"m.t7.seen.npc.wsteward","turn":7,"minute":615,"text":"first saw {pc} at Glimmerdeep Grott…
**Turn end:** {"at":"loc.glimmerdeep_grotto","atName":"Glimmerdeep Grotto","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glimmerdeep_grotto (Glimmerdeep Grotto < Caelreth); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["steward[npc.wsteward]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** Yes, I'm ready — I enter the dungeon now.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter Glimmerdeep Grotto and start clearing the outer grottos

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"relation":"enter","quote":"I enter the dungeon now"}]]
**Engine lines to narrator:** 1. GOES — on into part 1 of level 1 of Glimmerdeep Grotto (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** "Noted," the steward said, and put nothing else to it. The hatchet went back to work, chip after chip, as Alaric crossed the trampled grass.

The cleft swallowed the daylight behind him in a dozen strides. The stream ran here through a channel cut smooth as a gutter, close along the right-hand wall, and his footsteps came back to him doubled off stone that was not entirely stone — face after face of the passage stood banded with crystal, dull at first, then catching what little light there was and returning it in small green-blue sparks. The air was colder than the morning above. The sweet apple smell was stronger now, and beneath it something else, faint and mineral, like a struck flint.

The passage opened, closed, opened again — a chain of grottos of different sizes, some barely wider than a doorway, one tall enough that the roof was a suggestion. Water sounds came and went with each one. His boots found a path of sorts, the ground swept by feet that had come this way before.

He was maybe fifty paces in, in the middle grotto where the walls leaned close, when the light of his passage reached something.

They hung on the far wall like a cluster of pale grapes, and they had stopped being still. Four of them, shell and leg, each the size of a grown man's two fists, and where the light touched them their carapaces blazed — glass-clear along the back, milky at the joints, the crystal of the wall and the crystal of the beetle hardly to be told apart until the legs moved. They came off the stone in a slow tumble, one, then the rest, drifting down to the grotto floor with the faint ringing tap of glass on rock, and turned to face him. Not hurrying. Not retreating either. The cluster hung together, all four abreast, the nearest an easy stone's throw off, and the stream murmured on behind them at his right hand where his back had found it.

One of them clicked its mouthparts — a small sound, like a fingernail on a window — and the others stilled to match it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.glimmerdeep_grotto","to":630}
**World events:** place+ loc.glimmerdeep_grotto.l1_s1 (interior, parent loc.glimmerdeep_grotto) · entity.updated {"id":"npc.wsteward","set":{"at":"loc.glimmerdeep_grotto"}} · moved → loc.glimmerdeep_grotto.l1_s1 · place.updated {"id":"loc.glimmerdeep_grotto.l1_s1","set":{"visited":{"turn":8,"minute":615}}} · time +15 (travel) · entity+ mon.glimmerdeep_grotto_c1_l1_e1_1 four fist-sized beetles with glass-clear glimmerde… · scene.entered {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","band":null} · entity+ mon.glimmerdeep_grotto_c1_l1_e1_2 four fist-sized beetles with glass-clear glimmerde… · scene.entered {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","band":null} · entity+ mon.glimmerdeep_grotto_c1_l1_e1_3 four fist-sized beetles with glass-clear glimmerde… · scene.entered {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","band":null} · entity+ mon.glimmerdeep_grotto_c1_l1_e1_4 four fist-sized beetles with glass-clear glimmerde… · scene.entered {"id":"mon.glimmerdeep_grotto_c1_l1_e1_4","band":null} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","set":{"habitat":"loc.glimmerdeep_grotto","life_stage":"adult"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","set":{"habitat":"loc.glimmerdeep_grotto","life_stage":"adult"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","set":{"habitat":"loc.glimmerdeep_grotto","life_stage":"adult"}} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_4","set":{"habitat":"loc.glimmerdeep_grotto","life_stage":"adult"}} · entity.updated {"id":"mo…
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto (Glimmerdeep Grotto < Caelreth) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d0 10:15 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_1]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_2]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_3]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_4]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I keep my back to the stream and cast my opening spell at the nearest glass beetle, aiming to break the cluster before it closes in.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Fight the glass beetle cluster

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.glimmerdeep_grotto_c1_l1_e1_1","quote":"cast my opening spell at the nearest glass beetle"}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left his staff as a thread of white light, and the grotto gave it back from every crystal face at once — a stutter of reflected flashes running ahead of it like spilled water finding its level. It struck the nearest beetle square on the shell. The sound was a bell crack, sharp and ringing, and the thing's carapace starred white around the impact, a web of fracture lines spreading from a dent deep enough to see. It rocked on its legs but held, glass dust glittering down from the wound.

Then the cluster broke.

The biggest of them — half again the size of the others, shell a deep milky green — covered the ground in two low surges, joints flaring where its glass legs bent. The rest came with it, all four abreast and then not, and they were on him before the light of his own spell had faded from the walls. Mandibles closed on his sleeve and the forearm beneath, a bite like pliers on bone, worrying once, twice. Another got his calf through the trouser leg. The big one hit him at the hip, its weight startling for something fist-sized, and bit through cloth into the meat. The smallest of the four fastened onto his boot toehold, worrying the leather.

The pain came in four separate places at once, hot, and the cold of the grotto bit into every one of the wounds. His back found the channel of the stream — water shocking through his boot sole where he'd braced it, the stone behind him slick.

The four beetles drew back a pace, mandibles working, glass dust and thread hanging from their mouthparts. The cracked one — his bolt's work, its shell webbed and dull now at the strike point — had dropped back a half-step from its fellows, legs finding the stone more slowly than before. It was not out of the fight. But it clicked, and the click had a different pitch than before.

They regrouped in a loose line at the reach of his staff.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t9","phase":"ACTIVE","round":2,"order":["mon.glimmerdeep_grotto_c1_l1_e1_3","mon.glimmerdeep_grotto_c1_l1_e1_1","mon.glimmerdeep_grotto_c1_l1_e1_2","mon.glimmerdeep_grotto_c1_l1_e1_4","pc"],"turn_… · resource.changed {"id":"pc","resource":"hp","value":44} · resource.changed {"id":"pc","resource":"mp","value":62}
**World events:** scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","level":"aware"} · scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","level":"aware"} · scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","level":"aware"} · scene.awareness {"id":"mon.glimmerdeep_grotto_c1_l1_e1_4","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":937,"repaired":false,"deltas":2,"rejected":0,"snaps":[{"seq":2,"type":"position","rule":"presence","why":"mon.glimmerdeep_grotto_c1_l1_e1 not here: a position …
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d0 10:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 44 xp 0 lvl 1; present ["four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_1]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_2]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_3]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_4]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via hud):** Arcane Bolt → Glass Beetle A · 10 MP
*HUD:* {"steps":[{"step":"select-target:mon.glimmerdeep_grotto_c1_l1_e1_1","ok":true},{"step":"select-skill:mage.arcane_bolt","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Finish off the cracked beetle A with Arcane Bolt

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The bolt struck the cracked one square in the star of fractures already spread across its shell, and the shell gave — a sound like a bell dropped on stone, ringing and then done. The beetle came apart at the joints, legs folding in on themselves, and settled to the floor in a bright spill of glass dust and shell shards that caught the light's last echo and threw it around the grotto a moment after the thing had stopped moving.

The others did not pause to mourn it.

The big green-shelled one — closest now, half again the size of its dead fellow — lunged first, mandibles opening on his thigh above the knee. The bite went through cloth and meat together, pliers on bone, and the wrench of it nearly took him off the wet stone. Then the second had his forearm again, the same arm as before, worrying the existing wound deeper. The smallest, the one that had been on his boot, found the soft back of his calf through the trouser leg where he'd braced in the stream channel — a shallow, vicious bite, water and cold and teeth all at once.

The pain stopped being four places and became the whole limb, the whole him. His breath came out ragged and white in the grotto air. The stream ran through his boot sole, shockingly cold, the only thing his body seemed to agree on.

The three drew back — the big one a half-pace, mandibles working, glass thread hanging from its mouthparts; the other two flanking it now in the gap their dead fellow had left. The grotto dripped. Somewhere deeper, water fell with a slow, patient regularity.

They hung at the reach of his staff, all three abreast, shell-light guttering along their backs where his spell's glow still lived in the walls.

It was his turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":17} · resource.changed {"id":"pc","resource":"mp","value":52} · entity.status {"id":"mon.glimmerdeep_grotto_c1_l1_e1_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t10","s":"mon.glimmerdeep_grotto_c1_l1_e1_1","p":"status","o":"dead","since":{"turn":10,"minute":630},"until":null,"visibility":"public","importance":0.9,"hard":t… · knowledge.gained {"who":"pc","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":630} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_2","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":630} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_3","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":630} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_4","about":"f.mon.glimmerdeep_grotto_c1_l1_e1_1.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":630} · REJECTED position:world_rule  · REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1604,"repaired":false,"deltas":1,"rejected":3}
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d0 10:30 → d0 10:30; gold 30 hp 44 xp 0 lvl 1 → gold 30 hp 17 xp 0 lvl 1; present ["four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_2]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_3]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_4]"]
**Player's next observation:** HP 17/80 after two rounds; three beetles left (B 38, C 43, D 24). Turn order puts all three before me each round, so staying risks death.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I break off and run back the way I came — down the passage toward the entrance and daylight, away from the stream channel.
*HUD:* {"steps":[{"step":"action:flee","ok":true}],"looks":null,"problem":null}
*intent:* Disengage at critical HP before the next round of bites

**Plan:** [[{"seq":1,"type":"flee","quote":"I break off and run back the way I came — down the passage toward the entrance and daylight, away from the stream channel."}]]
**Engine lines to narrator:** 

**Narrator:** He turned from the stream channel and ran.

The passage that had taken him a dozen easy strides coming in would not give it back. His boot slipped on the stream-wet stone at the first stride, and the wall of crystal blazed past — every face of it catching the grotto light and throwing it after him, so that he ran inside his own reflection. Behind him the clicking rose, all three at once, and then the sound of glass legs on rock, fast.

He had not made ten paces.

The big one took the back of his thigh at full surge, and this time the mandibles went deep. His leg folded. He went down on one hand on the stone, and the second reached his sword arm — the same forearm, worrying, wrenching — and the weight of the third climbed his shoulder blade from behind.

He rolled. It did no good. The thigh, the arm, the shoulder, the calf — the bites came in no order he could answer, cold water and hot pain both, and the last thing the grotto gave him was the light in the walls: small green-blue sparks, patient, everywhere, like a sky underwater.

Then nothing.

The passage held its quiet. The stream ran on through its channel, indifferent. Three beetles stood over him in the middle grotto — the big one still working at the thigh, the other two stilled now, mandibles clicking at slow, unhurried intervals — and the glow of his last spell guttered out of the walls one facet at a time, the way a fire settles.

Farther up the passage, past the spilled shards of the first beetle, the cleft mouth glimmered with morning daylight that no one was left to walk out into.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":0} · entity.status {"id":"pc","status":"dead"} · encounter.ended {"id":"enc.t9","summary":{"defeated":["mon.glimmerdeep_grotto_c1_l1_e1_1"],"escaped":[],"xp_awarded":0,"pc_dead":true,"pc_escaped":false}}
**World events:** fact.asserted {"fact":{"id":"f.pc.status.t11","s":"pc","p":"status","o":"dead","since":{"turn":11,"minute":630},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t9"}}} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_2","about":"f.pc.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":630} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_3","about":"f.pc.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":630} · knowledge.gained {"who":"mon.glimmerdeep_grotto_c1_l1_e1_4","about":"f.pc.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":630} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"arthropod","body_plan":"Arthropod / insectoid","level":4,"rank":"F","type":"normal","max_hp":38,"atk":13,"def":4,"mdef":1,"init":9,… · scene.position {"id":"mon.glimmerdeep_grotto_c1_l1_e1_2","band":"ENGAGED","cover":"none"} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","set":{"profile":{"model":"creature","anchor":"arthropod","body_plan":"Arthropod / insectoid","level":5,"rank":"F","type":"normal","max_hp":43,"atk":15,"def":4,"mdef":1,"init":10… · scene.position {"id":"mon.glimmerdeep_grotto_c1_l1_e1_3","band":"ENGAGED","cover":"none"} · entity.updated {"id":"mon.glimmerdeep_grotto_c1_l1_e1_4","set":{"profile":{"model":"creature","anchor":"arthropod","body_plan":"Arthropod / insectoid","level":1…
**Turn end:** {"at":"loc.glimmerdeep_grotto.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto) → loc.glimmerdeep_grotto.l1_s1 (part 1 of level 1 < Glimmerdeep Grotto); d0 10:30 → d0 10:30; gold 30 hp 17 xp 0 lvl 1 → gold 30 hp 0 xp 0 lvl 1; present ["four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_1 dead]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_2]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_3]","four fist-sized beetles with glass-clear*[mon.glimmerdeep_grotto_c1_l1_e1_4]"]
**Player's next observation:** —

