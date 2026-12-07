# Avereth Live-Test 20261207-143140Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.clear_glimmerdeep_grotto_outer_level_1)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a resourceful scout who remembers names, keeps a budget and prefers to see the ground before committing.
- **Züge:** 80 · **Dauer:** 25:46 min · **LLM-Aufrufe der Engine/des Erzählers:** 182
- **Beobachtete Abdeckung:** 9 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 14
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 851f62782682 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8134, Start 12.6 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A0-19014/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A0-19014/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 40 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-143140Z-roadside_livelihood“, Seed 19014 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue class in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I pick Razor Cut and Evasive Step as my two Rogue starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal starter skills | public roadside verge outside Glassmere | 80/60 | 2.7 s |
| 3 | I walk into Glassmere and head for the local Adventurers' Guild hall, looking for the contract board and someone to talk to about work. | Erzähler | open_run_duration | Enter town and reach the Guild to find first work | Adventurers' Guild hall, Glassmere | 80/60 | 39.1 s |
| 4 | "Just here for the board, thanks. Anything I should know before taking a contract as a new F-rank?" I walk over to read the contract board. | Erzähler | open_run_duration | Check the board and ask the clerk about novice work | Adventurers' Guild hall, Glassmere | 80/60 | 15.7 s |
| 5 | I take the wolf cull notice off the board and bring it to the clerk. "I'll take the hedge-row wolf contract — one wolf north of the fields. … | Erzähler | open_run_duration | Accept the novice wolf contract and confirm proof requirements | Adventurers' Guild hall, Glassmere | 80/60 | 15.0 s |
| 6 | "Yes — register me." I put two silver on the counter and sign the ledger. | Erzähler | open_run_duration | Pay the two silver registration fee and join the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 22.3 s |
| 7 | I take the sealed wolf slip and confirm with the clerk that the contract is now ACTIVE under my name, then head out the north gate toward th… | Erzähler | open_run_duration | Accept the wolf contract and travel north to the fields | hedge rows and fallow strip north of Glassmere's fields | 80/60 | 17.7 s |
| 8 | I draw my blade, circle to the wolf's flank, and strike with Razor Cut at its hind leg. | Engine (Menü/Rückfrage) | open_run_duration | Fight the contract wolf using my Rogue skill | hedge rows and fallow strip north of Glassmere's fields | 80/60 | 4.3 s |
| 9 | I charge straight at the wolf to close to ENGAGED, then strike with Razor Cut at its hind leg. | Engine (Menü/Rückfrage) | open_run_duration | Close the distance and attack the contract wolf | hedge rows and fallow strip north of Glassmere's fields | 80/60 | 3.5 s |
| 10 | I sprint straight at the wolf to close the distance, and once I'm inside ENGAGED range I strike with Razor Cut at its hind leg. | Engine (Menü/Rückfrage) | open_run_duration | Close to ENGAGED and attack the contract wolf | hedge rows and fallow strip north of Glassmere's fields | 80/60 | 4.0 s |
| 11 | I move toward the wolf to close into ENGAGED range. | Erzähler | open_run_duration | Close to ENGAGED so Razor Cut can reach | hedge rows and fallow strip north of Glassmere's fields | 80/60 | 12.5 s |
| 12 | I strike with Razor Cut at the wolf's hind leg. | Erzähler | open_run_duration | Attack the contract wolf now that it is ENGAGED | hedge rows and fallow strip north of Glassmere's fields | 74/60 | 15.7 s |
| 13 | I gather the pelt and fang and head back south to the Guild hall at Glassmere to turn in the completed wolf contract. | Erzähler | open_run_duration | Return to the Guild hall and turn in the READY wolf contract | Adventurers' Guild hall, Glassmere | 74/60 | 23.8 s |
| 14 | #assign DEX 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend level-up stat points as a nimble scout | Adventurers' Guild hall, Glassmere | 74/60 | 2.7 s |
| 15 | #assign AGI 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend the five stat points as a nimble scout using the correct stat names | Adventurers' Guild hall, Glassmere | 74/60 | 2.8 s |
| 16 | I ask the clerk if the Guild has a healer or salve for a wolf bite, since my arm wound is stiffening. | Erzähler | open_run_duration | Tend the stiffening arm wound before taking new work | Adventurers' Guild hall, Glassmere | 74/60 | 18.5 s |
| 17 | I take the pot and pay the two silver for the salve. | Erzähler | open_run_duration | Buy the clerk's salve for the arm wound | Adventurers' Guild hall, Glassmere | 74/60 | 15.7 s |
| 18 | I wipe my hands, thank the clerk, and go over to the notice board to look for a new contract I can take. | Erzähler | open_run_duration | Find the next worthwhile job on the Guild board | Adventurers' Guild hall, Glassmere | 74/60 | 14.1 s |
| 19 | I take the Drowned Ford Marker notice to the clerk and ask to accept the contract. | Erzähler | open_run_duration | Accept the level-2 scouting contract that suits me | Adventurers' Guild hall, Glassmere | 74/60 | 13.2 s |
| 20 | I set out east along the river road toward Kestrel Ford to find the leaning marker stone. | Erzähler | open_run_duration | Travel for the active drovers' contract | Kestrel Ford | 74/63 | 53.2 s |
| 21 | "I'll take the ferry across — two copper, right? Here." I hold out the two coppers and step toward the boat. | Erzähler | open_run_duration | Pay the ferryman and cross to the far bank to find the marker stone | Kestrel Ford | 74/63 | 30.2 s |
| 22 | Noting the quest shows REACH Kestrel Ford as done, I decide to cross anyway for the drovers' errand: I hand the ferryman the two coppers and… | Erzähler | open_run_duration | Pay the confirmed 2 cp toll and cross to the far bank | Far landing at Kestrel Ford | 74/64 | 21.6 s |
| 23 | I thank the ferryman and walk up the shingle past the willow clump to the leaning marker stone, then inspect the notched depth marks closely… | Erzähler | open_run_duration | Inspect the drowned ford marker for the quest | Far landing at Kestrel Ford | 74/64 | 12.7 s |
| 24 | I copy the notch readings and the stone's new lean into my notebook, then check my quest panel to see what the contract wants next. | Erzähler | open_run_duration | Record the marker evidence for the Guild contract | Far landing at Kestrel Ford | 74/64 | 18.5 s |
| 25 | The contract is READY and the tracks lead away, so I head back down to the landing, pay the ferryman two coppers for the return crossing, an… | Erzähler | open_run_duration | Return to Glassmere and turn in the READY drovers' contract | Far landing at Kestrel Ford | 74/64 | 16.7 s |
| 26 | #pay dec.pay.t20.1 | System (Befehl) | open_run_duration | Pay the ferryman's 2 cp return toll, then cross back | Far landing at Kestrel Ford | 74/64 | 2.7 s |
| 27 | Now that the toll is paid, I board the ferry, cross back, and once across follow the river road west to Glassmere. | Erzähler | open_run_duration | Cross back and travel toward Glassmere to turn in the READY contract | Glassmere | 74/76 | 37.0 s |
| 28 | I join the queue, pass through the gate, and head for the Glassmere Guild hall to turn in the completed drovers' contract. | Erzähler | open_run_duration | Enter Glassmere and turn in the READY contract at the Guild | Adventurers' Guild hall, Glassmere | 74/76 | 32.9 s |
| 29 | "The stone's leaning worse since herding season — water's cutting at the far foot. Notches read shallower than the old marks." I level up fi… | Erzähler | open_run_duration | Report the ford findings to the clerk and spend level-up points | Adventurers' Guild hall, Glassmere | 74/76 | 18.3 s |
| 30 | "Thanks — the goblin clearance at Kestrel Ford sounds worth a look. What does that contract pay, and what does the board say about numbers a… | Erzähler | open_run_duration | Ask the clerk about the Goblin clearance contract before committing | Adventurers' Guild hall, Glassmere | 74/76 | 18.0 s |
| 31 | "The goblins are above my rank — I'll think on it overnight. What about the Glimmerdeep Grotto contract? The board says academy-gated; how d… | Erzähler | open_run_duration | Ask the clerk about the Glimmerdeep Grotto contract before committing | Adventurers' Guild hall, Glassmere | 74/76 | 23.7 s |
| 32 | "The grotto sounds right for me. I'll take the Glimmerdeep Grotto contract — sign it out now." And first, if the ones at the map table are t… | Erzähler | open_run_duration | Accept the Glimmerdeep Grotto contract and gather veteran intel | Adventurers' Guild hall, Glassmere | 74/76 | 33.9 s |
| 33 | I thank the two veterans for the advice, then head to the Lens and Ladle for supper and a bed — I'll want an early start and daylight at the… | Erzähler | open_run_duration | Get lodging and rest before an early start to the grotto | the Lens and Ladle | 74/76 | 19.1 s |
| 34 | "A mug of ale with the stew and bread, and the bed for the night — how much all told?" | Erzähler | open_run_duration | Buy supper and lodging, naming the exact items | the Lens and Ladle | 74/76 | 22.0 s |
| 35 | I hand the innkeeper the five coppers for the stew, bread, ale, cheese and bed, then go up to the second door and sleep until morning. | Erzähler | open_run_duration | Pay the confirmed total and rest overnight before the grotto run | Room behind the second door upstairs | 90/76 | 51.2 s |
| 36 | I pay the innkeeper the remaining three coppers for the supper and ale I had, then head for the north cleft toward Glimmerdeep Grotto with t… | Erzähler | open_run_duration | Settle the food bill, then set out for the grotto with lantern oil | Glimmerdeep Grotto | 90/76 | 28.2 s |
| 37 | I leave the three coppers with the girl for Mag to collect when she's back, noting the debt is settled with her, then light my lantern and e… | Erzähler | open_run_duration | Settle the food debt, then enter the grotto | part 1 of level 1 | 90/76 | 19.4 s |
| 38 | I draw my blade and strike the nearest beetle while the others are still feeding. | Erzähler | open_run_duration | Open the fight on the closest beetle | part 1 of level 1 | 90/76 | 15.0 s |
| 39 | I wade through the ankle-deep water toward the nearest beetle to bring it into blade range. | Erzähler | open_run_duration | Close the distance to attack the beetle | part 1 of level 1 | 90/76 | 12.3 s |
| 40 | I strike at the engaged beetle with my blade, aiming for the seam in its carapace. | Erzähler | open_run_duration | Attack Beetle A now in blade range | part 1 of level 1 | 59/76 | 12.4 s |
| 41 | I use Evasive Step to back a band away from the beetles, then strike at the wounded Beetle A if it follows into range. | Engine (Menü/Rückfrage) | open_run_duration | Break the ring and finish the wounded beetle | part 1 of level 1 | 59/76 | 5.7 s |
| 42 | I use Evasive Step to back a band away, then Razor Cut at the wounded Beetle A if it follows into range. | Engine (Menü/Rückfrage) | open_run_duration | Answer the System clarify: Razor Cut for the follow-up strike | part 1 of level 1 | 59/76 | 4.1 s |
| 43 | I attack the wounded Beetle A with a Basic Attack while it's engaged. | Erzähler | open_run_duration | Finish the wounded beetle with a basic attack | part 1 of level 1 | 39/76 | 9.6 s |
| 44 | I use Evasive Step to back a band away from the beetles, then attack Crystal Beetle B with a Basic Attack if it follows into range. | Engine (Menü/Rückfrage) | open_run_duration | Finish Beetle B while retreat keeps the other two out of range | part 1 of level 1 | 39/76 | 4.4 s |
| 45 | I use my whole turn to flee the beetles, sprinting back toward the tunnel entrance. | Erzähler | open_run_duration | Break off the fight — HP 39 and three beetles still biting | part 1 of level 1 | 39/76 | 17.4 s |
| 46 | #assign WIL 2 VIT 2 STA 1 | System (Befehl) | open_run_duration | Spend level-up points on survivability, then exit the grotto and recover | part 1 of level 1 | 39/76 | 3.1 s |
| 47 | #assign WIL 2 VIT 2 AGI 1 | System (Befehl) | open_run_duration | Spend the 5 level-up points on survivability, then leave the grotto to recover | part 1 of level 1 | 39/76 | 3.1 s |
| 48 | #assign VIT 2 WIL 2 PER 1 | System (Befehl) | open_run_duration | Spend remaining level-up points, then leave the grotto to recover | part 1 of level 1 | 39/76 | 2.9 s |
| 49 | I make my way out of the Glimmerdeep Grotto to town, keeping an eye out for any beetles near the exit but not engaging. | Erzähler | open_run_duration | Exit the dungeon to recover HP | Glassmere | 39/83 | 13.6 s |
| 50 | I head to the Lens and Ladle, find the innkeeper, and ask for a room for the day to rest and get my wounds seen to. | Erzähler | open_run_duration | Recover HP by lodging | the Lens and Ladle | 39/84 | 20.6 s |
| 51 | I agree to the seven coppers, hand them over, and take the day-bed with the wound binding and stew. | Erzähler | open_run_duration | Pay 7 cp for the confirmed day-bed, wound binding and stew | the Lens and Ladle | 39/84 | 13.2 s |
| 52 | I hand the innkeeper seven coppers and take the day-bed, the binding and the stew. | Erzähler | open_run_duration | Buy the confirmed 7 cp day-bed, wound binding and stew, then rest to recover HP | the Lens and Ladle | 39/84 | 10.3 s |
| 53 | Since the room is already paid: I offer the innkeeper seven coppers for just Mag's cousin's binding and the stew. | Engine (Menü/Rückfrage) | open_run_duration | Buy wound binding and stew without paying for the room again | the Lens and Ladle | 39/84 | 5.5 s |
| 54 | I tell her the room is already paid, and ask her price for just the binding and the stew, in coppers. | Erzähler | open_run_duration | Get a named price for the remaining goods, then buy | the Lens and Ladle | 39/84 | 14.7 s |
| 55 | I take her offer: I hand her five coppers for the binding and the stew, and go lie in my paid bed upstairs. | Erzähler | open_run_duration | Buy the confirmed 5 cp binding and stew, then rest | Room behind the second door upstairs | 39/85 | 21.0 s |
| 56 | I lie in the bed and sleep until morning. | Erzähler | open_run_duration | Recover HP by sleeping until morning | Room behind the second door upstairs | 115/92 | 16.1 s |
| 57 | I go down to the Guild hall and find the clerk, asking to be pointed to those who've been in the Glimmerdeep Grotto at the map table. | Erzähler | open_run_duration | Listen to grotto veterans before attempting the contract | Adventurers' Guild hall, Glassmere | 115/92 | 26.5 s |
| 58 | I introduce myself to Torvet and ask what she can tell me about the stream chamber and the slime under the shelf — what to watch for and whe… | Erzähler | open_run_duration | Gather grotto intelligence from Torvet before attempting the contract | Adventurers' Guild hall, Glassmere | 115/92 | 20.3 s |
| 59 | I thank Torvet and the crossbow man, then head out of the city on the north road for the Glimmerdeep Grotto. | Erzähler | open_run_duration | Travel to the Grotto to attempt the outer-level contract with Torvet's advice | Glimmerdeep Grotto | 115/92 | 15.6 s |
| 60 | I enter the Glimmerdeep Grotto, keeping to the near-wall gravel as Torvet advised. | Erzähler | open_run_duration | Enter the dungeon and start the outer-level clear | part 1 of level 1 | 115/92 | 13.1 s |
| 61 | I stay on the near-wall gravel and attack the nearest beetle with my blade, keeping clear of the wet stone. | Engine (Menü/Rückfrage) | open_run_duration | Start clearing the stream chamber beetles | part 1 of level 1 | 115/92 | 4.7 s |
| 62 | I move along the gravel shelf toward the beetle near the wall and attack that crystal beetle with my blade. | Engine (Menü/Rückfrage) | open_run_duration | Clear the level 1 beetles for the contract | part 1 of level 1 | 115/92 | 8.6 s |
| 63 | I step to the edge of the gravel shelf by the pool and wait for the beetles to notice me, blade ready. | Erzähler | open_run_duration | Trigger the combat scene so the beetles become targetable | part 1 of level 1 | 115/92 | 20.9 s |
| 64 | I strike the boldest beetle at the gravel's edge with my blade. | Engine (Menü/Rückfrage) | open_run_duration | Engage the now-active beetle combat | part 1 of level 1 | 115/92 | 4.7 s |
| 65 | I strike the lead beetle as it comes onto the gravel, blade ready. | Engine (Menü/Rückfrage) | open_run_duration | Engage the beetle wedge in combat | part 1 of level 1 | 115/92 | 4.6 s |
| 66 | #help | System (Befehl) | open_run_duration | Find how to enter or target combat in an active scene | part 1 of level 1 | 115/92 | 3.4 s |
| 67 | #combat | System (Befehl) | open_run_duration | Audit the active encounter to learn how targets are named | part 1 of level 1 | 115/92 | 3.0 s |
| 68 | I charge the three crystal beetles and attack them with my blade, committing to the fight. | Engine (Menü/Rückfrage) | open_run_duration | Turn the inactive scene into real combat by a hostile commitment | part 1 of level 1 | 115/92 | 5.9 s |
| 69 | Basic Attack. I strike the lead crystal beetle with my blade. | Engine (Menü/Rückfrage) | open_run_duration | Commit hostile attack using Basic Attack on the lead beetle | part 1 of level 1 | 115/92 | 4.7 s |
| 70 | Basic Attack — I attack the nearest crystal beetle with my blade. | Engine (Menü/Rückfrage) | open_run_duration | Commit hostile attack on a valid beetle target | part 1 of level 1 | 115/92 | 4.1 s |
| 71 | #combat | System (Befehl) | open_run_duration | Re-audit the inactive encounter to see why no beetle is targetable | part 1 of level 1 | 115/92 | 3.3 s |
| 72 | I draw steel and hurl myself at the three crystal beetles, cutting at the closest one with my blade. | Engine (Menü/Rückfrage) | open_run_duration | Re-engage the lapsed beetle encounter by a committed hostile strike | part 1 of level 1 | 115/92 | 7.7 s |
| 73 | I back away from the beetles and take the exit out to Glimmerdeep Grotto. | Erzähler | open_run_duration | Withdraw from the stalled inactive encounter and re-enter to reset the scene | Glimmerdeep Grotto | 115/92 | 15.1 s |
| 74 | I enter Glimmerdeep Grotto and, once inside, immediately commit a Basic Attack on the first beetle I see. | Erzähler | open_run_duration | Re-enter the dungeon and engage the beetles before the scene can lapse | part 1 of level 1 | 115/92 | 22.1 s |
| 75 | Basic Attack — I strike the wounded nearest beetle again before it can recover. | Engine (Menü/Rückfrage) | open_run_duration | Continue the now-active combat to clear the contract | part 1 of level 1 | 115/92 | 5.2 s |
| 76 | Basic Attack — I strike the nearest crystal beetle at the wall side, the one I just wounded. | Engine (Menü/Rückfrage) | open_run_duration | Continue the active combat before the scene can lapse again | part 1 of level 1 | 115/92 | 6.0 s |
| 77 | #combat | System (Befehl) | open_run_duration | Re-audit why no beetle is targetable despite the narrator showing a landed strike | part 1 of level 1 | 115/92 | 3.3 s |
| 78 | I charge back into the crystal cavern and strike the nearest crystal beetle with my blade. | Engine (Menü/Rückfrage) | open_run_duration | Recommit hostility to wake the lapsed beetle scene | part 1 of level 1 | 115/92 | 6.1 s |
| 79 | Basic Attack — I strike the nearest crystal beetle. | Engine (Menü/Rückfrage) | open_run_duration | Name the skill explicitly to wake the lapsed combat scene | part 1 of level 1 | 115/92 | 4.3 s |
| 80 | I use Basic Attack on the nearest crystal beetle in the crystal cavern. | Engine (Menü/Rückfrage) | open_run_duration | Wake the lapsed combat scene and clear the contract | part 1 of level 1 | 115/92 | 5.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): Combat panel confirms Wolf A at 23/23 HP, MEDIUM, and it is aware of me.
- zu Zug 8 (notiert vor Zug 9): System refused Razor Cut from SHORT; must move into ENGAGED first.
- zu Zug 9 (notiert vor Zug 10): System says no declared movement brought the wolf into range; trying to declare the sprint explicitly.
- zu Zug 11 (notiert vor Zug 12): Movement worked when phrased plainly; wolf now ENGAGED and lunging.
- zu Zug 13 (notiert vor Zug 14): Level 2, 5 free stat points; wolf arm wound stiffening — may need care or healing.
- zu Zug 14 (notiert vor Zug 15): Stat is AGI, not DEX; arm wound stiffening — should seek care or salve afterwards.
- zu Zug 15 (notiert vor Zug 16): Wallet confirmed at 6 Silver. Stat points fully assigned (AGI 8, WIL 7, INT 6).
- zu Zug 17 (notiert vor Zug 18): Salve bought (2 silver, coin 40 copper) and applied at the pump; arm wound treated. A tinker's commotion outside passed; noting it only.
- zu Zug 20 (notiert vor Zug 21): Engine flags the ferry as 'not a binding offer' despite the ferryman stating two copper, so I confirm acceptance and payment explicitly.
- zu Zug 22 (notiert vor Zug 23): Crossing bought for 2 cp (coin 38); arrived at far landing. Ferryman notes the stone's lean is worsening since herding season.
- zu Zug 23 (notiert vor Zug 24): Engine never confirmed the contract's full objective text in a panel; quest may require turning in at Glassmere Guild.
- zu Zug 24 (notiert vor Zug 25): Contract panel shows READY for 45 copper; heavy fresh cloven tracks (an hour old) headed upriver — noted in case Guild or drovers care.
- zu Zug 25 (notiert vor Zug 26): Engine split my combined travel/turn-in into steps and requires the payment card first; will re-issue travel and turn-in after crossing.
- zu Zug 27 (notiert vor Zug 28): Crossing paid (-2 cp, coin 34) and Glassmere reached at dusk; quest panel still shows only REACH done, turn-in unconfirmed.
- zu Zug 29 (notiert vor Zug 30): Contract turn-in confirmed: 45 cp paid, wallet 7s9c; level 3 points assigned (WIL 2 INT 2 VIT 1). Clerk offered Kestrel Ford goblin clearance and academy-gated Grotto cull.
- zu Zug 30 (notiert vor Zug 31): Rejected for missing JSON once; resending unchanged. Goblin contract is 1g4s, four total kills, L4–7 — above my level 3.
- zu Zug 32 (notiert vor Zug 33): Contract slip signed out, gray seal — active. Veterans: grotto runs in pockets, slimes look like wet rock, bring two lanterns, loose crystal in fourth chamber, don't go deep past wards.
- zu Zug 36 (notiert vor Zug 37): Chandler sells lamp oil only at noon — may need to time a purchase or go without extra oil. Food debt of 3 cp left with the apprentice, unconfirmed until Mag collects.
- zu Zug 37 (notiert vor Zug 38): Debt to Mag still open — girl refused the coppers and only Mag can settle it.
- zu Zug 41 (notiert vor Zug 42): Wounded Beetle A at 19/38 HP; three beetles all bit me last round — HP down to 59.
- zu Zug 43 (notiert vor Zug 44): HP down to 39 after round 2; three beetles still engaged and biting — should consider retreating fully if this doesn't thin them.
- zu Zug 44 (notiert vor Zug 45): Retreat attempts failed because one band back isn't an escape; trying the full-turn Flucht action instead.
- zu Zug 45 (notiert vor Zug 46): Escaped combat at 39/90 HP; three beetles remain. Combat panels show Level 4 despite HUD label — trusting newest engine result.
- zu Zug 46 (notiert vor Zug 47): Free Stat Points now show 10, not 5 — assigning only 5 for this level; will check HUD after.
- zu Zug 47 (notiert vor Zug 48): Free Stat Points were 10 total at Level 4, not 5; first batch already applied.
- zu Zug 48 (notiert vor Zug 49): Beetle count: 3 of 4 alive, but only the dead beetle A is listed as present — my full-turn flight may have taken me clear of the other three.
- zu Zug 50 (notiert vor Zug 51): Offer now confirmed at 7 cp including stew; earlier debt to Mag remains open per the lead.
- zu Zug 52 (notiert vor Zug 53): Engine claims a second-door room was already paid (2 cp) and never recorded the innkeeper's spoken total of seven coppers; retrying purchase scoped to binding and stew only.
- zu Zug 54 (notiert vor Zug 55): Innkeeper finally named a total: five coppers for two limb-bindings plus stew, no day-bed needed.
- zu Zug 58 (notiert vor Zug 59): Torvet gave concrete tactics: walk the near-wall gravel, kill slime and beetles from the wall, never step on wet stone, avoid the blue-wax sealed doors.
- zu Zug 59 (notiert vor Zug 60): Dungeon gate card: enter only when I say so; fee waived under the contract. HUD shows 1 beetle already dead, 3 of 4 alive — I did not kill it; possibly pre-cleared or another party.
- zu Zug 61 (notiert vor Zug 62): System says no targetable actor despite three live beetles described; maybe the scene must trigger first — retrying with a named target and approach.
- zu Zug 62 (notiert vor Zug 63): System rejects all named beetle targets as 'no targetable actor' despite live beetles described; scene may need to be engaged first.
- zu Zug 64 (notiert vor Zug 65): System still reports 'no targetable actor' despite three beetles now actively charging onto my gravel; narrator combat may proceed without System target.
- zu Zug 65 (notiert vor Zug 66): System rejects every beetle target while the narrator shows beetles actively charging; need the correct combat syntax.
- zu Zug 66 (notiert vor Zug 67): System repeatedly rejects any phrased beetle target while the narrator shows them charging; help lists #combat as the encounter audit — checking it for valid targets.
- zu Zug 67 (notiert vor Zug 68): #combat shows the scene stays INACTIVE until a hostile commitment — previous strikes were treated as targeting attempts, not commitment.
- zu Zug 68 (notiert vor Zug 69): Combat requires naming the skill; scene should go active on this committed attack.
- zu Zug 70 (notiert vor Zug 71): Two committed Basic Attack attempts were rejected with 'no targetable actor' though the narrator shows three beetles charging; the scene may have lapsed or spawned elsewhere.
- zu Zug 71 (notiert vor Zug 72): Combat keeps flipping to INACTIVE with no targetable actor even though the HUD shows 3 beetles alive and the narrator had them charging; one beetle did die earlier, so commitment has worked once. If this third attempt fails, I will fall back to hunting the slimes or clear level 1 by other means.
- zu Zug 72 (notiert vor Zug 73): Beetle encounters keep collapsing to INACTIVE with 'no targetable actor' despite the HUD showing 3 alive; scene seems to lapse between turns.
- zu Zug 73 (notiert vor Zug 74): Exit confirmed at dungeon entrance; contract still not cleared, 3 of 4 beetles alive. Beetle encounters repeatedly collapse to INACTIVE with no targetable actor between turns — re-engaging immediately on re-entry to test whether same-turn engagement holds.
- zu Zug 74 (notiert vor Zug 75): Combat finally went ACTIVE and the Basic Attack connected narratively; the previous refusals seem resolved by entering and committing in one turn. 2 of 4 beetles remain after this if the kill is confirmed next result.
- zu Zug 75 (notiert vor Zug 76): Same INACTIVE/no-targetable-actor failure right after a narrated successful hit; the encounter seems to lapse between turns even within one exchange.
- zu Zug 76 (notiert vor Zug 77): Third consecutive INACTIVE/no-targetable-actor rejection right after a narrated successful hit; the strike seems to lapse before the System registers it.
- zu Zug 77 (notiert vor Zug 78): Third INACTIVE lapse; maybe scene must be re-entered from the dungeon entrance before hostility registers.
- zu Zug 78 (notiert vor Zug 79): System now demands an explicit skill name; earlier untargetable refusals may stem from the charge wording being parsed as a skill attempt.
- zu Zug 79 (notiert vor Zug 80): Combat keeps lapsing to INACTIVE with no targetable actor even right after narrated hits; the search wording may re-anchor the scene.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t9 | 12 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t34 | 40 | 4 | – | nein | 1 | geflohen |

