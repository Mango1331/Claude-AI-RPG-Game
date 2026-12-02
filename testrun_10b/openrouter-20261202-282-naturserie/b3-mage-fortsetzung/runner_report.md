# Avereth Live-Test 20261202-045345Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-inquisitive; Startklasse Mage, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgebrochen: Limit erreicht — 70 turns
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon ✔
- **Charakter:** mage (mage.arcane_bolt, mage.flame_lance) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.secure_glimmerdeep_grotto_level_1)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: inquisitive, observant and independently minded: as a Mage you seek to understand unfamiliar places, old stories and the people who know them. Ask concrete questions, distinguish a rumour from what you personally saw, and return to a previous contact when a new lead gives you a real reason. Prefer exploration, thoughtful preparation and creative problem-solving over needless violence, but take worthwhile risks and suitable Guild work when they fit your priorities. Never force a discovery or make the world agree with you.
- **Züge:** 70 · **Dauer:** 34:55 min · **LLM-Aufrufe der Engine/des Erzählers:** 208
- **Beobachtete Abdeckung:** 22 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 22
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.282 |
| Git | 920d1d7b8e4e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/openrouter.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.0 (/home/user/st119), isolierte Instanz auf Port 8123, Start 10.5 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "openai" → die eigene API der Quelle · Modell gpt-4-turbo · Schlüssel: secrets.json api_key_openai |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:18551/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:18551/v1/models: 1 Modell(e) (z-ai/glm-5.3-flash), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 77 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung des Runners, Beschreibung = Erzählervertrag dieses Builds |
| Lorebook | Avereth World Lore v0.14 aus diesem Build |
| Engine-Einstellungen | Standard |
| Hinweise zum Import | the profile's API is "koboldhorde", not Chat Completion: the run uses its Chat Completion settings; the profile's Chat Completion source is "openai", not "custom": the engine's own calls (planner, extractor, board) then go through generateRaw, without finish reasons or token counts in the records (the server log still has them); no Avereth narrator card found in the profile: the runner's own card and greeting are used (set "card" in live.config.json); This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „chat“, Seed 9 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 15 | 29 |  |
| quest_completed | optional | ✔ | 32 | 64 |  |
| inside_dungeon | optional | ✔ | 45 | 90 |  |
| open_run_duration | ja | ✔ | 210 | 420 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I hold the light low and steady, and speak to the Queen in a calm, level voice: 'We know your second door now. We didn't come to take the de… | Erzähler | open_run_duration | Parley with the Glimmer Queen, revealing our knowledge while offering no hostility, and wa… | public roadside verge outside Glassmere | 80/60 | 13.3 s |
| 2 | I answer her ringing note as best I can: I strike my staff twice against the crystal floor, matching her two rings, then hold still and watc… | Erzähler | open_run_duration | Respond to the Queen's sign-language question with a mirrored sign | public roadside verge outside Glassmere | 80/72 | 21.5 s |
| 3 | I shake my head firmly at the floor-lid and the water beneath it, then point deliberately back up the slope toward the cleft and the stairwe… | Erzähler | open_run_duration | Answer the Queen's question with sign: overland, not through the water | public roadside verge outside Glassmere | 80/72 | 13.8 s |
| 4 | I shake my head firmly — we didn't knock from below, I don't know who did — then point at the closed lid, point at myself and Dervin, and ho… | Erzähler |  | Tell the Queen we weren't the ones knocking below and offer to investigate the shaft with … | public roadside verge outside Glassmere | 80/72 | 14.7 s |
| 5 | I answer the Queen with signs: I point at the closed lid and shake my head — not tonight — then point up the stairwell, at Dervin and myself… | Erzähler | open_run_duration | Tell the Queen we will not open the shaft tonight and will go back up to the cleft to find… | public roadside verge outside Glassmere | 80/72 | 17.6 s |
| 6 | I lead the way up the slope toward the stairwell, light held low, with Dervin behind me, and head for the cleft above to see what the backed… | Erzähler | open_run_duration | Go back up to the cleft with Dervin to investigate the rising water | public roadside verge outside Glassmere | 80/72 | 16.4 s |
| 7 | I crouch beside the pool and examine the fresh-cut crystal wedged in the channel throat, checking whether it was broken loose or deliberatel… | Erzähler | open_run_duration | Investigate the cause of the backed-up rill | public roadside verge outside Glassmere | 80/72 | 15.7 s |
| 8 | I tell Dervin the tracks are fresh and cold to follow — we'll trail them downstream along the channel toward the tailrace, slowly, lantern l… | Erzähler | open_run_duration | Follow the fresh beetle tracks with Dervin to find what dammed the rill | public roadside verge outside Glassmere | 80/72 | 20.9 s |
| 9 | I agree with Dervin — the channel is no road for us. I lead back down the stairwell through the grotto toward the exit, intending to come at… |  | open_run_duration | Return through the grotto and exit to reach the tailrace overland | Adventurers' Guild hall, Glassmere | 80/72 | 10.0 s |
| 10 | I head back down toward the grotto exit with Dervin, then we walk overland to the tailrace at the mill stream. | Erzähler | open_run_duration | Exit the grotto and reach the tailrace overland to pick up the beetle trail | Adventurers' Guild hall, Glassmere | 80/72 | 18.1 s |
| 11 | "It's patient," I say quietly. "Breathing slow, holding since midday. I'd wager our four-groove friend is that glow — it went out the low ro… | Erzähler | open_run_duration | Answer Dervin and observe the glow and the gouge from the bank | Adventurers' Guild hall, Glassmere | 80/72 | 16.4 s |
| 12 | "Shoot," I say. I raise my hand and cast my bolt-spell at the beetle's crystal face the moment Dervin's crossbow looses. | Erzähler | open_run_duration | Open the fight against the giant beetle with Dervin | Adventurers' Guild hall, Glassmere | 80/72 | 20.0 s |
| 13 | I pick up the crystal plate, then say: "The beetle's dead, but that light's still breathing — something else is down there. Let's go to the … | Erzähler | open_run_duration | Loot the plate and report to the magistrate about the second glow | Adventurers' Guild hall, Glassmere | 80/72 | 20.2 s |
| 14 | "I'd rather not promise before I've seen her," I say. "If she's holding the deep passage barred, driving her pushes her out the tailrace you… | Erzähler | open_run_duration | Answer the magistrate's question and let her shape the plan | Adventurers' Guild hall, Glassmere | 80/72 | 16.8 s |
| 15 | I wait while the servant answers the heavy knock, watching to see who comes in. If it's Osric, I say: "Osric — you've come up at last. I'll … | Erzähler | open_run_duration | Wait for Osric's arrival and hear his reading before deciding | Adventurers' Guild hall, Glassmere | 80/72 | 18.6 s |
| 16 | "Then I choose to go in soft," I say to Verren. "She signed first and I answered. I'll go in at dawn rested, check the bar behind her door, … | Erzähler | open_run_duration | Choose the soft approach and state the plan | Adventurers' Guild hall, Glassmere | 80/72 | 26.0 s |
| 17 | I take the key, thank Verren, and with Dervin head to the kitchen to eat supper, then go up to the room and sleep until dawn. | Erzähler | open_run_duration | Eat supper and sleep until morning before the dawn approach | Adventurers' Guild hall, Glassmere | 80/72 | 18.0 s |
| 18 | I lie down in the bed and sleep until dawn. | Erzähler | open_run_duration | Rest until morning for the dawn approach | Adventurers' Guild hall, Glassmere | 80/72 | 22.3 s |
| 19 | I take the slip from the runner, break the seal, and read it. "Thank you — and tell Maren the town's version flatters the beetle, not me." I… | Erzähler | open_run_duration | Receive Maren's contract slip and set out for the Grotto at dawn | public roadside verge outside Glassmere | 80/72 | 19.0 s |
| 20 | "Osric — hold the crossing with your men and keep the sand bucket ready at the water's edge; nothing goes in or out past you but word. We're… | Erzähler | inside_dungeon | Post Osric at the crossing and enter the dungeon with Dervin | public roadside verge outside Glassmere | 80/72 | 18.7 s |
| 21 | "Dervin — lantern low, wall side. The thread bends left to the spill; we follow it to the lip and look before we go down." I move with him a… | Erzähler | inside_dungeon | Follow the green thread toward the spill lip and scout it | public roadside verge outside Glassmere | 80/72 | 16.6 s |
| 22 | "Rope and a look first. I lower Dervin on the lantern line to the hollow floor, or climb down the lip slow if the stone will take handholds … | Erzähler | inside_dungeon | Descend the spill lip into the hollow and scout the moving air | public roadside verge outside Glassmere | 80/72 | 17.8 s |
| 23 | "Lantern low and off my breath — we follow the pull down the slope, slow, testing each stride like the stair. I'll take wall side; if the dr… | Erzähler | open_run_duration | Explore the sloped hollow toward the draught with Dervin | public roadside verge outside Glassmere | 80/72 | 26.2 s |
| 24 | "Let's read the flat before we cross it — the water's being drunk by something. We keep to the dry margin, lantern low, and follow the sheet… | Erzähler | inside_dungeon | Edge along the dry margin of the chamber following the thinning water sheet to find its so… | public roadside verge outside Glassmere | 80/72 | 29.3 s |
| 25 | I whisper to Dervin: "That slow creak is our drinker — the drag-line ran here a week ago, and it's still moving. We follow the seam along th… | Erzähler | inside_dungeon | Track the seam and creaking sound toward the water-drinker, cautiously | watch-house up the road from the eastern verge | 80/72 | 25.1 s |
| 26 | I keep Dervin back a step and whisper: "No fight we need — it's the Queen's opposite, drinking her floor dry. Let it be. We mark this seam's… | Erzähler | inside_dungeon | Withdraw from the sleeping drinker and seek the second air opening | watch-house up the road from the eastern verge | 80/72 | 22.9 s |
| 27 | I pick up the folding knife and pocket it, then tell Dervin, "Someone dropped this on their way in — Osric's clay-grey mud on it. We'll brin… | Erzähler | inside_dungeon | Take the knife and seek the draught's second opening | watch-house up the road from the eastern verge | 80/72 | 16.5 s |
| 28 | I tell Dervin quietly, "The draught's mouth is that sheared doorway — the deep pull. We slip through it slow and see how far it goes; the st… | Erzähler | inside_dungeon | Enter the sheared-door passage to find the draught's source | watch-house up the road from the eastern verge | 80/72 | 17.3 s |
| 29 | I tell Dervin, "Then we go bent double, shutter at nothing, and stop every stretch to listen at the floor before trusting it. You take wall-… | Erzähler | inside_dungeon | Enter the deep passage through the sheared door carefully | watch-house up the road from the eastern verge | 80/72 | 17.1 s |
| 30 | I whisper to Dervin: "That's the drinker, close enough to touch. We don't fight it here — ease back through the cleft with me, slow as we ca… | Erzähler | inside_dungeon | Withdraw quietly from the large unseen presence near the water and return through the clef… | public roadside verge outside Glassmere | 80/72 | 16.0 s |
| 31 | I glance up the streaming stair and keep my voice low to Dervin: "The drinker's let us go — let's not test it twice. The stair's water-worke… | Erzähler | inside_dungeon | Ascend the stair with Dervin toward the water-worker, cautiously | public roadside verge outside Glassmere | 74/62 | 17.3 s |
| 32 | #bag | System (Befehl) | inside_dungeon | Check whether I carry rope before choosing stair or roundabout | Adventurers' Guild hall, Glassmere | 74/63 | 4.8 s |
| 33 | I tell Dervin, "I've a boathook, not a rope — and the roundabout takes us past Osric at the crossing, where the knife goes home and we may f… | Erzähler | inside_dungeon | Take the roundabout route via part 2 toward the crossing | Adventurers' Guild hall, Glassmere | 74/63 | 21.1 s |
| 34 | I keep wall-hand and follow the cold-water smell with Dervin toward the crossing; when we reach Osric I hand back his knife and say, "The st… | Erzähler | inside_dungeon | Reach the crossing, return Osric's knife, gather directions before seeking the second mout… | Adventurers' Guild hall, Glassmere | 74/63 | 31.5 s |
| 35 | I move along the near bank toward the working-water sound, telling Dervin, "Osric's not here — his knife waits. This gnawed root days wet me… | Erzähler | inside_dungeon | Follow the water edge from the crossing toward the second mouth | Adventurers' Guild hall, Glassmere | 74/63 | 38.7 s |
| 36 | I hold still at Dervin's touch and keep the shutter low, watching the wake cross the basin without moving closer, and whisper: "Let it pass … | Erzähler | open_run_duration | Observe the swimming creature from the basin rim before deciding | eel-weir at Fenmill Rill | 74/70 | 27.0 s |
| 37 | I whisper to Dervin: "Agreed — the hook's no use here. We keep along the channel past the basin and let the water's flow lead us to the seco… | Erzähler | open_run_duration | Follow the channel beyond the basin toward the level's second mouth | eel-weir at Fenmill Rill | 74/70 | 18.0 s |
| 38 | I ease back a step from the lip and pull Dervin with me, out of her eyeline, whispering: "She's seen us. Let's not be at her door when she c… | Erzähler | open_run_duration | Withdraw from the Queen's sight without provoking her | eel-weir at Fenmill Rill | 74/70 | 19.0 s |
| 39 | I whisper to Dervin: "She's capping the deep, not barring our road — and her work is hers to finish. We fall back past the basin to the cros… | Erzähler | open_run_duration | Withdraw from the Queen's descent and head for the second mouth via the crossing | Adventurers' Guild hall, Glassmere | 74/76 | 21.8 s |
| 40 | I answer Dervin: "The thread bends left to the dead crystal wall where the water spills over — that's the draught's second mouth. We knock t… | Erzähler | inside_dungeon | Take the draught's second mouth by following the green thread to the spill over the dead c… | Adventurers' Guild hall, Glassmere | 74/76 | 19.8 s |
| 41 | I whisper: "We watch it a short while first — I'll keep the shutter dark and listen at the lip. If nothing answers and the water stays quiet… | Erzähler | inside_dungeon | Watch the second mouth briefly, then enter if quiet | Adventurers' Guild hall, Glassmere | 74/76 | 16.4 s |
| 42 | I nod to Dervin and whisper: "Quiet it is. I go first — I'll lower myself through the fall slow and find the footing below. Follow once I ca… | Erzähler | inside_dungeon | Enter through the second mouth together, Alaric first | Adventurers' Guild hall, Glassmere | 74/76 | 26.0 s |
| 43 | I stand my ground at the pool's edge, staff ready but lowered, and speak plainly to the Queen across the warm stone: "We came through the se… | Erzähler | open_run_duration | Address the Glimmer Queen peacefully and learn her intent | Adventurers' Guild hall, Glassmere | 74/76 | 15.1 s |
| 44 | I answer her the only way she gave us: I knock twice on the warm stone with my staff butt, then say to Dervin, "We take her errand — back up… | Erzähler | open_run_duration | Accept the Queen's request to clear the flooding and begin returning upstream with Dervin | Glimmerdeep Grotto | 74/89 | 18.1 s |
| 45 | I climb the stairs with Dervin and head for the surface, saying, "We fetch Osric — he offered his hands at the crossing, and we need someone… | Erzähler | open_run_duration | Exit the grotto and recruit Osric for the Queen's errand | part 1 of level 1 | 74/91 | 22.2 s |
| 46 | I greet Osric on the verge: "We found the Queen below — she's asking for the flooding unstopped at the deep shaft above her roof. You offere… | Erzähler | open_run_duration | Recruit Osric for the Queen's errand | part 1 of level 1 | 74/91 | 23.8 s |
| 47 | I follow Dervin up the bank and onto the overland track toward the tailrace path. "Agreed — we catch Osric on his round at the watch change.… | Erzähler | open_run_duration | Catch Osric on the tailrace path at midday watch change and bring him to the shaft | part 1 of level 1 | 74/91 | 19.4 s |
| 48 | I give Osric the word plainly: "Then come — the deep shaft above the Queen's roof, bring your horn. We mean to unstop the water flooding her… | Erzähler | inside_dungeon | Confirm Osric joins for the shaft errand, then address the beetle and glow | part 1 of level 1 | 74/91 | 17.0 s |
| 49 | I choose the water's edge, plain and seen. "We cross to it in the open, Dervin — you with the pike at my shoulder, no horn yet. A thing that… | Engine (Menü/Rückfrage) | inside_dungeon | Observe the beetle openly at the race to learn what it does when seen | part 1 of level 1 | 74/91 | 6.9 s |
| 50 | I cross to the water's edge in the open, Dervin at my shoulder with his pike, no horn yet — we let the beetle see us plainly and watch what … | Erzähler | inside_dungeon | Observe the beetle openly at the water's edge | part 2 of level 1 | 74/93 | 14.9 s |
| 51 | We walk the bank toward the shaft, slow and plain — if it guards our road it will follow; if it guards a door it will hold. | Erzähler | open_run_duration | Test the beetle by walking the bank and watching whether it follows | part 2 of level 1 | 74/77 | 18.2 s |
| 52 | We keep on up the bank toward the overland track and the deep shaft above the Queen's roof — Dervin, the watch change is at hand; we catch O… | Erzähler | open_run_duration | Head to the shaft and catch Osric at the midday watch change | part 3 of level 1 | 74/78 | 18.3 s |
| 53 | "Over the hill, straight to the shaft head — no Grotto mouth detour," I say. "The glow below is still swelling and shrinking, steady as it's… | Erzähler | inside_dungeon | Take Osric straight to the shaft head and answer his question | part 3 of level 1 | 74/78 | 19.2 s |
| 54 | I nod once to Osric. "Blow it — we came to be known. Long and steady, so we can read the rhythm against the pulses below." | Erzähler | inside_dungeon | Have Osric sound the horn down the shaft | part 4 of level 1 | 74/80 | 17.1 s |
| 55 | We climb together, all three, up the long slope to the shaft head itself — and once we're standing over the hole, Osric, blow the horn long … | Erzähler | inside_dungeon | Reach the shaft head with Osric and have him sound the horn there | part 3 of level 1 | 74/82 | 21.0 s |
| 56 | We hold still at the ring while the breathing steadies; then I say, "One more, Osric — short and sharp this time. Let's see if it answers in… | Erzähler | inside_dungeon | Second horn test at shaft head to read the reply's behaviour | part 4 of level 1 | 74/83 | 23.8 s |
| 57 | I say, "Give it the fourth note, Osric — but change it: one long note, low. If it only repeats the old ones it's an echo. If it tries the ne… | Erzähler | inside_dungeon | Test whether the thing below mimics or converses by having Osric blow a changed fourth not… | part 4 of level 1 | 74/83 | 17.4 s |
| 58 | I pull out a strip of dried meat and drop it deliberately down the shaft. "Let's see if it knows food from noise — that's a word I trust mor… | Erzähler | inside_dungeon | Offer a non-horn exchange to the dweller below | part 3 of level 1 | 74/86 | 15.1 s |
| 59 | I crouch and tap the ring's stone with my knuckle: three taps, a pause, three taps — the pattern it first gave us — then wait to see if it a… | Erzähler | inside_dungeon | Test whether the dweller distinguishes a direct touch-signal from the horn | Glimmerdeep Grotto | 74/89 | 17.1 s |
| 60 | I give the ring one last deliberate tap to close the pattern, then rest my hand flat on the stone and wait to see what it answers. | Erzähler | inside_dungeon | Answer the dweller's open question by completing the tap pattern | Glimmerdeep Grotto | 74/89 | 18.1 s |
| 61 | I stay crouched at the ring and speak plainly down the shaft: "We hear you. We came to the water, and we're not here to hurt you." Then I wa… | Erzähler | inside_dungeon | Answer the dweller's offered memory with a spoken reassurance and read its response | Miller's mill | 74/93 | 16.8 s |
| 62 | I look to Osric and Dervin, then speak down the shaft once more: "If you can climb, come up slow and show us what you are." I keep my hand o… | Erzähler | inside_dungeon | Invite the dweller up slowly while keeping contact, watching its response | Miller's mill | 74/93 | 17.6 s |
| 63 | I keep my hand flat on the ring and softly tap the answer on the stone beside its jaw — three, a pause, three — then say quietly, "You did w… | Erzähler | open_run_duration | Greet the surfaced dweller calmly and confirm trust with its own pattern | Miller's mill | 74/93 | 14.8 s |
| 64 | I hold my palm out flat toward the resting head, dried meat on it, and say quietly, "We'll call you Tailring until you tell us better. This … | Erzähler | inside_dungeon | Offer the dweller food openly and give it a name, watching whether it accepts either | Miller's mill | 74/93 | 17.2 s |
| 65 | I ask the dweller gently, palm still open: "Tailring, we won't keep you long. Where does your water run — and is the Queen below one of your… | Erzähler | open_run_duration | Ask the trusting dweller the pressing questions while its head is on the stone | Miller's mill | 95/132 | 63.0 s |
| 66 | I nod to Tailring and say, "We heard her — same knock, deeper. If we follow the water west and under, will you come and show us the way?" Th… | Erzähler | inside_dungeon | Confirm Tailring as guide and settle whether to descend now or at first light | Miller's mill | 95/132 | 14.7 s |
| 67 | I say, "You're right — the mouth only today, no further." Then to Tailring: "Walk with us to the water if you will; we go down proper at fir… | Erzähler | inside_dungeon | Accept Osric's plan: scout the tailrace mouth before dark, descend at first light | Miller's mill | 95/132 | 24.5 s |
| 68 | I eye the reeds that shifted without wind across the race, then say quietly, "Something's on the far bank — reeds moved. Hold a moment." I w… | Erzähler | inside_dungeon | Scout the tailrace mouth while watching the unexplained movement | Glimmerdeep Grotto | 95/132 | 19.8 s |
| 69 | I keep still, horn in hand, and watch whether Tailring's held tone settles the beetle or calls something else up. | Erzähler | inside_dungeon | Observe the standoff before acting | Glimmerdeep Grotto | 95/132 | 16.1 s |
| 70 | I nod slowly to the beetle and say to the others, "It's not hunting us — it's answering the knock." I hold the horn up plainly where it can … | Erzähler | inside_dungeon | Acknowledge the beetle's signalling and settle with the party whether it is still the cont… | part 1 of level 1 | 95/132 | 20.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): The Queen is aware and fixated on the light itself, not on us; the gnawed floor-lid matches the second-door lead from Osric's plan.
- zu Zug 3 (notiert vor Zug 4): Dervin read the Queen's three notes as 'then who was knocking below?' — she seems to fear something in the backed-up rill under her floor.
- zu Zug 6 (notiert vor Zug 7): Engine says NOT ARRIVED at the cleft though narration placed us there; the HUD still shows part 4. Trusting the newest System result for movement checks.
- zu Zug 7 (notiert vor Zug 8): Engine previously said NOT ARRIVED for the cleft while narration placed us there; the search now succeeded, so movement may have caught up. Trail leads out of the Grotto toward the tailrace — leaving the dungeon may matter for the quest panel.
- zu Zug 9 (notiert vor Zug 10): Last movement input was rejected as a planner failure, so I rephrased it simply.
- zu Zug 10 (notiert vor Zug 11): We reached the tailrace overland; the drowned glow and a ploughed gouge in the verge are present, matching the creature trail.
- zu Zug 12 (notiert vor Zug 13): Dervin one-shot the beetle for 122 damage while my spell was refused for lack of hostile relationship; only one chitin plate dropped.
- zu Zug 14 (notiert vor Zug 15): Verren has now had the watch-house set on the bank by the pool, and postponed a cup for me — the hall is still waiting on Osric.
- zu Zug 17 (notiert vor Zug 18): Engine refused the combined supper+sleep as 'arrival pending'; supper and reaching the room have now been narrated, so I sleep as a separate action.
- zu Zug 18 (notiert vor Zug 19): Runner confirms the slip is my contract made READY, no hall stop needed; glow held steady all night.
- zu Zug 19 (notiert vor Zug 20): Gate card books nothing until I say so — entering explicitly. The Queen's knock has gone silent and the spill has rewet the stairs, a new hazard on the way down.
- zu Zug 21 (notiert vor Zug 22): HUD shows the boss and second-door lead both alive; the draught may be the Queen's second door Dervin found unbidden.
- zu Zug 23 (notiert vor Zug 24): The chamber's air moves both ways — a second opening may exist. Boss alive; we are only at part 2 of level 1.
- zu Zug 25 (notiert vor Zug 26): A new unglazed mound creature — likely the boss or part 3 threat — drinks the water; HUD lists only the Queen as alive besides us, so this may be it, untouched.
- zu Zug 26 (notiert vor Zug 27): The knife with vergeman-grey mud suggests Osric came this far and didn't return — worth confirming with him back at the crossing.
- zu Zug 29 (notiert vor Zug 30): A large breathing creature with mineral clicks is right beside the water at part 4 — likely the mound-drinker again, not yet counted by the HUD; the deep boom below suggests a still deeper level beyond the draught.
- zu Zug 30 (notiert vor Zug 31): HUD shows the boss ('its boss still stands') still alive and the large unseen presence at part 4 never counted — the mound-drinker is likely that boss. The stair's water-worker at the top is a separate, unexplained sign.
- zu Zug 31 (notiert vor Zug 32): Wet stair failed on slick glaze; a strange pale cold light sits unmoving at its top, not from the stone itself.
- zu Zug 34 (notiert vor Zug 35): Narration twice placed me at the flooded crossing with Osric gone, but the engine and HUD both say NOT ARRIVED, still part 3 of level 1 — the crossing movement isn't registering as arrival. Leads still list Osric's offer at the crossing though he is absent.
- zu Zug 37 (notiert vor Zug 38): Engine says Glimmer Queen aware of us; level 1 count is 2/6 inside with the boss still standing, so goals point to her second mouth rather than a fight.
- zu Zug 38 (notiert vor Zug 39): Cycle inside count reads 5/6 and goal still names the draught's second mouth; the Queen's slab-cap work suggests the deep is being sealed, which may change what that mouth means.
- zu Zug 40 (notiert vor Zug 41): Lead 'goal: take the draught's second mouth' now matches the reached spill; warden's unanswered lodging offer and Osric's promise still open.
- zu Zug 42 (notiert vor Zug 43): Cycle count reads 5/6 inside — we entered through the second mouth but were not counted as leaving part 3; also the Queen now confronts us directly rather than at her first door.
- zu Zug 44 (notiert vor Zug 45): Goal still lists 'take the draught's second mouth' alongside the Queen's errand; cycle inside count remains 5/6.
- zu Zug 45 (notiert vor Zug 46): ENGINE RESULT earlier had NOT ARRIVED at the verge, but narrator then completed the walk and Osric is present per HUD — treating the newest narration and HUD as current.
- zu Zug 46 (notiert vor Zug 47): HUD still lists location as Glimmerdeep Grotto while narration completed the walk to the verge; cycle count inside reads 3/6 though the Queen counted our entry at 5/6 earlier — noted, will verify with the next System result.
- zu Zug 47 (notiert vor Zug 48): Cycle count reads 1/6 now, opposite of the Queen's 5/6 count; HUD location back to Caelreth tailrace though narration had us walking there already — consistent this time.
- zu Zug 48 (notiert vor Zug 49): Osric will be relieved at the watch change and will not wait at the Grotto mouth; the beetle's allegiance (Queen's creature vs. flood-borne) is still two readings.
- zu Zug 49 (notiert vor Zug 50): System asked me to restate the unchanged terms; no new contradiction beyond the known HUD lag (location/count).
- zu Zug 50 (notiert vor Zug 51): Beetle bears the Grotto stair-light and shows saddle-like wear; it watched without aggression when seen plainly.
- zu Zug 51 (notiert vor Zug 52): The beetle held its post when we left — reads as a door-guard, not a road-guard. A reed on the far side shifted without wind; something unseen may still be in the scrub.
- zu Zug 53 (notiert vor Zug 54): Narration places us at the shaft head while HUD still reads overland track — same known lag. The shaft breathes in pulses matching the glow below.
- zu Zug 54 (notiert vor Zug 55): Engine last recorded NOT ARRIVED at the shaft head though narration has since moved us to its edge — I state the climb explicitly to settle location.
- zu Zug 55 (notiert vor Zug 56): Engine still says NOT ARRIVED at the shaft head though narration placed us there and the horn was blown — persistent location lag.
- zu Zug 56 (notiert vor Zug 57): HUD still reads overland track despite the engine settling us at the shaft head and narration placing us there twice — same persistent location lag.
- zu Zug 57 (notiert vor Zug 58): Location lag persists: engine keeps saying overland track though all three have stood at the shaft ring for several turns.
- zu Zug 58 (notiert vor Zug 59): Location lag persists: engine still reads overland track though we have stood at the shaft head for many turns. The creature paired meat with voice and smells of the same crystal as my beetle plates.
- zu Zug 59 (notiert vor Zug 60): Location lag persists: HUD still reads overland track though we have stood at the shaft head for many turns.
- zu Zug 60 (notiert vor Zug 61): Location lag persists: HUD still reads overland track above the tailrace though all three stand at the shaft head.
- zu Zug 63 (notiert vor Zug 64): Location lag persists: HUD still reads overland track above the tailrace though all three stand at the shaft head.
- zu Zug 64 (notiert vor Zug 65): Location lag persists: HUD still reads overland track though all three stand at the shaft head. The dweller holds the gifted meat without eating it, like a kept token.
- zu Zug 65 (notiert vor Zug 66): Tailring answered with a light-tap stutter and showed water running west and down; the Queen's own three-pause-three knock came from below, which Osric reads as one house, different rooms.
- zu Zug 66 (notiert vor Zug 67): Still no separate System panel this turn beyond the HUD; quest 'Secure Glimmerdeep Grotto' active but this seems to be a different under-place than that contract.
- zu Zug 67 (notiert vor Zug 68): HUD goals mention the Queen's errand and a draught's second mouth; watch what the willow-verge movement is before descending tomorrow.
- zu Zug 69 (notiert vor Zug 70): Beetle B answers the keeper's knock cadence and shows its four grooves openly — contract total warning suggests the encounter is not simply a pair of kills; the Queen's errand and 'second mouth' goals may point at this same creature.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t27 | 31 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t42 | 48 | 2 | – | nein | 2 | gewonnen, 150 XP |
| enc.t45 | 51 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t144 | 152 | 1 | – | nein | 1 | gewonnen, 38 XP |

