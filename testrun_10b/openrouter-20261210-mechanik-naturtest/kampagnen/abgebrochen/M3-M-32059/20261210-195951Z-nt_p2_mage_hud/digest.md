# Digest 20261210-195951Z-nt_p2_mage_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Select Mage class in creation menu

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
**Player (via text):** I choose Arcane Bolt and Blink as my two skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete character creation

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
**Player (via text):** I walk into Glassmere and head for the Adventurers' Guild to register as a new adventurer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter town and register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head for the Adventurers' Guild"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Glassmere ran alongside a slow stream that smelled of wet stone, and the closer he came to the walls the more the sound of grinding changed — not millstones, but something finer, a high mineral whisper from workshops whose open fronts showed men bent over wheels of spinning crystal. Cut glass hung in racks like pale fruit. A carter with a crate of lens blanks gave Alaric's staff a bored glance and moved on.

Inside the walls the streets climbed gently toward the mere itself, and above the water the great observatory dome caught the morning sun, green-copper and enormous. Lantern poles stood along the waterfront, each strung with small unlit lamps, waiting for some occasion that had not yet come.

The Adventurers' Guild hall stood on a corner two streets back from the water: a broad stone building with tall windows and the emblem worked into a plaque above the door — a sword and a staff crossed behind a plain round shield, bronze on dark green, polished by many hands. Through the open door came the sound of boots, paper, and a woman's voice reading terms aloud to somebody.

Inside it smelled of lamp oil, parchment and old rain. A row of notice boards ran along one wall, papers pinned close together, and a long counter crossed the far end where two clerks worked behind a lattice of ledgers. One, a lean man with ink to the second knuckle and a quill parked behind his ear, finished stamping a slip, slid it across to a dusty man in riding leathers, and looked up at Alaric.

