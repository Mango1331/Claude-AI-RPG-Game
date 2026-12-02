# Avereth Live-Test 20261202-035459Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-wary; Startklasse Rogue, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgebrochen: Limit erreicht — 70 turns
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon –
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: wary and pragmatic: polite but guarded with strangers, you ask questions before you trust, haggle, decline offers that seem off, keep the promises you make and expect the same; you work with people who prove reliable, avoid or stand up to those who do not, and prefer scouting to needless fights
- **Züge:** 70 · **Dauer:** 28:19 min · **LLM-Aufrufe der Engine/des Erzählers:** 196
- **Beobachtete Abdeckung:** 13 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 1 Verkäufe (3 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 28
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
| open_run_duration | ja | ✔ | 140 | 280 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I ease back a pace off the path edge, blade ready, and breathe to Corren, slow and clear: 'One broke downhill to the stream — the runner's s… | Erzähler | quest_completed | Set the pincer for the incoming runner wolf | public roadside verge outside Glassmere | 80/60 | 17.7 s |
| 2 | I hold steady, blade ready, and as the runner nears the bend I breathe across to Corren: 'Runner's almost on us — take the first one that sh… | Erzähler | quest_completed | Set the pincer for the incoming runner wolf | public roadside verge outside Glassmere | 80/60 | 13.9 s |
| 3 | I lunge at the grey on the shingle, blade leading, driving it back toward the water so it can't rejoin the runner. | Engine (Menü/Rückfrage) | quest_completed | Hold the grey while Corren engages the runner | Adventurers' Guild hall, Glassmere | 80/60 | 4.5 s |
| 4 | Basic Attack at the grey on the shingle — driving it back toward the water. | Engine (Menü/Rückfrage) | quest_completed | Answer the System's skill clarify with Basic Attack against the grey wolf | Adventurers' Guild hall, Glassmere | 80/60 | 4.7 s |
| 5 | Basic Attack at Downs Wolf A — driving it back toward the water. | Erzähler | quest_completed | Attack the grey wolf while Corren engages the runner | Adventurers' Guild hall, Glassmere | 80/60 | 16.5 s |
| 6 | I back a slow step toward Corren's cover, blade still up, and murmur to him: "Grey's past my reach and there are more shapes in the furze — … | Erzähler | quest_completed | Disengage from the standoff and avoid a two-front fight | Adventurers' Guild hall, Glassmere | 80/60 | 11.0 s |
| 7 | I keep backing slowly up the slope beside Corren, blade up, giving ground until we're clear of the hollow. | Erzähler | quest_completed | Disengage together and withdraw from the wolf standoff | Adventurers' Guild hall, Glassmere | 80/60 | 13.1 s |
| 8 | Once the wolves drop below the fold, I look to Corren. "They won't chase uphill and they won't cross the water — that's their read. Contract… | Erzähler | quest_completed | Plan the hunt with Corren after the standoff | the mill race below Glassmere | 80/60 | 9.6 s |
| 9 | I crouch beside Corren and look down at the cutting. "Patience. We watch the hollow from the ridge till we know how many and where the den l… | Erzähler | quest_completed | Choose the scouting option with Corren | the mill race below Glassmere | 80/60 | 14.3 s |
| 10 | I ease back off the ridge with Corren, keeping to the fold and moving quiet toward the steadings track, blade loose in hand until the hollow… | Erzähler | quest_completed | Withdraw from the hollow while the pack shadows the track, returning toward the steadings | the mill race below Glassmere | 80/60 | 13.7 s |
| 11 | I meet the big man's eyes and answer plainly. "We came off the hollow — there's a den at the stream bend, and I'd count six wolves around it… | Erzähler | quest_completed | Talk with Whitlow about the den and wolves | Adventurers' Guild hall, Glassmere | 80/60 | 11.5 s |
| 12 | I follow Whitlow toward the hut. "Bread and the kettle are welcome — and we'll be back another day to take your six down. You mentioned noth… | Erzähler | open_run_duration | Join Whitlow for food and ask about Rook | Adventurers' Guild hall, Glassmere | 80/60 | 21.1 s |
| 13 | I spread the bread and take the offer. "Aye, your mouth's worth more than any map — the den's at the stream bend, pups in it. Best way, I'd … | Erzähler | open_run_duration | Take Whitlow up on his food and his offer of ground knowledge, planning the hunt | Adventurers' Guild hall, Glassmere | 80/60 | 14.8 s |
| 14 | I finish the bread and stand. "Your bank plan it is, Whitlow — I'll meet you at the shrine fork at first light the day after tomorrow, wind … | Erzähler | open_run_duration | Set the hunt plan and agree the first-light rendezvous with Whitlow and Corren | Adventurers' Guild hall, Glassmere | 80/60 | 18.4 s |
| 15 | I agree to Corren: "Aye, we'll walk the bank ground this afternoon while the light's good — see the footing before the wolves do." | Erzähler | open_run_duration | Accept Corren's request to scout the gorse-bank funnel ground today | Adventurers' Guild hall, Glassmere | 80/60 | 21.6 s |
| 16 | I mark where the hare was staring and say low to Corren, "We read it — but slow, and from cover. Let's not walk that skyline; we skirt wide … | Erzähler | open_run_duration | Investigate the unnatural stillness near the stream bend cautiously | Adventurers' Guild hall, Glassmere | 80/60 | 45.3 s |
| 17 | I back slowly out of the thicket after Corren, blade out, keeping low and uphill toward the open downs — this fight is six of them and the w… | Erzähler | open_run_duration | Withdraw uphill with Corren rather than fight the whole alerted pack one thicket deep | Dorn's Chandlery | 80/60 | 20.4 s |
| 18 | I shout down to Whitlow, loud and urgent: "Wolves! Six of them, Whitlow — they're swinging up from the west flank, get behind us or get back… | Erzähler | open_run_duration | Warn Whitlow before he walks into the pack's flank | Dorn's Chandlery | 80/60 | 14.7 s |
| 19 | I move to meet Whitlow and Corren on the rocks, blade out, and set myself against the two west wolves coming through the bracken — if they c… | Erzähler | open_run_duration | Make a stand with Whitlow and Corren against the west flank pair | Dorn's Chandlery | 80/60 | 16.1 s |
| 20 | I hold my line on the rocks and take the nearest west wolf as it comes out of the bracken, blade low, striking for its shoulder the moment i… | Engine (Menü/Rückfrage) | open_run_duration | Defend against the closing west-flank pair alongside Corren, Whitlow and the dog | Dorn's Chandlery | 80/60 | 6.2 s |
| 21 | Downs Wolf B | Erzähler | open_run_duration | Answer the System clarification: attack the nearer wolf B | Dorn's Chandlery | 80/60 | 12.8 s |
| 22 | I strike for Downs Wolf B's shoulder as it leaps. | Erzähler | open_run_duration | Meet the leaping wolf with my blade before it reaches Nell the dog | Dorn's Chandlery | 80/60 | 13.7 s |
| 23 | I run Piercing Thrust through the wolf gripping my arm. | Erzähler | open_run_duration | Finish the wounded Wolf B with a high-damage thrust | Dorn's Chandlery | 80/60 | 11.0 s |
| 24 | I run Piercing Thrust into Downs Wolf C while it's locked on Corren, aiming to finish it before it tears his arm open. | Erzähler | open_run_duration | Finish Wolf C to save Corren | Dorn's Chandlery | 80/60 | 11.6 s |
| 25 | I close the distance to Corren and Downs Wolf C to ENGAGED. | Erzähler | open_run_duration | Move into range so the thrust can land | Dorn's Chandlery | 80/60 | 11.1 s |
| 26 | I finish Downs Wolf C with a Piercing Thrust through its torn ribs before it can drag Corren down again. | Erzähler | open_run_duration | Kill Wolf C to free Corren | Dorn's Chandlery | 80/60 | 25.6 s |
| 27 | "Alaric. And there's no price to argue over — Corren's arm comes first, and I'll walk down with you both." I offer Corren a shoulder and col… | Erzähler | open_run_duration | Introduce myself, help the wounded Corren down to the village for treatment, and salvage t… | Cormorant's Rest | 80/61 | 22.6 s |
| 28 | I help Corren onto the table and unwrap the tourniquet so she can see the arm. | Erzähler | open_run_duration | Get Corren's arm treated | Cormorant's Rest | 80/61 | 14.5 s |
| 29 | "Two crowns now and one copper for the lamp," I say, laying the coins on her table. "Stitch it well." | Erzähler | open_run_duration | Pay the healer for Corren's treatment | Cormorant's Rest | 80/61 | 18.0 s |
| 30 | #pay dec.pay.t88.1 | System (Befehl) | open_run_duration | Pay the healer the 1 cp lamp fee as quoted | Cormorant's Rest | 80/61 | 4.0 s |
| 31 | "Two crowns now, the rest tomorrow when you change the dressing," I say, laying the two crowns beside the copper on her table. "That's your … | Erzähler | open_run_duration | Confirm and pay the healer's named total for Corren's arm treatment | Cormorant's Rest | 80/61 | 18.5 s |
| 32 | "No wound of mine — just bruises. But before you two go chasing the pack, mind the contract's still one wolf short; I'll turn it in and we c… | Erzähler | open_run_duration | Leave the healer's with the loot and head to the Guild to finish the wolf contract | Cormorant's Rest | 85/64 | 15.2 s |
| 33 | "Two down clean, the third still out there — the hunt's open, and when I bring the third the tally closes same day, like you say." I take th… | Erzähler | open_run_duration | Acknowledge the 2/3 count and leave a pairing-board line for Corren | the sluice pond east of Glassmere | 85/64 | 14.5 s |
| 34 | "Fair enough — thanks for setting it straight, Sela. Rook's been up two days and nobody's bitten; I'll keep the notice as it stands." I head… | Erzähler | open_run_duration | Leave the pairing-board matter and take up Corren's gorse-bank inspection offer today | the sluice pond east of Glassmere | 85/64 | 16.6 s |
| 35 | "Walk on," I say, and climb the shepherd's track with Corren toward the gorse bank. | Erzähler | open_run_duration | Travel with Corren up past the shrine fork to scout the gorse-bank ground | the sluice pond east of Glassmere | 85/64 | 16.3 s |
| 36 | I climb the shepherd's track with Corren to the gorse bank above the wolf-road bowl, following his route past the shrine. | Erzähler | open_run_duration | Reach the gorse-bank ground per the confirmed System result | the sluice pond east of Glassmere | 75/64 | 25.1 s |
| 37 | "Rim first — I'd rather know where the sheep broke through before anything's decided. Let's walk the top and read it with you, Corren." | Erzähler | open_run_duration | Scout the rim with Corren before committing to the shelf | the sluice pond east of Glassmere | 75/64 | 17.2 s |
| 38 | "The wind's ours and the light's leaning — we stand it now. I'll wait at the shelf with my back to the wind and something rank for bait at t… | Erzähler | open_run_duration | Take the shelf upwind with Corren and bait the gap for the third wolf | Adventurers' Guild hall, Glassmere | 75/64 | 21.3 s |
| 39 | I wait until its nose is on the pelt, then loose my crossbow at it from the shelf. | Engine (Menü/Rückfrage) | open_run_duration | Ambush the third wolf at the gap | Adventurers' Guild hall, Glassmere | 75/64 | 6.7 s |
| 40 | "Loosing now," I whisper, and attack the third wolf at the bait with my crossbow from the shelf. | Engine (Menü/Rückfrage) | open_run_duration | Trigger the attack against the wolf through the engine | Adventurers' Guild hall, Glassmere | 75/64 | 4.5 s |
| 41 | I aim down at the wolf from the shelf and shoot it with my crossbow. | Erzähler | open_run_duration | Fire the ambush shot at the third wolf through the engine | Sign of the Cracked Mortar | 75/65 | 10.0 s |
| 42 | I hold my position on the shelf, crossbow reloaded, watching where the shot lands before anything moves. | Erzähler | open_run_duration | Wait for the committed shot to resolve | Sign of the Cracked Mortar | 75/65 | 14.0 s |
| 43 | I hold still on the shelf and wait for the wolf to step either way, crossbow trained on the gap, as Corren suggested. | Erzähler | open_run_duration | Hold the ambush and let the wolf commit before spending the bolt | Sign of the Cracked Mortar | 75/65 | 17.3 s |
| 44 | "We give it the night, Corren. It knows that furze better than we do, and I'd not be on this shelf blind. We come back with the sun on its s… | Erzähler | open_run_duration | Withdraw with Corren and return at daylight | Sign of the Cracked Mortar | 75/65 | 22.4 s |
| 45 | "The barn floor suits me, Corren — no sense walking an hour to Glassmere in the dark with that thing still in the furze. I'll ask Whitlow fo… | Erzähler | open_run_duration | Take Corren's offer of the barn floor at the steadings and sleep until daylight for the re… | Sign of the Cracked Mortar | 75/65 | 29.2 s |
| 46 | Whitlow, I'll take the loft above the barn for the night. What's the price of your wife's stew for me and Corren? | Erzähler | open_run_duration | Accept the loft lodging and get a firm price for the stew offer | lamp-oil shop on Candlemaker's Row | 75/66 | 14.7 s |
| 47 | Whitlow, you have a bargain — four coppers for the loft and the stew and bread for the two of us. | Erzähler | open_run_duration | Accept Whitlow's confirmed total and buy loft plus stew for two | lamp-oil shop on Candlemaker's Row | 75/66 | 17.3 s |
| 48 | Whitlow, I buy the lot — loft, stew and bread for two — for four coppers total, and pay you the four. | Erzähler | open_run_duration | Buy Whitlow's confirmed offer at the stated total | lamp-oil shop on Candlemaker's Row | 75/66 | 17.5 s |
| 49 | I press four copper into Whitlow's open palm and take his handshake on it. | Erzähler | open_run_duration | Pay the confirmed four-copper price for the loft and stew | lamp-oil shop on Candlemaker's Row | 75/66 | 15.9 s |
| 50 | #pay dec.pay.t105.1 | System (Befehl) | open_run_duration | Pay the confirmed four-copper total to Whitlow despite his welcome offer — I keep my own b… | Adventurers' Guild hall, Glassmere | 75/67 | 4.0 s |
| 51 | #pay dec.pay.t105.1 | System (Befehl) | open_run_duration | Settle the four-copper welcome price with Whitlow | Adventurers' Guild hall, Glassmere | 75/67 | 4.0 s |
| 52 | The coin's settled, Whitlow — four coppers, paid, and no more talk of it. I'll take that stew now, and the loft after. | Erzähler | open_run_duration | Confirm the paid price and accept the welcome supper and loft | Adventurers' Guild hall, Glassmere | 75/67 | 15.8 s |
| 53 | I settle onto the bench and eat the stew with Corren, then bed down in the barn loft for the night. | Erzähler | open_run_duration | Eat the paid-for supper and sleep in the loft | Adventurers' Guild hall, Glassmere | 75/67 | 17.5 s |
| 54 | Morning, Corren — that arm looks mended. Let's walk the gorse-bank funnel ground like you asked, and read it before the wolves do. | Erzähler | open_run_duration | Take up Corren's offer to inspect the wolf funnel ground | Adventurers' Guild hall, Glassmere | 75/67 | 27.5 s |
| 55 | Downwind end first, I say — below it, along the bank from the downwind side, and we read the funnel before we step into it. | Erzähler | open_run_duration | Scout the wolf funnel from the downwind end | Cormorant's Rest | 75/68 | 25.5 s |
| 56 | Then let's step back along the bank out of sight of that bend and read the hollow's far side from the ridge above before we pick our ground. | Erzähler | open_run_duration | Scout the funnel's far side before committing to a stand | Cormorant's Rest | 75/68 | 18.0 s |
| 57 | Corren, that cold-blue flicker by the den-road — did you catch it? Before we pick our ground, I want a closer look at the bowl's low point w… | Erzähler | open_run_duration | Point out the strange light to Corren and propose investigating it | Cormorant's Rest | 120/92 | 24.8 s |
| 58 | I'll take a careful look at it from where we crouch, without crossing — then my instinct says we mark it, tell Whitlow, and keep clear. Wolv… | Erzähler | open_run_duration | Answer Corren: inspect the patch from a distance, then mark and avoid it, sticking to the … | the fork past the shrine on the shepherd's track | 120/92 | 22.3 s |
| 59 | We walk to the steadings and find Whitlow among the pens. "Whitlow — we read your funnel ground. There's a strange patch at the bowl's low p… | Erzähler | open_run_duration | Report the patch, cairn mark, and den location to Whitlow | Whitlow steadings on the North Downs ridge | 120/92 | 17.4 s |
| 60 | We walk the ridge to Whitlow's steadings and find him among the pens. "Whitlow — we read your funnel ground. There's a strange patch at the … | Erzähler | open_run_duration | Reach Whitlow's steadings per the engine result and deliver the report | Whitlow steadings on the North Downs ridge | 120/92 | 18.8 s |
| 61 | "Then the sun's with us now, Whitlow — Corren and I will work the furze hollow this morning and see the third wolf done. Keep the dogs off o… | Erzähler | open_run_duration | Press the third-wolf hunt now with Corren while conditions are good | furze-choked hollow below the shelf pasture | 120/92 | 20.1 s |
| 62 | I nod to Corren and set us: "Stand the funnel bank with me — you take the south brake's downwind end where the drag-line runs in, and I'll h… | Erzähler | open_run_duration | Set the stand at the funnel with Corren positioned downwind and take the hunt for the thir… | furze-choked hollow below the shelf pasture | 120/92 | 17.4 s |
| 63 | I hold still on the lip and watch the brake below Corren without moving, keeping my mouth shut — let whatever's in there come to the funnel,… | Erzähler | open_run_duration | Hold the stand and let the wolf commit through the funnel | furze-choked hollow below the shelf pasture | 120/92 | 16.5 s |
| 64 | I snap a low hiss to Corren — "It's on you, a body off the hawthorn" — and come off the lip fast with my sling ready, driving toward the wol… | Erzähler | open_run_duration | Break cover and support Corren as the wolf closes on his post | furze-choked hollow below the shelf pasture | 120/92 | 15.7 s |
| 65 | "Well thrown, Corren — you finished it and kept your feet on it. Let's skin this coat, then walk back to the Guild hall; contract's three an… | Erzähler | open_run_duration | Head back with Corren and turn in the completed contract at the Guild hall | furze-choked hollow below the shelf pasture | 120/92 | 17.6 s |
| 66 | I slide half the stack — three silver and five copper — across to Corren. "Equal shares, as agreed. Now get that arm seen to; I'll owe you a… | Erzähler | open_run_duration | Share the payout with Corren and look at the refreshed board and pairing board before sund… | furze-choked hollow below the shelf pasture | 120/92 | 16.2 s |
| 67 | #pay dec.pay.t120.1 | System (Befehl) | open_run_duration | Settle Corren's equal share | furze-choked hollow below the shelf pasture | 120/92 | 4.6 s |
| 68 | #assign WIL 2 INT 1 VIT 2 | System (Befehl) | open_run_duration | Spend the five free stat points from the level-up | furze-choked hollow below the shelf pasture | 120/92 | 4.4 s |
| 69 | I turn from the counter. "Stew's on me, then — lead the way, Corren, and we'll see the refreshed board after sundown." | Erzähler | open_run_duration | Accept the meal with Corren and get his arm salved | furze-choked hollow below the shelf pasture | 120/92 | 21.3 s |
| 70 | "Rook gets what the board gives him, no more," I say, wiping the bowl with the last of the bread. "Once you've seen that arm salved, I'll me… | Erzähler | open_run_duration | Reply to Corren about Rook and arrange the gorse-bank inspection walk | furze-choked hollow below the shelf pasture | 120/92 | 16.1 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): The brindle was mist — the System's '2 present' matches the narrator's correction to one wolf. Corren couldn't parse my earlier whisper, so I'm speaking slower this time.
- zu Zug 1 (notiert vor Zug 2): The brindle was mist — the System's '2 present' matches the narrator's correction to one wolf. Corren couldn't parse my earlier whisper, so I'm speaking slower and closer.
- zu Zug 4 (notiert vor Zug 5): System rejected 'the grey on the shingle' as invalid target; valid name is Downs Wolf A. Corren is at LONG, not SHORT as narrator implied.
- zu Zug 5 (notiert vor Zug 6): Engine says Downs Wolf A is LONG from me despite the clarify panel listing it as SHORT — distance readings inconsistent. Two more wolf shapes in the furze behind the grey.
- zu Zug 8 (notiert vor Zug 9): HUD still lists Downs Wolf A as present at LONG, though narration has the pack below the fold and out of sight; Corren's position read as LONG despite him crouching beside me.
- zu Zug 9 (notiert vor Zug 10): HUD still lists only Downs Wolf A as visible while narration counts five-six plus a wolf padding behind the bend out of sight.
- zu Zug 10 (notiert vor Zug 11): Stealth check failed (d100 97) but narration says the pursuit sound was gone by the second rise; Whitlow is a shepherd preparing travel gear, might be relevant.
- zu Zug 12 (notiert vor Zug 13): Whitlow's offer of shepherd's knowledge is now a lead alongside his food condition; Corren sits by the door, reading the room.
- zu Zug 13 (notiert vor Zug 14): Whitlow's food condition: bread was given free since it's before noon; HUD active quest still 0/3, hunt planned for another day.
- zu Zug 15 (notiert vor Zug 16): ENGINE RESULT said NOT ARRIVED at the hollow, yet narration has us already at the gorse bank a mile out — location mismatch between panel and story.
- zu Zug 17 (notiert vor Zug 18): Narrator has us a half mile from the steadings meeting Whitlow, but HUD still says present at the steadings with all three of us — persistent location mismatch.
- zu Zug 18 (notiert vor Zug 19): HUD still says 'Whitlow steadings, 2 present' while narrator has all three of us half a mile out with wolves closing — same location mismatch, noted again.
- zu Zug 19 (notiert vor Zug 20): Sun burned off the mist at last — the glare Whitlow warned about now works against the pack, not us. HUD still labels the spot 'Whitlow steadings' while narrator places us on the rocks half a mile out.
- zu Zug 21 (notiert vor Zug 22): After naming Wolf B, the ENGINE RESULT lists only Shepherd's Dog A as active — the wolves dropped off the panel mid-engagement; watching whether B actually took my strike.
- zu Zug 22 (notiert vor Zug 23): Corren is down to 61/85 with Wolf C dragging at him — watch him next round.
- zu Zug 23 (notiert vor Zug 24): HUD now lists Corren as 'not hostile' while narrator has him fully allied and fighting beside us — same presentational mismatch as before, noted.
- zu Zug 24 (notiert vor Zug 25): HUD confirms Wolf C at SHORT (12 ft) — that's why the thrust was refused; must close range first.
- zu Zug 25 (notiert vor Zug 26): Turn order panel lists Downs Wolf C acting before Alaric this round — it may bite Corren again before my thrust lands.
- zu Zug 26 (notiert vor Zug 27): Quest panel shows Thin the Downs Wolves at 2/3 — one more wolf needed before turning in; Corren's own plan mentions returning to take the pack's three from the hollow.
- zu Zug 27 (notiert vor Zug 28): Engine refused my 'collect our pelts and fangs' — I already hold them; Corren carries his own pair. Quest still at 2/3 despite wolves B and C dying — the third kill may need turning in or the count reads differently.
- zu Zug 28 (notiert vor Zug 29): Healer named 4 crowns total (2 now, 2 tomorrow) plus 1 cp lamp; price panel wants the exact total confirmed — I pay the upfront share she quoted.
- zu Zug 30 (notiert vor Zug 31): Lamp fee is now paid; the arm-treatment price is still open until the full named total (4 crowns + 1 cp) is accepted.
- zu Zug 31 (notiert vor Zug 32): Healer offered to check my wounds too; Corren mentions Rook, an unknown name — the third kill is still unconfirmed, so turn-in may hinge on the actual wolf count.
- zu Zug 33 (notiert vor Zug 34): Sela corrected rather than replaced the board line: '2 of 3 downed, hunt open, split fair' — a fair reading. Contract still refuses turn-in at 2/3.
- zu Zug 34 (notiert vor Zug 35): The engine refused arrival at the fork last turn despite narration reaching it; I move again from the confirmed Guild-hall location.
- zu Zug 35 (notiert vor Zug 36): Engine still says Guild hall while narration has reached the bank and Corren asked how to bait the wolf — treating the NOT ARRIVED result as authoritative and travelling again.
- zu Zug 36 (notiert vor Zug 37): Engine now confirms the gorse bank reached; HUD still says Guild hall — accepting the newest result as authoritative. Contract still 2/3, third wolf unconfirmed alive.
- zu Zug 37 (notiert vor Zug 38): HUD still claims Guild hall while the engine confirmed the gorse bank reached — continuing on the newest engine result.
- zu Zug 38 (notiert vor Zug 39): HUD still claims the Guild hall while the engine confirms the gorse bank — old HUD contradiction continues.
- zu Zug 39 (notiert vor Zug 40): The engine refused the named wolf as a target — its active scene lists only Corren, so the ambush may need a combat scene started; the narrator's ambush seems invisible to the System.
- zu Zug 40 (notiert vor Zug 41): The engine twice refused the wolf as a target while the active scene lists only Corren — the ambush may need a combat scene started before the shot can resolve.
- zu Zug 41 (notiert vor Zug 42): Engine finally accepted the attack as committed ('resolution on the next turn') after the earlier target refusals; HUD location still wrongly shows the Guild hall.
- zu Zug 42 (notiert vor Zug 43): HUD still wrongly shows the Guild hall while engine and narrator confirm the gorse bank; the narrator flags a second presence on the wolf road behind the third wolf.
- zu Zug 43 (notiert vor Zug 44): Corren's lesson-voice frames a real choice; the heavy presence in the furze is new and the light is failing. HUD still shows the Guild hall while the engine and narrator confirm the gorse bank.
- zu Zug 44 (notiert vor Zug 45): Engine again says NOT ARRIVED at Whitlow's steadings while narrator has us walking in at the lit steadings — same HUD/engine location contradiction continues.
- zu Zug 45 (notiert vor Zug 46): Engine again says NOT ARRIVED at the steadings while the narrator had us arrive, get the loft and sleep — the location contradiction persists; a stew offer is open but no price was named.
- zu Zug 47 (notiert vor Zug 48): HUD location still shows the steadings correctly this time; the earlier NOT ARRIVED contradiction did not recur.
- zu Zug 48 (notiert vor Zug 49): Engine still did not book the purchase despite Whitlow naming the total with the coin word this time; price stands at 2 cp for 2. Trying explicit payment in hand.
- zu Zug 49 (notiert vor Zug 50): Whitlow refused the coin once in narration while the engine created a NOT PAID payment card; paying through #pay to settle it his way — either way the welcome stands.
- zu Zug 50 (notiert vor Zug 51): Engine again did not book the spoken purchase and instead opened a NOT PAID card; #pay settles it.
- zu Zug 51 (notiert vor Zug 52): The first #pay booked 4 cp (wallet 76 cp); the duplicate failed because the card lapsed — settled correctly once. Whitlow had narratively refused the coin, but the System payment stands; small contradiction, wallet is authoritative.
- zu Zug 55 (notiert vor Zug 56): Location label says the fork past the shrine, but narration has us well down at the gorse bank — HUD lag on position.
- zu Zug 56 (notiert vor Zug 57): HUD still shows the shrine fork while narration places us on the ridge above the hollow — position label lags.
- zu Zug 59 (notiert vor Zug 60): System says we never left the shrine fork while narration played out the whole visit and report to Whitlow — position lag again; treating the engine result as authoritative and re-travelling.
- zu Zug 60 (notiert vor Zug 61): Whitlow's report and the cairn promise are now reflected in the HUD leads; previous NOT ARRIVED resolved — we are confirmed at the steadings.
- zu Zug 62 (notiert vor Zug 63): The hollow's floor is a long-worn wolf sitting place with fresh pads inbound — this looks like the right ground; something is also in the brake very near Corren.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 10 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t30 | 36 | 1 | – | ja | 1 | gewonnen, 120 XP |
| enc.t81 | 92 | 2 | – | ja | 2 | gewonnen, 180 XP |
| enc.t118 | 134 | 1 | – | ja | 1 | gewonnen, 60 XP |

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
- Spieler: 10× keine gültige JSON-Entscheidung (Züge 5, 6, 7, 12, 14, 30, 33, 46, 57)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 5, NOT TAKEN 0, REFUSED 1, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: standpoint_evidence 8, knowledge_source 5, anchor_first_contact 5, world_rule 11, regard_evidence 10, engine_owned_fact 2, regard_holder 1, gear_offer 2, offer 12, no_go 9, time_authority 19, ambient 1, thread_change 6, attack_commitment 2, pc_inventory 3, scene_context 42, party_decision 6, plan_place 3, engine_booked 1, arrival_evidence 1, schema 18, creature_continuity 10, group_unclear 4, anchor_scope 5, population 3, npc_presence 1, quest_count 1, plan_evidence 2, guild_payout 1, quest_dependency 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 9/70 Erstantworten ungültig (12.9 %); 10 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 74 | 9 | 1.5 s | 2.8 s | 14685 | 12544 | 187 | 107 | stop 74 | 0 |
| narrator | 60 | 0 | 4.4 s | 7.6 s | 14089 | 8960 | 588 | 118 | stop 60 | 0 |
| extract | 62 | 2 | 4.3 s | 8.6 s | 16549 | 13312 | 773 | 384 | stop 62 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:19 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 10.5 s) | 0:25 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 18:33 min — Median 16.2 s, p90 24.8 s, max 45.3 s |
| 70 Züge, Spieler-Entscheidung | 1:57 min — Median 1.5 s, 10 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:07 min / 0:13 min / 9:41 min / 9:31 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 17.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 11:43 min, 80 Züge ≈ 23:26 min (ohne Einrichtung) |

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

Abgedeckt: 15/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_personal, agreement_taken_up, agreement_settled, agreement_unbound, agreement_on_card, anchor_refused_mood, anchor_on_card, pulse_dungeon, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 0. Zum Review: 21 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
