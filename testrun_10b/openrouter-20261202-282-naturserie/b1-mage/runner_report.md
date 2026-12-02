# Avereth Live-Test 20261202-021040Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-inquisitive; Startklasse Mage, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon ✔
- **Charakter:** mage (mage.arcane_bolt, mage.flame_lance) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.secure_glimmerdeep_grotto_level_1)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: inquisitive, observant and independently minded: as a Mage you seek to understand unfamiliar places, old stories and the people who know them. Ask concrete questions, distinguish a rumour from what you personally saw, and return to a previous contact when a new lead gives you a real reason. Prefer exploration, thoughtful preparation and creative problem-solving over needless violence, but take worthwhile risks and suitable Guild work when they fit your priorities. Never force a discovery or make the world agree with you.
- **Züge:** 70 · **Dauer:** 24:46 min · **LLM-Aufrufe der Engine/des Erzählers:** 196
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 3 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 8
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.282 |
| Git | 920d1d7b8e4e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/openrouter.mjs |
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
| Kampagne | Chat „Avereth Live 20261202-021040Z-npc_pulse_test“, Seed 9 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 15 | 29 |  |
| quest_completed | optional | ✔ | 32 | 64 |  |
| inside_dungeon | optional | ✔ | 45 | 90 |  |
| open_run_duration | ja | ✔ | 70 | 140 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my Base Class. | Engine (Menü/Rückfrage) | creation_complete | Select Mage class in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I choose Arcane Bolt and Flame Lance as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 80/72 | 2.7 s |
| 3 | I pick up my staff and start walking along the road toward the nearby town of Glassmere, keeping an eye out for travelers or signage on the … | Erzähler | guild_registered | Head into town to find the Adventurers' Guild | public roadside verge outside Glassmere | 80/72 | 17.9 s |
| 4 | I stop beside the torn verge and examine the scrape and whatever lies half buried in the mud, without touching it. | Erzähler | guild_registered | Investigate the freight-raiding sign before entering the gate | public roadside verge outside Glassmere | 80/72 | 15.1 s |
| 5 | I ask Bren where the freight is coming from and where it vanishes, and whether he'd mind if I took the crate corner to show the Guild. | Erzähler | guild_registered | Gather details from Bren before entering | public roadside verge outside Glassmere | 80/72 | 15.3 s |
| 6 | I kneel down and carefully dig the crate corner out of the mud, gripping the rope and easing it free. | Erzähler | guild_registered | Retrieve the crate evidence to show the Guild | public roadside verge outside Glassmere | 80/72 | 22.7 s |
| 7 | I pay the copper toll and enter the city, carrying the crate panel, and head for the Guild hall with the green gate off the square. | Engine (Menü/Rückfrage) | guild_registered | Enter Glassmere and bring the evidence to the Adventurers' Guild | public roadside verge outside Glassmere | 80/72 | 5.5 s |
| 8 | I pay the one-copper gate toll to the gate watch and enter Glassmere, carrying the crate panel. | Erzähler | guild_registered | Pay toll and enter the city to reach the Guild hall | public roadside verge outside Glassmere | 80/72 | 17.1 s |
| 9 | Since no one is at the toll table, I drop my copper into the cup and walk through the gate arch into Glassmere, heading for the Guild hall w… | Erzähler | guild_registered | Pay toll and enter Glassmere to reach the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 12.8 s |
| 10 | I set the tarred panel on the counter. "Found this in the churned mud by the eastern gate toll — the freight-raiding spot. Third time this m… | Erzähler | guild_registered | Show the clerk the crate evidence, register, and ask about the freight-raiding contract | Adventurers' Guild hall, Glassmere | 80/72 | 11.9 s |
| 11 | #status | System (Befehl) | guild_registered | Check my coin before paying the two-silver registration fee | Adventurers' Guild hall, Glassmere | 80/72 | 2.7 s |
| 12 | #bag | System (Befehl) | guild_registered | Check my coin before paying the two-silver registration fee | Adventurers' Guild hall, Glassmere | 80/72 | 2.7 s |
| 13 | "Yes, the registration — two silver. Here." I place the coins on the counter and slide the form back, ready to sign. |  | guild_registered | Pay the registration fee and register at the Guild | Adventurers' Guild hall, Glassmere | 80/72 | 4.9 s |
| 14 | "Here is the two-silver registration fee." I hand the clerk two silver and the signed form. | Erzähler | guild_registered | Pay registration fee and complete Guild registration | Adventurers' Guild hall, Glassmere | 80/72 | 22.5 s |
| 15 | I take the quill and sign the ledger line, then ask the clerk, "What should I call you? And when do the wagon masters usually post their con… | Erzähler | guild_registered | Complete registration and learn when the board fills | Adventurers' Guild hall, Glassmere | 80/72 | 16.4 s |
| 16 | "Thanks, Maren — see you at midday when the board fills. Before I go: any word yet on who raids the freight at the eastern gate? The watch b… | Erzähler | open_run_duration | Register done; talk with Maren about the freight raids before checking the board | Adventurers' Guild hall, Glassmere | 80/72 | 13.7 s |
| 17 | I walk to the main hall board and read what's tacked up, nodding a greeting to the others waiting there. | Erzähler | quest_completed | Check the Guild board for available contracts | Adventurers' Guild hall, Glassmere | 80/72 | 32.5 s |
| 18 | I take the stray dog slip from the board and bring it to Maren's counter. "I'll take the Cull the Stray Dog contract — is it active once you… | Erzähler | quest_completed | Accept the achievable dog cull contract | Adventurers' Guild hall, Glassmere | 80/72 | 9.3 s |
| 19 | I pocket the stamped slip and head out through the eastern gate toward the verge, asking the gate watch on my way whether they've seen the d… | Erzähler | quest_completed | Travel to the eastern verge to hunt the stray dog for the active contract | public roadside verge outside Glassmere | 80/72 | 14.9 s |
| 20 | I examine the gouge closely at the hedge gap, looking for tracks, fur or anything the dragged thing left behind. | Erzähler | quest_completed | Inspect the drag mark for evidence of the creature | public roadside verge outside Glassmere | 80/72 | 8.0 s |
| 21 | I follow the gouge east toward the tree line, keeping an eye out for the feral dog. | Erzähler | open_run_duration | Track the creature along the drag mark toward the trees | public roadside verge outside Glassmere | 80/72 | 9.6 s |
| 22 | I wade through the flooded crossing where the road dips under, watching the water for any sign of the creature or the feral dog. | Erzähler | quest_completed | Search the flooded crossing for tracks or signs | public roadside verge outside Glassmere | 80/72 | 11.6 s |
| 23 | I stand still in the waist-deep water, watching the willow scrub for any ripple or movement, and call out toward it, not wanting to be surpr… | Erzähler | quest_completed | Watch the willow scrub for the hidden creature while keeping the crossing between us | public roadside verge outside Glassmere | 80/72 | 22.5 s |
| 24 | I wade back out the way I came, keeping the feral dog in view, and call to the watchman: "Coming out — but you should know the trail matches… | Erzähler | quest_completed | Retreat from the crossing and talk to the watchman | public roadside verge outside Glassmere | 80/72 | 22.1 s |
| 25 | I head up the road toward the watch-house, watching whether the dog follows, and call back: "I'll take you up on that fire." | Erzähler | quest_completed | Follow the watchman to the watch-house to talk about the trail and the freight raids | watch-house up the road from the eastern verge | 80/72 | 12.0 s |
| 26 | I pull off my wet boots by the fire and sit. "The gouge is up the near bank by the hedge gap — smooth-ploughed, no tracks, no claw or hoof m… | Erzähler | open_run_duration | Share trail evidence with Osric and learn what the watch knows of the freight raids | watch-house up the road from the eastern verge | 80/72 | 17.4 s |
| 27 | "Guild work. I'm contracted to cull a stray feral dog on the eastern verge — the one pacing the flood behind me. Your trail interested me be… | Erzähler | open_run_duration | Answer Osric honestly and press for more watch knowledge | watch-house up the road from the eastern verge | 80/72 | 13.2 s |
| 28 | "Two creatures, I'd say — the dog behaves like a dog, all pace and hunger. The willow thing is something else entirely. Would you walk out t… | Erzähler | open_run_duration | Answer Osric plainly and feel out his help | watch-house up the road from the eastern verge | 80/72 | 10.1 s |
| 29 | "Alaric. And I've got the knock for whatever the willow sends up — I'm a Guild mage. The dog first, though. I'll see you at the hedge gap th… | Erzähler | open_run_duration | Give his name, promise to return after the dog cull, then go handle the feral dog contract | watch-house up the road from the eastern verge | 80/72 | 10.2 s |
| 30 | I head out to the eastern verge after the feral dog's trail. | Erzähler |  | Do the dog cull contract | public roadside verge outside Glassmere | 80/72 | 11.2 s |
| 31 | I cast Frost Bolt at the charging dog. | Erzähler | quest_completed | Fight the feral dog with my starter spell | public roadside verge outside Glassmere | 74/62 | 8.5 s |
| 32 | I head back to the Guild hall to report the cull and turn in the contract, pelt and fang in hand. | Erzähler | quest_completed | Turn in the feral dog contract | Adventurers' Guild hall, Glassmere | 74/63 | 15.5 s |
| 33 | #assign INT 3 WIL 2 | System (Befehl) | open_run_duration | Spend my 5 level-up points on INT and WIL | Adventurers' Guild hall, Glassmere | 74/63 | 3.0 s |
| 34 | I catch Maren before she's back in her ledger: "About the weir check at Fenmill Rill and that grotto — what exactly do they want, and what's… | Erzähler | open_run_duration | Ask Maren for details on the weir and grotto contracts | Adventurers' Guild hall, Glassmere | 74/63 | 11.3 s |
| 35 | "The weir suits me better today — the arm says I'm not crawling into a grotto yet. I'll take that slip, Maren. Is it mine to accept now?" | Erzähler | open_run_duration | Accept the weir check contract at Fenmill Rill | Adventurers' Guild hall, Glassmere | 74/63 | 11.9 s |
| 36 | I take the stamped slip and head downriver to Fenmill Rill; once there, I find the miller and ask him to walk the weir with me so I can chec… | Erzähler | open_run_duration | Travel to Fenmill Rill and begin the weir check with the miller | eel-weir at Fenmill Rill | 74/70 | 18.2 s |
| 37 | "Show me the sill line first, then the ladder — if something's hunting the pool below, I'd rather learn it from the timbers than the water. … | Erzähler | open_run_duration | Begin the weir inspection with Osric | eel-weir at Fenmill Rill | 74/70 | 15.8 s |
| 38 | "What you're sealing is that I walked it and reported true — sill scoured under the near bays, bank the real worry, ladder stopped for no ca… | Erzähler | open_run_duration | Have Osric seal the weir-check slip with an honest report | eel-weir at Fenmill Rill | 74/70 | 17.6 s |
| 39 | I take the boathook off the rack and answer Osric: "I'll look at the pool from the bank with this, not wade it — the mill needs a weir, not … | Erzähler | open_run_duration | Turn in the sealed weir slip at the Guild hall, leaving the pool mystery for a prepared re… | Adventurers' Guild hall, Glassmere | 74/76 | 20.0 s |
| 40 | "I walked it myself — sill scoured under the near bays, bank slump the real worry, and the eel ladder stopped all week for no cause I can na… | Erzähler | open_run_duration | Turn in the sealed weir slip to Maren | Adventurers' Guild hall, Glassmere | 74/76 | 13.2 s |
| 41 | "Show me those three postings, Maren — I've got coin to bank and a boathook to return, but I'm listening." | Erzähler | open_run_duration | Look at the new board postings with Maren | Adventurers' Guild hall, Glassmere | 74/76 | 10.7 s |
| 42 | "The Grotto slip makes sense for me today. I'll take Glimmerdeep Grotto, level one — stamp it for me, Maren. And who's that by the door? May… | Erzähler | open_run_duration | Accept the Glimmerdeep Grotto contract and sound out the other adventurer | Adventurers' Guild hall, Glassmere | 74/76 | 14.5 s |
| 43 | "Alaric. Deal — ninety split even, crystal half each. When do we leave?" | Engine (Menü/Rückfrage) | open_run_duration | Accept Dervin's party terms for the Grotto contract | Adventurers' Guild hall, Glassmere | 74/76 | 7.1 s |
| 44 | "Then we walk — Glimmerdeep's a morning north, and I'd rather be seen in before the light fails. Lead the way, Dervin, and tell me what you … | Erzähler | open_run_duration | Set out with Dervin for the Grotto cleft | Glimmerdeep Grotto | 74/89 | 26.0 s |
| 45 | "Seen in as asked — we're going under the arch, warden." I enter the grotto with Dervin and take point along the stream passage, staff ready… | Erzähler | open_run_duration | Enter Glimmerdeep Grotto level 1 with Dervin | part 1 of level 1 | 74/91 | 14.9 s |
| 46 | "Take the un-girded one with a bolt, Dervin — I'll break the girded one's sheen." I cast a disruption of mana at Crystal Beetle A's feeding … | Erzähler | open_run_duration | Fight the two beetles with Dervin, targeting the girded one with magic | part 1 of level 1 | 74/91 | 10.2 s |
| 47 | "Plain, then — bolt and staff. Loose your bolt at the un-girded one, and I'll strike the girded one hard with my staff as it comes at us." | Erzähler | open_run_duration | Fight the beetles with basic attack and Dervin's crossbow since the disruption spell is un… | part 1 of level 1 | 74/91 | 11.0 s |
| 48 | "Now, Dervin — loose!" I swing my staff hard at Crystal Beetle A's head as it comes at us. | Erzähler | open_run_duration | Commit to the attack on the girded beetle while Dervin shoots the other | part 1 of level 1 | 74/91 | 10.4 s |
| 49 | I step in and swing my staff hard at Crystal Beetle B's head. | Erzähler | open_run_duration | Finish the surviving beetle with a basic attack | part 1 of level 1 | 74/91 | 11.2 s |
| 50 | "Four plates between two beetles — half each, as agreed." I help bind Dervin's shoulder, take my two plates, and press on up the level 1 gal… | Erzähler | open_run_duration | Loot the plates, tend Dervin, continue clearing level 1 | part 2 of level 1 | 74/93 | 11.9 s |
| 51 | "Slime it is — the level won't clear while it squats there." I keep my distance and cast Flame Lance at Quartz Ooze A. | Erzähler | open_run_duration | Clear the quartz ooze to finish level 1 | part 2 of level 1 | 74/77 | 14.3 s |
| 52 | I scoop up the quartz ooze gel and pocket it. "My call? The level's not cleared yet — let's push up along the stream into that grotto, if yo… | Erzähler | open_run_duration | Assign new level-up stat points, take the gel, and press on with Dervin | part 3 of level 1 | 74/78 | 17.1 s |
| 53 | #assign WIL 3 INT 2 | System (Befehl) | open_run_duration | Spend the 5 free points from the level-up | part 3 of level 1 | 74/78 | 3.2 s |
| 54 | "Then let's see where the water's born — I'm taking that cleft, if your boots will follow," I say, stepping toward the dark seam with Flame … | Erzähler | open_run_duration | Push past the level into the cleft with Dervin | part 4 of level 1 | 74/80 | 14.0 s |
| 55 | I back toward the cleft and whisper, "That's the Queen — our job was level one, and the deep galleries are academy business. Let's take our … | Erzähler | open_run_duration | Withdraw from the Queen's chamber without a fight | part 3 of level 1 | 74/82 | 16.6 s |
| 56 | "Bound and pocketed already," I say, patting the pouch. "Lead on down — daylight's thinning." | Erzähler | open_run_duration | Exit the dungeon with Dervin before dark | part 4 of level 1 | 74/83 | 17.3 s |
| 57 | I back away slowly onto the dry stone beside Dervin, staff lowered, and whisper, "We go — up and out, now. She's walking, not charging; let'… | Erzähler | open_run_duration | Withdraw from the Glimmer Queen without a fight and exit the grotto | part 4 of level 1 | 74/83 | 21.0 s |
| 58 | I start up the wet shelves toward the entrance, keeping Dervin's pace. "We'll weigh our words over supper — the Miller owes me a full pot, a… | Erzähler | open_run_duration | Exit the dungeon before full dark and head for the Miller's supper | part 3 of level 1 | 74/86 | 12.4 s |
| 59 | "Both, if he'll have you — the man promised me dinner whenever I pass, and a third chair keeps me honest. Let's climb out while the light ho… | Erzähler | open_run_duration | Exit the grotto with Dervin and confirm the supper invitation | Glimmerdeep Grotto | 74/89 | 11.0 s |
| 60 | I say to the warden, "A big old queen turtle down at the flooded deep end — she walked us off her water rather than fight. Level one's clear… | Erzähler | open_run_duration | Report the Queen honestly to the academy warden and let Dervin weigh in | Glimmerdeep Grotto | 74/89 | 22.0 s |
| 61 | I set off down the mill road with Dervin toward the Miller's, planning to claim that promised supper before dark. | Erzähler | open_run_duration | Travel to the Miller's house for supper with Dervin | Miller's mill | 74/93 | 16.1 s |
| 62 | I take the offered chair at the Miller's table and say, "Much obliged — and it was honest work, mostly. We'd be glad of the stew and Osric's… | Erzähler | open_run_duration | Share supper at the Miller's and catch up with Osric | Miller's mill | 74/93 | 13.5 s |
| 63 | I set down my spoon and say, "I've no wish to name it in the dark either — but I'd like a look by daylight. Come morning I'll walk the tailr… | Erzähler | open_run_duration | Agree to investigate the lit tailrace with Osric in the morning instead of wading out at n… | Miller's mill | 74/93 | 13.7 s |
| 64 | I say to Osric, "Don't touch it bare-handed — neither do I. Let's leave it be till morning, when we can see what we're looking at. Mind the … | Erzähler | open_run_duration | Hold the mystery for daylight and warn Osric's household off the glowing carcass | Miller's mill | 74/93 | 33.5 s |
| 65 | I sleep at the Miller's until first light, so I'm up and ready when Osric comes to walk the tailrace with me. | Erzähler | open_run_duration | Rest overnight and keep the morning promise to Osric | Miller's mill | 95/132 | 15.7 s |
| 66 | I crouch at the bank's edge, keeping clear of the water, and look the glowing eel over carefully in daylight — how the light sits in it, whe… | Erzähler | open_run_duration | Examine the glowing eel carcass in daylight from the bank | Miller's mill | 95/132 | 12.8 s |
| 67 | I stand and say to Osric, "Then the Queen's cracked open her spring chamber somehow — ground shell and all of it washing down into your tail… | Erzähler | open_run_duration | Report findings to Osric and propose returning to the Grotto to find the breach | Miller's mill | 95/132 | 17.5 s |
| 68 | I lead the way up the mill road toward the Grotto with Osric and Dervin, meaning to go straight to the spring chamber and find what's breach… | Erzähler | open_run_duration | Return to the Grotto with Osric and Dervin to find the breach in the spring chamber | Glimmerdeep Grotto | 95/132 | 15.8 s |
| 69 | I tell the warden plainly: "The spring chamber's clean — no shells, no leavings. But the tailrace pool below it glows from under the water, … | Erzähler | open_run_duration | Report findings to the warden and state our purpose before entering | Glimmerdeep Grotto | 95/132 | 13.5 s |
| 70 | I step through the cleft with Osric and Dervin, entering the Grotto and heading straight for the spring chamber, then follow the water to fi… | Erzähler | open_run_duration | Enter the dungeon to locate the breach below the spring chamber | part 1 of level 1 | 95/132 | 15.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): The gate watch says the Guild handles such reports; a possible contract lead for later.
- zu Zug 9 (notiert vor Zug 10): The two-copper toll attempt keeps failing oddly; entering the city went through despite the 'needs step 1' result.
- zu Zug 11 (notiert vor Zug 12): Clerk confirms no freight-raiding contract exists yet; she offered a lost-goods ledger option for the panel. Gate toll keeps failing for odd reasons.
- zu Zug 14 (notiert vor Zug 15): Registration succeeded (slip + ledger entry confirmed); the tarred crate panel stays with me with no reward available yet.
- zu Zug 15 (notiert vor Zug 16): Registration confirmed twice with slightly different descriptions (stone vs. crystal, duplicate Power F reading); coin dropped 20 copper as expected.
- zu Zug 17 (notiert vor Zug 18): Panel shows 5 offers; narrator described the dog reward as forty copper while the slip says 4 silver — possibly a translation slip. Two other contracts exceed my level.
- zu Zug 19 (notiert vor Zug 20): HUD confirms dog contract active (0/1) and only a feral dog L1 present, but the guard and the clawless, hoofless drag gouge suggest something bigger — a mismatch worth noting.
- zu Zug 20 (notiert vor Zug 21): Watchman links the creature to freight raids and hen thefts; the gouge lacks any tracks, suggesting something bigger than the L1 feral dog the contract counts.
- zu Zug 31 (notiert vor Zug 32): Contract counter shows 1/1 defeated; bite left HP at 74/80.
- zu Zug 34 (notiert vor Zug 35): Maren flagged a strange creature near the ford waters — possibly the same one Osric and I are watching for at the willow patch.
- zu Zug 36 (notiert vor Zug 37): Quest travel marked done; miller's husband Osric leads the walk. Eels stopped running the ladder all week — same creature pattern as the willow-patch mysteries.
- zu Zug 44 (notiert vor Zug 45): Narrator had a repeated text flaw and earlier wrongly logged us as entered; engine corrects with NOT ARRIVED, so I explicitly state entry.
- zu Zug 45 (notiert vor Zug 46): Narrator text flaws continue but engine results are authoritative; entered level 1 confirmed at 16:39, two beetles active.
- zu Zug 46 (notiert vor Zug 47): Alaric lacks any spell to strip a beetle's mana gird; fighting conventionally per Dervin's suggestion.
- zu Zug 47 (notiert vor Zug 48): Narrator repeatedly resolves setup without an engine roll; restating the strike to force a result.
- zu Zug 49 (notiert vor Zug 50): Narrator again resolved my staff swing as a spell bolt and let Dervin finish B, while the engine credited my basic attack to B and Dervin's 125 to A's defeat — texts swapped the two beetles.
- zu Zug 50 (notiert vor Zug 51): Engine confirmed both beetle kills and the loot split of 2 plates each; HP 74, MP 93.
- zu Zug 52 (notiert vor Zug 53): Engine refused the gel pickup as 'already held' twice — the narrator then confirmed taking it; treat the pouch as holding it.
- zu Zug 54 (notiert vor Zug 55): The Queen is a MEDIUM boss with 145 HP — far beyond our contract's scope; Dervin seems to agree it's academy business.
- zu Zug 69 (notiert vor Zug 70): The warden says the deep passage seal at the Queen's bar is still intact — the breach is not through there.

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
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 20× keine gültige JSON-Entscheidung (Züge 9, 20, 21, 22, 24, 25, 31, 32, 34, 38, 39, 40, 43, 49, 52, 54, 55, 56, 57, 66)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 115): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 1, travel_time 2, thread_change 10, regard_evidence 7, scene_context 5, guild_canon_price 1, knowledge_source 2, anchor_first_contact 2, engine_owned_memory 2, schema 10, standpoint_evidence 1, world_rule 8, attack_commitment 1, engine_owned_fact 2, quest_dependency 1, guild_payout 1, thread_source 1, party_decision 1, pc_inventory 1, engine_booked 1, place 1, arrival_evidence 1, dungeon_way 2, dungeon_sight 1, plan_evidence 1, time_authority 3, regard_value 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 20/70 Erstantworten ungültig (28.6 %); 20 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 68 | 4 | 1.1 s | 2.2 s | 14435 | 12544 | 120 | 69 | stop 68 | 0 |
| narrator | 61 | 0 | 4.5 s | 6.3 s | 13872 | 768 | 582 | 76 | stop 61 | 0 |
| extract | 64 | 3 | 4.1 s | 11.8 s | 16388 | 13312 | 649 | 268 | stop 64 | 0 |
| board | 2 | 1 | 10.2 s | 13.0 s | 4297 | 1664 | 1763 | 207 | stop 2 | 0 |
| other | 1 | 0 | 0.6 s | 0.6 s | 301 | 0 | 73 | 44 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 24:46 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.5 s) | 0:25 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 16:11 min — Median 13.6 s, p90 22.1 s, max 33.5 s |
| 70 Züge, Spieler-Entscheidung | 1:56 min — Median 1.2 s, 20 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:25 min / 0:20 min / 5:08 min / 5:38 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 15.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:21 min, 80 Züge ≈ 20:42 min (ohne Einrichtung) |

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

Abgedeckt: 18/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, desk_handler, agreement_npc_only, agreement_unbound, anchor_changed, anchor_refused_mood, anchor_on_card, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 0. Zum Review: 8 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
