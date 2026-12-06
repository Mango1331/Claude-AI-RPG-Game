# New and rewritten content for Avereth World Lore v0.15 (draft, scratchpad only).
# Each entry: comment, keys, order, content. Realm rewrites replace content of uid 42-46.

REALMS = {
42: dict(content="""VALEDORN CROWN [CANON + PUBLIC CUSTOM]
Position: central Avereth. Capital: Crownheart. Strongest human kingdom. Public S-ranks: 3.

The political and commercial heart of the human kingdoms: deep noble lineages, a broad administration, old military institutions, roads, river trade and merchant houses, one of the largest Guild headquarters, and Avereth's most renowned temples and healer orders, where most known soul-return specialists serve. Temples are influential, but it is no theocracy. Its strength is breadth: coalitions and rivalries constrain the Crown, and its S-ranks are a deterrent its allies rely on.

WAYS (tendencies, not rules): limestone, timber frames and tiled roofs, house arms over gates, temple bells for the hours. Power rests on written rights (charters, temple land, ferry, hunting and dungeon licences); a seal or a patron's name makes a promise good, and strangers are asked whose people they are. Registered adventurers are respectable; armed strangers without papers draw wary looks. Names: a given name with a place or trade (Edric of Fenholt, Alys Cooper); great families are Houses; inns like the Mitre and Key."""),
43: dict(content="""CAELRETH [CANON + PUBLIC CUSTOM]
Position: western Avereth. Capital: Asterhall. Top-tier human kingdom. Public S-ranks: 2.

The magical research and training center of the human kingdoms: colleges and academies, Skill-Stone study and trade, enchantment research, ritual theory, archives and old mage families that guard rare Evolution knowledge. Its western reaches border the Verdant Fang Court; relations are cautious but often scholarly and commercial.

WAYS (tendencies, not rules): slate roofs, glass and towers in the towns, seals on doors. Knowledge has owners, and a college testimonial or a house seal makes a promise good; strangers are asked which house or college they come from. Rank without learning counts little in a salon; adventurers are useful as collectors and escorts. Outside the towns farmers distrust mages and their fees: not every citizen is a Mage, not every village a laboratory. Names: longer given names and titles (Magister Ilvane Corse, Tessaly of the Third College); inns like the Lens and Ladle."""),
44: dict(content="""DUSKREACH [CANON + PUBLIC CUSTOM]
Position: southeastern marches. Capital: Blackgate. Regional human kingdom. Public S-ranks: none.

The hard frontier of the human kingdoms: Monsters in forest, moor and hill are a daily fact, and Monster hunting, mercenary companies, garrisons, Guild contracts and the Monster-material trade sustain it. Strong B/A-rank commanders lead it, but without a known Full-Divine protector it relies on fortifications, alliances (Valedorn above all), the Guild and careful diplomacy. Its eastern marches face the Ashen Scale Dominion; incidents stay short of war.

WAYS (tendencies, not rules): fieldstone, patched walls, palisades and watchtowers; horns and smith hammers; smoked meat and game. Almost everything is contracted (protection, service, border rights), and a spoken word with a named surety makes a promise good; strangers are asked what they can do. Rank is protection, and adventurers are wanted, courted and blamed. Where security holds, markets are busy and people prosper. Proud of the march, sore about leaning on Valedorn. Names: short given names and bynames from deeds or trades (Bran Coldhand, Wenna Spearwife); inns like the Broken Spear."""),
45: dict(content="""ASHEN SCALE DOMINION [CANON + PUBLIC CUSTOM]
Position: volcanic eastern highlands. Seat: Cinder Throne. Strongest recognized monster realm. Public S-ranks: 3.

The Dominion is ruled by ancient draconic and scaled bloodlines alongside other fire- and mountain-adapted monster species. Strength, bloodline, territory, oath and personal authority matter more than human-style bureaucracy. Some rulers think in centuries. Its western territories border Duskreach; incidents there stay short of a war that could draw S-ranks in. It is not uniformly evil or permanently at war with humans; trade, negotiation and internal rivalry are possible.

WAYS (tendencies, not rules): order is a web of personal oaths: who swears owes service, who accepts owes protection, and oaths are sworn in public and remembered, often longer than humans remember them. Kobolds, a small scaled people of their own, mine, carry, interpret and trade; drakes and ash-hounds are beasts, not people. Halls are cut into basalt above warm springs and ash-fields. Humans meet the Dominion at border markets and oath-stones, and lineages sometimes hire human adventurers against poachers or oath-breakers. Quarrels with Duskreach are often about what an old oath said. Names: lineage names (the Line of Cinderfall); kobolds pair a short name with their oath-group (Skarri of the Ember Oath)."""),
46: dict(content="""VERDANT FANG COURT [CANON + PUBLIC CUSTOM]
Position: ancient western forests. Seat: Thornheart. Top-tier monster realm. Public S-ranks: 2.

The Court is a loose ancient polity of powerful beast lineages, transformed predators, forest spirits and other intelligent woodland species. Status is negotiated through territory, lineage, favors, challenges and old pacts rather than a human-style crown. Relations with Caelreth include trade, magical research, territorial disputes and occasional cooperation.

WAYS (tendencies, not rules): every lineage holds a territory marked by scent, notches and stones, and crossing it asks leave; the Court is that bargaining, not a palace. Many forest animals are not people at all. Humans meet the Court through duties and favours rather than coin (planting, keeping silence, guarding a spring), and a favour owed binds both sides. Ritual challenges exist but are rare and serious; a champion may stand for a lineage. Spirits and beasts often want different things. Names: titles of place and role rather than personal names (Keeper of the Ridge, She Who Walks the Fen)."""),
}

