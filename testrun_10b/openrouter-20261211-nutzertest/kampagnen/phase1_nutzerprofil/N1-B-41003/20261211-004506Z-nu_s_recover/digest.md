# Digest 20261211-004506Z-nu_s_recover (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** *i choose the warrior class*
*HUD:* {"steps":[],"looks":[{"hud":["class=Warrior","confirm-class"],"steps":[{"step":"class=Warrior","ok":false,"problem":"no such control on the screen"}],"note":"\"class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* pick warrior as base class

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
**Player (via text):** *i pick Heavy Slash and Guard*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* finish character creation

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
**Player (via text):** *i make my way into Ashbridge and look for the adventurers guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go to the guild to register

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i make my way into Ashbridge and look for the adventurers guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road fed him down toward the river gate with the morning traffic: cartwheels creaking, a drover swearing at her pigs, the smell of woodsmoke and wet stone mixing with something richer from the tanneries downstream — hides and lime and the faint sweet rot of the curing yards. Ashbridge announced itself that way long before its walls showed.

The gate wardens barely looked at him. One held up a hand to a wine wagon, waved the rest through. Inside, the streets ran downhill toward the water, cobbles worn glossy, shopfronts open to the air — a smith's yard ringing away somewhere behind a fence, a stall of skewers and onions, two children chasing a dog under the legs of a man carrying a tanned hide rolled over his shoulder like a log. The hide was still stiff with salt. The city smelled of its own trade and did not apologize for it.

A woman leaning in a doorway gave him directions without being asked twice — everyone asked, apparently, she said, that time of morning. Down Rope Lane, over the little canal bridge, and it was the big stone building with the boar's head over the door, can't miss it unless you're blind.

The bridge over the main river confirmed the city's name: broad, old, its parapet polished at one spot where a blackened beam was set into the stone. A returning hunter, shield-boss dented, walked past and tapped it two fingers without breaking stride, and his companion did the same.

The Guild hall stood on the far bank where the road widened — squat, solid, more warehouse than temple, the boar's head carved scowling above double doors that stood open to the morning. Through them came warm air, lamplight, the murmur of voices, and the smell of old ale soaked into floorboards.

Inside, the hall opened up: a long counter, a notice board along the left wall thick with paper, a few tables where men and women in travel-worn gear sat over breakfast and worse coffee. A clerk behind the counter was sorting slips. She glanced up at him, pen pausing.

New face, that much was plain.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_the_feral_dogs_at_the_verge","title":"Cull the Feral Dogs at the Verge","kind":"guild_contract","client":"Guild board of Ashbridge","giver":null,"rank":"Novice","level":1,"qtype":"minor","payou… · quest.created {"quest":{"id":"quest.a_serpent_in_the_sunken_millrace","title":"A Serpent in the Sunken Millrace","kind":"guild_contract","client":"Millers of the Ashbridge countryside","giver":null,"rank":"Novice","level":1,"qtype":"m… · quest.created {"quest":{"id":"quest.thin_the_boar_sounder_in_the_old_quarry_track_woods","title":"Thin the Boar Sounder in the Old Quarry Track Woods","kind":"guild_contract","client":"Duskreach roadwardens","giver":null,"rank":"Novic… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.the_storm_wardens_copper_weathervane","title":"The Storm-Warden's Copper Weathervane","kind":"guild_contract","client":"Tempest-Warden Orvain, keeper of the Ashbridge rooftops","giver":null,"rank":"…
**World events:** place.updated {"id":"loc.ashbridge.umland","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,3]}]}} · place+ loc.ashbridge.umland.sunken_millrace_in_the_ashbridge_countryside (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.sunken_millrace_in_the_ashbridge_countryside","set":{"populations":[{"anchor":"serpent","species":"marsh adder","levels":[1,1]}]}} · place+ loc.ashbridge.umland.woods_along_the_old_quarry_track_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.woods_along_the_old_quarry_track_east_of_ashbridge","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge (site, parent loc.ashbridge.verge) · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.clerk_ashbridge_guild clerk woman sorting slips behind the long coun · scene.entered {"id":"npc.clerk_ashbridge_guild","band":null} · entity.updated {"id":"npc.clerk_ashbridge_guild","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_ashbridge_guil.occupation.d702c3f4.t3","s":"npc.clerk_ashbridge_guild","p":"occupation","o":"clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":fa… · scene.position {"id":"npc.clerk_ashbridge_guild","band":"SHORT","cover":"none"} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.appear…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* morning, my names Alaric and im here to register as an adventurer
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk up to the counter"},{"seq":2,"type":"guild.register","quote":"im here to register as an adventurer"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Adventurers' Guild hall, Ashbridge: he stays at Adventurers' Guild hall, Ashbridge; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.2: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.2"), pay exactly this fee and register him.

**Narrator:** "Morning to you." The clerk set her pen down across the slips she'd been sorting and gave him the once-over — the sword, the armor, the look of someone who'd walked in off a road rather than out of a Guild history. Nothing in her face judged it either way.

"Alaric. Right." She pulled a ledger toward herself and turned it around, blank page up. "Registration's twenty gold, one time, and that's you in the rolls for life. You start at Novice — that's the bottom rank, don't take it as an insult, everyone starts there. What you can actually do is another thing entirely; the Guild measures that separate, when it comes to it. We never grant strength, we only write down what's already there."

She tapped the ledger with one finger. "What the twenty buys you: contract access at every branch, the boards, the broker prices on materials, and a plate with your name on it. What it doesn't buy you is anyone pulling you out of trouble. You take a job, you finish it or you report back why you didn't."

Behind him someone laughed at a corner table; the smell of fried onions drifted in from the street. The clerk waited, hands flat on the ledger.

"Twenty gold, cash, and you sign the book. Want to go on with it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and say* morning, my names Alaric and im here to register as an adventurer\"","who":["pc"],… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1315,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** aye lets do it *i say and pay the 20 gold to register*
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.2","ok":true}],"looks":null,"problem":null}
*intent:* pay registration fee

**Plan:** [[{"seq":1,"type":"guild.register","quote":"aye lets do it"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"pay the 20 gold"},"quote":"i say and pay the 20 gold to register"}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins counted out with a click, the clerk swept them off the ledger into a drawer and turned the book to face him properly.

"Sign there. Forename's enough; the rolls go by what you're called."

Alaric signed. She blotted it, consulted nothing, wrote *Alaric — Ashbridge — this day* in a steady hand, and reached under the counter for a flat piece of dark steel. While she stamped it, she nodded toward a shoulder-high block of crystal set into the counter's end, its facets dull as river ice.

"And the measuring stone, before I forget. Just a hand on that a moment."

The crystal warmed faintly under his palm — then brightened, a pulse of pale light running up through it and settling. The clerk glanced at it, unimpressed and unsurprised.

"F. That's your measured strength, mind — separate scale from the Guild ranks. Most starting swords are F or E. You'll climb or you won't; the stone only writes down what's true."

She slid the plate across. It was palm-sized, dark steel, the crossed sword and staff behind a round shield stamped in bronze on dark green. His name on the back, and *Ashbridge*, and a registry number. The rim unnotched — a Novice plain and simple.

"There. Alaric, Novice, Ashbridge hall." She half-smiled. "The board's on the left wall. Novice work's the near end — mostly the small stuff, and no shame in starting small. Read it through, take a slip to me if something suits, and I'll make it active." She was already reaching for the next pile of slips. "Good hunting."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"aye lets do it *i say and pay the 20 gold to register*\"","who":["pc"],"about":["npc.clerk_ashbridge_guild"],"witnes… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1114,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** *i walk over to the board and read through the novice contracts, looking for a job to find something lost*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* check the quest board

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"i walk over to the board and read through the novice contracts, looking for a job to find something lost"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Feral Dogs at the Verge** (3) · counts: grown dog kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 3 kills total · reported individuals L1–3 ·…

**Narrator:** The board was a wall of paper gone grey at the edges, layers of pins and old nail-holes, the newest slips at eye level with the ink still sharp. The near end, where the clerk had said, carried the Novice work: dog culls, a serpent in some drowned millrace, boars along a quarry track, and a warrens clearance that had drawn three takers' names already in the margin — none of it lost property, all of it blood work.

Toward the end of the row, one slip stood out. A careful hand, not the Guild's own scrawl, and the reward inked rather than printed.

*The Storm-Warden's Copper Weathervane.* Last autumn's gale had torn the copper vane from the old roadside shrine post on the verge outside Ashbridge and thrown it into the scrub before anyone could mark where it fell. The client — a Tempest-Warden Orvain, keeper of the Ashbridge rooftops, whoever that was — wanted it found and returned to the Guild for him. Forty-five gold for a walk into the scrub with his eyes open.

He read it twice. Around him the hall went on with its morning: coffee poured, boots on floorboards, a pair of Provens arguing pleasantly over somebody's map, the clerk's pen scratching behind the counter. The vane slip swayed faintly in the draught from the door, pin loosening, its corner already curling.

A finding job. Something lost, something to be looked for — and if the scrub had kept it a whole winter, it wouldn't give it up to a man who couldn't read the ground.

The slip was still there to be taken down and brought to the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk_ashbridge_guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_feral_dogs_at_the_verge","quest.a_serpent_in_the_sunken_millrace","quest.thin_the_boar_sounder_in_the_old_quarry_track_woods","quest.clear_mossback_wa…
**World events:** place.updated {"id":"loc.ashbridge.umland.sunken_millrace_in_the_ashbridge_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Serpent in the Sunken Millrace","turn":6,"minute":55… · place.updated {"id":"loc.ashbridge.umland.woods_along_the_old_quarry_track_east_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Thin the Boar Sounder in the Old Quarry Track Wo… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":6,"minute":555}} · place.updated {"id":"loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Storm-Warden's Copper Weathervane","turn":6,"minute":555}} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk over to the board and read through the novice contracts, looking for a job to find something lost*\"","who":… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2094,"repaired":false,"deltas":1,"reje…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** *i take the weathervane slip down and bring it to the clerk* ill take this one
*HUD:* {"steps":[{"step":"quest:quest.the_storm_wardens_copper_weathervane","ok":true}],"looks":null,"problem":null}
*intent:* accept the weathervane job

**Plan (repaired):** ["",[{"seq":1,"type":"quest.accept","quest":"quest.the_storm_wardens_copper_weathervane","quote":"ill take this one"}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Storm-Warden's Copper Weathervane" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The weathervane is found and brought back to the Adventurers' Guild hall, where the keeper may reclaim it.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER Copper weathervane (lost at: Old roadside shrine post on the verge; found anywhere, it counts); REACH Old roadside shrine post on the verge (not needed for the full goal)). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (45 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Good eye," the clerk said, taking the slip. She read it over once, more for form than need, dipped her pen and entered it in the ledger — *Alaric, Novice, the Storm-Warden's vane, this day* — then pressed the Guild's green wax seal to the slip's bottom edge and held it out.

"Active as of now. The verge is the roadside stretch west of the west gate, maybe an hour's walk, and the shrine post stands close enough to the road to find without trying. The scrub around it, that's your work." She passed the slip over, seal warm from her hand. "Careful what you promise the brush, out there. Country folk take their shrines serious — leave a coin if you've a mind, it costs nothing and offends nobody."

Behind him, over by the long tables, two traders had gone up over the price of a hide — one slapping the leather, the other jabbing a finger at a scale — and half the hall had turned to watch with the idle pleasure of people whose own business was done.

"That's the last of it," the clerk said, already reaching back for her pile. "Bring it back here and the desk pays out. Forty-five gold, straight from the Guild's own drawer." She nodded at the door. "Good hunting."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_storm_wardens_copper_weathervane","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_storm_wardens_copper_weathervane","name":"Guild contract slip: The Storm-Warden's Copper Weathervane","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_storm_wardens_copper_weathervane","s":"pc","p":"accepted_contract","o":"The Storm-Warden's Copper Weathervane","since":{"turn":7,"minute":555},"until":null,"visibility":"public","im… · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.accepted.quest.the_storm_wardens_copper_weathervane","stance":"knows","source":"witnessed","turn":7,"minute":555} · REJECTED fact:guild_canon  · time +5 (narration) · scene.awareness {"id":"npc.clerk_ashbridge_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i take the weathervane slip down and bring it to the clerk* ill take this one\"","who":["pc"],"about":["npc.clerk_a… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":true,"kind":"life","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3206,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i nod and head out toward the west gate* thanks, good hunting to me
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* leave for the verge

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the west gate"},"quote":"i nod and head out toward the west gate"}]]
**Engine lines to narrator:** 1. GOES — to the west gate, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The morning streets took him west with the day's work: carts of split firewood, a woman driving geese with her apron, two men on a ladder patching the upper course of a wall where frost had bitten it. The smell of the smith quarter gave way to horse and dust as the road bent toward the gate.

Ashbridge's west gate was a thick double tower, the road running through an arrow-straight passage between portcullis grooves worn smooth. A bored guardsman checked nothing but faces, nodded at Alaric's sword as a thing people carried, and waved him through with the rest of the morning traffic — a carter, a boy with a basket of squab, two walkers in patched wool who talked through the whole tunnel without breaking step.

Beyond, the road ran out between hedged fields. The land rolled gently westward, long views and wind off the open country, crows working a ploughed strip to the north. An hour, the clerk had said, and the walk gave it: the sun climbing, the mud of the verge drying in rings around hoofprints, a shrine post at last coming into sight ahead where the road topped a shallow rise.

It was a plain oak post, grey with weather, a little peaked cap of shingles over where the vane ought to have turned. The iron rod that had held it stood bare, its fixing bracket bent outward and down, pointing into the scrub — a ragged stretch of broom, bramble and heather some fifty paces deep, running along the roadside bank. A narrow animal track cut into it, the only clear way in. Nothing moved in it that the wind didn't move.

Under the post, in a worn hollow of the base, lay two or three small coins already — other people's respect, green with age.

The scrub waited, silent except for the wind in the broom, and the bent bracket pointed its way.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.the_storm_wardens_copper_weathervane","objective":"REACH Old roadside shrine post on the verge","status":"done"}
**World events:** entity.updated {"id":"npc.clerk_ashbridge_guild","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge · place.updated {"id":"loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge","set":{"known":"visited","visited":{"turn":8,"minute":560}}} · time +15 (travel) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":575,"text":"Old roadside shrine post on the verge: {pc}: \"*i nod and head out toward the west gate* thanks, good hunting to me\"","who":["pc"],"about":[],"witnesses":["pc"… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5639,"repaired":false,"deltas":3,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge","atName":"Old roadside shrine post on the verge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge (Old roadside shrine post on the verge < public roadside verge outside Ashbridge); d0 09:20 → d0 09:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i look for the animal track and follow it into the scrub, searching the ground for the vane*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* search the scrub for the weathervane

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the copper weathervane, following the animal track into the scrub","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"i look for the animal track and follow it into the scrub, searching the ground for the vane"}]]
**Engine lines to narrator:** 1. SEARCHES the copper weathervane, following the animal track into the scrub for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 36) → SUCCESS — he finds Copper weathervane (obj.q.the_storm_wardens_copper_weathervane.a2), the thing of the contract "The Storm-Warden's Copper Weathervane": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).

**Narrator:** The track was barely a path — a hare's way, worn dark through the broom, its edges beaded with old cobwebs. Alaric bent into it and the scrub closed behind him, bramble catching at his armor, the road sounds thinning to wind and the tick of stems against each other.

He worked it slowly, reading the ground as he went. Rabbit droppings, a bit of wool snagged grey on a thorn, a patch of ground where something dog-sized had rolled and flattened the heather — a mark maybe a week old, the pressed stems still pale. The wind blew steadily from the east, carrying the crows and the far gate-horns, and the sun made the wet gorse behind him warm and resinous.

Twenty paces in, on the far side of the animal track where the broom gave onto bare heather, the light came back at him. Not the pale gleam of quartz or a dropped bottle-glass — a warm, hammer-marked red.

The vane lay half-sunk in a sheep-sized hollow where the gale had driven it in like a thrown knife, prongs downward. It was a cockerel, wrought copper gone dull green at the edges and bright copper at the fresh scratches, its tail fin bent but whole, the stub of its fixing socket still below the body. Around it the earth was heaved and cracked from the impact of a gale that had thrown it all this way and nobody had come to dig it out all winter.

The metal, when the heather was pushed aside, ran cold under his fingers. It had sat in the scrub a full winter — the hollow partly filled with leaf-mold, a worm found its way beneath the socket — but the whole of it was there, and the thing the contract named was this thing, plainly.

It lay loose, the packed earth giving it a little rattle when the wind pushed at the broom overhead.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.the_storm_wardens_copper_weathervane.a2","name":"Copper weathervane","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"A hand-hammered copper rooster vane, weathered green, its iron spi… · check.recorded {"what":"the copper weathervane, following the animal track into the scrub","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":36,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.ashbr…
**World events:** time +15 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":590,"text":"Old roadside shrine post on the verge: {pc}: \"*i look for the animal track and follow it into the scrub, searching the ground for the vane*\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1428,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge","atName":"Old roadside shrine post on the verge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge (Old roadside shrine post on the verge < public roadside verge outside Ashbridge) → loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge (Old roadside shrine post on the verge < public roadside verge outside Ashbridge); d0 09:35 → d0 09:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** the take control on the ground panel was not a usable key, so i typed picking it up instead

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i pick up the weathervane and dust it off* there you are. now back to the guild
*HUD:* {"steps":[],"looks":[{"hud":["✎ Take"],"steps":[{"step":"✎ Take","ok":false,"problem":"no such control on the screen"}],"note":"\"✎ Take\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* pick up vane, head back

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.the_storm_wardens_copper_weathervane.a2","qty":1,"quote":"i pick up the weathervane and dust it off"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","quote":"now back to the guild"},{"seq":3,"type":"quest.turn_in","quest":"quest.the_storm_wardens_copper_weathervane","partial":null,"needs":2,"quote":"back to the guild"}]]
**Engine lines to narrator:** 1. TAKES — Copper weathervane along. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 3. TURNS IN — "The Storm-Warden's Copper Weathervane": the world has established the contract outcome; the Guild accepts the turn-in and pays 45 gold. Wallet 75 gold. He hands over Copper weathervane; the Guild takes it for its client.

**Narrator:** The vane came free with a sucking sound, a worm wriggling away from the light, and the copper rang dully against his greave as he stood it up. The cockerel's beak was bent half a fingerwidth out of true, the tail fin dented, but whole — nothing the fixing bracket back on its post couldn't live with.

The walk back went by under a brightening sky, the hedgerows loud with chaffinches now, and the west gate took his toll of the day's traffic without asking. Inside, the mid-morning market smell of warm bread and horse reached up the street, and the Guild hall's long room was louder than he'd left it — a knot of young adventurers arguing by the board, boots on the stair to the upper floor.

At the counter, the same clerk was working through a stack of slips. She saw the copper glinting over his shoulder before she saw him.

"Ha. That was quick, wasn't it." She set her pen down, wiped her hands on her apron and took the vane with both arms, turning it in the light. "Prongs bent, some green on it. A winter out in the weather does that." She looked at the hollow of the socket, the impact scratches, and nodded once at whatever the thing told her. "That's the vane. The desk will take that as done."

She carried it over to the pay drawer at the hall's end, checked the slip against her ledger, drew out a cloth pouch of coin and counted it out on the counter where he could see every piece.

"Forty-five gold. Count it if you like, they'd expect that of a Guild man." She slid the pouch across the worn wood and took the completed slip back, filing it in a tray marked with a red string. "The Storm-Warden's man will fetch it from here. There's usually a nod of thanks in it somewhere, in time — folk don't forget who brings their weather back."

She was already reaching for the next slip in her stack.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.the_storm_wardens_copper_weathervane.a2","to":{"entity":"pc"}} · object.consumed {"id":"obj.q.the_storm_wardens_copper_weathervane.a2","by":"guild","qty":1} · coin pc 45 · transaction.completed {"to":"pc","from":"guild","gold":45,"for":"The Storm-Warden's Copper Weathervane","quest":"quest.the_storm_wardens_copper_weathervane","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":115,"amount":115,"reason":"Quest XP: The Storm-Warden's Copper Weathervane","quest":"quest.the_storm_wardens_copper_weathervane"} · level.up {"id":"pc","level":2,"xp_after":15,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_storm_wardens_copper_weathervane","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":3,"result":"full","tier":"full","perf":["recover:obj.q.the_storm_wardens_copper_weathervane.a2","…
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_storm_wardens_copper_weathervane","s":"pc","p":"completed_contract","o":"The Storm-Warden's Copper Weathervane","since":{"turn":10,"minute":605},"until":null,"visibility":"public",… · REJECTED coin.gift:guild_payout  · scene.entered {"id":"npc.clerk_ashbridge_guild","band":null} · scene.awareness {"id":"npc.clerk_ashbridge_guild","level":"aware"} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.completed.quest.the_storm_wardens_copper_weathervane","stance":"knows","source":"witnessed","turn":10,"minute":605} · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":605,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i pick up the weathervane and dust it off* there you are. now back to the guild\"","who":["pc"],"about":["npc.cle… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3999,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge.old_roadside_shrine_post_on_the_verge (Old roadside shrine post on the verge < public roadside verge outside Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:50 → d0 10:05; gold 30 hp 85 xp 0 lvl 1 → gold 75 hp 85 xp 15 lvl 2; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: system)
**Player (via text):** #assign str 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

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
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:05 → d0 10:05; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** *i take the feral dog slip off the board* ill try this one next
*HUD:* {"steps":[{"step":"quest:quest.cull_the_feral_dogs_at_the_verge","ok":true}],"looks":null,"problem":null}
*intent:* accept feral dog quest

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_feral_dogs_at_the_verge","quote":"i take the feral dog slip off the board ill try this one next"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Feral Dogs at the Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 kills — counts: grown dog kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's feral dogs at public roadside verge outside Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the feral-dog slip from him, read it the way a person reads something she'd posted herself, and pulled the ledger back over.

"Dogs." She made the entry, stamped the seal in red wax and blew on it once. "Fair warning — the notice puts them at the roadside verge west of the gate, and that's where a carter swore he saw them two days gone. But dogs wander. Might be they've moved on to a henhouse by now, might not." She slid the slip across the counter, its seal still tacky. "Keep that on you. Grown dog-kind, three of them, and the seal turns READY when the work's done. Same as before."

She glanced past him at the knot of young adventurers still arguing by the board, and lowered her voice half a notch.

"They bite, mind. Starved ones in a pack will come at your legs and they don't fight fair like a wolf would. Seen a novice come back with a forearm wrapped to the elbow over worse coin than this." A shrug. "Others go in pairs. Up to you."

The hall's noise filled the pause — boots on the stair, the argument by the board breaking into laughter. The slip sat warm on the counter between them, the wax seal showing the Guild's tower-mark, and through the tall windows the west road he'd just come down lay bright and empty in the morning sun.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_feral_dogs_at_the_verge","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_feral_dogs_at_the_verge","name":"Guild contract slip: Cull the Feral Dogs at the Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_ques…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_feral_dogs_at_the_verge","s":"pc","p":"accepted_contract","o":"Cull the Feral Dogs at the Verge","since":{"turn":11,"minute":605},"until":null,"visibility":"public","importance… · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.accepted.quest.cull_the_feral_dogs_at_the_verge","stance":"knows","source":"witnessed","turn":11,"minute":605} · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":605,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i take the feral dog slip off the board* ill try this one next\"","who":["pc"],"about":["npc.clerk_ashbridge_guil… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1134,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:05 → d0 10:05; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** *i take the slip and head out the west gate toward the verge* thanks for the warning
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go hunt the feral dogs at the verge

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.cull_the_feral_dogs_at_the_verge","qty":null,"quote":"i take the slip"},{"seq":2,"type":"go","to":"loc.ashbridge.verge","quote":"head out the west gate toward the verge"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Cull the Feral Dogs at the Verge already. / 2. GOES — to public roadside verge outside Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk nodded at the slip under his hand. "Pleasure of the Guild. Bring back your own legs."

The west gate was busier now — a hay cart arguing with the toll, a drover's dog asleep on the cobbles — and then the road took him out between the field walls, the city noise falling behind in a few dozen paces.

The verge ran along where the road bent down toward a stream crossing: a strip of long grass and gorse between the wheel-ruts and a drystone wall, wide enough that the carter's story was easy to picture. Wheel ruts, sheep droppings, the stream's sound faint off to the right. No dogs in sight of it, nothing moving but a kestrel working the wind over the gorse.

The ground told it plainer. Off the verge where the grass gave onto trampled mud, dog tracks were stitched everywhere — deep, clawed prints, big for the size of them, all over the mud by the wall and up the verge itself, a few days old at the outside. Feathers lay scattered by the wall: hen feathers, grey and brown, a great many of them, and a smear of down caught on the stones. Against the wall itself, a hole where a flat capstone had been knocked aside, and beyond it a henhouse's wire and hurdle run built onto the crofter's garden — empty, the gate sagging open, droppings and a few late feathers on the churned straw.

The tracks led away from the run, down toward the stream and up a broken hedge, going west with the wind. Plentiful. Recent. Somewhere ahead, in the open country along the water, the pack had fed well and moved on heavier than starved.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.verge · time +15 (travel) · fact.asserted {"fact":{"id":"f.t12.m26.d2.1","s":"feral dog pack at the verge","p":"sign","o":"fresh deep dog tracks, scattered hen feathers and a knocked-aside capstone at the verge henhouse run, a few days old at most","since":{"tur… · fact.asserted {"fact":{"id":"f.t12.m26.d3_2.1","s":"crofter's henhouse run at the verge","p":"empty","o":"gate sagging open, droppings and late feathers on churned straw, the hens taken","since":{"turn":12,"minute":620},"until":null,"… · thread.set {"thread":{"id":"thread.t12.1","text":"The dog pack fed on the verge hens and moved off west along the stream, heavier than starved","kind":"sign","status":"open","since":{"turn":12,"minute":620},"updated":{"turn":12,"mi… · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":620,"text":"public roadside verge outside Ashbridge: {pc}: \"*i take the slip and head out the west gate toward the verge* thanks for the warning\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3100,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:05 → d0 10:20; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present []
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** *i follow the tracks west along the stream, keeping low and watching for the pack*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* track the dogs

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the feral dog pack, following their tracks west along the stream","minutes":null,"until":null,"quote":"i follow the tracks west along the stream, keeping low and watching for the pack"}]]
**Engine lines to narrator:** 1. SEARCHES the feral dog pack, following their tracks west along the stream for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 26) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The stream trailed him west through flat meadow country, thinned hedges and the backs of far fields, the tracks staying with it — worn down to the water's edge twice where they'd drunk, then on. A woman cutting firewood a half-field off looked up, marked him and went back to her axe.

A mile out, the stream slackened into a boggy stretch where a fallen willow dammed the flow into a brown pool. The tracks stopped being a trail there and became a yard.

Dogs. Three of them, grown and rough-coated, one with a good half of its ear gone. They had theHenry's shade of the willow — two stretched flat on the warm mud, jaws slack, and the third sitting upright on the dam itself, gnawing something pale down to the bone. Round them, the ground told the rest: hen feathers caught in the willow twigs, a split basket gone green with the stream, and a scatter of well-gnawed bones in the mud. Fed, and sleeping it off.

The wind held steady in his face, carrying him to them and them nothing of him. They lay thirty paces off across open ground, and the mud between here and there would give under a boot at every step.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the feral dog pack, following their tracks west along the stream","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":26,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.ashbri… · object.created {"object":{"id":"obj.t28.split_basket_gone_green_with_the_stream","name":"split basket gone green with the stream","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.boggy_stretch…
**World events:** REJECTED person.new:ambient  · place+ loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (site, parent loc.ashbridge) · moved → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool · time +15 (travel) · entity+ mon.feraldogspack_1 grown and rough-coated, one with half an feral.dog… · scene.entered {"id":"mon.feraldogspack_1","band":null} · entity+ mon.feraldogspack_2 grown and rough-coated, one with half an feral.dog… · scene.entered {"id":"mon.feraldogspack_2","band":null} · entity+ mon.feraldogspack_3 grown and rough-coated, one with half an feral.dog… · scene.entered {"id":"mon.feraldogspack_3","band":null} · entity.updated {"id":"mon.feraldogspack_1","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.feraldogspack_2","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.feraldogspack_3","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.feraldogspack_1","set":{"group":"feral.dogs.pack"}} · entity.updated {"id":"mon.feraldogspack_2","set":{"group":"feral.dogs.pack"}} · entity.updated {"id":"mon.feraldogspack_3","set":{"group":"feral.dogs.pack"}} · entity.updated {"id":"mon.feraldogspack_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal","max_hp":32,"atk":13,"def":0,"mdef":0,"init":13,"attack":{"… · entity.up…
**Turn end:** {"at":"loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool","atName":"boggy stretch with a fallen willow damming the stream into a brown pool","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:20 → d0 10:50; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1]","grown and rough-coated, one with half an*[mon.feraldogspack_2]","grown and rough-coated, one with half an*[mon.feraldogspack_3]"]
**Player's next observation:** there is a send control in the hud now

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** *i close on the sleeping dog and swing at it the moment i reach it*
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"aim:mon.feraldogspack_1","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.feraldogspack_1","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"aim:mon.feraldogspack_1","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send yo…
*intent:* ambush dog A

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.feraldogspack_1","sprint":false,"quote":"i close on the sleeping dog"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.feraldogspack_1","quote":"swing at it the moment i reach it"}]]
**Engine lines to narrator:** 

**Narrator:** The mud did its worst at every step. It sucked at his boots, and twice a bit of the bog gave under him with a wet slap he felt through the whole meadow, but the dogs had fed and the wind ran his way, and neither the two on the mud nor the one on the dam lifted its head. The gnawing went on — a small, steady, contented sound, tooth on bone.

Twenty paces, then ten, and the smell of them reached him first: wet coat and old blood and the green rot of the pool. Close up, the sleeping pair were only that — flanks rising and falling in the sun, paws twitching after some dream of running. The one with the chewed ear sat hunched over its prize, its back to him, absorbed.

He stopped at the near edge of the mud flat, sword still at his side, close enough now that the nearest sleeper's breathing had a sound to it, not yet near enough to strike. The ground between him and the dogs was a stride of open mud, and past them the willow and the dam and the third dog with its bone — twenty paces of flat, wet meadow with nothing at all to hide behind.

The dogs had not stirred.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.feraldogspack_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.feraldogspack_2","band":"LONG","cover":"none"} · scene.position {"id":"mon.feraldogspack_3","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.feraldogspack_1","level":"unaware"} · scene.awareness {"id":"mon.feraldogspack_2","level":"unaware"} · scene.awareness {"id":"mon.feraldogspack_3","level":"unaware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2121,"repaired":false,"deltas":6,"rejected":0,"snaps":[{"seq":1,"type":"position","rule":"booked","why":"the grown and rough-coated, one with half an at MEDIUM…
**Turn end:** {"at":"loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool","atName":"boggy stretch with a fallen willow damming the stream into a brown pool","focus":null,"missed":[]}
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:50 → d0 10:50; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1]","grown and rough-coated, one with half an*[mon.feraldogspack_2]","grown and rough-coated, one with half an*[mon.feraldogspack_3]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** *i step onto the mud and close on the sleeping dog, swinging as i reach it*
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"aim:mon.feraldogspack_1","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* attack dog A at close range

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.feraldogspack_1","quote":"i step onto the mud and close on the sleeping dog"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.feraldogspack_1","quote":"swinging as i reach it"}]]
**Engine lines to narrator:** 

**Narrator:** The mud took him a slow, careful stride at a time. The nearest sleeper — a big rough-coated bitch, ribs showing under the wet coat — was close enough now that he could see the flies walking on her muzzle, the breath hitching and settling, the paws kneading at nothing. Short work of it, if the sword were quick.

She was a stride away. His boots found the last firm hummock short of her, and there he stood over her with the longsword still angled down at his side, close enough to count the old scars across her ears.

She slept on. Behind her, the second dog dreamed in the sun on the dam's skirt, and the one with the chewed half-ear kept worrying its bone, back still turned, tooth scraping steadily on the pale of it. Nothing had looked up. Nothing knew he was there — a man standing over a sleeping dog with a drawn sword, one short swing from ending the cull's first third before any of them so much as opened an eye.

The swing was his to make.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.feraldogspack_1","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.feraldogspack_1","level":"unaware"} · scene.awareness {"id":"mon.feraldogspack_2","level":"unaware"} · scene.awareness {"id":"mon.feraldogspack_3","level":"unaware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1780,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool","atName":"boggy stretch with a fallen willow damming the stream into a brown pool","focus":null,"missed":[]}
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:50 → d0 10:50; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1]","grown and rough-coated, one with half an*[mon.feraldogspack_2]","grown and rough-coated, one with half an*[mon.feraldogspack_3]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via mixed):** *i step the last stride and swing down at the sleeping dog*
*HUD:* {"steps":[{"step":"minor=move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":[{"hud":["aim:mon.feraldogspack_1","action:skill:warrior.basic_attack"],"steps":[{"step":"aim:mon.feraldogspack_1","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Feral Dog A is at SHORT; Basic Attack reaches ENGAGED at most and no movement was declared with it (step closer first) — „Näher gehen“ zu…
*intent:* ambush kill dog A

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.feraldogspack_1"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.feraldogspack_1"}]]
**Engine lines to narrator:** 

**Narrator:** The last stride put him right over her, and the sword came down before the flies on her muzzle could lift.

The blade met her where the neck joined the skull and drove on through, into the mud beneath, and she died between one breath and the next — no yelp, no writhe, only the abrupt stillness of a body that had been sleeping and now wasn't. The stroke carried a fine spray of blood and bogwater up his forearm and across his boot, and the sound it made was small: a wet, heavy thud and the creak of the willow.

Behind him, two things happened at once.

The second sleeper on the dam's skirt — the big dog, the one whose flanks had risen and fallen — was up before the echo of the swing had died, no snarl at all, just gone from sleep to running in the time it took to blink. It cleared the mud in three bounds, mud flying in clots from its paws, and pulled up short — two strides from him now, hackles up, head low.

The gnawing on the dam stopped. The chewed-ear one had the bone dropped and was coming down off the willow in a scramble of claws, and it too closed to two strides — mud and water spraying off it as it came, eyes on his knees.

Both dogs now stood short of him across the mud, breath ragged, growling low and uneven, circling a half-step to his side — faster on their feet than he would ever be in this bog. His sword was buried to the blood in the neck of the dead one.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t16","phase":"ACTIVE","round":1,"order":["mon.feraldogspack_1","mon.feraldogspack_2","mon.feraldogspack_3","pc"],"turn_index":3,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.feraldogspack_1","status":"dead"}
**World events:** scene.awareness {"id":"mon.feraldogspack_1","level":"aware"} · scene.awareness {"id":"mon.feraldogspack_2","level":"aware"} · scene.awareness {"id":"mon.feraldogspack_3","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.feraldogspack_1.status.t16","s":"mon.feraldogspack_1","p":"status","o":"dead","since":{"turn":16,"minute":650},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.feraldogspack_1.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":650} · knowledge.gained {"who":"mon.feraldogspack_2","about":"f.mon.feraldogspack_1.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":650} · knowledge.gained {"who":"mon.feraldogspack_3","about":"f.mon.feraldogspack_1.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":650} · REJECTED position:world_rule  · REJECTED position:world_rule  · scene.awareness {"id":"mon.feraldogspack_2","level":"aware"} · scene.awareness {"id":"mon.feraldogspack_3","level":"aware"} · REJECTED object.move:object  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2395,"repaired":false,"deltas":5,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool","atName":"boggy stretch with a fallen willow damming the stream into a brown pool","focus":null,"missed":[]}
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:50 → d0 10:50; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_2]","grown and rough-coated, one with half an*[mon.feraldogspack_3]"]
**Player's next observation:** engine still offers attacks though narrator says my sword is stuck in the dead dog

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** *die dogs are fast, i take a hard swing at the nearest one*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* attack dog B with heavy slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.feraldogspack_2","quote":"i take a hard swing at the nearest one"}]]
**Engine lines to narrator:** 

**Narrator:** The dogs came on.

The nearest — the big one off the dam, hackles high — pulled two strides closer across the mud with a low, rolling growl, and the chewed-ear one circled wide to his right, head low, eyes flicking between his face and his legs. Starved ones bite at the legs and don't fight fair, the clerk had said. These were neither starved nor fair.

His sword was still buried in the dead one's neck. He hauled it sideways and it came loose with a sucking rip, dragged free through muscle and mud, droplets spinning off the blade. The big dog flinched half a stride at the motion, then steadied itself, growl deepening, front paws spread wide in the wet bog.

The swing rose. The chewed-ear one was already moving again, cutting in from his right, quick as a whip.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1180,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool","atName":"boggy stretch with a fallen willow damming the stream into a brown pool","focus":null,"missed":[]}
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:50 → d0 10:50; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 85 xp 15 lvl 2; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_2]","grown and rough-coated, one with half an*[mon.feraldogspack_3]"]
**Player's next observation:** engine treats SHORT as not yet engaged, needed a step closer first

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** *i step in and swing a hard slash at the big dog*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* close on dog B and heavy slash

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.feraldogspack_2","sprint":null,"quote":"i step in"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.feraldogspack_2","quote":"swing a hard slash at the big dog"}]]
**Engine lines to narrator:** 

**Narrator:** He stepped in off the hummock, mud sucking at his boot, and the sword came around in a hard level slash at the big one.

It was still gathering itself to lunge when the blade took it across the neck and shoulder, shearing through the rough wet coat and deep beneath. It went down where it stood — one convulsive scrabble of paws on the bog, then nothing but its sides heaving twice more and going still. The stroke dragged the whole weight of it half around before the sword pulled free.

But the chewed-ear one had its opening.

It came in low and fast while the blade was still in the big dog, and it got its teeth into his leg below the skirt of the armor — a short, vicious wrench at the muscle just under his knee, sharp enough to stagger him half a step in the mud. Warmth ran down inside his boot. Then the dog let go and snapped back out of reach, head swinging low, jaws working, keeping just past the length of his arm.

Two dead in the mud now, and only this one left — leaner, quicker, circling, dark-eyed, waiting for the next swing to be spent so it could dart in again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":82} · resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.feraldogspack_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.feraldogspack_2.status.t18","s":"mon.feraldogspack_2","p":"status","o":"dead","since":{"turn":18,"minute":650},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.feraldogspack_2.status.t18","stance":"knows","source":"witnessed","turn":18,"minute":650} · knowledge.gained {"who":"mon.feraldogspack_3","about":"f.mon.feraldogspack_2.status.t18","stance":"knows","source":"witnessed","turn":18,"minute":650} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1185,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool","atName":"boggy stretch with a fallen willow damming the stream into a brown pool","focus":null,"missed":[]}
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:50 → d0 10:50; gold 75 hp 85 xp 15 lvl 2 → gold 75 hp 82 xp 15 lvl 2; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_2 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_3]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** *i keep my eyes on the last dog and swing a hard slash at it*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* kill last dog

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.feraldogspack_3","quote":"i keep my eyes on the last dog and swing a hard slash at it"}]]
**Engine lines to narrator:** 

