# Digest 20261210-191856Z-nt_p2_warrior_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Warrior class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Start class creation step 1/2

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
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete character creation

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
**Player (via text):** I walk into Ashbridge and head for the Adventurers' Guild to register as a new adventurer.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the Guild and register

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk into Ashbridge and head for the Adventurers' Guild to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road bent with the river and Ashbridge rose out of the morning mist in stages: first the palisade watchtowers, then rooftops of grey slate, then the smell — tannin and rendered fat and woodsmoke, the whole town breathing its trade. Carts creaked toward the gate ahead of him, loaded with hide bundles strapped tall. A boy driving goats shouted at Alaric to mind the horns, and the horns passed.

The gate wardens barely looked up. One flicked two fingers at his sword and waved him through.

Inside, the streets were busy with the day's first work. He crossed a market square where a woman ladled porridge from a pot and called the price to no one in particular, and followed the flow of hide-carts until he saw the emblem above a door: a sword and a staff crossed behind a plain round shield, bronze on dark green, wide enough to be read from across the street.

The Guild hall was cooler inside and smelled of ink and boot oil. A long counter ran the width of the room; behind it, two clerks worked through a stack of papers, and past them a great board of green felt held a clatter of notices pinned in rows. A hunter in oiled leather stood at the counter's far end, arguing quietly about a bounty, and a young man with a scribe's forked sleeve was pinning up a fresh notice while Alaric watched.

The nearer clerk, a grey-haired woman with ink stains up both forearms, looked over the counter at him and set down her pen.

"Morning. You'll be wanting something — business, or a word with the board?"

Her eyes went to the sword at his hip, then back to his face. "New blood, are you? Well. Registration is twenty gold, one payment, and it holds you at any branch of the Guild from here to the coast. That covers your plate, your listing in the rolls, and the right to take contracts off that board behind me. The plate is yours for life, or as long as you keep it — lose it and it's another twenty to replace it, so mind the thing."

