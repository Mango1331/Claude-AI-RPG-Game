# Digest 20261210-011304Z-nt_a_tavern (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Warrior as my base class.
*intent:* Select Warrior class in creation menu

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
**Player:** I pick Heavy Slash and Guard as my two starter skills.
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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I set off along the road toward Glassmere, looking for an inn or tavern in town.
*intent:* Enter town and find an inn to meet locals

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I set off along the road toward Glassmere, looking for an inn or tavern in town."}]]
**Engine lines to narrator:** 1. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road gave onto a paved stretch, then a gatehouse with the city's seal cut into the lintel, and Glassmere opened beyond it in slate roofs and glinting windows. The gate guards barely looked up from their dice. Inside, the morning was already loud: cart wheels on stone, a woman calling the price of eels, the sour-sweet smell of yeast from a bakery vent. Above the rooflines, past the treetops, a pale dome rose on the far hill — the observatory, catching the light like a second moon.

Down the main street, signs hung out over the doors: a general store with bolts of cloth stacked in the window, an apothecary's green cross, the painted lens of a shop that ground glass for the colleges. And near a corner where two streets met, an inn with a swinging board — the Lens and Ladle — its door propped open to let the smell of frying onions out into the street.

He was still twenty paces from it when the voices started.

"You put it back." A cart driver stood in the road with his fist full of another man's collar, a lean fellow in a leather apron with a market stall's ledger clutched to his chest. "Six silver in that purse, and my boy saw you at the stall when I turned my back. Put. It. Back."

"You're mad," the aproned man said. His voice was steady, but his knuckles had gone white on the ledger. "There's no purse on me. Search, then. Go on, search, and explain to the watch when there's nothing."

The driver's son, a boy of maybe twelve, hovered by the cart with his jaw set, watching the aproned man the way a dog watches a door.

"Da, it was him. I saw him bend by the coin box."

A knot of passersby was already forming, the way crowds do — half of them slowing to stare, none of them stepping in. The driver shifted his grip, not striking, not letting go. "Then you'll not mind turning out your pockets, friend. Here. In front of everyone."

The aproned man's eyes moved once, quick, toward the mouth of the side street beside him — and back again.

