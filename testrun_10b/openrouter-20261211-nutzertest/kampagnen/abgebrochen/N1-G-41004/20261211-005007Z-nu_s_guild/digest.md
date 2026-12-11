# Digest 20261211-005007Z-nu_s_guild (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** warrior *i say and look for the skill list*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick warrior class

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
**Player (via text):** heavy slash and guard *i say and finish the choices*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick the two starter skills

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
**Player (via text):** *i look around and head into town to find the adventurers guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i look around and head into town to find the adventurers guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The verge gave onto a cart road, and the cart road gave onto Ashbridge's western gate, where a guard with a boiled-leather jerkin waved Alaric through with a jerk of his chin and went back to arguing with a woman about a wheel tax. Past the arch, the smell of the city reached him first — rendered fat and wet hides from the tanneries, woodsmoke under it, horse dung and fresh bread somewhere behind all of it.

He asked the direction of the Guild with his eyes, not his tongue, and the city answered anyway: a painted sign of crossed spears hung from a gable two streets down, and a knot of muddy men with a loped-load of antlers on a sledge were hauling toward it. He followed the sledge.

Ashbridge worked around him the whole way. A smith's hammer rang off an anvil in an open-front shop, three apprentices beating a red strip flat. A woman sold skewers of smoked pigeon from a brazier, calling prices at the passers-by. Boys swept gutter muck ahead of the tanner's carts. At the corner of the market square the stone bridge stood with its blackened old beam set into the parapet, and a broad-shouldered hunter coming the other way reached out and dragged two knuckles across the char without breaking stride — old habit, done so smooth it hardly looked like anything.

The Guild hall took up most of one side of a cobbled yard: long, low, timber above stone, doors propped open to the morning. The smell inside was lamp oil, beeswax and sweat. To the left, a long counter where a grey-haired man in a Guild tabard was counting coins into a wood miser's tray with a slow, sure rattle. To the right, a broad notice board of fresh pine, five paper slips pinned to it in a neat row, ink still bold on each.

