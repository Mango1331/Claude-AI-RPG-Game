# Avereth Live-Test 20261202-052858Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-wary; Startklasse Rogue, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgebrochen: Limit erreicht — 70 turns
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon –
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: wary and pragmatic: polite but guarded with strangers, you ask questions before you trust, haggle, decline offers that seem off, keep the promises you make and expect the same; you work with people who prove reliable, avoid or stand up to those who do not, and prefer scouting to needless fights
- **Züge:** 70 · **Dauer:** 34:36 min · **LLM-Aufrufe der Engine/des Erzählers:** 203
- **Beobachtete Abdeckung:** 18 unterschiedliche gebuchte Reiseziele · 7 Kämpfe · 1 Verkäufe (3 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 3 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 35
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.282 |
| Git | 920d1d7b8e4e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/openrouter.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.0 (/home/user/st119), isolierte Instanz auf Port 8123, Start 11.0 s |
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
| Kampagne | Chat „chat“, Seed 8 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 5 | 9 |  |
| quest_completed | optional | ✔ | 11 | 22 |  |
| inside_dungeon | optional | – |  |  |  |
| open_run_duration | ja | ✔ | 210 | 420 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I finish the meal, pay what's owed, and head for the Guild hall to meet Corren at the door before we walk the gorse-bank funnel. | Erzähler | open_run_duration | Meet Corren and scout the funnel ground together as agreed | public roadside verge outside Glassmere | 80/60 | 12.7 s |
| 2 | I sit on the bench by the door to wait for Corren, and ask the clerk if I can chalk a line on the pairing board now or if it waits for the s… | Erzähler | open_run_duration | Wait for Corren and possibly leave a board line | public roadside verge outside Glassmere | 80/60 | 18.2 s |
| 3 | I stand and shoulder my kit. "Ready now — let's read that funnel while the light's low." | Erzähler | open_run_duration | Set out with Corren to scout the gorse-bank funnel | Adventurers' Guild hall, Glassmere | 80/60 | 16.3 s |
| 4 | "We heard that too — that snarl says they're closer than the hollow. Let's not go down into their ground with light running out; we stand th… | Erzähler | open_run_duration | Choose to ambush the wolves at the gap at dusk rather than enter the hollow | Adventurers' Guild hall, Glassmere | 80/60 | 14.0 s |
| 5 | I stay still at Corren's side, eyes on the swaying stem, bow ready in case something breaks from the gorse. | Erzähler | open_run_duration | Hold the dusk ambush at the gap and watch for the wolves | Adventurers' Guild hall, Glassmere | 80/60 | 27.7 s |
| 6 | I breathe it barely aloud: "Slip out easy while they're thick in the east bank — let's give the dark the road home and come back at them fre… | Erzähler | open_run_duration | Withdraw safely with Corren while the wolves are occupied in the east bank | Adventurers' Guild hall, Glassmere | 80/60 | 18.5 s |
| 7 | "Sleep well, Corren — we've a hunt to plan at daylight. I'll take a roof at the Guild and leave you a line on the board. | Erzähler | open_run_duration | Part from Corren, get lodging and sleep at the Guild hall, leave him a board line as sugge… | Adventurers' Guild hall, Glassmere | 80/60 | 24.2 s |
| 8 | I walk the hundred paces to the Guild hall, go in, and ask about a bed for the night. | Erzähler | open_run_duration | Get lodging and sleep at the Guild hall | the mill race below Glassmere | 80/60 | 15.5 s |
| 9 | "Guild business, and a bed after. I've read the wolf ground east of the wall — the hollow funnel past the shelf pasture — and I'll chalk a l… | Erzähler | open_run_duration | Talk to clerk, leave a board line for Corren, arrange lodging | the mill race below Glassmere | 80/60 | 15.9 s |
| 10 | "Bed and supper, then." I pay the four copper, take the chalk, and write a plain line on the pairing board — wolves at the hollow past the s… | Erzähler |  |  | the mill race below Glassmere | 80/60 | 18.1 s |
| 11 | I go upstairs, settle into the straw tick, and sleep until morning. | Erzähler | quest_completed | Actually sleep at the Guild loft, as the conventions require | Adventurers' Guild hall, Glassmere | 80/60 | 11.7 s |
| 12 | Morning, Sela. Any paper on the board for the wolf hollow past the shelf pasture after last night's refresh? I'll take it if it's there — an… | Erzähler | quest_completed | Check the contract board for the wolf paper and turn it into an active contract | Adventurers' Guild hall, Glassmere | 80/60 | 26.1 s |
| 13 | "I'll take the Whitlow wolf paper, Merra — Cull the Downs Wolf Pack. Take the fee and log it under me." | Erzähler | quest_completed | Accept the wolf cull contract at the desk | Adventurers' Guild hall, Glassmere | 80/60 | 13.5 s |
| 14 | Before I head out, Merra — is there porridge going? I'll pay for a bowl if the kitchen's selling, then I'm for the North Downs. | Erzähler | quest_completed | Eat breakfast before leaving for the wolf hunt | Adventurers' Guild hall, Glassmere | 80/60 | 19.4 s |
| 15 | "Morning, mistress. I'm Alaric — I've got the Guild paper for the wolf pack in the hollow east of here. Are you one of the Whitlows, and hav… | Erzähler | quest_completed | Talk to the shepherd at the wall about the wolves and the steadings | Adventurers' Guild hall, Glassmere | 80/60 | 14.5 s |
| 16 | I head down the track to the long stone byre with the slater's mark and knock, asking for Emmet Whitlow: I've the Guild paper for the wolf p… | Erzähler | quest_completed | Meet Emmet and follow up Corren's offer to scout the funnel ground together | Adventurers' Guild hall, Glassmere | 80/60 | 18.0 s |
| 17 | "Terms after, if you'll have it so — but Corren meant to walk the funnel with me today or tomorrow. If I stand it this afternoon without him… | Erzähler | quest_completed | Agree to scout the funnel ground with Whitlow now, conditionally on Corren's absence | Dorn's Chandlery | 80/60 | 19.7 s |
| 18 | I follow Whitlow out to the west rim along the shelf edge, keep to the windward side, and read the ground for the wolves' road, lie and numb… | Erzähler | quest_completed | Scout the funnel ground with Whitlow | Dorn's Chandlery | 80/60 | 19.8 s |
| 19 | I stay still and keep watching the yearling, reading what it eats and whether others answer it — then I ease back off the rim with Whitlow w… | Erzähler | quest_completed | Finish scouting and set the dawn hunt with Whitlow | Dorn's Chandlery | 80/60 | 22.8 s |
| 20 | I walk back down to the byre with Whitlow. "That burned patch worries me more than the wolves, to be honest. This hedge-priest, Glassmere-wa… | Erzähler | quest_completed | Return with Whitlow and talk about the burned patch and tonight's precautions | Dorn's Chandlery | 80/60 | 16.3 s |
| 21 | "I'll bide, thank you — bread and the dry corner suit me fine. One thing first: ask the shrine lad to carry word tonight if he will; and if … | Erzähler | quest_completed | Accept Whitlow's offer, arrange the fastest word to Glassmere, keep Corren's request open,… | Dorn's Chandlery | 80/60 | 22.4 s |
| 22 | I get up and join Whitlow: "I'll help with the hurdles and the pen — show me what needs holding fast before this floods the yard." | Erzähler | quest_completed | Help Whitlow secure hurdles and flock in the storm | Dorn's Chandlery | 80/60 | 16.0 s |
| 23 | I help Whitlow see the shrine lad off if he's willing, then settle back into my dry corner to rest till first light. | Erzähler | quest_completed | Support the errand and rest before the dawn hunt | Dorn's Chandlery | 80/60 | 25.5 s |
| 24 | I hold at the byre doorway, shout to Whitlow — "Three wolves at the pen, one's already on the rail!" — and keep my knife and sling ready to … | Erzähler | quest_completed | Wake Whitlow and defend the pen together, not charge out alone | Dorn's Chandlery | 80/60 | 15.9 s |
| 25 | I stay in the lit doorway with the lamp at the glass, sling a stone at the nearest low wolf on the hurdle line to turn it, and shout back to… | Engine (Menü/Rückfrage) | quest_completed | Hold the pen and drive the near pair back without stepping out alone | Dorn's Chandlery | 80/60 | 8.7 s |
| 26 | I sling the stone at the nearest low wolf on the hurdle line — Downs Wolf E — to turn it away from the pen, and call to Whitlow that I'm hol… | Erzähler | quest_completed | Answer the clarify and sling at Wolf E | Dorn's Chandlery | 80/60 | 17.4 s |
| 27 | I move along the byre's lit wall to the pen corner to back Whitlow up, knife ready, keeping the lamp light with me — "I've got your back at … | Erzähler | quest_completed | Support Whitlow at the rotten corner post before the wolves breach it | Cormorant's Rest | 80/61 | 15.9 s |
| 28 | I hold at the corner with Whitlow, knife ready, and only strike the instant the digging wolf comes over the rail — no lunge, no step past th… | Erzähler | quest_completed | Defend the pen corner together with Whitlow | Cormorant's Rest | 80/61 | 14.1 s |
| 29 | I hold at the corner, knife low at the digging wolf, and tell Whitlow low: "I'll mind the digger and the rail — you watch the big one's flan… | Erzähler | quest_completed | Hold the corner together — each watching one threat | Cormorant's Rest | 80/61 | 15.8 s |
| 30 | I hurl the lamp's light wide — swing it full onto the big one and its flanker to strip their cover — and tell Whitlow: "Now, while they're l… |  | quest_completed | Break the pack's coordinated rush by blinding them with the lamp, then fight them at the r… | Cormorant's Rest | 80/61 | 65.7 s |
| 31 | I swing the lamp out over the rails to throw its light full on the big wolf and its flanker, and call to Whitlow: "Take the big one — I'll t… | Erzähler | quest_completed | Blind the pack with the lamp and fight them at the rail with Whitlow | Cormorant's Rest | 80/61 | 16.2 s |
| 32 | I step in and sling a stone at the digger — Downs Wolf F — before it slips through the lifted-bar gap in the rail. | Erzähler | quest_completed | Drive the digger back before it enters the pen | Cormorant's Rest | 85/64 | 18.9 s |
| 33 | I vault the rail and attack the digger, Downs Wolf F, with my knife to drive it off the ewes before it can drag one through the gap. | Erzähler | quest_completed | Deal with the wolf inside the pen | the sluice pond east of Glassmere | 85/64 | 16.6 s |
| 34 | I use Razor Cut on Downs Wolf E to end it before it bites again. | Erzähler | quest_completed | Kill the second wolf in the pen | the sluice pond east of Glassmere | 85/64 | 13.2 s |
| 35 | I finish Downs Wolf E with a Piercing Thrust before it can pounce again. | Erzähler | quest_completed | Kill the wounded pen wolf | the sluice pond east of Glassmere | 85/64 | 24.9 s |
| 36 | I accept the new skill, Rushing Keen Strike. Then I drag the two dead wolves out of the pen by the rail to save the pelts, and follow Whitlo… | Erzähler | quest_completed | Accept the offered skill, secure loot, get wounds treated | the sluice pond east of Glassmere | 75/64 | 21.6 s |
| 37 | I thank Whitlow for the stitching, settle by the hearth, and sleep until first light — we have a yearling to hunt at dawn. | Erzähler | quest_completed | Rest overnight before the agreed dawn hunt | the sluice pond east of Glassmere | 75/64 | 16.0 s |
| 38 | I eat the porridge, grab my gear, and head out with Whitlow and the dogs toward the funnel mouth — we hunt the yearling in the mist. | Erzähler | quest_completed | Join the agreed dawn hunt for the yearling | Adventurers' Guild hall, Glassmere | 75/64 | 17.5 s |
| 39 | I take the lead from Whitlow and set myself at the narrow mouth of the funnel, knife loose and dogs at heel, then tell him I'm ready for his… | Erzähler | quest_completed | Take position at the funnel mouth and signal readiness for the yearling hunt | Adventurers' Guild hall, Glassmere | 75/64 | 17.4 s |
| 40 | I keep my eyes down the funnel, knife ready, and cut the yearling the moment it bursts through the gap — the western howls can wait until Wh… | Engine (Menü/Rückfrage) | quest_completed | Kill the yearling as it is driven out | Adventurers' Guild hall, Glassmere | 75/64 | 22.7 s |
| 41 | I cut the yearling with a Piercing Thrust the instant it bursts through the gap. | Engine (Menü/Rückfrage) | quest_completed | Kill the yearling with a clearly named skill | Sign of the Cracked Mortar | 75/65 | 5.9 s |
| 42 | I hold my position at the gap, knife low, and wait for the yearling to actually come through before I strike — Whitlow's 'Coming!' was the w… | Erzähler | quest_completed | Wait for the yearling to enter the active scene before attacking | Sign of the Cracked Mortar | 75/65 | 18.8 s |
| 43 | "They're running hungry and now they've a yearling with them — that's four mouths, not two. I'd follow at a distance and scout before commit… | Erzähler | quest_completed | Answer Whitlow and propose scouting the escaped yearling and the two big wolves | Sign of the Cracked Mortar | 75/65 | 21.0 s |
| 44 | I'll follow the line into the furze on my own, then — scout them at a distance and fall back if they're not fixed on a kill. Where does Hedl… | Erzähler | quest_completed | Follow the trail and scout the pack with Whitlow's boundary warning | Sign of the Cracked Mortar | 75/65 | 19.4 s |
| 45 | I stay downwind at the rim and pick my moment — when the lifted-head wolf settles back to the kill, I slip forty paces closer and strike it … | Engine (Menü/Rückfrage) | quest_completed | Ambush the closest wolf from the rim while the pack is fixed on the kill, opening the figh… | Sign of the Cracked Mortar | 75/65 | 6.5 s |
| 46 | I strike Downs Wolf G from behind with a Piercing Thrust when it settles back to the kill. | Erzähler | quest_completed | Attack the wolf that lifted its head | lamp-oil shop on Candlemaker's Row | 75/66 | 18.5 s |
| 47 | I move down the game trail into ENGAGED range of Downs Wolf G from behind, then strike it with a Piercing Thrust — and back out of reach imm… | Engine (Menü/Rückfrage) | quest_completed | Close to melee range and attack wolf G from behind | lamp-oil shop on Candlemaker's Row | 75/66 | 7.3 s |
| 48 | I slip down the game trail alone, keeping low and quiet, until I am in ENGAGED range of Downs Wolf G's blind side — that is my whole move th… | Erzähler | quest_completed | Close to ENGAGED range of Wolf G without alerting the pack | lamp-oil shop on Candlemaker's Row | 75/66 | 34.4 s |
| 49 | I strike Downs Wolf G's blind side with a Piercing Thrust, then step back out of reach behind the game trail's furze. | Engine (Menü/Rückfrage) | quest_completed | Ambush kill wolf G from SHORT range | lamp-oil shop on Candlemaker's Row | 75/66 | 6.1 s |
| 50 | I strike Downs Wolf G's blind side with a Piercing Thrust. | Erzähler | quest_completed | Single ambush attack on unaware wolf G | Adventurers' Guild hall, Glassmere | 75/67 | 16.3 s |
| 51 | I slip quietly over the open pale ground to ENGAGED range of Downs Wolf G's blind side — that is all this turn; the strike comes next. | Erzähler | quest_completed | Close into ENGAGED range for the ambush strike | Adventurers' Guild hall, Glassmere | 75/67 | 14.3 s |
| 52 | I strike Downs Wolf G's blind side with a Piercing Thrust. | Erzähler | quest_completed | Ambush-kill wolf G now in ENGAGED range | Adventurers' Guild hall, Glassmere | 75/67 | 15.3 s |
| 53 | I slip back quietly over the pale ground and out of the hollow along my own trail, keeping low and downwind, leaving the two remaining wolve… | Erzähler | quest_completed | Withdraw from the hollow unseen after the ambush kill | Adventurers' Guild hall, Glassmere | 75/67 | 43.3 s |
| 54 | I slip back down the game trail, low and downwind, and move on Downs Wolf I's blind side to ENGAGED range — approach only this turn. | Erzähler | quest_completed | Set up the fourth and final wolf kill by ambush on I | Adventurers' Guild hall, Glassmere | 75/67 | 18.1 s |
| 55 | I withdraw out of scent range over the shelf pasture and wait there, watching the wind — I'll only go back for the final kill once it stops … | Erzähler | quest_completed | Avoid the suspicious wolf's growing awareness; wait for a wind change before the final amb… | Cormorant's Rest | 75/68 | 15.6 s |
| 56 | The wind holds and will not turn, so I circle wide around the hollow and come at it from upwind instead, letting my scent blow away behind m… | Erzähler | quest_completed | Approach from upwind since the wind keeps carrying scent down | Cormorant's Rest | 75/68 | 16.7 s |
| 57 | I strike Downs Wolf I's blind side with a Piercing Thrust while its head is turned away. | Erzähler | quest_completed | Ambush-kill the fourth and final wolf | Cormorant's Rest | 120/92 | 14.1 s |
| 58 | I close the stride and a half silently to ENGAGED range on I's blind side and strike with a Piercing Thrust. | Erzähler | quest_completed | Kill the fourth and final wolf for the cull contract | the fork past the shrine on the shepherd's track | 120/92 | 15.0 s |
| 59 | I strike Downs Wolf H with a Piercing Thrust. | Erzähler | quest_completed | Kill the final wolf of the cull contract | Whitlow steadings on the North Downs ridge | 120/92 | 15.1 s |
| 60 | I bandage my bites properly, then head back out of the hollow and travel to the Adventurers' Guild hall; on arrival I turn in the Cull the D… | Erzähler | quest_completed | Turn in the completed cull contract at the Guild | Whitlow steadings on the North Downs ridge | 120/92 | 17.1 s |
| 61 | I pocket the coin, then look over the contract board for something new I can take. | Erzähler | quest_completed | Browse Guild board after turning in the cull contract | furze-choked hollow below the shelf pasture | 120/92 | 28.4 s |
| 62 | #assign WIL 3 VIT 2 | System (Befehl) | quest_completed | Spend the five free stat points from the level-up | furze-choked hollow below the shelf pasture | 120/92 | 5.1 s |
| 63 | I take the dewpond walk contract — 'Walk the Sheep Track Above the Dewpond' — and accept it at the desk. Merra, is the track above the dewpo… | Erzähler | quest_completed | Accept the dewpond walk contract and ask Merra about the route | furze-choked hollow below the shelf pasture | 120/92 | 15.6 s |
| 64 | I thank Merra and head out the west gate, then travel to the sheep track above the dewpond. | Erzähler | quest_completed | Travel to the dewpond contract site | furze-choked hollow below the shelf pasture | 120/92 | 21.7 s |
| 65 | I'll walk the track anyway, Tam — if I spot Maggie along it, I'll herd her back toward the zigzag. Which way did she go, and is there a mark… | Erzähler | quest_completed | Agree to help Tam find the stray ewe while walking the track | furze-choked hollow below the shelf pasture | 120/92 | 21.0 s |
| 66 | I back quietly away from the gorse gap with the wind at my back, then clack my knife hilt against a stone downslope of her to push Maggie of… | Erzähler | open_run_duration | Herd Maggie away from the gorse and the lurking wolf scent, without entering the gap | furze-choked hollow below the shelf pasture | 120/92 | 20.6 s |
| 67 | I keep behind Maggie and shoo her the last stretch down the zigzag toward Tam, then report what I saw — the worn path through the gorse and … | Erzähler | open_run_duration | Finish returning Maggie to Tam and report the warning signs | furze-choked hollow below the shelf pasture | 120/92 | 22.4 s |
| 68 | I'll tell Hedley myself, Tam — come along and back me up. I head down with him to the fold to find Hedley and report the track, the worn ban… | Erzähler | open_run_duration | Report findings to Hedley per Tam's request | furze-choked hollow below the shelf pasture | 120/92 | 30.6 s |
| 69 | I'll swear to what I heard — the knocking and the answer from the west, and that bank smooth as a cart lane. What will you do with it, Hedle… | Erzähler | open_run_duration | Answer Hedley: yes to swearing it at the Guildhall, and hear what he plans | furze-choked hollow below the shelf pasture | 120/92 | 21.9 s |
| 70 | Hedley, I'll walk it to the Guildhall with you now and swear it word for word — the knocking, the answer from the west, and the bank: cart l… | Erzähler | open_run_duration | Travel to the Guildhall with Hedley and swear the witnessed word for his penny | furze-choked hollow below the shelf pasture | 120/92 | 28.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 1 (notiert vor Zug 2): Engine refused paying the meal — nobody to pay, though the narration implied an open account.
- zu Zug 3 (notiert vor Zug 4): Narration moved us to the funnel but HUD still lists Guild hall as location and 2 present; latest ENGINE RESULT also said not arrived — treating the funnel scene as authoritative for now.
- zu Zug 4 (notiert vor Zug 5): Engine twice said NOT ARRIVED and HUD still lists Guild hall while narration has us at the funnel — treating the funnel scene as valid and noting the contradiction.
- zu Zug 8 (notiert vor Zug 9): Clerk is Sela per HUD; narrator hadn't named her before. No arrivals booked this time — treat as reached.
- zu Zug 11 (notiert vor Zug 12): Clerk named Sela only by my assumption — HUD still says 'Clerk'; chalk line intact, wolf paper not yet confirmed.
- zu Zug 12 (notiert vor Zug 13): Clerk is Merra today, not Sela — corrected my earlier assumption.
- zu Zug 13 (notiert vor Zug 14): Engine confirms the contract is ACTIVE (0/4 kills) — acceptance succeeded despite the note about awaiting booking.
- zu Zug 14 (notiert vor Zug 15): HUD 'Here' and 'Leads' mention Corren/Rook and old promises from an earlier visit that the current narration hasn't shown — I'll rely only on what the engine confirms.
- zu Zug 17 (notiert vor Zug 18): HUD 'find Rook' goal and Corren/Rook references predate this visit — I'll treat only engine-confirmed facts as settled.
- zu Zug 19 (notiert vor Zug 20): The ewe shows blackened hide with no fire and trampling wider than one wolf makes — possible corruption beyond the plain wolf cull; contract still 0/4.
- zu Zug 23 (notiert vor Zug 24): Wolves arrived during the storm night with a scorched-hair smell — the contract is 0/4 but three are here at once; the MEDIUM one may be the yearling or worse.
- zu Zug 24 (notiert vor Zug 25): The scorched-hair smell and the grey-scarred big wolf both point to the burned-patch mystery rather than a plain wolf cull.
- zu Zug 32 (notiert vor Zug 33): The engine confirmed my sling shot did not clearly hit — the digger is now inside the pen. Three wolves remain; contract still 0/4.
- zu Zug 33 (notiert vor Zug 34): My knife killed the digger in one cut — contract count unchanged per engine.
- zu Zug 35 (notiert vor Zug 36): Contract still shows 2/4 though I killed E and F here — kill totals may be lagging or group-size quirk. Big yearling left the pen; the agreed dawn hunt remains.
- zu Zug 36 (notiert vor Zug 37): The engine briefly reported NOT ARRIVED at Whitlow house, but the latest HUD confirms I am there with stitches received — treating the newest panel as authoritative. Contract still reads 2/4 despite two confirmed kills; will check at the Guild.
- zu Zug 38 (notiert vor Zug 39): Engine says I remain at Whitlow house while the narration has me at the funnel mouth with the tracks and Whitlow's handoff — treating the narration as the newer state, but flagging the contradiction.
- zu Zug 41 (notiert vor Zug 42): Engine shows the active scene as 'Whitlow · ENGAGED' with no yearling target yet, and the location still reads as Whitlow house — the funnel-mouth scene isn't confirmed in the System view.
- zu Zug 42 (notiert vor Zug 43): Yearling jinked past me and ran west toward the two big wolves; contract still at 2/4.
- zu Zug 44 (notiert vor Zug 45): Engine confirms three visible wolves G/H/I at 23 HP each in the hollow; contract needs 2 more kills.
- zu Zug 49 (notiert vor Zug 50): System rejected the combo: an ambush opens with one attack only; the retreat must be its own action.
- zu Zug 52 (notiert vor Zug 53): Contract now 3/4 kills; one more wolf needed for the cull.
- zu Zug 53 (notiert vor Zug 54): Engine keeps stating 'a step back is not a completed escape' even though narration shows me clear at the rim; treat the encounter as still live.
- zu Zug 54 (notiert vor Zug 55): Engine still treats the encounter as live despite full withdrawal; wolf I is now 'suspicious' and wind carries man-scent down to the hollow, so a second approach right now is unwise.
- zu Zug 55 (notiert vor Zug 56): Wind persists down into the hollow; direct approach would not hide me.
- zu Zug 58 (notiert vor Zug 59): Engine confirms Downs Wolf I defeated — 4/4 contract kills done; H remains engaged.
- zu Zug 62 (notiert vor Zug 63): The board still lists the downs wolf cull I just turned in; narrator confirms wolves were thin there, fine.
- zu Zug 65 (notiert vor Zug 66): The HUD shows a wolf threat learning the wind at the gap; contract turn-in already reads done, so Maggie is a favour to Tam, not the quest.
- zu Zug 66 (notiert vor Zug 67): Turn-in already reads done; the knocking signals and the gorse runway suggest a wolf den or worse in the fold — noted for Whitlow's pack talk.
- zu Zug 67 (notiert vor Zug 68): Turn-in still shows quest ready; favour to Tam continues toward Hedley's fold.
- zu Zug 68 (notiert vor Zug 69): Hedley's oath question was left unanswered last turn; engine still shows the fold as NOT ARRIVED despite the scene.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t30 | 36 | 1 | – | ja | 1 | gewonnen, 120 XP |
| enc.t81 | 92 | 2 | – | ja | 2 | gewonnen, 180 XP |
| enc.t118 | 134 | 1 | – | ja | 1 | gewonnen, 60 XP |
| enc.t153 | 173 | 2 | – | nein | 2 | gewonnen, 240 XP |
| enc.t167 | 192 | 1 | 2 (2: unaware, 3: unaware) | ja | 1 | gewonnen, 60 XP |
| enc.t173 | 198 | 2 | – | nein | 2 | gewonnen, 120 XP |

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
- **Thin the Downs Wolves** — active (Zug 51) → completed (Zug 135), READY
  - Aufgabe: Kill 3 downs wolves at the North Downs sheep pastures. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 downs wolves killed at the North Downs sheep pastures.
- **Frogs at the Ford** — expired (Zug 152)
  - Aufgabe: Kill 5 giant marsh frogs at Willowmead Crossing on the post road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 5 giant marsh frogs killed at Willowmead Crossing on the post road.
- **The Eel in the Sluice Pond** — expired (Zug 152)
  - Aufgabe: Kill 1 giant drowned eel at the sluice pond east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 giant drowned eel killed at the sluice pond east of Glassmere.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 152), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Recover the Tally Slate of Willowmead** — expired (Zug 152)
  - Aufgabe: Recover the tally slate the ferrymaster dropped in the reeds at Willowmead Crossing on the post road and bring it back to the Guild hall.
  - Endzustand: The tally slate of Willowmead is recovered and brought back to the Guild hall.