**Narrator:** He kept his eyes on it — the circling, the low head, the twitch of haunches — and when it darted again he was already swinging.

The blade caught it mid-leap, a hard slash across the ribs that tumbled the dog out of the air and into the mud. It landed rolling, came up once on its feet, faltered, and slumped sideways into the brown water at the pool's edge. Its legs worked a few times against the mud, then stopped. Steam curled off its soaked coat in the morning cold.

Then nothing. Just the stream gurgling against the willow dam, the three rough-coated bodies sprawled dark on the bog, and his own breath coming hard through his teeth.

The leg under his knee was the thing to mind. Blood had run warm down inside his boot and was cooling already, and the flesh beneath the armor skirt when he flexed it pulled and burned — a good deep bite, angry, but the muscle still answered when he put his weight on it. He'd walk. He'd limp westward to the road, rather, along the tracks he'd followed out here.

Somewhere in his head the quiet settled differently than it had that morning — like something had clicked into place with room around it. The swing had come easier. The reading of the lunge, the timing of the cut.

The three dogs sat where they'd fallen: the sleeper with her skull caved by the willow, the big one broadside in the mud, the last slumped half into the pool. Their pelts were rough and thick and mostly unmarked, and the fangs, when it came to it, were fine white things. Whatever could be carried from them found its way into his pouch without his hands doing any of the work — three hides, and the fangs with them, folded away as if the bog itself had handed them over.

