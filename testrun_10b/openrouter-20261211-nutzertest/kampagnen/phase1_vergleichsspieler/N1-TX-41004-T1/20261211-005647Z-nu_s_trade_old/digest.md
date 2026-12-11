# Digest 20261211-005647Z-nu_s_trade_old (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Rogue base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Character creation step 1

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
**Player (via text):** I take Razor Cut and Piercing Thrust.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish character creation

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk through the gate into Alderwatch and head for the market street to see what the shops have.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter town and browse shops

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I walk through the gate into Alderwatch"},{"seq":2,"type":"go","to":{"new":"the market street"},"quote":"head for the market street to see what the shops have"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to the market street, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west gate swallowed him with the smell of wood shavings and wet stone. Two wardens in alder-grey jacks stood under the arch, and one of them glanced at the dagger on Alaric's hip, then away; whatever they saw there was ordinary enough. Beyond, the road ran down into a city built of timber frames and dark-stained cloth, the dye vats of some dyer's yard filling the air with a sharp, tannin-sour bite.

Bells rang the hour somewhere east — a quarter hour past nine, or near it — and the streets were awake around him: a carter swearing at a mule, a woman sweeping her step, three children chasing a hoop past a shrine niche where a candle burned in a glass horn.

He asked a baker with flour to her elbows for the market street, and she pointed with the loaf in her hand. "Down past the tower, then left where the joiner's shop is. You'll hear it before you see it." She was right: the hammering off a chisel came faint through the morning noise before he saw the signs.

The market street opened wider than the lanes feeding it — stalls with striped awnings down the middle, shopfronts set back on either side, each with its board hung out or painted on the lintel. A general store with bushel baskets of turnips cooling on the step. A leatherworker, where a smell of tallow and cured hide spilled out the open door along with a man's tuneless humming. Farther down, a blacksmith's yard, the fire already up and clanking; an apothecary with bundles of dried herbs hanging under its eaves; a painted sign for the Mitre and Key above a tavern door not yet open.

Stallholders called prices across each other, mostly to nobody. A buyer of monster parts had a folding table set out by the fountain at the street's heart, its counter marked in chalked figures, two journeymen arguing in front of it over a jar of something resinous.

