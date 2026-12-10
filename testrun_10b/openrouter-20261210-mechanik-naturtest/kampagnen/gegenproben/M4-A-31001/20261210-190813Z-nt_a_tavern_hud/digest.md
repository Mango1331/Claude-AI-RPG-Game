# Digest 20261210-190813Z-nt_a_tavern_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*HUD:* {"steps":[],"looks":[{"hud":["choice=Warrior"],"steps":[{"step":"choice=Warrior","ok":false,"problem":"no such control on the screen"}],"note":"\"choice\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Select Warrior in the creation menu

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
**Player (via text):** I take Heavy Slash and Guard as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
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
**Player (via text):** I walk into Glassmere and look for an inn or tavern where I can get a room and something to eat.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter town and find an inn

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere","relation":"search","quote":"I walk into Glassmere and look for an inn or tavern where I can get a room and something to eat"}]]
**Engine lines to narrator:** 1. FINDS — Glassmere (city) has: inns and taverns (meals, rooms). Open now: signs, open fronts and a question or two find them; no check. Show the trades he can see or is pointed to as places he may go; he may stop and choose, or go into a business that is open; nothing is bought, sold, priced or handed over yet; a sale is his own next action.

**Narrator:** The road crested and Glassmere spread out below: slate roofs going grey to green down the hill, the observatory dome pale above the water at the city's heart, light already glancing off the glasshouses clustered along the eastern wall. Wagons and carts had packed the gate, mostly charcoal and fish by the smell, and Alaric waited his turn behind a drover swearing at two sheep with the patience of a man who had done it every morning of his life. The gateman glanced at the sword on his hip, saw the plain scabbard and starter steel, and waved him through without a word.

Inside, the streets were thick with morning. Bakers' fronts stood open with steam rolling out. A smith two doors down rang on iron while a boy held the bellows. Farther along, a painted board showed a hunter's crossbow and antlers; near a lane mouth, a hanging sign of three lens shapes marked what was probably an arcane supply shop, its door sealed with a wax stamp the size of a man's palm. An old woman with a basket pointed him downhill without being asked twice: "Inns? Below the mere, love. The Lens and Ladle is the cheap one — try the Weighing Glass if your purse is heavy." She went on before he could answer.

He found the Lens and Ladle easily enough, a long low building on the waterfront street, lantern poles outside bare and sooty, the door propped with a brick. Through it came the smell of fried onions and the sound of a woman scolding someone about eggs.

Behind him, in the shadow of the awning of a chandler's shop a few steps back up the street, a man had a woman by the wrist.

"You put it back," the man said. His voice carried, flat and furious rather than loud. "I watched you do it. Thumb over the marking, right when I set my purse down."

"I never touched your purse." The woman's voice was steadier than her hand, which shook. "Let go of me. Drav, let go — people are looking."

"Let them look." He raised her wrist higher. A chandler's apprentice froze mid-delivery, a coil of rope in both arms. A second man in an oilcloth coat, who had been haggling over lamp oil at the shop door, had turned and now stood watching with his arms crossed, saying nothing.

