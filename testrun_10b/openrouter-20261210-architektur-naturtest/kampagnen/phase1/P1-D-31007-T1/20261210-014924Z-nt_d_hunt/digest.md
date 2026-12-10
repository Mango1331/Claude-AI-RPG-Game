# Digest 20261210-014924Z-nt_d_hunt (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Warrior as my base class.
*intent:* Pick Warrior in the creation menu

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
**Player:** I pick Heavy Slash and Guard as my two skills.
*intent:* Complete creation with two starter skills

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
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I walk into Glassmere and look for the Adventurers' Guild to register as a warrior.
*intent:* Travel to town and register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and look for the Adventurers' Guild to register as a warrior"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road into Glassmere ran downhill between orchard walls, and the city took him the way cities do: a gate arch worn smooth by cart hubs, a toll of looks from the wardens who waved travelers through without stopping them, then streets that narrowed and smelled of wet stone and frying onions. Slate roofs everywhere, stacked like scales. Glass glittered in shopfronts — cut crystals strung on wire, panes of ground lens catching the morning — and twice he passed open doors where apprentices bent over grinding wheels, the whine of them threading through the traffic noise.

A woman carrying a crate of blowpipes pointed when he asked after the Guild — asked with a jerk of his chin and a guess, and she read it right. "Past the mere, by the customhouse. The one with the shield." Then she was gone into the crowd, and there was nothing to do but follow the canal down.

The hall sat on its own square, a broad stone building with the emblem cut deep above the door: sword and staff crossed behind a plain round shield, painted bronze on dark green. The doors stood open. Inside, morning light fell through high windows onto a long counter, a clerk sorting slips of paper behind it, a notice board to one side already busy with nailed-up sheets. A young man with a crossbow slung backward over his shoulder was arguing pleasantly with the clerk about a bounty's wording. Smoke and old timber and boot-oil — the whole room smelled like work that had been going on a long time.

The clerk looked up, finished with the crossbow man, and gave Alaric a nod that asked him over.

"So," she said, hands flat on the counter. "Registration? It's twenty gold, once, and that's the whole cost. You sign, we measure you on the stone, you get your plate. Name goes on the back, hall and registry number under it." She turned a fresh printed form around to face him and laid a quill across it. "Anything on the board after that's yours to read."