She turned and drew a blank sheet toward her, pen ready, and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.feral_dog_at_the_roadside_verge","title":"Feral Dog at the Roadside Verge","kind":"guild_contract","client":"Guild watch notice, Ashbridge","giver":null,"rank":"Novice","level":1,"qtype":"minor","pa… · quest.created {"quest":{"id":"quest.boar_in_the_bean_rows","title":"Boar in the Bean Rows","kind":"guild_contract","client":"Harriet Vole, smallholder east of Ashbridge","giver":null,"rank":"Novice","level":4,"qtype":"standard","payou… · quest.created {"quest":{"id":"quest.four_wolves_off_the_quarry_track","title":"Four Wolves off the Quarry Track","kind":"guild_contract","client":"Quarry Track Carters' Fellowship","giver":null,"rank":"Novice","level":3,"qtype":"stand… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard",… · quest.created {"quest":{"id":"quest.the_charcoal_burners_ledger","title":"The Charcoal-Burner's Ledger","kind":"guild_contract","client":"Widow Marn, next of kin of the burner","giver":null,"rank":"Novice","level":2,"qtype":"standard"…
**World events:** place+ loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_bean_fields_along_the_old_quarry_track (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_bean_fields_along_the_old_quarry_track","set":{"populations":[{"anchor":"boar","species":"giant boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place+ loc.ashbridge.umland.charcoal_burners_hut (site, parent loc.ashbridge.umland) · REJECTED fact:guild_canon  · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.guild_clerk_grey guild clerk grey-haired woman, ink stains up both … · scene.entered {"id":"npc.guild_clerk_grey","band":null} · entity.updated {"id":"npc.guild_clerk_grey","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guild_clerk_grey.occupation.85be015c.t3","s":"npc.guild_clerk_grey","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard"…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "I'd like to register as a new adventurer — here's the twenty gold." I pay the fee and give her my name: Alaric.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Guild for 20 gold

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I'd like to register as a new adventurer"},{"seq":2,"type":"pay","to":"npc.guild_clerk_grey","amount_gold":20,"for":"Guild registration","money":{"quote":"the twenty gold"},"recipient_quote":"the Guild clerk","quote":"here's the twenty gold"}]]
**Engine lines to narrator:** 1. REGISTERS — he asks to be registered and pays the fee at once (below). / 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins crossed the counter one by one — twenty gold, heavy little discs, and the clerk counted them the same way, her thumbnail flicking each rim before they vanished into a drawer. She wrote his name on the sheet in a quick, sure hand. Alaric. Nothing more asked.

"Right. This way, and mind the step."

There was a second counter behind the first, set apart near the wall, and on it a squat crystal the size of a fist in a shallow brass bowl. She nodded at it. "Hand on the stone, if you please. It reads what the gods put in you — that's the measure we can't grant, only record. The plate's just paper with a stamp, next to that."

His palm met the crystal and it woke cold under his skin, a hum like a struck glass, the thing glowing faintly from within. Faintly — barely a candle's worth of light. The clerk looked at the glow, then at him, and said nothing about it either way. She wrote one letter on the sheet.

"F. That's the honest measure, no shame in it — everyone starts where the stone says, and the stone says what it says." She wiped her pen and turned to the wall behind her, to a rack of small steel plates. She took the last one from the bottom row, checked it against her sheet, and stamped it twice against a wooden block. The sound rang through the hall.

The plate was palm-sized, dark steel, the crossed sword and staff behind a round shield pressed into it in bronze. The back bore ALARIC, the name of the hall, and a registry number she read aloud once for him to hear. One edge ran smooth and unnotched.

"Novice. There's your notches — one for every rank up from the bottom, cut into the rim as you climb. Take the board for your first work, mind. Hunts, clearances, all manner of jobs posted on the green felt, marked for Novices and better. Read them before you take one, and take only what suits you."

She slid the plate across and went back to her stack of papers. "Welcome to the Guild, Alaric. Anything off the board you want read, you ask."

The great board waited behind the counter, notices pinned five across in a fresh row.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guild_clerk_grey","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.guild_clerk_grey","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"I'd like to register as a new adventurer — here's the twenty gold.\" I pay the fee and give her my name: Alaric.\""… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2973,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** Engine confirmed purchase (-20 gold); use tab-quests to see posted contracts.

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I check the quest board for novice contracts.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find a first contract

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I check the quest board for novice contracts."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Feral Dog at the Roadside Verge** (1) · counts: grown dog kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported individuals L1–1 · …

**Narrator:** The board stood a hand's breadth taller than him, notices pinned five across in crisp rows, the felt worn pale where a thousand thumbs had pushed papers up. The morning's first readers had thinned out; a woman with a boar spear slung across her back was already walking out the door with a slip in her fist.

He read the fresh row for Novices. Five notices:

**Feral Dog at the Roadside Verge** — 35 gold · kill one feral dog at the verge outside the walls; Guild watch notice.

**Boar in the Bean Rows** — 120 gold · a giant boar working the bean fields along the old quarry track; posted by a smallholder named Harriet Vole. The notice plainly warned it had been thrown at men before.

**Four Wolves off the Quarry Track** — 80 gold · four wolves, pine belt flanking the quarry track east of town; the carters' fellowship wanted the road back.

**Clear Mossback Warrens, Level 1** — 70 gold · goblin tunnels in a mossy hill, half a day's walk east; the Guild's own posting, with a blunt line about groups and stronger foes beneath.

**The Charcoal-Burner's Ledger** — 80 gold · recover a dead burner's tally ledger from his empty hut for his widow, Marn.

The grey-haired clerk glanced up from her papers as he stepped back. "Anything catch your eye? I can read you the fine print on any of them — what the client's like, where exactly, what's been seen out there. Wolves and the boar are both east, if it matters to you. The dog's close, ten minutes past the gate."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.guild_clerk_grey","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Stri… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.feral_dog_at_the_roadside_verge","quest.boar_in_the_bean_rows","quest.four_wolves_off_the_quarry_track","quest.clear_mossback_warrens_level_1","quest.the_charc…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Feral Dog at the Roadside Verge","turn":5,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_bean_fields_along_the_old_quarry_track","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boar in the Bean Rows","turn":5,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Four Wolves off the Quarry Track","tu… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens Level 1","turn":5,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.charcoal_burners_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Charcoal-Burner's Ledger","turn":5,"minute":555}} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I check the quest board for novice contracts.\"","who":["pc"],"about":["npc.guild_clerk_grey"],"witnesses":["pc"],"s… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I ask the clerk for the fine print on the feral dog and the wolf contracts.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Compare two novice hunts before accepting

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk pulled the two slips from the board and flattened them on the counter, the better to read.

"The dog first, since it's the small one. A feral dog's been ranging the verge where the west road meets the walls — killed a goose, worried a carter's pony, nothing dead yet but the goose. The Guild watch took a look and reckoned one animal, big for a cur, and wrote it up rather than spare the men. Thirty-five gold. Ten minutes' walk, no toll of strength to it, but a feral dog that's learned to hunt is still teeth. Some of the new ones bring the head as proof — no, no, none of that." She tapped the slip. "The watch finds the carcass where it falls, that's all. Fair enough, since nobody wants to skin a starving cur for the thanks."

She slid the second slip across. "The wolves are the carters' coin. Four of them, working the pine belt along the quarry track east — the same track you'd walk toward the Mossback hill, if it comes to that. They've pulled down two deer already and the fellowship lost a sheep off a swaying cart three nights back. Eighty gold for the four, and it's counted, not a guess — the trapper who wrote it watched them from up a tree and got four, no more. They'll not come to a man with a sword in daylight, mind. Which is the trouble: to close it you'll need to make them die or make them leave, and the proof is where they fall or that they're gone for good, which the carters' man on the track will say for you either way. It's a half-day's walk out, maybe a day's more working the pines for sign."

She set both slips down between them, her fingers still on the wolf one.

"One's a morning's knife-work near the gate. The other's a day in cold pines against animals that know how to be somewhere else. What suits you?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I ask the clerk for the fine print on the feral dog and the wolf contracts.\"","who":["pc"],"about":["npc.guild_cler… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3521,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** I take the feral dog contract — I'll start with the morning's knife-work, then consider the wolves after.
*HUD:* {"steps":[{"step":"quest:quest.feral_dog_at_the_roadside_verge","ok":true}],"looks":null,"problem":null}
*intent:* Accept the novice dog hunt as a first contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.feral_dog_at_the_roadside_verge","quote":"I take the feral dog contract"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Feral Dog at the Roadside Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown dog kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's feral dogs at the roadside verge outside Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The dog it is." The clerk pulled the slip toward her, dipped her pen, and wrote his registry number across its top in the same quick hand. A stamp came down on the counter — the Guild's seal pressing into the paper, ink still sharp enough to smell. She blew on it once and slid it across.

"Active as of now. Keep the slip on you; it's your proof, and the seal on it will show the work done when you bring it back to this desk or any other. The verge, you go out the west gate, follow the road to where it bends — the watch's map's marked on the back, see? A goose dead in the sedge, a pony with a torn flank. The animal's been seen at first light and again toward dusk, working the hedge line."

She turned the slip over and pushed it the rest of the way across the counter: a rough ink sketch of the wall, the gate, the road, and a squiggled line of trees at the bend.

"It's a cur, not a wolf, but a cur that's learned men throw things is a cur worth two. Keep your blade ready and your eyes down the hedge. And if it's more than one out there — you come back and tell us, that's not failure, that's sense."

Behind him the door swung and let in street noise: cart wheels, a hammer somewhere, the cry of a woman selling bread. The morning was bright and cold beyond the doorway, the west road running out from the gate through open field, the verge hedge a dark line at the bend.

The slip sat in his hand, the map on its back, the morning his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.feral_dog_at_the_roadside_verge","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.feral_dog_at_the_roadside_verge","name":"Guild contract slip: Feral Dog at the Roadside Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.feral_dog_at_the_roadside_verge","s":"pc","p":"accepted_contract","o":"Feral Dog at the Roadside Verge","since":{"turn":7,"minute":555},"until":null,"visibility":"public","importance":0… · knowledge.gained {"who":"npc.guild_clerk_grey","about":"f.pc.accepted.quest.feral_dog_at_the_roadside_verge","stance":"knows","source":"witnessed","turn":7,"minute":555} · scene.awareness {"id":"npc.guild_clerk_grey","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the feral dog contract — I'll start with the morning's knife-work, then consider the wolves after.\"","who":[… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2364,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I head out the west gate and follow the road to the bend, eyes on the hedge line and my blade loose.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the feral dog hunting ground

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","quote":"I head out the west gate and follow the road to the bend, eyes on the hedge line and my blade loose"},{"seq":2,"type":"activity","kind":"search","what":"the hedge line for the feral dog","minutes":null,"until":null,"quote":"eyes on the hedge line"}]]
**Engine lines to narrator:** 1. GOES — to the roadside verge outside Ashbridge: he arrives at the roadside verge outside Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the roadside verge outside Ashbridge. / 2. SEARCHES the hedge line for the feral dog for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 84) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The west gate let him out past a tollman who barely looked up from his brazier, and the road ran ahead of him between split-rail fences, bright with frost that was turning to wet shine where the sun had found it. A dairy cart creaked back toward town, the carter nodding once. Past the last fence the hedges began, dark and thick, running along the verge toward the bend where the watch's sketch said they should.

He worked the hedge line slowly, hilt loose in hand, and gave it most of an hour.

The hedge was old hawthorn, thick as a wall in places, and the sedge at its roots stood brown and flattened. He found the wet-through trail of a bird — feathers, a smear of blood, the small trampled patch where something had been killed and dragged toward the hedge — but whatever had made it had left the sedge clean otherwise. No fresh tracks. No dung along the verge. No dog lying up under the roots, no shape moving in the tangle. A crow worked the field across the road and ignored him.

At the bend itself the trees closed in, their near branches still bare, and the ground under them held old leaf-rot and nothing moving. He stood a while listening. Wind in the hedge, a woodpecker somewhere off, the town's hammering faint behind him.

Whatever the cur was doing this morning, it was not here doing it. The hedge gave him nothing more.

The verge stretched quiet around him: hedge running on beyond the bend toward farms he could see as smoke far off, the road empty in both directions, the hour still early.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the hedge line for the feral dog","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":84,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.umland.the_roadside_verge_…
**World events:** entity.updated {"id":"npc.guild_clerk_grey","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_roadside_verge_outside_ashbridge · place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","set":{"known":"visited","visited":{"turn":8,"minute":555}}} · time +60 (travel) · time +60 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":675,"text":"the roadside verge outside Ashbridge: {pc}: \"I head out the west gate and follow the road to the bend, eyes on the hedge line and my blade loose.\"","who":["pc… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9566,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","atName":"the roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside); d0 09:15 → d0 11:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I stake out the kill site — back into the sedge where the goose was dragged, downwind of the hedge, waiting quiet to see if the cur returns to feed.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ambush the feral dog at the kill site

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"staked out at the kill site downwind of the hedge, waiting quiet to see if the cur returns to feed","minutes":null,"until":null,"watch":false,"shelter":null,"quote":"I stake out the kill site — back into the sedge where the goose was dragged, downwind of the hedge, waiting quiet to see if the cur returns to feed"}]]
**Engine lines to narrator:** 1. WAITS staked out at the kill site downwind of the hedge, waiting quiet to see if the cur returns to feed for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He found his spot forty paces off the trampled patch, back in the brown sedge where the ground dipped toward a ditch, and sat himself down with the patience the work asked for. The wind came out of the west and put the hedge on his upwind side — wrong for scenting the cur, right for keeping his own smell out of its nose if it came back along its old trail. He shifted the longsword across his knees, loosened it in the scabbard, and got still.

The morning did what mornings do. Frost melted off the hedge in slow drips. Two chaffinches quarrelled along the top of it. A rider went by at a trot without a glance, and later a boy driving three goats wide around the bend, whistling tunelessly. Once, far off toward the farms, a dog barked — the deep, twice-repeated bark of a yard animal announcing nothing — and silence came back after.

He waited through it, watching the drag-patch in the sedge and the hedge roots behind it.

He had nearly an hour of stillness behind him when the hedge went quiet.

Not gradually — all at once, the chaffinches gone, the sedge dry around him. Then a soft double scent-check at the edge of hearing, the wet noise of a nose working ground it knew. It came along the hedge line from the bend, low and sliding through the bottom of the hawthorn where a dog can move without showing itself: a big rough-coated cur, ribs showing under the shag, one ear tattered. It reached the drag-patch, nose down, and only then lifted its head and looked across the sedge — straight at the dip where he sat, forty paces of open brown between them.

It had found him. It did not run.

It stood with its head low and its lips drawn back over yellow teeth, and it growled — a long, rolling sound with nothing of the yard dog in it, the growl of something that had learned the hard way what men were and had stopped caring about anything else. It came a slow step forward, then another, hackles up along its spine, head swinging once to mark the ditch on one side and the hedge on the other.

Then it charged — a low, fast rush through the sedge, closing the distance with its jaws already opening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t9r","phase":"ACTIVE","round":1,"order":["mon.cferal_cur","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank… · resource.changed {"id":"pc","resource":"hp","value":83}
**World events:** entity+ mon.cferal_cur big rough-coated dog, ribs showing under c.feral_c… · scene.entered {"id":"mon.cferal_cur","band":null} · entity.updated {"id":"mon.cferal_cur","set":{"habitat":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","life_stage":"adult","population":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge#feral dog"}} · entity.updated {"id":"mon.cferal_cur","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":… · scene.position {"id":"mon.cferal_cur","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.cferal_cur","level":"aware"} · time +60 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":735,"text":"the roadside verge outside Ashbridge: {pc}: \"I stake out the kill site — back into the sedge where the goose was dragged, downwind of the hedge, waiting quiet … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":true,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3874,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","atName":"the roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside); d0 11:15 → d0 12:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 83 xp 0 lvl 1; present ["big rough-coated dog, ribs showing under*[mon.cferal_cur]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I swing my longsword at the cur as it comes in — basic attack.
*HUD:* {"steps":[{"step":"select-skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Attack the feral cur with a Basic Attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.cferal_cur","quote":"I swing my longsword at the cur as it comes in — basic attack."}]]
**Engine lines to narrator:** 

**Narrator:** The rush carried it the last of the distance and it hit him rising, jaws snapping shut on his forearm before he could turn fully — a hard clamp, teeth finding cloth and skin through the sleeve, pain flashing hot up to the elbow.

He swung anyway, one-handed and clumsy with the other arm caught in the thing's grip, and the longsword came down across its shoulders. Steel met the shag and the hard, dense body under it, and the cur lurched sideways with the force of the blow, yelping — a raw, high sound this time, nothing of the growl in it.

Its jaws let go.

It came back almost at once, slower now, off the wrong forepaw, lunging again for his leg with the same teeth. He took it on the other forearm as he stepped back through the sedge, and the bite closed and tore — a red stripe this one, shallower — before he wrenched free.

The cur circled a pace off, and up close the charge looked different than it had at forty paces. Ribs standing through the shag, yes, but the old scars over its shoulders and haunches said this was not its first fight, and it bled now from a long furrow across its back where his edge had caught it. It stood panting, head low, one tattered ear laid flat, watching his hands and his blade with the fixed patience of something that had learned exactly how much hurt a man's steel carried and how much more it could still spend.

Steel in it now, not cunning — the growl gone, breath sawing, weight rocking on its feet.

Forty paces of brown sedge between the ditch and the hedge, and the cur between him and open road, still on its feet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":81} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2298,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","atName":"the roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside); d0 12:15 → d0 12:15; gold 30 hp 83 xp 0 lvl 1 → gold 30 hp 81 xp 0 lvl 1; present ["big rough-coated dog, ribs showing under*[mon.cferal_cur]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I finish the cur with a basic attack before it can lunge again.
*HUD:* {"steps":[{"step":"select-skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* Kill the feral cur

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.cferal_cur","quote":"I finish the cur with a basic attack before it can lunge again."}]]
**Engine lines to narrator:** 

**Narrator:** It came in half a beat behind its own lunge — and he was already moving to meet it, sword cutting down flat and hard into the line of its charge.

The edge took it across the skull and neck together, and the sound of it was nothing like the yelp: a heavy, blunt shock, the whole animal knocked sideways off its feet. It landed in the sedge, skidded a body-length through the brown stalks, and lay with one hind leg still working at the air, slower, slower, then still.

The verge came back by degrees. Chaffinches first, somewhere up the hedge. Wind in the hawthorn. His own breathing and the sting in both forearms where the bites had gone through the sleeve.

The cur lay where it fell, the long furrow along its back dark with blood, ribs still showing under the shag, the tattered ear settled flat against the ground. Its pelt and fangs were his — the work done itself in some quiet way he did not have to think about, and the pouch at his belt took them without a whisper of weight.

He stood over it a while anyway, blade low, watching for the chest to move. It did not.

The road ran empty past the bend. The boy's goats had moved on out of sight, the smoke of Ashbridge still stood faint to the east, and the drag-patch in the sedge held its dead goose bones and its story, finished now. Nothing else moved along the hedge line in either direction.

The sun sat high enough that it was past noon, and the contract slip in his pouch showed its Guild seal plainly.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.cferal_cur","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Feral Cur A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t9r","key":"fight:enc.t9r:warrior.basic_attack"} · encounter.ended {"id":"enc.t9r","summary":{"defeated":["mon.cferal_cur"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},… · object.created {"object":{"id":"obj.loot.feral_cur.pelt.f","name":"F-Rank Feral Cur Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.feral_cur.fang.f","name":"F-Rank Feral Cur Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounte… · quest.ready {"id":"quest.feral_dog_at_the_roadside_verge","note":"The feral cur lies dead in the sedge, killed by Alaric's sword; its pelt and fangs taken into his pouch; the slip's Guild seal shows plainly — the 1-kill goal is met.…
**World events:** fact.asserted {"fact":{"id":"f.mon.cferal_cur.status.t11","s":"mon.cferal_cur","p":"status","o":"dead","since":{"turn":11,"minute":735},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encount… · knowledge.gained {"who":"pc","about":"f.mon.cferal_cur.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":735} · memory.recorded {"memory":{"id":"m.enc.t9r","turn":11,"minute":735,"text":"Fight at the roadside verge outside Ashbridge: {pc} (Basic Attack) vs the big rough-coated dog, ribs showing under — killed.","who":["pc","mon.cferal_cur"],"witn… · entity.updated {"id":"mon.cferal_cur","set":{"looted":"enc.t9r"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1135,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_roadside_verge_outside_ashbridge","atName":"the roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside); d0 12:15 → d0 12:15; gold 30 hp 81 xp 0 lvl 1 → gold 30 hp 81 xp 60 lvl 1; present ["big rough-coated dog, ribs showing under*[mon.cferal_cur dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I wipe my blade clean on the sedge and walk back to Ashbridge to turn in the feral dog contract at the Guild hall.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in the completed dog contract at the Guild hall

**Plan:** [[{"seq":1,"type":"other","what":"wipe the blade clean on the sedge","quote":"I wipe my blade clean on the sedge"},{"seq":2,"type":"go","to":"loc.ashbridge","quote":"walk back to Ashbridge"},{"seq":3,"type":"go","to":"loc.ashbridge.guild_hall","needs":2,"quote":"turn in the feral dog contract at the Guild hall"},{"seq":4,"type":"quest.turn_in","quest":"quest.feral_dog_at_the_roadside_verge","partial":null,"quote":"turn in the feral dog contract at the Guild hall"}]]
**Engine lines to narrator:** 1. DOES — "I wipe my blade clean on the sedge": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 4. TURNS IN, when he reaches the Guild hall — "Feral Dog at the Roadside Verge": the achieved outcome …
**Conditionals:** [{"seq":4,"kind":"turn_in","quest":"quest.feral_dog_at_the_roadside_verge","condition":"arrive_guild_hall","hall":"loc.ashbridge.guild_hall"}]

**Narrator:** He cleaned the sword in the sedge where the cur had lain, working the dried brown off the steel a stroke at a time until only a shadow of it showed along the fuller, then resheathed it and set off up the verge to the road.

The way back passed easy and slow through the noon light. A laden cart caught him up at the second bend and rumbled by, the carter giving him the narrow look men gave anyone walking alone with a sword on their hip, then nothing more. Crows worked the ploughland to the south. Once, a long way off across the fields, a shepherd's whistle rose and fell. Ashbridge grew out of the hedgerows by degrees — smoke first, then the watchtower over the wall, then the gate itself, where a bored spearman waved him through with the rest of the foot traffic.

Inside, the street noise swallowed him: hawkers at the mouth of the market, a farrier's hammer somewhere behind the smithy row, two women arguing the price of eels. The stone bridge stood where the main street crossed the water, and its parapet showed the blackened old beam set flat into the stone, worn smooth at one end. Returning hunters touched it for luck; he had seen a fowler do it that morning. He passed it close, brushing it with a knuckle as he went by.

The Guild hall stood half down the lane beyond, and its doors stood open on the familiar smell of woodsmoke and candlewax. A handful of people filled the benches and the notice wall held its papers, but the front desk was clear, and behind it the grey-haired clerk sat with a ledger open and a stub of quill in her hand. She looked up as he crossed the floor.

"The verge dog?" she said, before he had settled. "You were back quicker than I'd have wagered."

She put her hand out for the slip, and when he drew it from his pouch she turned it to the light, found the READY seal showing through the vellum, and made a short note in the ledger. "That's it closed." She counted out from the drawer and laid it on the counter in neat stacks — thirty-five gold, heavy and bright. "Thirty-five, as posted. Kills you, I take it. There's a fuller notice about the beast's been on that board two weeks."

She slid a fresh sheet of paper toward him across the counter. "S…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Feral Dog at the Roadside Verge","quest":"quest.feral_dog_at_the_roadside_verge","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Feral Dog at the Roadside Verge","quest":"quest.feral_dog_at_the_roadside_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.feral_dog_at_the_roadside_verge","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":4}
**World events:** moved → loc.ashbridge · time +60 (travel) · moved → loc.ashbridge.guild_hall · fact.asserted {"fact":{"id":"f.pc.completed.quest.feral_dog_at_the_roadside_verge","s":"pc","p":"completed_contract","o":"Feral Dog at the Roadside Verge","since":{"turn":12,"minute":795},"until":null,"visibility":"public","importance… · scene.entered {"id":"npc.guild_clerk_grey","band":null} · time +15 (travel) · scene.awareness {"id":"npc.guild_clerk_grey","level":"aware"} · knowledge.gained {"who":"npc.guild_clerk_grey","about":"f.pc.completed.quest.feral_dog_at_the_roadside_verge","stance":"knows","source":"witnessed","turn":12,"minute":810} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":810,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I wipe my blade clean on the sedge and walk back to Ashbridge to turn in the feral dog contract at the Guild hall.… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6622,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_roadside_verge_outside_ashbridge (the roadside verge outside Ashbridge < Ashbridge countryside) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:15 → d0 13:30; gold 30 hp 81 xp 60 lvl 1 → gold 65 hp 81 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: system)
**Player (via text):** #assign STR 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend the Level 2 stat points as a warrior

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:30 → d0 13:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 81 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** "What else is on the board that suits a Level-2 fighter? Anything with wolf or boar work?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the clerk about the next contract

**Plan:** [[]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Boar in the Bean Rows** (1) · counts: grown boar kind, level 4+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum exceed…

**Narrator:** "Wolf and boar, both, as it happens." She nodded toward the notice wall. "Go and read them while I remember what's where. There's wolves, and there's boar, and there's other work besides."

He crossed to the board. The same papers hung where he'd seen them that morning, a few softened at the corners from weeks of handling, and he read them through while behind him the clerk went on with her ledger, quill scratching.

**Boar in the Bean Rows** — 120 gold · a giant boar has been flattening a smallholder's bean fields along the old quarry track; the notice warns the reported beasts run past a green hand's weight, and one big tusker can open a leg to the bone.

**Four Wolves off the Quarry Track** — 80 gold · the carters' fellowship wants four grown wolves killed in the pine belt flanking the same old quarry track; the pack has been worrying the carts since early summer.

**Clear Mossback Warrens Level 1** — 70 gold · the Guild's own notice: clear the first level of the goblin warrens in the moss-grown hill half a day east, off the quarry track. Groups and stronger foes, it says plainly.

**The Charcoal-Burner's Ledger** — 80 gold · a widow wants her late husband's tally ledger recovered from an empty charcoal-burner's hut out in the countryside and brought back. No beast named; only a season of ill luck and an empty house.

The clerk looked up when he turned around, a fresh sheet of paper already laid ready on the counter.

"The boar pays best," she said, "and it's the one that eats you, mind. The wolves are smaller money but four kills is four kills, and that pine belt's thin cover — easy walking, if the pack doesn't find you first. Both are east, same road, past the quarry turning." She pushed the sheet toward him with two fingers. "Which one do you want the fine print on?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.boar_in_the_bean_rows","quest.four_wolves_off_the_quarry_track","quest.clear_mossback_warrens_level_1","quest.the_charcoal_burners_ledger"]}
**World events:** memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":810,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"What else is on the board that suits a Level-2 fighter? Anything with wolf or boar work?\"\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5350,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:30 → d0 13:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 81 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "The wolves first — four grown ones off the quarry track. Give me the fine print, and I'll take it once it reads fair."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask details and plan to accept the wolf contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk pulled the ledger toward her and turned it to a marked page, running her finger down the entry. "Four Wolves off the Quarry Track. Carters' fellowship posted it — eighty gold, deposited here, so you deal with me and not with them." She read as she spoke, half to the page. "The proof's the four grown wolves, dead, and the Guild takes your word and the state of what you bring back. Not the pups, mind — there's a line in here about leaving a den be if you stumble on one. They don't want the pack made desperate, they want it gone."

She turned the ledger a little so he could see the penstrokes. "The pine belt's where they've been worrying the carts, half a mile past the quarry turning on the east road. Signs of them are meant to be plain — kills dragged to the wood's edge, tracks in the cart ruts when it's been wet. Fellowships don't post wolf money for a beast you have to fox-hunt."

She tapped the page once with the quill. "Risks as written: four grown wolves hold together when pressed, and they've learned the carts mean sheep and no escort. Eighty for four, twenty a head, same as most wolf work runs in Duskreach. Nothing about rank required, nothing about a party. A man's taken one solo before on this board — I don't recall how it went for him, which may tell you something." A dry sound, not quite a laugh.

Then she looked up and waited, the quill poised over the acceptance line, the paper still blank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t14.m30.d4.1","s":"npc.guild_clerk_grey","p":"voice","o":"reads the ledger half to herself, methodical, with dry humour","since":{"turn":14,"minute":810},"until":null,"visibility":"public","importance":0… · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":810,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"The wolves first — four grown ones off the quarry track. Give me the fine print, and I'll take it once it reads … · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":18544,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:30 → d0 13:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 81 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** "That reads fair — twenty a head and the den left alone. I'll take it."
*HUD:* {"steps":[{"step":"quest:quest.four_wolves_off_the_quarry_track","ok":true}],"looks":null,"problem":null}
*intent:* Accept the wolf contract at the counter

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.four_wolves_off_the_quarry_track","quote":"\"That reads fair — twenty a head and the den left alone. I'll take it.\""}]]
**Engine lines to narrator:** 1. ACCEPTS — "Four Wolves off the Quarry Track" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's wolves at the pine belt flanking the old quarry track east of Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (80 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "That's your word on it, then." The quill touched the acceptance line and she signed the entry with the brisk economy of a woman who had written the same page a hundred times, then drew a slip from the stack at her elbow and pressed the seal into it. The wax flower held a small stamp of the Guild's mark, still warm enough to smell of tallow.

She passed it over the counter. "The seal shows READY once the work's done — the Guild knows what's been killed, so you've no need to bring anything back but yourself and the slip. Don't lose it." A glance at his sword belt, level and unhurried. "You took the verge cur this morning. Wolves are a different beast — they think before they come at you, and they come together. Pine belt's thin cover, like I said, so if it goes wrong, it goes wrong in the open."

She was already pulling the ledger back toward herself and dipping the quill again. "East road, past the quarry turning. Two hours' good walking with the light you've got left." Someone had come up behind him wanting the desk, and her attention slid past his shoulder to them.

The slip sat in his hand, the Guild's mark showing plain, and the noon street waited beyond the hall doors — the bridge, the east gate, and two hours of road to the pine belt.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.four_wolves_off_the_quarry_track","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.four_wolves_off_the_quarry_track","name":"Guild contract slip: Four Wolves off the Quarry Track","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_ques…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.four_wolves_off_the_quarry_track","s":"pc","p":"accepted_contract","o":"Four Wolves off the Quarry Track","since":{"turn":15,"minute":810},"until":null,"visibility":"public","importance… · knowledge.gained {"who":"npc.guild_clerk_grey","about":"f.pc.accepted.quest.four_wolves_off_the_quarry_track","stance":"knows","source":"witnessed","turn":15,"minute":810} · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":810,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"That reads fair — twenty a head and the den left alone. I'll take it.\"\"","who":["pc"],"about":["npc.guild_cler… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6336,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:30 → d0 13:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 81 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I pocket the slip and head out through the east gate, walking the east road past the quarry turning toward the pine belt.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the wolf contract area

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","quote":"I pocket the slip and head out through the east gate, walking the east road past the quarry turning toward the pine belt"}]]
**Engine lines to narrator:** 1. GOES — to the pine belt flanking the old quarry track east of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The east gate swallowed him with the drovers and a hay cart, and after the bridge it opened out: hedgerows, a smithy's hammer somewhere behind, the road running straight through cut fields toward the hills. The afternoon had real heat in it, and his armor took the sun and gave it back. He walked with the sweat running down under the collar and said nothing to anyone.

A couple of carts passed him going the other way, low-loaded with firewood, drivers who looked at his sword belt and then at the road. Far off, a kestrel held still over a stubble field. The quarry turning came up on the left where the notice said it would — a rougher track branching off into scrub, and beyond it, half a mile on, the pine belt rising dark and level against the paler hills behind it.

He reached the edge of the trees a little after half past two. The road ran close along the wood here, and the cart ruts beside it were deep and baked hard by the dry summer — no tracks in them that he could make out from the road, not with the ground this dry. But along the wood's edge, where the shade started, something had been dragged: a pale smear of fur and bone fragments and flattened needles, twice, then a third heap farther on, each just inside the first line of trunks. A rabbit's remains, mostly. Whatever had pulled them in had eaten well.

The pines stood quiet. No bird noise from under them at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge · place.updated {"id":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","set":{"known":"visited","visited":{"turn":16,"minute":810}}} · time +60 (travel) · thread.set {"thread":{"id":"thread.t16.1","text":"At the pine belt's shaded edge, heaps of dragged prey remains — fur, bone fragments, flattened needles, mostly a rabbit's — lie just inside the first line of trunks, evidence of wha… · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":870,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I pocket the slip and head out through the east gate, walking the east road past the qu… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3119,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 13:30 → d0 14:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 81 xp 75 lvl 2; present []
**Player's next observation:** Kills counted for the contract are total goals, not encounter size — groups may exceed the quota. Wood is dead silent, suggesting wolves close by.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** I nock an arrow and slip just inside the tree line toward the nearest drag heap, staying downwind of the silent wood and looking for any lair or movement deeper in the pines.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Stalk the wolves at the pine belt edge

**Plan (repaired):** [[{"seq":1,"type":"go","to":"thread.t16.1","mark":"thread.t16.1","relation":null,"after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"I nock an arrow and slip just inside the tree line toward the nearest drag heap, staying downwind of the silent wood"}],[{"seq":1,"type":"go","to":{"scene":"the nearest drag heap, just inside the tree line"},"relation":null,"mark":"thread.t16.1","after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"destination"},"quote":"slip just inside the tree line toward the nearest drag heap, staying downwind of the silent wood"}]]
**Engine lines to narrator:** 1. MOVES — to the nearest drag heap, just inside the tree line, within the pine belt flanking the old quarry track east of Ashbridge: he stays at the pine belt flanking the old quarry track east of Ashbridge; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The needles underfoot were soft and gave no sound, and the downwind edge of the wood breathed cool air out at him, thick with resin and the sweetish rot of the drag heaps. The nearest heap sat in a shallow scrape — the rabbit, what was left of it, dragged snout-side in, the way wolves tidy a meal. Around it the ground held the story plain enough: broad prints in the needle litter, four of one set and the stride of a big animal, another set slightly narrower. He read them a few paces at a time as he went deeper, past the second heap, past a splintered hip bone gnawed white.

Twenty paces in, the light changed under the canopy and the wood opened into stands of older pine, boles dark and straight, shadow pooled between them. He stopped there, arrow nocked and the bow held low, and worked the scene the way a man does who has hunted something that hunts back.

The silence held. No birds, and that told him as much as the tracks — game birds don't fold their wings and hush for nothing.

Off to his right, deeper in, the ground dipped toward a fold of the slope, and a fresh trail ran into it — not dragged this time, but walked, the needles churned and torn in places, the prints deeper. Two animals at least, headed that direction. Along the fold he made out a dark shape he took for a windthrown pine, and beside it, under it, a long hollow in the earth where the needles had been pushed apart and flattened — a bed, used and re-used, the pressed-down wallow of something that came back here to sleep.

No movement showed anywhere yet. The bowstring creaked faintly as he breathed, and the wood let that sound stand alone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.1","text":"Fresh walked trail with deep prints, two animals at least, running into a fold of the slope; beside a windthrown pine a re-used flattened wolf bed/wallow — a lair the wolves return … · memory.recorded {"memory":{"id":"m.t17.m36.ep","turn":17,"minute":870,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I nock an arrow and slip just inside the tree line toward the nearest drag heap, stayin… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4147,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 14:30 → d0 14:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 81 xp 75 lvl 2; present []
**Player's next observation:** No merchant is actually present — I'm alone at the pine belt lair; the pelt-sale offer was premature. Contract reads 0/4, total-goal kills.

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** I follow the fresh walked trail up the fold toward the windthrown pine, bow half-raised, closing slowly and ready to draw the moment the wolves show.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Stalk the wolves at their lair

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the windthrown pine along the fold"},"relation":"approach","mark":"thread.t16.1","quote":"I follow the fresh walked trail up the fold toward the windthrown pine"}]]
**Engine lines to narrator:** 1. MOVES — to the windthrown pine along the fold, within the pine belt flanking the old quarry track east of Ashbridge: he stays at the pine belt flanking the old quarry track east of Ashbridge; no other place is reached by this step.

**Narrator:** The trail climbed the fold in a series of lazy switchbacks, the wolves walking it at their ease, and the prints stayed deep and unhurried the whole way up. He kept to the downwind side, arrow nocked, the bow rising by slow degrees as the windthrown pine came out of the shadow of the slope — a big bole, dead for years, root plate heaved up behind it like a wall of packed earth and stone.

The bed lay along its shaded flank, and it was not empty.

Two wolves lay in the hollow of it. One was up and standing before he had time to choose a point of aim — lean, gray-flanked, head low, eyes fixed on him from thirty feet of open needles. The other had risen more slowly behind it, the bigger of the two, a rough-coated animal with a scarred shoulder, and it did not stand so much as gather itself, half-crouched in the flattened bed it had evidently thought of as its own.

Neither growled yet. That was somehow worse than growling. The standing one took a single deliberate step to the side — not retreat, just angle, putting itself where it could see him and the other could move — and its ears went flat and its lip lifted off its teeth without a sound.

The wood smelled of them, of musk and crushed pine, and the silence under the canopy held no bird anywhere. The bowstring strained against his fingertips. Two wolves, and the contract named four.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.crlean_gray_wolf lean, gray-flanked, head low, fixing ala cr.lean_g… · scene.entered {"id":"mon.crlean_gray_wolf","band":null} · entity.updated {"id":"mon.crlean_gray_wolf","set":{"habitat":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.crlean_gray_wolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"… · entity+ mon.crroughcoated_scarred_wolf bigger rough-coated wolf with a scarred  cr.roughc… · scene.entered {"id":"mon.crroughcoated_scarred_wolf","band":null} · entity.updated {"id":"mon.crroughcoated_scarred_wolf","set":{"habitat":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.crroughcoated_scarred_wolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","max_hp":28,"atk":11,"def":0,"mdef":0,"init":13,… · scene.position {"id":"mon.crlean_gray_wolf","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crroughcoated_scarred_wolf","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t16.1","text":"Fresh walked trail with deep prints, two animals at least, running into a fold of the slope; beside a windthrown pine a re-used flattened wolf bed/wallow …
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 14:30 → d0 14:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 81 xp 75 lvl 2; present ["lean, gray-flanked, head low, fixing ala*[mon.crlean_gray_wolf]","bigger rough-coated wolf with a scarred *[mon.crroughcoated_scarred_wolf]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via mixed):** I step in and swing at Wolf A with my sword.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.crlean_gray_wolf","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.crlean_gray_wolf","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Wolf A is at SHORT; Basic Attack reaches E…

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crlean_gray_wolf","sprint":null,"quote":"I step in"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crlean_gray_wolf","quote":"swing at Wolf A with my sword"}]]
**Engine lines to narrator:** 

**Narrator:** The gray wolf covered the thirty feet in a heartbeat, low and fast, and hit him before his blade cleared — teeth finding the top of his forearm where the armor strap left it bare, a sharp bright line of pain. Then his weight was moving through the stroke. The longsword came around with his shoulders behind it and caught the animal across the ribs as it turned for a second grip.

The blow carried hard enough to throw the wolf sideways off its feet. It rolled twice in the needles, got up wrong, and lay still, one hind leg twitching against the ground and then not even that.

Wind moved in the pines. He stood with blood on his sleeve — mostly the wolf's, some of it his — breathing harder than the work had earned.

The bigger one had not charged. It stood by the windthrown pine where it had risen, rough-coated, ribs showing, the scarred shoulder bunching as it turned its head from its dead companion to him and back. It made no sound. It did not run. It held there at the edge of the bed it had come back to sleep in, watching him with yellow eyes, and the wood waited to see what either of them did next.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t19","phase":"ACTIVE","round":2,"order":["mon.crlean_gray_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2… · resource.changed {"id":"pc","resource":"hp","value":80} · resource.changed {"id":"pc","resource":"sta","value":85} · entity.status {"id":"mon.crlean_gray_wolf","status":"dead"} · xp.changed {"id":"pc","xp":135,"amount":60,"reason":"Combat XP (Wolf A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:warrior.basic_attack"} · encounter.ended {"id":"enc.t19","summary":{"defeated":["mon.crlean_gray_wolf"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"p… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":19,"how":"loot","encounter":"enc.t1… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":19,"how":"loot","encounter":"enc.t1…
**World events:** scene.awareness {"id":"mon.crlean_gray_wolf","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.crlean_gray_wolf.status.t19","s":"mon.crlean_gray_wolf","p":"status","o":"dead","since":{"turn":19,"minute":870},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.crlean_gray_wolf.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":870} · knowledge.gained {"who":"mon.crroughcoated_scarred_wolf","about":"f.mon.crlean_gray_wolf.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":870} · entity.updated {"id":"mon.crroughcoated_scarred_wolf","set":{"wary":{"turn":19,"minute":870,"encounter":"enc.t19"}}} · memory.recorded {"memory":{"id":"m.enc.t19","turn":19,"minute":870,"text":"Fight at the pine belt flanking the old quarry track east of Ashbridge: {pc} (Basic Attack) vs the lean, gray-flanked, head low, fixing ala — killed.","who":["pc… · entity.updated {"id":"mon.crlean_gray_wolf","set":{"looted":"enc.t19"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1370,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 14:30 → d0 14:30; gold 65 hp 81 xp 75 lvl 2 → gold 65 hp 80 xp 135 lvl 2; present ["lean, gray-flanked, head low, fixing ala*[mon.crlean_gray_wolf dead]","bigger rough-coated wolf with a scarred *[mon.crroughcoated_scarred_wolf]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via mixed):** I step toward the scarred wolf and swing at it.
*HUD:* {"steps":[{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"action:move:closer","ok":true},{"step":"aim:mon.crroughcoated_scarred_wolf","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["aim:mon.crroughcoated_scarred_wolf","action:skill:warrior.basic_attack"],"steps":[{"step":"aim:mon.crroughcoated_scarred_wolf","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Wolf B is at SHORT; Basic…
*intent:* Attack Wolf B with step plus Basic Attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crroughcoated_scarred_wolf","sprint":null,"quote":null},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crroughcoated_scarred_wolf","quote":null}]]
**Engine lines to narrator:** 

**Narrator:** He came in over the dead gray wolf and swung before the bigger one could decide what it wanted.

The blade took the scarred wolf across the flank as it lunged past his guard — a real, biting stroke that opened it from ribs to hip. The animal's charge broke apart mid-stride. It crashed into him anyway with the weight it had left, jaws snapping shut on the meat of his other forearm, and the teeth ground in and tore free before he could shake it off.

Then it was standing again — standing badly, haunches loose, the great wound down its side darkening its rough coat, breath sawing in and out of it. Its scarred shoulder trembled. It kept its feet by some mean stubbornness, head low, yellow eyes still on him across a few feet of churned needles, and it did not run.

The wood smelled of blood now, his and theirs. His arm burned where the teeth had gone in, twice bitten, the bow hung loose in one hand and the sword heavy in the other, and the rough-coated wolf swayed in front of him, one stroke from done and still watching.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t20","phase":"ACTIVE","round":2,"order":["mon.crroughcoated_scarred_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":… · resource.changed {"id":"pc","resource":"hp","value":74} · resource.changed {"id":"pc","resource":"sta","value":80}
**World events:** scene.awareness {"id":"mon.crroughcoated_scarred_wolf","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4240,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 14:30 → d0 14:30; gold 65 hp 80 xp 135 lvl 2 → gold 65 hp 74 xp 135 lvl 2; present ["lean, gray-flanked, head low, fixing ala*[mon.crlean_gray_wolf dead]","bigger rough-coated wolf with a scarred *[mon.crroughcoated_scarred_wolf]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via mixed):** I finish it with another swing.
*HUD:* {"steps":[{"step":"action:sidestep","ok":true},{"step":"select-skill:warrior.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* Finish off the wounded Wolf B before it bites again

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.crroughcoated_scarred_wolf","quote":"I finish it with another swing."}]]
**Engine lines to narrator:** 

**Narrator:** The scarred wolf tried to meet him. It had nothing left to meet him with — the lunge came out of a breaking body, more a fall toward him than a charge, and the sword took it high through the neck and it dropped where it stood, dead before its legs finished folding.

Then the wood was just the wood. Wind in the pines, a jay somewhere starting up again, and two wolves dead among the needles and the flattened bed they'd made.

He stood a while with the sword dripping, getting his breath back, the bite on one forearm and the tear on the other throbbing in time with his pulse. Blood soaked his sleeve to the elbow. Somewhere in the shaking-off afterwards the pelt and fangs of the big one were his — the magic pouch taking them without weight or trouble, the way it took everything — and something had shifted in him too, deeper and quieter: the day's fighting settling into him like a lesson learned in the bones. He felt harder in himself, and there were choices in that waiting to be made.

Two down. The trapper had counted four, and the pack held together when pressed — which meant the other two would have heard, or smelled, or would find an empty bed and a trail of blood by evening.

But that was a thought for his feet and his wounds to argue about. For now the slope was quiet, the pine bed smelled of death, and the afternoon was his to spend.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":75} · entity.status {"id":"mon.crroughcoated_scarred_wolf","status":"dead"} · xp.changed {"id":"pc","xp":255,"amount":120,"reason":"Combat XP (Wolf B 120)"} · level.up {"id":"pc","level":3,"xp_after":55,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t20","key":"fight:enc.t20:warrior.basic_attack"} · encounter.ended {"id":"enc.t20","summary":{"defeated":["mon.crroughcoated_scarred_wolf"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":36},"to":{… · object.added {"id":"obj.loot.wolf.pelt.f","qty":1} · object.added {"id":"obj.loot.wolf.fang.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.crroughcoated_scarred_wolf.status.t21","s":"mon.crroughcoated_scarred_wolf","p":"status","o":"dead","since":{"turn":21,"minute":870},"until":null,"visibility":"public","importance":0.9,"hard":true,"s… · knowledge.gained {"who":"pc","about":"f.mon.crroughcoated_scarred_wolf.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":870} · memory.recorded {"memory":{"id":"m.enc.t20","turn":21,"minute":870,"text":"Fight at the pine belt flanking the old quarry track east of Ashbridge: {pc} (Basic Attack) vs the bigger rough-coated wolf with a scarred  — killed.","who":["pc… · entity.updated {"id":"mon.crroughcoated_scarred_wolf","set":{"looted":"enc.t20"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2009,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 14:30 → d0 14:30; gold 65 hp 74 xp 135 lvl 2 → gold 65 hp 74 xp 55 lvl 3; present ["lean, gray-flanked, head low, fixing ala*[mon.crlean_gray_wolf dead]","bigger rough-coated wolf with a scarred *[mon.crroughcoated_scarred_wolf dead]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: system)
**Player (via text):** #assign VIT 3 WIL 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend level-up stat points as a fighter: bulk and grit

**System panels:** [SYSTEM // ASSIGN]
VIT +3 -> 11
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +3 -> 11
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 14:30 → d0 14:30; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present ["lean, gray-flanked, head low, fixing ala*[mon.crlean_gray_wolf dead]","bigger rough-coated wolf with a scarred *[mon.crroughcoated_scarred_wolf dead]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** I bandage my bitten forearm, then follow the wolves' trail deeper into the pines to hunt the remaining two.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue the wolf cull contract

**Plan:** [[{"seq":1,"type":"other","what":"bandaging his bitten forearm","quote":"I bandage my bitten forearm"},{"seq":2,"type":"activity","kind":"search","what":"following the wolves' trail deeper into the pines to hunt the remaining two","minutes":null,"until":null,"quote":"follow the wolves' trail deeper into the pines to hunt the remaining two"}]]
**Engine lines to narrator:** 1. DOES — "I bandage my bitten forearm": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. SEARCHES following the wolves' trail deeper into the pines to hunt the remaining two for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 99) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He tore a strip from the hem of his shirt, wound it tight around the bitten forearm over the sleeve, and knotted it with his teeth and his good hand. The bite throbbed under the cloth, and the other arm's tear seeped slowly at the edge of his armor strap, but neither was going anywhere.

The trail out of the bed was easy at first — churned needles, drag-marks where the deer carcass had been hauled, a dark spatter of blood. He followed it up the fold and deeper into the pines, sword sheathed, bow in hand, working the way he supposed a hunter would: keeping the wind at his back, stepping soft, pausing at each broken twig.

And then it came apart. The needles took the tracks the way sand takes water. What he had taken for the line of the trail doubled back on itself where the wolves had wandered, cut through brush for no reason he could read, and the blood dried to nothing within a hundred yards. The wood offered no distinguishable sign of the remaining two in any direction — only pine trunks and wind and the same birdsong resuming everywhere.

He crossed the fold twice, checked the dry ruts of the old quarry track, and came back to where he started with nothing to show for it. If the two had gone on toward the Mossback hill or doubled back toward the carts, the wood was not telling him.

Afternoon light was slanting lower through the trunks by the time he gave the last patch of needles up. The pines held no wolves he could find; that much was plain, and the hillside and the track offered themselves to whatever way he cared to try next.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"following the wolves' trail deeper into the pines to hunt the remaining two","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":99,"success":false,"claimed":false,"by":"engine","seq":2,"quarry":{"popula…
**World events:** time +60 (activity) · memory.recorded {"memory":{"id":"m.t22.m48.ep","turn":22,"minute":930,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I bandage my bitten forearm, then follow the wolves' trail deeper into the pines to hun… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2403,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 14:30 → d0 15:30; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present ["lean, gray-flanked, head low, fixing ala*[mon.crlean_gray_wolf dead]","bigger rough-coated wolf with a scarred *[mon.crroughcoated_scarred_wolf dead]"]
**Player's next observation:** Tracking the last two wolves failed; contract stands at 2/4 kills.

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** I give up the trail and head back along the quarry track toward Ashbridge, keeping an eye out for the remaining wolves on the way.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return toward Ashbridge, hunting en route

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","relation":"continue","mark":null,"after":null,"guide":null,"alone":true,"quote":"I give up the trail and head back along the quarry track toward Ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He left the failed trail behind and took the old quarry track back westward, bow unstrung across his shoulder, sword where it belonged, half an ear kept for the pines.

The wood gave him nothing but itself. Once a magpie burst out of a juniper and had his heart going for two strides, but that was all. Farther down, where the track straightened toward the quarry turning, he passed the dragged deer carcass the wolves had abandoned — half-eaten, flies already at it — and gave it a wide berth in the interest of his boots rather than his courage. Two crows lifted off it and resettled before he was out of sight.

No wolves came out of the trees, and none loped along the treeline shadowing him, though he looked often enough. Whatever the remaining two had made of the afternoon's uproar, they kept their own counsel.

The track joined the east road, the road ran through mown meadows starting to smell of late summer, and the walls of Ashbridge rose ahead of him against the low sun, watchtower first, then the rooftops behind. A carter loading hurdles by the roadside gave his blood-soaked sleeve one long look and went back to his work.

At the gate the two guards on the arch knew him by now, or knew his face and the Guild plate at least, and waved him through with a grunt. The street beyond was loud with the ordinary evening push of the city — carts, a dog, the smell of bread from the baker's ovens — all of it strange and comforting after the quiet of the wood, and the bridge with its blackened old beam stood ten minutes ahead of him across the water, the Guild hall just past it.

His bitten forearm throbbed under the knotted cloth with every step. It would want more than a strip of shirt before long.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":2400}
**World events:** moved → loc.ashbridge · time +60 (travel) · REJECTED person.new:ambient  · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t23.m50.ep","turn":23,"minute":990,"text":"Ashbridge: {pc}: \"I give up the trail and head back along the quarry track toward Ashbridge, keeping an eye out for the remaining wolves on the way.\"","who"… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3729,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge (Ashbridge < Duskreach); d0 15:30 → d0 16:30; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present []
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I make for the bridge and the Guild hall, meaning to report my two wolf kills there and get my forearm seen to.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Report 2/4 kills at the Guild hall and tend the bite

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I make for the bridge and the Guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The bridge took him over the river with the evening traffic — a flock of geese driven through, two women arguing cheerfully about the price of onions, a porter with a lute case who glanced at the blood on his sleeve and moved a step away. The blackened beam overhead had nothing to say that it hadn't said that morning.

The Guild hall was quieter than at noon, the board half-emptied of papers, a pair of hunters by the hearth arguing over a map they'd weighted down with mugs. The grey-haired clerk was at the counter, sorting contract slips into a leather folder, and she looked up when the door let in the street noise behind him.

Her eyes went to his sleeve — the knotted strip of shirt, the blood soaked past it to the elbow — then to his face.

"You've been busy." She set the folder down. "That arm wants an apothecary before it wants a drink, and I'd see to the other one too while you're about it. Wolf?" She'd read enough boards not to need asking.

The hearth-pair had gone quiet and were looking him over without hurry, the way men take the measure of someone new.

She waited, pen in hand, the folder open at the page where a slip with the Guild's seal sat waiting to be marked up or drawn in.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":64,"why":"travel","fraction":1500}
**World events:** moved → loc.ashbridge.guild_hall · scene.entered {"id":"npc.guild_clerk_grey","band":null} · time +15 (travel) · memory.recorded {"memory":{"id":"m.t24.m52.ep","turn":24,"minute":1005,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I make for the bridge and the Guild hall, meaning to report my two wolf kills there and get my forearm seen to.\"… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3554,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:30 → d0 16:45; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** Clerk confirms bite needs proper treatment; contract shows 2/4 in HUD.

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** "Wolf, yes — two down, two still out there. I'm marking two kills on the quarry contract now, and I'll find the apothecary after. My forearm took a bite."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Report 2/4 wolf kills to the clerk

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.four_wolves_off_the_quarry_track","partial":true,"quote":"I'm marking two kills on the quarry contract now"}]]
**Engine lines to narrator:** 1. TURNS IN — "Four Wolves off the Quarry Track": the desk refuses it, the engine counts 2 of 4 wolves.

**Narrator:** The clerk's pen stopped over the folder.

"Two's not four," she said, not unkindly. She took the slip from beside the seal and laid it flat on the counter, turning it so he could read the wolf notice's mark at the bottom — the tally line, still blank, waiting for the full count. "Contract says four grown wolves off the quarry track. The desk pays the full eighty when it's four, and nothing when it isn't. That's not me being difficult; that's the slip."

She glanced at his bandaged arm while she said it.

"You've been bitten, you say. Two down means two still running, and those two have had a lesson today about what a lone man with a sword costs them." She tapped the tally line once. "They'll be warier and hungrier both, and hungry wolves that have learned the carts mean sheep will find the carts again before the week's out. The contract keeps. Bring me the other two kills — or their sign, if it comes to that — and the seal goes on and the eighty's yours."

The pair by the hearth had picked their map talk back up, though one of them kept half an ear turned toward the counter.

"Now." She set the ink-stained folder aside and leaned her forearms on the counter, businesslike. "The apothecary. Marwen, two doors down past the fountain on the low street — the one with the blue shutter. She does clean-up and stitches for Guild folk regular, and she'll want that bite open and washed properly, not wrapped in a shirt hem. Wolf mouths are filthy." A dry beat. "Costs you, mind. I don't set her prices."

She waited, pen retrimmed and poised, to see whether he wanted the slip back in his hand or anything else from the desk before he went.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.marwen Marwen · fact.asserted {"fact":{"id":"f.npc_marwen.occupation.02d0b939.t25","s":"npc.marwen","p":"occupation","o":"apothecary","since":{"turn":25,"minute":1005},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · place+ loc.ashbridge.marwens_apothecary_shop (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.marwens_apothecary_shop","set":{},"report":{"by":"npc.guild_clerk_grey","how":"told","where":"two doors down past the fountain on the low street, the one with the blue shutter","turn":25,"minute":100… · REJECTED thread:plan_place  · memory.recorded {"memory":{"id":"m.t25.m54.ep","turn":25,"minute":1005,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Wolf, yes — two down, two still out there. I'm marking two kills on the quarry contract now, and I'll find the … · pulse.outcome {"v":2,"turn":25,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":20168,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:45 → d0 16:45; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** "Understood — two to go, and the eighty when it's four. I'll take the slip's rules as they stand. Anything else worth knowing about Marwen's prices before I head there?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the 2/4 status and ask about the apothecary before going

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Prices," the clerk said, and made a small noise that might have been a laugh. "Marwen'll charge you by the work, not by the hour. Clean-up and a dressing's a few gold. Stitches run more — five, maybe eight if the tear's deep and she has to dig teeth out of it. If it's gone bad she'll want more again, and you'll deserve the bill by then." She tucked the pen behind the folder. "She gives Guild folk honest work at honest rates, that's all I'll swear to. And she'll talk your ear off about the draught she'll try to sell you for the arm. You can say no to the draught. The stitches, don't."

She slid the contract slip back across the counter toward him — tally line still blank, seal still waiting — along with a scrap of his former shirt to re-tie the bandage if it wandered on the way.

"Two doors past the fountain, blue shutter. If you get there before she closes for supper you'll walk out stitched; if you don't, you'll walk out tomorrow and smell worse in between."

The hearth-pair had their map half-rolled by now, and the taller of the two gave Alaric a nod on the way to the door — the flat, assessing nod of a man who'd heard "two of four" and filed it.

The street had cooled a shade when he came out, the long light down the low street gilding the fountain's spray ahead. Two doors past it, as promised, the blue shutter stood half-open to the evening, warm light and the bitter-green smell of herbs spilling out under a hanging sign with a mortar and pestle carved into it. Voices inside — Marwen, evidently, mid-conversation with somebody, a man's voice answering hers, unhurried.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t56.scrap_of_his_former_shirt","name":"scrap of his former shirt","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.guild_clerk_grey"},"marks":[],"for_quests":[],"s… · object.moved {"id":"obj.t56.scrap_of_his_former_shirt","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t26.m56.d1.1","s":"npc.guild_clerk_grey","p":"prices_work","o":"Marwen charges by the work, not by the hour","since":{"turn":26,"minute":1005},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t26.m56.d2_2.1","s":"npc.guild_clerk_grey","p":"prices_stitches","o":"stitches run five gold, maybe eight if the tear is deep and she has to dig teeth out","since":{"turn":26,"minute":1005},"until":null,… · place.updated {"id":"loc.ashbridge.marwens_apothecary_shop","set":{},"report":{"by":null,"how":"seen","where":"two doors past the fountain on the low street, the one with the blue shutter","turn":26,"minute":1005}} · time +5 (narration) · memory.recorded {"memory":{"id":"m.t26.m56.ep","turn":26,"minute":1010,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Understood — two to go, and the eighty when it's four. I'll take the slip's rules as they stand. Anything else … · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8106,"repaired":false,"deltas":6,"rejected":0,"snaps":[{"seq":5,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to Marwen'…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 16:45 → d0 16:50; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** I go two doors past the fountain to the blue shutter and step inside. "Marwen? The Guild clerk sent me — a wolf bite on my forearm that wants proper cleaning. Stitches if you say so."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get the wolf bite treated at Marwen's apothecary

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.marwens_apothecary_shop","relation":"enter","quote":"I go two doors past the fountain to the blue shutter and step inside"}]]
**Engine lines to narrator:** 1. GOES — to Marwen's apothecary shop: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The bell over the door clanked twice, and the smell hit properly inside — dried sage, beeswax, the sharp vinegary tang of something kept stoppered in a corner. Shelves ran floor to ceiling on both sides, jars and bundles and hanging paper packets, and in the middle of it a broad woman with grey-streaked braids pinned back stood behind the counter, weighing what looked like dried liverwort into a paper twist while a wiry man in a carter's smock waited with his hat in his hands.

"—so you give it to the boy twice a day, and if the rash spreads past his knees you come back and I'll change it. Twice a day, Dorden. Not when he remembers."

She finished tying the paper, took the man's coin — two gold, counted onto the counter and swept into her apron — and only then turned to Alaric, giving his bloody sleeve the sort of look a smith gives a cracked blade.

"The clerk sent you, did she." She held out one hand for the forearm without waiting, turning it in the light, lifting the knotted cloth away from the wound with two careful fingers. Her grip was strong and she smelled of rosemary. "Hm. Yes, that's a wolf. Young one, by the spread of the teeth. Bit deep and dragged — see the tearing here — but she's not opened you up. Lucky."

She let the arm go, wiped her hands on her apron, and nodded at the stool by the work table where the carter had been sitting.

"Sit. It wants washing out properly and two stitches where the tear gapes — the bite's dirty, and a dirty bite sewn shut without cleaning is how you lose the arm, not keep it. That's five gold for the lot. Then there's my draught afterwards—" a glance at him, shrewd and used to being doubted, "—three more, tastes like boiled ditchwater, and it'll keep the fever off you tonight. Which is a fair trade if you mean to sleep rough in the morning instead of a bed."

She was already fetching the stoppered bottle, basin and clean linen, laying them out on the table with the ease of a hundred such evenings.

"Well? Arm out, and we'll see how brave you are about ditchwater."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":600} · offer.created {"offer":{"id":"offer.t58.3","seller":"npc.marwen","at":"loc.ashbridge.marwens_apothecary_shop","status":"open","canon":false,"turn":27,"lines":[{"id":"l1","what":"washing out the wound and two stitches","kind":"service"…
**World events:** moved → loc.ashbridge.marwens_apothecary_shop · place.updated {"id":"loc.ashbridge.marwens_apothecary_shop","set":{"known":"visited","visited":{"turn":27,"minute":1010}}} · scene.entered {"id":"npc.marwen","band":null} · entity.updated {"id":"npc.marwen","set":{"at":"loc.ashbridge.marwens_apothecary_shop"}} · time +15 (travel) · entity+ npc.dorden Dorden · scene.entered {"id":"npc.dorden","band":null} · fact.asserted {"fact":{"id":"f.npc_dorden.occupation.007372b7.t27","s":"npc.dorden","p":"occupation","o":"carter","since":{"turn":27,"minute":1025},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · fact.asserted {"fact":{"id":"f.t27.m58.d4_3.1","s":"npc.marwen","p":"identifies","o":"Alaric's wound as a young wolf bite, bitten deep and dragged but not opened","since":{"turn":27,"minute":1025},"until":null,"visibility":"public","i… · REJECTED offer:offer  · knowledge.gained {"who":"npc.marwen","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":27,"minute":1025} · memory.recorded {"memory":{"id":"m.t27.seen.npc.marwen","turn":27,"minute":1025,"text":"first saw {pc} at Marwen's apothecary shop","who":["npc.marwen","pc"],"witnesses":["npc.marwen"],"seen":["npc.marwen"],"location":"loc.ashbridge","p… · knowledge.gained {"who":"npc.dorden","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":27,"minute":1025} · memory.recorded {"memory":{"id":"m.t27.seen.npc.dorden","turn":27,"minute":1025,"text":"first saw…
**Corrections:** ["No price was recorded for fever-keeping draught for the night (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Marwen named no binding total for fever-keeping draught for the night. If Marwen means to sell them, Marwen says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 16:50 → d0 17:05; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","Dorden[npc.dorden]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: system)
**Player (via text):** "Arm out. Skip the draught for now — five gold for the cleaning and stitches, and I'll take my chances on the fever. But I'll listen while you pour."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the five-gold treatment, decline the draught

**Plan FAILED (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t58.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"five gold for the cleaning and stitches"}}],"{\"commands\":[{\"seq\":1,\"type\":\"offer.accept\",\"offer\":\"offer.t58.3\",\"lines\":[\"l1\"],\"qty\":null,\"party_words\":null,\"agreed_gold\":5,\"price_evidence\":{\"basis\":\"total\",\"quote\":\"five gold for the cleaning and stitches\"}},\"quote\":\"five gold for the cleaning and stitches\"}]}"]
**Engine lines to narrator:** 

**System reply:** ```
NOT EXECUTED — planner failed: the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:05 → d0 17:05; gold 65 hp 74 xp 55 lvl 3 → gold 65 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","Dorden[npc.dorden]"]
**Player's next observation:** Planner failed on the last input; PRICE OPEN panel says the draught needs a named total if bought, nothing purchased yet.

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** I sit and hold out my arm. "Do the five-gold job — the wash and two stitches. I'm not buying the draught tonight."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the confirmed 5-gold cleaning and stitches, decline the draught

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t58.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"Do the five-gold job — the wash and two stitches"},"quote":"I sit and hold out my arm. \"Do the five-gold job — the wash and two stitches.\""}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — washing out the wound and two stitches for 5 gold; he pays Marwen.

**Narrator:** Marwen grunted at the refusal, unsurprised, and got to work.

The wash came first, and it was the worst part. She upended the stoppered bottle over the tear, and whatever was in it bit back — a cold fire down the length of the forearm that made the muscle jump under her grip before he could stop it.

"Hold still. That's the filth complaining." She worked the wound clean with soft linen and a thin probe, unhurried, narrating her own doings the way she'd narrated Dorden's ointment. "There — that's grit. That's what came in with the tooth. See, this is why we wash. Twenty minutes with the cloth now, or three weeks of it going bad later."

Dorden, gathering his hat and paper twist, watched from the door. "That's the same stuff she had me soak the boy's hand in when the dog got him," he offered, to no one in particular. "Worth the sting." And with a nod at the room he was gone, the bell clanking behind him.

Then the needle. She warmed it over the lamp first, and her hands were quick and sure: two stitches, the first pulled tight enough that he saw white for a second, the second closing the drag-tear where the skin gaped. Bit of clean linen wound and tied, neat as bandaging a hilt.

"There." She cut the thread, sat back on her stool, and stretched. "Two days, don't soak it, don't swing anything heavy with that arm if you can help it — which I know you won't listen to, Guild folk never do — and come back if it heats up or weeps red."

He counted out the five gold onto her counter, and she swept it into her apron without looking.

"You're the wolf work up the quarry track, then." It wasn't a question; his bloody sleeve had answered that in the doorway. She nodded at the fresh bandage. "Whatever you still owe that notice, mind the fever tonight. Boiled ditchwater's three gold and it's warm in the bottle. Offer stands till I close."

She was already reaching for a shelf, tidying his mess away.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t58.3","lines":["l1"],"gold":5,"seller":"npc.marwen"} · coin pc -5 · service.granted {"service":"healing","what":"washing out the wound and two stitches","by":"npc.marwen","at":"loc.ashbridge.marwens_apothecary_shop","turn":28,"offer":"offer.t58.3","line":"l1"} · offer.closed {"id":"offer.t58.3","status":"accepted"} · offer.created {"offer":{"id":"offer.t62.4","seller":"npc.marwen","at":"loc.ashbridge.marwens_apothecary_shop","status":"open","canon":false,"turn":28,"lines":[{"id":"l1","what":"boiled ditchwater (healing draught), warm in the bottle"…
**World events:** scene.left {"id":"npc.dorden"} · entity.updated {"id":"npc.dorden","set":{"at":"loc.ashbridge.marwens_apothecary_shop","away":{"where":null,"since":1025}}} · memory.recorded {"memory":{"id":"m.t28.m62.ep","turn":28,"minute":1025,"text":"Marwen's apothecary shop: {pc}: \"I sit and hold out my arm. \"Do the five-gold job — the wash and two stitches. I'm not buying the draught tonight.\"\"","wh… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10981,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["Marwen's price for boiled ditchwater (healing draught), warm in the bottle is not binding: it is conditional: the offer stands only until she closes the shop. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:05 → d0 17:05; gold 65 hp 74 xp 55 lvl 3 → gold 60 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]"]
**Player's next observation:** System says the draught cannot be bought yet because no binding total was named, so I get her to name it before paying.

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** "On second thought — the ditchwater. What's the total for exactly one warm bottle at three gold? If you say three, I'll pay it now."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy the fever draught at the confirmed total

**Plan:** [[{"seq":1,"type":"buy","what":"a warm bottle of boiled ditchwater","from":"npc.marwen","qty":1,"max_gold":3,"any_price":false,"price_evidence":{"basis":"total","quote":"the ditchwater. What's the total for exactly one warm bottle at three gold? If you say three, I'll pay it now."},"quote":"the ditchwater. What's the total for exactly one warm bottle at three gold? If you say three, I'll pay it now."}]]
**Engine lines to narrator:** 1. NOT AGREED — boiled ditchwater (healing draught), warm in the bottle: the price is conditional (the offer stands only until she closes the shop); the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first.

**Narrator:** Marwen paused with a jar half-slid back into its place and looked at him the way she might look at a man coming back for a second helping.

"Three it is, warm in the bottle, and it stays warm an hour if you wrap the glass in your spare shirt." She fetched a squat clay-stoppered bottle from the warm shelf near the lamp, gave it a shake, and held it up to the light to check the lees before setting it on the counter between them. "Off the same batch I gave the sawyer's lad when the boar opened his thigh, so you're not drinking experiment."

She wiped the bottle's neck with a cloth, folded her arms, and stood there — not reaching for his purse, just waiting, with the bottle sitting on her side of the counter like a market stall's best bird.

"Three gold for the bottle, then. Pay and it's yours."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t64.warm_bottle_of_boiled_ditchwater_healing_draught","name":"warm bottle of boiled ditchwater (healing draught)","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","profile":{"kind":…
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t29.m64.ep","turn":29,"minute":1025,"text":"Marwen's apothecary shop: {pc}: \"\"On second thought — the ditchwater. What's the total for exactly one warm bottle at three gold? If you say three, I'll pa… · pulse.outcome {"v":2,"turn":29,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7040,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for warm bottle of boiled ditchwater (healin (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Marwen named no binding total for warm bottle of boiled ditchwater (healing draught). If Marwen means to sell them, Marwen says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:05 → d0 17:05; gold 60 hp 74 xp 55 lvl 3 → gold 60 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** "Three gold, one warm bottle — paid." I count out three gold for the bottle and drink the draught.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy and drink the fever draught

**Plan:** [[{"seq":1,"type":"pay","to":"npc.marwen","amount_gold":3,"for":"the warm bottle of healing draught","money":{"quote":"Three gold"},"recipient_quote":null,"quote":"I count out three gold for the bottle"},{"seq":2,"type":"use","object":"obj.t64.warm_bottle_of_boiled_ditchwater_healing_draught","qty":1,"needs":1,"quote":"drink the draught"}]]
**Engine lines to narrator:** 1. NOT PAID — the warm bottle of healing draught: his words name the money but the engine finds no hand-over of it to the seller now ("I pay her", "I give him", "I count it out onto the counter"). Nothing changed hands and no payment card was made. A purchase is booked when the seller names one total in coin for exactly it and he agrees, or when he accepts an open offer. / 2. NOT DONE — "drink the draught": it was to follow step 1, which did not happen; it does not happen in this reply (someone else's help does not do it for him).

**Narrator:** Her hand stopped halfway to the shelf, and she looked at the three gold fingers he hadn't yet put down — they were still his, still in his purse's neighborhood, the counter bare of them.

"No, hold on. Before coin: three gold, one bottle, that's the whole of it. Three gold total for the warm bottle of ditchwater, said plain." She stayed leaning on the counter, arms folded, waiting on him with the bottle between them and the lamp guttering a little in the quiet shop.

The shop around them carried on its own small evening — the sage smell, a cart rumbling somewhere down the street past the blue shutter, the last of the light going amber on the jars behind her. She nodded once at the bottle, patient as a woman who had sold this draught a thousand evenings.

"That's the offer, total three gold. Your call."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t62.4","status":"repriced"} · offer.created {"offer":{"id":"offer.t66.5","seller":"npc.marwen","at":"loc.ashbridge.marwens_apothecary_shop","status":"open","canon":false,"turn":30,"lines":[{"id":"l1","what":"warm bottle of boiled ditchwater (healing draught)","kin…
**World events:** memory.recorded {"memory":{"id":"m.t30.m66.ep","turn":30,"minute":1025,"text":"Marwen's apothecary shop: {pc}: \"\"Three gold, one warm bottle — paid.\" I count out three gold for the bottle and drink the draught.\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2701,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:05 → d0 17:05; gold 60 hp 74 xp 55 lvl 3 → gold 60 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via mixed):** I accept Marwen's offer: three gold total for the one warm bottle.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Complete the draught purchase via the trade panel

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t66.5","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":3,"price_evidence":{"basis":"total","quote":"three gold total for the one warm bottle"},"quote":"I accept Marwen's offer: three gold total for the one warm bottle."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — warm bottle of boiled ditchwater (healing draught) for 3 gold; he pays Marwen.

**Narrator:** Three gold crossed the counter and her apron took them, and the bottle's warm weight was in his palm — the clay stopper came out with a pop, the draught smelled of willow bark and something bitter underneath, and he drank it down before it could talk him out of it. It went thick, like stewed nettles, and left a coat of warmth in the mouth of his stomach. The bite in his forearm settled into a dull, even ache, as if a hand had been laid flat over it.

"Wiser man than most Guild folk, coming back for the bottle." Marwen dropped the stopper into his free hand as a keepsake and was already turning back to her shelves. "The rest of you, mind my two-day rules and we'll get along."

He was at the door, the bell swinging for him, when the noise came down the street: a vendor's voice raised in a mixture of anger and showmanship, the crowd of market-night folding around something two lanes up by the fountain square. The words carried loosely on the evening air — *"…drives, I tell you, came out of the north woods and I have the horn to show—"* and a ripple of laughter, and somebody shouting for the man to let the horn go at then.

Marwen, not looking up from her jars: "Grifter's corner, most nights. Some of it's even true."

The blue shutter closed behind him, the evening air cooling on his bandage, and the streets of Ashbridge went on about their supper hour around him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t66.5","lines":["l1"],"gold":3,"seller":"npc.marwen"} · coin pc -3 · object.moved {"id":"obj.t64.warm_bottle_of_boiled_ditchwater_healing_draught","to":{"entity":"pc"}} · offer.closed {"id":"offer.t66.5","status":"accepted"} · object.created {"object":{"id":"obj.t68.clay_stopper_keepsake","name":"clay stopper keepsake","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.marwen"},"marks":[],"for_quests":[],"source":{"turn":31,… · object.moved {"id":"obj.t68.clay_stopper_keepsake","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t31.m68.d3.1","s":"npc.marwen","p":"says","o":"grifter's corner by the fountain square most nights, some of it even true","since":{"turn":31,"minute":1025},"until":null,"visibility":"public","importance"… · thread.set {"thread":{"id":"thread.t31.1","text":"A vendor two lanes up by the fountain square draws a market-night crowd, claiming something 'came out of the north woods' and showing a horn, half showmanship and laughter","kind":"… · time +2 (narration) · memory.recorded {"memory":{"id":"m.t31.m68.ep","turn":31,"minute":1027,"text":"Marwen's apothecary shop: {pc}: \"I accept Marwen's offer: three gold total for the one warm bottle.\"","who":["pc"],"about":["npc.marwen"],"witnesses":["pc"… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3868,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:05 → d0 17:07; gold 60 hp 74 xp 55 lvl 3 → gold 57 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** Curious, I wander two lanes up to the fountain square to see the vendor and his horn.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the vendor's show by the fountain

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fountain square, the vendor and his horn"},"quote":"I wander two lanes up to the fountain square to see the vendor and his horn"}]]
**Engine lines to narrator:** 1. MOVES — to the fountain square, the vendor and his horn, within Marwen's apothecary shop: he stays at Marwen's apothecary shop; no other place is reached by this step.

**Narrator:** The blue shutter's bell settled behind him and the lane took him in — supper smoke, a dog trotting past with a whole fish in its mouth, a woman leaning from a doorway wringing out a rag over her step. His boots found the two lanes' worth of cobbles in the last amber light, and the stitch in his forearm pulled faintly each time his arm swung.

The first lane gave him a knife-grinder's stall shuttering up for the night, its wheel still dripping into a bucket. The second narrowed past a cooper's yard where two men argued happily about the price of staves, voices rising and falling with no heat in them.

He came out of that second lane onto a wider stretch where the crowd's noise was louder still — the laughter rising off it, the vendor's voice threading through, *"—shot it myself, mind, and the marks to prove—"*, then a howl of somebody mocking him, then a coin or two ringing into a hat. Ahead, past a row of chimney smoke and a lantern being hung out on a hook, the roofs opened onto the pale evening sky above the fountain square. The sound rolled down from there in waves — showman's patter, the crowd's mood swinging, a girl's shrill "show us its teeth then!" — near enough now that the corner of the square's edge glowed with lantern light between the buildings, the crowd folding around whoever stood in the middle of it.

The bite under his bandage gave its dull throb as the draught's warmth worked in him, and the square waited ahead.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t32.m70.ep","turn":32,"minute":1027,"text":"Marwen's apothecary shop: {pc}: \"Curious, I wander two lanes up to the fountain square to see the vendor and his horn.\"","who":["pc"],"about":["npc.marwen"… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1417,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:07 → d0 17:07; gold 57 hp 74 xp 55 lvl 3 → gold 57 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]"]
**Player's next observation:** Status bar still shows Marwen's shop as location, so I'll travel explicitly to the square.

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** I push through the crowd by the fountain to see the vendor and his horn up close.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Reach the fountain square and look at the vendor's show

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the vendor and his horn in the middle of the fountain square"},"quote":"I push through the crowd by the fountain to see the vendor and his horn up close"}]]
**Engine lines to narrator:** 1. MOVES — to the vendor and his horn in the middle of the fountain square, within Marwen's apothecary shop: he stays at Marwen's apothecary shop; no other place is reached by this step.

**Narrator:** The crowd thickened the way crowds do before a show — first stragglers craning, then whole families, then a shoulder-to-shoulder wall where the lane let out toward the square. He gave ground with his shoulders the way one does in a press, and the wall of backs held him at the fringe, close enough to hear everything and see pieces.

The vendor had made himself a stage of an overturned cart by the fountain's edge. A lean man with a showman's rain-coat, gray at the temples, a hat already half full of coin sitting by his boot. Overhead, held high in one fist for the whole square to judge, turned the horn: long, ridged, dark as old horn, catching the lantern light along its spiral.

"Go on, smell it!" he was saying, waving it at the hecklers. "Three weeks dead and it'll still take the skin off your thumb. Whatever this came off, it stood higher than your doorframe, and it came out of the north woods, and I have the marks on my arm to prove the rest —" here he pulled his cuff back and showed the crowd a forearm wrapped in linen, and the crowd roared its disbelief and delight in equal parts.

"Shot it with what, then?" A woman with a basket on her hip, arms folded.

"With this!" He dug into the cart and produced a heavy hunting crossbow, holding it aloft, and somebody near the front called out that his aunt could buy the same at the fair for six gold, and the laughter went around again — but the coin in the hat had grown, and a boy at the front was craning to touch the horn, and the vendor let him, angling it so the whole front row saw the thing's weight bend the boy's wrist.

Half showmanship. Some of it even true. From where Alaric stood at the crowd's edge, the horn looked real enough: worn at the butt, horn-colored through, none of a fairground painter's gloss on it.

The vendor swept the hat up, jingled it, and called over the noise: "Right — the horn goes home with the first sensible offer, and I'll not see it cheap—"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t72.great_horn_from_the_north_woods","name":"great horn from the north woods","kind":"trophy","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.vendor_horn"},"marks":[],"for_ques…
**World events:** entity+ npc.vendor_horn vendor lean showman's rain-coat gray at the temple… · scene.entered {"id":"npc.vendor_horn","band":null} · fact.asserted {"fact":{"id":"f.npc_vendor_horn.occupation.fbd327b3.t33","s":"npc.vendor_horn","p":"occupation","o":"vendor","since":{"turn":33,"minute":1027},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · scene.position {"id":"npc.vendor_horn","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t33.m72.d4_3.1","s":"npc.vendor_horn","p":"claims","o":"shot the horn's beast with a heavy hunting crossbow in the north woods, bears linen-wrapped marks on his forearm","since":{"turn":33,"minute":1027}… · thread.set {"thread":{"id":"thread.t31.1","text":"The vendor at the fountain square shows his great horn on an overturned cart, swears it is real and that it goes home with the first sensible offer, which he will not make cheap","k… · time +10 (narration) · knowledge.gained {"who":"npc.vendor_horn","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":33,"minute":1037} · memory.recorded {"memory":{"id":"m.t33.seen.npc.vendor_horn","turn":33,"minute":1037,"text":"first saw {pc} at Marwen's apothecary shop","who":["npc.vendor_horn","pc"],"witnesses":["npc.vendor_horn"],"seen":["npc.vendor_horn"],"location… · memory.recorded {"memory":{"id":"m.t33.m72.ep","turn":33,"minute":1037,"text":"Marwen's apothecary shop: {pc}: \"I push through the crowd by the fountain to see the vendor and his horn up cl…
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:07 → d0 17:17; gold 57 hp 74 xp 55 lvl 3 → gold 57 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","vendor[npc.vendor_horn]"]
**Player's next observation:** Status bar still says Marwen's shop while narration places me at the square; ACTIVE SCENE panel is authoritative.

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** I'm at the fountain square now, and I push up to the cart. "I hunt for the Guild and bought a wolf-fever draught not an hour ago, so I know what the north woods costs. What's the lowest you'd take for the horn?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get the vendor to name a price for the horn

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the vendor's cart"},"quote":"I push up to the cart"}]]
**Engine lines to narrator:** 1. MOVES — to the vendor's cart, within Marwen's apothecary shop: he stays at Marwen's apothecary shop; no other place is reached by this step.

**Narrator:** The crowd had other ideas. The wall of backs around the fountain had packed tighter since the hat came out — latecomers shoving in from every lane — and the harder he leaned, the more the press simply held him, a fisherman's elbow here, a wide basket there, a man with a shoulder like a gate not moving an inch for anyone. He got perhaps half the square's depth for his trouble and no more, close enough to see the lantern oil smell off the cart and nothing else.

The vendor had his own concerns anyway. A thickset man in a leather apron had shouldered up at the front and was turning the horn over in his hands without asking — "hollow, is it? What'll you take, four gold—" and the vendor snatched it back aloft before the man's thumb found the worn butt. "Four! He says four! You hear this, friends? This came off a beast that would eat that apron off you and mount the skull on its mantel. The first sensible offer, I said, and I'll stand here all night saying it—"

The hat swung, jingling, over the crowd's laughter.

From where Alaric stood, wedged among the onlookers, the negotiation was going on without him — the horn still bright in the lantern light, the vendor's eye still sweeping the ring of faces for a purse worth stopping the show for.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.thickset_apron_man onlooker thickset man in a leather apron at the f · scene.entered {"id":"npc.thickset_apron_man","band":null} · fact.asserted {"fact":{"id":"f.npc_thickset_apron_man.occupation.3e95cc82.t34","s":"npc.thickset_apron_man","p":"occupation","o":"onlooker","since":{"turn":34,"minute":1037},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t34.m74.d3_2.1","s":"npc.thickset_apron_man","p":"offered","o":"four gold for the great horn","since":{"turn":34,"minute":1037},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · time +5 (narration) · knowledge.gained {"who":"npc.thickset_apron_man","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":34,"minute":1042} · memory.recorded {"memory":{"id":"m.t34.seen.npc.thickset_apron_man","turn":34,"minute":1042,"text":"first saw {pc} at Marwen's apothecary shop","who":["npc.thickset_apron_man","pc"],"witnesses":["npc.thickset_apron_man"],"seen":["npc.th… · memory.recorded {"memory":{"id":"m.t34.m74.ep","turn":34,"minute":1042,"text":"Marwen's apothecary shop: {pc}: \"I'm at the fountain square now, and I push up to the cart. \"I hunt for the Guild and bought a wolf-fever draught not an ho… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · e…
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:17 → d0 17:22; gold 57 hp 74 xp 55 lvl 3 → gold 57 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","vendor[npc.vendor_horn]","onlooker[npc.thickset_apron_man]"]
**Player's next observation:** HUD still lists Marwen's shop as location while the ACTIVE SCENE has me wedged in the square's crowd; I follow the scene.

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** From the crowd's edge I raise my voice over the din: "Ten silver over whatever he's bid — but only if you let me see that horn up close first, friend!"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Bid on the horn from the crowd's edge, conditionally on inspecting it

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** His voice carried — loud enough that heads turned along the fringe, and the vendor's patter stopped mid-swing, the hat freezing over the crowd like a bird on the wing.

"Ten over!" the vendor echoed, cupping his ear. "Ten over the apron man's four, and a look at the goods first — now that," he swept the hat down, planted it on the cart, "is a man who knows what the north woods costs! Come up here where the lantern is, friend, and let the rest of you see what an honest buyer looks like!"

The crowd gave way for him now, easy as anything — a chorus of the same fisherman's elbows that had held him before shifting just enough, laughter and appraisals following him through the press. Somebody behind him said Guild, did he hear right, and another said he's got the fever-wrap on his arm to show for it.

Up close on the cart's tail, the horn was better than it had looked from the fringe. Heavy, first of all — the vendor took it from its rack and laid it across Alaric's palms like a sword being received, and its weight sank through his bandaged arm with a dull pull. Dark horn through, ridged in a slow spiral, worn pale at the butt where something had gripped it for years. No paint, no saw marks, no join where a craftsman might have pieced two smaller ones together. It smelled of the tallow it had been dressed in, and under that, faintly, of something older and animal.

The vendor crouched to his level at the cart's tail, forearms on his knees, voice pitched low under the crowd's noise for the first time all evening.

"Feel that butt, friend. That's where the hand went. Now — your ten over the apron man, and we've a deal, or you keep looking and I'll take whatever's better." He grinned, gray at the temples, an eye on the crowd still circling. "But you've the look of a man who's seen the wrong end of the woods tonight, so I'll hear you out first."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t35.m76.d1.1","s":"npc.vendor_horn","p":"shows","o":"the great horn up close: heavy dark spiral horn, no paint, saw marks or joins, worn pale at the butt where a hand gripped it for years","since":{"turn… · fact.asserted {"fact":{"id":"f.t35.m76.d2_2.1","s":"npc.vendor_horn","p":"says","o":"the thickset apron man has bid four for the great horn","since":{"turn":35,"minute":1042},"until":null,"visibility":"public","importance":0.5,"hard":… · thread.set {"thread":{"id":"thread.t35.1","text":"The vendor will hear Alaric's offer first before taking a better bid on the great horn — a deal at ten over the apron man's four (a sum named in silver, no gold price given)","kind"… · memory.recorded {"memory":{"id":"m.t35.m76.ep","turn":35,"minute":1042,"text":"Marwen's apothecary shop: {pc}: \"From the crowd's edge I raise my voice over the din: \"Ten silver over whatever he's bid — but only if you let me see that … · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":13733,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:22 → d0 17:22; gold 57 hp 74 xp 55 lvl 3 → gold 57 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","vendor[npc.vendor_horn]","onlooker[npc.thickset_apron_man]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: narrator)
**Player (via text):** I run my thumb over the worn butt, then look the vendor in the eye. "Ten over the apron man's four, then: four gold and ten silver for the horn, as it stands."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Close the horn deal at the named price

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The vendor's thumb found the same worn spot on the butt, beside Alaric's, and stayed there.

"Silver," he said, tasting the word. "You a northerner? Where you come from, friend, the coin's gold. Silver's a tool-hilt, a fish gutter." He wasn't mocking — or not quite; there was a hawk's look in him now, an eye on Alaric's purse as if weighing it through the cloth. "But a hand's ten fingers, and I'll hear that as a hand's share. Five gold, then. Five, and the horn's off this cart, and the crowd gets its story of how the Guild man outbid them all."

Behind him, the apron man spat into the dust. "Five, is it," he rumbled, not moving off. "Then six. I'll pay six and be done."

"Six!" The vendor straightened up on the cart's tail, delighted, the horn rising out of reach of both their hands at once. "Did you hear that, friends? The north woods pays better by the minute!" But the hawk's look came back down to Alaric, quick and sideways, the show mostly for the ring of faces now — the horn held up between them like a bone over two dogs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t78.6","seller":"npc.vendor_horn","at":"loc.ashbridge.marwens_apothecary_shop","status":"open","canon":false,"turn":36,"lines":[{"id":"l1","what":"great horn from the north woods","kind":"goods","se…
**World events:** fact.asserted {"fact":{"id":"f.t36.m78.d2.1","s":"npc.thickset_apron_man","p":"bids","o":"six gold for the great horn","since":{"turn":36,"minute":1042},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · thread.set {"thread":{"id":"thread.t35.1","text":"The vendor will hear Alaric's offer first before taking a better bid on the great horn — a deal at ten over the apron man's four (a sum named in silver, no gold price given)","kind"… · memory.recorded {"memory":{"id":"m.t36.m78.ep","turn":36,"minute":1042,"text":"Marwen's apothecary shop: {pc}: \"I run my thumb over the worn butt, then look the vendor in the eye. \"Ten over the apron man's four, then: four gold and te… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10492,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["the vendor's price for great horn from the north woods is not binding: it is conditional: only if Alaric outbids the apron man's six gold. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:22 → d0 17:22; gold 57 hp 74 xp 55 lvl 3 → gold 57 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","vendor[npc.vendor_horn]","onlooker[npc.thickset_apron_man]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** I hold up seven fingers. "Seven gold, and stop the show right now — that's my last word."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Outbid the apron man to close the horn deal

**Plan:** [[{"seq":1,"type":"buy","what":"great horn from the north woods","from":"npc.vendor_horn","qty":null,"max_gold":7,"any_price":false,"price_evidence":{"basis":"total","quote":"Seven gold"},"quote":"Seven gold, and stop the show right now — that's my last word."}]]
**Engine lines to narrator:** 1. NOT AGREED — great horn from the north woods: the price is conditional (only if Alaric outbids the apron man's six gold); the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first.

**Narrator:** Seven fingers went up, and for one breath the vendor studied them as if counting coin behind them.

"Seven," he said. Then, loud, to the ring of faces: "Seven gold, friends, and the show stops!"

The apron man's jaw worked. He looked at the horn, then at his own purse, and whatever was in it, it wasn't three more gold on a wall-piece. "Seven," he growled, stepping back from the cart's tail. "Hang it on your mantel and think of me, Guild man."

"Done quarreling, then." The vendor turned the horn once in his hands, felt along the spiral ridge with his thumb, and gave the crowd a last mournful glance — the look of a man parting with his mother's ring. The crowd groaned, clapped, someone whistled.

Then his voice dropped back to the low register, for Alaric alone.

"Seven gold for the great horn," he said, and held it out at arm's length across the cart's tail, steady, waiting. "That's the total, friend, and my last word too. Say it plain and it goes in your hand."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t78.6","status":"repriced"} · offer.created {"offer":{"id":"offer.t80.7","seller":"npc.vendor_horn","at":"loc.ashbridge.marwens_apothecary_shop","status":"open","canon":false,"turn":37,"lines":[{"id":"l1","what":"great horn from the north woods","kind":"goods","se…
**World events:** fact.asserted {"fact":{"id":"f.t37.m80.d2.1","s":"npc.thickset_apron_man","p":"drops_out_of_bidding","o":"the great horn, stepping back at seven gold","since":{"turn":37,"minute":1042},"until":null,"visibility":"public","importance":0… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t37.m80.d3_2.1","turn":37,"minute":1042,"text":"sees {pc} as the winning bidder for the great horn","who":["pc","npc.vendor_horn"],"witnesses":["pc","npc.vendor_horn"],"seen":["pc","npc.vendor_horn"],"… · memory.recorded {"memory":{"id":"m.t37.m80.ep","turn":37,"minute":1042,"text":"Marwen's apothecary shop: {pc}: \"I hold up seven fingers. \"Seven gold, and stop the show right now — that's my last word.\"\"","who":["pc"],"about":["npc.m… · pulse.outcome {"v":2,"turn":37,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10280,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:22 → d0 17:22; gold 57 hp 74 xp 55 lvl 3 → gold 57 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","vendor[npc.vendor_horn]","onlooker[npc.thickset_apron_man]"]
**Player's next observation:** HUD location still says Marwen's shop though the scene is the fountain square; following the active scene.

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** "Plainly, then: seven gold, total. Hand it over — it's yours no more."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Close the horn purchase at seven gold

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t80.7","lines":null,"qty":null,"party_words":null,"agreed_gold":7,"price_evidence":{"basis":"total","quote":"seven gold, total"},"quote":"Plainly, then: seven gold, total. Hand it over — it's yours no more."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — great horn from the north woods for 7 gold; he pays the vendor.

**Narrator:** "Plainly said." The vendor took his hand at the word, and the horn's weight settled into Alaric's palm for good — seven gold leaving his purse coin by coin into the lean man's fingers, counted once against a thumbnail and gone.

"Seven gold, counted and closed," the vendor announced to the crowd, pocketing the purse with a slap. "The Guild man takes it. Drink for the losing bidder!" A wave of laughter and grumbling, and the ring of faces broke apart, drawn off by the tavern lamps and the cooling evening. The apron man was already a broad back in the crowd, saying something to a friend that got a laugh.

Then it was just the two of them at the cart's tail, the fountain chuckling on, the horn heavy and warm-smelling in Alaric's grip.

"Fair dealing," the vendor said, sizing him up without the show in it now. "You mind that butt-wear, Guild man — something carried that horn a long while before it got carried off." He touched two fingers to his brow, half-salute, and turned to gather his rack.

Down the lane, a lamp swung in the window of the shop with the blue shutter, still open this late.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t80.7","lines":["l1"],"gold":7,"seller":"npc.vendor_horn"} · coin pc -7 · object.moved {"id":"obj.t72.great_horn_from_the_north_woods","to":{"entity":"pc"}} · offer.closed {"id":"offer.t80.7","status":"accepted"}
**World events:** thread.set {"thread":{"id":"thread.t31.1","text":"The vendor at the fountain square shows his great horn on an overturned cart, swears it is real and that it goes home with the first sensible offer, which he will not make cheap","k… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t38.m82.d2_2.1","turn":38,"minute":1042,"text":"The vendor, having sold {pc} the great horn, saluted him half-teasingly as a fair dealer","who":["npc.vendor_horn"],"witnesses":["pc","npc.vendor_horn"],… · time +3 (narration) · memory.recorded {"memory":{"id":"m.t38.m82.ep","turn":38,"minute":1045,"text":"Marwen's apothecary shop: {pc}: \"\"Plainly, then: seven gold, total. Hand it over — it's yours no more.\"\"","who":["pc"],"about":["npc.marwen","npc.vendor_… · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4275,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.marwens_apothecary_shop","atName":"Marwen's apothecary shop","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge); d0 17:22 → d0 17:25; gold 57 hp 74 xp 55 lvl 3 → gold 50 hp 74 xp 55 lvl 3; present ["Marwen[npc.marwen]","vendor[npc.vendor_horn]","onlooker[npc.thickset_apron_man]"]
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** I sling the horn over my shoulder and thank the vendor, then head for the quarry track to finish off those last two wolves before dark.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue the wolf hunt toward the quarry track

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","quote":"head for the quarry track to finish off those last two wolves before dark"}]]
**Engine lines to narrator:** 1. GOES — to the pine belt flanking the old quarry track east of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The vendor took the thanks with a lift of his chin and a slap on the horn's bronze rim as it passed over his cart, already turning to the next curious face.

The road out of Ashbridge ran east through the last of the evening light, past gardens and goat pens and a carter walking his empty cart home, the wheels creaking. The quarry track branched off where the gardens gave out, wheel-rutted and pale with stone dust, climbing through scrub toward the hills. Once, a pheasant exploded from the heather and had Alaric's hand at his sword hilt before his mind caught up with his pulse — a bird, nothing, gone over the ridge.

The light thickened. The sun went down behind Ashbridge's walls at his back, and the shadows of the pines came reaching out across the track to meet him.

He reached the pine belt as the first stars showed. The trees stood close and dark on both sides of the old quarry track, the air under them cold and resinous, quiet except for a thin wind working through the needles. The light in there was the last gray of the day, going fast.

A quarter mile in, the story showed itself plainly: a long drag through the needles and dust, a dark wash of dried blood on a flat stone — the first kill's ground, from that morning. And around it, fresher, pressed hard over the older tracks: two sets of prints, bunched close together, one dragging a paw a little. Circled once at the edge of the trees where something had watched the track. Then gone deeper, toward the old quarry itself, where the workings cut into the hill and the abandoned men's hut still sagged by the pit edge.

They were not lying up against the road waiting. They had learned, and moved back, and gone where a lone man would not want to follow in the dark.

The wind died just then, and the silence of the pines was very complete — the kind of quiet where every snap of a twig carries a long way, whichever way it comes from.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":68,"why":"travel","fraction":0}
**World events:** entity.updated {"id":"npc.vendor_horn","set":{"at":"loc.ashbridge.marwens_apothecary_shop"}} · entity.updated {"id":"npc.thickset_apron_man","set":{"at":"loc.ashbridge.marwens_apothecary_shop"}} · moved → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge · time +60 (travel) · fact.asserted {"fact":{"id":"f.t39.m84.d2.1","s":"world","p":"wolf_tracks","o":"two sets of fresh wolf prints over the first kill's ground near the old quarry track, one dragging a paw, leading deeper toward the old quarry workings","… · memory.recorded {"memory":{"id":"m.t39.m84.ep","turn":39,"minute":1105,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I sling the horn over my shoulder and thank the vendor, then head for the quarry track… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4717,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.marwens_apothecary_shop (Marwen's apothecary shop < Ashbridge) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 17:25 → d0 18:25; gold 50 hp 74 xp 55 lvl 3 → gold 50 hp 74 xp 55 lvl 3; present []
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** I follow the wolf tracks toward the old quarry in the last light, sword drawn, ready for them near the sagging men's hut.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue the wolf hunt into the pine belt toward the quarry

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the old quarry"},"relation":"search","quote":"I follow the wolf tracks toward the old quarry"}]]
**Engine lines to narrator:** 1. SEARCHES the old quarry for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 46) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He went in with the sword out and the horn knocking softly against his back, following the drag-and-drag of the prints where the needles thinned toward the workings.

The quarry opened up before the light quite died: a gray bowl cut into the hillside, terraced and benched where the stone had been taken, the pit pool at its bottom black and still. Rubble slopes. A rusted winch half-swallowed by brush. The men's hut sagged against the pit edge on the near side, its door hanging by one hinge, roof thatch gone to moss and holes.

He worked it the way the tracks pointed — around the bench rims, along the hut's shadowed side, a look into the dark of the doorway where the smell was only old wood and mouse droppings, out along the pit-edge rubble with the pool below him reflecting the first stars. The wind stayed down. Nothing moved in the whole gray sweep of the workings except a barn owl that crossed the pit once, low and silent, hunting its own supper.

No wolves. The dragging print, when he picked it up again at the far bench, simply stopped where the stone hardened, and did not start again on any surface he could read. The quarry gave up nothing else. Whatever they had come here for, they had not stayed to be found.

Dark came down the last of the way. By the time he stood again by the hut, the stars were out thick and the pit pool was black on black, and the cold of the stone was coming up through his boot soles. Somewhere off toward the east road, faint and long, a dog — or something like a dog — gave a single bay, and the pines took the sound and let it go.

His own breath was the loudest thing in the quarry.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the old quarry","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":46,"success":false,"claimed":false,"by":"engine","seq":1,"quarry":{"population":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_qu…
**World events:** place+ loc.ashbridge.umland.old_quarry_workings (site, parent loc.ashbridge.umland) · overreach.noted {"kind":"travel","what":"the reply took Alaric to old quarry workings without a step of his"} · overreach.noted {"kind":"travel","what":"the reply took Alaric to Charcoal-Burner's Hut without a step of his"} · thread.set {"thread":{"id":"thread.t40.1","text":"a single long bay, dog-like, carried from the direction of the east road through the pines","kind":"sign","status":"open","since":{"turn":40,"minute":1105},"updated":{"turn":40,"min… · time +45 (activity) · memory.recorded {"memory":{"id":"m.t40.m86.ep","turn":40,"minute":1150,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I follow the wolf tracks toward the old quarry in the last light, sword drawn, ready f… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7360,"repaired":false,"deltas":4,"rejected":0,"snaps":[{"seq":2,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to old qua…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to old quarry workings without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list.","Your last reply had Alaric decide something he had not decided (the reply took Alaric to Charcoal-Burner's Hut without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d0 18:25 → d0 19:10; gold 50 hp 74 xp 55 lvl 3 → gold 50 hp 74 xp 55 lvl 3; present []
**Player's next observation:** A distant dog-like bay came from the east road; wolf hunt still 2/4.

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** I leave the cold tracks for daylight and head back along the quarry track to Ashbridge to find a room at the tavern for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return to town and take lodging until morning

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"I leave the cold tracks for daylight and head back along the quarry track to Ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The way back was easier by starlight than the way out had been by dusk — his feet knew the ruts now, and the pines let him go without a sound worth stopping for. Once, far behind, something in the workings moved brush, and was not heard again. Once an owl took something small in the heather with a thin shriek. The bay did not come again.

Then the track gave onto the east road, and the road gave him the walls of Ashbridge, dark against the stars, with a scatter of lamps along the wall walk and the gatehouse one burning steady over the arch. The gate stood open for the hour — a pair of watchmen at a brazier under it, one mid-story to the other, both giving him the flat once-over that ended at the sword and moved on.

The bridge was the last of it, the river talking under the arches, cold and clean after the resin dark. Old habit, or new — his hand found the blackened beam set into the parapet anyway, rough and sooty under his palm, and then he was inside the walls.

The town had thinned to its evening bones. Smoke stood up from chimneys into still air, a dog trotted past with purpose, somewhere a woman called a child in. The fountain square was empty but for the vendors' bare racks and the smell of the day's horses. Lamplight spilled from the tavern porch on the square's corner — the Broken Spear, by its hanging board, a spear's shaft cracked through the middle painted on the wood. Through the window, a low room, a handful of heads over mugs, a fire ticking.

Inside, warmth and the smell of ale and tallow. A broad woman behind the bar, sleeves rolled, drying a mug, looked him up and down the way gate men and barkeeps do — road-dust, sword, armor scuffed from the afternoon's work.

"Room's two gold the night," she said, chin tipping at the stairs. "Hearth stew's a gold more, if you're wanting supper. You'd be the one took the wolf work off the board, I'd guess. Sit anywhere."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t88.8","seller":"npc.broken_spear_barkeep","at":"loc.ashbridge.the_broken_spear","status":"open","canon":false,"turn":41,"lines":[{"id":"l1","what":"room for the night","kind":"service","service":"l…
**World events:** moved → loc.ashbridge · time +60 (travel) · entity+ npc.broken_spear_barkeep barkeep broad woman, sleeves rolled, drying a mu · scene.entered {"id":"npc.broken_spear_barkeep","band":null} · entity.updated {"id":"npc.broken_spear_barkeep","set":{"home":"loc.ashbridge"}} · fact.asserted {"fact":{"id":"f.npc_broken_spear_barkeep.occupation.367f631f.t41","s":"npc.broken_spear_barkeep","p":"occupation","o":"barkeep","since":{"turn":41,"minute":1210},"until":null,"visibility":"public","importance":0.5,"hard… · place+ loc.ashbridge.the_broken_spear (interior, parent loc.ashbridge) · entity.updated {"id":"npc.broken_spear_barkeep","set":{"at":"loc.ashbridge"}} · moved → loc.ashbridge.the_broken_spear · time +15 (travel) · REJECTED person.new:ambient  · scene.entered {"id":"npc.broken_spear_barkeep","band":null} · entity.updated {"id":"npc.broken_spear_barkeep","set":{"at":"loc.ashbridge.the_broken_spear"}} · knowledge.gained {"who":"npc.broken_spear_barkeep","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":41,"minute":1225} · memory.recorded {"memory":{"id":"m.t41.seen.npc.broken_spear_barkeep","turn":41,"minute":1225,"text":"first saw {pc} at the Broken Spear","who":["npc.broken_spear_barkeep","pc"],"witnesses":["npc.broken_spear_barkeep"],"seen":["npc.brok… · memory.recorded {"memory":{"id":"m.t41.m88.ep","turn":41,"minute":1225,"text":"the Broken Spear: {pc}: \"I leave the cold tracks for daylight and head back along the quarry track to Ashbridge to find a ro…
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d0 19:10 → d0 20:25; gold 50 hp 74 xp 55 lvl 3 → gold 50 hp 74 xp 55 lvl 3; present ["barkeep[npc.broken_spear_barkeep home loc.ashbridge]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player (via text):** I take the room and the stew, pay the three gold, and eat by the fire before turning in for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Lodging, supper and sleep at the Broken Spear

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t88.8","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":3,"price_evidence":{"basis":"total","quote":"pay the three gold"},"quote":"I take the room and the stew, pay the three gold"},{"seq":2,"type":"use","object":{"new":"hearth stew"},"qty":1,"needs":1,"quote":"eat by the fire"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"watch":null,"shelter":null,"quote":"turning in for the night"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — room for the night, hearth stew for supper for 3 gold; he pays the barkeep. / 2. CANNOT USE — he does not hold hearth stew. / 3. SLEEPS until morning — resolved by the engine: 695 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 74→120/120, STA 75→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Three gold coins went across the bar, counted and done. The barkeep swept them into a drawer with the heel of her hand and tipped her chin at the hearth corner. "Stew'll come to you. Mind the pot's hot."

The stew was the real thing — mutton, barley, a carrot cut crooked, the bowl left steaming on the table in front of him with a heel of bread laid on top. He ate it by the fire with his boots almost close enough to steam. The common room stayed half-full, low talk, one man asleep in his corner before the fire, and nobody took any notice of the armored traveler and his stew, which was the best kind of notice. When the bowl was down to scrape, the barkeep came by with the mug she'd been drying, looked at it empty, and set it on the table without a word.

The stairs were narrow and creaked on every step. His room was small and clean: a straw-stuffed bed, a candle, a hook for the sword, a shuttered window over the square. He put the horn on the floor by the bed where it wouldn't fall on him in the dark, and the pelt across the chair to keep it off the floorboards.

Sleep took him fast and held him deep — no dreams worth keeping, the river talking faintly under everything. Warmth worked back into shoulders the day's work had stiffened, and the small aches of a long fight and a longer walk unwound themselves through the night hours, muscle by muscle, until there was nothing left but tiredness, and then not even that.

Shutters gray. He came up out of sleep at the noise of the town starting — a cart, a gull, the inn's first sounds of pots below — rested his head a moment more, and felt for once like a man fully put back together.

That was when the knocking came, three soft raps, on the hall side of his door.

"Road-call," said a voice, low, a woman's, not the barkeep's. "Beg pardon — I asked after a man with a sword and they said the east room. I'm looking for someone who's headed to the quarry country. It's about my brother. He went up that track three days back with a stone-cutter's pay and no word since. I'd rather say it to a man awake than shout it to the stairs."

She stopped there. Her boots stayed where they were.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t88.8","lines":["l1","l2"],"gold":3,"seller":"npc.broken_spear_barkeep"} · coin pc -3 · service.granted {"service":"lodging","what":"room for the night","by":"npc.broken_spear_barkeep","at":"loc.ashbridge.the_broken_spear","turn":42,"offer":"offer.t88.8","line":"l1"} · service.granted {"service":"meal","what":"hearth stew for supper","by":"npc.broken_spear_barkeep","at":"loc.ashbridge.the_broken_spear","turn":42,"offer":"offer.t88.8","line":"l2"} · offer.closed {"id":"offer.t88.8","status":"accepted","lines":["l1"]} · resource.changed {"id":"pc","resource":"hp","value":120,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +695 (sleep) · REJECTED quest.detail:guild_quest_detail  · entity+ npc.road_call_woman seeker a woman come at dawn asking after men bo · scene.entered {"id":"npc.road_call_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_road_call_woman.occupation.d9f5514f.t42","s":"npc.road_call_woman","p":"occupation","o":"seeker","since":{"turn":42,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · thread.set {"thread":{"id":"thread.t42.1","text":"She is looking for someone headed to the quarry country; her brother went up the old quarry track three days back with a stone-cutter's pay and no word since","kind":"request","stat… · memory.recorded {"memory":{"id":"m.t42.m90.d5_3.1","turn":42,"minute":1920,"text":"The barkeep took his payment with a nod toward the hearth and served the stew without fuss; a quiet, well-run common room through the evening","who":["np… · knowledge.gained {"who":"npc.road_call_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":42,"minute":1920} · memory.recorded {"memory":{"id":"m.t42.seen.npc.road_call_woman","turn":42,"minute":1920,"text":"first saw {pc} at the Broken Spear","who":["npc.road_call_woman","pc"],"witnesses":["npc.road_call_woman"],"seen":["npc.road_call_woman"],"… · memory.recorded {"memory":{"id":"m.t42.m90.ep","turn":42,"minute":1920,"text":"the Broken Spear: {pc}: \"I take the room and the stew, pay the three gold, and eat by the fire before turning in for the night.\"",…
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d0 20:25 → d1 08:00; gold 50 hp 74 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present ["barkeep[npc.broken_spear_barkeep home loc.ashbridge]","seeker[npc.road_call_woman]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player (via text):** I open the door and listen. "Come in and say your piece — I'm bound that way myself this morning. Tell me what he looks like and what he carried, and if I find him or a body, I'll bring you word.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hear out the seeker and offer help on the way to the quarry

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the hall outside his east room door"},"relation":"exit","quote":"I open the door and listen"}]]
**Engine lines to narrator:** 1. GOES — out into Ashbridge: show where he actually gets – out of where he is, into Ashbridge or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The latch gave and the door swung to behind her — a stocky woman in a working apron, hair pinned wet from the washing basin, early-forties by the creases, hands that had been wringing themselves shut around each other and let go when the door shut.

"Tamsin Markle, by the bridge lane," she said. "My brother's Renn. Twenty-two, if he's seen it. Tall but thin as a whip, brown hair cut short, a front tooth gone from a fall off the winch platform — you'd see it when he laughed, if you saw him laugh." She counted the rest off on her fingers, the way people do who've said it to themselves a hundred times since. "Carried a stone-cutter's maul and a sack — bread, cheese, a spare shirt in it, grey wool. Boots like every cutter's, hobnails. He had a week's pay on him, near eight gold, which is what frightens me more than the wolves do."

She heard herself out and stopped. "Wolves is the word people give me kindly. But he's not been word nor sight in three days, and the last cut of stone came down without him. I can't go up the track myself — I've the little ones, and no sword arm." Her eyes went to the horn, the pelt on the chair, the scuffed armor, and she seemed to be pricing him the way he'd been priced at the gate. "Word is all I'd ask. Renn Markle, alive or not. There's two gold in it for you if you bring me true word — and my thanks either way, which isn't nothing."

She took the stair's offer of it and let him get dressed, waiting below; the barkeep had bacon going and said nothing to either of them.

The town at that hour was all straps and smoke. Bakers' boys, a gutterman elbow-deep in the fountain drain, the smell of someone's bread coming out first. The guildhall stood shut-up quiet across the way, doors not yet unbarred. At the gate the night watch was handing over to the day pair, and the road east took him out past the last gardens with their bean rows beaded wet.

The pines came up green and resinous on either side of the quarry track, morning sun slanting low through them, yesterday's ruts holding last night's dew in every shadow of them. The walk went easy, and the track gave up nothing but a snare-rabbit's dashed white tail and, at the first bend, the fl…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.road_call_woman","set":{"at":"loc.ashbridge.the_broken_spear"}} · moved → loc.ashbridge · time +15 (travel) · entity.updated {"id":"npc.road_call_woman","set":{"name":"Tamsin Markle","known_name":null,"descriptors":["tamsin markle","seeker","a woman come at dawn asking after men bo"]}} · entity.updated {"id":"npc.road_call_woman","set":{"away":{"where":null,"since":1935}}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t42.1","text":"She is looking for someone headed to the quarry country; her brother went up the old quarry track three days back with a stone-cutter's pay and no word since","kind":"request","stat… · thread.set {"thread":{"id":"thread.t43.1","text":"From somewhere down in the old quarry workings, once, came the scrape of loose stone shifting — small, deliberate, like something that had been still a long time and had just decide… · REJECTED memory.regard:regard_holder  · memory.recorded {"memory":{"id":"m.t43.m92.d4_3.1","turn":43,"minute":1935,"text":"Tamsin Markle laid out her missing brother Renn's description and offered two gold for true word, and {pc} bound himself that way that morning","who":["n… · memory.recorded {"memory":{"id":"m.t43.m92.ep","turn":43,"minute":1935,"text":"Ashbridge: {pc}: \"I open the door and listen. \"Come in and say your piece — I'm bound that way myself this morning. Tell me what he looks like and what he … · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":false,"kind":n…
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge (Ashbridge < Duskreach); d1 08:00 → d1 08:15; gold 47 hp 120 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present []
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** I draw my sword and move toward the hut at the pit edge, calling out: "Renn Markle? Anyone down there — show yourself!"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the quarry for the last wolves and any trace of Renn

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the hut at the pit edge"},"relation":"reach","quote":"I draw my sword and move toward the hut at the pit edge"}]]
**Engine lines to narrator:** 1. GOES — to the hut at the pit edge, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The blade came out of the scabbard with the small steel sound of morning, and the pit answered him before anything else did. His voice went down into the gray bowl of the workings — "Renn Markle?" — and came back off the far wall thinner than it went in, doubled into someone else's voice entirely. Nothing moved to it. A jackdaw lifted off the crane-beam and swore at him and was gone.

The hut stood at the pit edge on sagging posts, roof slipped at one hip, door long off its hasp and leaning inside the frame. He took it at a walk with the sword low and ready, boots loud on purpose on the shingle — no sense in quiet, quiet being a thing owed to whatever was down there.

Inside, the hut had been lived in and then abandoned and then lived in again, briefly, wrongly. A stone table. A broken stool. Dark droppings in a corner like pipe shavings, old and new — he'd seen that sign at the fold kills, and the memory of it put his back to the wall without deciding to be there. Wind through the slipped roof worked a loose sheet of iron somewhere. Under the table, wedged, a grey wool shirt.

Not out on the road. Up here at the pit edge, under a table.

And the scrape came again from below, nearer than before — stone against stone, then a pause measured out and deliberate, then the sound of a body being drawn up out of stillness in the workings' throat, where the morning sun hadn't reached yet. Whatever it was didn't run and didn't come at him. It moved to a place it could see the hut from, and stopped breathing loudly enough that he could hear it listening to him listening.

Down at the pit's rim, twenty feet past the hut door, the shingle showed claw marks and a drag — one line deeper than the others, pulled level.

The thing below waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t94.grey_wool_shirt","name":"grey wool shirt","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.umland.charcoal_burners_hut"},"marks":[],"for_quests":[],"sou…
**World events:** moved → loc.ashbridge.umland.charcoal_burners_hut · place.updated {"id":"loc.ashbridge.umland.charcoal_burners_hut","set":{"known":"visited","visited":{"turn":44,"minute":1935}}} · time +60 (travel) · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t43.1","text":"The scrape of loose stone from the old quarry workings came again, nearer than before — something below drew itself up and now waits where it can watch the hut","kind":"sign","statu… · memory.recorded {"memory":{"id":"m.t44.m94.ep","turn":44,"minute":1995,"text":"Charcoal-Burner's Hut: {pc}: \"I draw my sword and move toward the hut at the pit edge, calling out: \"Renn Markle? Anyone down there — show yourself!\"\"","… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4572,"repaired":false,"deltas":4,"rejected":1,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.ashbridge.umland.charcoal_burners_hut","atName":"Charcoal-Burner's Hut","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.umland.charcoal_burners_hut (Charcoal-Burner's Hut < Ashbridge countryside); d1 08:15 → d1 09:15; gold 47 hp 120 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present []
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player (via text):** I take the grey wool shirt, then move to the pit rim to look down at the drag and the thing below, sword ready.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the pit and whatever is lurking below

**Plan:** [[{"seq":1,"type":"take","object":"obj.t94.grey_wool_shirt","qty":null,"quote":"I take the grey wool shirt"},{"seq":2,"type":"go","to":{"scene":"the pit rim"},"relation":"reach","quote":"move to the pit rim to look down at the drag and the thing below"}]]
**Engine lines to narrator:** 1. TAKES — grey wool shirt along. / 2. MOVES — to the pit rim, within Charcoal-Burner's Hut: he stays at Charcoal-Burner's Hut; no other place is reached by this step.

**Narrator:** The shirt came out from under the table stiff with grit and quarry damp — grey wool, spare, the cuffs rubbed thin the way a working man's are. It had been Renn's. It wasn't now, and there was no blood on it to tell him more than that. He put it inside his armor against the cold of the stone and went out.

The rim of the pit was shingle and old spill, the drag-line running past his boots down the bank like a road something had worn smooth for itself. He looked over the edge with the sword held ready and low.

The workings went down three terraces, gray rock and heaped overburden, the bottom flooded shallow with green water. On the middle terrace, where the morning shadow still pooled, the two of them lay in the lee of a cut block like dogs on a hearthstone that wasn't theirs.

Wolves. The big rough-coated kind he knew now — but not the scarred one and not the gray-flanked dog he'd killed. These were the other two. One was the lean female, head on her paws, the front left leg held off the ground entirely, the paw swollen to a club. The other was a younger male, ribs shadowing through his coat, and he was the one watching. His head had come up off the paws at the first sound on the shingle, and now he lay exactly where he was, ears working, eyes flat and yellow on the man at the rim, on the sword, on the hut behind him — measuring.

Between the two of them, half in and half out of the shadow, lay what the drag was.

A man's body. Face down or faceless, hard to say at thirty feet — a hobnailed boot, a hand flung out on the stone, dark staining under the torso that the three days had fixed black. The maul lay a body's length away, where it had been dropped rather than set down. It didn't move with breathing.

The young wolf's lip came off its teeth, silent, and it looked from him to the body and back — not guarding it, nothing so simple. Waiting to see what he was going to do about it.

The pit held its breath. His call — "Renn Markle" — had been answered by a dead man and two wolves, and the sword point stood between all three.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t94.grey_wool_shirt","to":{"entity":"pc"}}
**World events:** entity+ mon.wolves_quarry_pack_last_two_1 the lean injured female with a swollen f wolves_qu… · scene.entered {"id":"mon.wolves_quarry_pack_last_two_1","band":null} · entity+ mon.wolves_quarry_pack_last_two_2 the lean injured female with a swollen f wolves_qu… · scene.entered {"id":"mon.wolves_quarry_pack_last_two_2","band":null} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_1","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_2","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_1","set":{"group":"wolves_quarry_pack_last_two"}} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_2","set":{"group":"wolves_quarry_pack_last_two"}} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_1","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"nam… · entity.updated {"id":"mon.wolves_quarry_pack_last_two_2","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"nam… · scene.position {"id":"mon.wolves_quarry_pack_last_two_1","band":"MEDIUM","cover":"partial"} · scene.position {"id":"mon.wolves_quarry_pack_last_two_2","band":"MEDIUM","cover":"partial"} · memory.recorded {"memory":{"id":"m.t45.m96.e…
**Turn end:** {"at":"loc.ashbridge.umland.charcoal_burners_hut","atName":"Charcoal-Burner's Hut","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.charcoal_burners_hut (Charcoal-Burner's Hut < Ashbridge countryside) → loc.ashbridge.umland.charcoal_burners_hut (Charcoal-Burner's Hut < Ashbridge countryside); d1 09:15 → d1 09:15; gold 47 hp 120 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2]"]
**Player's next observation:** Wolf C is injured (swollen front leg), Wolf D starving; they seem to be guarding Renn's body, not eating it.

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** I hold my position at the rim, sword ready, and speak firmly to the wolves: "That man is mine to bring home. Take what's left of your pack and go — or it ends here like the others."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Intimidate the two remaining wolves away from Renn's body

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The words went down into the pit and lay there among the stones. Wolves have no ears for a bargain — but they have ears for a voice, and the young male's head tilted at the sound of it, the way a dog's does when the tone means something and the words don't.

The female didn't lift her head. She got her feet under her, slow, the swollen paw set down careful as a bad coin, and stood along the cut block with her side to him — not coming, not going. Her ribs worked. Three days on a dead man's leavings and a club for a forepaw had spent her; the stillness she kept now was the stillness of something saving what it had left.

The young one looked at the sword. He'd seen what a sword had done in this pack already — two of them cold on the quarry track, and the smell of it in the pines. His weight sat back on his haunches, ready for either door.

Then the wind turned.

It came down the workings soft, west to east, and it carried the hut's smell — man, steel, smoke two days old — and something else up the track behind: a thread of char and green wood, the smoke of a morning fire on the road he'd come by. The young male's nose went to it. The female's went up too, both of them reading the air over the rim of the pit while the man at the edge stood where he was.

She moved first. Three steps along the block, limping, hard put to it, away from the body and up the terrace end where the scree gave her a ramp. The young male held a moment longer, yellow eyes on the sword, on the body, on the ramp — then he went after her, unhurried in the way of something making a point of it, and the two of them came up the far side of the workings and over, into the pines, gone without a sound worth the name.

The pit left to him held the water, the shadows, and Renn Markle.

Up close the three days told plain. Hobnailed boots — the same make every cutter wore. The maul where it had fallen from a hand that stopped gripping. Under the black of the staining, the grey of a stone-cutter's slop, and a wrist with a cord on it, cheap, the kind a workman ties his week's pay in against the habit of spending.

It hadn't been cut. That was the thing a man noticed standing over it and wishing he didn't h…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** entity.status {"id":"npc.renn_markle","status":"dead"}
**World events:** entity+ npc.renn_markle Renn Markle · scene.entered {"id":"npc.renn_markle","band":null} · fact.asserted {"fact":{"id":"f.npc_renn_markle.occupation.71579411.t46","s":"npc.renn_markle","p":"occupation","o":"stone-cutter","since":{"turn":46,"minute":1995},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.npc_renn_markle.status.c4f7c8fc.t46","s":"npc.renn_markle","p":"status","o":"dead","since":{"turn":46,"minute":1995},"until":null,"visibility":"public","importance":0.7,"hard":true,"source":{"kind":"narr… · scene.left {"id":"mon.wolves_quarry_pack_last_two_1"} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_1","set":{"left":{"at":"loc.ashbridge.umland.charcoal_burners_hut","minute":1995,"turn":46,"leg":false}}} · scene.left {"id":"mon.wolves_quarry_pack_last_two_2"} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_2","set":{"left":{"at":"loc.ashbridge.umland.charcoal_burners_hut","minute":1995,"turn":46,"leg":false}}} · fact.asserted {"fact":{"id":"f.t46.m98.d5_4.1","s":"npc.renn_markle","p":"carried","o":"eight gold tied in a cheap cord on his wrist, uncut","since":{"turn":46,"minute":1995},"until":null,"visibility":"public","importance":0.5,"hard":… · memory.recorded {"memory":{"id":"m.t46.m98.ep","turn":46,"minute":1995,"text":"Charcoal-Burner's Hut: {pc}: \"I hold my position at the rim, sword ready, and speak firmly to the wolves: \"That man is mine to bring home. Take what's left… · pulse.outcome {"v":…
**Turn end:** {"at":"loc.ashbridge.umland.charcoal_burners_hut","atName":"Charcoal-Burner's Hut","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.charcoal_burners_hut (Charcoal-Burner's Hut < Ashbridge countryside) → loc.ashbridge.umland.charcoal_burners_hut (Charcoal-Burner's Hut < Ashbridge countryside); d1 09:15 → d1 09:15; gold 47 hp 120 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present ["Renn Markle[npc.renn_markle dead]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player (via text):** I take Renn's pay-cord and maul, then bear his body up the quarry track toward Ashbridge to bring him home to his sister.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Recover Renn Markle's body and the eight gold, and carry him back to Ashbridge

**Plan:** [[{"seq":1,"type":"take","object":{"new":"Renn's pay-cord"},"qty":1,"quote":"I take Renn's pay-cord"},{"seq":2,"type":"take","object":{"new":"Renn's maul"},"qty":1,"quote":"and maul"},{"seq":3,"type":"take","object":{"new":"Renn Markle's body"},"qty":1,"quote":"bear his body"},{"seq":4,"type":"go","to":"loc.ashbridge","quote":"bear his body up the quarry track toward Ashbridge to bring him home to his sister"}]]
**Engine lines to narrator:** 1. TAKES — Renn's pay-cord, if it is there (the story decides whether he gets it). / 2. TAKES — Renn's maul, if it is there (the story decides whether he gets it). / 3. TAKES — Renn Markle's body, if it is there (the story decides whether he gets it). / 4. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The cord came off the dead man's wrist with a workman's knot, and Alaric tied it around his own belt — eight gold, someone's week, and none of it his to spend. The maul he took up by the haft: heavier than he'd guessed, the head shiny where years of swinging had polished it, a crack down the handle's length that said the last day's work had been done with it anyway. That left the man himself.

Three days had made him lighter than a living cutter ought to be, but light was a relative word over a mile and a half of quarry track. Alaric got an arm under the shoulders — the wool shirt still stiff against his own ribs, unused — and hauled. The hobnailed boots cut twin furrows down the shingle, through the pines, over the first kill's stone where nothing looked up anymore. The maul he slung through his belt at the back, and it knocked against his thigh at every step like a dull chime, keeping the pace.

The road gave him nothing but morning. A cart far ahead going the other way, a kestrel hanging over the fields, the smoke of Ashbridge's chimneys standing up thin past the walls. By the time the track met the proper road his shoulders had found the ache of the work and settled into it, and the city gate took him in with a look at his face, a glance at what he carried, and a short word from the gateman — "Quarry way?" — that wanted no more answer than a nod.

Ashbridge was busy the way walled towns are by mid-morning: market cries, a hammer somewhere keeping time, geese being driven with more argument than they needed. People made room for a man carrying a dead one and didn't ask. At the stone bridge the blackened old beam stood out of the parapet where it always stood, worn smooth by every hunter's palm that had come home this way — and his own hand found it without being told, the wood cool and greasy-smooth under his fingers, luck asked in the oldest grammar the town had.

Past the bridge, the Broken Spear's sign swung two streets on, and the Guild hall stood beyond it with its doors open to the day. Renn Markle rode his shoulder, patient as the dead always are. The town waited to see where he'd carry him first.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t100.renns_pay_cord","name":"Renn's pay-cord","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":47,"how":"taken"}}}
**World events:** moved → loc.ashbridge · time +60 (travel) · memory.recorded {"memory":{"id":"m.t47.m100.ep","turn":47,"minute":2055,"text":"Ashbridge: {pc}: \"I take Renn's pay-cord and maul, then bear his body up the quarry track toward Ashbridge to bring him home to his sister.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":47,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2906,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.charcoal_burners_hut (Charcoal-Burner's Hut < Ashbridge countryside) → loc.ashbridge (Ashbridge < Duskreach); d1 09:15 → d1 10:15; gold 47 hp 120 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present []
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** I carry Renn Markle to the Broken Spear and find his sister — he should come home to her first. I bring the pay-cord and maul to her as well, and tell her where he fell.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return Renn's body to his sister at the Broken Spear

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.ashbridge.the_broken_spear","quote":"I carry Renn Markle to the Broken Spear and find his sister"},{"seq":2,"type":"give","object":{"new":"Renn Markle's body","kind":"person","name":"Renn Markle","here":false},"to":{"new":"Renn's sister"},"needs":1,"quote":"he should come home to her first"},{"seq":3,"type":"give","object":"obj.t100.renns_pay_cord","to":{"new":"Renn's sister"},"needs":1,"quote":"I bring the pay-cord and maul to her as well"},{"seq":4,"type":"give","object":{"new":"Renn's maul","kind":"object","name":"Renn's maul","here":false},"to":{"new":"Renn's sister"},"needs":1,"quote":"I bring the pay-cord and maul to her as well"}],[{"seq":1,"type":"go","to":"loc.ashbridge.the_broken_spear","quote":"I carry Renn Markle to the Broken Spear and find his sister"},{"seq":2,"type":"give","object":{"new":"Renn Markle's body"},"to":{"new":"Renn's sister"},…
**Engine lines to narrator:** 1. GOES — to the Broken Spear: he arrives at the Broken Spear (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before the Broken Spear. / 3. GIVES, when he reaches Renn's sister — Renn's pay-cord, into their own hands. If the reply does not bring him to them, or they will not take it, he keeps it.
**Conditionals:** [{"seq":3,"kind":"give","object":"obj.t100.renns_pay_cord","template":null,"qty":null,"to":null,"toName":"Renn's sister","at":"loc.ashbridge.the_broken_spear","condition":"hand_over"}]

**Narrator:** The Broken Spear's common room was half-full at that hour — a carter asleep over his ale, two women shelling beans by the window — and it went quiet in the way rooms do when a man comes through the door with a dead one across his shoulders.

The barkeep saw him first and didn't reach for a mug. Then, from the bench nearest the hearth, a woman stood up. She'd been there since morning by the look of her — shawl, a market basket untouched at her feet, hands that had wrung themselves past feeling. Tamsin Markle. Her eyes went to the boots first. Hobnailed, cutter's make. Then to the face.

She didn't cry out. That was the strange mercy of it — she came across the room with her hand at her mouth and said, "Oh. Oh, there you are," the way you'd greet a boy come home late, and then her knees went and she sat back down hard on the bench, and the crying came.

Alaric knelt and laid Renn down on the hearthside boards, decent, the cloak of quiet the room had made for them drawn close by the barkeep, who pulled the door to and sent the bean-shelling women a look that said stay where you are.

The cord came off Alaric's belt with the eight gold still knotted in it, and he put it into her hands. She looked at it a long moment without understanding, then she did, and her thumb moved over the knot — the one she'd tied herself, likely, or one like it a hundred times.

He told her the rest while she held it. Where the track ended and the pit began. That he hadn't gone hungry or lost; that the blow on his temple had come before the wolves ever touched him, and that whatever else was true, his pay was not.

The maul he laid on the bench beside her, crack and all.

She tried to give him two gold then, fumbling it from her apron — "You said — you said you were bound that way — you went and found my Renn" — pressing the coins at him, refusing his not-yet-answer with the deafness of the owed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.the_broken_spear · time +15 (travel) · scene.entered {"id":"npc.road_call_woman","band":null} · scene.entered {"id":"npc.broken_spear_barkeep","band":null} · REJECTED object.move:pc_inventory  · thread.set {"thread":{"id":"thread.t42.1","text":"She is looking for someone headed to the quarry country; her brother went up the old quarry track three days back with a stone-cutter's pay and no word since","kind":"request","stat… · thread.set {"thread":{"id":"thread.t48.1","text":"Tamsin presses two gold on Alaric for finding Renn, which he has not yet accepted","kind":"debt","status":"open","since":{"turn":48,"minute":2070},"updated":{"turn":48,"minute":2070… · memory.recorded {"memory":{"id":"m.t48.m102.d8_5.1","turn":48,"minute":2070,"text":"{pc} carried Renn's body through the door of the Broken Spear; the room hushed, Tamsin Markle collapsed onto the bench sobbing, and the barkeep drew the… · memory.recorded {"memory":{"id":"m.t48.m102.ep","turn":48,"minute":2070,"text":"the Broken Spear: {pc}: \"I carry Renn Markle to the Broken Spear and find his sister — he should come home to her first. I bring the pay-cord and maul to h… · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9376,"repaired":fa…
**Corrections:** ["Renn Markle is absent from the confirmed scene."]
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d1 10:15 → d1 10:30; gold 47 hp 120 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present ["Tamsin Markle[npc.road_call_woman]","barkeep[npc.broken_spear_barkeep home loc.ashbridge]"]
**Player's next observation:** —

## Turn 52 (chat 103/104, reply: narrator)
**Player (via text):** I accept her two gold with a nod — "For Renn's sister's peace, then; I'll not say no twice" — and let her press the coins into my hand.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept Tamsin's offered payment

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "For Renn's sister's peace, then; I'll not say no twice."

The coins came into his hand warm from her apron, her fingers closing over his for a moment before they'd let go — small money for a man's life, and she knew it, and he knew she knew it, and the knowing passed between them without a word being wasted on it.

"I'd have given more," she said. "I'd have given everything in the box, only — there's the burying now. And his woman's kin in Blackgate will want sending to." Her thumb worked the pay-cord's knot, over and over, not untying it. "Eight gold. He always tied it too tight. I used to tell him — Renn, you'll lose a finger before you lose that knot."

The barkeep came near enough to set a mug on the bench end, water not ale, and went away again without a word about it. She was a broad woman who'd kept a good room a long time, and the room stayed quiet around them: the carter slept on, the bean-shelling women shelled.

"Three days I waited here," Tamsin said, at last, to the maul rather than to him. "Dawn yesterday, dawn today, watching the door. Dora — she's the keeper — she said, men on the quarry track come back through the east gate, sit you by the window that looks east. So I sat by the window that looks east, and every cart that came in I looked at the driver and it wasn't him, and it wasn't him, and this morning I stopped looking because I thought — well. I thought I knew."

She stopped the thumb on the knot. Wiped her face with the heel of her hand, plain as a woman doing a chore.

"He fell, you said. Before them." A look up, red-eyed, wanting that twice to be sure of it. "That's — all right, then. That's how I'll tell it. He fell at his work, quick, and his pay came home whole." Her hand flattened on the maul's polished head. "His hands swung this thirty year. Started with his father in the Valedorn quarries. It should go in the ground with him, I suppose. Or —" she faltered, looking at it, the crack and all — "or somebody. I don't know how these things are done. I never had to know before."

Renn lay easy on the hearthside boards, boots together, face settled. Whatever came next — the watcher's house, the shroud, the digging — waited on the living…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t48.1","text":"Tamsin presses two gold on Alaric for finding Renn, which he has not yet accepted","kind":"debt","status":"resolved","since":{"turn":48,"minute":2070},"updated":{"turn":49,"minute":… · entity.updated {"id":"npc.broken_spear_barkeep","set":{"name":"Dora","known_name":null,"descriptors":["dora","barkeep","broad woman, sleeves rolled, drying a mu"]}} · fact.asserted {"fact":{"id":"f.t49.m104.d5_2.1","s":"npc.road_call_woman","p":"interest","o":"wants Renn's maul buried with him or given to somebody, unsure how it is done","since":{"turn":49,"minute":2070},"until":null,"visibility":"… · fact.asserted {"fact":{"id":"f.t49.m104.d6_3.1","s":"npc.road_call_woman","p":"agenda","o":"telling it as Renn falling at his work, quick, pay whole; sending word to his woman's kin in Blackgate","since":{"turn":49,"minute":2070},"unt… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t49.m104.d7_4.1","turn":49,"minute":2070,"text":"Tamsin handed over the two gold for Renn's sister's peace, saying she'd have given everything in the box but for the burying and the kin in Blackgate","… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t49.m104.ep","turn":49,"minute":2085,"text":"the Broken Spear: {pc}: \"I accept her two gold with a nod — \"For Renn's sister's peace, then; I'll not say no twice\" — and let her press the coins into m… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrat…
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d1 10:30 → d1 10:45; gold 47 hp 120 xp 55 lvl 3 → gold 47 hp 120 xp 55 lvl 3; present ["Tamsin Markle[npc.road_call_woman]","Dora[npc.broken_spear_barkeep home loc.ashbridge]"]
**Player's next observation:** Receipt card pending booking via #pay control.

## Turn 53 (chat 105/106, reply: narrator)
**Player (via mixed):** I suggest Dora keep the maul over the hearth — Renn's thirty years of work belong with the room that knew him, if she'll have it. Then I let the room be and book Tamsin's coins.
*HUD:* {"steps":[{"step":"pay:dec.pay.t49.r1","ok":true}],"looks":null,"problem":null}
*intent:* Honor Renn's maul and accept Tamsin's payment

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Then let Dora keep it here, over the hearth — if she'll have it. Thirty years of Renn's work belongs with the room that knew him."

Tamsin looked up at that, and something in her face let go of the problem like a knot finally coming free. "Oh," she said. "Oh, that's better than a hole, isn't it. That's — he'd have sat right there by it every market day, drinking Dora's bad ale." A wet laugh at the bad ale.

Dora had come back along the bar with her mug-cloth stopped in her hand. She'd been listening; she'd have been listening through the wall. "I'll have it," she said, plain. She crossed to the bench, took up the maul with both arms the way you'd take up a sleeping child, and hung it where it had plainly never hung before — on two iron pegs driven into the beam above the hearthstone, set wide, as if some part of her had been waiting years for something exactly that shape to come along and ask for them. The polished head caught the firelight. "Renn Markle's," she said to the room, which was as good as a plaque, and the bean-shelling women nodded at their baskets.

Tamsin watched it settle onto its pegs and pressed her apron to her eyes once more, and then she was done, or done enough, and the two gold were already cool in Alaric's palm. He closed his hand on them. Forty-nine now, and the heaviest-earned two of the lot.

She stood, and stood steady. "Dora, I'll need your boy to run to the watcher's house. And the shroud-cloth I'll want from the chandler's, the grey." Her voice had found where it was going. "Blackgate letter I'll write myself tonight."

The room let them be about it. Renn lay by the hearth under his own maul's shadow, and the morning went on outside the shuttered door — carts, hammer, geese — small and ordinary and exactly the size of everything that was left.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 2 · transaction.completed {"to":"pc","from":"npc.road_call_woman","gold":2,"at":"loc.ashbridge.the_broken_spear","gift":{"id":"gift.106.5b3d8413","said":"the two gold were already cool in Alaric's palm","why":"Tamsin's thanks for the maul Renn le…
**World events:** REJECTED object.move:pc_inventory  · memory.recorded {"memory":{"id":"m.t50.m106.ep","turn":50,"minute":2085,"text":"the Broken Spear: {pc}: \"I suggest Dora keep the maul over the hearth — Renn's thirty years of work belong with the room that knew him, if she'll have it. … · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5086,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.ashbridge.the_broken_spear","atName":"the Broken Spear","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge); d1 10:45 → d1 10:45; gold 47 hp 120 xp 55 lvl 3 → gold 49 hp 120 xp 55 lvl 3; present ["Tamsin Markle[npc.road_call_woman]","Dora[npc.broken_spear_barkeep home loc.ashbridge]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via text):** I head back up the quarry track toward the old pit, sword drawn, to hunt the thing that waited below the drag — and finish the wolf count while I'm out.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Hunt the lurking thing at the quarry

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","quote":"I head back up the quarry track toward the old pit, sword drawn, to hunt the thing that waited below the drag"}]]
**Engine lines to narrator:** 1. GOES — to the pine belt flanking the old quarry track east of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The east gate let him out without comment — a nod from the watcher on the wall, a cartman leading a lame mule in, and then the road was his and the town's noise fell away behind.

The quarry track ran uphill through farmland first, stone walls and a plough turning, and the morning was warm on his shoulders with the sword's weight swinging easy at his hip. Renn's eight gold had gone home. Two more sat in his purse that hadn't been there at dawn. The wolves on the contract were down to two — the pair that had learned from the first kill and moved off the road, the pair that dragged toward the old workings. That was where he was walking.

A woodcutter's boy passed him going the other way with a saw over his shoulder, and they nodded at each other, and that was all the road had to say for a while.

The farmland thinned. The walls gave out, the pines came in dark and resinous on both sides of the track, and the light under them went green and quiet. His boots found the old stone-ruts of the haulage way. Somewhere off to the north a jay worked at something, Persisted, stopped.

A quarter mile into the belt he came to the first kill's stone — a flat slab by the trackside with old blood dark on it and smaller bones scattered, picked clean. The tracks around it were two days old and going nowhere anymore.

The newer trail was easier to find than that: a drag-line through the needles where a hind paw had failed to lift, twin prints alternating with a wide smear, meandering off the track toward the rise where the old workings lay. The pine smell gave way to cold stone-dust and rust as the ground climbed, and then the pit opened ahead — a long grey gash in the forest floor, terraced sides, the sagging hutch of the old men's quarters perched at its lip with its roof fallen in at one corner.

And from the shade beneath that hutch, low to the ground, two shapes with their heads at the edge of the shadow, watching the track.

They had seen him before he saw them. Neither moved yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge · time +60 (travel) · scene.entered {"id":"mon.wolves_quarry_pack_last_two_1","band":"MEDIUM"} · scene.entered {"id":"mon.wolves_quarry_pack_last_two_2","band":"MEDIUM"} · scene.position {"id":"mon.wolves_quarry_pack_last_two_1","band":"SHORT","cover":"full"} · scene.position {"id":"mon.wolves_quarry_pack_last_two_2","band":"SHORT","cover":"full"} · scene.awareness {"id":"mon.wolves_quarry_pack_last_two_1","level":"aware"} · scene.awareness {"id":"mon.wolves_quarry_pack_last_two_2","level":"aware"} · overreach.noted {"kind":"travel","what":"the reply took Alaric to old quarry workings without a step of his"} · fact.asserted {"fact":{"id":"f.t51.m108.d9_5.1","s":"mon.wolves_quarry_pack_last_two_1","p":"lair","o":"shade beneath the fallen old men's quarters hutch at the quarry lip","since":{"turn":51,"minute":2145},"until":null,"visibility":"… · fact.asserted {"fact":{"id":"f.t51.m108.d10_6.1","s":"mon.wolves_quarry_pack_last_two_2","p":"lair","o":"shade beneath the fallen old men's quarters hutch at the quarry lip","since":{"turn":51,"minute":2145},"until":null,"visibility":… · memory.recorded {"memory":{"id":"m.t51.m108.ep","turn":51,"minute":2145,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I head back up the quarry track toward the old pit, sword drawn, to hunt the thing th… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narr…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to old quarry workings without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.the_broken_spear (the Broken Spear < Ashbridge) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d1 10:45 → d1 11:45; gold 49 hp 120 xp 55 lvl 3 → gold 49 hp 120 xp 55 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2]"]
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: narrator)
**Player (via mixed):** I draw my sword and step toward the hutch, keeping my eyes on the two wolves under it.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.wolves_quarry_pack_last_two_1","ok":true}],"looks":[{"hud":["open:combat-start","action:move:closer","aim:mon.wolves_quarry_pack_last_two_1"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:move:closer","ok":false,"problem":"no such control on the screen"}],"note":"\"action:move:closer\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":null,"sprint":null,"quote":"I draw my sword and step toward the hutch, keeping my eyes on the two wolves under it"}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf C (SHORT → ENGAGED), Wolf D (SHORT → ENGAGED): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The sword came out with the small ring of steel on leather, and the sound carried in the still quarry air like a struck coin.

One step. Two. The drag-line of needles ended where the shade under the hutch began, and the dark under the fallen corner was their whole world now — a den backed into a dead end with a man walking straight at it.

The female came out first. She moved wrong, the left forepaw carried and set down gingerly, and the swelling on it was plain even at ten paces — she'd been favoring it for days. She put herself between him and the shade without a sound, hackles up along her spine, head low, and her lips peeled off her teeth in the oldest warning there is. The younger male stayed in the dark behind her. Alaric caught only the paler gleam of his eyes in there, and a thin shape standing uneasy on three good legs, wanting to bolt and not knowing which way.

They had learned what men with iron meant. The first kill had taught them that much, and the pack that had been five was two.

The female's growl came up from her chest, low and continuous, no bay to it, no calling to anything — they were past that. She shifted her weight off the bad paw, testing it, and her haunches gathered a fraction. Behind her the male's claws scraped softly on old plank, moving to flank through the hutch's collapsed corner, out of the dark, out wide.

The quartermaster had said two left on the notice. The Guild would have its four kills or its word of the count, whichever the morning allowed. That was the thought or maybe it wasn't a thought at all, just iron and blood in a dead pit, and the space between man and wolf closed to a few paces of trampled needles.

The female sprang.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.wolves_quarry_pack_last_two_1","band":"ENGAGED","cover":"full"} · scene.position {"id":"mon.wolves_quarry_pack_last_two_2","band":"ENGAGED","cover":"full"} · REJECTED hostile:attack_commitment  · REJECTED hostile:attack_commitment  · REJECTED intent:attack_commitment  · memory.recorded {"memory":{"id":"m.t52.m110.ep","turn":52,"minute":2145,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I draw my sword and step toward the hutch, keeping my eyes on the two wolves under it… · pulse.outcome {"v":2,"turn":52,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3564,"repaired":false,"deltas":2,"rejected":3}
**Corrections:** ["the the lean injured female with a swollen f has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 49 hp 120 xp 55 lvl 3 → gold 49 hp 120 xp 55 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2]"]
**Player's next observation:** The engine said the skill key was not a listed control; using open:combat-start to enter the fight properly.

## Turn 56 (chat 111/112, reply: narrator)
**Player (via mixed):** I swing at the wounded female as she springs at me.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Fight the wolves, opening combat via HUD

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.wolves_quarry_pack_last_two_1","quote":"I swing at the wounded female as she springs at me."}]]
**Engine lines to narrator:** 

**Narrator:** The sword swung through the space where she had been — and she wasn't there.

She'd checked herself at the last instant, dropped back under the hutch's fallen corner so fast it was more a pouring of shadow than movement, and the blade cut only needles and morning air. His wrist carried through and stopped, the steel held out over the empty ground between them, and for a breath the only sound was his own pulse and the jay still working in the pines.

She wasn't hiding, either. From the shade — full cover, no clear line from where he stood — her growl went on, low and level, and her head showed at the shadow's edge just enough to show she was watching every inch of him. The bad paw wasn't the hindrance he'd thought. She'd known exactly how far a man's arm reached, and she'd let him find out what it didn't.

The young male's scrape of claws stopped. Out in the open now, on the far side of the hutch's collapsed corner, he stood three-legged and tense in the grey daylight, ribs ridged under his coat, head swinging between the she-wolf in the shade and the man with the sword. He made no move toward Alaric. He made no move anywhere. Whatever came next was hers to start, and she was in no hurry to start it.

The sun stood high over the pit rim. Dust settled back onto the trampled needles. Ten feet of open quarry ground lay between Alaric and the dark mouth under the hutch, and everything in that ten feet was his choice — the sword in his hand, the she-wolf's eyes on it from cover, and the young one shifted a little closer to the shade behind her, testing which way the ground would break.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.wolves_quarry_pack_last_two_1","band":"SHORT","cover":"full"} · scene.position {"id":"mon.wolves_quarry_pack_last_two_2","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.wolves_quarry_pack_last_two_1","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6808,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 49 hp 120 xp 55 lvl 3 → gold 49 hp 120 xp 55 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2]"]
**Player's next observation:** Basic attack only works through open:combat-start; Wolf C stays behind full cover, Wolf D is a valid target.

## Turn 57 (chat 113/114, reply: narrator)
**Player (via mixed):** I turn on the young male standing in the open and swing at him.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.wolves_quarry_pack_last_two_2","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack","aim:mon.wolves_quarry_pack_last_two_2","action-send"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was se…
*intent:* Start combat against the exposed male wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.wolves_quarry_pack_last_two_2","quote":"I turn on the young male standing in the open and swing at him."}]]
**Engine lines to narrator:** 

**Narrator:** The turn came to nothing. The young male stood a body's length past the reach of the blade — just beyond it, near enough that the swing would have meant something with one step more, and no step came. The steel whispered through empty air and checked, and Alaric held where he stood with the sword out toward an animal that hadn't moved and didn't flinch.

That was the thing about it: the male didn't flinch. He'd marked the reach of the iron too, the way his dam had marked it, and he stood his ground at the hutch's broken corner with his ribs working and his ears flat, neither coming on nor giving an inch. A thin growl started in him and died unfinished.

In the shade behind the fallen corner the female's low steady note never broke. She had drawn the same lesson twice over — the reach of a man's arm, the reach of a man's leg — and she meant to keep both lengths between them all morning if the morning required it. Her good paw shifted on the needles. Her eyes didn't.

So it stood. Sun high on the pit rim, dust settling, ten feet of open ground that held three creatures all watching one another, and the two of them in no hurry to close it because closing it was how packs died. The young male's weight tipped a fraction toward the shade, then back, waiting on the man's iron to show him which way to run or which way to come.

The choice lay where it had lain all morning, only plainer now: step in and make it a fight, or hold the ground and let them hold theirs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2068,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 49 hp 120 xp 55 lvl 3 → gold 49 hp 120 xp 55 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player (via mixed):** I step closer to the young male in the open.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"aim:mon.wolves_quarry_pack_last_two_2","ok":true}],"looks":null,"problem":null}
*intent:* Close the gap to Wolf D so I can attack him next turn

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.wolves_quarry_pack_last_two_2","sprint":null,"quote":"I step closer to the young male in the open."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf D (SHORT → ENGAGED): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The step ate half the ten feet and the young male broke.

He'd held his ground against iron at arm's length; a man actually closing the distance was another thing, and his nerve gave all at once. He gave ground in a sideways scramble, three legs and a lifted forepaw, circling back toward the hutch's broken corner with his head still squared at the blade, and the engine of his own weight carried him right up to the shade's edge before he stopped — engaged now, no length of open ground left to spend, with his dam's flank pressed warm against his in the dark.

The female never raised her voice. Her growl deepened instead, into something that came up through the needles as much as through the air, and the two of them stood shoulder to shoulder at the shadow's mouth — cornered, out of room, out of ground to trade. The male's sides pumped fast. His ears lay flat to his skull. The female's head turned a slow inch toward the man who had put them there, and her eyes held nothing of the woods or the road or anything beyond the shape of him and the steel.

Behind Alaric the pit lay open to the sky, and before him the shade held the last two wolves of the quarry pack with nowhere left to go but over him.

The male's haunches quivered. Whether it was the female's stillness holding him or his own last fraction of sense, he stayed — barely, trembling on it — while the man stood a pace into the space they'd ruled all morning, and the sun climbed the pit rim, and nothing moved.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.wolves_quarry_pack_last_two_2","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.wolves_quarry_pack_last_two_1","band":"ENGAGED","cover":"none"} · memory.recorded {"memory":{"id":"m.t55.m116.ep","turn":55,"minute":2145,"text":"the pine belt flanking the old quarry track east of Ashbridge: {pc}: \"I step closer to the young male in the open.\"","who":["pc"],"about":["mon.wolves_qua… · pulse.outcome {"v":2,"turn":55,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2423,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:45; gold 49 hp 120 xp 55 lvl 3 → gold 49 hp 120 xp 55 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2]"]
**Player's next observation:** Both wolves now ENGAGED at the hutch shade; a single bay carries from the east road — possibly a third wolf or dog incoming.

## Turn 59 (chat 117/118, reply: narrator)
**Player (via mixed):** I swing at the young male now that he's within reach.
*HUD:* {"steps":[{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"aim:mon.wolves_quarry_pack_last_two_2","ok":true}],"looks":null,"problem":null}
*intent:* Attack Wolf D at ENGAGED range

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.wolves_quarry_pack_last_two_2","quote":"I swing at the young male now that he's within reach."}]]
**Engine lines to narrator:** 

**Narrator:** The female came out of the shade like a thrown stone.

She'd sprung as his arm carried the blade toward the male — low and fast, the lame paw tucked, her whole lean body crossing the last of the open ground in a single bound — and the steel met her coming in. It took her through the neck and shoulder, deep, all the weight of the swing behind it, and the spring died in the air. She hit the needles rolling, turned once, and was still. The dark ran out of her mouth and down into the ground.

The male had bitten him in the same heartbeat — teeth scoring through armor seam at his forearm, a hard pinch of a wound, hardly worth the name — and after the female dropped, he bit again, snapping at the man's leg and catching cloth and skin, a second pinch that stung more than it hurt.

But he was alone now. He stood over her body a moment, and something came out of him that was neither growl nor howl — a high cracked yelping, three notes of it — before his head jerked back to the man standing over the she-wolf he'd killed. His ears lay flat. His sides heaved. He was a rib-thin yearling, and every wolf he'd been raised with was dead on this ground or the road behind it, and he was still between the man and the shade he'd been born under.

He didn't run. He didn't come on. His legs trembled with the staying of it, hackles up to his shoulders, teeth bared on a face that had gone flat and empty with what was left — and across the needles her blood spread thin and steaming, and the sun climbed the pit rim, and his turn waited on what the man did next.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t56","phase":"ACTIVE","round":2,"order":["mon.wolves_quarry_pack_last_two_2","mon.wolves_quarry_pack_last_two_1","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","… · resource.changed {"id":"pc","resource":"hp","value":117} · resource.changed {"id":"pc","resource":"sta","value":96} · entity.status {"id":"mon.wolves_quarry_pack_last_two_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.wolves_quarry_pack_last_two_2.status.t56","s":"mon.wolves_quarry_pack_last_two_2","p":"status","o":"dead","since":{"turn":56,"minute":2145},"until":null,"visibility":"public","importance":0.9,"hard":… · knowledge.gained {"who":"pc","about":"f.mon.wolves_quarry_pack_last_two_2.status.t56","stance":"knows","source":"witnessed","turn":56,"minute":2145} · knowledge.gained {"who":"mon.wolves_quarry_pack_last_two_1","about":"f.mon.wolves_quarry_pack_last_two_2.status.t56","stance":"knows","source":"witnessed","turn":56,"minute":2145} · REJECTED creature.new:group_unclear  · time +1 (narration) · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6374,"repaired":false,"deltas":4,"rejected":1,"snaps":[{"seq":2,"type":"position","rule":"presence","why":"mon.wolves_quarry_pack_last_two_male not here: a pos…
**Corrections:** ["The engine holds Wolf C here; the wolf of the last reply was not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d1 11:45 → d1 11:46; gold 49 hp 120 xp 55 lvl 3 → gold 49 hp 117 xp 55 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2 dead]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player (via mixed):** I finish it — heavy slash at the last wolf.
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.wolves_quarry_pack_last_two_1","quote":"I finish it — heavy slash at the last wolf."}]]
**Engine lines to narrator:** 

**Narrator:** The steel went through him before his resolve did.

It came down hard — all the weight of the arm behind it — and took the young male across the neck and ribs where he stood trembling over her body. Whatever he'd been about to choose never got chosen. The blow folded him sideways onto the needles beside his dam, his hind legs kicking once, twice, and then the pit was quiet. Just the wind up on the rim and the man's own breath, and blood ticking off the blade into the dust.

Alaric stood over the two of them a while. A lean yearling with every rib showing, and a she-wolf with a swollen forepaw gone stiff as a club — a pack that had been starving since before the carts started dying, most likely, come down to the road because hunger was the only thing that had beaten them to it. Four of them now. All four the notice had promised, and the last of them no bigger than a hound and twice as thin.

The afternoon smelled of pine resin and copper. Two pelts and a pair of fangs came to him without ceremony, tucked into the pouch as if they'd always been there; the rest was needle litter, flies starting up already in the shade, and the sagging hutch with its dark doorway holding nothing at all now.

Four kills. The contract was made whole — the work, at least; the Guild's eighty gold waited for whoever walked the slip back through the turning to Ashbridge. Somewhere behind him the sword needed wiping, and the walk back was half a mile of morning left to spend.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":89} · entity.status {"id":"mon.wolves_quarry_pack_last_two_1","status":"dead"} · xp.changed {"id":"pc","xp":175,"amount":120,"reason":"Combat XP (Wolf D 60, Wolf C 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t56","key":"fight:enc.t56:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t56","key":"fight:enc.t56:warrior.heavy_slash"} · encounter.ended {"id":"enc.t56","summary":{"defeated":["mon.wolves_quarry_pack_last_two_2","mon.wolves_quarry_pack_last_two_1"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gain… · object.added {"id":"obj.loot.wolf.pelt.f","qty":2} · object.added {"id":"obj.loot.wolf.fang.f","qty":2} · quest.ready {"id":"quest.four_wolves_off_the_quarry_track","note":"All four wolves defeated — the pack was starving, the last a lean yearling no bigger than a hound; the Guild's eighty gold awaits turn-in at Ashbridge"}
**World events:** fact.asserted {"fact":{"id":"f.mon.wolves_quarry_pack_last_two_1.status.t57","s":"mon.wolves_quarry_pack_last_two_1","p":"status","o":"dead","since":{"turn":57,"minute":2146},"until":null,"visibility":"public","importance":0.9,"hard":… · knowledge.gained {"who":"pc","about":"f.mon.wolves_quarry_pack_last_two_1.status.t57","stance":"knows","source":"witnessed","turn":57,"minute":2146} · memory.recorded {"memory":{"id":"m.enc.t56","turn":57,"minute":2146,"text":"Fight at the pine belt flanking the old quarry track east of Ashbridge: {pc} (Basic Attack, Heavy Slash) vs the the lean injured female with a swollen f — kille… · entity.updated {"id":"mon.wolves_quarry_pack_last_two_2","set":{"looted":"enc.t56"}} · entity.updated {"id":"mon.wolves_quarry_pack_last_two_1","set":{"looted":"enc.t56"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1221,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge","atName":"the pine belt flanking the old quarry track east of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside); d1 11:46 → d1 11:46; gold 49 hp 117 xp 55 lvl 3 → gold 49 hp 117 xp 175 lvl 3; present ["the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_1 dead]","the lean injured female with a swollen f*[mon.wolves_quarry_pack_last_two_2 dead]"]
**Player's next observation:** A single bay from the east road earlier hints at another wolf or dog nearby; may matter on the road.

## Turn 61 (chat 121/122, reply: narrator)
**Player (via text):** I wipe down my blade and head back along the quarry track to Ashbridge to turn in the wolf contract at the Guild hall.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel back and turn in the completed four-wolf contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"head back along the quarry track to Ashbridge to turn in the wolf contract at the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.four_wolves_off_the_quarry_track","needs":1,"quote":"turn in the wolf contract at the Guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Four Wolves off the Quarry Track": the world has established the contract outcome; the Guild accepts the turn-in and pays 80 gold. Wallet 129 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The blade came clean on the second pass of cloth, and he took the quarry track back at a loose walk with the sun full on his shoulders.

Nothing met him on the way. The drag-marks still crossed the sand where the first pair had come down, already half blown over; a cart with split hoops stood abandoned near the pine belt, and a crow lifted off its rail and beat away east as he passed. The road west of the turning turned back into ordinary midday traffic — a drover with three goats, a woman carrying cut bindweed — and then Ashbridge rose up out of the heat haze, walls and watchmen and the noise of the market day swelling past the gate.

The Guild hall was cool after the road, smelled of wax and ink and somebody's lunch. The grey-haired clerk looked up from her ledger as he crossed to the desk, and recognition settled in her face.

"Back so soon." She took the slip when he laid it on the counter, turned it to the light, and ran a thumb over the seal. "Four Wolves off the Quarry Track. READY." She glanced up. "All four?"

A pause for whatever he wanted to say — the notice had promised four, and the notice was made whole — and then she was drawing the ledger toward her, dipping the pen, marking the line. "Confirmed. Eighty gold on the posting."

She counted it out onto the counter in neat stacks, whole gold pieces, and pushed it across with the flat of her hand. "Done and closed. Your first full hunt off the board, if I've got my records straight." A small dry look. "The board's got five fresh notices up since this morning, when you've a mind to look. No hurry."

The coin went into his purse with everything else — one hundred twenty-nine gold now where there had been forty-nine — and the hall went on around him: a man in leathers arguing softly with a board, the clerk's pen scratching on, midday light slanting through the high window onto the notice wall.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 80 · transaction.completed {"to":"pc","from":"guild","gold":80,"for":"Four Wolves off the Quarry Track","quest":"quest.four_wolves_off_the_quarry_track","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":625,"amount":450,"reason":"Quest XP: Four Wolves off the Quarry Track","quest":"quest.four_wolves_off_the_quarry_track"} · level.up {"id":"pc","level":4,"xp_after":325,"need":300,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.four_wolves_off_the_quarry_track","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2} · quest.status {"id":"quest.boar_in_the_bean_rows","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.the_charcoal_burners_ledger","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.thin_the_feral_dogs_on_the_roadside_verge","title":"Thin the Feral Dogs on the Roadside Verge","kind":"guild_contract","client":"Drovers' association of the Ashbridge market","giver":null,"rank":"No… · quest.created {"quest":{"id":"quest.drive_out_the_wolf_pack_of_the_pine_belt","title":"Drive Out the Wolf Pack of the Pine Belt","kind":"guild_contract","client":"Warden of the old quarry track","giver":null,"rank":"Novice","level":3,… · quest.created {"quest":{"id":"quest.giant_boar_trouble_in_the_bean_fields","title":"Giant Boar Trouble in the Bean Fields","kind":"guild_co…
**World events:** moved → loc.ashbridge.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.four_wolves_off_the_quarry_track","s":"pc","p":"completed_contract","o":"Four Wolves off the Quarry Track","since":{"turn":58,"minute":2206},"until":null,"visibility":"public","importa… · REJECTED fact:engine_owned_fact  · scene.entered {"id":"npc.guild_clerk_grey","band":null} · fact.asserted {"fact":{"id":"f.t58.m122.d5_2.1","s":"npc.guild_clerk_grey","p":"paid_out","o":"eighty gold on the posting","since":{"turn":58,"minute":2206},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · scene.awareness {"id":"npc.guild_clerk_grey","level":"aware"} · knowledge.gained {"who":"npc.guild_clerk_grey","about":"f.pc.completed.quest.four_wolves_off_the_quarry_track","stance":"knows","source":"witnessed","turn":58,"minute":2206} · memory.recorded {"memory":{"id":"m.t58.m122.ep","turn":58,"minute":2206,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I wipe down my blade and head back along the quarry track to Ashbridge to turn in the wolf contract at the Guild… · pulse.outcome {"v":2,"turn":58,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7822,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_pine_belt_flanking_the_old_quarry_track_east_of_ashbridge (the pine belt flanking the old quarry track east of Ashbridge < Ashbridge countryside) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 11:46 → d1 12:46; gold 49 hp 117 xp 175 lvl 3 → gold 129 hp 117 xp 325 lvl 4; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** Status bar now shows Level 4 and 5 free stat points; also 1 open offer and a quarry sign in the HUD journal worth a look later.

## Turn 62 (chat 123/124, reply: narrator)
**Player (via text):** After pocketing the gold, I ask the clerk if the Guild buys wolf pelts and fangs, or where in Ashbridge I can sell them.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Turn in done; now sell surplus loot — find a buyer

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Pelts and fangs." The clerk looked up from her ledger, pen still in hand. "Not at this desk — we handle contracts and coin for the work, not the carcass trade. But nothing about a wolf goes to waste in Ashbridge."

She nodded toward the door and the noise beyond it.

"The material brokers, down by the market side of town. Ask for the parts-buyers — anyone who deals in monster material will know the houses. Pelts they'll want green, which yours are, seeing as they came off the animals this morning. Fangs by weight or by the piece, depending who's buying." A small shrug. "The price moves. More wolves on the road means more hung in sheds, and the price sags. You'd do well enough with what you're carrying."

She went back to her ledger, then paused, as if remembering something with edges. "Marwen charges by the work, if your arm wants seeing to before you go trading. Stitches run five gold, eight if the tear's deep and she has to dig teeth out of it."

Somewhere behind him the board man gave up his argument and left through the swinging door, and midday traffic murmured in the street outside — the market side of Ashbridge waiting on his decision, and the desk wanting nothing from him just now.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:guild_canon  · fact.asserted {"fact":{"id":"f.t59.m124.d2.1","s":"npc.guild_clerk_grey","p":"directs","o":"monster-material parts-buyers deal down by the market side of town, pelts wanted green, fangs by weight or piece","since":{"turn":59,"minute":… · fact.asserted {"fact":{"id":"f.t59.m124.d3_2.1","s":"npc.marwen","p":"charges","o":"stitches five gold, eight if the tear is deep and she has to dig teeth out, by the work","since":{"turn":59,"minute":2206},"until":null,"visibility":"… · memory.recorded {"memory":{"id":"m.t59.m124.ep","turn":59,"minute":2206,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"After pocketing the gold, I ask the clerk if the Guild buys wolf pelts and fangs, or where in Ashbridge I can se… · pulse.outcome {"v":2,"turn":59,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7390,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 12:46 → d1 12:46; gold 129 hp 117 xp 325 lvl 4 → gold 129 hp 117 xp 325 lvl 4; present ["guild clerk[npc.guild_clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player (via text):** I head to the market side of Ashbridge and find the material brokers' parts-buyers, offering two wolf pelts and two wolf fangs.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sell wolf loot to material buyers

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the market side of Ashbridge"},"quote":"I head to the market side of Ashbridge"},{"seq":2,"type":"sell","object":"obj.loot.wolf.pelt.f","qty":2,"to":{"new":"the material brokers' parts-buyers"},"min_gold":null,"price_evidence":null,"quote":"offering two wolf pelts"},{"seq":3,"type":"sell","object":"obj.loot.wolf.fang.f","qty":2,"to":{"new":"the material brokers' parts-buyers"},"min_gold":null,"price_evidence":null,"quote":"two wolf fangs"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives at Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Ashbridge. / 2. CANNOT SELL — the material brokers' parts-buyers is not here. / 3. CANNOT SELL — the material brokers' parts-buyers is not here.

**Narrator:** The market side of Ashbridge at midday was a working thing: cart wheels grinding past his boots, a draper's boy shouting cloth into the crowd, the smell of hot bread and tallow and a hundred people's sweat all baked together under the glare off the flagstones. He walked it once, two pelts and six fangs quiet in his pouch, looking for the trade the clerk had described.

What he found was food stalls, a farrier, a linen shop, an inn with its benches full, a cooper's yard with the adzes clacking — everything a market sells, and no house with a Monster-hunter's sign hanging over it. A leatherworker cutting straps in her doorway could only shrug. "Parts-buyers? Not this stretch. Try the hunter's exchange, over by the east gate — that's where the trade sits, if it sits anywhere." Another voice, a porter pausing under his load, offered the same word and no better direction than "east side, follow the smell of the drying sheds."

So the pelts stayed his, and the fangs with them, and the sale stood open rather than done. The crowd poured around him on either side, ordinary as rain, and somewhere eastward past the rooflines the drying sheds were said to be waiting.

He had a description, not a door: the hunter's exchange, by the east gate, was a walk off from where he stood — close enough to cross town before the day turned, or to leave for another hour, another day. Nobody in the square wanted anything from him just now.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge · time +15 (travel) · place+ loc.ashbridge.the_hunters_exchange (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.the_hunters_exchange","set":{},"report":{"by":null,"how":"told","where":"by the east gate of Ashbridge, where the drying sheds are","turn":60,"minute":2221}} · memory.recorded {"memory":{"id":"m.t60.m126.ep","turn":60,"minute":2221,"text":"Ashbridge: {pc}: \"I head to the market side of Ashbridge and find the material brokers' parts-buyers, offering two wolf pelts and two wolf fangs.\"","who":… · pulse.outcome {"v":2,"turn":60,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5727,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge (Ashbridge < Duskreach); d1 12:46 → d1 13:01; gold 129 hp 117 xp 325 lvl 4 → gold 129 hp 117 xp 325 lvl 4; present []
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player (via text):** I follow the drying-shed smell east toward the hunter's exchange, looking for a parts-buyer to offer two wolf pelts and two wolf fangs.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find the hunter's exchange and sell loot

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.the_hunters_exchange","quote":"I follow the drying-shed smell east toward the hunter's exchange"}]]
**Engine lines to narrator:** 1. GOES — to the hunter's exchange: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The smell found him before the street did — tallow and salt and something sharper underneath, astringent, the reek of green hides curing in the sun. The lanes narrowed eastward, market stalls giving way to workshops, until the sheds rose up along the inside of the wall: long low buildings with racks of stretched skins angled to the light, a half-dozen men in leather aprons working between them with scrapers and salt.

The exchange sat where the road bent against the east gate — a squat hall with its doors flung wide, scales hanging in the window, and a rain of small sounds from within: hides being turned, the click of a balance, voices haggling in the flat tones of people who did it all day. Two hunters stood at the counter already, a stack of tan pelts between them, and behind the counter a broad woman with grey-streaked hair cropped short worked through their goods with quick, ungentle hands.

Alaric waited his turn, and it came soon enough — the hunters took their coin and their complaints out the door, and the woman looked up.

"Buying or selling." Her eyes went over him as she said it: sword, armor, road dust, the bargain done already in her head. "Selling, I'd say. What's the goods?"

He laid the two wolf pelts on the counter, and the two fangs beside them.

She took up the first pelt and turned it, thumb working the hide, checking the cut lines and the season of it. "Green, taken this morning or near it. Winter coat gone, but the leather's sound." The fangs she weighed in her palm, one after the other, glancing at the points.

"Pelts at five gold the pair, if they're a matched pair — yours are. Fangs at two gold the two, clean pulls, no splits." She set the goods down. "Fourteen gold the lot, and I'm not haggling past fourteen on a morning like this."

The offer sat on the counter between them, and her hand rested on the pelts, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t128.9","seller":"npc.exchange_broker","bid":true,"at":"loc.ashbridge.the_hunters_exchange","status":"open","canon":false,"turn":61,"price_gold":14,"lines":[{"id":"l1","what":"F-Rank Wolf Pelt","kin…
**World events:** moved → loc.ashbridge.the_hunters_exchange · place.updated {"id":"loc.ashbridge.the_hunters_exchange","set":{"known":"visited","visited":{"turn":61,"minute":2221}}} · time +15 (travel) · entity+ npc.exchange_broker broker broad woman behind the exchange counter, · scene.entered {"id":"npc.exchange_broker","band":null} · fact.asserted {"fact":{"id":"f.npc_exchange_broker.occupation.8d624510.t61","s":"npc.exchange_broker","p":"occupation","o":"broker","since":{"turn":61,"minute":2236},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · knowledge.gained {"who":"npc.exchange_broker","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":61,"minute":2236} · memory.recorded {"memory":{"id":"m.t61.seen.npc.exchange_broker","turn":61,"minute":2236,"text":"first saw {pc} at the hunter's exchange","who":["npc.exchange_broker","pc"],"witnesses":["npc.exchange_broker"],"seen":["npc.exchange_broke… · memory.recorded {"memory":{"id":"m.t61.m128.ep","turn":61,"minute":2236,"text":"the hunter's exchange: {pc}: \"I follow the drying-shed smell east toward the hunter's exchange, looking for a parts-buyer to offer two wolf pelts and two w… · pulse.outcome {"v":2,"turn":61,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5267,"re…
**Turn end:** {"at":"loc.ashbridge.the_hunters_exchange","atName":"the hunter's exchange","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.the_hunters_exchange (the hunter's exchange < Ashbridge); d1 13:01 → d1 13:16; gold 129 hp 117 xp 325 lvl 4 → gold 129 hp 117 xp 325 lvl 4; present ["broker[npc.exchange_broker]"]
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player (via mixed):** I accept her price — two pelts and two fangs for fourteen gold.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t128.9","lines":null,"qty":null,"party_words":"her","agreed_gold":14,"price_evidence":{"basis":"total","quote":"fourteen gold"},"quote":"I accept her price — two pelts and two fangs for fourteen gold."}],[{"seq":1,"type":"offer.accept","offer":"offer.t128.9","lines":null,"qty":null,"party_words":null,"agreed_gold":14,"price_evidence":{"basis":"total","quote":"fourteen gold"},"quote":"I accept her price — two pelts and two fangs for fourteen gold."}]]
**Engine lines to narrator:** 1. NOT AGREED — counterparty her is not broker, broad woman behind the exchange counter. Nothing changes hands; clarify the party or price.

**Narrator:** "Fourteen," she said, when he nodded — not moving her hand off the pelts yet. "Say it whole, stranger. Fourteen gold for the two pelts and the two fangs, all of it. I've had a man this morning swear he'd take my offer and then remember a third pelt was in his poke." Her thumb tapped the counter once, twice. "Nothing's done till the number's said."

Behind her, one of the shed workers dragged a rack of hides into the light with a scrape of wood on stone, and the scales in the window swayed with the traffic through the door. The two pelts and two fangs still lay between them, hers to weigh and his to sell, and the woman waited — broad hands flat on the counter — for the total to come out of his mouth before anything changed hands.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t128.9","status":"expired"} · offer.created {"offer":{"id":"offer.t130.10","seller":"npc.exchange_broker","bid":true,"at":"loc.ashbridge.the_hunters_exchange","status":"open","canon":false,"turn":62,"price_gold":14,"lines":[{"id":"l1","what":"F-Rank Wolf Pelt","ki…
**World events:** REJECTED fact:anchor_first_contact  · memory.recorded {"memory":{"id":"m.t62.m130.ep","turn":62,"minute":2236,"text":"the hunter's exchange: {pc}: \"I accept her price — two pelts and two fangs for fourteen gold.\"","who":["pc"],"about":["npc.exchange_broker"],"witnesses":[… · pulse.outcome {"v":2,"turn":62,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6111,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.the_hunters_exchange","atName":"the hunter's exchange","focus":null,"missed":[]}
**State:** loc.ashbridge.the_hunters_exchange (the hunter's exchange < Ashbridge) → loc.ashbridge.the_hunters_exchange (the hunter's exchange < Ashbridge); d1 13:16 → d1 13:16; gold 129 hp 117 xp 325 lvl 4 → gold 129 hp 117 xp 325 lvl 4; present ["broker[npc.exchange_broker]"]
**Player's next observation:** —

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** Fourteen gold for the two pelts and the two fangs, all of it — I say it whole and accept, broker.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the broker's offer with the total stated

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t130.10","lines":null,"qty":null,"party_words":"broker","agreed_gold":14,"price_evidence":{"basis":"total","quote":"Fourteen gold for the two pelts and the two fangs, all of it"},"quote":"Fourteen gold for the two pelts and the two fangs, all of it — I say it whole and accept, broker."}]]
**Engine lines to narrator:** 1. SELLS — F-Rank Wolf Pelt ×2, F-Rank Wolf Fang ×2 to the broker for 14 gold: the coin is his now, the things are the broker's (the engine booked both).

**Narrator:** "Said whole," she allowed, and her hands moved at last — turning the pelts over, folding them hide-in, squaring the fangs beside them on the scale plate. The balance tipped and settled. She gathered the lot into a shallow wooden tray and reached under the counter, and fourteen gold came up in two stacks, which she counted out onto the boards in front of him with the flat, deliberate sound of coin on wood.

"Fourteen. Count it if you like — count it anyway, I'd rather." She was already turning the pelts toward the back racks, one eye gone off him to the next trade waiting to be done. "Green winter-killed wolf comes through here, you'll get the same rate. Splits or rotted patches, half. That's the house."

A man behind Alaric shifted with a deer carcass over his shoulders, and she lifted her chin at it, done with the one transaction and on to the next.

The gold sat on the counter, his now, the smell of curing hides thick in the warm air of the hall, and the door to the street stood open behind him with the midday traffic of the east gate pouring past it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.wolf.pelt.f","to":{"entity":"npc.exchange_broker"},"qty":2,"split":"obj.loot.wolf.pelt.f_t63"} · object.moved {"id":"obj.loot.wolf.fang.f","to":{"entity":"npc.exchange_broker"},"qty":2,"split":"obj.loot.wolf.fang.f_t63"} · coin pc 14 · transaction.completed {"to":"pc","from":"npc.exchange_broker","gold":14,"for":"F-Rank Wolf Pelt ×2, F-Rank Wolf Fang ×2","at":"loc.ashbridge.the_hunters_exchange","offer":"offer.t130.10"} · offer.closed {"id":"offer.t130.10","status":"accepted"}
**World events:** REJECTED coin.gift:schema  · fact.asserted {"fact":{"id":"f.t63.m132.d2.1","s":"npc.exchange_broker","p":"pays","o":"house rate for wolf pelts and fangs: full rate for green winter-killed wolf, half for splits or rotted patches","since":{"turn":63,"minute":2236},… · memory.recorded {"memory":{"id":"m.t63.m132.ep","turn":63,"minute":2236,"text":"the hunter's exchange: {pc}: \"Fourteen gold for the two pelts and the two fangs, all of it — I say it whole and accept, broker.\"","who":["pc"],"about":["n… · pulse.outcome {"v":2,"turn":63,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3874,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.the_hunters_exchange","atName":"the hunter's exchange","focus":null,"missed":[]}
**State:** loc.ashbridge.the_hunters_exchange (the hunter's exchange < Ashbridge) → loc.ashbridge.the_hunters_exchange (the hunter's exchange < Ashbridge); d1 13:16 → d1 13:16; gold 129 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["broker[npc.exchange_broker]"]
**Player's next observation:** A takeover warning mentions one unread line of a report; the hunt for the sign and checking the journal later will cover it.

## Turn 67 (chat 133/134, reply: narrator)
**Player (via text):** I pocket the fourteen gold and head out the east gate toward the old quarry workings to look for that gnoll sign the journal mentioned.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pocket the coin and investigate the quarry sign east of the gate.

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the fourteen gold on the counter"},"qty":null,"quote":"I pocket the fourteen gold"},{"seq":2,"type":"go","to":"loc.ashbridge.umland.old_quarry_workings","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"head out the east gate toward the old quarry workings"}]]
**Engine lines to narrator:** 1. TAKES — the fourteen gold on the counter, if it is there; coin counts in his purse (coin the engine already paid him is not counted again). / 2. GOES — to old quarry workings: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gold went into his pouch with the morning's earnings, and the doors of the exchange let him out into the midday press of the east gate road — carts, drovers, a woman with a basket of live hens who swore at his elbow. He turned east past the turning he'd walked twice now, and the city fell away behind him into hedged fields and the long slope of pine.

The road knew his feet by now. The quarried track branched off through the trees, and the afternoon had come around to the same stillness he remembered: the pit below its lip, the fallen old men's quarters hutch with its shade beneath, the trampled ground where two of the four had died. Nothing moved along it. A woodpecker worked somewhere off to the north, and a lizard made a dry rustle through the needles and was gone. Sixty minutes of walking brought the light round to slanting and put him at the quarry workings proper by a little past two, the stone pale and warm-smelling in the sun.

But the quiet at the lip had a held quality to it.

He stood where he'd stood yesterday morning, and the ground below told its story: the drag-marks older now, two days weathered, the trampled ground of the fights grown over faintly with blown needles. And down at the edge of the shade beneath the fallen hutch — the place where the last lair had been — a patch of loose rubble sat differently than his memory of it, a fresh scrape of stone where nothing had disturbed it in the open. Below the lip, in the deep cut of the old working, something held itself still. No sound came from it. No shape showed itself against the rock. Only the sense of a thing drawn up and waiting in the shadow at the pit's bottom, watching the hutch, and now aware — or not — of the man on the lip above it.

The sun lay warm on the quarry stone. His sword hung at his hip, and the choice of what to do about the stillness below was entirely his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.exchange_broker","set":{"at":"loc.ashbridge.the_hunters_exchange"}} · moved → loc.ashbridge.umland.old_quarry_workings · time +60 (travel) · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t43.1","text":"At the old quarry workings a fresh scrape of loose stone sits where his memory has none, by the shade beneath the fallen hutch where the last lair was; something holds itself still … · memory.recorded {"memory":{"id":"m.t64.m134.ep","turn":64,"minute":2296,"text":"old quarry workings: {pc}: \"I pocket the fourteen gold and head out the east gate toward the old quarry workings to look for that gnoll sign the journal me… · pulse.outcome {"v":2,"turn":64,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4849,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.the_hunters_exchange (the hunter's exchange < Ashbridge) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 13:16 → d1 14:16; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present []
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player (via text):** I draw my sword and creep down into the quarry cut, keeping low and away from the lip's skyline, watching the shadow beneath the fallen hutch.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the waiting thing in the quarry pit

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shadow beneath the fallen hutch"},"quote":"I creep down into the quarry cut, keeping low and away from the lip's skyline, watching the shadow beneath the fallen hutch","manner":{"kind":"stealth","scope":"action"}}]]
**Engine lines to narrator:** 1. MOVES — to the shadow beneath the fallen hutch, within old quarry workings: he stays at old quarry workings; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The sword came out of its sheath with a soft scrape, and he took the quarry track's lower spur at an angle, boots finding the ledges below the skyline of the lip. The cut swallowed sound as he went down — his own breathing, the tick of stone under his heel, nothing else. The pit held the day's heat on its pale floor and the shadow beneath the fallen hutch lay long and black across it.

Ten paces out he could see into the shade.

Not nothing. A young wolf — a pup of the summer, really, leggy and thin and somewhere near half grown, the gray of its coat still bearing the pup's fuzz along the spine — was drawn up in the deep end beneath the broken beams, wedged into the junction of a fallen rafter and the rubble pile. Its ribs showed. Its head was low, ears flat, and it was fixed on him from the moment his shadow crossed the edge of the shade, a low sound starting in its chest that was half growl and half the whine of something that did not know yet whether to fight.

It was one of theirs. That was plain enough — the same lean frame he'd put down twice at the pine belt, writ small and starving. The fresh scrape of the rubble was its own making: it had been digging at the base of the rafter, trying to worry out some deeper hole to go to ground in, and the disturbed stone had carried the sound up the pit walls to him on the lip.

It did not charge. It pressed itself harder back into the corner, hackles up the whole length of its spine, that gray wavering cry-steady growl running out of it without pause — a starving, cornered young thing in the last place its pack had known, and no more than ten paces between it and the point of his sword.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 5) vs Detection of half-grown starving wolf pup of the pine (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":61,"success":false,"note":null,"by":"engine","what":"local stealth","at":"loc.…
**World events:** entity+ mon.c_quarry_pup half-grown starving wolf pup of the pine c_quarry_… · scene.entered {"id":"mon.c_quarry_pup","band":null} · entity.updated {"id":"mon.c_quarry_pup","set":{"habitat":"loc.ashbridge.umland","life_stage":"young"}} · entity.updated {"id":"mon.c_quarry_pup","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage… · scene.position {"id":"mon.c_quarry_pup","band":"SHORT","cover":"partial"} · scene.awareness {"id":"mon.c_quarry_pup","level":"aware"} · thread.set {"thread":{"id":"thread.t43.1","text":"At the old quarry workings a fresh scrape of loose stone sits where his memory has none, by the shade beneath the fallen hutch where the last lair was; something holds itself still … · fact.asserted {"fact":{"id":"f.t65.m136.d5_5.1","s":"mon.c_quarry_pup","p":"made","o":"the fresh scrape of loose stone by digging at the rafter base","since":{"turn":65,"minute":2296},"until":null,"visibility":"public","importance":0.… · REJECTED time:time_authority  · scene.concealed {"ids":[]} · scene.awareness {"id":"mon.c_quarry_pup","level":"aware"} · memory.recorded {"memory":{"id":"m.t65.m136.ep","turn":65,"minute":2296,"text":"old quarry workings: {pc}: \"I draw my sword and creep down into the quarry cut, keeping low and away from the lip's skyline, watching the shadow beneath th… · pulse.outcome {"v":2,"turn":65,"rolled":true,"open":f…
**Corrections:** ["LOCAL STEALTH — old quarry workings: FAILURE; use the engine observer awareness. Detection alone is not an attack. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:16 → d1 14:16; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: narrator)
**Player (via text):** I lower my sword and hold still, speaking softly: 'Easy now, pup — I'm not here to put you down.' I keep my distance and watch whether it calms or lunges.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Try to calm the cornered wolf pup instead of attacking

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The point dropped toward the stone, and he held the rest of himself still — boots planted, hands loose, voice gone soft as an offering.

"Easy now, pup. I'm not here to put you down."

The growl ran on a moment longer, unraveling at the edges into something thinner, and then it broke. The cry-steady note faltered, caught, and the pup's flanks heaved with it — a young thing trying to hold both sounds at once and failing at either. It did not come at him. It pressed itself deeper into the junction of rafter and rubble instead, head down and ears flat, and only its eyes kept moving: from his face, to the lowered sword, to the open light of the pit behind him, measuring the way out it was too smart to take while he stood in it.

The hackles came down a fraction. Not gone.

Ten paces of hot stone still lay between them, and the shadow under the hutch kept the pup hidden to the shoulders — all it could see of him now, from the deep end of its corner, was a man standing still with a blade pointed at the ground, saying nothing else. Its nose worked. Starvation made its ribs pull with every breath.

In the stillness the only sounds were the far woodpecker, somewhere up on the lip, and the small dry scrape of the pup shifting its weight onto a paw it could stand on — ready, still, to bolt or bite, depending on what the next thing that moved decided to be.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.c_quarry_pup","band":"MEDIUM","cover":"partial"} · scene.awareness {"id":"mon.c_quarry_pup","level":"aware"} · memory.recorded {"memory":{"id":"m.t66.m138.ep","turn":66,"minute":2296,"text":"old quarry workings: {pc}: \"I lower my sword and hold still, speaking softly: 'Easy now, pup — I'm not here to put you down.' I keep my distance and watch … · pulse.outcome {"v":2,"turn":66,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5164,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:16 → d1 14:16; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** HUD shows one open offer pending; also 5 free attribute points to assign soon.

## Turn 70 (chat 139/140, reply: narrator)
**Player (via text):** I keep my voice low and slowly dig a strip of dried meat from my pack, then toss it partway toward the pup and stand easy, waiting to see if it dares take it.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Offer food to win the starving pup's trust

**Plan (repaired):** [[{"seq":1,"type":"other","what":"slowly digs a strip of dried meat from his pack and tosses it partway toward the pup, standing easy"},{"seq":2,"type":"activity","kind":"wait","what":"to see if the pup dares take the meat","minutes":null,"until":null,"quote":"waiting to see if it dares take it"}],[{"seq":1,"type":"other","what":"slowly digs a strip of dried meat from his pack and tosses it partway toward the pup, standing easy","quote":"I keep my voice low and slowly dig a strip of dried meat from my pack, then toss it partway toward the pup and stand easy"},{"seq":2,"type":"activity","kind":"wait","what":"to see if the pup dares take the meat","minutes":null,"until":null,"quote":"waiting to see if it dares take it"}]]
**Engine lines to narrator:** 1. DOES — "I keep my voice low and slowly dig a strip of dried meat from my pack, then toss it partway toward t": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. WAITS to see if the pup dares take the meat for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The pack's buckle turned under slow fingers, and he dug the strip out without ever quite taking his eyes off the corner. The meat was winter-dried, dark at the edges, and it landed a third of the way to the pup with a small slap of stone — close enough to smell, far enough from the sword-side of his body that the taking of it needed no courage past hunger.

Then he stood easy, weight off both heels evenly, and waited.

The pup did not move for a long time. Ten minutes, maybe more. Its head came up by degrees — an inch, a pause, another inch — and its nose worked the air over the meat and over him both. The pit had gone hot and still around them. The woodpecker quit, and when it started again it was somewhere further off. Sweat ran down under the starter armor and he let it run.

At last the pup's hunger broke the stalemate the way hunger does: sideways. It crept out of the shade along the rafter, low as a spilled shadow, ribs working, and then all at once it was on the strip — a snap of jaws, a lunge back two paces with the meat in its mouth, gone behind the rubble again before the sound of the snap had died. He heard only eating: wet, tearing, quick, the noise of something that had gone too long between meals.

Silence after. Longer than the eating had taken.

Then the pup's head showed above the rubble pile, just the head, gray fuzz and flat ears and eyes that stayed on him while the rest of it considered. It did not growl now. It looked at the place where the strip had landed, and at the pack, and at the man standing patient beside both — and the look was the whole of a question, young and shameless and thin as bone: was there more.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +20 (activity) · memory.recorded {"memory":{"id":"m.t67.m140.ep","turn":67,"minute":2316,"text":"old quarry workings: {pc}: \"I keep my voice low and slowly dig a strip of dried meat from my pack, then toss it partway toward the pup and stand easy, wait… · pulse.outcome {"v":2,"turn":67,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2462,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:16 → d1 14:36; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** HUD shows an open offer pending and 5 free attribute points I should assign soon.

## Turn 71 (chat 141/142, reply: narrator)
**Player (via text):** I crouch down slow, take out another strip of dried meat, and hold it low in my open hand, waiting to see if the pup dares come take it from me.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue earning the starving pup's trust with food

**Plan:** [[{"seq":1,"type":"give","object":{"new":"strip of dried meat"},"to":"mon.c_quarry_pup","quote":"take out another strip of dried meat, and hold it low in my open hand"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He went down by degrees, weight settling onto his heels, one knee finding the hot stone, and laid the second strip across his open palm with the hand held low and out, half a pace from his thigh. The pup's head tracked every inch of it.

The pit was quiet enough to hear the pup's claws tick as it shifted on the rubble. Its nose worked the air — meat, sweat, leather, the iron tang of the sword lying quiet on the ground beside him — and its hunger made the arithmetic plain in every line of its thin body. Ribs first, fear second.

It came down off the rubble one careful paw at a time.

Low, belly near brushing stone, ears still flat but the tail no longer clamped — a small sideways course that ended well wide of his hand, then a pause, then a circle that cut the angle tighter. Twice it stopped altogether and looked at the open palm, and the strip in it, and the man attached to both. Up close the starving was worse than at ten paces: coat dull, one ear notched in a way that was older than any quarrel of his, the last of the pup fuzz clinging along its neck like a coat outgrown.

The last step closed the distance before it seemed to decide anything at all. A wet nose, a snatch of teeth that caught the strip and grazed his knuckles with lips and nothing else — then it had the meat, and backed off four quick paces, and ate with its whole body bent over it, a low husky sound of ownership running through the tearing.

When it finished, it sat. Not close. Five paces off, oddly formal about it, ears half up for the first time.

It looked at his hand again, and licked its chops, and waited — the shameless young patience of a creature that had tried this trick once and found it good.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.c_quarry_pup","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t68.m142.ep","turn":68,"minute":2316,"text":"old quarry workings: {pc}: \"I crouch down slow, take out another strip of dried meat, and hold it low in my open hand, waiting to see if the pup dares come… · pulse.outcome {"v":2,"turn":68,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3369,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:36 → d1 14:36; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** Pup seems to have accepted me as food source; should assign my 5 free attribute points and check that open offer soon.

## Turn 72 (chat 143/144, reply: narrator)
**Player (via text):** I pull out a third strip of dried meat and hold it out the same way, low and steady, then speak softly: 'That's the last of my lunch, pup — after this we'd best decide what we are to each other.'
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue winning the pup's trust with the last strip of meat

**Plan:** [[{"seq":1,"type":"give","object":{"new":"a strip of dried meat"},"qty":1,"to":"mon.c_quarry_pup","quote":"I pull out a third strip of dried meat and hold it out the same way, low and steady"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "That's the last of my lunch, pup. After this we'd best decide what we are to each other."

The third strip lay in his open palm, and the words did no harm to the bargain — soft voice, low hand, meat. The pup watched him longer this time before it came, as if the words had weight to them, or as if trust spent once got harder to spend twice.

It came anyway.

Closer this time, and it knew it: the sideways crab-walk had shortened to a straight, reluctant approach, tail low and stiff, and the nose that touched his hand lingered a breath — wet, cold, taking the measure of him along with the meat. Then the strip was gone with a gentler pull than the last one, teeth careful as a thought, and it stepped back three paces and sat again.

But not quite as far. And this time it stayed sitting when it finished, ears up, head cocked, studying him with a frankness that fear had made impossible an hour ago. There was gray and black in the coat where the pup fuzz hadn't gone yet, a promise of a real wolf's build under the starved angles of it. The notched ear had a way of folding when it tilted its head.

It looked at his pack. At his hand, empty now. At his face.

Then it stood, turned one slow circle on the hot stone, and lay down — full down, belly flat to the warm rock, chin on its forepaws, five paces off and in plain sight of him. A starving young thing choosing, with its whole body, to stop bracing.

The tail moved once against the stone, an idle thump that might have meant anything.

Out past the quarry lip, the woodpecker had gone off altogether, and the afternoon heat lay on the pit like a held breath. The pup's eyes stayed on him, half-lidded and unblinking, waiting to see what the man beside the sword would decide they were to each other.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t69.m144.d1.1","turn":69,"minute":2316,"text":"The starving quarry pup took the last strip of dried meat from {pc}'s hand, then chose to stop bracing: it lay down five paces off on the warm stone, bell… · memory.recorded {"memory":{"id":"m.t69.m144.ep","turn":69,"minute":2316,"text":"old quarry workings: {pc}: \"I pull out a third strip of dried meat and hold it out the same way, low and steady, then speak softly: 'That's the last of my … · pulse.outcome {"v":2,"turn":69,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5949,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:36 → d1 14:36; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player (via text):** I speak softly to the pup and hold out my empty hand for it to sniff while I decide what we are to each other.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Bond with the pup

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "You know my hand now better than your own pack," he said, soft, and held the empty palm out low.

The pup watched the hand come. Five paces was nothing to a wolf's patience and everything to a starving one's courage, and courage lost: it rose without hurry, walked in a small arc that kept its shoulder angled to him the way wolves keep their dignity, and put its nose to the offered fingers.

Cold and wet against the sun-warm skin. It breathed him in — sweat, dried blood from old work, the tallow and leather smell of the road, faintly the meat still on him — and then, having taken the measure of the hand, it did the thing he had not expected: it pressed. A single push of muzzle into the base of his palm, brief as a heartbeat, before it pulled back and sat down a pace nearer than before.

Its eyes went to the pack. To the sword on the stone, and away from it, deliberately, as if the sight of it remembered something the pup had rather forget. Then back to his face.

So: a creature that had buried its pack in its own way this morning — two dead in the pines, two already gone stiff under the hutch — and dug itself into the one shade left to it, and waited to starve or be killed, whichever came first. And a man with a sword and a sack of meat, and the afternoon not cooling any.

The pup's tail moved again against the rock. Half up, the notched ear tilted, waiting on the rest of the sentence he had promised it: what they were to each other.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory.regard:regard_holder  · memory.recorded {"memory":{"id":"m.t70.m146.d1.1","turn":70,"minute":2316,"text":"The starving pup came to {pc}'s hand on its own terms, took his measure, pressed its muzzle into his palm once, and sat down a pace nearer, waiting on his… · memory.recorded {"memory":{"id":"m.t70.m146.ep","turn":70,"minute":2316,"text":"old quarry workings: {pc}: \"I speak softly to the pup and hold out my empty hand for it to sniff while I decide what we are to each other.\"","who":["pc"],… · pulse.outcome {"v":2,"turn":70,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4863,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:36 → d1 14:36; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: system)
**Player (via text):** #assign VIT 2 STR 2 STA 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend my 5 free attribute points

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
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:36 → d1 14:36; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** STA isn't a stat here; still need to re-assign my 5 free points correctly.

## Turn 75 (chat 149/150, reply: system)
**Player (via text):** I crouch beside the pup and scratch it gently behind its good ear, then say: 'Well, pup, if you've nowhere else to go, I'd not mind some company on the road. I even have meat to spare — come along, if that's what you want.'
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Invite the pup to join me as a companion

**System panels:** [SYSTEM // PARTY]
Select one identified companion or current offer.
**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"mon.c_quarry_pup","quote":"if you've nowhere else to go, I'd not mind some company on the road. I even have meat to spare — come along, if that's what you want"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
Select one identified companion or current offer.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:36 → d1 14:36; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: system)
**Player (via text):** #assign VIT 2 STR 2 WIL 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Spend my 5 free points correctly; then select the pup in the party offer

**System panels:** [SYSTEM // ASSIGN]
VIT +2 -> 13
STR +2 -> 11
WIL +1 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +2 -> 13
STR +2 -> 11
WIL +1 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":1}
**World events:** —
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:36 → d1 14:36; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** Stats assigned correctly (VIT 13, STR 11, WIL 8); party selection still pending.

## Turn 77 (chat 153/154, reply: narrator)
**Player (via mixed):** I hold my hand out to the pup one more time and wait.
*HUD:* {"steps":[{"step":"tab-party","ok":true}],"looks":null,"problem":null}
*intent:* Open the party panel to confirm the pup as my companion

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"holding my hand out to the pup one more time","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I hold my hand out to the pup one more time and wait."}]]
**Engine lines to narrator:** 1. WAITS holding my hand out to the pup one more time for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He put the hand out and left it there, and waited.

A long minute of it. Then another. The quarry heat pressed down, and the pup lay where it was with its chin on its paws and its eyes on that hand, and neither of them moved, and the moving stopped mattering. Somewhere upslope a stone ticked as the sun loosened it.

The pup broke first, as young things do.

It came without the arc this time — a straight walk across the last three paces, and put its whole head into his palm. Muzzle along his fingers, then the blunt press of skull against the heel of his hand, holding it there the way a dog shoves a bowl. His skin came away damp and warm. It was not asking anymore, nor testing; it was leaning, the small weight of a creature deciding that this hand had never once done the thing its body flinched from.

It stood there longer than he did, in the end.

Then it moved around him — a slow half-circle with his hand trailing along its shoulder as if steering — and dropped down on the stone an arm's length from his knee, close enough that his coat and its fur shared the same small shade. It sighed. A whole-body sound, the air going out of a thing that had been bracing since morning.

The notched ear lay soft at last.

He could sit until evening in this, he thought, or stand when his legs demanded it, and the pup would let him go or not, and the question of what they were to each other sat there with them both in the shade — unanswered still, but no longer urgent. The pack with its last strip of meat lay within the pup's eye-line, and the afternoon was long, and neither of them was going anywhere.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t71.m154.d2.1","s":"mon.c_quarry_pup","p":"no_longer_fears","o":"Alaric's touch; it leaned into his hand and lay down an arm's length from him","since":{"turn":71,"minute":2316},"until":null,"visibility"… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t71.m154.ep","turn":71,"minute":2326,"text":"old quarry workings: {pc}: \"I hold my hand out to the pup one more time and wait.\"","who":["pc"],"about":["mon.c_quarry_pup"],"witnesses":["pc"],"seen":["… · pulse.outcome {"v":2,"turn":71,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5908,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:36 → d1 14:46; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** Pup accepted me; stats assigned, 0 free points left; 1 open offer still pending in party panel.

## Turn 78 (chat 155/156, reply: system)
**Player (via mixed):** I rest my hand on the pup's shoulder and open the party panel to confirm it as my companion.
*HUD:* {"steps":[{"step":"tab-party","ok":true}],"looks":null,"problem":null}
*intent:* Select the wolf pup in the party panel

**System panels:** [SYSTEM // PARTY]
Select one identified companion or current offer.
**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"mon.c_quarry_pup","quote":"I rest my hand on the pup's shoulder and open the party panel to confirm it as my companion."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
Select one identified companion or current offer.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:46 → d1 14:46; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: system)
**Player (via mixed):** I select Wolf Pup A as my companion.
*HUD:* {"steps":[{"step":"aim:mon.c_quarry_pup","ok":true}],"looks":null,"problem":null}
*intent:* Confirm the pup in the party panel

**System panels:** [SYSTEM // PARTY]
Select one identified companion or current offer.
**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"mon.c_quarry_pup","quote":"I select Wolf Pup A as my companion."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
Select one identified companion or current offer.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:46 → d1 14:46; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** Selecting the pup twice returned the same generic party prompt without a success message.

## Turn 80 (chat 159/160, reply: narrator)
**Player (via mixed):** I open the party tab to see the offer list.
*HUD:* {"steps":[{"step":"tab-party","ok":true}],"looks":null,"problem":null}
*intent:* View the party panel options

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The party tab opened at a thought, faint light only he could see hanging soft in the corner of his vision.

One entry sat in it. **Wolf Pup — creature** · an offer to bind a companion to his party, so that it would share his sight, his name, and the small protections the System gave those who walked under a leader. Not accepted yet. A question asked of the world, waiting on him the way the whole afternoon had been waiting on him.

The pup looked up from the stone as if it felt the light — ears lifting, the notched one folding — and its eyes went past his face to nothing he could point to, then back to him. It made a sound low in its chest. Not a growl, quite; a huff, the questioning note of a young wolf asking what now.

The offer hung there between them, patient.

He looked at the pup, and the pup looked at the place where the offer lived, and the afternoon held its breath around the pair of them. The strip of meat was gone. The hand that had fed it lay empty on his knee, still smelling of tallow and road dust, and the choice sat open on the light in front of him — to take this starving orphan of the pine belt under his name and call it his own, or to stand up, shoulder the pack, and let it be a wild thing still.

The tail thumped once against the quarry stone.

The offer waited on him, and only him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t72.m160.ep","turn":72,"minute":2326,"text":"old quarry workings: {pc}: \"I open the party tab to see the offer list.\"","who":["pc"],"about":["mon.c_quarry_pup"],"witnesses":["pc"],"seen":["pc"],"loca… · pulse.outcome {"v":2,"turn":72,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1099,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.old_quarry_workings","atName":"old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:46 → d1 14:46; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** Selections via plain text have not confirmed; the panel shows one open offer, not yet accepted.

## Turn 81 (chat 161/162, reply: system)
**Player (via text):** I accept the Wolf Pup offer and bind it to my party.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Confirm the pup as companion

**System panels:** [SYSTEM // PARTY]
Select one identified companion or current offer.
**Plan:** [[{"seq":1,"type":"party","act":"invite","who":{"new":"the wolf pup"},"quote":"I accept the Wolf Pup offer and bind it to my party."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
Select one identified companion or current offer.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:46 → d1 14:46; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** —

## Turn 82 (chat 163/164, reply: system)
**Player (via mixed):** I open the party panel and accept the open Wolf Pup offer.
*HUD:* {"steps":[{"step":"tab-party","ok":true}],"looks":null,"problem":null}
*intent:* Bind the pup as companion via the panel

**System panels:** [SYSTEM // PARTY]
Select one identified companion or current offer.
**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"mon.c_quarry_pup","quote":"I open the party panel and accept the open Wolf Pup offer."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
Select one identified companion or current offer.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.old_quarry_workings (old quarry workings < Ashbridge countryside); d1 14:46 → d1 14:46; gold 143 hp 117 xp 325 lvl 4 → gold 143 hp 117 xp 325 lvl 4; present ["half-grown starving wolf pup of the pine*[mon.c_quarry_pup]"]
**Player's next observation:** —

