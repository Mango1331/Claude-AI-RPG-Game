# Digest 20261210-012520Z-nt_b_town (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Warrior.
*intent:* Pick Warrior base class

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
*intent:* Complete Warrior creation with two legal skills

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
**Player:** I walk into Glassmere and head for the first inn I can find.
*intent:* Enter town and find an inn

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","quote":"I walk into Glassmere"},{"seq":2,"type":"go","to":{"new":"the first inn I can find"},"needs":1,"quote":"head for the first inn I can find"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to find the first inn I can find, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The road bent along the mere and Glassmere rose out of the morning mist the way its people must have wanted it to: pale walls, slate roofs slick with dew, and above it all the great dark curve of the observatory dome, catching what light the sun had managed so far. The gate stood open. A guard in a quilted jack glanced at Alaric's sword, then at his face, and waved him through with the boredom of a man who had waved through ten thousand travelers.

Inside, the city was already working. A cart of cut stone rattled past, and a boy ran alongside it with a satchel of what looked like glass rods wrapped in straw. From an open workshop door came the thin, ringing scrape of a grindstone against crystal, a sound Alaric would hear again on several streets before the day was out. Two students in college gray hurried by, arguing over a sheet of figures, and neither looked at him twice.

The first inn announced itself by smell rather than sign — woodsmoke, fried onions, old beer soaked into floorboards. The sign above the door showed a lantern and a spoon, paint flaking. Inside, the common room was half-full at this hour: a carter finishing a bowl of porridge, an old woman darning by the window, a man in a leather apron with crystal dust still on his sleeves working through a mug of something hot.

Behind the counter stood a broad woman with flour to her elbows. She looked Alaric over — the armor, the sword, the road dust — the way innkeepers everywhere take inventory of a guest.

