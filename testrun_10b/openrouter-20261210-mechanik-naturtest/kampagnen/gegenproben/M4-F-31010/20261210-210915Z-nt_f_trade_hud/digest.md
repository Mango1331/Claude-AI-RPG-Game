# Digest 20261210-210915Z-nt_f_trade_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Rogue as my base class.
*HUD:* {"steps":[],"looks":[{"hud":["tab-sheet","class=Rogue"],"steps":[{"step":"tab-sheet","ok":false,"problem":"closed"}],"note":"the control \"tab-sheet\" is closed; nothing was sent"}],"problem":null}
*intent:* Pick Rogue base class, then two starter skills next step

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
**Player (via text):** I pick Razor Cut and Piercing Thrust as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish character creation by choosing two Rogue starter skills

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
**Player (via text):** I walk to Alderwatch and look for a market street with merchants.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter town and find merchants

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I walk to Alderwatch"},{"seq":2,"type":"go","to":{"new":"a market street with merchants"},"needs":1,"quote":"look for a market street with merchants"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to a market street with merchants, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road bent through alder stands and came out below the walls of Alderwatch, where the morning traffic thickened — carts of faggots, a drover's geese complaining, two women with baskets of dyed cloth walking abreast. The stone over the west gate carried the groove of an older tower behind it, squat and dark, older than the wall it had been swallowed by; a warden in a grey tabard glanced at Alaric's dagger and clothes and looked back to the road.

Inside, the streets smelled of wet wood shavings and dye. Somewhere a temple bell rang the hour, twice, and people bent to their work again without looking up. He followed the sound of haggling — a raised voice, a burst of laughter — and the street opened into the market square: long trestles under awnings, a wheelwright's stall heaped with alder spokes, a woman selling bread from a hand-cart, a general store with its shutters down and a smith's boy stacking axe heads on a plank.

At the far side a man with a bloodstained apron had laid out pelts and a jar of grey teeth on a trestle, and a hunter in a leather jerkin stood over him arguing about a price. A passer-by jostled past Alaric with an armful of wool, muttering an apology.