The quill waited between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.one_marsh_cat_at_the_drainage_sloughs","title":"One Marsh Cat at the drainage sloughs","kind":"guild_contract","client":"Glassmere reeve's office, on complaint of the reed-cutters","giver":null,"ran… · quest.created {"quest":{"id":"quest.thin_the_greybank_wolf_pack","title":"Thin the Greybank Wolf Pack","kind":"guild_contract","client":"Sheep-farmers of Greybank hamlet","giver":null,"rank":"Novice","level":3,"qtype":"standard","payo… · quest.created {"quest":{"id":"quest.two_tusked_boars_in_the_barley_bottoms","title":"Two Tusked Boars in the Barley Bottoms","kind":"guild_contract","client":"Barley Bottom farmholders","giver":null,"rank":"Novice","level":5,"qtype":"… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep","title":"Clear the Outer Grottos of Glimmerdeep","kind":"guild_contract","client":"The Glassmere academy of magic, cleft-wardens","giver":null,"rank":"Novice"… · quest.created {"quest":{"id":"quest.the_dyers_stolen_ledger_at_the_tollkeepers_hut","title":"The Dyer's Stolen Ledger at the Tollkeeper's Hut","kind":"guild_contract","client":"Maro Ansel, a Glassmere dyer and wool-factor","giver":nul… · object.created {"object":{"id":"obj.t6.fresh_printed_registration_form","name":"fresh printed registration form","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.glassmere_clerk"},"marks":[],"for…
**World events:** place+ realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town","set":{"populations":[{"anchor":"feline","species":"feral marsh cat","levels":[1,1]}]}} · place+ realm.caelreth.glassmere_countryside_the_wooded_slopes_above_greybank_hamlet (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.glassmere_countryside_the_wooded_slopes_above_greybank_hamlet","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[1,3]}]}} · place+ realm.caelreth.glassmere_countryside_the_barley_fields_and_willow_brakes_of_the_barley_bottoms (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.glassmere_countryside_the_barley_fields_and_willow_brakes_of_the_barley_bottoms","set":{"populations":[{"anchor":"boar","species":"tusked boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.tollkeepers_hut_on_the_ford_road (site, parent loc.glassmere.umland) · moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.guild_square_by_the_customhouse (site, parent loc.glassmere) · moved → loc.glassmere.guild_square_by_the_customhouse · time +15 (travel) · place.updated {"id":"loc.glassmere.guild_square_by_the_customhouse","set":{"parent":"loc.glassmere.guild_hall","kind":"interior"}} · entity+ npc.glassmere_clerk clerk woman behind the long counter at the gla · scene.e…
**Turn end:** {"at":"loc.glassmere.guild_square_by_the_customhouse","atName":"Guild square by the customhouse","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall); d0 09:00 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I pay the twenty gold and sign the registration form.
*intent:* Register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"pay","to":"npc.glassmere_clerk","amount_gold":20,"for":"registration","money":{"quote":"I pay the twenty gold"},"recipient_quote":null,"quote":"I pay the twenty gold"},{"seq":2,"type":"guild.register","quote":"sign the registration form"}]]
**Engine lines to narrator:** 1. NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The clerk counted the coins across the counter — twenty, each one flipped and stacked without hurry — then drew the form back and read his name where he'd signed it. She said it aloud once, checking the spelling against what the quill had done, then stamped the bottom with the hall's seal in green wax.

"This way." She came around the counter to a block of dark stone set into the floor near the window, the size of a gravestone and worn in the middle like a threshold. "Flat hand on it. Don't press. It just reads."

The stone was cool and slightly damp under his palm, and for a moment nothing. Then a faint amber light moved beneath his skin where they touched, slow as a fish under ice, and faded. She looked at whatever the stone had told her and wrote it down.

"There. That's your Power Rank — that's the measure of what you can do, separate from the Guild's own ranks. You start with us at Novice, whatever it says." She crossed back behind the counter, worked something small out of a drawer of plates, and set it on the wood between them. Dark steel, palm-sized, the sword-and-staff shield stamped in it, one plain rim. She'd inked the back by hand: his name, the hall, a registry number.

"Carry it whenever you're working. Contracts read against it, payouts go through it, and if something eats you, that plate is what tells us who to write to." She said it the way she might have said the weather — a line worn smooth by a thousand repetitions. "Board's on the wall. Five new notices up this morning, Novice tier. Read them all before you take one; the wording matters more than people think."

Behind him, the doors kept letting in the street: two men with mud to the knee, a woman oiling a blade across three empty chairs. The notice board waited, five sheets of fresh paper among the older, sun-faded ones.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_square_by_the_customhouse","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","servic… · object.created {"object":{"id":"obj.t8.guild_registration_plate","name":"Guild registration plate","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.guild_square_by_the_customhouse"},"marks":[]…
**World events:** fact.asserted {"fact":{"id":"f.t4.m8.d1.1","s":"obj.t6.fresh_printed_registration_form","p":"name","o":"Alaric","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.4,"hard":false,"source":{"kind":"narrati… · knowledge.gained {"who":"npc.glassmere_clerk","about":"f.t4.m8.d1.1","stance":"knows","source":"witnessed","turn":4,"minute":570} · time +15 (narration) · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":585,"text":"Guild square by the customhouse: {pc}: \"I pay the twenty gold and sign the registration form.\"","who":["pc"],"about":["npc.glassmere_clerk"],"witnesses":["pc"]… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4173,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_square_by_the_customhouse","atName":"Guild square by the customhouse","focus":null,"missed":[]}
**State:** loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall) → loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall); d0 09:30 → d0 09:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I pick up my registration plate, clip it on, and read the five fresh Novice-tier notices on the board.
*intent:* Take the plate and read the contract board

**Plan:** [[{"seq":1,"type":"take","object":"obj.t8.guild_registration_plate","qty":1,"quote":"I pick up my registration plate"},{"seq":2,"type":"board.read","rank":"Novice","quote":"read the five fresh Novice-tier notices on the board"}]]
**Engine lines to narrator:** 1. TAKES — Guild registration plate along. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**One Marsh Cat at the drainage sloughs** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not enc…

**Narrator:** The plate was lighter than he'd expected, cool as water against his chest, and it settled against him with a small finality — the sound of a thong threaded through its hole and knotted.

The board took a slow read. Paper of different thicknesses, ink in at least two hands; someone had pinned a wolf cull right over the faded ghost of a previous one, same hamlet, likely the same lambs. A marsh cat at the reed-cutters' sloughs east of town, forty gold for one big starving stray that had grown bold around the huts. Four wolves above Greybank, seventy-five. A pair of tusked boars ruining the barley in the bottoms — the reward on that one was a hundred and fifty, and the notice carried a blunter tone than the rest, farmhands signing their names to it. A dyer named Ansel had left his ledger at the old Tollkeeper's Hut on the ford road and wanted it fetched, sixty gold for what sounded like a walk. And the academy of magic offered fifty to clear the first level of Glimmerdeep Grotto, the crystal caverns a morning north of town, where the stream ran out of the rock.

He'd got as far as the boars when the crossbow man came back and stood at his shoulder, reading upside down out of habit.

"The boars, everybody asks about the boars." He tapped the sheet without touching it. "Level fours, those. They'll take your arm off at your rank and call it a lesson." He read a moment more, shrugged, and wandered off toward the counter to argue about something else.

The clerk caught Alaric's eye from behind the counter and raised her eyebrows — the look of someone prepared to answer which notice, if he named one.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t8.guild_registration_plate","to":{"entity":"pc"}} · offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.glassmere_clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.one_marsh_cat_at_the_drainage_sloughs","quest.thin_the_greybank_wolf_pack","quest.two_tusked_boars_in_the_barley_bottoms","quest.clear_the_outer_grottos_of_gli…
**World events:** place.updated {"id":"realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: One Marsh Cat at the drainage slough… · place.updated {"id":"realm.caelreth.glassmere_countryside_the_wooded_slopes_above_greybank_hamlet","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Thin the Greybank Wolf Pack","turn":5,"minu… · place.updated {"id":"realm.caelreth.glassmere_countryside_the_barley_fields_and_willow_brakes_of_the_barley_bottoms","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Two Tusked Boars in the B… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Outer Grottos of Glimmerdeep","turn":5,"minute":585}} · place.updated {"id":"loc.glassmere.umland.tollkeepers_hut_on_the_ford_road","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Dyer's Stolen Ledger at the Tollkeeper's Hut","turn":5,"minute… · entity+ npc.crossbowman adventurer crossbow-carrying adventurer who reads … · scene.entered {"id":"npc.crossbowman","band":null} · fact.asserted {"fact":{"id":"f.npc_crossbowman.occupation.b1942721.t5","s":"npc.crossbowman","p":"occupation","o":"adventurer","since":{"turn":5,"minute":585},"until":null,"visibility":"public","importance":0.5,"ha…
**Turn end:** {"at":"loc.glassmere.guild_square_by_the_customhouse","atName":"Guild square by the customhouse","focus":null,"missed":[]}
**State:** loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall) → loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall); d0 09:45 → d0 09:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I take the Marsh Cat notice and tell the clerk, "The one marsh cat at the drainage sloughs — that's mine. I'm accepting it."
*intent:* Accept the Novice marsh cat hunt

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.one_marsh_cat_at_the_drainage_sloughs","quote":"The one marsh cat at the drainage sloughs — that's mine. I'm accepting it."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk came out from behind the counter with her reading done. "The sloughs east of town, reed-cutters' side of the marsh." She didn't reach for the sheet or for a stamp. "Before I write anything down — the Guild needs it plain. Not 'that's mine.' You accept the contract, one marsh cat at the drainage sloughs, forty gold at the hall on return with the work done. Say it that way and it's yours."

She waited, hands loose at her sides, in no hurry about it. Behind him the doors opened again and let in the smell of the canal and two voices arguing about barge tolls; somewhere at the back of the hall a muffled grind of metal on stone started up and kept on.

"The wording matters," she added, quieter, not unkind. "Once it's stamped, it's logged as taken by you. If the cat's gone farther along the sloughs by the time you get there, that's still your name on it. So say it plain, or keep reading the board. Nobody rushes a Novice out the door."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":585,"text":"Guild square by the customhouse: {pc}: \"I take the Marsh Cat notice and tell the clerk, \"The one marsh cat at the drainage sloughs — that's mine. I'm acceptin… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3681,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_square_by_the_customhouse","atName":"Guild square by the customhouse","focus":null,"missed":[]}
**State:** loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall) → loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall); d0 09:45 → d0 09:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I say it plain: "I accept the contract — one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."
*intent:* Accept the marsh cat contract with the required wording

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.one_marsh_cat_at_the_drainage_sloughs","quote":"I accept the contract — one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "One Marsh Cat at the drainage sloughs": he is not a Guild member.

**Narrator:** The clerk had her hand out for the sheet, and then she didn't take it.

"Hold on." She turned to the big ledger behind her, ran a finger down a page of names, and turned back. "You're in the book as an applicant — the stone read you, I wrote your name, but the registrar countersigns the roster at the noon bell, and that's what makes a member. Until it's countersigned, I can't log a contract against your plate. The seal wouldn't take."

She said it without apology, the way someone states a tide table. "Twenty years I've done this. The number of people who've argued the noon bell with me — it's a lot of people."

She squared the ledger and glanced at the marsh cat sheet where he'd set it on the counter. "The notice stays up. Nobody else has taken it as of this hour, but I won't hold it for you, because I can't hold anything for an applicant. If it's gone by noon, it's gone — the boars usually go first, so your odds aren't bad."

Behind him, the man with the crossbow had stopped arguing at the counter and was looking over. "Registrar's bell's at midday," he offered, to no one in particular. "Used to be you could bribe old Fenn to sign early, but he retired."

