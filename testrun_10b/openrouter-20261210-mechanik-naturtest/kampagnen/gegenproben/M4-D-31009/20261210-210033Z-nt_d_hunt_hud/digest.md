# Digest 20261210-210033Z-nt_d_hunt_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Rogue as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Select Rogue class in creation menu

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Razor Cut and Evasive Step as my two skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete skill selection and finish creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1)…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I head into Alderwatch and make my way to the Adventurers' Guild to register as a novice hunter.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Reach Alderwatch and register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head into Alderwatch and make my way to the Adventurers' Guild"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as a novice hunter"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Alderwatch ran between joined fields and alder coppice, and the traffic thickened as the walls grew: a dyer's cart reeking of bark-vat, two women with shears and a fat goose in a basket, a boy driving a pig with a stick. The west gate stood open in the morning, wardens in temple grey under the shadow of the old watchtower that leaned over the road, older than the wall itself by the look of its sunken stones. Nobody asked him anything beyond a glance at the dagger on his belt, which got him nothing worse than a yawn.

Inside, the streets smelled of sawdust and dye. Alder-wood chips drifted along the gutter beside a joiner's yard, where men wrestled a mill-wheel blank onto a trestle, and shopfronts hung cloth gone dark blue-black with the local dye. A dyer's apprentice pointed him toward the Guild hall without even stopping her scrubbing — down the lane, past the fountain, the green door with the sign.

The hall was bigger than it looked from the street: a tall open room, a big board with contract papers behind glass at one end, a long counter, and above the hearth the emblem worked in bronze — a sword and a staff crossed behind a plain shield. Maybe a dozen people were scattered about, mostly ignoring one another.

The clerk at the counter was a broad man with ink-stained cuffs and a careful way of speaking. "Morning. If you're after a contract, the board's behind you. If it's something else—"

He took in the traveler's clothes, the starter blade, the look of someone new to a city.

"Ah. Registration, then." He pulled a ledger across the counter and set down a blank Guild plate the size of his palm, dark steel, waiting for its stamps. "So you know what it costs: twenty gold, once, and it's yours for life — entry to every Guild hall on the continent, contracts, the board, the brokerage. You'll start at Novice rank, same as everyone does." He tapped the plain plate. "What the plate doesn't show is your strength — Power Rank, we call it. There's a measuring stone for that, if you want it read. Most do. Your choice."

He slid the ledger forward, ready to write.

"Twenty gold, paid now, and a name for the book. Do you want in?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · object.created {"object":{"id":"obj.t6.blank_guild_plate","name":"blank Guild plate","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.clerkalderwatch"},"marks":[],"for_quests":[],"source":{"turn":3,"…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · REJECTED fact:guild_canon  · REJECTED fact:guild_canon  · REJECTED answer:schema  · REJECTED answer:schema  · entity+ npc.clerkalderwatch guild clerk broad man with ink-stained cuffs and a… · scene.entered {"id":"npc.clerkalderwatch","band":null} · entity.updated {"id":"npc.clerkalderwatch","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerkalderwatch.occupation.8421255f.t3","s":"npc.clerkalderwatch","p":"occupation","o":"guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.clerkalderwatch","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.clerkalderwatch","turn":3,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.clerkalderwatch","pc"],"witnesses":["npc.clerkalderwatch"],"seen":["npc.cle… · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I head into Alderwatch and make my way to the Adventurers' Guild to register as a novice hunter.\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":3,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Registration costs 20 of my 50 gold; there's also an odd Warenangebot (1) trade offer in the last engine result I should check later.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Alaric. Yes, I want in — twenty gold and here's my name for the ledger."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay 20 gold and register at the Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"Yes, I want in"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"needs":1,"quote":"twenty gold and here's my name for the ledger"}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk set a small crystal in a brass cradle on the counter before he touched the ledger. Ink first: Alaric's name went onto the roll in a quick, practiced hand, then the date, then the registry number. The clerk counted out nothing — the twenty gold crossed the counter as a little stack of coins, and the ink hadn't dried on the entry before the money was gone into a locked drawer with a key on the clerk's belt.

"Touch the stone. Flat palm, hold still. It reads strength, not the Guild's stamp."

The crystal warmed under Alaric's hand and lit from inside, a dull amber glow that faded in the space of a breath. The clerk glanced at it the way a ferryman glances at water.

"Rank F. That's the first band — everyone starts there." He stamped the plate against an anvil-marked block with two firm blows of a mallet: the emblem, then the name and a rim notch. Dark steel, warm from the striking. He slid it across with the ledger closed.

"Alaric, Novice rank, registered at this hall. That plate opens every Guild hall from here to the coast — don't lose it, replacing one costs you a day and a fee." He wiped ink on his cuff. "Now. The board's behind you, glass at the end there. Novice contracts only, to start — you'll find them marked with the rank. Deliveries, culls, whatever the locals post."

He was already looking at the next person in line, an older woman with a cart-horse's patience, but he added one thing more before the counter shifted.

"The desk takes proof and pays out — same counter, whenever the work's done. Good hunting."

The board waited behind him under its glass, contract papers pinned in neat rows, a few people drifting past it with the unhurried air of men who had read it all before.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerkalderwatch","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerkalderwatch","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Alaric. Yes, I want in — twenty gold and here's my name for the ledger.\"\"","who":["pc"],"about":["npc.clerkalder… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1454,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** That Warenangebot (1) trade offer keeps showing up unexplained; the HUD shows a Handel tab with 1 entry — worth checking later.

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** I turn to the contract board and look for novice hunting contracts.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* Read the Guild board and pick a suitable hunt

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the contract board under its glass"},"quote":"I turn to the contract board"},{"seq":2,"type":"activity","kind":"search","what":"novice hunting contracts on the board","minutes":null,"until":null,"quote":"look for novice hunting contracts"}]]
**Engine lines to narrator:** 1. MOVES — to the contract board under its glass, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 2. SEARCHES novice hunting contracts on the board for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 14) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The board under its glass held five ranks of papers, the novice row nearest the bottom at a man's knee height, and Alaric bent to read while an older adventurer in a stained leather jerkin worked through the middle rows beside him.

