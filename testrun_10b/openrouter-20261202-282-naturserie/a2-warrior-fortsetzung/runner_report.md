# Avereth Live-Test 20261202-025858Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-sociable; Startklasse Warrior, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgebrochen: Limit erreicht — 70 turns
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon –
- **Charakter:** warrior (warrior.heavy_slash, warrior.quick_slash) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: warm, curious and sociable: you seek out people, ask about their work and lives and follow up on it later; you readily offer help or ask capable people to come along, and accept a refusal gracefully; you still judge people by how they act and keep your guard up with anyone who threatens you
- **Züge:** 70 · **Dauer:** 23:26 min · **LLM-Aufrufe der Engine/des Erzählers:** 197
- **Beobachtete Abdeckung:** 12 unterschiedliche gebuchte Reiseziele · 6 Kämpfe · 1 Verkäufe (70 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 21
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
| Kampagne | Chat „chat“, Seed 7 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 7 | 13 |  |
| quest_completed | optional | ✔ | 19 | 38 |  |
| inside_dungeon | optional | – |  |  |  |
| open_run_duration | ja | ✔ | 104 | 208 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I use the wolf's distraction and rush it, attacking with my sword as I close the last ten paces to engaged range. | Erzähler | quest_completed | Attack the distracted ridge wolf to start closing toward the 4-kill contract | public roadside verge outside Glassmere | 80/60 | 8.3 s |
| 2 | I finish the wounded wolf with a Heavy Slash before it can move again. | Erzähler | quest_completed | Kill Ridge Wolf A with Heavy Slash | public roadside verge outside Glassmere | 85/60 | 10.2 s |
| 3 | I keep my shield side toward the upslope silence and move carefully to find that second listening wolf before it circles behind me. | Erzähler | quest_completed | Locate and engage the second ridge wolf | Adventurers' Guild hall, Glassmere | 85/60 | 12.1 s |
| 4 | I advance toward Ridge Wolf B with my shield up and attack with my sword as I close to engaged range. | Erzähler | quest_completed | Engage Ridge Wolf B to close toward the 4-kill cull contract | Adventurers' Guild hall, Glassmere | 85/60 | 9.9 s |
| 5 | I hold my ground and keep my shield between us, watching the wolf's flank-flick along the corridor, ready to intercept if it dashes; I wait … | Erzähler | quest_completed | Avoid being baited across the open ground; wait for the wolf to commit first | Adventurers' Guild hall, Glassmere | 85/60 | 10.9 s |
| 6 | I follow the wolf's fern-line down the corridor at a careful walking pace, shield up, reading its tracks as I go northeast. | Erzähler | quest_completed | Trail the retreating wolf B to close toward the 4-kill cull contract | Adventurers' Guild hall, Glassmere | 85/60 | 17.4 s |
| 7 | I close the twenty paces quickly while the wind masks me and strike Ridge Wolf C with my sword before it can rise. | Erzähler | quest_completed | Ambush the unaware third wolf for the cull contract | Adventurers' Guild hall, Glassmere | 85/60 | 17.1 s |
| 8 | #assign VIT 3 WIL 2 | System (Befehl) | quest_completed | Spend the five Level-3 stat points before hunting the fourth wolf | Swanway Ford reedbeds | 85/60 | 3.1 s |
| 9 | I pick out the long-strided trail among the converging lines at the hollow and follow it upslope toward the crest, shield up, watching for t… | Erzähler | quest_completed | Hunt the fourth wolf for the cull contract | Swanway Ford reedbeds | 85/60 | 16.4 s |
| 10 | I close the fifty paces toward Ridge Wolf D with my shield up, ready to strike once I reach engaged range. | Erzähler | quest_completed | Engage the fourth wolf to complete the cull contract | Swanway Ford reedbeds | 85/60 | 9.9 s |
| 11 | I close the last stretch on Ridge Wolf D and strike with my sword the moment I reach engaged range. | Erzähler | quest_completed | Engage and attack the fourth wolf | Swanway Ford reedbeds | 85/60 | 13.4 s |
| 12 | #skills | System (Befehl) | open_run_duration | Check for a charge or ranged option to close on the evading wolf | Swanway Ford reedbeds | 85/60 | 3.3 s |
| 13 | #skill Quick Slash | System (Befehl) | quest_completed | Check whether Quick Slash extends reach or closes distance | Swanway Ford reedbeds | 85/60 | 3.1 s |
| 14 | I back down the slope toward the narrow fern corridor with my shield up, trying to lure the wolf into ground where it cannot keep its distan… | Erzähler | quest_completed | Lure the evasive wolf into the corridor where closing is possible | Swanway Ford reedbeds | 85/60 | 10.3 s |
| 15 | I follow the wolf along the whaleback, closing to engaged range and striking with Quick Slash the moment I reach it. | Engine (Menü/Rückfrage) | quest_completed | Complete the cull contract by landing the fourth kill | Swanway Ford reedbeds | 85/60 | 3.8 s |
| 16 | I run flat-out along the whaleback after the retreating wolf, shield slung, sword in hand, and strike as soon as I close to engaged range. | Erzähler | quest_completed | Chase down the retreating fourth wolf to land the third kill | Swanway Ford reedbeds | 84/60 | 10.8 s |
| 17 | I stop chasing and stand still, catching my breath with my eyes on the wolf, then walk slowly up the slope toward it, sword ready, watching … | Erzähler | open_run_duration | Close the gap on the waiting fourth wolf | reed-cutters' camp | 84/60 | 9.0 s |
| 18 | I rush the final twenty paces and strike with Quick Slash. | Erzähler | quest_completed | Close to engaged range and land the third kill on Ridge Wolf D | reed-cutters' camp | 84/60 | 9.3 s |
| 19 | #quest Cull the Fellridge Wolf Pack | System (Befehl) | quest_completed | Check the cull contract count before turning in | Adventurers' Guild hall, Glassmere | 84/60 | 3.3 s |
| 20 | I harvest pelts and fangs from both wolf carcasses on the crest, then make my way back down the sheep-track toward the Fellridge road and th… | Erzähler | quest_completed | Harvest extra loot and return to the Guild to turn in the completed cull | Adventurers' Guild hall, Glassmere | 84/60 | 22.6 s |
| 21 | Before I answer her, let me check the record — #audit — because I fought and killed a fourth wolf this very morning at the crest, and I want… | Erzähler | open_run_duration | Investigate why the engine records only 3 of 4 wolf kills | Adventurers' Guild hall, Glassmere | 84/60 | 14.1 s |
| 22 | "The fourth got clean away, then — a long-striding one that led me up the fell all afternoon. The contract stays active and I'll go back up … | Erzähler | open_run_duration | Accept the clerk's ruling, keep the contract active, and ask how the turn-in will work aft… | Adventurers' Guild hall, Glassmere | 84/60 | 10.9 s |
| 23 | "One thing — I've three wolf pelts and a fistful of fangs on me. Anyone here buy them, or is there a furrier in town worth walking to?" | Erzähler | open_run_duration | Ask the clerk where to sell the surplus pelts | Adventurers' Guild hall, Glassmere | 84/60 | 12.7 s |
| 24 | I take the pelts and fangs to the broker's window and ring the bell before he closes — "Three ridge wolf pelts and seven fangs. What will yo… | Erzähler | open_run_duration | Get a consignment/cash offer from the broker for pelts and fangs | The Saddle Rest | 84/60 | 16.2 s |
| 25 | "All cash, then — seven silver for the three pelts and forty-two copper for the seven fangs. That total suits me; take them." | Erzähler | open_run_duration | Accept the broker's confirmed all-cash offer for pelts and fangs | The Saddle Rest | 84/60 | 17.7 s |
| 26 | I thank the broker and walk back to the clerk's desk. "Sold the pelts and fangs, so I'm clear on the cull — the contract's still active with… | Erzähler | open_run_duration | Confirm the cull contract remains active before hunting the fourth wolf tomorrow | The Saddle Rest | 84/60 | 10.7 s |
| 27 | "Nothing else — thank you. I'm for supper and an early bed; I'll want a room at the inn for the night, and a word with Denner if he's around… | Erzähler | open_run_duration | Head to the inn, get lodging and supper, and greet Denner | The Saddle Rest | 100/64 | 14.5 s |
| 28 | "Aye, take the room — and the stew as well. Denner about anywhere? He and I shared a roof last night, so I'd say hello if he's back yet." | Engine (Menü/Rückfrage) | open_run_duration | Buy room, supper, and ask after Denner | Fellridge Ridge upland woods | 100/64 | 4.1 s |
| 29 | Marla, my box bed's already paid upstairs — so just the stew and bread at one copper, and if you've seen Denner, I'd like a word when I've e… | Erzähler | open_run_duration | Pay only for supper since the bed was already booked, and ask after Denner | Fellridge Ridge upland woods | 100/64 | 16.7 s |
| 30 | I carry my bowl over to Wern's table. "You read right — I went up the fell. Sheep men pay double, you say? Does the wolf cull on the fell ro… | Erzähler | open_run_duration | Make conversation with Wern about the fell road and wolves | Fellridge Ridge upland woods | 100/64 | 11.0 s |
| 31 | I finish the stew and thank Marla. "If Wern's reading of the fell is right, tomorrow I'll go up and settle that last wolf. I'm off to my box… | Erzähler | open_run_duration | Sleep at the already-paid box bed and get up early for the fourth wolf | Fellridge Ridge upland woods | 100/64 | 13.1 s |
| 32 | "Porridge and honey at a copper, please, Marla — and tell Denner the man with the viper skin will come find him when he's got a dry day to s… | Erzähler | open_run_duration | Breakfast, pass word to Denner, then go up the fell for the fourth wolf | Fellridge Ridge upland woods | 100/64 | 12.4 s |
| 33 | I follow the corridor of crushed fern northeast into the trees, sword out, watching for the long-strider. | Erzähler | open_run_duration | Track the fourth contract wolf | Fellridge Ridge upland woods | 100/64 | 16.1 s |
| 34 | I set my feet on the firmer ground by the dead trunk and attack the long-strider with my sword, closing to range on my own terms. | Engine (Menü/Rückfrage) | open_run_duration | Fight the fourth contract wolf in the windthrow glade | Fellridge Ridge upland woods | 100/64 | 5.1 s |
| 35 | I close the twenty paces into ENGAGED range, keeping my sword ready, and attack the long-strider as soon as I can reach it. | Erzähler | open_run_duration | Close distance and attack the contract wolf | Fellridge Ridge upland woods | 98/64 | 10.4 s |
| 36 | I advance across the open grass straight at the long-strider, closing into ENGAGED range, and swing my sword at it the moment I reach it. | Engine (Menü/Rückfrage) | open_run_duration | Close distance and attack the fourth wolf | Fellridge Ridge upland woods | 98/64 | 5.4 s |
| 37 | I declare movement from MEDIUM to ENGAGED: I run the twenty paces straight at the long-strider, close to ENGAGED range, and swing my sword t… | Erzähler | open_run_duration | Explicitly close from MEDIUM to ENGAGED and attack the fourth wolf | Fellridge Ridge upland woods | 98/64 | 7.9 s |
| 38 | I hold my ground and wait, sword ready, watching whether the wolf moves first. | Erzähler | open_run_duration | Let the wolf close the distance instead | Fellridge Ridge upland woods | 98/64 | 11.7 s |
| 39 | The wolf is closing to my flank at SHORT range now — I turn to face it and attack with my sword the moment it comes within reach. | Erzähler | open_run_duration | Attack the fourth wolf at SHORT range | Fellridge Ridge upland woods | 98/64 | 17.2 s |
| 40 | I declare movement from SHORT to ENGAGED: I step in and attack the wolf with my sword at ENGAGED range. | Erzähler | open_run_duration | Close from SHORT to ENGAGED and attack the fourth wolf, matching the engine's stated reach… | Streamhead hollow | 98/64 | 9.5 s |
| 41 | I finish it with a Heavy Slash before it leaps again. | Erzähler | open_run_duration | Kill the fourth wolf | Streamhead hollow | 98/64 | 11.0 s |
| 42 | #assign VIT 3 STR 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points from Level 4 | Streamhead hollow | 98/64 | 3.4 s |
| 43 | I gather the pelt and fangs from the four wolves and travel back to the Guild hall; on arrival, I turn in Cull the Fellridge Wolf Pack. | Erzähler | open_run_duration | Turn in the completed wolf cull contract at the Guild | Streamhead hollow | 98/64 | 13.4 s |
| 44 | #assign VIT 3 WIL 1 INT 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points from Level 5 | Streamhead hollow | 98/64 | 3.5 s |
| 45 | "Nothing else today, thank you. Could you point me to the board? I'd like to see what contracts are up next — and do you know a healer in to… | Erzähler | open_run_duration | Chat with the desk clerk and look for the next contract | Streamhead hollow | 98/64 | 18.6 s |
| 46 | I thank the clerk and head to Therane's physicking on Pump-and-Candle Lane, the sign of the brass hand, and ask her to look at my bite wound… | Erzähler | open_run_duration | Get the wolf bites treated | Streamhead hollow | 98/64 | 16.9 s |
| 47 | "The middle road, please — the mana-salve for five silver. You read the wolf right: Fellridge, and I've just culled four of them for the Gui… | Erzähler | open_run_duration | Accept Therane's mana-salve treatment and chat about the wolves | Streamhead hollow | 98/64 | 16.4 s |
| 48 | "Not since dawn — I'd welcome something. Do you have food here, or a cook-house nearby? And what does a healer eat in a day like yours?" | Erzähler | open_run_duration | Answer Therane and share a meal/chat | Streamhead hollow | 98/64 | 13.9 s |
| 49 | I take the bread heel and eat it there, then thank Therane and head down to the boiling-house on the corner for a bowl. | Erzähler | open_run_duration | Eat as advised and follow Therane's tip | Streamhead hollow | 98/64 | 12.9 s |
| 50 | "Wolf, yes — four of them, this very day. The meat's with the Guild broker now." I eat the bowl while it's hot, then ask her, "Do you know M… | Erzähler | open_run_duration | Eat and chat with the cook about the town and Marla | Streamhead hollow | 98/64 | 11.7 s |
| 51 | "Then Nesta's table it was, and well met. I'll try Marla's on a slower evening, with your name and the good crust both." I finish the last o… | Erzähler | open_run_duration | Finish the meal and return to the Guild for a new contract | Streamhead hollow | 98/64 | 11.1 s |
| 52 | I take the Reed Vipers contract from the board. "Annehmen" on Cull the Reed Vipers at Swanway Ford, please — that's the reedbeds I worked wi… | Erzähler | open_run_duration | Accept the reed viper cull contract at the Guild board | Streamhead hollow | 97/64 | 11.9 s |
| 53 | I put a hand up, easy, between their line of sight and the desk. "Hold on, lads — the clerk's right, this is business hall. If the trouble's… | Erzähler | open_run_duration | Defuse the brewing fight between Owain and Wynn and possibly recruit them | Streamhead hollow | 97/64 | 16.0 s |
| 54 | "Twenty for you, Wynn the same, leaves nothing for the paper-holder but the kills counting to my name — done, if it's shares all round. I'm … | Erzähler | open_run_duration | Agree Owain's split, take both along to Swanway Ford | Adventurers' Guild hall, Glassmere | 97/70 | 16.8 s |
| 55 | "Round the low side costs us dark, and dark in the reeds is no hour for vipers. Back to the bridge, and we make up the time on the far side … | Erzähler | open_run_duration | Choose the ford bridge route and ask Owain about the area | Adventurers' Guild hall, Glassmere | 97/70 | 21.1 s |
| 56 | "Where the track's highest and the ground dry underfoot, that's where I stand. We work the edges toward the cutters' hammer — vipers will sl… | Erzähler | open_run_duration | Plan the viper hunt with Wynn and move toward the reed-cutters, noting Owain's absence | Adventurers' Guild hall, Glassmere | 97/70 | 19.3 s |
| 57 | "Fresh tracks here, running oxbow-side — that's our first snake, and the cutters' word can wait till after. Wynn between us, Owain on the wa… | Erzähler | open_run_duration | Follow the fresh viper tracks with Wynn and Owain toward the oxbow and hunt the first vipe… | Adventurers' Guild hall, Glassmere | 97/70 | 24.6 s |
| 58 | I rush the viper from the dry side, blade low, and strike for its head before it can close on Owain. | Engine (Menü/Rückfrage) | open_run_duration | Kill the first reed viper | Adventurers' Guild hall, Glassmere | 97/70 | 6.5 s |
| 59 | Not Wynn, not Owain — the target is the reed viper at the oxbow. I attack the reed viper: rushing it from the dry side, blade low, striking … | Engine (Menü/Rückfrage) | open_run_duration | Kill the first reed viper | Adventurers' Guild hall, Glassmere | 97/70 | 6.4 s |
| 60 | We move onto the oxbow's dry bank, closing on the reed viper's position. Once I've reached the oxbow and the viper is in range, I attack it … | Erzähler | open_run_duration | Close distance to the oxbow so the viper registers as a valid target, then attack it | Adventurers' Guild hall, Glassmere | 97/70 | 13.4 s |
| 61 | "Good strike, Wynn — that's one. We push on along the levee toward the oxbow for the second viper; Owain, mind the water line it was heading… | Erzähler | open_run_duration | Continue the viper hunt for the second kill | The Saddle Rest | 97/70 | 18.9 s |
| 62 | "Let's take the cutters' fire — better ground than standing open here. Owain, lead us back; Wynn, watch our trail line as we go." I fall in … | Erzähler | open_run_duration | Withdraw to the cutters' camp at dusk and let the second viper come to better ground | The Saddle Rest | 97/70 | 17.7 s |
| 63 | "One's finished, one to go — we've come to stand at your fire and let the second come to the water at dusk, if it'll have us. Mind if we sha… | Erzähler | open_run_duration | Ask the cutters' leave to wait at their camp for the second viper | The Saddle Rest | 97/70 | 18.0 s |
| 64 | I thank Saeth for the bowl and eat, then watch the water line with her. "That plop out there — snake taking a frog, or something bigger?" | Erzähler | open_run_duration | Share the camp supper and ask the cutters about the night sounds | The Saddle Rest | 97/70 | 14.2 s |
| 65 | I stand up, sword drawn but not raised. "Nobody wanders alone — we look together. Owain, Wynn, with me to the water line, a few paces short … | Erzähler | open_run_duration | Investigate the strange marsh-light with the party | The Saddle Rest | 120/72 | 17.4 s |
| 66 | I keep my eyes on the water where the track runs in, blade still low. "It's lying up on the bank when it feeds — so we hold here, short of t… | Erzähler | open_run_duration | Hold position at the track with the party, guarding the fire, rather than wade into the da… | Fellridge Ridge upland woods | 120/72 | 16.9 s |
| 67 | I keep my blade low and my voice level. "Denner, nobody moves and the fire stays lit. Owain, Wynn — hold your ground with me. If it comes pa… | Erzähler | open_run_duration | Hold formation and let the creature commit or leave, defending the camp only at the stones | windthrow glade | 120/72 | 14.9 s |
| 68 | "Second one's coming down through the reeds — Owain, eyes on the left water. We hold the stones, back to the fire, and let them come to open… | Erzähler | open_run_duration | Fall back to the stones as a defensible line as the second serpent approaches | windthrow glade | 120/72 | 16.0 s |
| 69 | I plant myself at the narrow of the causeway, blade up, and meet the charge — striking the serpent as it comes up onto the stones, with Owai… | Engine (Menü/Rückfrage) | open_run_duration | Fight the Great Reed Serpent at the causeway stones | windthrow glade | 120/72 | 4.7 s |
| 70 | I strike with a Quick Slash as the serpent comes up onto the stones. | Erzähler | open_run_duration | Answer the skill clarify and attack the charging serpent with Quick Slash | windthrow glade | 120/72 | 11.7 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): Engine rejected my earlier strike because the wolf was at LONG; it is now MEDIUM. Narration says pack reinforcements answered the bark, though the HUD lists only 1 present.
- zu Zug 1 (notiert vor Zug 2): Narration says two more wolves are answering the bark but the HUD lists only Ridge Wolf A as a target — watch whether pack members appear as combat targets next round.
- zu Zug 4 (notiert vor Zug 5): Engine refused the attack again because no declared movement closed LONG to ENGAGED — declare an actual move or advance action explicitly next time. Wolf B shows a head-flick toward the corridor, possibly a flanking signal.
- zu Zug 5 (notiert vor Zug 6): Wolf B disengaged and withdrew northeast down the corridor rather than fight — engine confirmed it as a live target at LONG earlier; still only 1/4 kills.
- zu Zug 8 (notiert vor Zug 9): Quest panel reads 2/4 though the narrator counted three dead wolves; the System result governs — assume one kill is unrecorded and keep hunting the fourth.
- zu Zug 11 (notiert vor Zug 12): Engine rejected closing because the wolf keeps its distance; wolf D stays live at MEDIUM.
- zu Zug 14 (notiert vor Zug 15): The wolf withdrew rather than engage; Quick Slash requires ENGAGED range, so I must close to LONG first.
- zu Zug 15 (notiert vor Zug 16): Narration says wolf D withdrew along the whaleback while HUD still shows it LONG; newest System says it is at MEDIUM.
- zu Zug 16 (notiert vor Zug 17): The wolf outran me easily and has now stopped to wait — unusual, possibly herding or leading behaviour toward the pack.
- zu Zug 17 (notiert vor Zug 18): HUD confirms the wolf is now SHORT — it held its ground and let me close, unlike its earlier withdrawal.
- zu Zug 18 (notiert vor Zug 19): HUD shows '3/4 defeated · 4 kills total' — ambiguous whether the fourth is counted.
- zu Zug 19 (notiert vor Zug 20): Quest panel still reads 3/4 defeated despite the fourth kill being engine-recorded — will confirm at turn-in.
- zu Zug 20 (notiert vor Zug 21): Turn-in refused: engine counts 3 of 4 despite engine-recorded defeat of Wolf D; HUD shows '3/4 defeated · 4 kills total' — possible double-count or a duplicate receipt for one kill.
- zu Zug 21 (notiert vor Zug 22): Narrator retroactively reinterpreted the morning kill as a third distinct animal; the wolf D I killed on the whaleback is now treated as never having died — engine count 3/4 stands.
- zu Zug 28 (notiert vor Zug 29): System clarified the box bed (third at top of stairs) was already paid at 2 cp, so Marla's room offer overlaps it.
- zu Zug 30 (notiert vor Zug 31): Wern measured Alaric openly and hinted at paid work walking front-of-line for sheep men — a possible job after the cull. Marla noted Denner was asking about the viper skin.
- zu Zug 31 (notiert vor Zug 32): Marla confirmed Denner's morning message: he's at the reed camp past the south causeway today and wants to see the viper skin. HUD says 'dry day' promise is still pending — today looks like rain, so reed work likely waits.
- zu Zug 36 (notiert vor Zug 37): System twice refused the attack because range stayed SHORT/MEDIUM and no declared movement was accepted; rephrasing as explicit range movement.
- zu Zug 37 (notiert vor Zug 38): Third consecutive range refusal: System says Basic Attack reaches ENGAGED at most and wolf stays at MEDIUM, yet ENGAGED is supposedly reachable only by attack — engagement mechanic may need the wolf or a skill to close.
- zu Zug 39 (notiert vor Zug 40): Range rules look inverted or contradictory: the engine refused a Basic Attack at SHORT while saying it reaches ENGAGED at most — trying a declared move to exactly ENGAGED.
- zu Zug 44 (notiert vor Zug 45): HUD lists Present: nobody besides Alaric, while the narrator has the desk clerk talking to me.
- zu Zug 45 (notiert vor Zug 46): Narrator has the clerk at the desk, HUD still says Present: nobody besides Alaric.
- zu Zug 49 (notiert vor Zug 50): Engine result shows no explicit payment for the bowl; the narrator says a copper at the table — watch whether coin is actually deducted.
- zu Zug 50 (notiert vor Zug 51): Coin was actually deducted for the bowl (159 copper left), resolving the earlier doubt.
- zu Zug 51 (notiert vor Zug 52): Board still lists ridge wolves at three kills despite four already brokered; clerk confirmed present here, consistent with HUD.
- zu Zug 53 (notiert vor Zug 54): Party formation attempt was refused as an action; treating the recruitment as spoken negotiation instead.
- zu Zug 54 (notiert vor Zug 55): Wynn was introduced as a lean young woman in narration, though earlier notes had Wynn as possibly male; HUD shows Owain not listed as Present, only Wynn — watch whether Owain is still with us.
- zu Zug 55 (notiert vor Zug 56): HUD lists only Wynn present again; Owain walked with us but is not tracked — watching whether he reappears.
- zu Zug 56 (notiert vor Zug 57): Contract HUD still 0/2; three fresh tracks and oxbow sun-spot line up with Wynn's earlier guess. Owain now tracked as Present again.
- zu Zug 57 (notiert vor Zug 58): Engine result still shows NOT ARRIVED at the oxbow even though narration placed us there watching the snake — minor location-tracking contradiction.
- zu Zug 58 (notiert vor Zug 59): System misread my attack as targeting a party member (Wynn or Owain); clarifying target name. ENGINE RESULT said NOT ARRIVED at the oxbow even though narration placed us there — location tracking still lags.
- zu Zug 59 (notiert vor Zug 60): System repeatedly failed to register the viper as a target, listing only Wynn and Owain in the active scene; earlier ENGINE RESULT said NOT ARRIVED at the oxbow despite narration placing us there. Trying an explicit travel-then-attack.
- zu Zug 60 (notiert vor Zug 61): Contract now 1/2 defeated; the System resolved the first viper via Wynn's counterattack after I failed to close on it in time. Location tracking consistent now.
- zu Zug 64 (notiert vor Zug 65): The pale light on the water may be the second viper or something else; HUD still shows reed viper L1–1 as the only known population.
- zu Zug 65 (notiert vor Zug 66): HUD still lists only reed viper L1–1 and counts the contract 1/2 — the drag track suggests something much larger than a Level-1 viper; possible contradiction to note.
- zu Zug 66 (notiert vor Zug 67): HUD still lists only reed viper L1–1 while narration shows a man-sized-plus heavy body — possible unregistered creature; watching for a System result before counting it toward the contract.
- zu Zug 67 (notiert vor Zug 68): Engine result reveals Great Reed Serpent A (HP 24, LONG) — a creature beyond the HUD's listed reed viper L1–1 population; a second large body is also moving through the reeds. Contract counts only vipers, not these serpents.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t16 | 16 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t33 | 35 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t39 | 41 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t46 | 52 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t64 | 74 | 1 | – | nein | 1 | gewonnen, 220 XP |
| enc.t80r | 94 | 1 | – | nein | 1 | gewonnen, 30 XP |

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
- Spieler: 9× keine gültige JSON-Entscheidung (Züge 3, 7, 11, 14, 15, 29, 42, 60, 62)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 2 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 142, 143): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 1, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, no_go 4, scene_context 7, schema 9, standpoint_evidence 7, engine_owned_fact 3, guild_quest_detail 1, anchor_scope 2, anchor_absent 2, world_rule 2, engine_recovery 2, time_authority 6, attack_commitment 2, quest_count 2, engine_owned_detail 1, thread_change 4, offer 2, engine_booked 1, anchor_first_contact 6, sale_evidence 1, guild_payout 1, knowledge_source 3, regard_evidence 3, party_decision 2, road_halt 1, travel_time 1, arrival_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 9/70 Erstantworten ungültig (12.9 %); 9 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 76 | 12 | 1.3 s | 2.1 s | 14474 | 12800 | 136 | 72 | stop 76 | 0 |
| narrator | 57 | 0 | 3.8 s | 5.3 s | 13143 | 8960 | 479 | 84 | stop 57 | 0 |
| extract | 61 | 4 | 2.9 s | 6.4 s | 16079 | 13312 | 456 | 175 | stop 61 | 0 |
| board | 1 | 0 | 6.1 s | 6.1 s | 3659 | 0 | 1708 | 460 | stop 1 | 0 |
| other | 2 | 0 | 0.6 s | 0.6 s | 315 | 0 | 47 | 8 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 23:26 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.0 s) | 0:25 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 14:21 min — Median 12.3 s, p90 18.0 s, max 24.6 s |
| 70 Züge, Spieler-Entscheidung | 2:01 min — Median 1.4 s, 9 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:51 min / 0:25 min / 6:44 min / 5:54 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:21 min, 80 Züge ≈ 18:42 min (ohne Einrichtung) |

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

Abgedeckt: 16/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_settled, agreement_npc_only, agreement_unbound, anchor_changed, anchor_refused_mood, anchor_on_card, pulse_dungeon, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 1 (agreement_pc_without_presence). Zum Review: 14 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