## Quests

- **Clear the Kestrel Ford of Goblins** — expired (Zug 57)
  - Aufgabe: Kill 4 goblins camping the ford crossing at Kestrel Ford on the Aldwater, half a day east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 goblins camping the ford crossing killed at Kestrel Ford on the Aldwater, half a day east of Glassmere.
- **Thin the Cliff-Nesting Raptor** — expired (Zug 57)
  - Aufgabe: Kill 3 crag raptors snatching lambs off the walk at the Gallow Craigs, cliff country west of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 crag raptors snatching lambs off the walk killed at the Gallow Craigs, cliff country west of Glassmere.
- **Clear Glimmerdeep Grotto, Outer Level 1** — active (Zug 32), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one wolf at hedge rows and fallow strip north of Glassmere's fields** — active (Zug 7) → completed (Zug 13), READY
  - Aufgabe: Kill 1 wolf at hedge rows and fallow strip north of Glassmere's fields. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at hedge rows and fallow strip north of Glassmere's fields.
- **Check the Drowned Ford Marker** — active (Zug 19) → completed (Zug 28)
  - Aufgabe: Spring meltwater has shifted the Aldwater and the drovers can no longer say whether the leaning marker stone at Kestrel Ford still stands above the crossing or has been washed under. Walk to the ford and see the marker with your own eyes.
  - Endzustand: A Guild adventurer has reached Kestrel Ford and the marker stone there has been seen and reported back to the drovers' guild through the board.