"New face. Registration?" He set a folded form on the counter and squared it with two fingers. "Twenty gold, one time, and it's yours for life — plate and all. Ranks run Novice up to Legend; you'd start at Novice. Don't confuse that with Power Rank — that's a separate measure of what you actually are, F through S. We read it off you, we don't grant it. The plate shows only Guild standing. Now." He tilted his head at the staff across Alaric's back. "What name do I put on the form, and do you want to hear the fee terms plain before you decide?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.feral_dog_on_the_guild_verge","title":"Feral Dog on the Guild Verge","kind":"guild_contract","client":"Adventurers' Guild hall, Glassmere","giver":null,"rank":"Novice","level":1,"qtype":"minor","pay… · quest.created {"quest":{"id":"quest.wolves_worrying_the_flock_at_hollowmere_pastures","title":"Wolves Worrying the Flock at Hollowmere Pastures","kind":"guild_contract","client":"Hollowmere shepherds' fold","giver":null,"rank":"Novice… · quest.created {"quest":{"id":"quest.the_old_tusker_in_corleys_orchard","title":"The Old Tusker in Corley's Orchard","kind":"guild_contract","client":"Corley cider-farm, south of Glassmere","giver":null,"rank":"Novice","level":5,"qtype… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"the Glassmere academy of magic","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.check_the_weir_on_the_merewater","title":"Check the Weir on the Merewater","kind":"guild_contract","client":"the Glassmere millers' guild","giver":null,"rank":"Novice","level":3,"qtype":"minor","pay…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.umland.the_roadside_verge_outside_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[4,7]}]}} · place+ loc.glassmere.umland.corleys_walled_orchard_and_the_scrub_beyond_it (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.corleys_walled_orchard_and_the_scrub_beyond_it","set":{"populations":[{"anchor":"boar","species":"old tusker boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_old_weir_on_the_merewater (site, parent loc.glassmere.umland) · REJECTED answer:schema  · entity+ npc.clerk_glassmere_guild guild clerk lean man, ink to the second knuckle, q… · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · entity.updated {"id":"npc.clerk_glassmere_guild","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere_guil.occupation.56002b2a.t3","s":"npc.clerk_glassmere_guild","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","import…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Alaric. Yes, tell me the fee terms plain before I decide."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the clerk about registration terms before paying the 20 gold fee

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk pulled the quill from behind his ear and squared a second sheet beside the form, tapping the figures as he went.

"Plain, then. Twenty gold, once, at this counter. That buys the plate, the number, and the right to take contracts off that board for the rest of your life — no yearly dues, nothing more to any Guild hall on the continent. What it does not buy: gear, board work, healing, or anyone's rescue. We're a broker and a set of rolls, nothing holier."

He flipped the sheet over.

"The plate itself is stamped steel, palm-sized. Emblem and Guild Rank on the front — Novice for you, that'd be it plain. Name, this hall, your registry number on the back. You lose it, there's a replacement fee — one gold, stamp cost only. You die, we record it, and the plate goes back to your kin or whoever claims it. Some keep the plates of friends. There's a roll of the lost behind the counter for that."

A dusty man in the doorway dripped rain that had already stopped falling and moved past them toward the boards.

"Now, what the fee does not include: reading your Power Rank. That's a separate measurement, done by Guild stone or at a temple, and there's a charge for it — a gold here, some halls do it free with a first contract turn-in. Not this one. You'd want it eventually, since contracts above your rank come with words attached to your health." He set the quill down and slid the form a last half-inch toward Alaric. "And the contract slips themselves cost nothing — the work pays, the Guild takes its cut from the client's side, never from yours."

Behind him, the other clerk stamped something twice without looking up.

"That's the whole of it. Twenty gold today, one gold if you want a rank reading while you're here." He waited, hands flat on the counter. "Sign or don't — but either way I need the counter back before the lunch crowd."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:guild_canon  · REJECTED offer:guild_canon_price  · REJECTED fact:engine_owned_fact  · REJECTED fact:guild_canon  · fact.asserted {"fact":{"id":"f.t4.m8.d2.1","s":"npc.clerk_glassmere_guild","p":"describes_guild_plate","o":"stamped steel, palm-sized, Novice rank, name and hall on back; one gold replacement fee if lost; plate of the dead returned to… · fact.asserted {"fact":{"id":"f.t4.m8.d6_2.1","s":"npc.clerk_glassmere_guild","p":"sets_deadline","o":"needs the counter back before the lunch crowd","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"… · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Alaric. Yes, tell me the fee terms plain before I decide.\"\"","who":["pc"],"about":["npc.clerk_glassmere_guild"],"… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10076,"repaired":false,"deltas":7,"rejected":5}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** "Then sign me up, please — twenty gold for the registration, and I'll take the rank reading for one gold more."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay 21 gold: register and get Power Rank reading

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"price_evidence":null,"party_words":null,"agreed_gold":null,"quote":"Then sign me up, please — twenty gold for the registration"},{"seq":2,"type":"buy","what":"a rank reading","from":"npc.clerk_glassmere_guild","qty":null,"max_gold":1,"any_price":false,"price_evidence":{"basis":"total","quote":"one gold"},"quote":"I'll take the rank reading for one gold more"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold for the registration"},"quote":"Then sign me up, please — twenty gold for the registration"},{"seq":2,"type":"buy","what":"a rank reading","from":"npc.clerk_glassmere_guild","qty":null,"max_gold":1,"any_price":false,"price_evidence":{"basis":"total","quote":"one gold"},…
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it. / 2. BUYS — a rank reading if the price is at most 1 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** The clerk took the quill back, watched Alaric sign, and drew the form over to blot it.

"Pleasure. Alaric, one name, no house — that's fine, half the board is." He counted out the receipt against a ledger page with a fingertip, then took the twenty gold piece by piece where Alaric laid it out, tapping each coin twice on the wood before it vanished into a drawer. "Twenty, counted. And your plate."

He turned, ran the drawer open, and came back with a palm of dark steel in one hand and a faceted crystal the size of a fist in the other, the crystal on a short brass stem. He set the plate down first, then set the crystal beside it.

"Both hands on the stone, plain grip. It only reads — it doesn't judge."

The crystal grew faintly warm under Alaric's palms, and a thread of pale light turned through it once, low and steady, settling in its base without rising. The clerk glanced at it and gave a small nod, as if confirming a guess he'd made back at the door.

"F. Nothing to be ashamed of at a start — everyone's F or thereabouts when the stone first meets them. It climbs with you." He pushed the plate across. It was stamped with the crossed sword and staff in bronze, the word NOVICE cut plain beneath the shield; the back carried his name in the clerk's tidy hand, GLASSMERE, and a registry number in a smaller, tighter script. "That's yours for life. Down one flight and to the left is the measuring stone if you ever want a second opinion from the temple reading, and the contract boards are along that wall — Novice notices at the end nearest the door. Nobody touches the board but members, and you're one now."

He pulled the crystal back to his side of the counter and folded his hands over it.

"The rank reading's one gold." He held out his palm.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · REJECTED offer:guild_canon_price  · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Then sign me up, please — twenty gold for the registration, and I'll take the rank reading for one gold more.\"\""… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2548,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["NOT BOUGHT — a rank reading: the seller's price was not recorded (the Guild's fees and documents are the engine's canon, not an ordinary offer). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** The engine did not book the reading as part of the registration purchase; the clerk is present and quoted one gold, so paying him directly now.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I place one gold coin in the clerk's palm for the rank reading.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the clerk the 1 gold fee for the rank reading

**Plan:** [[{"seq":1,"type":"pay","to":"npc.clerk_glassmere_guild","amount_gold":1,"for":"the rank reading","money":{"quote":"one gold coin"},"recipient_quote":null,"quote":"I place one gold coin in the clerk's palm for the rank reading"}]]
**Engine lines to narrator:** 1. NOT PAID — payment card dec.pay.t6.1: pay the guild clerk 1 gold for the rank reading. Wallet 30 gold → 29 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t6.1", sent on its own, pays exactly this; words do not.

**Narrator:** The coin came out of Alaric's pouch and lay on his palm, and the clerk looked at it without reaching for it.

"Right — before anything goes in that hand." He raised a finger toward the crystal at his side. "The reading's one gold. Stone takes your measure, light shows the band, I tell you the letter and mark it in the register beside your number if you want it marked. Half a minute's work, no more. That one gold buys the telling and the entry, nothing else — it's not a deposit, not a fee against tomorrow, and the reading doesn't make the rank climb any faster."

Behind the lattice, the other clerk looked up for the first time and shook her head faintly at the first clerk, who ignored it.

"So — one gold for the reading." He nodded at the coin in Alaric's palm. "If that's what you meant by taking it, put it here and I'll have you measured before the lunch crowd comes down on us. If you'd rather keep the coin and read it at the temple or the stone downstairs another day, that's fine too. Your call."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I place one gold coin in the clerk's palm for the rank reading.\"","who":["pc"],"about":["npc.clerk_glassmere_guild"… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8330,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: system)
**Player (via text):** #pay dec.pay.t6.1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the clerk's confirmed 1-gold fee for the rank reading

**System panels:** [SYSTEM // PAY]
PAID — 1 gold to the guild clerk for the rank reading (card dec.pay.t6.1). Wallet 30 gold → 29 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
PAID — 1 gold to the guild clerk for the rank reading (card dec.pay.t6.1). Wallet 30 gold → 29 gold.
```

**Extraction:** null
**P events:** coin pc -1 · transaction.completed {"to":"npc.clerk_glassmere_guild","gold":1,"for":"the rank reading","decision":"dec.pay.t6.1","native":true}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 29 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** Rank reading paid and completed; registration plate received. HUD is stale (still 09:15, older wallet).

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** Thanking the clerk, I take my plate and walk over to the Novice contract board to see what notices are posted.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Look for a suitable novice contract on the board

**Plan:** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":null,"quote":"I take my plate"},{"seq":2,"type":"go","to":{"scene":"the Novice contract board"},"quote":"walk over to the Novice contract board"},{"seq":3,"type":"board.read","rank":null,"quote":"to see what notices are posted"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. MOVES — to the Novice contract board, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step. / 3. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — auth…

**Narrator:** The coin crossed the counter and the clerk closed his hand around it without ceremony, dropping it into the drawer with the rest. "Measured already, so we'll just mark it." The nib scratched twice in the register — the letter F beside the fresh number — and he was done with Alaric before the ink dried, turning his attention to the dusty man, who had come up wanting a lost-plate replacement and had a strong opinion about the fee.

Alaric took the plate. It sat flat and cool in his palm, heavier than it looked, the bronze emblem catching the lamplight.

The Novice board stood at the end of the wall, nearest the door, and it was busy the way a well-used thing is busy: papers layered three deep, older notices gone brown at the corners beneath the morning's fresh slips. A pair of young adventurers — a woman with a woodcutter's axe on her back and a round-faced boy arguing for a contract he clearly hadn't read — stood before it, and Alaric let them have the middle while he worked down from the end.

The fresh slips numbered five. The first offered thirty gold for a feral dog on the roadside verge, which the client had left as the Guild itself, meaning nobody in particular had wanted to pay a messenger to deal with it. The second and third were proper farm work — wolves at a shepherds' fold out at Hollowmere, four of them, and a boar walled up in a cider orchard south of the city — both paying well past a hundred gold, both marked plainly enough in the shepherds' and farmer's own hands with the sort of figures that made the boy beside him go quiet when he finally read them. The fourth sent him underground: level 1 of Glimmerdeep Grotto, the crystal caverns a morning north of the city, fifty gold from the academy of magic that owned the cleft. The last wasn't a hunt at all — the millers' guild wanted someone to walk up the Merewater to the old weir and see it with their own eyes, since the spring melt had come early and no word had come down.

"Taking one?" The woman with the axe had drifted over, arms crossed, reading over his shoulder without asking. "Or just learning what the word 'Novice' buys these days?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere_guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":7,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.feral_dog_on_the_guild_verge","quest.wolves_worrying_the_flock_at_hollowmere_pastures","quest.the_old_tusker_in_corleys_orchard","quest.clear_glimmerdeep_grott…
**World events:** place.updated {"id":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Feral Dog on the Guild Verge","turn":7,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolves Worrying the Flock at Hollowmere Pastures","tu… · place.updated {"id":"loc.glassmere.umland.corleys_walled_orchard_and_the_scrub_beyond_it","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Old Tusker in Corley's Orchard","turn":7,"minute… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, Level 1","turn":7,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_old_weir_on_the_merewater","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Check the Weir on the Merewater","turn":7,"minute":555}} · entity+ npc.woodaxe_woman adventurer young woman with a woodcutter's axe on … · scene.entered {"id":"npc.woodaxe_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_woodaxe_woman.occupation.83ebd12b.t7","s":"npc.woodaxe_woman","p":"occupation","o":"adventurer","since":{"turn":7,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · R…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:20; gold 29 hp 80 xp 0 lvl 1 → gold 29 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]","adventurer[npc.woodaxe_woman]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via mixed):** "Looking, mostly — the feral dog on the verge seems the right size for a first job." I take the Feral Dog contract slip and accept it.
*HUD:* {"steps":[{"step":"quest:quest.feral_dog_on_the_guild_verge","ok":true}],"looks":null,"problem":null}
*intent:* Accept the level-1 feral dog contract from the board

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.feral_dog_on_the_guild_verge","quote":"I take the Feral Dog contract slip and accept it."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Feral Dog on the Guild Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown dog kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's feral dog at the roadside verge outside Glassmere is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Good pick," the woman said, and meant it or didn't — hard to tell with the arms still crossed. "Dog's a dog. Go before it wanders off and eats somebody's goat."

The slip went back to the counter with Alaric, and the clerk was still working through the dustman's grievance, but he saw the paper coming and held a hand out for it. He glanced at the notice, ran the nib along the ledger to the fresh line, and wrote beneath his registry number.

"Feral dog, verge road. Thirty gold on closing." A stamp came down on the slip's corner, black wax-dye, the crossed sword and staff. He blew on it once and handed it back. "That's your copy now — keep it on you. The seal turns to READY when the work's done; you bring it back to any desk in this hall, or another branch if you wander, and the thirty pays out against it. No trophies, no head to haul. The dog dying in a fair fight somewhere in the countryside does the job — the verge in the notice is only where the fellow who complained saw it. Might still be there. Might have moved on. Dogs do."

He was already turning back to the dustman, who had begun the fee argument a second time from the beginning.

"Sir, the replacement fee is one gold. It's been one gold since before you had a plate to lose."

The slip was stiff paper, the size of two spread hands, the notice's clumsy handwriting telling of a brown dog, big as a yearling wolf, that had learned to dodge the carters and taken to the verge grass along the north road. Under it, in the Guild's own plainer hand: thirty gold, Novice rank, proof per seal.

Outside the hall door, Glassmere was going about its morning — carts on the cobbles, a smith two streets over already ringing, and the north road running out past the walls toward green country with a morning's worth of daylight left on it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.feral_dog_on_the_guild_verge","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.feral_dog_on_the_guild_verge","name":"Guild contract slip: Feral Dog on the Guild Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["qu…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.feral_dog_on_the_guild_verge","s":"pc","p":"accepted_contract","o":"Feral Dog on the Guild Verge","since":{"turn":8,"minute":560},"until":null,"visibility":"public","importance":0.7,"ha… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.feral_dog_on_the_guild_verge","stance":"knows","source":"witnessed","turn":8,"minute":560} · knowledge.gained {"who":"npc.woodaxe_woman","about":"f.pc.accepted.quest.feral_dog_on_the_guild_verge","stance":"knows","source":"witnessed","turn":8,"minute":560} · REJECTED fact:engine_owned_fact  · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t8.m18.ep","turn":8,"minute":560,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Looking, mostly — the feral dog on the verge seems the right size for a first job.\" I take the Feral Dog contract… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3337,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:20 → d0 09:20; gold 29 hp 80 xp 0 lvl 1 → gold 29 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]","adventurer[npc.woodaxe_woman]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I head out the north road toward the verge, keeping an eye on the grass for the feral dog.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel north to hunt the feral dog

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","quote":"I head out the north road toward the verge"}]]
**Engine lines to narrator:** 1. GOES — to the roadside verge outside Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The north road left Glassmere through the same gate the carts used, and the city fell behind him in stages — first the smell of bread from the morning ovens, then the sound of the smith, then just the wind coming off the fields.

It was good walking. The road was packed dirt and old stone, dry from days without rain, and the verges on either side were long grass gone to seed, with drainage ditches between them and the hedgerows beyond. A cart passed him inside the first hour, the carter giving a staff-carrying young man in robes a flat look and nothing else, and thereafter the road belonged to crows and the far-off shapes of sheep on a hillside. Once, in the ditch grass, something small moved — a vole or a shrew, gone before it mattered — and once a plank by the roadside said WATERING TWICE DAILY, which was not true, as there was no well in sight.

The dog sign came slowly. A quarter-mile of verge with a scatter of hoof-sized divots in the soft earth of the ditch bank — deep-set, narrow, spaced like something trotting — and then a dead ewe's worth of nothing. Nearer the stretch the notice had named, the sign stopped being shy: grass pressed flat in a body-shaped hollow where something had slept off the dew, and beside it two pale droppings with fur in them, still fresh enough to smell faintly of it. Something had been living out here, and not long ago.

The verge itself ran alongside a long field of young barley, the hedge between them broken in one place by a gap worn down to bare dirt. From the road, the grass in front of the gap held the hollow again — used more than once.

The brown dog stood at the edge of the barley field, sixty paces off down the gap, head up.

It was big as the notice had said — a yearling's frame stretched over a grown dog's shoulders, ribs just showing under dull brown fur, one ear bent. It had come out of the hedge gap without a sound and now it looked at him the way wolves look: not curious, not afraid. Taking his measure. The wind was at his back, which meant it already knew he was there, and it had come anyway.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_glassmere_guild","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.woodaxe_woman","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_roadside_verge_outside_glassmere · place.updated {"id":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","set":{"known":"visited","visited":{"turn":9,"minute":560}}} · time +60 (travel) · entity+ mon.crferal_dog_verge big yearling frame, dull brown fur, one  cr.feral_… · scene.entered {"id":"mon.crferal_dog_verge","band":null} · entity.updated {"id":"mon.crferal_dog_verge","set":{"habitat":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","life_stage":"adult","population":"loc.glassmere.umland.the_roadside_verge_outside_glassmere#feral dog"}} · entity.updated {"id":"mon.crferal_dog_verge","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{… · scene.position {"id":"mon.crferal_dog_verge","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.crferal_dog_verge","level":"aware"} · fact.asserted {"fact":{"id":"f.t9.m20.d5_4.1","s":"mon.crferal_dog_verge","p":"is_near","o":"the hedge gap between the verge and the barley field outside Glassmere","since":{"turn":9,"minute":620},"until":null,"visibility":"public","i… · thread.set {"thread":{"id":"thread.t9.1","text":"The feral dog of the roadside verge has emerged from…
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","atName":"the roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_roadside_verge_outside_glassmere (the roadside verge outside Glassmere < Glassmere countryside); d0 09:20 → d0 10:20; gold 29 hp 80 xp 0 lvl 1 → gold 29 hp 80 xp 0 lvl 1; present ["big yearling frame, dull brown fur, one *[mon.crferal_dog_verge]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I step closer and cast Arcane Bolt at the dog.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.crferal_dog_verge","action:skill:mage.arcane_bolt"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.crferal_dog_verge","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Feral Brown Dog A is at LONG; Arcane Bolt reaches ME…
*intent:* Step into MEDIUM range and attack with Arcane Bolt

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crferal_dog_verge","sprint":null,"quote":"I step closer"},{"seq":2,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crferal_dog_verge","quote":"cast Arcane Bolt at the dog"}]]
**Engine lines to narrator:** 

**Narrator:** He stepped into the verge grass, and the dog came to him.

No warning, no snarl — it simply broke from the field's edge at a run, low and hard off its haunches, closing the sixty paces down the gap with two stretching strides. Bait-lunge, or a test, or it had already decided what he was. Then it was in front of him, close enough to smell the barley and the old fur on its breath, and there was no more room to think about ranges.

The staff came up. Light gathered at the head in a heartbeat's worth of blue-white and left as a bolt, and it caught the dog square in the chest as its forefeet came down to turn. The sound was worse than the throw had been — a thump and a rip of mana at once — and the dog's legs quit underneath it. It rolled once into the flattened grass, the bent ear ending in the dirt, and did not get up. Afterward only the wind moved the field.

He stood over it a while. Thirty gold's worth of dead dog, ribs showing, ribs now still.

The Guild seal on the slip would carry whatever it carried; the clerk had said the dying did the job. Loot had come with the kill in that quick way the pouch took things — a pelt, two fangs, gone below before he had worked out whether he'd want them.

The verge was quiet again. Somewhere south, the barley field went on being a barley field, and up the north road Glassmere waited with its counter and its lunch crowd.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t10","phase":"ACTIVE","round":2,"order":["mon.crferal_dog_verge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":… · resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.crferal_dog_verge","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Feral Brown Dog A 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:mage.arcane_bolt"} · encounter.ended {"id":"enc.t10","summary":{"defeated":["mon.crferal_dog_verge"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":1… · object.created {"object":{"id":"obj.loot.feral_brown_dog.pelt.f","name":"F-Rank Feral Brown Dog Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loo… · object.created {"object":{"id":"obj.loot.feral_brown_dog.fang.f","name":"F-Rank Feral Brown Dog Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"loo… · quest.ready {"id":"quest.feral_dog_on_the_guild_verge","note":"The feral dog is dead at the verge, felled…
**World events:** fact.asserted {"fact":{"id":"f.mon.crferal_dog_verge.status.t10","s":"mon.crferal_dog_verge","p":"status","o":"dead","since":{"turn":10,"minute":620},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"en… · knowledge.gained {"who":"pc","about":"f.mon.crferal_dog_verge.status.t10","stance":"knows","source":"witnessed","turn":10,"minute":620} · memory.recorded {"memory":{"id":"m.enc.t10","turn":10,"minute":620,"text":"Fight at the roadside verge outside Glassmere: {pc} (Arcane Bolt) vs the big yearling frame, dull brown fur, one  — killed.","who":["pc","mon.crferal_dog_verge"]… · entity.updated {"id":"mon.crferal_dog_verge","set":{"looted":"enc.t10"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1385,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_roadside_verge_outside_glassmere","atName":"the roadside verge outside Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_outside_glassmere (the roadside verge outside Glassmere < Glassmere countryside) → loc.glassmere.umland.the_roadside_verge_outside_glassmere (the roadside verge outside Glassmere < Glassmere countryside); d0 10:20 → d0 10:20; gold 29 hp 80 xp 0 lvl 1 → gold 29 hp 80 xp 60 lvl 1; present ["big yearling frame, dull brown fur, one *[mon.crferal_dog_verge dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** The dog is down. I wipe my staff clean and head back down the north road to the Guild hall to turn in the feral dog contract.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return to Guild hall to turn in the READY feral dog contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"head back down the north road to the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.feral_dog_on_the_guild_verge","partial":null,"quote":"to turn in the feral dog contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Feral Dog on the Guild Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 59 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The walk back was quicker for being downhill and downhill in mood both. The verge sign passed on his left, the flat sleeping-hollow, the droppings, the divots in the ditch bank — all of it just countryside now — and Glassmere's walls came up out of the haze with carts queuing at the gate and the noon bells a way off yet.

The Guild hall had filled since morning. Two men argued quietly over a map by the wall, a boy in academy grey waited his turn with a sealed letter gripped in both fists, and the woodcutter woman was back,斧 slung, eating an apple by the board and studying the notices between bites.

At the counter, the clerk took the slip, and whatever was in the seal he read first, before anything else. The dye had turned — the black had gone to a dull green-brown sheen, READY written in the Guild's own looping shorthand. He looked from the seal to Alaric once, and the look was the whole conversation: quicker than expected, out of a Novice.

"It closed clean." A second stamp, a line in the ledger, the slip marked and returned with a flourish of the nib. "Thirty gold, contract closed. Any desk in any hall will confirm it if anyone asks — the roll's shared."

The coin came across the counter in a counted stack, and it was real weight — a purse that had run down to nothing was full again and then some.

"Feral Dog on the Guild Verge," he said, half to himself, writing the closing line. "That's one for the roll. The board's still got the wolves at Hollowmere, the old tusker, the Glimmerdeep cull, and the weir check, if you're hungry for more before the day's out."

Behind him, the woodcutter woman crunched her apple and said nothing, and the boy with the letter was called forward at last.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":3600} · coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Feral Dog on the Guild Verge","quest":"quest.feral_dog_on_the_guild_verge","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Feral Dog on the Guild Verge","quest":"quest.feral_dog_on_the_guild_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.feral_dog_on_the_guild_verge","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.feral_dog_on_the_guild_verge","s":"pc","p":"completed_contract","o":"Feral Dog on the Guild Verge","since":{"turn":11,"minute":680},"until":null,"visibility":"public","importance":0.7,… · scene.entered {"id":"npc.clerk_glassmere_guild","band":null} · scene.entered {"id":"npc.woodaxe_woman","band":null} · scene.awareness {"id":"npc.clerk_glassmere_guild","level":"aware"} · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.completed.quest.feral_dog_on_the_guild_verge","stance":"knows","source":"witnessed","turn":11,"minute":680} · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"The dog is down. I wipe my staff clean and head back down the north road to the Guild hall to turn in the feral do… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3305,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_roadside_verge_outside_glassmere (the roadside verge outside Glassmere < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:20 → d0 11:20; gold 29 hp 80 xp 60 lvl 1 → gold 59 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]","adventurer[npc.woodaxe_woman]"]
**Player's next observation:** HUD shows Level 2 and 5 free points; HUD MP 65/72 differs from last engine result 62/72 — engine result is authoritative.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I have 5 free attribute points — I assign them with #assign INT 2 WIL 2 VIT 1.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend free stat points, then consider the next contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The hall went on around him while he stood at the counter's end, purse warm at his hip. The clerk worked through the boy's letter — broke the seal, read it, read it again, and called over one of the map men to witness whatever a boy's first Guild letter needed witnessing for. The woodcutter woman finished her apple and finally reached past Alaric to tap a notice on the board, unpicking one of the lower slips from its nail.

Numbers were easier than talking: he turned two of the new points into the study that made bolts fly cleaner, two into the stubbornness that kept a hand steady when something charged, and left the last to the body, which had taken a knock on the verge and would take more later. The shift settled somewhere behind his eyes, less a feeling than a certainty, like a scale that had been slightly off finally balancing.

He flexed his fingers around the staff. Same staff. Same hands. Sharper somehow.

"Right," the clerk said to the boy, sending him off with the witnessed letter and a debt of four gold, then looked up and caught Alaric still loitering. Not unkindly. "Board's that way if you're staying hungry, and the door's that way if you're not. Either suits me, but the lunch crowd arrives with the bell."

The woodcutter woman glanced over her shoulder at him — one quick read of the robes, the plate, the full purse — and went back to her slip without a word, tucking it into her belt and heading for the door, boots loud on the stone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.woodaxe_woman"} · entity.updated {"id":"npc.woodaxe_woman","set":{"at":"loc.glassmere.guild_hall","away":{"where":null,"since":680}}} · REJECTED fact:anchor_value  · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I have 5 free attribute points — I assign them with #assign INT 2 WIL 2 VIT 1.\"","who":["pc"],"about":["npc.clerk… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2899,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:20; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** Status bar still shows 5 free points and MP 65/72 after my #assign — the previous engine result seems not to have registered it.

## Turn 14 (chat 27/28, reply: system)
**Player (via text):** #assign INT 2 WIL 2 VIT 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Re-assign the 5 free stat points, as the HUD still shows them unspent

**System panels:** [SYSTEM // ASSIGN]
INT +2 -> 8
WIL +2 -> 8
VIT +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +2 -> 8
WIL +2 -> 8
VIT +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":1}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:20; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** Stat points confirmed spent; HP 80/90, MP 65/96 still below full — may need rest or meal later.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I take the wolves at Hollowmere contract from the board — a pack count hunt suits my magic better than a tusker.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the Hollowmere wolves contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.wolves_worrying_the_flock_at_hollowmere_pastures","quote":"I take the wolves at Hollowmere contract from the board"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Wolves Worrying the Flock at Hollowmere Pastures" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown wolf kind, level 4+, killed in his fights anywhere in Glassmere countryside; the notice's grey wolf at the pasture-lands and wood-edge of Hollowmere is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (120 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The wolves' slip came off its nail with a dry click of the seal wax, and Alaric carried it to the counter before the lunch bell could find him mid-queue. The clerk had it over the ledger in a moment — the practiced flick of the eyes, down the terms, back up.

"Hollowmere Pastures," he read. "Sheep concern. The fold-holder's been losing lambs at the wood edge since the frost broke, and the flock's been moved twice already." A line in the ledger, a second stamp, and the slip came back across the counter with its seal gone to that same READY sheen — except this one wasn't done with him yet. Four grown wolves, the paper said, in its plain way, wherever in the countryside he actually met them; Hollowmere was only where the losses had led.

"One hundred twenty on closing," the clerk said, matching what the slip named. "Paid at a desk like the last one." He paused, pen still in hand. "Wolves aren't dogs, mind. They learn a fold's hours and they learn what a man does every night, and they're patient about both. Fellows go out expecting a dog fight and get something with a memory instead." Not a warning, quite. More the tone of a man ticking a box he'd seen others miss.

The hall around them was filling properly now — the bell had rung somewhere in the town, and the doorway let in a draft of noise and roasting-grease smell from whatever place fed the lunch crowd. Two newer adventurers were reading the board where the wolves' notice had hung, one of them pointing at the gap it left.

"They'll take the tusker, likely," the clerk said, following the glance. "Good luck to them." He squared the ledger and looked up. "That's you logged and yours. The counter's free by the bell."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.wolves_worrying_the_flock_at_hollowmere_pastures","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.wolves_worrying_the_flock_at_hollowmere_pastures","name":"Guild contract slip: Wolves Worrying the Flock at Hollowmere Pastures","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"en…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.wolves_worrying_the_flock_at_hollowmere_pastures","s":"pc","p":"accepted_contract","o":"Wolves Worrying the Flock at Hollowmere Pastures","since":{"turn":13,"minute":680},"until":null,"… · knowledge.gained {"who":"npc.clerk_glassmere_guild","about":"f.pc.accepted.quest.wolves_worrying_the_flock_at_hollowmere_pastures","stance":"knows","source":"witnessed","turn":13,"minute":680} · memory.recorded {"memory":{"id":"m.t13.m30.ep","turn":13,"minute":680,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the wolves at Hollowmere contract from the board — a pack count hunt suits my magic better than a tusker.\"… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3356,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:20 → d0 11:20; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_glassmere_guild home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I set out from the Guild and travel to Hollowmere Pastures to hunt the wolves worrying the flock.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the Hollowmere contract area

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","quote":"I set out from the Guild and travel to Hollowmere Pastures to hunt the wolves worrying the flock."}]]
**Engine lines to narrator:** 1. GOES — to the pasture-lands and wood-edge of Hollowmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gate let him out with the noon traffic — carters, a drover's two boys and their sticks, a tinker with pots chiming on his back — and the north road unrolled under a high, thin overcast that kept the day mild. The verge where he'd killed the dog slid past on his left inside the first quarter-hour, the churned ditch-grass already drying to the color of straw. Nobody had moved the body yet. He didn't look twice.

The road bent northwest past milestone country, barley giving way to older pasture, drystone walls replacing hedges. At about the halfway mark, where the road topped a rise and dropped toward a stone bridge, he passed a place where the grass on the south verge lay pressed flat in a long swath, as if something heavy had been dragged off the road and back up the bank toward a gap in the wall — weeks ago, by the look of it, the stems yellow and dead where they'd broken. A dead ewe hauled off a cart, perhaps, or a lamb carried not to the fold but from it. The bridge waited, and the road went on, and he went with it.

Hollowmere announced itself by smell before sight: sheep, woolfat and dung, a whole hillside of it. The pasture-lands opened below the road in long wet meadows bounded by the wood — dark oak and birch, leafing green now — and a fold of hurdles stood near the meadow's far corner with perhaps two hundred sheep packed around it. A dog on a chain barked twice and gave up. Nearer at hand, a man was mending a hurdle rail with wire, hammer hanging loose in his hand, and he had stopped working to look at Alaric coming down the track — robes, staff, and a stranger, in that order.

"You'll be from the Guild, then," the man called across the fence, wire still looped around the post. "Or I hope so, for both our sakes."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":70,"why":"travel","fraction":2400}
**World events:** moved → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere · place.updated {"id":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","set":{"known":"visited","visited":{"turn":14,"minute":680}}} · time +60 (travel) · entity+ npc.shepherd_hollowmere shepherd stocky farmhand mending a hurdle rail wi · scene.entered {"id":"npc.shepherd_hollowmere","band":null} · fact.asserted {"fact":{"id":"f.npc_shepherd_hollowmere.occupation.47714aa5.t14","s":"npc.shepherd_hollowmere","p":"occupation","o":"shepherd","since":{"turn":14,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":… · thread.set {"thread":{"id":"thread.t14.1","text":"A long swath of pressed grass on the south verge by the stone bridge, halfway along the road, as if something heavy was dragged off the road up the bank through a wall gap — weeks o… · fact.asserted {"fact":{"id":"f.t14.m32.d6_3.1","s":"npc.shepherd_hollowmere","p":"occupation","o":"shepherd mending hurdles at Hollowmere","since":{"turn":14,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":fal… · knowledge.gained {"who":"npc.shepherd_hollowmere","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":14,"minute":740} · memory.recorded {"memory":{"id":"m.t14.seen.npc.shepherd_hollowmere","turn":14,"minute":740,"text":"first saw {pc} at the pasture-lands and wood-edge of Hollowmere","who":["npc.shepherd_hollowmere","pc"],"witnesses":["npc.shepherd_hollo… · memory.recorde…
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","atName":"the pasture-lands and wood-edge of Hollowmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside); d0 11:20 → d0 12:20; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present ["shepherd[npc.shepherd_hollowmere]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I greet the shepherd. "I'm Alaric, from the Guild — I've come about the wolves taking your lambs. What can you tell me about where and when they've been hitting the fold?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Talk to the shepherd about the wolf problem

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Alaric, is it." The shepherd came along the rail to a gate, wire looped over one shoulder, and looked him up and down once with the frank arithmetic of a man hiring. "Young for it. Well — the Guild sent what it sent." He unlatched the gate with his free hand. "You'll want to see the corner, then. Come on, it's not far, and I'll talk while we walk."

He led along the field edge toward the far corner where the fold huddled against the wood, boots squelching in the wet grass. The dog on its chain raised its head, decided against barking again.

"First hit was three weeks back, near enough, just after the frost broke." He nodded at a low spot ahead where a section of hedge had been broken inward, thick stems snapped and splayed toward the pasture. "There, or near enough. Took two lambs in one night. Didn't eat them there — dragged them through and into the trees, found the wool and a few bones thirty paces in. Second time six nights later, same corner. Third time we moved the flock to the east end of the meadow, thought we'd fooled them." He snorted. "Nine days later they hit the new corner. Same trick — broke in, took lambs, carried them off to eat in the wood where it's safe."

The fold's near hurdles came into view, and the smell of the packed sheep thickened. "They come after full dark. Somewhere between second and fourth watch, my boy thought he heard one night, but he's not sure and I wasn't there. They've never shown themselves in daylight, not once, and I've been watching since the second hit — I sit up some nights with a lantern and they know it. They know it," he repeated, with a flatness that had real respect in it. "They'll not come while a man sits the fold with a light. Sit three nights without one, though, and I'd not fancy the odds of the fourth."

He stopped at the broken hedge section, wire still over his shoulder, and looked at Alaric properly. "I can't mend this and guard the fold both, and the master won't pay for men every night. Four of them, the huntsman reckoned, from the tracks — grown ones, big tracks, not a lazing pair. So. That's the shape of it. What's your way of going at a thing like that, then? I've seen mages sit a fold with wards …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** knowledge.gained {"who":"npc.shepherd_hollowmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":15,"minute":740} · scene.awareness {"id":"npc.shepherd_hollowmere","level":"aware"} · entity+ mon.crefold_dog chained dog at the fold, raised its head cre.fold_… · scene.entered {"id":"mon.crefold_dog","band":null} · entity.updated {"id":"mon.crefold_dog","set":{"habitat":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","life_stage":"adult"}} · entity.updated {"id":"mon.crefold_dog","set":{"threat":false}} · entity.updated {"id":"mon.crefold_dog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage_… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t15.m34.ep","turn":15,"minute":750,"text":"the pasture-lands and wood-edge of Hollowmere: {pc}: \"I greet the shepherd. \"I'm Alaric, from the Guild — I've come about the wolves taking your lambs. What… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3490,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","atName":"the pasture-lands and wood-edge of Hollowmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside); d0 12:20 → d0 12:30; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present ["shepherd[npc.shepherd_hollowmere]","chained dog at the fold, raised its head*[mon.crefold_dog]"]
**Player's next observation:** A threat note places the feral dog I killed earlier now watching me from the hedge gap — odd, since I left it dead on the verge; also HUD still lists the feral dog quest as acceptable.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** "I'd rather not gamble on a fourth night. Show me where they drag the lambs into the wood — I'd like to see the tracks and maybe find where they eat. If they've a den nearby, I'd sooner face them on my terms than wait in the dark. Meanwhile, mend your hedge; I'll keep an eye on the treeline."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the shepherd to show the drag trail into the wood and propose tracking the wolves' eating spot

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the treeline for wolves, watching while the shepherd mends","minutes":null,"until":null,"quote":"I'll keep an eye on the treeline"}]]
**Engine lines to narrator:** 1. SEARCHES the treeline for wolves, watching while the shepherd mends for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 22) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** "Good," the shepherd said, and meant it. "I'll be at the hedge corner if you want me. Minding the treeline's more use than minding me." He left the wire looped on a post and went off along the fold, and the dog on its chain watched them both with its ears half up.

Alaric stood a few paces out from the broken hedge section and let the wood come into focus the way a man learns any room — not staring at any one thing, but taking the whole dark edge of it in. Leafing birch, oak shadow, the litter of last year's bracken along the first rank of trunks. Sheep noise behind him, wind in the new leaves, and under that, for a while, nothing that wanted finding.

Then the lead found him the honest way: movement, low and far, maybe two hundred paces down the treeline from the broken hedge. A shape crossing one of the firebreak rides inside the wood's edge — grey-flanked, heavy through the shoulder, moving with that unhurried purpose that no dog has. It stopped where a deer path met the ride, put its nose down, and then did something worse than lurk: it looked out. Straight across the open pasture, past the flock, past the hurdles, and for a beat — a man could believe — past him. Then it turned and went up the ride, away from the fold, deeper toward a denser stand of oaks maybe three hundred paces in, and the green closed behind it.

One. Grown, and moving like it owned the ground, and heading away from where the sheep were, in daylight, which the shepherd had sworn they never showed themselves in. Not stalking the fold at all — more like going home the long way. The direction it had taken climbed toward that stand of oaks, and between here and there the firebreak rides made a plain line a man could follow on his own terms, in his own light, with a hundred and twenty gold waiting at the end of four dead wolves instead of a dark wait and a gamble.

Behind him the little ring of the shepherd's hammer started up at the hedge corner, steady as a heartbeat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the treeline for wolves, watching while the shepherd mends","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":22,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.glassmere.um…
**World events:** entity+ mon.monwolf_lead_hollowmere grey-flanked, heavy through the shoulder mon.wolf_… · entity.updated {"id":"mon.monwolf_lead_hollowmere","set":{"habitat":null,"life_stage":"adult"}} · place+ loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (site, parent loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere) · place.updated {"id":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","set":{},"report":{"by":null,"how":"seen","where":null,"turn":16,"minute":750}} · scene.left {"id":"npc.shepherd_hollowmere"} · entity.updated {"id":"npc.shepherd_hollowmere","set":{"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","away":{"where":null,"since":750}}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t9.1","text":"The feral dog of the roadside verge watches — now superseded by the wolf sighting: a grown grey wolf uses the firebreak rides by day, heading toward the dense oak stand","kind":"thre… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t16.m36.ep","turn":16,"minute":765,"text":"the pasture-lands and wood-edge of Hollowmere: {pc}: \"\"I'd rather not gamble on a fourth night. Show me where they drag the lambs into the wood — I'd like t… · pulse.outcome {"v":2,"turn":16,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objec…
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","atName":"the pasture-lands and wood-edge of Hollowmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside); d0 12:30 → d0 12:45; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present ["chained dog at the fold, raised its head*[mon.crefold_dog]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** I follow the firebreak rides toward the dense oak stand where the wolf headed, moving carefully and keeping my eyes open for tracks or a den.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Track the wolf toward its den in daylight

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","manner":{"kind":"stealth","scope":"action"},"quote":"I follow the firebreak rides toward the dense oak stand where the wolf headed"},{"seq":2,"type":"activity","kind":"search","what":"tracks or a den","minutes":null,"until":null,"quote":"keeping my eyes open for tracks or a den"}]]
**Engine lines to narrator:** 1. GOES — to denser stand of oaks: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES tracks or a den for a while at denser stand of oaks, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 90) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","events":[{"t":"check.recorded","d":{"what":"tracks or a den","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":90,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","focus":["tracks","den"],"found":null,"sig":""}}]}]

**Narrator:** The firebreak rides ran straight enough under the new leaf, but the going was soft where the cutters had dragged brush — bracken stalks catching his ankles, mud sucking at the seams of his boots — and he kept off the bare ride-center anyway, walking the grass margin where the fern had flattened and would not spring back. The wood was louder inside than it had looked from the pasture. Wood pigeons clattering out of the oaks when his shadow crossed them, a woodpecker working somewhere upslope, and the wind moving through a million new leaves with a sound like water. He passed one of the dragged-lamb bones at the edge of a ride — a split femur, yellow, weeks old and gnawed clean — and left it where it lay; the wolves had eaten here, once, but old meals do not point home.

The stand of oaks announced itself by darkness. The trees were older there, thicker through the middle, and their crowns met so close that the ground under them stayed wet and cold and green-dark at midday. Root plates stood up like shoulders where storms had rocked them. Somewhere in that gloom, by every reasonable reckoning, the grey shape he'd watched had gone to ground — and yet.

He gave it an honest quarter-hour. He quartered the margin where the ride met the stand, worked along the damp ground looking for track, scat, a flattened bed, a trail worn by repeated use — anything that four wolves, fed all season on Hollowmere lamb, should have left in soft mud.

Nothing. Not a print he could swear to, not a dropping fresh or old. Either the ground was too underfooted with leaf litter and root for even a big wolf to mark, or they came at it from some other line entirely — or they were not denned here at all, and the wolf he'd watched had simply been passing through toward somewhere he hadn't seen. The wood kept its counsel. That was the truth of the quarter-hour, and he knew it plainly by the end: the stand was just a stand of oaks, dark and quiet, and would have to be searched some other way — closer, or slower, or with something better than eyes.

The wind shifted while he stood deciding, coming fresh out of the northwest through the oaks, and under the pigeons and the leaf-noise it carried a th…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"tracks or a den","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":90,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_h… · resource.changed {"id":"pc","resource":"mp","value":71,"why":"travel","fraction":3600} · check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.de…
**World events:** entity.updated {"id":"mon.crefold_dog","set":{"left":{"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","minute":765,"turn":17,"leg":false}}} · moved → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks · place.updated {"id":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","set":{"known":"visited","visited":{"turn":17,"minute":765}}} · time +15 (travel) · thread.set {"thread":{"id":"thread.t17.1","text":"A brief rank, meaty animal smell drifted from deeper in the oak stand when the wind shifted northwest, gone before he could place its age or direction","kind":"sign","status":"open"… · time +15 (activity) · scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t17.m38.ep","turn":17,"minute":795,"text":"denser stand of oaks: {pc}: \"I follow the firebreak rides toward the dense oak stand where the wolf headed, moving carefully and keeping my eyes open for tra… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2575,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["ARRIVAL STEALTH — denser stand of oaks: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d0 12:45 → d0 13:15; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** I follow the rank smell deeper into the oak stand, moving slowly and quietly, ready with a spell if something shows itself.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Track the wolf scent deeper into the stand

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"deeper in, toward the rank smell"},"mark":"thread.t17.1","manner":{"kind":"stealth","scope":"action"},"quote":"I follow the rank smell deeper into the oak stand, moving slowly and quietly"}]]
**Engine lines to narrator:** 1. MOVES — to deeper in, toward the rank smell, within denser stand of oaks: he stays at denser stand of oaks; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The smell came and went on the wind like a man walking ahead of him through the trees, and he followed it the way the fox follows the henhouse: nose up, feet quiet, weight rolling from the outside of the heel so the leaf litter barely spoke. Forty paces in the crowns closed overhead and the light went from noon to evening, and the temperature dropped with it, cold rising off the ground between the root plates.

The wood changed character too. Where the firebreak rides had been cut and young, this stand was old enough that nothing grew knee-high — the floor was bare mud, moss and last year's leaves, and every root threw its own long shadow. Good ground for walking unheard. Good ground, he noticed, for a body to lie somewhere out of sight while something else moved through.

A deer path crossed his line of travel, pressed into the mud and forking. He took the fork that bent uphill into the darkest of it, and fifty paces along that the smell stopped being a thread. It was on him — old blood, musk, the sourness of a used bed — and under it the mud told its plain story: a broad trampled shelf under the lee of a root plate, hair pressed into the matted leaves, a scatter of droppings whose edges had softened but not yet gone to powder. Days since the last use, not weeks. Off to the left, where a fallen oak had rotted into a hollow the size of a cart, the ground wore a corridor of worn fern and a pack-wide arch of pressed bracken — the kind of entrance the same bodies come in and out of, over and over.

Somewhere between the bed and the hollow, half-buried in leaf mold, lay the answer to the shepherd's missing lambs: a woolly skull, small, and a rib cage with the flesh gone but the shape still whole. Eaten at leisure. Brought home.

Beyond the hollow the stand went on and darker, and the fern corridor bent away from it — a back way out, downhill toward somewhere that wasn't the firebreak rides. The wind held steady out of the northwest, which meant the whole hollow sat downwind of him, and the wood stayed as quiet as a held breath.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** entity.status {"id":"mon.crefold_dog","status":"dead"} · object.created {"object":{"id":"obj.t40.eaten_lamb_remains","name":"eaten lamb remains","kind":"trophy","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.…
**World events:** fact.asserted {"fact":{"id":"f.t18.m40.d1.1","s":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_","p":"has_wolf_lair","o":"a trampled bedding shelf under a root plate and a worn fern corridor to a hol… · fact.asserted {"fact":{"id":"f.mon_crefold_dog.status.ff40c725.t18","s":"mon.crefold_dog","p":"status","o":"dead","since":{"turn":18,"minute":795},"until":null,"visibility":"public","importance":0.7,"hard":true,"source":{"kind":"narra… · thread.set {"thread":{"id":"thread.t17.1","text":"A brief rank, meaty animal smell drifted from deeper in the oak stand when the wind shifted northwest, gone before he could place its age or direction","kind":"sign","status":"resol… · thread.set {"thread":{"id":"thread.t14.1","text":"Pressed grass on the south verge by the stone bridge likely relates to the wolf traffic now traced to the oak-stand lair","kind":"sign","status":"open","since":{"turn":14,"minute":7… · memory.recorded {"memory":{"id":"m.t18.m40.ep","turn":18,"minute":795,"text":"denser stand of oaks: {pc}: \"I follow the rank smell deeper into the oak stand, moving slowly and quietly, ready with a spell if something shows itself.\"","… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms"…
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d0 13:15 → d0 13:15; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present []
**Player's next observation:** Den found; pack absent (days-old scent). Contract needs L4+ wolf kills but reported minimum exceeds my level 2 — risky.

## Turn 21 (chat 41/42, reply: narrator)
**Player (via mixed):** I take the eaten lamb remains and then set a careful watch from downwind above the den entrance, waiting to see if the wolf returns while I plan how to attack the pack's hollow on my own terms.
*HUD:* {"steps":[{"step":"tab-inventory","ok":true}],"looks":null,"problem":null}
*intent:* Collect evidence, watch the den from downwind to plan the pack fight

**Plan:** [[{"seq":1,"type":"take","object":"obj.t40.eaten_lamb_remains","qty":1,"quote":"I take the eaten lamb remains"},{"seq":2,"type":"activity","kind":"wait","what":"a careful watch from downwind above the den entrance, waiting to see if the wolf returns","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"set a careful watch from downwind above the den entrance, waiting to see if the wolf returns"}]]
**Engine lines to narrator:** 1. TAKES — eaten lamb remains along. / 2. WAITS a careful watch from downwind above the den entrance, waiting to see if the wolf returns for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The skull and the rib cage came up out of the leaf mold with little resistance — the small bones were gone to nothing, only the wool still clinging, greasy and yellowed, and the ribs light as kindling in his hand. Proof of the eating, if not of the killing. He tucked them into his pouch and wiped his fingers on his robe, and the smell of old kill stayed on them anyway.

Above the hollow there was a root plate heaped like a shield against the fallen oak, and on its upslope a squat of moss with a clear view down the fern corridor and a good part of the floor around it. He reached it by the long way, circling well around downwind — northwest wind meant downwind was southeast, and he gave the den a wide cold half-circle through the fern to get there — and folded himself down into it with the staff across his knees. Then he learned the price of a good hiding place: cold. The moss leaked damp through his robe within the first half hour, and after that he shifted his weight every little while, slow, one knee at a time, the way a man does when he means to hold still for a long afternoon.

The wood did nothing for a long time. Pigeons moved. The woodpecker quit and did not start again. Light crawled across the trampled shelf below and began to lean.

A little over an hour in, the birds changed. Not a clamor — just the pigeons going quiet on the northwest side, one after another, a silence arriving through the trees like a door being closed along a corridor. He counted his own breath then, and got to nine.

The wolf came down the fern corridor. Not the big one, he thought — or the same one seen from a different angle, harder to judge in the green shade — but a grown animal, grey-flanked, moving on that unhurried owned-ground walk with its head low, reading the mud as it came. It stopped where the corridor met the trampled shelf. Put its nose to the bed. Stood working the air with its mouth half open, and the wind, steady out of the northwest, carried everything of him away southeast.

Then it turned its head and looked — not at him, but along the den mouth, into the hollow — and made a sound he felt more than heard: a low double note, half a growl, half a call, thrown at …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t40.eaten_lamb_remains","to":{"entity":"pc"}}
**World events:** entity+ mon.cwolffern_corridor grown grey-flanked wolf, head low, readi c.wolf.fe… · scene.entered {"id":"mon.cwolffern_corridor","band":null} · entity.updated {"id":"mon.cwolffern_corridor","set":{"habitat":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","life_stage":"adult"}} · entity.updated {"id":"mon.cwolffern_corridor","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":5,"rank":"F","type":"normal","max_hp":41,"atk":17,"def":1,"mdef":1,"init":14,"attack"… · scene.awareness {"id":"mon.cwolffern_corridor","level":"suspicious"} · scene.position {"id":"mon.cwolffern_corridor","band":"MEDIUM","cover":"none"} · thread.set {"thread":{"id":"thread.t14.1","text":"A grown grey wolf returned to the den hollow, found the remains gone, and called twice into the den with no answer before waiting, ears forward","kind":"sign","status":"open","since… · time +75 (activity) · memory.recorded {"memory":{"id":"m.t19.m42.ep","turn":19,"minute":870,"text":"denser stand of oaks: {pc}: \"I take the eaten lamb remains and then set a careful watch from downwind above the den entrance, waiting to see if the wolf retu… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","…
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d0 13:15 → d0 14:30; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 80 xp 75 lvl 2; present ["grown grey-flanked wolf, head low, readi*[mon.cwolffern_corridor]"]
**Player's next observation:** Contract requires L4+ kills and the present Grey Wolf B counts; fight at level 2 vs a 41 HP MEDIUM wolf is risky — plan to fight from range/cover.

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** From my concealed spot downwind, I loose an Arcane Bolt at the waiting wolf.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ambush Grey Wolf B with a first spell to begin the contract fight

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cwolffern_corridor","quote":"From my concealed spot downwind, I loose an Arcane Bolt at the waiting wolf."}]]
**Engine lines to narrator:** 

**Narrator:** He came off the moss before he meant to think — the bolt left his hand already, a pale streak of force crossing the green shade — and the wolf was moving before it struck, sprinting the two steps of the fern corridor with its ears flat. The bolt caught it high on the shoulder as it came. The crack of it filled the hollow like a green branch splitting, and the wolf's own weight tore the wound open: it stumbled off the bed, hindquarters skidding in the trampled mud, and came up again with the fur along its shoulder black and slick, its breath coming in ragged hitches.

It crossed the last of the distance and hit him.

The teeth found his forearm through the robe — a wrenching clamp, jaw strength that dragged him a half-step off balance, heat running down under the leather of his sleeve to his wrist — and it held for one terrible second, shaking its head once, before he tore free. The wolf fell back a pace, crouched low over its ruined shoulder, sides heaving, dark blood pattering off its elbow into the moss. Its eyes stayed on him, ears pinned flat to the skull, and the sound it made now was not a call into any den: a deep broken growl, chest-deep, the noise of something badly hurt deciding it was cornered.

They stood that way across the trampled shelf, the fern corridor at his back, the fallen oak and the den mouth at the wolf's, a spear-length of wet ground and hanging shadow between them. The staff came up between himself and the animal with its head still glowing at the haft. Blood ran warm inside his cuff and dripped from his little finger into the mud. The wolf's weight was on its good legs, low, rocking — gathering.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t20","phase":"ACTIVE","round":2,"order":["mon.cwolffern_corridor","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level"… · resource.changed {"id":"pc","resource":"hp","value":66} · resource.changed {"id":"pc","resource":"mp","value":61}
**World events:** scene.awareness {"id":"mon.cwolffern_corridor","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1169,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d0 14:30 → d0 14:30; gold 59 hp 80 xp 75 lvl 2 → gold 59 hp 66 xp 75 lvl 2; present ["grown grey-flanked wolf, head low, readi*[mon.cwolffern_corridor]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via hud):** Arcane Bolt → Grey Wolf B · 10 MP
*HUD:* {"steps":[{"step":"select-skill:mage.arcane_bolt","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Finish the wounded wolf with Arcane Bolt

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The bolt crossed the spear-length of wet ground before the wolf finished gathering. It struck the chest as the animal lunged — the crack of force splitting the quiet again, louder in the close hollow — and the lunge died in the air. The wolf's forelegs buckled, its chin struck the mud, and it ploughed a short furrow through the trampled shelf before coming to rest against the root plate's foot, hind legs twitching twice and going still. The growl stopped as if a hand had closed on it.

Then the wood had its silence back. Water dripped somewhere under the fallen oak. His own blood had gone cold along his forearm where the wind found it, and his arm throbbed in a slow dull pulse inside the torn sleeve.

Something settled into him while he stood there — a loosening, a rightness, like a knuckle easing back into its socket, and the staff at his hand felt a little less like a stranger's tool. He had felt the same thing twice now and it came faster each time.

The wolf lay as it had fallen, shoulder and chest dark, the fern corridor's shadow slowly pooling over it. In his pouch, without his asking, the hide and fangs waited — the strange small bounty of the thing, weightless and there.

The den mouth gaped under the fallen oak behind the body, dark, breathing out its smell of musk and old meat. Whether anything else still slept in there, nothing stirred to say.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":51} · entity.status {"id":"mon.cwolffern_corridor","status":"dead"} · xp.changed {"id":"pc","xp":375,"amount":300,"reason":"Combat XP (Grey Wolf B 300)"} · level.up {"id":"pc","level":3,"xp_after":175,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t20","key":"fight:enc.t20:mage.arcane_bolt"} · encounter.ended {"id":"enc.t20","summary":{"defeated":["mon.cwolffern_corridor"],"escaped":[],"xp_awarded":300,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp… · object.created {"object":{"id":"obj.loot.grey_wolf.pelt.f","name":"F-Rank Grey Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":21,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.grey_wolf.fang.f","name":"F-Rank Grey Wolf Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":21,"how":"loot","encounte…
**World events:** fact.asserted {"fact":{"id":"f.mon.cwolffern_corridor.status.t21","s":"mon.cwolffern_corridor","p":"status","o":"dead","since":{"turn":21,"minute":870},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"… · knowledge.gained {"who":"pc","about":"f.mon.cwolffern_corridor.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":870} · memory.recorded {"memory":{"id":"m.enc.t20","turn":21,"minute":870,"text":"Fight at denser stand of oaks: {pc} (Arcane Bolt) vs the grown grey-flanked wolf, head low, readi — killed.","who":["pc","mon.cwolffern_corridor"],"witnesses":["… · entity.updated {"id":"mon.cwolffern_corridor","set":{"looted":"enc.t20"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1867,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d0 14:30 → d0 14:30; gold 59 hp 66 xp 75 lvl 2 → gold 59 hp 66 xp 175 lvl 3; present ["grown grey-flanked wolf, head low, readi*[mon.cwolffern_corridor dead]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** I assign my 5 free stat points to INT 2 WIL 3, then quickly loot any further items from the den entrance before withdrawing from the hollow along the firebreak rides.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend level-up points and leave the dangerous den area

**Plan:** [[{"seq":1,"type":"other","what":"assign 5 free stat points to INT 2 and WIL 3","quote":"I assign my 5 free stat points to INT 2 WIL 3"},{"seq":2,"type":"activity","kind":"search","what":"loot from the den entrance","minutes":null,"until":null,"quote":"quickly loot any further items from the den entrance"},{"seq":3,"type":"go","to":{"new":"along the firebreak rides"},"quote":"withdrawing from the hollow along the firebreak rides"}]]
**Engine lines to narrator:** 1. NOT DONE — "I assign my 5 free stat points to INT 2 WIL 3": his Free Stat Points are spent only by the System command #assign, never by words; nothing is assigned, his stats and his 5 Free Stat Points stay as they are. Tell no change in him from it (no new strength, mana, toughness or focus). / 2. SEARCHES loot from the den entrance for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 38) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search. / 3. GOES — to along the firebreak rides, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a …

**Narrator:** The den mouth took him in only a body's length — enough to crouch where the light reached and look. The smell was thick enough to taste, musk and old blood and something sour underneath. Bones lay packed into the dry scrape under the roots: a sheep's jaw with wool still on it, split longbones sucked clean and pale, and one thing newer — a fresh track pressed into the mud at the very edge of the darkness, deep-padded, larger than the dead wolf's prints outside. Whatever had not answered that call had been here today.

His fingers found something else in the scrape's lip, half-buried: a heavy brass bell, green at the rim, its iron hanger snapped clean. Off a fold's neck, then, carried here in a mouth. He turned it once — the clapper was jammed with mud — and it went into his pouch with the rest.

He did not linger. Back out into the light, past the fallen wolf without stopping, and away on the long circle southeast, keeping the wind where it was. A pigeon clattered up somewhere behind him and he passed it off as pigeons do, and kept walking.

The firebreak rides took him with the ease of an empty road — two worn grass lanes running out of the oaks and along them, the sun now far enough west that the shadows of the trees lay clear across them. A hare crossed ahead of him and vanished. His arm had stiffened inside the torn sleeve, the punctures aching hotter with every mile of stride, and he wrapped it as he went with the strips the sleeve itself offered.

By the time the oaks thinned and the rides opened onto the long wood-edge looking down toward Hollowmere's pastures, the light had gone low and gold. Below, a fold's hedge ran pale in the distance, and woodsmoke stood up straight from the village chimneys. His arm needed binding properly, and the Guild slip in his pouch weighed no more than paper — but one of four was not four.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"loot from the den entrance","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":38,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_pasture_lands_and_wood_… · resource.changed {"id":"pc","resource":"mp","value":52,"why":"travel","fraction":4800} · object.created {"object":{"id":"obj.t48.heavy_brass_bell","name":"heavy brass bell","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":22,"how":"taken"}}}
**World events:** place+ loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (site, parent loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere) · moved → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides · time +15 (travel) · thread.set {"thread":{"id":"thread.t14.1","text":"it found the remains gone and called unanswered.","kind":"sign","status":"open","since":{"turn":14,"minute":740},"updated":{"turn":22,"minute":885},"source":{"kind":"narration","msg… · REJECTED time:time_authority  · time +10 (activity) · memory.recorded {"memory":{"id":"m.t22.m48.ep","turn":22,"minute":895,"text":"along the firebreak rides: {pc}: \"I assign my 5 free stat points to INT 2 WIL 3, then quickly loot any further items from the den entrance before withdrawing… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8373,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["The engine's fights have killed 1 of the wolf's (1 still alive here): the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides","atName":"along the firebreak rides","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (along the firebreak rides < the pasture-lands and wood-edge of Hollowmere); d0 14:30 → d0 14:55; gold 59 hp 66 xp 175 lvl 3 → gold 59 hp 66 xp 175 lvl 3; present []
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: system)
**Player (via text):** #assign WIL 3 INT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend the 5 free stat points with the required command

**System panels:** [SYSTEM // ASSIGN]
WIL +3 -> 11
INT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
WIL +3 -> 11
INT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"WIL","amount":3} · stat.assigned {"id":"pc","stat":"INT","amount":2}
**World events:** —
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (along the firebreak rides < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (along the firebreak rides < the pasture-lands and wood-edge of Hollowmere); d0 14:55 → d0 14:55; gold 59 hp 66 xp 175 lvl 3 → gold 59 hp 66 xp 175 lvl 3; present []
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I walk on along the firebreak rides toward Hollowmere village; once there, I get my arm bound properly and look for a room for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return to Hollowmere, treat the wounded arm, find lodging

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Hollowmere village"},"quote":"I walk on along the firebreak rides toward Hollowmere village"},{"seq":2,"type":"activity","kind":"errand","what":"get my arm bound properly","minutes":null,"until":null,"needs":1,"quote":"once there, I get my arm bound properly"}]]
**Engine lines to narrator:** 1. GOES — to Hollowmere village, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. RUNS ERRANDS get my arm bound properly for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The last mile of the rides brought the smell of bread out of the village before the village itself — warm, banked on the evening air — and then the track dipped between loaded haycarts and past a pond where geese stood preening in the last light. Hollowmere was a single street of stone-and-thatch houses around a green; hens ran from him, an old man by the well gave his torn sleeve one long look and said nothing, and a dog tied outside the smithy barked twice and lost interest.

He asked at the smith, who jerked a thumb back up the street: the smith's own mother had set bones for half the parish before her hands gave out, but the doing of stitches and binding these days sat with a woman called Merrow, who took patients in the house with the blue door by the tithe barn.

The blue door opened on a small warm room that smelled of rendered fat and dried yarrow. Merrow herself was sixty-odd, brisk, hands washed and sleeves rolled before he had finished saying where it hurt. She unpeeled his improvised wrapping, looked at the punctures a long moment, and sniffed.

"Dog?"

"Wolf."

"Wolf." She said it as if he'd lied badly. "Well. Sit."

She cleaned the wounds with something that stung badly enough to make his eyes water, then closed them with four neat stitches, a pad of clean linen, and a bandage wound firm enough to creak. "Come back in eight days if the arm's not angry. If it weeps or smells, come sooner." She took his coin — three gold, because he had nothing smaller and she would not be argued with — and pushed him out with the lamp already lit behind him.

For the night there was only one place: the Wool Shears, on the green's far side, where lamplight spilled through shutters onto the grass and a fire could be heard cracking through the door. Inside, a dozen farmers took the last of the daylight in their pots, a long-faced landlord wiped the counter, and a chalked board over the hearth read ROOMS 4 GOLD, MEAL 2. The landlord looked up at Alaric's bandaged arm without particular interest.

"Night's the last room's to be had," he said. "Bed, stew, and breakfast — eight gold the lot, if you're staying."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":59,"why":"travel","fraction":0} · resource.changed {"id":"pc","resource":"mp","value":60,"why":"travel","fraction":3300} · offer.created {"offer":{"id":"offer.t52.3","seller":"npc.plandlordwool_shears","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","status":"open","canon":false,"turn":23,"lines…
**World events:** place+ loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village (settlement, parent loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere) · moved → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village · time +60 (travel) · entity+ npc.psmithhollowmere smith the village smith, sent alaric up the st p.s… · scene.entered {"id":"npc.psmithhollowmere","band":null} · entity.updated {"id":"npc.psmithhollowmere","set":{"home":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village"}} · fact.asserted {"fact":{"id":"f.npc_psmithhollowmere.occupation.0946f3ae.t23","s":"npc.psmithhollowmere","p":"occupation","o":"smith","since":{"turn":23,"minute":955},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · entity+ npc.merrow Merrow · scene.entered {"id":"npc.merrow","band":null} · entity.updated {"id":"npc.merrow","set":{"home":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village"}} · fact.asserted {"fact":{"id":"f.npc_merrow.occupation.fe8d3627.t23","s":"npc.merrow","p":"occupation","o":"healer","since":{"turn":23,"minute":955},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · entity+ npc.plandlordwool_shears landlord long-faced landlord of the wool shears p.… · scene.entered {"id":"npc.plandlordwool_shears","band":null} · entity.updated {"id":"npc.plandlordwool_shears","set":{"home":"loc.gl…
**Corrections:** ["No price was recorded for a meal at the inn (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the landlord named no binding total for a meal at the inn. If the landlord means to sell them, the landlord says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","the landlord's price for bed, stew, and breakfast for the night is not binding: the reply …
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","atName":"the Wool Shears","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (along the firebreak rides < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village); d0 14:55 → d0 16:40; gold 59 hp 66 xp 175 lvl 3 → gold 59 hp 66 xp 175 lvl 3; present ["landlord[npc.plandlordwool_shears home loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** I accept the landlord's offer and pay 8 gold for the room, stew, and breakfast, then eat and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take the confirmed inn offer and rest overnight

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t52.3","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":8,"price_evidence":{"basis":"total","quote":"8 gold for the room, stew, and breakfast"},"quote":"I accept the landlord's offer and pay 8 gold for the room, stew, and breakfast"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":1,"quote":"then eat and sleep until morning"}]]
**Engine lines to narrator:** 1. NOT AGREED — bed, stew, and breakfast for the night: the price is not confirmed by the story; the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first. / 2. NOT DONE — "then eat and sleep until morning": he would sleep in the room or bed of step 1, and it is not his yet: that step did not happen. He does not sleep in this reply; tell no night in it.

**Narrator:** The landlord's rag stopped on the counter. "Eight — no, wait." He frowned at the chalked board, licked a thumb, and rubbed at a corner of it. "That's last season's. With the shearing folk coming through it's twelve the lot now, bed, stew and breakfast." He said it flat, the way a man repeats a figure he has said twenty times this week. "Twelve gold, and the room's yours till morning."

Behind him the fire cracked, and one of the farmers by the hearth snorted into his pot without looking up — whether at the price or at the landlord's arithmetic, there was no telling.

The smell of the stew reached Alaric then, onion and barley and something meaty, and his stomach answered it before his head could. His bandaged arm throbbed in time with the warmth of the room. Twelve gold out of fifty-nine was not small; the floor by the fire was free, and the night outside the shutters was not yet fully dark.

The landlord waited, rag going still on the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t24.m54.ep","turn":24,"minute":1000,"text":"the Wool Shears: {pc}: \"I accept the landlord's offer and pay 8 gold for the room, stew, and breakfast, then eat and sleep until morning.\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1424,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for bed, stew and breakfast for the night (the reply's words do not carry this price (no_action_anchor)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the landlord named no binding total for bed, stew and breakfast for the night. If the landlord means to sell them, the landlord says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","atName":"the Wool Shears","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village); d0 16:40 → d0 16:40; gold 59 hp 66 xp 175 lvl 3 → gold 59 hp 66 xp 175 lvl 3; present ["landlord[npc.plandlordwool_shears home loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village]"]
**Player's next observation:** Landlord raised the earlier 8-gold quote to a binding 12; other farmers suggest the price is inflated.

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** I take the landlord's confirmed price: twelve gold for the bed, stew, and breakfast. I pay, eat the stew, and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the binding 12-gold inn offer and rest overnight

**Plan:** [[{"seq":1,"type":"buy","what":"bed, stew, and breakfast for the night","from":"npc.plandlordwool_shears","qty":null,"max_gold":12,"any_price":false,"price_evidence":{"basis":"total","quote":"twelve gold"},"quote":"I take the landlord's confirmed price: twelve gold for the bed, stew, and breakfast"},{"seq":2,"type":"other","what":"eats the stew","quote":"I pay, eat the stew"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. NOT AGREED — bed, stew, and breakfast for the night: the price is not confirmed by the story; the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first. / 2. DOES — "I pay, eat the stew": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 3. NOT DONE — "sleep until morning": he would sleep in the room or bed of step 1, and it is not his yet: that step did not happen. He does not sleep in this reply; tell no night in it.

**Narrator:** The landlord's rag stopped for good this time. He looked at the chalked board, then at Alaric, and named it plain, the way a man does when he means it to stand.

"Twelve gold the lot, then — bed upstairs, stew and bread at the fire, and breakfast when you come down. Twelve gold for the night."

The farmers by the hearth had gone quiet in the way of men listening with their backs turned. The stew sat steaming on the counter where the landlord had set it, onion and barley, a heel of dark bread beside the bowl, and the lamplight caught the fat swimming on its surface. Upstairs, a floorboard creaked once under someone's boot — the house had other guests, or the sound of an empty room settling.

Alaric's hand had already found his pouch. The landlord watched it, waiting, one hand flat on the counter between them, and behind him the fire cracked and sent a spark up the chimney.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t25.m56.ep","turn":25,"minute":1000,"text":"the Wool Shears: {pc}: \"I take the landlord's confirmed price: twelve gold for the bed, stew, and breakfast. I pay, eat the stew, and sleep until morning.\"… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3277,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["the landlord offered bed upstairs, stew and bread at the fire, and breakfast — the lot for the night at 4 gold in this encounter: that offer stands until they meet again later; the higher price was not booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","atName":"the Wool Shears","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village); d0 16:40 → d0 16:40; gold 59 hp 66 xp 175 lvl 3 → gold 59 hp 66 xp 175 lvl 3; present ["landlord[npc.plandlordwool_shears home loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village]"]
**Player's next observation:** Engine confirms a binding 4-gold price while narration and earlier lines said 12; taking the engine figure.

## Turn 29 (chat 57/58, reply: system)
**Player (via text):** I accept the landlord's binding offer of 4 gold for the bed, stew, and breakfast, pay it, eat the stew, and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Book the inn and rest overnight at the confirmed price

**System panels:** [SYSTEM // CLARIFY]
The landlord named 12 gold for bed, stew and breakfast (8 gold on his board); there is no 4-gold option for that bundle — how do you proceed?
Options: accept the 12 gold bundle · take the 4 gold room only
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"clarify","about":"action","question":"The landlord named 12 gold for bed, stew and breakfast (8 gold on his board); there is no 4-gold option for that bundle — how do you proceed?","options":["accept the 12 gold bundle","take the 4 gold room only"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
The landlord named 12 gold for bed, stew and breakfast (8 gold on his board); there is no 4-gold option for that bundle — how do you proceed?
Options: accept the 12 gold bundle · take the 4 gold room only
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village); d0 16:40 → d0 16:40; gold 59 hp 66 xp 175 lvl 3 → gold 59 hp 66 xp 175 lvl 3; present ["landlord[npc.plandlordwool_shears home loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** I accept the 12 gold bundle for the bed, stew, bread, and breakfast. I pay it, eat the stew, and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Book the inn at the named 12-gold price and rest overnight

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t52.3","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":12,"price_evidence":{"basis":"total","quote":"Twelve gold the lot, then — bed upstairs, stew and bread at the fire, and breakfast when you come down. Twelve gold for the night."},"quote":"I accept the 12 gold bundle for the bed, stew, bread, and breakfast."},{"seq":2,"type":"activity","kind":"rest","what":"eating the stew","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"needs":1,"quote":"eat the stew"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"needs":1,"quote":"sleep until morning"}],[{"seq":1,"type":"offer.accept","off…
**Engine lines to narrator:** 1. NOT AGREED — bed, stew, and breakfast for the night: the price is not confirmed by the story; the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first. / 2. NOT DONE — "eat the stew": he would rest in the room or bed of step 1, and it is not his yet: that step did not happen. He does not rest in this reply; tell no rest in it. / 3. NOT DONE — "sleep until morning": he would sleep in the room or bed of step 1, and it is not his yet: that step did not happen. He does not sleep in this reply; tell no night in it.

**Narrator:** The landlord looked at him a moment, then at the chalked board, and rubbed the back of his neck.

"No — hold on." He set the rag down. "Twelve's for the shearing folk, come fair week. You're the one what walked in off the rides with his arm opened up." He glanced at the bandage, then back. "Four gold the lot. Bed upstairs, stew and bread at the fire now, breakfast when you come down. Four gold for the night."

He said it plainly, both hands flat on the counter, and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t52.3","status":"repriced","lines":["l2"]} · offer.created {"offer":{"id":"offer.t60.4","seller":"npc.plandlordwool_shears","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","status":"open","canon":false,"turn":26,"lines…
**World events:** memory.recorded {"memory":{"id":"m.t26.m60.ep","turn":26,"minute":1000,"text":"the Wool Shears: {pc}: \"I accept the 12 gold bundle for the bed, stew, bread, and breakfast. I pay it, eat the stew, and sleep until morning.\"","who":["pc"… · pulse.outcome {"v":2,"turn":26,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1921,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","atName":"the Wool Shears","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village); d0 16:40 → d0 16:40; gold 59 hp 66 xp 175 lvl 3 → gold 59 hp 66 xp 175 lvl 3; present ["landlord[npc.plandlordwool_shears home loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** I accept the landlord's plain offer: four gold for the bed, stew, bread, and breakfast. I pay it, eat the stew, and sleep until morning.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Book the inn at the confirmed 4-gold offer and rest overnight

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t60.4","lines":["l1"],"qty":null,"quote":"I accept the landlord's plain offer: four gold for the bed, stew, bread, and breakfast."},{"seq":2,"type":"other","what":"eats the stew and bread at the fire","quote":"I eat the stew"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"sleep until morning"}],[{"seq":1,"type":"offer.accept","offer":"offer.t60.4","lines":["l1"],"qty":null,"agreed_gold":4,"price_evidence":{"basis":"total","quote":"four gold for the bed, stew, bread, and breakfast"},"quote":"I accept the landlord's plain offer: four gold for the bed, stew, bread, and breakfast."},{"seq":2,"type":"other","what":"eats the stew and bread at the fire","quote":"I eat the stew"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch…
**Engine lines to narrator:** 1. ACCEPTS the offer — bed, stew and bread at the fire, breakfast for 4 gold; he pays the landlord. / 2. DOES — "I eat the stew": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 3. SLEEPS until morning — resolved by the engine: 920 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 66→95/95, MP 60→124/124; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** "Four gold, then. Done." The landlord turned a wooden bowl toward himself on the counter and scratched a mark beside it with his thumbnail, then held out his palm.

Alaric counted the coins out — four round gold pieces, warm from the pouch — and the landlord weighed them in his hand, nodded, and pushed the stew across the counter. "Room's the second door up. Leave the key on the hook when you come down."

The stew was barley and onion with a thread of dark meat through it, and the bread was day-old and dense, good for wiping the bowl. Alaric ate slowly by the fire while the farmers finished their suppers and drifted out into the dusk, boots loud on the flagstones, the door thumping shut behind them. One of them paused at the bandage on his arm on the way past, said nothing, and left.

The room was small and clean: a straw mattress, a blanket that smelled of wool grease, a candle burned down to a stub. He slept through the creak of the house settling, through wind on the shutters, and once through a dog barking itself hoarse somewhere down the lane.

He woke to grey light and the smell of porridge, stiff but whole. The deep ache had gone out of him in the night; where exhaustion had sat in his bones like wet sand there was now only the ordinary soreness of hard travel, and his arm lay quiet under its bandage. Strength had come back with the morning — a fullness in the chest, easy breath, mana moving behind his eyes like clear water standing in a well.

Downstairs, the common room was half full. The landlord ladled porridge behind the counter, and morning traffic passed the window: a cart, a woman with a yoke of pails, a boy running with something over his head. Through the glass, beyond the last roofs, the oak stand on the far side of the pastures stood dark against the pale sky.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t60.4","lines":["l1"],"gold":4,"seller":"npc.plandlordwool_shears"} · coin pc -4 · service.granted {"service":"lodging","what":"bed, stew and bread at the fire, breakfast","by":"npc.plandlordwool_shears","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","turn"… · offer.closed {"id":"offer.t60.4","status":"accepted"} · resource.changed {"id":"pc","resource":"hp","value":95,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":124,"full":true,"why":"sleep"}
**World events:** time +920 (sleep) · REJECTED answer:schema  · REJECTED answer:schema  · memory.recorded {"memory":{"id":"m.t27.m62.ep","turn":27,"minute":1920,"text":"the Wool Shears: {pc}: \"I accept the landlord's plain offer: four gold for the bed, stew, bread, and breakfast. I pay it, eat the stew, and sleep until morn… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2687,"repaired":false,"deltas":1,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears","atName":"the Wool Shears","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village); d0 16:40 → d1 08:00; gold 59 hp 66 xp 175 lvl 3 → gold 55 hp 95 xp 175 lvl 3; present ["landlord[npc.plandlordwool_shears home loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** I eat the breakfast, then head out to the Hollowmere pastures to continue hunting the wolves worrying the flock.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue the wolf contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","quote":"I eat the breakfast, then head out to the Hollowmere pastures"},{"seq":2,"type":"activity","kind":"search","what":"the wolves worrying the flock","minutes":null,"until":null,"quote":"to continue hunting the wolves worrying the flock"}]]
**Engine lines to narrator:** 1. GOES — to the pasture-lands and wood-edge of Hollowmere: he arrives at the pasture-lands and wood-edge of Hollowmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the pasture-lands and wood-edge of Hollowmere. / 2. SEARCHES the wolves worrying the flock for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 15) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** Porridge was thick and sweetened with a spoon of honey, and it went down hot. He left the key on the hook, nodded to the landlord's raised hand, and took the lane out past the last of the byres.

Morning lay thin on the fields. Dew still hung in the long grass by the road, and the oak stand across the pastures came on slowly, dark and still against a sky going blue. A kestrel hung over the fallow ground. Somewhere behind, a cart.

The wood-edge was quiet when he reached it. The flock was gone from the near pastures — moved again, or folded — and the grass where he had fought the wolf two days past held a trampled brown patch, already drying. The chained dog's stake stood empty by the fold.

He worked the wood's edge the way he had before, along the trampled ground, through the fern, checking the leaf mold for prints. It took some while. Then he found them.

Fresh tracks. A single line of them, deep in the soft ground where rain had come and gone, heading out of the oak stand toward the pasture — coming out, not going in. The stride was long and even, the prints big, bigger than the dead wolf's, and the dew still beaded on the crushed grass blades beside them. A night old, no more. Maybe this morning's.

The line led out of the trees, crossed the open grass in a wide unhurried curve, and stopped at a low granite boulder near the middle of the pasture. Around the boulder the grass was pressed flat in a rough circle, and on its top, laid where the wind could carry it, a spray of fresh-cut oak twigs, leaf and all, green as the morning.

The wolf had come out, marked the stone, and gone back into the stand. The track home was as plain as the track out.

From inside the wood, faint and low, came a single howl — not close.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the wolves worrying the flock","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":15,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_pasture_lands_and_wo…
**World events:** moved → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere · time +60 (travel) · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t28.m64.d4.1","s":"the pasture-lands and wood-edge of Hollowmere","p":"has_marked_boulder","o":"a low granite boulder with grass pressed flat around it and fresh-cut oak twigs laid on top","since":{"turn… · thread.set {"thread":{"id":"thread.t28.1","text":"A wolf came out of the oak stand, marked the pasture boulder with oak twigs, and returned into the wood — fresh sign of the quarry","kind":"sign","status":"open","since":{"turn":28,… · thread.set {"thread":{"id":"thread.t28.2","text":"A single low howl came from inside the oak stand, not close","kind":"sign","status":"open","since":{"turn":28,"minute":1980},"updated":{"turn":28,"minute":1980},"source":{"kind":"na… · time +40 (activity) · memory.recorded {"memory":{"id":"m.t28.m64.ep","turn":28,"minute":2020,"text":"the pasture-lands and wood-edge of Hollowmere: {pc}: \"I eat the breakfast, then head out to the Hollowmere pastures to continue hunting the wolves worrying … · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4382,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["The engine's fights have killed 1 of the wolf's (1 still alive here): the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","atName":"the pasture-lands and wood-edge of Hollowmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.hollowmere_village.the_wool_shears (the Wool Shears < Hollowmere village) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside); d1 08:00 → d1 09:40; gold 55 hp 95 xp 175 lvl 3 → gold 55 hp 95 xp 175 lvl 3; present []
**Player's next observation:** The wolf's remains from my earlier kill are gone and the quarry marked a boulder — deliberate behavior, possibly a new individual. Contract count still 1/4, reported levels exceed mine.

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** I examine the fresh tracks and the marked boulder without entering the wood, then decide whether the sign suggests one wolf or a pack.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Read the sign before tracking into the stand

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He crouched at the boulder without touching it first.

The track out was a single line. Where the ground softened at the pasture's low middle, the prints told him plainly: one animal, front and hind falling almost in step, no second set alongside, no crowding or jostle of paws. Big prints — broader than the dead yearling's, the claws dug in deep on the push out of the wood. The track back was the same line reversed, unhurried both ways. Whatever had come out here had come alone.

The grass around the granite was pressed flat in a wide circle, worked over more than once — older flattening underneath the newest, days of it, though nothing this morning but the one line. The twigs on the stone were oak, cut clean, not snapped: sheared with teeth or a blade's worth of care, laid green side up, still bright. The sap at the cut ends had not even clouded yet.

He looked at it a long while without putting his hand on it. Sheep-killing left none of this. This was saying something, in the open, where a man who walked the pastures could not miss it — marking a stone the way another wolf might mark, or an invitation, or a claim. Not the work of a starving pack. Not the work of many.

One wolf, then. A big one, patient, that had come out into the open on purpose and gone back to the wood's dark without hurrying.

Cloud had come up while he crouched. The blue of the morning was gone behind a grey ceiling sliding in from the west, and the air had picked up a wet smell — leaf mold and rain on the wind. The first drops came scattered and fat, darkening the pressed grass around the boulder one spot at a time, and the wood-edge began to hiss as the shower arrived in earnest. The tracks would soften and blur under it within the hour. The rain came down harder, then steady, drumming on the oak canopy and streaming off the brim of the world beyond the pastures.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t29.m66.d1.1","s":"the pasture boulder wolf","p":"is_a_single_large_wolf","o":"one wolf, alone, bigger than the yearling's prints, unhurried","since":{"turn":29,"minute":2020},"until":null,"visibility":"… · memory.recorded {"memory":{"id":"m.t29.m66.d2_2.1","turn":29,"minute":2020,"text":"The boulder was marked with clean-cut oak twigs, days of flattened grass around it, and the tracks of one big wolf going in and out; {pc} read it as a de… · REJECTED time:time_authority  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t28.1","text":"The big lone wolf returned to the oak stand unhurried; the fresh rain will soften and blur the tracks within the hour","kind":"sign","status":"open","since":{"turn":28,"minute":1980… · memory.recorded {"memory":{"id":"m.t29.m66.ep","turn":29,"minute":2020,"text":"the pasture-lands and wood-edge of Hollowmere: {pc}: \"I examine the fresh tracks and the marked boulder without entering the wood, then decide whether the s… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":true,"kind":"obstacle","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":0,"fight":false,"re… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3702,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","atName":"the pasture-lands and wood-edge of Hollowmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside); d1 09:40 → d1 09:40; gold 55 hp 95 xp 175 lvl 3 → gold 55 hp 95 xp 175 lvl 3; present []
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** I follow the fresh track line into the oak stand, moving slowly with my staff ready, watching for the big lone wolf.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Track the big lone wolf into the wood

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","relation":"search","manner":{"kind":"stealth","scope":"destination"},"quote":"I follow the fresh track line into the oak stand, moving slowly with my staff ready, watching for the big lone wolf"}]]
**Engine lines to narrator:** 1. GOES — to denser stand of oaks: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The rain thinned nothing of the track. In the wet the prints held their shape better if anything, and he followed them at the edge of the open grass, staff in one hand, rain running off the other, until the line reached the first oaks and went in.

Inside the stand the shower became a green darkness full of dripping. Water came down through the canopy in a hundred small streams; the leaf mold took his boots with a soft give at every step, and the smell was rain on old wood, bruised fern, and — fainter, but there, the same as two days past — the rank animal smell of wolf ground.

He moved slowly along the track line, weight rolling heel to toe, staff held across at his middle. The wood was deeper in voice than the pasture: rain on leaves, an oak branch knocking somewhere, water finding its way down a hollow trunk. The prints went on, steady, unhurried, bending once around a root buttress and straightening again. Where the ground rose slightly he passed the pressed fern — a corridor worn through the brakes, knee-high, older use and newer on top of it — and the smell strengthened, a bed's worth, ground leaf mold still carrying it.

Beyond the fern corridor the land dipped, and the big fallen oak lay in the hollow, its trunk mossed grey, one long root plate stood up like a sail against the rain. The track line went directly to it. Alongside, half sunk in leaf mold gone to black porridge with the wet, the woolly curve of a rib cage showed — pale bones, rain filling them — and near it a flattening in the mold where something had lain, days not weeks, the pressed shape already losing its edges to the downpour.

The hollow dripped and ran. Nothing moved. The low howl from before had not come again, and the rain kept falling on the wolf bed, on the bones, on the standing root plate with its dark gap beneath.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.de…
**World events:** moved → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks · time +15 (travel) · fact.asserted {"fact":{"id":"f.t30.m68.d2.1","s":"denser_stand_of_oaks","p":"has","o":"an old wolf kill site in the hollow: pale rib-cage bones half sunk in wet leaf mold beside the big fallen oak, with a used wolf bed pressed in the … · thread.set {"thread":{"id":"thread.t28.1","text":"The big lone wolf's bed near the fallen oak was pressed days not weeks ago and already losing its edges to the rain; the hollow showed nothing moving","kind":"sign","status":"open",… · scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t30.m68.ep","turn":30,"minute":2035,"text":"denser stand of oaks: {pc}: \"I follow the fresh track line into the oak stand, moving slowly with my staff ready, watching for the big lone wolf.\"","who":[… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11174,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["ARRIVAL STEALTH — denser stand of oaks: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere (the pasture-lands and wood-edge of Hollowmere < Glassmere countryside) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d1 09:40 → d1 09:55; gold 55 hp 95 xp 175 lvl 3 → gold 55 hp 95 xp 175 lvl 3; present []
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** I keep my distance and study the dark gap beneath the root plate from a few paces off, staff raised, before I go any nearer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Search the wolf's den area carefully without getting ambushed

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the dark gap beneath the root plate, from a few paces off","minutes":null,"until":null,"quote":"I keep my distance and study the dark gap beneath the root plate from a few paces off"}]]
**Engine lines to narrator:** 1. SEARCHES the dark gap beneath the root plate, from a few paces off for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 24) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** He stopped five paces short, where the fern still stood between him and the hollow, and looked.

Rain made the gap steam faintly, water dropping off the root plate's edges in a fine curtain. Behind it the dark was not deep. The light reached far enough under to show a bedding shelf worked into the mold — a long pressed hollow, rimmed with pale splinters of chewed wood and old bone fragments, the smaller ones clean split for the marrow. Nothing lay on it now. Whatever had slept there had risen before the rain, or during it.

It was the second thing the light found that held him. The hollow under the root plate went through — a black seam on the far side, a low opening out the back of the trunk where the ground fell away into deeper shadow, big enough for a lean body to pass. He had come in by the front. The den had two doors.

And in that back seam, low, at the level of the ground, two eyes.

The big wolf stood in the far opening, grey-flanked, head no higher than the fern roots, and it did not move. Rain ran off its guard hairs in beads. It had been watching — how long he could not say — and it watched him still, ears up, the deep chest utterly still behind the fall of water. It filled the opening the way a filling doorway fills it. Bigger than the yearling. Bigger than the pasture kill.

Then the head tilted, slow, one ear swinging forward and the other back, and its nose worked once at the air — at the rain, at the fern corridor behind him, at something in the wind he could not smell — and the lips drew back a short way from the teeth. Not a snarl yet. A reading.

It shifted one forepaw forward onto the wet mold, out of the den, deliberate as a man stepping off a porch.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dark gap beneath the root plate, from a few paces off","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":24,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.glassmere.uml…
**World events:** place+ loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.the_den_beneath_the_fallen_root_plate (site, parent loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere) · place.updated {"id":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.the_den_beneath_the_fallen_root_plate","set":{},"report":{"by":null,"how":"seen","where":null,"turn":31,"minute":2035}} · entity+ mon.big_grey_wolf big lone grey-flanked wolf, deep-chested big_grey_… · scene.entered {"id":"mon.big_grey_wolf","band":null} · entity.updated {"id":"mon.big_grey_wolf","set":{"habitat":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","life_stage":"adult"}} · entity.updated {"id":"mon.big_grey_wolf","set":{"variation":"strong"}} · entity.updated {"id":"mon.big_grey_wolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":7,"rank":"F","type":"normal","variation":"strong","max_hp":61,"atk":25,"def":2,"mdef":2,"i… · scene.position {"id":"mon.big_grey_wolf","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.big_grey_wolf","level":"aware"} · thread.set {"thread":{"id":"thread.t28.1","text":"The bedding hollow in the root-plate den lies empty; the wolf rose before or during the rain.","kind":"sign","status":"open","since":{"turn":28,"minute":1980},"updated":{"turn":31,"… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t31.m70.ep","turn":31,"minute":2045,"text":"denser stand of oaks: {p…
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d1 09:55 → d1 10:05; gold 55 hp 95 xp 175 lvl 3 → gold 55 hp 95 xp 175 lvl 3; present ["big lone grey-flanked wolf, deep-chested*[mon.big_grey_wolf]"]
**Player's next observation:** The wolf counts toward the contract (L4–7, 1/4 done). It is aware and stepping out — likely hostile fight ahead.

## Turn 36 (chat 71/72, reply: narrator)
**Player (via mixed):** I raise my staff and cast Arcane Bolt at the big grey wolf as it steps out of the den.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.big_grey_wolf","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true}],"looks":null,"problem":null}
*intent:* Fight the big wolf to advance the wolf contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.big_grey_wolf","quote":"I raise my staff and cast Arcane Bolt at the big grey wolf as it steps out of the den"}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left the staff before the wolf finished its step.

It closed the five paces in one long gather of muscle, low to the ground, and hit him before the light of the casting had even faded — jaws finding the meat of his thigh, a wrenching pull that spun him half around and put fire down to the bone. Rain, mold, blood in his nose. He caught himself on the staff and tore free, staggering back a step, and the wolf came around off the turn with its head swinging low.

The bolt took it in the shoulder as it gathered again. Grey fur blackened and split; the animal flinched hard sideways, a yelp cracking out of it, deep chest heaving — but it did not give ground. It came on through the fern with its wounded shoulder dipping.

The second bite caught him high on the other thigh, teeth punching through cloth, the shake shorter this time but no lighter, and then it let go and circled, hackles up, breathing hard through its nose. Blood ran from its shoulder into the wet mold. His own leg was burning where the first grip had hold of him, and the second throbbed with his pulse.

They stood apart by a few paces now, both of them in the rain, the wolf between him and the two doors of the den, its dark eyes fixed on the staff. The fern corridor at his back ran empty to the bright of the open pasture.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t32","phase":"ACTIVE","round":2,"order":["mon.big_grey_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":3,"r… · resource.changed {"id":"pc","resource":"hp","value":52} · resource.changed {"id":"pc","resource":"mp","value":114}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4086,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d1 10:05 → d1 10:05; gold 55 hp 95 xp 175 lvl 3 → gold 55 hp 52 xp 175 lvl 3; present ["big lone grey-flanked wolf, deep-chested*[mon.big_grey_wolf]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** I cast Arcane Bolt at the wounded wolf again.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish the big wolf with magic before it bleeds me out

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.big_grey_wolf","quote":"I cast Arcane Bolt at the wounded wolf again."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left the staff with the wolf still gathering itself to close.

It took the animal mid-stride, square in the chest this time, and the crack of it went through the oak stand louder than the rain. The big grey's front legs buckled. It went down onto the wounded shoulder, slid a body's length through the wet fern, and lay with its hindquarters still twitching once, twice — then not at all. The deep chest heaved twice more against the mold and stopped.

Then the hollow was only rain again. Water ran off the root plate, off the standing sail of the root, and pooled in the wolf bed where the bones were. The fern corridor at his back still held its thread of open light toward the pasture, and the only breathing in the stand was his own, rough in time with the throb of both bitten thighs.

The rain had washed the big wolf's flank pale where the blood had run out of it — a grey year gone, maybe more, the deep chest, the old scars ridging one foreleg. Bigger up close than it had looked filling the den's door.

The pouch sat against his hip with the same light, weightless fullness it kept after every kill; the pelt and the fang had found their way into it without a hand of his. Alongside what the other two had already left him, it made a fair plain of grey by the Guild's ledger, and somewhere in the ledger's arithmetic his own worth had climbed again — the staff's faint warmth still in his grip as the casting worked itself out of him, mana spent, both legs throbbing where the teeth had been.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":104} · entity.status {"id":"mon.big_grey_wolf","status":"dead"} · xp.changed {"id":"pc","xp":685,"amount":510,"reason":"Combat XP (Grey Wolf C 510)"} · level.up {"id":"pc","level":4,"xp_after":385,"need":300,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t32","key":"fight:enc.t32:mage.arcane_bolt"} · encounter.ended {"id":"enc.t32","summary":{"defeated":["mon.big_grey_wolf"],"escaped":[],"xp_awarded":510,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},… · object.added {"id":"obj.loot.grey_wolf.pelt.f","qty":1} · object.added {"id":"obj.loot.grey_wolf.fang.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.big_grey_wolf.status.t33","s":"mon.big_grey_wolf","p":"status","o":"dead","since":{"turn":33,"minute":2045},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","… · knowledge.gained {"who":"pc","about":"f.mon.big_grey_wolf.status.t33","stance":"knows","source":"witnessed","turn":33,"minute":2045} · memory.recorded {"memory":{"id":"m.enc.t32","turn":33,"minute":2045,"text":"Fight at denser stand of oaks: {pc} (Arcane Bolt) vs the big lone grey-flanked wolf, deep-chested — killed.","who":["pc","mon.big_grey_wolf"],"witnesses":["pc"]… · entity.updated {"id":"mon.big_grey_wolf","set":{"looted":"enc.t32"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1211,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d1 10:05 → d1 10:05; gold 55 hp 52 xp 175 lvl 3 → gold 55 hp 52 xp 385 lvl 4; present ["big lone grey-flanked wolf, deep-chested*[mon.big_grey_wolf dead]"]
**Player's next observation:** Wolf C defeated; contract at 2/4; a single low howl answered from deeper in the stand — possibly more wolves nearby; I'm at half HP before casting more.

## Turn 38 (chat 75/76, reply: system)
**Player (via text):** #assign INT 2 WIL 2 VIT 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend level-up points, then plan next step toward the 4/4 wolf count

**System panels:** [SYSTEM // ASSIGN]
INT +2 -> 12
WIL +2 -> 13
VIT +1 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +2 -> 12
WIL +2 -> 13
VIT +1 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":1}
**World events:** —
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d1 10:05 → d1 10:05; gold 55 hp 52 xp 385 lvl 4 → gold 55 hp 52 xp 385 lvl 4; present ["big lone grey-flanked wolf, deep-chested*[mon.big_grey_wolf dead]"]
**Player's next observation:** HP 52/105, MP 104/148 after two bites; howl answered from inside the stand — more wolves may be present.

## Turn 39 (chat 77/78, reply: narrator)
**Player (via text):** I take a step back toward the fern corridor and listen for the wolf that answered the howl, checking the pasture-side before I decide to press deeper or withdraw.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Assess the stand before hunting the remaining wolves

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fern corridor"},"quote":"I take a step back toward the fern corridor"},{"seq":2,"type":"activity","kind":"search","what":"listening for the wolf that answered the howl","minutes":null,"until":null,"quote":"listen for the wolf that answered the howl"}]]
**Engine lines to narrator:** 1. MOVES — to the fern corridor, within denser stand of oaks: he stays at denser stand of oaks; no other place is reached by this step. / 2. SEARCHES listening for the wolf that answered the howl for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 12) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** He backed down the fern corridor, one careful step at a time, the staff up and the dead wolf's dark eyes at the edge of his sight until the root plate's sail cut them off. Rain dripped off the fern heads around him. The pasture-side opening showed its thread of grey light, empty, the ride beyond it bright with morning water.

He stopped where the corridor met the ride and listened.

For a long moment there was only rain on oak leaves and his own blood-heavy pulse in both thighs. Then the sound came — not a howl this time but movement, low and to the north along the ride: the soft double percussion of paws in wet leaf mold, unhurried, coming down the treeline toward the dense stand. A branch whipped back somewhere with a wet slap. Then a pause, long enough that he half believed he had imagined it, and a single low whine — not pain, something more like calling — from perhaps a hundred paces out on the ride, still out of sight past the oaks.

One animal, by the rhythm of the steps. Not large — the padfall was light, a young thing's — and it did not come straight on. It moved the way the other one had moved that morning along the firebreak: angles, stops, the nose working. Headed, as far as he could tell from the shifting of the sound, for the same stand of oaks he stood in. For the den.

Which meant the way he had come lay between him and it, and it did not yet sound as if it had caught his scent — the rain was in his favor, and the wind, faintly, was at his back.

Behind him the dead wolf lay cooling under the root plate. Ahead the ride ran south toward the pasture and the broken hedge, and the paws in the wet leaves came on, a little nearer with each stop.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"listening for the wolf that answered the howl","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":12,"success":true,"claimed":true,"by":"engine","seq":2,"quarry":{"population":"loc.glassmere.umland.the_… · search.quarry {"seq":2,"turn":34,"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","result":{"kind":"trail","ref":"thread.t34.1"}}
**World events:** entity+ mon.cryoung_wolf_ridge young, light-footed wolf circling with a cr.young_… · scene.entered {"id":"mon.cryoung_wolf_ridge","band":null} · entity.updated {"id":"mon.cryoung_wolf_ridge","set":{"habitat":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","life_stage":"adult"}} · entity.updated {"id":"mon.cryoung_wolf_ridge","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":7,"rank":"F","type":"normal","max_hp":51,"atk":21,"def":1,"mdef":1,"init":16,"attack"… · scene.position {"id":"mon.cryoung_wolf_ridge","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.cryoung_wolf_ridge","level":"unaware"} · time +10 (activity) · thread.set {"thread":{"id":"thread.t34.1","kind":"sign","status":"open","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","quarry":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_o… · memory.recorded {"memory":{"id":"m.t34.m78.ep","turn":34,"minute":2055,"text":"denser stand of oaks: {pc}: \"I take a step back toward the fern corridor and listen for the wolf that answered the howl, checking the pasture-side before I … · pulse.outcome {"v":2,"turn":34,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2…
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d1 10:05 → d1 10:15; gold 55 hp 52 xp 385 lvl 4 → gold 55 hp 52 xp 385 lvl 4; present ["big lone grey-flanked wolf, deep-chested*[mon.big_grey_wolf dead]","young, light-footed wolf circling with a*[mon.cryoung_wolf_ridge]"]
**Player's next observation:** HUD refused Arcane Bolt at LONG range; the closer move and the cast go together this turn.

## Turn 40 (chat 79/80, reply: narrator)
**Player (via mixed):** I step closer and cast Arcane Bolt at the young wolf while it is still unaware.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.cryoung_wolf_ridge","ok":true}],"looks":[{"hud":["aim:mon.cryoung_wolf_ridge","action:skill:mage.arcane_bolt"],"steps":[{"step":"aim:mon.cryoung_wolf_ridge","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Grey Wolf D is at LONG; Arcane Bolt reaches MEDIUM at most and no movement was declared with i…
*intent:* Close to range and ambush the unaware wolf with Arcane Bolt

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cryoung_wolf_ridge","sprint":null,"quote":"I step closer"},{"seq":2,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cryoung_wolf_ridge","quote":"cast Arcane Bolt at the young wolf while it is still unaware"}]]
**Engine lines to narrator:** 

**Narrator:** He eased a step along the ride's edge, closing what he could of the distance, and the young wolf came round the oak's bole into his line — light-framed, rain-dark at the tips, nose down in the old scent of its dead kin.

The bolt crossed the gap and broke it.

It caught the animal behind the foreleg and folded it into the wet leaves, one yelp cut short, and after that only rain, and the fern ticking, and the last small shudder of a body that had stopped being a threat between one heartbeat and the next.

Then the stand was quiet in a way the morning had not been all through the fight. The dead young wolf lay small against the big root plate's shadow, a den's worth of grey now still, and against his hip the pouch carried its weightless fullness — another pelt, more fangs, gathered without a hand of his.

Something settled into him as the casting drained out, deeper than spent mana: a widening, like a door unbarred. Strength the ledger had not yet weighed sat ready to be laid where he chose, five points of himself to place, and the burn in both bitten thighs felt somehow more governable for it. The bolts came surer too — he could feel it in the staff, the way the aiming heat gathered faster and held truer — the work of the morning written into his hands.

Four now. The yearling at the verge, the grey that had come out of the treeline, the big deep-chested wolf at its own den door, and this last small one. Whatever the Guild's ledger wanted from Wolves Worrying the Flock, the flock had no wolves left to worry it, as far as the rain and the hollow showed — the contract slip's seal warm at READY against his pack, waiting only for the walk back and a front desk.

He stood in the ride with the staff in both hands and no wolf left breathing in the stand, the fern corridor running south to the pasture and the broken hedge, and the whole wet morning open in front of him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t35","phase":"ACTIVE","round":1,"order":["mon.cryoung_wolf_ridge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level"… · resource.changed {"id":"pc","resource":"mp","value":95} · entity.status {"id":"mon.cryoung_wolf_ridge","status":"dead"} · xp.changed {"id":"pc","xp":805,"amount":420,"reason":"Combat XP (Grey Wolf D 420)"} · level.up {"id":"pc","level":5,"xp_after":405,"need":400,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t35","key":"fight:enc.t35:mage.arcane_bolt"} · encounter.ended {"id":"enc.t35","summary":{"defeated":["mon.cryoung_wolf_ridge"],"escaped":[],"xp_awarded":420,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp"… · object.added {"id":"obj.loot.grey_wolf.pelt.f","qty":1} · object.added {"id":"obj.loot.grey_wolf.fang.f","qty":3}
**World events:** scene.awareness {"id":"mon.cryoung_wolf_ridge","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.cryoung_wolf_ridge.status.t35","s":"mon.cryoung_wolf_ridge","p":"status","o":"dead","since":{"turn":35,"minute":2055},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.cryoung_wolf_ridge.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":2055} · memory.recorded {"memory":{"id":"m.enc.t35","turn":35,"minute":2055,"text":"Fight at denser stand of oaks: {pc} (Arcane Bolt) vs the young, light-footed wolf circling with a — killed.","who":["pc","mon.cryoung_wolf_ridge"],"witnesses":[… · entity.updated {"id":"mon.cryoung_wolf_ridge","set":{"looted":"enc.t35"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1496,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Wolves Worrying the Flock at Hollowmere Pastures\" is still IN PROGRESS: the engine counts 3 of 4 grey wolf defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks","atName":"denser stand of oaks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere); d1 10:15 → d1 10:15; gold 55 hp 52 xp 385 lvl 4 → gold 55 hp 52 xp 405 lvl 5; present ["big lone grey-flanked wolf, deep-chested*[mon.big_grey_wolf dead]","young, light-footed wolf circling with a*[mon.cryoung_wolf_ridge dead]"]
**Player's next observation:** Contract slip reads READY per narration, but engine still shows 3/4 — turning in only after the count updates.

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** I follow the fresh trail's direction only long enough to confirm no fifth wolf is close, then turn south along the ride toward Hollowmere Pastures and the broken hedge, keeping to the fern corridor.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sweep briefly for a fifth wolf, then start back to turn in the contract

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"follow the fresh wolf trail to confirm no fifth wolf is close","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I follow the fresh trail's direction only long enough to confirm no fifth wolf is close"},{"seq":2,"type":"go","to":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides","relation":"continue","mark":null,"after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"then turn south along the ride toward Hollowmere Pastures and the broken hedge, keeping to the fern corridor"}]]
**Engine lines to narrator:** 1. SEARCHES follow the fresh wolf trail to confirm no fifth wolf is close for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 69) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it. / 2. GOES — to along the firebreak rides: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He went back up the fern corridor to the hollow and gave the trail a careful quarter hour, nose down over the prints at the den's mouth, the churn of the last fight's mud, the dark spatter the rain was already thinning. Nothing came of it. The rain had been at the ground too long; whatever might have led off from here had been washed into the general wet of the morning, and he turned up no fresh padfall, no dragged scent line, no spoor leaving the stand in any direction at all. If something had gone out that way, the ground kept it to itself.

He turned south instead and took the fern corridor at a walk, out of the oaks and along the firebreak ride with the wind still at his back and the rain easing to a thin drizzle. The dead yearling passed in a clause of grey at the ride's verge, the deep-chested wolf's den behind him filling again with the hush of dripping canopy.

The pasture came up out of the mist the way it had that morning — long wet grass, the grey sky mirrored in the waterlogged hoofprints, the fold's low fence a dark line in the middle distance. The broken hedge showed ahead, a ragged gap in the field boundary, and past it the treeline where all of this had started. He reached the ride's end at the pasture's edge and stopped there, staff in one hand, the hollow and the hedge and the whole quiet green of Hollowmere open before him, the contract slip's seal showing READY against his pack — the Guild's ledger still holding its fourth wolf somewhere out in the countryside, if there was one.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"follow the fresh wolf trail to confirm no fifth wolf is close","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":69,"success":false,"claimed":false,"by":"engine","seq":1,"quarry":{"population":"loc.gla… · resource.changed {"id":"pc","resource":"mp","value":96,"why":"travel","fraction":5100} · check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.al…
**World events:** moved → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides · time +15 (travel) · time +15 (activity) · scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t36.m82.ep","turn":36,"minute":2085,"text":"along the firebreak rides: {pc}: \"I follow the fresh trail's direction only long enough to confirm no fifth wolf is close, then turn south along the ride to… · pulse.outcome {"v":2,"turn":36,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1356,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["ARRIVAL STEALTH — along the firebreak rides: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides","atName":"along the firebreak rides","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.denser_stand_of_oaks (denser stand of oaks < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (along the firebreak rides < the pasture-lands and wood-edge of Hollowmere); d1 10:15 → d1 10:45; gold 55 hp 52 xp 405 lvl 5 → gold 55 hp 52 xp 405 lvl 5; present []
**Player's next observation:** Contract slip says READY per narration, but the engine still shows 3/4 — I will trust the engine count, not the slip.

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** I spend my level-up points with #assign INT 2 WIL 2 VIT 1.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend the five free stat points

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The settling went through him where he stood, unhurried, like rain finding its level. Two of the five points sank into the thinking part of him and the aiming heat behind the staff sharpened as if a fog had been wiped off glass; two more went deeper, into the steadiness that the bites in his thighs had been quietly taxing all morning, and the last went down into flesh, the torn muscle there easing a shade, the cold of the wet morning standing off him a little better than it had. The ledger took it all without complaint, and the only sign was that his hands, when he flexed them on the staff, felt like the hands of someone who had done this before.

He was still at the ride's end with the pasture opening before him when the wood gave its answer.

Not ahead — left, from the treeline south of the broken hedge, where the day's reports had put a single grown wolf crossing in daylight. It came out of the wet grass twenty paces up the hedge line and stopped in the open, and it did not look like the others. Bigger through the shoulders than the yearling, a grey the color of the drizzle itself, ribs not showing, one ear ragged at the edge as if the rain were the least of what it had survived. It had been trailing him — he could see that now in the way it stood, head high, nose working over the wind at his back, no interest in the den or the dead behind him. Its interest was the man at the ride's end.

It did not snarl. It walked forward instead, along the hedge, angling to cut the line between him and the broken gap, unhurried the way old things are unhurried, and the ragged ear stayed pricked at him the whole while. Four paces it covered, then six, close enough now that the grey of its flank showed wet where the rain caught it, and it stopped again with the hedge at its back and the whole southward path between him and Hollowmere folded into the ground it stood on.

Advantage sat on it plainly. Old, heavy, alone and unbothered by being alone.

The staff came level without his deciding it, and the wolf's tail dropped at the sight of it, and there they stood across twenty paces of waterlogged grass, each waiting to see what the other meant to do about it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.wolfold_ragged_ear old, heavy grown wolf with a ragged ear, wolf.old_… · scene.entered {"id":"mon.wolfold_ragged_ear","band":null} · entity.updated {"id":"mon.wolfold_ragged_ear","set":{"habitat":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere","life_stage":"adult"}} · entity.updated {"id":"mon.wolfold_ragged_ear","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":7,"rank":"F","type":"normal","max_hp":51,"atk":21,"def":1,"mdef":1,"init":16,"attack"… · scene.position {"id":"mon.wolfold_ragged_ear","band":"LONG","cover":"none"} · REJECTED hostile:attack_commitment  · thread.set {"thread":{"id":"thread.t37.1","text":"An old ragged-eared grey wolf has turned on Alaric at the ride's end, barring the southward path to Hollowmere.","kind":"threat","status":"open","since":{"turn":37,"minute":2085},"u… · memory.recorded {"memory":{"id":"m.t37.m84.ep","turn":37,"minute":2085,"text":"along the firebreak rides: {pc}: \"I spend my level-up points with #assign INT 2 WIL 2 VIT 1.\"","who":["pc"],"about":["mon.wolfold_ragged_ear"],"witnesses":… · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5018,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["the old, heavy grown wolf with a ragged ear, has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides","atName":"along the firebreak rides","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (along the firebreak rides < the pasture-lands and wood-edge of Hollowmere) → loc.glassmere.umland.the_pasture_lands_and_wood_edge_of_hollowmere.along_the_firebreak_rides (along the firebreak rides < the pasture-lands and wood-edge of Hollowmere); d1 10:45 → d1 10:45; gold 55 hp 52 xp 405 lvl 5 → gold 55 hp 52 xp 405 lvl 5; present ["old, heavy grown wolf with a ragged ear,*[mon.wolfold_ragged_ear]"]
**Player's next observation:** The #assign failed — an ACTIVE SCENE blocked it, so the 5 points are still free. Grey Wolf E (L4+, counts toward the contract) stands at LONG range.

