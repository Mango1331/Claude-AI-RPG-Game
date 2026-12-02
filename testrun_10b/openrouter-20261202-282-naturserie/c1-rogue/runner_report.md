# Avereth Live-Test 20261202-023600Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-wary; Startklasse Rogue, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon –
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: wary and pragmatic: polite but guarded with strangers, you ask questions before you trust, haggle, decline offers that seem off, keep the promises you make and expect the same; you work with people who prove reliable, avoid or stand up to those who do not, and prefer scouting to needless fights
- **Züge:** 70 · **Dauer:** 22:33 min · **LLM-Aufrufe der Engine/des Erzählers:** 205
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 1 Verkäufe (3 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 17
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.282 |
| Git | 920d1d7b8e4e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/openrouter.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.0 (/home/user/st119), isolierte Instanz auf Port 8123, Start 9.0 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "openai" → die eigene API der Quelle · Modell gpt-4-turbo · Schlüssel: secrets.json api_key_openai |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:18551/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:18551/v1/models: 1 Modell(e) (z-ai/glm-5.3-flash), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung des Runners, Beschreibung = Erzählervertrag dieses Builds |
| Lorebook | Avereth World Lore v0.14 aus diesem Build |
| Engine-Einstellungen | Standard |
| Hinweise zum Import | the profile's API is "koboldhorde", not Chat Completion: the run uses its Chat Completion settings; the profile's Chat Completion source is "openai", not "custom": the engine's own calls (planner, extractor, board) then go through generateRaw, without finish reasons or token counts in the records (the server log still has them); no Avereth narrator card found in the profile: the runner's own card and greeting are used (set "card" in live.config.json); This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261202-023600Z-npc_pulse_test“, Seed 8 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 5 | 9 |  |
| quest_completed | optional | ✔ | 11 | 22 |  |
| inside_dungeon | optional | – |  |  |  |
| open_run_duration | ja | ✔ | 70 | 140 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select the base class through the creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I choose Razor Cut and Piercing Thrust as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Complete character creation with two Rogue starter skills | public roadside verge outside Glassmere | 80/60 | 2.4 s |
| 3 | I walk into Glassmere and look for the Adventurers' Guild. | Erzähler | guild_registered | Enter town and find the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 8.3 s |
| 4 | I enter the hall and approach the counter. "Good morning — I'm new in town. I'd like to register with the Guild as an adventurer. What do I … | Erzähler | guild_registered | Register at the Guild counter | Adventurers' Guild hall, Glassmere | 80/60 | 11.3 s |
| 5 | "Two silver, a signature, a touch of the stone — done. Here's my payment and signature." I pay the two silver, sign the contract slip, and l… | Erzähler | guild_registered | Complete Guild registration as agreed | Adventurers' Guild hall, Glassmere | 80/60 | 8.5 s |
| 6 | I take my tin plate, thank Sela, and nod toward the empty board. "Since nothing's up yet — any advice on what kind of Novice contracts tend … | Erzähler | guild_registered | Complete registration, get advice on first contracts | Adventurers' Guild hall, Glassmere | 80/60 | 14.8 s |
| 7 | "Thanks, Sela — the mill race sounds right for a first job." I take the cull one wolf at the mill race slip and press its Annehmen. | Erzähler | quest_completed | Accept the novice wolf cull contract | Adventurers' Guild hall, Glassmere | 80/60 | 8.0 s |
| 8 | "Thanks, Sela. I'll go have a word with the miller." I head out the west gate and follow the water sound down to the mill race. | Erzähler | quest_completed | Travel to the mill race and meet the miller for the wolf contract | the mill race below Glassmere | 80/60 | 11.0 s |
| 9 | I settle in near the third leat on the north bank, upwind of the feeding spot, and wait for the wolf's dusk visit. | Erzähler | quest_completed | Stake out the wolf's feeding spot from upwind | the mill race below Glassmere | 80/60 | 13.0 s |
| 10 | I draw my dagger and rush the wolf from upwind, striking at its flank while it's still chewing. | Erzähler | quest_completed | Ambush the wolf at the feeding spot with a dagger strike | the mill race below Glassmere | 80/60 | 10.0 s |
| 11 | I wipe my dagger, thank the miller, and head back through the west gate to the Guild hall to turn in the wolf contract. | Erzähler | quest_completed | Return to the Guild and turn in the completed wolf cull contract | Adventurers' Guild hall, Glassmere | 80/60 | 10.5 s |
| 12 | #assign STA 3 AGI 2 | System (Befehl) | quest_completed | Turn in the wolf contract | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 13 | #assign AGI 2 PER 2 WIL 1 | System (Befehl) | quest_completed | Spend the 5 free stat points on valid stats | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 14 | I sign the ledger line and take the coins. "The board's got two new slips, you said? What are they?" | Erzähler | quest_completed | Close out the wolf contract and ask Sela about the new board slips | Adventurers' Guild hall, Glassmere | 80/60 | 9.5 s |
| 15 | "Thanks, Sela. I'll take the eel slip for the Sluice Pond — before it gets dark, though; it sounds close enough to try tomorrow at first lig… | Erzähler | open_run_duration | Accept the Drowned Eel contract and get Sela's advice | Adventurers' Guild hall, Glassmere | 80/60 | 20.9 s |
| 16 | "Sela, you've sold me — I'll need rope and something with a hook or grip. Is there still a chandlery or supply shop open this hour, and do y… | Erzähler | open_run_duration | Buy eel-hunting gear and find lodging for the night before tomorrow's dawn attempt | Adventurers' Guild hall, Glassmere | 80/60 | 9.5 s |
| 17 | "That's the lot, Sela — thanks for the tips." I pick up the blank contract slip from the counter, then head out to Dorn's Chandlery on Ancho… | Erzähler | open_run_duration | Collect slip and buy eel gear at Dorn's | Dorn's Chandlery | 80/60 | 14.1 s |
| 18 | "The eel it is — 110 for the rope and hook, and the Guild sent me, if that helps your odds of a repeat customer." |  | open_run_duration | Buy rope and grappling hook at Dorn's agreed 110 coppers | Dorn's Chandlery | 80/60 | 5.7 s |
| 19 | I accept your offer, Dorn — one fifty-foot coil of rope and one grappling hook for 110 coppers total. Here's the coin. | Engine (Menü/Rückfrage) | open_run_duration | Accept Dorn's confirmed 110-copper offer for rope and grappling hook | Dorn's Chandlery | 80/60 | 7.5 s |
| 20 | "Eight Silver it is, Dorn — I'll take the standing offer for the fifty-foot rope and the grappling hook." I hand over the coin. | Engine (Menü/Rückfrage) | open_run_duration | Accept Dorn's standing offer at its stated price | Dorn's Chandlery | 80/60 | 5.5 s |
| 21 | I'll take the 110 cp bundle — the fifty-foot rope and the grappling hook together. Here's the coin. | Erzähler | open_run_duration | Buy rope plus grappling hook for the eel contract | Dorn's Chandlery | 80/60 | 11.4 s |
| 22 | Dorn, one hundred and ten copper for the rope and the hook together — that's the deal. I shake your hand and pay you the coin. | Engine (Menü/Rückfrage) | open_run_duration | Accept Dorn's now-recorded 110 cp offer to bind the purchase | Dorn's Chandlery | 80/60 | 6.5 s |
| 23 | Buy the rope and hook for 110 cp as Dorn just proposed. | Erzähler | open_run_duration | Bind Dorn's 110 cp bundle offer via the System option | Dorn's Chandlery | 80/60 | 17.9 s |
| 24 | "Dorn, the bundle won't book on my end. Give me your prices plain: the rope at eighty, and what for the grappling hook on its own?" | Erzähler | open_run_duration | Re-establish separate valid catalog offers from Dorn and pay their recorded prices | Dorn's Chandlery | 80/60 | 8.6 s |
| 25 | Dorn, done — I'll take both at your plain prices: the rope at eighty and the hook at forty, one hundred twenty copper the pair. Here's the c… | Erzähler | open_run_duration | Accept Dorn's separately stated prices (rope 80, hook 40) to bind both purchases | Dorn's Chandlery | 80/60 | 10.4 s |
| 26 | Dorn, thanks — I'll be back tomorrow for the rope. Fair evening to you. | Erzähler | open_run_duration | Leave the chandlery with the bought hook, then head to the Cormorant's Rest to ask about l… | Dorn's Chandlery | 80/60 | 11.9 s |
| 27 | I head down Anchor Lane to the Cormorant's Rest and ask the keeper what a bed for the night costs. | Erzähler | open_run_duration | Secure lodging before hunting for more coin | Cormorant's Rest | 80/61 | 11.2 s |
| 28 | The bunk for two coppers, and supper on with it — what's supper cost? | Erzähler | open_run_duration | Secure cheap lodging and a meal before the eel hunt | Cormorant's Rest | 80/61 | 11.4 s |
| 29 | I pay Marta the four coppers for bunk and supper as she passes, and say quietly, "Careful — the thin one in the coat is working the carter's… | Erzähler | open_run_duration | Pay for lodging and supper, warn Marta about the cutpurse, keep watch from the hearth tabl… | Cormorant's Rest | 80/61 | 14.6 s |
| 30 | Marta — four coppers for the bunk and supper, as you said. Here's the coin, take it and it's paid. | Erzähler | open_run_duration | Book the bunk-and-supper purchase with Marta's stated total of four coppers | Cormorant's Rest | 80/61 | 10.4 s |
| 31 | I press the four coppers into Marta's open palm and say quietly, "There — paid. And thanks for the word about the wharf man." | Erzähler | open_run_duration | Book the bunk-and-supper payment now that Marta stated the exact total | Cormorant's Rest | 80/61 | 11.1 s |
| 32 | I finish the stew and small beer while keeping an eye on the thin man, then go up the second stair to the third door and sleep in the bunk u… | Erzähler | open_run_duration | Eat supper and rest overnight at the paid bunk | Cormorant's Rest | 85/64 | 12.9 s |
| 33 | Marta, morning — a bit of that bread for the road if it's a copper or two, and I'm off east for the sluice pond. I walk out the east gate an… | Erzähler | open_run_duration | Eat cheap breakfast, travel east to the Sluice Pond for the eel contract | the sluice pond east of Glassmere | 85/64 | 11.1 s |
| 34 | I keep off the platform and circle along the reed margin, watching the still water for any sign of where the eel lies, looking for a good sp… | Erzähler | open_run_duration | Scout the pond safely before engaging the eel | the sluice pond east of Glassmere | 85/64 | 13.0 s |
| 35 | I creep back to the inflow gap and wait hidden in the crushed reeds with my knife ready, hoping to strike the eel from ambush if it returns … | Erzähler | open_run_duration | Set an ambush at the eel's inflow run | the sluice pond east of Glassmere | 85/64 | 11.2 s |
| 36 | I burst from the reeds and drive my knife at the eel's head before its mouth can open wide enough to strike. | Erzähler | open_run_duration | Ambush-strike the eel at close range | the sluice pond east of Glassmere | 75/64 | 9.3 s |
| 37 | I set my feet on the dry mud and drive a Piercing Thrust at the eel's wounded gill-slit side as it comes up onto the bank. | Erzähler | open_run_duration | Finish the wounded eel with the highest-damage attack | the sluice pond east of Glassmere | 75/64 | 10.2 s |
| 38 | I gather the scale pieces and the tooth, check the torn armor, and start the walk back west to Glassmere to turn in the eel contract at the … | Erzähler | open_run_duration | Claim loot and return to turn in the READY eel contract | Adventurers' Guild hall, Glassmere | 75/64 | 11.2 s |
| 39 | #assign VIT 5 WIL 3 INT 2 | System (Befehl) | open_run_duration | Spend the ten free stat points from the two level-ups | Adventurers' Guild hall, Glassmere | 75/64 | 3.1 s |
| 40 | "Thanks, Sela — it's mine. Is there a healer in town you'd trust, and what would she charge for a look at this arm?" | Erzähler | open_run_duration | Ask Sela about a healer for the bitten arm | Adventurers' Guild hall, Glassmere | 75/64 | 8.6 s |
| 41 | "Good to know — the bite was this morning, and I'll tell her that straight. I'll head to Maren's now, Sela. Thanks." I head out of the Guild… | Erzähler | open_run_duration | Go to the healer Maren for the bitten arm | Sign of the Cracked Mortar | 75/65 | 18.0 s |
| 42 | "Eel — this morning, about six hours ago now. It bit through the leather before I killed it." I pull the torn sleeve off and offer her my ar… | Erzähler | open_run_duration | Show Maren the bitten arm and tell her the truth | Sign of the Cracked Mortar | 75/65 | 8.8 s |
| 43 | I nod. "Do it — five coppers it is, salve and all." | Erzähler | open_run_duration | Accept the salve treatment for five coppers | Sign of the Cracked Mortar | 75/65 | 11.5 s |
| 44 | That one's already paid — I gave Sela the five coppers at her desk before I came. And yes, the eel's dead; I took the tooth for the contract… | Erzähler | open_run_duration | Confirm payment was made and ask about the bottle | Sign of the Cracked Mortar | 75/65 | 11.0 s |
| 45 | The bottle's mine — two coppers, agreed. And the tooth has no cracks up the root and isn't bigger than your thumb, so I'll sell it to you fo… | Erzähler | open_run_duration | Buy the eel-fat bottle for 2 cp and sell the tooth for 3 cp | Sign of the Cracked Mortar | 75/65 | 11.2 s |
| 46 | "Noted, Maren — quiet's just before. Thanks for the patching. Before I go, what do eel-fat and your skills run, if I ever want more of eithe… | Erzähler | open_run_duration | Wrap up the visit and investigate the chalked quartered-circle marks on the lamp-oil shutt… | lamp-oil shop on Candlemaker's Row | 75/66 | 20.3 s |
| 47 | I nod to the keeper. "Afternoon. Mind if I ask what the marks on your shutters are for? The boy does clean work — I've not seen that sign be… | Erzähler | open_run_duration | Ask the keeper about the chalked quartered-circle marks | lamp-oil shop on Candlemaker's Row | 75/66 | 11.6 s |
| 48 | "Fair enough — marks accounted for. I'll take a flask of your cheapest lamp oil, if you sell single flasks. What's the price?" | Erzähler | open_run_duration | Ask the keeper's price for a single flask of lamp oil | lamp-oil shop on Candlemaker's Row | 75/66 | 9.7 s |
| 49 | "One copper for the flask — done. Here's the coin; I'll take it as poured." I hand over one copper and take the flask. | Erzähler | open_run_duration | Buy a flask of lamp oil for 1 cp at the named price | lamp-oil shop on Candlemaker's Row | 75/66 | 20.4 s |
| 50 | "Thanks for the tip, and the chalk lesson — I'll keep the flask upright." I head out of the shop toward the Guild hall to see what contracts… | Erzähler | open_run_duration | Leave with the oil and check the Guild board for work | Adventurers' Guild hall, Glassmere | 75/67 | 19.0 s |
| 51 | "Good to see you again, Sela — eel business wrapped up. The Wolves slip suits me; the North Downs shepherds want three culled. I'll take tha… | Erzähler | open_run_duration | Take the Thin the Downs Wolves contract and ask Sela for local details | Adventurers' Guild hall, Glassmere | 75/67 | 12.1 s |
| 52 | "One last thing — with the wolves being pack-runners, is anyone in the hall looking to split a downs job? I'd rather have a second blade if … | Erzähler | open_run_duration | Check if anyone wants to party for the wolf contract | Adventurers' Guild hall, Glassmere | 75/67 | 11.8 s |
| 53 | I chalk a line under Corren's: "Alaric, Novice — Thin the Downs Wolves, out the north gate at first light. Split the seventy if you're in." … | Erzähler | open_run_duration | Leave a pairing note for Corren and wait briefly for him | Adventurers' Guild hall, Glassmere | 75/67 | 13.2 s |
| 54 | "Thirty-five each suits me. North gate at first light — I'll be there, grey cloak and a chalk-stained grin. Rest of the evening's yours, Cor… | Engine (Menü/Rückfrage) | open_run_duration | Confirm the party split and meeting time | Adventurers' Guild hall, Glassmere | 75/67 | 7.6 s |
| 55 | "Done, then — north gate at first light. I'm off to find a bed before the taverns fill." I head out of the Guild hall to find lodging for th… | Erzähler | open_run_duration | Get lodging and sleep before the dawn hunt | Cormorant's Rest | 75/68 | 17.5 s |
| 56 | I ask the barman for a bunk for the night (2 c, per the board) and supper if it's still on, and pay whatever he quotes. | Erzähler | open_run_duration | Get lodging and food, then sleep until morning | Cormorant's Rest | 75/68 | 14.9 s |
| 57 | "Four copper, Marta — bunk and the soup, please." I hand her the coins, order the soup while it's still on, and settle in near the fire to e… | Erzähler | open_run_duration | Pay Marta the confirmed total for bunk and supper, then sleep until dawn | Cormorant's Rest | 120/92 | 15.4 s |
| 58 | I thank Marta and head out to the north gate at first light, where Corren should be waiting. | Erzähler | open_run_duration | Meet Corren at the north gate for the wolf hunt | the fork past the shrine on the shepherd's track | 120/92 | 28.5 s |
| 59 | "Half each — agreed, Corren. Wolves in the hollows past the second steading. Let's move before the mist lifts and the flocks draw them off."… | Erzähler | open_run_duration | Begin the wolf hunt with Corren | Whitlow steadings on the North Downs ridge | 120/92 | 15.9 s |
| 60 | "Guild work — wolves," I call back. "Alaric, from the Guild board. We've heard about the lambs and the ewe. Where are the kills and that bac… | Erzähler | open_run_duration | Confirm the contract with Whitlow and get details on the wolf kills | Whitlow steadings on the North Downs ridge | 120/92 | 15.7 s |
| 61 | "We go in now, while the mist still covers us — down the drag trail from the shelf pasture into the hollow, quietly, no dogs," I tell Corren… | Erzähler | open_run_duration | Hunt the wolves in the hollow while the mist still hides us | furze-choked hollow below the shelf pasture | 120/92 | 11.8 s |
| 62 | I whisper back, "We follow the sheep paths along the water, downstream — I'll take the lead, you watch our back and high ground. Keep the st… | Erzähler | open_run_duration | Scout the hollow downstream along the stream, leading with Corren watching our rear | furze-choked hollow below the shelf pasture | 120/92 | 14.8 s |
| 63 | I don't wait for it to call the pack — I fling my dagger at the standing wolf's throat and drop back toward the gravel bar, keeping the stre… | Erzähler | open_run_duration | Ambush the visible wolf while the mist still gives us cover | furze-choked hollow below the shelf pasture | 120/92 | 12.6 s |
| 64 | I ease back a few steps along the gravel bar to draw it after me, then once it commits across the stream, I close to throwing range and flin… | Erzähler | open_run_duration | Lure the wolf into range and strike first | furze-choked hollow below the shelf pasture | 120/92 | 14.1 s |
| 65 | I whisper up to Corren: "He won't cross and we can't reach him. New plan — I fall back on the open path and you come down behind the cutting… | Erzähler | open_run_duration | Set up a pincer with Corren so the wolf commits | furze-choked hollow below the shelf pasture | 120/92 | 14.3 s |
| 66 | I keep backing down the open path, luring the wolf past the cutting mouth, watching for Corren to strike from behind it. | Erzähler | open_run_duration | Draw the trailing wolf into the pincer | furze-choked hollow below the shelf pasture | 120/92 | 12.7 s |
| 67 | While it is turned toward the cutting, I throw my dagger at the wolf's flank. | Erzähler | open_run_duration | Strike the distracted wolf from range now that Corren holds its attention | furze-choked hollow below the shelf pasture | 120/92 | 14.6 s |
| 68 | I close the distance fast while it is half-turned and fling my dagger at its flank the moment I am inside throwing range. | Erzähler | open_run_duration | Close and strike the distracted wolf | furze-choked hollow below the shelf pasture | 120/92 | 15.3 s |
| 69 | I call softly to Corren: "Two now, both broadside to you — take your throw from the furze when I move, and I'll close on the brindle." | Erzähler | open_run_duration | Coordinate a simultaneous strike with Corren on the bunched pair | furze-choked hollow below the shelf pasture | 120/92 | 13.7 s |
| 70 | I hold my ground, blade low, keeping the wolves' eyes on me while Corren works down the cutting face — and the moment he reaches the path be… | Erzähler | open_run_duration | Pin the pair's attention until Corren is in range, then close together | furze-choked hollow below the shelf pasture | 120/92 | 11.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 5 (notiert vor Zug 6): HUD lists 'blank contract slip — Take' even though it was signed and processed; plate is not a takeable item.
- zu Zug 6 (notiert vor Zug 7): HUD still lists the processed 'blank contract slip' as a takeable ground item; possibly stale.
- zu Zug 7 (notiert vor Zug 8): Engine panel confirmed the contract slip stamped and active; stale 'blank contract slip — Take' item persists on the ground.
- zu Zug 12 (notiert vor Zug 13): STA is not a valid stat name in Avereth — earlier attempt wasted; using STR/VIT/AGI/INT/PER/WIL only.
- zu Zug 13 (notiert vor Zug 14): HUD shows 'Present: nobody besides Alaric' while Sela is clearly at the desk — contradiction. Stale 'blank contract slip' item still on the ground.
- zu Zug 14 (notiert vor Zug 15): Engine says the wolf turn-in was already completed on an earlier turn, so no re-signing was possible; the coin handover in narration may have been stale. HUD still shows 'Present: nobody besides Alaric' despite Sela talking.
- zu Zug 17 (notiert vor Zug 18): Engine confirmed price offer is open but not yet bound; must accept and confirm purchase before relying on gear.
- zu Zug 18 (notiert vor Zug 19): Prior acceptance message was NOT EXECUTED (planner failed); offer still open, re-accepting with explicit goods and total price.
- zu Zug 19 (notiert vor Zug 20): Narrator quoted 110 coppers, System says 8 Silver for the same goods; going with the System price.
- zu Zug 20 (notiert vor Zug 21): System keeps requiring an explicit acceptance of the exact priced bundle before the purchase binds.
- zu Zug 21 (notiert vor Zug 22): Engine rejected the bundle before because the seller's price wasn't recorded; Dorn is now stating the 110 cp price explicitly, so re-accepting.
- zu Zug 23 (notiert vor Zug 24): Engine twice refused the 110 cp bundle for lack of a recorded price, yet the narrator showed Dorn taking the coin and handing over the goods — the System still shows nothing bought, so I treat the purchase as not made.
- zu Zug 24 (notiert vor Zug 25): Engine repeatedly refuses the bundle for lack of recorded price; Dorn has now stated separate catalog prices (80/40) which the System listed as two offers, so accepting them separately.
- zu Zug 25 (notiert vor Zug 26): Hook bought for 40 cp; rope not affordable, Dorn offers it at 80 tomorrow. Coin now 20 cp — tight for lodging plus rope.
- zu Zug 26 (notiert vor Zug 27): Narrator again described the rope as bought and on my shoulder although the Engine refused the purchase for lack of coin; System and HUD confirm only the hook was bought, coin 20 cp.
- zu Zug 29 (notiert vor Zug 30): Engine refused the payment because the reply named no binding total; Marta did state 'four the lot' in her speech, so I repeat the purchase naming that exact total and coin word.
- zu Zug 31 (notiert vor Zug 32): Engine finally booked the four-copper payment; coin 16 cp. Thin man measuring me is flagged as a threat, but he has quit the carter's purse for now.
- zu Zug 32 (notiert vor Zug 33): Thin man's remark hints the eastern country may be rougher than the pond alone; eel contract still 0/1.
- zu Zug 33 (notiert vor Zug 34): Pond water unnaturally still; frogs silent — likely sign of the eel's presence.
- zu Zug 36 (notiert vor Zug 37): Eel down to 21/43 after a strong first hit; its bite pierced the starter armor — worth checking gear condition after the fight.
- zu Zug 38 (notiert vor Zug 39): Turn-in paid out before narrated counting — engine confirms +7 silver, quests closed, Level 4 with 10 points to assign. Armor damaged, healer visit advised.
- zu Zug 39 (notiert vor Zug 40): Thin man rumor still shows as present alongside Sela — stale rumor panel, not necessarily a person in the hall.
- zu Zug 40 (notiert vor Zug 41): Thin man rumor panel still shows alongside Sela; Sela herself flagged the arm as urgent before the pint.
- zu Zug 41 (notiert vor Zug 42): New sign: the apprentice is chalking odd quartered-circle marks on the lamp-oil shutters while the keeper silently watches — noted for later.
- zu Zug 43 (notiert vor Zug 44): Narrator has Maren restate payment and demands it before I leave, though the engine already booked the -5 cp purchase; my line corrects that.
- zu Zug 44 (notiert vor Zug 45): Engine prices the tooth as an open offer despite Maren's named price; restating the total to bind it.
- zu Zug 45 (notiert vor Zug 46): The thin man rumor still appears in the HUD alongside Maren, though he hasn't been present for many turns — stale panel. Purchase and sale both booked correctly.
- zu Zug 46 (notiert vor Zug 47): Stale thin man rumor still in HUD; also a stale 'PRICE OPEN' line for Maren's salve even though the purchase is already booked complete.
- zu Zug 47 (notiert vor Zug 48): Stale HUD lines persist: the absent thin man rumor/threat and the salve PRICE OPEN despite the booked purchase.
- zu Zug 49 (notiert vor Zug 50): Still stale: thin man rumor/threat and Maren rumor persist in the HUD long after both left the scene.
- zu Zug 50 (notiert vor Zug 51): Persistent stale HUD rumors (Maren, thin man threat) remain despite those scenes being long past.
- zu Zug 55 (notiert vor Zug 56): Persistent stale HUD rumors (Maren, thin man) still listed; Rook followed me out briefly and mentioned dawn at the gate, though no party arrangement was agreed with him.
- zu Zug 56 (notiert vor Zug 57): Stale HUD still lists the thin man rumor though he's just been seen again in the room; Rook remains unparty'd despite his dawn mention.
- zu Zug 57 (notiert vor Zug 58): Fully recovered overnight (HP/MP/STA full). Rook again mentioned dawn at the gate though we never agreed to party with him.
- zu Zug 67 (notiert vor Zug 68): The engine ruled the wolf outside ENGAGED from LONG range; the third wolf is audibly closing behind it.
- zu Zug 69 (notiert vor Zug 70): Corren couldn't hear the whisper at thirty paces; two wolves now present and facing me, the brindle arrived.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t30 | 36 | 1 | – | ja | 1 | gewonnen, 120 XP |

## Quests

- **Cull Four Wolves on the North Downs** — expired (Zug 50)
  - Aufgabe: Kill 4 downs wolves at the North Downs sheep pastures. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 downs wolves killed at the North Downs sheep pastures.
- **Clear Glimmerdeep Grotto, Level 1: Reopen the Outer Grottos** — expired (Zug 50), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull the Giant Marsh Frog at Willowmead Crossing** — expired (Zug 50)
  - Aufgabe: Kill 1 giant marsh frog at Willowmead Crossing on the post road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 giant marsh frog killed at Willowmead Crossing on the post road.
- **Cull one wolf at the mill race below Glassmere** — active (Zug 7) → completed (Zug 11), READY
  - Aufgabe: Kill 1 wolf at the mill race below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the mill race below Glassmere.
- **Cull the Giant Drowned Eel in the Sluice Pond** — active (Zug 15) → completed (Zug 38), READY
  - Aufgabe: Kill 1 giant drowned eel at the sluice pond east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 giant drowned eel killed at the sluice pond east of Glassmere.
- **Thin the Downs Wolves** — active (Zug 51)
  - Aufgabe: Kill 3 downs wolves at the North Downs sheep pastures. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 downs wolves killed at the North Downs sheep pastures.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 9, Nachricht 17 (planner_repaired): the planner's first answer needed a repair
- Zug 15, Nachricht 30 (extraction_repaired): the extractor's first answer needed a repair
- Zug 18, Nachricht 35 (planner_failed): the planner failed: buy seq 1: the price words "110" carry no single amount in his message (currency_missing); quote exactly his one price, or set price_evidence to null
- Zug 18, Nachricht 35 (planner_repaired): the planner's first answer needed a repair
- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Zug 23, Nachricht 45 (planner_repaired): the planner's first answer needed a repair
- Zug 23, Nachricht 46 (extraction_repaired): the extractor's first answer needed a repair
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 30, Nachricht 59 (planner_repaired): the planner's first answer needed a repair
- Zug 33, Nachricht 65 (planner_repaired): the planner's first answer needed a repair
- Zug 45, Nachricht 89 (planner_repaired): the planner's first answer needed a repair
- Zug 46, Nachricht 92 (extraction_repaired): the extractor's first answer needed a repair
- Zug 58, Nachricht 116 (extraction_repaired): the extractor's first answer needed a repair
- Zug 64, Nachricht 127 (planner_repaired): the planner's first answer needed a repair
- Zug 65, Nachricht 129 (planner_repaired): the planner's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 14× keine gültige JSON-Entscheidung (Züge 9, 10, 12, 20, 28, 32, 34, 35, 36, 44, 48, 61, 63)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 2 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 153, 155): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: standpoint_evidence 2, knowledge_source 2, anchor_first_contact 3, world_rule 4, regard_evidence 4, engine_owned_fact 1, regard_holder 1, gear_offer 2, offer 5, no_go 1, time_authority 3, ambient 1, thread_change 3, attack_commitment 1, pc_inventory 2, scene_context 8, party_decision 3, plan_place 1, engine_booked 1, arrival_evidence 1, schema 3, creature_continuity 3, group_unclear 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/70 Erstantworten ungültig (18.6 %); 14 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 77 | 12 | 1.1 s | 2.8 s | 14662 | 12800 | 137 | 61 | stop 77 | 0 |
| narrator | 60 | 0 | 3.3 s | 5.1 s | 12986 | 8960 | 475 | 76 | stop 60 | 0 |
| extract | 64 | 4 | 3.1 s | 7.0 s | 16196 | 13312 | 568 | 228 | stop 64 | 0 |
| board | 2 | 0 | 6.3 s | 6.4 s | 3562 | 0 | 1684 | 230 | stop 2 | 0 |
| other | 2 | 0 | 0.5 s | 0.6 s | 282 | 0 | 49 | 22 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 22:33 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 9.0 s) | 0:22 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 13:44 min — Median 11.4 s, p90 17.9 s, max 28.5 s |
| 70 Züge, Spieler-Entscheidung | 2:14 min — Median 1.2 s, 14 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:50 min / 0:13 min / 3:53 min / 4:13 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 13.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:07 min, 80 Züge ≈ 18:15 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 5 Dateien; danach alle unverändert.
- Profilordner insgesamt (195 Dateien, Größe und Zeit): unverändert
- `secrets.json` des Profils wurde nicht gelesen; der Schlüssel kam aus der Umgebungsvariable und lag nur in der isolierten Instanz, deren `secrets.json` am Ende gelöscht wurde.
- Geheimnis-Scan des Laufordners (12 Textdateien): kein Schlüssel, kein Bearer-Token, kein api_key-Feld.
- Isolierte Instanz: behalten unter /tmp/avereth-live-20261202-023600Z-npc_pulse_test-8dGOt7 (ohne secrets.json).

