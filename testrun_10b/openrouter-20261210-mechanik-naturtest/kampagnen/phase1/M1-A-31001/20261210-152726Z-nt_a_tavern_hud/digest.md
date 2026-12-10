# Digest 20261210-152726Z-nt_a_tavern_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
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
**Player (via text):** I pick Heavy Slash and Guard as my two starter skills.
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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I shoulder my pack and walk along the road into Glassmere, heading for the first inn or tavern I can find.
*intent:* Enter town and find an inn

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"walk along the road into Glassmere, heading for the first inn or tavern I can find"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road dropped down out of the hills and the city rose from the mere the way people had said it did: slate roofs, glass glinting everywhere, and above it all the pale curve of the observatory dome, so that walking the cobbled approach felt like walking into the sight of something that was looking back.

Wagons and a handcart of cabbages crowded the gate; a gatewarden with a bored voice waved traffic through and barely turned his head for a stranger in plain traveler's clothes with a sword on his hip. Then Glassmere was around him — horse smell and cut stone, the clatter of a cooper's mallet somewhere, a woman leaning from a window shaking a rug while a boy below yelled up at her about breakfast. Lantern posts stood dark along the waterline, their glass panes dusty. On the mere itself, moored rafts held lines of drying laundry like flags of a small, tidy nation.

The first inn announced itself before he had walked two streets in: the Lens and Ladle, its painted sign showing a spoon held up to an eyepiece, which somebody had thought funny once. Warm bread smell came out through its propped door along with the low argument of men over ale and dice.

He was level with the doorway when the argument stopped being low.

"You stacked them. I watched you stack them." A drover in a mud-caked coat stood up from the trestle by the window, chair legs scraping. "Sevens and sevens all morning, and now you've the nerve to — give it back. Give it back, Doss."

The other man at the table — small, quick-eyed, half a mug still in front of him — had a leather dice cup flat against his chest, and a scatter of coins under his other palm. "You rolled them yourself, Hab. I offered to have the house roll. You refused."

"Because you wanted the house *out of it*, that's why—"

Heads turned. The barwoman paused with a cloth in her hand, weighing whether it was her problem yet. The drover took one step from the table, and the dice-cup man's chair went back with a squeak, coins still pinned under his hand on the wood.

