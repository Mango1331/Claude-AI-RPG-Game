# Digest 20261210-220321Z-nt_a_tavern_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*HUD:* {"steps":[],"looks":[{"hud":["hud_class=Warrior"],"steps":[{"step":"hud_class=Warrior","ok":false,"problem":"no such control on the screen"}],"note":"\"hud_class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Complete character creation step 1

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I choose Heavy Slash and Guard as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish character creation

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk through the gate into Alderwatch and look for an inn or tavern.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter town and find an inn

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I walk through the gate into Alderwatch"},{"seq":2,"type":"activity","kind":"search","what":"an inn or tavern","minutes":null,"until":null,"quote":"look for an inn or tavern"}]]
**Engine lines to narrator:** 1. GOES — out into Alderwatch to find an inn or tavern (step 2). Show where his way actually ends: out in Alderwatch, where he sees the trades of step 2 or is pointed to them and chooses; or inside one of them that is open now and fits what he looks for, where he is met. Any other business that is open will do as well. He goes into no private house and does not leave Alderwatch in this reply; a real obstacle, a closed door or a limit he set stops him where it does. / 2. FINDS — Alderwatch (city) has: inns and taverns (meals, rooms). Open now: signs, open fronts and a question or two find them; no check. These are the trades of his way out (step 1): he may stop and choose, or go into one that is open and fits. Nothing is bought, sold, priced or handed over yet; a sale is his own next action.

**Narrator:** The gate swallowed him with the morning traffic — carts of alder cords, a dyer's boy with blue-stained hands, two temple wardens in grey walking their rounds. The streets ran on pale limestone, doorframes and shutters carved with dark wood gone nearly black from years of alder-bark stain. Somewhere ahead a mill's wheel knocked water, steady as a heartbeat.

An hour bell rang from a temple tower as he walked, and shopfronts opened along the way: a smith already hammering, an apothecary hanging bundles under her eaves, a stable yard loud with feeding. Farther on, past a square where stalls were still setting up, he found what he wanted — a tavern with a painted sign of crossed keys over the door, shuttered windows pushed open to the street, bread-smell and woodsmoke leaking out.

Inside it was dim and mostly empty this early. A woman with grey-streaked hair and flour on her forearms was wiping down the long tables, and a man her age worked behind the counter, stacking tankards with a clink that filled the whole room.

"Door's open, welcome or not," the man said without looking up. Then he did look, taking in the sword and the armor with a traveler's plain eye. "Morning. Food or a bed, or both?"

"Both, if you've room," the woman added, though her voice left the choice to him. "Stew won't be ready till noon, but we've bread, cheese and eggs now, and a bed's four gold the night — clean straw, clean linens, honest lock." She paused with her rag halfway across a table. "You just come in off the road? You've the look of it."