## Dateien

- `chat.jsonl` — der vollständige Chat, wie SillyTavern ihn speichert
- `avereth-events.json` — die Ereignisse der Engine (Format des Buttons „Export event log“)
- `server.log` — die Konsole der isolierten SillyTavern-Instanz (alle Requests und Antworten)
- `server.timed.log` — dieselbe Konsole mit Uhrzeit je Zeile
- `chat-completions.jsonl` — jeder Chat-Completion-Request mit seiner Antwort
- `calls.json` — je Aufruf: Rolle, Modell, Zeit, Tokens, finish_reason, Reparatur
- `player.jsonl` — jede Entscheidung des Spielers mit dem Bildschirmtext, den er sah
- `evaluation.json` — die Auswertung (Etappen, Kämpfe, Quests, Auffälligkeiten)
- `npc-pulse.json` — die NPC-/PULSE-Auswertung (Abdeckung, Beobachtungen, Regelverletzungen, Review-Stellen)
- `npc-pulse.md` — die NPC-/PULSE-Auswertung als Bericht
- `run.json` — Ablauf des Laufs: Züge, Zeiten, Hinweise, Seitenfehler, Statuszeile
- `import.json` — was aus dem Profil übernommen wurde (ohne Schlüssel)
- `report.md` — dieser Bericht
- `screens/` — Bildschirmfotos (Ende, Probleme)

## NPC/PULSE-Auswertung

Abgedeckt: 14/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_personal, agreement_taken_up, agreement_settled, agreement_npc_only, agreement_unbound, agreement_on_card, anchor_changed, anchor_refused_mood, pulse_dungeon, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 0. Zum Review: 11 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
