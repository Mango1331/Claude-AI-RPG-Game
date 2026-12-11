# Digest 20261211-033247Z-nu_free_m_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** mage *i pick the mage class*
*HUD:* {"steps":[],"looks":[{"hud":["class=Mage"],"steps":[{"step":"class=Mage","ok":false,"problem":"no such control on the screen"}],"note":"\"class\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["class=Mage"],"steps":[{"step":"class=Mage","ok":false,"problem":"no such control on the screen"}],"note":"\"class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* choose the mage class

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
**Player (via text):** arcane bolt and blink
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick two starter skills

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** *i head toward the guild hall in Glassmere*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"i head toward the guild hall in Glassmere"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road into Glassmere ran down toward the water, the air damper and cooler as the mere spread out below the city. Carters rumbled past with slabs of pale stone strapped down; a boy led two goats along the verge, rope slack, goats uninterested in hurry. Off to the east the observatory dome caught the morning sun and threw it back in a hard white crescent.

The gate wardens barely looked up — one marked a tally on a slate, the other scratched his jaw — and then Alaric was inside, on a street of slate roofs and shopfronts where glass hung in every third window: cut crystals on stands, ground lenses wrapped in linen, a lens-grinder's wheel whirring somewhere back off the street. A woman argued prices over a basket of eels. Smoke from a tannery mixed with the wet-green smell off the water. The Guild hall was easy to find, as halls like it always are: grey stone, wider door than anything else on the street, and the bronze badge above the lintel worked as a sword crossed with a staff.

Inside it smelled of wax, old paper and damp boots. Morning light fell through high windows onto a long counter, a clerk's lectern at one end, and a broad notice board against the far wall — wooden frame, a jumble of papers pinned in rows. A handful of adventurers milled about: a woman in a scarred cuirass arguing quietly with a man twice her width, both of them looking at something laid between them on a table; a young fellow in green leaning against a pillar, picking at his fingernails. Nobody looked at Alaric twice.

The board carried four fresh notices, paper still bright, pinned up over the older, faded layers beneath. The clerk at the lectern glanced over, then back down at her ledger, pen scratching.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.thin_the_willowfen_wolf_pack","title":"Thin the Willowfen Wolf Pack","kind":"guild_contract","client":"Shepherds of the Willowfen common","giver":null,"rank":"Novice","level":3,"qtype":"standard","p… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto Level 1","kind":"guild_contract","client":"Glassmere Academy of Magic","giver":null,"rank":"Novice","level":5,"qtype":"standard","… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","title":"Cull one wolf at Millbrook root cellars beneath her mill, Glassmere countryside","kind":"guild_contract","cli… · quest.created {"quest":{"id":"quest.the_tide_readers_brass_sextant","title":"The Tide-Reader's Brass Sextant","kind":"guild_contract","client":"Maren Ostrey, tide-reader of Glassmere","giver":null,"rank":"Novice","level":2,"qtype":"mi…
**World events:** place+ loc.glassmere.umland.willowfen_common_glassmere_countryside (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.willowfen_common_glassmere_countryside","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place+ loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.glassmere.umland.marens_old_sea_mark_hut (site, parent loc.glassmere.umland) · moved → loc.glassmere.guild_hall · time +15 (travel) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i head toward the guild hall in Glassmere*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"l… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":984,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the lectern and say* hello my name is alaric and id like to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the lectern"},"quote":"i walk up to the lectern"},{"seq":2,"type":"guild.register","quote":"hello my name is alaric and id like to register"}]]
**Engine lines to narrator:** 1. MOVES — to the lectern, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.2: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.2"), pay exactly this fee and register him.

**Narrator:** The clerk finished her line before she looked up. She was middle-aged, spectacles on a chain, ink stains on two fingers, and she set her pen down across the ledger with the weariness of a woman who has answered the same question a few hundred times.

"Registration. Well, welcome." She pulled a fresh leaf toward her. "Alaric. Family name or just Alaric?"

She wrote the name anyway, then took a small measuring stone from a drawer — a flat grey pebble with a socket cut in the top — and set it on the lectern between them.

"Twenty gold, one time, and that's yours paid for life. You get a plate with your rank on it, Novice to start — everyone starts Novice, no shame in it — and the hall here keeps your name and a registry number. The stone just reads what you are. That's not the Guild's business what it finds, mind. The Guild can't make anyone strong. It only records it."

She tapped the stone once with a knuckle. "Hand on top, a moment, that's all. Not a test — a measure."

Behind her the door to the back room swung as another clerk passed with an armful of rolled contracts, and the man at the wide table laughed at something the cuirassed woman had said. The measuring stone sat there, patient, its socket faintly warm-looking in the morning light.

"Twenty gold," she said again. "So. Shall we?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · object.created {"object":{"id":"obj.t8.measuring_stone","name":"measuring stone","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.clerk_glassmere_guildhall"},"marks":[],"for_quests":[],"source":{"tur…
**World events:** REJECTED fact:guild_canon  · entity+ npc.clerk_glassmere_guildhall guild registration clerk middle-aged, spectacles o… · scene.entered {"id":"npc.clerk_glassmere_guildhall","band":null} · entity.updated {"id":"npc.clerk_glassmere_guildhall","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere_guil.occupation.38355807.t4","s":"npc.clerk_glassmere_guildhall","p":"occupation","o":"Guild registration clerk","since":{"turn":4,"minute":555},"until":null,"visibility":"public","im… · knowledge.gained {"who":"npc.clerk_glassmere_guildhall","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere_guildhall","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.seen.npc.clerk_glassmere_guildhall","turn":4,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.clerk_glassmere_guildhall","pc"],"witnesses":["npc.clerk_glassmere… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i walk up to the lectern and say* hello my name is alaric and id like to register\"","who":["pc"],"about":["npc.cler… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild registration clerk[npc.clerk_glassmere_guildhall home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** *i put my hand on the stone and say* thats all
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay registration

**Plan:** [[{"seq":1,"type":"use","object":"obj.t8.measuring_stone","qty":null,"quote":"i put my hand on the stone"}]]
**Engine lines to narrator:** 1. USES HERE — measuring stone, where it is: using it does not make it his, and it stays the guild registration clerk's; the story tells what it achieves.

**Narrator:** The stone woke under his palm. A thread of pale light ran through the grey, like frost creeping across glass, and settled into a steady faint glow that pulsed twice and faded.

The clerk leaned in, spectacles down her nose. "Hm." She turned the stone toward the light, watched the last of the glow die out of it, and gave a small nod — the nod of a woman who has seen this a thousand times and finds each one mildly interesting anyway. "There it is. Cold work, that stone, but it never lies. You've the makings of a Mage about you — the staff rather gave it away, but now the stone agrees." A tiny smile. "Rank F, right where every fresh face begins. Fine. That's the measure done."

She pulled the ledger back around and dipped her pen. "Now the only thing left between you and the rolls, Alaric, is the twenty gold. Once that's paid I stamp your plate, write your registry number on the back, and you're Guild from this morning to the end of your days — or the Guild's, depending how the work goes." She didn't laugh at her own joke. She'd likely made it too often for that.

She held out her hand, palm up, over the ledger, and waited there while the clerks behind her moved and the door to the back room swung again. "Coin on the counter's how we usually take it. Then we'll talk about what you'll actually do with the thing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i put my hand on the stone and say* thats all\"","who":["pc"],"about":["npc.clerk_glassmere_guildhall"],"witnesses"… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1639,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild registration clerk[npc.clerk_glassmere_guildhall home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: system)
**Player (via text):** #pay dec.pay.t4.2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay the 20 gold registration

**System panels:** [SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t4.2 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t4.2 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild registration clerk[npc.clerk_glassmere_guildhall home loc.glassmere.guild_hall]"]
**Player's next observation:** payment card dec.pay.t4.2 lapsed before i could pay it, so i put the coin on the counter as the clerk asked

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** *i put 20 gold on the counter* there you go
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay registration fee

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"i put 20 gold on the counter"},"quote":"i put 20 gold on the counter"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins rang on the wood, and the clerk swept them into a drawer before the shine could settle. "There. Done." She counted nothing — she'd heard the weight of twenty gold enough times to know it by sound — and turned to a shallow tray of blank plates behind her.

The stamp came down with a thunk. She turned the finished plate over in her ink-stained fingers, checked the back, and slid it across the counter to Alaric: dark steel the size of a palm, the crossed sword and staff in bronze on its face, and around the rim, plain. No notches yet. On the back, freshly cut: Alaric, the hall at Glassmere, and a registry number in a neat hand.

"That's yours. Don't lose it — replacing one costs, and the number stays with you either way." She inked the ledger line beside his name and blotted it. "You're in the rolls now. Novice, Guild Rank. The plate says nothing about how strong you are, and it's nobody's business that it does."

She capped the inkwell and finally gave him her full attention, elbows coming down on the lectern. "So. Novice work is what a Novice takes — the board there has today's postings on it, four fresh ones, all Novice-fit or the desk wouldn't have pinned them. Hunts, mostly, this time of year, and there's generally a clearance or an errand in the mix. Read what's there, and when one takes your fancy, bring me the paper and I'll make it active. Reward's posted with each; the client's coin sits in our strongbox before the notice ever goes up, so pay's certain."

She nodded toward the board across the hall, where morning light had reached the top row of notices. "Take your time. Nobody rushes a first contract. Well — the monsters do, but the paperwork doesn't."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":6}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t6","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere_guildhall","about":"f.pc.guild_rank.d0460f90.t6","stance":"knows","source":"witnessed","turn":6,"minute":555} · memory.recorded {"memory":{"id":"m.t6.m14.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i put 20 gold on the counter* there you go\"","who":["pc"],"about":["npc.clerk_glassmere_guildhall"],"witnesses":["… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":841,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild registration clerk[npc.clerk_glassmere_guildhall home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i pocket the plate and walk over to the board* thanks. lets see what youve got for me
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the questboard

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"i pocket the plate and walk over to the board lets see what youve got for me"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Thin the Willowfen Wolf Pack** (4) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Glassmere countryside · 4 kills total · reported individuals L1–3 · ki…

**Narrator:** The board was a wide slab of dark cork behind a rail, notices pinned in two rows, the top ones fresh — clean paper, sharp ink, none of the sun-bleaching of an old posting left up too long. A harried man with a carters' guild pin was copying one out for himself at the side, tongue between his teeth, and paid Alaric no mind.

Four notices sat in the Novice row. He read them over while morning light came through the high window and lay across the board in a long slanted band.

Two of them were wolf work. One wanted a pack thinned out at Willowfen common — four grown wolves in total, shepherds paying for their losses, eighty gold posted. The other was smaller and lonelier: a single wolf that had taken to denning in the root cellars under a mill in the countryside, thirty gold, the client a miller's widow by the name of Halda Coppersmith.

The third was cave work. Glimmerdeep Grotto, level 1 — the crystal caverns north of the city, the ones the academy held and let registered adventurers cull. A hundred gold for clearing the first level, with a printed line at the bottom in the academy's tidy hand cautioning that a matching rank promised nothing about a safe day's work alone.

The fourth was no kill at all. A tide-reader named Maren Ostrey wanted her brass sextant fetched back from an old sea-mark hut on the shore, left behind when she moved into the city. Sixty gold, and the notice read almost lonely in its plainness.

Behind him, the clerk called across the hall without looking up from her ledger, "Questions about any of them, ask. That's what the desk's for. Otherwise bring me your paper and I'll stamp it live."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere_guildhall","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":7,"lines":[{"id":"strike","what":"Prime… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.thin_the_willowfen_wolf_pack","quest.clear_glimmerdeep_grotto_level_1","quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","…
**World events:** place.updated {"id":"loc.glassmere.umland.willowfen_common_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Thin the Willowfen Wolf Pack","turn":7,"minute":555}} · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto Level 1","turn":7,"minute":555}} · place.updated {"id":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one wolf at Millbrook root cella… · place.updated {"id":"loc.glassmere.umland.marens_old_sea_mark_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Tide-Reader's Brass Sextant","turn":7,"minute":555}} · memory.recorded {"memory":{"id":"m.t7.m16.ep","turn":7,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i pocket the plate and walk over to the board* thanks. lets see what youve got for me\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2190,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["\"Clear Glimmerdeep Grotto Level 1\" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild registration clerk[npc.clerk_glassmere_guildhall home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via mixed):** *i take the root cellar notice to the desk* this one first. one wolf sounds like a warmup
*HUD:* {"steps":[{"step":"quest:quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","ok":true}],"looks":null,"problem":null}
*intent:* take the mill wolf job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","quote":"this one first"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one wolf at Millbrook root cellars beneath her mill, Glassmere countryside" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's wolf at Millbrook root cellars beneath her mill, Glassmere countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the paper, glanced at it, and reached for her stamp. "Millbrook. Halda Coppersmith's wolf." The stamp came down, she signed the margin, and slid the slip across the counter — the crossed sword and staff in the seal still faintly warm, the paper carrying a light charm-shimmer under the fingers. "Active. That's yours now, keep it dry."

She capped the pen and looked him over the way she might check a cart's axle before a long road. "One wolf, root cellars. I'll say what I'd say to anyone taking cellar work: below ground, the thing knows every turn of the place and you know none of them. Dark down there too, most likely — windows don't reach root cellars." A shrug. "You've a staff and presumably a way to see by it. Otherwise it's an honest day's work and a widow who'll be glad of you."

She was already turning back to the ledger as she finished. "Mill sits out in the countryside southeast, by the water. Anyone at the gate can point a stranger the right road."

Behind him the hall went on with its morning — the carter copying his notice, a woman arguing cheerfully with someone at the far desk about a reward she was sure was underpaid. The slip in Alaric's hand showed the seal plain and the words Cull one wolf — Millbrook root cellars in the Guild's neat print, with a line at the bottom left blank for the outcome.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","name":"Guild contract slip: Cull one wolf at Millbrook root cellars beneath her mill, Glassmere countryside","kin… · quest.progressed {"id":"quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","objective":"Accept the contract at the Guild desk","status":"done"}
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","s":"pc","p":"accepted_contract","o":"Cull one wolf at Millbrook root cellars beneath her mill, Glassmere… · knowledge.gained {"who":"npc.clerk_glassmere_guildhall","about":"f.pc.accepted.quest.cull_one_wolf_at_millbrook_root_cellars_beneath_her_mill_glassmere_countryside","stance":"knows","source":"witnessed","turn":8,"minute":555} · scene.awareness {"id":"npc.clerk_glassmere_guildhall","level":"aware"} · memory.recorded {"memory":{"id":"m.t8.m18.ep","turn":8,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i take the root cellar notice to the desk* this one first. one wolf sounds like a warmup\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1385,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild registration clerk[npc.clerk_glassmere_guildhall home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** thanks. ill head out before the wolf gets comfortable *i say and make for the gate, looking for the road to the mill*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* travel to the mill

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside","quote":"ill head out before the wolf gets comfortable ... make for the gate, looking for the road to the mill"}]]
**Engine lines to narrator:** 1. GOES — to Millbrook root cellars beneath her mill, Glassmere countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk gave him a wave without looking up. "Mind the dark down there."

Morning was well along on the streets — a baker pulling his shutters wide, two boys driving geese with more confidence than skill. At the southeast gate an old gatewarden with a hay-flecked cloak heard "Millbrook" and grunted. "Coppersmith's mill. Down the river road, keep the water on your left and you can't miss it. Hour or so. She'll be up — millers always are."

The river road ran out of the city through hedged fields, the water sliding along on his left, bright under a climbing sun. Carts passed him twice, loaded with early cut timber, and a woman walking the other way with a basket of greens nodded at his staff the way country folk nod at anything that might be for sale.

Halfway along, past a milestone half-swallowed by nettle, he had it again: a lightness at the edge of sight, something pale at the field's far corner that wasn't quite a person and didn't move like wind. When he turned his head it was gone, and the hedges held only sparrows. The road went on being the road.

The mill announced itself by sound before sight — a low, rhythmic creak of the wheel turning in the race, then the building itself around a bend: squat and stone, a waterwheel brown with moss, a lean-to of firewood, chickens scratching in the yard. Below the mill house, at the slope of the bank, a low cellar door stood open a hand's width, and a woman stood in front of it with a pitchfork held wrong for farming.

She was fifty and broad-shouldered, flour worked into the creases of her apron, grey hair pinned back with a complete lack of ceremony. She saw him coming up the path and did not lower the fork.

"Guild, are you? For the wolf." Her eyes went to his face, then — briefly, appraisingly — to the staff. "Halda Coppersmith. Come down, then, and I'll show you what you're in for before you say yes to anything. It's been three nights now. I've a ewe gone and the door of my cellar it's been going in and out of like it pays rent." She stepped aside enough that he could see the dark gap of the doorway, a set of worn stone steps going down into the ground, and from somewhere below, faintly, came a scratch and a set…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_glassmere_guildhall","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside · place.updated {"id":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside","set":{"known":"visited","visited":{"turn":9,"minute":555}}} · time +60 (travel) · entity+ npc.halda_coppersmith Halda Coppersmith · scene.entered {"id":"npc.halda_coppersmith","band":null} · fact.asserted {"fact":{"id":"f.npc_halda_coppersmith.occupation.9621ccbe.t9","s":"npc.halda_coppersmith","p":"occupation","o":"miller","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · thread.set {"thread":{"id":"thread.t9.1","text":"a pale, not-quite-person lightness at a field corner halfway along the river road, gone when he turned to look","kind":"sign","status":"open","since":{"turn":9,"minute":615},"updated… · fact.asserted {"fact":{"id":"f.t9.m20.d6_3.1","s":"npc.halda_coppersmith","p":"has_cellar_entry_open","o":"low cellar door at the bank below the mill house stands open a hand's width","since":{"turn":9,"minute":615},"until":null,"visi… · knowledge.gained {"who":"npc.halda_coppersmith","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":9,"minute":615} · memory.recorded {"memory":{"id":"m.t9.seen.npc.halda_coppersmith","turn":9,"minute":615,"text":"first saw {pc} at Millbrook root cellars beneath her mill, Glassmere c…
**Turn end:** {"at":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside","atName":"Millbrook root cellars beneath her mill, Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside (Millbrook root cellars beneath her mill, Glassmere countryside < Glassmere countryside); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Halda Coppersmith[npc.halda_coppersmith]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** a look first *i say, peering down the dark stair* so i know what im walking into
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look first

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "A look. Good. More sense than most." Halda came to stand at his shoulder, one hand on the doorframe.

Daylight reached maybe six steps down the worn stone stair before the dark took over. The air rising out of it was cool and earthy, and under that another smell — musk and something gone slightly ripe. The middle of each step was worn smooth and hollow, but along the edges, dried mud carried prints: dog-sized, deep at the toes, the claw-marks long and plain even in the half-light.

"There," Halda said, pointing with her chin rather than take a hand off the fork. "Comes and goes by the same steps, keeps left at the bottom. I watched from up here the first night before I thought better of it."

She talked while he looked. "Grain store first, that's the big room — I've not been down since. Then the east cellar where the beer casks used to sit, then the root rooms past the second door. It's a good warren, I'll give the creature that. My larder's at the top of these stairs and I've been carrying nothing down but regrets."

The prints went down the stairs and out of sight. Somewhere below, the small scratching had stopped — either settled or listening.

"Things I know, so you don't learn them the hard way. It's a big one — I've not seen it whole, but what it dragged uphill was no yearling. It's taken the ewe down there somewhere, so there's a dead sheep in my cellar rotting, and if you can tell me where, I'd be obliged regardless of the wolf. And it's not once been shy when I made noise at the top. Stopped and listened, then went on about its business." She sniffed. "Which I didn't care for."

She stepped back from the doorway to give him room. "That's the whole of it. How you work it down there is your trade — flush it up the stairs and I'll give it a face full of fork, or go down and meet it in the dark, your choice. I'll not be far."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t22.dried_mud_wolf_prints_on_the_stair_edges","name":"dried mud wolf prints on the stair edges","kind":"resource","stack":true,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.glassmere.um…
**World events:** fact.asserted {"fact":{"id":"f.t10.m22.d1.1","s":"npc.halda_coppersmith","p":"describes","o":"wolf stairway route: grain store, east cellar, root rooms past the second door","since":{"turn":10,"minute":615},"until":null,"visibility":"… · fact.asserted {"fact":{"id":"f.t10.m22.d2_2.1","s":"npc.halda_coppersmith","p":"offers","o":"fork at the stair top if the wolf is flushed up; she will not be far","since":{"turn":10,"minute":615},"until":null,"visibility":"public","im… · fact.asserted {"fact":{"id":"f.t10.m22.d3_3.1","s":"npc.halda_coppersmith","p":"asks","o":"to be told where the dead ewe lies below, regardless of the wolf","since":{"turn":10,"minute":615},"until":null,"visibility":"public","importan… · entity+ mon.wolfmillbrook dog-sized deep prints with long claw-mar wolf.mill… · entity.updated {"id":"mon.wolfmillbrook","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolfmillbrook","set":{"variation":"strong"}} · time +5 (narration) · memory.recorded {"memory":{"id":"m.t10.m22.ep","turn":10,"minute":620,"text":"Millbrook root cellars beneath her mill, Glassmere countryside: {pc}: \"a look first *i say, peering down the dark stair* so i know what im walking into\"","w… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-a…
**Turn end:** {"at":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside","atName":"Millbrook root cellars beneath her mill, Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside (Millbrook root cellars beneath her mill, Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside (Millbrook root cellars beneath her mill, Glassmere countryside < Glassmere countryside); d0 10:15 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Halda Coppersmith[npc.halda_coppersmith]"]
**Player's next observation:** on the ground panel offers the wolf prints as a takeable item, probably just a detail, leaving it

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** *i light my staff and take the print-riddle in one more look before going down* well, down the dark. watch the top for me, maybe it comes back for the fork
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go down into the cellars, keep an eye on the prints

**Plan:** [[{"seq":1,"type":"go","to":{"new":"down the stairs into the cellar"},"relation":"enter","quote":"going down — well, down the dark. watch the top for me, maybe it comes back for the fork"}]]
**Engine lines to narrator:** 1. GOES — to down the stairs into the cellar, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Halda stepped back to the top of the stair with the fork set in both hands. "Watching. Go careful."

The staff's light came up pale gold, and it changed the stair from a black mouth into a place: rough stone walls sweating coolness, the mud prints clear now on every second step, a smear of grey hair caught on the third. The smell strengthened as he went down — musk, wet wool, the sweet-rot underneath it.

A movement at the top made him glance back once: the mill cat, a torn-eared tortoiseshell, sitting at the head of the stairs watching him go with flat, unbothered eyes. It did not follow. Country cats knew what lived in cellars.

The stair let out into the grain store, and the staff's light filled it: a low-ceilinged room of rubble stone, timber bins along one wall, sacks stacked and dusty. Cool air, drip of water somewhere behind the far wall. The floor told its story plainly in the light — a broad drag-path scored through the dust from the base of the stairs toward the second door, wide as a sledge runner, scattered grain ground into it, and pressed alongside it the same prints, big ones, many passages old and new. The bins nearest the door had been broken into: a sack torn at the corner, grain strewn and urined on.

Under the second door, the one Halda had said led to the east cellar, the drag-path ran on and darkened to a stain.

And at the far end of the room, past the light's reach where the bins went to shadow — a sound. Not scratching now. Breathing, slow and even, and then the click of one claw shifting on stone. Two points of green light sat low in the dark at the shadow's edge, not blinking, at a level with a big dog's head held low. They did not come closer. They did not look away.

The light on his staff cast his own shadow long across the floor between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store (interior, parent loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside) · entity.updated {"id":"npc.halda_coppersmith","set":{"at":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside"}} · moved → loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store · time +15 (travel) · entity+ mon.cmillcat a country cat that keeps clear of what l c.millcat · entity.updated {"id":"mon.cmillcat","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.cmillcat","set":{"threat":false}} · entity+ mon.cwolf low big-dog head at the shadow's edge, g c.wolf · scene.entered {"id":"mon.cwolf","band":null} · entity.updated {"id":"mon.cwolf","set":{"habitat":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.cwolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite… · scene.position {"id":"mon.cwolf","band":"LONG","cover":"full"} · fact.asserted {"fact":{"id":"f.t11.m24.d6_4.1","s":"mon.cwolf","p":"shelters","o":"in the east cellar beyond the second door, breathing slow and even at the dark end of the grain store","since":{"turn":11,…
**Turn end:** {"at":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store","atName":"Millbrook grain store","focus":null,"missed":[]}
**State:** loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside (Millbrook root cellars beneath her mill, Glassmere countryside < Glassmere countryside) → loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store (Millbrook grain store < Millbrook root cellars beneath her mill, Glassmere countryside); d0 10:20 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["low big-dog head at the shadow's edge, g*[mon.cwolf]"]
**Player's next observation:** wolf is at long range with full cover, bolt seems better than a plain swing

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** *i level the staff at the green eyes* come on then, lets not be shy
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* open the fight on the wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.cwolf","quote":"i level the staff at the green eyes"}]]
**Engine lines to narrator:** 

**Narrator:** The staff came level, gold light steadying on the two green points — and the light fell short. Whatever he aimed at sat behind the black edge of the bins, and the glow of the staff only grazed the front of the shadows there. He could see where it was. He could not see it.

The eyes did not flinch. The breathing went on, slow, unhurried — an animal that had heard threats before, or at least had never found reason to treat them as news. A claw clicked once more on the stone, deliberate, and the head lowered a fraction, the green points dipping below the rim of shadow without losing him.

From the far side, past the second door, a different sound answered: a shift of weight on the other side of the wall, a soft scrape. Something that might have been the same wolf, close by, or something else in the east cellar — the dark beyond the doorway gave nothing back.

"Alaric?" Halda's voice came down the stair, thinned by stone. "You found it, then? You want the fork-ready?"

The eyes in the dark held. The wolf, whatever it was deciding, had not yet decided.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.awareness {"id":"mon.cwolf","level":"aware"} · fact.asserted {"fact":{"id":"f.t12.m26.d2_2.1","s":"millbrook_root_cellars_east_cellar_occupant","p":"presence","o":"a second unseen creature shifting and scraping beyond the second doorway of the east cellar","since":{"turn":12,"minu… · thread.set {"thread":{"id":"thread.t12.1","text":"Something unseen, perhaps another wolf, shifts and scrapes in the dark east cellar beyond the second doorway","kind":"sign","status":"open","since":{"turn":12,"minute":635},"updated… · fact.asserted {"fact":{"id":"f.t12.m26.d4_4.1","s":"npc.halda_coppersmith","p":"offers_from_stair","o":"calls down from the stair asking if he found it and wants the fork-ready","since":{"turn":12,"minute":635},"until":null,"visibilit… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2744,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store","atName":"Millbrook grain store","focus":null,"missed":[]}
**State:** loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store (Millbrook grain store < Millbrook root cellars beneath her mill, Glassmere countryside) → loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store (Millbrook grain store < Millbrook root cellars beneath her mill, Glassmere countryside); d0 10:35 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["low big-dog head at the shadow's edge, g*[mon.cwolf]"]
**Player's next observation:** the shift behind the second door might be a second wolf, group may be bigger than one

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** *i keep the light on it and edge closer, steps slow along the wall* halda, hold the top till i see it proper
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"open:combat-start","ok":true,"note":"already open: not clicked"}],"looks":null,"problem":null}
*intent:* close in to get line of sight, then fight

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cwolf","sprint":null}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf B (LONG → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** "Watching the top," Halda's voice came back, and then the door above creaked — her settling in where she could see the stair-mouth down over the fork.

He moved along the wall, slow, the staff's light leading him step by step. The wolf's ears showed first: two tips above the bin-lid, black against black, tracking him by sound. Then, as the light swung, the shape behind them came out of the shadow's edge in pieces — a broad skull lowered near the floor, grey and grizzled fur along a back that looked big enough to carry a man a few steps before it quit, ribs showing through winter-poor but plenty of muscle under them. It stood sideways-on among the bins, head turned to keep him in one green eye.

At MEDIUM it held — and he could see it proper now, as he'd said. Big. Bigger than any dog. One ear had a notch through it, old and healed. Its lip sat slack over yellow teeth, not curled back yet, and the breath came out of it in a slow, even pull that was doing its own measuring.

It didn't growl. That was somehow worse. It shifted its weight off its forehand, a small settle onto the haunches, claws spreading on the stone — the posture of something deciding which way a thing would go, not something being driven anywhere.

The light held it in a ring of gold. Between them lay the drag-path and the stained dark of the second door, twenty-some feet of open floor.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.cwolf","band":"MEDIUM","cover":"full"} · scene.entered {"id":"npc.halda_coppersmith","band":null} · entity.updated {"id":"npc.halda_coppersmith","set":{"at":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store"}} · thread.set {"thread":{"id":"thread.t12.1","text":"Something unseen, perhaps another wolf, shifts and scrapes in the dark east cellar beyond the second doorway","kind":"sign","status":"resolved","since":{"turn":12,"minute":635},"upd… · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":635,"text":"Millbrook grain store: {pc}: \"*i keep the light on it and edge closer, steps slow along the wall* halda, hold the top till i see it proper\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2856,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store","atName":"Millbrook grain store","focus":null,"missed":[]}
**State:** loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store (Millbrook grain store < Millbrook root cellars beneath her mill, Glassmere countryside) → loc.glassmere.umland.millbrook_root_cellars_beneath_her_mill_glassmere_countryside.millbrook_grain_store (Millbrook grain store < Millbrook root cellars beneath her mill, Glassmere countryside); d0 10:35 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["low big-dog head at the shadow's edge, g*[mon.cwolf]","Halda Coppersmith[npc.halda_coppersmith]"]
**Player's next observation:** —