NEW = [
# ---------------- subcultures (narrow keys, never realm or city names) ----------------
dict(comment="SUBCULTURE — Temple wardens", order=240,
 keys=["temple warden", "temple wardens", "wardens' lodge", "warden's lodge", "wardens of the dead", "grey wardens"],
 content="""SUBCULTURE — TEMPLE WARDENS [PUBLIC CUSTOM]
A grey-clad order of Valedorn's temples that keeps graves, crypts and the gates of the dead. At dusk wardens ring their gates shut and ask latecomers their name and business, not their Rank; they open the way to what they guard rather than sell it. To them the restless dead are a duty, not an enemy: a grave kept, a name spoken and a wrong righted end more hauntings than blades do, though wardens carry swords and ask the Guild for help when the dead outnumber them. They keep burial rolls and know the old graveyards by heart."""),
dict(comment="SUBCULTURE — River folk: tolls, barges, ferries", order=200,
 keys=["river toll", "bridge toll", "toll-keeper", "toll keeper", "tollkeeper", "bargeman", "bargemen", "bargefolk", "ferry right", "ferry rights", "ferryman", "ferrymen", "river trade"],
 content="""SUBCULTURE — RIVER FOLK [PUBLIC CUSTOM]
On Valedorn's rivers, and on the river roads into Duskreach, life runs on tolls, barges and ferry rights. A toll or a ferry right is property, inherited, sold or leased, and its holder answers for the crossing; tolls are posted, not haggled, and a sealed toll-chit from one post is shown, and often argued over, at the next. Merchant houses with barges behave like a second nobility. Bargefolk keep their own hours by the water, marry along the river and know every ford, weir and weir-keeper; a flood or a broken weir is everyone's business."""),
dict(comment="SUBCULTURE — The great houses", order=200,
 keys=["great house", "great houses", "noble house", "noble houses", "royal court", "Crownheart court", "court of Crownheart", "patronage"],
 content="""SUBCULTURE — THE GREAT HOUSES [PUBLIC CUSTOM]
In Crownheart and on the seats of Valedorn's nobility, favour is the currency: great Houses compete for offices, marriages and the ear of the Crown, and a patron opens doors to teachers, healers and posts that money alone cannot. Old sword-lines, newer office-holders and merchant families with bought titles each look down on the others. A House answers for its people and expects loyalty back. Far from the capital, a House is mostly a steward, a seal on a charter and a name on the tithe roll."""),
dict(comment="SUBCULTURE — Colleges and mage houses", order=215,
 keys=["college", "colleges", "collegium", "magister", "magisters", "mage house", "mage houses", "Council of Seals", "disputation", "disputations", "academy blue"],
 content="""SUBCULTURE — COLLEGES AND MAGE HOUSES [PUBLIC CUSTOM]
Caelreth's learning has two homes. Colleges and academies are chartered bodies with rights of their own: fees, examinations, scholarships for the gifted, testimonials that open doors, and people in academy blue. The old mage houses hold knowledge as family property and teach as a favour, on conditions of their own. They quarrel over students, techniques and dungeon rights, and both sit on the Council of Seals. Refusal is common: a house's knowledge is not sold to whoever asks, and copying a guarded page can be a crime, though copying is a student's first rite."""),
dict(comment="SUBCULTURE — Border groves of the Court", order=200,
 keys=["border grove", "border groves", "grove right", "grove rights", "scholar's post", "scholars' post", "Court envoy", "leave of the Court", "notched stone", "notched stones"],
 content="""SUBCULTURE — BORDER GROVES [PUBLIC CUSTOM]
On Caelreth's western edge the forest belongs to the Verdant Fang Court. Border groves allow agreed gathering of wood, herbs and honey within marks of notched stone; taking more, or felling a marked tree, can cost the whole village its agreement. Scholars work only from posts the Court permits and go further only with leave, often as half-diplomats. Entering a grove may ask a small rite: a greeting spoken aloud, a gift left at the edge. Clearing-villages and the Court argue over every new field."""),
dict(comment="CUSTOM — Country faith", order=195,
 keys=["wayside shrine", "wayside shrines", "roadside shrine", "field shrine", "field shrines", "village shrine", "spring blessing", "hedge-wise", "hedge witch", "hedge-witch", "memorial stone", "memorial stones"],
 content="""CUSTOM — COUNTRY FAITH [PUBLIC CUSTOM]
Beyond the great temples, faith lives in small places. Valedorn's roads have wayside shrines where travellers leave a coin or a candle for a safe road. Caelreth's farmland keeps field shrines and spring blessings, and a hedge-wise who heals for bread rather than fees is trusted over a magister. Duskreach names its dead on memorial stones by gates and fords, and hunters touch them before a hunt. People disagree about what, if anything, answers these gestures; no one is asked to prove it."""),
dict(comment="SUBCULTURE — Marchers and the east forts", order=200,
 keys=["east fort", "east forts", "eastern fort", "eastern forts", "beacon", "beacons", "beacon-keeper", "marcher", "marchers", "war council", "garrison"],
 content="""SUBCULTURE — MARCHERS AND THE EAST FORTS [PUBLIC CUSTOM]
Duskreach's eastern forts face the Dominion across ash-dark hills. Rank there is earned: commanders of proven merit are the march's real nobility, and an order in an emergency is obeyed first and argued after. Beacon chains run from fort to fort toward Blackgate; a lit beacon closes gates and calls in patrols, and a keeper who lights a false one is shamed for life. Garrisons rotate, mercenary companies are neighbours, and a soldier's year is wall duty, drill and long quiet watches where nothing comes."""),
dict(comment="SUBCULTURE — Moor and hill folk", order=200,
 keys=["moor village", "moor villages", "moorfolk", "moor folk", "peat-cutter", "peat-cutters", "peatcutter", "hill clan", "hill clans", "bog-iron", "bog iron", "moot", "guest-right"],
 content="""SUBCULTURE — MOOR AND HILL FOLK [PUBLIC CUSTOM]
In Duskreach's moors and hills, villages protect themselves. Households meet at a moot, elect a captain for the bad seasons and settle quarrels by custom before any Crown officer arrives. They cut peat, smelt bog-iron, herd sheep and trade in kind more than coin. Guest-right binds host and guest alike: whoever eats under a roof is owed safety there and owes it back, and a breach is long remembered. Turf roofs, stone folds and cairns mark the land; some villages spare a beast that keeps worse ones away."""),
dict(comment="SUBCULTURE — Hunters' lodges and the hide trade", order=200,
 keys=["hunters' lodge", "hunters lodge", "hunting lodge", "hide trade", "bone glue", "glue-boiler", "glue-boilers", "hide-buyer"],
 content="""SUBCULTURE — HUNTERS' LODGES AND THE HIDE TRADE [PUBLIC CUSTOM]
In Duskreach hunting is a trade with its own houses. A hunters' lodge takes apprentices, keeps a tally of beasts taken and shares word of tracks and dens among its members; a lodge's word on a hunter weighs like a reference. Hides, bone, horn and glands go from the lodges to tanners, glue-boilers and armourers: bone glue and hardened hide are the march's great exports, and the stink of the tan-yards is the smell of money. Hunters set aside a share of the next kill for the families of their dead."""),
dict(comment="SUBCULTURE — Border markets and oath-stones", order=215,
 keys=["border market", "border markets", "oath-stone", "oath-stones", "oath stone", "oath stones", "guest-oath", "oath-witness", "oath-witnesses", "market peace"],
 content="""SUBCULTURE — BORDER MARKETS AND OATH-STONES [PUBLIC CUSTOM]
Where Duskreach meets the Dominion, trade happens under oath. A border market opens at an oath-stone: both sides swear market peace before an oath-witness, weapons stay sheathed, and a quarrel goes to the witness, not the blade. Kobold traders and interpreters are common there; Dominion goods (volcanic glass, sulphur, worked bronze, drake leather) meet Duskreach hides, horses and grain, and the Guild comes as a guest, not a host. Breaking market peace shames a whole party, and the witness may close the market to it."""),
# ---------------- guild, calendar, feasts ----------------
dict(comment="GUILD — Emblem, plate and hall customs", order=275,
 keys=["guild badge", "guild emblem", "guild crest", "Guild plate", "guild plaque", "guild sigil", "plaque", "registration", "register", "register with", "register as", "registry number"],
 content="""GUILD — EMBLEM, PLATE AND HALL CUSTOMS [CANON]
Every branch of the Adventurers' Guild uses the same emblem: a sword and a staff crossed behind a plain round shield, bronze on dark green. A member carries the Guild plate, a palm-sized plate of dark steel stamped with the emblem and the holder's Guild Rank; the back bears the holder's name, the hall of registration and a registry number, and the rim gains one notch for each Guild Rank above Novice. The plate never shows Power Rank. Halls differ in building and manners, never in emblem. Many halls keep a roll of the lost, and old members keep the plates of friends."""),
dict(comment="CALENDAR — The common week", order=230,
 keys=["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "weekday", "weekdays", "day of the week", "Hearthday", "Ploughday", "Millday", "Forgeday", "Marketday", "Lampday", "Restday", "market day", "market-day"],
 content="""CALENDAR — THE COMMON WEEK [CANON]
The human kingdoms share a seven-day week: Hearthday, Ploughday, Millday, Forgeday, Marketday, Lampday, Restday. Earth's weekday names do not exist in Avereth; never use them. The great market falls on Marketday; much work pauses on Restday, though no trader or Guild hall need close. Count from the engine's day: Day 1 was a Hearthday, Day 7 a Restday, Day 8 a Hearthday again. Name a weekday only when it matters. The Dominion counts by oaths, the Court by seasons; border markets use the human week."""),
dict(comment="CUSTOM — Feasts of the year", order=190,
 keys=["festival", "festivals", "feast day", "feast-day", "holiday", "holidays", "harvest home", "harvest festival", "midwinter", "midsummer", "Charter Day", "Beacon Night"],
 content="""CUSTOM — FEASTS OF THE YEAR [PUBLIC CUSTOM]
Feasts follow the seasons. The engine keeps no season or feast date, so treat a feast as something people remember, talk of or prepare for, hold one only when play has established the time of year, and never invent one to fill a scene. Everywhere: sowing blessings, harvest home with shared tables, midwinter lamps in windows for the dead and the absent. Valedorn towns keep Charter Days, when a town's rights are read aloud at the gate and the crafts walk in procession. Caelreth's colleges open their halls for a week of public disputations each spring. Duskreach keeps Beacon Night: once a year every beacon is lit on purpose, for the fallen, and only then is a lit beacon no alarm."""),
# ---------------- undead and spirits ----------------
dict(comment="WORLD — The restless dead", order=235,
 keys=["undead", "restless dead", "ghoul", "ghouls", "ghast", "ghasts", "skeleton", "skeletons", "risen dead", "revenant", "revenants", "barrow mound", "burial mound", "barrowfield", "barrow field", "haunted"],
 content="""WORLD — THE RESTLESS DEAD [PUBLIC KNOWLEDGE]
The dead do not rise without a cause: an unburied or dishonoured death, a broken grave, an oath or curse, dungeon mana or rare death-magic. They stay where their cause is and do not breed. Bound skeletons repeat a last duty; carrion ghouls gather where the poor or the fallen were buried badly, and older crypt-ghouls lie deeper; a thinking undead is rare and old. Outside Dungeons, folk trust burial, consecration, restitution or a broken bond to lay a haunting to rest, while fighting ends only the dead in front of you. Not every grave is haunted."""),
dict(comment="WORLD — Spirits", order=230,
 keys=["ghosts", "ghost story", "ghost stories", "will-o'-the-wisp", "will-o-wisp", "apparition", "apparitions", "spectre", "specter", "phantom", "forest spirit", "forest spirits", "river spirit", "spring spirit", "grove spirit", "restless spirit", "haunting", "hauntings"],
 content="""WORLD — SPIRITS [PUBLIC KNOWLEDGE]
A spirit is bound to something: a place (spring, grove, bridge), a death or wrong, a mana source, or a lineage of the Verdant Fang Court. What binds it shapes what it wants: protection, rest, remembrance, balance, a message carried. It is not hostile by nature; it answers what is done to the thing it is bound to. Gifts, respect, a kept prohibition or a righted wrong can settle one; some must be fought, few bargain. Wisps of moor and fog may be curious or misleading; following one is a risk, not a curse."""),
# ---------------- species cards ----------------
dict(comment="SPECIES — Goblins", order=225,
 keys=["goblin", "goblins", "hexer", "hexers"],
 content="""SPECIES — GOBLINS [PUBLIC KNOWLEDGE]
Small, quick and wiry, and fully sapient: speech, tools, plans and lies; a few become hexers. Most live in warrens of dozens under a chief, often with a shaman; others form outposts, raider bands, trading families or hired troops. Space, metal, salt and food draw them to quarries, stores and tools in hard winters. Signs: tally marks on stone, stolen tools, snares, smoke from earth holes. In its own warren a band fights for it; elsewhere a ransom, a trade in salt or metal, a truce or fear of something worse may stop a fight. Warrens that raid human land are hunted as raiders."""),
dict(comment="SPECIES — Kobolds", order=225,
 keys=["kobold", "kobolds"],
 content="""SPECIES — KOBOLDS [PUBLIC KNOWLEDGE]
Small and scaled, goblin-sized but not goblins: a sapient people of the Ashen Scale Dominion with an oath tradition and craft pride, working as miners, carriers, interpreters and traders at border markets. They live in oath-groups bound to a lineage or to each other; an oath is public and remembered. Signs: oath-cords knotted at the wrist, soot-dark hands, careful speech in more than one tongue. A witness present, a better trade or the shame a broken oath brings on the whole group often weighs more than a quarrel. Loyalty is personal: a kobold may be oathless, an exile, a sceptic or simply hostile."""),
dict(comment="SPECIES — Ogres", order=225,
 keys=["ogre", "ogres", "troll", "trolls"],
 content="""SPECIES — OGRES [PUBLIC KNOWLEDGE]
Huge and slow to start; one blow can fell an ox. Local speech calls them trolls too. Sapient, slow to reason but long to remember slights and favours, they live alone or in pairs in hills, deep woods, caves and under bridges. They eat a great deal, which drives wolves and boars into farmland. Signs: snapped saplings, huge tracks, a bridge where a toll is "asked". Food paid as toll, a contest or riddle, a detour or a go-between it trusts can turn one aside."""),
dict(comment="SPECIES — Wolves", order=220,
 keys=["wolf", "wolves", "wolf pack", "direwolf", "direwolves", "dire wolf", "dire wolves"],
 content="""SPECIES — WOLVES [PUBLIC KNOWLEDGE]
Animal cunning, not speech: wolves learn traps and remember people. A pack of three to ten holds a wide territory; old, bigger wolves are rare. They take deer and boar, and sheep from unguarded folds. Signs: howling at dusk, kills at the wood's edge, bunched tracks. Fire, noise, a guarded fold or an open way out can end a meeting without a fight. Lineage wolves of the Verdant Fang Court are rare, larger and speak; most wolves are not theirs."""),
dict(comment="SPECIES — Boars", order=220,
 # GPT-L15-03: one regex key instead of the NOT_ANY "boar's head" block. "boar" inside the name of an inn ("Inn with the
 # painted boar's head", a Lore Bridge site) does not fire; any other boar in the same text does, also at that inn.
 keys=[r"/\bboars?\b(?!['’]s head)/i", "tusker", "tuskers"],
 content="""SPECIES — BOARS [PUBLIC KNOWLEDGE]
Wild boar root through field edges, orchards and woodland in sounders of sows and young; old boars mostly go alone. They are shy until cornered or with young, then charge without warning, and a big tusker can open a leg to the bone. Farmers hate them for ruined crops; hunters prize them for meat and hide. Signs: turned earth, rubbed and muddied trunks, wallows. Most flee noise and dogs."""),
dict(comment="SPECIES — Crystal beetles and mineral slimes", order=220,
 keys=["crystal beetle", "crystal beetles", "glass beetle", "glass beetles", "mineral slime", "mineral slimes", "quartz ooze"],
 content="""SPECIES — CRYSTAL BEETLES AND MINERAL SLIMES [PUBLIC KNOWLEDGE]
Crystal beetles graze on mana-bearing crystal and live in nests around a queen; mineral slimes clean up what dies or crumbles near the veins. Both live only where crystal grows. Neither plans: beetles defend their nest, slimes are a danger without intent, and the nearer nest and queen, the fiercer the defence. Signs: chewed crystal faces, glittering dust trails, a wet sheen on the rock."""),
dict(comment="SPECIES — River pike and eels", order=210,
 keys=["giant pike", "great pike", "river pike", "giant eel", "giant eels"],
 content="""SPECIES — RIVER PIKE AND EELS [PUBLIC KNOWLEDGE]
Big pike hold deep pools and take ducks, fish and the odd dog; eels run the reeds and are trapped in weirs and baskets. Neither leaves the water. A very large pike is a danger to fords, swimmers and small boats, never to the road."""),
dict(comment="SPECIES — Snappers and water serpents", order=210,
 keys=["snapping turtle", "snapping turtles", "snapper", "snappers", "terrapin", "water serpent", "water serpents", "marsh serpent", "millpond serpent", "adder", "adders"],
 content="""SPECIES — SNAPPERS AND WATER SERPENTS [PUBLIC KNOWLEDGE]
Millponds, ditches and slow rivers hold snapping turtles that lie still in the mud for hours and take ducklings, fish and careless fingers, and water serpents and marsh adders that hunt frogs and rats in the reeds. They bite when stepped on, cornered or robbed of eggs, not for sport. Millers and fishers clear them when they grow too big for the pond."""),
# ---------------- legends (S1 tales only, ENT-216/291) ----------------
dict(comment="LEGEND — The Ash of the Bridge (L1)", order=180,
 # GPT-L15-03: no "old timber bridge" (any wooden bridge; Ashbridge's bridge is stone with a blackened old beam, lore.json);
 # first discovery stays open through the landmark (lore.json: "a blackened old beam", custom "the blackened beam") and through
 # asking about the town's name
 keys=["blackened beam", "blackened old beam", "scorched beam", "burned bridge", "burnt bridge", "Ash of the Bridge", "called Ashbridge", "named Ashbridge"],
 content="""LEGEND — THE ASH OF THE BRIDGE [TALES, NOT TRUTH]
Ashbridge tells the story of its burned bridge in several ways. The town chronicle and the garrison say the defenders held the old timber bridge against the Dominion. Hunters and taverns say a dragon burned it, which is why returning hunters touch the blackened beam. Kobold traders say the ash was strewn on the river as an oath-sign. A visiting scholar insists the town is named for ash trees on the bank. No one agrees, and some questions may have no answer. A version comes up only when someone has a reason to tell it.
No relic, heir, survivor, proof, treasure or place of this tale exists until play establishes it in the world; do not present one."""),
dict(comment="LEGEND — The Grey Ford Company (L2)", order=180,
 # GPT-L15-03: no "bard"/"minstrel" (a singer stays in a scene for many turns); a ballad, a request for an old song or the
 # Guild's roll of the lost are moments with a reason to tell the tale
 keys=["Grey Ford", "Grey Ford Company", "Lantern That Did Not Go Out", "lost company", "missing company", "ballad", "ballads", "old song", "old songs", "roll of the lost", "roll of the fallen"],
 content="""LEGEND — THE GREY FORD COMPANY [TALES, NOT TRUTH]
Some sixty years ago a Guild company from Alderwatch rode west and never came back; the Guild roll there still marks them missing. Descendants of one of the fallen say their patron betrayed them to save the fee. Taverns sing "The Lantern That Did Not Go Out", in which the company walks into the light. Herders of the western moor say an old hermit in the hills was one of them. A version comes up only when someone has a reason to tell it.
No relic, heir, survivor, proof, treasure or place of this tale exists until play establishes it in the world; do not present one."""),
]
