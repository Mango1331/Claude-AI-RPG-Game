# Avereth Live-Test 20261202-032237Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-inquisitive; Startklasse Mage, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgebrochen: Limit erreicht — 70 turns
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon ✔
- **Charakter:** mage (mage.arcane_bolt, mage.flame_lance) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.secure_glimmerdeep_grotto_level_1)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: inquisitive, observant and independently minded: as a Mage you seek to understand unfamiliar places, old stories and the people who know them. Ask concrete questions, distinguish a rumour from what you personally saw, and return to a previous contact when a new lead gives you a real reason. Prefer exploration, thoughtful preparation and creative problem-solving over needless violence, but take worthwhile risks and suitable Guild work when they fit your priorities. Never force a discovery or make the world agree with you.
- **Züge:** 70 · **Dauer:** 32:05 min · **LLM-Aufrufe der Engine/des Erzählers:** 216
- **Beobachtete Abdeckung:** 18 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 16
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.282 |
| Git | 920d1d7b8e4e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/openrouter.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.0 (/home/user/st119), isolierte Instanz auf Port 8123, Start 10.0 s |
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
| Kampagne | Chat „chat“, Seed 9 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 15 | 29 |  |
| quest_completed | optional | ✔ | 32 | 64 |  |
| inside_dungeon | optional | ✔ | 45 | 90 |  |
| open_run_duration | ja | ✔ | 140 | 280 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I follow the runnel down through the crystal throat with Dervin's lantern leading, stooping where the ceiling drops, keeping the stream in h… | Erzähler | inside_dungeon | Follow the water down into part 2 to find the breach | public roadside verge outside Glassmere | 80/60 | 15.1 s |
| 2 | I hold Dervin back a moment at the throat's edge. "This wide dark ahead — no one's walked it recently, and the water runs lit through it. Le… | Erzähler | inside_dungeon | Approach the widening dark cautiously | public roadside verge outside Glassmere | 80/72 | 38.3 s |
| 3 | I look over the lip beside Dervin, lantern hooded, and study the floor below before we climb or jump down. | Erzähler | inside_dungeon | Scout the lower chamber before descending | public roadside verge outside Glassmere | 80/72 | 16.8 s |
| 4 | I point at the swept track. "She comes and goes through that breach by the look of it — this is her road, and we're standing on it. Back to … | Erzähler | inside_dungeon | Withdraw to a defensible spot and set a watch on the Queen's track before deciding whether… | public roadside verge outside Glassmere | 80/72 | 14.0 s |
| 5 | I keep my back to the wall and my eyes on the swept track, whispering up to Dervin: "Watch the throat behind us too — if the wind carries he… | Erzähler | inside_dungeon | Hold the defensible watch on the Queen's track with the party set | public roadside verge outside Glassmere | 80/72 | 19.2 s |
| 6 | Whisper to Osric: "So the breach leads to her road — if she's just gone through, this is the moment to see where it goes. Dervin keeps the t… | Erzähler | inside_dungeon | Scout the breach with Osric while Dervin holds the throat | public roadside verge outside Glassmere | 80/72 | 16.0 s |
| 7 | I whisper to Osric: "The trail goes into that small fold — let's look there first, quick and quiet, before we go near her breach." I peer in… | Erzähler | inside_dungeon | Scout the small wall gap the shed-glaze trail leads into | public roadside verge outside Glassmere | 80/72 | 16.6 s |
| 8 | I back from the gap and whisper to both: "There's a stairwell down there — man-sized, smooth, and something with a point and a green eye sat… | Erzähler | inside_dungeon | Withdraw from the second door and regroup with Dervin to decide how to use the tactical ed… | public roadside verge outside Glassmere | 80/72 | 16.0 s |
| 9 | I whisper my answer to Dervin: "I saw that sentry only because the draught moved — go quiet or go loud, it's her stair either way. Before we… | Erzähler | inside_dungeon | Ask Dervin's opinion on the sentry and report to the warden before committing to a plan | Adventurers' Guild hall, Glassmere | 80/72 | 11.0 s |
| 10 | I answer Dervin honestly: "Built or grown I couldn't say — it didn't move enough to tell. But a point like a blade at the front and one gree… | Erzähler | inside_dungeon | Share the observation and get the party's agreement before choosing quiet descent | Adventurers' Guild hall, Glassmere | 80/72 | 11.7 s |
| 11 | I give the word to both of them: "Agreed — Osric on point with the pike, Dervin holds the throat with the lantern at a coal. We go down her … | Erzähler | inside_dungeon | Commit the party to the quiet descent down the stairwell with agreed roles | Adventurers' Guild hall, Glassmere | 80/72 | 18.1 s |
| 12 | I signal Osric forward: we ease down the shell-glazed road toward the knocking, slow and quiet, keeping our shadows off the lit walls. | Erzähler | inside_dungeon | Advance toward the source of the knocking | Adventurers' Guild hall, Glassmere | 80/72 | 23.7 s |
| 13 | I whisper to Osric: "She's deepening her own drain — that's the real work. Let's not give her a reason to change it. Back off the rim quiet,… | Erzähler | inside_dungeon | Withdraw from the balcony and regroup with Dervin to report to the warden | Adventurers' Guild hall, Glassmere | 80/72 | 13.8 s |
| 14 | "Follow the prints while they're fresh," I whisper to Osric. "We keep quiet and don't chase — if it leads somewhere past the bend, we mark i… | Erzähler | inside_dungeon | Trail the Queen's creature before reporting | Adventurers' Guild hall, Glassmere | 80/72 | 14.9 s |
| 15 | "She's paved her own road to the deep passage — that's warden news, not a chase. Mark it: scratch an arrow at this gap pointing to the cleft… | Erzähler | inside_dungeon | Report the Queen's second door and kept road to the warden before risking anything | Adventurers' Guild hall, Glassmere | 80/72 | 28.0 s |
| 16 | "Then let's not keep him waiting," I say, and start the dry-shod climb up toward the academy gate with Osric and Dervin. | Erzähler | open_run_duration | Travel together to the warden at the academy gate and report both doors and the paved road | Adventurers' Guild hall, Glassmere | 80/72 | 37.9 s |
| 17 | I keep climbing the gravel road up to the academy gate with Osric and Dervin. Once the warden is in reach, I report plainly: the Queen has p… | Erzähler | open_run_duration | Reach the academy gate and report all findings to the warden | Adventurers' Guild hall, Glassmere | 80/72 | 21.0 s |
| 18 | "I'll give my account at the Tallow Bell, gladly," I tell the warden. "Before I go — my contract with the Guild says secure Glimmerdeep Grot… | Erzähler | open_run_duration | Accept the witness offer and clarify the contract turn-in | Adventurers' Guild hall, Glassmere | 80/72 | 16.6 s |
| 19 | I accept the warden's offer with a nod, then turn to Osric and Dervin: "Rooms and supper at the Tallow Bell, covered. Will you come with me … | Erzähler | open_run_duration | Accept the witness offer and invite my companions along | public roadside verge outside Glassmere | 80/72 | 21.9 s |
| 20 | "Down through Glassmere, I suppose — you know the way better than I do," I say to Dervin, and set off with him toward the Tallow Bell. | Erzähler | open_run_duration | Travel to the Tallow Bell with Dervin to give my account | public roadside verge outside Glassmere | 80/72 | 14.5 s |
| 21 | I push open the door and step inside with Dervin, and to the woman counting: "Good morning — I'm the witness the warden's letters are going … | Erzähler | open_run_duration | Arrive at the Tallow Bell and announce myself to give my account | public roadside verge outside Glassmere | 80/72 | 36.8 s |
| 22 | "The stair's green as spring moss, and the water does glow — I saw it myself on the level below. We lit the dark with a mage's light, and th… | Erzähler | open_run_duration | Answer Margit's question with what I saw and hear what she knows of the Grotto | public roadside verge outside Glassmere | 80/72 | 19.6 s |
| 23 | I sit down to the hot bread with Dervin and ask Margit: "One more thing — folk say the eels have stopped running the weir ladder all week. D… | Erzähler | open_run_duration | Ask a local question while waiting for midday and Coram | public roadside verge outside Glassmere | 80/72 | 15.8 s |
| 24 | I take the room key and say to Dervin, "Come on — we've time before midday. Renny's down the lane past the net-sheds, and I'd hear it from t… | Erzähler | open_run_duration | Follow the eel lead to Renny before Coram returns | public roadside verge outside Glassmere | 80/72 | 17.1 s |
| 25 | "Something big enough that it wants the deep water clear, maybe — the same creature your Osric saw at the ford two days east, hauling a tarp… | Erzähler | open_run_duration | Share the ford sighting and ask Renny a theory question about the eels | watch-house up the road from the eastern verge | 80/72 | 17.0 s |
| 26 | "Fair, Renny — and Dervin may have the half of it: something's drinking the flow below the mill, and the eels have gone to ground, not turne… | Erzähler | open_run_duration | Answer Renny, share the theory, and set the next step toward Coram's midday account | watch-house up the road from the eastern verge | 80/72 | 18.6 s |
| 27 | I thank Renny and say to Dervin, "Let's not keep Coram waiting — he wants the times, and we've got them." I head for the Fenmill with Dervin… | Erzähler | open_run_duration | Give Coram a ledger-style account before midday as Renny advised | watch-house up the road from the eastern verge | 80/72 | 25.1 s |
| 28 | "Seen with my own eyes, Coram: eight days back near dusk, the last fat eel came down Renny's ladder at the weir. Two days after that, the gr… | Erzähler | open_run_duration | Give Coram the ordered account of times he asked for, separating my own observations from … | watch-house up the road from the eastern verge | 80/72 | 16.8 s |
| 29 | "Aye, Coram — I'll stand in that room and say it with my name to it: what I saw plain, and where Osric's telling ends. When's midday, and do… | Erzähler | open_run_duration | Agree to be a named witness for Coram before the magistrates and confirm the plan for midd… | watch-house up the road from the eastern verge | 80/72 | 15.9 s |
| 30 | "That'll be Renny's promise kept," I say. "We go down together — Coram, you, me, Dervin — and see what's afloat. The hall can have us by the… | Erzähler | open_run_duration | Answer the weir alert by going down together before midday | public roadside verge outside Glassmere | 80/72 | 18.1 s |
| 31 | I keep to the bank out of reach and study the thing through the water's ripple, then ask Renny quietly, "Does it glow steady when it turns —… | Erzähler | open_run_duration | Observe the creature from safety and gather Renny's read before any action | public roadside verge outside Glassmere | 74/62 | 13.1 s |
| 32 | I ask Renny quietly, "It's facing the weir like it wants through — Renny, have you any say over the weir gate or a side sluice? Better we ch… | Erzähler | open_run_duration | Explore a peaceful option: let the creature pass via the weir before the midday deadline | Adventurers' Guild hall, Glassmere | 74/63 | 14.8 s |
| 33 | "No chain," I say. "It's minding its manners — let's not teach it ours. Coram, the middle beam needs two men and a temper: you, me and Dervi… | Erzähler | open_run_duration | Persuade the group to lift the weir gate and let the creature pass peacefully before midda… | Adventurers' Guild hall, Glassmere | 74/63 | 15.1 s |
| 34 | "Then the hour is now — two hours is two hours too long. Renny, drop your sluice when we give the word; Dervin with me on the far beam-walk;… | Erzähler | open_run_duration | Name the hour and open the weir gate on purpose, peacefully | Adventurers' Guild hall, Glassmere | 74/63 | 18.1 s |
| 35 | I set my feet and grip the rail: "Ready when you are, Coram — lift with me on your count." | Erzähler | open_run_duration | Lift the beams on Coram's count to let the creature pass | Adventurers' Guild hall, Glassmere | 74/63 | 16.4 s |
| 36 | I climb down from the beam-walk: "We'll walk with you to the hall, Coram — Renny's asked me to set the account down ledger-fashion: the time… | Erzähler | open_run_duration | Accompany Coram to the hall and give the true account | eel-weir at Fenmill Rill | 74/70 | 35.3 s |
| 37 | I step up to the counter and give Maren the true account, ledger-fashion: eels stopped Monday dusk, glow at the tailrace Tuesday midday, her… | Erzähler | open_run_duration | Give Maren the true ledger account of the weir opening | eel-weir at Fenmill Rill | 74/70 | 18.0 s |
| 38 | I mark the weir account and add Dervin's mark under mine, then ask Maren, "This academy warden asking after the Grotto parties — where would… | Erzähler | open_run_duration | Land the account and follow the warden lead | eel-weir at Fenmill Rill | 74/70 | 14.8 s |
| 39 | I tell Maren, "Just the one thing — the Grotto contract isn't marked clear on my board though we came up from level one. What's still wanted… | Erzähler | open_run_duration | Clear the contract status and follow the warden lead | Adventurers' Guild hall, Glassmere | 74/76 | 15.3 s |
| 40 | I say to Dervin, "Come on — Warden Osric's half-moon door won't find itself, and I'd like his side of the deep galleries before we walk the … | Erzähler | open_run_duration | Visit Warden Osric with Dervin | Adventurers' Guild hall, Glassmere | 74/76 | 16.8 s |
| 41 | "Both, I'd say. I'll give you the Queen's road from my own eyes as your witness — but I want the deep galleries side too: what the academy k… | Erzähler | open_run_duration | Trade a first-hand witness account for Osric's academy knowledge of the deep galleries | Adventurers' Guild hall, Glassmere | 74/76 | 28.6 s |
| 42 | "Done on both. Here's the Queen's road from my own eyes —" I give Osric the first-hand account of the chamber: the barred door, how it opene… | Erzähler | open_run_duration | Give the witness account and take the two-silver reporting job | Adventurers' Guild hall, Glassmere | 74/76 | 30.5 s |
| 43 | I pocket the ten silver, thank Osric, and tell him, "Barred or not, you'll have your word when we come out." Then I head back with Dervin ov… | Erzähler | open_run_duration | Accept payment and set off to clear level one | Adventurers' Guild hall, Glassmere | 74/76 | 24.3 s |
| 44 | I answer Dervin, "In the way we came out, with you at my shoulder — but at the Queen's door I want your bolts ready while I look whether the… | Erzähler | open_run_duration | Re-enter level one with Dervin to walk it for Maren's clear and check the Queen's barred d… | Glimmerdeep Grotto | 74/89 | 28.0 s |
| 45 | I say, "When — and quiet, past the beetles' dust." Then I move on through the far passage toward the Queen's door, keeping low and watching … | Erzähler | open_run_duration | Proceed through level one toward the Queen's barred door for the clear | part 1 of level 1 | 74/91 | 13.0 s |
| 46 | I take the deeper passage toward the Queen's part, quiet and low, watching for anything between here and her door. | Erzähler | open_run_duration | Advance through level 1 toward the Queen's barred door for the clear | part 1 of level 1 | 74/91 | 14.4 s |
| 47 | I move up along the edge of the shallows to the Queen's door, checking whether the bar through it stands as we left it, while Dervin holds t… | Erzähler | open_run_duration | Inspect the Queen's barred door | part 1 of level 1 | 74/91 | 13.3 s |
| 48 | I back off from the door and return to Dervin, saying low, "Bar's sound and dust untouched — that gnawing says she's alive down the throat. … | Erzähler | open_run_duration | Withdraw from the Queen's door and report the intact bar to the warden and magistrates | part 1 of level 1 | 74/91 | 15.4 s |
| 49 | "Aye, out through part 1 — Osric first, then the magistrates." I start back with him through part 1 toward the grotto door. On reaching the … | Erzähler | open_run_duration | Exit the grotto and report to the warden | part 1 of level 1 | 74/91 | 26.2 s |
| 50 | I follow Dervin out and down the valley to the verge, and on finding Osric I give him the word first-hand: the Queen's bar is whole and undi… | Erzähler | open_run_duration | Report the Queen's status to Osric at the verge | part 2 of level 1 | 74/93 | 22.6 s |
| 51 | I accept Osric's offer: "Come with us, then — say it together and we'll see the magistrates' faces ourselves." I travel up the road with Osr… | Erzähler | open_run_duration | Travel with Osric to report to the magistrates in Glassmere | part 2 of level 1 | 74/77 | 20.1 s |
| 52 | "Then we go around — the meadows track, even if it's longer," I say. "The magistrates need this before that bar gives." I lead off toward th… | Erzähler | open_run_duration | Take the river meadows detour to reach Glassmere with the report | part 3 of level 1 | 74/78 | 19.0 s |
| 53 | I back Osric's word before the servant: "He has it right. The Queen is alive behind the bar, gnawing the timber itself — the bar won't last … | Erzähler | open_run_duration | Deliver the Queen's status to the magistrates' servant and get inside | part 3 of level 1 | 74/78 | 14.2 s |
| 54 | I give the account plainly: I stood at the Queen's door this afternoon, the bar whole and the dust before it untouched, but she was gnawing … | Erzähler | open_run_duration | Deliver first-hand witness to the First Magistrate | part 4 of level 1 | 74/80 | 12.3 s |
| 55 | "I do," I say. "The Grotto contract is mine — I've cleared it to level one, and I found her second door there today." | Erzähler | open_run_duration | Tell the First Magistrate that I hold the Grotto contract | part 3 of level 1 | 74/82 | 16.4 s |
| 56 | "Go in after her," I say. "Sealing from outside only works if her second door is her last — and we only found it by accident today. I hold t… | Erzähler | open_run_duration | Argue for going in after the Queen at the magistrates' council | part 4 of level 1 | 74/83 | 16.4 s |
| 57 | "Agreed — Osric at the water's edge suits me fine," I say. "But before we go down tonight, one thing: Osric, your witness question is still … | Erzähler | open_run_duration | Accept the magistrate's condition and confirm the witness report Osric requested | part 4 of level 1 | 74/83 | 15.9 s |
| 58 | "Driven, if she'll be driven — but back down the deep road, not out the tailrace," I say. "If the bar still stands behind her, that door shu… | Erzähler | open_run_duration | Answer the magistrate's kill-or-drive question with a conditional plan | part 3 of level 1 | 74/86 | 27.6 s |
| 59 | I finish eating, take up the tailrace map, and gather the others: "Rain won't improve waiting — Osric to the water, Dervin with me, Halt to … | Erzähler | open_run_duration | Move the party out to the Grotto for the planned descent | Glimmerdeep Grotto | 74/89 | 21.3 s |
| 60 | To Halt: "No horn — Dervin comes out at the race by first light; if he doesn't, the water's yours." Then I crouch and read the tracks Dervin… | Erzähler | open_run_duration | Answer Halt's signal question and inspect the tracks at the Grotto entrance before enterin… | Glimmerdeep Grotto | 74/89 | 31.9 s |
| 61 | "Then we go in ignorant," I say to Dervin. "Watch the water ahead, not your boots." I take up my staff and step through the Grotto entrance,… | Erzähler | open_run_duration | Enter the dungeon with Dervin for the planned descent | Miller's mill | 74/93 | 17.5 s |
| 62 | I lead Dervin around the pool along the green thread toward the drowned lip, testing the glazed floor with my staff before each step, aiming… | Erzähler | open_run_duration | Descend toward the Queen's second door via the spring chamber | Miller's mill | 74/93 | 12.7 s |
| 63 | I peer down the falling sheet toward the hollow dark below. "Dervin — hold the lantern here at the lip and keep off the wet. I want one look… | Erzähler | open_run_duration | Scout the hollow space below the lip before committing | Miller's mill | 74/93 | 14.4 s |
| 64 | I pull myself back from the lip and wipe the spray from my face. "There's a room down there — a lower floor, shell-walled, and shell-flakes … | Erzähler | open_run_duration | Report the scout findings to Dervin and decide the next move together | Miller's mill | 74/93 | 11.3 s |
| 65 | "Then we take it now," I tell Dervin. "I'll light a magelight and hold it low to pick the glaze under the water — watch where I set my feet … | Erzähler | open_run_duration | Commit to the drop into the lower room while the water is still falling | Miller's mill | 95/132 | 13.2 s |
| 66 | I hold the magelight low and approach the dry arch slowly, keeping Dervin at my shoulder, and look through it before touching anything. | Erzähler | open_run_duration | Inspect the stopped arch at close range | Miller's mill | 95/132 | 12.7 s |
| 67 | I stoop through the arch and pick my way down the low dry passage, staff scraping neither wall, magelight forward, stopping where the light … | Erzähler | open_run_duration | Explore the dry passage toward the Queen's second door | Miller's mill | 95/132 | 14.8 s |
| 68 | I edge down the smooth slope toward the pale shell-thing, staff ready to prod it from a distance rather than touch it, Dervin covering me. | Erzähler | open_run_duration | Inspect the cast shell object on the slope before going deeper | Glimmerdeep Grotto | 95/132 | 13.5 s |
| 69 | I back up the slope to Dervin's side and whisper, "Something tall watched us from the dark below — I caught it once at the curve's edge. Did… | Erzähler | open_run_duration | Regroup with Dervin and compare what we both saw on the slope | Glimmerdeep Grotto | 95/132 | 13.8 s |
| 70 | I look down the dark a moment longer, then tell Dervin, "I want to. We go on together, slow, light low — and if it stands again, we stand to… | Erzähler | open_run_duration | Continue the descent with Dervin as agreed | part 1 of level 1 | 95/132 | 16.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): The dead crystal face and shell-glazed floor suggest the Glimmer Queen's influence reaching below through a breach; drop sounds hollow, like a chamber.
- zu Zug 3 (notiert vor Zug 4): HUD still shows location as part 1 and '2 present' despite our descent to the bowl; 2/6 inside count suggests our entry into the bowl may not yet have registered.
- zu Zug 4 (notiert vor Zug 5): HUD still labels our position 'part 1 of level 1' with 2 present despite the descent to the bowl — location tracking may lag; quest panel confirms the Queen met and alive, boss not yet engaged.
- zu Zug 5 (notiert vor Zug 6): HUD still labels location 'part 1' with '2 present' though we are three in the bowl; 'inside 2/6' may under-count Dervin or the descent.
- zu Zug 6 (notiert vor Zug 7): HUD still says 'part 1' and '2 present' though three of us are in the bowl; the trail led to a second entrance, not the breach.
- zu Zug 7 (notiert vor Zug 8): HUD still says '2 present' and 'part 1' though all three of us are together in the bowl; the shape I saw at the stair mouth is unconfirmed as a threat on the panel — could be the Queen herself or something unlisted.
- zu Zug 8 (notiert vor Zug 9): HUD still shows 'part 1 of level 1' and '2 present' despite three of us at the throat and the stairwell discovered — location and presence tracking lag persists.
- zu Zug 9 (notiert vor Zug 10): HUD still shows '2 present' and 'part 1' despite three of us at the throat; the sentry remains unconfirmed as a tracked threat.
- zu Zug 10 (notiert vor Zug 11): HUD still shows 'part 1 of level 1' and '2 present' despite all three being at the throat — location and presence tracking continue to lag the narration.
- zu Zug 11 (notiert vor Zug 12): HUD now shows part 2 and 2 present — presence may count only me and Osric, leaving Dervin's 'holding the throat' above untracked.
- zu Zug 12 (notiert vor Zug 13): The Queen's activity is extending the dungeon — a new mystery thread. HUD still shows '2 present' despite Dervin holding the throat above.
- zu Zug 13 (notiert vor Zug 14): HUD still shows '2 present' and 'part 1 of level 1' despite three of us together and descending — presence tracking continues to lag the narration.
- zu Zug 14 (notiert vor Zug 15): HUD 'part 1 of level 1' and '2 present' still lag the narration; the sentry has left the stair mouth untracked.
- zu Zug 15 (notiert vor Zug 16): HUD again shows '2 present' despite all three traveling together; quest 'Secure Glimmerdeep Grotto' still shows not cleared and may now be turnable with the warden's report.
- zu Zug 16 (notiert vor Zug 17): Engine says NOT ARRIVED despite narration of the climb and the warden conversation already happening; presence still '2' though all three traveled together. Re-attempting the arrival explicitly.
- zu Zug 17 (notiert vor Zug 18): HUD now shows 3 present and 'part 1 of level 1' even though we're at the academy gate outside — presence/location tracking still lags the story.
- zu Zug 18 (notiert vor Zug 19): HUD still lists location as 'Dungeon entrance' and '3 present' including the warden, though we are at the gate in open morning light; presence tracking continues to lag.
- zu Zug 20 (notiert vor Zug 21): Contract turn-in deferred: warden says the level is not secured while the Queen still walks it; the slip goes READY only after the proper clear.
- zu Zug 21 (notiert vor Zug 22): Ledger now shows the room key taken; Margit mentions a boat crossing fee with 'Grey Toll' at the water.
- zu Zug 22 (notiert vor Zug 23): HUD 'Here' still lists the willow patch and weir signs though we're at the Tallow Bell — the lead panel may be showing stale entries.
- zu Zug 31 (notiert vor Zug 32): The creature minds where it puts itself — avoids the nets, waits facing the weir; it is waiting at a door, not wandering.
- zu Zug 33 (notiert vor Zug 34): Renny has agreed on a named hour; Coram wants the town told the gate was opened on purpose.
- zu Zug 39 (notiert vor Zug 40): Grotto contract confirmed still active: level one must be fully walked before the 90 coin seals.
- zu Zug 40 (notiert vor Zug 41): Osric is the watch-house coat from the eel ladder, not the warden himself — the actual Warden Osric may be in Glassmere or this is him under a different role; HUD still lists him as eel-ladder keeper.
- zu Zug 42 (notiert vor Zug 43): The ten silver was plainly paid, not offered — the two-silver deep-passage fee remains on delivery.
- zu Zug 43 (notiert vor Zug 44): Warden's paid-rooms request still unanswered on the HUD; outflow clear again at midday.
- zu Zug 46 (notiert vor Zug 47): Dervin is listed as the only present; earlier notes mentioned him with me, so that checks out.
- zu Zug 47 (notiert vor Zug 48): Queen still alive behind the bar; dungeon clear requires dealing with her eventually. Warden's paid-rooms request still unanswered on the HUD — answer it when reporting.
- zu Zug 48 (notiert vor Zug 49): The warden's paid-rooms request is still unanswered on the HUD — I should decide on it when I surface.
- zu Zug 50 (notiert vor Zug 51): Contradiction: the last ENGINE RESULT said NOT ARRIVED at the verge while the narrator played out the full meeting with Osric and the HUD still shows part 1; acting on the narrator's scene, but location remains uncertain until the next result.
- zu Zug 51 (notiert vor Zug 52): Fallen ash blocks the road cutting; travel to Glassmere halted. HUD '1 present' lists only Dervin though Osric was accepted as coming with us — watch whether he remains with us.
- zu Zug 52 (notiert vor Zug 53): HUD shows 3 present including Osric; the ash fall and his earlier 'NOT ARRIVED' contradiction seems resolved — we're genuinely at the hall now. Osric's paid-rooms offer 'until evening' is nearly expiring; worth answering after the report.
- zu Zug 56 (notiert vor Zug 57): HUD still shows the Grotto level 1 as 'not cleared yet' though we cleared it earlier — may need #quest check before going in.
- zu Zug 58 (notiert vor Zug 59): Narrator text turned partly garbled/corrupted near the end, though the scene content (watchmen, rain, departure prep) is readable.
- zu Zug 59 (notiert vor Zug 60): HUD still shows magistrates' hall and 'not arrived' while narration places us at the Grotto; contract still reads 'not cleared yet' despite level one being cleared.
- zu Zug 61 (notiert vor Zug 62): HUD correctly shows us inside the Grotto now; the warden's earlier request for a witness account is still unanswered.
- zu Zug 63 (notiert vor Zug 64): HUD confirms the Queen still alive and boss standing; the earlier witness-account request from the warden remains unanswered, though she logged our entry.
- zu Zug 66 (notiert vor Zug 67): Boss is still at the bar (alive, gnawing); the arch route is unguarded, which Dervin finds suspicious — could be an alternate approach or a lure.
- zu Zug 69 (notiert vor Zug 70): Boss alive and tall watcher unconfirmed; last turn of the run.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t27 | 31 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t42 | 48 | 2 | – | nein | 2 | gewonnen, 150 XP |
| enc.t45 | 51 | 1 | – | nein | 1 | gewonnen, 120 XP |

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
- Spieler: 11× keine gültige JSON-Entscheidung (Züge 1, 20, 25, 26, 28, 36, 46, 56, 60, 69)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 6 extract)

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 1, travel_time 4, thread_change 21, regard_evidence 12, scene_context 24, guild_canon_price 1, knowledge_source 6, anchor_first_contact 2, engine_owned_memory 2, schema 19, standpoint_evidence 3, world_rule 12, attack_commitment 1, engine_owned_fact 4, quest_dependency 1, guild_payout 1, thread_source 4, party_decision 4, pc_inventory 1, engine_booked 1, place 1, arrival_evidence 1, dungeon_way 2, dungeon_sight 3, plan_evidence 3, time_authority 7, regard_value 1, anchor_development 3, anchor_scope 3, creature_continuity 2, no_go 3, entity_fact 2, regard_holder 2, anchor_absent 1, anchor_value 1, passage 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 10/70 Erstantworten ungültig (14.3 %); 11 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 73 | 3 | 1.1 s | 2.4 s | 14803 | 12544 | 110 | 63 | stop 73 | 0 |
| narrator | 70 | 0 | 4.4 s | 8.7 s | 14319 | 8960 | 571 | 84 | stop 70 | 0 |
| extract | 73 | 2 | 4.7 s | 10.7 s | 16561 | 13312 | 750 | 364 | stop 72, length 1 | 1 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 32:05 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 10.0 s) | 0:25 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 21:56 min — Median 16.6 s, p90 28.6 s, max 38.3 s |
| 70 Züge, Spieler-Entscheidung | 2:19 min — Median 1.7 s, 11 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:18 min / 0:20 min / 12:25 min / 13:02 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 20.8 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 13:51 min, 80 Züge ≈ 27:43 min (ohne Einrichtung) |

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

Abgedeckt: 19/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_npc_only, agreement_unbound, anchor_refused_mood, anchor_on_card, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 0. Zum Review: 23 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