The man was still holding on to her,…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +10 (asking around) · moved → loc.glassmere · time +15 (travel) · place+ loc.glassmere.lens_and_ladle (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.lens_and_ladle","set":{},"report":{"by":null,"how":"seen","where":"a long low building on the waterfront street, the cheap inn by the mere","turn":3,"minute":565}} · place+ loc.glassmere.weighing_glass (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.weighing_glass","set":{},"report":{"by":null,"how":"told","where":"an inn below the mere for a heavy purse","turn":3,"minute":565}} · entity+ npc.drav Drav · scene.entered {"id":"npc.drav","band":null} · fact.asserted {"fact":{"id":"f.npc_drav.occupation.5b4612a4.t3","s":"npc.drav","p":"occupation","o":"man","since":{"turn":3,"minute":565},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","m… · entity+ npc.peraccused_woman woman accused of marking theft; voice steadier per… · scene.entered {"id":"npc.peraccused_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_peraccused_woman.occupation.c8402c1f.t3","s":"npc.peraccused_woman","p":"occupation","o":"woman","since":{"turn":3,"minute":565},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · thread.set {"thread":{"id":"thread.t3.1","text":"Drav accuses the woman of slipping a mark over his purse; she denies it while he holds her wrist in the street","kind":"threat","status":"open","since":{"turn":3,"minute":565},"updat… · sce…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere (Glassmere < Caelreth); d0 09:00 → d0 09:25; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I step into the crowd and speak up: "Drav, isn't it? Gripping her wrist won't get your purse back. If you really think she took it, let's check her pockets in front of everyone — that settles it fair."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* De-escalate the purse accusation and get to the inn afterwards

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"into the crowd"},"quote":"I step into the crowd"}]]
**Engine lines to narrator:** 1. MOVES — to into the crowd, within Glassmere: he stays at Glassmere; no other place is reached by this step.

**Narrator:** The crowd gave way a little as Alaric pushed in, and his words landed in the middle of it like a dropped plate. Several heads turned. The chandler's apprentice shifted his rope and did not leave.

Drav's eyes came around slowly. He was older than the fury had suggested, forty-odd, with a dock-burned face and fingers stained with tar, and he looked Alaric over once — the plain armor, the plain sword — before answering.

"Fair." He said the word like he was tasting spoiled meat. "Fair, he says. You her man? No. Never seen you." He did not let go of the wrist. "I know this woman. Or I know her kind. She's marked me before, down at the fish quay, and I was too soft to make it worth her while."

"You're wrong," the woman said. Her eyes were on Alaric now, quick and measuring. "But check. Check everything, his too, if he likes. I've nothing."

"She'd say that," Drav said.

"Then you've nothing to lose by it." She held out her free hand, palm up, and turned it over, fingers spread, the small gesture of a conjurer inviting inspection. "Look. Front, back, sleeves, everything. If you find the mark on me, I'll walk with you to the watch house myself and say nothing at my trial. If you don't, you let go of my wrist and you say plain, loud, that I'm clean."

Somebody in the crowd said, "Go on, Drav, tip her pockets," and someone else said, quieter, "or tip your own, why not, if it's fair."

Drav's jaw worked. The tar-stained fingers flexed around her wrist, and his eyes went from the woman to Alaric and stayed there.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t4.m8.d1.1","s":"npc.drav","p":"claims","o":"the woman has marked him before at the fish quay","since":{"turn":4,"minute":565},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t3.1","text":"The woman offers a public search: if the mark is found on her she will walk to the watch house and say nothing at her trial; if not, Drav must let go and declare her clean.","kind":"… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":565,"text":"Glassmere: {pc}: \"I step into the crowd and speak up: \"Drav, isn't it? Gripping her wrist won't get your purse back. If you really think she took it, let's che… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2023,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:25 → d0 09:25; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** "You heard her, Drav — she'll tip everything for the whole street to see. If she's clean, you say so loud and let her wrist go. Do we search or not?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Press Drav to accept the public search and settle the accusation

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Aye, we search," Drav said, and something in the crowd murmured, because the fury had gone out of his voice and left only a man in front of a lot of neighbors. "Go on then, since you're so keen on fair."

The woman pulled her wrist free herself the moment his grip loosened, more a slide than a tug, and then did it all in front of them: shawl off and shaken, turned inside out; the ties of her skirt pocket pulled loose and dumped onto her flat palm — three coppers, a bit of string, a bent tin whistle; sleeve cuffs turned back one, then the other; even her shoes, one foot at a time, a hand on the chandler's post for balance while half the street watched.

"Her bodice too," said a fishwife with her arms folded.

"You first," said the woman, not looking at her, and shook the last fold of the shawl anyway.

Nothing. Nothing, and nothing, and the little pile of coppers and string sat there in her palm for everyone to count.

"Well," she said, and held her hand out flat toward Drav. "You saw it. All of you saw it."

The silence had a texture to it now. The apprentice with the rope was grinning. The fishwife said, "Tip your own pockets next, Drav, that's fair too," and got a laugh from three people, and Drav's tar-stained hands curled and straightened at his sides.

He looked at the woman's palm. Then, just for a blink, past her shoulder — down the awning, where the man in the oilcloth coat had been standing by the lamp-oil cask with his arms crossed.

The cask stood alone now. The coat was already three carts down the street, walking, unhurried, one hand doing something small at the front of it.

Drav saw it too. His face went through two things in a second, and the second one was ugly.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t5.m10.d1.1","s":"npc.peraccused_woman","p":"searched_clean","o":"public search found no mark on her","since":{"turn":5,"minute":565},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · entity+ npc.suspect suspect man in an oilcloth coat, seen by the lam n… · fact.asserted {"fact":{"id":"f.npc_suspect.occupation.32b3e376.t5","s":"npc.suspect","p":"occupation","o":"suspect","since":{"turn":5,"minute":565},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · fact.asserted {"fact":{"id":"f.t5.m10.d3_2.1","s":"npc.suspect","p":"leaving","o":"walked away from the cask as the search cleared the woman","since":{"turn":5,"minute":565},"until":null,"visibility":"public","importance":0.5,"hard":f… · thread.set {"thread":{"id":"thread.t3.1","text":"The woman offers a public search: if the mark is found on her she will walk to the watch house and say nothing at her trial; if not, Drav must let go and declare her clean.","kind":"… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Glassmere: {pc}: \"\"You heard her, Drav — she'll tip everything for the whole street to see. If she's clean, you say so loud and let her wrist go. Do we search… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:25 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "Drav — your coat-man's walking off with something at his front. If my money's anywhere, it's in his pockets." I point down the street and start after the oilcloth coat.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Chase the real pickpocket

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the oilcloth coat, walking down the street"},"quote":"I point down the street and start after the oilcloth coat"}]]
**Engine lines to narrator:** 1. MOVES — to the oilcloth coat, walking down the street, within Glassmere: he stays at Glassmere; no other place is reached by this step.

**Narrator:** The street let him through in ones and twos, past a handcart of eels and a woman hauling a basket of kindling, and the oilcloth coat was easy to keep in sight: unhurried, weaving, one hand held at the front of the coat as if buttoning against the morning chill.

The hand stopped buttoning when the fourth or fifth head turned after Alaric.

The man glanced back once, no hurry at all, and took stock the way a man takes stock of weather. Then he stepped off the middle of the street, between a cooper's shutters and a stack of empty herring barrels, and put the barrels at his back.

Up close he was younger than the coat suggested, early thirties, sandy-haired, a chandler's splatter of wax spots on one sleeve — the lamp-oil haggler, of course, the same man from the cask. His other hand was out of sight now, behind the barrel stack, and his voice when it came was light and pleasant, the voice of a man greeting a neighbor.

"You want something, friend? Only you're walking fast at a man who owes you nothing." The hand stayed behind the barrels. Twenty feet back down the street, the crowd had not dispersed; it had moved — Drav was coming, at a walk that wasn't slow, and the woman with the shawl was beside him, and neither of them was looking at the other anymore.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.coatman lamp-oil haggler early thirties sandy-haired oilcl… · scene.entered {"id":"npc.coatman","band":null} · fact.asserted {"fact":{"id":"f.npc_coatman.occupation.31e765c6.t6","s":"npc.coatman","p":"occupation","o":"lamp-oil haggler","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · scene.position {"id":"npc.coatman","band":"ENGAGED","cover":"partial"} · scene.position {"id":"npc.drav","band":"SHORT","cover":"none"} · scene.position {"id":"npc.peraccused_woman","band":"SHORT","cover":"none"} · knowledge.gained {"who":"npc.coatman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":6,"minute":570} · memory.recorded {"memory":{"id":"m.t6.seen.npc.coatman","turn":6,"minute":570,"text":"first saw {pc} at Glassmere","who":["npc.coatman","pc"],"witnesses":["npc.coatman"],"seen":["npc.coatman"],"location":"loc.glassmere","place":"Glassme… · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Glassmere: {pc}: \"\"Drav — your coat-man's walking off with something at his front. If my money's anywhere, it's in his pockets.\" I point down the street and … · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":18…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]","lamp-oil haggler[npc.coatman]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** "Purse, friend. Tip your coat right now and we'll call it Drav's confusion and nothing worse — the whole street's watching you either way." I keep my eyes on the hand behind the barrels.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Confront the haggler and demand the purse without starting a brawl

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "The whole street's watching," the man agreed, pleasant as milk. "That's just it. Whole street's watching a man tip his own coat because a stranger says so." He did not move the hand from behind the barrels. "And what if it's empty, friend? What then? Someone pats me on the head and we all go home?"

