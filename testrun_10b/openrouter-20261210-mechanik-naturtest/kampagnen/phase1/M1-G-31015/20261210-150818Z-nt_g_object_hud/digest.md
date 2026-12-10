# Digest 20261210-150818Z-nt_g_object_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Rogue as my base class.
*intent:* Pick the Rogue base class in the creation menu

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Razor Cut and Evasive Step as my two skills.
*intent:* Finish character creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1)…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I head into Ashbridge and go to the Guild hall to look at the contract board.
*intent:* Find a Guild job to recover an item

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"I head into Ashbridge"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","needs":1,"quote":"go to the Guild hall"},{"seq":3,"type":"board.read","rank":null,"needs":2,"quote":"to look at the contract board"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. READS the Novice board, when he reaches the Guild hall — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discus…
**Conditionals:** [{"seq":3,"kind":"board","condition":"arrive_guild_hall","hall":"loc.ashbridge.guild_hall","branch":"loc.ashbridge","rank":"Novice","listings":["quest.a_bite_taken_from_the_tallow_barrow","quest.goblin_snatchers_on_the_quarry_track","quest.clear_mossback_warrens_level_1","quest.the_masons_left_hand_chisel"]}]

**Narrator:** The road into Ashbridge ran alongside a ditch still brown with last week's rain, and the traffic thickened as he walked it: a carter swearing at a mud-stuck wheel, two women with bundles of kindling on their hips, the smell of woodsmoke and rendered fat drifting out from the tanyards to the west. The wall when it came was fieldstone, patched in places with palisade timber, and the gatehouse guards barely looked up from their brazier.

The city's famous bridge took him over the river, and there it was — the blackened old beam set into the parapet, dark as a hearthstone. A tanner coming the other way touched it with two fingers without breaking stride, an old habit worn smooth.

Ashbridge worked loudly in the morning. Hammers rang somewhere behind the market row; a boy led three shaggy ponies past a fry-cook's stall where grease spat and sizzled; the tallow smell was everywhere, faint and sweetish, worked into the town like a stain it had stopped noticing.

The Adventurers' Guild hall sat two streets in from the bridge, a wide stone building with its door propped open and the noise of the market washing in behind him. Inside it was cooler and smelled of ink and lamp oil. A clerk behind the front desk was arguing amiably with a woman about the price of a bear's liver; along the far wall, the contract board stood where the light from the high windows fell on it, papers hanging in neat rows.

Alaric read the Novice board.

Four notices hung there. One was a wolf problem at the tallow-barrow just outside the walls — the very ditch he'd walked past, apparently, though he'd seen nothing but mud. One was goblins waylaying carts on the old quarry track east of town, flagged as beyond his years. A third asked a level of the Mossback Warrens cleared, whatever that warren held. And the last was quiet work: a stonemason's good chisel left out at the same old quarry, to be found and brought home.