A fire cracked somewhere behind the counter. The morning street noise drifted thin through the open shutters — wheels, a dog, a vendor calling greens.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t6.1","seller":"npc.perinnkeeper_woman","at":"loc.alderwatch.crossed_keys_tavern","status":"open","canon":false,"turn":3,"lines":[{"id":"l1","what":"a bed for the night","kind":"service","service":"…
**World events:** time +10 (asking around) · moved → loc.alderwatch · time +15 (travel) · REJECTED answer:schema  · place+ loc.alderwatch.crossed_keys_tavern (site, parent loc.alderwatch) · moved → loc.alderwatch.crossed_keys_tavern · time +15 (travel) · entity+ npc.perinnkeeper_woman innkeeper woman with grey-streaked hair and flour … · scene.entered {"id":"npc.perinnkeeper_woman","band":null} · entity.updated {"id":"npc.perinnkeeper_woman","set":{"home":"loc.alderwatch.crossed_keys_tavern"}} · fact.asserted {"fact":{"id":"f.npc_perinnkeeper_woman.occupation.1487212c.t3","s":"npc.perinnkeeper_woman","p":"occupation","o":"innkeeper","since":{"turn":3,"minute":580},"until":null,"visibility":"public","importance":0.5,"hard":fal… · entity+ npc.perinnkeeper_man innkeeper man her age working behind the counter, … · scene.entered {"id":"npc.perinnkeeper_man","band":null} · entity.updated {"id":"npc.perinnkeeper_man","set":{"home":"loc.alderwatch.crossed_keys_tavern"}} · fact.asserted {"fact":{"id":"f.npc_perinnkeeper_man.occupation.234f4f5a.t3","s":"npc.perinnkeeper_man","p":"occupation","o":"innkeeper","since":{"turn":3,"minute":580},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · fact.asserted {"fact":{"id":"f.t3.m6.d7_3.1","s":"npc.perinnkeeper_woman","p":"offers","o":"bread, cheese and eggs now; stew not ready till noon","since":{"turn":3,"minute":580},"until":null,"visibility":"public","importance":0.5,"har… · knowledge.gained {"who":"npc.perinnkeeper_woman","about":"f.pc.…
**Turn end:** {"at":"loc.alderwatch.crossed_keys_tavern","atName":"Crossed Keys tavern","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch); d0 09:00 → d0 09:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_woman home loc.alderwatch.crossed_keys_tavern]","innkeeper[npc.perinnkeeper_man home loc.alderwatch.crossed_keys_tavern]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Off the road, aye — I'm Alaric, fresh from the east gate." I take the bed for the night and the bread, cheese and eggs now. "Four gold for the bed, and whatever the meal comes to. What should I call the two of you, and what's the news around Alderwatch these days?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take a room and breakfast, chat with the innkeepers

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t6.1","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":4,"price_evidence":{"basis":"total","quote":"Four gold for the bed"},"quote":"I take the bed for the night"},{"seq":2,"type":"buy","what":"bread, cheese and eggs","from":"npc.perinnkeeper_woman","qty":null,"max_gold":null,"any_price":true,"price_evidence":null,"quote":"and the bread, cheese and eggs now. \"Four gold for the bed, and whatever the meal comes to"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — a bed for the night for 4 gold; he pays the innkeeper. / 2. BUYS — bread, cheese and eggs at any price: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is named; the next reply shows the hand-over.

**Narrator:** The bed was paid for with four gold counted into the man's palm, and he tipped each one with a thumb before they vanished into the apron of his coin-belt. "Derric Horn," he said, nodding at himself. "This is my wife Maren. We've kept the Crossed Keys eleven years — her grandfather kept it before her, if you're weighing whether the bed's honest."

"It's honest," Maren said, already moving toward the kitchen. "Sit by the fire, Alaric-from-the-east-gate."

She came back with a board of dark bread, a wedge of pale cheese and three boiled eggs still warm in their shells, and set it at the long table nearest the hearth. Then she stood a moment with her hands on her hips, deciding how much a stranger was owed.

"News," she said. "Well. The Guild hall's loud this week — something stirred up in the old mill country north of the river, and they've posted work for it. And the temple bells have rung odd hours twice lately, which the wardens say is nothing, and the wardens saying nothing is the most news we've had all year." She shrugged. "Beyond that, the harvest carts come in on time and the ferry's running. For a city, that's a peaceful season."

Derric leaned on the counter, stacking the last tankard. "The mill country's the talk, if you're the type to pick up work. Guild's offering good coin for it — I'll not tell you what for. Men who want to know can read the board."

Maren wiped her hands on her apron. "For the food, then — the bread, cheese and eggs as it sits — that's two gold, it is."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t6.1","lines":["l1"],"gold":4,"seller":"npc.perinnkeeper_woman"} · coin pc -4 · service.granted {"service":"lodging","what":"a bed for the night","by":"npc.perinnkeeper_woman","at":"loc.alderwatch.crossed_keys_tavern","turn":4,"offer":"offer.t6.1","line":"l1"} · offer.closed {"id":"offer.t6.1","status":"accepted"} · offer.created {"offer":{"id":"offer.t8.2","seller":"npc.perinnkeeper_woman","at":"loc.alderwatch.crossed_keys_tavern","status":"open","canon":false,"turn":4,"lines":[{"id":"l1","what":"bread, cheese and boiled eggs as it sits","kind":… · transaction.completed {"offer":"offer.t8.2","lines":["l1"],"gold":2,"seller":"npc.perinnkeeper_woman"} · coin pc -2 · object.created {"object":{"id":"obj.t8.bread_cheese_and_boiled_eggs_as_it_sits","name":"bread, cheese and boiled eggs as it sits","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":20740,"profile":null,"hol… · offer.closed {"id":"offer.t8.2","status":"accepted"}
**World events:** entity.updated {"id":"npc.perinnkeeper_man","set":{"name":"Derric Horn","known_name":null,"descriptors":["derric horn","innkeeper","man her age working behind the counter, ","per.innkeeper_man"]}} · entity.updated {"id":"npc.perinnkeeper_woman","set":{"name":"Maren Horn","known_name":null,"descriptors":["maren horn","innkeeper","woman with grey-streaked hair and flour ","per.innkeeper_woman"]}} · REJECTED learn:world_rule  · REJECTED learn:world_rule  · fact.asserted {"fact":{"id":"f.t4.m8.d5_3.1","s":"npc.perinnkeeper_man","p":"occupation","o":"innkeeper of the Crossed Keys, eleven years with his wife","since":{"turn":4,"minute":580},"until":null,"visibility":"public","importance":0… · thread.set {"thread":{"id":"thread.t4.1","text":"Something stirred up in the old mill country north of the river; the Guild hall has posted work for it and is offering good coin","kind":"rumor","status":"open","since":{"turn":4,"mi… · thread.set {"thread":{"id":"thread.t4.2","text":"Temple bells have rung odd hours twice lately; wardens call it nothing","kind":"rumor","status":"open","since":{"turn":4,"minute":580},"updated":{"turn":4,"minute":580},"source":{"ki… · fact.asserted {"fact":{"id":"f.t4.m8.d8_6.1","s":"npc.perinnkeeper_woman","p":"occupation","o":"innkeeper, tends the hearth and kitchen of the Crossed Keys","since":{"turn":4,"minute":580},"until":null,"visibility":"public","importanc… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":590,"text"…
**Corrections:** ["BOUGHT AFTER THE LAST REPLY — Alaric paid Maren Horn 2 gold for bread, cheese and boiled eggs as it sits (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again."]
**Turn end:** {"at":"loc.alderwatch.crossed_keys_tavern","atName":"Crossed Keys tavern","focus":null,"missed":[]}
**State:** loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch) → loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch); d0 09:40 → d0 09:50; gold 50 hp 85 xp 0 lvl 1 → gold 44 hp 85 xp 0 lvl 1; present ["Maren Horn[npc.perinnkeeper_woman home loc.alderwatch.crossed_keys_tavern]","Derric Horn[npc.perinnkeeper_man home loc.alderwatch.crossed_keys_tavern]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** "Good bread, Maren — and good news too. I'll likely have a look at that Guild board myself. Keep a bowl of that noon stew aside for me if I'm back before it's gone, and I'll pay for it when I come. Derric, what's the best way to the Guild hall from here?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Make a small promise with the innkeepers and ask directions to the Guild hall

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Maren held out her palm for the two gold, and he counted them in; she rang each on the tabletop out of old habit before it disappeared into her apron pocket. "Stew aside, then. Noon till the bell after — after that I can't promise what the regulars leave behind."

Derric came round the counter with a rag over his shoulder and pointed past the door. "Out ours and left, follow the mill-knock to the square where the stalls set up. You'll see the tower with the blue slate — that's the temple of the Shepherds, don't mistake it for the Guild the way every first-timer does. The Guild hall's past it, the big front with the crossed staves over the arch and adventurers hanging about outside like gulls." He wiped a ring of damp from the counter. "Ten minutes walking, less if the cart traffic's not fighting you."

"If the bells ring while you're standing there, mind the hour against it," Maren said, back to wiping her tables. "You'll see what I mean about odd."

The fire shifted behind the grate, and somewhere upstairs a floorboard creaked over the room that would be his tonight. Derric settled against the counter again, arms folded, apparently in no hurry to be anywhere. "You'll be wanting the board near the door, if they let you read it in peace. Mind the queue — half the city's young men seem to be Guild these days."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"payment","what":"two gold counted out to Maren at her outstretched palm"} · thread.set {"thread":{"id":"thread.t5.1","text":"Maren agreed to set a bowl of noon stew aside for Alaric until the bell after noon; after that she cannot promise what the regulars leave behind.","kind":"promise","status":"open","s… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":590,"text":"Crossed Keys tavern: {pc}: \"\"Good bread, Maren — and good news too. I'll likely have a look at that Guild board myself. Keep a bowl of that noon stew aside fo… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2429,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (two gold counted out to Maren at her outstretched palm); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.crossed_keys_tavern","atName":"Crossed Keys tavern","focus":null,"missed":[]}
**State:** loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch) → loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch); d0 09:50 → d0 09:50; gold 44 hp 85 xp 0 lvl 1 → gold 44 hp 85 xp 0 lvl 1; present ["Maren Horn[npc.perinnkeeper_woman home loc.alderwatch.crossed_keys_tavern]","Derric Horn[npc.perinnkeeper_man home loc.alderwatch.crossed_keys_tavern]"]
**Player's next observation:** The earlier overreach was booked after all (44 gold, food paid), but Maren's stew promise stands as agreed.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "Much obliged, Derric. I'll be back before the stew bell — keep it warm!" I head out and follow his directions to the Guild hall, past the blue-slate temple, to read the board about the mill country work.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Head to the Guild hall to check the job board, then return for the stew

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head out and follow his directions to the Guild hall, past the blue-slate temple"},{"seq":2,"type":"board.read","rank":null,"quote":"to read the board about the mill country work"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY…

**Narrator:** The walk was ten minutes as promised, past the stalls setting up and the blue-slate tower where a warden was sweeping the temple steps. Two young men with new swords hung about the Guild's front arch, exactly like gulls, and let him pass without a word.

Inside, the hall was tall and cool, limestone floor worn smooth down the middle. The queue Derric had warned of turned out to be three people at the front desk and a clerical smell of paper and ink over everything. The Novice board stood near the door as advertised, four notices pinned to it, and a fifth nail holding nothing — somebody's prize already claimed.

He read in peace while a clerk droned through some fee schedule behind the counter.

The mill country job turned out to be a cull of a riverbank adder at Millrush Ford — a shallow crossing a short walk south of the city, posted by the ferrymen, forty gold for one grown adder killed and paid out back here at the hall. Beside it, a heavier notice: four Grayfell wolves preying on the sheep folds north of the countryside, a hundred and thirty gold, though the paper's own account made the pack out as big animals, level seven at the top of the reported range. That one plainly wanted a party or a fool.

The third was the catacombs work — the temple wardens' standing request to clear the first level of the Old Crown Catacombs, the undead galleries under the ruined chapel an hour west, a hundred and sixty gold and a line of small print about groups and stronger foes that said what it said.

The last was quieter work: a retired warden named Ellin Marsh had a silver braid clasp, a coiled pin the size of a thumb, left behind in her old summer fold out in the flooded wet meadows, seventy gold for whoever brought it back here to the hall.

"Board's free to look at," the desk clerk called over, having seen enough first-timers to know one. "Taking anything on is at the counter, and it's at the counter that I ask whether you're registered. Twenty gold the one-time, if you're not."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_the_riverbank_adder_at_millrush_ford","title":"Cull the Riverbank Adder at Millrush Ford","kind":"guild_contract","client":"Millrush Ford ferrymen","giver":null,"rank":"Novice","level":1,"qtype… · quest.created {"quest":{"id":"quest.four_grayfell_wolves_culling_the_sheep_folds","title":"Four Grayfell Wolves Culling the Sheep Folds","kind":"guild_contract","client":"Sheepmasters of the Alderwatch countryside","giver":null,"rank"… · quest.created {"quest":{"id":"quest.clear_the_old_crown_catacombs_level_1","title":"Clear the Old Crown Catacombs, Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype"… · quest.created {"quest":{"id":"quest.fetch_the_wardens_silver_braid_from_the_drowned_fold","title":"Fetch the Warden's Silver Braid from the Drowned Fold","kind":"guild_contract","client":"Warden Ellin Marsh, retired shepherd of the Al… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_the_riverbank_adder_at_millrush_ford","quest.four_grayfell_wolves_culling_the_sheep_folds","quest.clear_the_old_crown_catacombs_level_1","quest.fetch_the…
**World events:** entity.updated {"id":"npc.perinnkeeper_woman","set":{"at":"loc.alderwatch.crossed_keys_tavern"}} · entity.updated {"id":"npc.perinnkeeper_man","set":{"at":"loc.alderwatch.crossed_keys_tavern"}} · moved → loc.alderwatch.guild_hall · time +15 (travel) · place+ loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","set":{"populations":[{"anchor":"serpent","species":"riverbank adder","levels":[1,1]}]}} · place+ loc.alderwatch.umland.the_wooded_slopes_of_grayfell_north_of_the_sheep_folds_in_the_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_wooded_slopes_of_grayfell_north_of_the_sheep_folds_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"wolf","species":"Grayfell wolf","levels":[4,7]}]}} · place+ loc.alderwatch.umland.ellins_drowned_fold (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Riverbank Adder at Mill… · place.updated {"id":"loc.alderwatch.umland.the_wooded_slopes_of_grayfell_north_of_the_sheep_folds_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Gu…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:50 → d0 10:05; gold 44 hp 85 xp 0 lvl 1 → gold 44 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I take the adder cull at the counter — I'll pay the twenty gold registration if I need it.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register if needed and accept the adder contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_riverbank_adder_at_millrush_ford","quote":"I take the adder cull at the counter"}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "Cull the Riverbank Adder at Millrush Ford": he is not a Guild member.

**Narrator:** The counter clerk — a grey woman with ink-stained cuffs and the patient voice of someone who said the same things all day — pulled the adder notice off its nail and laid it flat between them.

"Millrush Ford adder cull. Forty gold on close, proof being the kill confirmed at the ford or the head brought back here. Fine work for a first contract." She looked up at him. "But I can't make it yours until you're a member. You'll have seen the fee — twenty gold, one time, and that's registration, not a yearly squeeze."

She slid a fresh form onto the counter and turned it to face him, along with a shallow dish of black ink and a thin measuring stone, knee-high and worn matte where ten thousand hands had gripped it.

"Name on the line. Hand on the stone while the reader does its work — it stings nothing, it just takes your measure for the plate. Hall of registration will be this one, Alderwatch, and the plate's yours within the hour. Then the adder contract is yours the same minute you want it." She set a stub of graphite beside the name line. "So — twenty gold and a signature, whenever you're ready."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:guild_canon_price  · entity+ npc.personcounter_clerk clerk grey woman, ink-stained cuffs, patient v per… · scene.entered {"id":"npc.personcounter_clerk","band":null} · entity.updated {"id":"npc.personcounter_clerk","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_personcounter_clerk.occupation.d3c5886a.t7","s":"npc.personcounter_clerk","p":"occupation","o":"clerk","since":{"turn":7,"minute":605},"until":null,"visibility":"public","importance":0.5,"hard":false… · knowledge.gained {"who":"npc.personcounter_clerk","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":605} · memory.recorded {"memory":{"id":"m.t7.seen.npc.personcounter_clerk","turn":7,"minute":605,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.personcounter_clerk","pc"],"witnesses":["npc.personcounter_clerk"],"see… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":605,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the adder cull at the counter — I'll pay the twenty gold registration if I need it.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1960,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:05 → d0 10:05; gold 44 hp 85 xp 0 lvl 1 → gold 44 hp 85 xp 0 lvl 1; present ["clerk[npc.personcounter_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Overreach last turn: the narrator counted coins before it was applied; only confirmed gold is 44.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I sign the form and put my hand on the measuring stone, then pay the twenty gold registration.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register with the Guild so I can take the adder contract

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I sign the form and put my hand on the measuring stone"},{"seq":2,"type":"pay","to":"npc.personcounter_clerk","amount_gold":20,"for":"Guild registration fee","money":{"quote":"the twenty gold registration"},"recipient_quote":null,"needs":1,"quote":"then pay the twenty gold registration"}]]
**Engine lines to narrator:** 1. REGISTERS — he asks to be registered and pays the fee at once (below). / 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk dipped the form back toward herself, checked the name line, and nodded him to the stone. His palm settled on the worn face of it, cool and faintly gritty, and a tickle ran up through his fingers like standing in shallow stream water — then a soft chime from somewhere beneath the counter, and the crystal set into its top winked once and went dark.

"F," she read off the little dial, mostly to herself, and made a note in a ledger without comment on it. "Twenty gold, please."

He counted them out; she rang each on the counter the way Maren had, checked the pile, and swept them into a drawer that shut with a heavy wooden clack. Then she turned to the press behind her, worked a small hand-stamp twice over a palm-sized plate of dark steel, and blew on it before laying it on the counter and pushing it across.

The crossed sword and staff over the round shield, in bronze on the dark face. She turned it over with one finger: his name on the back, Alderwatch, a registry number, and the rim plain — notched for nobody yet, Novice's plate, unmarked.

"There. Plate's your proof everywhere — every branch reads the same rolls, so don't lose it and don't sell it, both of which people have tried. Welcome to the Guild, Alaric." She set the adder notice beside the plate, squared its corners. "Now. The Millrush Ford contract is still on the counter if you want it made yours. Forty gold on close, kill confirmed at the ford or the head brought back here." She waited, hand flat on the paper.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":8,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":8}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t8","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":8,"minute":605},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.personcounter_clerk","about":"f.pc.guild_rank.d0460f90.t8","stance":"knows","source":"witnessed","turn":8,"minute":605} · knowledge.gained {"who":"npc.personcounter_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":8,"minute":605} · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":605,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I sign the form and put my hand on the measuring stone, then pay the twenty gold registration.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2938,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:05 → d0 10:05; gold 44 hp 85 xp 0 lvl 1 → gold 24 hp 85 xp 0 lvl 1; present ["clerk[npc.personcounter_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Registration confirmed: -20 gold, 24 left, plate issued.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via mixed):** That's the one — make the Millrush Ford adder contract mine, please.
*HUD:* {"steps":[{"step":"quest:quest.cull_the_riverbank_adder_at_millrush_ford","ok":true}],"looks":null,"problem":null}
*intent:* Accept the adder contract now that I'm registered

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_riverbank_adder_at_millrush_ford","quote":"That's the one — make the Millrush Ford adder contract mine, please."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Riverbank Adder at Millrush Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's riverbank adder at Millrush Ford, a shallow crossing a short walk south of Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "That's the spirit," the clerk said, and bent the notice back over the counter. She inked a line in the register, blotted it, and pressed a small brass seal into a strip of wax at the bottom of the slip. The wax hardened around the crossed sword and staff. "Contract's yours. Slip's your proof — when the adder's dead, bring this back and its seal shows the close, and I pay you the forty gold same minute. No head required; what you take off the beast is yours to keep or leave."

She pushed the paper across. It was stiff, faintly warm, the ink showing Millrush Ford and a number that matched the board nail it had come from.

"You'll want to watch the reeds at the banks. Adders lie still and they don't chase far, but they're quicker than they look over the first three feet." She said it the way she'd said everything, a recitation worn smooth. "Anything else — the board's there, the door's there."

Behind him, a sound at the archway: a woman in a carter's smock, dust to the knees, one hand still on the doorframe. She scanned the hall once, twice, and came up the room toward the counter, working a strap of her glove loose as she walked.

"Morning. You'd be the Guild's, then — either of you?" She looked between the clerk and Alaric, voice running a little short of breath. "I'm after my boy. Tam. Came out from Harlow Field two days back with a grain wagon and hasn't come home. Sixteen, red hair, talks too much." She put the glove on the counter, flattening it. "The temple wardens sent me here, said your hall sees all sorts come through. Would you know if a lad like that's been by?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_riverbank_adder_at_millrush_ford","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_riverbank_adder_at_millrush_ford","name":"Guild contract slip: Cull the Riverbank Adder at Millrush Ford","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"m…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_riverbank_adder_at_millrush_ford","s":"pc","p":"accepted_contract","o":"Cull the Riverbank Adder at Millrush Ford","since":{"turn":9,"minute":605},"until":null,"visibility":"pu… · knowledge.gained {"who":"npc.personcounter_clerk","about":"f.pc.accepted.quest.cull_the_riverbank_adder_at_millrush_ford","stance":"knows","source":"witnessed","turn":9,"minute":605} · entity+ npc.woman_looking_for_tam carter dust to the knees, out of breath, lookin · scene.entered {"id":"npc.woman_looking_for_tam","band":null} · fact.asserted {"fact":{"id":"f.npc_woman_looking_for_ta.occupation.1ed0ed9e.t9","s":"npc.woman_looking_for_tam","p":"occupation","o":"carter","since":{"turn":9,"minute":605},"until":null,"visibility":"public","importance":0.5,"hard":f… · place+ loc.alderwatch.harlow_field (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.harlow_field","set":{},"report":{"by":"npc.woman_looking_for_tam","how":"told","where":"her son Tam set out from there two days back with a grain wagon","turn":9,"minute":605}} · thread.set {"thread":{"id":"thread.t9.1","text":"She is searching for her son Tam, sixteen, red hair, talks too much, who left Harlow Field two days back with a grain wagon and hasn't come home; she asks whether a lad like that has… · scene.awareness {"id":"npc.personcounter_clerk","level":"aware"} · knowledge.gained {"who":"npc.woman_looking_for_tam","about":"f.pc.appearance","stance":"knows","source":"wit…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:05 → d0 10:05; gold 24 hp 85 xp 0 lvl 1 → gold 24 hp 85 xp 0 lvl 1; present ["clerk[npc.personcounter_clerk home loc.alderwatch.guild_hall]","carter[npc.woman_looking_for_tam]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** "Afraid not, mistress — I only signed on this morning myself." I glance at the clerk. "He never came by the hall, did he? If it helps, I'm headed out the Millrush road on Guild business — a grain wagon would have crossed the same way. I can keep an eye out for a red-haired lad and send word back here if I find anything."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask about Tam, offer to look for signs of him on my way to Millrush Ford

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk shook her head before the cartress finished turning to her. "Sixteen, red hair, grain wagon — I'd have marked it, and no, no such lad's been at this counter this morning. Nor last night by the look of the log." She tapped the ledger once. "But the hall's not the only door in town. Try the Crossed Keys if you haven't — Maren sees every carter on the east road."

"I've been to Maren's," the woman said. "Nothing."

She turned back to Alaric, and her hands closed around the loose strap of her glove, working it like a worry-stone. "The Millrush road, though. Yes. That's his way — Harlow Field sits a half-day west, and he'd cross the ford road unless something turned him. If you're out that way regardless…" She gave a short nod, as much to herself as to him. "I'd not ask you to hunt for him. Just — if you see a red-haired lad with a wagon stuck somewhere, send word here, or to the wardens' gate by the blue temple. They'll find me either way." She looked at the contract slip in his hand, then away, out the door. "Two days now. He's not a walker, that boy. If the wagon's stuck or the horse's lame he'll be sat beside it still, talking its ear off."

She straightened the glove on the counter and pulled it on again, finger by finger, the round of her work resuming because it had to. "Thank you for the looking, at least. My name's Bess, if you'll want it. Bess of Harlow Field." She touched the counter once, lightly, as if sealing something, and moved toward the door, pausing with a hand on the frame to ask the clerk about the temple wardens' hours.

The hall went back to its sounds around them: the clerk's pen, a board paper settling in a draft, the scrape of boots from the outer steps as someone came up from the street.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.woman_looking_for_tam","set":{"name":"Bess of Harlow Field","known_name":null,"descriptors":["bess of harlow field","carter","dust to the knees, out of breath, lookin"]}} · fact.asserted {"fact":{"id":"f.t10.m20.d2.1","s":"Tam, the carter's red-haired son","p":"absent_from","o":"the Guild hall counter this morning and the night before, by the clerk's log","since":{"turn":10,"minute":605},"until":null,"vi… · place+ loc.alderwatch.the_wardens_gate_by_the_blue_temple (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.the_wardens_gate_by_the_blue_temple","set":{},"report":{"by":"npc.woman_looking_for_tam","how":"told","where":"send word here, or to the wardens' gate by the blue temple","turn":10,"minute":605}} · fact.asserted {"fact":{"id":"f.t10.m20.d5_2.1","s":"Harlow Field","p":"lies","o":"a half-day west of Alderwatch","since":{"turn":10,"minute":605},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t9.1","text":"She is searching for her son Tam, sixteen, red hair, talks too much, who left Harlow Field two days back with a grain wagon and hasn't come home; she asks whether a lad like that has… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t10.m20.d7_4.1","turn":10,"minute":605,"text":"Bess gives her name and thanks {pc} for keeping an eye out along the Millrush road before leaving the …
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:05 → d0 10:05; gold 24 hp 85 xp 0 lvl 1 → gold 24 hp 85 xp 0 lvl 1; present ["clerk[npc.personcounter_clerk home loc.alderwatch.guild_hall]","Bess of Harlow Field[npc.woman_looking_for_tam]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I tuck the slip and plate away and head out the Millrush road toward the ford, keeping an eye out for a red-haired lad with a grain wagon on the way.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Millrush Ford for the adder contract, watching for Tam

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","quote":"head out the Millrush road toward the Ford"}]]
**Engine lines to narrator:** 1. GOES — to Millrush Ford, a shallow crossing a short walk south of Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south road out of Alderwatch ran between hedgerows already warm from the morning, and the traffic on it was farm carts and a knot of apprentices carrying planks, nobody red-haired with a grain load. Once, where the road topped a low rise, he caught wheel-ruts cutting a muddy puddle ahead of him — two wagons' worth, days apart by how the edges had dried — but neither track turned off the road, and he passed them at his own pace, sword at his hip and the contract slip folded innermost in his pouch.

The river announced itself before he saw it: a widening of the willows, the smell of mud and wet stone, a heron flapping up off the shallows. Millrush Ford spread out below the road's bend — a broad, gently shelving crossing, water running shin-deep and quick over a bed of pale gravel, a flat stone landing on either bank where cart wheels had worn two shallow ramps. An old mill with a sagging waterwheel stood a hundred yards downstream, its wheel still, its door boarded.

On the near bank the reeds grew thick where the ground dipped toward the water, taller than a man's waist and tan from last year's growth, standing dead-still in the morning air. About the only thing moving down there was the river itself.

He walked the landing, looking. The gravel of the ford showed the usual crossings — hoof and boot and cartwheel, overlapping, none of them fresh enough to still hold water in the print. Halfway along the bank, where the reeds thinned to a trampled patch, something had pressed a long smooth channel through the growth and down toward the waterline, wide as his forearm, the stalks bent flat and not broken, the way a heavy body without legs leaves its mark. At the edge of it lay a shed skin, translucent and papery, three feet of it, empty as a glove.

Out in the reeds behind him, close to the water, a blackbird that had been singing there all through stopped mid-phrase.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t22.shed_adder_skin","name":"shed adder skin","kind":"trophy","stack":false,"qty":1,"unit":"skin","use":"tool","holder":{"loc":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_sou…
**World events:** entity.updated {"id":"npc.personcounter_clerk","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.woman_looking_for_tam","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch · place.updated {"id":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","set":{"known":"visited","visited":{"turn":11,"minute":605}}} · time +60 (travel) · REJECTED position:world_rule  · fact.asserted {"fact":{"id":"f.t11.m22.d3_2.1","s":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_ald","p":"adder_sign","o":"a forearm-wide smooth channel dragged through the reeds toward the waterline, … · thread.set {"thread":{"id":"thread.t11.1","text":"A blackbird singing in the reeds by the ford stopped mid-phrase, as if something below had drawn its notice","kind":"sign","status":"open","since":{"turn":11,"minute":665},"updated"… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":665,"text":"Millrush Ford, a shallow crossing a short walk south of Alderwatch: {pc}: \"I tuck the slip and plate away and head out the Millrush road toward the ford, kee… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-e…
**Corrections:** ["\"shed adder skin\" is no contract's thing (null names none): it stays an ordinary thing of the story."]
**Turn end:** {"at":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","atName":"Millrush Ford, a shallow crossing a short walk south of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch (Millrush Ford, a shallow crossing a short walk south of Alderwatch < Alderwatch countryside); d0 10:05 → d0 11:05; gold 24 hp 85 xp 0 lvl 1 → gold 24 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** I draw my sword and step toward the trampled reeds where the blackbird went quiet, taking the shed skin on my way as I close in on the adder's trail.
*HUD:* {"steps":[{"step":"tab-inventory","ok":true}],"looks":null,"problem":null}
*intent:* Take the skin and stalk the adder through the reeds

**Plan:** [[{"seq":1,"type":"take","object":"obj.t22.shed_adder_skin","qty":1,"quote":"taking the shed skin on my way"},{"seq":2,"type":"go","to":{"scene":"the trampled reeds where the blackbird went quiet"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"step toward the trampled reeds where the blackbird went quiet"}]]
**Engine lines to narrator:** 1. TAKES — shed adder skin (1 skin) along. / 2. MOVES — to the trampled reeds where the blackbird went quiet, within Millrush Ford, a shallow crossing a short walk south of Alderwatch: he stays at Millrush Ford, a shallow crossing a short walk south of Alderwatch; no other place is reached by this step.

**Narrator:** He drew the sword, took up the skin — papery and dry, lighter than it looked — and stepped off the landing gravel into the reeds.

The stalks closed behind him to his thighs. Underfoot the ground went from gravel to a soft black silt that gave with each step and smelled of rotten vegetation, and his passage pushed up a smudge of midges off the water. Where the flattened channel ran, walking was easier; the adder's body had beaten the reeds down into a kind of knee-high lane, and he followed it, one slow step at a time, listening over his own footfall for whatever had hushed the blackbird.

Ten paces in, the lane widened. The reeds here were matted flat in a rough oval, several feet across, pressed down by something that had coiled and lain there for a while — and at the center of it the silt was disturbed, a furrow leading off sideways toward deeper water. The trail forked: one line running back toward the ford's gravel, one off along the bank into thicker growth, where the reeds still stood tall and untouched, leaning away from a black shape just visible at the base of them.

The black shape was no more than an arm's length away, and it moved.

It uncoiled out of its stillness without warning — a body thick as his forearm and longer than a fence rail, scaled in dull black-green, silt clinging to its back. It came up out of the reeds with its head well off the ground and its mouth already open, turning on him over the flattened ground, and it covered the first three feet faster than anything its length had a right to.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t22.shed_adder_skin","to":{"entity":"pc"}}
**World events:** entity+ mon.cradder_millrush thick as a forearm, longer than a fence  cr.adder_… · scene.entered {"id":"mon.cradder_millrush","band":null} · entity.updated {"id":"mon.cradder_millrush","set":{"habitat":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","life_stage":"adult"}} · entity.updated {"id":"mon.cradder_millrush","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":… · scene.position {"id":"mon.cradder_millrush","band":"ENGAGED","cover":"none"} · REJECTED hostile:attack_commitment  · REJECTED intent:attack_commitment  · thread.set {"thread":{"id":"thread.t11.1","text":"A blackbird singing in the reeds by the ford stopped mid-phrase, as if something below had drawn its notice","kind":"sign","status":"resolved","since":{"turn":11,"minute":665},"upda… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":665,"text":"Millrush Ford, a shallow crossing a short walk south of Alderwatch: {pc}: \"I draw my sword and step toward the trampled reeds where the blackbird went quiet,… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":…
**Corrections:** ["the thick as a forearm, longer than a fence  has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","atName":"Millrush Ford, a shallow crossing a short walk south of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch (Millrush Ford, a shallow crossing a short walk south of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch (Millrush Ford, a shallow crossing a short walk south of Alderwatch < Alderwatch countryside); d0 11:05 → d0 11:05; gold 24 hp 85 xp 0 lvl 1 → gold 24 hp 85 xp 0 lvl 1; present ["thick as a forearm, longer than a fence *[mon.cradder_millrush]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** I swing my sword at the adder as it closes on me.
*HUD:* {"steps":[{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.cradder_millrush","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.cradder_millrush","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}]}],"problem":null}
*intent:* Basic attack on the adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.cradder_millrush","quote":"I swing my sword at the adder as it closes on me."}]]
**Engine lines to narrator:** 

**Narrator:** The strike came faster than the eye could follow the whole of it: a blur of black-green, and pain flared hot across the outside of his boot-top as teeth scraped through to the flesh beneath — a thin line of fire, more sting than crushing. His swing was already falling. The blade took the adder just behind the head and went through, the edge running on until the gravel under it checked it, and the body's lunge ended as a twitching half-coil around the flat of his sword, the long tail thrashing once in the flattened reeds and then going still.

He stood breathing hard over it. The thing was bigger unmoving than it had looked moving — longer than the fence rails it had hunted rats beside, its silted belly pale where the blade had opened it. On his boot-top the bite had left a neat double mark through the leather's edge, a bead of blood welling along it, sore more than deep.

The reeds quieted around him. Then the blackbird started up again somewhere down the bank, as if the interruption were over.

The skin and the two long curved fangs were his before he had thought of them as anything but a dead snake — the pouch taking them without a word, the way it took everything. He straightened, rolled the boot-top down and looked at the scratch, and the ford lay in front of him as before: gravel, wheel-ruts, the still mill downstream, and nobody red-haired with a grain wagon anywhere in it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t13","phase":"ACTIVE","round":2,"order":["mon.cradder_millrush","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1… · resource.changed {"id":"pc","resource":"hp","value":84} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.cradder_millrush","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Riverbank Adder A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:warrior.basic_attack"} · encounter.ended {"id":"enc.t13","summary":{"defeated":["mon.cradder_millrush"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp… · object.created {"object":{"id":"obj.loot.riverbank_adder.skin.f","name":"F-Rank Riverbank Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":13,"how":"loo… · object.created {"object":{"id":"obj.loot.riverbank_adder.fang.f","name":"F-Rank Riverbank Adder Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":13,"how":"loo… · quest.ready {"id":"quest.cull_the_rive…
**World events:** scene.awareness {"id":"mon.cradder_millrush","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.cradder_millrush.status.t13","s":"mon.cradder_millrush","p":"status","o":"dead","since":{"turn":13,"minute":665},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.cradder_millrush.status.t13","stance":"knows","source":"witnessed","turn":13,"minute":665} · memory.recorded {"memory":{"id":"m.enc.t13","turn":13,"minute":665,"text":"Fight at Millrush Ford, a shallow crossing a short walk south of Alderwatch: {pc} (Basic Attack) vs the thick as a forearm, longer than a fence  — killed.","who"… · entity.updated {"id":"mon.cradder_millrush","set":{"looted":"enc.t13"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2695,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch","atName":"Millrush Ford, a shallow crossing a short walk south of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch (Millrush Ford, a shallow crossing a short walk south of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch (Millrush Ford, a shallow crossing a short walk south of Alderwatch < Alderwatch countryside); d0 11:05 → d0 11:05; gold 24 hp 85 xp 0 lvl 1 → gold 24 hp 84 xp 60 lvl 1; present ["thick as a forearm, longer than a fence *[mon.cradder_millrush dead]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I wipe my blade, pocket the fangs, and head back up the road to the Alderwatch Guild hall. If I arrive without trouble, I turn in the adder contract there.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel back and turn in the adder contract at the Guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"head back up the road to the Alderwatch Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_the_riverbank_adder_at_millrush_ford","partial":null,"needs":1,"quote":"If I arrive without trouble, I turn in the adder contract there"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Cull the Riverbank Adder at Millrush Ford": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 64 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The road back was emptier than the morning had made it feel: a man driving two geese to market, the hedge cutters gone to their noon bread, the city wall rising ahead with its banners stirring in the warm midday air. Twice he passed the mouth of a lane where a red head would have been visible if one were there, and twice it was just reeds' reflections and washwater. Nobody with a grain wagon, red-haired or otherwise.

The Guild hall was doing its lunchtime trade — adventurers in and out of the door, the smell of someone's fried onions drifting in from the street, a board of papers by the wall with more eyes on it than the counter. The grey clerk was at her place, and she recognized him before he reached it.

"Back early. Did the adder show?"

"It showed." He laid the slip on the counter, the READY seal face-up. "Millrush Ford."

She unrolled it, looked at the seal, pressed her thumb briefly to it and watched the surface take her touch without resistance. "That'll do. A moment." A ledger opened under her hands, a line entered, a stamp brought down hard enough to rock the counter. Then she counted out coins from the drawer and pushed them across in a neat stack — forty gold, heavy and even.

"Cleared and paid. The ford's your doing, then." She closed the ledger. "Anything else on the board, or are you done for the day?"

Behind him the door swung and folk came through with their noise and lunchtime talk, and the noon bell was already rung somewhere down the street — the stew, if it was still held, would be waiting on Maren's stove, for as long as she'd promised to keep it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Cull the Riverbank Adder at Millrush Ford","quest":"quest.cull_the_riverbank_adder_at_millrush_ford","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Cull the Riverbank Adder at Millrush Ford","quest":"quest.cull_the_riverbank_adder_at_millrush_ford"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_the_riverbank_adder_at_millrush_ford","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_the_riverbank_adder_at_millrush_ford","s":"pc","p":"completed_contract","o":"Cull the Riverbank Adder at Millrush Ford","since":{"turn":14,"minute":725},"until":null,"visibility":… · scene.entered {"id":"npc.personcounter_clerk","band":null} · REJECTED coin.gift:schema  · fact.asserted {"fact":{"id":"f.t14.m28.d5_2.1","s":"npc.personcounter_clerk","p":"says","o":"\"Cleared and paid. The ford's your doing, then.\"","since":{"turn":14,"minute":725},"until":null,"visibility":"public","importance":0.5,"har… · thread.set {"thread":{"id":"thread.t5.1","text":"Maren agreed to set a bowl of noon stew aside for Alaric until the bell after noon; after that she cannot promise what the regulars leave behind.","kind":"promise","status":"open","s… · scene.awareness {"id":"npc.personcounter_clerk","level":"aware"} · knowledge.gained {"who":"npc.personcounter_clerk","about":"f.pc.completed.quest.cull_the_riverbank_adder_at_millrush_ford","stance":"knows","source":"witnessed","turn":14,"minute":725} · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":725,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I wipe my blade, pocket the fangs, and head back up the road to the Alderwatch Guild hall. If I arrive without tr… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"pe…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millrush_ford_a_shallow_crossing_a_short_walk_south_of_alderwatch (Millrush Ford, a shallow crossing a short walk south of Alderwatch < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:05 → d0 12:05; gold 24 hp 84 xp 60 lvl 1 → gold 64 hp 84 xp 75 lvl 2; present ["clerk[npc.personcounter_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** The payout of 40 gold was confirmed; the clerk asked if anything else was needed.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I head from the Guild hall to Maren's tavern, find her and say, "Made it back in one piece — adder's done. Mind if I take that bowl of stew before the bell rings it away?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return to Maren's inn for the promised stew and chat with her

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.crossed_keys_tavern","quote":"I head from the Guild hall to Maren's tavern"}]]
**Engine lines to narrator:** 1. GOES — to Crossed Keys tavern: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Crossed Keys was loud at this hour: the common room half full of eating and drinking folk, a pair of carters arguing amiably over dice at the corner table, the smell of onions, brown bread and long-simmered broth thick in the warm air. Maren Horn was behind the counter with flour to her elbows and a ladle in her fist, talking over the steam at her pots with a market woman, and the fire under the stew kettle had clearly not had a moment's rest since morning.

She saw him come in and lifted the ladle a fraction in welcome — no interruption of her argument, just an acknowledgment and a nod toward the bench by the hearth, the one that was conspicuously unoccupied in a room where every other seat had a body on it. A covered bowl sat waiting on the shelf behind the counter, the cloth under it greasy with the warmth it had been keeping.

He came up as the market woman moved off, and said his piece. Maren looked him over — the dust, the torn boot-top, the man standing there in one piece — and something in her face went easier.

"Well. In one piece is more than the ford could promise the last fellow who went poking about down there." She pulled the cloth off the bowl, lifted the lid, and the smell of barley, leek and good marrow came up off it. She ladled it full, set it on the counter with half a loaf on the side, and pushed it his way before any talk of payment got a foothold.

"That one's on the house. You cleared the ford for my flour carts — don't argue with me, Derric tried it once and look at him now." She was already turning back to her kettle, but paused with the ladle raised. "What was it? Snake?"

The bell was still a way off; the stew was still hot.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t30.bowl_of_barley_and_leek_stew_with_half_a_loaf","name":"bowl of barley and leek stew with half a loaf","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3620,"holder"…
**World events:** moved → loc.alderwatch.crossed_keys_tavern · time +15 (travel) · scene.entered {"id":"npc.perinnkeeper_woman","band":null} · thread.set {"thread":{"id":"thread.t5.1","text":"Maren agreed to set a bowl of noon stew aside for Alaric until the bell after noon; after that she cannot promise what the regulars leave behind.","kind":"promise","status":"resolved… · thread.set {"thread":{"id":"thread.t15.1","text":"The last fellow who went poking about at the ford did not come back in one piece — Maren implies the ford killed him before Alaric cleared it","kind":"rumor","status":"open","since"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t15.m30.d6_4.1","turn":15,"minute":740,"text":"Maren saw {pc} return from the ford safe and gave him the noon stew on the house, grateful he cleared the ford for her flour carts","who":["npc.perinnkeep… · fact.asserted {"fact":{"id":"f.t15.m30.d7_5.1","s":"npc.perinnkeeper_woman","p":"interest","o":"quickly asks what he fought at the ford","since":{"turn":15,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":740,"text":"Crossed Keys tavern: {pc}: \"I head from the Guild hall to Maren's tavern, find her and say, \"Made it back in one piece — adder's done. Mind if I take that b… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":1…
**Turn end:** {"at":"loc.alderwatch.crossed_keys_tavern","atName":"Crossed Keys tavern","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch); d0 12:05 → d0 12:20; gold 64 hp 84 xp 75 lvl 2 → gold 64 hp 84 xp 75 lvl 2; present ["Maren Horn[npc.perinnkeeper_woman home loc.alderwatch.crossed_keys_tavern]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I take the bowl to the hearth bench and eat, then say to Maren, "Aye, a big riverbank adder — took it just behind the head. But listen: you mentioned Tam — there was no red-haired lad with a grain wagon on the Millrush road all morning. Was he headed there, or somewhere else?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take the stew and ask Maren about Tam

**Plan:** [[{"seq":1,"type":"take","object":"obj.t30.bowl_of_barley_and_leek_stew_with_half_a_loaf","qty":1,"quote":"I take the bowl to the hearth bench"},{"seq":2,"type":"use","object":"obj.t30.bowl_of_barley_and_leek_stew_with_half_a_loaf","qty":1,"quote":"and eat"}]]
**Engine lines to narrator:** 1. TAKES — bowl of barley and leek stew with half a loaf (1 portion) along. / 2. EATS — 1 portion of bowl of barley and leek stew with half a loaf; none left. No other meal is eaten or used up.

**Narrator:** The bench by the hearth took him like it had been keeping his shape, and the stew was everything the smell had promised — barley gone soft in long cooking, leeks, a marrow bone's worth of richness at the bottom of the bowl. He ate with the heat of the fire at his back and half the loaf gone before he slowed enough to talk.

Maren had come round the counter with a cloth and started wiping down the boards near him, which was her way of saying the conversation wasn't over. She snorted at the adder.

"Just behind the head. Aye, that's the only place on one of them worth putting a blade." She wrung the cloth. "Big as what?"

"Longer than a fence rail. Thick as my forearm."

"Mm." The cloth stopped. She looked at him properly, flour and all.

Then he said the rest, and the cloth went still on the board. "Tam? I never mentioned any Tam." Her brow came down. "A red-haired lad with a grain wagon, you said? No — that I'd have heard of. Derric buys grain, half the carters on this street buy my beer." She thought, tapping the cloth against the board. "Was it the Guild hall told you that? There was a woman in this morning asking after her boy, Bess, I think she said — came in for a moment's rest on her way between the wardens' gate and the temple. Harlow Field way, someone told me she was from. That'd be a half-day west of here, not the Millrush road."

She straightened, concerned now in her own kitchen's terms. "Two days gone with a wagon, you say? That's a bad stretch. Wagons don't walk off on their own." A pause, and then, quieter, the thought she'd clearly been carrying since morning: "Though if he was carting grain north over the river — the old mill country — he'd not be the only one gone quiet up there lately. Wardens have been cagey about it." She glanced toward the door, as if the street could confirm something. "The hall's posted work for that country, they say. Good coin."

She went back to her wiping, but slower now. "Send word to the wardens' gate by the blue temple if you see him. That's what I'd tell anyone."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t30.bowl_of_barley_and_leek_stew_with_half_a_loaf","to":{"entity":"pc"}} · object.consumed {"id":"obj.t30.bowl_of_barley_and_leek_stew_with_half_a_loaf","by":"pc"} · claim.created {"claim":{"id":"c.t16.m32.d1.1","s":"Tam","p":"name","o":"Tam","truth":"unknown","source":{"kind":"narration","msg":32}}}
**World events:** knowledge.gained {"who":"npc.perinnkeeper_woman","about":"c.t16.m32.d1.1","stance":"believes","source":"told:pc","turn":16,"minute":740} · scene.awareness {"id":"npc.perinnkeeper_woman","level":"aware"} · fact.asserted {"fact":{"id":"f.t16.m32.d2_2.1","s":"npc.perinnkeeper_woman","p":"said","o":"she never mentioned Tam; she had not heard of a red-haired lad with a grain wagon","since":{"turn":16,"minute":740},"until":null,"visibility":… · fact.asserted {"fact":{"id":"f.t16.m32.d3_3.1","s":"npc.perinnkeeper_woman","p":"said","o":"Bess came into the Crossed Keys that morning asking after her boy, on her way between the wardens' gate and the temple","since":{"turn":16,"mi… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":755,"text":"Crossed Keys tavern: {pc}: \"I take the bowl to the hearth bench and eat, then say to Maren, \"Aye, a big riverbank adder — took it just behind the head. But … · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4991,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.crossed_keys_tavern","atName":"Crossed Keys tavern","focus":null,"missed":[]}
**State:** loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch) → loc.alderwatch.crossed_keys_tavern (Crossed Keys tavern < Alderwatch); d0 12:20 → d0 12:35; gold 64 hp 84 xp 75 lvl 2 → gold 64 hp 84 xp 75 lvl 2; present ["Maren Horn[npc.perinnkeeper_woman home loc.alderwatch.crossed_keys_tavern]"]
**Player's next observation:** —

