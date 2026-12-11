# Digest 20261211-035354Z-nu_free_r_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** rogue
*HUD:* {"steps":[],"looks":[{"hud":["base-class=Rogue"],"steps":[{"step":"base-class=Rogue","ok":false,"problem":"no such control on the screen"}],"note":"\"base-class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* pick rogue class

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
**Player's next observation:** no skill selection controls shown, so i typed my picks

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** razor cut and piercing thrust
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick two starter skills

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
**Player (via text):** *i make my way to the adventurers guild in ashbridge*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i make my way to the adventurers guild in ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The verge gave way to packed mud and then to cobbles, and the morning traffic thickened around him: a drover's cart stacked with wicker creels, two women in hide aprons carrying a stretcher of stiffened hides between them, the sharp vinegar-and-ash smell of the tanyards drifting from a side lane. A boy ran past with a bolt of leather under one arm, shouting at nobody.

Ashbridge announced itself before its walls did — the knocking of a dozen hammers from the smithrow, a horn somewhere up on the watchtowers, short and questioning, answered by nothing. At the gate the guards barely looked at him; one held up a hand to a following cart, not to him.

Inside, the streets narrowed and warmed. Market stalls hissed over braziers, someone fried onions, a mule stood hipshot in the shade of an awning and flicked its tail at flies. Where the road forked, an old woman with a basket of eggs pointed with her chin when he slowed — "Guild's down there, past the bridge" — and went on without waiting for thanks.

The bridge took the weight of the whole quarter's traffic. Its parapet was smooth-worn, and set into it, blackened with old fire, a beam of dark wood that everyone walking over touched in passing: a tanner's thumb dragging across it, a guard's knuckles, a child made to reach up on tiptoe. Someone had to say nothing. It was simply done.

Beyond it, the Guild hall sat square-shouldered and practical, a long building of grey fieldstone with a slate roof and a heavy door standing open to the noise of the street. A painted board hung above it — a crossed sword and arrow, flaking at the edges.

Inside it was cooler and louder than the look of the building suggested. A long counter ran the left side, behind it two clerks working through a stack of slips; the right side held benches, a hearth unlit in the morning warmth, and against the far wall the board: a broad sheet of cork behind wooden framing, layered with papers, wax seals, scribbled margins. A handful of adventurers stood about or queued — a scarred woman in mail yawning over her coffee, a young pair arguing in a corner over a contract slip held between them.

Nobody paid him particular attention. The counter clerk glanc…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.a_lone_wolf_worries_the_bracken_sheep_pasture","title":"A Lone Wolf Worries the Bracken Sheep Pasture","kind":"guild_contract","client":"Bertha Collwin, Bracken Sheep Pasture","giver":null,"rank":"N… · quest.created {"quest":{"id":"quest.drive_off_the_rooting_boars_of_the_west_fields","title":"Drive Off the Rooting Boars of the West Fields","kind":"guild_contract","client":"the West Fields ploughmen","giver":null,"rank":"Novice","le… · quest.created {"quest":{"id":"quest.secure_the_upper_tunnels_of_the_mossback_warrens","title":"Secure the Upper Tunnels of the Mossback Warrens","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"N… · quest.created {"quest":{"id":"quest.is_anyone_still_fishing_at_the_old_ferrymans_landing","title":"Is Anyone Still Fishing at the Old Ferryman's Landing?","kind":"guild_contract","client":"Dulsie Warren, Ashbridge river-watcher","give…
**World events:** place+ loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_ploughland_belt_west_of_ashbridge_by_the_hollow_oak (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_ploughland_belt_west_of_ashbridge_by_the_hollow_oak","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.old_ferrymans_landing (site, parent loc.ashbridge.umland) · moved → loc.ashbridge.guild_hall · time +15 (travel) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i make my way to the adventurers guild in ashbridge*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"lo… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1550,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello im alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk up to the counter"},{"seq":2,"type":"guild.register","quote":"im here to register"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Adventurers' Guild hall, Ashbridge: he stays at Adventurers' Guild hall, Ashbridge; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.2: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.2"), pay exactly this fee and register him.

**Narrator:** The clerk at the counter was a wiry man past middle age, ink stains on his knuckles, a pair of spectacles pushed up into thinning hair. He finished the line he was writing before he looked up properly.

"Registration. Right." He slid a ledger across the counter and turned it around. "Name's Alaric, you said — spelling it yourself or I best-guess it?"

He was already reaching for the blank card and the measuring stone — a flat grey slab set into the counter's end, worn smooth by twenty years of palms — then stopped himself with the papers half-sorted.

"Before that, the part everybody asks about anyway. Twenty gold, one time, and that's you registered for life. You get the plate — steel, stamped with your Guild Rank. Every new member starts at Novice, whatever they were before they walked in." He said it flatly, a thing worn smooth by repetition. "Your Power Rank's a different animal, that's what the stone reads, F through S. The Guild writes down what it sees, it doesn't make it. One doesn't move the other, before you ask."

He tapped the ledger. "Novice gets you the low board — culls, deliveries, the shallow level of the Warrens if you've a mind. Nothing wrong with it. Men who skipped it mostly aren't clerks now."

Somewhere behind him the arguing pair in the corner had got louder — "It says *retrieve*, Denna, not *kill*" — but the clerk ignored them.

"So. Twenty gold, your name in this book, palm on the stone, and you're a member." He held out the pen, not the ledger. "Or you tell me to forget it, no harm done. Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** REJECTED answer:schema  · entity+ npc.persclerk_wiry guild clerk wiry older clerk, ink-stained knuckles… · scene.entered {"id":"npc.persclerk_wiry","band":null} · entity.updated {"id":"npc.persclerk_wiry","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_persclerk_wiry.occupation.990bc4de.t4","s":"npc.persclerk_wiry","p":"occupation","o":"Guild clerk","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · knowledge.gained {"who":"npc.persclerk_wiry","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · knowledge.gained {"who":"npc.persclerk_wiry","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.seen.npc.persclerk_wiry","turn":4,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.persclerk_wiry","pc"],"witnesses":["npc.persclerk_wiry"],"seen":["npc.perscle… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and say* hello im alaric and im here to register\"","who":["pc"],"about":["npc.persclerk_wi… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extrac…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.persclerk_wiry home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** *i take the pen and write my name in the ledger*
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.2","ok":true}],"looks":null,"problem":null}
*intent:* pay the registration fee and register

**Plan:** [[{"seq":1,"type":"guild.register","quote":"i take the pen and write my name in the ledger"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t5.1: his own clear words in a message of his, or the card's button ("#pay dec.pay.t5.1"), pay exactly this fee and register him.

**Narrator:** The pen scratched and stopped. The clerk pulled the ledger back around, read the name upside down, then right way up, and nodded once.

"Alaric. No surname, no house — fine, half the board signs like that. Some of them live longer than the ones who decorate it."

He squared the ledger, set the blank card beside it, and then looked up over the spectacles, waiting the way a man waits at a tollbridge.

"That's the writing part done. Twenty gold, and then the stone reads you and I stamp the card, and it's finished. You walk out with a plate and a number."

Behind the clerk the second clerk — the woman — was weighing a bundle of something papery against a small brass scale, not listening. The scarred woman in mail had given up her coffee and was reading the board with one finger tracing the notices.

"So." The wiry clerk held out a flat hand, palm up, neither greedy nor hurried. "Pay the man."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i take the pen and write my name in the ledger*\"","who":["pc"],"about":["npc.persclerk_wiry"],"witnesses":["pc"],"… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1617,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.persclerk_wiry home loc.ashbridge.guild_hall]"]
**Player's next observation:** the pay controls are labeled in german, maybe the game locale is mixed

## Turn 6 (chat 11/12, reply: system)
**Player (via hud):** #pay dec.pay.t5.1
*HUD:* {"steps":[{"step":"pay-yes:dec.pay.t5.1","ok":true}],"looks":[{"hud":["pay:dec.pay.t5.1"],"steps":[{"step":"pay:dec.pay.t5.1","ok":true}]}],"problem":null}
*intent:* pay the 20 gold registration fee

**System panels:** [SYSTEM // PAY]
REGISTERED — the Guild registration fee, 20 gold, paid at the desk (card dec.pay.t5.1): Guild Rank Novice, Power Rank F, Guild plate. Wallet 50 gold → 30 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
REGISTERED — the Guild registration fee, 20 gold, paid at the desk (card dec.pay.t5.1): Guild Rank Novice, Power Rank F, Guild plate. Wallet 50 gold → 30 gold.
```

**Extraction:** null
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild","decision":"dec.pay.t5.1","native":true} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.persclerk_wiry","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.persclerk_wiry home loc.ashbridge.guild_hall]"]
**Player's next observation:** the hud labels are in german but the game runs in english

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** no thank you *i say and go look at the questboard*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go look at the board

**Plan (repaired):** [[{"seq":1,"type":"offer.decline","offer":null,"quote":"no thank you"},{"seq":2,"type":"board.read","rank":null,"quote":"i say and go look at the questboard"}],[{"seq":1,"type":"board.read","rank":null,"quote":"i say and go look at the questboard"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**A Lone Wolf Worries the Bracken Sheep Pasture** (1) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported indi…

**Narrator:** "Well," the clerk said, not offended. The pen was already back in its jar before Alaric finished turning.

Behind the counter it had all gone on without ceremony: the coins counted across the wood, the measuring stone warming under his palm with a faint tick of settling crystal, the stamp pressed hard into a steel plate. The clerk slid the plate over with one finger — cool, slightly rough at the edges, the letter **N** and a registry number bitten into it — and that had been that. "Novice," he'd said. "Don't lose it."

The board held him under its framing. Notices in layers, some gone grey at the corners, and four near the top with seals still bright. Wool-and-horse smell drifted in off the street behind him; the arguing pair had gone quiet or gone out.

The scarred woman in mail glanced sideways at the plate in his hand, then at his face, and went back to her reading without comment.

The four fresh notices were plain work, plainly written: a lone she-wolf slipping under a fence at a sheep pasture east of somewhere called Bracken; two old tusked boars turning the stubble rows west of the city by night — the ploughmen's seal on that one, and a reward fat enough to say why; the Guild's own mark on a notice about the upper tunnels of the Mossback Warrens, the moss-grown hill half a day east, with a risk line that didn't flatter itself; and at the bottom, oddly, a river-watcher named Dulsie Warren offering thirty-five gold just for someone to walk down to the old ferryman's landing on the south bank and report what the spring floods had left of it.

Ink-stained fingers tapped the counter behind him, the clerk not hurrying him, just listening to the hall do its morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.persclerk_wiry","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strike… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.a_lone_wolf_worries_the_bracken_sheep_pasture","quest.drive_off_the_rooting_boars_of_the_west_fields","quest.secure_the_upper_tunnels_of_the_mossback_warrens",…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Lone Wolf Worries the Bracken Sheep Pasture","… · place.updated {"id":"loc.ashbridge.umland.the_ploughland_belt_west_of_ashbridge_by_the_hollow_oak","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Drive Off the Rooting Boars of the West Fie… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Secure the Upper Tunnels of the Mossback Warrens","turn":6,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.old_ferrymans_landing","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Is Anyone Still Fishing at the Old Ferryman's Landing?","turn":6,"minute":555… · REJECTED quest.detail:schema  · REJECTED person.new:ambient  · time +5 (narration) · memory.recorded {"memory":{"id":"m.t6.m14.ep","turn":6,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"no thank you *i say and go look at the questboard*\"","who":["pc"],"about":["npc.persclerk_wiry"],"witnesses":["pc"]… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.appl…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.persclerk_wiry home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via hud):** Annehmen: A Lone Wolf Worries the Bracken Sheep Pasture
*HUD:* {"steps":[{"step":"quest:quest.a_lone_wolf_worries_the_bracken_sheep_pasture","ok":true}],"looks":null,"problem":null}
*intent:* take the wolf job

**Plan:** []
**Engine lines to narrator:** 1. ACCEPTS — "A Lone Wolf Worries the Bracken Sheep Pasture" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's the lone she-wolf that has been slipping under the pasture fence at the Bracken Sheep Pasture and its tree-fenced edge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Right, the wolf." The clerk had it half-logged before Alaric reached the counter, pen moving in quick strokes. "Bracken pasture, east side. Forty gold."

He pulled a slip from the rack — stiff paper, the Guild's bronze shield and crossed arms stamped in dark green at the top — filled in a line, and pressed the seal into it. The wax went dull green, then caught light and settled.

"The she-wolf's been under the fence three nights running, by the farmer's count. One animal, working alone — that's an old habit, not a young one." He handed the slip across. "Where you find her is your business. The contract cares that she's dealt with, not where."

He took off the spectacles and rubbed one lens on his sleeve.

"Pasture's a few hours' walk east, past the quarry track turning. Ask anyone driving stock which turning for Bracken, they'll know. The slip's your proof when it's done — bring it back here, not to the farmer, and we settle at this desk."

The seal on the paper was still faintly warm. Behind him the mail woman had pulled the boar notice off its nail and was reading it against the light.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.a_lone_wolf_worries_the_bracken_sheep_pasture","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.a_lone_wolf_worries_the_bracken_sheep_pasture","name":"Guild contract slip: A Lone Wolf Worries the Bracken Sheep Pasture","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.a_lone_wolf_worries_the_bracken_sheep_pasture","s":"pc","p":"accepted_contract","o":"A Lone Wolf Worries the Bracken Sheep Pasture","since":{"turn":7,"minute":560},"until":null,"visibil… · knowledge.gained {"who":"npc.persclerk_wiry","about":"f.pc.accepted.quest.a_lone_wolf_worries_the_bracken_sheep_pasture","stance":"knows","source":"witnessed","turn":7,"minute":560} · REJECTED quest.detail:schema  · fact.asserted {"fact":{"id":"f.t7.m16.d4.1","s":"npc.persclerk_wiry","p":"instructs","o":"bring the slip back to the desk, not the farmer, and settle there","since":{"turn":7,"minute":560},"until":null,"visibility":"public","importanc… · fact.asserted {"fact":{"id":"f.t7.m16.d5_2.1","s":"npc.persclerk_wiry","p":"says_route","o":"Bracken pasture a few hours' walk east, past the quarry track turning; ask anyone driving stock which turning for Bracken","since":{"turn":7,… · scene.awareness {"id":"npc.persclerk_wiry","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m16.ep","turn":7,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"Annehmen: A Lone Wolf Worries the Bracken Sheep Pasture\"","who":["pc"],"about":["npc.persclerk_wiry"],"witnesses":[… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"ex…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.persclerk_wiry home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i take the slip and head out east looking for the bracken pasture*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head out to the wolf job

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","quote":"i take the slip and head out east looking for the bracken pasture"}]]
**Engine lines to narrator:** 1. GOES — to the Bracken Sheep Pasture and its tree-fenced edge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The east road out of Ashbridge ran between low field walls still wet in the shade, and the city noise fell behind him in the time it took the morning to warm up. Carts overtook him — hay, then a hurdle of bleating lambs — and the driver of the second one tipped his hat without slowing. Past the quarry track turning the land opened into rough grazing, gorse and old thorn, and a kestrel held still over the verge the whole length of it.

An hour out, the walls gave way to what the notice must have meant by tree-fence: a double line of living trunks, planted close and pleasured into a hedge tall as two men, running green and tight across the country. Sheep bleated somewhere behind it, patient as water.

He found the pasture by its smell before its sight — sheep dung, wet wool — and then a gate of ash poles, latched with rope, and beyond it a wide field going up a shallow slope. Half a hundred ewes scattered across it, chewing. The grass near the gate was cropped to mud.

The fence here was the hedge itself, and along it, a quarter way down the field, a patch of the green stood torn. Bent and split stems, dark dots of droppings pressed into the churn below, and a gap under the lowest growth wide enough for a lean body — pushed through from the outside in, wool snagged and old dung disturbed. Fresh enough that the edges still bent upright. A little further along, a flattened wallow in the long grass where something had lain watching the sheep through the stems.

Closer to the gap, a crow lifted off the hedge and swung around twice, cawing twice, and went away east over open country.

A man was out on the slope with the sheep, leaning on a crook, and he had seen the stranger at his gate. He didn't come down. He stood and watched, dog settling at his knee, and waited to see what Alaric would do.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.persclerk_wiry","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge · place.updated {"id":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","set":{"known":"visited","visited":{"turn":8,"minute":560}}} · time +60 (travel) · REJECTED quest.detail:schema  · REJECTED quest.detail:schema  · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t8.m18.ep","turn":8,"minute":620,"text":"the Bracken Sheep Pasture and its tree-fenced edge: {pc}: \"*i take the slip and head out east looking for the bracken pasture*\"","who":["pc"],"about":[],"witn… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2214,"repaired":false,"deltas":3,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","atName":"the Bracken Sheep Pasture and its tree-fenced edge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside); d0 09:20 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i call up to the shepherd* morning. im here about your wolf, the guild sent me. anything i should know before i have a look at that gap in the hedge
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* talk to the shepherd about the wolf

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The shepherd came down the slope at that, dog pacing him. Up close he was an old man, wind-burnt, wool coat stiff with wear, and the crook was more for leaning than anything else.

"Guild, is it." He looked at the slip once Alaric showed it, nodded at the green seal. "Tam. This is my brother's flock — I mind it for him." The dog sat itself at his heel without being told.

"Three nights now she's come. Not through the hedge, under it — she's dug a scrape on the far side where she squeezes through, same place every time. Clever old thing. Lost a ewe the first night, a lamb the second. Last night she took nothing — just killed one of my hoggs and left it, tore at its flank. Full belly, my brother says, teaching herself she can."

He turned and pointed up the slope with the crook, past the torn patch.

"That gap there. She comes in at dusk, works the upper end where the ground dips, and slips back out before it's fully dark. Sheep are penned at the farmstead tonight — we've a fold there. She'll come for the hedge anyway, I'd wager. She's been here longer than we have."

He scratched the dog's ear.

"Shot at her two nights back with the bow. Missed, and she didn't spook like a young one would — just lay there in the grass and looked at me. That's the whole of it. You want to see the scrape, it's on the outside of that hedge, twenty paces along. I'll not come with you — my knees won't thank me for lying in a hedge all evening."

He glanced at the sky, judging the light.

"It's a fair walk back to Ashbridge from here at dusk. Whatever you mean to do, do it from here."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.tam Tam · scene.entered {"id":"npc.tam","band":null} · fact.asserted {"fact":{"id":"f.npc_tam.occupation.439ac857.t9","s":"npc.tam","p":"occupation","o":"shepherd","since":{"turn":9,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration"… · REJECTED learn:world_rule  · REJECTED learn:world_rule  · fact.asserted {"fact":{"id":"f.t9.m20.d6_5.1","s":"npc.tam","p":"character","o":"sharp judge of the wolf's cunning, stays off his knees","since":{"turn":9,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,… · knowledge.gained {"who":"npc.tam","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":9,"minute":620} · memory.recorded {"memory":{"id":"m.t9.seen.npc.tam","turn":9,"minute":620,"text":"first saw {pc} at the Bracken Sheep Pasture and its tree-fenced edge","who":["npc.tam","pc"],"witnesses":["npc.tam"],"seen":["npc.tam"],"location":"realm.… · memory.recorded {"memory":{"id":"m.t9.m20.ep","turn":9,"minute":620,"text":"the Bracken Sheep Pasture and its tree-fenced edge: {pc}: \"*i call up to the shepherd* morning. im here about your wolf, the guild sent me. anything i should k… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source…
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","atName":"the Bracken Sheep Pasture and its tree-fenced edge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside); d0 10:20 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tam[npc.tam]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** *i thank tam and go have a look at the scrape on the outside of the hedge*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* inspect the wolf's scrape

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"the scrape on the outside of the hedge"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"manner":null,"quote":"*i thank tam and go have a look at the scrape on the outside of the hedge*"}],[{"seq":1,"type":"go","to":{"scene":"the scrape on the outside of the hedge"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"*i thank tam and go have a look at the scrape on the outside of the hedge*"}]]
**Engine lines to narrator:** 1. MOVES — to the scrape on the outside of the hedge, within the Bracken Sheep Pasture and its tree-fenced edge: he stays at the Bracken Sheep Pasture and its tree-fenced edge; no other place is reached by this step.

**Narrator:** The hedge loomed from the outside even taller than it looked within — dark green, woven trunks, a wall of living wood with a shadowed seam at its foot. Twenty paces along, the crow's old droppings marked the spot before the scrape did.

The wolf's scrape was a shallow trench dug under the lowest stems, driven from this side. Packed earth, longer than a man's arm, worn smooth along the bottom where the same body had dragged through night after night. Grey hairs clung to the snagged thorns at the edge, some fresh and some gone grey-brown with rain. A big paw print stood pressed into the mud just short of the gap — four toes, no claw marks to speak of, as long as his hand.

Beyond it, on the field side, the flattened wallow he'd seen from the gate lay in the long grass, and the droppings along the way were dotted and trenched the way a regular path wears. She had been coming and going here a long while. The recent killing and the lack of fear in her were the new things, just as Tam said.

Up close there was a smell too — rank, musky, worked into the stems she'd pushed through. The sheep on the slope had drifted away from this stretch of hedge, feeding with their tails to it but keeping their distance, a tidy empty band of grass along the whole outer line.

No wolf showed itself. The field ran up to a dip in the upper end, exactly where Tam said she worked it, and the morning was bright and getting brighter. Tam watched from by the gate, dog at his knee, and made no move to come closer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t10.m22.ep","turn":10,"minute":620,"text":"the Bracken Sheep Pasture and its tree-fenced edge: {pc}: \"*i thank tam and go have a look at the scrape on the outside of the hedge*\"","who":["pc"],"about"… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1688,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","atName":"the Bracken Sheep Pasture and its tree-fenced edge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside); d0 10:20 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tam[npc.tam]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** *i turn back to tam* ill wait till dusk and lie up near the scrape. is there anywhere to hide here *i ask, looking for a spot*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* set an ambush spot

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Hide." Tam rubbed his nose, considering. "There's the gorse clump on the rise above the scrape — big old patch, taller than a man, thick as thorn at the middle. Twenty-odd paces off the hedge, uphill of it. Been there longer than the fence has." He pointed with the crook. "Ground falls away from it to the dip, so whoever's in it looks down on that whole stretch of hedge. Only trouble is the wind. It's been coming out of the west all morning, and come evening it'll likely still be west — that would put your smell uphill of the scrape, carried away. Wrong wind, and she'll smell you before she's near it."

He thought a moment more.

"There's a drain culvert where the track crosses the bottom of the field — dry this time of year, stone-arched. Shade all day, and stone doesn't hold scent the way gorse does. But it's low, and if she does come past you, she comes past close."

The dog looked up at him, then back at the hedge, ears forward.

"My advice, if you're asking: gorse if you want to see her come in, culvert if you want her to pass you. And lie downwind whatever you pick. Dusk's a good eight hours off. Farmstead's over the rise if you want bread or water before then — mind, if you're still up here at the light going, get yourself settled early and don't stir after. She'll not come while there's man-smell fresh on the ground."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t11.m24.d1.1","s":"npc.tam","p":"describes","o":"a gorse clump on the rise above the scrape as a hiding spot, tall, thick, with a view down on the hedge but wind-dependent","since":{"turn":11,"minute":62… · fact.asserted {"fact":{"id":"f.t11.m24.d2_2.1","s":"npc.tam","p":"describes","o":"a dry stone-arched drain culvert at the track crossing the field's bottom as a close-passing hiding spot","since":{"turn":11,"minute":620},"until":null,… · fact.asserted {"fact":{"id":"f.t11.m24.d3_3.1","s":"npc.tam","p":"advises","o":"lie downwind; she'll not come while man-smell is fresh on the ground","since":{"turn":11,"minute":620},"until":null,"visibility":"public","importance":0.5… · place+ loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (site, parent loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge) · place.updated {"id":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","set":{},"report":{"by":"npc.tam","how":"told","where":"over the rise, where Alaric can get bread or water befor… · fact.asserted {"fact":{"id":"f.t11.m24.d5_4.1","s":"npc.tam","p":"says","o":"dusk is a good eight hours off","since":{"turn":11,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration… · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":620,"text":"the Bracken Sheep Pasture and its tr…
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","atName":"the Bracken Sheep Pasture and its tree-fenced edge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside); d0 10:20 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tam[npc.tam]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** *i nod and thank him, then head over the rise to the farmstead for some bread and water*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* get food at the farmstead

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","relation":"reach","mark":null,"after":null,"guide":null,"alone":true,"quote":"head over the rise to the farmstead for some bread and water"}]]
**Engine lines to narrator:** 1. GOES — to the farmstead over the rise: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The track went over the rise between drystone walls, the sea-sound of the flock fading behind him, and the farmstead appeared the far side — a long low house with a byre attached, smoke standing straight in the windless morning, a woman raking hay in the yard.

She straightened when she saw him coming, shading her eyes. "Guild man, is it? Tam said he'd sent for someone." She wiped her hands on her apron. "Mira. Tam's sister-in-law. You'll have bread and water, aye — you don't need to ask. In the house, out of the sun, and none of this standing at the door business."

She set a dark rye loaf and a jug on the scrubbed table, and a cup. "There's butter too, if you want it. And hear this much while you eat — my husband'll tell you it's a fine clever wolf, and it is, but it's three nights of lost sleep talking. What nobody's said is that it's the *same* gap every time. A beast like that learns. You lie up there tonight and she'll maybe come earlier than she has, or she'll not come at all and try the fold at the farmstead instead. We've sheep in the yard fold tonight as well." She said it plainly, without drama, folding a cloth while she talked.

"Tam's good for his age, but he can't lie eight hours in a hedge. So it's you, is it? Well." She cut him a slice, thick, buttered it unasked. "Eat while it's fresh. And if it comes down to it — my husband will be here, and I'll be here, and there's the dog with Tam. Nobody's expecting you to die in a hedge for forty gold. Kill it clean if you can, but come out of it yourself first."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t26.dark_rye_loaf","name":"dark rye loaf","kind":"resource","stack":true,"qty":1,"unit":"portion","use":"food","fresh_until":3515,"holder":{"loc":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_i… · object.created {"object":{"id":"obj.t26.jug_of_water","name":"jug of water","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farms…
**World events:** entity.updated {"id":"npc.tam","set":{"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge"}} · moved → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise · place.updated {"id":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","set":{"known":"visited","visited":{"turn":12,"minute":620}}} · time +15 (travel) · entity+ npc.mira Mira · scene.entered {"id":"npc.mira","band":null} · fact.asserted {"fact":{"id":"f.npc_mira.occupation.96b9bce2.t12","s":"npc.mira","p":"occupation","o":"farmstead keeper","since":{"turn":12,"minute":635},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m26.d7_2.1","turn":12,"minute":635,"text":"Mira fed {pc} at her table and told him plainly not to die in a hedge for forty gold","who":["npc.mira"],"witnesses":["pc","npc.mira"],"seen":["pc","npc.m… · knowledge.gained {"who":"npc.mira","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":12,"minute":635} · memory.recorded {"memory":{"id":"m.t12.seen.npc.mira","turn":12,"minute":635,"text":"first saw {pc} at the farmstead over the rise","who":["npc.mira","pc"],"witnesses":["npc.mira"],"seen":["npc.mira"],"location":"realm.duskreach","place… · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":635,"text":"the farmstead over the rise: {…
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge (the Bracken Sheep Pasture and its tree-fenced edge < Ashbridge countryside) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 10:20 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Mira[npc.mira]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** *i take the bread and water, eat a little and rest up until its close to dusk*
I take "dark rye loaf" from the ground.
I take "jug of water" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"dark rye loaf\" from the ground.","ok":true},{"step":"draft:I take \"jug of water\" from the ground.","ok":true},{"step":"tab-rest","ok":true}],"looks":null,"problem":null}
*intent:* eat and rest until near dusk

**Plan:** [[{"seq":1,"type":"take","object":"obj.t26.dark_rye_loaf","qty":1,"quote":"I take \"dark rye loaf\" from the ground."},{"seq":2,"type":"take","object":"obj.t26.jug_of_water","qty":1,"quote":"I take \"jug of water\" from the ground."},{"seq":3,"type":"use","object":"obj.t26.dark_rye_loaf","qty":1,"quote":"i take the bread and water, eat a little"},{"seq":4,"type":"activity","kind":"rest","what":null,"minutes":null,"until":"evening","learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"rest up until its close to dusk"}]]
**Engine lines to narrator:** 1. TAKES — dark rye loaf (1 portion) along. / 2. TAKES — jug of water along. / 3. EATS — 1 portion of dark rye loaf; none left. No other meal is eaten or used up. / 4. RESTS until evening — resolved by the engine: 445 minutes pass; it is now Day 1, 18:00 (evening). Recovery booked: nothing to recover (HP, MP and STA are full); tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Mira put another log on the hearth against the cool of evening and went back out to her raking, and the farm wore the day around him. Twice he drifted to sleep in the chair and woke to different sounds — the byre boy whistling at the well, a cart coming up the track with wood, hens arguing over nothing. She brought him out a boiled egg with the heel of the loaf at midday and didn't hover. Her husband was somewhere on the far slopes with the yearlings; she said he'd be in before dark, not long after.

The light came round slowly, the way it does. Shadows leaned east along the yard, the smoke stopped standing straight and began to trail. Somewhere past the rise the flock would be coming down off the high ground, and Tam with it, dog working the flanks.

Mira came in as the sun dropped behind the western hills and lit the inside of the room amber through the door. She banked the fire to embers and set a small lamp on the table, unlit.

"That's the yard fold ready," she said, nodding toward the pen he could see through the window — hurdles up, eleven sheep pressed into it, uneasy in that way sheep get before a thing has happened. "Husband's back. He'll keep the door barred and a horn by him."

She looked at him properly, the same plain look as this morning.

"It's near enough dusk now. Light'll be gone inside the hour, and she'll come in the half-dark if she comes." She turned the unlit lamp once on the table. "Tam's by the gate with the dog already, or will be. And you'll know your own mind better than me — gorse above the scrape, or down in the culvert where she'd have to pass you close. But that's your choosing, Guild man. I'll not tell a man where to lie with that thing about."

Outside, the first birds were going quiet and the wind held steady out of the west, same as it had all day. The rise and the gorse clump waited beyond the last of the walls.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t26.dark_rye_loaf","to":{"entity":"pc"}} · object.moved {"id":"obj.t26.jug_of_water","to":{"entity":"pc"}} · object.consumed {"id":"obj.t26.dark_rye_loaf","by":"pc"} · object.created {"object":{"id":"obj.t28.boiled_egg","name":"boiled egg","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3960,"holder":{"loc":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_f…
**World events:** time +445 (rest) · REJECTED quest.detail:schema  · scene.entered {"id":"npc.tam","band":null} · entity.updated {"id":"npc.tam","set":{"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise"}} · fact.asserted {"fact":{"id":"f.t13.m28.d5_2.1","s":"npc.mira","p":"leaves_the_choice_to_alaric","o":"will not tell a man where to lie while the wolf is about","since":{"turn":13,"minute":1080},"until":null,"visibility":"public","impor… · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":1080,"text":"the farmstead over the rise: {pc}: \"*i take the bread and water, eat a little and rest up until its close to dusk* I take \"dark rye loaf\" from the ground.… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3727,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 10:35 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** *i thank mira and head back over the rise to the gorse clump above the scrape, settling in downwind well before dark*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* set up the ambush in the gorse

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"the gorse clump above the scrape"},"quote":"head back over the rise to the gorse clump above the scrape"},{"seq":2,"type":"activity","kind":"wait","what":"settling in downwind at the gorse clump, watching for the wolf","minutes":null,"until":"dark","quote":"settling in downwind well before dark"}],[{"seq":1,"type":"go","to":{"scene":"the gorse clump above the scrape"},"quote":"head back over the rise to the gorse clump above the scrape"},{"seq":2,"type":"activity","kind":"wait","what":"settling in downwind at the gorse clump, watching for the wolf","minutes":null,"until":"night","quote":"settling in downwind well before dark"}]]
**Engine lines to narrator:** 1. MOVES — to the gorse clump above the scrape, within the farmstead over the rise: he stays at the farmstead over the rise; no other place is reached by this step. / 2. WAITS settling in downwind at the gorse clump, watching for the wolf until nightfall — resolved by the engine: 240 minutes pass; it is now Day 1, 22:00 (night). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The gorse took him in. He'd looked at it from the outside all morning, but once he worked his way into the gap at its middle it was a room of its own — old grey stems creaking against each other in the wind, the ground beneath soft with years of fallen needles, the view exactly as Tam had said: the whole stretch of hedge laid out below, the scrape a pale patch against the darker grass, the gap in the fence just visible where the wood gave way. Twenty paces off and higher. He could hear the sheep on the far side of the pasture, restless.

The wind came out of the west and went past him, over the rise, carrying his smell up and away from the hedge. Downwind and uphill. He settled the dagger loose, took the weight off his knees against a root, and let the dusk gather.

Below, the light went out of the field slowly. The hedge turned from green to grey to a black hedge against blacker ground. A shape by the gate in the last light — Tam, wool coat, crook planted, the dog a dark smear beside him — took his place and did not move again. The first stars showed through the moving gorse. An owl called once from the trees beyond the fence and got no answer.

He waited through the whole of it. Hours, judged by the stars turning. The cold came up out of the ground into his knees and his back stiffened by degrees; twice he shifted the smallest amount the noise would allow, needle-litter taking each movement without a sound. Once, far off to the east, something heavy moved in the trees — a crack of a branch, then nothing, an owl again. The sheep quieted around midnight and stayed quiet.

Nothing came to the scrape by the time the moon had cleared the eastern hills. The hedge held its gap, the wind held west, and the night lay out below him whole and silent, with the yard fold and its eleven sheep the only thing anywhere breathing loudly enough to hear.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** pulse.pause {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","turn":14} · time +240 (wait) · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":1320,"text":"the farmstead over the rise: {pc}: \"*i thank mira and head back over the rise to the gorse clump above the scrape, settling in downwind well before dark*\""… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":687,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 18:00 → d0 22:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** *i slip down from the gorse and move quiet along the walls toward the yard fold — the sheep going silent smells wrong, shed check the fold*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* check the yard fold before the wolf hits it

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the yard fold"},"relation":"reach","manner":{"kind":"stealth","scope":"action"},"quote":"i slip down from the gorse and move quiet along the walls toward the yard fold"}]]
**Engine lines to narrator:** 1. MOVES — to the yard fold, within the farmstead over the rise: he stays at the farmstead over the rise; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The gorse let him out as quietly as it had taken him in. He kept to the shadow of the walls, boots finding the grass verge where the stones met the ground, and the farmstead came up slowly out of the dark — house black against the field, the lamp not yet lit, the yard fold a hurdle-edged shape just inside the yard.

The sheep were not silent.

They were on their feet, packed hard against the far hurdles, and the sound they made was worse than bleating — a low, steady thrum of discomfort, hooves shifting in a rhythm that had no rest in it. A smell came off the fold on the still air that wasn't dung.

The dog. It should have been at the gate with Tam. The gate was shut, Tam nowhere on the near side of the yard, and from somewhere beyond the rise came one sharp bark, then another, thin and distant — Tam's dog, working at something out in the pasture dark.

Then, close. Under the smell of the fold, under the hay and the wool, something else on the night air from the direction of the culvert and the field's bottom — faint, but there. A wet, moved-through smell of musk and old blood.

The nearest hurdle of the yard fold stood between him and the pen, and the shadow along the byre wall ran right down to within ten paces of it. Inside the fold the eleven sheep stood staring at the far corner of their pen, all together, all at once, as if the darkness there had a shape they could see and he could not.

From the house, silence. Either the barred door held Mira and her husband behind it as promised — or they had not heard yet.

The bark came again, farther off now, moving east.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of Mira (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":14,"success":true,"note":null,"by":"engine","what":"local stealth","at":"loc.ashbridge.umland.the_bracken_sheep…
**World events:** thread.set {"thread":{"id":"thread.t15.1","text":"A wet scent of musk and old blood drifts from the direction of the culvert and the field's bottom, while Tam's dog works something east in the pasture dark","kind":"sign","status":"… · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"npc.mira","level":"unaware"} · scene.awareness {"id":"npc.tam","level":"unaware"} · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":1320,"text":"the farmstead over the rise: {pc}: \"*i slip down from the gorse and move quiet along the walls toward the yard fold — the sheep going silent smells wrong, s… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1752,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["LOCAL STEALTH — the farmstead over the rise: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d0 22:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** *i press into the byre wall shadow and move slow with my dagger out, closing on the fold to see what the sheep are staring at
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* stalker check the fold corner

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fold, where the sheep are staring"},"relation":"approach","manner":{"kind":"stealth","scope":"action"},"quote":"i press into the byre wall shadow and move slow with my dagger out, closing on the fold to see what the sheep are staring at"}]]
**Engine lines to narrator:** 1. MOVES — to the fold, where the sheep are staring, within the farmstead over the rise: he stays at the farmstead over the rise; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The byre wall took his weight and gave him his shadow. He went along it one slow stride at a time, dagger held low against his thigh, and the fold's smell grew thick as he came — dung and wool and the sharper reek underneath it, the same musk that hung over the field's bottom. Old here, but not only old.

Ten paces out he could see the far corner the sheep had their eyes on.

The hurdle there was pushed. Not broken — dragged, its foot shifted a hand's width out of true, the gap beneath it widened to something a lean animal could squeeze under. Dark graff on the grass on the outside of it, where a body had laid along the hurdles working at the wood with its teeth. The sheep stood six feet from it in a knot, none of them grazing, none of them bleating, and the hole breathed cold night air into the pen at every stir of the wind.

She'd been here already. Tonight, by the wet of the mark — and gone through to the other side or turned back, because no sheep lay dead and the pen still held its eleven.

Then the smell changed.

The musk on the air sharpened, came fresh and moving, from the culvert side — the field's bottom, the gap in the fence, coming up along the hedge line toward the yard. A grey shape detached itself from the black of the hedge, low to the ground, ears forward, and stopped.

The she-wolf stood at the yard's open end, forty paces off, head swinging from the fold to the byre wall to him. She had his wind — or had none of it, the west still carrying him away — and she stood working it out, one paw lifted, hackles rough along her neck. Behind him the sheep pressed against their hurdles in one long shudder of hooves.

She lowered her head and came on, slow, angling to keep the fold between herself and him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of Mira (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":98,"success":false,"note":null,"by":"engine","what":"local stealth","at":"loc.ashbridge.umland.the_bracken_shee…
**World events:** entity+ mon.cwshe_wolf_bracken low grey wolf, ears forward, hackles rou cw.she_wo… · scene.entered {"id":"mon.cwshe_wolf_bracken","band":null} · entity.updated {"id":"mon.cwshe_wolf_bracken","set":{"habitat":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","life_stage":"adult","population":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fen… · entity.updated {"id":"mon.cwshe_wolf_bracken","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":… · scene.position {"id":"mon.cwshe_wolf_bracken","band":"MEDIUM","cover":"none"} · fact.asserted {"fact":{"id":"f.t16.m34.d3_3.1","s":"mon.cwshe_wolf_bracken","p":"works","o":"the Bracken Sheep Pasture fold, pushing in the hurdle foot to reach the sheep","since":{"turn":16,"minute":1320},"until":null,"visibility":"p… · thread.set {"thread":{"id":"thread.t15.1","text":"The she-wolf returned tonight: the fold hurdle was dragged a hand's width out of true with fresh gnaw-marks, but no sheep taken; the pen still holds eleven","kind":"sign","status":"… · scene.concealed {"ids":[]} · scene.awareness {"id":"npc.mira","level":"aware"} · scene.awareness {"id":"npc.tam","level":"suspicious"} · scene.awareness {"id":"mon.cwshe_wolf_bracken","level":"suspicious"} · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":1320,"text":"the farmstead over the rise: {pc}: \"…
**Corrections:** ["LOCAL STEALTH — the farmstead over the rise: FAILURE; use the engine observer awareness. Detection alone is not an attack. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d0 22:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** *i cut at her as she slips past the fold*
*HUD:* {"steps":[{"step":"minor=move:closer","ok":true},{"step":"action:skill:rogue.razor_cut","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:rogue.razor_cut","aim:mon.cwshe_wolf_bracken"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:rogue.razor_cut","ok":true},{"step":"aim:mon.cwshe_wolf_bracken","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Grey She-Wolf A is …
*intent:* close in and razor cut the wolf

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cwshe_wolf_bracken","sprint":null},{"seq":2,"type":"use_skill","skill":"rogue.razor_cut","target":"mon.cwshe_wolf_bracken","quote":"i cut at her as she slips past the fold"}]]
**Engine lines to narrator:** 

**Narrator:** She came fast. Two bounds dropped her the last of the distance, the fold between them shrinking to nothing, and her head was already dropping to the lunge when his blade crossed it.

The Razor Cut opened her up where the neck met the shoulder — one clean line of it, deep the length of his hand. She was past him before the blood showed, stumbling against the byre wall with a sound half growl half cough, and then the wall wasn't holding her up anymore. She went down on the grass, kicked once, twice, and stopped.

Silence came back to the yard in pieces. The sheep's hooves first, uncertain, then their breathing, then the ordinary small sounds of a night that had stopped paying attention to them.

She lay along the wall in the starlight, grey flank stilling, the dark running wide under her. She was the hedge-wolf — the same low shape, the same forward ears, hackles rough even now — the one that had worked the gap and learned and come back, and she was done.

Something wet touched his knuckles and was gone. The pelt, the two fangs — whatever takes a kill had claimed its share before her blood had cooled, and the rest of her lay plain under the stars.

Out east, past the rise, the dog was still barking — closer now, coming back, Tam's voice a far-off halloo with it. And in the house, a shutter thumped; the lamp came up in the window, yellow, and a shadow moved across it.

The hurdle at the far corner of the fold stood pushed out of true, breathing its cold hole of night air into the pen. But the pen held its eleven, and the wolf that had come for them was dead in the grass at his boots.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t17","phase":"ACTIVE","round":0,"order":["mon.cwshe_wolf_bracken","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.cwshe_wolf_bracken","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Grey She-Wolf A 60)"} · skill.progress {"id":"pc","skill":"rogue.razor_cut","name":"Razor Cut","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t17","key":"fight:enc.t17:rogue.razor_cut"} · encounter.ended {"id":"enc.t17","summary":{"defeated":["mon.cwshe_wolf_bracken"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.razor_cut","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":1… · object.created {"object":{"id":"obj.loot.grey_she_wolf.pelt.f","name":"F-Rank Grey She-wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":17,"how":"loot","… · object.created {"object":{"id":"obj.loot.grey_she_wolf.fang.f","name":"F-Rank Grey She-wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":17,"how":"loot","…
**World events:** scene.awareness {"id":"mon.cwshe_wolf_bracken","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.cwshe_wolf_bracken.status.t17","s":"mon.cwshe_wolf_bracken","p":"status","o":"dead","since":{"turn":17,"minute":1320},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.cwshe_wolf_bracken.status.t17","stance":"knows","source":"witnessed","turn":17,"minute":1320} · knowledge.gained {"who":"npc.mira","about":"f.mon.cwshe_wolf_bracken.status.t17","stance":"knows","source":"witnessed","turn":17,"minute":1320} · knowledge.gained {"who":"npc.tam","about":"f.mon.cwshe_wolf_bracken.status.t17","stance":"knows","source":"witnessed","turn":17,"minute":1320} · entity.updated {"id":"npc.mira","set":{"wary":{"turn":17,"minute":1320,"encounter":"enc.t17"}}} · entity.updated {"id":"npc.tam","set":{"wary":{"turn":17,"minute":1320,"encounter":"enc.t17"}}} · memory.recorded {"memory":{"id":"m.enc.t17","turn":17,"minute":1320,"text":"Fight at the farmstead over the rise: {pc} (Razor Cut) vs the low grey wolf, ears forward, hackles rou — killed.","who":["pc","mon.cwshe_wolf_bracken"],"witness… · entity.updated {"id":"mon.cwshe_wolf_bracken","set":{"looted":"enc.t17"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1277,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d0 22:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken dead]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via mixed):** *i take the egg and lean on the hurdle, catching my breath as the dog comes back up the rise with Tam*
I take "boiled egg" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"boiled egg\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* take the egg, meet Tam

**Plan:** [[{"seq":1,"type":"take","object":"obj.t28.boiled_egg","qty":1,"quote":"i take the egg"}]]
**Engine lines to narrator:** 1. TAKES — boiled egg (1 portion) along.

**Narrator:** The egg went into the pouch with the pelt and the fangs, and he put his back against the hurdle and let the night hold him up for a moment. His own breath came loud to him after the quiet of the fight. The sheep had begun to shift, settling in ones and twos, and the smell of the fold was only dung and wool again.

The barking topped the rise and came down the near slope at a run — a lean black-and-tan dog, then old Tam behind it, crook in hand, coat flying open, shouting something at the dog that lost its shape over the distance.

The dog reached the yard first, checked itself at the dead wolf, and went stiff-legged around the body, nose out, hackles up, working the smell without touching it. Tam came after, slower the last ten steps, and stopped at the edge of the lamplight spilling from the house.

He looked at the wolf a long time. Then at the pushed hurdle, the graff on the wood. Then at Alaric, and the crook came down out of the crook of his arm to rest on the grass, point first.

"Well," he said. Not warm. Not cold either — an old man weighing a thing and finding it heavier than he'd set it down at dusk. "So she came to the fold after all, and the fold had a stranger in it." He crouched, careful of his knees, and put a thumb along the cut in her neck, close to the fangs. His eyes went up to Alaric's face over her body.

"Clean as a butcher's stroke. That'll be her, right enough — same low bitch that's been schooling my fence a month." He straightened, slower than he went down, and the dog pressed against his leg, still watching the wolf. "Eleven sheep still standing. Huh."

The house door opened, lamplight laying long across the yard, and Mira came out with her shawl half over her shoulders, her husband a step behind her with the lamp raised.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t28.boiled_egg","to":{"entity":"pc"}}
**World events:** entity+ mon.cdogbracken tam's dog, stiff-legged and wary around  c.dog.bra… · scene.entered {"id":"mon.cdogbracken","band":null} · entity.updated {"id":"mon.cdogbracken","set":{"habitat":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge","life_stage":"adult"}} · entity.updated {"id":"mon.cdogbracken","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage_… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t18.m38.d3_2.1","s":"npc.tam","p":"voice","o":"deliberate, weighing speech; measures a thing before trusting it","since":{"turn":18,"minute":1320},"until":null,"visibility":"public","importance":0.5,"har… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t18.m38.d4_3.1","turn":18,"minute":1320,"text":"Tam examined the she-wolf's clean killing stroke and weighed the stranger who stood over it at the fold","who":["npc.tam"],"witnesses":["pc","npc.tam"],"… · memory.recorded {"memory":{"id":"m.t18.m38.ep","turn":18,"minute":1320,"text":"the farmstead over the rise: {pc}: \"*i take the egg and lean on the hurdle, catching my breath as the dog comes back up the rise with Tam* I take \"boiled e… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0…
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d0 22:00; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken dead]","tam's dog, stiff-legged and wary around *[mon.cdogbracken]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** *i wipe my dagger on the grass and nod at the wolf* thats her. she worked the hurdle but the pen held
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* report the kill to Tam

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The graff came off the blade in one wipe and he nodded at the body. Tam's eyes followed the nod, then went back to him.

"Aye. She worked it, right enough." He hooked the hurdle back into true with his boot heel and pressed it home, the dog nosing at the fresh wood-teeth marks over his arm. "Month she's been schooling that fence down at Bracken. Never once took a sheep inside — no, she'd lie off and pull one out, or take them in the bottom field where the ground's her friend. This is new, her trying a pen." He rubbed his thumb along the gnawed wood and shook his head slowly. "New, and I don't care for the why of it. Hungry, maybe. Hungry things get bold."

"Lor, it's your supper." Mira had crossed the yard without him hearing her, shawl clutched at her throat, and she was looking not at the wolf but at him — at the dagger, the grass-wiped hand, the way he stood against the hurdle. "You laid down in the gorse above the scrape, didn't you. I told you not to die in a hedge for forty gold, and you went and —" She stopped herself, blew out a breath, and looked at the wolf instead. Her husband came up beside her with the lamp, and the light made long shadows of all of them across the fold.

"Held the pen, did you." Tam said it flat, weighing it again, the way he'd said it before. He crouched by the wolf once more, put both hands under the grey flank, and grunted as he lifted — heavy, the dog dancing back out of the way. "Well then. Come in out of the dark, all of you. There's a fire, and there's broth still over it if it's gone cold." He got his eight sheep-fingers under the body and carried her toward the yard's edge, head hanging, where the fold ended and the dark field began.

Mira lingered. "Alive," she said quietly, to him, like finishing something she'd said at her table that morning. "Good."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t15.1","text":"The she-wolf returned tonight: the fold hurdle was dragged a hand's width out of true with fresh gnaw-marks, but no sheep taken; the pen still holds eleven","kind":"sign","status":"… · memory.recorded {"memory":{"id":"m.t19.m40.ep","turn":19,"minute":1320,"text":"the farmstead over the rise: {pc}: \"*i wipe my dagger on the grass and nod at the wolf* thats her. she worked the hurdle but the pen held\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":19,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1530,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d0 22:00; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken dead]","tam's dog, stiff-legged and wary around *[mon.cdogbracken]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** *i follow Tam toward the fire* thanks. a bite and a warm fire is more than i expected tonight
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the offer of broth and fire

**Plan:** [[{"seq":1,"type":"go","guide":"npc.tam","to":{"scene":"the fire"},"quote":"i follow Tam toward the fire"}]]
**Engine lines to narrator:** 1. MOVES — to the fire, within the farmstead over the rise: he stays at the farmstead over the rise; no other place is reached by this step.

**Narrator:** The fire was in the hearth just inside the house door, not a yard fire — Mira's doing, a fire someone meant to sit at. Tam laid the wolf down by the yard wall first, "for morning, and better light," and the dog stood over it a while before leaving it.

Inside, the room was small and warm, broth-smelling, the table scarred pale with use. Tam set his crook behind the door and lowered himself into his chair by the fire like a man folding up a difficult tool. Mira ladled broth without asking anyone anything, and the bowl landed in front of him still steaming, bread beside it, a heel of good dark loaf with a knife laid across it.

"More than you expected," she said, not quite an echo and not quite not one. She took the bench opposite with her own bowl. Her husband had come in behind them and stood at her shoulder a moment before sitting, and the dog came in last, did a full circle by the hearth, and lay with its chin on its paws, one eye on the door.

Tam ate a little, watching the fire. Then he said, to the room more than to anyone, "Man with a clean stroke on a she-wolf in the dark, and no name offered." He turned his head. "Tam's mine. That's my sister-in-law. If you're staying to the fire, a man's name goes well with broth."

Mira made a small sound at him — halfway between a laugh and a scold. "Leave him be. He was in the gorse from dusk till now for us; he can eat without an inquest." But she looked across the table too, waiting, the same as her husband, and the dog's ear tipped toward him as if it had followed the whole exchange.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · REJECTED person.new:ambient  · REJECTED fact:anchor_scope  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t20.m42.d5.1","turn":20,"minute":1320,"text":"Tam names the clean stroke on the she-wolf in the dark and asks the man's name over broth","who":["npc.tam","npc.mira"],"witnesses":["pc","npc.tam","npc.mi… · memory.recorded {"memory":{"id":"m.t20.m42.d6_2.1","turn":20,"minute":1320,"text":"Mira defends the stranger from Tam's inquest while setting a meal before him","who":["npc.mira"],"witnesses":["pc","npc.mira"],"seen":["pc","npc.mira"],"… · thread.set {"thread":{"id":"thread.t20.1","text":"Tam and Mira both wait for Alaric to give his name over the meal","kind":"request","status":"open","since":{"turn":20,"minute":1320},"updated":{"turn":20,"minute":1320},"source":{"k… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t20.m42.ep","turn":20,"minute":1320,"text":"the farmstead over the rise: {pc}: \"*i follow Tam toward the fire* thanks. a bite and a warm fire is more than i expected tonight\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":20,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3549,"repaired":false,"deltas":8,"rejected":5}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d0 22:00; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken dead]","tam's dog, stiff-legged and wary around *[mon.cdogbracken]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** alaric *i say between spoonfuls* thats my name
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* give his name over the meal

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Alaric." Tam tried the name once, turning it over like a stone that might be flint. He nodded slowly, and whatever he was weighing seemed to settle somewhere short of heavy. "Well then, Alaric. You eat like a man who's earned his supper."

Mira laughed at that, short and quiet, and got up to fetch the jug. She poured something thin and pale into a cup and set it by his bowl — small beer, more sour than not, cold and good going down. "From the yard," she said, by way of apology or not at all. "We don't stand on much here."

"Forty gold says otherwise," Tam said, tearing bread. He chewed, watching the fire a while, then looked over the rim of his bowl. "Guild work, is it? That wolf. Forty gold of Guild work."

"Mira made a small motion with her hand — half a shush, half a shrug — and kept eating. She had said it plainly enough at her table that morning; it was no secret in this kitchen.

"Only," Tam went on, and the old weighing came back into his voice, "there's a right way and a wrong way to carry that to Ashbridge at night, with a dead she-wolf lying at my yard wall and her pack knowing she's not come home. Whatever you do with her," he nodded toward the door, the dark, the body, "don't do it tonight on an empty stomach and a full dark." He pointed the bread at the hearth corner. "Bench by the fire's yours if you want it. Mind the dog — she's a bed-hog."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t44.cup_of_small_beer","name":"cup of small beer","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge…
**World events:** REJECTED learn:world_rule  · REJECTED learn:world_rule  · REJECTED fact:anchor_scope  · fact.asserted {"fact":{"id":"f.t21.m44.d5_3.1","s":"npc.tam","p":"interest","o":"advises resting and eating before carrying the wolf's body to Ashbridge at night","since":{"turn":21,"minute":1320},"until":null,"visibility":"public","i… · thread.set {"thread":{"id":"thread.t20.1","text":"Tam and Mira both wait for Alaric to give his name over the meal","kind":"request","status":"resolved","since":{"turn":20,"minute":1320},"updated":{"turn":21,"minute":1320},"source"… · memory.recorded {"memory":{"id":"m.t21.m44.ep","turn":21,"minute":1320,"text":"the farmstead over the rise: {pc}: \"alaric *i say between spoonfuls* thats my name\"","who":["pc"],"about":["npc.mira","npc.tam","mon.cdogbracken"],"witness… · pulse.outcome {"v":2,"turn":21,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2408,"repaired":false,"deltas":6,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d0 22:00; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Mira[npc.mira]","Tam[npc.tam]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken dead]","tam's dog, stiff-legged and wary around *[mon.cdogbracken]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** a bench by the fire suits me fine *i say, taking the beer and settling in for the night*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the bench and rest

**Plan:** [[{"seq":1,"type":"take","object":"obj.t44.cup_of_small_beer","qty":1,"quote":"taking the beer"},{"seq":2,"type":"activity","kind":"sleep","what":"on the bench by the fire","minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"settling in for the night"}]]
**Engine lines to narrator:** 1. TAKES — cup of small beer along. / 2. SLEEPS on the bench by the fire until morning — resolved by the engine: 600 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: STA 95→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The bench was hard and the fire was not, and the small beer went down warm-ish in his cup. Mira banked the hearth before she left the room — pulled the glowing logs toward the stone, set the kettle near — and the house settled around him by degrees: the dog's slow breathing, the tick of cooling thatch, once, far off, a fox screaming and then not.

He slept.

The fire woke him before anything else — red light through the lash of his eyes, the smell of the hearth gone to embers and then, gradually, to butter and porridge. His limbs felt owned again, the ache of the long gorse-stillness worked out of them; when he stretched, his shoulder gave one clean crack and nothing after it.

The dog was beside the bench, chin on the edge, and it thumped its tail once against the floor when he moved — a bed-hog's apology for nothing.

Tam was already up and gone out; through the window, in the early light, his voice carried thin and low, talking to sheep. Sounds of a crook, a gate. By the door, in the better light that came under it, the grey shape of the she-wolf lay where he'd left her, and the dog's ears had been watching it all night, or so its turned head suggested.

Mira came in from the pantry with a bowl, saw him sitting up, and didn't startle. "Morning to you. Porridge if you want it — and Tam's been out an hour already counting everything with legs." She set the bowl down, then stood a moment, hands in her apron, glancing once at the window, the rise beyond it, the road to Ashbridge that the morning had made plain again.

"There's bread to carry, if you're carrying on today," she said, and left it at that.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t44.cup_of_small_beer","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +600 (sleep) · REJECTED answer:schema  · REJECTED time:time_authority  · REJECTED recover:engine_recovery  · scene.left {"id":"npc.tam"} · entity.updated {"id":"npc.tam","set":{"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","away":{"where":null,"since":1920}}} · REJECTED fact:anchor_absent  · REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t22.m46.ep","turn":22,"minute":1920,"text":"the farmstead over the rise: {pc}: \"a bench by the fire suits me fine *i say, taking the beer and settling in for the night*\"","who":["pc"],"about":["npc.m… · pulse.outcome {"v":2,"turn":22,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1917,"repaired":false,"deltas":6,"rejected":5}
**Corrections:** ["No price was recorded for porridge (the reply's words do not carry this price (pricing_unknown)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Mira named no binding total for porridge. If Mira means to sell them, Mira says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d0 22:00 → d1 08:00; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Mira[npc.mira]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken dead]","tam's dog, stiff-legged and wary around *[mon.cdogbracken]"]
**Player's next observation:** engine flagged that no total was named for the porridge

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** porridge sounds good *i say, sitting up* what do i owe you for it and the night on the bench?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask the price and eat porridge

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Mira stopped with the ladle in the porridge pot and looked at him the way a woman looks at a fool who has offered her money for bread in her own kitchen.

"Owe me." She said it flat, then huffed something that was almost a laugh. "You killed the wolf that's been emptying my husband's brother's fold for three nights. There's no sum on that, and there's none on a bench and a bowl besides." She stirred, tapped the ladle on the pot's rim, and filled his bowl full past polite. "Eat. You'll shame me weighing out copper for porridge."

She set it before him with a jug of milk alongside, then sat across with her own and cut a wedge of the dark loaf for the middle of the table.

"Tam's out with the flock. He'll be in when he's counted what's counted." She blew on her spoon. "The road to Ashbridge's dry today, if you're for the Guild with your slip. It's a fair walk — you'd make it by midday easy, with the light."

Out the window, the dog had gone stiff at the yard edge, nose toward the wolf lying grey at the wall, and thought better of whatever it had been about, and came back to its spot by the door. The morning outside was bright and ordinary — smoke from the chimney standing straight, a cart somewhere far off on the road, sheep noise from over the rise.

Mira ate, watching him less than she watched the window. "Bread for the road, I said, and I meant it. There's a cloth of it on the board by the door when you want it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t48.bowl_of_porridge","name":"bowl of porridge","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":4800,"holder":{"entity":"npc.mira"},"marks":[],"for_quests":[],"source"… · object.moved {"id":"obj.t48.bowl_of_porridge","to":{"entity":"pc"}} · object.created {"object":{"id":"obj.t48.cloth_of_dark_bread","name":"cloth of dark bread","kind":"item","stack":false,"qty":1,"unit":"cloth","use":"food","fresh_until":4800,"holder":{"loc":"loc.ashbridge.umland.the_bracken_sheep_pastur…
**World events:** REJECTED object.new:pc_inventory  · fact.asserted {"fact":{"id":"f.t23.m48.d7.1","s":"npc.mira","p":"refuses","o":"any payment from Alaric for porridge, milk or a night's bench","since":{"turn":23,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard"… · fact.asserted {"fact":{"id":"f.t23.m48.d8_2.1","s":"npc.mira","p":"says","o":"the road to Ashbridge is dry today and an easy walk, making it by midday","since":{"turn":23,"minute":1920},"until":null,"visibility":"public","importance":… · fact.asserted {"fact":{"id":"f.t23.m48.d9_3.1","s":"npc.mira","p":"agenda","o":"watching the window and the dog more than her guest","since":{"turn":23,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t23.m48.d10_4.1","turn":23,"minute":1920,"text":"Mira would take no coin for the wolf-work, porridge or bench, and filled his bowl full past polite","who":["npc.mira"],"witnesses":["pc","npc.mira"],"se… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t23.m48.ep","turn":23,"minute":1930,"text":"the farmstead over the rise: {pc}: \"porridge sounds good *i say, sitting up* what do i owe you for it and the night on the bench?\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":23,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places…
**Turn end:** {"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","atName":"the farmstead over the rise","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge); d1 08:00 → d1 08:10; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Mira[npc.mira]","low grey wolf, ears forward, hackles rou*[mon.cwshe_wolf_bracken dead]","tam's dog, stiff-legged and wary around *[mon.cdogbracken]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via mixed):** thanks for the food and the bed *i say, taking the bread* ill not shame you with copper then. im off to ashbridge
I take "cloth of dark bread" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"cloth of dark bread\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* take the bread and say goodbye

**Plan:** [[{"seq":1,"type":"take","object":"obj.t48.cloth_of_dark_bread","qty":1,"quote":"taking the bread"},{"seq":2,"type":"go","to":"loc.ashbridge","quote":"im off to ashbridge"}]]
**Engine lines to narrator:** 1. TAKES — cloth of dark bread (1 cloth) along. / 2. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Mira wrapped the bread in the cloth herself when his knot proved worse than hers, and pushed it into his hand. "Mind the road, and mind Tam's advice into the bargain — the Guild can wait an hour for a man who eats." She saw him as far as the gate and no farther, and the last he had of her was a hand raised at the window and the dog's head out around the door frame, watching him go the way dogs watch a thing that once came back.

The road ran downhill from the farmstead and then simply ran: hedged lanes, a man leading a pony with panniers, two children driving geese to the margins, the morning warming as he walked. Somewhere behind him the sheep noise faded; somewhere ahead a smith's hammer started up, stopped, started again, like the town clearing its throat.

Ashbridge announced itself long before he saw it — carts thickening on the road, a wheelwright's yard, then the walls, grey and patched and practical, with watchtowers squared along them and spears moving on the walk. The gate stood open under its horn-mounted bracket, guards bored and awake in the way of men who were bored because nothing had happened, and they took the traffic in without a second look at him. Straw, sewage, woodsmoke, fish from somewhere — the smells of a working morning.

The stone bridge was the middle of things. A blackened old beam was set into the parapet, dark as if it had been burned and shipped there, and a carter coming over with a load of hurdles touched it with two fingers without slowing or looking — a habit worn smooth, like the stone under his hand. Voices under the arch carried; water ran loud and green below.

The Guild hall sat a street off the bridge, easy to find by the queue of unmounted shields by its door and the notice board thick with slips. Inside, the morning business was on: the smell of wax and leather, a wall of contracts, two Rangers arguing quietly over a map, someone's borrowed whetstone rasping behind the counter.

At the front desk, a wiry older clerk looked up from a ledger, took Alaric's measure in one pass — boots, dust, the dagger, the man — and set his pen down.

"Well," the clerk said. "Whatever you are, you're before the midday crowd. What's your …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t48.cloth_of_dark_bread","to":{"entity":"pc"}}
**World events:** entity.updated {"id":"npc.mira","set":{"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise"}} · entity.updated {"id":"mon.cdogbracken","set":{"left":{"at":"loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise","minute":1930,"turn":24,"leg":false}}} · moved → loc.ashbridge · time +60 (travel) · scene.entered {"id":"npc.persclerk_wiry","band":null} · entity.updated {"id":"npc.persclerk_wiry","set":{"at":"loc.ashbridge"}} · memory.recorded {"memory":{"id":"m.t24.m50.ep","turn":24,"minute":1990,"text":"Ashbridge: {pc}: \"thanks for the food and the bed *i say, taking the bread* ill not shame you with copper then. im off to ashbridge I take \"cloth of dark b… · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1661,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_bracken_sheep_pasture_and_its_tree_fenced_edge.the_farmstead_over_the_rise (the farmstead over the rise < the Bracken Sheep Pasture and its tree-fenced edge) → loc.ashbridge (Ashbridge < Duskreach); d1 08:10 → d1 09:10; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["guild clerk[npc.persclerk_wiry home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** *i walk up to the counter* morning. im here to register as an adventurer — and ive a wolf kill to turn in for that sheep contract
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register and turn in the wolf job

**Plan:** [[{"seq":1,"type":"guild.register","quote":"im here to register as an adventurer"},{"seq":2,"type":"quest.turn_in","quest":"quest.a_lone_wolf_worries_the_bracken_sheep_pasture","partial":null,"quote":"ive a wolf kill to turn in for that sheep contract"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk's eyebrows went up over his spectacles.

"Register." He said it back like a word in a foreign tongue. "You stood at this counter yesterday morning and registered. You've a plate in your pouch with your name and my hall on it, or I'll eat the ledger." He was already reaching, not unkindly. "But the wolf business — that I'll take."

He held out an ink-stained hand for the slip, and when it came, turned it to the light and ran his thumb over the seal. The Guild's stamp showed READY, and the desk ledger got a short entry, the pen scratching twice.

"One grown she-wolf, taken at the Bracken pasture. Right, then." He looked past Alaric's shoulder briefly, at the pelt and the fangs where they showed at the pouch's mouth — a tradesman's glance, weighing, not admiring. "Contract wants no trophies, but the broker'll give you honest coin for those, if you're minded to sell. Desk to your left when we're done."

He turned the slip once more, and with a small practiced motion and the seal-stamp from the counter's edge, closed the contract — the READY line crossed to something final, the whole thing making a soft crunch of wax.

"Forty gold against it." He counted it out of the drawer in even stacks on the counter's worn wood, and pushed them across. "Paid by the Guild, not the farmer — the farmer paid the Guild, that's the way of it, so don't let anyone tell you he owes you a drink besides." A ghost of a smile there. "That's your first closed contract, if I've my reckoning. Two days old to the trade and a wolf to your name. Duskreach manners, they must've made you quick."

Behind him, one of the map Rangers had stopped arguing to listen, and gone back to it. Somewhere in the hall a door thumped; the queue at the second counter shuffled a foot closer.

The clerk slid the ledger around to face himself again and dipped his pen. "Anything else at this desk, or are you off to spend it badly?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · REJECTED fact:guild_canon  · REJECTED fact:engine_owned_fact  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t25.m52.d4.1","turn":25,"minute":1990,"text":"pleased and a little amused by the green recruit closing his first contract","who":["npc.persclerk_wiry"],"witnesses":["pc","npc.persclerk_wiry"],"seen":["… · thread.set {"thread":{"id":"thread.t25.1","text":"the broker at the desk to the left in the hall will pay honest coin for Alaric's wolf pelt and fangs if he wants to sell","kind":"other","status":"open","since":{"turn":25,"minute":… · overreach.noted {"kind":"turn_in","what":"the narrator has Alaric hand over the READY slip and the clerk close the contract and pay it out, though no PLAYER ACTION booked the turn-in"} · memory.recorded {"memory":{"id":"m.t25.m52.ep","turn":25,"minute":1990,"text":"Ashbridge: {pc}: \"*i walk up to the counter* morning. im here to register as an adventurer — and ive a wolf kill to turn in for that sheep contract\"","who"… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4577,"repaired":false,"deltas":6,"rejected":4}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply.","\"A Lone Wolf Worries the Bracken Sheep Pasture\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it).","Your last reply had Alaric decide something he had not decided (the narrator has Alaric hand over the READY slip and the clerk close the contract and pay it out, though no PLAYER ACTIO); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d1 09:10 → d1 09:10; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["guild clerk[npc.persclerk_wiry home loc.ashbridge.guild_hall]"]
**Player's next observation:** the clerk already had me registered, no fee needed. contract turned in for 40 gold.

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** *i collect the coin and shake my head* nah nothing else. the broker to the left, you said? ill see him now
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn done, go to the broker

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the broker to the left"},"quote":"ill see him now"}]]
**Engine lines to narrator:** 1. MOVES — to the broker to the left, within Ashbridge: he stays at Ashbridge; no other place is reached by this step.

**Narrator:** "Aye. Hedwick. Tell him Garvin sent you counting, he'll like that." The clerk was already back in his ledger, but one finger stayed on the slip where it lay. "This isn't closed yet, mind — I've the entry, but the seal wants my stamp when you're ready for your forty. Don't walk off and lose it down a well." He said it the way he'd say it to anyone, and went back to the pen.

The desk to the left belonged to a different animal altogether. Where Garvin's counter was ledgers and tidiness, this one was a great scarred trestle with a brass scale, a short-bladed skinning knife kept wickedly sharp, and stacks of hide-bundles along the wall, each tagged in a small crabbed hand. The smell came off it all — cured, raw, and blood at the bottom of everything — and behind it sat a big man gone to fat and comfort, grey-bearded, sleeves rolled over forearms like a smith's, working through a bundle of ermine tails with a bone folder.

He heard the boots stop and looked up before anything was said, eyes going to the pouch the way Garvin's had but longer, hungrier.

"Pelt and fangs showing, if my nose is any use." He set the folder down and wiped his hands on the apron, which needed it worse than his hands did. "Grey she-wolf, by the look of that fur at the mouth of it — winter coat coming in, still a bit rough. Bring it up on the wood, lad. Wood only, the trestle's honest but my eyes are old."

He cleared a space with his forearm, dragged the scale closer, and flexed his fingers once. "Let's see what the wolf gave you and I'll give you a number that won't insult us both."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.persclerk_wiry","set":{"name":"Garvin","known_name":null,"descriptors":["garvin","guild clerk","wiry older clerk, ink-stained knuckles, ","pers.clerk_wiry"]}} · entity+ npc.hedwick Hedwick · scene.entered {"id":"npc.hedwick","band":null} · fact.asserted {"fact":{"id":"f.npc_hedwick.occupation.18023248.t26","s":"npc.hedwick","p":"occupation","o":"broker","since":{"turn":26,"minute":1990},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · thread.set {"thread":{"id":"thread.t25.1","text":"the broker at the left desk is Hedwick; he trades in hides and fangs and will price Alaric's grey she-wolf pelt and fangs; he asks Alaric to bring them up on the wooden counter","ki… · knowledge.gained {"who":"npc.hedwick","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":26,"minute":1990} · memory.recorded {"memory":{"id":"m.t26.seen.npc.hedwick","turn":26,"minute":1990,"text":"first saw {pc} at Ashbridge","who":["npc.hedwick","pc"],"witnesses":["npc.hedwick"],"seen":["npc.hedwick"],"location":"loc.ashbridge","place":"Ashb… · memory.recorded {"memory":{"id":"m.t26.m54.ep","turn":26,"minute":1990,"text":"Ashbridge: {pc}: \"*i collect the coin and shake my head* nah nothing else. the broker to the left, you said? ill see him now\"","who":["pc"],"about":["npc.p… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"perso…
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d1 09:10 → d1 09:10; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Garvin[npc.persclerk_wiry home loc.ashbridge.guild_hall]","Hedwick[npc.hedwick]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** *i lay the pelt and fangs on the wooden counter* heres the lot, garvin sent me counting
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sell the wolf pelt and fangs to hedwick

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Counting, is it." Hedwick grunted something that might have been a laugh and pulled the pelt across the wood, turning it with the backs of his fingers first, then flipping it to the flesh side. He worked the hide between thumb and forefinger at the shoulder, then at the rump, and hummed.

"Shot it or cut it?" He found what he was looking for without waiting for the answer — a small hole under the foreleg, and nodded at it. "Good, good. Clean kill, no knife-work torn across the belly. Hide's not best, but it's not poor." He held a fang up to the window light, then its twin, weighing them in his palm like a man who'd done it ten thousand times. "Winter's coming on, so pelts will be wanted. Fangs I can move to a charm-cutter same week."

He put everything on the brass scale — the fangs in one pan, the pelt folded in the other — and squinted at the needle as if it might lie to him. It didn't.

"Right." He looked up, and his voice went into the flat, honest tone of a man ending the haggling before it started. "Eighteen gold for the lot. Pelt's fourteen of it, fangs two apiece, and I'm not apologetic about the margin because I've a roof and a knife to keep." He put a folded pouch of coin on the wood beside the goods, already counted — he'd clearly known the number before the scale spoke. "Say yes and this walks with you, and the goods are mine where they sit. Or keep them and try the tannery up Copper Street, if you fancy waiting on a man who talks slower and pays the same."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t56.3","seller":"npc.hedwick","bid":true,"at":"loc.ashbridge","status":"open","canon":false,"turn":27,"price_gold":18,"lines":[{"id":"l1","what":"F-Rank Grey She-wolf Pelt","kind":"goods","service":…
**World events:** memory.recorded {"memory":{"id":"m.t27.m56.ep","turn":27,"minute":1990,"text":"Ashbridge: {pc}: \"*i lay the pelt and fangs on the wooden counter* heres the lot, garvin sent me counting\"","who":["pc"],"about":["npc.persclerk_wiry","npc… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1584,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d1 09:10 → d1 09:10; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Garvin[npc.persclerk_wiry home loc.ashbridge.guild_hall]","Hedwick[npc.hedwick]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** all of it for 18? *i take the pouch*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* sell the pelt and fangs for 18 gold

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t56.3","lines":null,"qty":null,"party_words":null,"agreed_gold":18,"price_evidence":{"basis":"total","quote":"all of it for 18"},"quote":"all of it for 18? *i take the pouch*"}],[{"seq":1,"type":"offer.accept","offer":"offer.t56.3","lines":null,"qty":null,"party_words":null,"agreed_gold":18,"price_evidence":null,"quote":"all of it for 18? *i take the pouch*"}]]
**Engine lines to narrator:** 1. SELLS — F-Rank Grey She-wolf Pelt ×1, F-Rank Grey She-wolf Fang ×2 to Hedwick for 18 gold: the coin is his now, the things are Hedwick's (the engine booked both).

**Narrator:** "Done, then." Hedwick had the pouch pushed into Alaric's hand before the words were well out — counted, weighted, done — and drew the pelt back across the trestle with one arm, folding it into a hide-bundle with quick, practiced turns. The fangs went into a small lidded box with a rattle. He tagged the bundle in that crabbed hand and slotted it on the wall stack without ceremony.

"Eighteen for a wolf's not fortune," he said, wiping the knife blade with a rag, "but you took it off a sheep field with a bow in winter, and that's the trade, most days. Small honest money beats tall stories."

He nodded toward the pouch now at Alaric's belt. "Come back when you've something better than one she-wolf. Boar tusks, bear — I pay proper for bear, come spring." He was already reaching for the next bundle on the wall, a length of rolled stag hide, when the door of the hall let in a gust and a knot of carters.

Garvin's counter had found another customer ahead of him — a red-cheeked woman arguing the price of a hauling contract — so Alaric's forty from before sat warm in the pouch beside the new eighteen. The morning crowd outside the hall doors made its noise: a herded flock bleating past, stall cries, cart wheels on wet cobbles.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.grey_she_wolf.pelt.f","to":{"entity":"npc.hedwick"}} · object.moved {"id":"obj.loot.grey_she_wolf.fang.f","to":{"entity":"npc.hedwick"}} · coin pc 18 · transaction.completed {"to":"pc","from":"npc.hedwick","gold":18,"for":"F-Rank Grey She-wolf Pelt ×1, F-Rank Grey She-wolf Fang ×2","at":"loc.ashbridge","offer":"offer.t56.3"} · offer.closed {"id":"offer.t56.3","status":"accepted"}
**World events:** REJECTED coin.gift:coin_already_received  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t28.m58.d2.1","turn":28,"minute":1990,"text":"rates {pc} as an honest small-taker who did real winter work","who":["npc.hedwick"],"witnesses":["pc","npc.hedwick"],"seen":["pc","npc.hedwick"],"location"… · memory.recorded {"memory":{"id":"m.t28.m58.ep","turn":28,"minute":1990,"text":"Ashbridge: {pc}: \"all of it for 18? *i take the pouch*\"","who":["pc"],"about":["npc.persclerk_wiry","npc.hedwick"],"witnesses":["pc"],"seen":["pc"],"locati… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3420,"repaired":false,"deltas":2,"rejected":2}
**Corrections:** ["Alaric's purse did not change: the 18 gold from npc.hedwick in the last reply were not booked (it recounts a handover already booked)."]
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d1 09:10 → d1 09:10; gold 30 hp 80 xp 60 lvl 1 → gold 48 hp 80 xp 60 lvl 1; present ["Garvin[npc.persclerk_wiry home loc.ashbridge.guild_hall]","Hedwick[npc.hedwick]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** *i wander back to garvins counter and wait for him to be free* garvin. the seal for my forty whenever youve a moment
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* collect the contract payment

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"garvins counter"},"quote":"i wander back to garvins counter"},{"seq":2,"type":"activity","kind":"wait","what":"for Garvin to be free","minutes":null,"until":null,"quote":"wait for him to be free"},{"seq":3,"type":"quest.turn_in","quest":"quest.a_lone_wolf_worries_the_bracken_sheep_pasture","partial":null,"quote":"garvin. the seal for my forty whenever youve a moment"}]]
**Engine lines to narrator:** 1. MOVES — to garvins counter, within Ashbridge: he stays at Ashbridge; no other place is reached by this step. / 2. WAITS for Garvin to be free for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The hauling argument ended the way most do, with the woman signing and pocketing her slip and telling Garvin he'd miscounted a day somewhere, which he waved off without looking up. Then there was the small business of a boy with a bent arrow wanting to know if the Guild bought arrows (it didn't) and an old shepherd asking after watch rotations at the fold (Thursdays, and no, he couldn't say more). The counter had its rhythms. Alaric waited through them, close enough to the wood that the ink smell sat steady.

At last Garvin came down the line, spectacles pushed up, and stopped with a small grunt.

"A moment, he says. There were six of you in that queue, lad, and every one with a moment." But he was already reaching for the slip, flattening it on the counter. His eyes ran over the seal, then the ledger, and a short bark of a laugh escaped him. "Aye. One grey she-wolf, turned where it stood. And I hear you sold the skin to Hedwick while it was still warm." He dipped the stamp, pressed it hard into the wax — the hall's mark, a tower over crossed spears — and held it there a breath before lifting.

"READY, sealed, and done." He drew a line through the ledger entry and let the pen rest. "First contract closed inside a morning of taking it. Some of our lifelong professionals manage that by the end of the week, if the wine's good." He slid the slip back across the wood, its wax still faintly warm. "Keep that. It's your proof if anyone asks why a Novice smells of wolf. And when you're ready for the next one, the board's over there — nothing today but the usual sheep-stealing and a sawmill wants a strong back. Tomorrow the bigger jobs come in with the caravan." He rubbed the ink from the stamp with his thumb, already turning to the next customer, and added, almost as an afterthought: "Mind the hedges, Novice. Mira would tell you the same."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"turn_in","what":"Garvin pressed the Guild seal on the wolf contract slip and drew the line through the ledger — the formal turn-in, not booked"} · fact.asserted {"fact":{"id":"f.t29.m60.d3.1","s":"npc.persclerk_wiry","p":"manner","o":"dry and teasing at the counter, brisk with the stamp","since":{"turn":29,"minute":1990},"until":null,"visibility":"public","importance":0.5,"hard"… · thread.set {"thread":{"id":"thread.t29.1","text":"Garvin says the Ashbridge board holds only the usual sheep-stealing and a sawmill wanting a strong back; the bigger jobs come in with the caravan tomorrow","kind":"rumor","status":"… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t29.m60.ep","turn":29,"minute":2000,"text":"Ashbridge: {pc}: \"*i wander back to garvins counter and wait for him to be free* garvin. the seal for my forty whenever youve a moment\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4173,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Garvin pressed the Guild seal on the wolf contract slip and drew the line through the ledger — the formal turn-in, not b); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d1 09:10 → d1 09:20; gold 48 hp 80 xp 60 lvl 1 → gold 48 hp 80 xp 60 lvl 1; present ["Garvin[npc.persclerk_wiry home loc.ashbridge.guild_hall]","Hedwick[npc.hedwick]"]
**Player's next observation:** the wolf turn-in went through garvin in scene, no explicit turn-in control was offered

## Turn 31 (chat 61/62, reply: narrator)
**Player (via mixed):** thanks garvin *i take the slip and have a look at the board*
*HUD:* {"steps":[{"step":"quest:quest.is_anyone_still_fishing_at_the_old_ferrymans_landing","ok":true}],"looks":null,"problem":null}
*intent:* take the ferryman job

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.a_lone_wolf_worries_the_bracken_sheep_pasture","qty":1,"quote":"i take the slip"},{"seq":2,"type":"board.read","rank":null,"quote":"have a look at the board"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: A Lone Wolf Worries the Bracken Sheep Pasture already. / 2. NO BOARD HERE — the Guild's contract board hangs inside a Guild hall and he is not in one; he sees no listing this turn.

**Narrator:** The hall doors stood open on the noise of the street, and Alaric came out among it — carters backing a wagon up the kerb, a man with a handcart of glistening fish shouting his way through the traffic, the flock long gone but the smell of wet wool hanging where it had passed. He had the slip in hand, its wax catching the light when the clouds let it.

The board, then. He looked for it and found the shape of the problem instead: from here, in the yard and the busy front of the place, there was no board to see. Whatever contracts the Guild hung for its takers lived inside the hall, past Garvin's counter, among the queue and the ink smell — and the morning crowd had not thinned there, if the noise through the doors was anything to judge by.

A woman in a mud-spattered apron jostled past him with a basket of squealing pullets, muttering an apology at nobody in particular. Down the street, Ashbridge went on with its morning — hammer strikes from a smithy two doors off, the herb-smell of some apothecary's front thrown open, a boy sweeping cobbles badly.

The slip was his, the wax unbroken, the wolf paid for and done. The board, when he wanted it properly, waited inside the hall — a walk of half a minute through that queue, no more.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t30.m62.d1.1","s":"loc.ashbridge.guild_hall","p":"board_location","o":"the contract board hangs inside the hall, past Garvin's counter","since":{"turn":30,"minute":2000},"until":null,"visibility":"public… · memory.recorded {"memory":{"id":"m.t30.m62.ep","turn":30,"minute":2000,"text":"Ashbridge: {pc}: \"thanks garvin *i take the slip and have a look at the board*\"","who":["pc"],"about":["npc.persclerk_wiry","npc.hedwick"],"witnesses":["pc… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12241,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d1 09:20 → d1 09:20; gold 48 hp 80 xp 60 lvl 1 → gold 48 hp 80 xp 60 lvl 1; present ["Garvin[npc.persclerk_wiry home loc.ashbridge.guild_hall]","Hedwick[npc.hedwick]"]
**Player's next observation:** —

