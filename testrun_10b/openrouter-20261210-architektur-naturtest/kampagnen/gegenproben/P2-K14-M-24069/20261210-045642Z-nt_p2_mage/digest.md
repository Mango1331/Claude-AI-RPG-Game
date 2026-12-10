# Digest 20261210-045642Z-nt_p2_mage (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Mage as my base class.
*intent:* Select the Mage class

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
**Player:** I pick Arcane Bolt and Arcane Ward as my two starter skills.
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
**Player's next observation:** Creation complete; starting on the roadside outside Glassmere with 50 gold.

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I walk into Glassmere and head to the Adventurers' Guild to register as a new adventurer.
*intent:* Enter town and register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head to the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Glassmere ran alongside the mere itself, and the morning wind off the water carried a smell of cold stone and cut glass. Carts loaded with slate crates rattled toward the gates ahead of him; through the open doorways of the first streets he passed, grinders' wheels whined against crystal, and the sound followed him like distant birdsong.

The Guild hall stood halfway up the hill, a squat stone building with the bronze emblem over its door — a sword and a staff crossed behind a round shield, gone green at the edges from weather. Inside it smelled of lamp oil, old paper and boot leather. A woman was arguing quietly with a clerk about a delivery that had arrived late; a man in a rusted mail shirt dozed in a corner chair with his boots crossed. Nobody looked at Alaric twice.

The desk clerk nearest the door, a thin man with ink-stained fingers and spectacles that pinched his nose, finished with a ledger and raised his eyes.

"Morning. Business?"

Alaric said he wanted to register.

"Ah. New blood." The clerk pulled a heavy register book toward him, then held up a finger. "Before anything: the fee's twenty gold. One time only, covers your plate and the lot. You keep the plate as long as you're a member — even if you quit, some keep theirs anyway. Sentiment, mostly."

He tapped the book. "You start at Novice, like everyone does. That's your standing with the Guild — what work you're allowed to take, that sort of thing. Separate thing entirely from how strong you actually are; there's a measuring stone for that, and the Guild reads what it says, but it grants nothing. Two different ladders."

He slid the book aside and folded his hands.

"So. Twenty gold and we begin. Want to go on?"