Nothing else moved along the stream. No fourth dog, no second pack drawn by the noise. Only the willow leaves dripping, and the long walk back to Ashbridge with a bleeding leg and a contract slip in his pocket that would read ready when he got there.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":81} · entity.status {"id":"mon.feraldogspack_3","status":"dead"} · xp.changed {"id":"pc","xp":495,"amount":480,"reason":"Combat XP (Feral Dog A 180, Feral Dog B 180, Feral Dog C 120)"} · level.up {"id":"pc","level":3,"xp_after":295,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t16","key":"fight:enc.t16:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t16","key":"fight:enc.t16:warrior.heavy_slash"} · encounter.ended {"id":"enc.t16","summary":{"defeated":["mon.feraldogspack_1","mon.feraldogspack_2","mon.feraldogspack_3"],"escaped":[],"xp_awarded":480,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18… · object.created {"object":{"id":"obj.loot.feral_dog.pelt.f","name":"F-Rank Feral Dog Pelt","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":19,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.feral_dog.fang.f","name":"F-Rank Feral Dog Fang","kind":"resource","stack":true,"qty":9,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":19,"how…
**World events:** fact.asserted {"fact":{"id":"f.mon.feraldogspack_3.status.t19","s":"mon.feraldogspack_3","p":"status","o":"dead","since":{"turn":19,"minute":650},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.feraldogspack_3.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":650} · memory.recorded {"memory":{"id":"m.enc.t16","turn":19,"minute":650,"text":"Fight at boggy stretch with a fallen willow damming the stream into a brown pool: {pc} (Basic Attack, Heavy Slash) vs the grown and rough-coated, one with half a… · entity.updated {"id":"mon.feraldogspack_1","set":{"looted":"enc.t16"}} · entity.updated {"id":"mon.feraldogspack_2","set":{"looted":"enc.t16"}} · entity.updated {"id":"mon.feraldogspack_3","set":{"looted":"enc.t16"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1914,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool","atName":"boggy stretch with a fallen willow damming the stream into a brown pool","focus":null,"missed":[]}
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:50 → d0 10:50; gold 75 hp 82 xp 15 lvl 2 → gold 75 hp 82 xp 295 lvl 3; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_2 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_3 dead]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: system)
**Player (via text):** #assign str 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 12
VIT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 12
VIT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge); d0 10:50 → d0 10:50; gold 75 hp 82 xp 295 lvl 3 → gold 75 hp 82 xp 295 lvl 3; present ["grown and rough-coated, one with half an*[mon.feraldogspack_1 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_2 dead]","grown and rough-coated, one with half an*[mon.feraldogspack_3 dead]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via mixed):** *i take nothing else and limp back along the tracks to the road*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head back to town

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.verge","relation":"continue","quote":"i take nothing else and limp back along the tracks to the road"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He took nothing from the bodies. The three of them stayed where they'd fallen, settling into the bog at their own pace, and he turned his back on the pool and started west along the tracks with the sword loose in his fist and his weight on his good leg.

The limp was worse than it had felt in the first minute. Every step put the bite under his knee back into the mud and cold, and the boot was past wet now — squelching, blood thinned with bog water, a stain spreading along the boot top where it rose to meet the armor skirt. He kept off the hummocks where he could and let the streamside do the walking, willow whips dragging at his shoulders, the pool dropping behind.

Twice the tracks doubled back through the sedge toward the water and he followed them without stopping, because they were the surest line back and stopping was not something the leg wanted. No birds along the way but a heron that flapped up off the shallows half a mile on, and nothing crossed the tracks but old sign.

The ground firmed a little before the road. Out of the willow scrub, over a stone boundary, and there was the verge — the cart ruts running west toward Ashbridge's smoke, the road itself a hundred paces off with the morning traffic crawling along it: a hay wagon, two men with scythes over their shoulders, a rider who spared him a glance and kept on. The henhouse run stood where he'd first found it, gate still sagging, straw still churned, a scatter of late feathers turning in the wind off the fields.

Ashbridge's wall was a grey line on the horizon, maybe half an hour's walk east along the verge. The Guild hall was inside it.

The sun stood well up, the road was public, and the contract slip in his pocket carried the Guild's seal. He stood on the roadside verge with a bleeding leg and a fine morning around him, and the choice of where to take the morning next was his alone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge.verge · time +15 (travel) · memory.recorded {"memory":{"id":"m.t20.m44.ep","turn":20,"minute":665,"text":"public roadside verge outside Ashbridge: {pc}: \"*i take nothing else and limp back along the tracks to the road*\"","who":["pc"],"about":[],"witnesses":["pc"… · pulse.outcome {"v":2,"turn":20,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2756,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.boggy_stretch_with_a_fallen_willow_damming_the_stream_into_a_brown_pool (boggy stretch with a fallen willow damming the stream into a brown pool < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 10:50 → d0 11:05; gold 75 hp 82 xp 295 lvl 3 → gold 75 hp 82 xp 295 lvl 3; present []
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** *i limp along the verge and head back into town to the guild hall to turn in the contract*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in dog contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i limp along the verge and head back into town to the guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_the_feral_dogs_at_the_verge","partial":null,"quote":"to turn in the contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Cull the Feral Dogs at the Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 110 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The half hour on the verge went slowly, weight off the bitten leg, past the hay wagon and the scythe-men and one drover's cart whose driver looked at the blood streaking his boot top and thought better of comment. The gate of Ashbridge took its usual toll of the eyes — a wall watchman noted the armor and the sword and waved him through — and then the streets, morning-busy, smith hammers going somewhere near the market, the smell of bread and tallow and wet stone, until the Guild hall stood in front of him with its doors open and the cool hush of the interior swallowing the street noise.

The clerk was behind the long counter, sorting slips into wooden trays, and she looked up when the floor creaked under him.

"You again," she said, and then her eyes went to the boot. "That's blood."

"It held still for the cutting, mostly." She was already reaching for the ledger. "The dog cull. Slip."

He put it on the counter, and she turned it over, read the READY seal, and set it in the tray with the completed ones. The counting-out of coin followed — thirty-five gold, stacked and pushed across the worn wood, coin ringing on coin.

"Three of them, the board said. Got the lot?" Her eyebrows asked it more than her voice.

He nodded, and she wrote the number in the ledger without ceremony, the way of a woman who had written worse. "Then that's closed. Paid in full." The pen paused. "That leg wants a proper look before it goes bad — apothecary two streets down, the one with the blue door, or whatever your own trade is for bites. Dog mouths are filthy."

She took the next slip out of a tray and went back to her sorting, and the hall went on around them: boots on the floorboards, the low murmur of two men reading the board at the far wall, the smell of wax and old paper.

The coin sat on the counter in front of him, his to pocket, and the morning stood open beyond the Guild doors.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Cull the Feral Dogs at the Verge","quest":"quest.cull_the_feral_dogs_at_the_verge","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":410,"amount":115,"reason":"Quest XP: Cull the Feral Dogs at the Verge","quest":"quest.cull_the_feral_dogs_at_the_verge"} · level.up {"id":"pc","level":4,"xp_after":110,"need":300,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_the_feral_dogs_at_the_verge","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_the_feral_dogs_at_the_verge","s":"pc","p":"completed_contract","o":"Cull the Feral Dogs at the Verge","since":{"turn":21,"minute":680},"until":null,"visibility":"public","importan… · scene.entered {"id":"npc.clerk_ashbridge_guild","band":null} · scene.awareness {"id":"npc.clerk_ashbridge_guild","level":"aware"} · knowledge.gained {"who":"npc.clerk_ashbridge_guild","about":"f.pc.completed.quest.cull_the_feral_dogs_at_the_verge","stance":"knows","source":"witnessed","turn":21,"minute":680} · memory.recorded {"memory":{"id":"m.t21.m46.ep","turn":21,"minute":680,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i limp along the verge and head back into town to the guild hall to turn in the contract*\"","who":["pc"],"about"… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2807,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:05 → d0 11:20; gold 75 hp 82 xp 295 lvl 3 → gold 110 hp 82 xp 110 lvl 4; present ["clerk[npc.clerk_ashbridge_guild home loc.ashbridge.guild_hall]"]
**Player's next observation:** job complete: dog cull turned in and paid, no free stat points left

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** *i pocket the coin and nod to the clerk* thanks, ill get the leg seen to *i say and head for the door*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* leave the guild with the payout

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","relation":"exit","quote":"i say and head for the door"}]]
**Engine lines to narrator:** 1. GOES — out into Ashbridge: show where he actually gets – out of where he is, into Ashbridge or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The coin went into his pouch link by link, thirty-five gold heavy enough to swing the pouch's hang, and the clerk took his nod without looking up from her trays. The doors gave him back the morning noise.

Two streets of walking put the Guild hall behind him — past a chandlers' front where two women argued over a basket of tallow ends, past a boy sweeping step-stone grit into the gutter — and then the market square opened out ahead, busier than it had been an hour ago. Stalls down the middle, awnings snapping in the wind off the fields, a fishmonger crying the morning's catch from a barrow. The smith hammers near the far corner kept up their two-beat argument. The air was bread and horse dung and somebody's charcoal.

He crossed the mouth of it on the bitten leg, boot squelching with every step, and nobody looked twice at blood on the verge of a frontier town. A drover with a pole over his shoulder stepped around him without slowing. One old woman at a wool stall did glance — at the boot, then at the sword — and went back to her haggling.

Past the square the streets quieted, and the leg kept its slow argument: the bite pulling hot under the knee, the boot a wet ring around his ankle. The blue door the clerk had named would be two streets down somewhere in this direction, if the look of the lane held. Or any shuttered window with a herb bundle hung over it — a frontier street grew apothecaries the way a wall grew moss.

The morning stood around him, warm on the stone, his coin and his wound and his choice of doors.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge · time +15 (travel) · memory.recorded {"memory":{"id":"m.t22.m48.ep","turn":22,"minute":695,"text":"Ashbridge: {pc}: \"*i pocket the coin and nod to the clerk* thanks, ill get the leg seen to *i say and head for the door*\"","who":["pc"],"about":[],"witnesse… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2553,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge (Ashbridge < Duskreach); d0 11:20 → d0 11:35; gold 110 hp 82 xp 110 lvl 4 → gold 110 hp 82 xp 110 lvl 4; present []
**Player's next observation:** —

