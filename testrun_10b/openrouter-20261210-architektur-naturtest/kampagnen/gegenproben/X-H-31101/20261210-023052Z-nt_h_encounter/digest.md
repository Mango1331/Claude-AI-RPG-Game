# Digest 20261210-023052Z-nt_h_encounter (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Warrior as my base class.
*intent:* Pick base class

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
**Player:** I pick Heavy Slash and Guard.
*intent:* Finish class creation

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
**Player:** I set off from the roadside verge toward the nearest road out of town, heading for the countryside toward the next settlement.
*intent:* Leave town and explore the road

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland","quote":"I set off from the roadside verge toward the nearest road out of town, heading for the countryside toward the next settlement"}]]
**Engine lines to narrator:** 1. GOES — to Glassmere countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road out of Glassmere ran downhill through the last of the outlying houses, past a cooper's yard where wet staves lay steaming in the morning sun, and then the wall fell behind and the country opened up. A cart drawn by two shaggy oxen passed him going the other way, the driver lifting two fingers off his reins in a nod, and after that the only sounds were his boots on the packed dirt and a skylark somewhere high over the fields.

The land west of the city was worked and gentle for a while — strips of barley, hedgerows bright with new leaf, a stone bridge over a stream that ran brownish with spring rain. He crossed the bridge, and beyond it the farms thinned and the ground began to rise toward a line of low wooded hills. A signpost stood at the fork there, its paint flaked: one arm pointing south along a wider track, the other northwest toward a narrower path between hedges gone slightly wild.

In the hedge by the fork, a blackbird scolded him and flew off. Otherwise nothing moved but wind in the barley.

The fork was a real choice of way, and the morning was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.umland · time +60 (travel) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":600,"text":"Glassmere countryside: {pc}: \"I set off from the roadside verge toward the nearest road out of town, heading for the countryside toward the next settlement.\"",… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2718,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland","atName":"Glassmere countryside","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.umland (Glassmere countryside < Caelreth); d0 09:00 → d0 10:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I take the wider southern track at the signpost and keep walking.
*intent:* Explore the countryside road

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the wider southern track"},"quote":"I take the wider southern track at the signpost and keep walking.","unlisted":{"kind":"place","name":"the wider southern track","here":true}}]]
**Engine lines to narrator:** 1. GOES — to the wider southern track: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The southern track took him between low fields and up a long shallow rise, and the wind came steadier up there, cool against one cheek and smelling of rain that had fallen somewhere else. From the top of the rise the land unrolled ahead: a river valley in the middle distance, a few threads of smoke rising from homesteads along it, the track itself dipping and curving down toward a stone marker post maybe an hour's walk on.

Wheel ruts ran alongside the track, old and softened by rain, the passage of carts in better weather. A mile down the slope, where the track bent around a thorn thicket, one set of ruts told a newer story — the mud churned there, hoofprints as well as wheels, and against the thorn at the margin a strip of cloth had caught: blue-dyed wool, roughly torn, snagged and still holding where it had been ripped away. A little farther on, half sunk in the ditch mud, lay a horseshoe, rusted but not long-rusted, its nails bent.

Whoever had lost it had gone on down the track, or off it — the ground beyond the ditch was trampled grass, and the sign of them faded quickly on the drier ground. The track ahead stayed clear and quiet.