The street ran on past all of it, offering every door at once.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · time +15 (travel) · place+ loc.alderwatch.market_street_of_alderwatch (district, parent loc.alderwatch) · moved → loc.alderwatch.market_street_of_alderwatch · time +15 (travel) · REJECTED person.new:ambient  · entity+ npc.buyer_monster_parts buyer of monster parts keeps a folding table with … · scene.entered {"id":"npc.buyer_monster_parts","band":null} · fact.asserted {"fact":{"id":"f.npc_buyer_monster_parts.occupation.3250a180.t3","s":"npc.buyer_monster_parts","p":"occupation","o":"buyer of monster parts","since":{"turn":3,"minute":570},"until":null,"visibility":"public","importance"… · REJECTED person.new:collective_person  · knowledge.gained {"who":"npc.buyer_monster_parts","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":570} · memory.recorded {"memory":{"id":"m.t3.seen.npc.buyer_monster_parts","turn":3,"minute":570,"text":"first saw {pc} at Market Street of Alderwatch","who":["npc.buyer_monster_parts","pc"],"witnesses":["npc.buyer_monster_parts"],"seen":["npc… · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":570,"text":"Market Street of Alderwatch: {pc}: \"I walk through the gate into Alderwatch and head for the market street to see what the shops have.\"","who":["pc"],"about":[… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fight":false…
**Turn end:** {"at":"loc.alderwatch.market_street_of_alderwatch","atName":"Market Street of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.market_street_of_alderwatch (Market Street of Alderwatch < Alderwatch); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["buyer of monster parts[npc.buyer_monster_parts]"]
**Player's next observation:** I hold no wolf pelts — the HUD shows no such items, so I don't try to sell them.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I step up to the buyer's table and ask what monster parts he's buying and at what prices.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the buyer for his offers

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The two journeymen had stopped arguing by the time Alaric reached the table, and the buyer — a lean man with grey stubble and ink on his fingers — was already turning the chalk board around to face him, the way a man does for anyone who looks like they might actually sell something.

"Depends what you're carrying," he said. "I'm not a curiosity shop. Meat and hide I send to the tanneries and the cook-shops. The rest goes to apothecaries and the Guild, and the Guild pays for provenance, so I pay for clean kills. Bristlefangs — boar-kind, common in the wood east of here — tusks at 4 gold a matched pair, hides 6 gold if the skinning's not butchered. Marsh cats, weasel-things, anything with a pelt worth the name, 5 to 10 gold depending on the season it was taken. Claws and fangs 1 gold the dozen, no less, because half of them break getting them out."

He tapped the chalked column with one fingernail.

"The money's in the parts nobody knows how to price. Glands, sacs, anything that smells wrong or glows faintly — I don't guess at those, I send them up to the alchemist on the corner and she sets the rate. Horn, bone, teeth by weight. And if you bring me anything from a Dungeon, that goes to the Guild seal before I touch it, so don't bother hiding it; the slips have a shine to them."

Behind him, the fountain threw its constant water-sound over the haggling, and a porter squeezed past with a crate of chickens against Alaric's shoulder, muttering an apology.

"So." The buyer folded his arms. "What have you got, or are you asking because you mean to go out and get something?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t4.m8.d1.1","s":"npc.buyer_monster_parts","p":"pays","o":"4 gold a matched pair for Bristlefang tusks and 6 gold for unhides, meat and hide going to tanneries","since":{"turn":4,"minute":570},"until":nul… · fact.asserted {"fact":{"id":"f.t4.m8.d2_2.1","s":"npc.buyer_monster_parts","p":"pays","o":"5 to 10 gold for worthwhile pelts like marsh cats and weasel-things depending on season","since":{"turn":4,"minute":570},"until":null,"visibili… · fact.asserted {"fact":{"id":"f.t4.m8.d3_3.1","s":"npc.buyer_monster_parts","p":"pays","o":"1 gold the dozen for claws and fangs, no less, since half break coming out","since":{"turn":4,"minute":570},"until":null,"visibility":"public",… · fact.asserted {"fact":{"id":"f.t4.m8.d4_4.1","s":"npc.buyer_monster_parts","p":"sells","o":"unpriced glands, sacs and strange-smelling parts to the alchemist on the corner, who sets the rate","since":{"turn":4,"minute":570},"until":nu… · fact.asserted {"fact":{"id":"f.t4.m8.d5_5.1","s":"npc.buyer_monster_parts","p":"requires","o":"anything from a Dungeon shown to the Guild seal before he will touch it","since":{"turn":4,"minute":570},"until":null,"visibility":"public"… · fact.asserted {"fact":{"id":"f.t4.m8.d6_6.1","s":"npc.buyer_monster_parts","p":"prefers","o":"clean kills because the Guild pays for provenance","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id…
**Turn end:** {"at":"loc.alderwatch.market_street_of_alderwatch","atName":"Market Street of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_street_of_alderwatch (Market Street of Alderwatch < Alderwatch) → loc.alderwatch.market_street_of_alderwatch (Market Street of Alderwatch < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["buyer of monster parts[npc.buyer_monster_parts]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I tell him I've got nothing yet and mean to go out and get something, then head over to the general store to see what goods and prices it has.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Browse shops before hunting

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the general store"},"quote":"head over to the general store to see what goods and prices it has"}]]
**Engine lines to narrator:** 1. GOES — to the general store, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Narrate Alaric telling the buyer he has nothing yet and means to go out and get something.The buyer's response should be short, gruff but not unkind. gruff but not round about. Roundabout means avoiding direct speech, not being rude. Direct speech, no aphorisms. direct speech, direct: no aphorisms. Travel: one clause of street. One clause of street: work like that. Narrate arrival at the final destination: narrate arrival. Narrate arrival, goods and prices on their line-by-line option format. Follow the selection list format: one line per option, item first, then price and concise known description. Shop stock is engine-catalogue here (no System cards): line-by-line stock list in the option format, one line per option, item first, price, description. Shop stock is engine-cad. engine-cad... shop stock listed line by line, item name first, price, description. Shop stock is engine-catalogue here: line-by-line stock list in option format. Line per option. One clause of street travel, narrate arrival, stock list in option format. One clause of"Fair enough," the buyer said, already reaching past Alaric for the journeymen's jar. "Wood east's got boar in it if you want tusk money. Don't bring me gut-shot meat."

Alaric left him to the resin jar and the arguing journeymen, and the street took him the few doors along to the general store — a wide-fronted shop with turnips cooling in bushel baskets on the step, the door propped open with a sack of oats.

Inside smelled of lamp oil, hemp rope and dried apples. A woman with sleeves rolled to the elbow was weighing out rice for a farm wife at the counter, and she nodded Alaric toward the shelves while she finished, so he could read the board while he waited. Goods stood in rough rank along the walls: rope coils, oil flasks, flint and tinders, blankets, a shelf of road food, a small rack of plain knives and hatchets behind the counter, a barrel of salt, bundles of tallow candles, a worn price-board chalked in a careful hand.

The farm wife left with her rice, and the storekeeper called over, "Board's current as of yesterday. Ask if you want the under-counter things — tools, seed, that sort."

**Coil of hemp rope, 50 ft — 8 gol…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t10.1","seller":"npc.storekeeper_alderwatch","at":"loc.alderwatch.general_store_of_alderwatch","status":"open","canon":false,"turn":5,"lines":[{"id":"l1","what":"Coil of hemp rope, 50 ft","kind":"go…
**World events:** fact.asserted {"fact":{"id":"f.t5.m10.d2.1","s":"npc.buyer_monster_parts","p":"told","o":"the wood east has boar worth tusk money, but not gut-shot meat","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":… · place+ loc.alderwatch.general_store_of_alderwatch (site, parent loc.alderwatch) · entity.updated {"id":"npc.buyer_monster_parts","set":{"at":"loc.alderwatch.market_street_of_alderwatch"}} · moved → loc.alderwatch.general_store_of_alderwatch · time +15 (travel) · entity+ npc.storekeeper_alderwatch storekeeper woman with sleeves rolled to the elbow… · scene.entered {"id":"npc.storekeeper_alderwatch","band":null} · fact.asserted {"fact":{"id":"f.npc_storekeeper_alderwat.occupation.79fbcfa6.t5","s":"npc.storekeeper_alderwatch","p":"occupation","o":"storekeeper","since":{"turn":5,"minute":585},"until":null,"visibility":"public","importance":0.5,"h… · fact.asserted {"fact":{"id":"f.t5.m10.d7_3.1","s":"npc.storekeeper_alderwatch","p":"offers","o":"under-counter goods — tools, seed, that sort — on request","since":{"turn":5,"minute":585},"until":null,"visibility":"public","importance… · knowledge.gained {"who":"npc.storekeeper_alderwatch","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":585} · memory.recorded {"memory":{"id":"m.t5.seen.npc.storekeeper_alderwatch","turn":5,"minute":585,"text":"first saw {pc} at General Store of Alderwatch","who":["npc.storekeeper_alderwatch","pc"],"witnesses":["npc.storekeeper_alderwat…
**Turn end:** {"at":"loc.alderwatch.general_store_of_alderwatch","atName":"General Store of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_street_of_alderwatch (Market Street of Alderwatch < Alderwatch) → loc.alderwatch.general_store_of_alderwatch (General Store of Alderwatch < Alderwatch); d0 09:30 → d0 09:45; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["storekeeper[npc.storekeeper_alderwatch]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: system)
**Player (via text):** "I'll take a flint and tinder kit and a day's road rations — that's 6 gold, right?" I count out the coins.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy cheap supplies within my 50 gold

**System panels:** [SYSTEM // CLARIFY]
the storekeeper's offer lists 9 positions (Coil of hemp rope, 50 ft for 8 gold; Flask of lamp oil for 3 gold; Flint and tinder kit for 2 gold; Wool blanket for 6 gold; Road rations, day's worth for 4 gold; Tallow candles, bundle of six for 3 gold; Salt, small sack for 5 gold; common F-Rank knife for 80 gold; common F-Rank hand-axe for 80 gold); his words choose none of them. Wh…
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t10.1","lines":["l3","l5"],"qty":null,"party_words":null,"agreed_gold":6,"price_evidence":{"basis":"total","quote":"that's 6 gold, right?"},"quote":"I'll take a flint and tinder kit and a day's road rations — that's 6 gold, right?"}],[{"seq":1,"type":"offer.accept","offer":"offer.t10.1","lines":["l3","l5"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I count out the coins."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
the storekeeper's offer lists 9 positions (Coil of hemp rope, 50 ft for 8 gold; Flask of lamp oil for 3 gold; Flint and tinder kit for 2 gold; Wool blanket for 6 gold; Road rations, day's worth for 4 gold; Tallow candles, bundle of six for 3 gold; Salt, small sack for 5 gold; common F-Rank knife for 80 gold; common F-Rank hand-axe for 80 gold); his words choose none of them. Which does he take? Nothing was bought and nothing changes hands.
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.general_store_of_alderwatch (General Store of Alderwatch < Alderwatch) → loc.alderwatch.general_store_of_alderwatch (General Store of Alderwatch < Alderwatch); d0 09:45 → d0 09:45; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["storekeeper[npc.storekeeper_alderwatch]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** "I'll take the flint and tinder kit and a day's road rations — 6 gold in total." I count out the coins.
*HUD:* {"steps":[],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t10.1","lines":["l3","l5"],"qty":null,"party_words":null,"agreed_gold":6,"price_evidence":{"basis":"total","quote":"6 gold in total"},"quote":"I'll take the flint and tinder kit and a day's road rations — 6 gold in total."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — Flint and tinder kit, Road rations, day's worth for 6 gold; he pays the storekeeper.

**Narrator:** The coins crossed the counter one by one — two, four, six — and the storekeeper stacked them by the scale without counting again, sliding the greased wallet of flints and a paper-wrapped packet of biscuit and dried fruit across to him.

"Wallet wants redressing if you get it wet," she said. "Char's the last thing to go, mind. Anything else?"

Under the smell of hemp and oil, a woman's voice rose from the street outside — not frightened, just pitched to carry. Alaric, waiting, heard it plainly enough through the propped door: a milk-maid standing in the middle of the market street, calling to nobody and everybody that the east wood's turned sour — that her master's swineherd found two sows torn at the field edge yesterday, and the Beast Guild's offering work on it, so the stallholders should send their men if they wanted coin.

A couple of porters outside the door grumbled about it and moved on. The storekeeper only sniffed. "Tale gets bigger every telling. Last week it was wolves." She turned the rice measure upright. "Still, if it's true, the buyer at the fountain will be busy this time tomorrow."

She left it there, wiping her hands on her apron, the door still open behind Alaric with the market noise coming through — hawkers, hammering, the fountain — and the street at his back offering the rest of the morning wherever he cared to take it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t10.1","lines":["l3","l5"],"gold":6,"seller":"npc.storekeeper_alderwatch"} · coin pc -6 · object.created {"object":{"id":"obj.t13.flint_and_tinder_kit","name":"Flint and tinder kit","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":… · object.created {"object":{"id":"obj.t13.road_rations_days_worth","name":"Road rations, day's worth","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":20745,"profile":null,"holder":{"entity":"pc"},"marks":[… · offer.closed {"id":"offer.t10.1","status":"accepted","lines":["l3","l5"]}
**World events:** entity+ npc.milk_maid milk-maid young woman in the market street, callin… · fact.asserted {"fact":{"id":"f.npc_milk_maid.occupation.dad63170.t6","s":"npc.milk_maid","p":"occupation","o":"milk-maid","since":{"turn":6,"minute":585},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · REJECTED thread:thread_source  · memory.recorded {"memory":{"id":"m.t6.m14.d4_2.1","turn":6,"minute":585,"text":"A milk-maid cried through the market street that the east wood has turned sour and the Beast Guild is paying for work on it; the storekeeper waved it off as… · memory.recorded {"memory":{"id":"m.t6.m14.ep","turn":6,"minute":585,"text":"General Store of Alderwatch: {pc}: \"\"I'll take the flint and tinder kit and a day's road rations — 6 gold in total.\" I count out the coins.\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejecte… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5659,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.general_store_of_alderwatch","atName":"General Store of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.general_store_of_alderwatch (General Store of Alderwatch < Alderwatch) → loc.alderwatch.general_store_of_alderwatch (General Store of Alderwatch < Alderwatch); d0 09:45 → d0 09:45; gold 50 hp 80 xp 0 lvl 1 → gold 44 hp 80 xp 0 lvl 1; present ["storekeeper[npc.storekeeper_alderwatch]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I step out of the general store and head to the Beast Guild to ask about the east wood work the milk-maid mentioned.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Follow up on the Beast Guild job offer

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Beast Guild"},"quote":"I step out of the general store and head to the Beast Guild to ask about the east wood work"}]]
**Engine lines to narrator:** 1. GOES — to the Beast Guild, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Beast Guild hall stood off the market square's far corner, a long low building of dark timber with a yard behind it where pens could be heard — grunting, the clatter of a bucket — and a striped post out front carved with the silhouette of a boar's head. The doors stood open on the dimness.

Inside smelled of straw, oil and wet hide. A handler in leather aprons was leading a lame drake-like thing — stumpy wings, stubborn feet — down a side passage, and at the front counter a clerk with spectacles pushed up in his hair was sorting contract slips into a wire tray. He looked up.

"The east wood?" He heard Alaric out, then set his tray down. "Half true, is the short answer. Two sows torn at the Hallowmere farm edge, day before yesterday. Swineherd swears it wasn't dogs — bites were wrong, and there's spoor he wouldn't go near. Our assessor's out there this morning looking at the field and the wood line herself." He tapped the wire tray, which held perhaps a dozen blank slips. "When she reports back, the contract gets drawn — cull or drive-off or just a bounty on proof, depends what she finds. It goes up on the board out there when it's ready. Not before. I won't take coin or names for work that isn't posted."

Behind him, the handler's drake complained all the way down the passage.

"If it's wolves, it'll be a small purse and a day's work. If it's something that tears two sows and leaves a spoor a grown man won't walk up to, the purse will be better and so will the warning that comes with it." The clerk shrugged. "Board's out front. Come back this afternoon, or tomorrow morning latest."

He picked the tray back up, then paused. "You're not Guild-registered, I take it? Doesn't stop you taking a posted contract, but it stops the death-benefit, if you take my meaning. Registration's at the Adventurers' Guild, not here."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED quest.detail:schema  · place+ loc.alderwatch.beast_guild_hall_alderwatch (site, parent loc.alderwatch) · entity.updated {"id":"npc.storekeeper_alderwatch","set":{"at":"loc.alderwatch.general_store_of_alderwatch"}} · moved → loc.alderwatch.beast_guild_hall_alderwatch · time +15 (travel) · entity+ npc.clerk clerk · scene.entered {"id":"npc.clerk","band":null} · entity.updated {"id":"npc.clerk","set":{"home":"loc.alderwatch.beast_guild_hall_alderwatch"}} · fact.asserted {"fact":{"id":"f.npc_clerk.occupation.f17378ca.t7","s":"npc.clerk","p":"occupation","o":"clerk","since":{"turn":7,"minute":600},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration… · fact.asserted {"fact":{"id":"f.t7.m16.d3_2.1","s":"world","p":"east_wood_incident","o":"Two sows torn at the Hallowmere farm edge the day before yesterday; the swineherd says the bites were wrong and the spoor frightened him","since":… · fact.asserted {"fact":{"id":"f.t7.m16.d4_3.1","s":"world","p":"beast_guild_assessor","o":"The Beast Guild's assessor is examining the Hallowmere field and wood line this morning","since":{"turn":7,"minute":600},"until":null,"visibilit… · thread.set {"thread":{"id":"thread.t7.1","text":"Beast Guild clerk: return this afternoon (or tomorrow morning latest) to find the east wood contract posted on their board once the assessor reports","kind":"plan","status":"open","s… · knowledge.gained {"who":"npc.clerk","about":"f.pc.appearance","stance":"knows","sour…
**Turn end:** {"at":"loc.alderwatch.beast_guild_hall_alderwatch","atName":"Beast Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.general_store_of_alderwatch (General Store of Alderwatch < Alderwatch) → loc.alderwatch.beast_guild_hall_alderwatch (Beast Guild hall, Alderwatch < Alderwatch); d0 09:45 → d0 10:00; gold 44 hp 80 xp 0 lvl 1 → gold 44 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk home loc.alderwatch.beast_guild_hall_alderwatch]"]
**Player's next observation:** World takeover incomplete on the last turn; HUD says the Beast Guild contract will only be posted this afternoon at the earliest.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** "Where do I find the Adventurers' Guild?" I ask, then once he points me the way, I head over there to ask about registering.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Adventurers' Guild while waiting for the contract to post

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"once he points me the way, I head over there to ask about registering"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Up the High Street, north side," the clerk said, straightening to point past the door. "Cross the fountain square, and it's the tall gable with the green banner hanging — sword and staff and a shield on it. Can't miss it, it's the only building that thinks it's taller than the temple."

The way took Alaric up through the morning press of the market — a carter swearing at a stalled wheel, the fountain throwing spray — and north along the High Street to a hall of pale stone with a steep green-tiled gable, the bronze emblem of the Guild hung above doors wide enough for three abreast. Inside it was cooler and quieter than the Beast Guild's pen-yard: a long counter, a clerk's desk, and a wide oak board along the left wall covered in parchment notices, five of them, pinned in a neat row. Two other folk were reading it, a big woman with a mattock on her shoulder and a young man in a wayfarer's coat.

At the counter, a registrar with grey at her temples looked up from her ledger.

"Registration, if that's why you're here — twenty gold, one time, and it's yours for life at any branch." She turned the ledger around as she spoke, showing the open page. "You get the plate, the name and number in the rolls, and the right to take posted contracts at your rank. What it doesn't get you is faster promotions or cheaper contracts, before you ask. Twenty gold, and I need your name and where you came up."

She waited, pen poised, while behind Alaric one of the board-readers snorted at something on the parchment and went back to reading.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.clear_the_upper_galleries_of_the_old_crown_catacombs","title":"Clear the Upper Galleries of the Old Crown Catacombs","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"ran… · quest.created {"quest":{"id":"quest.boars_in_the_westapple_orchards","title":"Boars in the Westapple Orchards","kind":"guild_contract","client":"Westapple cider orchard, Alderwatch countryside","giver":null,"rank":"Novice","level":4,"… · quest.created {"quest":{"id":"quest.spinners_in_the_old_gristmill","title":"Spinners in the Old Gristmill","kind":"guild_contract","client":"Millwright Hessen of the Millers' Trade","giver":null,"rank":"Novice","level":5,"qtype":"stan… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_public_roadside_verge_outside_alderwatch","title":"Cull one wolf at the public roadside verge outside Alderwatch","kind":"guild_contract","client":"Alderwatch toll-keepers","giv… · quest.created {"quest":{"id":"quest.adders_at_the_millbrook_ford","title":"Adders at the Millbrook Ford","kind":"guild_contract","client":"Drovers' road warden of the Alderwatch countryside","giver":null,"rank":"Novice","level":2,"qty…
**World events:** place+ loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.alderwatch.umland.the_abandoned_gristmill_on_the_millbrook_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_abandoned_gristmill_on_the_millbrook_alderwatch_countryside","set":{"populations":[{"anchor":"arthropod","species":"giant web-spider","levels":[4,7]}]}} · place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.alderwatch.umland.the_millbrook_ford_on_the_drovers_road_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_millbrook_ford_on_the_drovers_road_alderwatch_countryside","set":{"populations":[{"anchor":"serpent","species":"adder","levels":[1,3]}]}} · REJECTED fact:guild_canon  · entity.updated {"id":"npc.clerk","set":{"at":"loc.alderwatch.beast_guild_hall_alderwatch"}} · moved → loc.alderwatch.guild_hall · time +15 (travel) · entity+ npc.registrar_ald_guild registrar woman with grey at her temples, at the c · scene.entered {"id":"npc.registrar_ald_guild","band":null} · entity.updated {"id":"npc.registrar_ald_guild","set":{"home":"loc.alderwatch.guild_hall"}}…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.beast_guild_hall_alderwatch (Beast Guild hall, Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:00 → d0 10:15; gold 44 hp 80 xp 0 lvl 1 → gold 44 hp 80 xp 0 lvl 1; present ["registrar[npc.registrar_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** Registrar offers lifetime registration for 20 gold, bringing coin to 24; Beast Guild contract still not posted.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** "Alaric, out of the low market quarter — I'll take it." I count out twenty gold for the registration.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the Adventurers' Guild for 20 gold

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"Alaric, out of the low market quarter — I'll take it."},{"seq":2,"type":"pay","to":"npc.registrar_ald_guild","amount_gold":20,"for":"registration","money":null,"recipient_quote":null,"quote":"I count out twenty gold for the registration"}],[{"seq":1,"type":"guild.register","quote":"Alaric, out of the low market quarter — I'll take it."},{"seq":2,"type":"pay","to":"npc.registrar_ald_guild","amount_gold":20,"for":"registration","money":{"quote":"twenty gold"},"recipient_quote":null,"quote":"I count out twenty gold for the registration"}]]
**Engine lines to narrator:** 1. REGISTERS — he asks to be registered and pays the fee at once (below). / 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** Twenty gold went across the counter in two neat stacks, and the registrar drew them in with one sweep of her hand before turning the ledger back around.

"Alaric. Low market quarter." She wrote it in a quick, slanted hand, then reached under the counter and brought up a shallow bowl of dark crystal the size of a plum, setting it on a worn brass stand between them. "Hand on this. It just reads what's there — doesn't hurt, doesn't tell me anything but the band."

His palm met the crystal and it warmed faintly, like a stone kept in the sun, and somewhere inside it a slow pale light rose and settled, steady and unremarkable. The registrar glanced at it and nodded.

"F. Same as most who walk through that door first time." She took the crystal back, wiped it with a cloth, and it disappeared under the counter again. From a drawer she drew a small plate of dark steel — palm-sized, cold, the bronze sword and staff and shield stamped on the front — and turned it over to check the back before she slid it across. His name was there, cut fine: ALARIC, ALDERWATCH HALL, and beneath it a registry number, the rim left plain without notches.

"Novice. That's the rank you take contracts at — the board over there posts five a day for it. Keep the plate on you; it's your proof at any branch, and it's what they read if anything's brought back of yours." She said that last flatly, a thing said a thousand times, and dipped her pen. "The roll's your signature here, and you're done. Anything on the board wants reading before you take it — the desk takes the acceptance, not the parchment."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":9,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":9}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t9","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.registrar_ald_guild","about":"f.pc.guild_rank.d0460f90.t9","stance":"knows","source":"witnessed","turn":9,"minute":615} · knowledge.gained {"who":"npc.registrar_ald_guild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":9,"minute":615} · fact.asserted {"fact":{"id":"f.t9.m20.d1.1","s":"npc.registrar_ald_guild","p":"stated","o":"the Novice board posts five contracts a day","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.t9.m20.d3_2.1","s":"npc.registrar_ald_guild","p":"stated","o":"the desk takes the acceptance, not the parchment","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard"… · memory.recorded {"memory":{"id":"m.t9.m20.ep","turn":9,"minute":615,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Alaric, out of the low market quarter — I'll take it.\" I count out twenty gold for the registration.\"","who":["… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:15 → d0 10:15; gold 44 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present ["registrar[npc.registrar_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I read the five novice notices on the board to see what contracts are posted and what they pay.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Check the Guild board for contracts

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"I read the five novice notices on the board to see what contracts are posted and what they pay."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Clear the Upper Galleries of the Old Crown Catacombs** — Clear Old Crown Catacombs, level 1 — client: Temple wardens of Alderwatch · reward: 110 gold · Clear level 1 of Old Cr…

**Narrator:** The board held five notices under the Guild's stamp, each slip a little different in hand and paper — some drafted neat by clerks, one scrawled in a farmer's blunt letters.

Two of them were small local work: a wolf troubling the roadside verge, two silver — the clerk's hand had written thirty gold — and a pair of adders sunning themselves on the Millbrook ford stones that had already put poison into a pack ox, worth a little more. The wolf one read like a chore; the adders read like a chore with teeth.

Two were larger, and both carried the same warning in the corner, written in the same neat official script: reported quarry above his own level, groups may be dangerous, a matching rank no guarantee alone. Boars flattening the Westapple orchards at night. Pale web-spiders sheeting an abandoned gristmill's wheel-pit, four of them wanted, the millwright having lost hens already.

The fifth was a different animal altogether — the Temple wardens' standing request to keep the upper galleries of the Old Crown Catacombs cleared, the reward written large. Somebody had pinned a second slip under it in smaller hand: undertaken most often as company work.

The mattock woman, still at the board, glanced sideways at Alaric's new plain-rimmed plate and said to no one in particular, "Fresh rim. Read the bottom line on the mill one, that's all I'll say." She hoisted the mattock and went out the door.

The registrar watched him finish reading. "Questions on any of them, ask the desk. Taking one, tell the desk — that's what makes it yours. Standing there looking at it does neither."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.registrar_ald_guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":10,"lines":[{"id":"strike","what":"Primer o… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.clear_the_upper_galleries_of_the_old_crown_catacombs","quest.boars_in_the_westapple_orchards","quest.spinners_in_the_old_gristmill","quest.cull_one_wolf_at_th…
**World events:** place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Upper Galleries of the Old Crown Catacombs","turn":10,"minute":615}} · place.updated {"id":"loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars in the Westapple Orchards","turn":10,"m… · place.updated {"id":"loc.alderwatch.umland.the_abandoned_gristmill_on_the_millbrook_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Spinners in the Old Gristmill","tu… · place.updated {"id":"loc.alderwatch.umland.the_millbrook_ford_on_the_drovers_road_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Adders at the Millbrook Ford","turn"… · entity+ npc.mattock_woman woman with a mattock, browsing the novic mattock_w… · scene.entered {"id":"npc.mattock_woman","band":null} · scene.left {"id":"npc.mattock_woman"} · entity.updated {"id":"npc.mattock_woman","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null,"since":615}}} · memory.recorded {"memory":{"id":"m.t10.m22.ep","turn":10,"minute":615,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I read the five novice notices on the board to see what contracts are posted and what they pay.\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":10,"r…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:15 → d0 10:15; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present ["registrar[npc.registrar_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I take the wolf verge contract from the board — one level 1 wolf for 30 gold sounds like honest starter work.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the wolf cull contract via the board

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_wolf_at_the_public_roadside_verge_outside_alderwatch","quote":"I take the wolf verge contract from the board — one level 1 wolf for 30 gold sounds like honest starter work."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one wolf at the public roadside verge outside Alderwatch" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's wolf at the public roadside verge outside Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The registrar took the wolf slip from the board when Alaric named it, checked the seal, and dipped her pen.

"Verge wolf. One animal, wolf-kind, grown — killed anywhere in the countryside round the city, mind, not only where they saw it. Bring word or bring the slip back when it's done and the desk pays the thirty." She signed, pressed the Guild's stamp into the wax at the bottom, and held the slip out across the counter. "Slip's your proof. Don't lose it in a ditch."

She looked him over once, the plain dagger and the traveler's clothes, and added, plainly, "Wolves at the verge come for the offal carts and the dogs. One alone usually backs off a man with a blade — unless it's learned different. You'll know which you've got when it doesn't run."

The slip was stiff paper, warm from the counter, the seal showing its plain waiting face. She was already writing the next line in her ledger before he'd folded it away, and the two board-readers had drifted out into the morning, leaving the hall quiet with the sound of the pen and, faintly, the market through the doors.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_wolf_at_the_public_roadside_verge_outside_alderwatch","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_wolf_at_the_public_roadside_verge_outside_alderwatch","name":"Guild contract slip: Cull one wolf at the public roadside verge outside Alderwatch","kind":"document","stack":false,"qty":1…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_wolf_at_the_public_roadside_verge_outside_alderwatch","s":"pc","p":"accepted_contract","o":"Cull one wolf at the public roadside verge outside Alderwatch","since":{"turn":11,"m… · knowledge.gained {"who":"npc.registrar_ald_guild","about":"f.pc.accepted.quest.cull_one_wolf_at_the_public_roadside_verge_outside_alderwatch","stance":"knows","source":"witnessed","turn":11,"minute":615} · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t11.m24.d2.1","turn":11,"minute":615,"text":"Registrar accepted the wolf verge contract for {pc}, stamped and handed over the slip, and warned him verge wolves come for the offal carts and a lone wolf … · scene.awareness {"id":"npc.registrar_ald_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":615,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the wolf verge contract from the board — one level 1 wolf for 30 gold sounds like honest starter work.\"",… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2306,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:15 → d0 10:15; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present ["registrar[npc.registrar_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I take the signed wolf slip and head out of the Guild to the roadside verge outside the city, keeping an eye out for the offal carts where a wolf might come for scraps.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel out to hunt the verge wolf

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.verge","quote":"head out of the Guild to the roadside verge outside the city, keeping an eye out for the offal carts"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gate traffic was thinning by the time Alaric came out through it, milk-carts returning empty and a gang of wall-menders hauling scaffolding poles, and none of them gave the dagger at his belt a second look. The road west ran between hedgerows, the morning already warm, bees working the elderflower, and the verge itself was a strip of beaten grass and gravel where cartwheels had cut two ruts that the rain had since baked hard.

He found the offal carts' mark without trouble: a broad slick of dark, sweet-rotten smell where the carts tipped their buckets, flies thick on it, and a scattering of gnawed bone and melon rind down the slope toward the ditch. Dog prints crossed it — a dog's, probably, clawed and shallow. Near it, once, a longer print in the soft edge of the ditch that might have been a dog's and might not, its toes spread wider than any dog he'd watched walk.

He waited. The traffic passed him — a carter with lime, two women with bent-backs and hoes who nodded at him as folk nod at anyone standing still by a road — and the sun climbed and the flies did their work, and nothing came loping up the verge with its nose down. Whatever saw the wolf here had seen it other mornings, on other carts.

Past the offal-slick, maybe two hundred paces on, the hedgerow gave way to a low drystone wall and beyond it a sheep pasture, and there, caught on the wool of the third fence-post's wire where a sheep had leaned through, was a handful of coarse grey-brown hair that the wind hadn't yet taken. It was still fresh enough to smell of animal when he leaned close — no telling how it got there, only that a fence like that was a place a patient thing learned to watch.

The road ran on toward open country in either direction, and the sun was at his back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.registrar_ald_guild","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.verge · time +15 (travel) · thread.set {"thread":{"id":"thread.t12.1","text":"A wide-toed print near the offal-slick and fresh grey-brown hair on the drystone fence of the sheep pasture past it suggest a wolf has been frequenting the verge","kind":"sign","sta… · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":630,"text":"public roadside verge outside Alderwatch: {pc}: \"I take the signed wolf slip and head out of the Guild to the roadside verge outside the city, keeping an eye… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3399,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:15 → d0 10:30; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I move to the drystone wall by the sheep pasture and settle down out of sight to watch the fence, hoping the wolf comes back to check on the sheep.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Stake out the sheep pasture for the wolf

**Plan:** [[{"seq":1,"type":"go","mark":"thread.t12.1","quote":"I move to the drystone wall by the sheep pasture"},{"seq":2,"type":"stealth","quote":"settle down out of sight to watch the fence"},{"seq":3,"type":"activity","kind":"wait","what":"watching the fence for the wolf to come back","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"hoping the wolf comes back to check on the sheep"}]]
**Engine lines to narrator:** 

**Narrator:** The wall was farther than it looked across the flat, open ground, and Alaric thought better of the crossing — a man walking a bare slope in morning light might as well have rung a bell. Instead he drew back off the road, into the tangle of bramble and elder at the hedge bottom near the offal-slick, and settled there where the shadow fell and the flies found him instead of the opposite.

The waiting went long. A kestrel worked the wind over the pasture; a cart went by, then a boy leading a milking donkey; neither looked his way, and nobody passed close enough to mark a man lying in a hedge. The sweet rot of the slick warmed in the sun and thickened until he could taste it.

Nothing came to the fence. Nothing came to the slick. Whatever made that wide-toed print had habits, and they were not these habits, not this morning — but the hair on the post had said the animal came this way sometimes, and the morning was only half spent.

The shade of the bramble was a decent place to keep, if keeping was what he meant to do.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":630,"text":"public roadside verge outside Alderwatch: {pc}: \"I move to the drystone wall by the sheep pasture and settle down out of sight to watch the fence, hoping the… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1740,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:30 → d0 10:30; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I wait on through the midday hours in the bramble shade, watching both the offal-slick and the pasture fence.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Keep the stakeout for the wolf

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"on through the midday hours in the bramble shade, watching both the offal-slick and the pasture fence","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I wait on through the midday hours in the bramble shade, watching both the offal-slick and the pasture fence."}]]
**Engine lines to narrator:** 1. WAITS on through the midday hours in the bramble shade, watching both the offal-slick and the pasture fence for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** Midday came down hard on the hedge. The shade shrank to a strip under the bramble, the rot-slick smell flattened into the heat, and Alaric's knees and back had their slow argument with the ground. Twice he had to shift, slow as syrup, as traffic passed — a haywain, then a tinker whose cart rattled and jingled the whole length of the verge — and twice the noise rolled on and left the quiet behind it.

The kestrel gave up and went off toward the trees. Crows came to the offal-slick instead, four of them, strutting and hunched over the bones, too busy to mind the hedge.

It was while the crows were there that the sound came — none, really. A change in the birds. The crows went still, heads sideways, then lifted clumsy and unhurried to the fence line, and stayed there instead of flying off altogether.

The wolf came up the ditch from the west with its nose down and its belly low, grey-brown and lean, a winter-coat animal gone rough at the haunch. It stopped once to drink from the ditch's muddy trickle, then worked its way to the slick and ate — fast, throat-working, keeping its eyes up most of the while — and it was a grown thing, long-legged, sure of itself, nothing starved in the way it stood.

When it finished it crossed the road without hurry, went along the fence to the post with the wool on it, and put its nose to the wire — its own sign, though nothing had leaned out at it today. The sheep were gathered far at the pasture's far corner, huddled, and had been all morning; they knew what was walking the fence even if the birds had forgotten.

Then the wind shifted, one long haul of hot air up the road, and the wolf's head came round toward the hedge. It stood with its ears forward, nose working, not running, not coming — an animal that had learned to check things before it decided on them.

The crows on the fence waited to see too.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.wolf_verge grown grey-brown winter coat gone rough at the lon… · scene.entered {"id":"mon.wolf_verge","band":null} · entity.updated {"id":"mon.wolf_verge","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.wolf_verge","set":{"threat":false}} · entity.updated {"id":"mon.wolf_verge","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":… · scene.position {"id":"mon.wolf_verge","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.wolf_verge","level":"suspicious"} · entity+ mon.crows_slick_1 strutting over the offal-slick bones lifted to the… · scene.entered {"id":"mon.crows_slick_1","band":null} · entity+ mon.crows_slick_2 strutting over the offal-slick bones lifted to the… · scene.entered {"id":"mon.crows_slick_2","band":null} · entity+ mon.crows_slick_3 strutting over the offal-slick bones lifted to the… · scene.entered {"id":"mon.crows_slick_3","band":null} · entity+ mon.crows_slick_4 strutting over the offal-slick bones lifted to the… · scene.entered {"id":"mon.crows_slick_4","band":null} · entity.updated {"id":"mon.crows_slick_1","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crows_slick_2","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crows_slick_3","set":{"habitat":"loc.alderwatch.um…
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:30 → d0 12:30; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present ["grown*[mon.wolf_verge]","strutting over the offal-slick bones*[mon.crows_slick_1]","strutting over the offal-slick bones*[mon.crows_slick_2]","strutting over the offal-slick bones*[mon.crows_slick_3]","strutting over the offal-slick bones*[mon.crows_slick_4]"]
**Player's next observation:** Combat hasn't started yet — wolf is suspicious but not attacking; the prototype resolves only one action type per message.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I ease my dagger out silent and slow, staying flat in the brambles, and wait to see if the wind settles and the wolf goes back to its business.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Stay hidden and watch the suspicious wolf before committing to an ambush

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"to see if the wind settles and the wolf goes back to its business","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"wait to see if the wind settles and the wolf goes back to its business"}]]
**Engine lines to narrator:** 1. WAITS to see if the wind settles and the wolf goes back to its business for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The dagger came free of the sheath a hair at a time, and he laid his free hand flat on the ground to still it. The wolf held its pose at the fence a long while — head angled, nose working the hot wind — and Alaric kept his breathing shallow and watched the flies walk across his boot.

Then the wind hauled back around, the way summer winds do, and settled into its old steady push off the road, carrying his scent away west behind the wolf rather than to it. The animal stood a moment longer, ears slacking half down, then dropped its nose back to the wire and to the grass along the fence line.

It did not go to the sheep. It worked the fence the way a thing works a fence when it has worked it before — post to post, nose low, pausing where the wool still clung — and at the corner where the wall met the ditch it stopped and scratched at the earth twice, like a dog settling a question, then turned along the ditch bottom and moved away up the verge toward the offal-slick again.

The crows came off the fence ahead of it, resettled on the slick's near edge, and this time the wolf let them stay. It drank once more at the muddy trickle, stood over the bones without eating — full already, or particular — and then, without ceremony, went up the far bank and into the hedgerow shadow on the north side, where the ground drew a fold of shade across it and then only the tick of the elder branches said anything had passed at all.

The heat went on. The crows worked the bones. Down the road a man's voice came and went, someone singing badly to a horse, and the shade strip under the bramble had shifted half a handspan along the ground while he lay still.

The wolf had gone, unhurried, in the direction of wherever it went when it was done. The morning's question was still his to answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"mon.wolf_verge"} · entity.updated {"id":"mon.wolf_verge","set":{"left":{"at":"loc.alderwatch.verge","minute":750,"turn":15,"leg":false}}} · time +30 (activity) · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":780,"text":"public roadside verge outside Alderwatch: {pc}: \"I ease my dagger out silent and slow, staying flat in the brambles, and wait to see if the wind settles and … · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4831,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 12:30 → d0 13:00; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present ["strutting over the offal-slick bones*[mon.crows_slick_1]","strutting over the offal-slick bones*[mon.crows_slick_2]","strutting over the offal-slick bones*[mon.crows_slick_3]","strutting over the offal-slick bones*[mon.crows_slick_4]"]
**Player's next observation:** Wolf left north into the hedgerow without fighting; contract still 0/1.

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I follow the wolf's trail into the hedgerow shadow on the north side, moving quiet, tracking where it went.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Track the wolf toward its den

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the hedgerow shadow on the north side"},"manner":{"kind":"stealth","scope":"action"},"quote":"I follow the wolf's trail into the hedgerow shadow on the north side"},{"seq":2,"type":"activity","kind":"search","what":"the wolf's trail, where it went","minutes":null,"until":null,"quote":"moving quiet, tracking where it went"}]]
**Engine lines to narrator:** 1. GOES — to the hedgerow shadow on the north side, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the wolf's trail, where it went for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 1) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The track through the hedge went where the elder was thickest, and the wolf had not cared about quiet. Broken stem-ends wept green where the animal's shoulder had pushed through; two wide-toed prints lay in a dry seam of the ditch bottom, then another pair a stride on, then the trail firmed up into a line of them running along the ditch's north lip, spaced easy and unhurried, a full-fed animal with no errand urgent enough to canter for.

The line left the verge and climbed into a fold of ground beyond, an old quarry fallow gone to scrub — blackthorn, couch grass gone to seed, a scatter of stone where a wall had been a hundred years gone. The tracks turned once through it, doubled on themselves a little way, and went again, into the deepest shade under a leaning hawthorn where the wind could not follow.

The wolf was there.

It lay on its side in the grass, flank rising and falling, jaws slack, one hind paw drawn up — a big lean thing asleep in the cool, its rough winter coat blown patchy along its ribs. A bone, old and cracked, lay near its nose. The brush closed the fold in on three sides, and the only way in past him was the way he had come, soft-grounded, slow.

Twenty paces. Less. He could see the small ticking of the sleeper's paws, the little flinches of a dreaming animal, and the wind, steady off the road, was still carrying everything of him away to the west.

The dagger in his hand had never seemed so small a thing as it did at twenty paces against a sleeping wolf.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the wolf's trail, where it went","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":1,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.verge","focus":["wolf","trail","…
**World events:** place+ loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge (site, parent loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside) · entity.updated {"id":"mon.crows_slick_1","set":{"left":{"at":"loc.alderwatch.verge","minute":780,"turn":16,"leg":false}}} · entity.updated {"id":"mon.crows_slick_2","set":{"left":{"at":"loc.alderwatch.verge","minute":780,"turn":16,"leg":false}}} · entity.updated {"id":"mon.crows_slick_3","set":{"left":{"at":"loc.alderwatch.verge","minute":780,"turn":16,"leg":false}}} · entity.updated {"id":"mon.crows_slick_4","set":{"left":{"at":"loc.alderwatch.verge","minute":780,"turn":16,"leg":false}}} · moved → loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge · place.updated {"id":"loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside","set":{"known":"visited","visited":{"turn":16,"minute":780}}} · time +60 (travel) · scene.entered {"id":"mon.wolf_verge","band":"MEDIUM"} · scene.position {"id":"mon.wolf_verge","band":"MEDIUM","cover":"partial"} · thread.set {"thread":{"id":"thread.t12.1","text":"A wide-toed print near the offal-slick and fresh grey-brown hair on the drystone fence of the sheep pasture past it suggest a wolf has been frequenting the verge","kind":"sign","sta… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":850,"text":"old quarry fallow beyond the…
**Turn end:** {"at":"loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge","atName":"old quarry fallow beyond the verge","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge (old quarry fallow beyond the verge < the Westapple orchards in the Alderwatch countryside); d0 13:00 → d0 14:10; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present ["grown*[mon.wolf_verge]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** I creep the last few paces soft and slow, and strike for the sleeping wolf's throat with my dagger.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Ambush the sleeping wolf to start combat and kill it for the contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He went in on the balls of his feet, one place at a time, setting each hand where the grass was thickest and easing it down before the weight followed. The wolf's dreaming flinches went on — paws ticking, a lip twitching once over its teeth — and the sound of his own blood in his ears seemed loud enough to carry.

Ten paces. The dagger turned in his grip so the edge led. Flies circled the sleeper's rough flank; the cracked old bone lay in the grass like a promise the animal had kept.

Five paces. Close enough now to see the burrs caught in its coat, the pale seam of an old scar along one foreleg. The hawthorn shade lay cool and dim over the fold, and the wolf's breath came slow and even, in and out, in and out.

He drew the dagger up over his shoulder.

And the wolf's paw stopped ticking.

Not waking — not yet, no head coming up, no eyes — but the stillness of it, sudden after all that dreaming motion, was the stillness of a body that had heard something out of its sleep and not yet decided what it was. One ear swivelled back toward him, the way an ear moves on its own.

The blade hung at the top of his stroke, and the next half-second would tell: down into the throat before the animal could rise, or a fight started in the narrow fold with a wolf awake between two bites.

The blade was falling.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.wolf_verge","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.wolf_verge","level":"suspicious"} · memory.recorded {"memory":{"id":"m.t17.m36.ep","turn":17,"minute":850,"text":"old quarry fallow beyond the verge: {pc}: \"I creep the last few paces soft and slow, and strike for the sleeping wolf's throat with my dagger.\"","who":["pc"… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1657,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge","atName":"old quarry fallow beyond the verge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge (old quarry fallow beyond the verge < the Westapple orchards in the Alderwatch countryside) → loc.alderwatch.umland.the_westapple_orchards_in_the_alderwatch_countryside.old_quarry_fallow_beyond_the_verge (old quarry fallow beyond the verge < the Westapple orchards in the Alderwatch countryside); d0 14:10 → d0 14:10; gold 24 hp 80 xp 0 lvl 1 → gold 24 hp 80 xp 0 lvl 1; present ["grown*[mon.wolf_verge]"]
**Player's next observation:** —