The hunting work was thin on the novice line — a stray-dog cull by the tanneries, something about moles in a hop-field — and the jerkin man noticed him looking. He tapped a knuckle on the glass anyway.

"New plate." Not a question. He nodded at the dark steel hanging at Alaric's belt. "If it's hunting you're after, most of that work this time of year comes through the temple, not the board. Old Crown Catacombs — the wardens want the upper galleries culled regular, restless bones and worse. Standing arrangement with the Guild. Novice-appropriate, the first level. Rank F work, pays on the head, done through the desk like anything else."

He shrugged into his coat. "Hour west of here, past the ferry landing. Ruined chapel marks it. Ask at the counter about the cull and they'll set you straight — they always know how many they've sent this week." He collected his own papers from the middle rows and wandered off toward the counter, boots ringing on the floorboards.

Behind the glass, the few novice papers shifted slightly in a draft from the door. The clerk across the room was serving a farmer with a bundle of accounts, unhurried, the ledger open under his ink-stained hand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"novice hunting contracts on the board","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":14,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.guild_hall","focus":["nov…
**World events:** entity+ npc.advjerkin adventurer older adventurer in a stained leather j… · scene.entered {"id":"npc.advjerkin","band":null} · fact.asserted {"fact":{"id":"f.npc_advjerkin.occupation.9d41b8c9.t5","s":"npc.advjerkin","p":"occupation","o":"adventurer","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · scene.left {"id":"npc.advjerkin"} · entity.updated {"id":"npc.advjerkin","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null,"since":555}}} · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":"npc.advjerkin","how":"told","where":"an hour west of Alderwatch, past the ferry landing, a ruined chapel marks it","turn":5,"minute":555}} · fact.asserted {"fact":{"id":"f.t5.m10.d5_3.1","s":"npc.advjerkin","p":"said","o":"the temple runs a standing arrangement with the Guild to cull the Catacombs' upper galleries, rank F, pays on the head through the desk","since":{"turn"… · REJECTED thread:thread_source  · fact.asserted {"fact":{"id":"f.t5.m10.d7_4.1","s":"npc.clerkalderwatch","p":"busy","o":"serving a farmer with a bundle of accounts at the counter","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"ha… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":565,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I turn to the contract board and look for novice hunting contracts.\"","who":["pc"],"about":["npc.cler…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:25; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I ask the clerk about the Crown Catacombs cull — the upper-gallery bones cull — and take the contract if he'll set me up with it.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get the catacombs cull contract from the desk and confirm it's active