"Morning. Rooms are up the stairs, food's whatever's in the pot. You wanting a bed, a meal, or both?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere · time +15 (travel) · place+ loc.glassmere.inn_of_the_lantern_and_spoon (site, parent loc.glassmere) · moved → loc.glassmere.inn_of_the_lantern_and_spoon · time +15 (travel) · entity+ npc.pcinnkeeper_broad_woman innkeeper broad woman with flour to her elbows beh… · scene.entered {"id":"npc.pcinnkeeper_broad_woman","band":null} · entity.updated {"id":"npc.pcinnkeeper_broad_woman","set":{"home":"loc.glassmere.inn_of_the_lantern_and_spoon"}} · fact.asserted {"fact":{"id":"f.npc_pcinnkeeper_broad_wo.occupation.360cb881.t3","s":"npc.pcinnkeeper_broad_woman","p":"occupation","o":"innkeeper","since":{"turn":3,"minute":570},"until":null,"visibility":"public","importance":0.5,"ha… · REJECTED offer:offer  · REJECTED offer:offer  · time +60 (narration) · knowledge.gained {"who":"npc.pcinnkeeper_broad_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":630} · memory.recorded {"memory":{"id":"m.t3.seen.npc.pcinnkeeper_broad_woman","turn":3,"minute":630,"text":"first saw {pc} at Inn of the Lantern and Spoon","who":["npc.pcinnkeeper_broad_woman","pc"],"witnesses":["npc.pcinnkeeper_broad_woman"]… · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":630,"text":"Inn of the Lantern and Spoon: {pc}: \"I walk into Glassmere and head for the first inn I can find.\"","who":["pc"],"about":["npc.pcinnkeeper_broad_woman"],"witne… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true…
**Corrections:** ["No price was recorded for a bed for the night (the report does not say that this offer binds now): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for a bed for the night. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","No price was recorded for a meal from the pot (the report does not say that this offer binds n…
**Turn end:** {"at":"loc.glassmere.inn_of_the_lantern_and_spoon","atName":"Inn of the Lantern and Spoon","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere); d0 09:00 → d0 10:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["innkeeper[npc.pcinnkeeper_broad_woman home loc.glassmere.inn_of_the_lantern_and_spoon]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** "Both, please. What's the total price for a bed for the night and a meal from the pot?"
*intent:* Get lodging and a meal as a practical traveller

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Four gold," the innkeeper said, wiping her hands on her apron though the flour never left them. "Two for the bed, two for the pot — and there's bread with it, and ale if you want ale. Paid when you've eaten, or now if you like. Back room's got a bath, that's another three, but you didn't ask."

Behind the counter, a hook held room keys by the window's light, and the pot on the hearth gave off a smell of barley and onion that made waiting a worse idea than paying.

The carter finished his porridge and took himself and his bowl to the yard, and a chair scraped somewhere near the fire. The man with the crystal dust on his sleeves looked up from his mug. He was young, maybe mid-twenties, with a rubystone hanging at his throat that caught the light differently whenever he shifted.

"You came in off the road," he said. Not unfriendly. Testing it out. "Then you'll be just off the Western Way. My sister's porter just walked out on her — she's moving crates up to the college yard today, glasswork, and it's two-person lifting or she loses her arms. Good coin for a couple hours' work."

He turned the mug a slow half-circle on the table.

"You'd want to ask her about the sum, not me — she's particular about the account books. Name's Emory. She's Tessaly, and she'll pay you straight." He nodded toward the counter. "Or eat your meal and sleep, and I'll say nothing against it. Just thought I'd ask while you stood there."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.emory_thief_dust local young man, mid-twenties, crystal dust on · scene.entered {"id":"npc.emory_thief_dust","band":null} · fact.asserted {"fact":{"id":"f.npc_emory_thief_dust.occupation.afb126f5.t4","s":"npc.emory_thief_dust","p":"occupation","o":"local","since":{"turn":4,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · entity+ npc.porter_employer porter employer emory's sister, moving glasswork c… · fact.asserted {"fact":{"id":"f.npc_porter_employer.occupation.3c01f4d9.t4","s":"npc.porter_employer","p":"occupation","o":"porter employer","since":{"turn":4,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":fal… · REJECTED offer:offer  · thread.set {"thread":{"id":"thread.t4.1","text":"Emory's sister Tessaly needs a two-person porter for moving glasswork crates up to the college yard, good coin for a couple hours' work; the sum to be asked of Tessaly herself","kind… · fact.asserted {"fact":{"id":"f.t4.m8.d5_3.1","s":"npc.emory_thief_dust","p":"introduced_himself_as","o":"Emory","since":{"turn":4,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · memory.recorded {"memory":{"id":"m.t4.m8.d6_4.1","turn":4,"minute":630,"text":"Emory, a young local with a rubystone pendant, saw {pc} fresh off the road and offered to point him to his sister Tessaly's porter work at the college yard",… · knowledge.gained {"who":"npc.emory_thief_dust","about":"f.pc.appearan…
**Corrections:** ["No price was recorded for bed for the night (the reply's words do not carry this price (currency_missing)), meal from the pot, with bread and ale if (the reply's words do not carry this price (currency_missing)), bath in the back room (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for bed for the night, meal from the pot, with bread and ale if wanted, bath in the back room. If the innkeeper means to sell them, the innkeeper says one to…
**Turn end:** {"at":"loc.glassmere.inn_of_the_lantern_and_spoon","atName":"Inn of the Lantern and Spoon","focus":null,"missed":[]}
**State:** loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere) → loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere); d0 10:30 → d0 10:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["innkeeper[npc.pcinnkeeper_broad_woman home loc.glassmere.inn_of_the_lantern_and_spoon]","local[npc.emory_thief_dust]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** "That bed and meal for four gold — I'll pay now and eat first. Maybe the porter work after. Emory, introduce me to your sister when I've eaten. I'll take the ale with the meal. Then I'll sleep in the bed tonight. My style is a practical traveller's.
*intent:* Pay for lodging and meal

**Plan:** [[{"seq":1,"type":"buy","what":"a bed and a meal with ale","from":"npc.pcinnkeeper_broad_woman","qty":null,"max_gold":4,"any_price":false,"price_evidence":{"basis":"total","quote":"That bed and meal for four gold"},"quote":"That bed and meal for four gold — I'll pay now and eat first."},{"seq":2,"type":"other","what":"eats the meal with the ale","quote":"I'll take the ale with the meal."},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"watch":null,"shelter":null,"quote":"Then I'll sleep in the bed tonight."}]]
**Engine lines to narrator:** 1. BUYS — a bed and a meal with ale if the price is at most 4 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. DOES — "I'll take the ale with the meal.": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 3. NOT DONE — "Then I'll sleep in the bed tonight.": he would sleep in the room or bed of step 1, and it is not his yet: its price is still to be named, nothing is paid for it yet. He does not sleep in this reply; tell no night in it.

**Narrator:** The innkeeper looked at him a moment longer, doing whatever arithmetic innkeepers do, then nodded once.

"Four gold, then — one total, bed for the night and the pot with bread and ale alongside. You eat first, the key's yours after." She held out a hand, palm up, and waited.

Emory watched the exchange with his mug halfway to his mouth. "There's an honest start," he said, and set the mug down. "You've not told me your name, mind. Can't very well say 'the traveler' to my sister all afternoon." He didn't push it — just tipped his head toward the counter, waiting to see whether coin would cross it.

Behind him, the pot muttered on the hearth, and the woman darning by the window bit through her thread and began another line.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":630,"text":"Inn of the Lantern and Spoon: {pc}: \"\"That bed and meal for four gold — I'll pay now and eat first. Maybe the porter work after. Emory, introduce me to your s… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":955,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["NOT BOUGHT — a bed and a meal with ale: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.inn_of_the_lantern_and_spoon","atName":"Inn of the Lantern and Spoon","focus":null,"missed":[]}
**State:** loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere) → loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere); d0 10:30 → d0 10:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["innkeeper[npc.pcinnkeeper_broad_woman home loc.glassmere.inn_of_the_lantern_and_spoon]","local[npc.emory_thief_dust]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I hand the innkeeper four gold for the bed, meal, bread and ale.
*intent:* Pay for lodging and meal

**Plan:** [[{"seq":1,"type":"pay","to":"npc.pcinnkeeper_broad_woman","amount_gold":4,"for":"the bed for the night, meal, bread and ale","money":{"quote":"four gold"},"recipient_quote":"the innkeeper","quote":"I hand the innkeeper four gold for the bed, meal, bread and ale."}]]
**Engine lines to narrator:** 1. BUYS — the bed for the night, meal, bread and ale if the price is at most 4 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** The innkeeper counted nothing, weighed nothing — just looked him over once more and nodded.

"Four gold it is, then — one total for the bed tonight, the meal from the pot, the bread and the ale. Coin when you've a moment and I'll pour."

She turned to the hearth anyway, ladle already in hand, because a promise of four gold buys as much waiting as the coin itself. Barley and onion steamed onto a wooden bowl, a heel of dark bread came down from the board beside it, and the ale went from cask to mug with a practised tilt.

Emory shifted his chair around a little, leaving the table opposite open.

"Well, sit, whenever she's done with you," he said. "And I'll ask once more, since names are the coin of this place — mine you have. What do I call you, when I fetch my sister in from the yard?" He rubbed a thumb along the rubystone at his throat, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":630,"text":"Inn of the Lantern and Spoon: {pc}: \"I hand the innkeeper four gold for the bed, meal, bread and ale.\"","who":["pc"],"about":["npc.pcinnkeeper_broad_woman","n… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1340,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["NOT BOUGHT — the bed for the night, meal, bread and ale: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.glassmere.inn_of_the_lantern_and_spoon","atName":"Inn of the Lantern and Spoon","focus":null,"missed":[]}
**State:** loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere) → loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere); d0 10:30 → d0 10:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["innkeeper[npc.pcinnkeeper_broad_woman home loc.glassmere.inn_of_the_lantern_and_spoon]","local[npc.emory_thief_dust]"]
**Player's next observation:** Engine twice booked no purchase despite the named total; trying an explicit acceptance this turn.

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I accept the innkeeper's offer of four gold for the bed, meal, bread and ale, and I pay her the four gold now. Then I eat the meal. "Alaric's the name, Emory."
*intent:* Pay the confirmed four-gold total and eat; give Emory my name

**Plan:** [[{"seq":1,"type":"pay","to":"npc.pcinnkeeper_broad_woman","amount_gold":4,"for":"the bed tonight, the meal from the pot, the bread and the ale","money":{"quote":"four gold"},"recipient_quote":"the innkeeper","quote":"I pay her the four gold now"},{"seq":2,"type":"other","what":"eats the meal of barley, onion, bread and ale","quote":"Then I eat the meal."}]]
**Engine lines to narrator:** 1. NOT PAID — the bed tonight, the meal from the pot, the bread and the ale: his words name the money but the engine finds no hand-over of it to the seller now ("I pay her", "I give him", "I count it out onto the counter"). Nothing changed hands and no payment card was made. A purchase is booked when the seller names one total in coin for exactly it and he agrees, or when he accepts an open offer. / 2. DOES — "Then I eat the meal.": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** "Alaric." Emory tried the name once, nodding, and the rubystone swung a little at his throat. "Good. That's a name you can say across a crate without tripping on it."

The bowl steamed in front of Alaric now, and the bread sat beside it, and the mug of ale stood dark and cool with a skin of foam still on it. He ate. The barley was thick with onion and a bone of some older meat had gone soft in the pot's long morning, and the bread was the dark kind that wanted the ale to wash it down. Around him the common room went on with its own business — the darning woman, a boy stacking logs by the hearth, the yard noises drifting in whenever the door swung.

The innkeeper came back along the counter toward him while he ate, and stopped there, close enough that the flour on her apron caught the light.

"That'll be the four gold whenever you've a hand free," she said. No hurry in it, just the account being set where it belonged. "Bed's yours for the night either way, and the food's in front of you. Coin when it's convenient."

She moved off to water the ale cask, and Emory leaned back in his chair.

"So. Once you've finished there, I'll walk you round to the college yard — it's not far, three streets and up the hill. Tessaly'll want to know what you're asking for the work, and she'll say it back lower, and that's just how she is. Don't take it personal." He grinned a little. "She'll likely feed you too, so eat slow if you want to keep an appetite."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t14.1","seller":"npc.pcinnkeeper_broad_woman","at":"loc.glassmere.inn_of_the_lantern_and_spoon","status":"open","canon":false,"turn":7,"lines":[{"id":"l1","what":"bed for the night, the meal from th…
**World events:** REJECTED learn:world_rule  · fact.asserted {"fact":{"id":"f.t7.m14.d3_2.1","s":"npc.pcinnkeeper_broad_woman","p":"agenda","o":"will collect the four gold for bed and food whenever Alaric has a hand free","since":{"turn":7,"minute":630},"until":null,"visibility":"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t4.1","text":"Emory's sister Tessaly needs a two-person porter for moving glasswork crates up to the college yard, good coin for a couple hours' work; the sum to be asked of Tessaly herself","kind… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":645,"text":"Inn of the Lantern and Spoon: {pc}: \"I accept the innkeeper's offer of four gold for the bed, meal, bread and ale, and I pay her the four gold now. Then I eat … · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7871,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.glassmere.inn_of_the_lantern_and_spoon","atName":"Inn of the Lantern and Spoon","focus":null,"missed":[]}
**State:** loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere) → loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere); d0 10:30 → d0 10:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["innkeeper[npc.pcinnkeeper_broad_woman home loc.glassmere.inn_of_the_lantern_and_spoon]","local[npc.emory_thief_dust]"]
**Player's next observation:** Engine booked Warenangebot (1) but narration asks for the four gold again; the purchase still shows unconfirmed.

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I pay the innkeeper four gold for the bed and the meal with bread and ale, as she offered, and finish eating.
*intent:* Book the confirmed four-gold bed and meal

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t14.1","lines":["l1"],"qty":null,"party_words":"innkeeper","agreed_gold":4,"price_evidence":{"basis":"total","quote":"I pay the innkeeper four gold for the bed and the meal with bread and ale, as she offered"},"quote":"I pay the innkeeper four gold for the bed and the meal with bread and ale, as she offered"},{"seq":2,"type":"use","object":{"new":"the meal from the pot, bread and ale"},"qty":1,"quote":"finish eating"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bed for the night, the meal from the pot, bread and ale for 4 gold; he pays the innkeeper. / 2. CANNOT USE — he does not hold the meal from the pot, bread and ale.

**Narrator:** The innkeeper took the four gold with a nod, bit one against her teeth out of habit more than suspicion, and dropped them into the box under the counter.

"There, done," she said. "Bed's yours past the kitchen when you want it — the blue door, mind, not the one that sticks."

She went back to the hearth. The engine of the place moved on its own for a while: the boy with the logs, the door swinging, the darning woman asking Emory whether his mother had heard anything about the Thistle Street kilns. And the meal came — a wooden bowl of barley and onion with a soft bone in it, a heel of dark bread, and the mug of ale poured with a practised tilt. It was plain, good travelling food, thick enough that the bread mostly served as a spoon, and the ale was cool and a little sour at the end.

Emory talked through it, not needing much back. About the yard, and his sister — "Tessaly. She'll knock your price down and then feed you, so it evens out" — about the crates of glasswork nobody wants to carry twice. When Alaric had emptied the bowl and was working on the last of the bread, Emory stood and stretched.

"Right," he said. "Whenever you're done there. Three streets and up the hill, no more."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t14.1","lines":["l1"],"gold":4,"seller":"npc.pcinnkeeper_broad_woman"} · coin pc -4 · service.granted {"service":"other","what":"bed for the night, the meal from the pot, bread and ale","by":"npc.pcinnkeeper_broad_woman","at":"loc.glassmere.inn_of_the_lantern_and_spoon","turn":8,"offer":"offer.t14.1","line":"l1"} · offer.closed {"id":"offer.t14.1","status":"accepted"}
**World events:** entity+ npc.tessaly Tessaly · fact.asserted {"fact":{"id":"f.npc_tessaly.occupation.1e697a04.t8","s":"npc.tessaly","p":"occupation","o":"glassworker","since":{"turn":8,"minute":645},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t4.1","text":"Emory's sister Tessaly needs a two-person porter for moving glasswork crates up to the college yard, good coin for a couple hours' work; the sum to be asked of Tessaly herself","kind… · time +30 (narration) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":675,"text":"Inn of the Lantern and Spoon: {pc}: \"I pay the innkeeper four gold for the bed and the meal with bread and ale, as she offered, and finish eating.\"","who":["p… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3839,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.inn_of_the_lantern_and_spoon","atName":"Inn of the Lantern and Spoon","focus":null,"missed":[]}
**State:** loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere) → loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere); d0 10:45 → d0 11:15; gold 50 hp 85 xp 0 lvl 1 → gold 46 hp 85 xp 0 lvl 1; present ["innkeeper[npc.pcinnkeeper_broad_woman home loc.glassmere.inn_of_the_lantern_and_spoon]","local[npc.emory_thief_dust]"]
**Player's next observation:** Purchase finally booked: -4 gold for bed, meal, bread and ale; coin 46.

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I finish the bread and ale, then stand up. "Right, Emory — lead on to Tessaly."
*intent:* Head with Emory to the college yard for the porter job

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Tessaly's place up the hill"},"relation":null,"mark":null,"after":null,"guide":"npc.emory_thief_dust","alone":false,"quote":"Right, Emory — lead on to Tessaly."}]]
**Engine lines to narrator:** 1. GOES — to find Tessaly's place up the hill, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. Only with the local leading him: if the local does not go with him in this reply, he stays at Inn of the Lantern and Spoon.

**Narrator:** Emory dropped a word to the innkeeper — "back later, if Tessaly doesn't work me to the bone" — and led him out into the street.

Glassmere at midmorning was a working noise: cartwheels on stone, a bell somewhere up the hill ringing the three-quarter hour, the smell of hot glass and coal smoke mixing with the wet-tar smell off the gutter. Emory walked with his sleeves pushed up and the crystal dust on them catching the light, pointing things out without being asked — the covered market where the farmers sold before noon, a tower with slate flashing where a first-year had set his mattress on fire, the lane of glaziers' shops with their blinds half down against the sun.

"Here," he said at last, turning up a street that climbed between two high-walled yards. "Three streets, told you."

The college yard was bigger than the word yard suggested: a gravel court behind a long low workshop of glass and grey stone, crates stacked on trestles along one wall under an awning, and the particular dry smell of straw packing and kiln heat hanging over everything. Two men were lashing a handcart by the door, and an older woman in a leather apron was checking a manifest against a crate's markings, lips moving.

Emory put two fingers in his mouth and whistled.

"Tess! Got your porter — fresh off the road, arms like the rest of him."

A door in the workshop opened and a woman leaned out, wiping her hands on a rag — older than Emory, same dark hair, eyes that went to Alaric first and to his boots and sword second, sizing him like a crate to be shipped.

"The road off which, exactly?" she said to her brother, and then, to Alaric, "You'll be wanting a price before you lift anything. That's sensible. What's yours?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.tessaly","band":null} · entity.updated {"id":"npc.tessaly","set":{"at":"loc.glassmere.inn_of_the_lantern_and_spoon"}} · place+ loc.glassmere.college_yard_glasswork_workshop (site, parent loc.glassmere) · entity.updated {"id":"npc.pcinnkeeper_broad_woman","set":{"at":"loc.glassmere.inn_of_the_lantern_and_spoon"}} · entity.updated {"id":"npc.emory_thief_dust","set":{"at":"loc.glassmere.inn_of_the_lantern_and_spoon"}} · moved → loc.glassmere.college_yard_glasswork_workshop · time +15 (travel) · thread.set {"thread":{"id":"thread.t4.1","text":"Emory's sister Tessaly needs a two-person porter for moving glasswork crates up to the college yard, good coin for a couple hours' work; the sum to be asked of Tessaly herself","kind… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":690,"text":"College yard glasswork workshop: {pc}: \"I finish the bread and ale, then stand up. \"Right, Emory — lead on to Tessaly.\"\"","who":["pc"],"about":[],"witnesses… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6965,"repaired":false,"deltas":4,"rejected":0,"moves":{"alaric_here":1}}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.glassmere.college_yard_glasswork_workshop","atName":"College yard glasswork workshop","focus":null,"missed":[]}
**State:** loc.glassmere.inn_of_the_lantern_and_spoon (Inn of the Lantern and Spoon < Glassmere) → loc.glassmere.college_yard_glasswork_workshop (College yard glasswork workshop < Glassmere); d0 11:15 → d0 11:30; gold 46 hp 85 xp 0 lvl 1 → gold 46 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** "Two gold for the couple of hours, and I won't break anything," I say to Tessaly.
*intent:* Name my price for the porter work

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Tessaly came the rest of the way out of the workshop, wiping her hands, and looked at the crates rather than at him while she thought.

"Two for a couple of hours." She said it flat, weighing it. "The last man I had wanted three and dropped a basin's worth of worked glass on the cobbles, so maybe two is honest." She pulled the rag off her shoulder and folded it. "One and a half, and dinner after — and I don't mean bread and a stare, I mean a plate, same as I'd give anyone working my yard. Two and a half if it runs past midday."

Emory, over by the handcart, made a small noise like a man watching a familiar play.

"That's her offer," he said. "She'll not move again, so don't wear yourself."

Tessaly ignored him. "The crates go from under the awning up the outside stair to the storeroom there —" she pointed at a door on the workshop's upper floor, wide and double-hung, a worn ramp and stair leading to it — "and it's the light boxes first, the tall ones last. If you hear anything shift inside a crate, you put it down and you tell me. That's the whole trade."

She stood with the rag over her shoulder, waiting on his answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.tessaly","band":null} · entity.updated {"id":"npc.tessaly","set":{"at":"loc.glassmere.college_yard_glasswork_workshop"}} · entity+ npc.emory Emory · scene.entered {"id":"npc.emory","band":null} · fact.asserted {"fact":{"id":"f.npc_emory.occupation.6efa1633.t10","s":"npc.emory","p":"occupation","o":"porter","since":{"turn":10,"minute":690},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · REJECTED thread:promise_evidence  · knowledge.gained {"who":"npc.tessaly","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":690} · memory.recorded {"memory":{"id":"m.t10.seen.npc.tessaly","turn":10,"minute":690,"text":"first saw {pc} at College yard glasswork workshop","who":["npc.tessaly","pc"],"witnesses":["npc.tessaly"],"seen":["npc.tessaly"],"location":"loc.gla… · knowledge.gained {"who":"npc.emory","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":690} · memory.recorded {"memory":{"id":"m.t10.seen.npc.emory","turn":10,"minute":690,"text":"first saw {pc} at College yard glasswork workshop","who":["npc.emory","pc"],"witnesses":["npc.emory"],"seen":["npc.emory"],"location":"loc.glassmere",… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":690,"text":"College yard glasswork workshop: {pc}: \"\"Two gold for the couple of hours, and I won't break anything,\" I say to Tessaly.\"","who":["pc"],"about":["npc.tes… · pulse.outcome {"v":2,"turn":10,…
**Turn end:** {"at":"loc.glassmere.college_yard_glasswork_workshop","atName":"College yard glasswork workshop","focus":null,"missed":[]}
**State:** loc.glassmere.college_yard_glasswork_workshop (College yard glasswork workshop < Glassmere) → loc.glassmere.college_yard_glasswork_workshop (College yard glasswork workshop < Glassmere); d0 11:30 → d0 11:30; gold 46 hp 85 xp 0 lvl 1 → gold 46 hp 85 xp 0 lvl 1; present ["Tessaly[npc.tessaly]","Emory[npc.emory]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** "One and a half and dinner suits me," I say, and take up the first light crate.
*intent:* Accept Tessaly's offer and begin the porter work

**Plan:** [[{"seq":1,"type":"activity","kind":"work","what":"carrying Tessaly's crates from under the awning up to the workshop storeroom, light boxes first, for one and a half gold and dinner","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"\"One and a half and dinner suits me,\" I say, and take up the first light crate."}]]
**Engine lines to narrator:** 1. WORKS carrying Tessaly's crates from under the awning up to the workshop storeroom, light boxes first, for one and a half gold and dinner for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** Tessaly nodded once, pulled the manifest from under a crate's straw lip, and chalked a mark on the frame. "Light ones first, mind. There."

The crates were lighter than they looked, which was the trick — worked glass in straw, nothing heavy, only awkward, everything balanced to catch at the wrong moment. The first went up the worn ramp and through the double doors without incident, straw whispering inside. Tessaly walked a few steps behind him for the first two, then stopped shadowing him once she'd seen how he took a corner.

The men with the handcart worked around them, hauling the tall crates out of a lorry at the gate and leaving them last under the awning. Emory lent a hand at the ramp foot, steadying the frame where the wood had swollen, and talked the whole time — about the time a college porter had dropped a case of lens-blankets, about how Tessaly paid on the nail and fed better than the Guild canteen, about a first-year who'd tried to buy unpacked goods straight off the crate to save the shop's mark-up.

"Told him no," Tessaly said from the workshop floor, without looking up from her manifest. "Twice."

By the time the last of the light boxes was in and the two tall ones had gone up on their ends, wedged upright against the storeroom wall, the bell up the hill was ringing noon. The yard smelled of kiln heat and hot pitch, and Alaric's shirt was stuck to his back with the effort.

Tessaly chalked the last mark, counted crates twice against her sheet, and dug in the apron pocket.

"One and a half," she said, counting out the gold into his palm, "and the dinner as promised. Kitchen's through there. Emory, wash your hands."

They ate at the long trestle inside with the workshop's half-dozen workers: thick slices of ham and mustard, bread still warm from the baker's boy, boiled greens, and small beer, and the talk was all glass — a batch that came out of the kiln violet when it should have been clear, and whether the college's new assayer was any good or just expensive.

Tessaly sat across from him, ate fast and tidy, and watched him over the rim of her mug.

"You're a solid mover," she said, finally. "I get two, three caravans through a month wanting porte…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED coin.gift:coin_evidence  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t11.m22.d3.1","turn":11,"minute":690,"text":"Tessaly called {pc} a solid mover and offered him regular porter work when the next caravan lands","who":["npc.tessaly","pc"],"witnesses":["pc","npc.tessaly… · thread.set {"thread":{"id":"thread.t11.1","text":"Tessaly gets two or three caravans a month wanting porters; if Alaric is still in Glassmere when the next one lands, he should ask for her — same terms (one and a half gold and dinn… · time +60 (narration) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":750,"text":"College yard glasswork workshop: {pc}: \"\"One and a half and dinner suits me,\" I say, and take up the first light crate.\"","who":["pc"],"about":["npc.tessa… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4739,"repaired":false,"deltas":4,"rejected":2}
**Corrections:** ["Alaric's purse did not change: the 1 gold from npc.tessaly in the last reply were not booked (the reply does not show this amount handed over now)."]
**Turn end:** {"at":"loc.glassmere.college_yard_glasswork_workshop","atName":"College yard glasswork workshop","focus":null,"missed":[]}
**State:** loc.glassmere.college_yard_glasswork_workshop (College yard glasswork workshop < Glassmere) → loc.glassmere.college_yard_glasswork_workshop (College yard glasswork workshop < Glassmere); d0 11:30 → d0 12:30; gold 46 hp 85 xp 0 lvl 1 → gold 46 hp 85 xp 0 lvl 1; present ["Tessaly[npc.tessaly]","Emory[npc.emory]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I pocket the coin and thank Tessaly, then head back down toward the covered market with Emory to look at the stalls before the farmers pack up.
*intent:* Visit the covered market

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the covered market"},"relation":null,"mark":null,"after":null,"guide":"npc.emory","alone":false,"quote":"then head back down toward the covered market with Emory to look at the stalls before the farmers pack up"}]]
**Engine lines to narrator:** 1. GOES — to find the covered market, here in Glassmere: where the story shows him get there, he is there; nothing else is booked for the way. Only with Emory leading him: if Emory does not go with him in this reply, he stays at College yard glasswork workshop.

**Narrator:** Emory washed his hands as told, grabbed a last heel of bread off the trestle, and walked out with him into the yard while Tessaly went back to her manifest.

"Said your goodbyes better than most," Emory said around the bread. "She remembers people who don't fumble the crates. That's worth more than the coin, in this city."

The way down was downhill all the way, streets widening as the college smell of kiln and straw gave over to frying oil, horse and river mud. Emory led without asking, cutting once through a passage between two laundry yards where the cobbles were green with damp, and came out where the noise thickened.

The covered market ran long and low under dark beams, stalls in two rows with the farmers' carts drawn up at the open ends. Midday had already thinned it: the good vegetables were picked over, a woman was selling the last of her soft cheese at half price, and two men were arguing over the price of a pen of geese with the resigned air of a dispute that had lasted since dawn. The smell was straw, animal dung, roast hazelnuts and something frying with onions in it. Under the lantern-hung rafters the light came down dusty and gold.

Emory walked the middle aisle like a man doing his rounds, nodding at a fruit stall whose owner ignored him.

"Farmers mostly pack by the time the bell rings once," he said. "Whatever's left goes cheap or goes on the cart. Glassmere's good for that — nobody lets food sit." He stopped at a stall where a woman was bundling late plums into a basket. "You want a look around, or were you wanting anything particular? I'm in no hurry. Well. I'm always in no hurry, that's the trouble with portering."

A buyer in academy blue moved down the far row with a notebook, checking off stallholders one by one, and the plum seller watched him come with her basket held tight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.covered_market (site, parent loc.glassmere) · entity.updated {"id":"npc.emory","set":{"at":"loc.glassmere.college_yard_glasswork_workshop"}} · moved → loc.glassmere.covered_market · time +15 (travel) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":765,"text":"Covered Market: {pc}: \"I pocket the coin and thank Tessaly, then head back down toward the covered market with Emory to look at the stalls before the farmers… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2189,"repaired":false,"deltas":1,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.glassmere.covered_market","atName":"Covered Market","focus":null,"missed":[]}
**State:** loc.glassmere.college_yard_glasswork_workshop (College yard glasswork workshop < Glassmere) → loc.glassmere.covered_market (Covered Market < Glassmere); d0 12:30 → d0 12:45; gold 46 hp 85 xp 0 lvl 1 → gold 46 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** "Let's browse a bit," I say to Emory, and stop at a stall selling tinned whetstones and knives to ask the price of a whetstone.
*intent:* Browse the market stalls and ask about a whetstone

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The stall was a long plank table under the second row's rafters, laid out with a tinker's idea of order: knives by size, rolls of oiled leather, and tin-top boxes of whetstones, the lids propped open so a customer could rub a thumb across the grit. The seller was a lean old man with burnt-looking forearms and a Smith's Row apron, working a burr off a skinning knife with a cloth while he waited.

"Which one?" he said, when Alaric's hand stopped over the boxes. He set the knife down. "The grey grit's four gold — that's a coarse one, for reshaping an edge when somebody's had at it with a rock. The brown's fine grit, three, that's your every-day stone, keeps an edge true. And there's the little pocket one—" he flipped open a third box, no bigger than a bar of soap, stone worn smooth from somebody else's years— "two gold, and I won't lie, it's been used. Works as good as new. Stone doesn't wear out, only the corners of it."

Down the aisle, a cart wheel squealed past; the goose dispute was being settled with coins and ill grace. Emory was some stalls off, leaning on the fruit seller's table with his heel up on a rail, still talking at her whether she answered or not.

The old man turned the skinning knife over once more on his cloth. "You've a blade on you looks like it could want one," he said, nodding at the longsword's hilt. "Starter steel, that. Soft-ish. A fine grit and ten minutes a week, it'll serve you years longer than it would careless."

He named the price again, open-handed over the boxes, and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t26.2","seller":"npc.sellerwhetstones","at":"loc.glassmere.covered_market","status":"open","canon":false,"turn":13,"lines":[{"id":"l1","what":"coarse grey grit whetstone","kind":"goods","service":nu…
**World events:** scene.entered {"id":"npc.emory","band":null} · entity.updated {"id":"npc.emory","set":{"at":"loc.glassmere.covered_market"}} · entity+ npc.sellerwhetstones seller lean old man with burnt forearms and a s · scene.entered {"id":"npc.sellerwhetstones","band":null} · fact.asserted {"fact":{"id":"f.npc_sellerwhetstones.occupation.efa988c6.t13","s":"npc.sellerwhetstones","p":"occupation","o":"seller","since":{"turn":13,"minute":765},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · knowledge.gained {"who":"npc.sellerwhetstones","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":765} · memory.recorded {"memory":{"id":"m.t13.seen.npc.sellerwhetstones","turn":13,"minute":765,"text":"first saw {pc} at Covered Market","who":["npc.sellerwhetstones","pc"],"witnesses":["npc.sellerwhetstones"],"seen":["npc.sellerwhetstones"],… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":765,"text":"Covered Market: {pc}: \"\"Let's browse a bit,\" I say to Emory, and stop at a stall selling tinned whetstones and knives to ask the price of a whetstone.\"","… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2824,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.covered_market","atName":"Covered Market","focus":null,"missed":[]}
**State:** loc.glassmere.covered_market (Covered Market < Glassmere) → loc.glassmere.covered_market (Covered Market < Glassmere); d0 12:45 → d0 12:45; gold 46 hp 85 xp 0 lvl 1 → gold 46 hp 85 xp 0 lvl 1; present ["Emory[npc.emory]","seller[npc.sellerwhetstones]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I take the brown fine-grit whetstone for three gold and pay the seller.
*intent:* Buy the three-gold fine whetstone

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t26.2","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":3,"price_evidence":{"basis":"total","quote":"for three gold"},"quote":"I take the brown fine-grit whetstone for three gold and pay the seller."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — fine brown grit whetstone for 3 gold; he pays the seller.

**Narrator:** "Three gold, then." The old man counted it into his apron pocket, took the brown stone from its box, and held it out across the table with the cloth. "There. No box for you — the box is four more, and a stone doesn't care about rain."

It was heavier than it looked, a smooth bar with a thumb-worn groove down one face, and it smelt faintly of old oil. He wiped the groove with his cloth before handing it over, out of habit rather than need.

"That groove's good for the point where the blade turns," he said. "Lie the flat against it, pull toward the edge, never away. Ten, fifteen strokes a side. You'll hear when it's right — the noise goes from a scrape to a hiss."

He picked his skinning knife back up and turned to it again, the conversation closed as far as he was concerned.

Emory had drifted back down the aisle by then, a bag of soft plums from the fruit seller's basket in one hand. He looked at the whetstone without any interest in it at all.

"That's Dagget's stall, that is. You got a fair price." He held out the bag. "Plum? She wanted them gone. Careful, they're the ones that are soft all the way through."

The market had shifted around them while Alaric was at the table: the academy-blue buyer had come and gone from the far row, the goose pen was being loaded up on a cart, and a boy was moving down the aisle with a bucket of sand, dousing the one lantern that was still lit under the rafters. The afternoon sun found the gaps in the covered roof instead, and lit the dust sideways.

"There's a smith's row on the way back toward the river," Emory said, sorting through the plums. "If you wanted an armorer's look at that thing, or boots, or anything. I'm not saying you need it. I'm saying I know the way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t26.2","lines":["l2"],"gold":3,"seller":"npc.sellerwhetstones"} · coin pc -3 · object.created {"object":{"id":"obj.t27.fine_brown_grit_whetstone","name":"fine brown grit whetstone","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"sour… · offer.closed {"id":"offer.t26.2","status":"accepted","lines":["l2"]}
**World events:** time +5 (narration) · fact.asserted {"fact":{"id":"f.t14.m28.d2.1","s":"npc.sellerwhetstones","p":"stall","o":"Dagget's stall on Smith's Row","since":{"turn":14,"minute":770},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · place+ loc.glassmere.smiths_row (district, parent loc.glassmere) · place.updated {"id":"loc.glassmere.smiths_row","set":{},"report":{"by":"npc.emory","how":"told","where":"on the way back toward the river; armorer and boots there","turn":14,"minute":770}} · memory.recorded {"memory":{"id":"m.t14.m28.d4_2.1","turn":14,"minute":770,"text":"Emory confirmed {pc} got a fair price at Dagget's stall and pointed him to Smith's Row for an armorer's look, boots, or anything.","who":["npc.emory"],"wi… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":770,"text":"Covered Market: {pc}: \"I take the brown fine-grit whetstone for three gold and pay the seller.\"","who":["pc"],"about":["npc.emory","npc.sellerwhetstones"],"… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3199,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.covered_market","atName":"Covered Market","focus":null,"missed":[]}
**State:** loc.glassmere.covered_market (Covered Market < Glassmere) → loc.glassmere.covered_market (Covered Market < Glassmere); d0 12:45 → d0 12:50; gold 46 hp 85 xp 0 lvl 1 → gold 43 hp 85 xp 0 lvl 1; present ["Emory[npc.emory]","seller[npc.sellerwhetstones]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I take a plum and nod. "Smith's Row sounds right — lead on, Emory. My boots have seen better miles too."
*intent:* Head to the smith's row with Emory to look at armor or boot repairs

**Plan:** [[{"seq":1,"type":"take","object":{"new":"plum"},"qty":1,"quote":"I take a plum"},{"seq":2,"type":"go","to":"loc.glassmere.smiths_row","relation":null,"mark":null,"after":null,"guide":"npc.emory","alone":false,"quote":"Smith's Row sounds right — lead on, Emory."}]]
**Engine lines to narrator:** 1. TAKES — plum, if it is there (the story decides whether he gets it). / 2. GOES — to Smith's Row: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Emory leading him: if Emory does not go with him in this reply, he stays at Covered Market.

**Narrator:** The plum came out of the bag warm and gave at the first bite, sweet all the way through like Emory said. Alaric ate it in four bites and Emory nodded as if that settled something, and led him out the market's far end into a street of cart traffic and drying shirts.

"Boots first or armor first?" Emory said, weaving between a handcart and a woman with a bolt of canvas on her shoulder. "It makes a difference. If you talk boots with a man who wants to sell you armor, you'll end up with armor."

They came down past a dye-house, its stink sharp and mineral, and the river showed at the ends of side alleys, grey-green and busy with barges. Halfway down that stretch, the strangeness happened: a shopfront with a dark green door and a brass seal on it had a sound coming through the wood — a long, steady note like a wet finger on glass, low enough that Alaric felt it in his back teeth rather than heard it. A dray horse standing outside it had its ears flat. The seal on the door pulsed faintly, dull green to bright, dull to bright, in time with the note. Emory walked past it without a glance, the way a man walks past a clock striking.

Then the street opened out and the noise changed — hammer on iron, always the same beat, layered off both sides.

Smith's Row ran level with the river, two ranks of forges with their fronts open to the air, awnings back, sparks drifting like slow orange snow. Barrow-loads of charcoal, buckets of hiss and steam, apprentices carrying stock with tongs and pads. Somewhere a boot-maker's shopfront sat among the smiths, its window full of boots and harness, leather instead of iron. One of the forges nearest the market end had a rack of longswords and half-armors out front, and a broad woman in a leather apron was working a buckle there, sleeveless despite the time of year, arms burn-scarred to the elbow.

She glanced up as they came level with her front, took the measure of Alaric in one look — boots, blade, the lot — and went back to her buckle without saying anything yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t30.plum","name":"plum","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":15,"how":"taken"}}}
**World events:** entity.updated {"id":"npc.sellerwhetstones","set":{"at":"loc.glassmere.covered_market"}} · moved → loc.glassmere.smiths_row · place.updated {"id":"loc.glassmere.smiths_row","set":{"known":"visited","visited":{"turn":15,"minute":770}}} · time +15 (travel) · place+ loc.glassmere.boot_makers_shopfront_among_the_smiths (site, parent loc.glassmere) · moved → loc.glassmere.boot_makers_shopfront_among_the_smiths · time +15 (travel) · entity+ npc.smithsrow_armorer smith broad woman in a leather apron, burn-sca · scene.entered {"id":"npc.smithsrow_armorer","band":null} · entity.updated {"id":"npc.smithsrow_armorer","set":{"home":"loc.glassmere.boot_makers_shopfront_among_the_smiths"}} · fact.asserted {"fact":{"id":"f.npc_smithsrow_armorer.occupation.66a5744c.t15","s":"npc.smithsrow_armorer","p":"occupation","o":"smith","since":{"turn":15,"minute":800},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · thread.set {"thread":{"id":"thread.t15.1","text":"Shopfront with a dark green door and brass seal on the way to Smith's Row gives off a long steady note felt in the teeth; its seal pulses dull-green to bright in time, and a dray ho… · knowledge.gained {"who":"npc.smithsrow_armorer","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":15,"minute":800} · memory.recorded {"memory":{"id":"m.t15.seen.npc.smithsrow_armorer","turn":15,"minute":800,"text":"first saw {pc} at Boot-maker's shopfront among the smiths","who":["npc.smithsrow_armorer","pc"],"witness…
**Turn end:** {"at":"loc.glassmere.boot_makers_shopfront_among_the_smiths","atName":"Boot-maker's shopfront among the smiths","focus":null,"missed":[]}
**State:** loc.glassmere.covered_market (Covered Market < Glassmere) → loc.glassmere.boot_makers_shopfront_among_the_smiths (Boot-maker's shopfront among the smiths < Glassmere); d0 12:50 → d0 13:20; gold 43 hp 85 xp 0 lvl 1 → gold 43 hp 85 xp 0 lvl 1; present ["smith[npc.smithsrow_armorer home loc.glassmere.boot_makers_shopfront_among_the_smiths]"]
**Player's next observation:** HUD places me at the boot-maker's shopfront among the smiths, not the forge with the sword rack; the odd humming green door on the way here is noted but unexplained.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I step up to the boot-maker's shopfront and ask the smith or the shopkeeper what it would cost to have the soles and stitching of my boots seen to.
*intent:* Ask the boot-maker about repairing my boots

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the boot-maker's shopfront"},"relation":"approach","quote":"I step up to the boot-maker's shopfront"}]]
**Engine lines to narrator:** 1. MOVES — to the boot-maker's shopfront, within Boot-maker's shopfront among the smiths: he stays at Boot-maker's shopfront among the smiths; no other place is reached by this step.

**Narrator:** The boot-maker's shopfront was open-fronted like the forges, but cooler — the smell of wax and cut leather instead of smoke. Inside, among the lasts and peg-boxes, an old man with round shoulders and a cord stitched to his apron for cutting thong looked up from a half-soled boot clamped in his iron.

Alaric asked his price.

The old man turned the boot on its last toward the light, squinted, then put out a hand for Alaric's boot instead — an unspoken ask, so Alaric put a foot up on the low sill. The old man thumbed the sole edge, pulled the toe gently upward, and grunted.

"Soles both, and the stitching's gone brittle at the instep. It's good leather under that, mind. An hour's work, and I'd do it while you wait." He let the foot down again. "One gold the pair of them, soles and restitching. If it was resoling as well as re-stitching I'd say two, but it's not, and I won't charge you as if it were."

At the forge across the way, the broad smith in the leather apron had come out to lean a new-forged longsword against her rack, and she caught the tail of it.

"Harsk does honest work," she called over, jerking her chin at the old man. "If he tells you an hour, it's an hour." She wiped her hands on her apron and looked at Alaric a moment longer, blade and boots and all. "And when your boots are seen to, you're welcome to bring that sword by. Starter steel, that. I'll tell you what it's worth keeping and what it isn't, and it costs nothing to hear it."

She went back inside without waiting on an answer, the hammer noise swallowing her up.

Harsk was already clearing a spot on his bench and reaching for his awl, the question of Alaric's gold still hanging open between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t32.3","seller":"npc.harsk","at":"loc.glassmere.boot_makers_shopfront_among_the_smiths","status":"open","canon":false,"turn":16,"lines":[{"id":"l1","what":"soles and restitching of Alaric's boots, d…
**World events:** REJECTED memory:schema  · entity+ npc.harsk Harsk · scene.entered {"id":"npc.harsk","band":null} · fact.asserted {"fact":{"id":"f.npc_harsk.occupation.26d5465e.t16","s":"npc.harsk","p":"occupation","o":"boot-maker","since":{"turn":16,"minute":800},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · fact.asserted {"fact":{"id":"f.t16.m32.d3_2.1","s":"npc.harsk","p":"offered","o":"a free opinion on Alaric's starter longsword — no, that was the armorer","since":{"turn":16,"minute":800},"until":null,"visibility":"public","importance… · REJECTED offer:offer  · time +5 (narration) · knowledge.gained {"who":"npc.harsk","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":805} · memory.recorded {"memory":{"id":"m.t16.seen.npc.harsk","turn":16,"minute":805,"text":"first saw {pc} at Boot-maker's shopfront among the smiths","who":["npc.harsk","pc"],"witnesses":["npc.harsk"],"seen":["npc.harsk"],"location":"loc.gla… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":805,"text":"Boot-maker's shopfront among the smiths: {pc}: \"I step up to the boot-maker's shopfront and ask the smith or the shopkeeper what it would cost to have the so… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract…
**Corrections:** ["No price was recorded for appraisal of his starter longsword: what (the reply's words do not carry this price (no_amount)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the smith named no binding total for appraisal of his starter longsword: what's worth keeping and what isn't. If the smith means to sell them, the smith says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.glassmere.boot_makers_shopfront_among_the_smiths","atName":"Boot-maker's shopfront among the smiths","focus":null,"missed":[]}
**State:** loc.glassmere.boot_makers_shopfront_among_the_smiths (Boot-maker's shopfront among the smiths < Glassmere) → loc.glassmere.boot_makers_shopfront_among_the_smiths (Boot-maker's shopfront among the smiths < Glassmere); d0 13:20 → d0 13:25; gold 43 hp 85 xp 0 lvl 1 → gold 43 hp 85 xp 0 lvl 1; present ["smith[npc.smithsrow_armorer home loc.glassmere.boot_makers_shopfront_among_the_smiths]","Harsk[npc.harsk]"]
**Player's next observation:** ENGINE RESULT shows a PRICE OPEN for the smith's sword appraisal — no binding total was named, so nothing was bought there.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "One gold for the pair, done," I say, and hand Harsk the coin, leaving the boots with him for the hour while I wait on the bench.
*intent:* Pay Harsk for the boot repair

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t32.3","lines":["l1"],"qty":null,"party_words":"Harsk","agreed_gold":1,"price_evidence":{"basis":"total","quote":"One gold for the pair"},"quote":"\"One gold for the pair, done,\" I say, and hand Harsk the coin"},{"seq":2,"type":"activity","kind":"wait","what":"on the bench while Harsk works on the boots","minutes":60,"until":null,"quote":"leaving the boots with him for the hour while I wait on the bench"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — soles and restitching of Alaric's boots, done while he waits for 1 gold; he pays Harsk. / 2. WAITS on the bench while Harsk works on the boots for 60 minutes — resolved by the engine: 60 minutes pass; it is now Day 1, 14:25 (afternoon). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Harsk took the gold, bit it out of old habit, and dropped it into a drawer that ran the length of his bench. "Off with them, then, and mind the floor boards, they're cold."

So Alaric sat on the bench by the window in his stockinged feet, plum finished, boots in Harsk's hands, and the hour passed the way Smith's Row passes an hour. Harsk worked with a rhythm of awl and twine and little grunt of effort, and around him the row went on its own business. An apprentice crossed the street with a pig of iron on a handbarrow, resting it twice. A customer argued prices with the far forge and lost. Somewhere up the row a bell struck the half-hour, and the smith with the burn-scarred arms sang out something to her hammer-man that got a laugh. The green-sealed door's low note carried down the street now and again when the wind shifted, and every working horse that stopped outside it stood there rolling its eyes until led away.

Harsk talked while he worked, not expecting answers. The row had been smiths since before the walls went up, he said, because the river let the coal barges come right to the end of the lane. His father had been a boot-maker, and his father before him, and none of them had ever once made a boot for a Mage, because Mages, he said, rode everywhere like sensible people.

Twice he turned a sole up to the light and pressed his thumbnail along the stitching, and the second time he nodded at whatever he saw there.

Then he cut the twine, slapped the two boots together to knock the dust off, and set them on the sill in front of Alaric, toes first.

"There. Soles are tight as the day they were cut and the instep's restitched through the welt, not just the top row, which is where the last man cheaped out." He wiped his hands on the thong-cord apron. "Try them warm. They'll remember your feet for a day or two and then they'll be better than they were."

The smith across the way had come out again to lean on her rack, arms folded, watching the boot-maker's front with the patience of someone whose own work was at the furnace and could wait.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t32.3","lines":["l1"],"gold":1,"seller":"npc.harsk"} · coin pc -1 · service.granted {"service":"other","what":"soles and restitching of Alaric's boots, done while he waits","by":"npc.harsk","at":"loc.glassmere.boot_makers_shopfront_among_the_smiths","turn":17,"offer":"offer.t32.3","line":"l1"} · offer.closed {"id":"offer.t32.3","status":"accepted"}
**World events:** time +60 (wait) · thread.set {"thread":{"id":"thread.t15.1","text":"The green-sealed door's low note carries down the street when the wind shifts, and every working horse that stops outside it stands rolling its eyes until led away","kind":"sign","s… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":865,"text":"Boot-maker's shopfront among the smiths: {pc}: \"\"One gold for the pair, done,\" I say, and hand Harsk the coin, leaving the boots with him for the hour whil… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3423,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.boot_makers_shopfront_among_the_smiths","atName":"Boot-maker's shopfront among the smiths","focus":null,"missed":[]}
**State:** loc.glassmere.boot_makers_shopfront_among_the_smiths (Boot-maker's shopfront among the smiths < Glassmere) → loc.glassmere.boot_makers_shopfront_among_the_smiths (Boot-maker's shopfront among the smiths < Glassmere); d0 13:25 → d0 14:25; gold 43 hp 85 xp 0 lvl 1 → gold 42 hp 85 xp 0 lvl 1; present ["smith[npc.smithsrow_armorer home loc.glassmere.boot_makers_shopfront_among_the_smiths]","Harsk[npc.harsk]"]
**Player's next observation:** —