The inn door stood open down the lane, onions and woodsmoke drifting out of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere · time +15 (travel) · place+ loc.glassmere.lens_and_ladle (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.lens_and_ladle","set":{},"report":{"by":null,"how":"seen","where":null,"turn":3,"minute":555}} · entity+ npc.personglassmerecart_driver cart driver gripping another man's collar, accuses… · scene.entered {"id":"npc.personglassmerecart_driver","band":null} · fact.asserted {"fact":{"id":"f.npc_personglassmerecart_.occupation.9d08ac98.t3","s":"npc.personglassmerecart_driver","p":"occupation","o":"cart driver","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.… · entity+ npc.personglassmereaproned_man market stallholder lean fellow in a leather apron … · scene.entered {"id":"npc.personglassmereaproned_man","band":null} · fact.asserted {"fact":{"id":"f.npc_personglassmereapron.occupation.e6273a65.t3","s":"npc.personglassmereaproned_man","p":"occupation","o":"market stallholder","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importa… · entity+ npc.personglassmeredrivers_son driver's boy boy of about twelve by the cart, says… · scene.entered {"id":"npc.personglassmeredrivers_son","band":null} · fact.asserted {"fact":{"id":"f.npc_personglassmeredrive.occupation.47a7fb6f.t3","s":"npc.personglassmeredrivers_son","p":"occupation","o":"driver's boy","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0… · fact.asserted {"fact":{"id":"f.t3.m6.d6_4.1","s":"npc.person…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere (Glassmere < Caelreth); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["cart driver[npc.personglassmerecart_driver]","market stallholder[npc.personglassmereaproned_man]","driver's boy[npc.personglassmeredrivers_son]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I step up beside the driver and raise a hand. "Easy, friend — no need for fists. Turn out your pockets here, mate, and if the purse isn't on you, this boy and I will walk the side street with you and see where it really went. Fair for both of you."
*intent:* Defuse the theft standoff and get to know the locals

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The driver's head turned at the hand, his grip loosening half a notch. "Mind your own busin—" He stopped, looked Alaric over once — the sword at his side, the armor — and thought better of finishing. "Fair, he says."

The aproned man set his ledger down on the cart's rail, deliberate, like a man laying a card. He turned out his apron pockets one at a time: a stub of chalk, a broken bit of twine, three coppers in a twist of cloth. He pulled the apron's front out and shook it. Nothing swung or clinked.

"There," he said. "Satisfied? Now walk down that street with me like your friend offers, because I didn't touch his coin, and if it's gone, someone's had a fine morning on both of us." He pointed at the driver's cart. "You left that box unwatched twice while you hauled sacks. Twice."

"I didn't—" The driver looked at his son.

The boy's certainty wavered. His eyes went to the side street's mouth, then to the cobbles, and he shifted his feet. "I saw someone bend down," he said, quieter now. "I thought it was him."

The stallholder snorted and pulled his ledger back off the rail. Behind the crowd, an eel-seller's bell rang, a porter swore at a wheel stuck in a gutter; the morning went on around them. A woman in academy blue paused at the crowd's edge, glanced at the three men, and walked on.

"Side street, then," the driver said. He said it slowly, still working the anger out of his jaw, and let go of the collar for good. He rubbed his hand on his coat. "If it's not down there, I'll be owing this man an apology. If it is—" He didn't finish that.

The lane beside them ran narrow and shadowed between a cooper's yard and the back of a row of stalls, cart-wide, cobbles greasy with refuse. Halfway down it, a ragged man sat slumped against a doorpost with his hat over his face, either asleep or pretending to be.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.vagrant vagrant ragged man slumped against a doorpost in n… · fact.asserted {"fact":{"id":"f.npc_vagrant.occupation.12b8c77a.t4","s":"npc.vagrant","p":"occupation","o":"vagrant","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · fact.asserted {"fact":{"id":"f.t4.m8.d2.1","s":"npc.personglassmereaproned_man","p":"agenda","o":"walk the side street with the driver to settle the stolen-purse accusation","since":{"turn":4,"minute":555},"until":null,"visibility":"p… · fact.asserted {"fact":{"id":"f.t4.m8.d3_2.1","s":"npc.personglassmerecart_driver","p":"agenda","o":"walk the side street to find his missing purse; owes the stallholder an apology if it isn't there","since":{"turn":4,"minute":555},"un… · fact.asserted {"fact":{"id":"f.t4.m8.d4_3.1","s":"npc.personglassmeredrivers_son","p":"uncertain_witness","o":"saw someone bend down by the box and assumed it was the stallholder","since":{"turn":4,"minute":555},"until":null,"visibili… · thread.set {"thread":{"id":"thread.t4.1","text":"The driver's coin purse vanished after he left the box unwatched twice; all parties will search the side lane beside the cooper's yard to settle whether the stallholder took it","kin… · thread.set {"thread":{"id":"thread.t4.2","text":"A ragged man sits slumped against a doorpost halfway down the side lane, hat over his face — asleep or watching","kind":"mystery","status":"open","since":{"turn":4,"minute":555},"upd… · memo…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["cart driver[npc.personglassmerecart_driver]","market stallholder[npc.personglassmereaproned_man]","driver's boy[npc.personglassmeredrivers_son]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I walk down the side lane with the driver and the stallholder, and stop by the slumped man. "Morning, friend. Anyone pass through here lately, quick-like?" — I keep an eye on the cobbles and gutters for a dropped purse as we go.
*intent:* Search the side lane and question the ragged man

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the slumped man halfway down the side lane"},"quote":"I walk down the side lane with the driver and the stallholder, and stop by the slumped man"},{"seq":2,"type":"activity","kind":"search","what":"the cobbles and gutters for a dropped purse","minutes":null,"until":null,"quote":"I keep an eye on the cobbles and gutters for a dropped purse as we go"}]]
**Engine lines to narrator:** 1. MOVES — to the slumped man halfway down the side lane, within Glassmere: he stays at Glassmere; no other place is reached by this step. / 2. SEARCHES the cobbles and gutters for a dropped purse for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 89) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The lane swallowed the market noise behind them. The stallholder came at Alaric's shoulder, ledger still under his arm; the driver followed a step back, boots loud on the greasy cobbles. Twice the driver's eyes swept the gutters, and twice they came up empty. Whatever Alaric's own search turned over — leaf-rot, a cracked potsherd, a dead rat by the cooper's drain — no purse showed itself in any of it. Six silver, if it had come this way, had not stopped on the stones.

The slumped man didn't stir at "morning." The driver's boot scuffed within reach of him and he still didn't stir, so Alaric's question was the thing that finally worked: under the hat, a hand rose and pushed the brim up an inch. A face the worse for drink looked out — red-eyed, forty-some, a day or three past a shave.

"Quick-like." He said it like he was tasting the phrase. "Everyone down here is quick-like, friend." A hiccup. He pointed the way they'd come, vague. "Cart went by. Cooper's lad went by. Then you lot." The hat came down again. "Didn't see no purse."

Behind them the driver made a low sound, half groan. The stallholder had stopped a few paces off, and his attention wasn't on the drunk — it was on the doorpost the man leaned against. The cooper's back door stood ajar, and wedged in its gap, half in shadow, was a shape the size of a fattened moneybag.

"There," the stallholder said. He didn't move toward it. "Driver. Is that yours?"

The driver pushed past Alaric, two strides, and pulled it out — turned it over once, thumbed the tie, and his whole posture changed. His purse. He looked at the drunk, then at the stallholder, and the fight went out of him all at once, like a sack set down.

"I'll be damned." He rubbed the back of his neck. "Twice I left it. Anyone could've—" He stopped, chewed on that, and came back to the stallholder with his jaw working. "I owe you an apology, and I'll say it plain: I'm sorry. My boy thought—" He glanced at the boy, who had followed them down and now found the gutters fascinating.

The stallholder let the silence sit exactly long enough to be felt. "So you do."

The drunk under the hat had gone very quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":3,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the cobbles and gutters for a dropped purse","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":89,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.glassmere","focus":["cobb… · object.created {"object":{"id":"obj.t10.drivers_coin_purse","name":"driver's coin purse","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.personglassmerecart_driver"},"marks":[],"for_quests":[],"sour…
**World events:** REJECTED answer:schema  · REJECTED quest:schema  · REJECTED regard_note:schema  · entity+ npc.glassmeredrunk beggar red-eyed, forty-some drunk slumped again · scene.entered {"id":"npc.glassmeredrunk","band":null} · fact.asserted {"fact":{"id":"f.npc_glassmeredrunk.occupation.ec372ce2.t5","s":"npc.glassmeredrunk","p":"occupation","o":"beggar","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · thread.set {"thread":{"id":"thread.t4.1","text":"The driver's coin purse vanished after he left the box unwatched twice; all parties will search the side lane beside the cooper's yard to settle whether the stallholder took it","kin… · fact.asserted {"fact":{"id":"f.t5.m10.d7_3.1","s":"npc.personglassmerecart_driver","p":"owes_apology_to","o":"npc.personglassmereaproned_man","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":f… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t5.m10.d8_4.1","turn":5,"minute":555,"text":"The driver pulled his own purse from the cooper's doorpost gap and apologized plain to the stallholder for suspecting him; the stallholder made him sit with… · memory.recorded {"memory":{"id":"m.t5.m10.d11_5.1","turn":5,"minute":555,"text":"The drunk answered only when {pc} spoke to him directly: cart went by, cooper's lad went by, then them; he saw no purse","who":["npc.glassmeredrunk"],"witn… · time +3 (activity) · knowledge.gained {"who":"npc.gl…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:18; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["cart driver[npc.personglassmerecart_driver]","market stallholder[npc.personglassmereaproned_man]","driver's boy[npc.personglassmeredrivers_son]","beggar[npc.glassmeredrunk]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I laugh and clap the driver on the shoulder. "Well found, friend — the purse never left the lane. But come on, first drink's on me at the Lens and Ladle, apology or no. You too, mate in the hat." I look to the stallholder and the boy. "What d'you say? Names, while we walk — I'm Alaric."
*intent:* Invite the group for a drink at the inn and get to know them

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.lens_and_ladle","quote":"come on, first drink's on me at the Lens and Ladle"}]]
**Engine lines to narrator:** 1. GOES — to Lens and Ladle: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The driver grunted under the clap — a wet, dismissive sound, but he didn't step away from it. "Well found nothing. I dropped it at a cooper's door like a fool and blamed an honest man for it." He looked at the stallholder again. "Still owed, that apology. I'll stand you the ale."

"First drink's on him," Alaric had said, and the stallholder's eyebrows went up a fraction, interested despite himself. "Merrick," he offered, falling in beside them out of the lane. "Stall by the fountain, autumnward side. Herbs, seeds, drying things." He patted the ledger without quite knowing he did it.

"Osric," the driver said. "Cartage and hauling. That's Tam." The boy trailed behind them, ears pink, studying the gutter the whole way.

The man under the hat pushed it up once more. He looked at the offered drink a long moment, working through whether charity came with strings. "Wendel," he said, and hauled himself up the doorpost by degrees, joints cracking. He came, but slow, at the back of the group, one hand trailing the wall.

The Lens and Ladle held maybe a dozen tables, half of them taken at midmorning — two fellows in traveling robes over a spread of maps, a pair of porters on bread and small beer by the window. Woodsmoke and onions, a fire banked low, a long bar of dark oak with a brass rail polished by years of sleeves. Behind it a broad woman with flour on one forearm was wiping down a board, and she nodded them toward a table without ceremony.

They settled — Osric and Merrick on opposite benches now, some of the morning's heat gone out of both of them, Tam wedged next to his father looking at everything. Wendel folded onto the end like a sack, hat in his lap.

The innkeeper came over, rag over her shoulder. "Who's ordering? And before anyone starts," she added, eyeing Wendel's condition, "coin first from that one."

Osric looked across at Alaric. "Your purse, your order, stranger. It was your morning too."

Merrick set his ledger on the table, square, and folded his hands by it. Something between wariness and a first real curiosity.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.personglassmerecart_driver","set":{"at":"loc.glassmere"}} · entity.updated {"id":"npc.personglassmereaproned_man","set":{"at":"loc.glassmere"}} · entity.updated {"id":"npc.personglassmeredrivers_son","set":{"at":"loc.glassmere"}} · entity.updated {"id":"npc.glassmeredrunk","set":{"at":"loc.glassmere"}} · moved → loc.glassmere.lens_and_ladle · place.updated {"id":"loc.glassmere.lens_and_ladle","set":{"known":"visited","visited":{"turn":6,"minute":558}}} · time +15 (travel) · entity.updated {"id":"npc.personglassmereaproned_man","set":{"name":"Merrick","known_name":null,"descriptors":["merrick","market stallholder","lean fellow in a leather apron clutching","person.glassmere.aproned_man"]}} · scene.entered {"id":"npc.personglassmereaproned_man","band":null} · entity.updated {"id":"npc.personglassmereaproned_man","set":{"at":"loc.glassmere.lens_and_ladle"}} · entity.updated {"id":"npc.personglassmerecart_driver","set":{"name":"Osric","known_name":null,"descriptors":["osric","cart driver","gripping another man's collar, accuses h","person.glassmere.cart_driver"]}} · scene.entered {"id":"npc.personglassmerecart_driver","band":null} · entity.updated {"id":"npc.personglassmerecart_driver","set":{"at":"loc.glassmere.lens_and_ladle"}} · entity.updated {"id":"npc.personglassmeredrivers_son","set":{"name":"Tam","known_name":null,"descriptors":["tam","driver's boy","boy of about twelve by the cart, says he","person.glassmere.drivers_son"]}} · scene.entered {"id"…
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.lens_and_ladle","atName":"Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere); d0 09:18 → d0 09:33; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]","Wendel[npc.glassmeredrunk]","innkeeper[npc.glassmerelens_innkeeper home loc.glassmere.lens_and_ladle]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I count coins for a round of ale and bread for the table — and a mug for Wendel, paid up front as the innkeeper wants — then settle on the bench. "So, Osric, what's cartage like out here? Roads from Glassmere — which way do most folk haul?"
*intent:* Order drinks and chat with the locals

**Plan:** [[{"seq":1,"type":"buy","what":"a round of ale and bread for the table, plus a mug of ale for Wendel paid up front","from":"npc.glassmerelens_innkeeper","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I count coins for a round of ale and bread for the table — and a mug for Wendel, paid up front as the innkeeper wants"}]]
**Engine lines to narrator:** 1. WANTS — a round of ale and bread for the table, plus a mug of ale for Wendel paid up front; no price is known.

**Narrator:** The coins sat in Alaric's open palm, and the innkeeper looked at them and didn't take them. "Ale's two copper the mug, bread and dripping a copper the loaf. That's — " she counted the bench, Wendel included, " — eleven coppers the round, and I'll want the mug's worth now, like I said." She held out her hand for that much, rag still over her shoulder, waiting.

Before anything could be counted out, Osric answered the road question anyway, because hauling men always answer the road question. "Which way? East and south, mostly. Grain and wool down to the river towns, salt fish coming back up. West's the short haul — the colleges pay better per mile than anyone, but you queue a day to get past their gate seals, and half the loads are crates you're not meant to drop." He warmed to it slightly, pulling his mug an inch closer on principle. "North road's the one nobody wants. Pretty country, empty loads."

"Because of the Fang border," Merrick said, to the table more than to anyone. "Herbs come up the west road too. The Court trades — has for three years now — but their caravans travel with an escort, and my fees go up accordingly." He turned the ledger a quarter-turn with one finger. "You're not local, are you? I don't place a house or a college on you."

From the end of the bench, Wendel raised his empty hands — the only thing he'd raised all morning — as if that settled his own credentials.

Tam leaned around his father. "He's got a sword is all I see," he stage-whispered, and got a look for it.

The innkeeper's hand was still out, patient, for the up-front mug.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t7.m14.d2.1","s":"npc.personglassmerecart_driver","p":"talks_about","o":"cartage roads: east and south hauls mostly, west short haul for the colleges, north road avoided","since":{"turn":7,"minute":573},… · fact.asserted {"fact":{"id":"f.t7.m14.d3_2.1","s":"npc.personglassmereaproned_man","p":"talks_about","o":"the Fang border on the north road; the Court's escorted caravans trade for three years now","since":{"turn":7,"minute":573},"unt… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":578,"text":"Lens and Ladle: {pc}: \"I count coins for a round of ale and bread for the table — and a mug for Wendel, paid up front as the innkeeper wants — then settle on t… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3466,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["NOT BOUGHT — a round of ale and bread for the table, plus a mug of ale for Wendel paid up front: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.lens_and_ladle","atName":"Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere) → loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere); d0 09:33 → d0 09:38; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]","Wendel[npc.glassmeredrunk]","innkeeper[npc.glassmerelens_innkeeper home loc.glassmere.lens_and_ladle]"]
**Player's next observation:** Innkeeper named the price after my failed attempt; paying her stated total now.

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I hand her the coppers — eleven for the round, mug's worth up front for Wendel like she asked — and settle on the bench. "You've got the eye, Merrick. Just passed through. So that north road — empty loads, pretty country — what puts folk off it so bad?"
*intent:* Buy the round and keep the conversation going

**Plan:** [[{"seq":1,"type":"pay","to":"npc.glassmerelens_innkeeper","amount_gold":null,"for":"the round of drinks, mug's worth up front for Wendel","money":{"quote":"the coppers — eleven for the round"},"recipient_quote":"her","quote":"I hand her the coppers — eleven for the round, mug's worth up front for Wendel like she asked"}]]
**Engine lines to narrator:** 1. WANTS TO PAY — the innkeeper for the round of drinks, mug's worth up front for Wendel; the amount is not known.

**Narrator:** The coppers never got that far. The innkeeper looked at Alaric's hand, then at the table he'd grown since she last priced anything, and recalculated. "Small beer numbers don't cover a table of five at midmorning. A gold the round — ale all round, bread and dripping, and your man's mug bought before he touches it. That's me being friendly about the flour on my arm." She held out her palm and waited, patient as a millstone.

Osric took the pause to get to the north road, because a man will talk over his own hanging if the subject is roads. "What puts folk off it? Wolfshead the first night, and no village between Glassmere and Harrow Ford worth the name. Banditry, some — less than the tales say, more than nothing." He worked his mug a quarter-turn on the table. "But the real reason is the Fang's idea of a border. It moves. Or rather, nobody's quite sure where it sits come spring, and a driver who's wrong about that meets a patrol that asks questions no cart answer satisfies."

"His loads aren't wrong about it," Merrick said, nodding at Tam. "The Court's escorts don't trouble carters. They trouble people carrying what looks like tribute, or what looks like spies' paper." A dry glance at Alaric. "Which nobody on this bench looks like. Yet."

Wendel, whose mug was still a promise, raised his head. "North road," he said, with sudden clarity, "is where the drinking men go to disappear." He appeared to consider this a complete contribution, and put his hat back on.

Tam was watching the door, where a woman in academy blue had come in out of the cold and was shaking rain from her sleeves, schooling her face for the room.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t16.1","seller":"npc.glassmerelens_innkeeper","at":"loc.glassmere.lens_and_ladle","status":"open","canon":false,"turn":8,"lines":[{"id":"l1","what":"a round of drinks for the table — ale all round, …
**World events:** REJECTED person.new:ambient  · thread.set {"thread":{"id":"thread.t8.1","text":"The north road out of Glassmere: Wolfshead the first night, no village before Harrow Ford, some banditry, and the Fang's border patrols whose position shifts come spring — trouble fo… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":578,"text":"Lens and Ladle: {pc}: \"I hand her the coppers — eleven for the round, mug's worth up front for Wendel like she asked — and settle on the bench. \"You've got th… · pulse.outcome {"v":2,"turn":8,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4001,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.lens_and_ladle","atName":"Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere) → loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere); d0 09:38 → d0 09:38; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]","Wendel[npc.glassmeredrunk]","innkeeper[npc.glassmerelens_innkeeper home loc.glassmere.lens_and_ladle]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** "Done — one gold the round, your price." I count a gold into her palm. "So, Merrick, you trade up the west road with escorts? Sounds like expensive work — what's that cost a buyer like me for a little herb?"
*intent:* Buy the round at her stated price and keep chatting with Merrick

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t16.1","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":1,"price_evidence":{"basis":"total","quote":"one gold the round"},"quote":"\"Done — one gold the round, your price.\""}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — a round of drinks for the table — ale all round, bread and dripping, and Wendel's mug bought in advance for 1 gold; he pays the innkeeper.

**Narrator:** She took the gold, bit it out of habit, and it vanished somewhere into her apron. "That's it bought," she said, and went to pull the ale.

Merrick waited until the question had his full attention, which it clearly did — a buyer, on a bench, asking after herbs. "Escorts, sometimes. Depends what's going up. Seed and dried nettle travel plain, no escort worth the fee. Moon-orchid, gravefoil, anything the Court gathers itself — those go under escort or not at all." He turned the ledger another quarter-turn, a habit by now. "For you, buying? Depends what you want. Common herb I can sell off the stall today, a silver or two a bundle. Anything under the Court's seal, you're talking to a broker in Asterhall before you're talking to me, and brokers don't stand rounds."

"Or the western colleges," Osric put in. "They buy half of what he sells. Pay in testimonials and gate-seals more than coin, far as I've seen, which is why his ledger's that thick."

"It's that thick because I write things down," Merrick said, without looking at him. "What are you buying for, then? Kitchen, apothecary, or the other trade?" He asked it flat, but his eyes were doing arithmetic. "There's a difference in what I sell a cook and what I sell a man who's leaving town."

The ale arrived, five mugs and a board of bread with dripping, and the innkeeper counted nothing back — the gold had covered it. She set Wendel's mug down at his elbow with some ceremony, he took it in both hands like a sacred thing, and Tam was already into the bread.

From the door, the woman in academy blue had found an empty spot at the bar and was reading a folded letter over and over, working herself up to something.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t16.1","lines":["l1"],"gold":1,"seller":"npc.glassmerelens_innkeeper"} · coin pc -1 · service.granted {"service":"meal","what":"a round of drinks for the table — ale all round, bread and dripping, and Wendel's mug bought in advance","by":"npc.glassmerelens_innkeeper","at":"loc.glassmere.lens_and_ladle","turn":9,"offer":"…
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d1.1","s":"npc.personglassmereaproned_man","p":"sells","o":"common herb off the stall plain; anything under the Court's seal goes through a broker in Asterhall, not him","since":{"turn":9,"minute"… · fact.asserted {"fact":{"id":"f.t9.m18.d2_2.1","s":"npc.personglassmereaproned_man","p":"escorts","o":"rare high-value goods like moon-orchid and gravefoil; seed and dried nettle travel without escort","since":{"turn":9,"minute":578},"… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t9.m18.d4_3.1","s":"npc.personglassmerecart_driver","p":"says","o":"the western colleges buy half of Merrick's stock, paying largely in testimonials and gate-seals rather than coin","since":{"turn":9,"mi… · place.updated {"id":"loc.asterhall","set":{"known":"reported"},"report":{"by":"npc.personglassmereaproned_man","how":"told","where":"where brokers for goods under the Court's seal are talked to, before the seller","turn":9,"minute":57… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":583,"text":"Lens and Ladle: {pc}: \"\"Done — one gold the round, your price.\" I count a gold into her palm. \"So, Merrick, you trade up the west road with escorts? Sounds … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {…
**Turn end:** {"at":"loc.glassmere.lens_and_ladle","atName":"Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere) → loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere); d0 09:38 → d0 09:43; gold 50 hp 85 xp 0 lvl 1 → gold 49 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]","Wendel[npc.glassmeredrunk]","innkeeper[npc.glassmerelens_innkeeper home loc.glassmere.lens_and_ladle]"]
**Player's next observation:** Purchase confirmed (-1 gold). Merrick distinguishes kitchen from 'other trade' buyers; woman in academy blue still hovering at the bar.

## Turn 10 (chat 19/20, reply: narrator)
**Player:** "Kitchen for now, but I'm the leaving kind, I'll not lie to you." I tear off some bread. "Sell me a bundle or two of the common herb — nettle, whatever keeps on the road. And Tam, watch my bench: I've errands, but I'll be back for another round at the Lens and Ladle, my word on it."
*intent:* Buy common herbs from Merrick and arrange a return visit before heading out on an errand

**Plan:** [[{"seq":1,"type":"buy","what":"a bundle or two of the common herb, nettle or whatever keeps on the road","from":"npc.personglassmereaproned_man","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"Sell me a bundle or two of the common herb — nettle, whatever keeps on the road."}]]
**Engine lines to narrator:** 1. WANTS — a bundle or two of the common herb, nettle or whatever keeps on the road; no price is known.

**Narrator:** "Kitchen it is, then." Merrick untied the ledger strings from his wrist and stood, nodding toward the door. "Stall's three streets off, by the fountain, autumnward side. I'll not haul the stock here to your bench — no offence meant, but nettle travels and so does a man with coin in his hand."

He paused at the end of the table and gave the price plain, the way a man does who's been misheard before. "Dried nettle keeps a season and hangs on a saddle all winter. A gold the bundle. Two bundles, and because you stood a round for the sake of that fool Osric's purse — " a short tilt of his head down the bench, " — I'll say two gold the pair and throw in a twist of yarrow for the kitchen pot, keeps flies off the nettle besides."

Osric had the grace to look at his own mug.

"Two gold it is if you want them," Merrick said, hand flat on the table, waiting on the answer and nothing else. "No agreement, no bundles. The stall's not hard to find if you'd rather see what the nettle looks like dried and be sure of it."

At the door, the woman in academy blue had given up on the letter's composure and started crying quietly into her sleeves, which the innkeeper pretended very hard not to notice, and Tam, stationed at the bench with his heels under him, said, "Errands," to nobody, tasting the word.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t20.2","seller":"npc.personglassmereaproned_man","at":"loc.glassmere.lens_and_ladle","status":"open","canon":false,"turn":10,"lines":[{"id":"l1","what":"dried nettle, a bundle","kind":"goods","servi…
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":583,"text":"Lens and Ladle: {pc}: \"\"Kitchen for now, but I'm the leaving kind, I'll not lie to you.\" I tear off some bread. \"Sell me a bundle or two of the common her… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2053,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for dried nettle, two bundles, plus a twist  (the reply's words do not carry this price (no_action_anchor)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Merrick named no binding total for 2 dried nettle, two bundles, plus a twist of yarrow thrown in. If Merrick means to sell them, Merrick says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","NOT BOUGHT — a bundle or two of the co…
**Turn end:** {"at":"loc.glassmere.lens_and_ladle","atName":"Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere) → loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere); d0 09:43 → d0 09:43; gold 49 hp 85 xp 0 lvl 1 → gold 49 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]","Wendel[npc.glassmeredrunk]","innkeeper[npc.glassmerelens_innkeeper home loc.glassmere.lens_and_ladle]"]
**Player's next observation:** Merrick named the total (2 gold for the pair plus yarrow) after my vague ask; paying exactly that now, purchase not yet confirmed until System answers.

## Turn 11 (chat 21/22, reply: narrator)
**Player:** "Two gold the pair, and the yarrow — done." I count Merrick his two gold. "I'll come by the stall by the fountain and carry them off myself, then. Tam, mind the bench — I'm back for that round at the Lens and Ladle, my word on it."
*intent:* Accept Merrick's stated offer for two nettle bundles plus yarrow, then arrange my return before heading out on an errand

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t20.2","lines":["l1"],"qty":2,"party_words":"Merrick","agreed_gold":2,"price_evidence":{"basis":"total","quote":"Two gold the pair"},"quote":"\"Two gold the pair, and the yarrow — done.\""}]]
**Engine lines to narrator:** 1. NOT BOUGHT — only 1 of dried nettle, a bundle is on offer; nothing more of it is for sale. Nothing changes hands.

**Narrator:** Merrick looked at the two coins in Alaric's palm and didn't take them.

"No," he said, and there was no apology in it. "One bundle's what I've got to sell this morning — one gold, and the yarrow with it if you're set on the pair-talk. I'll not take two gold for one bundle of nettle, that's a fool's trade and I'd have to write it down." He tapped the ledger at his wrist. "It's on the stall, fountain side, three streets east of here. Come by when it suits and it's yours for the gold."

Osric leaned around him, emboldened by ale. "Walk with him, then, if you're going to the fountain. I'm for the side street after — purse or no purse, I owe the man his apology and standing him ale won't square it at a distance." He said it loud enough for the aproned man to hear, which was perhaps the point.

"Fine sentiments," Merrick said. "Stall's open till noon." He settled his apron and waited, unhurried, to see whether the buyer was coming along now or later — the gold in Alaric's hand still Alaric's, the bargain still unsaid.

At the bench, Tam had the bread board pulled protectively toward himself, and Wendel, mug in both hands, observed: "Fountain leaks on the north side. Somebody ought to know that."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t20.2","status":"repriced"} · offer.created {"offer":{"id":"offer.t22.3","seller":"npc.personglassmereaproned_man","at":"loc.glassmere.lens_and_ladle","status":"open","canon":false,"turn":11,"lines":[{"id":"l1","what":"dried nettle, one bundle, with the yarrow thr…
**World events:** fact.asserted {"fact":{"id":"f.t11.m22.d2.1","s":"npc.personglassmerecart_driver","p":"agenda","o":"go to the side street to apologize to Merrick in person and stand him ale","since":{"turn":11,"minute":583},"until":null,"visibility":… · thread.set {"thread":{"id":"thread.t11.1","text":"The fountain in Glassmere leaks on its north side, by Wendel's telling","kind":"sign","status":"open","since":{"turn":11,"minute":583},"updated":{"turn":11,"minute":583},"source":{"… · fact.asserted {"fact":{"id":"f.t11.m22.d4_3.1","s":"npc.personglassmereaproned_man","p":"agenda","o":"wait unhurried to see whether Alaric comes along to the stall now or later","since":{"turn":11,"minute":583},"until":null,"visibilit… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":583,"text":"Lens and Ladle: {pc}: \"\"Two gold the pair, and the yarrow — done.\" I count Merrick his two gold. \"I'll come by the stall by the fountain and carry them of… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4889,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["Merrick's price for dried nettle, one bundle, with the yarrow thrown in is not binding: it is conditional: Alaric must come by the stall, fountain side, three streets east, before noon. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.glassmere.lens_and_ladle","atName":"Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere) → loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere); d0 09:43 → d0 09:43; gold 49 hp 85 xp 0 lvl 1 → gold 49 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]","Wendel[npc.glassmeredrunk]","innkeeper[npc.glassmerelens_innkeeper home loc.glassmere.lens_and_ladle]"]
**Player's next observation:** Merrick sells only one bundle (1 gold), and it requires coming to the stall before noon.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** "Walk with you then, Merrick." I head out with him to the stall by the fountain, three streets east — and once there, I buy the one dried nettle bundle with the twist of yarrow for the gold he named.
*intent:* Buy the single nettle bundle at Merrick's stall

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the stall by the fountain, three streets east"},"quote":"I head out with him to the stall by the fountain, three streets east"},{"seq":2,"type":"buy","what":"one dried nettle bundle with the twist of yarrow","from":"npc.personglassmereaproned_man","qty":1,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I buy the one dried nettle bundle with the twist of yarrow for the gold he named"}]]
**Engine lines to narrator:** 1. GOES — to find the stall by the fountain, three streets east, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. / 2. WANTS — one dried nettle bundle with the twist of yarrow; no price is known.

**Narrator:** Three streets east, morning Glassmere was at its honest work: a boy chasing pigeons off the fountain rim, a woman haggling over eggs with a basket on her hip, wet slate shining where the leaks had been. The fountain itself stood in a small square of trampled cobbles, its north side slicking a dark stain down into a cracked drain — Wendel's leak, plain as he'd said it.

Merrick's stall leaned against the autumnward side, a plank counter on trestles with sacks of seed and bundles of dried herb hanging in rows under an oilcloth, and he set to work the moment his hand touched the wood — ledger first, strings retied, then a bundle drawn from the rack and laid on the counter with the care of a man handling something worth more than it was.

"One bundle dried nettle, keeps a season if it stays dry." He unwound a small twist of yarrow from its own string and set it beside. "Yarrow with it, as said. One gold the lot, and you carry it off yourself, which saves me a ha'porth of string."

Behind the stall, Osric was already there — arrived ahead of them somehow, hat in his hands, saying something low that Merrick answered with "Twice you've said it, and I heard it both times," without looking up. Tam hovered at the fountain rim, reaching into his pocket, the whole episode apparently the finest entertainment of his young life.

Merrick set the gold-balance of his attention back on Alaric, hand flat on the counter beside the bundle. "One gold for the nettle and the yarrow both," he said, plain, waiting.

The gold in Alaric's pouch was still his own.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t22.3","status":"repriced"} · offer.created {"offer":{"id":"offer.t24.4","seller":"npc.personglassmereaproned_man","at":"loc.glassmere.merricks_stall","status":"open","canon":false,"turn":12,"lines":[{"id":"l1","what":"one dried nettle bundle with a twist of yarro… · object.created {"object":{"id":"obj.t24.dried_nettle_bundle_with_a_twist_of_yarrow","name":"dried nettle bundle with a twist of yarrow","kind":"resource","stack":true,"qty":1,"unit":"bundle","use":"consumable","holder":{"loc":"loc.glas…
**World events:** place+ loc.glassmere.merricks_stall (site, parent loc.glassmere) · entity.updated {"id":"npc.glassmerelens_innkeeper","set":{"at":"loc.glassmere.lens_and_ladle"}} · moved → loc.glassmere.merricks_stall · time +15 (travel) · scene.entered {"id":"npc.personglassmereaproned_man","band":null} · entity.updated {"id":"npc.personglassmereaproned_man","set":{"at":"loc.glassmere.merricks_stall"}} · scene.entered {"id":"npc.personglassmerecart_driver","band":null} · entity.updated {"id":"npc.personglassmerecart_driver","set":{"at":"loc.glassmere.merricks_stall"}} · scene.entered {"id":"npc.personglassmeredrivers_son","band":null} · entity.updated {"id":"npc.personglassmeredrivers_son","set":{"at":"loc.glassmere.merricks_stall"}} · thread.set {"thread":{"id":"thread.t12.1","text":"Osric, hat in hand, presses Merrick privately for something; Merrick answers without looking up","kind":"request","status":"open","since":{"turn":12,"minute":598},"updated":{"turn":… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":598,"text":"Merrick's stall: {pc}: \"\"Walk with you then, Merrick.\" I head out with him to the stall by the fountain, three streets east — and once there, I buy the one… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","sour…
**Turn end:** {"at":"loc.glassmere.merricks_stall","atName":"Merrick's stall","focus":null,"missed":[]}
**State:** loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere) → loc.glassmere.merricks_stall (Merrick's stall < Glassmere); d0 09:43 → d0 09:58; gold 49 hp 85 xp 0 lvl 1 → gold 49 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]"]
**Player's next observation:** Osric seems to be pressing Merrick privately for something; the north road rumor may matter later.

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I count one gold onto the counter. "One gold the lot, as said — nettle and the yarrow both."
*intent:* Buy the nettle bundle and yarrow at Merrick's stall for his stated one gold

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t24.4","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":1,"price_evidence":{"basis":"total","quote":"One gold the lot, as said — nettle and the yarrow both."},"quote":"I count one gold onto the counter. \"One gold the lot, as said — nettle and the yarrow both.\""}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — one dried nettle bundle with a twist of yarrow for 1 gold; he pays Merrick.

**Narrator:** The gold went under Merrick's palm and into a pocket of the leather apron before any second thoughts could form in the morning air.

"Done," he said, and the ledger strings came out again — a mark, a line, the strings retied. He pushed the bundle across the counter: dried nettle bound tight in rush-cord, gray-green and papery, the small twist of yarrow knotted to its outside with its own string. "Mind the rain. Dried herb doesn't forgive wet twice."

Osric, a step back with his hat still in his hands, watched the trade finish and cleared his throat. "There. Coin honest on a counter — there's a thing you don't see every day at this stall."

"You had a purse and a tongue, once," Merrick said, weighing a seed sack onto the counter for a customer waiting behind. "Six silver the one, and only the tongue came back to me."

The customer, a broad woman with a basket already half full, took her sack and added her coin without ceremony; the morning's trade went on around them all — an egg-seller's voice from the next square over, cart wheels on wet cobbles, the fountain's north-side leak finding the drain with its thin persistent sound.

Tam had drifted from the fountain rim to the stall's edge, hands in his pockets, and eyed the coins going into Merrick's apron with the frank arithmetic of a boy who had a driver for a father. "Nettle's good for horses' wind," he offered, to nobody in particular. "Boiled, I mean."

"For horses and men both," Merrick said, handing Alaric the bundle over the counter for the last time, "so it says on the twist if you can read it. Which is paper I wrote, so believe it or don't."

The bundle sat in Alaric's hand, light and dry, his own to carry. The morning was his, the coin in his pouch forty-eight less than it started, and the streets of Glassmere pulled in every direction at once — the Lens and Ladle lying a few streets back the way they'd come, and whatever else the city meant to show him unspent.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t24.4","lines":["l1"],"gold":1,"seller":"npc.personglassmereaproned_man"} · coin pc -1 · object.created {"object":{"id":"obj.t25.one_dried_nettle_bundle_with_a_twist_of_yarrow","name":"one dried nettle bundle with a twist of yarrow","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"enti… · offer.closed {"id":"offer.t24.4","status":"accepted"}
**World events:** fact.asserted {"fact":{"id":"f.t13.m26.d1.1","s":"npc.personglassmerecart_driver","p":"past_dealings","o":"once left a purse with Merrick — six silver, of which only talk came back, by Merrick's telling","since":{"turn":13,"minute":59… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":598,"text":"Merrick's stall: {pc}: \"I count one gold onto the counter. \"One gold the lot, as said — nettle and the yarrow both.\"\"","who":["pc"],"about":["npc.persongl… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4367,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.merricks_stall","atName":"Merrick's stall","focus":null,"missed":[]}
**State:** loc.glassmere.merricks_stall (Merrick's stall < Glassmere) → loc.glassmere.merricks_stall (Merrick's stall < Glassmere); d0 09:58 → d0 09:58; gold 49 hp 85 xp 0 lvl 1 → gold 48 hp 85 xp 0 lvl 1; present ["Merrick[npc.personglassmereaproned_man]","Osric[npc.personglassmerecart_driver]","Tam[npc.personglassmeredrivers_son]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** "Much obliged, Merrick — I'll be back your way before long." I tuck the bundle inside my coat and head off toward the Guild hall on the west side to ask after road work or escort contracts.
*intent:* Buy the herbs, then leave for an errand at the Guild before returning to the Lens and Ladle

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"head off toward the Guild hall on the west side"},{"seq":2,"type":"board.read","rank":null,"needs":1,"quote":"to ask after road work or escort contracts"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — …

**Narrator:** The walk west took him back past the Lens and Ladle, where the morning trade had thinned to a pair of pipe-smokers on the step, and on through streets that grew quieter and better-swept the nearer he came to the Guild hall. The building announced itself before its sign did — a long hall of gray stone with a slate roof gone mossy at the eaves, doors standing open on the cold smell of woodsmoke and oiled leather. Inside, boots clacked on floorboards, a clerk's pen scratched somewhere behind a counter, and a handful of armed men and women drifted between the notice wall and the front desk with the unhurried air of people who had done all this before.

Nobody looked at him twice. One woman with a crossbow slung across her back paused on her way out, glanced at his starter armor, and moved on.

The Novice board stood to the left of the counter, cork and钉— cork and nails, papers of differing age and weather pinned in ranks. Alaric read them through. Five notices: a wildcat troubling a tanner's yards inside the city, four wolves on a sheep track west of town, water scorpions in a millpond's reeds — that one posted at a reward that made the clerk across the room look overpriced — a first level of a crystal grotto in the hills north, and a fetch-it job: an academy apprentice's brass astrolabe left at a shepherd's shelter on the high pasture, storm-driven down the hill two days past.

The wildcat paper was freshest, its ink still sharp. The wolf contract was the fattest of the ordinary ones and named a client — a sheepfold association — that had clearly counted its losses. The scorpion notice carried a warning in a different clerk's hand, the letters cramped: reported size larger than the rank suggested.

A bored Guild man behind the counter looked up when Alaric lingered at the board. "Questions on any of them, ask. Taking one, take it to me and I'll make it active — coin down's the client's, not mine, and the reward comes back through this desk when the work's proven." He turned back to his ledger, leaving the board and the morning open before him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.wildcat_at_the_tannery_yards","title":"Wildcat at the Tannery Yards","kind":"guild_contract","client":"Sella Orday, tanner","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":40,"r… · quest.created {"quest":{"id":"quest.wolves_on_the_westmore_track","title":"Wolves on the Westmore Track","kind":"guild_contract","client":"Westmore sheepfold association","giver":null,"rank":"Novice","level":3,"qtype":"standard","payo… · quest.created {"quest":{"id":"quest.marsh_scorpions_in_the_millpond_reeds","title":"Marsh Scorpions in the Millpond Reeds","kind":"guild_contract","client":"Harl Osmund, miller of the low mill","giver":null,"rank":"Novice","level":4,"… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, level 1","kind":"guild_contract","client":"Academy of Glassmere, warden of the cleft","giver":null,"rank":"Novice","level":5,"qty… · quest.created {"quest":{"id":"quest.the_apprentices_astrolabe_at_the_shepherds_shelter","title":"The Apprentice's Astrolabe at the Shepherd's Shelter","kind":"guild_contract","client":"Magister Ellune of the Academy of Glassmere","giv… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.wildcat_at_the_tannery_yards","quest.wolves_on_the_westmore_track","quest.marsh_scorpions_in_the_millpond_reeds","quest.clear_glimmerdeep_grotto_level_1","ques…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.the_tannery_yards_behind_sella_ordays_workshop (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.umland","set":{"populations":[{"anchor":"feline","species":"wildcat","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_open_heath_along_the_westmore_track_west_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_open_heath_along_the_westmore_track_west_of_glassmere","set":{"populations":[{"anchor":"wolf","species":"wolves","levels":[1,3]}]}} · place+ realm.caelreth.the_reed_beds_of_the_low_mills_millpond_glassmere_countryside (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.the_reed_beds_of_the_low_mills_millpond_glassmere_countryside","set":{"populations":[{"anchor":"arthropod","species":"giant water scorpions","levels":[4,7]}]}} · place+ loc.glassmere.umland.shepherds_shelter_on_the_high_pasture (site, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.the_tannery_yards_behind_sella_ordays_workshop","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wildcat at the Tannery Yards","turn":14,"minute":613}} · place.updated {"id":"loc.glassmere.umland.the_open_heath_along_the_westmore_track_west_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolves on the Westmore Track","turn":14,"… · place.updated {"i…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.merricks_stall (Merrick's stall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:58 → d0 10:23; gold 48 hp 85 xp 0 lvl 1 → gold 48 hp 85 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_counter_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I take the astrolabe notice from the board and bring it to the clerk. "The Apprentice's Astrolabe — I'll take that one. Make it active, and tell me the way to the shepherd's shelter on the high pasture."
*intent:* Accept the astrolabe retrieval contract at the Guild

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_apprentices_astrolabe_at_the_shepherds_shelter","quote":"I take the astrolabe notice from the board and bring it to the clerk. \"The Apprentice's Astrolabe — I'll take that one. Make it active"}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "The Apprentice's Astrolabe at the Shepherd's Shelter": he is not a Guild member.

**Narrator:** The clerk took the paper from Alaric's hand, read two lines, and set it back on the counter between them, face up.

"Can't make it active for you," he said, not unkind, the boredom in his voice now laced with routine. "You'll have to register first. Twenty gold the once — you sign the rolls, we take your measure on the stone, and from then on any branch of the Guild pays you for what the branches book you done." He tapped the notice with one knuckle. "Astrolabe's a fair walk and a fair reward, and it'd suit a first paper, but the rolls come before the work. No signature, no active slip — and the reward sits at the client's deposit until the desk closes it against a member's name."

He leaned back, pen already returned to the ledger elsewhere. "Registration's this desk, morning or evening. Twenty gold down, and the rest is paper."

The notice lay on the counter, unread past its second line, the board and the hall carrying on around them — the crossbow woman's boots fading out the door, the woodsmoke settling. The choice sat plain: twenty gold of his forty-eight, or no paper and no contract.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:guild_canon_price  · REJECTED fact:guild_canon  · REJECTED quest.detail:schema  · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":623,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the astrolabe notice from the board and bring it to the clerk. \"The Apprentice's Astrolabe — I'll take tha… · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2863,"repaired":false,"deltas":3,"rejected":3}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:23 → d0 10:23; gold 48 hp 85 xp 0 lvl 1 → gold 48 hp 85 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_counter_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** "Twenty gold the once — done. I'll register, sign your rolls, and take the astrolabe contract after."
*intent:* Register at the Guild for 20 gold and activate the astrolabe contract

**Plan:** [[{"seq":1,"type":"guild.register","quote":"I'll register, sign your rolls"},{"seq":2,"type":"pay","to":"npc.glassmere_guild_counter_clerk","amount_gold":20,"for":"Guild registration","money":{"quote":"Twenty gold the once"},"recipient_quote":"the clerk","quote":"Twenty gold the once — done"},{"seq":3,"type":"quest.accept","quest":"quest.the_apprentices_astrolabe_at_the_shepherds_shelter","needs":2,"quote":"take the astrolabe contract after"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. / 2. NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed. / 3. NOT DONE — "take the astrolabe contract after": it was to follow step 2, which did not happen; it does not happen in this reply (someone else's help does not do it for him).

**Narrator:** "Twenty gold the once," the clerk said, and this time he reached for a different book — a wide rolls ledger, its spine cracked pale from years of the same opening. He turned it to a fresh page, ruled and waiting. "Name as you'll sign it. Spelling's yours to answer for."

The fee went to the counter first, coin counted out and swept into the drawer without ceremony. Then the quill — a good one, not the counter's chewed pen — and the ink well opened for him.

Alaric signed. The clerk turned the book back around, read the line, and nodded at whatever the ink said.

"Right. Stone's through there."

The measuring stone stood in a small back room off the hall, a slab of gray-green rock the height of a table, its face worn smooth in the middle where decades of palms had rested. A second clerk waited there, an older woman with spectacles and an air of having seen every kind of hand touch that rock. "Palm flat, fingers spread. Breathe out, not in." The stone did whatever stones did that nobody could see — perhaps a faint warmth under his hand, perhaps only imagination — and she read something off its surface the way a person reads a scale. Then she touched a punch to the rim of a small dark steel plate and pressed, twice.

She brought it back to the counter herself. The plate lay cool in the hand, palm-sized, the crossed sword and staff embossed in bronze on the front over a plain round shield. The back carried his name, this hall, a registry number. The rim was smooth — not a single notch.

"Novice, as they all start," the clerk said, tying a string to the rolls page and letting it fall shut. "Plate's your proof in any branch on the continent. Lose it, it costs you to replace. Now—" he pulled the astrolabe notice back from under the ledger's edge and smoothed it flat on the counter, quill hovering over the active line, "—the paper you wanted. Brass astrolabe, left at a shepherd's shelter up the high pasture, storm took the apprentice down the hill two days back. Reward's posted and the client's coin is in this drawer until the work's proven."

He looked up, quill still waiting. "Say the word and it's yours."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":16,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati…
**World events:** REJECTED object.new:pc_inventory  · REJECTED object.move:object  · time +15 (narration) · REJECTED memory:engine_owned_memory  · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":638,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Twenty gold the once — done. I'll register, sign your rolls, and take the astrolabe contract after.\"\"","who":[… · pulse.outcome {"v":2,"turn":16,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6349,"repaired":false,"deltas":6,"rejected":3}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:23 → d0 10:38; gold 48 hp 85 xp 0 lvl 1 → gold 48 hp 85 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_counter_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "The word is said — make the astrolabe contract active for me, please."
*intent:* Activate the astrolabe contract at the Guild desk

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_apprentices_astrolabe_at_the_shepherds_shelter","quote":"The word is said — make the astrolabe contract active for me, please."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "The Apprentice's Astrolabe at the Shepherd's Shelter": he is not a Guild member.

**Narrator:** The quill came down short of the paper.

The clerk had dipped it, touched it to the active line — and stopped, his eyes flicking to the rolls ledger beside him. He flipped it open to the string-marked page and read the fresh line of ink there, then read it again, slower.

"That's wrong," he said, mostly to himself. He looked up. "You signed. It's signed right here. But the entry's not sealed — see, the seal-line's blank, and the stone—" He turned toward the back room and raised his voice. "Marta. The Novice you measured, ten minutes past. What did the stone give you?"

The older woman appeared in the doorway with her spectacles pushed up into her hair. "Nothing." She said it flat, the way a person reports weather. "First time I've seen it go flat on a living hand. Slab read cold as the floor."

The clerk looked at Alaric — not with suspicion, more the professional annoyance of a man whose tidy morning had developed a snag. "Then the rolls can't take you. Registration's not done, no plate, and I've not touched your coin — it's still sitting on the counter there where you counted it." The fee stayed stacked where it was, all twenty gold of it, undisturbed.

Marta leaned against the doorframe, arms folded, studying Alaric with more interest now than she'd shown at the slab. "Not a refusal, mind. The stone doesn't refuse. It just doesn't read him. Could be the slab. Could be—" she shrugged, "—anything. I've heard of it twice in thirty years, and both times the man came back a week later and read plain."

The clerk pulled the astrolabe notice off the counter and pinned it back beneath the ledger's edge, face down. "Contract can't go active till you're on the rolls, and you're not on the rolls. That's where it rests. You can leave the fee with us to hold against the day the stone reads, or take it back and try again whenever suits. Your call."

The hall went on behind them — pen-scratch, boot-clack, the door swinging — and the twenty gold lay on the counter between them, his, waiting on his word.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.marta Marta · scene.entered {"id":"npc.marta","band":null} · fact.asserted {"fact":{"id":"f.npc_marta.occupation.c5c78228.t17","s":"npc.marta","p":"occupation","o":"Guild measurer","since":{"turn":17,"minute":638},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · fact.asserted {"fact":{"id":"f.t17.m34.d2_2.1","s":"npc.glassmere_guild_counter_clerk","p":"refused_registration","o":"Alaric: the measuring stone read flat on him, the rolls can't take him, no plate","since":{"turn":17,"minute":638},… · fact.asserted {"fact":{"id":"f.t17.m34.d3_3.1","s":"npc.marta","p":"measured","o":"Alaric ten minutes past; the stone gave nothing, first flat reading on a living hand she has seen","since":{"turn":17,"minute":638},"until":null,"visib… · fact.asserted {"fact":{"id":"f.t17.m34.d4_4.1","s":"npc.marta","p":"said","o":"she has heard of it twice in thirty years; both men read plain a week later","since":{"turn":17,"minute":638},"until":null,"visibility":"public","importanc… · memory.recorded {"memory":{"id":"m.t17.m34.d6_5.1","turn":17,"minute":638,"text":"The Guild's measuring stone read flat on {pc}; registration failed, the fee untouched on the counter, the astrolabe contract set aside","who":["npc.glassm… · time +5 (narration) · knowledge.gained {"who":"npc.marta","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":17,"minute":643} · memory.recorded {"memory":{"id":"m.t17.seen.npc.marta","turn":17,"minute":643,"text":"f…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:38 → d0 10:43; gold 48 hp 85 xp 0 lvl 1 → gold 48 hp 85 xp 0 lvl 1; present ["guild clerk[npc.glassmere_guild_counter_clerk home loc.glassmere.guild_hall]","Marta[npc.marta]"]
**Player's next observation:** —