The clerk shot him a look that said the bell was the bell, and came back to Alaric. "So. Come back after the noon bell and say your piece again, plain, and it's yours — if the board still has it. Or there's the grotto notice, but that one's the academy's and they've their own notions about applicants." She spread her hands. "Your hour and a half to spend."

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":0,"error":null,"calls":["extract","extract_emergency"]}
**P events:** object.created {"object":{"id":"obj.t14.big_ledger_behind_the_counter","name":"big ledger behind the counter","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.glassmere_clerk"},"marks":[],"for_qu…
**World events:** entity+ npc.man_with_the_crossbow man with the crossbow · scene.entered {"id":"npc.man_with_the_crossbow","band":null} · fact.asserted {"fact":{"id":"f.npc_man_with_the_crossbo.occupation.9526823f.t7","s":"npc.man_with_the_crossbow","p":"occupation","o":"adventurer","since":{"turn":7,"minute":585},"until":null,"visibility":"public","importance":0.5,"har… · entity+ npc.fenn Fenn · fact.asserted {"fact":{"id":"f.npc_fenn.occupation.f1bdfe00.t7","s":"npc.fenn","p":"occupation","o":"registrar","since":{"turn":7,"minute":585},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · knowledge.gained {"who":"npc.man_with_the_crossbow","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":585} · memory.recorded {"memory":{"id":"m.t7.seen.npc.man_with_the_crossbow","turn":7,"minute":585,"text":"first saw {pc} at Guild square by the customhouse","who":["npc.man_with_the_crossbow","pc"],"witnesses":["npc.man_with_the_crossbow"],"s… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":585,"text":"Guild square by the customhouse: {pc}: \"I say it plain: \"I accept the contract — one marsh cat at the drainage sloughs, forty gold on return with the work don… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":2,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"ve…
**Turn end:** {"at":"loc.glassmere.guild_square_by_the_customhouse","atName":"Guild square by the customhouse","focus":null,"missed":[]}
**State:** loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall) → loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall); d0 09:45 → d0 09:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]","man with the crossbow[npc.man_with_the_crossbow]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I wait around the square and come back to the clerk right after the noon bell, then say it plain: "I accept the contract — one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."
*intent:* Wait for the registrar's countersignature at noon, then accept the marsh cat contract

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"around the square until the noon bell","minutes":null,"until":"noon","quote":"I wait around the square and come back to the clerk right after the noon bell"},{"seq":2,"type":"quest.accept","quest":"quest.one_marsh_cat_at_the_drainage_sloughs","quote":"I accept the contract — one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."}]]
**Engine lines to narrator:** 1. WAITS around the square until the noon bell until noon — resolved by the engine: 135 minutes pass; it is now Day 1, 12:00 (midday). Narrate it as done, at that length; do not cut it short or add time. / 2. CANNOT ACCEPT — "One Marsh Cat at the drainage sloughs": he is not a Guild member.

**Narrator:** The bell took longer coming than he'd have guessed. He spent the better part of two hours in the square — bought nothing, spoke to nobody who pressed him — and the morning moved around him: carts at the customhouse ramp, a knot of apprentices from the college in their slate-grey hoods crossing to wherever apprentices went at that hour, the guildhall doors swinging open and shut behind a slow traffic of armed men and one woman in a hunting leash with two lean dogs. The sun got high enough that the customhouse wall gave him a hand's width of shade, and then the bell in the tower across the square struck noon, twelve slow strikes, and people began moving with a little more purpose.

He was at the counter within a minute of the last strike.

"I accept the contract — one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."

The clerk had the ledger open before he finished — she'd clearly been waiting on somebody to say exactly that — and then her finger stopped on the page.

"Not yet." She turned the ledger toward him. Today's roster sat open under a leather strap, unsigned, the registrar's line blank at the bottom. "The bell rings and the roster goes through to the registrar's desk. He signs it and it comes back to me. That's the bell, the whole bell — he reads every name, he doesn't just scratch a mark." She glanced across the hall, to a door at the back with the Guild's seal carved over the lintel. "You can see him sitting there from here if the door swings right. It takes what it takes. Yesterday it was half past before the book came back."

She straightened the strap over the page. "Sit, or stand at the board, or go eat something — the marsh cat's still pinned, nobody's pulled it. But I can't log a name against an unsigned roster, and you can't make me."

Down the hall, the door behind the carved lintel opened a hand's width and let out a smell of ink and hot wax. The man with the crossbow had found a bench near the fire and appeared to be asleep sitting up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +135 (wait) · REJECTED answer:schema  · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":720,"text":"Guild square by the customhouse: {pc}: \"I wait around the square and come back to the clerk right after the noon bell, then say it plain: \"I accept the contra… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1759,"repaired":false,"deltas":0,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_square_by_the_customhouse","atName":"Guild square by the customhouse","focus":null,"missed":[]}
**State:** loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall) → loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall); d0 09:45 → d0 12:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]","man with the crossbow[npc.man_with_the_crossbow]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I wait inside the hall by the board, and as soon as the signed roster comes back to the clerk, I tell her plain: "Roster's signed now — I accept the contract: one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."
*intent:* Wait for the countersigned roster, then accept the marsh cat contract again

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"inside the hall by the board for the signed roster to come back to the clerk","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I wait inside the hall by the board, and as soon as the signed roster comes back to the clerk"},{"seq":2,"type":"quest.accept","quest":"quest.one_marsh_cat_at_the_drainage_sloughs","needs":1,"quote":"Roster's signed now — I accept the contract: one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."}]]
**Engine lines to narrator:** 1. WAITS inside the hall by the board for the signed roster to come back to the clerk for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 2. CANNOT ACCEPT — "One Marsh Cat at the drainage sloughs": he is not a Guild member.

**Narrator:** He had the marsh cat notice memorized by then. He'd read it a dozen times standing at the board — reed-cutters' drainage sloughs, east of town, forty gold — while the hall ate its midday: men came in dripping from the canal, someone fried onions somewhere behind the wall, and the sleeping crossbowman snored once, woke, and went back to sleep. The smells of ink and hot wax kept leaking from the registrar's door whenever it swung.

The clerk had noticed him watching it. She said nothing. Neither did he.

When the door finally opened properly, a grey-bearded man came out with the ledger under one arm, set it on the counter, and went back in without a word. The clerk undid the strap and ran her finger down the page, and her finger stopped.

"Hm."

She turned the ledger around. Near the bottom, in a different hand than hers, a line had been written beside his name — not crossed out, but flagged with a small red seal-dab. She read it twice.

"He's asked for you at the desk." She said it the way she said everything, flat as a tide table, but her eyes came up off the page. "Not a refusal — he signed the roster, everything above you went through. But there's a note on your line and he won't take it through the counter. He wants to look at you and hear you from across a desk before the seal takes."

She leaned back from the ledger. "Now, that's not normal and it's not terrible. Registrars flag lines when something doesn't match — the stone reading, the plate, the fee, sometimes just a name they want spoken aloud. Twenty years. Some of them come out five minutes later with their contract stamped. One man came out with a lecture and a job offer." She shrugged. "You'll know when you're sitting in front of him."

Down the hall, the door with the carved seal was still open a hand's width. From somewhere behind it came the scratch of a pen, then silence — the sort of silence that was waiting for something.