Down the street the crowd was arriving around them in a loose half-ring. Drav came up first, breathing through his nose, and the woman with the shawl stopped a step behind him.

"That's the one," Drav said, flat, pointing with two tar-black fingers. "Stood at the oil cask the whole time. Never haggled a drop of oil off me either, and he swore he wanted a bargain."

"I did want a bargain," the haggler said mildly. "I wanted several. You priced your oil like it was blessed by a bishop, so I kept walking. That's my crime." But a muscle moved in his jaw, once, and the wax-spotted sleeve shifted.

The woman had come around the ring's edge, and she was not looking at the haggler at all. She was looking at Drav's belt, at the empty purse-loop there, and her voice when she spoke was low and quick.

"Drav. The fish quay. You said I marked you there — how'd it feel? A tug, or a bump? Because a man standing at your shoulder bumps you, and a woman across the counter gets blamed for it."

Drav went still. The crowd made a low sound, the sound of forty people doing arithmetic at once.

The haggler's hand came out from behind the barrels.

Empty. He spread the fingers, turned the palm, and did it slowly, for the ring to see. "Satisfied? Now, unless somebody's got coin to pay me for the insult—" He started to shrug the coat straight, and the coat did not hang right. Everyone in the front row saw it. The left side swung heavy, low, and a corner of something dark and cracked leather showed for half a blink at the hem before he got the fabric smoothed with his flat hand.