- **Cull the Downs Wolf Pack** — active (Zug 153) → completed (Zug 200), READY
  - Aufgabe: Kill 4 downs wolves at the North Downs sheep pastures. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 downs wolves killed at the North Downs sheep pastures.
- **Thin the Marsh Frogs at Willowmead Crossing** — expired (Zug 201)
  - Aufgabe: Kill 3 giant marsh frogs at Willowmead Crossing on the post road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 giant marsh frogs killed at Willowmead Crossing on the post road.
- **The Sluice Pond Eel** — expired (Zug 201)
  - Aufgabe: Kill 1 giant drowned eel at the sluice pond east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 giant drowned eel killed at the sluice pond east of Glassmere.
- **Clear the Outer Grottos of Glimmerdeep Grotto** — expired (Zug 201), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Has Anyone Been at the Fork Past the Shrine?** — expired (Zug 201)
  - Aufgabe: Reach the fork past the shrine on the shepherd's track so the priest can send a hand-lamp up the track again.
  - Endzustand: The fork past the shrine on the shepherd's track has been visited and the priest can send a hand-lamp up the track again.
- **Walk the Sheep Track Above the Dewpond** — active (Zug 203), READY
  - Aufgabe: Reach the sheep track above the dewpond so Hedley's stockman can know whether his flock may be moved along it this week.
  - Endzustand: The sheep track above the dewpond has been reached by the Guild's adventurer, so Hedley's stockman can decide whether his flock may be moved along it this week.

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
- Zug 71, Nachricht 141 (planner_repaired): the planner's first answer needed a repair
- Zug 72, Nachricht 143 (planner_repaired): the planner's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Zug 87, Nachricht 173 (planner_repaired): the planner's first answer needed a repair
- Zug 89, Nachricht 177 (planner_repaired): the planner's first answer needed a repair
- Zug 99, Nachricht 197 (planner_repaired): the planner's first answer needed a repair
- Zug 101, Nachricht 201 (planner_repaired): the planner's first answer needed a repair
- Zug 107, Nachricht 213 (planner_repaired): the planner's first answer needed a repair
- Zug 115, Nachricht 230 (extraction_repaired): the extractor's first answer needed a repair
- Zug 123, Nachricht 245 (planner_repaired): the planner's first answer needed a repair
- Zug 130, Nachricht 260 (extraction_repaired): the extractor's first answer needed a repair
- Zug 143, Nachricht 286 (extraction_repaired): the extractor's first answer needed a repair
- Zug 170, Nachricht 339 (planner_failed): the planner failed: commands[0] (other): "quote" is missing; commands[0] (other): quote must be his exact words from the message
- Zug 170, Nachricht 339 (planner_repaired): the planner's first answer needed a repair
- Zug 172, Nachricht 344 (extraction_repaired): the extractor's first answer needed a repair
- Zug 173, Nachricht 345 (planner_repaired): the planner's first answer needed a repair
- Zug 198, Nachricht 395 (planner_repaired): the planner's first answer needed a repair
- Zug 208, Nachricht 416 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 14× keine gültige JSON-Entscheidung (Züge 1, 2, 5, 27, 28, 29, 32, 44, 48, 53, 59, 62, 66, 69)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 9, NOT TAKEN 0, REFUSED 1, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: standpoint_evidence 14, knowledge_source 10, anchor_first_contact 6, world_rule 16, regard_evidence 12, engine_owned_fact 5, regard_holder 1, gear_offer 2, offer 12, no_go 16, time_authority 30, ambient 2, thread_change 13, attack_commitment 2, pc_inventory 3, scene_context 53, party_decision 9, plan_place 4, engine_booked 2, arrival_evidence 1, schema 22, creature_continuity 11, group_unclear 6, anchor_scope 8, population 5, npc_presence 1, quest_count 2, plan_evidence 4, guild_payout 1, quest_dependency 1, time_cap 1, anchor_value 1, promise_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 14/70 Erstantworten ungültig (20.0 %); 14 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 72 | 3 | 1.5 s | 5.4 s | 15047 | 12544 | 156 | 86 | stop 72 | 0 |
| narrator | 62 | 0 | 4.1 s | 5.5 s | 13621 | 8960 | 534 | 82 | stop 62 | 0 |
| extract | 65 | 3 | 3.8 s | 8.2 s | 16896 | 13312 | 739 | 333 | stop 65 | 0 |
| board | 3 | 1 | 5.5 s | 8.0 s | 3807 | 0 | 1851 | 239 | stop 3 | 0 |
| forge | 1 | 0 | 1.2 s | 1.2 s | 390 | 0 | 63 | 0 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 34:36 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.0 s) | 0:27 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 22:00 min — Median 17.4 s, p90 27.7 s, max 65.7 s |
| 70 Züge, Spieler-Entscheidung | 2:43 min — Median 1.7 s, 14 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 8:24 min / 0:31 min / 15:16 min / 14:34 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 21.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 14:07 min, 80 Züge ≈ 28:14 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 30 | – | 65.7 s | 17.4 s |
| Provider plan | 30 | 88 | 56.3 s | 1.5 s |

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

Abgedeckt: 19/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_unbound, agreement_on_card, anchor_refused_mood, anchor_on_card, pulse_dungeon, pulse_wanderer.
Regelverletzungen (automatisch): 1 (agreement_pc_without_presence). Zum Review: 31 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