The morning was his, and the blue wool was not his to take; the road ran on either way.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → realm.caelreth · moved → undefined · time +40 (travel) · thread.set {"thread":{"id":"thread.t4.1","text":"Fresh sign on the southern track: churned wheel ruts and hoofprints at a thorn thicket, a torn strip of blue-dyed wool snagged on the thorns, a recently-rusted horseshoe in the ditch… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":640,"text":"On the way to the wider southern track: {pc}: \"I take the wider southern track at the signpost and keep walking.\"","who":["pc"],"about":[],"witnesses":["pc"],"… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10097,"repaired":false,"deltas":2,"rejected":0,"moves":{"halt":1}}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"realm.caelreth","atName":"Caelreth","focus":null,"missed":[]}
**State:** loc.glassmere.umland (Glassmere countryside < Caelreth) → realm.caelreth (Caelreth); d0 10:00 → d0 10:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** My pelt offer got no on-screen merchant; nobody is present here, so it was invalid.

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I examine the trampled grass beyond the ditch to see which direction the riders and cart went, then follow their sign off the track.
*intent:* Track whoever lost the horseshoe

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the trampled grass beyond the ditch for which direction the riders and cart went","minutes":null,"until":null,"quote":"I examine the trampled grass beyond the ditch to see which direction the riders and cart went"},{"seq":2,"type":"go","to":{"new":"following their sign off the track"},"needs":1,"quote":"then follow their sign off the track"}]]
**Engine lines to narrator:** 1. SEARCHES the trampled grass beyond the ditch for which direction the riders and cart went for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 64) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it. / 2. GOES — to following their sign off the track: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He crouched at the margin where the grass had been trampled. The press of hooves was plain enough close up — the ground had been churned soft and the blades flattened in a general drift away from the track — but ten paces on, the turf grew firmer and drier, and the grass had sprung back. Whatever the ground might have told a better tracker, it told him nothing further: no clear line, no second set of marks, only the knowledge already in the mud that people and beasts had come off the track here and gone out across the fields.

So he went out after them.

The grass gave way to a broad meadow, still showing a few faded patches where weight had pressed it, then a low stone wall with a gap where a gate had rotted away, and beyond that a slope of rough pasture running down toward a stand of birch and alder along a stream. Now and again he found what might have been a print, or might have been cattle, and once a tuft of wool — grey sheep's wool this time, old and bleached, snagged on a thorn like the blue strip had been. He did not stop for it.

The sun climbed. The pasture ended at the trees by the stream, and there the ground turned to moss and leaf litter that took and kept no mark of anything. On the far side of the water the wood thickened, dark under its canopy, and the only tracks in the mud at the ford were deer, small and long cooled.

Someone had come this way and gone into the trees, or through them, and the trees kept their answer. The stream ran quick and cold over brown stones, and beyond it the wood went on without a path that he could see.

It was his to cross or turn back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the trampled grass beyond the ditch for which direction the riders and cart went","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":64,"success":false,"claimed":false,"by":"engine","seq":1,"search":tru…
**World events:** moved → realm.caelreth · moved → undefined · time +90 (travel) · place+ loc.ford_by_the_stream_on_the_southern_track (site, parent realm.caelreth) · moved → loc.ford_by_the_stream_on_the_southern_track · fact.asserted {"fact":{"id":"f.t5.m10.d4.1","s":"pc","p":"trail_lost","o":"the riders' and cart's sign ends in moss and leaf litter at the ford; no path into the wood","since":{"turn":5,"minute":730},"until":null,"visibility":"public"… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":740,"text":"Ford by the stream on the southern track: {pc}: \"I examine the trampled grass beyond the ditch to see which direction the riders and cart went, then follow the… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2733,"repaired":false,"deltas":3,"rejected":0,"moves":{"alaric_here":1}}
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.ford_by_the_stream_on_the_southern_track","atName":"Ford by the stream on the southern track","focus":null,"missed":[]}
**State:** realm.caelreth (Caelreth) → loc.ford_by_the_stream_on_the_southern_track (Ford by the stream on the southern track < Caelreth); d0 10:40 → d0 12:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I wade across the ford and enter the wood on the far side, watching for any path or camp sign.
*intent:* Continue tracking through the trees

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the wood on the far side of the stream"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I wade across the ford and enter the wood on the far side"},{"seq":2,"type":"activity","kind":"search","what":"any path or camp sign","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"watching for any path or camp sign"}]]
**Engine lines to narrator:** 1. GOES — to find the wood on the far side of the stream, here in Ford by the stream on the southern track: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES any path or camp sign for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 31) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The water came to his knee at the middle, cold enough to bite through his boots, and the far bank was steep mud that took his handhold gladly. He shook the worst of the water off and stood a moment among the trees, letting the quiet of the wood settle: birch leaf, alder, somewhere a woodpecker working.

Then he looked for what the ground would give him.

Close by the water it gave nothing, moss and rot holding no mark. But a little way up the slope he found it — a deer trail, worn narrow between the trunks, and along it, unmistakable where the leaf litter thinned, a wheel had come: two parallel scores pressed into the soft earth, the ghost of a rim through mud that had dried since, hooves flanking them. The trail ran back toward the ford on a slant — whoever had driven it had come out of the wood to the water — and it ran onward, deeper in, up the slope and away north under the trees. A cart path, rough but real. That was where the wheel ruts and the blue wool and the lost horseshoe had gone.

He was standing on it still when the strange thing came.

It began as a smell: a smell of the water, but wrong — cold and mineral, like a well in deep summer, rising off the stream where it ran over the brown stones. Then the reeds at the near bank, a dozen paces back across the water, stirred without wind. Between their stems the light sat differently for a breath or two, a pale greenish glimmer low to the water, there and not there, the way a fish flashes under the surface. The stream made no sound at all while it lasted, though it ran as fast as before — he heard its silence, a held note where the rush had been.

Then the reeds stilled, the smell drained off, and the water spoke again in its ordinary voice. The woodpecker resumed.

The trail went on into the wood behind him, and the glimmer had been on the other bank, in the reeds, where he had just been.

Both were his to choose or leave.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"any path or camp sign","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":31,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.ford_by_the_stream_on_the_southern_track","focus"…
**World events:** place+ loc.cart_path_into_the_wood (wilderness, parent realm.caelreth) · moved → loc.cart_path_into_the_wood · time +60 (travel) · fact.asserted {"fact":{"id":"f.t6.m12.d4.1","s":"pc","p":"found","o":"a real cart path: twin wheel scores and hoofprints running from the ford north into the wood","since":{"turn":6,"minute":800},"until":null,"visibility":"public","im… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t4.1","text":"The churned ruts at the ford are explained: a cart came out of the wood to the water and turned back north along a real cart path into the wood","kind":"sign","status":"open","since"… · thread.set {"thread":{"id":"thread.t6.1","text":"A strange glimmer in the reeds on the near bank: pale greenish light, the stream falling silent, a cold mineral smell — it faded after a breath or two","kind":"sign","status":"open",… · time +30 (activity) · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":830,"text":"Cart path into the wood: {pc}: \"I wade across the ford and enter the wood on the far side, watching for any path or camp sign.\"","who":["pc"],"about":[],"witn… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2612,"repaired":false,"deltas":4,"rejected":…
**Turn end:** {"at":"loc.cart_path_into_the_wood","atName":"Cart path into the wood","focus":null,"missed":[]}
**State:** loc.ford_by_the_stream_on_the_southern_track (Ford by the stream on the southern track < Caelreth) → loc.cart_path_into_the_wood (Cart path into the wood < Caelreth); d0 12:20 → d0 13:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I follow the cart path deeper into the wood, watching for the cart or whoever drove it.
*intent:* Track the cart along the path

**Plan:** [[{"seq":1,"type":"go","to":{"new":"deeper into the wood along the cart path"},"quote":"I follow the cart path deeper into the wood, watching for the cart or whoever drove it."}]]
**Engine lines to narrator:** 1. GOES — to find deeper into the wood along the cart path, here in Cart path into the wood: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The cart path climbed away from the water in long, easy bends, the way a road wants to go when it is built for loads rather than speed. Wheel scores again, then again — old ones, healed over with grass, and one set fresher, the mud still showing the rim's chevron pattern where a wheel had pressed it going in, not coming out.

The wood changed around the path as he went. Birch gave way to older oak, and the light under the canopy thickened to a green dusk. Once he crossed a stretch where charcoal burns had been worked years ago, the ground black and soft in patches, the stumps felled clean with an axe. Someone had come this way with heavy goods for a long time before this particular cart did.

He stopped for the sound before he saw why: a regular knock, iron on wood, faint through the trees to the north. Not the woodpecker — slower, heavier, and it went on and on, an axe or a maul at steady work.

Farther along, the path widened into a small clearing, and there the sign told the rest. Hooves, many, half-consumed droppings among them — horses had stood tethered here, and not this week but not long ago either. A fire ring of stones, black inside. Boot prints pressed into the mud at the clearing's edge, several sets, none matching the fresh wheel marks, and shavings scattered where someone had split kindling. A rag of the same blue wool hung from a low branch, deliberate-looking, the way a marker hangs.

The knocking carried on, unhurried, somewhere north beyond the trees. The clearing was quiet but for it, and the path went on that way.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t4.1","text":"The freshest wheel ruts on the cart path press going into the wood, not coming out; heavy goods have travelled this path a long time","kind":"sign","status":"open","since":{"turn":4,… · thread.set {"thread":{"id":"thread.t7.1","text":"A steady iron-on-wood knocking, like an axe or maul at unhurried work, carries from somewhere north beyond the trees","kind":"sign","status":"open","since":{"turn":7,"minute":830},"u… · fact.asserted {"fact":{"id":"f.t7.m14.d4_3.1","s":"cart path","p":"bears","o":"an old camp clearing with tethered-horse sign, a fire ring and a deliberate blue wool rag hung as a marker","since":{"turn":7,"minute":830},"until":null,"v… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":830,"text":"Cart path into the wood: {pc}: \"I follow the cart path deeper into the wood, watching for the cart or whoever drove it.\"","who":["pc"],"about":[],"witnesses":… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9968,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.cart_path_into_the_wood","atName":"Cart path into the wood","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood (Cart path into the wood < Caelreth) → loc.cart_path_into_the_wood (Cart path into the wood < Caelreth); d0 13:50 → d0 13:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I follow the knocking north along the cart path, staying watchful as I approach the source.
*intent:* Find whoever is working north in the wood

**Plan:** [[{"seq":1,"type":"go","to":null,"mark":"thread.t7.1","after":null,"guide":null,"alone":true,"quote":"I follow the knocking north along the cart path, staying watchful as I approach the source."}]]
**Engine lines to narrator:** 1. MOVES — to A steady iron-on-wood knocking, like an axe or maul at unhurried work, carries from somewhere north beyond the trees, within Cart path into the wood: he stays at Cart path into the wood; no other place is reached by this step.

**Narrator:** The path bent north and the knocking grew with it, iron on wood, patient as a heartbeat. He kept to the tree line's edge where the ground let him, the longsword's weight easy at his hip, and read as he went: one more old camp, ash and a heaped log pile, then another, all along the path like stations of some slow trade. This wood had been worked clean for years — cordwood, charcoal, planks — and everything carried out the way he had come in, over the ford.

The knocking stopped. In the hush a man's voice came instead, low, two notes only — a grunt of effort and a word he couldn't make out — and then a voice answering it, higher, younger, and a thin sound that might have been laughter.

The path crested a shallow rise and ended its last bend at a broad worked clearing, open sky above it. A sawpit lay in the middle of it, long and shadowed, a great squared trunk laid across pit-boards, and at its far end a grey-bearded man stood on the ground with a long two-man saw half through the trunk, leaning on it, listening to a boy of ten or twelve who sat on the pit's near edge with his boots dangling into the pit. A mule stood hobbled at the clearing's side among wood shavings a hand deep. Split lengths of timber were stacked neat and high along the treeline — weeks of work, months.

Between the boy's words a pause came, and in it the man's eyes lifted and found Alaric at the path's mouth, forty paces off among the trees. The grey beard did not move from the saw. His hand stayed on it. But the boy turned too, following the look, and stopped talking, and the whole clearing held the particular stillness of people at work in lonely country who have seen something they did not expect.

The saw stood half in the cut. Nobody said anything.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit (site, parent loc.cart_path_into_the_wood) · place.updated {"id":"loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit","set":{},"report":{"by":null,"how":"seen","where":null,"turn":8,"minute":830}} · REJECTED person.new:ambient  · REJECTED person.new:ambient  · entity+ mon.personsawyer_mule hobbled at the clearing's side among woo person.sa… · scene.entered {"id":"mon.personsawyer_mule","band":null} · entity.updated {"id":"mon.personsawyer_mule","set":{"habitat":"loc.cart_path_into_the_wood","life_stage":"adult"}} · entity.updated {"id":"mon.personsawyer_mule","set":{"threat":false}} · entity.updated {"id":"mon.personsawyer_mule","set":{"profile":{"model":"creature","anchor":"horse","body_plan":"Horse / large grazer","level":3,"rank":"F","type":"normal","max_hp":53,"atk":12,"def":2,"mdef":0,"init":13,"attack":{"name"… · thread.set {"thread":{"id":"thread.t7.1","text":"A steady iron-on-wood knocking, like an axe or maul at unhurried work, carries from somewhere north beyond the trees","kind":"sign","status":"resolved","since":{"turn":7,"minute":830… · fact.asserted {"fact":{"id":"f.t8.m16.d10_3.1","s":"loc.cart_path_into_the_wood","p":"worked","o":"old camps, log piles, cordwood and planks along the path, wood carried out over the ford","since":{"turn":8,"minute":830},"until":null,… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":830,"text":"Cart path into the wood: {pc}: \"I follow the kn…
**Turn end:** {"at":"loc.cart_path_into_the_wood","atName":"Cart path into the wood","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood (Cart path into the wood < Caelreth) → loc.cart_path_into_the_wood (Cart path into the wood < Caelreth); d0 13:50 → d0 13:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["hobbled at the clearing's side among woo*[mon.personsawyer_mule]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I raise a hand and call out, friendly: "Good day — I'm just a traveller following the cart track. Mind if I come into the clearing?"
*intent:* Talk first with the woodcutters

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Come in, then." The old man's voice carried flat and unhurried across the forty paces, the voice of someone used to open air and not much company. "Slow, if you please. Pit's behind you when you're in — mind it in the shade."

The boy pulled his boots out of the pit and stood up on the near edge to get a better look, one hand braced on a stump. "Da, is he —"

"Hush." But it wasn't sharp. The old man pulled the saw free of the cut at last and stood it against the trunk, and by the time Alaric came out under the open sky the grey beard was watching him the way a man watches weather — not worried, taking the measure of it.

The mule swung its ears at him and went back to nosing the shavings. The clearing smelled of sap and sawdust and the sweet rot of the slab pile, and the sun on it was strong after the green dark of the wood.

"Traveller," the old man said, when Alaric was nearer. He wiped his palms down his leather apron, leaving pale streaks in the sawdust on it. "We don't see many this far in. The track's back past the ford, and most that come asking come for the timber, and they know what they're asking for."

"You heard the saw from the path, I'll wager," the boy put in, unable to hold it. He was red-cheeked, gap-toothed, a hand-me-down shirt with the sleeves rolled. "We cut for the cooper at Hemsford. That's the barrel planks." He nodded at the squared stack by the treeline, weeks of it.

"That's enough." No anger in it — the old man had said it forty thousand times and would say it forty thousand more. He looked Alaric over once, clothes to boots to the longsword's plain hilt, without hurry. "You came in along the path. You'd have passed the old camps. Seen anything of ours on the way? A marker, a cart, anyone at all?" He asked it evenly, but the question was doing work.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place.updated {"id":"loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit","set":{},"report":{"by":null,"how":"seen","where":null,"turn":9,"minute":830}} · entity+ npc.persold_sawyer sawyer grey-bearded old woodcutter in a leather pe… · scene.entered {"id":"npc.persold_sawyer","band":null} · fact.asserted {"fact":{"id":"f.npc_persold_sawyer.occupation.25407d34.t9","s":"npc.persold_sawyer","p":"occupation","o":"sawyer","since":{"turn":9,"minute":830},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · entity+ npc.perssawyer_boy sawyer's son red-cheeked gap-toothed boy in a hand… · scene.entered {"id":"npc.perssawyer_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_perssawyer_boy.occupation.d36b56f1.t9","s":"npc.perssawyer_boy","p":"occupation","o":"sawyer's son","since":{"turn":9,"minute":830},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · place+ loc.cart_path_into_the_wood.hemsford (settlement, parent loc.cart_path_into_the_wood) · place.updated {"id":"loc.cart_path_into_the_wood.hemsford","set":{},"report":{"by":"npc.perssawyer_boy","how":"told","where":"they cut barrel planks for the cooper there","turn":9,"minute":830}} · thread.set {"thread":{"id":"thread.t9.1","text":"The old sawyer asks whether Alaric passed anything of theirs on the way in — a marker, a cart, anyone at all; something of theirs seems missing on the cart path","kind":"request","st… · fact.asserted {"fact":{"id":"f.t9.m18.d6_4.1","s":"npc.perssaw…
**Turn end:** {"at":"loc.cart_path_into_the_wood","atName":"Cart path into the wood","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood (Cart path into the wood < Caelreth) → loc.cart_path_into_the_wood (Cart path into the wood < Caelreth); d0 13:50 → d0 13:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["hobbled at the clearing's side among woo*[mon.personsawyer_mule]","sawyer[npc.persold_sawyer]","sawyer's son[npc.perssawyer_boy]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** "Yes — a blue rag hung on a low branch back at the clearing with the hoof droppings, and old camps along the path. But no cart and no people; I met nobody on the way in."
*intent:* Answer the sawyer's question about his missing things

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "The rag's ours," the old man said. He said it to the saw, more than to Alaric, and something in his shoulders had gone tighter by the end of the word. "Marked that camp for the drovers. Told them to rest the horses there and wait for the second load." He turned his head and looked up the path as if the trees might give him an answer. "They didn't wait."

"Not the first time either," the boy said, leaning off the stump. "The Bexley lot went slow out with the charcoal last spring and —"

"I said the rag's ours, Tam. I didn't ask for the spring." But there was no bite in it. The old man was counting something in his head, and the count wasn't coming out right.

"What's missing," he said, back to Alaric, level again, "is a cart. Our own cart, with a young fellow driving it, going out slow with a half-load of planks for the cooper. He should have passed you on the track, or you should have passed the cart. Instead there's a marker standing and nobody at it."

"Kessler's not much older than me," the boy put in, quieter now, both hands on the stump edge.

"Nobody on the path and no cart in the ditch." The sawyer turned the words over like offcuts, looking for the flaw. "Either he's gone out ahead of you and you missed each other in the dark of the trees, or he's turned off somewhere between the camp and here, and there's no turn off that track that I know." He spat, thought. "Or something turned him off it."

He looked at Alaric properly then, an old workman weighing whether a job was worth stopping the saw for. "You came in over the ford, you said. You'd know better than most whether you passed him laying in a ditch, whether you saw fresh wheel marks leaving the path. And I'll tell you plain: I'd pay a day's timber money to a man with a sword to walk back down that path and look, before I take this saw to Hemsford tomorrow with a half order and an answer owing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.perssawyer_boy","set":{"name":"Tam","known_name":null,"descriptors":["tam","sawyer's son","red-cheeked gap-toothed boy in a hand-me","pers.sawyer_boy"]}} · entity+ npc.kessler Kessler · fact.asserted {"fact":{"id":"f.npc_kessler.occupation.bc4992b2.t10","s":"npc.kessler","p":"occupation","o":"cart driver","since":{"turn":10,"minute":830},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · REJECTED leave:world_rule  · fact.asserted {"fact":{"id":"f.t10.m20.d4_2.1","s":"npc.persold_sawyer","p":"agenda","o":"find what became of Kessler and the missing cart before taking the saw to Hemsford tomorrow","since":{"turn":10,"minute":830},"until":null,"visi… · thread.set {"thread":{"id":"thread.t9.1","text":"The old sawyer asks whether Alaric passed anything of theirs on the way in — a marker, a cart, anyone at all; something of theirs seems missing on the cart path","kind":"request","st… · thread.set {"thread":{"id":"thread.t10.1","text":"The sawyer's cart with young Kessler driving a half-load of planks for the cooper never arrived; the drover camp marker stands with nobody at it, nobody on the path and no cart in t… · thread.set {"thread":{"id":"thread.t10.2","text":"The sawyer would pay a day's timber money to a man with a sword to walk back down the path and look for Kessler or fresh wheel marks, before hauling to Hemsford tomorrow","kind":"re… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t…
**Turn end:** {"at":"loc.cart_path_into_the_wood","atName":"Cart path into the wood","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood (Cart path into the wood < Caelreth) → loc.cart_path_into_the_wood (Cart path into the wood < Caelreth); d0 13:50 → d0 13:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["hobbled at the clearing's side among woo*[mon.personsawyer_mule]","sawyer[npc.persold_sawyer]","Tam[npc.perssawyer_boy]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** "I'll take that offer. I walked the whole path from the ford and never passed a cart or a man — but I'll walk it back and look for wheel marks turning off. Which way would he go, and who could want him off it?"
*intent:* Accept the sawyer's request to search the path for Kessler

**Plan:** [[{"seq":1,"type":"go","to":{"new":"back down the path toward the ford"},"quote":"I'll walk it back and look for wheel marks turning off"},{"seq":2,"type":"activity","kind":"search","what":"wheel marks turning off the path","minutes":null,"until":null,"quote":"look for wheel marks turning off"}]]
**Engine lines to narrator:** 1. GOES — to find back down the path toward the ford, here in Cart path into the wood: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES wheel marks turning off the path for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 87) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "Who'd want him," the old man said, "is the wrong question. Who'd want a half-load of barrel planks is the right one, and the answer is anybody with a dry cellar and no conscience. But Kessler wouldn't leave the track. He's sheep-fed, that boy. Scared of the trees." He jerked his chin south. "The way out is the way you came. Past the marked camp, past the charcoal camp, over the ford. If a wheel has left that track anywhere, it's left a scar doing it, and your eye will find it or mine can't be trusted."

"I'd come," Tam started, and got the look, and didn't finish it.

"Walk slow," the sawyer said. "I'll keep the saw warm. If you find him, holler. If you find worse than him — come back for me before you go looking at it close."

Alaric left them to it. The saw's first stroke rang out behind him before the first bend took the clearing from view, and then it was the knocking again, and the path, and his own shadow.

He walked it properly this time, eyes down more than up, reading the twin wheel scores through every yard of leaf litter. Past the old camp with its fire ring and its log pile. Past the second camp, the third, the charcoal platforms furred grey with a season's rain. Where the blue rag hung the ground showed old tether-mud and droppings, drying now, and nothing else. Where the track opened onto moss it held to the same two lines. Twice he went back over a stretch on his knees where the light fell strange among the trunks, and twice the moss closed over the ruts and gave up nothing: no scar of a wheel leaving, no branch broken at cart height, no second track, no track of anything at all going off either side of the way. Wherever that cart had gone, it had gone by some ground his eye couldn't find a break in.

By the time the sound of the ford's water came through the trees he had the whole path behind him and the answer it had: nothing turned off it, so far as anything on it could tell him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"wheel marks turning off the path","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":87,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.cart_path_into_the_wood","focus":["w…
**World events:** fact.asserted {"fact":{"id":"f.t11.m22.d3.1","s":"npc.persold_sawyer","p":"claims","o":"Kessler wouldn't leave the track; he is scared of the trees","since":{"turn":11,"minute":830},"until":null,"visibility":"public","importance":0.5,… · fact.asserted {"fact":{"id":"f.t11.m22.d4_2.1","s":"npc.persold_sawyer","p":"promises","o":"keep the saw warm at the clearing; if Alaric finds worse than Kessler, come back for him before looking close","since":{"turn":11,"minute":830… · thread.set {"thread":{"id":"thread.t10.1","text":"A full walk of the path back toward the ford found no scar of wheels leaving the track anywhere; Sawyer says Kessler would never leave it","kind":"mystery","status":"open","since":{… · time +45 (narration) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":875,"text":"Cart path into the wood: {pc}: \"\"I'll take that offer. I walked the whole path from the ford and never passed a cart or a man — but I'll walk it back and lo… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12122,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.cart_path_into_the_wood","atName":"Cart path into the wood","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood (Cart path into the wood < Caelreth) → loc.cart_path_into_the_wood (Cart path into the wood < Caelreth); d0 13:50 → d0 14:35; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["hobbled at the clearing's side among woo*[mon.personsawyer_mule]","sawyer[npc.persold_sawyer]","Tam[npc.perssawyer_boy]"]
**Player's next observation:** Search PER roll failed; the only new clue is the glimmer in the reeds at the ford.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I walk back to the clearing and report to the sawyer: no wheel marks leave the track anywhere, no sign of the cart. I mention the strange pale glimmer in the reeds at the ford — and ask whether anything like that has been seen before.
*intent:* Report the failed search and the odd sign at the ford

**Plan:** [[{"seq":1,"type":"go","to":"loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit","quote":"I walk back to the clearing"}]]
**Engine lines to narrator:** 1. GOES — to Worked clearing with a sawpit: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The saw had gone quiet by the time Alaric came back into the clearing. The old man stood at the pit's edge with a wedge in one hand, and he read the walk of him — the returning, not the searching — before Alaric had crossed half the shavings.

"No," Alaric said. "Not a wheel mark leaves that track from here to the ford. I went over the soft ground twice on my knees. Nothing turned off it, and nothing met me on it. And no cart in the ditch the whole way."

The wedge turned over in the sawyer's fist. Tam had come down off the stump and stood with his arms wrapped round himself.

"That's not possible," the boy said. "He can't have — there's nowhere to go."

"Hush." But the old man's voice had gone somewhere else, quieter. He set the wedge on the slab pile and looked at the trees lining the clearing the way a man looks at a door he thought was locked. "If no wheel left the track, then either the cart's still on it somewhere under cover, or it went over ground that doesn't hold a mark. I don't care for either."

"The ford," Alaric said. "One thing more. There was a glimmer in the reeds on the near bank when I crossed this morning — pale, greenish, gone in a breath. The stream went silent for it, and there was a cold smell, like wet stone or a smithy's quench. You seen anything like that out here before?"

The silence had a shape to it. The sawyer and the boy looked at each other, and it was the boy who spoke first, low and quick: "That's the cold-light. The charcoal men won't cross after it. They said the water doesn't pass the ford when it shows."

"Tam." The old man said the name once, flat, and the boy shut his mouth. Then to Alaric, level as a measured plank: "I've heard of it. Twice, maybe three times in forty years, and always from other men. It's why the drovers rest this side and cross by daylight." He picked the wedge back up, turned it, set it down again. "You crossed it and you're standing here. That's more than the stories give most."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t12.m24.d7_6.1","s":"pc","p":"glimmer","o":"a pale greenish glimmer in the reeds on the near bank at the ford, gone in a breath, with the stream silent and a cold smell like wet stone","truth":"unknown"… · claim.created {"claim":{"id":"c.t12.m24.d8_7.1","s":"pc","p":"glimmer","o":"a pale greenish glimmer in the reeds on the near bank at the ford, gone in a breath, with the stream silent and a cold smell like wet stone","truth":"unknown"…
**World events:** entity.updated {"id":"mon.personsawyer_mule","set":{"left":{"at":"loc.cart_path_into_the_wood","minute":875,"turn":12,"leg":false}}} · entity.updated {"id":"npc.persold_sawyer","set":{"at":"loc.cart_path_into_the_wood"}} · entity.updated {"id":"npc.perssawyer_boy","set":{"at":"loc.cart_path_into_the_wood"}} · moved → loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit · place.updated {"id":"loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit","set":{"known":"visited","visited":{"turn":12,"minute":875}}} · time +15 (travel) · thread.set {"thread":{"id":"thread.t10.2","text":"The sawyer would pay a day's timber money to a man with a sword to walk back down the path and look for Kessler or fresh wheel marks, before hauling to Hemsford tomorrow","kind":"re… · thread.set {"thread":{"id":"thread.t12.1","text":"The sawyer owes Alaric a day's timber money for walking the track back and searching for the missing cart.","kind":"debt","status":"open","since":{"turn":12,"minute":890},"updated":… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t6.1","text":"The pale greenish glimmer in the reeds on the near bank at the ford is known locally as the cold-light: rare, seen two or three times in forty years, always by report; the charcoal m… · fact.asserted {"fact":{"id":"f.t12.m24.d5_4.1","s":"npc.perssawyer_boy","p":"names","o":"the pale greenish glimmer at the ford: the cold-light, which the charcoal men won't cross after","since":{"turn":12,"minute…
**Turn end:** {"at":"loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit","atName":"Worked clearing with a sawpit","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood (Cart path into the wood < Caelreth) → loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit (Worked clearing with a sawpit < Cart path into the wood); d0 14:35 → d0 14:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I ask the sawyer whether the timber money is owed now, and whether there's more worth checking — the cart can't have vanished; is there anyone between here and the ford who'd have seen Kessler pass?
*intent:* Collect the promised payment and press for next leads on the missing cart

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Owed now," the sawyer said, like a man glad of one thing that adds up. He wiped his hands on his thighs and dug in the pouch on his belt, counted out a pair of small gold pieces into Alaric's palm without ceremony. "Day's timber money. Earned plainer than most. And if this ends with a coin on top of it, you'll get that too, but I'm not promising what I can't pay."

He looked at the wedge, at the boy, at the dark line of the trees.

"Between here and the ford," he said. "The charcoal men. Three burners at the old platforms, the far side of the second camp. They sit their pits all day and half the night, and there's little on that path they don't see or smell. If a cart passed them going out this morning, they'll know it, and if it didn't pass them, then it never left the wood, and that's a different answer to sit with." He paused. "And the drovers at the marker, if they've come back to it. I can't tell you where they are. They were meant to be resting horses there."

"The burners are odd folk," Tam said. "They won't talk to most people. But they talk to the charcoal men from Hemsford, and —" he stopped himself, glancing at his father. "They might talk to him. He's got a sword."

"The boy's not wrong." The sawyer picked up the wedge at last and turned it over once, uselessly, and set it down again. "There's no road a cart goes but the one you walked. So either the burners watched it go by and it's on the other side of the ford, or it stopped somewhere along that track, or it's gone by ground that holds no wheel mark and I don't have a name for what that would be. But I'd ask the burners before I ask the trees. They're on the way back to the ford, and they'll have seen the cold-light if anyone living has."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED coin.gift:coin_evidence  · thread.set {"thread":{"id":"thread.t12.1","text":"The sawyer owes Alaric a day's timber money for walking the track back and searching for the missing cart.","kind":"debt","status":"resolved","since":{"turn":12,"minute":890},"updat… · REJECTED person.new:ambient  · entity+ npc.drover drover drovers who were meant to be resting hor dr… · fact.asserted {"fact":{"id":"f.npc_drover.occupation.84444d93.t13","s":"npc.drover","p":"occupation","o":"drover","since":{"turn":13,"minute":890},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t13.m26.d5_2.1","s":"npc.persold_sawyer","p":"claims","o":"three charcoal burners at the old platforms past the second camp see or smell everything on the path; if a cart passed going out this morning th… · fact.asserted {"fact":{"id":"f.t13.m26.d6_3.1","s":"npc.persold_sawyer","p":"claims","o":"drovers were meant to be resting horses at the marker, but he cannot say where they are","since":{"turn":13,"minute":890},"until":null,"visibili… · fact.asserted {"fact":{"id":"f.t13.m26.d7_4.1","s":"npc.perssawyer_boy","p":"says","o":"the charcoal burners won't talk to most people, but talk to the charcoal men from Hemsford","since":{"turn":13,"minute":890},"until":null,"visibil… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t10.1","text":"A full walk of the path back toward the ford found no scar of wheels leaving the tr…
**Corrections:** ["Alaric's purse did not change: the 2 gold from npc.sawyer in the last reply were not booked (the reply does not show this amount handed over now)."]
**Turn end:** {"at":"loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit","atName":"Worked clearing with a sawpit","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit (Worked clearing with a sawpit < Cart path into the wood) → loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit (Worked clearing with a sawpit < Cart path into the wood); d0 14:50 → d0 14:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I take the two gold pieces, thank the sawyer, and head back along the track to the charcoal burners' platforms. When I reach them, I greet them openly and ask whether Kessler's cart passed this morning, and what they make of the cold-light at the ford.
*intent:* Question the charcoal burners about the cart and the cold-light

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the two gold pieces"},"qty":1,"quote":"I take the two gold pieces"},{"seq":2,"type":"go","to":{"new":"the charcoal burners' platforms"},"relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"head back along the track to the charcoal burners' platforms"}]]
**Engine lines to narrator:** 1. TAKES — the two gold pieces, if it is there; coin counts in his purse (coin the engine already paid him is not counted again). / 2. GOES — to find the charcoal burners' platforms, here in Worked clearing with a sawpit: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The two coins sat warm in his palm, heavier than they looked. Alaric slid them into his pouch, thanked the sawyer, and took the path south again with the saw's first stroke ringing up behind him.

The platforms showed themselves before the smell did: three low mounds of black earth breathing thin smoke, two half-hidden in the trees and one out where the track bent close. The man at that one sat on a stump like a piece of the furniture, an old woman in a leather apron gone hard as scale, raking her pit with a stick of green hazel. Two more figures — a big man and a youth — turned from the second mound to watch him come, rakes stilled, saying nothing.

Alaric raised a hand and kept his distance until they'd had the look of him. "Good day. I'm looking for a cart that left the sawyer's clearing this morning — young fellow named Kessler, half a load of planks for the cooper in Hemsford. Did it pass you going out?"

The old woman looked at him a while. Sawdust and soot had gotten into every line of her face.

"No cart," she said. Her voice came out of the smoke like something dragged over coals. "Seen the boy go by ten mornings with that load or one like it. Not this one." She raked a slow line through her mound. "Whatever he was driving, it went around us. Nothing goes around us."

The big man had drifted up the track meanwhile and stood a few paces off, sniffing. "He smells of the ford," he said. Not to Alaric — to her.

"The cold-light," Alaric said. "I crossed at the ford this morning and saw something in the reeds. Pale, greenish, gone between one blink and the next, with the water going quiet and a smell like quench-water. Your people won't cross after it — I'd hear what you make of it."

The old woman stopped raking. The youth at the second mound took a step back, though the conversation was nowhere near him.

"Forty years I've burned wood on this earth," she said, "and seen the cold-light four times. Always where the water runs, and never twice the same place. You want to know what it is, and I'll tell you what I know, which is nothing." She pointed the hazel stick downstream, toward the ford, toward everything past it. "I know the charcoal men from Hemsford t…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.cart_path_into_the_wood.charcoal_burners_platforms (site, parent loc.cart_path_into_the_wood) · moved → loc.cart_path_into_the_wood.charcoal_burners_platforms · time +15 (travel) · entity+ npc.charcoal_old_woman charcoal burner old woman in a leather apron hard … · scene.entered {"id":"npc.charcoal_old_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_charcoal_old_woman.occupation.4d1c8bcf.t14","s":"npc.charcoal_old_woman","p":"occupation","o":"charcoal burner","since":{"turn":14,"minute":905},"until":null,"visibility":"public","importance":0.5,"h… · entity+ npc.charcoal_big_man charcoal burner big man at the second mound, quiet… · scene.entered {"id":"npc.charcoal_big_man","band":null} · fact.asserted {"fact":{"id":"f.npc_charcoal_big_man.occupation.7c60aabc.t14","s":"npc.charcoal_big_man","p":"occupation","o":"charcoal burner","since":{"turn":14,"minute":905},"until":null,"visibility":"public","importance":0.5,"hard"… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t14.m28.d7_3.1","s":"npc.charcoal_old_woman","p":"saw","o":"no cart from the sawyer's clearing passed this morning; she has seen Kessler go by ten mornings with that load or one like it, but not this one… · fact.asserted {"fact":{"id":"f.t14.m28.d8_4.1","s":"npc.charcoal_big_man","p":"smelled","o":"Alaric carries the scent of the ford","since":{"turn":14,"minute":905},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · fact.asserted {"fact":{"id":"f.t14.m28.…
**Turn end:** {"at":"loc.cart_path_into_the_wood.charcoal_burners_platforms","atName":"Charcoal burners' platforms","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood.worked_clearing_with_a_sawpit (Worked clearing with a sawpit < Cart path into the wood) → loc.cart_path_into_the_wood.charcoal_burners_platforms (Charcoal burners' platforms < Cart path into the wood); d0 14:50 → d0 15:05; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["charcoal burner[npc.charcoal_old_woman]","charcoal burner[npc.charcoal_big_man]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I thank the burners and head downstream toward the marker camp to find the old drovers and ask them about the cold-light and the things that go missing along the water.
*intent:* Follow the lead to the marker camp

**Plan:** [[{"seq":1,"type":"go","to":"loc.cart_path_into_the_wood.marker_camp","quote":"I thank the burners and head downstream toward the marker camp to find the old drovers and ask them about the cold-light and the things that go missing along the water"}]]
**Engine lines to narrator:** 1. GOES — to Marker camp: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He thanked them — the old woman had already gone back to her raking, the big man to whatever silence burners keep — and took the path downstream with the stream somewhere left of him, heard more than seen through the trees.

The ground fell gently the whole way, and the air changed as it went: woodsmoke giving up to wet green and cold mud, the water's voice growing from a hint to a constant low talk. Where the trees thinned at the ford he saw the reeds on the near bank, ordinary in the afternoon light, no glimmer in them, only a heron standing hip-deep and patient. He crossed without stopping, boots in the shallows, the cold of the water reaching up through the leather, and did not let himself look too long at anything pale.

Past the ford the track widened into what had been made by years of use rather than cut at once: ruts worn glossy, edges trodden bare. A quarter mile on, the marker camp opened out — a long turf shelter with a rail for tethering, a fire ring black with old burns, a wool rag gone grey-blue hanging from a pole at its edge.

Three people were there now, which someone had not been there to be this morning. Two old men sat at the fire ring splitting kindling with idle, expert strokes, and an old woman stirred a pot over a bed of coals, though nothing in it smelled like food yet. Their gear hung on the rail — drovers' oilskins, horse blankets, a branding iron wrapped in sacking. No horses. The rail's near post had a fresh rope mark in it, hours old.

Alaric came in with his hands easy and open. "Good day. I've come from the sawyer's clearing, up the path — a cart's gone missing along this wood, and the charcoal burners pointed me to you. They said you've been on this water longer than anyone."

The nearer of the two old men set his knife down on the half-split billet and looked up. Sun had gotten into his face so long the creases ran together.

"Cold-light's showing again," he said. Not a question.

"This morning, at the ford. Pale green, gone between blinks. The burners tell me when it shows, things go missing along the water. Carts and more. I'd hear what you know of it."

The old woman at the pot had stopped stirring. The second man leaned bac…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.charcoal_old_woman","set":{"at":"loc.cart_path_into_the_wood.charcoal_burners_platforms"}} · entity.updated {"id":"npc.charcoal_big_man","set":{"at":"loc.cart_path_into_the_wood.charcoal_burners_platforms"}} · moved → loc.cart_path_into_the_wood.marker_camp · place.updated {"id":"loc.cart_path_into_the_wood.marker_camp","set":{"known":"visited","visited":{"turn":15,"minute":905}}} · time +15 (travel) · REJECTED person.new:ambient  · REJECTED person.new:ambient  · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":920,"text":"Marker camp: {pc}: \"I thank the burners and head downstream toward the marker camp to find the old drovers and ask them about the cold-light and the things t… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4122,"repaired":false,"deltas":4,"rejected":3,"snaps":[{"seq":1,"type":"expected","rule":"presence","why":"the recorded state keeps npc.drover_old_man_1 where …
**Turn end:** {"at":"loc.cart_path_into_the_wood.marker_camp","atName":"Marker camp","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood.charcoal_burners_platforms (Charcoal burners' platforms < Cart path into the wood) → loc.cart_path_into_the_wood.marker_camp (Marker camp < Cart path into the wood); d0 15:05 → d0 15:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I sit on the flat stone and listen to the old man's telling, letting him finish before I ask anything.
*intent:* Hear the drover's long telling about the cold-light

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"sitting on the flat stone and listening to the old man's telling","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I sit on the flat stone and listen to the old man's telling, letting him finish before I ask anything."}]]
**Engine lines to narrator:** 1. WAITS sitting on the flat stone and listening to the old man's telling for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The old man took his time. He split one more billet first, out of habit rather than need, and then he began, the way a man tells a thing he has said twice before and mostly to himself.

"I drove stock on this water forty years. Cattle, horses, geese if the price was right. My father drove it before me, and his mother before him, which is rare in this trade and worth saying. I saw the cold-light first when I was a boy no older than that one there." He nodded at nothing in particular. "Green like you said. Pale. Shows where the water runs slow and then it's gone, and the water goes quiet after — that quiet's the true warning, not the light. My father's rule, and I keep it yet: when the ford goes silent, you stand still. You don't cross, you don't reach for anything, and you don't call any name out loud."

The pot bubbled once. The old woman had stopped stirring altogether.

"Now the vanishings." He turned the knife over on his knee. "First one I knew personal was sixty-one years back, before the bridge-stone was set — a drover named Wilhem, gone off the near bank with his horse between one word and the next. No drag marks, no blood, and the horse's lead rope lying dry on the shingle. Then a cooper's man, two generations back, walking his barrels up from Hemsford. Then Kessler this morning, if it was this morning, which by the burners' telling it must have been, because the track is the track and he never passed them." He looked up. "Here's what I believe, and I don't sell it as more than belief. The light marks a place where the water's thin. Where this world and something under it sit close, like ice on a pond that looks thick enough. Things that go in don't come back the same way. Sometimes something comes out instead. Every old folk on this water has a story of it, and every one of the stories has the quiet in it."

"That's why the camp sits here and not lower," the old woman put in. "Above the stillwater. We don't drink below the stones."

The old man nodded slowly, as if closing a ledger. "That's the whole of what I've got. Twice-told, now thrice."

It was then that the second man, who had been looking downstream the whole while, stood up without a word and p…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t32.pale_plank_with_fresh_sawdust","name":"pale plank with fresh sawdust","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.cart_path_into_the_wood.marker_camp"},"mark…
**World events:** entity+ npc.drover_old_man drover aged charcoal-burner camp man, drove sto · scene.entered {"id":"npc.drover_old_man","band":null} · fact.asserted {"fact":{"id":"f.npc_drover_old_man.occupation.29b161d8.t16","s":"npc.drover_old_man","p":"occupation","o":"drover","since":{"turn":16,"minute":920},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · entity+ npc.drover_old_woman charcoal burner old woman of the camp, stopped sti… · scene.entered {"id":"npc.drover_old_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_drover_old_woman.occupation.104090fa.t16","s":"npc.drover_old_woman","p":"occupation","o":"charcoal burner","since":{"turn":16,"minute":920},"until":null,"visibility":"public","importance":0.5,"hard"… · entity+ npc.drover_second_man charcoal burner quiet man who watched downstream a… · scene.entered {"id":"npc.drover_second_man","band":null} · fact.asserted {"fact":{"id":"f.npc_drover_second_man.occupation.0903802f.t16","s":"npc.drover_second_man","p":"occupation","o":"charcoal burner","since":{"turn":16,"minute":920},"until":null,"visibility":"public","importance":0.5,"har… · fact.asserted {"fact":{"id":"f.t16.m32.d5_4.1","s":"npc.drover_old_man","p":"warns","o":"when the ford goes silent, stand still: don't cross, don't reach for anything, don't call any name out loud","since":{"turn":16,"minute":920},"un… · fact.asserted {"fact":{"id":"f.t16.m32.d6_5.1","s":"npc.drover_old_man","p":"believes","o":"the green cold-light marks a place wher…
**Turn end:** {"at":"loc.cart_path_into_the_wood.marker_camp","atName":"Marker camp","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood.marker_camp (Marker camp < Cart path into the wood) → loc.cart_path_into_the_wood.marker_camp (Marker camp < Cart path into the wood); d0 15:20 → d0 16:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["drover[npc.drover_old_man]","charcoal burner[npc.drover_old_woman]","charcoal burner[npc.drover_second_man]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I pick up the pale plank and show the fresh-cut end to the old man. "Something came out instead, didn't it? This wasn't lying here when I came in. Is Kessler still under the water — or could something come out of it now?"
*intent:* Examine the plank and press the drover about what the sign means

**Plan:** [[{"seq":1,"type":"take","object":"obj.t32.pale_plank_with_fresh_sawdust","qty":null,"quote":"I pick up the pale plank"}]]
**Engine lines to narrator:** 1. TAKES — pale plank with fresh sawdust along.

**Narrator:** The plank was lighter than it looked, waterlogged at the far end, and cold clean through — cold past what the damp afternoon could explain. Alaric turned the fresh-cut end toward the fire.

"Something came out instead, didn't it? This wasn't lying here when I came in." He kept his voice level, the way one does near a restive horse. "Is Kessler still under the water — or could something come out of it now?"

The old man looked at the plank a long while before he looked at Alaric. Then he stood, joints one at a time, and came close enough to touch the sawdust with one fingertip. He did not take it.

"Fresh," he said. "That cut's hours old. That's barrel stock — that's cooper's wood, and the only cooper's wood on this water this year is what Kessler was hauling." He wiped the fingertip on his sleeve, slowly, as if the touch needed accounting for. "And no. I won't tell you what it is, because I don't know. I'll tell you what my father's generation did with a thing like this." He nodded at the plank. "They didn't leave it lying. They didn't carry it home either. They put it on a hot fire before sundown, and they stood back while it burned, and they didn't say any name over the smoke. Not Wilhem's, not anyone's." He glanced at the old woman. "You'll want the fire built up. There's daylight enough yet."

The old woman was already moving — not hurrying, but steadily, pulling the pot off its coals and raking the bed wider with her foot. The quiet second man had not sat down again. He stood where the ground began to slope toward the trees, arms loose, watching the plank the way other men watch a snake.

"As for your other question," the old man said, settling back onto his bench with the air of a man choosing words the way one chooses footing on wet stones, "is he under the water, or could something come out now — nobody living knows, and I'd not trust anyone who claimed to. What I know is the pattern, and the pattern's this: the water takes, and sometimes the bank gives back. What comes back is never what went in, and it never comes back much." He held up two fingers, then a third, folding them down as he counted. "A shoe. A rope. A bird that swam upstream against the cu…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t32.pale_plank_with_fresh_sawdust","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t17.m34.d1.1","s":"npc.drover_old_man","p":"knows","o":"the plank is fresh cooper's wood from Kessler's haul on this water","since":{"turn":17,"minute":980},"until":null,"visibility":"public","importance… · fact.asserted {"fact":{"id":"f.t17.m34.d2_2.1","s":"npc.drover_old_man","p":"counsels","o":"burn such a thing on a hot fire before sundown and speak no name over the smoke","since":{"turn":17,"minute":980},"until":null,"visibility":"p… · thread.set {"thread":{"id":"thread.t16.1","text":"The old man says the water takes and sometimes the bank gives back what never went in — a shoe, a rope, a bird swimming upstream, now the plank","kind":"sign","status":"open","since… · fact.asserted {"fact":{"id":"f.t17.m34.d4_4.1","s":"npc.drover_old_man","p":"states","o":"nobody living knows whether Kessler is under the water or whether something could come out of it","since":{"turn":17,"minute":980},"until":null,… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":980,"text":"Marker camp: {pc}: \"I pick up the pale plank and show the fresh-cut end to the old man. \"Something came out instead, didn't it? This wasn't lying here when … · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","…
**Turn end:** {"at":"loc.cart_path_into_the_wood.marker_camp","atName":"Marker camp","focus":null,"missed":[]}
**State:** loc.cart_path_into_the_wood.marker_camp (Marker camp < Cart path into the wood) → loc.cart_path_into_the_wood.marker_camp (Marker camp < Cart path into the wood); d0 16:20 → d0 16:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["drover[npc.drover_old_man]","charcoal burner[npc.drover_old_woman]","charcoal burner[npc.drover_second_man]"]
**Player's next observation:** —