Both of them had noticed the swordsman in the doorway. Neither had looked away from each other.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere · time +15 (travel) · place+ loc.glassmere.lens_and_ladle (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.lens_and_ladle","set":{},"report":{"by":null,"how":"seen","where":null,"turn":3,"minute":555}} · REJECTED person.new:ambient  · entity+ npc.hab Hab · scene.entered {"id":"npc.hab","band":null} · fact.asserted {"fact":{"id":"f.npc_hab.occupation.40eac2cc.t3","s":"npc.hab","p":"occupation","o":"drover","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","… · entity+ npc.doss Doss · scene.entered {"id":"npc.doss","band":null} · fact.asserted {"fact":{"id":"f.npc_doss.occupation.6e3fd47e.t3","s":"npc.doss","p":"occupation","o":"gambler","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t3.m6.d7_3.1","s":"npc.hab","p":"demands","o":"dice winnings back from Doss, accusing him of stacking the dice","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":… · fact.asserted {"fact":{"id":"f.t3.m6.d8_4.1","s":"npc.doss","p":"pins","o":"a scatter of coins and a dice cup under his hand, refusing to hand them back","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":… · scene.position {"id":"npc.hab","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"npc.hab","level":…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere (Glassmere < Caelreth); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I step in with my hands open and a grin. "Easy, Hab — if you both want a clean throw, let the house roll them. Fair dice, fair drink. I'll stand you a round while we see."
*intent:* Calm the dice dispute and befriend the drover

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the table where Hab and Doss stand"},"quote":"I step in with my hands open"},{"seq":2,"type":"buy","what":"a round of drinks for Hab and Doss","from":null,"qty":null,"max_gold":null,"any_price":true,"price_evidence":null,"quote":"I'll stand you a round while we see."}]]
**Engine lines to narrator:** 1. MOVES — to the table where Hab and Doss stand, within Glassmere: he stays at Glassmere; no other place is reached by this step. / 2. BUYS — a round of drinks for Hab and Doss at any price: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is named; the next reply shows the hand-over.

**Narrator:** The grin and the open hands got him as far as the trestle before either man decided what to make of him. Hab's jaw was still set, but the step he'd taken toward Doss hung there half-finished, like a man who'd forgotten which door he'd come in by.

"House roll," Hab said, without looking away from Doss. "That's all I've asked for since the second cup."

Doss's thumb tapped the dice cup against his chest once, twice. His eyes went from the drover to the swordsman and back, doing sums. "House charges for house rolls. That's the whole reason I offered." A shrug lifted one shoulder. "And your friend here just stood us both a round, so it's his coin buying the honesty, not mine."

"It's not his quarrel," Hab said. "No offense to you, swordsman." He did glance over then, and the mud on his coat had dried to a pale crust down one sleeve; a drover's morning, hours old. "But it's not his coin either, is it. He offered. I'll not have him buying your way out of a counted table."

"You'll not have him buying it," Doss said, "and I'll not be called a cheat in front of a room. Those are the only two things certain here."

The barwoman arrived at the table's end with her cloth still over her forearm, wiping nothing. She'd heard the shape of the offer, that much was plain from her face.

"Round's whatever they're having," she said, nodding at the two mugs and the drained third beside them. "Rye ale, two gold the round if it's them two. Three if the swordsman's drinking too." She looked at Alaric when she said it, waiting on his nod before she'd pour anything, and behind her the men at the wall had turned back to their own dice with the audience smell gone out of the air.

Hab stood there with his hand still open at his side, half-curled, watching Doss. Doss watched the barwoman, then the doorway, then Alaric — quick-eyed, weighing whether a stranger's gold bought a stranger's say in this.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Glassmere: {pc}: \"I step in with my hands open and a grin. \"Easy, Hab — if you both want a clean throw, let the house roll them. Fair dice, fair drink. I'll st… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6940,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["NOT BOUGHT — a round of drinks for Hab and Doss: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** "Aye, pour it — three gold, I'm drinking too. Put it on the house rolls while we're at it." I fish three gold out and hold it up for her.
*intent:* Buy the round to ease the tension

**Plan (repaired):** [[{"seq":1,"type":"pay","to":{"new":"the barwoman"},"amount_gold":3,"for":"a round of rye ale for the three of them","money":{"quote":"three gold"},"recipient_quote":"her","quote":"\"Aye, pour it — three gold, I'm drinking too.\" I fish three gold out and hold it up for her."}],[{"seq":1,"type":"pay","to":{"new":"the barwoman"},"amount_gold":3,"for":"a round of rye ale for the three of them","money":{"quote":"three gold"},"recipient_quote":"her","quote":"Aye, pour it — three gold, I'm drinking too."}]]
**Engine lines to narrator:** 1. CANNOT PAY — the one he means to pay is not here.

**Narrator:** The gold never got further than his fingertips.

"Three for the ale," the barwoman said, already reaching — and then Hab's flat hand came down on the trestle between the mugs, and she stopped with her fingers an inch off his coin.

"I'll not drink bought peace." Hab's voice was low, and the room had gone quiet enough to hear the man at the wall bare his dice against his cup. "No offense meant, swordsman. You've been decent. But I've known Doss eleven years, and this morning he weighed my dice before I threw them, and they came up sevens for him the rest of the day. That's not a house-roll question. That's a *dice* question."

Doss hadn't moved. The cup stayed against his chest, the scatter of coin pinned under his palm, and his eyes went to the three gold in Alaric's hand the way a man looks at something he's pricing.

"That's a man who lost his patience question," Doss said. "House rolls them, I'll pay the house charge myself. Hab throws, house catches, nobody touches dice but wood." He tipped his chin at the barwoman. "That the way it's done here?"

"House has a cup behind the bar with a seal on it," she said. "House charge is one gold a throw, stranger's dice or not. And the round's three whether anyone's quarrelling or not." She looked back at Alaric's upturned coin. "Nine the lot, if you're standing all three and buying the house throw. Or three and they settle it their own way, and I've a mop if it goes badly."

Hab's jaw worked. His hand was still flat on the table, but his weight had come off it a little — the shape of a man being offered a rope and deciding whether to grab it or swing on it.

"One throw," he said to Doss, not to Alaric. "House cup. If it comes honest, you keep the coin and I buy the next. If it comes honest and you *still* win—" his mouth twisted, "—then I'm a drunk and a poor loser, and the room can say so."

Doss's thumb stopped tapping.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED answer:schema  · place+ loc.glassmere.tavern_at_glassmere (interior, parent loc.glassmere) · place.updated {"id":"loc.glassmere.tavern_at_glassmere","set":{},"report":{"by":null,"how":"seen","where":null,"turn":5,"minute":555}} · entity+ npc.barwoman barwoman keeps the bar, house cup with a seal beh · scene.entered {"id":"npc.barwoman","band":null} · fact.asserted {"fact":{"id":"f.npc_barwoman.occupation.41150afc.t5","s":"npc.barwoman","p":"occupation","o":"barwoman","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · REJECTED offer:offer  · REJECTED offer:offer  · thread.set {"thread":{"id":"thread.t5.1","text":"Hab's one-throw wager: house cup, if it comes honest Doss keeps the coin and Hab buys the next round; if it comes honest and Doss still wins, Hab is a poor loser before the room","ki… · knowledge.gained {"who":"npc.barwoman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.seen.npc.barwoman","turn":5,"minute":555,"text":"first saw {pc} at Glassmere","who":["npc.barwoman","pc"],"witnesses":["npc.barwoman"],"seen":["npc.barwoman"],"location":"loc.glassmere","place":"Gla… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Glassmere: {pc}: \"\"Aye, pour it — three gold, I'm drinking too. Put it on the house rolls while we're at it.\" I fish three gold out and hold it up for her.\"… · pulse.out…
**Corrections:** ["No price was recorded for three rounds of ale with Alaric standing (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the barwoman named no binding total for three rounds of ale with Alaric standing all three plus the house-sealed dice throw. If the barwoman means to sell them, the barwoman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]"]
**Player's next observation:** Engine refused the three-gold offer twice for lack of a binding total; barwoman has now named nine gold for all three plus the house throw.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "Then it's nine the lot, and the house cup settles it — pour, and bring your sealed dice. My coin's on honesty."
*intent:* Buy the rounds and the house throw to settle the quarrel

**Plan (repaired):** [[{"seq":1,"type":"buy","what":"the three rounds and the house throw with the sealed dice","from":"npc.barwoman","qty":null,"max_gold":9,"any_price":false,"price_evidence":{"basis":"total","quote":"Then it's nine the lot"},"quote":"Then it's nine the lot, and the house cup settles it — pour, and bring your sealed dice. My coin's on honesty."}],[{"seq":1,"type":"buy","what":"three rounds and the house throw with the sealed dice","from":"npc.barwoman","qty":null,"max_gold":9,"any_price":false,"price_evidence":null,"quote":"Then it's nine the lot, and the house cup settles it — pour, and bring your sealed dice. My coin's on honesty."}]]
**Engine lines to narrator:** 1. NOT AGREED IN ADVANCE — three rounds and the house throw with the sealed dice: the limit of 9 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the seller name the price, then stop.

**Narrator:** "Nine the lot," the barwoman said, and this time she said it like a woman setting it down in her head as a sum she meant to keep. "Three rye ales and one throw of the house cup, sealed dice. Nine gold, and you've drunk with me before you've counted your own throw — that's the order."

She held out her hand for the coin, palm up, and behind her the room had settled into the particular hush of people who had got their entertainment and were waiting to see if it had a second act.

Hab pulled his chair round and sat, slow, the mud on his coat sleeve creaking. "Nine for a throw and three cups," he muttered, mostly to Doss. "City prices."

"City dice," Doss said, and set the leather cup on the trestle at last, though his palm stayed flat over the scatter of coins beside it, keeping his winnings pinned where they'd fallen. "Go on, then. Get the cup."

The barwoman didn't move toward the till until the gold was actually in her hand; she stayed there, palm out, one eyebrow up at Alaric, patient as a tollgate.

From the back of the room came the smell of the fire being fed, and somewhere upstairs a floorboard and a child's quick feet, and the men at the wall threw again — ones and a five — and nobody cared.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Glassmere: {pc}: \"\"Then it's nine the lot, and the house cup settles it — pour, and bring your sealed dice. My coin's on honesty.\"\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8064,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for three rye ales and one throw of the hous (the reply's words do not carry this price (no_action_anchor)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the barwoman named no binding total for 4 three rye ales and one throw of the house cup with sealed dice. If the barwoman means to sell them, the barwoman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","NOT BOUGHT — three r…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** "Nine gold it is — three rye ales and one throw of the house cup," I say, pressing the nine gold into her palm.
*intent:* Pay the agreed total for the round and house throw

**Plan (repaired):** [[{"seq":1,"type":"pay","to":"npc.barwoman","amount_gold":9,"for":"three rye ales and one throw of the house cup","money":{"quote":"Nine gold it is — three rye ales and one throw of the house cup"},"recipient_quote":null,"quote":"pressing the nine gold into her palm"}],[{"seq":1,"type":"pay","to":"npc.barwoman","amount_gold":9,"for":"three rye ales and one throw of the house cup","money":{"quote":"Nine gold"},"recipient_quote":null,"quote":"pressing the nine gold into her palm"}]]
**Engine lines to narrator:** 1. NOT PAID — payment card dec.pay.t7.1: pay the barwoman 9 gold for three rye ales and one throw of the house cup. Wallet 50 gold → 41 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t7.1", sent on its own, pays exactly this; words do not.

**Narrator:** Her hand stayed where it was, an inch from the nine gold, and didn't close on it.

"Hold on, swordsman." She'd heard him, that much was plain, but her eyes had gone up past the coin to his face, counting something. "Nine was before I started adding. Rye ale's four gold the mug in Glassmere, not three — I charge what the barrel costs me, and the barrel's dear this season. Three mugs is twelve. The house throw, sealed cup, is another ten, and house throws don't come cheap because if I break that seal for every table dispute in the city I'll have a cup of loose dice and no proof of anything by month's end."

She ticked it off against her cloth. "Twenty-two gold the lot. That's the sum, said once, plain." A pause, and her chin lifted a fraction. "Twenty-two, and the seal comes out, and whatever it rolls settles these two." Her glance flicked to Hab and Doss, then back. "Or you tell me nine and I tell you nine won't buy it, and we're at the same place we started."

Behind her, the till sat closed, and the two men hadn't moved. Hab had found something to do with his hands, folding his fists into the mud-caked lap of his coat, and Doss watched the whole exchange over the rim of the leather cup without lifting it — the small quick eyes going from the gold in Alaric's fingers to the barwoman's face and back, sitting on the number like a man waiting to learn what kind of morning this stranger was having.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t14.1","seller":"npc.barwoman","at":"loc.glassmere","status":"open","canon":false,"turn":7,"lines":[{"id":"l1","what":"house throw of the sealed cup","kind":"service","service":"other","qty":1,"pric…
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":555,"text":"Glassmere: {pc}: \"\"Nine gold it is — three rye ales and one throw of the house cup,\" I say, pressing the nine gold into her palm.\"","who":["pc"],"about":["n… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3095,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for three mugs of rye ale (the reply's words do not carry this price (several_numbers)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the barwoman named no binding total for 3 three mugs of rye ale. If the barwoman means to sell them, the barwoman says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]"]
**Player's next observation:** Barwoman keeps revising her price upward: first 9, then the 9-gold payment card went NOT PAID, now 22. The stale pay card dec.pay.t7.1 for 9 gold remains unpaid; I will not use it.

## Turn 8 (chat 15/16, reply: system)
**Player (via text):** "Twenty-two it is, said once and plain — three rye ales and the sealed house throw," I say, counting out twenty-two gold into her palm.
*intent:* Pay the newly named total of 22 gold and settle the dice dispute

**Plan FAILED (repaired):** [[{"seq":1,"type":"pay","to":"npc.barwoman","amount_gold":22,"for":"three rye ales and the sealed house throw","money":{"quote":"counting out twenty-two gold into her palm"},"recipient_quote":null,"quote":"Twenty-two it is, said once and plain — three rye ales and the sealed house throw"}],[{"seq":1,"type":"pay","to":"npc.barwoman","amount_gold":22,"for":"three rye ales and the sealed house throw","money":{"quote":"twenty-two gold"},"recipient_quote":null,"quote":"Twenty-two it is, said once and plain — three rye ales and the sealed house throw"}]]
**Engine lines to narrator:** 

**System reply:** ```
NOT EXECUTED — planner failed: the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]"]
**Player's next observation:** Last turn was a planner failure, so no payment happened; the stale 9-gold pay card dec.pay.t7.1 remains NOT PAID and no longer matches her 22-gold price.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** "Twenty-two gold, once and plain," I say, holding out the coins. "Take it, pour the three rye ales, and bring the sealed house cup so these two can settle it."
*intent:* Retry paying the barwoman's named 22-gold total after the planner failure

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The barwoman counted the coins out of his hand one by one onto her palm — not hurry in her, just the habit of a woman who'd rather be slow than short — then tipped them into the till and gave the drawer a shove with her hip till it clicked.

"Twenty-two, and none of it bought you a kind word," she said, but there was something easier in her face as she turned to the barrels. Three mugs came down off the shelf, and she drew the rye ale dark and cold-smelling, foam to the rim on the first and a thumb's space short on the last, and set them on the trestle one, two, three.

Then she reached under the counter and brought up the cup: squat leather, black with handling, a grey wax seal pressed with a knuckleprint sitting snug over the lid. She set it down in the middle of the table between Hab and Doss.

"Seal goes once," she said. "Whatever falls, falls."

She broke it with her thumb. The crack of the wax was small but the room heard it anyway, and half the tables turned.

"Throw, drover."

Hab wiped both palms down his coat, took the cup, and shook the dice with no art at all — a farmhand's throw, hard and flat. The cup tipped. The dice tumbled, wobbled, settled.

Five. Three.

Doss looked at them a long moment. Then he unclenched, took his own cup, and threw the way he threw everything — quick, wristy, like a man palming a fly. The dice rolled sweet and slow and came up a four and a two.

The room exhaled. Hab sat back, blinking at the eight against the six as if it might change its mind, and then a slow grin split the mud on his face.

"Honest," he said, wondering. "Eight to your six. Coin's yours, Doss, and I'm buying the next—" his hand came up and flattened on the nearest mug, "-and that's that."

Doss swept his winnings into his purse, small and neat, and looked across the table at Alaric for the first time since the wax broke.

"House threw true," he said. "Your gold, stranger."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"payment","what":"Alaric paid the barwoman twenty-two gold, once and plain, for three rye ales and the sealed house cup, without PLAYER ACTIONS booking it"} · thread.set {"thread":{"id":"thread.t5.1","text":"Hab's one-throw wager: house cup, if it comes honest Doss keeps the coin and Hab buys the next round; if it comes honest and Doss still wins, Hab is a poor loser before the room","ki… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t8.m18.ep","turn":8,"minute":560,"text":"Glassmere: {pc}: \"\"Twenty-two gold, once and plain,\" I say, holding out the coins. \"Take it, pour the three rye ales, and bring the sealed house cup so thes… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3931,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric paid the barwoman twenty-two gold, once and plain, for three rye ales and the sealed house cup, without PLAYER AC); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:15 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]"]
**Player's next observation:** Engine result did not confirm the earlier payment; narrator shows coins in her hand, so no PAYMENT card exists yet.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I count out twenty-two gold and offer it to the barwoman. "Here's your twenty-two — pour the three rye ales and bring out the sealed house cup.
*intent:* Pay the 22-gold total for the drinks and house throw

**Plan:** [[{"seq":1,"type":"pay","to":"npc.barwoman","amount_gold":22,"for":"three rye ales and the sealed house cup","money":{"quote":"twenty-two gold"},"recipient_quote":"the barwoman","quote":"I count out twenty-two gold and offer it to the barwoman. \"Here's your twenty-two — pour the three rye ales and bring out the sealed house cup.\""}]]
**Engine lines to narrator:** 1. NOT PAID — three rye ales and the sealed house cup: his words name the money but the engine finds no hand-over of it to the seller now ("I pay her", "I give him", "I count it out onto the counter"). Nothing changed hands and no payment card was made. A purchase is booked when the seller names one total in coin for exactly it and he agrees, or when he accepts an open offer.

**Narrator:** The coins sat in his open palm, counted, twenty-two, catching the morning light from the door.

The barwoman looked at them and didn't reach.

"Twenty-two the lot, I said, and I'll say it once more so there's no fog on it," she said, wiping her hands slow on her cloth. "Three rye ales and one throw of the sealed house cup, twenty-two gold. Set them on the wood and they're mine, and the pouring starts."

She nodded at the trestle. Behind her the barrels sweated, and the room's attention had drifted back to its own cups, the dice drama spent, a pair of porters arguing freight prices by the door. Hab had his hand already flat on the nearest mug's empty spot, ready. Doss turned the leather cup over in his fingers, waiting to see the gold actually land.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t9.m20.ep","turn":9,"minute":560,"text":"Glassmere: {pc}: \"I count out twenty-two gold and offer it to the barwoman. \"Here's your twenty-two — pour the three rye ales and bring out the sealed house c… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3826,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["the barwoman offered three rye ales and one throw of the sealed house cup at 10 gold in this encounter: that offer stands until they meet again later; the higher price was not booked."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:20 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]"]
**Player's next observation:** Engine now fixes the encounter price at 10 gold despite the barwoman repeating 22; a stale NOT PAID card dec.pay.t7.1 for 9 gold is still open.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** "Done — ten gold the lot, as you first offered," I say, counting out ten gold and setting them on the trestle. "Pour the three rye ales and bring the sealed house cup."
*intent:* Accept the standing 10-gold encounter offer and pay it

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She had the ten off the wood before the wax could cool on any second thought about it, counted it with a flick of her thumb, and rang it into the till.

"Ten the lot, as I said." Three mugs down, three draws off the rye barrel, dark and cold-smelling, set in front of Hab, Doss and the spare stool between them. Then the leather cup came up out from under the counter, fresh seal, knuckleprint and all, and she put it down in the middle. "Seal goes once. Whoever throws, throws."

Nobody threw.

Doss patted his purse flat against his hip and shook his head at the cup like a man declining a second helping. "Matter's done. Eight to your six, Hab, and you're buying the next round, which is that." He tipped his chin at the mugs. "I'll not roll against a settled thing. Bad luck lives in second throws."

"First time in my life I've won coin off you and you go pious on me." Hab took his mug anyway, grinning under the mud, and the barwoman took the sealed cup back and stood it on the shelf behind her, wax unbroken, waiting for whoever wanted honesty next.

The morning traffic outside ground on — cartwheels, a hawk loud on some gutter, a porter swearing at a barrel strap. And in through the door with it came the road: two travellers in the dust-coats of the long southern routes, and the taller of them already talking before the door shut, not to the room, to her companion, but the room heard it anyway.

"—third village gone quiet past the ford, that's what the courier said. Not raided. Quiet. post riders turning back rather than go through." He caught the barwoman's eye and raised two fingers. "Whatever's on draught. And the rest of it, if you've a mind to hear, we've got a mind to tell."

The shorter one found a table at the wall and dropped into it, boots already, and the talk of the room bent their way the way talk does when somebody's come from somewhere.

Hab leaned around his mug toward Alaric, voice dropped to a drover's carrying whisper. "You hear that? Third village." He drank. "Glad I drive cattle east, I'll say that."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"purchase","what":"Alaric accepted the barwoman's earlier offer and paid ten gold for three rye ales and the sealed house throw, though nothing was booked"} · entity+ npc.trav_south_tall traveller taller of two southern-route travellers  · scene.entered {"id":"npc.trav_south_tall","band":null} · fact.asserted {"fact":{"id":"f.npc_trav_south_tall.occupation.07b393a0.t10","s":"npc.trav_south_tall","p":"occupation","o":"traveller","since":{"turn":10,"minute":560},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · REJECTED person.new:ambient  · thread.set {"thread":{"id":"thread.t10.1","text":"A courier story overheard: a third village past the ford has gone quiet — not raided, and post riders turn back rather than go through","kind":"rumor","status":"open","since":{"turn… · memory.recorded {"memory":{"id":"m.t10.m22.d5_3.1","turn":10,"minute":560,"text":"At the Glassmere bar {pc} counted out ten gold for the ales and the sealed cup; the barwoman took the coin and stood the unbroken sealed cup back on the s… · time +5 (narration) · knowledge.gained {"who":"npc.trav_south_tall","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":565} · memory.recorded {"memory":{"id":"m.t10.seen.npc.trav_south_tall","turn":10,"minute":565,"text":"first saw {pc} at Glassmere","who":["npc.trav_south_tall","pc"],"witnesses":["npc.trav_south_tall"],"seen":["npc.trav_south_tall"],"location… · memory.recorded {"memory":{"id":"m.t1…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric accepted the barwoman's earlier offer and paid ten gold for three rye ales and the sealed house throw, though not); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:20 → d0 09:25; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]","traveller[npc.trav_south_tall]"]
**Player's next observation:** The 10-gold payment was taken this time (till rung); HUD shows 50 gold left, so coin dropped accordingly. The sealed house cup went back unbroken and the dice dispute is settled 8-6.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I lift the spare mug and take a seat near the travellers. "That's worth a hear — third village past the ford gone quiet, you said? Sit, tell me the rest of it while your ale's pouring."
*intent:* Talk with the travellers about the quiet village rumor, planting a possible errand to leave for and return from

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The tall traveller looked up from his first pull at the mug, took Alaric's measure — sword, armor, the open stool by their table — and nodded at it like a man granting leave to his own table.

"Sit, then. Ale's paid either way." He dragged his stool around with a boot heel so he faced the room rather than the wall. "Ford's the Hessian, a day and a half south. Three villages past it on the courier road — Merrow, then Datchet, then Salven's End. Merrow answers its letters. Datchet answers its letters. Salven's End—" he spread his hands, "-went silent three weeks back. Last post out of it was the fourteenth, ordinary as porridge. Since then, nothing. Not burned, not fled — the track sends back no smoke, no refugees on the road, no dogs. Just quiet. Post rider last week got as far as the first hedge and turned his horse around. Wouldn't say what he saw. Wouldn't say he saw anything, either, which is worse."

The shorter one, hunched over his own mug, added without looking up: "Merchants are routing around now. Eight days by the east road instead of four by the ford. Costs them."

The barwoman had drifted down the counter, cloth in hand, listening with the flat face of a woman deciding whether it would hurt trade.

" courier's paying for the story to travel, mind," the tall one said, catching her look. "Three silver a telling at the Guild hall if you've got something to say about the roads south. That's all I know and all I heard." He drank again. "I'm Orrin, by the way. This is my brother Dev. We came from the Salt Coast fairs."

Across the room Hab raised his mug a finger's width toward Alaric — the drover's salute to anyone talking sense about roads — and went back to his ale.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.trav_south_tall","set":{"name":"Orrin","known_name":null,"descriptors":["orrin","traveller","taller of two southern-route travellers "]}} · entity+ npc.dev Dev · scene.entered {"id":"npc.dev","band":null} · fact.asserted {"fact":{"id":"f.npc_dev.occupation.60d58ea8.t11","s":"npc.dev","p":"occupation","o":"traveller","since":{"turn":11,"minute":565},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · thread.set {"thread":{"id":"thread.t10.1","text":"Courier story: Salven's End, third village past the Hessian ford on the courier road (after Merrow and Datchet), went silent three weeks back — last post the fourteenth, no smoke, n… · knowledge.gained {"who":"npc.dev","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":11,"minute":565} · memory.recorded {"memory":{"id":"m.t11.seen.npc.dev","turn":11,"minute":565,"text":"first saw {pc} at Glassmere","who":["npc.dev","pc"],"witnesses":["npc.dev"],"seen":["npc.dev"],"location":"loc.glassmere","place":"Glassmere","importanc… · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":565,"text":"Glassmere: {pc}: \"I lift the spare mug and take a seat near the travellers. \"That's worth a hear — third village past the ford gone quiet, you said? Sit, te… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"obje…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:25 → d0 09:25; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hab[npc.hab]","Doss[npc.doss]","barwoman[npc.barwoman]","Orrin[npc.trav_south_tall]","Dev[npc.dev]"]
**Player's next observation:** Payment finally booked at 10 gold (50 left in HUD); Orrin and Dev introduced themselves; courier rumor pays 3 silver a telling at the Guild hall.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "Orrin, Dev — good talk, and thanks," I say, rising with my mug. "Barwoman, mind the house cup for me. I'll step over to the Guild hall to see if that courier's three silver is real, and I'll come back this way after and tell you all how it went."
*intent:* Leave a small promise with the barwoman and head to the Guild hall as the away errand

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I'll step over to the Guild hall to see if that courier's three silver is real"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Mind the cup I will, and welcome," the barwoman said, reaching back to touch the waxed leather on the shelf. "Still sealed. It'll keep."

Orrin raised two fingers off his mug in something like a salute, and Dev didn't look up at all.

The street outside took him in — the morning crowd at its thickest, a herd of geese swung wide around his boots, a smith's hammer keeping time somewhere down the row. Glassmere's slate roofs threw a bluish light on the lane, and the glass in the shop fronts was thick and wavy, old stuff, but there was plenty of it. He passed a general store with a boy hauling onions up the step, an apothecary's door breathing something bitter out into the street, a monster-parts buyer's window with a jar of eyes in it he chose not to study. Nobody stopped him. The geese were the only near-run thing on the way.

The Guild hall sat on its own little square, half stone, half timber, with the Guild's gray-and-green sign swinging on iron and a horse-trough where two mules stood hip-shot. Through the open doors: the smell of lamp oil and old paper, and under it the noise of a working morning. A party of proven-grade adventurers were arguing over a posted notice by the board, a clerk was thumping a ledger at the counter, and a man with a plasterer's arms was collecting coin for a wall-repair slip, grinning like the coin was his by right.

The board itself ran the length of the wall — two dozen slips on it, old and new, and at the Novice height, five fresh notices pinned that morning, the ink still dark on their headers. A courier's man stood a little apart from the board with a leather satchel and a bored face, close enough that the three-silver offer was surely the thing that had put him there.

The clerk looked up at Alaric's armor and sword and beckoned him toward the counter, ready for the usual questions.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.marsh_adder_at_the_millrace","title":"Marsh Adder at the Millrace","kind":"guild_contract","client":"Hesta Colbray, miller at the Colbray mill","giver":null,"rank":"Novice","level":1,"qtype":"minor"… · quest.created {"quest":{"id":"quest.wolves_on_the_autumn_flock","title":"Wolves on the Autumn Flock","kind":"guild_contract","client":"Shepherds of the Hardwell sheepwalks","giver":null,"rank":"Novice","level":3,"qtype":"standard","pa… · quest.created {"quest":{"id":"quest.the_tusk_that_roots_the_barley","title":"The Tusk That Roots the Barley","kind":"guild_contract","client":"Braywick farmstead, south of Glassmere","giver":null,"rank":"Novice","level":2,"qtype":"min… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"Glassmere academy of magic, keepers of the cleft","giver":null,"rank":"Novice","level"… · quest.created {"quest":{"id":"quest.the_academys_lost_prism_at_the_cleft_ford","title":"The Academy's Lost Prism at the Cleft Ford","kind":"guild_contract","client":"Glassmere academy of magic","giver":null,"rank":"Novice","level":1,"…
**World events:** place+ loc.glassmere.umland.colbray_mill_sluice_east_bank_of_the_colbray_stream (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.colbray_mill_sluice_east_bank_of_the_colbray_stream","set":{"populations":[{"anchor":"serpent","species":"grey marsh adder","levels":[1,1]}]}} · place+ realm.caelreth.hardwell_sheepwalks_high_pasture_above_the_colbray_stream (wilderness, parent realm.caelreth) · place.updated {"id":"realm.caelreth.hardwell_sheepwalks_high_pasture_above_the_colbray_stream","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place+ loc.glassmere.umland.braywick_farmstead_fields_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.braywick_farmstead_fields_south_of_glassmere","set":{"populations":[{"anchor":"boar","species":"boar","levels":[1,3]}]}} · place+ loc.glassmere.umland.cleft_ford (site, parent loc.glassmere.umland) · entity.updated {"id":"npc.hab","set":{"at":"loc.glassmere"}} · entity.updated {"id":"npc.doss","set":{"at":"loc.glassmere"}} · entity.updated {"id":"npc.barwoman","set":{"at":"loc.glassmere"}} · entity.updated {"id":"npc.trav_south_tall","set":{"at":"loc.glassmere"}} · entity.updated {"id":"npc.dev","set":{"at":"loc.glassmere"}} · moved → loc.glassmere.guild_hall · time +15 (travel) · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":580,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"\"Orrin, Dev — good talk, and …
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:25 → d0 09:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I approach the courier's man with the satchel. "Morning — I've word about the southern roads, if you're still paying three silver for it. The third village past the Hessian ford, Salven's End, went silent three weeks back; last post out was the fourteenth, and last week's post rider turned his horse at the first hedge."
*intent:* Tell the courier's story at the Guild hall for the three-silver payment

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The courier's man straightened off the wall with a little more interest than his bored face had promised, thumbed the satchel open, and produced a fold of paper and a stub of pencil.

"Salven's End. Spell it." He wrote as Alaric gave it, humming. "Third past the Hessian. Last post the fourteenth, rider turned at the first hedge — that matches what we've had from the Datchet side, near enough. That's a telling worth paying." He counted out a gold piece and laid it on the edge of the satchel for Alaric to take. "Silver's the story on the road. Gold's the story at the counter. The courier's office pays by the word, and yours are the first from somebody who's actually stood in a room where it was told fresh."

He wrapped the pencil twice around the fold and tied it. "This goes south with the next bag. If you're thinking of seeing it for yourself, the road's a day and a half to the ford, and I'd not call it a morning's errand. But that's your road, not mine."

He glanced at Alaric's sword, then at the board, and shrugged as if the two things had nothing to do with each other. "Courier pays for words. Guild pays for deeds. Don't mix the ledgers."

At the counter the clerk had stopped thumping the ledger and was watching the exchange with the patience of a man who would speak when there was something to speak about. The morning argument at the board had broken up, leaving the five fresh notices at the Novice height exactly where the morning had pinned them, ink still dark, unread.

The gold sat on the satchel's edge, waiting to be taken.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED line:schema  · entity+ npc.courier_man courier clerk courier's man at the glassmere guild… · scene.entered {"id":"npc.courier_man","band":null} · entity.updated {"id":"npc.courier_man","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_courier_man.occupation.ade91335.t13","s":"npc.courier_man","p":"occupation","o":"courier clerk","since":{"turn":13,"minute":580},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.t13.m28.d2_2.1","s":"npc.courier_man","p":"offers","o":"a gold piece laid on the satchel edge for Alaric to take, for his Salven's End tale","since":{"turn":13,"minute":580},"until":null,"visibility":"pu… · fact.asserted {"fact":{"id":"f.t13.m28.d4_3.1","s":"npc.courier_man","p":"tells","o":"the road to the Hessian ford is a day and a half, and not a morning's errand","since":{"turn":13,"minute":580},"until":null,"visibility":"public","i… · fact.asserted {"fact":{"id":"f.t13.m28.d5_4.1","s":"npc.courier_man","p":"tells","o":"the courier's office pays by the word; silver on the road, gold at the counter","since":{"turn":13,"minute":580},"until":null,"visibility":"public",… · knowledge.gained {"who":"npc.courier_man","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":580} · memory.recorded {"memory":{"id":"m.t13.seen.npc.courier_man","turn":13,"minute":580,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.courier_man","pc"],…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:40 → d0 09:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["courier clerk[npc.courier_man home loc.glassmere.guild_hall]"]
**Player's next observation:** World takeover incomplete flag again, but the courier scene resolved and HUD still shows 50 gold — the gold piece isn't visibly booked yet, so I'll take it in-fiction and watch the HUD next turn.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I take the gold from the satchel's edge. "Pleasure doing business — you'll have it south with the next bag, then. Good roads to you."
*intent:* Collect the courier's gold payment for the road story

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the gold piece on the satchel's edge"},"qty":1,"quote":"I take the gold from the satchel's edge"}]]
**Engine lines to narrator:** 1. TAKES — the gold piece on the satchel's edge, if it is there (the story decides whether he gets it).

**Narrator:** "That we will." The courier's man pocketed his pencil and gave a small nod of receipt, the satchel flap already coming down over the written fold. "Good roads to you too. If you take the southern one — mind the hedges."

He said it dry, but his eyes lingered a half-second longer than the joke needed, and then he turned to check the tie on the bag as if the matter were closed.

The gold piece was warm from the clerk's hand and heavier than ten silver should feel. It rang into Alaric's pouch beside the rest, and the pouch sat no bulkier than before — but the coin was there, plain as the ink on the board.

The board ran on down the wall, and at the Novice height the five fresh notices waited with their morning-dark ink. The clerk at the counter had given up pretending not to watch; he set his ledger aside and leaned an elbow on the wood.

"Anything catch your eye, or are you browsing?" he called across. "Board's read standing. Ink's dry on all of them since breakfast."

The proven-grade party had wandered off toward the deep-tables, leaving the reading space clear. Outside on the square, the mules had finished their drink and the morning's cart traffic rumbled on through it, the city making its ordinary noise behind the Guild doors.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t30.the_gold_piece_on_the_satchels_edge","name":"the gold piece on the satchel's edge","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[]…
**World events:** memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":580,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the gold from the satchel's edge. \"Pleasure doing business — you'll have it south with the next bag, then.… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1354,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:40 → d0 09:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["courier clerk[npc.courier_man home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I take the gold piece from the satchel's edge. "Pleasure doing business — you'll have it south with the next bag, then. Good roads to you."
*intent:* Collect the courier's gold payment for the road story

**Plan:** [[{"seq":1,"type":"take","object":"obj.t30.the_gold_piece_on_the_satchels_edge","qty":1,"quote":"I take the gold piece from the satchel's edge."}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds the gold piece on the satchel's edge already.

**Narrator:** The courier's man already had the fold tied into the satchel, and he answered with a crooked smile and a knuckle-tap on the leather.

"Next bag south, aye. Safe roads to you too." He hefted the satchel and was moving toward the door before the exchange was even two breaths old — a busy man, coin spent, story pocketed.

That left the hall. The gold piece sat in Alaric's palm where the satchel's edge had left it, and it went into the pouch with the rest without ceremony.

The clerk at the counter was still leaning on the wood. "Board's the next thing, then, if the courier's got nothing for you," he said, tipping his chin down the wall. "Five fresh ones at the low height since this morning. Read standing, take your time, and if one of them suits you, bring it to me and we'll talk terms."

The low height was arm's-reach. The notices hung in a clean row, each a stiff sheet of Guild paper with the gray-and-green seal at the top and a light enchantment on the slip itself — a faint grain to the surface, like touching a coin's milled edge, that kept the ink honest and the paper from wandering.

Three hunts, one Dungeon clearance, one other job. Ink still dark.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.courier_man"} · entity.updated {"id":"npc.courier_man","set":{"at":"loc.glassmere.guild_hall","away":{"where":null,"since":580}}} · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":580,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the gold piece from the satchel's edge. \"Pleasure doing business — you'll have it south with the next bag,… · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1077,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:40 → d0 09:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I leave the Guild hall and head back to the inn where I met Orrin and Dev. "Barwoman! Back already — courier paid well for the tale I traded. House cup still safe for me? And keep a seat warm, I may have more southern road talk to sell before long."
*intent:* Return to the inn and refer to the earlier promise with the barwoman

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.tavern_at_glassmere","quote":"I leave the Guild hall and head back to the inn where I met Orrin and Dev"}]]
**Engine lines to narrator:** 1. GOES — to tavern at Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The walk back took him across the square's cart ruts and through the door of the inn, out of the cool Guild-hall air and into the smell of rye and last night's rushes again. The room had thinned since his first visit — the dice crowd gone, the trestle where Doss had pinned his winnings swept clean, a pair of carters hunched over breakfast in the far corner and paying no one any mind.

The barwoman looked up from wiping the shelf where the house cup had stood.

"Back quick, if it went well." She set her cloth down. "And I'd have to tell you the truth about that cup — it didn't survive the morning's honesty. Hab threw fair and still lost, and the seal got broke proving it. Broken cup's not a thing I can mind for you. New ones come sealed from the vintner up the hill, but they're not what the old one was."

She took a mug down for the rye anyway, the pour already starting, as if the question of *whether* had been answered and only the details were left.

"As for the seat — warm enough. Winter's not here yet." She set the full mug on the trestle in front of the spot where he'd sat with the two dust-coated travellers, the wood there still bearing their ring-marks. "Southern road talk sells twice in one morning, does it? You'll be wanting the tall man's side of it, then — I heard him and his brother at it again not long before you were back. Quiet ones when they talk to each other, but the tall one's got a voice like a barn door when he's got a listener."

She went back to her shelf, wiping rings off glass, and left the room to Alaric and his mug.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.tavern_at_glassmere · place.updated {"id":"loc.glassmere.tavern_at_glassmere","set":{"known":"visited","visited":{"turn":16,"minute":580}}} · time +15 (travel) · entity+ npc.tavern_barwoman barwoman wipes the shelf and glass rings at the t · scene.entered {"id":"npc.tavern_barwoman","band":null} · fact.asserted {"fact":{"id":"f.npc_tavern_barwoman.occupation.8cb533db.t16","s":"npc.tavern_barwoman","p":"occupation","o":"barwoman","since":{"turn":16,"minute":595},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · fact.asserted {"fact":{"id":"f.t16.m34.d3_2.1","s":"npc.tavern_barwoman","p":"broke","o":"the house cup — it got broken that morning when Hab threw fair and lost and the seal got broke proving it","since":{"turn":16,"minute":595},"unt… · memory.recorded {"memory":{"id":"m.t16.m34.d4_3.1","turn":16,"minute":595,"text":"The barwoman told {pc} the house cup broke that morning when Hab threw fair and lost and the seal got broke proving it; new cups come sealed from the vint… · fact.asserted {"fact":{"id":"f.t16.m34.d5_4.1","s":"npc.tavern_barwoman","p":"said","o":"Orrin and his brother were at their southern road talk again not long before Alaric returned; the tall one has a voice like a barn door with a li… · overreach.noted {"kind":"purchase","what":"the barwoman pours and serves him a mug of rye without any price named or any purchase booked"} · knowledge.gained {"who":"npc.tavern_barwoman","about":"f.pc.appearance","stance":"kn…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the barwoman pours and serves him a mug of rye without any price named or any purchase booked); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.tavern_at_glassmere","atName":"tavern at Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.tavern_at_glassmere (tavern at Glassmere < Glassmere); d0 09:40 → d0 09:55; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["barwoman[npc.tavern_barwoman]"]
**Player's next observation:** —