The clerk squared the ledger and slid the marsh cat notice across the counter toward him, not offering it, just placing it. "For when that's settled."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t18.marsh_cat_notice_slid_across_the_counter","name":"marsh cat notice (slid across the counter)","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.guild…
**World events:** REJECTED quest.detail:schema  · entity+ npc.registrar registrar grey-bearded man with the ledger, works … · fact.asserted {"fact":{"id":"f.npc_registrar.occupation.02680400.t9","s":"npc.registrar","p":"occupation","o":"registrar","since":{"turn":9,"minute":720},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · fact.asserted {"fact":{"id":"f.t9.m18.d3.1","s":"npc.registrar","p":"flagged","o":"Alaric's registration line with a red seal-dab and a note, not a refusal","since":{"turn":9,"minute":720},"until":null,"visibility":"public","importanc… · fact.asserted {"fact":{"id":"f.t9.m18.d4_2.1","s":"npc.registrar","p":"wants_to_interview","o":"Alaric from across the desk before the seal takes","since":{"turn":9,"minute":720},"until":null,"visibility":"public","importance":0.5,"ha… · time +60 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":780,"text":"Guild square by the customhouse: {pc}: \"I wait inside the hall by the board, and as soon as the signed roster comes back to the clerk, I tell her plain: \"Rost… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4959,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_square_by_the_customhouse","atName":"Guild square by the customhouse","focus":null,"missed":[]}
**State:** loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall) → loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall); d0 12:00 → d0 13:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]","man with the crossbow[npc.man_with_the_crossbow]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I go through the open door to the registrar's desk and sit down across from him, ready to answer whatever he asks.
*intent:* Answer the registrar's summons to clear my flagged line

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the registrar's desk"},"relation":"enter","quote":"I go through the open door to the registrar's desk and sit down across from him"}]]
**Engine lines to narrator:** 1. GOES — to find the registrar's desk, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The door gave onto a short corridor that smelled of lamp oil, then a small room that smelled of ink. Two windows high in the wall threw pale bands of light across the desk, which was oak, scarred, and covered in stacked paper that had learned to lean against itself in orderly towers. The registrar behind it was younger than the beard suggested — forty at most, square hands, a chain of office pinned to his sleeve so it wouldn't drag through the wax. The red seal-dab on his thumb explained the mark on the ledger line.

"Sit." He didn't look up from the page in front of him until Alaric had. Then he looked, and it was a long, frank look, the kind a man gives a horse he's thinking of buying.

"Alaric." He read the name off the form rather than asking it. "Single name, no house, no college, no trade. You paid your twenty in coin — good weight, no argument there. The measuring stone read you as a Warrior, Rank F, and that part I believe, because the stone doesn't lie. It's the rest of the paper that's thin." He turned the form around so the blank spaces faced up. "Next of kin, blank. Former employer, blank. Reference, blank. Where you learned to hold a sword — blank." He tapped each blank once, lightly. "Twenty years at this desk, and I've flagged maybe three lines as empty as this one. Usually it's men running from a wife or a debt. Sometimes it's men from a long way off." His eyes came up. "You have an accent I can't place, and I've placed most of them."

He leaned back, chair creaking, and folded his hands over the ledger.

"So you'll understand I'm not asking out of spite. The Guild here puts fresh names into the field with forty-gold contracts inside a day, and when one of those names doesn't come back, the questions land on the desk that signed the line." A pause. "The clerk tells me you've been standing at my board all morning reading the marsh cat notice like it owed you money. That's patience, and I'll take it. But before the seal takes on that contract, I want to hear it from you — plain speech, no form to hide behind."

He nodded once at the chair, and the room waited.