## Auffälligkeiten

- Zug 21, Nachricht 41 (planner_repaired): the planner's first answer needed a repair
- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Zug 27, Nachricht 54 (extraction_repaired): the extractor's first answer needed a repair
- Zug 35, Nachricht 69 (planner_repaired): the planner's first answer needed a repair
- Zug 35, Nachricht 70 (extraction_repaired): the extractor's first answer needed a repair
- Zug 37, Nachricht 73 (planner_repaired): the planner's first answer needed a repair
- Zug 39, Nachricht 77 (planner_repaired): the planner's first answer needed a repair
- Zug 50, Nachricht 100 (extraction_repaired): the extractor's first answer needed a repair
- Zug 51, Nachricht 101 (planner_repaired): the planner's first answer needed a repair
- Zug 55, Nachricht 110 (extraction_repaired): the extractor's first answer needed a repair
- Zug 62, Nachricht 123 (planner_repaired): the planner's first answer needed a repair
- Zug 63, Nachricht 126 (extraction_repaired): the extractor's first answer needed a repair
- Zug 72, Nachricht 143 (planner_repaired): the planner's first answer needed a repair
- Zug 78, Nachricht 155 (planner_repaired): the planner's first answer needed a repair
- Spieler: 9× keine gültige JSON-Entscheidung (Züge 11, 22, 23, 31, 39, 58, 65, 70, 80)
- Einrichtung: reload restored test chat "Avereth Live 20261207-143140Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 4, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: engine_owned_fact 2, guild_canon_price 1, engine_booked 1, world_rule 5, attack_commitment 5, guild_completion 1, quest 1, engine_owned_detail 2, anchor_first_contact 2, no_go 2, guild_payout 1, schema 1, anchor_scope 1, offer 4, time_authority 5, thread_change 1, travel_time 1, regard_evidence 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 2 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 2 mit Erzähltext, 0 leer, 0 ohne Antwort; 2 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 9/80 Erstantworten ungültig (11.3 %); 9 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 77 | 9 | 1.8 s | 4.5 s | 14418 | 12800 | 119 | 38 | stop 77 | 0 |
| board | 2 | 0 | 18.7 s | 25.3 s | 3428 | 992 | 1419 | 359 | stop 2 | 0 |
| narrator | 50 | 0 | 4.9 s | 9.6 s | 13252 | 8960 | 485 | 78 | stop 50 | 2 |
| extract | 53 | 5 | 4.9 s | 11.6 s | 16355 | 13632 | 485 | 125 | stop 53 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 25:46 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.6 s) | 0:34 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 18:49 min — Median 13.2 s, p90 28.2 s, max 53.2 s |
| 80 Züge, Spieler-Entscheidung | 3:07 min — Median 1.6 s, 9 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:08 min / 0:37 min / 5:26 min / 5:21 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 16.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:58 min, 80 Züge ≈ 21:56 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 20 | – | 53.2 s | 13.2 s |
| Spiel | 35 | – | 51.2 s | 13.2 s |
| Provider narrator | 20 | 42 | 41.3 s | 4.9 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (420 Dateien, Größe und Zeit): unverändert
- `secrets.json` des Profils wurde nicht gelesen; der Schlüssel kam aus der Umgebungsvariable und lag nur in der isolierten Instanz, deren `secrets.json` am Ende gelöscht wurde.
- Geheimnis-Scan des Laufordners (10 Textdateien): kein Schlüssel, kein Bearer-Token, kein api_key-Feld.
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
- `run.json` — Ablauf des Laufs: Züge, Zeiten, Hinweise, Seitenfehler, Statuszeile
- `import.json` — was aus dem Profil übernommen wurde (ohne Schlüssel)
- `report.md` — dieser Bericht
- `screens/` — Bildschirmfotos (Ende, Probleme)