## Quests

- **Cull the Stray Dog at the Eastern Verge** — active (Zug 18) → completed (Zug 32)
  - Aufgabe: Kill 1 feral dog at public roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dog killed at public roadside verge outside Glassmere.
- **Secure Glimmerdeep Grotto, Level 1** — active (Zug 42), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Check the Weir at Fenmill Rill** — active (Zug 35) → completed (Zug 40)
  - Aufgabe: Reach the eel-weir at Fenmill Rill and see that the flood has not swept it away, so the company knows whether the season's traps can be reset.
  - Endzustand: The eel-weir at Fenmill Rill has been reached and the company knows the state of it.

## Auffälligkeiten

- Zug 3, Nachricht 6 (extraction_repaired): the extractor's first answer needed a repair
- Zug 8, Nachricht 15 (planner_repaired): the planner's first answer needed a repair
- Zug 13, Nachricht 25 (planner_failed): the planner failed: pay seq 2: the money "two silver" is no single amount in his message (money_not_found); quote his exact coin words, or null when he names none
- Zug 13, Nachricht 25 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 85 (planner_repaired): the planner's first answer needed a repair
- Zug 54, Nachricht 108 (extraction_repaired): the extractor's first answer needed a repair
- Zug 57, Nachricht 113 (planner_repaired): the planner's first answer needed a repair
- Zug 61, Nachricht 122 (extraction_repaired): the extractor's first answer needed a repair
- Zug 72, Nachricht 144 (extraction_repaired): the extractor's first answer needed a repair
- Zug 72, Nachricht 144 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 72, Nachricht 144 (finish): extract ended with finish_reason "length"
- Zug 75, Nachricht 150 (extraction_repaired): the extractor's first answer needed a repair
- Zug 78, Nachricht 155 (planner_repaired): the planner's first answer needed a repair
- Zug 97, Nachricht 194 (extraction_repaired): the extractor's first answer needed a repair
- Zug 122, Nachricht 243 (planner_repaired): the planner's first answer needed a repair
- Zug 140, Nachricht 279 (planner_repaired): the planner's first answer needed a repair
- Zug 149, Nachricht 297 (planner_failed): the planner failed: $.commands[0] (offer.accept): .offer: missing required "new"; $.commands[0] (offer.accept): .offer: unexpected property "id"
- Zug 149, Nachricht 297 (planner_repaired): the planner's first answer needed a repair
- Zug 157, Nachricht 314 (extraction_repaired): the extractor's first answer needed a repair
- Zug 163, Nachricht 325 (planner_repaired): the planner's first answer needed a repair
- Zug 166, Nachricht 331 (planner_repaired): the planner's first answer needed a repair
- Zug 195, Nachricht 390 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 17× keine gültige JSON-Entscheidung (Züge 1, 4, 6, 7, 13, 17, 21, 33, 34, 37, 43, 46, 51, 56, 61, 64, 69)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 1, travel_time 6, thread_change 35, regard_evidence 13, scene_context 44, guild_canon_price 1, knowledge_source 10, anchor_first_contact 2, engine_owned_memory 2, schema 35, standpoint_evidence 8, world_rule 12, attack_commitment 1, engine_owned_fact 7, quest_dependency 1, guild_payout 1, thread_source 5, party_decision 5, pc_inventory 1, engine_booked 1, place 1, arrival_evidence 3, dungeon_way 4, dungeon_sight 5, plan_evidence 4, time_authority 16, regard_value 1, anchor_development 3, anchor_scope 7, creature_continuity 5, no_go 9, entity_fact 2, regard_holder 2, anchor_absent 1, anchor_value 2, passage 2, plan_place 2, attitude_social 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 17/70 Erstantworten ungültig (24.3 %); 17 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 72 | 3 | 1.4 s | 3.1 s | 14912 | 12544 | 146 | 72 | stop 72 | 0 |
| narrator | 67 | 0 | 4.3 s | 8.6 s | 14286 | 8960 | 585 | 101 | stop 67 | 0 |
| extract | 69 | 2 | 4.4 s | 8.1 s | 16703 | 13312 | 805 | 405 | stop 69 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 34:55 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 10.5 s) | 0:27 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 22:52 min — Median 18.1 s, p90 26.0 s, max 63.0 s |
| 70 Züge, Spieler-Entscheidung | 2:29 min — Median 1.8 s, 17 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 5:34 min / 0:20 min / 19:59 min / 18:59 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 21.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:29 min, 80 Züge ≈ 28:59 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 65 | – | 63.0 s | 18.1 s |
| Provider narrator | 65 | 192 | 48.3 s | 4.3 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 5 Dateien; danach alle unverändert.
- Profilordner insgesamt (195 Dateien, Größe und Zeit): unverändert
- `secrets.json` des Profils wurde nicht gelesen; der Schlüssel kam aus der Umgebungsvariable und lag nur in der isolierten Instanz, deren `secrets.json` am Ende gelöscht wurde.
- Geheimnis-Scan des Laufordners (12 Textdateien): kein Schlüssel, kein Bearer-Token, kein api_key-Feld.
- Isolierte Instanz: gelöscht.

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

Abgedeckt: 20/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_unbound, anchor_refused_mood, anchor_on_card, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 2 (anchor_without_earlier_encounter). Zum Review: 35 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