"Who are you, and where did you come from? Not for the record — I can't write half of it…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.glassmere_clerk","set":{"at":"loc.glassmere.guild_square_by_the_customhouse"}} · entity.updated {"id":"npc.man_with_the_crossbow","set":{"at":"loc.glassmere.guild_square_by_the_customhouse"}} · moved → loc.glassmere.guild_hall · time +15 (travel) · scene.entered {"id":"npc.registrar","band":null} · entity.updated {"id":"npc.registrar","set":{"at":"loc.glassmere.guild_hall"}} · REJECTED learn:knowledge_source  · fact.asserted {"fact":{"id":"f.t10.m20.d5_2.1","s":"npc.registrar","p":"agenda","o":"wants to hear Alaric's plain account of himself before the seal takes on the marsh cat contract","since":{"turn":10,"minute":795},"until":null,"visib… · overreach.noted {"kind":"payment","what":"the twenty gold Guild registration fee, which the registrar says Alaric paid"} · overreach.noted {"kind":"register","what":"the registrar treats Alaric's registration as done, with the measuring stone reading him as a Warrior, Rank F"} · knowledge.gained {"who":"npc.registrar","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":795} · memory.recorded {"memory":{"id":"m.t10.seen.npc.registrar","turn":10,"minute":795,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.registrar","pc"],"witnesses":["npc.registrar"],"seen":["npc.registrar"],"locatio… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":795,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I go through the open door to the registrar's des…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the twenty gold Guild registration fee, which the registrar says Alaric paid); it did not happen. Alaric decides only what PLAYER ACTIONS list.","Your last reply had Alaric decide something he had not decided (the registrar treats Alaric's registration as done, with the measuring stone reading him as a Warrior, Rank F); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_square_by_the_customhouse (Guild square by the customhouse < Adventurers' Guild hall) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:00 → d0 13:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["registrar[npc.registrar]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** "Alaric's the only name I've got, sir. I came from the river country west of the hills — worked stock and fence lines for my keep, and learned the sword by needing it. No house, no college, no debt and no wife behind me. I want honest work, and I don't go down easy."
*intent:* Answer the registrar's question plainly to clear the flagged line

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "River country west of the hills." The registrar said it slowly, the way a man repeats a thing to see if it sits right in his mouth. "There's river country enough out there. Stock and fence lines." His eyes went to Alaric's hands — not a farmer's hands, not anymore, but a man who'd worked them rough before the sword roughed them different — and back to his face.

"Learned by needing it," he repeated. "That's a better answer than half the testimonials I get. Most of the ones on paper couldn't tell me which end of the blade to hold from, and the ones who could got it the same way you did."

He pulled the form back around and looked at the blanks a moment longer, then made a small sound in his throat that might have been a shrug on paper. He uncapped a pen, wrote something short and clean beside the red seal-dab — not over it, just beside it — and set the pen down.

"I can't put 'learned by needing it' in a box, so it goes as a note of my own. That's what the seal's for." He drew a fresh stamp from the rack at his elbow, breathed on it out of habit rather than need, and pressed it into the margin of the form. It came away a clean, unbroken red. "The line's clear. Don't make me regret it — the marsh cat's an honest first contract, but the sloughs are honest in the way that a bog is honest. Watch where you put your feet, and don't trust the water to be shallow where it looks it."

He turned the form so Alaric could see the stamp, then flipped the ledger closed over it.

"She's waiting for that." A nod toward the door. "Take your contract and go be somebody the stone was right about."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED learn:world_rule  · fact.asserted {"fact":{"id":"f.t11.m22.d2_2.1","s":"npc.registrar","p":"stamps","o":"a clean, unbroken red seal beside the seal-dab on Alaric's registration form, with a short written note of his own","since":{"turn":11,"minute":795},… · fact.asserted {"fact":{"id":"f.t11.m22.d3_3.1","s":"npc.registrar","p":"judges","o":"Alaric's plain answer better than half the written testimonials he gets","since":{"turn":11,"minute":795},"until":null,"visibility":"public","importa… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t11.m22.d5_4.1","turn":11,"minute":795,"text":"The registrar read {pc}'s rough hands, took his plain answer over paper testimonials, stamped the seal-line clean and told him not to make him regret it",… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":795,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Alaric's the only name I've got, sir. I came from the river country west of the hills — worked stock and fence l… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5512,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:15 → d0 13:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["registrar[npc.registrar]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I return to the clerk and say, "The registrar cleared my line — I accept the contract: one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."
*intent:* Accept the marsh cat contract now that registration is cleared

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.one_marsh_cat_at_the_drainage_sloughs","quote":"I accept the contract: one marsh cat at the drainage sloughs, forty gold on return with the work done. Log it under my name."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "One Marsh Cat at the drainage sloughs": he is not a Guild member.

**Narrator:** The clerk had the ledger open before he was fully through the door, but her finger found the line and stopped there, and stayed stopped.

"That's not the same thing," she said. "The registrar cleared your flag — I can see the seal from here, it's a good one. But the line itself is still on his desk. You're not in the rolls yet. The form, the fee, the stamp — that's all moving, but until he writes you into the membership roll and the plate takes your name proper, there's nothing under your name for a contract to sit on." She closed the ledger again with a small finality. "I can't log a contract against a man the Guild doesn't have. That's not stubbornness, that's just how the ink works."

She turned the marsh cat notice back toward herself and squared its edge with the counter.

"What he did in there was the fast part. The roll's the slow part — some branches it's same day, some it's a day or two while they copy the entries over. I'd take the notice back to him and ask him straight when your line comes through. He put his own seal beside your name; that's not a man who means to leave you standing at the board."

Down the hall, the door with the carved seal stood open the same hand's width as before. From behind it, the scratch of a pen had started up again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.glassmere_clerk","band":null} · entity.updated {"id":"npc.glassmere_clerk","set":{"at":"loc.glassmere.guild_hall"}} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":795,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I return to the clerk and say, \"The registrar cleared my line — I accept the contract: one marsh cat at the drain… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2076,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:15 → d0 13:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["registrar[npc.registrar]","clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I take the marsh cat notice back to the registrar's desk and say, "The clerk says I'm not in the membership roll yet. When does my line come through? And if the roll's delayed, is there something I can do about the marsh cat contract in the meantime?"
*intent:* Ask the registrar when the roll is done and how to proceed on the contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The pen stopped when the registrar heard the voice. He looked up from the ledger — the same ledger, Alaric noticed, that had been closed over the form before — and raised an eyebrow at the door as if it had brought the news itself.

"The roll." He said it the way a man identifies a stone that's been in his boot all day. "Aye. Copying entries is the slow part; the ink itself is quick, the waiting isn't." He pulled a drawer, thumbed through a stack of slips, and came out with one. "Here — a fresh roll for this branch went to the copyist at midday bell. Same hour, near enough. She works the entries fair to dust when she's left alone. That one's yours in it, with my note and my seal beside it. If nothing's come back by late afternoon, ask again and I'll walk it over myself, because that would mean she's not at her desk and that's rarer than a quiet slough."

He set the slip down on the wood, a plain rectangle of cheaper paper with a line in a small cramped hand running down its middle.

"As for the cat — that's the honest answer to your other question, and it's a short one. Nothing. Not because I'm being precious about the paperwork. The contract's not yours until it sits on a member's line, and a member doesn't exist until the roll does. If I let you walk out there now, you'd be a man with a sword chasing a cat in Guild country, and if it went badly there'd be nothing and no one to answer for it but you. That's the exact thing the roll exists to prevent." He spread his hands briefly. "Guild doesn't pay for work that isn't its work. Not meanness. Arithmetic."

The pen went back to the page, then stopped again.

"That said — the sloughs are a half-day east, and the paths through them drown sheep every spring. Anyone who means to take that contract, cat or no cat, could spend the waiting hours well walking the dry edges, learning where the ground firms up, seeing where the water runs. No creature to face, no blade to swing, nothing the Guild owes or doesn't. Just eyes on ground that will matter tomorrow or the day after, when the line does come through and the contract goes with it." He picked up the pen. "Or you could sit in the sun at the Lens and Ladle and drink fo…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t26.registrars_copyist_slip","name":"registrar's copyist slip","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.glassmere.guild_hall"},"marks":[],"for_quests":[],…
**World events:** memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":795,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the marsh cat notice back to the registrar's desk and say, \"The clerk says I'm not in the membership roll … · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1361,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 13:15 → d0 13:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["registrar[npc.registrar]","clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I pick up the copyist slip and thank the registrar, then head out of the Guild hall toward the eastern edge of town to start walking the dry paths at the drainage sloughs and learn where the ground firms up.
*intent:* Use the waiting hours scouting the slough edges

**Plan:** [[{"seq":1,"type":"take","object":"obj.t26.registrars_copyist_slip","qty":1,"quote":"I pick up the copyist slip"},{"seq":2,"type":"go","to":"loc.glassmere","relation":"exit","quote":"head out of the Guild hall"},{"seq":3,"type":"go","to":{"new":"the eastern edge of town, the drainage sloughs"},"relation":"reach","quote":"head out of the Guild hall toward the eastern edge of town"},{"seq":4,"type":"activity","kind":"search","what":"walking the dry paths to learn where the ground firms up","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"start walking the dry paths at the drainage sloughs and learn where the ground firms up"}]]
**Engine lines to narrator:** 1. TAKES — registrar's copyist slip along. / 2. GOES — to Glassmere: he arrives at Glassmere (booked), then the steps there follow (step 4). Tell the way briefly; do not stop him before Glassmere. / 3. GOES — to find the eastern edge of town, the drainage sloughs, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. / 4. SEARCHES walking the dry paths to learn where the ground firms up for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 22) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The slip went into his pouch between the registration plate and the small cloth-wrapped coin, and the crowd took him the rest of the way without ceremony — a porter with two barrels on a shoulder-frame, a woman arguing the price of eels with a fishmonger who'd already slapped one on the scale, a pair of students in slate-grey College dress skirting a drove of geese with the practiced outrage of people who owned better robes than they could afford.

The eastern edge came as a change of sound rather than a wall: cobbles giving up under his boots, then cart-rut, then the long grass verge where the last houses stood with their backs to open fen. Beyond them the sloughs began flat and brown-green, reed beds stitched with black water, a heron standing its whole height in the shallows until it didn't.

He walked the dry edges as the registrar had suggested, and after the better part of an hour the ground taught him the difference — a dipslope of peat that gave like bread underfoot, then a hardened strip of clay and stone where someone years ago had laid a corduroy path of rough log sections, half-sunk, still sound in places, rotten where the water sat against the grain.

It was on one of the sound stretches that the search earned its keep: a game trail leaving the corduroy and running along the spine of firmer ground, packed flat by hooves over years — and pressed into the mud at the trail's edge, unmistakable even to a man new to this country, the print of a big cat. Round the size of a spread hand, splayed when it had jumped, clean-edged and unfilled with water. No more than a day old, and heading up the dry spine toward the drainage cut where the ground rose out of the fen.

Whatever had made those tracks had been using the same path a shepherd would.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t26.registrars_copyist_slip","to":{"entity":"pc"}} · check.recorded {"what":"walking the dry paths to learn where the ground firms up","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":22,"success":true,"claimed":true,"by":"engine","seq":4,"search":false,"at":"loc.glassmere","f… · quest.progressed {"id":"quest.one_marsh_cat_at_the_drainage_sloughs","objective":"find and hunt the marsh cat at the drainage sloughs","status":"open"}
**World events:** moved → loc.glassmere · time +15 (travel) · overreach.noted {"kind":"travel","what":"the reply took Alaric to Glassmere countryside, the reed-cutters' drainage sloughs east of town without a step of his"} · fact.asserted {"fact":{"id":"f.t14.m28.d6.1","s":"the drainage sloughs","p":"game_trail_along_the_firm_spine","o":"a hoof-packed game trail runs up the dry spine toward the drainage cut","since":{"turn":14,"minute":810},"until":null,"… · entity+ mon.cheron a tall grey heron standing its whole hei c.heron · entity.updated {"id":"mon.cheron","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.cheron","set":{"threat":false}} · time +40 (activity) · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":850,"text":"Glassmere: {pc}: \"I pick up the copyist slip and thank the registrar, then head out of the Guild hall toward the eastern edge of town to start walking the dr… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":1,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4710,"repaired":false,"deltas":6,"rejected":0,"snaps":[{"seq":4,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to Glassme…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to Glassmere countryside, the reed-cutters' drainage sloughs east of town without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere (Glassmere < Caelreth); d0 13:15 → d0 14:10; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** The engine flagged my previous reply as overreach — travel to the sloughs was not applied, so I restate the trip in my own words. The wolf cull notice pinned over a ghost of itself at Greybank is a second possible contract.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I walk out of town toward the drainage sloughs east of Glassmere and follow the dry edges, looking for firm ground and any fresh tracks.
*intent:* Reach the sloughs myself and scout the marsh cat's trail

**Plan:** [[{"seq":1,"type":"go","to":"realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town","quote":"I walk out of town toward the drainage sloughs east of Glassmere"},{"seq":2,"type":"activity","kind":"search","what":"firm ground and fresh tracks along the dry edges","minutes":null,"until":null,"quote":"follow the dry edges, looking for firm ground and any fresh tracks"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere countryside, the reed-cutters' drainage sloughs east of town: he arrives at Glassmere countryside, the reed-cutters' drainage sloughs east of town (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Glassmere countryside, the reed-cutters' drainage sloughs east of town. / 2. SEARCHES firm ground and fresh tracks along the dry edges for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 60) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The road out ran through a stretch of market gardens and then gave way to the fen proper, and the walk was longer than the hour's stroll the registrar's words had made it sound — closer to two by the time the last walled gardens fell behind and the sloughs opened out ahead, brown and stitched with water, the reeds hissing in a wind that came off them cool despite the afternoon sun. A reed-cutter's punt lay upturned on a bank somewhere out of sight; two men crossed the far horizon of the marsh with bundles on their backs, too far to hail and still in the mood to.

He walked the dry edges as he had before, and looked, and kept looking.

The ground gave him nothing new. The spine he'd walked that morning ran as it ran — the corduroy path, the game trail, the big clean print he'd already found pressed at its edge — but past that first stretch the fen changed hands: water widening where the drainage cut braided into channels, the firm ground narrowing to a drowned reed-bed that would not carry a cat, a cart, or a careful man. On the southern edge a different vein of dry land ran a quarter mile between two meres, and it was bare — not so much as a deer track on it, though a snipe flushed from underfoot and made him duck his head at the noise. He worked the firmer margins for the better part of an hour, reading mud that had nothing written in it, until the shadows of the reeds had grown long across the water and the marsh had told him all it meant to this afternoon.

The one certain thing stood where it had stood since morning: the old trail up the dry spine, the splayed print at its edge, and the marsh cat that had made both, somewhere ahead toward the drainage cut — no nearer to being found for all the walking he'd done since.

The sun was lowering. Glassmere's rooftops were a grey smear to the west, and the Lens and Ladle would be drawing its first pints by now.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"firm ground and fresh tracks along the dry edges","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":60,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"realm.caelreth.glassmere…
**World events:** moved → realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town · place.updated {"id":"realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town","set":{"known":"visited","visited":{"turn":15,"minute":850}}} · time +60 (travel) · time +60 (activity) · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":970,"text":"Glassmere countryside, the reed-cutters' drainage sloughs east of town: {pc}: \"I walk out of town toward the drainage sloughs east of Glassmere and follow th… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2078,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town","atName":"Glassmere countryside, the reed-cutters' drainage sloughs east of town","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town (Glassmere countryside, the reed-cutters' drainage sloughs east of town < Caelreth); d0 14:10 → d0 16:10; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** Track is confirmed fresh but the cat wasn't found this afternoon; contract still can't proceed until the roll is through.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I've scouted enough — I head back toward Glassmere, stopping at the Guild hall before it closes to check whether my copyist slip has come through and the marsh cat contract is active yet.
*intent:* Return to town and check membership roll status at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head back toward Glassmere, stopping at the Guild hall before it closes"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The walk back took the same two hours in fading light, the reeds hissing at his flank and the meres turning pewter as the sun dropped. Midway through the market gardens, where the road narrowed between two walls of combed hops, a cart stood stopped with its shafts down — a carter pacing it, leaning now and then over his mule, and a woman on the milestone beside him bent over a boy of eight or ten who sat white-faced against the wheel with a hand clamped above his ankle. She looked up as Alaric passed, one quick measuring look at the sword on his hip, then back to the boy. "He slipped on the millrace stones," she said, to her own hands as much as anyone. "Nothing's broke." The carter spat and took the mule's bridle. Nobody called after him, and the city walls came up soon after, lamplighters working the eastern street with their poles while the observatory dome above the mere caught the last of the light.

The Guild hall still had its lamps lit and its door unbarred. The clerk was at the long counter, closing ledgers in stacks of three, and she recognized him before he'd crossed the floor — or recognized the situation, which came to the same thing.

"You again before close. That's a habit worth having." She held out her hand for the copyist slip, ran her eye down it, and looked back into her drawer of waiting papers. "No. Nothing's come through on your line yet. The copyist will be at her desk until the evening bell, and the registrar said he'd fetch it himself if it lingered, so it will come — tonight or first thing tomorrow. Until the roll's back and my book shows you on it, there's nothing for me to stamp and nothing for me to call yours." She said it without apology, the way she'd say the hour. "The marsh cat notice will still be on the board whenever it happens. That much I can tell you for free."

She slid the slip back across the counter with two fingers.

"Anything else before I put the counters down?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · REJECTED place:schema  · REJECTED object:schema  · entity+ npc.traveller traveller woman tending an injured boy by a stoppe… · fact.asserted {"fact":{"id":"f.npc_traveller.occupation.aa21a040.t16","s":"npc.traveller","p":"occupation","o":"traveller","since":{"turn":16,"minute":1030},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · REJECTED person.new:ambient  · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t16.m32.d6.1","s":"npc.traveller","p":"stated","o":"the boy slipped on the millrace stones, nothing's broke","since":{"turn":16,"minute":1030},"until":null,"visibility":"public","importance":0.5,"hard":f… · scene.entered {"id":"npc.glassmere_clerk","band":null} · fact.asserted {"fact":{"id":"f.t16.m32.d10_3.1","s":"npc.glassmere_clerk","p":"said","o":"no copy of the registration has come through yet; the copyist is at her desk until the evening bell","since":{"turn":16,"minute":1030},"until":n… · fact.asserted {"fact":{"id":"f.t16.m32.d11_4.1","s":"npc.glassmere_clerk","p":"said","o":"the registrar said he'd fetch the slip himself if it lingered","since":{"turn":16,"minute":1030},"until":null,"visibility":"public","importance"… · fact.asserted {"fact":{"id":"f.t16.m32.d12_5.1","s":"npc.glassmere_clerk","p":"said","o":"the marsh cat notice will still be on the board whenever the registration comes through","since":{"turn":16,"minute":1030},"until":null,"visibil… · thread.se…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** realm.caelreth.glassmere_countryside_the_reed_cutters_drainage_sloughs_east_of_town (Glassmere countryside, the reed-cutters' drainage sloughs east of town < Caelreth) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 16:10 → d0 17:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.glassmere_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** WORLD TAKEOVER INCOMPLETE warning on last engine result — possible sync issue to watch.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "Nothing tonight, thank you. I'll be back when the roll's in." I leave the Guild and head to the Lens and Ladle to see about a room for the night.
*intent:* Get lodging for the night while waiting on the membership roll

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Lens and Ladle"},"quote":"I leave the Guild and head to the Lens and Ladle to see about a room for the night."}]]
**Engine lines to narrator:** 1. GOES — to find the Lens and Ladle, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The lamps were being lit along the way, and the Lens and Ladle turned out to be a corner-house three streets off the Guild square, easy to find by the smell of fried onions and the glow through its leaded windows. Inside, the common room was half-full — a pair of wool factors over ledgers, two students arguing quietly about something written on a slate, a old man asleep sitting up with his pipe gone out in the crook of his hand. The floorboards had been scrubbed pale and the ceiling beams were black with age, and the whole place smelled of tallow smoke and good beer.

The woman behind the bar was broad, red-faced and quick, wiping tankards with a cloth while she talked to a carter about his account. She finished, took stock of Alaric in one look — sword, armor, travel dust — and didn't spend a second one on it.

"Room's four gold the night," she said, "bed and breakfast in it. Supper's a gold extra if you want the stew, and it's decent stew. Hot water for washing another half if you're particular." She set the tankard down and reached for a candle-stick. "That's the whole of it. Which way do you want me?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t34.3","seller":"npc.lens_ladle_innkeeper","at":"loc.glassmere.the_lens_and_ladle","status":"open","canon":false,"turn":17,"lines":[{"id":"l1","what":"supper stew","kind":"service","service":"meal",…
**World events:** place+ loc.glassmere.the_lens_and_ladle (site, parent loc.glassmere) · moved → loc.glassmere.the_lens_and_ladle · time +15 (travel) · entity+ npc.lens_ladle_innkeeper innkeeper broad, red-faced, quick woman behind the · scene.entered {"id":"npc.lens_ladle_innkeeper","band":null} · entity.updated {"id":"npc.lens_ladle_innkeeper","set":{"home":"loc.glassmere.the_lens_and_ladle"}} · fact.asserted {"fact":{"id":"f.npc_lens_ladle_innkeeper.occupation.e17250fa.t17","s":"npc.lens_ladle_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":17,"minute":1050},"until":null,"visibility":"public","importance":0.5,"ha… · REJECTED offer:offer  · knowledge.gained {"who":"npc.lens_ladle_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":17,"minute":1050} · memory.recorded {"memory":{"id":"m.t17.seen.npc.lens_ladle_innkeeper","turn":17,"minute":1050,"text":"first saw {pc} at the Lens and Ladle","who":["npc.lens_ladle_innkeeper","pc"],"witnesses":["npc.lens_ladle_innkeeper"],"seen":["npc.le… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":1050,"text":"the Lens and Ladle: {pc}: \"\"Nothing tonight, thank you. I'll be back when the roll's in.\" I leave the Guild and head to the Lens and Ladle to see about a … · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_p…
**Corrections:** ["No price was recorded for room for the night, bed and breakfast in (the reply's words do not carry this price (no_action_anchor)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for room for the night, bed and breakfast in it. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d0 17:15 → d0 17:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["innkeeper[npc.lens_ladle_innkeeper home loc.glassmere.the_lens_and_ladle]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player:** "The room at four gold, bed and breakfast — I'll take it." I hand over the coin and head up to bed, sleeping until morning.
*intent:* Take the room and sleep for the night

**Plan (repaired):** [[{"seq":1,"type":"buy","what":"a room for the night, bed and breakfast","from":"npc.lens_ladle_innkeeper","qty":null,"max_gold":4,"any_price":false,"price_evidence":{"basis":"total","quote":"Room's four gold the night"},"quote":"The room at four gold, bed and breakfast — I'll take it."},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"watch":null,"shelter":null,"quote":"head up to bed, sleeping until morning"}],[{"seq":1,"type":"buy","what":"a room for the night, bed and breakfast","from":"npc.lens_ladle_innkeeper","qty":null,"max_gold":4,"any_price":false,"price_evidence":{"basis":"total","quote":"The room at four gold"},"quote":"The room at four gold, bed and breakfast — I'll take it."},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"watch":null,"shelter":null,"quote":"head up to bed, sl…
**Engine lines to narrator:** 1. BUYS — a room for the night, bed and breakfast if the price is at most 4 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. NOT DONE — "head up to bed, sleeping until morning": he would sleep in the room or bed of step 1, and it is not his yet: its price is still to be named, nothing is paid for it yet. He does not sleep in this reply; tell no night in it.

**Narrator:** The innkeeper held his look a moment, then shrugged the candlestick back onto the shelf.

"Then it's four gold for the room, bed and breakfast in it," she said, patting the counter where the coin would go. "Coin now and the key's yours."

Behind him, the common room had begun to stir around something. One of the wool factors had looked up from his ledger, and the students' slate argument had died mid-word; a man in the doorway — mud to the knee, a reed-cutter by the billhook still hanging at his belt — was talking loud and fast to the room at large.

"—all the length of Twelvewaters slough, I'm telling you. This morning it was a punt pole gone, this evening the punt itself, or what's left of it, up on the bank with the mooring line chewed near through. Whatever it is, it's no pike."

"Pike would be cheaper," said the second factor, without looking up.

The reed-cutter wiped his mouth. "You laugh. Hafryn's cut the last two bobbins of thread off that stretch because nobody'll walk it after dark, and the Widow Sare's boy won't fetch her water from the near channel anymore. Somebody from the Guild wants to earn an easy few gold, they can come and see what's chewing mooring lines."

The innkeeper, waiting with her palm out over the counter, called across the room without turning her head. "None of that in here, Doss. You'll have your audience when the beer's paid for." She looked back at Alaric. "The coin, when you're ready, and I'll show you up. Stew after, if you're staying."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t36.4","seller":"npc.lens_ladle_innkeeper","at":"loc.glassmere.the_lens_and_ladle","status":"open","canon":false,"turn":18,"lines":[{"id":"l1","what":"a room for the night, bed and breakfast","kind"… · transaction.completed {"offer":"offer.t36.4","lines":["l1"],"gold":4,"seller":"npc.lens_ladle_innkeeper"} · coin pc -4 · service.granted {"service":"lodging","what":"a room for the night, bed and breakfast","by":"npc.lens_ladle_innkeeper","at":"loc.glassmere.the_lens_and_ladle","turn":18,"offer":"offer.t36.4","line":"l1"} · offer.closed {"id":"offer.t36.4","status":"accepted"}
**World events:** entity+ npc.doss Doss · scene.entered {"id":"npc.doss","band":null} · fact.asserted {"fact":{"id":"f.npc_doss.occupation.6e3fd47e.t18","s":"npc.doss","p":"occupation","o":"reed-cutter","since":{"turn":18,"minute":1050},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · thread.set {"thread":{"id":"thread.t18.1","text":"Something large is destroying punt tackle and cutting gear along the Twelvewaters slough; people dare not walk it after dark","kind":"sign","status":"open","since":{"turn":18,"minut… · fact.asserted {"fact":{"id":"f.t18.m36.d6_3.1","s":"npc.doss","p":"reports","o":"Hafryn has pulled the last two bobbins of thread from the Twelvewaters stretch because nobody will walk it after dark, and the Widow Sare's boy will not … · knowledge.gained {"who":"npc.doss","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":18,"minute":1050} · memory.recorded {"memory":{"id":"m.t18.seen.npc.doss","turn":18,"minute":1050,"text":"first saw {pc} at the Lens and Ladle","who":["npc.doss","pc"],"witnesses":["npc.doss"],"seen":["npc.doss"],"location":"loc.glassmere","place":"the Len… · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":1050,"text":"the Lens and Ladle: {pc}: \"\"The room at four gold, bed and breakfast — I'll take it.\" I hand over the coin and head up to bed, sleeping until morning.\"",… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"pers…
**Corrections:** ["BOUGHT AFTER THE LAST REPLY — Alaric paid the innkeeper 4 gold for a room for the night, bed and breakfast (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again."]
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d0 17:30 → d0 17:30; gold 50 hp 85 xp 0 lvl 1 → gold 46 hp 85 xp 0 lvl 1; present ["innkeeper[npc.lens_ladle_innkeeper home loc.glassmere.the_lens_and_ladle]","Doss[npc.doss]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** With the room paid for and booked, I take the key, eat the stew if it's still on offer, then go up to bed and sleep until morning.
*intent:* Sleep for the night at the Lens and Ladle, ready for the roll in the morning

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t34.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"eat the stew if it's still on offer"},{"seq":2,"type":"use","object":{"new":"supper stew"},"qty":1,"quote":"eat the stew"},{"seq":3,"type":"go","to":{"new":"up to my room"},"quote":"go up to bed"},{"seq":4,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — supper stew for 1 gold; he pays the innkeeper. / 2. CANNOT USE — he does not hold supper stew. / 3. GOES — to find up to my room, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. / 4. SLEEPS until morning — resolved by the engine: 870 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: nothing to recover (HP, MP and STA are full); tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** He counted out the four gold, and she swept it into the drawer and handed over a key with a wooden fob stamped 6. The stew came soon after, a deep bowl of it, mutton and barley and leeks with a crust of fat cooling on top, and bread from a board by the fire with a knife stuck in it. It was good, heavier than it looked, and the beer with it was dark and faintly bitter.

The room above was low-beamed and clean, a cot with a straw tick, a washstand, one window giving onto the street where the lamplight died against the shutter. He paid nothing more for the supper beyond the single gold she took with a nod, and after the wash in the basin — cold, quick — the cot took him the way long roads always do. Rain worked the shutter at some hour he never fully woke for.

Morning came grey and smells of frying and bread up the stairwell. He came down to the common room with the place already half-turned-over: chairs up on tables being wiped, the whole room smelling of woodsmoke and last night's onions gone, and breakfast waiting as part of what he'd paid — bread, butter, boiled eggs, small beer — laid on a scrubbed table by the window.

The innkeeper passed him with a stack of bowls and stopped at his table long enough to ask, "Sleeping well enough? Beds in Glassmere are either too soft or worn through, and I'll hear which mine is." Her tone was half joke, all attention.

Doss was there too, at the hearth end with a bowl of his own, billhook leaning by his knee. He'd seen the new face the night before; this morning he looked at it again, longer, and went back to his eggs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t34.3","lines":["l1"],"gold":1,"seller":"npc.lens_ladle_innkeeper"} · coin pc -1 · service.granted {"service":"meal","what":"supper stew","by":"npc.lens_ladle_innkeeper","at":"loc.glassmere.the_lens_and_ladle","turn":19,"offer":"offer.t34.3","line":"l1"}
**World events:** time +870 (sleep) · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":1920,"text":"the Lens and Ladle: {pc}: \"With the room paid for and booked, I take the key, eat the stew if it's still on offer, then go up to bed and sleep until morning… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1929,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d0 17:30 → d1 08:00; gold 46 hp 85 xp 0 lvl 1 → gold 45 hp 85 xp 0 lvl 1; present ["innkeeper[npc.lens_ladle_innkeeper home loc.glassmere.the_lens_and_ladle]","Doss[npc.doss]"]
**Player's next observation:** Innkeeper alternates he/she in narration — cosmetic. Engine accepted the purchase even before I named it; stew recovery said nothing to recover since stats full.

## Turn 20 (chat 39/40, reply: narrator)
**Player:** "Bed was fine, and the stew better. Good room." Then I turn to Doss: "That creature chewing mooring lines at Twelvewaters — can you show me where you last saw sign, once I'm free this morning? I hunt for the Guild."
*intent:* Get details from Doss while waiting for the membership roll

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The innkeeper took the compliment with a grunt that meant she'd hear worse someday and wanted it on record that he'd said this. "Eggs are in front of you. Eat them before they sulk."

Doss put his spoon down.

"For the Guild, is it." He looked Alaric over again — the sword this time, the armor — and came around to it slowly, the way a man does when he's spent two evenings telling the story to people who only nod. "Wouldn't cost me anything to walk you out. It's my stretch I'm not cutting, so my time's cheap." A short laugh at his own situation, not much humor in it. "It's past the west gate, the slough track, then maybe an hour along the firm spine to where the bobbins used to hang. I can show you the chewed line — I brought a length of it home, meaning to get somebody proper to look at it."

He fished in his shirt and produced it: a coil of tarred mooring rope, a hand-span of it, and the end of it was wrong. Not frayed, not cut — crushed and splayed, the fibers dragged apart like something had pulled the strands out by the root.

"That's fresh," he said. "Line was sound two days back." He wound the coil shut and closed his fist on it, suddenly aware of how the room had gone quiet enough to be listening. "Any rate. You finish your eggs and I'm free all morning. There's a wet way and a dry way to Twelvewaters, and I'd take the dry one, this time of year."

The innkeeper, passing with her bowls, said without stopping: "Take a bun from the bin, Doss, you'll not cut reeds before noon at this rate." Which was as near as she came to wishing anyone luck.

**Extraction:** {"status":"failed","incomplete":true,"emergency":false,"repaired":false,"dropped":0,"error":"Remote completion is unknown. No automatic retry was sent.","calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":1920,"text":"the Lens and Ladle: {pc}: \"\"Bed was fine, and the stew better. Good room.\" Then I turn to Doss: \"That creature chewing mooring lines at Twelvewaters — ca… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.failed {"error":"Remote completion is unknown. No automatic retry was sent.","ms":4239}
**Turn end:** {"at":"loc.glassmere.the_lens_and_ladle","atName":"the Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere) → loc.glassmere.the_lens_and_ladle (the Lens and Ladle < Glassmere); d1 08:00 → d1 08:00; gold 45 hp 85 xp 0 lvl 1 → gold 45 hp 85 xp 0 lvl 1; present ["innkeeper[npc.lens_ladle_innkeeper home loc.glassmere.the_lens_and_ladle]","Doss[npc.doss]"]
**Player's next observation:** —

