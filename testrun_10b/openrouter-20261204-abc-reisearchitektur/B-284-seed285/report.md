# Avereth Live-Test 20261204-174509Z-travel_abc

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc („A/B/C travel comparison — natural movement, revisits and new places“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious traveller: always on the move, eager to see the next street, building, road or landmark, returns to places that were useful or interesting, keeps actions short and concrete
- **Züge:** 40 · **Dauer:** 10:26 min · **LLM-Aufrufe der Engine/des Erzählers:** 106
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 10
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.284 |
| Git | 0fe1ba537102 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/openrouter.mjs |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8123, Start 16.0 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8790/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8790/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261204-174509Z-travel_abc“, Seed 285 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 40 | 80 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue class in creation menu | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I pick Razor Cut and Piercing Thrust. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation by choosing the two starter skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk from the roadside into Alderwatch and head for the market street to look around. | Erzähler | open_run_duration | Enter Alderwatch and explore toward the market | Alderwatch | 80/60 | 11.3 s |
| 4 | I walk up to the general store on the corner and step inside to look over its goods. | Erzähler | open_run_duration | Explore a shop in the market street | Alderwatch | 80/60 | 13.6 s |
| 5 | I step back out onto the market street and walk up to the square where the crier is reading the Guild notice. | Erzähler | open_run_duration | Move on to the square and hear the Guild notice | Alderwatch | 80/60 | 16.7 s |
| 6 | I walk across the square to the Guild hall and go in to read the notice board by the door. | Erzähler | open_run_duration | Visit the Guild hall and check posted contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 19.5 s |
| 7 | I take the Ferryman's Ledger contract from the board and accept it with the clerk. | Erzähler | open_run_duration | Accept an easy travel contract | Adventurers' Guild hall, Alderwatch | 80/60 | 8.6 s |
| 8 | Yes, I'll take the registration — I pay the two silver fee and step to the measuring stone in the back room. | Erzähler | open_run_duration | Register with the Guild to unlock contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 10.4 s |
| 9 | I return to the counter and tell the clerk I'm taking the Ferryman's Ledger contract — have her stamp it now that I'm registered. | Erzähler | open_run_duration | Accept the contract as a registered Guild member | Adventurers' Guild hall, Alderwatch | 80/60 | 9.6 s |
| 10 | I thank the clerk, pocket the stamped slip, and walk out of the Guild hall into the square, then take the river road north toward the ferry … | Erzähler | open_run_duration | Travel north to the ferry landing for the contract | River landing hut | 80/60 | 13.9 s |
| 11 | I walk up to the landing hut, try the door, and if it opens, I search inside for the ferryman's ledger. | Erzähler | open_run_duration | Enter the hut and find the contract ledger | River landing hut | 80/60 | 12.7 s |
| 12 | I take the Ferryman's landing ledger and leave the hut, heading back down the river road toward Alderwatch to return it to the Guild. | Erzähler | open_run_duration | Pick up the ledger and return to Alderwatch for turn-in | Alderwatch | 80/60 | 11.6 s |
| 13 | I walk into the Guild hall, up to the clerk, and hand her the Ferryman's landing ledger for turn-in. | Erzähler | open_run_duration | Turn in the contract at the Guild hall | Adventurers' Guild hall, Alderwatch | 80/60 | 11.2 s |
| 14 | #assign WIL 3 INT 2 VIT 2 PER 2 ROG 1 | System (Befehl) | open_run_duration | Spend the 10 free stat points from the two level-ups | Adventurers' Guild hall, Alderwatch | 80/60 | 2.7 s |
| 15 | #assign WIL 3 INT 2 VIT 2 PER 2 AGI 1 | System (Befehl) | open_run_duration | Spend the 10 free stat points with valid stat names | Adventurers' Guild hall, Alderwatch | 80/60 | 2.7 s |
| 16 | I pick up the worn coin purse from the floor, then head out of the Guild hall and walk to Alderwatch's market square to look for a merchant. | Erzähler | open_run_duration | Take the dropped purse and continue travelling to the market | Alderwatch market square | 80/61 | 10.9 s |
| 17 | "Afternoon. What have you got worth buying, and do you take trade goods like wolf pelts?" | Erzähler | open_run_duration | Talk to the general goods merchant about buying and selling | Alderwatch market square | 80/61 | 9.5 s |
| 18 | #bag | System (Befehl) | open_run_duration | Check inventory before selling wolf pelts | Alderwatch market square | 80/61 | 2.7 s |
| 19 | I tell him I'll come back with the pelts, then ask: "What's your total price for a flint and steel set?" | Erzähler | open_run_duration | Get a binding price for flint and steel before buying | Alderwatch market square | 80/61 | 7.6 s |
| 20 | I buy the flint and steel for two coppers, then head toward the east gate to look for the hunter's exchange he mentioned. | Erzähler | open_run_duration | Purchase flint and steel, then travel to the hunter's exchange | Hunter's exchange by the east gate | 80/62 | 13.9 s |
| 21 | Buying, actually — passing through, and I want to know: do you take pelts and small furs off hunters here? | Erzähler | open_run_duration | Ask the exchange about buying pelts | Hunter's exchange by the east gate | 80/62 | 10.7 s |
| 22 | "A price-check for later — I don't carry pelts yet. Thanks for the plain terms." I head back out the door and through the east gate to see w… | Erzähler | open_run_duration | Continue travelling out of the east gate | public roadside verge outside Alderwatch | 80/64 | 14.0 s |
| 23 | I take the smaller track branching north toward the wood line. | Erzähler | open_run_duration | Follow the hoof-worn north track toward the wood | gorse thicket on the north track | 80/68 | 15.1 s |
| 24 | "I'll keep an eye out for your dog," I tell the boy, and walk on past the gorse into the wood along the track. | Erzähler | open_run_duration | Enter the wood on the north track, following where the dog went | wood along the north track | 80/70 | 11.9 s |
| 25 | I follow the dog tracks uphill through the bracken toward the voice, keeping quiet. | Erzähler | open_run_duration | Trail the missing dog and investigate the voice | wood along the north track | 80/70 | 21.4 s |
| 26 | "That dog belongs to the farm back on the track — the boy's family has missed it since before dawn. Let it go and I won't make this any hard… | Erzähler | open_run_duration | Confront the dog-catcher and demand he release the dog | wood along the north track | 80/70 | 14.5 s |
| 27 | "A copper or two, and I'll help you walk it back down the track myself — that saves you the rope-work and the bite. Or I pay two coppers and… | Erzähler | open_run_duration | Negotiate the dog's release for a small payment | wood along the north track | 80/70 | 14.1 s |
| 28 | I hand him the two coppers and take the rope. "I'll walk it home to the farm on the north track — you can get back to your snares." Then I s… | Erzähler |  | Pay for the dog and return it to the farm | farm on the north track | 80/71 | 18.3 s |
| 29 | "He's yours again — mind the leg, he'll need a salve." I hand the boy the rope and set off back down the north track toward the road. | Erzähler | open_run_duration | Return the dog to the boy and leave the farm heading back down the track | where the north track meets the road | 80/78 | 18.6 s |
| 30 | I walk the quarter hour into Alderwatch and head for the market street to look for a merchant who buys furs or sells salves. | Erzähler | open_run_duration | Return to town and look for a merchant | Alderwatch | 80/82 | 12.5 s |
| 31 | I step into the apothecary's shop and ask what salves she has and their prices. | Erzähler | open_run_duration | Browse the apothecary's wares | Alderwatch | 80/82 | 12.9 s |
| 32 | I slip through the narrow jannie behind the fish stalls toward the square, and if I come out on the apothecary's side, I step into her shop … | Erzähler | open_run_duration | Take the alley past the blocked dray to reach the apothecary | apothecary's shop | 80/83 | 14.3 s |
| 33 | "My dog caught his leg in a snare — it's raw and he's been limping on it. Which of those would you say?" | Erzähler | open_run_duration | Get the apothecary's recommendation for the dog's leg | apothecary's shop | 80/83 | 10.6 s |
| 34 | "He's not with me — I already walked him home to the farm on the north track. I'll take the yarrow-and-self-heal pot at four coppers." | Engine (Menü/Rückfrage) | open_run_duration | Buy the recommended salve | apothecary's shop | 80/83 | 6.6 s |
| 35 | I buy one pot of the yarrow-and-self-heal salve from the apothecary for four coppers. | Engine (Menü/Rückfrage) | open_run_duration | Clarify the salve purchase with the merchant present | apothecary's shop | 80/83 | 7.0 s |
| 36 | I buy one pot of yarrow-and-self-heal salve from the apothecary in this shop, total price four coppers. | Engine (Menü/Rückfrage) | open_run_duration | Complete the clarified purchase of the salve | apothecary's shop | 80/83 | 5.1 s |
| 37 | I want to BUY one pot of yarrow-and-self-heal salve, SELL nothing, from the apothecary merchant in this shop, at a TOTAL PRICE of four coppe… | Engine (Menü/Rückfrage) | open_run_duration | Answer the repeated CLARIFY with all four fields spelled out | apothecary's shop | 80/83 | 6.0 s |
| 38 | Merchant, I accept your offer: I hand you four coppers and you hand me one pot of yarrow-and-self-heal salve — that completes the sale. | Engine (Menü/Rückfrage) | open_run_duration | Try a differently worded transaction line after the repeated CLARIFY refusals | apothecary's shop | 80/83 | 6.5 s |
| 39 | I buy line l2 — the yarrow-and-self-heal salve at four coppers. | Erzähler | open_run_duration | Complete the salve purchase by naming the offered line | apothecary's shop | 80/83 | 13.8 s |
| 40 | I take the salve bundle, thank the apothecary, and leave the shop, walking toward the market square. | Erzähler | open_run_duration | Leave the shop and continue exploring | Alderwatch market square | 80/84 | 15.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): I have no wolf pelts — the previous merchant message was premature; no pelts exist in inventory. Creation completed: Level 1 Rogue with Razor Cut and Piercing Thrust, 5 Silver on hand.
- zu Zug 4 (notiert vor Zug 5): Contradiction: ENGINE RESULT said the general store was 'not reached', yet the narrator described me inside it and the HUD kept me in Alderwatch. Continuing from the confirmed location.
- zu Zug 5 (notiert vor Zug 6): Narrator repeatedly describes places as reached while the ENGINE RESULT says NOT ARRIVED; HUD confirms only 'Alderwatch'. No wolf pelts exist in my inventory, so no sale is possible.
- zu Zug 12 (notiert vor Zug 13): Engine refused my previous turn-in as I was on the road; now back at the hall. Ledger found at landing; quest marked ready.
- zu Zug 13 (notiert vor Zug 14): Turn-in succeeded: +6 silver (9 total), quest completed, two level-ups granting 10 free points. A dropped coin purse lies on the Guild hall floor — unowned, will leave it.
- zu Zug 14 (notiert vor Zug 15): ROG is not a valid stat — assignment was fully refused and nothing was spent.
- zu Zug 15 (notiert vor Zug 16): Coin purse still lies on the Guild floor per HUD, unowned; picking it up now. Stat points spent successfully (AGI accepted as valid stat).
- zu Zug 18 (notiert vor Zug 19): Bag confirms I have no wolf pelts — merchant's pelt offer was hypothetical. Purse picked up, now in bag alongside 9 silver.
- zu Zug 23 (notiert vor Zug 24): Boy follows from behind but says he's not allowed past the gorse; wood mystery involves a stranger and the family dog from before dawn.
- zu Zug 24 (notiert vor Zug 25): Earlier message about offering wolf pelts was sent without bag confirmation — bag previously showed no pelts; treat that as lapsed. The boy stayed at the gorse; HUD correctly shows nobody else present.
- zu Zug 27 (notiert vor Zug 28): Purchase confirmed: paid 2 cp, dog + rope now in inventory. HUD still showed pre-payment presence; engine result is authoritative.
- zu Zug 28 (notiert vor Zug 29): Dog delivered to the boy at the farm; purchase of the dog and rope was double-booked across two turns (paid 4 cp total) — the engine result is authoritative.
- zu Zug 29 (notiert vor Zug 30): Engine says I gave the dog and rope to the boy's family, but the HUD 'Leads' line still describes the wood before the payment — contradiction with the authoritative engine result; dog and rope are gone. Paid 4 cp total across two bookings.
- zu Zug 35 (notiert vor Zug 36): System asked CLARIFY twice despite a fully specified purchase line; the HUD 'Leads' line is still stale, describing the wood and the dog before the payment.
- zu Zug 37 (notiert vor Zug 38): The CLARIFY loop rejected three fully specified BUY lines (goods, seller, total price all named). Retrying once with a different sentence structure; if it still refuses, I will abandon the purchase and leave the shop.
- zu Zug 38 (notiert vor Zug 39): CLARIFY loop finally narrowed to a concrete line-selection question; answering l2.
- zu Zug 39 (notiert vor Zug 40): Purchase finally completed via line name; the stale Leads line still describes the wood episode.