The clerk, done with the liver argument, glanced over at him — a fresh face in front of the board, daggers on a belt, that much visible — and went back to her ledger without comment. The hall breathed around him: boots on the floorboards, a page turning, someone by the hearth telling…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":3,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.a_bite_taken_from_the_tallow_barrow","title":"A Bite Taken from the Tallow-Barrow","kind":"guild_contract","client":"Marda Ossel, chandler of Ashbridge","giver":null,"rank":"Novice","level":1,"qtype… · quest.created {"quest":{"id":"quest.goblin_snatchers_on_the_quarry_track","title":"Goblin Snatchers on the Quarry Track","kind":"guild_contract","client":"Warden's office, Ashbridge gatehouse","giver":null,"rank":"Novice","level":6,"q… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge, entry charter duty","giver":null,"rank":"Novice","level":… · quest.created {"quest":{"id":"quest.the_masons_left_hand_chisel","title":"The Mason's Left-Hand Chisel","kind":"guild_contract","client":"Hallon Drey, master stonemason of Ashbridge","giver":null,"rank":"Novice","level":2,"qtype":"min… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.a_bite_taken_from_the_tallow_barrow","quest.goblin_snatchers_on_the_quarry_track","quest.clear_mossback_warrens_level_1","quest.the_masons_left_hand_chisel"]}
**World events:** place+ loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge_toward_the_mossy_hill (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge_toward_the_mossy_hill","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_old_quarry_workings (site, parent loc.ashbridge.umland) · moved → loc.ashbridge · time +15 (travel) · moved → loc.ashbridge.guild_hall · place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Bite Taken from the Tallow-Barrow","turn":3,"… · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge_toward_the_mossy_hill","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Goblin Snatchers on the Quarry Track",… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":3,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_o…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I take 'The Mason's Left-Hand Chisel' notice to the clerk and ask her to register me for that contract.
*intent:* Accept the chisel recovery contract at the Guild hall

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_masons_left_hand_chisel","quote":"I take 'The Mason's Left-Hand Chisel' notice to the clerk and ask her to register me for that contract."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "The Mason's Left-Hand Chisel": he is not a Guild member.

**Narrator:** The clerk took the paper from him, read the title, and looked up properly for the first time — a small practical woman with ink on the side of her right hand and the patience of someone who had this conversation eleven times a week.

"Right," she said. "This one I can put to you. It's mason Hobbet's own deposit, twenty gold for the chisel's return, and the quarry's a fair walk east, past the tallow-barrow. No danger in it unless you make some."

Then she turned the paper over, and her eyes went back to him, and she laid it flat on the counter between them instead of stamping it.

"But you're not on the rolls, love. I can't make a contract active for a man who isn't a member — that's not me being difficult, it's the charter. The Guild can't pay a settlement to a non-member, so there'd be nothing behind my stamp."

She tapped the counter with one knuckle, working it out for him.

"Registration is a one-time fee of twenty gold, here or at any branch on the continent, and it's yours for life. It gets you a plate with your name and hall cut on the back, the boards in every branch, and the Guild's word behind your work — which is what makes folk trust an adventurer enough to hand over a chisel, or a mule, or a sister." A shrug. "With fifty in your purse you can do it and still take this notice the same hour. Or walk away and keep your gold, and the chisel waits for someone who's signed."

She slid the notice back across the counter toward his side and reached for her ledger, unhurried, as if the answer made no difference to her morning either way.

Behind him the hall went on: the bear-liver woman leaving with her money, the fire story reaching some bad conclusion, boots coming and going on the boards.

"So," the clerk said, not looking up from the ledger yet. "Sign, or no?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:guild_canon_price  · fact.asserted {"fact":{"id":"f.t4.m8.d2.1","s":"npc.clerk_ashbridge","p":"explains","o":"Hobbet the mason deposited twenty gold for the chisel's return","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0… · memory.recorded {"memory":{"id":"m.t4.m8.d4_2.1","turn":4,"minute":570,"text":"The clerk declined to register the Mason's Left-Hand Chisel contract for a non-member and explained the Guild charter, then invited him to sign or walk away"… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take 'The Mason's Left-Hand Chisel' notice to the clerk and ask her to register me for that contract.\"","who":["pc… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4718,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** Registration costs 20 gold of my 50; the chisel contract is pending until membership is confirmed.

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I pay the twenty gold fee and ask the clerk to register me as a Guild member.
*intent:* Register with the Guild so the chisel contract can be made active

**Plan (repaired):** [[{"seq":1,"type":"pay","to":"npc.clerk_ashbridge","amount_gold":20,"for":"Guild registration fee","money":null,"recipient_quote":"the clerk","quote":"I pay the twenty gold fee"},{"seq":2,"type":"guild.register","quote":"ask the clerk to register me as a Guild member"}],[{"seq":1,"type":"pay","to":"npc.clerk_ashbridge","amount_gold":20,"for":"Guild registration fee","money":{"quote":"the twenty gold fee"},"recipient_quote":"the clerk","quote":"I pay the twenty gold fee"},{"seq":2,"type":"guild.register","quote":"ask the clerk to register me as a Guild member"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it. / 2. REGISTERS — done: the fee he paid above registered him.

**Narrator:** "Good lad." She pulled a fresh ledger sheet toward her and turned it lengthwise. "Name, then, and spell it as you'd want it cut. Guild business runs on the rolls, and the rolls don't forgive a sloppy hand."

He paid the twenty gold, and she counted it into the fee-box with the speed of someone who counted money all day, then dipped her pen and wrote his line into the register. Alaric. Ashbridge hall. Her brush moved down the page and stopped at one column.

"Now the stone. Stand here and put your hand flat on it — it's no ordeal, it just reads what you've got. The Guild doesn't grant strength, it only writes it down."

The measuring crystal sat on a scarred oak block at the end of the counter, the size of a loaf, worn smooth where ten thousand palms had rested. When he touched it, a faint cold rose through the glass and the heart of the stone glowed a dull, honest ember-red. She glanced at it and noted it without ceremony.

"F," she said. "That's where everyone starts, so don't wear it like a brand. It's the stone's word about your strength — the Guild's own ranks are a separate thing, and those come from work." She ticked his line. "Novice, then. Off you go and prove it."

The plate came out of a drawer on a bed of felt: dark steel, palm-sized, the crossed sword and staff over the shield stamped in bronze, one rim edge left unnotched because he had no ranks above Novice to show. She turned it and pressed the back against a wax pad, then read it before handing it over: his name, Ashbridge hall, and a registry number in small neat figures.

"That's yours for life. Don't lose it — it's your name in every branch from here to the coast." She set it on the counter between them, then squared the chisel notice on top of it and looked up. "Now. That contract you wanted. Same price as the plate, funny enough. Shall I make it active for you?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":5,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":570} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":570} · fact.asserted {"fact":{"id":"f.t5.m10.d1.1","s":"npc.clerk_ashbridge","p":"offers","o":"to make the chisel contract active, asking whether to proceed","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":0.5… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I pay the twenty gold fee and ask the clerk to register me as a Guild member.\"","who":["pc"],"about":["npc.clerk_as… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":51410,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I pay the twenty gold and ask the clerk to make 'The Mason's Left-Hand Chisel' active for me.
*intent:* Activate the chisel contract as a registered Guild member

**Plan (repaired):** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":null,"quote":"I pay the twenty gold"},{"seq":2,"type":"pay","to":"npc.clerk_ashbridge","amount_gold":20,"for":"making The Mason's Left-Hand Chisel active","money":null,"recipient_quote":"the clerk","quote":"I pay the twenty gold"},{"seq":3,"type":"quest.accept","quest":"quest.the_masons_left_hand_chisel","quote":"ask the clerk to make 'The Mason's Left-Hand Chisel' active for me"}],[{"seq":1,"type":"take","object":"obj.guild_plate","qty":null,"quote":"set it on the counter between them"},{"seq":2,"type":"pay","to":"npc.clerk_ashbridge","amount_gold":20,"for":"the chisel contract","money":{"quote":"twenty gold"},"recipient_quote":"the clerk","quote":"I pay the twenty gold"},{"seq":3,"type":"quest.accept","quest":"quest.the_masons_left_hand_chisel","quote":"ask the clerk to make 'The Mason's Left-Hand Chisel' active for me"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. WANTS TO PAY — the clerk for making The Mason's Left-Hand Chisel active; his words name no complete amount he hands over, so no payment card was made. / 3. ACCEPTS — "The Mason's Left-Hand Chisel" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The chisel is recovered from the old quarry workings and returned to the Guild for Hallon Drey.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER Hallon Drey's left-hand chisel (search: the old quarry workings); REACH the old quarry workings). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (60 gold), XP, completed-contract credit and promotion remain eng…

**Narrator:** She looked at the coins he was counting out and put up her hand, palm out, before the second gold touched the counter.

"No, no — putting it active costs you nothing. The Guild's fee was the registering, and that's done." She nodded at the plate on the felt. "The money on this one's the mason's, posted with us when he filed it. You bring the chisel back here, and the Guild pays you the posted reward out of it. That's the whole arrangement. Nobody pays me to stamp a paper."

So she stamped it instead: a practiced thump of the seal, a line in the ledger, and then she slid the contract slip across the counter — a standard Guild slip, lightly charmed the way they were, the ink settling into place as it moved. It read The Mason's Left-Hand Chisel, and beneath the title the Guild's seal sat plain and unlit for now, waiting on results rather than wishes.

"That's yours. Active as of this morning." She tucked her stamp away and leaned an elbow on the counter, briefly off-duty. "Now, sense. The old quarry workings are east, out past the tallow-barrow and the wolf ditch — you'll follow the quarry track and bear left where it forks, the right fork goes up toward the Mossback hill and you don't want that today. It's a fair walk. Hobbet the mason left the chisel out on a work ledge when the crew pulled off it, and by his own telling it was gone when they came back. Might have rolled. Might have walked away in someone's pocket. He doesn't much care which, so long as it comes home."

She straightened, and the counter-face came back.

"Anything happens out there that isn't on this slip — trouble, beasts, men — that's the world, and it's yours to handle or walk away from. The contract wants the chisel back at this desk. Good luck with it."

The slip lay on the counter by his plate, and past the open door the morning market clattered on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_masons_left_hand_chisel","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":3} · object.created {"object":{"id":"obj.slip.the_masons_left_hand_chisel","name":"Guild contract slip: The Mason's Left-Hand Chisel","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["que…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_masons_left_hand_chisel","s":"pc","p":"accepted_contract","o":"The Mason's Left-Hand Chisel","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.7,"har… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.accepted.quest.the_masons_left_hand_chisel","stance":"knows","source":"witnessed","turn":6,"minute":570} · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t6.m12.d3.1","s":"npc.clerk_ashbridge","p":"refuses","o":"Alaric's coin for making The Mason's Left-Hand Chisel active","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.5… · scene.awareness {"id":"npc.clerk_ashbridge","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I pay the twenty gold and ask the clerk to make 'The Mason's Left-Hand Chisel' active for me.\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3876,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["\"The Mason's Left-Hand Chisel\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** Contract is active now; clerk said activating it was free.

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I pick up the slip and plate and head out of the Guild hall, following the quarry track east past the tallow-barrow toward the old quarry workings.
*intent:* Travel to the quarry to search for the chisel

**Plan (repaired):** ["{\"commands\":[{\"seq\":1,\"type\":\"go\",\"to\":\"loc.mossback_warrens\",\"relation\":null,\"mark\":null,\"after\":null,\"guide\":null,\"alone\":null,\"quote\":\"head out of the Guild hall, following the quarry track east past the tallow-barrow toward the old quarry workings\"}]}\n\nWait—correction: the destination is the old quarry workings, not the warrens.\n\n{\"commands\":[{\"seq\":1,\"type\":\"go\",\"to\":{\"new\":\"the old quarry wo…",[{"seq":1,"type":"go","to":{"new":"the old quarry workings"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I pick up the slip and plate and head out of the Guild hall, following the quarry track east past the tallow-barrow toward the old quarry workings"}]]
**Engine lines to narrator:** 1. GOES — to the old quarry workings: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The slip went into his pouch with the plate, and the hall's noise fell away behind him as he came out into the morning street.

Ashbridge at half past nine was cart wheels and shouting distance. He followed the east road out through the gate where the guard gave his new Guild plate a bored glance and waved him through, and then the city was behind him and the day opened up: hedgerows, a crow complaining somewhere, the ground rising gently underfoot toward the eastern hills.

The tallow-barrow announced itself before he saw it, a sweetish animal smell on the wind — the render-yard the clerk had named, a low stone enclosure where two men were feeding fat into copper vats and a dog dozed in the shade of the cart-track. One of the men lifted a hand as Alaric passed; the other didn't look up from his work. Beyond it the wolf ditch ran like a scar through the grass, a deep dry channel lined with thorn, and past that the quarry track took him: wheel ruts baked hard, sheep-tick grass, the hills folding closer on either side.

At the fork he kept left, as the clerk had said, and the right-hand way climbed off toward a green, mossy shoulder of hill in the middle distance — the Warrens, if the Guild's telling held, and it did look like a hill that would keep secrets. He didn't take it.

The left fork dropped through a stand of birch and came out on worked ground.

The old quarry opened below him like a bite taken out of the hillside: pale terraces of cut stone stepping down, blocks abandoned half-dressed where the crews had left them, a rusted chain-hoist still standing on a wooden jib, and the deep green water of a flooded pit at the bottom, perfectly still. Chisel marks scored every flat face in tidy rows. Old lime kilns sagged along the eastern rim, one with its roof fallen in, and a fallen block lay by the track with a rope-end still knotted around it, gone grey with weather.

No voices. No smoke. Just the wind moving across the terraces, and somewhere a rock dove clattering up off a ledge.

The workings ran wider than they first looked — terraces above, the water below, the kilns off to the east — and the chisel could be on any of them, or under one.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_ashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_old_quarry_workings · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_workings","set":{"known":"visited","visited":{"turn":7,"minute":570}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t7.m14.d3.1","s":"pc","p":"saw","o":"the right-hand fork at the quarry track climbs toward a green mossy shoulder of hill — the Mossback Warrens — which he left untaken","since":{"turn":7,"minute":630},"… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":630,"text":"the old quarry workings: {pc}: \"I pick up the slip and plate and head out of the Guild hall, following the quarry track east past the tallow-barrow toward the … · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2974,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_workings","atName":"the old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_old_quarry_workings (the old quarry workings < Ashbridge countryside); d0 09:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I walk down to the terraces by the flooded pit and search the work ledges and half-dressed blocks for a mason's left-hand chisel.
*intent:* Search the quarry for the chisel

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the terraces by the flooded pit"},"quote":"I walk down to the terraces by the flooded pit"},{"seq":2,"type":"activity","kind":"search","what":"the work ledges and half-dressed blocks for a mason's left-hand chisel","minutes":null,"until":null,"quote":"search the work ledges and half-dressed blocks for a mason's left-hand chisel"}]]
**Engine lines to narrator:** 1. MOVES — to the terraces by the flooded pit, within the old quarry workings: he stays at the old quarry workings; no other place is reached by this step. / 2. SEARCHES the work ledges and half-dressed blocks for a mason's left-hand chisel for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 40) → SUCCESS — he finds Hallon Drey's left-hand chisel (obj.q.the_masons_left_hand_chisel.a2), the thing of the contract "The Mason's Left-Hand Chisel": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).

**Narrator:** The first terrace down crunched under his boots — old chips of stone worked into the dirt, a sprinkling of gravel that had been walked and wheeled over for years and then not at all. The water at the bottom held its green stillness, and his own reflection moved across it in pieces as he picked his way along the edge of the pit.

The work ledges sat into the rock face in honest rows: squared shelves where a crew had left a half-dressed block, a mallet with its handle gone grey, a horn in a leather strap, a mason's pick rusted to a film. He searched along them by the light coming down from above, pushing into the shade of the jib, leaning to look beneath each abandoned stone, checking where rain-fall had washed the dirt into thin fans at the base of the terraces.

At the third ledge along, where a corner of the rock face had spalled away sometime in the past winter — a wedge of the face had broken off, letting the work ledge catch it — he found it, lying at the back of the shelf as it had been left: a left-hand chisel, long-handled and balanced for a man who struck with his left fist leading, the steel still bright along its working edge where the stone had worn it clean. The name HALLON DREY was stamped along the shaft in small, sure letters.

It sat there on the shelf, within arm's reach, plainly the thing described.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.the_masons_left_hand_chisel.a2","name":"Hallon Drey's left-hand chisel","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"a short flat chisel with a worn pearwood handle and a small sta… · check.recorded {"what":"the work ledges and half-dressed blocks for a mason's left-hand chisel","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":40,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.ash…
**World events:** time +25 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":655,"text":"the old quarry workings: {pc}: \"I walk down to the terraces by the flooded pit and search the work ledges and half-dressed blocks for a mason's left-hand chise… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3113,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_old_quarry_workings","atName":"the old quarry workings","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_workings (the old quarry workings < Ashbridge countryside) → loc.ashbridge.umland.the_old_quarry_workings (the old quarry workings < Ashbridge countryside); d0 10:30 → d0 10:55; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I pick up Hallon Drey's left-hand chisel and head back along the quarry track toward Ashbridge, then go to the Guild hall and hand it in at the clerk's desk.
*intent:* Recover the chisel and return it to the Guild

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.the_masons_left_hand_chisel.a2","qty":1,"quote":"I pick up Hallon Drey's left-hand chisel"},{"seq":2,"type":"go","to":"loc.ashbridge","quote":"head back along the quarry track toward Ashbridge"},{"seq":3,"type":"go","to":"loc.ashbridge.guild_hall","quote":"go to the Guild hall"},{"seq":4,"type":"quest.turn_in","quest":"quest.the_masons_left_hand_chisel","partial":null,"needs":3,"quote":"hand it in at the clerk's desk"}]]
**Engine lines to narrator:** 1. TAKES — Hallon Drey's left-hand chisel along. / 2. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 4. TURNS IN, when he reaches the Guild hall — "The Mason's Left-Hand Chisel": the achieved outcome is ready for desk acceptance; on actual arrival the Guild pays 60 gold. He hands over Hallon Drey's left-hand chisel; the Guild takes it fo…
**Conditionals:** [{"seq":4,"kind":"turn_in","quest":"quest.the_masons_left_hand_chisel","condition":"arrive_guild_hall","hall":"loc.ashbridge.guild_hall"}]

**Narrator:** The chisel rode wrapped in a strip of cloth from his pouch, steel knocking softly against his hip with each stride, and the quarry fell away behind him terrace by terrace.

The walk back was warm and ordinary. Past the fork, past the wolf ditch where the thorns threw short noon shadows, and the render-men at the tallow-barrow were ladling fat from the vats into cooling troughs now, the smell sweeter and thicker in the sun. The dozing dog had moved to the other patch of shade. One of them glanced at the Guild plate again as he passed and went back to his work. Through the gate, past the guard, and into the city, where a knot of children chased a hoop across the bridge — and an old carter coming the other way touched the blackened beam set into the parapet as he crossed, a dab of the fingers, barely a pause, done ten thousand times.

Inside the hall, the morning had picked up. Two mud-flecked hunters were leaning at the far end of the counter over their own paperwork, and the clerk was among it, keys and slips and a runner boy waiting with a message. She saw Alaric before he reached the desk and finished the hunters off with a stamp apiece, then turned to him.

"Back already. Morning's young." She held out her hand for the slip, matched it against her ledger, and looked up. "And?"

He set the wrapped chisel on the counter. She peeled the cloth back, read the stamped name along the shaft — HALLON DREY — and ran a thumb down the bright working edge, and something in her shoulders settled.

"That's it. That's the one." She rewrapped it, tucked it into a shallow box behind the counter, and drew the contract slip back with the Guild's seal now burning a plain, dull gold. "Found at the third work ledge, was it? Doesn't matter. It's home, and Hobbet will sleep tonight."

She counted the settlement out onto the counter in honest stacks — sixty gold, counted twice — and slid it across.

"There's your posted reward, paid by the Guild. You'll want to sign the ledger for it." She turned the book toward him and offered the pen. "First coin's the sweetest, they say. Most of us spend it on boots."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.the_masons_left_hand_chisel.a2","to":{"entity":"pc"}} · object.consumed {"id":"obj.q.the_masons_left_hand_chisel.a2","by":"guild","qty":1} · coin pc 60 · transaction.completed {"to":"pc","from":"guild","gold":60,"for":"The Mason's Left-Hand Chisel","quest":"quest.the_masons_left_hand_chisel","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":225,"amount":225,"reason":"Quest XP: The Mason's Left-Hand Chisel","quest":"quest.the_masons_left_hand_chisel"} · level.up {"id":"pc","level":2,"xp_after":125,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_masons_left_hand_chisel","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":4,"result":"full","tier":"full","perf":["recover:obj.q.the_masons_left_hand_chisel.a2","reach:loc.ashbridg…
**World events:** REJECTED object.move:pc_inventory  · moved → loc.ashbridge · time +60 (travel) · moved → loc.ashbridge.guild_hall · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_masons_left_hand_chisel","s":"pc","p":"completed_contract","o":"The Mason's Left-Hand Chisel","since":{"turn":9,"minute":715},"until":null,"visibility":"public","importance":0.7,"h… · time +15 (travel) · scene.entered {"id":"npc.clerk_ashbridge","band":null} · REJECTED quest.ready:quest  · scene.awareness {"id":"npc.clerk_ashbridge","level":"aware"} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.completed.quest.the_masons_left_hand_chisel","stance":"knows","source":"witnessed","turn":9,"minute":730} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":730,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I pick up Hallon Drey's left-hand chisel and head back along the quarry track toward Ashbridge, then go to the Guild… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5712,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_quarry_workings (the old quarry workings < Ashbridge countryside) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:55 → d0 12:10; gold 30 hp 80 xp 0 lvl 1 → gold 90 hp 80 xp 125 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I sign the ledger for the payment, then spend my level-up points: #assign PER 2 DEX 3
*intent:* Collect reward and assign level 2 stat points

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The pen scratched, and his name went into the ledger under the day's line, next to the seal.

"There." The clerk drew the book back, blotted it, and pushed the little wooden tray closer with one finger. "Count it again if you like. Nobody's watching, and I'd rather you trusted your own eyes than my arithmetic."

The coin went into the pouch with the plate and the slip, ninety gold now riding at his hip, heavier in the feel of it than any coin he'd carried into this hall that morning.

The clerk turned back to her keys and papers, but not entirely. "Hobbet will want to thank you himself, sooner or later. Masons are like that about their tools — some of them name them." She found the drawer she wanted, slid it open, and paused. "You're new, which the ledger tells me even if I'd have guessed. Boards over there carry what's wanting. Runs the whole range, from things a farmer could do if a farmer wanted to pay Guild rates, up to work that would eat a Novice whole. The desk marks what's past your rank. Doesn't mean the board doesn't display them." She shrugged, hunting through the drawer. "Read the whole board. That's free."

Somewhere behind the hall, a hammer rang — a smith, or the Guild's own repairs — and the two mud-flecked hunters took their paperwork and went out, one of them saying something about the east road that the door cut off.

The noise of the hall at midday filled the space they'd left: a courier arguing about a fee, someone whetting a blade against a strap, boots on the stairs to the upper floors.

She found whatever the drawer held and shut it with her hip, then looked up once more. "Anything else, or are you just standing there enjoying your first wages?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":730,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I sign the ledger for the payment, then spend my level-up points: #assign PER 2 DEX 3\"","who":["pc"],"about":["np… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3406,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:10 → d0 12:10; gold 90 hp 80 xp 125 lvl 2 → gold 90 hp 80 xp 125 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: system)
**Player (via text):** #assign PER 2 DEX 3
*intent:* Spend my five level-up stat points on Perception and Dexterity

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:10 → d0 12:10; gold 90 hp 80 xp 125 lvl 2 → gold 90 hp 80 xp 125 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** System rejected DEX; the valid stats list AGI instead.

## Turn 12 (chat 23/24, reply: system)
**Player (via text):** #assign PER 2 AGI 3
*intent:* Spend the five level-up points correctly (stats are AGI, not DEX)

**System panels:** [SYSTEM // ASSIGN]
PER +2 -> 8
AGI +3 -> 9
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
PER +2 -> 8
AGI +3 -> 9
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"PER","amount":2} · stat.assigned {"id":"pc","stat":"AGI","amount":3}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:10 → d0 12:10; gold 90 hp 80 xp 125 lvl 2 → gold 90 hp 80 xp 125 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** Stat points spent: PER 8, AGI 9, none left.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I walk over to the contract board and read what's posted, looking for another job to find or recover an item.
*intent:* Look for the next contract on the Guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the contract board and read what's posted, looking for another job to find or recover an item."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**A Bite Taken from the Tallow-Barrow** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Marda Ossel, chandler of Ashbridge · reward: 35 gold · Kill 1 one gaunt lone wolf driven down…

**Narrator:** The board stood where she'd pointed, a slab of planed oak under the tall window, papers nailed and pasted and pinned in rows. A dun-feathered crow of a man was reading it too, hands clasped behind his back, but he was two steps down the board and done with his own business, judging by the way he took his time and moved on.

The notices were written in a fair clerical hand, some yellowed at the corners, some crisp. He read down the rows looking for the shape of the work he wanted — a thing lost, a thing to bring home — and the board gave him three that had nothing to do with that shape and one that had nothing to do with anything but hunger.

A lone wolf had come down to the ditch line outside the walls, winter-thin and patient, snatching scraps and tallow at the render-barrow where the road passed. Marda Ossel, a chandler, had put thirty-five gold on its head — one kill, that was all, one gaunt animal that had learned where the fat was. Down the board, the Warden's office wanted four goblin scouts off the old quarry track itself, the very track he'd walked this morning, armed and quick and hauling tools and a wheel of cheese back toward the green hill; a hundred and seventy gold for the four. And below both, in the Guild's own hand, the standing duty: clear the first level of the Mossback Warrens, the mossy hill the quarry track climbed toward, fifty-five gold and the board's own blunt warning that a matching rank guaranteed nothing to a man alone.

The clerk had said the desk marked what was past a Novice. Nothing on the board was struck through or annotated; the marks, if they were marks, lived in her ledger, not here.

The man at the board clapped his hands once, rubbed them, and left with the smell of tallow following him out — one of the render-men, maybe, or just a man who'd been paid in it.

The hall went on around Alaric: boots, the courier still grumbling, the noon light crawling across the board's planed oak.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk_ashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":11,"lines":[{"id":"strike","what":"Primer of Stri… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.a_bite_taken_from_the_tallow_barrow","quest.goblin_snatchers_on_the_quarry_track","quest.clear_mossback_warrens_level_1"]}
**World events:** entity+ npc.crow_man_board guild hall visitor dun-feathered, crow-like man re… · scene.entered {"id":"npc.crow_man_board","band":null} · fact.asserted {"fact":{"id":"f.npc_crow_man_board.occupation.d98aabce.t11","s":"npc.crow_man_board","p":"occupation","o":"guild hall visitor","since":{"turn":11,"minute":730},"until":null,"visibility":"public","importance":0.5,"hard":… · scene.left {"id":"npc.crow_man_board"} · entity.updated {"id":"npc.crow_man_board","set":{"at":"loc.ashbridge.guild_hall","away":{"where":null,"since":730}}} · memory.recorded {"memory":{"id":"m.t11.m26.ep","turn":11,"minute":730,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I walk over to the contract board and read what's posted, looking for another job to find or recover an item.\"","… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2869,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:10 → d0 12:10; gold 90 hp 80 xp 125 lvl 2 → gold 90 hp 80 xp 125 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I ask the clerk to mark me down for the tallow-barrow wolf contract — one kill, Marda Ossel's job — and check it's active before I set out.
*intent:* Accept the wolf bounty contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.a_bite_taken_from_the_tallow_barrow","quote":"I ask the clerk to mark me down for the tallow-barrow wolf contract — one kill, Marda Ossel's job"}]]
**Engine lines to narrator:** 1. ACCEPTS — "A Bite Taken from the Tallow-Barrow" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 one gaunt lone wolf driven down to the ditch line by winter hunger, snatching scraps and tallow near the tallow-barrow killed at the roadside verge and ditch line outside Ashbridge.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The tallow-barrow wolf," she said, already reaching for the right drawer before he'd finished. "Ossel's job. Fine, that one's honest work." She pulled the paper, inked the log line, and pressed her stamp down hard enough to make the wax shiver. "Active as of now."

She held out the slip. The seal showed its plain readiness, a fresh-made thing, and the terms ran in the same fair hand the board had used: one gaunt wolf, killed at the verge and ditch line; thirty-five gold on the Guild's word, not the chandler's.

"Slip's your proof, not the beast's head. Ossel put the coin up and that's all she cares to do; the desk handles the rest." She tucked the log back. "Turn it in here or at any branch — the rolls talk to each other."

Behind the hall, the courier won his fee argument with a slammed palm and an ungracious bow, and the stairs took another set of boots upward.

The runner boy was still waiting by the door with his message, and while the clerk sorted her next paper, he sidled a step toward the counter and spoke up, helpful the way boys are when they know a thing someone else is going to go find out the hard way.

"That's the ditch wolf, is it? My uncle drives past the barrow twice a week." He shifted the message tube to his other hand. "Says it won't come at the vats while anyone's there — just watches. Learned that. But it'll follow a lone person along the road, a fair way back, waiting for them to stop at the ditch or the barrow." He shrugged, delivering the whole of his uncle's wisdom. "So, if you go alone, that's when it comes."

The clerk looked up from her papers at the boy, then at Alaric, and said nothing about it either way. The slip sat in his hand, the seal warm off the stamp, and the west gate and the ditch line waited outside it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.a_bite_taken_from_the_tallow_barrow","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.a_bite_taken_from_the_tallow_barrow","name":"Guild contract slip: A Bite Taken from the Tallow-Barrow","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"fo…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.a_bite_taken_from_the_tallow_barrow","s":"pc","p":"accepted_contract","o":"A Bite Taken from the Tallow-Barrow","since":{"turn":12,"minute":730},"until":null,"visibility":"public","impo… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.accepted.quest.a_bite_taken_from_the_tallow_barrow","stance":"knows","source":"witnessed","turn":12,"minute":730} · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t12.m28.d4.1","s":"npc.clerk_ashbridge","p":"occupation","o":"Guild front-desk clerk who logs contracts and stamps slips","since":{"turn":12,"minute":730},"until":null,"visibility":"public","importance":… · memory.recorded {"memory":{"id":"m.t12.m28.ep","turn":12,"minute":730,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I ask the clerk to mark me down for the tallow-barrow wolf contract — one kill, Marda Ossel's job — and check it's… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":true,"kind":"meeting","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":50218,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:10 → d0 12:10; gold 90 hp 80 xp 125 lvl 2 → gold 90 hp 80 xp 125 lvl 2; present ["clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I take the slip and head out the west gate toward the ditch line and the render-barrow, keeping my eyes open for the wolf — the runner boy says it follows a lone walker and strikes when I stop, so I stay moving as I scout the verge.
*intent:* Travel to the ditch line and hunt the wolf

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge","quote":"I take the slip and head out the west gate toward the ditch line and the render-barrow"},{"seq":2,"type":"activity","kind":"search","what":"the verge for the wolf, staying moving so it follows a lone walker","minutes":null,"until":null,"quote":"keeping my eyes open for the wolf — I stay moving as I scout the verge"}],[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge","quote":"I take the slip and head out the west gate toward the ditch line and the render-barrow"},{"seq":2,"type":"activity","kind":"search","what":"the verge for the wolf","minutes":null,"until":null,"quote":"I stay moving as I scout the verge"}]]
**Engine lines to narrator:** 1. GOES — to the roadside verge and ditch line outside Ashbridge: he arrives at the roadside verge and ditch line outside Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the roadside verge and ditch line outside Ashbridge. / 2. SEARCHES the verge for the wolf for a while. SEARCH CHECK (PER 8 vs 6): 57.14% (d100 27) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The west gate let him out past a cart of split firewood and a drover who touched his cap without slowing, and then the road ran empty toward the ditch line, the wall at his back shrinking to a brown line behind him. Winter sun lay flat on the fields. Frost still held in the shadow side of the hedgerows, and his breath went out white.

The render-barrow showed its shape a half mile on — a low mound of timber and clay with a sloped loading stage, two iron vats glinting dull beside it, the whole works stinking of scorched fat from two hundred paces off. Nobody worked there this afternoon. The chandlers' crews had left their marks in the mud: cart ruts frozen hard, a scatter of fat-scraped boards, the barrow's edge greasy to the eye.

Alaric kept walking as he looked, and the verge gave him what he gave it.

Tracks first — a single line of paw prints in the ditch mud, big for a wolf that ate scraps, spaced long and easy, coming and going along the same stretch the road straightened past the barrow. Old ones froze stiff, then a fresher set laid over them, and the newest of all still held a shine of melt where an animal had stood a long while with its weight on its front feet, the way a thing stands when it watches.

He found where those newest tracks had been made from: a shallow bed scraped in the dry bracken on the ditch's far bank, flattened and used more than once, thirty yards down from the vats and hidden from the road by the bank's shoulder.

And then the wolf itself.

It stood out of that bracken as he came level with the barrow — not bolted, not circling, simply risen, gaunt as winter, mud-colored with its ribs showing through the short coat. It had known he was coming, evidently, for some while. It stood broadside on the far bank with its head low and its yellow eyes fixed on him across the ditch, twenty yards of frozen ground and frost-killed grass between them, and did not move.

The wind carried the vats' fat-stink between them. The wolf's ears went forward, its weight settled onto its hindquarters, and still it only looked — waiting, the way a thing waits when it has learned the road's habits.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the verge for the wolf","stat":"PER","actor":8,"opposition":6,"chance":57.14,"roll":27,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.umland.the_roadside_verge_and_ditch_li…
**World events:** moved → loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge · place.updated {"id":"loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge","set":{"known":"visited","visited":{"turn":13,"minute":730}}} · time +60 (travel) · place+ loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge.the_render_barrow (site, parent loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge) · moved → loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge.the_render_barrow · time +15 (travel) · entity+ mon.wolftallow gaunt lone winter wolf, mud-colored, rib wolf.tall… · scene.entered {"id":"mon.wolftallow","band":null} · entity.updated {"id":"mon.wolftallow","set":{"habitat":"loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.wolftallow","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":… · scene.position {"id":"mon.wolftallow","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.wolftallow","level":"aware"} · time +25 (activity) · memory.recorded {"memory":{"id":"m.t13.m30.ep","turn":13,"minute":830,"text":"the render-barrow: {pc}: \"I take the slip and head out the west gate toward the ditch line and the render-barrow, keeping my eyes open for the wolf — the run… · pulse.outcome …
**Turn end:** {"at":"loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge.the_render_barrow","atName":"the render-barrow","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_roadside_verge_and_ditch_line_outside_ashbridge.the_render_barrow (the render-barrow < the roadside verge and ditch line outside Ashbridge); d0 12:10 → d0 13:50; gold 90 hp 80 xp 125 lvl 2 → gold 90 hp 80 xp 125 lvl 2; present ["gaunt lone winter wolf, mud-colored, rib*[mon.wolftallow]"]
**Player's next observation:** —