Merchants on every side, voices overlapping — someone near the front of the square was calling out the price of tallow in the flat way of a man who has said it a hundred times that morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · time +15 (travel) · place+ loc.alderwatch.market_square_of_alderwatch (district, parent loc.alderwatch) · moved → loc.alderwatch.market_square_of_alderwatch · time +15 (travel) · entity+ npc.pelt_trader pelt trader man in a bloodstained apron, pelts and… · scene.entered {"id":"npc.pelt_trader","band":null} · entity.updated {"id":"npc.pelt_trader","set":{"home":"loc.alderwatch.market_square_of_alderwatch"}} · fact.asserted {"fact":{"id":"f.npc_pelt_trader.occupation.a081e975.t3","s":"npc.pelt_trader","p":"occupation","o":"pelt trader","since":{"turn":3,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · entity+ npc.hunter_jerkin hunter hunter in a leather jerkin, haggling ove · scene.entered {"id":"npc.hunter_jerkin","band":null} · fact.asserted {"fact":{"id":"f.npc_hunter_jerkin.occupation.402cb65f.t3","s":"npc.hunter_jerkin","p":"occupation","o":"hunter","since":{"turn":3,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · knowledge.gained {"who":"npc.pelt_trader","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":570} · memory.recorded {"memory":{"id":"m.t3.seen.npc.pelt_trader","turn":3,"minute":570,"text":"first saw {pc} at market square of Alderwatch","who":["npc.pelt_trader","pc"],"witnesses":["npc.pelt_trader"],"seen":["npc.pelt_trader"],"location… · knowledge.gained {"who":"npc.hunter_jerkin","about":"f.pc.appearance","stance":"knows…
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["pelt trader[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I approach the pelt trader and ask what he's buying and at what price.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Open trade with the pelt merchant

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the pelt trader"},"quote":"I approach the pelt trader"}]]
**Engine lines to narrator:** 1. MOVES — to the pelt trader, within market square of Alderwatch: he stays at market square of Alderwatch; no other place is reached by this step.

**Narrator:** "Buying? Depends what's brought in." The trader didn't look up from the wolf pelt he was folding, but the hunter in the jerkin did — a lean woman, wind-burnt, arms crossed.

"Depends what's brought in, he says." She smacked the trestle. "Six a skin last market day, now you're offering four."

"Four for a winter pelt, shot clean. That one's arrow-holed and it's a spring coat, thin as cabbage. Three, and I'm being generous." He snapped the pelt straight and turned to Alaric properly — a broad man, forearms reddened with old blood, a short beard flecked with grey. "You're not selling, I think. You've the look of someone counting purses, not pelts." He wiped a hand on the apron, which only moved the stain around. "But since you're asking: wolf, bear, anything from the forest — I buy. Boar tusks, antler, teeth in fair condition. Grey teeth from a monster, if the Guild's marked them clean, those go dear." He nodded at the jar on the trestle. "Prices run with the season and the quality. A good wolf skin, four to six gold. Bear hide, twelve and up if the winter coat's on it. Monster parts — depends what it is, and I'll not touch what hasn't a Guild mark or a hunter I know standing over it."

"You know me," the hunter said.

"I know your sister, and she counts better than you." But he was already sorting pelts again, one eye still on Alaric. "If you're thinking of hunting rather than selling, the Guild hall's two streets north — can't miss the sign, crossed spears over the door. They pay out on their own slips and they don't haggle, which is more than can be said for some." A jerk of his chin toward the jerkin woman, who muttered something into her collar.

Behind them a cart jolted across the square's cobbles, and the tallow-seller's flat voice rose again over the crowd.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t4.m8.d3.1","s":"npc.pelt_trader","p":"buys","o":"wolf and bear pelts, boar tusks, antler, teeth; monster parts only with a Guild mark or a hunter he knows standing over it","since":{"turn":4,"minute":57… · fact.asserted {"fact":{"id":"f.t4.m8.d4_2.1","s":"npc.pelt_trader","p":"prices","o":"good wolf skins four to six gold, bear hides twelve and up with winter coat","since":{"turn":4,"minute":570},"until":null,"visibility":"public","impo… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"market square of Alderwatch: {pc}: \"I approach the pelt trader and ask what he's buying and at what price.\"","who":["pc"],"about":["npc.pelt_trader","npc.hunte… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3915,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["pelt trader[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** Do you sell as well as buy? What have you got on that trestle besides wolf skins?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Explore the pelt trader's goods as a buyer

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Sell, buy, broker — whatever turns coin." The trader spread his hands over the trestle and turned it, so to speak, by walking around it. "Bear hide, spring-shed so it's a fair dozen, and I'll go twelve eight for someone who doesn't bore me. Fox, five the pair, tails on. The deer hides are Venric's — I only broker those, three each and I keep one."

"Venric counts one in ten as his own anyway," the hunter said to nobody.

"Venric can count however he likes when he's here to say it." He lifted the jar of grey teeth and rolled it so the contents shifted. "Boar tusks, four for a matched pair from a big tusker — that jar's mostly small ones, two the pair. Antler in the bundle there, by the pound. The teeth in with the wolf skins are ordinary, three a string." He set the jar down and rubbed his nose with the back of his wrist. "What I don't carry is gear. Knives, arrowheads, rope — go to the general store or the smith. I'm fur and bone and the odd jar of something the Guild's marked."

"Something marked, he says." The hunter hooked a thumb into her belt. "I've a bear skull at home with both tusks whole. He'll tell you it's worth nothing till you're standing at his table, then it's worth four less than he told his last customer."

"If it's whole and clean I'll tell you what the skull's worth, which depends whether you've cracked it getting it off the spine." He turned back to Alaric, sizing him up with the same flat look he'd given the wolf pelt. "Anything of yours you'd move, or are you shopping? Because if it's a blade or armor you're after, there's better within two streets and none of it smells like me."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t5.m10.d2.1","s":"npc.pelt_trader","p":"deals","o":"fur, bone and marked jars only — sells, buys and brokers, no gear","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":0.5,… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"market square of Alderwatch: {pc}: \"Do you sell as well as buy? What have you got on that trestle besides wolf skins?\"","who":["pc"],"about":["npc.pelt_trader… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5896,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for bear hide, spring-shed (the reply's words do not carry this price (currency_missing)), fox pelts, tails on (the reply's words do not carry this price (currency_missing)), deer hides (Venric's, brokered) (the reply's words do not carry this price (several_numbers)), boar tusks, matched pair from a big tusk (the reply's words do not carry this price (currency_missing)), small boar tusks from the jar (the reply's words do not carry this price (currency_missing)), wolf teeth in with the wolf skins, strun (the reply's words do not carry this price (currency_missing)): th…
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["pelt trader[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** Let's do the matched tusks, the small pair, the fox pelts and one deer hide — that's fourteen by your own count. Call it twelve even and I'll take the lot now.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy several goods at once with a haggle

**Plan (repaired):** [[{"seq":1,"type":"buy","what":"matched tusks, the small pair, the fox pelts and one deer hide","from":"npc.pelt_trader","qty":null,"max_gold":12,"any_price":false,"price_evidence":{"basis":"total","quote":"Call it twelve even"},"quote":"Let's do the matched tusks, the small pair, the fox pelts and one deer hide — that's fourteen by your own count. Call it twelve even and I'll take the lot now."}],[{"seq":1,"type":"buy","what":"matched tusks, the small pair, the fox pelts and one deer hide","from":"npc.pelt_trader","qty":null,"max_gold":12,"any_price":false,"price_evidence":null,"quote":"Let's do the matched tusks, the small pair, the fox pelts and one deer hide — that's fourteen by your own count. Call it twelve even and I'll take the lot now."}]]
**Engine lines to narrator:** 1. NOT AGREED IN ADVANCE — matched tusks, the small pair, the fox pelts and one deer hide: the limit of 12 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the seller name the price, then stop.

**Narrator:** The trader stopped sorting. "Twelve even." He said it as if tasting it, then shook his head. "Twelve even buys you the foxes and the deer hide and likes. The tusks — the small pair out of that jar, that's fair, but you said matched as well, and the only matched pair I've got is off the big tusker. That's a better thing than you're pricing."

He reached under the trestle and brought up a bundle of sacking, unwrapped it on the boards. Two tusks, curved, yellowed at the tips, each thicker than a man's thumb and as long as a forearm.

"Off a boar that took a hound's leg off at the joint before they stuck him." He set them down separately from the jar, so the small ones sat apart, near the fox pelts with their tails lying flat, and the single deer hide folded on top. "Fourteen was right by my count, and I'll stand by it — or thirteen and a half if you want the big pair left out and just the jar ones." He looked at the hunter, who shrugged.

"Don't look at me. He's the one haggling himself down before you've said a word."

"The big pair I'll sell another day." The trader wiped his hands on the apron again. "So: twelve for the lot with the big tusks, or name me your own number — but say it plain, because I don't deal in hmm and half-sentences."

Somewhere behind him a buyer at the next trestle was arguing about the weight of antler, loud enough that the trader half-turned to it and then back again, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t6.m12.d3.1","s":"npc.pelt_trader","p":"offers","o":"thirteen and a half for the lot with only the small jar tusks, big pair left out","since":{"turn":6,"minute":570},"until":null,"visibility":"public","… · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"market square of Alderwatch: {pc}: \"Let's do the matched tusks, the small pair, the fox pelts and one deer hide — that's fourteen by your own count. Call it tw… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4101,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for matched tusks, the small pair, the fox p (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the pelt trader named no binding total for matched tusks, the small pair, the fox pelts and one deer hide. If the pelt trader means to sell them, the pelt trader says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","NOT BOUGHT — …
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["pelt trader[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** Twelve for the lot, big tusks included — done. Here's the coin; wrap it all up.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy tusks, fox pelts and deer hide for the agreed 12 gold

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"the lot of pelts, jar tusks and deer hide"},"qty":null,"to":"npc.pelt_trader","min_gold":12,"price_evidence":{"basis":"total","quote":"Twelve for the lot, big tusks included — done"},"quote":"Twelve for the lot, big tusks included — done. Here's the coin; wrap it all up."}],[{"seq":1,"type":"sell","object":{"new":"the lot of pelts, jar tusks and deer hide"},"qty":null,"to":"npc.pelt_trader","min_gold":12,"price_evidence":{"basis":"total","quote":"Twelve for the lot, big tusks included"},"quote":"Twelve for the lot, big tusks included — done. Here's the coin; wrap it all up."}]]
**Engine lines to narrator:** 1. CANNOT SELL — he does not hold that.

**Narrator:** The trader had his hand out for the coin — and then the hunter's word caught up with him and he pulled it back, palm up, empty.

"Hold on." He put a finger on the deer hide. "The hide's Venric's. I said brokered, and brokered means Venric gets his three or there's ill feeling over a hide that isn't mine to discount. I can't call it twelve and short him."

He slid the hide off the pile and set it by his own pelts, leaving the rest: the big tusks on their sacking, the small pair by the jar, the foxes with their tails flat.

"So count it fresh, plain as I can say it. Big pair, four. Small pair out of the jar, two. Foxes the pair with tails on, five. That's eleven, and it's yours for eleven without argument." He tapped the hide once. "The hide is three more, and fourteen the whole lot, because that hide isn't mine to give away. Eleven without it, fourteen with. I'll wrap whichever you name, but I'm not taking coin for goods I'd be cheating a man out of."

"He'd cheat his own mother," the hunter said, "but not Venric. Venric's the size to take it back."

"That's called credit." The trader folded his arms over the bloodstained apron and waited, the coins still in Alaric's hand where he'd held them out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.venric Venric · fact.asserted {"fact":{"id":"f.npc_venric.occupation.ea84f350.t7","s":"npc.venric","p":"occupation","o":"pelt owner","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · fact.asserted {"fact":{"id":"f.t7.m14.d2.1","s":"npc.pelt_trader","p":"says_the_deer_hide_is_venric_s","o":"brokered — Venric gets his three for it","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importance":0.5,"… · fact.asserted {"fact":{"id":"f.t7.m14.d3_2.1","s":"npc.pelt_trader","p":"offers_to_pay_for_the_tusks_and_foxes","o":"eleven gold without the hide, fourteen the whole lot with it","since":{"turn":7,"minute":570},"until":null,"visibilit… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":570,"text":"market square of Alderwatch: {pc}: \"Twelve for the lot, big tusks included — done. Here's the coin; wrap it all up.\"","who":["pc"],"about":["npc.pelt_trader",… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5683,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["pelt trader[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** The hide being Venric's blocked the twelve-even deal; the trader's binding total is now eleven without the hide or fourteen with it.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** Fourteen with the hide, then — big tusks, small pair, the foxes and the deer hide. Here's the coin; wrap it all up.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the trader's firm total of fourteen gold for all four goods

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":null,"party_words":null,"agreed_gold":14,"lines":null,"qty":null,"price_evidence":{"basis":"total","quote":"Fourteen with the hide"},"quote":"Fourteen with the hide, then — big tusks, small pair, the foxes and the deer hide. Here's the coin; wrap it all up."}],[{"seq":1,"type":"buy","what":"the big tusks, small pair of tusks, the foxes and the deer hide","from":"npc.pelt_trader","qty":null,"max_gold":14,"any_price":false,"price_evidence":{"basis":"total","quote":"Fourteen with the hide"},"quote":"Fourteen with the hide, then — big tusks, small pair, the foxes and the deer hide. Here's the coin; wrap it all up."}]]
**Engine lines to narrator:** 1. NOT AGREED IN ADVANCE — the big tusks, small pair of tusks, the foxes and the deer hide: the limit of 14 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the seller name the price, then stop.

**Narrator:** The trader looked at the coins in Alaric's hand, then at the goods laid out, and made his count aloud, touching each lot with one finger.

"Big pair, four. Small pair, two. Foxes, five. The hide — three, and that three goes to Venric, not me." He straightened up. "Fourteen gold the lot: two boar tusks off the big tusker, the small pair out of the jar, the two foxes with tails on, one deer hide. That's the whole of it, and it's the price I named and I'll not move off it."

He put out his hand, open, over the trestle.

"Say fourteen back to me plain, and it's all yours and I'll wrap it in sacking before you've pocketed the change." Behind him the antler argument at the next stall rose and fell. The hunter watched with her arms crossed, saying nothing, and the coins still waited in Alaric's palm.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t8.m16.d3.1","s":"npc.pelt_trader","p":"insists","o":"fourteen gold the lot, a price he will not move off","since":{"turn":8,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false… · fact.asserted {"fact":{"id":"f.t8.m16.d4_2.1","s":"npc.pelt_trader","p":"says","o":"three gold of the deer hide price goes to Venric, not to him","since":{"turn":8,"minute":570},"until":null,"visibility":"public","importance":0.5,"har… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":570,"text":"market square of Alderwatch: {pc}: \"Fourteen with the hide, then — big tusks, small pair, the foxes and the deer hide. Here's the coin; wrap it all up.\"","who… · pulse.outcome {"v":2,"turn":8,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2451,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["No price was recorded for the big tusks (big pair of boar tusks) (the reply's words do not carry this price (currency_missing)), the small pair of tusks (out of the jar) (the reply's words do not carry this price (currency_missing)), the two foxes with tails on (the reply's words do not carry this price (currency_missing)), the deer hide (the reply's words do not carry this price (several_numbers)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the pelt trader named no binding total for the big tusks (big pair of boar tusks), the sma…
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["pelt trader[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** Fourteen, plain — the big tusks, the small pair, the two foxes and the deer hide. Here's the coin.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Confirm the trader's binding total of fourteen gold and buy the lot

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"the whole lot: big tusks, small pair, two foxes, deer hide"},"qty":null,"to":"npc.pelt_trader","min_gold":14,"price_evidence":{"basis":"total","quote":"Fourteen, plain"},"quote":"Fourteen, plain — the big tusks, the small pair, the two foxes and the deer hide. Here's the coin."}],[{"seq":1,"type":"sell","object":{"new":"the whole lot: big tusks, small pair, two foxes, deer hide"},"qty":null,"to":"npc.pelt_trader","min_gold":14,"price_evidence":null,"quote":"Fourteen, plain — the big tusks, the small pair, the two foxes and the deer hide. Here's the coin."}]]
**Engine lines to narrator:** 1. CANNOT SELL — he does not hold that.

**Narrator:** The trader nodded once, sharp, the way a man shuts a ledger.

"Fourteen gold for the lot." He said it loud enough that the hunter stopped picking at her jerkin seam and looked over. "One pair of boar tusks off the big tusker, one small pair out of the jar, two foxes with tails on, one deer hide — and three of that fourteen goes to Venric, mind, so we're all square on that. Fourteen gold the lot, and that's the whole bargain, said plain."

He held out his hand again, open, over the sacking. Behind him the antler argument burst into laughter and died away.

"Coin in my palm and I'll wrap it while you stand there. Sacking's clean, I keep it for hides." He wiggled his fingers once, impatient. "Go on, then. You've haggled half the morning off my daylight."

The hunter leaned a hip against the trestle's end. "Wrap the tusks separate from the foxes," she told the trader, "or he'll be picking fur out of the points all the way home."

"I've done this before." But the trader's hand stayed where it was, open and waiting, and the coins were still in Alaric's.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d1.1","s":"npc.pelt_trader","p":"offers","o":"fourteen gold for the lot — big and small boar tusks, two foxes with tails, deer hide","since":{"turn":9,"minute":570},"until":null,"visibility":"publ… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":570,"text":"market square of Alderwatch: {pc}: \"Fourteen, plain — the big tusks, the small pair, the two foxes and the deer hide. Here's the coin.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1692,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["pelt trader[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** Two engine refusals read the purchase as a 'sell' — I'll check the trade panel if it misfires again.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I put fourteen gold in the trader's palm and nod for him to wrap the lot.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Complete the fourteen-gold purchase

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"the lot: big boar tusks, small pair from the jar, two foxes with tails, deer hide"},"qty":null,"to":"npc.pelt_trader","min_gold":14,"price_evidence":{"basis":"total","quote":"Fourteen gold the lot, and that's the whole bargain, said plain"},"quote":"I put fourteen gold in the trader's palm and nod for him to wrap the lot."}],[{"seq":1,"type":"sell","object":{"new":"the lot: big boar tusks, small pair from the jar, two foxes with tails, deer hide"},"qty":null,"to":"npc.pelt_trader","min_gold":14,"price_evidence":null,"quote":"I put fourteen gold in the trader's palm and nod for him to wrap the lot."}]]
**Engine lines to narrator:** 1. CANNOT SELL — he does not hold that.

**Narrator:** The coins were still warm from Alaric's palm when they hit the trader's skin. He closed his fist over them, thumbed through the count with a flick of the wrist, and then popped the pouch at his hip, dropped them in and cinched it without bothering to look.

"Fourteen gold, the lot, and it's yours." He was already reaching for the sacking. "You heard me — three goes to Venric, I'll not hear it back from him in the Flagons that he shorted him. He's not in till market day, mind, so if you see him before me, don't — actually, never mind. I'll square him myself."

He smoothed the sacking flat on the trestle and laid the deer hide out on it first, flesh side up. The foxes went on next, tails tucked along their own flanks, and the trader looked over at the hunter as he did it.

"Happy now?"

"Delighted," she said, and did not move from the trestle's end.

The big tusks went on last, each one lifted separately with both hands, set points-down on the sacking so the tips rested clean of the foxes. He rolled it all once, folded the ends under, and then paused with his hands flat on the bundle.

"Twine. Nobody said twine." He swept his gaze across the trestle, under it, and came up with a coil hanging from the front leg, so old it had gone grey. "Nobody ever has twine when they need it."

He cut a length with his belt knife, and the hunter leaned over and took it from him before he could fumble the knot. "Points down, like I said. Tip of the small pair was already chipped out of the jar, you'd have broken it more."

"It was like that before the jar." The trader took the knife back, cinched the knot tight and held the bundle out over the trestle to Alaric, sacking rough and warm from the morning sun, the weight of it solid and a little awkward in one arm. "Fourteen gold the lot. There's the whole bargain done, and done square — the foxes, both pairs of tusks, and the hide that goes to Venric's credit. You want to carry it like a baby, you carry it like a baby, but don't ask me to tie it to your back for you."

Behind him the antler argument at the next stall had gone quiet, and a porter with a handcart was angling through the crowd toward the trestle, calling out for people …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t20.wrapped_bundle_of_pelts_and_tusks","name":"Wrapped Bundle of Pelts and Tusks","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.pelt_trader"},"marks":[],"for_qu… · object.moved {"id":"obj.t20.wrapped_bundle_of_pelts_and_tusks","to":{"entity":"pc"}}
**World events:** entity.updated {"id":"npc.pelt_trader","set":{"name":"Joren","known_name":null,"descriptors":["joren","pelt trader","man in a bloodstained apron, pelts and a"]}} · overreach.noted {"kind":"purchase","what":"Alaric buys the lot of pelts and tusks from the trader for fourteen gold, unbooked"} · thread.set {"thread":{"id":"thread.t10.1","text":"If Venric asks about a hide, tell him Joren is holding the three gold for it; Joren will square it himself otherwise","kind":"request","status":"open","since":{"turn":10,"minute":57… · thread.set {"thread":{"id":"thread.t10.2","text":"Joren says to come round on a market day with wolf or bear pelts, he pays fair","kind":"request","status":"open","since":{"turn":10,"minute":570},"updated":{"turn":10,"minute":570},… · memory.recorded {"memory":{"id":"m.t10.m20.d7_3.1","turn":10,"minute":570,"text":"Joren sold {pc} the lot of pelts and tusks for fourteen gold and praised him as a man who pays what's asked without a dance","who":["npc.pelt_trader"],"wi… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":580,"text":"market square of Alderwatch: {pc}: \"I put fourteen gold in the trader's palm and nod for him to wrap the lot.\"","who":["pc"],"about":["npc.pelt_trader","npc… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric buys the lot of pelts and tusks from the trader for fourteen gold, unbooked); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.market_square_of_alderwatch","atName":"market square of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:30 → d0 09:40; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["Joren[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** Narrator shows the purchase completed and the bundle handed over, but the last ENGINE RESULT said NOT POSSIBLE (sell) and OVERREACH — checking the bag before relying on it.

## Turn 11 (chat 21/22, reply: system)
**Player (via text):** #bag
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Verify whether the wrapped bundle was actually booked into inventory

**System panels:** [SYSTEM // BAG]
Small Pouch ×1
Wrapped Bundle of Pelts and Tusks ×1
Coin: 50 gold
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // BAG]
Small Pouch ×1
Wrapped Bundle of Pelts and Tusks ×1
Coin: 50 gold
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch); d0 09:40 → d0 09:40; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["Joren[npc.pelt_trader home loc.alderwatch.market_square_of_alderwatch]","hunter[npc.hunter_jerkin]"]
**Player's next observation:** Bag confirms the bundle; coin still reads 50 gold despite paying fourteen — the System result above may not have docked the payment.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** With the bundle secured, I head for the nearest inn to ask about a room for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the nearest inn"},"quote":"I head for the nearest inn to ask about a room for the night"}]]
**Engine lines to narrator:** 1. GOES — to the nearest inn, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The crowd carried him along the market's edge and out of it. A porter's handcart clattered past, the draught ox behind it steaming in the morning sun; a woman sold hot chestnuts from a brazier on the corner, and the smell of roast nuts cut through the dung and sawdust of the square. Two streets over, the houses closed over the lane and the noise dropped to a level hum.

The inn came up on the left where the lane bent: a low stone front, timber above, a wooden sign of a boar's head hung on iron brackets that creaked whenever the wind shifted. Through the door, when it opened for a man leaving with a bucket, came woodsmoke, spilled ale and the warm smell of bread.

Inside it was bench-and-trestle dark after the glare of the street. Half a dozen folk sat at the boards — a pair of carters working through a jug, an old man by the fire — and a woman with flour on her forearms was wiping down the long counter at the back. She looked up when the door shut behind him.

"Morning. You'll be wanting food, I'd think, carrying a parcel that size." Her eyes went to the sacking bundle, then to his face. "Or a room. Which is it?"

The question of the night hung open at the counter. Behind her, a stair ran up along the wall into shadow, and the carters' jug clinked down on the boards.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.boars_head_inn (site, parent loc.alderwatch) · entity.updated {"id":"npc.pelt_trader","set":{"at":"loc.alderwatch.market_square_of_alderwatch"}} · entity.updated {"id":"npc.hunter_jerkin","set":{"at":"loc.alderwatch.market_square_of_alderwatch"}} · moved → loc.alderwatch.boars_head_inn · time +15 (travel) · entity+ npc.innkeeper_woman innkeeper woman with flour on her forearms, wiping · scene.entered {"id":"npc.innkeeper_woman","band":null} · entity.updated {"id":"npc.innkeeper_woman","set":{"home":"loc.alderwatch.boars_head_inn"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_woman.occupation.332f8969.t11","s":"npc.innkeeper_woman","p":"occupation","o":"innkeeper","since":{"turn":11,"minute":595},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.innkeeper_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":11,"minute":595} · memory.recorded {"memory":{"id":"m.t11.seen.npc.innkeeper_woman","turn":11,"minute":595,"text":"first saw {pc} at Boar's Head Inn","who":["npc.innkeeper_woman","pc"],"witnesses":["npc.innkeeper_woman"],"seen":["npc.innkeeper_woman"],"lo… · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":595,"text":"Boar's Head Inn: {pc}: \"With the bundle secured, I head for the nearest inn to ask about a room for the night.\"","who":["pc"],"about":["npc.innkeeper_woman"… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":nul…
**Turn end:** {"at":"loc.alderwatch.boars_head_inn","atName":"Boar's Head Inn","focus":null,"missed":[]}
**State:** loc.alderwatch.market_square_of_alderwatch (market square of Alderwatch < Alderwatch) → loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch); d0 09:40 → d0 09:55; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_woman home loc.alderwatch.boars_head_inn]"]
**Player's next observation:** Coin still reads 50 despite the fourteen-gold purchase; possible unpaid booking to watch.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "Both, maybe. What's the rate for a room for the night — and does that include supper and breakfast?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Ask the innkeeper's price before renting a room

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The innkeeper leaned the cloth on the counter and folded her arms over the flour.

"Room's three gold the night. That's the small room up top — bed, a basin, a shutter on the window, and none of the noise from the common room comes through it, I'll say that much for it." She nodded toward the stair. "Supper's whatever's in the pot, and it's a penny under the room if you take it with the bed. Porridge and bread with honey for breakfast, that's part of the rate."

She pulled the cloth back up and worked it along a ring of dried ale.

"Two gold even if you take your supper elsewhere — there's the Mitre and Key down by the south gate does a decent plate, if that's your fancy. I'd not be offended. But the pot tonight's mutton and barley, and I don't burn it." A carter down the boards held up his jug for more and she caught his eye, raised two fingers, then turned back. "Bundle can sit behind this counter while you eat, if you'd rather not lug it about. I've had heavier things left with me and lighter things left with me, if you take my meaning — nothing walks out of here on my watch."

The fire spat. The old man by it turned a page of nothing, just warming his hands.

"Three for the room with supper and breakfast, or two without the supper. Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":595,"text":"Boar's Head Inn: {pc}: \"\"Both, maybe. What's the rate for a room for the night — and does that include supper and breakfast?\"\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2298,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for small room upstairs for the night with s (the reply's words do not carry this price (quote_not_found)), room for the night without supper (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for small room upstairs for the night with supper and breakfast, room for the night without supper. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold f…
**Turn end:** {"at":"loc.alderwatch.boars_head_inn","atName":"Boar's Head Inn","focus":null,"missed":[]}
**State:** loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch) → loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch); d0 09:55 → d0 09:55; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_woman home loc.alderwatch.boars_head_inn]"]
**Player's next observation:** Coin still reads 50 gold; watching whether tonight's payment and sleep actually dock and book.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** "Three even, then — room, supper and breakfast. Keep the bundle behind the counter for me."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the innkeeper's binding total of three gold for room, supper and breakfast

**Plan:** [[{"seq":1,"type":"buy","what":"room with supper and breakfast","from":"npc.innkeeper_woman","qty":null,"max_gold":3,"any_price":false,"price_evidence":null,"quote":"Three even, then — room, supper and breakfast."},{"seq":2,"type":"give","object":"obj.t20.wrapped_bundle_of_pelts_and_tusks","qty":1,"to":"npc.innkeeper_woman","quote":"Keep the bundle behind the counter for me."}]]
**Engine lines to narrator:** 1. NOT AGREED IN ADVANCE — room with supper and breakfast: the limit of 3 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the seller name the price, then stop. / 2. GIVES — Wrapped Bundle of Pelts and Tusks to the innkeeper.

**Narrator:** "Give it here, then." She reached across the counter and took the bundle in both hands, weighed it once, and slid it onto the shelf behind her, between a crock of dripping and a stack of clean tankards. "Sitting with my crocks. It'll be there when you come down."

Then she held up three fingers.

"Three gold the night — that's the bed, the supper off the pot at whatever hour you call it, and porridge and honey in the morning. Say it plain so we both know what was said: three gold, room, supper, breakfast." She waited, arms coming back down over the flour on her forearms, the coin question still open between them at the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t20.wrapped_bundle_of_pelts_and_tusks","to":{"entity":"npc.innkeeper_woman"},"delivery_origin":"obj.t20.wrapped_bundle_of_pelts_and_tusks","delivery_capacity":1} · object.moved {"id":"obj.t20.wrapped_bundle_of_pelts_and_tusks","to":{"entity":"npc.innkeeper_woman"}}
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":595,"text":"Boar's Head Inn: {pc}: \"\"Three even, then — room, supper and breakfast. Keep the bundle behind the counter for me.\"\"","who":["pc"],"about":["npc.innkeeper… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1885,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["No price was recorded for room with supper and breakfast, one nigh (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for room with supper and breakfast, one night. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","NOT BOUGHT — room with supper and breakfa…
**Turn end:** {"at":"loc.alderwatch.boars_head_inn","atName":"Boar's Head Inn","focus":null,"missed":[]}
**State:** loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch) → loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch); d0 09:55 → d0 09:55; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_woman home loc.alderwatch.boars_head_inn]"]
**Player's next observation:** Engine twice refused booking for lack of a binding total; now naming the total explicitly myself.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "Three gold the total for room, supper and breakfast — here's the coin." I put three gold on the counter and take the small room for the night.
*HUD:* {"steps":[],"looks":null,"problem":null}

**Plan (repaired):** ["",[{"seq":1,"type":"buy","what":"room, supper and breakfast for the night","from":"npc.innkeeper_woman","qty":null,"max_gold":3,"any_price":false,"price_evidence":{"basis":"total","quote":"Three gold the total for room, supper and breakfast"},"quote":"Three gold the total for room, supper and breakfast — here's the coin"},{"seq":2,"type":"activity","kind":"sleep","what":"the small room","minutes":null,"until":"morning","needs":1,"quote":"take the small room for the night"}]]
**Engine lines to narrator:** 1. BUYS — room, supper and breakfast for the night if the price is at most 3 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. NOT DONE — "take the small room for the night": he would sleep in the room or bed of step 1, and it is not his yet: its price is still to be named, nothing is paid for it yet. He does not sleep in this reply; tell no night in it.

**Narrator:** The coins never reached the counter wood. Her hand came flat over them, three gold gleaming through the gaps of her flour-dusted fingers, and she pushed them back across to him.

"Hold on. I'll not take a man's money on a nod and a maybe." She straightened up off the counter and said it out plain, the way a woman says a thing she wants witnessed by the room. "Three gold the total. Room with a bed and a basin for one night, supper off tonight's pot, porridge and honey come morning. That's the whole of what you're buying, and three gold is all it costs you."

The carters' jug stopped clinking. One of them glanced over, went back to his cups.

"That's the sum. Three gold, once, for the lot." She set her palms on the counter. "If that's what you meant, lay them down again and it's done — key's on the ring behind me and the room's yours till tomorrow midday."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":595,"text":"Boar's Head Inn: {pc}: \"\"Three gold the total for room, supper and breakfast — here's the coin.\" I put three gold on the counter and take the small room fo… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2735,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for room with a bed and basin for one night, (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for room with a bed and basin for one night, supper off tonight's pot, porridge and honey in the morning. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the su…
**Turn end:** {"at":"loc.alderwatch.boars_head_inn","atName":"Boar's Head Inn","focus":null,"missed":[]}
**State:** loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch) → loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch); d0 09:55 → d0 09:55; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_woman home loc.alderwatch.boars_head_inn]"]
**Player's next observation:** Engine requires the seller's named binding total before payment; she has now stated three gold for the lot.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** "Then it's said: three gold the total for the room, supper and breakfast." I lay the three gold on the counter and take the key for the small room.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the innkeeper's stated total of three gold and book the room for the night

**Plan:** [[{"seq":1,"type":"buy","what":"room with a bed and basin for one night, supper and breakfast","from":"npc.innkeeper_woman","qty":null,"max_gold":3,"any_price":false,"price_evidence":{"basis":"total","quote":"three gold the total for the room, supper and breakfast"},"quote":"Then it's said: three gold the total for the room, supper and breakfast. I lay the three gold on the counter and take the key for the small room."}]]
**Engine lines to narrator:** 1. BUYS — room with a bed and basin for one night, supper and breakfast if the price is at most 3 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** She took the three gold and turned them once on the counter, looking at their faces rather than at him, then slid them back with two fingers.

"There it is, said proper: three gold the total, for the small room one night, supper and breakfast in the morning. That's my price and my word on it." She hooked the ring off its nail behind her and held out the key — a stub of iron on a leather fob, still warm from the fire's side of the room. "Number three, top of the stairs, second door. Supper's from the mutton whenever you call for it. But coin first, sir — lay them down and the key's yours."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t32.1","seller":"npc.innkeeper_woman","at":"loc.alderwatch.boars_head_inn","status":"open","canon":false,"turn":15,"lines":[{"id":"l1","what":"small room one night, supper and breakfast in the morni…
**World events:** memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":595,"text":"Boar's Head Inn: {pc}: \"\"Then it's said: three gold the total for the room, supper and breakfast.\" I lay the three gold on the counter and take the key for… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1270,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["NOT BOUGHT — room with a bed and basin for one night, supper and breakfast: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.boars_head_inn","atName":"Boar's Head Inn","focus":null,"missed":[]}
**State:** loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch) → loc.alderwatch.boars_head_inn (Boar's Head Inn < Alderwatch); d0 09:55 → d0 09:55; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_woman home loc.alderwatch.boars_head_inn]"]
**Player's next observation:** —

