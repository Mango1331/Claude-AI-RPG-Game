# Avereth Live-Test 20261202-042338Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-sociable; Startklasse Warrior, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgebrochen: Limit erreicht — 70 turns
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon –
- **Charakter:** warrior (warrior.heavy_slash, warrior.quick_slash) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: warm, curious and sociable: you seek out people, ask about their work and lives and follow up on it later; you readily offer help or ask capable people to come along, and accept a refusal gracefully; you still judge people by how they act and keep your guard up with anyone who threatens you
- **Züge:** 70 · **Dauer:** 29:49 min · **LLM-Aufrufe der Engine/des Erzählers:** 209
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 7 Kämpfe · 1 Verkäufe (70 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 22
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.282 |
| Git | 920d1d7b8e4e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/openrouter.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.0 (/home/user/st119), isolierte Instanz auf Port 8123, Start 11.5 s |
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
| Kampagne | Chat „chat“, Seed 7 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 7 | 13 |  |
| quest_completed | optional | ✔ | 19 | 38 |  |
| inside_dungeon | optional | – |  |  |  |
| open_run_duration | ja | ✔ | 174 | 348 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | The serpent's head is at the causeway edge now — I strike down at it with a Quick Slash. | Erzähler | open_run_duration | Attack the engaged serpent while it lies at the causeway edge | public roadside verge outside Glassmere | 80/60 | 13.5 s |
| 2 | "Well fought, Wynn — that was a clean cut." I bind my forearm, then ask the group: that other wake in the left water — you think the second … | Erzähler | open_run_duration | Talk with the group after the kill and ask about the second viper | public roadside verge outside Glassmere | 85/60 | 12.2 s |
| 3 | 'Gone quiet is still there' — noted, Saeth. I keep watch toward the left water by the fire and agree with Owain: nothing goes into the reeds… | Erzähler | open_run_duration | Hold position at camp for the night rather than press into the dark after the second viper | Adventurers' Guild hall, Glassmere | 85/60 | 14.1 s |
| 4 | "Wake coming straight in — on your feet, stones side!" I take my place at the causeway edge beside Wynn, blade ready to strike whatever come… | Erzähler | open_run_duration | Meet the incoming second viper at the causeway with the camp alerted | Adventurers' Guild hall, Glassmere | 85/60 | 12.1 s |
| 5 | I hold my place at the causeway edge beside Wynn, blade low — I strike down the instant the head shows within reach. | Erzähler | open_run_duration | Fight the second serpent as it comes up at the causeway | Adventurers' Guild hall, Glassmere | 85/60 | 11.0 s |
| 6 | I hold my ground on the stones, blade ready, and watch the still grey back — I strike only the moment its head rises within reach. | Erzähler | open_run_duration | Wait out the serpent's choice while ready to strike when the head shows | Adventurers' Guild hall, Glassmere | 85/60 | 14.5 s |
| 7 | I keep my place at the causeway edge, blade ready — I strike the moment the serpent's head rises within reach. | Erzähler | open_run_duration | Hold the causeway edge and strike serpent B when it engages | Adventurers' Guild hall, Glassmere | 85/60 | 13.2 s |
| 8 | "Wynn — it's feeling for the gap at the south end." I keep my place on the stones but angle my blade toward the southern causeway, watching … | Erzähler | open_run_duration | Alert the group to the serpent testing the southern end and hold watch there | Swanway Ford reedbeds | 85/60 | 30.2 s |
| 9 | "It's making for the south gap — nobody steps off the stones." I hold my place at the causeway edge, blade ready, watching the dark water at… | Erzähler | open_run_duration | Hold the causeway and guard the south gap as the serpent approaches | Swanway Ford reedbeds | 85/60 | 10.4 s |
| 10 | "Owain — if it means to wait us out, we can hold the stones till first light. Denner, you said daylight would show us the mud anyway. We fee… | Erzähler | open_run_duration | Propose holding the stones until daylight instead of forcing a fight in deep water | Swanway Ford reedbeds | 85/60 | 13.0 s |
| 11 | I settle into the watch beside Wynn, blade low, and keep my eyes on the still water past the south gap — nothing moves unless it moves first… | Erzähler | open_run_duration | Hold the night watch at the south stretch until daylight | Swanway Ford reedbeds | 85/60 | 13.4 s |
| 12 | "If it's gone out to the deep channel, it's picked its moment already," I say quietly to Wynn, eyes still on the south water. "Watch the gap… | Erzähler | open_run_duration | Keep the south watch and exchange a quiet word with Wynn | Swanway Ford reedbeds | 85/60 | 12.1 s |
| 13 | I steady my grip and keep my eyes on the south gap, blade ready — waiting for the serpent to come within reach before striking. | Erzähler | open_run_duration | Hold the watch position against the approaching serpent | Swanway Ford reedbeds | 85/60 | 11.3 s |
| 14 | "Denner — the fire won't last till light. If we're feeding it small, we might do better to bank what's left and set Herren to gathering dry … | Erzähler | open_run_duration | Talk out the fire and remaining watch with Denner while holding the south watch | Swanway Ford reedbeds | 85/60 | 17.1 s |
| 15 | I settle back into the watch at the south gap, blade low, and murmur to Saeth, "Sixty winters of eel-weirs — did your mother ever know one t… | Erzähler | open_run_duration | Hold the watch and pass the long dark hours with Saeth | Swanway Ford reedbeds | 85/60 | 12.2 s |
| 16 | "Then we let it make its moment and don't walk into it," I murmur to Wynn. "When daylight's on the mud, Denner settles it with his hooks — I… | Erzähler | open_run_duration | Hold the watch beside Wynn and commit to the daylight plan | Swanway Ford reedbeds | 84/60 | 15.3 s |
| 17 | "That's our serpent on the mud, Denner — thirty yards of open ground between us," I say, blade out and easing up to the south gap. "How do y… | Erzähler | open_run_duration | Coordinate the daylight ambush of the beached serpent with Denner from the south gap | reed-cutters' camp | 84/60 | 18.7 s |
| 18 | I take my stance at the south gap beside Denner, blade ready, and say, "Ready — I follow your call. Say when, and I strike the head-side fir… | Erzähler | open_run_duration | Hold at the south gap and let Denner call the strike | reed-cutters' camp | 84/60 | 12.2 s |
| 19 | As it lunges, I meet it with a cut at the head-side, keeping my feet on the causeway stone and not chasing past the gap. | Erzähler | open_run_duration | Strike the lunging serpent's head-side as it reaches the stones | Adventurers' Guild hall, Glassmere | 84/60 | 18.9 s |
| 20 | I lower my blade and step back from the gap. "A hunter's mind, aye — and we can't put steel on it from the stones. Denner, with it back in t… | Erzähler | open_run_duration | Reassess with Denner after the serpent slipped into the channel | Adventurers' Guild hall, Glassmere | 84/60 | 20.2 s |
| 21 | I sit at the fire and eat, blade ready, then say to Wynn, "Longer than the dead one — do you think it's the same serpent we counted, or a th… | Erzähler | open_run_duration | Hold the camp per Denner's plan, eat, and probe Wynn's read on the serpent's size — HUD st… | Adventurers' Guild hall, Glassmere | 84/60 | 15.8 s |
| 22 | I finish eating by the fire and take a place on the stones with the others, blade ready, working loud as Denner said and keeping watch on th… | Erzähler | open_run_duration | Hold the camp and wait out the serpent per Denner's plan | Adventurers' Guild hall, Glassmere | 84/60 | 15.8 s |
| 23 | I keep my place on the stones, blade ready, and say quietly to Wynn, "If it's the same beast, then we counted it poor — and the contract cou… | Erzähler | open_run_duration | Hold the stones and probe Wynn on the serpent count | Adventurers' Guild hall, Glassmere | 84/60 | 12.0 s |
| 24 | I shoulder my blade and say, "I'll take the south mud for tracks — Owain, Denner, walk with me or keep the stones loud while I'm out there?" | Erzähler | open_run_duration | Volunteer for the track count and ask for company or cover | The Saddle Rest | 84/60 | 16.7 s |
| 25 | I nod to Owain. "Then we walk it — high on the mud, a rod off the waterline, counting prints from the gap down to the shingle." I step off w… | Erzähler | open_run_duration | Walk the south bank with Owain to count serpent tracks | The Saddle Rest | 84/60 | 15.6 s |
| 26 | I turn back with Owain. "No second track on this bank — the mud's clean from the gap to the shingle. We tell them plainly back at the stones… | Erzähler | open_run_duration | Report the failed track count and regroup at the camp | The Saddle Rest | 84/60 | 16.6 s |
| 27 | "Then we watch, all of us — Herren and Saeth take the first shift on the stones with eyes on the water, Wynn and I the second, Owain and Den… | Erzähler | open_run_duration | Propose a watch rotation to settle the serpent count by observation | The Saddle Rest | 100/64 | 41.7 s |
| 28 | I sit my second watch beside Wynn, blade across my knees, eyes on the water. "You've worked contracts like this before — how do you read a b… | Erzähler | open_run_duration | Take the second watch and learn Wynn's read on the serpent | Fellridge Ridge upland woods | 100/64 | 17.5 s |
| 29 | I follow Wynn's grip to the south reed-line, watching the silence's path. "That quiet gap headed for the causeway — that's twice it's moved … | Erzähler | open_run_duration | Share watch observation with Wynn and flag the causeway reed-line for the next shift | Fellridge Ridge upland woods | 100/64 | 15.4 s |
| 30 | When third shift comes, I take it with Denner and point out the pressed seam along the south reed-line. "It walks the shallows on the quiet … | Erzähler | open_run_duration | Brief Denner on the pressed seam for third shift | Fellridge Ridge upland woods | 100/64 | 14.4 s |
| 31 | When the watch turns over, I wake Herren and Saeth and hand it on plainly: it came at the bank again, nearer than before, and Denner's rule … | Erzähler | open_run_duration | Hand over third shift with the bank-contact report | Fellridge Ridge upland woods | 100/64 | 11.5 s |
| 32 | When the watch turns over to me and Wynn, I ask Saeth and Herren plainly: "You both leaned forward in the grey hour — you heard something. I… | Erzähler | open_run_duration | Get Saeth and Herren to share what they heard before dawn | Fellridge Ridge upland woods | 100/64 | 19.1 s |
| 33 | I take Owain up on his proposal. "Low water and full light — this is when we settle it. Let's walk the south mud between here and the old la… | Erzähler | open_run_duration | Settle the serpent count by searching the south mud for tracks with Owain | Fellridge Ridge upland woods | 100/64 | 20.0 s |
| 34 | I turn back to camp with Wynn and Owain and report to Denner plainly: "No fresh serpent prints on the south mud — only a seam days old. But … | Erzähler | open_run_duration | Report the track search findings to Denner and press the two-beast question | Fellridge Ridge upland woods | 100/64 | 19.1 s |
| 35 | "With Wynn's point — we've an hour or two of low water left. I'll stand watch at the old landing sill with Wynn and Owain now, while the lig… | Erzähler | open_run_duration | Watch the sill during the remaining low water, honouring Denner's wake rule | Fellridge Ridge upland woods | 98/64 | 15.9 s |
| 36 | To Wynn, Owain and the camp: "That settles it — two beasts, seen plainly at last. Wynn's right that the sill decides tonight. I say we meet … | Erzähler | open_run_duration | Report the two-swell sighting and propose a grey-hour stand at the sill; open Denner's pro… | Fellridge Ridge upland woods | 98/64 | 15.1 s |
| 37 | Denner, that bargain stands for me — two silver shared three ways the day it's dead on the bank, a place at your fire, and Owain's terms: sh… | Erzähler | open_run_duration | Close the renegotiated terms with Denner and take a position on the sill for the grey hour | Fellridge Ridge upland woods | 98/64 | 26.6 s |
| 38 | I eat my share by the fire as Saeth says, then see to my blade and the dry reed bundle for a torch before the light goes. | Erzähler | open_run_duration | Prepare for the grey-hour stand at the sill | Fellridge Ridge upland woods | 98/64 | 18.1 s |
| 39 | I take my place at the landing with Wynn and Owain as the light goes, torch unlit at my feet and blade ready, and watch the water while the … | Erzähler | open_run_duration | Stand the grey-hour watch at the sill per the camp's plan | Fellridge Ridge upland woods | 98/64 | 18.0 s |
| 40 | I hold my place on the sill watch, blade ready and eyes on the water, listening for the wrens and any stir past the reeds. | Erzähler | open_run_duration | Continue the grey-hour watch quietly and wait for the serpent's move | Streamhead hollow | 98/64 | 19.2 s |
| 41 | I whisper to Wynn and Owain, without moving: "Steady — on your word, not before." | Erzähler | open_run_duration | Hold the watch and wait for the serpent to show or Wynn to call | Streamhead hollow | 98/64 | 13.5 s |
| 42 | I keep still on watch, sword low, eyes on the reeds and the south gap, waiting for the head to break the surface or Wynn's word. | Erzähler | open_run_duration | Hold the ambush at the sill until the serpent shows or the call comes | Streamhead hollow | 98/64 | 14.2 s |
| 43 | I keep my place at the sill, eyes moving reeds, gap, channel as Wynn taught, waiting for the head to break the surface or the word. | Erzähler | open_run_duration | Hold the grey-hour watch as the serpent may still be close | Streamhead hollow | 98/64 | 14.5 s |
| 44 | When the third hour comes, I take the offered rest by the fire while Denner keeps the sill, blade close and torch lit. | Engine (Menü/Rückfrage) | open_run_duration | Rotate off as Denner proposed and keep ready at the fire | Streamhead hollow | 98/64 | 5.5 s |
| 45 | I rest by the fire for 2 hours, blade close and torch lit. | Erzähler | open_run_duration | Book the offered two-hour rest | Streamhead hollow | 98/64 | 16.4 s |
| 46 | I rise quietly, take my place back at the sill with blade drawn, and watch the south-side water where the smell is, staying ready without di… | Erzähler | open_run_duration | Take up the watch at the sill as the serpent smell returns on the south side | Streamhead hollow | 98/64 | 16.1 s |
| 47 | I whisper to Wynn: "Two, you saw it. Denner's rule is waking the camp if it touches the bank — do we wake them now, or hold and watch where … | Erzähler | open_run_duration | Consult Wynn on waking the camp versus holding the sill with two serpents showing | Streamhead hollow | 98/64 | 17.1 s |
| 48 | I keep my eyes on the south gap with blade ready, and whisper to Denner: "They're circling — if they come round the gap side toward the bank… | Erzähler | open_run_duration | Hold the sill and confirm the wake-the-camp rule as the serpents circle the gap side | Streamhead hollow | 98/64 | 13.7 s |
| 49 | I whisper to Denner: "Going out with them — the smell's thinning. Owain's tracks idea can wait for light; for now I keep the sill until they… | Erzähler | open_run_duration | Hold the sill as the serpents withdraw and keep the watch until confirmed gone | Streamhead hollow | 98/64 | 18.4 s |
| 50 | I keep the sill through the remaining dark, watching the south gap and the fixed thin smell, blade ready, and wait for true light before the… | Erzähler | open_run_duration | Hold the watch until dawn as agreed, then settle the second-serpent question | Streamhead hollow | 98/64 | 21.5 s |
| 51 | I join Owain and walk the south mud from the gap down to the shingle, counting the second serpent's tracks in the morning light. | Erzähler | open_run_duration | Settle the two-serpent count by counting tracks with Owain | Streamhead hollow | 98/64 | 18.8 s |
| 52 | I walk back to the sill and tell Denner: "Two, settled — Owain's counted the tracks. The second one came up on the mud side in the night and… | Erzähler | open_run_duration | Settle the two-serpent count with Denner and open the wage renegotiation he promised | Streamhead hollow | 97/64 | 17.3 s |
| 53 | "Your word sits well with me, Denner — double the first sum on the second beast, paid two clear days after. On top I ask this: once the wate… | Erzähler | open_run_duration | Accept Denner's offer and name my terms on top | Streamhead hollow | 97/64 | 20.3 s |
| 54 | I keep low at the sill and watch the second serpent's shape slide down-channel toward the deep line, saying nothing, marking where it goes. | Erzähler | open_run_duration | Track where serpent B goes | Adventurers' Guild hall, Glassmere | 97/70 | 14.7 s |
| 55 | I take my breakfast with the others at Saeth's fire, then settle into the morning watch at the sill, keeping my eyes on the south gap and th… | Erzähler | open_run_duration | Eat at the fire and start the two-day clear-water watch | Adventurers' Guild hall, Glassmere | 97/70 | 13.9 s |
| 56 | I hold the sill watch through the morning, marking the position of the slick resting-heap on the shingle below, and every so often check wit… | Erzähler | open_run_duration | Continue the two-day clear-water watch and note the serpent's rest site | Adventurers' Guild hall, Glassmere | 97/70 | 17.7 s |
| 57 | I climb back up to the sill and take the afternoon watch, eyes on the deep line and the mud-side crossing, saying to Denner as I pass: "Owai… | Erzähler | open_run_duration | Hold the afternoon watch at the sill through the risky hours | Adventurers' Guild hall, Glassmere | 97/70 | 16.0 s |
| 58 | I keep the sill watch through the afternoon, steady on the deep line and the mud-side crossing, marking the slick between glances. | Erzähler | open_run_duration | Hold the watch toward the grey hour | Adventurers' Guild hall, Glassmere | 97/70 | 15.8 s |
| 59 | I settle in beside Owain and keep the watch with him, saying quietly: "If it's thinking about the pot, the fire's the lure. Say we let it co… | Erzähler | open_run_duration | Keep the watch with Owain and propose a plan for the grey hour | Adventurers' Guild hall, Glassmere | 97/70 | 16.1 s |
| 60 | I go to Denner and say: "If it comes after dark, I hold the shingle with the fire behind me and Owain takes the mud side. But that leaves tw… | Erzähler | open_run_duration | Put Owain's night-bait plan and its risks to Denner for his decision | Adventurers' Guild hall, Glassmere | 97/70 | 14.9 s |
| 61 | I find Wynn and say: "Wynn — you've been quiet today. There's coin in it if it comes to steel tonight, and Denner's offered double for the s… | Erzähler | open_run_duration | Recruit Wynn to join the night watch | The Saddle Rest | 97/70 | 15.3 s |
| 62 | I take my place on the shingle a stride back from the slick as the light fails, with Wynn beside me, and say quietly: "Saeth's trick, then —… | Erzähler | open_run_duration | Begin the dark-hour watch on the shingle with Wynn per Denner's plan | The Saddle Rest | 97/70 | 14.1 s |
| 63 | I settle in for the dark watch with Wynn, eyes on the far reeds, listening for the wrens going all-quiet at once. | Erzähler | open_run_duration | Hold the dark-hour watch on the shingle | The Saddle Rest | 97/70 | 14.7 s |
| 64 | I hold the shingle through the second dark hour, keeping my eyes on the far reeds and a stride back from the slick, listening for the wrens … | Erzähler | open_run_duration | Hold the watch to the grey hour | The Saddle Rest | 97/70 | 12.8 s |
| 65 | I ready my blade and keep watch on the sill and south gap through the grey hour, a stride back from the slick, holding the bank's line with … | Erzähler | open_run_duration | Hold the grey-hour watch as the serpent's likeliest hour | The Saddle Rest | 120/72 | 18.5 s |
| 66 | I go to Denner as the light strengthens and say: "Two at once, and the second's the bigger. Nobody near the waterline — but Denner, at full … | Erzähler | open_run_duration | Confer with Denner on the plan for the second serpent now that both are confirmed | Fellridge Ridge upland woods | 120/72 | 15.9 s |
| 67 | I tell Denner: "Agreed — Wynn and I will take the bale forward and cut the reed line together, talking loud enough for the mud to hear us." | Erzähler | open_run_duration | Start the half-day's work on Denner's plan with Wynn as partner | windthrow glade | 120/72 | 15.2 s |
| 68 | I answer Denner while Wynn considers: "Behind the second line, I'd say — blades ready at the bent reeds. It has to shove through, and every … | Erzähler | open_run_duration | Answer Denner's question about where to stand when the serpent comes | windthrow glade | 120/72 | 15.1 s |
| 69 | I settle at the second line with Wynn, blade's length clear of the bent reeds, and say to Owain: "Head-push first, then the body — understoo… | Erzähler | open_run_duration | Take position at the reed line and confirm Owain's reading cue | windthrow glade | 120/72 | 21.5 s |
| 70 | I take the shingle watch through the dark hours as assigned, eyes on the bale and the second line, letting the small fire burn low behind me… | Erzähler | open_run_duration | Hold the night watch per Denner's plan | windthrow glade | 120/72 | 14.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 1 (notiert vor Zug 2): Contract shows 1/2 defeated, 2 kills total — the count tracks the goal, not this encounter's pair.
- zu Zug 5 (notiert vor Zug 6): Engine refuses strikes while serpent B is not ENGAGED; must wait for head to surface and engage.
- zu Zug 6 (notiert vor Zug 7): A new V wake is coming straight for the causeway — possibly serpent B returning or a third presence.
- zu Zug 10 (notiert vor Zug 11): Serpent B holds LONG/full cover in the deep channel; Denner publicly credited my first kill and plans a daylight settle with hooks. Party of Wynn and Owain is effectively holding the camp with the cutters.
- zu Zug 11 (notiert vor Zug 12): Narrator shows the serpent moved farther out with an unhurried plop while the HUD still lists it as LONG at full cover; treat the newest narration as current.
- zu Zug 12 (notiert vor Zug 13): HUD threat sign now confirms the serpent is swimming steadily toward the south gap again after the quiet.
- zu Zug 14 (notiert vor Zug 15): HUD still lists Serpent B as LONG/full cover in the deep channel while Denner and the signs suggest it may be back in the reeds or over the levee — treating narration as current, keeping eyes on both gap and near mud.
- zu Zug 16 (notiert vor Zug 17): HUD lists the visible L1–1 viper as the 'reed viper' while narration shows a Great Reed Serpent B on the mud — size/identity conflict worth noting; Owain still unaccounted for in the scene.
- zu Zug 17 (notiert vor Zug 18): HUD still labels the beached serpent as the 'reed viper' L1–1 while narration shows Great Reed Serpent B — contract kill credit identity worth checking after the fight.
- zu Zug 18 (notiert vor Zug 19): HUD still labels the beached serpent 'reed viper L1–1' while narration shows Great Reed Serpent B — kill-credit identity may need checking at turn-in.
- zu Zug 19 (notiert vor Zug 20): ENGINE blocked the strike — Great Reed Serpent B was outside ENGAGED; contract still reads 1/2 despite the visible 'viper L1–1' clearly being Serpent B on the mud.
- zu Zug 20 (notiert vor Zug 21): HUD still lists Serpent B as MEDIUM/visible 1 while everyone on the causeway just watched a much longer body; contract count may hinge on this at turn-in.
- zu Zug 22 (notiert vor Zug 23): HUD still lists the second serpent as 'reed viper L1–1, visible 1' while all narration shows a hay-cart-wide Great Reed Serpent B holding the deep water — kill-credit mismatch unresolved.
- zu Zug 24 (notiert vor Zug 25): Denner explicitly assigned Owain as the walker; Wynn holds my place on the stones. Serpent B's kill-credit mismatch ('reed viper L1–1' vs Great Reed Serpent B) still stands at 1/2 on the contract.
- zu Zug 25 (notiert vor Zug 26): PER search failed (66 vs 6), but Owain independently confirms no prints — narratively it reads as the serpent not using this bank, not as proof of only one beast.
- zu Zug 26 (notiert vor Zug 27): Narration confirms the track report given to camp; the engine refusal ('already here') appears to be a parsing quirk about 'turn back', since the scene continued with the report delivered.
- zu Zug 27 (notiert vor Zug 28): Denner's wage promise for a two-serpent cull is now a recorded commitment; HUD still labels serpent B as 'reed viper L1–1' while the kill panel shows 1/2.
- zu Zug 29 (notiert vor Zug 30): HUD's serpent B trace ('visible 1') still conflicts with narration's unseen serpent; watch the count evidence.
- zu Zug 30 (notiert vor Zug 31): Denner confirmed the reeds parting nearer the stones in the second hour; his wake-the-camp rule is on record. HUD still labels serpent B 'reed viper L1–1' with 'visible 1' despite no scale ever showing.
- zu Zug 33 (notiert vor Zug 34): Search succeeded: landing sill confirmed under the mud, no fresh serpent prints — only a days-old seam. HUD still counts the contract at 1/2 with serpent B unconfirmed.
- zu Zug 36 (notiert vor Zug 37): HUD still labels the second serpent 'reed viper L1–1' though it is now confirmed as a second great serpent; note the deal is player-accepted only, not yet a System-recorded promise.
- zu Zug 37 (notiert vor Zug 38): Deal with Denner is accepted player-side but not yet System-confirmed; HUD still labels serpent B as 'reed viper L1–1' though it is plainly a second great serpent.
- zu Zug 39 (notiert vor Zug 40): HUD still lists only 'reed viper L1–1' as known population while serpent B is present with full cover; contract count still 1/2.
- zu Zug 42 (notiert vor Zug 43): HUD still labels serpent B 'reed viper L1–1' and known population shows visible 1 despite serpent B being present with full cover.
- zu Zug 43 (notiert vor Zug 44): Serpent B is listed as unaware/full cover while the whole watch takes it as lying close; contract count still 1/2.
- zu Zug 46 (notiert vor Zug 47): Two swells now confirm the second serpent visually; HUD still shows Great Reed Serpent B unaware with full cover and known population unchanged.
- zu Zug 47 (notiert vor Zug 48): HUD still shows serpent B unaware and population unchanged despite two confirmed swells; second serpent appeared longer than the first.
- zu Zug 48 (notiert vor Zug 49): HUD still shows serpent B unaware with partial cover and known population of one, though two swells were confirmed visually on the water.
- zu Zug 50 (notiert vor Zug 51): Second serpent now visible in daylight, longer than the dead one; HUD still lists serpent B as unaware with population showing only the dead A.
- zu Zug 51 (notiert vor Zug 52): Second serpent B confirmed by tracks; HUD still lists it unaware with population showing only the dead A.
- zu Zug 53 (notiert vor Zug 54): Denner's terms settled with Wynn's consent; serpent B now moving visibly down-channel despite HUD still showing it unaware.
- zu Zug 54 (notiert vor Zug 55): HUD still shows serpent B as unaware with population only listing dead serpent A, though its movement down-channel was confirmed by everyone present.
- zu Zug 60 (notiert vor Zug 61): HUD still lists Serpent B as unaware despite its down-channel movement being confirmed; also Wynn was not previously noted at the camp.
- zu Zug 61 (notiert vor Zug 62): HUD still lists Serpent B as unaware and Owain's awareness as unknown despite confirmed down-channel movement and Owain's active watching.
- zu Zug 63 (notiert vor Zug 64): HUD still lists Serpent B as unaware despite the mid-hour swell on the channel; also Wynn's earlier remark referred to 'Day 3' of the serpent encounter — minor timeline oddity.
- zu Zug 64 (notiert vor Zug 65): Still near-dusk by HUD (18:55) while narration has carried the camp well into the grey hour.
- zu Zug 65 (notiert vor Zug 66): HUD contradicts narration: shows Day 5 20:45 evening while the story is at first light; Serpent B still listed 'unaware' despite its confirmed visible crossing.
- zu Zug 66 (notiert vor Zug 67): HUD still contradicts narration: Day 5 20:50 evening while the story sits at first light of a new day; Serpent B still 'unaware' though its crossing was seen.
- zu Zug 67 (notiert vor Zug 68): HUD still shows Day 5 20:50 evening while the story is well into morning; Serpent B still listed unaware despite its confirmed visible crossing.
- zu Zug 68 (notiert vor Zug 69): HUD time still contradicts narration (Day 5 20:50 evening vs. story at strengthening morning light); Serpent B still listed unaware despite its confirmed crossing.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t16 | 16 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t33 | 35 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t39 | 41 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t46 | 52 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t64 | 74 | 1 | – | nein | 1 | gewonnen, 220 XP |
| enc.t80r | 94 | 1 | – | nein | 1 | gewonnen, 30 XP |
| enc.t90 | 105 | 1 | – | nein | 1 | gewonnen, 38 XP |

## Quests

- **Cull the Reed Viper at the Swanway Ford** — active (Zug 7) → completed (Zug 19), READY
  - Aufgabe: Kill 1 reed viper at Swanway Ford reedbeds. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 reed viper killed at Swanway Ford reedbeds.
- **Cull the Fellridge Wolf Pack** — active (Zug 22) → completed (Zug 77), READY
  - Aufgabe: Kill 4 ridge wolf at Fellridge Ridge upland woods. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 ridge wolf killed at Fellridge Ridge upland woods.
- **Drive the Goblins from Coldstone Mill** — expired (Zug 79)
  - Aufgabe: Kill 3 mill goblin at Coldstone Mill on the Ashen water. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 mill goblin killed at Coldstone Mill on the Ashen water.
- **Clear Glimmerdeep Grotto Level 1** — expired (Zug 79), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Recover the Academy's Divining Rod from Brackenwatch Stone** — expired (Zug 79)
  - Aufgabe: Recover the academy's brass divining rod from the old survey hut at Brackenwatch Stone and bring it back to the Guild.
  - Endzustand: The academy's brass divining rod is recovered from the Brackenwatch survey hut and returned to the Guild.
- **Cull the Reed Vipers at Swanway Ford** — active (Zug 86)
  - Aufgabe: Kill 2 reed viper at Swanway Ford reedbeds. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 reed viper killed at Swanway Ford reedbeds.

## Auffälligkeiten

- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 24, Nachricht 48 (extraction_repaired): the extractor's first answer needed a repair
- Zug 28, Nachricht 56 (extraction_repaired): the extractor's first answer needed a repair
- Zug 43, Nachricht 85 (planner_repaired): the planner's first answer needed a repair
- Zug 43, Nachricht 86 (extraction_repaired): the extractor's first answer needed a repair
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 61, Nachricht 122 (extraction_repaired): the extractor's first answer needed a repair
- Zug 63, Nachricht 125 (planner_repaired): the planner's first answer needed a repair
- Zug 68, Nachricht 135 (planner_repaired): the planner's first answer needed a repair
- Zug 70, Nachricht 139 (planner_repaired): the planner's first answer needed a repair
- Zug 81, Nachricht 161 (planner_repaired): the planner's first answer needed a repair
- Zug 87, Nachricht 173 (planner_repaired): the planner's first answer needed a repair
- Zug 89, Nachricht 178 (extraction_repaired): the extractor's first answer needed a repair
- Zug 92, Nachricht 183 (planner_repaired): the planner's first answer needed a repair
- Zug 93, Nachricht 185 (planner_repaired): the planner's first answer needed a repair
- Zug 94, Nachricht 187 (planner_repaired): the planner's first answer needed a repair
- Zug 95, Nachricht 189 (planner_repaired): the planner's first answer needed a repair
- Zug 96, Nachricht 191 (planner_repaired): the planner's first answer needed a repair
- Zug 101, Nachricht 202 (extraction_repaired): the extractor's first answer needed a repair
- Zug 137, Nachricht 273 (planner_repaired): the planner's first answer needed a repair
- Spieler: 18× keine gültige JSON-Entscheidung (Züge 7, 8, 13, 28, 35, 36, 41, 42, 43, 52, 54, 58, 59, 60, 63, 68, 69, 70)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 1, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, no_go 5, scene_context 7, schema 34, standpoint_evidence 7, engine_owned_fact 3, guild_quest_detail 1, anchor_scope 10, anchor_absent 2, world_rule 2, engine_recovery 2, time_authority 19, attack_commitment 3, quest_count 2, engine_owned_detail 1, thread_change 16, offer 2, engine_booked 1, anchor_first_contact 6, sale_evidence 1, guild_payout 1, knowledge_source 7, regard_evidence 7, party_decision 6, road_halt 1, travel_time 1, arrival_evidence 1, plan_place 2, anchor_development 1, anchor_value 3, engine_owned 1, promise_evidence 1, creature_continuity 2, plan_evidence 4.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 18/70 Erstantworten ungültig (25.7 %); 18 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 71 | 1 | 1.2 s | 2.0 s | 14816 | 12544 | 107 | 58 | stop 71 | 0 |
| narrator | 69 | 0 | 3.9 s | 5.5 s | 14586 | 8960 | 522 | 51 | stop 69 | 0 |
| extract | 69 | 0 | 3.8 s | 7.1 s | 16622 | 13312 | 653 | 329 | stop 69 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 29:49 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.5 s) | 0:26 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 18:54 min — Median 15.5 s, p90 20.2 s, max 41.7 s |
| 70 Züge, Spieler-Entscheidung | 2:42 min — Median 1.6 s, 18 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:35 min / 0:25 min / 12:53 min / 11:11 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:20 min, 80 Züge ≈ 24:41 min (ohne Einrichtung) |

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

Abgedeckt: 17/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_settled, agreement_npc_only, agreement_unbound, anchor_refused_mood, anchor_on_card, pulse_dungeon, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 1 (agreement_pc_without_presence). Zum Review: 24 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