The counter man glanced up, took Alaric's measure in one look — the sword, the armor, the unfamiliar face — and went on counting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.a_nuisance_cat_on_the_verge","title":"A Nuisance Cat on the Verge","kind":"guild_contract","client":"The Ashbridge roadside verge office","giver":null,"rank":"Novice","level":1,"qtype":"minor","payo… · quest.created {"quest":{"id":"quest.boars_rooting_the_millfields","title":"Boars Rooting the Millfields","kind":"guild_contract","client":"Millfields farming household of the Ashbridge countryside","giver":null,"rank":"Novice","level"… · quest.created {"quest":{"id":"quest.quarry_cutting_bones_walk","title":"Quarry Cutting Bones Walk","kind":"guild_contract","client":"The Duskreach crown's quarry survey office","giver":null,"rank":"Novice","level":6,"qtype":"standard"… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.the_widows_herb_basket_at_the_burners_clearing","title":"The Widow's Herb Basket at the Burner's Clearing","kind":"guild_contract","client":"Widow Seva of Ashbridge","giver":null,"rank":"Novice","le…
**World events:** place.updated {"id":"loc.ashbridge.umland","set":{"populations":[{"anchor":"feline","species":"feral wildcat","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_millfields_south_of_ashbridge_countryside (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_millfields_south_of_ashbridge_countryside","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"populations":[{"anchor":"skeleton","species":"waking skeletons","levels":[4,7]}]}} · place+ loc.ashbridge.umland.charcoal_burners_clearing (site, parent loc.ashbridge.umland) · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.counter_man guild counter clerk grey-haired man in a guild tab… · scene.entered {"id":"npc.counter_man","band":null} · entity.updated {"id":"npc.counter_man","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_counter_man.occupation.862ba028.t3","s":"npc.counter_man","p":"occupation","o":"Guild counter clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.counter_man","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.counter_man","tu…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild counter clerk[npc.counter_man home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello im alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"hello im alaric and im here to register"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.1: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.1"), pay exactly this fee and register him.

**Narrator:** The counting stopped. The clerk set his wood tray down, gave the last coin a half-turn with his thumb, and looked Alaric over again — the sword first, the armor second, the face last.

"Alaric." He said it flat, filing the name somewhere. "New in Ashbridge, then." He straightened, hands flat on the counter. "Registration's twenty gold. One-time, all branches, that's the fee everywhere, so don't let anyone at another hall tell you different. That puts you on the rolls here at the Ashbridge branch, Novice rank, and the plate is yours."

He pulled a square of dark steel from a drawer beneath the counter and set it down between them, emblem up — sword and staff crossed behind a plain shield, stamped in bronze. It caught the lamplight dull and heavy.

"Mind the plate tells your name and registry number, nothing else. What you can actually do is the other measure — Power Rank, F through S, and that's measured, not granted. The Guild reads it, never gives it. Plenty of folk come in Novice and outgrow the plate fast."

Behind Alaric, the antler sledge came grinding through the door, and one of the muddy men called out something about a warrant; the clerk lifted a hand, one moment, and turned back.

"Twenty gold, and I'll take your mark in the roll. You paying that now?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** knowledge.gained {"who":"npc.counter_man","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · scene.awareness {"id":"npc.counter_man","level":"aware"} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and say* hello im alaric and im here to register\"","who":["pc"],"about":["npc.counter_man"… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1877,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild counter clerk[npc.counter_man home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** *i nod and pay the twenty gold*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay registration

**Plan:** [[{"seq":1,"type":"pay","to":"npc.counter_man","amount_gold":20,"for":"Guild registration fee","money":{"quote":"the twenty gold"},"recipient_quote":null,"quote":"i nod and pay the twenty gold"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** Twenty gold went into the clerk's hands coin by coin, and he counted it back into the tray with the same unhurried rattle, thumbing each piece once. Then he reached beneath the counter and set a crystal on a worn leather pad — a fist-sized chunk of cloudy quartz, faceted flat where a thousand hands before had touched it.

"All new members stand the stone. It reads what you are, not what the Guild makes you. Hand on it, that's all."

The crystal warmed under Alaric's palm, and a faint light stirred somewhere deep in its cloudy heart — dim, steady, unimpressed. The clerk read it the way he read coin, at a glance and without comment.

"F rank. Common enough to start. Some stay there and do honest work, some don't." He inked a pen, turned the ledger around, and slid it across. "Mark your name under your registry number. Then the plate's yours."

The roll was a heavy book gone soft at the edges, pages of names in a dozen hands. Alaric's line was waiting blank at the bottom of the day's column. He signed, and the clerk blotted it, drew the plate back across the counter, and turned it over with a thumbnail so Alaric could see the back: *ALARIC — ASHBRIDGE HALL — REGISTRY 4471*, fresh-stamped.

"That's you on the rolls. Board's there on the right — read what you like, take what you're able for. Novice work only, till the notches on that rim say otherwise."

While the pen was still warm, a woman leaned in at the counter beside Alaric — travel-stained, a crossbow slung at her back, and a limp to her step that put her weight hard on one side. She'd clearly heard the exchange.

"Fresh off the crystal?" She rubbed her knee without looking at it. "I've a cart coming in from the quarry track tomorrow and my leg's no good for walking the route ahead of it — wildcats been bold this spring, taking chickens off farmyards near the road. Small work, honest coin, if a Novice wants steady company instead of the board. Twelve gold and a hot meal at the wayhouse." She shrugged. "Or ignore me and read the pine, like everyone else. No bother either way."

The clerk went back to his ledger, leaving the choice sitting on the counter between Alaric and the morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.counter_man","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · REJECTED fact:engine_owned_fact  · REJECTED fact:engine_owned_fact  · entity+ npc.crossbow_woman traveller travel-stained woman with a crossbow slu · scene.entered {"id":"npc.crossbow_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_crossbow_woman.occupation.a3757f78.t5","s":"npc.crossbow_woman","p":"occupation","o":"traveller","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.npc_crossbow_woman.armed.84219428.t5","s":"npc.crossbow_woman","p":"armed","o":"crossbow","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · fact.asserted {"fact":{"id":"f.t5.m10.d4_2.1","s":"npc.counter_man","p":"said","o":"Board's there on the right — read what you like, take what you're able for. Novice work only, till the notches on that rim say otherwise.","since":{"t… · thread.set {"thread":{"id":"thread.t5.1","text":"The crossbow woman asks a Novice to walk ahead of her cart from the quarry track tomorrow, guarding against bold wildcats; wages twelve gold and a hot meal at the …
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild counter clerk[npc.counter_man home loc.ashbridge.guild_hall]","traveller[npc.crossbow_woman]"]
**Player's next observation:** the woman offers an escort job not on the board, 12 gold and a meal

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** *i glance at her* maybe, let me look at the board first *i step over to the noticeboard and read the five slips*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* check the board before deciding

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"i step over to the noticeboard and read the five slips"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**A Nuisance Cat on the Verge** (1) · counts: grown wildcat kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported individuals L1–1 · …

**Narrator:** The board held five slips, pinned in a neat row. He read them top to bottom while the antler men argued at the counter about a warrant and the clerk's pen scratched on.

The first was a wildcat — one feral cat gone bold at the roadside verge outside the gate, clawing travellers' packs. Thirty-five gold, and the sort of thing a man with a new sword and a fresh plate might actually manage.

The next two ran heavier. Boars in the turnip fields south of the city, three of them wanted dead, and the notice itself said the reported animals ran bigger than his level. Below that, a crown posting: waking skeletons among the abandoned quarry workings on the old east track, four of them, a hundred and sixty gold. Both offered real money for work that plainly wasn't Novice work, or wasn't only Novice work.

The fourth asked for level one of Mossback Warrens cleared — the goblin hill east of the city, half a day out along the old quarry track. Sixty gold, with the Guild's own warning stamped at the bottom that a matching rank guaranteed nothing down a goblin tunnel.

The last was the widow's. An old woman named Seva had left her woven herb basket behind at a charcoal-burner's clearing two days ago when she fled a storm. Fetch it back to this hall and seventy gold went to the work. Nobody else's errand — her own.

Behind him, the crossbow woman had stayed at the counter, resting her weight on the wood, watching him read without hurry.

"Anything there suit?" she asked. "Or you still weighing mine? No rush today — the cart rolls at first light either way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.counter_man","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strike","… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.a_nuisance_cat_on_the_verge","quest.boars_rooting_the_millfields","quest.quarry_cutting_bones_walk","quest.clear_mossback_warrens_level_1","quest.the_widows_he…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_millfields_south_of_ashbridge_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars Rooting the Millfields","turn":6,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Quarry Cutting Bones Walk","turn":6,"minute":555}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":6,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.charcoal_burners_clearing","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Widow's Herb Basket at the Burner's Clearing","turn":6,"minute":555}} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i glance at her* maybe, let me look at the board first *i step over to the noticeboard and read the five slips*\"",… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1788,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild counter clerk[npc.counter_man home loc.ashbridge.guild_hall]","traveller[npc.crossbow_woman]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** *i turn back to her and nod* the wildcat job suits me fine for today. cart walk sounds good for tomorrow *i press the accept slip for the cat notice*
*HUD:* {"steps":[{"step":"quest:quest.a_nuisance_cat_on_the_verge","ok":true}],"looks":null,"problem":null}
*intent:* take the wildcat job, consider escort tomorrow

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.a_nuisance_cat_on_the_verge","quote":"the wildcat job suits me fine for today. cart walk sounds good for tomorrow *i press the accept slip for the cat notice*"}]]
**Engine lines to narrator:** 1. ACCEPTS — "A Nuisance Cat on the Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wildcat kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's one feral wildcat that has been clawing travellers' packs on the verge at the public roadside verge outside Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the wildcat slip down from the board, stamped it, and scratched a line in his ledger before holding it out.

"A Nuisance Cat on the Verge — that's yours now, active as of this morning." The slip was stiff paper, the Guild's seal a raised wax disc gone cool and hard. "Thirty-five gold at any front desk when it's done. Slip's your proof — keep it dry. Kill the animal, the seal goes READY, you bring it back here and we settle. Nobody else pays you for Guild work, no matter who thanks you out there."

He dipped his pen again. "Cat's been working the roadside verge north of the gate, clawing packs off careless travellers. Grown one, by the reports. It'll run if it can and claw if it can't, so mind your hands."

Beside him, the woman with the crossbow nodded once, satisfied. "Cart rolls at first light tomorrow. North gate, where the quarry track leaves the road — I'm Wenna Spearwife, I'll be the one on the seat with the crossbow." She pushed off the counter, favoring her bad leg, and limped for the door. "Twelve gold and a hot meal at the wayhouse. Come find me or don't, no bother."

Then she was gone into the morning noise outside, and the clerk was already turning to the antler men and their warrant.

The slip sat in Alaric's hand, the day open, the north gate a short walk through morning traffic — carts, geese, a smith's hammer somewhere behind the houses — to where the road left the city and the verge began.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.a_nuisance_cat_on_the_verge","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.a_nuisance_cat_on_the_verge","name":"Guild contract slip: A Nuisance Cat on the Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["ques…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.a_nuisance_cat_on_the_verge","s":"pc","p":"accepted_contract","o":"A Nuisance Cat on the Verge","since":{"turn":7,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard… · knowledge.gained {"who":"npc.counter_man","about":"f.pc.accepted.quest.a_nuisance_cat_on_the_verge","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.crossbow_woman","about":"f.pc.accepted.quest.a_nuisance_cat_on_the_verge","stance":"knows","source":"witnessed","turn":7,"minute":555} · entity.updated {"id":"npc.crossbow_woman","set":{"name":"Wenna Spearwife","known_name":null,"descriptors":["wenna spearwife","traveller","travel-stained woman with a crossbow slu"]}} · scene.left {"id":"npc.crossbow_woman"} · entity.updated {"id":"npc.crossbow_woman","set":{"at":"loc.ashbridge.guild_hall","away":{"where":null,"since":555}}} · thread.set {"thread":{"id":"thread.t5.1","text":"The crossbow woman asks a Novice to walk ahead of her cart from the quarry track tomorrow, guarding against bold wildcats; wages twelve gold and a hot meal at the wayhouse","kind":"r… · thread.set {"thread":{"id":"thread.t7.1","text":"Wenna Spearwife will roll her cart at first light tomorrow from the north gate, where the quarry track leaves the road; she offers twelve gold and a hot meal at the wayhouse — 'Come … · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: …
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild counter clerk[npc.counter_man home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i pocket the slip and head out the door toward the north gate*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to the wildcat job

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the north gate"},"quote":"i pocket the slip and head out the door toward the north gate"}]]
**Engine lines to narrator:** 1. MOVES — to the north gate, within Adventurers' Guild hall, Ashbridge: he stays at Adventurers' Guild hall, Ashbridge; no other place is reached by this step.

**Narrator:** The door gave onto morning traffic and noise — a man leading two donkeys loaded with firewood, a woman arguing the price of geese, the smell of bread from a bakehouse vent. The street ran downhill toward the market square, and beyond the rooftops the north gate showed as a gap in the wall where the road thinned into open country.

Alaric joined the flow. Porters sweated past with bales, a knot of children chased a dog between legs and cart wheels, and somewhere behind the housefronts a smith's hammer kept its steady two-beat. A carter saw the sword at his hip and the fresh plate and gave him the once-over that country in Duskreach gave any armed man: brief, measuring, nothing more.

The streets bent and narrowed toward the north side, patched stonework underfoot, smoke and horse dung and the river-tang of tanneries somewhere to the east. The crowd thinned as he went, houses giving way to stable yards and the backs of gardens, until the wall stood close on his left and the gate towers rose ahead — timber-reinforced, a horn hanging by the watchman's elbow, the quarry track plain beyond it as a pale line running out into fields and hedgerow.

The road out was not empty. A milk cart rolled through the gate with a nod to the watch, and two farmhands leaned on the gatepost talking, pitchforks idle at their sides. Whatever waited on the verge beyond, it waited out there where the grass began.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i pocket the slip and head out the door toward the north gate*\"","who":["pc"],"about":["npc.counter_man"],"witness… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":893,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild counter clerk[npc.counter_man home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i pass through the gate and look along the verge for the wildcat*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head out on the cat job

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.verge","relation":"exit","quote":"i pass through the gate"},{"seq":2,"type":"activity","kind":"search","what":"the verge for the wildcat","minutes":null,"until":null,"quote":"look along the verge for the wildcat"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the verge for the wildcat for a while at public roadside verge outside Ashbridge, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 75) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.ashbridge.verge","events":[{"t":"check.recorded","d":{"what":"the verge for the wildcat","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":75,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge","focus":["verge","wildcat"],"found":null,"sig":""}}]}]

**Narrator:** The gate watch let him through with a bored glance, and the road ran out between hedgerows into open morning. The verge was the grassy strip where the road widened before the fields took over — torn patches in the turf, a wheel rut full of last night's rain, a scatter of dropped cloth scraps and a split sack someone had dragged clear of the traffic. Puncture marks in the weave said the cat had been here often enough.

He walked it slowly, north along the roadside, checking the long grass at its edge, the ditch, the hedge bottom where a cat might lie up in the day.

He found old clawed packs, a chicken bone, a boot-print or two — none of it new, none of it moving. No tracks in the damp ground fresher than yesterday's carts. The hedges held sparrows and nothing bolder. Somewhere a hunter's own eye would have caught a shape or a sound; nothing offered itself now. The wildcat was somewhere that wasn't here, or here and unhunted by day.

Half an hour of it and the verge had told him what it had: the beast worked this ground at some hours, and this was not one of them, or not one of its moods. The morning traffic rolled past — a hay wain, a man on a mule — and the fields went on being fields.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the verge for the wildcat","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":75,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge","focus":["verge","wildcat"…
**World events:** entity.updated {"id":"npc.counter_man","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.verge · time +15 (travel) · time +30 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":600,"text":"public roadside verge outside Ashbridge: {pc}: \"*i pass through the gate and look along the verge for the wildcat*\"","who":["pc"],"about":[],"witnesses":["pc"… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1499,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:15 → d0 10:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** search failed, no fresh tracks found

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** *i keep walking the verge, checking the ditch and hedgerows for the cat*
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* look for tracks, check quest details

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the ditch and hedgerows for the cat","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"i keep walking the verge, checking the ditch and hedgerows for the cat"}]]
**Engine lines to narrator:** 1. SEARCHES the ditch and hedgerows for the cat for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 1) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The ditch told the story before the hedgerow did. A fresh track in the ditch mud — round pad, claw-marks showing, not an hour old — followed the waterline north. Twenty paces on, another. The grass at the ditch top showed a flattened drag where something heavy had moved low, then a scat of bones and fur caught on a thorn.

The trail ran on into a hedge gap where the ground rose to a patch of rough scrub at the field's corner, bramble and gorse with a tumbled stone wall behind it. In the bramble's shade, pressed flat against the old wall, the wildcat lay blinking in the half-light.

It was bigger than a farm cat and rangier — mottled grey-brown, a torn ear, a face all scar and suspicion. It had probably slept through his whole walk up the verge, and the moment it saw him it stopped being anything that slept.

It came off the wall in one motion, landed low, and stood there with its tail lashing thick and its ears flat to its skull. A growl came out of it, steady and rough, the kind that meant business and not warning. It shifted its weight back onto its haunches, watching his hands, his sword, his throat — and waited for him to make it necessary.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the ditch and hedgerows for the cat","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":1,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.ashbridge.verge","focus":["ditch","h…
**World events:** entity+ mon.wildcatverge bigger and rangier than a farm cat, mott wildcat.v… · scene.entered {"id":"mon.wildcatverge","band":null} · entity.updated {"id":"mon.wildcatverge","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.wildcatverge","set":{"anchor":"feline","profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","max_hp":30,"atk":10,"def":0,"mdef":0,"init":13,"attack… · scene.position {"id":"mon.wildcatverge","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.wildcatverge","level":"aware"} · fact.asserted {"fact":{"id":"f.t10.m20.d5_4.1","s":"mon.wildcatverge","p":"hunt_sign","o":"fresh tracks, drag and bone scat along the ditch running north to the corner scrub","since":{"turn":10,"minute":600},"until":null,"visibility":… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":620,"text":"public roadside verge outside Ashbridge: {pc}: \"*i keep walking the verge, checking the ditch and hedgerows for the cat*\"","who":["pc"],"about":["mon.wildca… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2635,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:00 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["bigger and rangier than a farm cat, mott*[mon.wildcatverge]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** *i draw my sword and circle to face it, sword low* come on then
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"aim:mon.wildcatverge","ok":true}],"looks":null,"problem":null}
*intent:* start the fight and attack the cat

**Plan:** [[]]
**Engine lines to narrator:** 

**Narrator:** The cat answered his draw before the steel finished clearing the scabbard. It came in low and fast off its haunches, a smear of grey-brown, and raked across his forearm where his sleeve rode up — three hot lines through the leather before he'd fully squared his feet.

He swung down into its lunge. The blade caught it mid-air, a flat-edged impact that knocked the beast sideways and opened a long tear along its flank. It hit the turf, rolled, and came up again anyway — blood matting the fur along its side, breath rasping through its teeth.

It struck once more, quicker this time, snapping at his thigh. He half-turned and its teeth scored his leg instead of the meat of it, another sting above the boot-top, and then it was back off him again, circling, low, its growl gone ragged and wet.

He kept his sword low and his feet under him, breath coming steady. "Come on then."

The cat's torn ear twitched. It was slower now — favoring the flank, weight wrong on its hind leg — but its eyes were still on his throat, and its tail still lashed. Seven feet of grass and ditch-edge lay between them, and it stood its ground, sides heaving.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":2,"order":["mon.wildcatverge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"ra… · resource.changed {"id":"pc","resource":"hp","value":79} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":890,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 79 xp 0 lvl 1; present ["bigger and rangier than a farm cat, mott*[mon.wildcatverge]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** *i finish it with a heavy slash*
*HUD:* {"steps":[{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}
*intent:* kill the wildcat

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.wildcatverge","quote":"*i finish it with a heavy slash*"}]]
**Engine lines to narrator:** 

**Narrator:** He closed the seven feet in two strides and put his whole shoulder behind it. The heavy slash came down through its guard and through the beast both — a jolt up his arm as the blade bit deep across the shoulder and into the wall-stone behind it, and then the weight of the cat sagging off the edge and onto the turf.

It kicked twice, claws tearing at grass, and stopped.

The growl ran down into a thin whine and then nothing. Up the road the hay wain creaked on its way, the mule-man gone past, the morning as ordinary as it had been all along. The cat lay in the ditch grass with its flank torn and its one torn ear flat in the mud, big as they'd said, rangy and scarred, the trouble of the verge done.

He got his breath back. The forearm stung where the first rake had opened his sleeve; the bite above his boot-top throbbed with each heartbeat, but neither was anything bleeding freely.

As he stood over it, a pelt, a claw and a fang worth taking had come loose of the kill — into his pouch with them, whatever the parts-buyer at the hunter's exchange thought of F-rank goods.

The contract slip in his pocket had gone warm against his leg, its Guild seal showing READY.

The city lay behind him, a quarter-hour's walk back through the gate.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.wildcatverge","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Feral Wildcat A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:warrior.heavy_slash"} · encounter.ended {"id":"enc.t11","summary":{"defeated":["mon.wildcatverge"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18… · object.created {"object":{"id":"obj.loot.feral_wildcat.pelt.f","name":"F-Rank Feral Wildcat Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","… · object.created {"object":{"id":"obj.loot.feral_wildcat.claw.f","name":"F-Rank Feral Wildcat Claw","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","… · object.created {"object":{"id":"obj.loot.feral_wildcat.fang.f","name":"F-Rank Feral Wildcat Fang","kind":"resourc…
**World events:** fact.asserted {"fact":{"id":"f.mon.wildcatverge.status.t12","s":"mon.wildcatverge","p":"status","o":"dead","since":{"turn":12,"minute":620},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","enc… · knowledge.gained {"who":"pc","about":"f.mon.wildcatverge.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":620} · memory.recorded {"memory":{"id":"m.enc.t11","turn":12,"minute":620,"text":"Fight at public roadside verge outside Ashbridge: {pc} (Basic Attack, Heavy Slash) vs the bigger and rangier than a farm cat, mott — killed.","who":["pc","mon.wi… · entity.updated {"id":"mon.wildcatverge","set":{"looted":"enc.t11"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1721,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:20 → d0 10:20; gold 30 hp 79 xp 0 lvl 1 → gold 30 hp 79 xp 60 lvl 1; present ["bigger and rangier than a farm cat, mott*[mon.wildcatverge dead]"]
**Player's next observation:** —

## Turn 13 (chat 25/-1, reply: none)
**Player (via text):** *i wipe my blade clean on the grass and start the walk back through the gate to turn in the slip*
*HUD:* {"steps":[],"looks":null,"problem":"no reply after the message"}
*intent:* return to guild, turn in cat job

**Plan FAILED:** []
**Engine lines to narrator:** 

**No reply:** 

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:20 → d0 10:20; gold 30 hp 79 xp 60 lvl 1 → gold 30 hp 79 xp 60 lvl 1; present ["bigger and rangier than a farm cat, mott*[mon.wildcatverge dead]"]
**Player's next observation:** —