Behind the clerk, a big notice board stood against the wall, papered with fresh notices, the ink still dark on the day's postings.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.cull_the_fieldshade_wolves","title":"Cull the Fieldshade Wolves","kind":"guild_contract","client":"Shepards of the Fieldshade common pastures","giver":null,"rank":"Novice","level":4,"qtype":"standar… · quest.created {"quest":{"id":"quest.boars_in_the_cider_orchards","title":"Boars in the Cider Orchards","kind":"guild_contract","client":"Marrowline cidery, east orchards","giver":null,"rank":"Novice","level":5,"qtype":"standard","payo… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"Glassmere academy of magic","giver":null,"rank":"Novice","level":5,"qtype":"standard",… · quest.created {"quest":{"id":"quest.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge","title":"Cull one arthropod at the willow dam under the old towpath bridge","kind":"guild_contract","client":"Glassmere towpath war… · quest.created {"quest":{"id":"quest.a_brass_compass_at_the_herdsmans_stone","title":"A Brass Compass at the Herdsman's Stone","kind":"guild_contract","client":"Tally-keeper Olsa Brent, Guild hall","giver":null,"rank":"Novice","level":…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.umland.the_fieldshade_common_pastures_west_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_fieldshade_common_pastures_west_of_glassmere","set":{"populations":[{"anchor":"wolf","species":"fieldshade wolf","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_marrowline_cidery_orchards_east_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_marrowline_cidery_orchards_east_of_glassmere","set":{"populations":[{"anchor":"boar","species":"orchard boar","levels":[4,7]}]}} · place+ realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","set":{"populations":[{"anchor":"arthropod","species":"arthropod","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_herdsmans_stone (site, parent loc.glassmere.umland) · REJECTED fact:guild_canon  · REJECTED offer:guild_canon_price  · REJECTED answer:schema  · entity+ npc.clerk clerk · scene.entered {"id":"npc.clerk","band":null} · entity.updated {"id":"npc.clerk","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk.occupation.f17378ca.t3","s":"npc.clerk","p":"occupation","o":"desk clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · knowledg…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** Engine result looked garbled (takeover incomplete), but the narrator scene stands; registration not yet confirmed.

## Turn 4 (chat 7/8, reply: narrator)
**Player:** "Yes, here's twenty gold — let's register me."
*intent:* Pay the registration fee at the Guild desk

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"Yes, here's twenty gold — let's register me."}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"here's twenty gold"},"quote":"Yes, here's twenty gold — let's register me."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins rang on the counter, twenty of them, and the clerk counted them with a fingernail's flick before sweeping them into a drawer.

"Alaric. A-l-a-r-i-c," he wrote as he said it, then flipped to a fresh page and set down the date. "Hall of Glassmere. Now the stone, if you'd stand over here."

The measuring crystal sat in a wooden cradle on the counter's far end, a lump of cloudy rock the size of a fist. The clerk had Alaric lay his palm flat against it. At first nothing happened — then a slow glow stirred deep in the cloudy stone, red as banked embers, and settled.

"F," the clerk said, not unkindly, and pencilled a letter beside his name. "That's your strength's own measure — every registered member gets read. Don't take it for a judgement; half the hall started there. It climbs with work, and it's got nothing to do with what the Guild lets you do. Two ladders, like I said."

He reached under the counter and brought up a plate of dark steel, palm-sized, and set it on a small brass stamping block. The Guild's emblem — sword, staff, shield — came down with a thump of the press, then the notching wheel bit once at the rim. He turned it over and inked the back: the name, Glassmere, a registry number, and slid it across the counter.

"Your plate. Don't lose it; a replacement costs another fee, and it's how any branch in the world knows who you are. Novice standing as of now." He closed the register and jerked his chin at the big board against the wall. "Five notices up today. Come back tomorrow, there'll be five fresh ones. Anything on there is yours to take at your own rank and below — you read it, and if you want it, tell me and I'll make it yours at the desk. A contract's only real once it's taken properly."

He was already reaching for the next ledger.

The board waited ten paces away, papered dark and dark again with ink.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Yes, here's twenty gold — let's register me.\"\"","who":["pc"],"about":["npc.clerk"],"witnesses":["pc"],"seen":["pc… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3125,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I step over to the notice board and read all five notices.
*intent:* Read the guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I step over to the notice board and read all five notices."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Fieldshade Wolves** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported mi…

**Narrator:** The paper of the notices was still stiff from the press, and the clerk's ink smell clung to them. Five notices, all Novice work, and he read each through twice.

Two were culls. One sent its takers west to the Fieldshade common pastures, where the shepherds were paying a good purse for four fieldshade wolves — and noted, in the dry way of such notices, that the wolves reported there ranged up to level seven, larger numbers than Alaric had yet to his name. The other, from the Marrowline cidery in the east orchards, offered even more for two orchard boars, with the same caution in the fine print.

The third pointed north: a morning's walk to Glimmerdeep Grotto, where the academy of magic let registered adventurers clear the first level of its crystal caverns for a modest fifty gold — the deep galleries stayed the academy's own.

The fourth was smaller and close at hand. The towpath wardens wanted a single arthropod killed at the willow dam under the old towpath bridge, the kind of vermin that grew troublesome if left. Thirty gold.

The last asked for no killing at all. One of the Guild's own tally-keepers, an Olsa Brent, had left her brass range compass on a boundary stone called the Herdsman's Stone while surveying the west verge; rain and dark had sent her home without it. Forty-five gold for whoever walked out there and brought it back to this hall.

Behind him the clerk's pen scratched on through someone else's ledger. The dozing man in the rusted mail had not moved. Outside, the grindstone wheels went on singing.

The notices hung where they hung, his to consider.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike","kind":… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_the_fieldshade_wolves","quest.boars_in_the_cider_orchards","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_arthropod_at_the_willow_dam_under_the_…
**World events:** place.updated {"id":"loc.glassmere.umland.the_fieldshade_common_pastures_west_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Fieldshade Wolves","turn":5,"minute":555}… · place.updated {"id":"loc.glassmere.umland.the_marrowline_cidery_orchards_east_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars in the Cider Orchards","turn":5,"minute":555… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, Level 1","turn":5,"minute":555}} · place.updated {"id":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one arthropod at the willow dam under the old towpath br… · place.updated {"id":"loc.glassmere.umland.the_herdsmans_stone","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Brass Compass at the Herdsman's Stone","turn":5,"minute":555}} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I step over to the notice board and read all five notices.\"","who":["pc"],"about":["npc.clerk"],"witnesses":["pc"],… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I tell the clerk I'll take the brass compass contract at the Herdsman's Stone, and ask him to make it mine at the desk.
*intent:* Accept the level-1 retrieval contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.a_brass_compass_at_the_herdsmans_stone","quote":"I'll take the brass compass contract at the Herdsman's Stone, and ask him to make it mine at the desk."}]]
**Engine lines to narrator:** 1. ACCEPTS — "A Brass Compass at the Herdsman's Stone" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Olsa Brent's brass range compass is recovered from the Herdsman's Stone and returned to the Guild hall.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER brass range compass (search: the Herdsman's Stone); REACH the Herdsman's Stone). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (45 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk set down his pen. "The compass. Sensible first pick, that — no tusks on it." He pulled the ledger back around, found the day's page, and ruled a line with the air of a man doing everything exactly once. "A Brass Compass at the Herdsman's Stone, taken by Alaric, ninth hour. There."

He pulled a slip of paper from a drawer — stiff cream stock, the Guild's emblem embossed at the corner — and ran it through a small brass press at the counter's end. When it came out, the seal at the bottom had darkened to a fresh black, and fine lettering stood up on the face: the compass to be recovered from the Herdsman's Stone out on the west verge, and brought back to this hall. Forty-five gold on completion, the line said, payable only here.

"Slip's active as of now. Keep it dry and don't lose it — it's the proof, and the compass comes back with you to this counter, not to Olsa's door or anyone else's. She left it yesterday, rain caught her out on the verge, and by all accounts she's salted about it." He handed it over. "West road, then out past the mere where the boundary stones run. The Herdsman's Stone's an old lump, carved like a shepherd, hard to miss once you're on it. Two, three hours' walk if the verges aren't mucked up from last night's rain."

He was already turning the ledger toward the next customer.

Outside, the morning had warmed a little. The west road gate stood open, and the wet cobbles beyond it steamed faintly where the sun caught them, with the flat shine of the mere stretching off to the left and the low green of the verges running out to the right.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.a_brass_compass_at_the_herdsmans_stone","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.a_brass_compass_at_the_herdsmans_stone","name":"Guild contract slip: A Brass Compass at the Herdsman's Stone","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.a_brass_compass_at_the_herdsmans_stone","s":"pc","p":"accepted_contract","o":"A Brass Compass at the Herdsman's Stone","since":{"turn":6,"minute":555},"until":null,"visibility":"public"… · knowledge.gained {"who":"npc.clerk","about":"f.pc.accepted.quest.a_brass_compass_at_the_herdsmans_stone","stance":"knows","source":"witnessed","turn":6,"minute":555} · entity+ npc.olsa_brent Olsa Brent · fact.asserted {"fact":{"id":"f.npc_olsa_brent.occupation.9cc6f548.t6","s":"npc.olsa_brent","p":"occupation","o":"petitioner","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · scene.awareness {"id":"npc.clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I tell the clerk I'll take the brass compass contract at the Herdsman's Stone, and ask him to make it mine at the de… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8818,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I take the slip and head out the west road gate, walking toward the Herdsman's Stone past the mere.
*intent:* Travel to the Herdsman's Stone for the compass contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_herdsmans_stone","quote":"head out the west road gate, walking toward the Herdsman's Stone past the mere"}]]
**Engine lines to narrator:** 1. GOES — to the Herdsman's Stone: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west road ran out of Glassmere between whitewashed houses that thinned to barns and sheep fences, and the cobbles gave way to packed mud still dark from last night's rain. The mere lay on his left, flat and bright, with thin mist lifting off it in rags; ducks argued somewhere out in the reeds. A carter overtook him at a walking pace, wheels squealing, and touched his cap without slowing.

Past the mere the road bent north-west along a line of low boundary stones, each one knee-high and crusted with pale lichen, spaced out across the wet green of the verge like a stray herd. There were herds, actually — a few woolly backs scattered far off to the right, and a shepherd's hut with smoke standing straight up from its chimney in the still air.

He found the Herdsman's Stone without any trouble at all. It was taller than the rest, shoulder-high, hunched, and old beyond guessing: the carving had worn down to suggestion, but the crook over one shoulder and the fold of a cloak still read plain, and someone recent had cut initials low on the base, shallow and already softening.

The verge around it was fine grass, tussocky near the ditch, with a trodden patch at the stone's foot where surveyors plainly had stood — boot prints half-blurred by the rain, a trampled stem or two, and a smudge in the mud where something square-ish had rested a while.

Nobody was in sight in any direction but the far shepherd and his sheep. Wind combed the grass and moved on. The stone stood there, and the wet verge around it, and whatever the rain had left or washed away waited in it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_herdsmans_stone · place.updated {"id":"loc.glassmere.umland.the_herdsmans_stone","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":615,"text":"the Herdsman's Stone: {pc}: \"I take the slip and head out the west road gate, walking toward the Herdsman's Stone past the mere.\"","who":["pc"],"about":[],"wi… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2193,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_herdsmans_stone","atName":"the Herdsman's Stone","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_herdsmans_stone (the Herdsman's Stone < Glassmere countryside); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I search around the base of the Herdsman's Stone for the compass, checking the trampled patch and the tussocks near the ditch.
*intent:* Find the brass compass at the stone

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the compass around the base of the Herdsman's Stone, the trampled patch and the tussocks near the ditch","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"I search around the base of the Herdsman's Stone for the compass, checking the trampled patch and the tussocks near the ditch."}]]
**Engine lines to narrator:** 1. SEARCHES the compass around the base of the Herdsman's Stone, the trampled patch and the tussocks near the ditch for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 50) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He went at it methodically, working the trampled patch first, then the ring of grass around the stone, hands and eyes both.

The smudge in the mud turned out to be exactly that — a shallow print the shape of something resting on it, softened at the edges, no more. He knelt in the wet and pressed fingers over the boot marks: rain had filled them and the sun had begun to crust the rims, and nothing in them pointed anywhere. Along the ditch the tussocks were tall and dense, and he worked down its length a stone's throw each way, parting the clumps with the staff end, cold water soaking through at his knees each time he leaned past the lip. A moorhen burst from one clump and set him back on his heels; under it there was nothing but mud and an old sheep's jawbone gone chalky.

He checked where the stone's base met the ground on all four sides, feeling along the underside of the carved cloak's fold, and came away with lichen under his nails. The initials on the base said J.V. or I.V., cut shallow, nothing more.

Grass seeds clung to his wet sleeves. The verge stood quiet, the wind on his neck, the shepherd far off with his crook planted and his flock spread along the rise. The rain and the night had had their chance with the place, and the grass gave him nothing for his trouble.

The compass might still be here — or be gone off toward someone's pocket, or lying deeper out in the verge or the reed margin. But it was not at the stone's base, and no method of his looking had turned it up so far.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the compass around the base of the Herdsman's Stone, the trampled patch and the ","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":50,"success":false,"claimed":false,"by":"engine","seq":1,"search":tru…
**World events:** fact.asserted {"fact":{"id":"f.t8.m16.d2.1","s":"loc.glassmere.umland.the_herdsmans_stone","p":"initials","o":"shallow initials J.V. or I.V. cut into the stone's base","since":{"turn":8,"minute":615},"until":null,"visibility":"public"… · time +35 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":650,"text":"the Herdsman's Stone: {pc}: \"I search around the base of the Herdsman's Stone for the compass, checking the trampled patch and the tussocks near the ditch.\"",… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1668,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_herdsmans_stone","atName":"the Herdsman's Stone","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_herdsmans_stone (the Herdsman's Stone < Glassmere countryside) → loc.glassmere.umland.the_herdsmans_stone (the Herdsman's Stone < Glassmere countryside); d0 10:15 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** First search failed (PER check); compass not at the stone's base, may be further out or taken.

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I widen the search, working out from the stone across the verge toward the reed margin of the mere, checking the taller grass and the ditch line.
*intent:* Retry search with wider area

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the brass compass, widening the search from the stone across the verge toward the reed margin","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I widen the search, working out from the stone across the verge toward the reed margin of the mere, checking the taller grass and the ditch line."}]]
**Engine lines to narrator:** 1. SEARCHES the brass compass, widening the search from the stone across the verge toward the reed margin for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 20) → SUCCESS — he finds brass range compass (obj.q.a_brass_compass_at_the_herdsmans_stone.a2), the thing of the contract "A Brass Compass at the Herdsman's Stone": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).

**Narrator:** The taller grass gave it up. He worked outward in a fan, quartering the tussocks by reaching in with the staff and listening for the scrape, and a dozen paces out from the stone, on the falling ground toward the reed margin, something caught the light low between the stems.

The brass range compass lay face-down in the wet grass, half sunk into the churned edge of the verge where the rain had run. Brass, old and polished dull in patches, with a folding sight-vane and an engraved arc of degrees along the rim; the glass had a crack across one corner but the needle still swung free inside, settling toward the mere and trembling there in the wind. The hinge at the back was stiff with damp but whole. It was a surveyor's tool, a good one, the kind of thing that would cost someone a working season — and exactly where a slip from a muddy pocket would go, sliding loose as whoever dropped it moved off downhill and never noticed.

He turned it over in his hand. The case underneath was scratched in a scatter of old lines, none of them initials, nothing recent cut anywhere. Wet grass seeds stuck to the glass. Out past the reeds the mere lay flat and bright, and the shepherd still stood his rise with his crook planted, too far to have seen anything of it.

The needle swung and steadied, swung and steadied. The compass was his in the hand now; what to do with it — pocket it and walk it back to the Guild counter, or anything else — was his to decide.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.a_brass_compass_at_the_herdsmans_stone.a2","name":"brass range compass","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"a hand-span brass compass with a fluted bearing ring and the ta… · check.recorded {"what":"the brass compass, widening the search from the stone across the verge toward th","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":20,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,… · quest.progressed {"id":"quest.a_brass_compass_at_the_herdsmans_stone","objective":"RECOVER brass range compass (search: the Herdsman's Stone)","status":"done"}
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d2.1","s":"obj.q.a_brass_compass_at_the_herdsmans_stone.a2","p":"found","o":"brass range compass lying face-down in wet grass a dozen paces from the Herdsman's Stone, toward the reed margin","sinc… · overreach.noted {"kind":"take","what":"the brass range compass — the reply has Alaric turn it over in his hand, though only the search was booked"} · time +15 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":665,"text":"the Herdsman's Stone: {pc}: \"I widen the search, working out from the stone across the verge toward the reed margin of the mere, checking the taller grass and … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5781,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the brass range compass — the reply has Alaric turn it over in his hand, though only the search was booked); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.umland.the_herdsmans_stone","atName":"the Herdsman's Stone","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_herdsmans_stone (the Herdsman's Stone < Glassmere countryside) → loc.glassmere.umland.the_herdsmans_stone (the Herdsman's Stone < Glassmere countryside); d0 10:50 → d0 11:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I pick up the brass range compass and pocket it, then walk back along the west road to the Adventurers' Guild to turn the contract in.
*intent:* Take compass and return to the Guild to complete the contract

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.a_brass_compass_at_the_herdsmans_stone.a2","qty":1,"quote":"I pick up the brass range compass and pocket it"},{"seq":2,"type":"go","to":"loc.glassmere.guild_hall","quote":"then walk back along the west road to the Adventurers' Guild"},{"seq":3,"type":"quest.turn_in","quest":"quest.a_brass_compass_at_the_herdsmans_stone","partial":null,"needs":2,"quote":"to turn the contract in"}]]
**Engine lines to narrator:** 1. TAKES — brass range compass along. / 2. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 3. TURNS IN — "A Brass Compass at the Herdsman's Stone": the world has established the contract outcome; the Guild accepts the turn-in and pays 45 gold. Wallet 75 gold. He hands over brass range compass; the Guild takes it for its client.

**Narrator:** The brass was cold and heavier than it looked, and it rode in his pouch without weight worth noticing as he set off back along the west road.

The mist had burned off the mere by the time he passed it, the water flat and glassy in the midday light, and the walk back went easy on legs that remembered the morning. A boy drove geese off the verge and gave him a long look; the city gate took his breath for a moment in the shade of the arch; then the streets took over with their midday noise — carts, a hammer somewhere, the smell of bread from a doorway — and the Guild hall stood open ahead with the contract board out front and the smell of ink and wood polish inside.

The thin clerk with the ink-stained fingers and pinching spectacles looked up from his ledger as Alaric came to the counter. The compass came out of the pouch and onto the wood with a small brass click, and the clerk took it up, turned it over, thumbed the stiff sight-vane open and shut, and squinted at the cracked glass.

"Herdsman's Stone, then." He set it down, made a note in the ledger in a neat clerk's hand, then counted coins across the counter. "Forty-five gold. Client wanted the thing back, not the finding of it — the finding's your credit. It goes to them through the Guild." He slid the coins over, stamped a line through the contract entry, and pushed a chit of paper toward Alaric without looking up. "Sign there. And that's the whole of it."

The compass was already gone into a padded drawer behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.a_brass_compass_at_the_herdsmans_stone.a2","to":{"entity":"pc"}} · object.consumed {"id":"obj.q.a_brass_compass_at_the_herdsmans_stone.a2","by":"guild","qty":1} · coin pc 45 · transaction.completed {"to":"pc","from":"guild","gold":45,"for":"A Brass Compass at the Herdsman's Stone","quest":"quest.a_brass_compass_at_the_herdsmans_stone","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":115,"amount":115,"reason":"Quest XP: A Brass Compass at the Herdsman's Stone","quest":"quest.a_brass_compass_at_the_herdsmans_stone"} · level.up {"id":"pc","level":2,"xp_after":15,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.a_brass_compass_at_the_herdsmans_stone","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":3,"result":"full","tier":"full","perf":["recover:obj.q.a_brass_compass_at_the_herdsmans_stone.a…
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.a_brass_compass_at_the_herdsmans_stone","s":"pc","p":"completed_contract","o":"A Brass Compass at the Herdsman's Stone","since":{"turn":10,"minute":725},"until":null,"visibility":"publ… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":725,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pick up the brass range compass and pocket it, then walk back along the west road to the Adventurers' Guild to t… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1097,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_herdsmans_stone (the Herdsman's Stone < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:05 → d0 12:05; gold 30 hp 80 xp 0 lvl 1 → gold 75 hp 80 xp 15 lvl 2; present []
**Player's next observation:** Payout confirmed: +45 gold, 75 total. Clerk completed the turn-in despite "Present: nobody" oddity.

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I sign the chit, then go over to the contract board to see what level-1 contracts are open.
*intent:* Complete payout and pick a new novice contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"go over to the contract board to see what level-1 contracts are open"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Fieldshade Wolves** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum exceeds your level 2 — client: Shepards of the Fieldshade common pastures · reward: 130 gold …

**Narrator:** The clerk took the chit back, checked the flourish against nothing in particular, and went back to his ledger. The hall had thinned with the midday hour — one veteran eating an apple on the bench by the door, boots muddy to the knee, and the board itself standing in the light from the front window with the paper notices fluttering in the draft from the opening door.

Alaric read it through. The same five notices hung there that had hung that morning, minus the compass slip he had himself taken, which left its stub with a Guild stamp on it. Four papers remained: a cull of fieldshade wolves out on the western common pastures, four kills wanted at a hundred thirty gold; boars troubling the Marrowline cidery's east orchards, two kills at a hundred forty; a clearance of the first level of Glimmerdeep Grotto for the academy of magic at fifty; and a small one, thirty gold, from the towpath wardens — a single arthropod at the willow dam under the old towpath bridge.

The wolf and boar notices carried the same warning inked along their bottoms, that the reported beasts ran larger than a new adventurer cared to meet and that the count was a total, not a promise of how many came at once. The grotto notice named its risk plainly too. The willow dam paper was the plainest of the lot — one creature, level one, a dam within an hour's walk of the gate.

The apple-eating veteran turned a page of his broadsheet. The clerk scratched on. The board creaked in its frame, holding its four papers, and the choice of which to take was nothing the board or anyone in the hall would make for him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_the_fieldshade_wolves","quest.boars_in_the_cider_orchards","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_arthropod_at_the_willow_dam_under_the_…
**World events:** scene.entered {"id":"npc.clerk","band":null} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":725,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I sign the chit, then go over to the contract board to see what level-1 contracts are open.\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2021,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 12:05 → d0 12:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I take the willow dam notice to the clerk and ask him to mark the arthropod cull as mine.
*intent:* Accept the level-1 arthropod contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge","quote":"I take the willow dam notice to the clerk and ask him to mark the arthropod cull as mine."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one arthropod at the willow dam under the old towpath bridge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 arthropod killed at the willow dam under the old towpath bridge.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The willow dam notice went flat on the counter under the clerk's palm before Alaric had finished saying it, and the man was already reaching for the blotter.

"Arthropod under the bridge. Towpath wardens' paper." He dipped his pen, made the entry, and drew the Guild seal across it in one motion, the wax stamp coming down with a thump that traveled through the counter wood. "It's yours. Only you now, until it's closed or the paper's wasted." He held out the contract slip — small, stiff, lightly enchanted the way Guild papers were, faintly warm to the touch where the seal had set. "Thirty gold at any front desk when it's done. The seal will show it when it is. Don't lose the slip; without it you're just a man with a story."

He pushed the spectacles up his nose and looked at Alaric properly for the first time.

"One thing. 'Arthropod' is the Guild's word for 'we don't know what kind.' Could be a spider the size of a dog, could be something that swims. It picked the willow dam for a reason — there'll be shade and water and probably a hole in the bank. Under the bridge itself is where the wardens saw it." He scratched at his jaw with the pen. "Go in the daylight, if you've any sense. They hunt in the dark, that kind."

The veteran with the apple snorted softly from his bench without lowering the broadsheet.

The slip went into the pouch with the Guild plate, and the hall door stood open behind him with the midday streets beyond it — the willow dam an hour's walk out by the towpath, or the board's other three papers still hanging where they hung, or whatever else the afternoon held. Nothing in the hall pressed him toward any of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge","name":"Guild contract slip: Cull one arthropod at the willow dam under the old towpath bridge","kind":"document","stack":false…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge","s":"pc","p":"accepted_contract","o":"Cull one arthropod at the willow dam under the old towpath bridge","since":{"tur… · knowledge.gained {"who":"npc.clerk","about":"f.pc.accepted.quest.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge","stance":"knows","source":"witnessed","turn":12,"minute":725} · scene.awareness {"id":"npc.clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":725,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the willow dam notice to the clerk and ask him to mark the arthropod cull as mine.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1776,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 12:05 → d0 12:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: system)
**Player:** I set out along the towpath toward the old bridge over the willow dam, keeping to daylight, and approach quietly to look for the arthropod once there.
*intent:* Travel to the willow dam and scout for the level-1 arthropod

**Plan FAILED (repaired):** [[{"seq":1,"type":"go","to":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","quote":"I set out along the towpath toward the old bridge over the willow dam, keeping to daylight"},{"seq":2,"type":"go","to":{"scene":"the arthropod"},"manner":{"kind":"stealth","scope":"action"},"quote":"approach quietly to look for the arthropod once there"},{"seq":3,"type":"activity","kind":"search","what":"the arthropod","minutes":null,"until":null,"quote":"to look for the arthropod"}],[{"seq":1,"type":"go","to":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","quote":"I set out along the towpath toward the old bridge over the willow dam, keeping to daylight"},{"seq":2,"type":"go","to":{"scene":"the arthropod"},"manner":{"kind":"stealth","scope":"action"},"needs":1,"quote":"approach quietly to look for the arthropod once there"}]]
**Engine lines to narrator:** 

**System reply:** ```
NOT EXECUTED — planner failed: the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 12:05 → d0 12:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["clerk[npc.clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I walk out along the towpath toward the old bridge at the willow dam.
*intent:* Travel to the willow dam for the arthropod cull

**Plan:** [[{"seq":1,"type":"go","to":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","quote":"I walk out along the towpath toward the old bridge at the willow dam."}]]
**Engine lines to narrator:** 1. GOES — to the willow dam under the old towpath bridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The towpath ran out of the city by the water gate, a rutted lane of packed earth between the canal and the back gardens of the tanners' row, and the smell of the tanyards followed him for the first quarter mile before the wind took it out over the water instead. A barge slid past him, poled by a man who nodded without stopping, and after that it was willows and kingfishers and the soft suck of mud at the bank.

The dam announced itself before the bridge did: a wet green smell, and the sound of water changing — the flat canal noise giving way to a busier gurgle where the current squeezed through the old timbers. The bridge itself was stone, low-arched, older than anything else in sight, its parapet furred with moss on the shady side. Upstream of it the willows grew thick right down to the waterline, and the dam ran beneath them, a lean of packed earth and cut timber across the channel that backed the water up into a wide, slow pool.

Something had been working at it. The near end of the dam sagged where it met the bank, a raw wound in the willow roots, mud freshly smeared and a pale ball of cut reeds floating loose in the pool below. The hole the clerk had promised was right there too, when Alaric looked for it — a dark opening under the near bank, half its mouth underwater, the earth around it smoothed and packed by passage, as if something came and went.

Under the bridge the light pooled in a stripe across the water, and the arch's shadow held the cool of the night in it. The towpath ran straight through that shadow and out the other side. On the downstream face of the parapet, at about knee height, something had left a smear of grey webbing across the stone, ragged and dried, and gone.

The pool lay still except for the dam's gurgle. Nothing moved in the willows. Whatever had built all this was his to find or wait for, out of the shadow under the bridge or in it, and the choice of how was nothing the water would tell him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge · place.updated {"id":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","set":{"known":"visited","visited":{"turn":13,"minute":725}}} · time +60 (travel) · thread.set {"thread":{"id":"thread.t13.1","text":"Something has been burrowing into the willow dam and left dried grey webbing under the bridge — its maker unseen and nearby","kind":"sign","status":"open","since":{"turn":13,"minute… · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":785,"text":"the willow dam under the old towpath bridge: {pc}: \"I walk out along the towpath toward the old bridge at the willow dam.\"","who":["pc"],"about":[],"witness… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4110,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 12:05 → d0 13:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** Keeping to the sunlit side of the towpath, I examine the dried grey webbing on the downstream parapet and study the burrow entrance from a distance before approaching.
*intent:* Scout the arthropod's sign and burrow without entering the bridge shadow

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the dried grey webbing on the downstream parapet and the burrow entrance under the near bank"},"relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"Keeping to the sunlit side of the towpath, I examine the dried grey webbing on the downstream parapet and study the burrow entrance from a distance before approaching."}]]
**Engine lines to narrator:** 1. MOVES — to the dried grey webbing on the downstream parapet and the burrow entrance under the near bank, within the willow dam under the old towpath bridge: he stays at the willow dam under the old towpath bridge; no other place is reached by this step.

**Narrator:** The webbing came away under his eyes without crumbling — old thread laid thick over the stone, grey and waterproof, stiffened with something that had dried like glue. It had been built, not happened: strands pulled in a deliberate fan across the parapet's face, anchored at three points, the center torn open toward the water as if something large had pushed through it in a hurry. Below the tear the threads caught the light with a dull sheen, and there was silk on the waterline too, caught on the algae a hand's breadth under the surface, trailing downstream. Whatever spun it was used to wet edges.

From the far side of the towpath, a dozen paces off, he studied the burrow. The mouth was wider than it had looked from the bridge — a shovel-width across, maybe two — and the excavated earth lay thrown in a low skirt behind it, already washed smooth by rain. The water that entered the mouth did not ripple outward past it. It drew in. A slow, steady pull toward the hole, the current of the pool's edge being fed somewhere below, and where it went under the water darkened from brown to black within a body-length of the entrance.

There were tracks in the fresh mud beside it, and here the daylight was enough to read them: no paws, no cloven anything, but a paired set of hard points, two forward and two back at each register, pressed deep — the deep print of weight carried on legs that were not legs in any way a wolf or a boar had them. The stride ran about as long as a man's boot. It came down to drink or work at the dam's near end, and it went back into the hole, and the last of the prints had dried at their edges, which put the visit at morning or before.

The pool stayed still. The gurgle of the dam filled the quiet, and under the bridge the stripe of sun crossed the towpath between the shadow and him. The burrow waited with its pulled-in water, and the willows held their leaves, and nothing in the heat of the midday had yet come up or out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":785,"text":"the willow dam under the old towpath bridge: {pc}: \"Keeping to the sunlit side of the towpath, I examine the dried grey webbing on the downstream parapet and… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2285,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 13:05 → d0 13:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I take up a position on the sunlit bank beside the dam's near end, well clear of the burrow mouth, and wait with Flame Lance ready for the arthropod to come out.
*intent:* Ambush the arthropod from the sunlit bank

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"in ambush on the sunlit bank beside the dam's near end, well clear of the burrow mouth, for the arthropod to come out","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":true,"shelter":null,"quote":"I take up a position on the sunlit bank beside the dam's near end, well clear of the burrow mouth, and wait with Flame Lance ready for the arthropod to come out."}]]
**Engine lines to narrator:** 1. WAITS in ambush on the sunlit bank beside the dam's near end, well clear of the burrow mouth, for the arthropod to come out for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The sun climbed and the bank baked. He found a hummock of dry grass above the dam's near end where the willow shade didn't reach, set himself behind it with a clear line to the burrow mouth, and staff across his knees, and the first hour gave him kingfishers, a moorhen, and the flies.

The pool taught him its own sounds. The dam's gurgle had a rhythm to it, and twice the rhythm broke — a pause, a hiccup in the outflow — and each time he looked at the burrow mouth and each time the water there pulled in as before, black and steady, nothing showing.

The third hour was when it came.

Not from the burrow. The water offshore of the dam's near end dimpled first, then bulged, and the thing rose out of the middle of the pool like something surfacing through oil: grey-green shell where a hide would be, broadly flat, a body long as a big dog and lower to the ground than one, riding half its width under the waterline. Legs came with it — six of them, jointed backwards, each ending in the hard two-pointed hook that had made the tracks in the mud. It waded the last few feet up onto the fresh wound in the dam and set to work as if no one were watching, hooking strips of cut reed and mud up onto the sag, packing them down with its weight, mending what it had spent the morning breaking.

Its eyes were the worst part: two of them, seated on stalks at the front of the shell, black and wet and swiveling independently, one on its work and one that roved — across the water, along the parapet, up the towpath, over the hummocks of grass on the sunlit bank without stopping on any of them.

The gurgle of the dam was loud in his ears. The staff lay cool under his hand. Fifteen paces of open water and air sat between the two of them, and the thing packed its mud, and neither of them had yet broken that.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.credam_mender six-legged grey-green shellback, big-dog cre.dam_m… · scene.entered {"id":"mon.credam_mender","band":null} · entity.updated {"id":"mon.credam_mender","set":{"habitat":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","life_stage":"adult"}} · entity.updated {"id":"mon.credam_mender","set":{"threat":false}} · entity.updated {"id":"mon.credam_mender","set":{"profile":{"model":"creature","anchor":"arthropod","body_plan":"Arthropod / insectoid","level":2,"rank":"F","type":"normal","max_hp":29,"atk":10,"def":3,"mdef":0,"init":8,"attack":{"name"… · scene.position {"id":"mon.credam_mender","band":"SHORT","cover":"none"} · time +120 (activity) · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":905,"text":"the willow dam under the old towpath bridge: {pc}: \"I take up a position on the sunlit bank beside the dam's near end, well clear of the burrow mouth, and wa… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3417,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 13:05 → d0 15:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I cast Flame Lance at the arthropod on the dam.
*intent:* Attack the surfaced arthropod from ambush

**Plan:** [[{"seq":1,"type":"use_skill","skill":{"new":"Flame Lance"},"target":"mon.credam_mender","quote":"I cast Flame Lance at the arthropod on the dam."}]]
**Engine lines to narrator:** 

**Narrator:** The will shaped itself easily — a lance of flame, a spear of fire, his intent reaching down the staff toward the thing on the dam — and nothing answered it. No heat gathered in his palms, no word came that wanted saying. The mana sat in him like water behind a closed gate; whatever the shape of what he reached for, he had never been given the key. The staff was only wood under his hand, and the air over the pool stayed cool.

On the dam, the arthropod went on packing mud.

One of the stalked eyes quit its roving and settled on him. It held there — a black wet bead the size of a plum, fixed on the hummock where he crouched — while the other eye kept working, hooking reed onto the sag, tamping it flat. The legs stilled, all six, planted in the raw wound in the dam. The gurgle of the outflow filled the quiet the way it had filled it all afternoon.

Then the shell shifted its weight, subtly, hindquarters dropping, the hooked feet finding purchase in the fresh mud. Not running. Settling. Like a thing that had seen a hunter before, and knew the difference between a man who moved and a man who was about to.

Fifteen paces of open water and air still lay between them. The fire he did not have wanted a shape it hadn't been taught, and whatever he did next was his to decide with what he actually carried — the staff's own small magic among it — while the thing on the dam watched him with one eye and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.credam_mender","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.credam_mender","level":"aware"} · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":905,"text":"the willow dam under the old towpath bridge: {pc}: \"I cast Flame Lance at the arthropod on the dam.\"","who":["pc"],"about":["mon.credam_mender"],"witnesses"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1429,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 15:05 → d0 15:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender]"]
**Player's next observation:** Flame Lance failed: never learned it. Creature is aware and settling; need a real known ability.

## Turn 18 (chat 35/36, reply: system)
**Player:** #skills
*intent:* Check what magic I actually carry before engaging

**System panels:** [SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane | Cost 0 MP
Arcane Bolt | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane | Cost 10 MP
Arcane Ward | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane, Defense | Cost 10 MP
Use #skill <Skill Name> for full details.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane | Cost 0 MP
Arcane Bolt | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane | Cost 10 MP
Arcane Ward | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Arcane, Defense | Cost 10 MP
Use #skill <Skill Name> for full details.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 15:05 → d0 15:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 80 xp 15 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I cast Arcane Bolt at the arthropod on the dam.
*intent:* Attack the arthropod with a known skill

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.credam_mender","quote":"I cast Arcane Bolt at the arthropod on the dam."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt was already forming when the pool broke.

The arthropod came off the dam in a rush — no wading this time, but a surging scramble through the shallows, hooked feet tearing the water white, six legs carrying its low shell faster than anything that shape had any right to move. It came up the bank in three lunges and the stalked eyes were on him and the mandibles beneath them were open, and then the strike took him across the shin.

Hard plates clicked shut on the meat of his leg, a crunch of pressure and a grinding rake downward, and pain lit up from ankle to knee — a raking, crushing bite, cloth and skin together, hot and immediate. Then the weight was pulling away again, mandibles releasing, the shell coiling to lunge a second time —

and his bolt was already out.

The arc of light crossed the fifteen paces in the space of a blink and struck the joint where shell met shell at the base of a hind leg. It went in. The crack of it was like green wood splitting, and the arthropod heaved sideways, legs scrabbling, the stalked eyes swinging wildly — and then the light was chewing through the shell over its back, and the roving stopped, and all six legs straightened at once like a thing ironed flat.

It settled into the mud of the bank with a long sigh of escaping air under the shell, and did not move again. The mandibles hung open around a smear of his blood. The gurgle of the dam went on, unwitnessed, unchanged.

The staff's warmth faded from his hands. His shin bled freely through the torn cloth — not deep, but deep enough to need binding, and to remember. Where the shell had cracked apart, three pale curved plates of chitin the size of dinner platters stood out against the grey-green hide, loosened and clean: his for the taking, and already settling in his pouch the way such things did, weightless and strange.

Downstream, the water still drew in at the burrow mouth, patient and black.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t17","phase":"ACTIVE","round":2,"order":["mon.credam_mender","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2,"r… · resource.changed {"id":"pc","resource":"hp","value":74} · resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.credam_mender","status":"dead"} · xp.changed {"id":"pc","xp":135,"amount":120,"reason":"Combat XP (Grey-Green Shell Dam Arthropod A 120)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t17","key":"fight:enc.t17:mage.arcane_bolt"} · encounter.ended {"id":"enc.t17","summary":{"defeated":["mon.credam_mender"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},… · object.created {"object":{"id":"obj.loot.shell_dam_arthropod.chitin.f","name":"F-Rank Shell Dam Arthropod Chitin Plate","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"t…
**World events:** fact.asserted {"fact":{"id":"f.mon.credam_mender.status.t17","s":"mon.credam_mender","p":"status","o":"dead","since":{"turn":17,"minute":905},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","e… · knowledge.gained {"who":"pc","about":"f.mon.credam_mender.status.t17","stance":"knows","source":"witnessed","turn":17,"minute":905} · memory.recorded {"memory":{"id":"m.enc.t17","turn":17,"minute":905,"text":"Fight at the willow dam under the old towpath bridge: {pc} (Arcane Bolt) vs the six-legged grey-green shellback, big-dog — killed.","who":["pc","mon.credam_mende… · entity.updated {"id":"mon.credam_mender","set":{"looted":"enc.t17"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2177,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Cull one arthropod at the willow dam under the old towpath bridge\" is still IN PROGRESS: the engine counts 0 of 1 arthropod defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 15:05 → d0 15:05; gold 75 hp 80 xp 15 lvl 2 → gold 75 hp 74 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I bind my bleeding shin with a strip of cloth, then check the quest panel to confirm the cull count.
*intent:* Recover and verify quest progress

**Plan:** [[{"seq":1,"type":"other","what":"binds his bleeding shin with a strip of cloth","quote":"I bind my bleeding shin with a strip of cloth"}]]
**Engine lines to narrator:** 1. DOES — "I bind my bleeding shin with a strip of cloth": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The strip of cloth came off the roll ragged, and he wound it over the bite while the pain of the touching made him hiss through his teeth. The mandibles had torn the cloth of his trouser leg into strings and the flesh beneath into a broad shallow mess, more scraped than cut, though blood kept weeping into the weave until the white went rust-dark. He tied it off, tested the weight on the leg — sore, but it held — and sat back against the hummock with the sweat cooling on him.

The dead thing lay on the bank where it had settled. He looked at it, then at the slip, and drew the contract paper from his pouch.

The seal was doing what the seal did: a faint Guild-blue shimmer beneath the wax, and the words riding over it in theGuild's own small capitals. *Cull one arthropod at the willow dam under the old towpath bridge. Defeated: 0 of 1.*

Zero of one.

He read it twice. The shellback in front of him — big-dog long, six hooked legs stiff in the air, his own bolt's entry wound blackened at the joint — was as dead as anything got, and still the slip's seal stayed dull grey, not the READY blue the clerk had promised the seal turns when the work was done. The count would not move.

The gurgle of the dam went on. Downstream, the water was still drawing in at the burrow mouth, patient and black, and the dried grey webbing under the bridge still hung there in the shade, ragged as when he'd found it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t18.m40.ep","turn":18,"minute":905,"text":"the willow dam under the old towpath bridge: {pc}: \"I bind my bleeding shin with a strip of cloth, then check the quest panel to confirm the cull count.\"","… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3867,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 15:05 → d0 15:05; gold 75 hp 74 xp 135 lvl 2 → gold 75 hp 74 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]"]
**Player's next observation:** Killed arthropod shows in HUD (1 kills total) but contract still 0/1 — the contract may target the burrow-maker, a different creature.

## Turn 21 (chat 41/42, reply: system)
**Player:** #quests
*intent:* Check why the cull count stays at zero despite the defeat

**System panels:** [SYSTEM // QUESTS]
Cull the Fieldshade Wolves (Novice) — listed
Boars in the Cider Orchards (Novice) — listed
Clear Glimmerdeep Grotto, Level 1 (Novice) — listed
Cull one arthropod at the willow dam under the old towpath bridge (Novice) — active — The dam arthropod surfaces from the middle of the pool rather than the burrow mouth, mends the dam with mud and cut reed, and has independently swivelin…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // QUESTS]
Cull the Fieldshade Wolves (Novice) — listed
Boars in the Cider Orchards (Novice) — listed
Clear Glimmerdeep Grotto, Level 1 (Novice) — listed
Cull one arthropod at the willow dam under the old towpath bridge (Novice) — active — The dam arthropod surfaces from the middle of the pool rather than the burrow mouth, mends the dam with mud and cut reed, and has independently swiveling stalked eyes that sweep the banks; it emerged in the third hour of waiting
A Brass Compass at the Herdsman's Stone (Novice) — completed — RECOVER brass range compass (search: the Herdsman's Stone): done
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 15:05 → d0 15:05; gold 75 hp 74 xp 135 lvl 2 → gold 75 hp 74 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]"]
**Player's next observation:** The defeated shell arthropod did not tick the cull; contract may target the unseen burrow-maker. Waited third hour for the arthropod to surface from mid-pool, not the burrow.

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I take up a position overlooking the burrow mouth, Flame Lance ready, and wait for whatever made that burrow to show itself.
*intent:* Ambush the actual burrow-maker, since the contract count did not move

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"overlooking the burrow mouth"},"quote":"I take up a position overlooking the burrow mouth"},{"seq":2,"type":"activity","kind":"wait","what":"watching for whatever made that burrow to show itself","minutes":null,"until":null,"quote":"wait for whatever made that burrow to show itself"}]]
**Engine lines to narrator:** 1. MOVES — to overlooking the burrow mouth, within the willow dam under the old towpath bridge: he stays at the willow dam under the old towpath bridge; no other place is reached by this step. / 2. WAITS watching for whatever made that burrow to show itself for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He found a place upstream of the burrow mouth, on the sun-baked toe of the bank where the ground rose enough to see down into the outflow, and settled with the staff across his knees. He did not reach for the lance-shape again. Whatever it was he'd be meeting here, the staff's small bolt would have to be the whole of his argument, and he sat with that knowledge like a stone in his boot.

The afternoon went on without him. Insects worked the reed beds in drifting swarms; a moorhen crossed the pool with two chicks in tow, saw him, and reversed noisily back into the willows. The dead shellback lay where it had settled, and after a time the flies found it, and the smell came off it thin and sweetish in the heat. He bound the shin a second turn when the first soaked through. The sun moved. The gurgle never changed.

He was in the second hour of it, stiff now and dark-eyed with watching, when the burrow mouth answered.

The water there drew down and swirled, the same patient pull he'd marked all afternoon — and then it reversed. A snout broke the surface first, wet and blunt, whiskered, followed by a long brown rope of a body that poured itself out onto the mud below the hole. An otter, big as his forearm and forearm again, sleek as poured tar. It shook once, vigorously, regarded the dead shellback with what looked like deep professional disapproval, and then it noticed him.

It went still. So did he. The black eyes took his measure across twenty paces of mud, whiskers twitching, and the otter's judgment seemed to be a long time coming — until it decided, all at once, that he was nobody's business. It loped three steps along the bank, dove neatly into the pool, and was gone in a ring of ripples.

The burrow's maker, then. A fisher of something, not a digger of dams. Whatever had strung the grey webbing under the bridge, it had not come out for him, and the water settled back into its gurgle as if he had never sat there at all.

The light was going long and gold over the pool. The shellback's shell still shone where the bolt had cracked it, and the slip in his pouch, when he thought of it, was a thought and not a reading.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED creature:schema  · fact.asserted {"fact":{"id":"f.t19.m44.d4.1","s":"cr.otter_burrow","p":"occupies","o":"the burrow mouth at the willow dam outflow","since":{"turn":19,"minute":905},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · thread.set {"thread":{"id":"thread.t13.1","text":"The burrow's maker is an otter, a fisher, not a digger of dams; whatever strung the grey webbing under the bridge did not show itself","kind":"sign","status":"open","since":{"turn":… · time +120 (activity) · memory.recorded {"memory":{"id":"m.t19.m44.ep","turn":19,"minute":1025,"text":"the willow dam under the old towpath bridge: {pc}: \"I take up a position overlooking the burrow mouth, Flame Lance ready, and wait for whatever made that bu… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2664,"repaired":false,"deltas":3,"rejected":1,"snaps":[{"seq":3,"type":"position","rule":"presence","why":"cr.otter_burrow not here: a position is only of thos…
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 15:05 → d0 17:05; gold 75 hp 74 xp 135 lvl 2 → gold 75 hp 74 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]"]
**Player's next observation:** Killed shellback still 0/1; contract apparently targets a separate surfaced arthropod. Engine takeover was incomplete last turn.

## Turn 23 (chat 45/46, reply: narrator)
**Player:** I settle in again overlooking the middle of the pool, since the quest notes the true arthropod surfaces there in its third hour, and wait for it.
*intent:* Wait for the mid-pool arthropod that actually ticks the contract

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"overlooking the middle of the pool, waiting for the true arthropod to surface","minutes":null,"until":null,"quote":"I settle in again overlooking the middle of the pool, since the quest notes the true arthropod surfaces there in its third hour, and wait for it."}]]
**Engine lines to narrator:** 1. WAITS overlooking the middle of the pool, waiting for the true arthropod to surface for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He shifted to a hummock with a clear view down onto the middle of the pool, well back from the bank's lip, and made himself comfortable the way a man does when he expects to be uncomfortable for a long time. The staff lay ready across his knees. He did not point it at anything.

The sun came down off its peak of the afternoon and the light thickened toward gold. The pool held its mirror until the breeze roughened it. The flies worked the dead shellback; the otter did not come back. He ate the bread from his pouch without taking his eyes off the water, bound the shin a third time when the cloth gave up, and learned the pool by heart: the willow shade creeping east, the dam's gurgle, the drowned towpath posts, the place in the center where the water ran smoothly over nothing at all.

The notes had said the third hour. He was an hour and a half into his second watch when the middle of the pool stopped being water.

It came up without a splash — a slow, broad lifting, as if the pool were raising a shield. Grey-green shell, domed like the dead one's but paler, mud-smeared along the rim, and this one came up with its forelimbs full: aloaded ball of wet mud in two hooked feet, a wisp of cut reed laid across it like a trowel-load of straw. It did not look at him. It looked at the dam.

Two more heaves brought it up the face of the dam to a gap where the spring flood had shaved the crest, and there it began to work. Mud went on with a patting precision. Reed pressed in and smoothed. It moved with the unhurried craft of a mason on its own house, and the stalked eyes — those he watched, because they never stopped: one sweeping the banks, one the water, swiveling on their roots independent of the body and of each other, a sentry post with two heads.

The sweep crossed his hummock once. Hesitated. Came back.

The mending stopped. Both eyes fixed on him now, wide apart, unblinking, and the arthropod sat up taller on the crest of the dam, mud still cupped in its feet, weighing him across thirty paces of open water with the flat black patience of a thing that had been reading the shore for years and had just now found something on it that moved.

The gurgle went on beneath it. …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.creshellpool_mender paler domed grey-green shell, mud-smeare cre.shell… · scene.entered {"id":"mon.creshellpool_mender","band":null} · entity.updated {"id":"mon.creshellpool_mender","set":{"habitat":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","life_stage":"adult"}} · entity.updated {"id":"mon.creshellpool_mender","set":{"profile":{"model":"creature","anchor":"armored_beast","body_plan":"Armored Beast","level":3,"rank":"F","type":"normal","max_hp":98,"atk":17,"def":7,"mdef":2,"init":6,"attack":{"nam… · scene.position {"id":"mon.creshellpool_mender","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.creshellpool_mender","level":"aware"} · time +90 (activity) · memory.recorded {"memory":{"id":"m.t20.m46.ep","turn":20,"minute":1115,"text":"the willow dam under the old towpath bridge: {pc}: \"I settle in again overlooking the middle of the pool, since the quest notes the true arthropod surfaces … · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3014,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 17:05 → d0 18:35; gold 75 hp 74 xp 135 lvl 2 → gold 75 hp 74 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]","paler domed grey-green shell, mud-smeare*[mon.creshellpool_mender]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I cast Arcane Bolt at the arthropod on the dam crest.
*intent:* Attack the surfaced dam arthropod with a known skill to tick the contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.creshellpool_mender","quote":"I cast Arcane Bolt at the arthropod on the dam crest."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt took the shellback high on the dome where the shell was palest, and cracked it the way a hammer cracks a crock — a flat snap across the water, a spray of shell-chips, and the creature's own mud dropped from its hooked feet into the pool. It reared, legs scrabbling on the dam's crest, and where the bolt had struck the grey-green shell showed a starburst of white fracture with blood-black at the center of it. Water gushed through the mended gap it had left behind.

It did not hesitate.

Two strides carried it off the dam and down the bank, low to the ground, hooked feet finding purchase in mud and stone, and it came straight at him with its head tucked down behind the shell's rim and both stalked eyes swept back flat along the crown like a thing drawing its sentries in. The distance that had been thirty paces was ten, was five, was the wet slap of a shell-edge dragged over stone — and then it was on him, close enough that he could smell it: river mud, crushed reed, and under that a sharp mineral stink like wet slate.

It stopped at the last moment, a body's length away, legs planted wide on the bank's toe, and the shell tipped up. The eyes came forward again, both of them, fixing on him at a hand's distance — unblinking, black, enormous — and the two-pointed hooks at the end of its forelimbs spread apart with a slow, deliberate creak of chitin. It shifted its weight from foot to foot. Testing him, or choosing which way to strike.

The gurgle of the dam went on behind it. His staff was already up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t21","phase":"ACTIVE","round":2,"order":["pc","mon.creshellpool_mender"],"turn_index":0,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level… · resource.changed {"id":"pc","resource":"mp","value":52}
**World events:** REJECTED position:world_rule  · scene.awareness {"id":"mon.creshellpool_mender","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1615,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 18:35 → d0 18:35; gold 75 hp 74 xp 135 lvl 2 → gold 75 hp 74 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]","paler domed grey-green shell, mud-smeare*[mon.creshellpool_mender]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I cast Arcane Bolt at the arthropod.
*intent:* Continue the fight against the dam arthropod

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.creshellpool_mender","quote":"I cast Arcane Bolt at the arthropod."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left the staff and crossed the body-length between them faster than the eye could follow — no range to speak of at this distance — and it hammered into the fracture his first bolt had opened, dead center on the white starburst. The shell there gave up entirely. A piece of dome the size of his palm broke away and spun off into the grass, and the arthropod lurched sideways with a dry creak of chitin, black fluid welling down over its rim.

But it was already coming, and the bolt did not stop it.

The shell hit him like a cudgel swung low — the rim catching him across the thigh and hip, the hooked forefoot raking through the top of the shin wrap he had bound three times — and then his back was in the mud and grass of the hummock with the weight of the creature on him, the domed shell pressing down, its underside legs scrabbling for grip on his robes. The mineral stink was everywhere, wet slate and crushed reed and the black blood now running down onto him hot as fresh tar. One stalked eye swiveled past his face at a finger's length, fixed on nothing, fixed on him, while the hooks at the ends of its forelimbs found purchase on his shoulders and dug in.

He got a knee between them and heaved, and the shell tipped, scraped sideways off him with a grind of mud against grass, and the arthropod rolled and righted itself a body-length away — slower now, the break in its dome oozing, one of its six legs held a little off the ground. The two hooked feet spread again. It did not retreat toward the water.

Neither did it come on. It stood over him with its head low and its weight rocking, watching him the way it had watched the shore for years, and the light through the willows had gone the color of old brass.

His staff was still in his hand. The blood on his hip and shin was warm and the mud was cold, and the two of them regarded each other at arm's length across the ruined hummock, the dam gurgling on behind them both.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":60} · resource.changed {"id":"pc","resource":"mp","value":42}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1675,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 18:35 → d0 18:35; gold 75 hp 74 xp 135 lvl 2 → gold 75 hp 60 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]","paler domed grey-green shell, mud-smeare*[mon.creshellpool_mender]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player:** I cast Arcane Bolt at the arthropod.
*intent:* Finish the arthropod with a third bolt

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.creshellpool_mender","quote":"I cast Arcane Bolt at the arthropod."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt struck the dome again, low on the flank this time where the shell thinned toward the rim, and it went through — a wet punch, a spatter of black across the grass, and the arthropod shuddered on all six legs like a door slammed in a wind. A second fracture joined the first, ragged now, the pale dome sagging faintly inward at the edge of the break. Black fluid dripped from the shell's underside and steamed faintly in the cooling air.

It came anyway.

Lower this time, slower on the bad leg, it drove forward and its rim caught him at the waist, shoving him back a stumbling half-step through the mud, and one of the hooked forelimbs whipped around and raked down his forearm — a gouge through the sleeve and the flesh beneath, burning, the two-pointed hook dragging a line of fire from wrist to elbow before it tore free.

Then it stood off again, and this time standing off cost it. The forward legs buckled once, caught, and it braced itself wide with the shell rim resting nearly on the mud, black fluid running freely from two fractures now, from under the rim, pooling in the hoofprints of its own charge. Both stalked eyes were still on him. But one of them wavered, sank on its root, and rose again, and the great body rocked with the effort of the watching.

The light through the willows had gone to true evening grey. The dam gurgled. His forearm bled freely into the crook of his elbow and the staff in his other hand did not shake at all, and between them the arthropod held its ground on the ruined hummock, leaking, hooked feet still spread, refusing with its whole broken shell to die facing away.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":45} · resource.changed {"id":"pc","resource":"mp","value":32}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1474,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 18:35 → d0 18:35; gold 75 hp 60 xp 135 lvl 2 → gold 75 hp 45 xp 135 lvl 2; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]","paler domed grey-green shell, mud-smeare*[mon.creshellpool_mender]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I cast Arcane Bolt at the arthropod.
*intent:* Finish the wounded arthropod to tick the cull contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.creshellpool_mender","quote":"I cast Arcane Bolt at the arthropod."}]]
**Engine lines to narrator:** 

**Narrator:** The last bolt struck the broken dome amidships and did not come out the other side so much as the shell came apart around it. The white starburst opened wide, the dome sagged, and the arthropod sat back on its haunches as though something had carried off the thought that held it upright. Then the legs folded in sequence, front to back, the hooks losing their spread, and it settled onto the mud of the ruined hummock with a long wet exhale of black fluid that steamed in the evening grey and was still. One stalked eye lay flat against the broken shell. The other pointed at the sky.

The pool smoothed over. The dam gurgled through the mended gap. His forearm had stopped bleeding freely and gone to a slow welling in the crook of his elbow, and the gouges along his shoulder and shin throbbed in the cooling air where the willows stood in dark water and the towpath bridge threw its shadow long across the pool.

Two pale shell scales had come loose near where the creature lay — the loose plates of the fallen dome, still faintly mud-smeared — and they found their way into his pouch with everything else the day had put there.

Evening proper was coming on. He had been warned the thing hunted in the dark, and both the things here were done hunting. Down the bank, the burrow mouth under the bridge kept its silence, and the grey webbing strung beneath it did not move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":22} · entity.status {"id":"mon.creshellpool_mender","status":"dead"} · xp.changed {"id":"pc","xp":415,"amount":280,"reason":"Combat XP (Grey-Green Shell Dam Arthropod B 280)"} · level.up {"id":"pc","level":3,"xp_after":215,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t21","key":"fight:enc.t21:mage.arcane_bolt"} · encounter.ended {"id":"enc.t21","summary":{"defeated":["mon.creshellpool_mender"],"escaped":[],"xp_awarded":280,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"p… · object.created {"object":{"id":"obj.loot.shell_dam_arthropod.scale.f","name":"F-Rank Shell Dam Arthropod Scale Plate","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"tur…
**World events:** fact.asserted {"fact":{"id":"f.mon.creshellpool_mender.status.t24","s":"mon.creshellpool_mender","p":"status","o":"dead","since":{"turn":24,"minute":1115},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind… · knowledge.gained {"who":"pc","about":"f.mon.creshellpool_mender.status.t24","stance":"knows","source":"witnessed","turn":24,"minute":1115} · memory.recorded {"memory":{"id":"m.enc.t21","turn":24,"minute":1115,"text":"Fight at the willow dam under the old towpath bridge: {pc} (Arcane Bolt) vs the paler domed grey-green shell, mud-smeare — killed.","who":["pc","mon.creshellpoo… · entity.updated {"id":"mon.creshellpool_mender","set":{"looted":"enc.t21"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2958,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Cull one arthropod at the willow dam under the old towpath bridge\" is still IN PROGRESS: the engine counts 0 of 1 arthropod defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 18:35 → d0 18:35; gold 75 hp 45 xp 135 lvl 2 → gold 75 hp 45 xp 215 lvl 3; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]","paler domed grey-green shell, mud-smeare*[mon.creshellpool_mender dead]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I take a moment to check my quest panel to see whether the cull contract has ticked.
*intent:* Verify contract count after defeating the arthropod

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He leaned on the staff and pulled the quest panel up out of the air where it lived for him, blood drying tacky along his forearm, and read it while the pool settled behind him.

The contract was still there, still active: cull one arthropod at the willow dam under the old towpath bridge. And against the remembered work, where a count should have moved, it held its old figure — nothing ticked, nothing marked done. One of one, and not one of it counted.

He looked at the dead thing on the hummock, leaking its last black steam into the evening, and then at the panel again, and back. Two of them lay dead here — the first at the last hour of the afternoon, this one just now — and the Guild's paper in his pouch still showed him nothing but the work undone. Whatever bookkeeping sat behind the contract wanted its count from somewhere that had not been given yet, or the slip itself had to say so before any of this evening counted for the payout.

Thirty gold, still waiting on it.

The panel folded away, and there was the world again: the grey light dying among the willows, the dam mended and gurgling, the burrow mouth dark under the bridge with its webbing hung still, and the contract slip in his pouch with whatever its seal meant or didn't mean. The road back toward town ran the way he had come, along the towpath, and evening was not improving with his wait.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t25.m56.ep","turn":25,"minute":1115,"text":"the willow dam under the old towpath bridge: {pc}: \"I take a moment to check my quest panel to see whether the cull contract has ticked.\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1046,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth.the_willow_dam_under_the_old_towpath_bridge","atName":"the willow dam under the old towpath bridge","focus":null,"missed":[]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth); d0 18:35 → d0 18:35; gold 75 hp 45 xp 215 lvl 3 → gold 75 hp 45 xp 215 lvl 3; present ["six-legged grey-green shellback, big-dog*[mon.credam_mender dead]","paler domed grey-green shell, mud-smeare*[mon.creshellpool_mender dead]"]
**Player's next observation:** Contract count stayed 0/1 despite two confirmed kills — likely needs turn-in at the Guild hall.

## Turn 29 (chat 57/58, reply: narrator)
**Player:** I travel back along the towpath to the Adventurers' Guild hall in Caelreth and turn in the cull contract, reporting the two defeated arthropods.
*intent:* Turn in the cull contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I travel back along the towpath to the Adventurers' Guild hall in Caelreth"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_arthropod_at_the_willow_dam_under_the_old_towpath_bridge","partial":null,"quote":"turn in the cull contract, reporting the two defeated arthropods"}]]
**Engine lines to narrator:** 1. GOES — toward Adventurers' Guild hall, Glassmere: on the way something stops him (THE ROAD below); Adventurers' Guild hall, Glassmere is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric. / 2. NOT DONE — "turn in the cull contract, reporting the two defeated arthropods": what stopped him on the road in step 1 came first (THE ROAD); he decides again. Nothing of it was booked; do not tell it as done.

**Narrator:** The towpath took him back past the first fields, the willows thinning to hedges and a moon already up over the fells, and the light held long enough for the walk to feel like a walk — mud drying on his boots, the forearm gouge stiffening under its own brown crust, the pool and its two dead things falling behind a rise and then gone. Evening birds, a cart track, a far dog. Half the distance done, or near it.

Then the path bent at a stand of alders and three men were standing where it bent.

They had come off the fields, or that was the look of them — boots and jackets stained to one brown, and nothing about them of a watch or a warden's badge. Two carried billhooks, not slung or tucked: held. The third, an older man with a face wind-packed into lines, had a long knife out and turned so the edge caught the last of the light, and he let it be seen doing it.

"Evening," the old one said. "Long walk home for a hurt man."

Two of them had drifted wide without appearing to — one at the alders' edge, one by the hedgerow, the path ahead shut between the billhooks. The old one's eyes went over Alaric and lingered, in order, on the staff, the bloody sleeve, and the small shape of the pouch at his belt.

"There's a toll on this path after dark," he said. "Three gold a head. Five of you." The knife turned once, unhurried. "Or the pouch and the purse and we're friends anyway. One of those two, and we'll be on our way. Choose it easy. You're bleeding already, and we're three."

The wind stood still in the alders. Down the lane, the far dog barked twice and quit. The man by the hedgerow had begun working forward along it, step by step, keeping low, and the old one watched Alaric's face the whole while as though the answer were being counted there.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → realm.caelreth · moved → undefined · entity+ npc.banditold bandit older man, wind-lined face, long knife o ba… · scene.entered {"id":"npc.banditold","band":null} · fact.asserted {"fact":{"id":"f.npc_banditold.occupation.acccc200.t26","s":"npc.banditold","p":"occupation","o":"bandit","since":{"turn":26,"minute":1115},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · fact.asserted {"fact":{"id":"f.npc_banditold.armed.7596f6b0.t26","s":"npc.banditold","p":"armed","o":"long knife","since":{"turn":26,"minute":1115},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · entity.updated {"id":"npc.banditold","set":{"level":2}} · entity+ npc.banditbillhook1 bandit field-stained man at the alders' edge ho ba… · scene.entered {"id":"npc.banditbillhook1","band":null} · fact.asserted {"fact":{"id":"f.npc_banditbillhook1.occupation.3ebe1090.t26","s":"npc.banditbillhook1","p":"occupation","o":"bandit","since":{"turn":26,"minute":1115},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · fact.asserted {"fact":{"id":"f.npc_banditbillhook1.armed.7373eb60.t26","s":"npc.banditbillhook1","p":"armed","o":"billhook","since":{"turn":26,"minute":1115},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · entity.updated {"id":"npc.banditbillhook1","set":{"level":4}} · entity+ npc.banditbillhook2 bandit field-stained man by the hedgerow with a ba… · scene.entered {"id":"npc.banditbi…
**Turn end:** {"at":"realm.caelreth","atName":"Caelreth","focus":null,"missed":[{"to":"loc.glassmere.guild_hall","name":"Adventurers' Guild hall, Glassmere","cls":"halt","told":false,"partial":"realm.caelreth"}]}
**State:** realm.caelreth.the_willow_dam_under_the_old_towpath_bridge (the willow dam under the old towpath bridge < Caelreth) → realm.caelreth (Caelreth); d0 18:35 → d0 18:35; gold 75 hp 45 xp 215 lvl 3 → gold 75 hp 45 xp 215 lvl 3; present ["bandit[npc.banditold]","bandit[npc.banditbillhook1]","bandit[npc.banditbillhook2]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player:** I refuse the toll and cast Arcane Bolt at the old man with the long knife.
*intent:* Fight the bandits blocking the towpath

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"npc.banditold","quote":"I refuse the toll and cast Arcane Bolt at the old man with the long knife."}]]
**Engine lines to narrator:** 

**Narrator:** "No," Alaric said, and the staff came up — and the old man was already moving.

The knife-man crossed the distance the way a striking snake crosses it, no run to it, just the long blade suddenly arriving at the end of a lunge that had started somewhere inside the last second. It went into Alaric's side under the ribs, a white crack of cold and pressure, and he felt the sleeve of his robe part and the burn of it before he felt the depth.

He got the bolt off.

It struck the old man square in the chest, a burst of blue light that lit the alders and the hedgerow and the three shocked faces, and knocked the wind and the footing out of him — the knife-man went down onto one knee in the mud of the towpath, breathing hard, alive, his knife-hand still gripped white.

"Not a mage then," he ground out, or something like it, and was rising again, and faster than a man his age had any right to.

The second lunge took Alaric through, low this time, and the staff slipped from fingers that had stopped taking instructions. The towpath tilted. The night sky swung past the tops of the alders, the moon snagging for a moment in the branches, and the mud came up cold against his cheek.

Sound went distant and then went out. Somewhere above him a voice was saying something short and rough, and boots were moving on the path, and the last of the mana drained down through his fingers into the dirt of Avereth, where it was of no further use to anyone.

The field was still. The dog on the far lane barked once more and quit.

Three field-stained men stood on the towpath after dark: one kneeling, chest scorched and heaving; one at the alders' edge with his billhook half-raised and no longer sure of what he was looking at; one by the hedgerow, straightening out of his crouch. Between them, face down in the mud, lay the stranger with the staff and the pouch and the bloody sleeve.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t27","phase":"ACTIVE","round":3,"order":["npc.banditold","pc"],"turn_index":0,"current":"npc.banditold","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"leve… · resource.changed {"id":"pc","resource":"hp","value":0} · resource.changed {"id":"pc","resource":"mp","value":12} · entity.status {"id":"pc","status":"dead"} · encounter.ended {"id":"enc.t27","summary":{"defeated":[],"escaped":[],"xp_awarded":0,"pc_dead":true,"pc_escaped":false}} · resource.changed {"id":"npc.banditold","resource":"hp","value":63} · resource.changed {"id":"npc.banditold","resource":"sta","value":84}
**World events:** fact.asserted {"fact":{"id":"f.pc.status.t27","s":"pc","p":"status","o":"dead","since":{"turn":27,"minute":1115},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t27"}}} · knowledge.gained {"who":"npc.banditold","about":"f.pc.status.t27","stance":"knows","source":"witnessed","turn":27,"minute":1115} · knowledge.gained {"who":"npc.banditbillhook1","about":"f.pc.status.t27","stance":"knows","source":"witnessed","turn":27,"minute":1115} · knowledge.gained {"who":"npc.banditbillhook2","about":"f.pc.status.t27","stance":"knows","source":"witnessed","turn":27,"minute":1115} · scene.position {"id":"npc.banditold","band":"ENGAGED","cover":"none"} · entity.updated {"id":"npc.banditold","set":{"wary":{"turn":27,"minute":1115,"encounter":"enc.t27"}}} · entity.updated {"id":"npc.banditbillhook1","set":{"wary":{"turn":27,"minute":1115,"encounter":"enc.t27"}}} · entity.updated {"id":"npc.banditbillhook2","set":{"wary":{"turn":27,"minute":1115,"encounter":"enc.t27"}}} · memory.recorded {"memory":{"id":"m.enc.t27","turn":27,"minute":1115,"text":"Fight at On the way to Adventurers' Guild hall, Glassmere: {pc} (Arcane Bolt) vs the bandit — survived; {pc} died.","who":["pc","npc.banditold"],"witnesses":["n… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3878,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.caelreth","atName":"Caelreth","focus":null,"missed":[]}
**State:** realm.caelreth (Caelreth) → realm.caelreth (Caelreth); d0 18:35 → d0 18:35; gold 75 hp 45 xp 215 lvl 3 → gold 75 hp 0 xp 215 lvl 3; present ["bandit[npc.banditold]","bandit[npc.banditbillhook1]","bandit[npc.banditbillhook2]"]
**Player's next observation:** —