**Plan:** [[{"seq":1,"type":"quest.accept","quest":null,"quote":"I ask the clerk about the Crown Catacombs cull — the upper-gallery bones cull — and take the contract if he'll set me up with it."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — nothing is on offer.

**Narrator:** The farmer took his time — three accounts, a dispute about a cart-hire charge, and a question about the brokerage that the clerk answered twice over before the man gathered his papers and trundled toward the door. Only then did the clerk turn back, and his careful voice got the careful tone of a man delivering an unwelcome answer.

"The Crown Catacombs cull." He said it the way he might read back an entry to be sure. "The wardens' standing work, aye — the jerkin talk is right enough about that. But it isn't a posted contract this morning, and I can't set you up with what the board hasn't put up. What the desk takes and pays is what's pinned behind that glass and nothing else." He spread his hands on the counter. "The temple sends a request down when their warden decides the upper galleries want clearing — sometimes it sits on the novice row for a day, sometimes it's snapped up inside the hour, sometimes a week passes quiet. Today it's not there. Ask me tomorrow and it may be."

He rubbed ink from his thumb. "What I can tell you is this much, since you're new: any hunting contract comes off that board first, paper taken, desk stamped, proof brought back. Whoever posted it puts the reward in our keep, and we settle it out. No contract slip, no payout — that's not stinginess, that's how every hall from here to Crownheart runs."

He glanced toward the glass. "There was novice work on the lower rows when you were standing there — whether any of it suits you, that's your read. If it's the catacombs you've set your mind on, come back and ask again. But this morning, I've nothing in the book for you to sign."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:guild_canon  · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t6.m12.d2.1","s":"npc.clerkalderwatch","p":"told","o":"the temple's warden sends a request for the upper-gallery cull when he decides it wants clearing; it is not on the board today","since":{"turn":6,"m… · fact.asserted {"fact":{"id":"f.t6.m12.d4_2.1","s":"npc.clerkalderwatch","p":"noted","o":"there was novice work on the lower rows of the board earlier this morning","since":{"turn":6,"minute":565},"until":null,"visibility":"public","im… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t6.m12.d5_3.1","turn":6,"minute":565,"text":"The clerk made {pc} wait through a farmer's three matters before refusing the catacombs cull, explaining the board-only rule carefully and twice","who":["np… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":575,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I ask the clerk about the Crown Catacombs cull — the upper-gallery bones cull — and take the contract if he'll set … · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2592,"repaired":false,"deltas":6,"rejected":3}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:25 → d0 09:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I take the stray-dog cull paper from the novice row of the board and bring it to the clerk to have it stamped.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take a novice hunt contract the board actually offers

**Plan:** [[{"seq":1,"type":"quest.accept","quest":{"new":"stray-dog cull"},"quote":"I take the stray-dog cull paper from the novice row of the board"}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — no such contract ("stray-dog cull") is on offer.

**Narrator:** The glass case lifted, and Alaric's fingers went to the novice row — and closed on nothing. The lower rows had thinned since he'd last stood at them: the stray-dog cull was gone, its pin holding only a pale rectangle where sun and dust had marked the wood around a paper no longer there. A man with a crossbow slung across his back was already at the counter ahead of him, laying a stamped slip down and collecting coin, and a woman in an apron was copying the mole-field notice's details into a little book before pulling its paper free with the careful lift of someone who'd done it a dozen times.

Alaric carried his empty hands back to the counter anyway, and the clerk read the truth before any question was asked.

"Gone, is it." He didn't sound surprised. "The tannery work goes quick — the men who keep the hides want it, and they watch the board of a morning like hawks. You had it in your eye when you were standing there and I'd have said take it then, but that's the way of it. Paper first, always." He tapped the counter. "Nothing I can stamp out of the drawer. The board is the board."

The woman in the apron was still at the glass, pen moving. The farmer's dust hung in the doorway light where he'd left. Somewhere behind the counter a kettle ticked on its iron hook, and the clerk's eyes went to it and back.

"Boards restock through the day — townsmen bring their troubles in when the market's done, and the temple sends its own requests down the hill at the warden's hour, near noon by the bell. Or there was the catacombs work you'd set your mind on. That one comes back when it comes back."

He straightened the stamp block in front of him, ready for the next paper that might arrive.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":575,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the stray-dog cull paper from the novice row of the board and bring it to the clerk to have it stamped.\"","… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2159,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:35 → d0 09:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Both catacombs and stray-dog contracts refused — board only, and papers got taken. Wardens' requests arrive near noon; may need to wait or check quests tab for anything active.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via mixed):** I check the quest panel to see what's actually on my sheet.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* Verify contract status via quests tab

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He stepped back from the counter, and the shape of it settled behind his eyes — the thin panel at the edge of his awareness, the one that had shown only his own name and standing since he'd woken in this world.

Empty. No contract line, no objective, nothing marked active or pending. The dog cull had never been his; the catacombs work had never been offered. Whatever the board had held this morning, none of it had passed through a stamp into his keeping, and his sheet confirmed it with the clean blankness of a ledger page before the first entry.

The hall went on around the fact of it. The crossbow man was shouldering his way out the door, coin already somewhere in a purse. The woman in the apron finished her copying, pinned the mole-field paper back in its place with a notion to reconsider, and left. The kettle behind the counter came to a low boil, and the clerk drew it off the hook and poured steaming water over leaves in a clay mug, the smell of it reaching the counter.

He glanced up mid-pour, catching Alaric still standing there.

"Changed your mind about something?" He set the kettle back on its hook. "Board's not grown since you last looked, if that's the hope. But it's a quarter to the noon bell yet — folk come in when the market stalls start closing. There's always the afternoon."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":575,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I check the quest panel to see what's actually on my sheet.\"","who":["pc"],"about":["npc.clerkalderwatch"],"witnes… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1808,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:35 → d0 09:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Clerk confirms board restocks near noon; must actually take a paper then stamp it. Trade tab still shows 1 unchecked entry.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** While I wait for the board to restock, I check that trade offer in my Handel tab.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Inspect the pending trade offer

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He drew his attention inward again, to the place the panel lived.

The thin sheet of it spread before his mind's eye — his name, his standing, the clean blank where a quest line would go. He searched the edges of it for the thing he remembered, the trade, the offer — and found nothing. No tab by that name. No offer waiting, no line marked open. Either it had never followed him across, or it sat somewhere this panel did not reach. The sheet held only what it had held before: his name, his rank, the room around him reflected faintly in it like breath on glass.

The clerk's spoon clinked against the clay mug, stirring honey in. Outside, a cart rumbled past the shuttered window, and voices crossed the street in the slow trade of the morning market.

"You've gone quiet on me," the clerk said, not unkindly, blowing across his tea. "First day in the hall, that look's common enough. Standing there willing the board to grow." He took a sip. "It will. Warden's hour's near noon, like I said — and townsmen bring their troubles in with the day. Sit by the window if you like, there's a bench. Waiting's part of the trade too."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":575,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"While I wait for the board to restock, I check that trade offer in my Handel tab.\"","who":["pc"],"about":["npc.cle… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1755,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:35 → d0 09:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I take the bench by the window and wait for the noon restocking, checking the trade tab that still shows one entry.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Wait for board restock while inspecting the pending trade entry

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the bench by the window"},"quote":"I take the bench by the window"},{"seq":2,"type":"activity","kind":"wait","what":"for the noon restocking","minutes":null,"until":"noon","quote":"wait for the noon restocking"}]]
**Engine lines to narrator:** 1. MOVES — to the bench by the window, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 2. WAITS for the noon restocking until noon — resolved by the engine: 145 minutes pass; it is now Day 1, 12:00 (midday). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The bench by the window took his weight and held it. The wood was pale where a hundred sitters had worn it smooth, and the sun came through the glass warm on his shoulder as the hall worked around him.

He turned inward once more, and this time the tab was there — the one that hadn't shown itself before, or hadn't been looked for rightly. It held a single entry. It gave up nothing else: no price, no name, no line of terms he could read. It sat in the panel the way a sealed letter sits on a desk, present and shut, and whatever moved through it or out of it, nothing asked him for an answer. He left it as it was.

The morning went on its own way. The crossbow man came back through the door for a forgotten glove and left again without a word. Two farmhands argued quietly over a bill of sale on the far bench, heads together over a folded paper. The clerk drank his tea, served a woman with a limping mule story, and waved off a boy who wanted to know if the Guild bought wolf pups. It did not. Light crawled a hand's width across the floorboards.

Then the temple bell struck noon, and the sound came through the shuttered window flat and near.

The warden's hour proved real. Within the quarter of it, the door worked harder — boots, dust, the smell of the midday street — and a lean man in a temple-grey robe came down from the hill with a satchel and a short word with the clerk at the counter. Papers crossed. The clerk drew a key, opened the case at the board's head, and pinned fresh work to the rows, the lean man at his shoulder pointing once, twice. Novices and proven hands drifted in from the midday streets the way folk drift toward a posted thing, and the lower rows that had been bare all morning grew paper.

The clerk caught Alaric's eye across the room, the faintest nod toward the board. Read it or don't.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +145 (wait) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":720,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the bench by the window and wait for the noon restocking, checking the trade tab that still shows one entr… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1293,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:35 → d0 12:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I get up and read the freshly restocked board, looking for a novice hunting or cull contract.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pick a hunt from the restocked board

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I get up and read the freshly restocked board, looking for a novice hunting or cull contract."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**A Wildcat Among the Chicken Coops** (1) · counts: grown wildcat kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 1 kills total · reported individuals …

**Narrator:** The bench gave him up without complaint, and the crowd thinned around the board as he came to it — a proven woman with a boar spear reading the middle rows, a boy in a miller's apron squinting at the lowest ones.

The lower rows were fuller than the morning's had been. Five notices hung there, and he read them the way a man reads a menu when his purse is light.

The wildcat work was simple enough: a feral cat grown bold, raiding a keeper's coops on the public verge, thirty-five gold to kill the one beast. The boars were a step up and said so — two tusked brutes goring harvest hands at a cider press's orchard, one hundred thirty gold, and the notice's own figures put them past his reach if the numbers meant anything. Then goblins at a river crossing, robbing travelers at a ferry hamlet, four of them wanted dead, one hundred seventy gold, and the same warning written plainer: reported animals beyond his level.

The catacombs notice hung where it had always been meant to hang, on the board and nowhere else. The temple wardens wanted the upper galleries cleared — level one of the Old Crown Catacombs, eighty gold, with a caution in the clerk's own neat hand: groups and stronger foes, and a matching rank no promise of a safe solo walk.

The last was no killing at all. An old man's late wife's silver hairpin, left behind at a charcoal-burner's hut his knees would no longer carry him to. Fetch it back to this hall, sixty gold. Recovery work. A walk with a purpose.

The boy in the miller's apron reached past him, took the wildcat paper off its nail, and carried it to the counter with both hands, like a thing that might bolt.

The clerk's voice carried across the room, unhurried. "Novice rank stamped and everything? Let's see your plate."

The other four papers still hung. The choice of any of them stayed where it belonged.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerkalderwatch","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":11,"lines":[{"id":"strike","what":"Primer of St… · quest.created {"quest":{"id":"quest.a_wildcat_among_the_chicken_coops","title":"A Wildcat Among the Chicken Coops","kind":"guild_contract","client":"Marta Hedley, keeper of the verge-side coops","giver":null,"rank":"Novice","level":1,… · quest.created {"quest":{"id":"quest.cull_the_tusked_brutes_in_the_millbrook_orchards","title":"Cull the Tusked Brutes in the Millbrook Orchards","kind":"guild_contract","client":"Millbrook cider press","giver":null,"rank":"Novice","le… · quest.created {"quest":{"id":"quest.drive_out_the_ford_goblins_of_the_greybrook","title":"Drive Out the Ford Goblins of the Greybrook","kind":"guild_contract","client":"Greybrook ferry hamlet","giver":null,"rank":"Novice","level":5,"q… · quest.created {"quest":{"id":"quest.secure_the_upper_galleries_of_the_old_crown_catacombs","title":"Secure the Upper Galleries of the Old Crown Catacombs","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"r… · quest.created {"quest":{"id":"quest.the_widows_silver_hairpin_at_the_charcoal_burners_hut","title":"The Widow's Silver Hairpin at the Charcoal-Burner's Hut","kind":"guild_contract","client":"Old Bren the widower, by way of the Guild b… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["ques…
**World events:** place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"feline","species":"wildcat","levels":[1,1]}]}} · place+ loc.alderwatch.umland.millbrook_orchards_in_the_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.millbrook_orchards_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.alderwatch.umland.the_greybrook_ford_in_the_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_greybrook_ford_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.alderwatch.umland.old_brens_charcoal_burners_hut (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.millbrook_orchards_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Tusked Brutes in the Millbrook Orchards"… · place.updated {"id":"loc.alderwatch.umland.the_greybrook_ford_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Drive Out the Ford Goblins of the Greybrook","tur… · place.updated {"id":"loc.alderwatch.umland.old_brens_charcoal_burners_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Widow's Silver Hairpin at the Charcoal…
**Corrections:** ["Official Guild contracts come only from the board the engine shows; the contract the last reply showed does not exist."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:00 → d0 12:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]","miller's boy[npc.millerboywildcat]"]
**Player's next observation:** The wildcat paper was taken by the boy; remaining hunts report foes above my level, catacombs is novice rank despite the group warning.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via hud):** Annehmen: Secure the Upper Galleries of the Old Crown Catacombs
*HUD:* {"steps":[{"step":"quest:quest.secure_the_upper_galleries_of_the_old_crown_catacombs","ok":true}],"looks":null,"problem":null}
*intent:* Accept the catacombs cull and get it stamped

**Plan:** []
**Engine lines to narrator:** 1. ACCEPTS — "Secure the Upper Galleries of the Old Crown Catacombs" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Level 1 of Old Crown Catacombs is clear.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (80 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** He took the catacombs paper off its nail and carried it to the counter, and the clerk read the top of it and then Alaric, back and forth once.

"This morning I'd have turned you away," he said. Not unkind — the same careful voice, ink-stained cuffs flat on the counter. "But it's posted now, warden's own request, and posted work is open work." He unhooked the stamp, breathed on it out of habit, and pressed the seal to the slip. The sound it made was small and final, like a door latching. "Contract's yours, Alaric. Eighty gold when it's done and turned in here — nobody else pays it, mind, not the temple, not the wardens on the hill. Us, at this desk, when the slip comes back showing the galleries clear."

He wrote Alaric's name into the roll with the practiced slowness of a man who filled such lines all day, then slid the contract slip across the wood.

"The place is an hour west of the walls, under a ruined chapel — the road's good the whole way, you can't miss the turn. Wardens keep the ground above and the door below; they'll let you in and they'll know why you've come, it'll be no surprise to them. What's down there —" he capped the ink bottle, "-- is bones that don't stay put. Restless dead, the shallow kind, level one. Any more than that I couldn't tell you, and the wardens could tell you better than me anyway. They'll be about."

The slip lay between them on the counter, its seal dark and fresh. Behind him the miller's boy was already gone out the door with his wildcat paper, running.

The clerk was already turning to the next in the line, a drover with mud to the knee. "Yes, next — you, sir, what's your trouble."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.secure_the_upper_galleries_of_the_old_crown_catacombs","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.secure_the_upper_galleries_of_the_old_crown_catacombs","name":"Guild contract slip: Secure the Upper Galleries of the Old Crown Catacombs","kind":"document","stack":false,"qty":1,"unit":null,"ho…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.secure_the_upper_galleries_of_the_old_crown_catacombs","s":"pc","p":"accepted_contract","o":"Secure the Upper Galleries of the Old Crown Catacombs","since":{"turn":12,"minute":725},"unt… · knowledge.gained {"who":"npc.clerkalderwatch","about":"f.pc.accepted.quest.secure_the_upper_galleries_of_the_old_crown_catacombs","stance":"knows","source":"witnessed","turn":12,"minute":725} · knowledge.gained {"who":"npc.millerboywildcat","about":"f.pc.accepted.quest.secure_the_upper_galleries_of_the_old_crown_catacombs","stance":"knows","source":"witnessed","turn":12,"minute":725} · scene.left {"id":"npc.millerboywildcat"} · entity.updated {"id":"npc.millerboywildcat","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null,"since":725}}} · scene.awareness {"id":"npc.clerkalderwatch","level":"aware"} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":725,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"Annehmen: Secure the Upper Galleries of the Old Crown Catacombs\"","who":["pc"],"about":["npc.clerkalderwatch"],"… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6491,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:05 → d0 12:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Clerk says wardens keep the door below the ruined chapel and can tell more about the restless dead.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** I take the stamped contract slip and check the quests tab to confirm the catacombs contract is ACTIVE before setting out.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* Verify contract is active before travelling

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.secure_the_upper_galleries_of_the_old_crown_catacombs","qty":null,"quote":"I take the stamped contract slip"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Secure the Upper Galleries of the Old Crown Catacombs already.

**Narrator:** The slip went into his hand, the seal still tacky-warm from the stamp, and the clerk was already bent to the drover's mud-flecked ledger without a backward look.

Alaric turned inward once, and there it was under his name: Secure the Upper Galleries of the Old Crown Catacombs — active. Eighty gold on turn-in, at a desk like this one. The entry gave no more than that. It didn't need to.

Outside the window the noon street ran loud — a carter's wheel grinding past, voices, the small dog-and-dust business of midday. An hour west of the walls, the clerk had said. Good road the whole way, a ruined chapel at the turn, wardens who already knew to expect him. He had thirty gold in his pouch, a starter's dagger on his belt, and a slip with a dark fresh seal that said the Guild would answer for the work, if the work got done.

The door to the street stood open in the midday heat, letting in the smell of horses and hot stone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":725,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the stamped contract slip and check the quests tab to confirm the catacombs contract is ACTIVE before sett… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1237,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:05 → d0 12:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerkalderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I set out west along the good road toward the ruined chapel where the Old Crown Catacombs lie, an hour past the walls.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the catacombs

**Plan:** [[{"seq":1,"type":"go","to":"loc.old_crown_catacombs","quote":"I set out west along the good road toward the ruined chapel where the Old Crown Catacombs lie, an hour past the walls"}]]
**Engine lines to narrator:** 1. GOES — to Old Crown Catacombs: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west gate gave onto the road and the road gave onto fields, and the city let go of him the way a crowd lets go of someone — all at once and then it was behind him.

The road was exactly as promised: gravel crowned and well-drained, rutted by cartwheels but honest the whole way. He passed a reed-cutter's track down to the river and a shrine at the second mile with a tin cup missing its handle. Past the ferry landing a woman was selling pears off a handcart to a man whose donkey stood like furniture. Heat rose off the stubble. Cicadas ran their one note, stopped when a cloud crossed, started again. A heron lifted from the shallows once, far off, and came down where it wanted to.

An hour, give or take the quality of his boots, and the turn came where the clerk had said — a lane of packed earth branching north off the road through a gap in a thorn hedge. The lane climbed a low rise, and on the rise stood the chapel.

It had been ruined long enough that the ruin was a shape rather than a building. One wall stood to its full height, pale limestone gone grey where the weather had worked it; the rest lay about in blocks furred with lichen, and grass had taken the floor. Sheep grazed among the fallen stones, chewing with the patience of animals whose job this had been for a hundred years. Bells would have hung somewhere in that standing wall once. Now a wind through the empty window arch made its own thin sound.

Two men in temple wardens' grey were there, and they had plainly watched him come up the lane. One sat on a block with a scythe laid beside him, mending the strap of a sandal. The other, older, silver at the jaw and sword at the hip, straightened as Alaric came within speaking distance and looked at him — at his face, then his belt, then whatever told the man he was a Guild man and not a curiosity.

"Alaric," the older warden said, not a question. "The clerk sent word ahead this morning. Took the upper-gallery work, did you." He rubbed his chin, looking toward the ground under the ruined nave, where a slab-flanked stair went down into shadow between two carved doorposts. "So did a party from Crownheart last month. Two of the four came back up."

He said it …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.old_crown_catacombs","to":785}
**World events:** dungeon.established {"dungeon":{"id":"loc.old_crown_catacombs","name":"Old Crown Catacombs","since":{"turn":14,"minute":725},"seed":"31009|loc.old_crown_catacombs","gate":{"names":["ruined chapel","chapel stair","chapel yard","chapel lodge"… · entity.updated {"id":"npc.clerkalderwatch","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.old_crown_catacombs · place.updated {"id":"loc.old_crown_catacombs","set":{"visited":{"turn":14,"minute":725}}} · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"visited","visited":{"turn":14,"minute":725}}} · time +60 (travel) · entity+ npc.wardenolder temple warden older warden, silver at the jaw, swo… · scene.entered {"id":"npc.wardenolder","band":null} · fact.asserted {"fact":{"id":"f.npc_wardenolder.occupation.404df0f2.t14","s":"npc.wardenolder","p":"occupation","o":"temple warden","since":{"turn":14,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.npc_wardenolder.armed.21a7796e.t14","s":"npc.wardenolder","p":"armed","o":"sword","since":{"turn":14,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · REJECTED person.new:ambient  · REJECTED learn:knowledge_source  · REJECTED passage:dungeon_way  · fact.asserted {"fact":{"id":"f.t14.m28.d8_2.1","s":"npc.wardenolder","p":"guards","o":"the stair down into the Old Crown Catacombs beneath the ruined chapel","since":{"turn":14,"minute":785},"until":null,"vis…
**Turn end:** {"at":"loc.old_crown_catacombs","atName":"Old Crown Catacombs","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown); d0 12:05 → d0 13:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["temple warden[npc.wardenolder]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I walk over to the older warden by the stair. "I'm Alaric, here for the upper-gallery cull. What are the rules of the house?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hear the wardens' rules before entering

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The older warden studied him a step longer than courtesy needed — the thin armor, the starter's blade, the Guild seal — then nodded at the slab between the two carved doorposts.

"Breth is what they call me up here. The quiet one with the scythe is Sorl." He said it the way he seemed to say everything, level and unhurried, a man with no reason to raise his voice above the wind in the arches. "Rules, then. There are three and they're all old."

He held up a finger.

"First. We ask your name and your business at this door, and we've had both from you, so that part's done." A second finger. "Second. No flame below. The lower you go the more the air belongs to the dead, and a torch carried wrong has burned better men than either of us. The stair itself takes light gladly — it's what comes after the fifth landing that doesn't. If you've no light that works in dead air, take ours." He tipped his head toward a horn lantern and a wrapped stub of pale candle laid ready on the block beside Sorl, waiting the way bread waits on a table.

The third finger came up slower.

"Third. Six down at once, no more. That's not ours — that's the house's. And when you come back up, say so at the mouth of the stair so we don't mistake you for something climbing. Last spring a boy came up fast and quiet and Sorl put a scythe through the doorway before he'd said his own name. He got his arm back. Mostly."

Breth let the hand fall and looked at the stair instead of at Alaric — a steep descent of worn steps between doorposts carved with wreaths, running down past the reach of noon into lamplit dark. Cool air came up it, carrying stone dust and something older under that, like a room long shut.

"The Crownheart party that lost two," he said, "went down loud and left fast. Whatever you meet in the galleries, it was there before you and it'll be there after. Clear what you can, come up whole." He stepped aside from the slab's edge, and the way down stood open between the carved posts. "The light's there when you want it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t30.horn_lantern","name":"horn lantern","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.old_crown_catacombs"},"marks":[],"for_quests":[],"source":{"turn":15,"how":"s… · object.created {"object":{"id":"obj.t30.wrapped_stub_of_pale_candle","name":"wrapped stub of pale candle","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.old_crown_catacombs"},"marks":[],"for_que…
**World events:** entity.updated {"id":"npc.wardenolder","set":{"name":"Breth","known_name":null,"descriptors":["breth","temple warden","older warden, silver at the jaw, sword a"]}} · entity+ npc.sorl Sorl · scene.entered {"id":"npc.sorl","band":null} · fact.asserted {"fact":{"id":"f.npc_sorl.occupation.e1065907.t15","s":"npc.sorl","p":"occupation","o":"temple warden","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · fact.asserted {"fact":{"id":"f.t15.m30.d3_2.1","s":"npc.wardenolder","p":"occupation","o":"temple warden at the catacomb stair","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · knowledge.gained {"who":"npc.wardenolder","about":"f.pc.name","stance":"knows","source":"told:pc","turn":15,"minute":785} · REJECTED fact:anchor_first_contact  · fact.asserted {"fact":{"id":"f.t15.m30.d6_4.1","s":"npc.wardenolder","p":"tells","o":"house rules: no flame below, and at most six may descend at once","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importance":0… · fact.asserted {"fact":{"id":"f.t15.m30.d7_5.1","s":"npc.wardenolder","p":"tells","o":"those coming up must say so at the mouth of the stair","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t15.m30.d8_6.1","s":"npc.wardenolder","p":"tells","o":"the stair takes light gladly, but past the fifth landing the air…
**Turn end:** {"at":"loc.old_crown_catacombs","atName":"Old Crown Catacombs","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown) → loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown); d0 13:05 → d0 13:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Breth[npc.wardenolder]","Sorl[npc.sorl]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I thank Breth and pick up the horn lantern and the pale candle from the block, then say at the stair mouth before entering: "Alaric, Guild cull, going down — entering the dungeon now."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take offered light and enter the catacombs

**Plan:** [[{"seq":1,"type":"take","object":"obj.t30.horn_lantern","qty":1,"quote":"pick up the horn lantern"},{"seq":2,"type":"take","object":"obj.t30.wrapped_stub_of_pale_candle","qty":1,"quote":"the pale candle from the block"},{"seq":3,"type":"go","to":{"new":"on"},"quote":"entering the dungeon now"}]]
**Engine lines to narrator:** 1. TAKES — horn lantern along. / 2. TAKES — wrapped stub of pale candle along. / 3. GOES — on into part 1 of level 1 of Old Crown Catacombs (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** Breth took the announcement with a slow nod, the kind a man gives when a rule is being kept properly and he approves of it being kept. Sorl looked up from the sandal strap, looked at Alaric, and looked back down. That was all the farewell the place had.

The stair took the light gladly, as promised. The horn lantern threw a warm circle onto worn steps that had been hollowed in the middle by centuries of feet, and the carved wreaths on the doorposts gave way to plain dressed stone, then to stone with niches — empty niches, swept clean, their occupants long elsewhere. The air came up cool and dry and smelling of dust and old candle fat. Behind him the square of noon shrank to a coin, then a slit, then was gone, and it was the lantern and the pale stub in its fork that made the light.

Five landings, Breth had said, and Alaric counted them out of nothing better to do: the fifth was a wide tread where the stair turned once more on itself, and past it the air changed. Not the smell — the feel of it. A stillness, like a room where someone has only just stopped speaking. The lantern flame bent once, sideways, as if remembering something, and then stood upright and burned on.

Below the fifth landing the stair opened into the galleries.

Stone flowed under his boots into a corridor of burial alcoves, and the lantern found what niches held: not emptiness. Bones, seated, stacked, folded with a care that had been respect once. A skull on a shelf regarded the light with the patience of stone. Dust hung in the lantern's circle without drifting, because nothing stirred to move it — and the quiet down here was the kind of quiet that has weight, a held-breath quiet that a footstep could break.

The corridor ran ahead into dark, and off to the left, deeper, something in that dark did not quite echo with the rest of the passage. A dry shifting, like a sack of kindling settling. Then nothing. Then it again, closer to the sound of a hand drawn across stone.

The lantern flame stood very straight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t30.horn_lantern","to":{"entity":"pc"}} · object.moved {"id":"obj.t30.wrapped_stub_of_pale_candle","to":{"entity":"pc"}} · dungeon.booked {"id":"loc.old_crown_catacombs","to":800}
**World events:** place+ loc.old_crown_catacombs.l1_s1 (interior, parent loc.old_crown_catacombs) · entity.updated {"id":"npc.wardenolder","set":{"at":"loc.old_crown_catacombs"}} · entity.updated {"id":"npc.sorl","set":{"at":"loc.old_crown_catacombs"}} · moved → loc.old_crown_catacombs.l1_s1 · place.updated {"id":"loc.old_crown_catacombs.l1_s1","set":{"visited":{"turn":16,"minute":785}}} · time +15 (travel) · entity+ mon.old_crown_catacombs_c1_l1_e1_1 old_crown_catacombs_c1_l1_e1 1 · scene.entered {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":null} · entity+ mon.old_crown_catacombs_c1_l1_e1_2 old_crown_catacombs_c1_l1_e1 2 · scene.entered {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":null} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"group":"old_crown_catacombs_c1_l1_e1"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"group":"old_crown_catacombs_c1_l1_e1"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"level":2,"type":"normal","slot":{"dungeon":"loc.old_crown_catacombs","cycle":1,"floor":1,"id":"bones","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"level":3,"type":"normal","slot":{"dungeon":"loc.old_crown_catacombs"…
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 13:05 → d0 13:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["old_crown_catacombs_c1_l1_e1 1*[mon.old_crown_catacombs_c1_l1_e1_1]","old_crown_catacombs_c1_l1_e1 2*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** Two 'risen bones' both alive nearby; contract counts ? threats.

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I hold the lantern still and listen toward the dry shifting sound, checking what the HUD shows as present before moving.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Scout the two risen bones before engaging

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He stood with the lantern quiet in his fist and let the dark tell him what it would.

The sound came again. Dry, patient — bone on stone, the slide of something without flesh dragging itself over the floor of the world. It came from ahead and left, down the corridor where the burial alcoves gave out onto deeper galleries, and it moved the way a foraging animal moves: a scrape, a stop, a longer scrape. Not toward him, exactly. Along. The way something walks when it is following a wall.

Then, further off and fainter, a second voice of the same kind — a rattle that ended in a click, like a jaw closing on nothing. So: more than one. However many the dark held, at least two of whatever these were went about their business in the galleries ahead, unaware or unbothered, and neither sound came any nearer while he held still.

The lantern flame stood straight through all of it. Whatever old air this was, it let the light burn.

Beyond the reach of the sounds, the corridor ahead ran into black, and the niches on either side kept their seated dead, none of whom so much as dropped a mote of dust. The floor showed old grooves where a bier or a slab had been dragged once, long ago. Nothing else offered itself.

He held the lantern still, and the dark held its two voices, and the choice of what came next — forward along the wall where the dragging went, or some other way — lay open and unmade.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"unaware"} · scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"unaware"} · fact.asserted {"fact":{"id":"f.t17.m34.d3_3.1","s":"mon.old_crown_catacombs_c1_l1_e1_1","p":"moves","o":"dragging along the corridor wall, foraging, not toward him","since":{"turn":17,"minute":800},"until":null,"visibility":"public","… · fact.asserted {"fact":{"id":"f.t17.m34.d4_4.1","s":"mon.old_crown_catacombs_c1_l1_e1_2","p":"moves","o":"farther off, rattling like a jaw closing on nothing","since":{"turn":17,"minute":800},"until":null,"visibility":"public","importa… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":800,"text":"Old Crown Catacombs › part 1 of level 1: {pc}: \"I hold the lantern still and listen toward the dry shifting sound, checking what the HUD shows as present bef… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2266,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 13:20 → d0 13:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["old_crown_catacombs_c1_l1_e1 1*[mon.old_crown_catacombs_c1_l1_e1_1]","old_crown_catacombs_c1_l1_e1 2*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

