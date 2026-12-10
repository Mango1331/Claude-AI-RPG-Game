# Digest 20261210-033410Z-nt_p2_mage (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Mage as my base class.
*intent:* Pick the class in my style

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane Ward [Defensive] | Cost 10 MP | Effect: create a Barrier with Barrier HP equal to: 6 + (WIL × 1.50). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
- Flame Lance [Offensive] | Cost 16 MP | Range LONG | Raw = 16 + INT × 2.375 + MATK
- Arcane Wave [Offensive] | Cost 14 MP | Range MEDIUM AREA chosen band | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 8 + INT × 1.25 + MATK | Effect: Choose a visible target within range. Resolve damage separately against opponents and explicitly attacked NPC targets in that target's Range Band after declared movement; bystanders are spared; no cluster or direction restriction. Other bands are not hit.
- Blink [Utility] | Cost 8 MP | Effect: instantly reposition by up to 1 Range Band to a plausible visible unoccupied position. No attack is included.
- Focused Ward [Defensive] | Cost 14 MP | Effect: create a Barrier with Barrier HP equal to: 10 + (WIL × 2.00). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
Starter Gear, equipped when Step 2 is complete: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I pick Arcane Bolt and Arcane Ward as my two skills.
*intent:* Finish character creation with two legal starter skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 7 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I walk along the road toward Ashbridge and head for the Adventurers' Guild to register.
*intent:* Travel to the guild and register as an adventurer

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk along the road toward Ashbridge and head for the Adventurers' Guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road ran straight and dry toward the walls, and carters took the middle of it while walkers kept to the verge, where the grass stood flattened by years of feet. Ashbridge grew by degrees: a watchtower first, then rooflines, then the smell — tanneries, sharp and sour, riding over everything else like a lid on a pot.

The gate was timber and stone, manned by two guards who looked at traffic more than at people. A woman with a hound on a rope paid a toll for the two of them; the guard let the beast sniff his hand and waved her through. Alaric passed with no more ceremony than that, and the street swallowed him.

Morning was in full work. Someone was boiling glue — the smell of it cut through even the tanneries, marrow-sweet and heavy. Hide stalls lined a lane mouth, skins stretched on frames, a boy with a scraping knife working one side while a man argued prices on the other. Cooksmoke, horse dung, a bell somewhere ringing the quarter hour. Nothing slowed him.

The Guild hall stood off a small square where three roads met, and it was no trouble to find: the sword-and-staff crossed behind a round shield, bronze on dark green, hung out from an iron bracket above the door. Under it, a man with plaster dust to his knees stood reading a notice posted by the entrance, lips moving.

Inside, the air was cooler. A long counter, a clerk behind it sorting papers, a board on the far wall thick with notices. Two hunters at the counter's other end were counting something out of a pouch into the clerk's hand, slow, coin by coin, while the clerk checked each piece against a scale.

The clerk finished with the hunters, saw them off with a nod, and turned to Alaric.