Nobody in the ring said a word. Drav's fists came up off his belt.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t14.heavy_lump_in_the_hagglers_coat","name":"heavy lump in the haggler's coat","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.coatman"},"marks":[],"for_quests":[…
**World events:** fact.asserted {"fact":{"id":"f.t7.m14.d1.1","s":"npc.drav","p":"identifies","o":"the lamp-oil haggler as the man who stood at the oil cask and never haggled","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importan… · fact.asserted {"fact":{"id":"f.t7.m14.d2_2.1","s":"npc.peraccused_woman","p":"challenges","o":"Drav's account: a bump by a man at his shoulder, not her mark, could have taken the purse","since":{"turn":7,"minute":570},"until":null,"vi… · fact.asserted {"fact":{"id":"f.t7.m14.d3_3.1","s":"npc.coatman","p":"shows","o":"empty hands from behind the barrels, slowly, for the crowd","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":fa… · scene.position {"id":"npc.drav","band":"SHORT","cover":"none"} · scene.position {"id":"npc.peraccused_woman","band":"SHORT","cover":"none"} · scene.awareness {"id":"npc.drav","level":"aware"} · scene.awareness {"id":"npc.peraccused_woman","level":"aware"} · scene.awareness {"id":"npc.coatman","level":"aware"} · fact.asserted {"fact":{"id":"f.t7.m14.d10_9.1","s":"crowd","p":"surrounds","o":"loose half-ring of about forty onlookers around the confrontation","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importance":0.5,"ha… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":570,"text":"Glassmere: {pc}: \"\"Purse, friend. Tip your coat right now and we'll call it Drav's confusion and nothing worse — the whole street's watching you either way.\…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]","lamp-oil haggler[npc.coatman]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** "Hold it, Drav — the coat's hanging heavy on the left. Lift the hem, friend, before someone lifts it for you. Drav's purse is worth more than your pride.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Point out the bulging coat and demand the purse be shown

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Hang heavy on the left," the haggler said, and smiled with it, though the smile sat crooked on his face. "The whole street's gone tailor on me. Next you'll be charging me for the fitting."

But he did not lift the hem. He took a half-step back instead, and the barrel stack took one shoulder, and his flat hand drifted down until it rested against the heavy side of the coat — resting, the way a man rests a hand where it does no good.

"Say it's mine," he said. "Go on. Say the purse is mine, found on me, and I'll say you're all liars, and then what? Forty of you saw nothing. You saw a coat hang crooked." His eyes moved along the front row, reading faces, and Drav's two tar-black fingers were already flexing.

"Or," the woman said, and her voice was quiet enough that the ring leaned in to hear it, "you lift the hem yourself, right now, and the whole thing was a stranger's confusion and a bad morning. That offer's worth more than the purse, friend. It's still on the table."

"It's not a purse," the haggler said.

Drav's head came around. "What did you say?"

"It's not—" The haggler's jaw worked. "It's a knife sheath. Oilcloth. It's my knife sheath, and I don't show a blade to a crowd on demand, and I'm done explaining my coat to—"

"He doesn't wear a knife," Drav said, turning to the ring, loud, flat. "He haggled at my cask for a quarter hour. I watched his hands. No belt, no sheath, nothing."

The front row closed a half-step without anyone ordering it. A boy slipped out of the ring entirely and went off at a run, someone's voice after him — "the watch, get the watch" — and the haggler's hand stopped resting.

It gripped.

The coat swung as he turned his shoulder into the barrels, toward the mouth of the alley between the cooper's and the chandler's yard, and for one full second nobody breathed. Drav started forward. The crowd surged. And the haggler stood there pinned to his own escape route by forty bodies and a street that had stopped pretending to be busy, breathing hard through his nose, the heavy side of the coat hanging low and still.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t8.m16.d1.1","s":"npc.coatman","p":"agenda","o":"flee toward the cooper-chandler alley with the hidden object","since":{"turn":8,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t8.m16.d2_2.1","s":"npc.coatman","p":"claims","o":"the heavy lump is his knife sheath in oilcloth, not a purse","since":{"turn":8,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":… · fact.asserted {"fact":{"id":"f.t8.m16.d3_3.1","s":"npc.drav","p":"claims","o":"the haggler wore no belt, sheath or blade while haggling at his cask","since":{"turn":8,"minute":570},"until":null,"visibility":"public","importance":0.5,"… · thread.set {"thread":{"id":"thread.t8.1","text":"the watch has been sent for and is coming to the scene","kind":"threat","status":"open","since":{"turn":8,"minute":570},"updated":{"turn":8,"minute":570},"source":{"kind":"narration"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t8.m16.d5_5.1","turn":8,"minute":570,"text":"trapped by the crowd, reading faces for escape","who":["npc.coatman"],"witnesses":["pc","npc.coatman"],"seen":["pc","npc.coatman"],"location":"loc.glassmere… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":570,"text":"Glassmere: {pc}: \"\"Hold it, Drav — the coat's hanging heavy on the left. Lift the hem, friend, before someone lifts it for you. Drav's purse is worth more tha… · pulse.outcome {"v":2,"turn":8…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]","lamp-oil haggler[npc.coatman]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I step sideways to the alley mouth and block it, arms loose. "Watch is already coming, friend. Hand the heavy end of that coat to Drav now, and it's a confusion and a bad morning — that offer's still worth more than a cell."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Block the escape route and press the haggler to surrender the purse before the watch arrives

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the alley mouth"},"quote":"I step sideways to the alley mouth and block it, arms loose"}]]
**Engine lines to narrator:** 1. MOVES — to the alley mouth, within Glassmere: he stays at Glassmere; no other place is reached by this step.

**Narrator:** The alley mouth was two steps wide and smelled of oak shavings and fish brine, and it put the barrels at Alaric's shoulder and the haggler's one road in front of him. The man read it the way he'd read the crowd — a flick of the eyes to the blocked gap, back to Alaric's face, and something in his breathing changed. Not softer. Cornered.

"A cell." He said it to the alley, then to the ring. "Hear him? Robbery and a cell for a man carrying his own—"

"You had no knife at my cask," Drav said. "Say where it came from, then."

The haggler's mouth opened and shut on nothing.

Boots, somewhere up the street — the crowd parting for two men in ash-grey coats with iron-tipped staves, walking, not running, the unhurried walk of men who knew the street would hold things for them. The front row turned at the sound, turned back, and the half-ring tightened by another step until Drav's shoulder was nearly at the haggler's chest.

"Last chance before they're here," the woman said, quick and low. "Hem. Now. They take a man's whole day for less than they take a runner's."

The haggler looked at Alaric — a long look, cool, the first one he'd paid anyone in the ring — and then at the grey coats coming, and his hand dropped from the heavy side of the coat to the hem. He lifted it, three inches, no more.

Drav's purse sat against his thigh, half in and half out of a deep inside pocket, tar-brown, buckle new, and a second thing under it that was not Drav's at all: a thin leather glove, a woman's, dark green, and the ring's low sound rose to a roar before the haggler let the hem fall back over both.

He was already moving. Shoulder down, straight at the alley, at Alaric —

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t18.dravs_tar_brown_purse","name":"Drav's tar-brown purse","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.coatman"},"marks":[],"for_quests":[],"source":{"turn":9… · object.created {"object":{"id":"obj.t18.womans_dark_green_leather_glove","name":"woman's dark green leather glove","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.coatman"},"marks":[],"for_quests":[…
**World events:** REJECTED person.new:collective_person  · REJECTED leave:world_rule  · fact.asserted {"fact":{"id":"f.t9.m18.d5_2.1","s":"npc.coatman","p":"revealed","o":"stolen goods: Drav's purse and a woman's dark green glove under his coat hem, seen by the ring","since":{"turn":9,"minute":570},"until":null,"visibili… · REJECTED hostile:envelope  · REJECTED intent:envelope  · REJECTED leave:world_rule  · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":570,"text":"Glassmere: {pc}: \"I step sideways to the alley mouth and block it, arms loose. \"Watch is already coming, friend. Hand the heavy end of that coat to Drav now, … · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2801,"repaired":false,"deltas":8,"rejected":5}
**Corrections:** ["the lamp-oil haggler did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]","lamp-oil haggler[npc.coatman]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: system)
**Player (via text):** I brace and catch him with a shoulder block — no weapon, just stop the runner so the watch can take him.
*HUD:* {"steps":[],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack","aim:npc.coatman"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Stop the haggler physically with a shoulder block

**System panels:** [SYSTEM // CLARIFY]
Which skill does Alaric use for "I brace and catch him with a shoulder block — no weapon, just stop the runner so"? (names brace)
Options: Basic Attack · Heavy Slash
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"npc.coatman","quote":"I brace and catch him with a shoulder block — no weapon, just stop the runner so the watch can take him."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which skill does Alaric use for "I brace and catch him with a shoulder block — no weapon, just stop the runner so"? (names brace)
Options: Basic Attack · Heavy Slash
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]","lamp-oil haggler[npc.coatman]"]
**Player's next observation:** The System asked which skill to use; selecting Basic Attack. HUD previously failed to send because no action target was chosen.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** I catch him with a plain shoulder block — Basic Attack, no weapon — just stop the runner so the watch can take him.
*HUD:* {"steps":[{"step":"aim:npc.coatman","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":[{"hud":["action:skill:warrior.basic_attack"],"steps":[{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"}],"problem":null}
*intent:* Stop the haggler from bolting with a Basic Attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"npc.coatman","quote":"I catch him with a plain shoulder block — Basic Attack, no weapon — just stop the runner so the watch can take him."}]]
**Engine lines to narrator:** 

**Narrator:** The shoulder hit him where the coat's heavy side sat, and the impact went through oilcloth and ribs with a flat crack like a cask stave splitting. The haggler's rush died there, folded against Alaric's arm and armor, and he came off the barrels stumbling, sandal-scraping, the purse and the glove spilling loose in the fold of his coat as he grabbed at Alaric's forearm to stay up.

"Hold him!" Drav roared. "Hold the thief!"

The haggler struck back the way a cornered man does — a short, ugly swing of his fist into Alaric's side, under the armor's edge where the plates don't reach. It landed. It bruised. It did not move him.

What it did was spend the argument. The haggler's blow was the last noise his flight had left, and every eye in the ring saw the swing come down. The crowd closed like a purse drawn shut: hands on his arms, a shoulder into his back, the grey coats arriving almost lazily into the middle of it, staves already out, voices with the flat boredom of paperwork — "off his neck, on the ground, there's a man. Name?"

The woman's dark green glove sat where it had fallen from the coat, and she picked it up herself, from the crowd's side of the law, and said nothing at all.

Drav had his purse back out of the haggler's inner pocket with two tar-black fingers and didn't even count it, just held it up over his head like a head of game.

The watchman nearest Alaric had his stave across the haggler's pinned shoulders and his eyes on Alaric — on the stranger, unknown face, unknown name, who'd stepped into an alley mouth and into a fight in front of half the street. "You," he said. "Which house, and were you part of this before I got here? I'll want it in order."

The haggler, cheek to the cobbles, was looking at Alaric too.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t10","phase":"ACTIVE","round":2,"order":["npc.coatman","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank":"… · resource.changed {"id":"pc","resource":"hp","value":83} · resource.changed {"id":"pc","resource":"sta","value":95} · object.moved {"id":"obj.t18.dravs_tar_brown_purse","to":{"entity":"npc.drav"}} · object.moved {"id":"obj.t18.womans_dark_green_leather_glove","to":{"entity":"npc.peraccused_woman"}}
**World events:** entity+ npc.watchman1 watchman grey-coated watchman with a stave, flat- · scene.entered {"id":"npc.watchman1","band":null} · fact.asserted {"fact":{"id":"f.npc_watchman1.occupation.7970d97d.t10","s":"npc.watchman1","p":"occupation","o":"watchman","since":{"turn":10,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · thread.set {"thread":{"id":"thread.t8.1","text":"the watch has been sent for and is coming to the scene","kind":"threat","status":"resolved","since":{"turn":8,"minute":570},"updated":{"turn":10,"minute":570},"source":{"kind":"narra… · time +2 (narration) · knowledge.gained {"who":"npc.watchman1","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":572} · memory.recorded {"memory":{"id":"m.t10.seen.npc.watchman1","turn":10,"minute":572,"text":"first saw {pc} at Glassmere","who":["npc.watchman1","pc"],"witnesses":["npc.watchman1"],"seen":["npc.watchman1"],"location":"loc.glassmere","place… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6382,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:30 → d0 09:32; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 83 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]","lamp-oil haggler[npc.coatman]","watchman[npc.watchman1]"]
**Player's next observation:** Watchman wants Alaric's account; combat panel still lists the haggler as target though he is pinned.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** The watchman gets a level look. "Alaric, no house — passing traveller, Warrior's guild rank F. I stepped in only when he bolted for the alley; Drav there can tell it. He'd lifted your purse and a green lady's glove off the cask." I step back from the haggler, hands open, out of the watch's way.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Answer the watchman honestly and stand down from the fight

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":"npc.coatman","quote":"I step back from the haggler, hands open, out of the watch's way."}]]
**Engine lines to narrator:** 

**Narrator:** The watchman's stave lifted off the haggler's shoulder as Alaric's hands opened — a small, flat check of motion, not an answer.

The haggler took it for one. Whatever the grey coats meant to do with him, waiting was the one thing the cobbles could not make him do. He rolled off his cheek, shoved the knee off his back, and came up and forward in the same ugly motion, coat flapping, straight through the gap Alaric's step had opened, sandal slapping the stone.

The blow was nothing like the first. The first had been a cornered man's swing; this one was aimed, a short hook of a fist that came in under the shield-line and cracked against Alaric's jaw on the follow of his own turning weight. Bone on bone. His boots skidded half a step on the brine-wet cobbles, ears ringing, and the taste of copper started at the back of his throat.

The haggler was already inside his reach, breathing hard through his nose, weight coiled onto his front foot, one hand still knotted in the swing — and the whole ring had gone quiet except for the crowd's single held sound, a low collective intake like a tide pulling off shingle. Somewhere behind it, Drav's voice, wordless, just a roar. The grey coats were shouting paperwork at each other — "no, on him, on the—" — and the staves were coming, fast now, not bored at all.

The haggler's fist was already drawing back for the second one.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":81}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2105,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:32 → d0 09:32; gold 50 hp 83 xp 0 lvl 1 → gold 50 hp 81 xp 0 lvl 1; present ["Drav[npc.drav]","woman[npc.peraccused_woman]","lamp-oil haggler[npc.coatman]","watchman[npc.watchman1]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** The watch is on him and this is done — I step clear and let them take the man; if his fist follows, so be it.
*HUD:* {"steps":[{"step":"action:move:away","ok":true}],"looks":null,"problem":null}

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I step clear and let them take the man"}]]
**Engine lines to narrator:** 

**Narrator:** Alaric stepped back off the brine-wet stones, hands open, and let the gap behind him widen.

The staves came down into it a heartbeat later. One caught the haggler's forearm as his fist was still drawing back — a flat wooden crack that turned the swing into nothing — and the second hooked his knee and sat him down hard on the cobbles between two barrels.

Then he was moving again. Not at Alaric, not at the watchmen: sideways, a low rolling twist out from under the pin, coat tearing audibly where a grey hand grabbed the hem and lost it. He came up on his feet three feet off, sandy hair in his eyes, chest heaving, one arm hanging stiff where the stave had found it. Between him and Alaric now stood nothing but open ground and two watchmen already panting and rearranging.

"Hold still, you fool—" the nearer one got out between breaths, stave up again.

The haggler wiped his mouth with the back of his wrist and looked past the staves — at Alaric, standing clear, the only unhurt and unhurried man in the whole ring — and something in his face changed from flight to reckoning. He'd seen the sword. He'd seen the armor. He'd felt the shoulder.

Drav was bellowing at the crowd's edge, purse still held overhead. The woman with the green glove was gone from where she'd stood; whether she'd moved two feet or two streets, the crowd had swallowed her.

The watchmen closed their stance. The haggler shifted his weight to his good side, reading them, reading Alaric, choosing his road out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED position:world_rule  · scene.left {"id":"npc.peraccused_woman"} · entity.updated {"id":"npc.peraccused_woman","set":{"at":"loc.glassmere","away":{"where":null,"since":572}}} · REJECTED hostile:envelope  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m26.d5_4.1","turn":12,"minute":572,"text":"saw {pc} step clear and let them take the man","who":["npc.watchman1"],"witnesses":["pc","npc.watchman1"],"seen":["pc","npc.watchman1"],"location":"loc.gl… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1460,"repaired":false,"deltas":5,"rejected":3}
**Corrections:** ["the watchman did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:32 → d0 09:32; gold 50 hp 81 xp 0 lvl 1 → gold 50 hp 81 xp 0 lvl 1; present ["Drav[npc.drav]","lamp-oil haggler[npc.coatman]","watchman[npc.watchman1]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via mixed):** The watchmen have him read — I stay out of it and let them finish the job.
*HUD:* {"steps":[{"step":"action:move:away","ok":true}],"looks":null,"problem":null}
*intent:* Disengage and let the watch arrest the haggler

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I stay out of it and let them finish the job."}]]
**Engine lines to narrator:** 

**Narrator:** Alaric gave ground, one unhurried step after another, and the ring of it — the open space growing between him and the haggler — seemed to decide something for the man in the oilcloth coat.

He ran.

Not at the watchmen, not at Alaric. He turned his stiff arm into the crowd's thinnest line and drove through it, shoulder into a fishwife's basket, sandal skidding on the brine-wet stones, coat snapping behind him with its torn hem streaming. The staves swung after him and found only the slap of his passage. In four strides he was past the barrels, past the cask, five strides and he was a third of the way down the lane toward the cooper-chandler alley — still in plain sight, still upright, one arm pumping and the other hanging — but gaining, the whole way, every stride.

"Stop him—" The watchman's voice had come fully awake, none of the paperwork left in it. The two grey coats broke after him at a run, boots hammering, the nearer one shouting for the alley to be held, for nobody to touch him, for every gate-steward in earshot to hear it.

Drav had stopped roaring. He stood with the purse still fisted overhead, watching the runner shrink down the lane, and his flat fury found a new note — half triumph, half something restless, the look of a man watching a debt run away on someone else's legs.

The crowd parted and re-formed along the lane's mouth, everyone talking, nobody moving.

The runner was thirty yards off and going, and the watchmen were faster but starting late. Alaric stood at MEDIUM range on open ground, sword still hung at his hip where it had hung all morning, the haggler's back visible between heads and cartwheels ahead — and it was his move to make or not make.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED position:world_rule  · scene.left {"id":"npc.watchman1"} · entity.updated {"id":"npc.watchman1","set":{"at":"loc.glassmere","away":{"where":null,"since":572}}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1645,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:32 → d0 09:32; gold 50 hp 81 xp 0 lvl 1 → gold 50 hp 81 xp 0 lvl 1; present ["Drav[npc.drav]","lamp-oil haggler[npc.coatman]"]
**Player's next observation:** Last turn failed to send because no action target was selected; select-target followed by skill then sprint-closer this time.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** I chase him down the lane and, when I close in, bring him down with a shoulder block — Basic Attack, no weapon — to let the watch catch up.
*HUD:* {"steps":[{"step":"select-target:npc.coatman","ok":true},{"step":"select-skill:warrior.basic_attack","ok":true},{"step":"action:sprint:closer","ok":true}],"looks":[{"hud":["action:sprint:closer"],"steps":[{"step":"action:sprint:closer","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"}],"problem":null}
*intent:* Chase the fleeing haggler and stop him

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"npc.coatman","sprint":true,"quote":"I chase him down the lane and, when I close in, bring him down with a shoulder block — Basic Attack, no weapon — to let the watch catch up."}]]
**Engine lines to narrator:** 

**Narrator:** Alaric went down the lane at a run, boots hammering past the parted crowd, the haggler's torn coat snapping thirty yards ahead and closing — no, holding, the watchmen's bell-voiced shout at his back keeping pace with him.

The man heard him coming. One glance over a stiff shoulder, sandy hair flying, and he read the whole arithmetic in a heartbeat: two grey coats behind Alaric, one armed swordsman closing, no alley wide enough left to lose them all. He put his head down and spent everything he had on the next stretch — past the cooper's open doors, staves and hoops scattering a field of flying sparks and shavings, a boy's shout — and found the lane's far fork where the morning traffic thickened.

He cut into it. A driven flock of geese, a porter's load swaying, a cart stopped dead in the mouth of the fork with the driver cursing — and the lane swallowed him the way the crowd had swallowed the green-gloved woman. By the time Alaric reached the cart and shouldered around it, the fork was three currents of people running three ways, and none of them wore oilcloth.

The two watchmen came up a moment later, breathing hard, staves lowered. The older one looked down the middle current, then at the shavings, then at Alaric.

"Gone." He said it flat, no anger in it — the tired voice of a man who had chased before and lost before. "Fork runs down to the fish quay and the water stairs. He'll have shed that coat by the first corner." He hauled his stave back up to his shoulder. "He lifted the purse and dropped it twice over, so it's back — that's the half of it. The other half we'll want at the watch house, when you've a mind."

He turned to go after his paperwork, and the crowd's talk was already rising around them, full of the morning's story and getting better with every telling.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t10","key":"fight:enc.t10:warrior.basic_attack"} · encounter.ended {"id":"enc.t10","summary":{"defeated":[],"escaped":["npc.coatman"],"xp_awarded":0,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"nee… · resource.changed {"id":"npc.coatman","resource":"hp","value":66} · resource.changed {"id":"npc.coatman","resource":"sta","value":90}
**World events:** scene.left {"id":"npc.coatman"} · entity.updated {"id":"npc.coatman","set":{"fled":{"turn":14,"encounter":"enc.t10"}}} · entity.updated {"id":"npc.coatman","set":{"wary":{"turn":14,"minute":572,"encounter":"enc.t10"}}} · entity.updated {"id":"npc.drav","set":{"wary":{"turn":14,"minute":572,"encounter":"enc.t10"}}} · memory.recorded {"memory":{"id":"m.enc.t10","turn":14,"minute":572,"text":"Fight at Glassmere: {pc} (Basic Attack) vs the lamp-oil haggler — fled.","who":["pc","npc.coatman"],"witnesses":["pc","npc.drav","npc.coatman"],"seen":["pc","npc… · entity+ npc.thief thief sandy-haired haggler in a torn coat, pur per… · fact.asserted {"fact":{"id":"f.npc_thief.occupation.46d662c1.t14","s":"npc.thief","p":"occupation","o":"thief","since":{"turn":14,"minute":572},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · scene.entered {"id":"npc.watchman1","band":null} · entity.updated {"id":"npc.thief","set":{"away":{"where":null,"since":572}}} · place+ loc.glassmere.watch_house_glassmere (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.watch_house_glassmere","set":{},"report":{"by":"npc.watchman1","how":"told","where":null,"turn":14,"minute":572}} · thread.set {"thread":{"id":"thread.t14.1","text":"The watchman wants Alaric to come to the watch house about the thief's other lifting ('The other half we'll want at the watch house, when you've a mind').","kind":"request","status"… · fact.asserted {"fact":{"id":"f.t14.m30.d6_3…
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:32 → d0 09:34; gold 50 hp 81 xp 0 lvl 1 → gold 50 hp 81 xp 0 lvl 1; present ["Drav[npc.drav]","watchman[npc.watchman1]"]
**Player's next observation:** The chase failed (escape roll succeeded) and the haggler got away; the watchman invited Alaric to the watch house later about the theft.

## Turn 16 (chat 31/32, reply: system)
**Player (via text):** I turn to Drav. "Purse is back, watch got their story — I'll look in at the watch house later. Now I need an inn; I've been on my feet all morning." I make my way to a tavern in Glassmere and look for the innkeeper.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find an inn and get to know the innkeeper

**System panels:** [SYSTEM // CLARIFY]
Which inn do you make for?
Options: loc.glassmere.lens_and_ladle (Lens and Ladle, the cheap inn  · loc.glassmere.weighing_glass (Weighing Glass, an inn below t
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"clarify","about":"place","question":"Which inn in Glassmere do you make for?","options":["loc.glassmere.lens_and_ladle (Lens and Ladle, the cheap inn by the mere)","loc.glassmere.weighing_glass (Weighing Glass, an inn below the mere)"]}],[{"seq":1,"type":"clarify","about":"action","question":"Which inn do you make for?","options":["loc.glassmere.lens_and_ladle (Lens and Ladle, the cheap inn by the mere)","loc.glassmere.weighing_glass (Weighing Glass, an inn below the mere)"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which inn do you make for?
Options: loc.glassmere.lens_and_ladle (Lens and Ladle, the cheap inn  · loc.glassmere.weighing_glass (Weighing Glass, an inn below t
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere (Glassmere < Caelreth); d0 09:34 → d0 09:34; gold 50 hp 81 xp 0 lvl 1 → gold 50 hp 81 xp 0 lvl 1; present ["Drav[npc.drav]","watchman[npc.watchman1]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I make for the Lens and Ladle and look for the innkeeper.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find an inn and get to know the innkeeper

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.lens_and_ladle","quote":"I make for the Lens and Ladle and look for the innkeeper."}]]
**Engine lines to narrator:** 1. GOES — to Lens and Ladle: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The watchman was still folding his stave under his arm when Alaric left the lane behind him, and nobody called after him. The crowd had Drav now — the man was holding forth with the purse at his chest like a relic, and forty voices were telling him what he'd done wrong since dawn.

The way to the waterfront ran downhill through the morning's thick of it. Carters swore at the fork where the geese were still honking in circles; a porter with a yoke of brine-barrels gave Alaric's armor a second look and shifted his load wide around him. The smell of fish and hot tar grew as the street bent toward the water, and then the mere opened out past the rooftops — grey-green, flat, gulls working somewhere over the far quays.

The Lens and Ladle sat where its report said it would: a long low building of grey stone, two chimneys, a hanging sign of a glass lens crossed with a wooden ladle swinging creaking on its bracket. Boat rope and empty crates leaned by the door. Inside, the common room was warm and dim after the street — a low fire, six tables, a boy sweeping spilled salt into a pile with more energy than method. Two fishermen sat by the window with a jug between them, arguing about tides in the contented way of men who had already decided the answer.

Behind the bar, a broad woman with flour to the elbows and a chopping-scarred knuckle looked up when the door let the daylight in.

"Morning." She said it the way innkeepers say it — a head-count and a welcome in one word — and went back to trimming the fat off a haunch. "Beds are two gold, breakfast's one, and if you want the fish stew you've caught the last of yesterday's, which is why it's cheap." A knife-point at the empty room. "You're early enough to have your pick of tables."

The boy at the sweeping stopped to gawk at the sword, then remembered his salt very hard.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t34.1","seller":"npc.innkeeper_ll","at":"loc.glassmere.lens_and_ladle","status":"open","canon":false,"turn":15,"lines":[{"id":"l1","what":"a bed for the night","kind":"service","service":"lodging","…
**World events:** entity.updated {"id":"npc.drav","set":{"at":"loc.glassmere"}} · moved → loc.glassmere.lens_and_ladle · place.updated {"id":"loc.glassmere.lens_and_ladle","set":{"known":"visited","visited":{"turn":15,"minute":574}}} · time +15 (travel) · entity+ npc.innkeeper_ll innkeeper broad woman, flour to the elbows, choppi · scene.entered {"id":"npc.innkeeper_ll","band":null} · entity.updated {"id":"npc.innkeeper_ll","set":{"home":"loc.glassmere.lens_and_ladle"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_ll.occupation.b8500c51.t15","s":"npc.innkeeper_ll","p":"occupation","o":"innkeeper","since":{"turn":15,"minute":589},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · REJECTED person.new:ambient  · REJECTED person.new:ambient  · knowledge.gained {"who":"npc.innkeeper_ll","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":15,"minute":589} · memory.recorded {"memory":{"id":"m.t15.seen.npc.innkeeper_ll","turn":15,"minute":589,"text":"first saw {pc} at Lens and Ladle","who":["npc.innkeeper_ll","pc"],"witnesses":["npc.innkeeper_ll"],"seen":["npc.innkeeper_ll"],"location":"loc.… · memory.recorded {"memory":{"id":"m.t15.m34.ep","turn":15,"minute":589,"text":"Lens and Ladle: {pc}: \"I make for the Lens and Ladle and look for the innkeeper.\"","who":["pc"],"about":["npc.innkeeper_ll"],"witnesses":["pc"],"seen":["pc"… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,…
**Turn end:** {"at":"loc.glassmere.lens_and_ladle","atName":"Lens and Ladle","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.lens_and_ladle (Lens and Ladle < Glassmere); d0 09:34 → d0 09:49; gold 50 hp 81 xp 0 lvl 1 → gold 50 hp 81 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_ll home loc.glassmere.lens_and_ladle]"]
**Player's next observation:** —