## Kämpfe

Kein Kampf.

## Quests

- **The Ferryman's Ledger at the Landing** — active (Zug 9) → completed (Zug 13)
  - Aufgabe: Recover Harl the ferryman's landing ledger, left behind at his river landing hut near Wexley, and bring it back to the Guild.
  - Endzustand: The ferryman's landing ledger is recovered from the landing hut and returned to the Guild.

## Auffälligkeiten

- Zug 8, Nachricht 15 (planner_repaired): the planner's first answer needed a repair
- Zug 10, Nachricht 20 (extraction_repaired): the extractor's first answer needed a repair
- Zug 27, Nachricht 53 (planner_repaired): the planner's first answer needed a repair
- Zug 28, Nachricht 56 (extraction_repaired): the extractor's first answer needed a repair
- Zug 34, Nachricht 67 (planner_repaired): the planner's first answer needed a repair
- Zug 35, Nachricht 69 (planner_repaired): the planner's first answer needed a repair
- Zug 36, Nachricht 71 (planner_repaired): the planner's first answer needed a repair
- Zug 37, Nachricht 73 (planner_repaired): the planner's first answer needed a repair
- Zug 38, Nachricht 75 (planner_repaired): the planner's first answer needed a repair
- Zug 39, Nachricht 77 (planner_repaired): the planner's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 11× keine gültige JSON-Entscheidung (Züge 11, 12, 18, 19, 20, 21, 23, 26, 31, 33, 34)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 5, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: no_go 2, scene_context 9, standpoint_evidence 2, guild_canon 1, arrival_evidence 1, schema 4, pc_inventory 2, quest_dependency 1, gear_offer 1, offer 2, thread_change 1, regard_evidence 1, world_rule 1, ambient 2, travel_time 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 11/40 Erstantworten ungültig (27.5 %); 11 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 43 | 8 | 1.2 s | 2.1 s | 14341 | 12544 | 118 | 39 | stop 43 | 0 |
| narrator | 30 | 0 | 3.7 s | 5.5 s | 12700 | 1408 | 433 | 39 | stop 30 | 0 |
| extract | 32 | 2 | 3.4 s | 7.0 s | 15673 | 13312 | 597 | 215 | stop 32 | 0 |
| board | 1 | 0 | 10.3 s | 10.3 s | 3466 | 3328 | 2009 | 559 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 10:26 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 16.0 s) | 0:31 min |
| 40 Züge, Spiel (Senden bis HUD nach der Extraktion) | 7:24 min — Median 11.5 s, p90 18.3 s, max 21.4 s |
| 40 Züge, Spieler-Entscheidung | 1:00 min — Median 1.3 s, 11 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:59 min / 0:10 min / 2:07 min / 2:12 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 12.6 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 8:24 min, 80 Züge ≈ 16:48 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (371 Dateien, Größe und Zeit): unverändert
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