"Morning. Registration or business?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.three_wolves_off_the_quarry_track","title":"Three Wolves off the Quarry Track","kind":"guild_contract","client":"Tanner's row of Ashbridge","giver":null,"rank":"Novice","level":4,"qtype":"standard",… · quest.created {"quest":{"id":"quest.two_tusked_boars_in_the_barley_fields","title":"Two Tusked Boars in the Barley Fields","kind":"guild_contract","client":"Reeve of the Ashbridge countryside hamlets","giver":null,"rank":"Novice","lev… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.cull_one_feline_predator_at_public_roadside_verge_outside_ashbridge","title":"Cull one feline predator at public roadside verge outside Ashbridge","kind":"guild_contract","client":"Guild posting, As… · quest.created {"quest":{"id":"quest.the_tinderbox_at_the_charcoal_burners_clearing","title":"The Tinderbox at the Charcoal-Burner's Clearing","kind":"guild_contract","client":"Old Merrin, charcoal-burner of the Ashbridge countryside",…
**World events:** place+ loc.ashbridge.umland.old_quarry_track_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.old_quarry_track_east_of_ashbridge","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ realm.duskreach.barley_fields_of_the_ashbridge_countryside (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.barley_fields_of_the_ashbridge_countryside","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place.updated {"id":"loc.ashbridge.umland","set":{"populations":[{"anchor":"feline","species":"feline predator","levels":[1,1]}]}} · place+ loc.ashbridge.umland.charcoal_burners_clearing (site, parent loc.ashbridge.umland) · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.clerk_ashbridge guild clerk clerk behind the long counter of the a… · scene.entered {"id":"npc.clerk_ashbridge","band":null} · entity.updated {"id":"npc.clerk_ashbridge","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_ashbridge.occupation.97847664.t3","s":"npc.clerk_ashbridge","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.clerk_ashbridge","turn":3,"minute":555,"text":"f…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** Registration, please. I'd like to sign up as an adventurer.
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"Registration, please. I'd like to sign up as an adventurer."}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** "Registration." The clerk pulled a ledger across the counter and squared it. "Right. Sit or stand, either way, it takes a minute."

She uncapped an ink bottle, then looked up. "Twenty gold, one time, and it's done. That covers your plate, your entry in the rolls, and the branch share so any hall in the kingdoms will know you." A wave at the board behind her. "What it doesn't cover is work. You take a contract from that board or any other, the reward is separate."

The pen scratched as she opened the ledger to a fresh line. "Now. Name, spoken slow, so I spell it as it's spelled. Where you came from, if you care to say — not required. And you read and write? Some can't, and that's no shame; we mark the plate plain instead."

She set a blank registration slip on the counter, smoothed it flat with two fingers, and held out the pen.

"One more thing, and I say it to everyone, so don't take it personal." A glance at the staff slung at his side, the robes, back up. "The Guild's ranks run Novice up to Legend, and that's standing with us — it comes with time and closed contracts. The stone behind that wall there measures something else, what you actually are, and no clerk grants that or takes it away. The two are not the same thing, whatever the stories in taverns say. Twenty gold. Still want it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"Registration, please. I'd like to sign up as an adventurer.\"","who":["pc"],"about":["npc.clerk_ashbridge"],"witnesse… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3815,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** "Alaric — A-L-A-R-I-C. Yes, I read and write." I count out twenty gold and hand it over.
*intent:* Pay the 20 gold registration fee and complete Guild registration

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":null,"quote":"I count out twenty gold and hand it over."}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"I count out twenty gold and hand it over."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coin went piece by piece onto the scale, the clerk's eye on the balance the whole way, and when the last one settled she swept them into a drawer and wrote as she spoke.

"Alaric. No surname?" She waited a beat, then shrugged and closed the line. "Plenty don't give one. Ashbridge hall, this morning, one of twenty." The ledger shut with a thump.

"Through that door, left side. The stone."

It was a side alcove off the hall, a shoulder-high pillar of grey crystal worn glossy at hand height from years of palms. A brass ring bolted to the floor marked where to stand. The clerk followed and leaned on the doorframe, arms crossed, the practiced slouch of someone who watched this a dozen times a week.

"Flat hand on the stone. It does the rest."

The crystal went from grey to a faint deep blue under his palm, cool at first, then warming slightly, like a stone kept near a hearth. Light crawled in the pillar's heart, gathered at the top, and settled into a single steady glow that a small brass plate beside it caught and held.

The clerk read the brass without moving from the frame. "F. That's where nearly everyone starts, so no news there." Pushing off the frame, she dug into a drawer by the pillar and came back with a palm-sized plate of dark steel. The sword-and-staff shield was stamped on its face, plain, no notches on the rim yet; she turned it over and showed the back: ALARIC — ASHBRIDGE HALL, and a registry number below.

She held it out. "Yours. Don't lose it — a replacement costs, and the plate is who you are at any desk from here to Blackgate. Notches come with rank; you've none yet, and everyone starts the same way."

Back at the counter she straightened a stack of papers that needed no straightening.

"Board's over there, if you're after work. Novice notices get posted daily. Read them before you take one — questions cost nothing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.clerk_ashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Alaric — A-L-A-R-I-C. Yes, I read and write.\" I count out twenty gold and hand it over.\"","who":["pc"],"about":[… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1831,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_ashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

