# Avereth Live-Test 20261202-015342Z-npc_pulse_test

## Kurzfassung

- **Laufprofil:** npc-sociable; Startklasse Warrior, Schwerpunkt npc. Freie Entscheidungen innerhalb des Schwerpunkts, keine Fixture.
- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: remote completion unknown (HTTP 502). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht, optional: guild_registered ✔, quest_completed ✔, inside_dungeon –
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.quick_slash) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** npc_pulse_test („Natural adventurer life — people, agreements, personalities and a living world (NPC E2/E3, PULSE A/C/B)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:18551, Temperatur 0.8), Stil: warm, curious and sociable: you seek out people, ask about their work and lives and follow up on it later; you readily offer help or ask capable people to come along, and accept a refusal gracefully; you still judge people by how they act and keep your guard up with anyone who threatens you
- **Züge:** 34 · **Dauer:** 11:43 min · **LLM-Aufrufe der Engine/des Erzählers:** 97
- **Beobachtete Abdeckung:** 5 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.282 |
| Git | 920d1d7b8e4e (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/openrouter.mjs |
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
| Kampagne | Chat „Avereth Live 20261202-015342Z-npc_pulse_test“, Seed 7 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| guild_registered | optional | ✔ | 7 | 13 |  |
| quest_completed | optional | ✔ | 19 | 38 |  |
| inside_dungeon | optional | – |  |  |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Begin character creation as a Warrior | public roadside verge outside Glassmere | 80/60 | 2.7 s |
| 2 | I choose Heavy Slash and Quick Slash as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Complete character creation with two Warrior skills | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk through the gates of Glassmere and head for the Adventurers' Guild to register as a member. | Erzähler | guild_registered | Enter town and find the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 9.8 s |
| 4 | I sign the ledger and pay the two silver registration fee. | Erzähler | guild_registered | Register at the Guild | Adventurers' Guild hall, Glassmere | 85/60 | 12.6 s |
| 5 | I go to the notice board and read the green-stamped novice slips to see what contracts are offered. | Erzähler | quest_completed | Browse novice contracts at the Guild board | Adventurers' Guild hall, Glassmere | 85/60 | 28.1 s |
| 6 | I take the Reed Viper slip to the clerk and ask her to register it for me. | Erzähler | quest_completed | Accept the novice viper cull contract | Adventurers' Guild hall, Glassmere | 85/60 | 9.0 s |
| 7 | "I did pay and the stone read me as Rank F — there must be a missed page. Let's sort it here and now: I'll pay the two silver and sign again… | Erzähler | quest_completed | Fix missing guild registration, then accept viper contract | Adventurers' Guild hall, Glassmere | 85/60 | 11.8 s |
| 8 | "Thanks for sorting that out — before I head off, anything I should know about the Swanway reed-cutters or the ford?" Then I take the stampe… | Erzähler | quest_completed | Get local tips, then travel south to the ford for the viper hunt | Swanway Ford reedbeds | 85/60 | 22.7 s |
| 9 | I follow the cutter's track upstream to the reed-cutters' camp, greet them, and say I've come for the viper contract — asking where the vipe… | Erzähler | quest_completed | Get local tips at the camp before hunting the viper | Swanway Ford reedbeds | 85/60 | 17.9 s |
| 10 | I follow the scalloped track into the reedbeds on foot, hunting for the viper — moving carefully and not grabbing at reeds with a bare hand. | Erzähler | quest_completed | Hunt the reed viper in the reedbeds | Swanway Ford reedbeds | 85/60 | 13.4 s |
| 11 | I work along the river's edge to a fresh stretch of reeds and search again for the viper, watching for basking spots and fresh drag-marks. | Erzähler | quest_completed | Retry the viper hunt in a different stretch of reeds | Swanway Ford reedbeds | 85/60 | 10.3 s |
| 12 | I stake out the half-sunk punt from a distance, watching it and the water's edge quietly as the afternoon cools, hoping the viper comes to b… | Erzähler | quest_completed | Ambush the viper at the basking spot | Swanway Ford reedbeds | 85/60 | 10.3 s |
| 13 | I burst from cover and strike at the basking viper on the punt with my sword before it can react. | Erzähler | quest_completed | Ambush the basking viper with a surprise sword strike | Swanway Ford reedbeds | 85/60 | 9.9 s |
| 14 | I charge the fifteen paces to the hull and strike at the viper coiled in its shadow. | Erzähler | quest_completed | Close to melee range and attack the viper | Swanway Ford reedbeds | 85/60 | 9.0 s |
| 15 | I advance the fifteen paces along the bank toward the viper at the hull, moving to engaged range without attacking yet. | Erzähler | quest_completed | Close to melee range with a movement declaration | Swanway Ford reedbeds | 85/60 | 8.6 s |
| 16 | I strike at the viper's raised head with my sword now that we are at engaged range. | Erzähler | quest_completed | Attack the viper at melee range | Swanway Ford reedbeds | 84/60 | 7.7 s |
| 17 | With the viper down and the quest marked READY, I head back through the reeds toward the reed-cutters' camp upstream to say hello and see if… | Erzähler | quest_completed | Turn in the viper contract and greet the reed-cutters | reed-cutters' camp | 84/60 | 19.2 s |
| 18 | I thank them for the bowl and eat a few spoonfuls. "A fair evening's work — the viper's done and the contract's sealed. What do you call eac… | Erzähler | open_run_duration | Talk with the reed-cutters over supper before turning the contract in | reed-cutters' camp | 84/60 | 11.1 s |
| 19 | I accept: "I'll come cut reed with you on the next dry day, Denner — I'll hold you to the day's wage and supper." Then I set down the bowl, … | Erzähler | quest_completed | Accept the reed-cutting offer and return to the Guild to turn in the contract | Adventurers' Guild hall, Glassmere | 84/60 | 28.7 s |
| 20 | #assign STR 2 VIT 2 WIL 1 | System (Befehl) | quest_completed | Spend the 5 free stat points on a warrior build | Adventurers' Guild hall, Glassmere | 84/60 | 2.8 s |
| 21 | I count the coin into my purse, thank the clerk, and ask if there's anything on the board a Level-2 adventurer with a sword could pick up fo… | Erzähler | open_run_duration | Check for a new contract for tomorrow | Adventurers' Guild hall, Glassmere | 84/60 | 11.2 s |
| 22 | I take the Fellridge wolf pack contract off the green-stamped board and tell the clerk, "The wolf cull for the morning — mark me down for it… | Erzähler | open_run_duration | Accept the Fellridge wolf cull contract and clarify its pay | Adventurers' Guild hall, Glassmere | 84/60 | 12.9 s |
| 23 | The wolf cull is marked and it's evening. I ask the clerk, "Where does the Fellridge road leave town, and is there a cheap bed near the Guil… | Erzähler | open_run_duration | Prepare for tomorrow's wolf cull: road directions and lodging for the night | Adventurers' Guild hall, Glassmere | 84/60 | 17.8 s |
| 24 | I cross the lane to the Saddle Rest and pay two coppers for a box bed, then ask Marla for one of her close-of-fire bowls. | Erzähler | open_run_duration | Get lodging and supper before sleeping for the morning wolf cull | The Saddle Rest | 84/60 | 32.4 s |
| 25 | "Marla, the box bed at two copper and supper — I'll drop two coppers in the jar for the bowl. That settles both, yes?" | Erzähler | open_run_duration | Establish binding offer and pay for bed and supper | The Saddle Rest | 84/60 | 13.0 s |
| 26 | #pay dec.pay.t24.2 | System (Befehl) | open_run_duration | Pay Marla for the supper bowl via the payment card | The Saddle Rest | 84/60 | 2.8 s |
| 27 | I eat the bowl of barley and mutton with the bread and cheese, then go up to the third box and sleep until morning. | Erzähler | open_run_duration | Supper is paid; rest for the morning wolf cull | The Saddle Rest | 100/64 | 10.9 s |
| 28 | I take the bread and the heel of cheese, then tell Marla, "Thanks, Marla — off to the Fellridge wolf cull. I'll pass word through the reeds … | Erzähler | open_run_duration | Take breakfast and travel to the Fellridge wolf cull | Fellridge Ridge upland woods | 100/64 | 10.7 s |
| 29 | I keep to the sheep-track, moving quietly and watching for wolf sign — tracks, scat, or carcasses — as I work uphill into the wood. | Erzähler | open_run_duration | Hunt for the wolf pack | Fellridge Ridge upland woods | 100/64 | 12.4 s |
| 30 | I note the fresh prints and follow the single line of tracks that uses the sheep-track, sword drawn, moving uphill quietly and watching ahea… | Erzähler | open_run_duration | Track the wolf pack uphill toward the crest | Fellridge Ridge upland woods | 100/64 | 11.8 s |
| 31 | I take the corridor of fern, following the fresh prints northeast along the ridge flank, sword ready and moving quietly. | Erzähler | open_run_duration | Follow the freshest wolf trail into the fern corridor | Fellridge Ridge upland woods | 100/64 | 11.9 s |
| 32 | I take cover behind the leaning oak, sword ready, and wait quietly downwind of the scraped bed, watching the flat for the wolves' return. | Erzähler | open_run_duration | Ambush the wolves at their lying-up place | Fellridge Ridge upland woods | 100/64 | 19.9 s |
| 33 | I rise from behind the oak and charge the wolf with my sword, striking before it can close the distance. | Erzähler | open_run_duration | Attack Ridge Wolf A now while it hesitates | Fellridge Ridge upland woods | 100/64 | 14.8 s |
| 34 | I close the thirty paces steadily, sword up and shield-side forward, ready to meet the wolf when it comes in. | Erzähler | open_run_duration | Engage Ridge Wolf A in melee | Fellridge Ridge upland woods | 100/64 | 11.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 6 (notiert vor Zug 7): Clerk claims no registration exists despite earlier payment and measuring stone reading.
- zu Zug 9 (notiert vor Zug 10): The camp is unreachable on foot — no bank path; would need a boat or a local guide.
- zu Zug 14 (notiert vor Zug 15): Basic Attack cannot reach MEDIUM range; moving to ENGAGED seems required before striking.
- zu Zug 17 (notiert vor Zug 18): They fed me and the broad man asked me to report anything worth work I hear of on my way through the reeds.
- zu Zug 18 (notiert vor Zug 19): Denner's paid reed-cutting work on the next dry day is a promise to keep; the splash upstream is worth watching on the way back.
- zu Zug 19 (notiert vor Zug 20): Contract paid out and levelled to 2; reed-cutting promise with Denner pending a dry day.
- zu Zug 21 (notiert vor Zug 22): Clerk was unhelpful about the board despite having directed me to it before; lost-dog notice sits oddly among the green-stamped work.
- zu Zug 24 (notiert vor Zug 25): Engine refused the bed purchase despite narration showing Marla taking the coppers — no binding total was recorded.
- zu Zug 29 (notiert vor Zug 30): Narrator counts six distinct wolf sets while the contract says 4 kills total — pack may exceed the quota.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t16 | 16 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Reed Viper at the Swanway Ford** — active (Zug 7) → completed (Zug 19), READY
  - Aufgabe: Kill 1 reed viper at Swanway Ford reedbeds. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 reed viper killed at Swanway Ford reedbeds.
- **Cull the Fellridge Wolf Pack** — active (Zug 22)
  - Aufgabe: Kill 4 ridge wolf at Fellridge Ridge upland woods. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 ridge wolf killed at Fellridge Ridge upland woods.

## Auffälligkeiten

- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 24, Nachricht 48 (extraction_repaired): the extractor's first answer needed a repair
- Zug 28, Nachricht 56 (extraction_repaired): the extractor's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 8× keine gültige JSON-Entscheidung (Züge 7, 8, 9, 12, 13, 14, 28, 32)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, no_go 2, scene_context 3, schema 4, standpoint_evidence 3, engine_owned_fact 1, guild_quest_detail 1, anchor_scope 1, anchor_absent 1, world_rule 1, engine_recovery 1, time_authority 2, attack_commitment 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 8/35 Erstantworten ungültig (22.9 %); 8 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 33 | 3 | 1.1 s | 3.9 s | 14042 | 12544 | 150 | 63 | stop 33 | 0 |
| narrator | 30 | 0 | 3.8 s | 4.9 s | 12678 | 8960 | 503 | 86 | stop 30 | 0 |
| extract | 32 | 2 | 2.8 s | 6.3 s | 15775 | 13312 | 414 | 149 | stop 32 | 0 |
| board | 2 | 1 | 9.4 s | 11.9 s | 4274 | 1664 | 1764 | 195 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 11:43 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 10.5 s) | 0:24 min |
| 34 Züge, Spiel (Senden bis HUD nach der Extraktion) | 7:22 min — Median 11.6 s, p90 22.7 s, max 32.4 s |
| 34 Züge, Spieler-Entscheidung | 0:54 min — Median 1.2 s, 9 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:05 min / 0:19 min / 2:15 min / 2:09 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:44 min, 80 Züge ≈ 19:28 min (ohne Einrichtung) |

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

Abgedeckt: 12/28 Testziele; **nicht abgedeckt:** npc_return_met, npc_met_refused, arrival_cards, desk_handler, shared_travel, agreement_taken_up, agreement_settled, agreement_npc_only, agreement_unbound, agreement_on_card, anchor_changed, anchor_refused_first_contact, anchor_refused_mood, pulse_dungeon, pulse_interrupt, pulse_wanderer.
Regelverletzungen (automatisch): 1 (agreement_pc_without_presence). Zum Review: 7 Stellen.
Details, Tabellen und Originalstellen: [npc-pulse.md](npc-pulse.md), vollständig in npc-pulse.json.
