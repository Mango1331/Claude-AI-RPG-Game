# Avereth Live-Test 20261204-210524Z-travel_abc2

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc2 („A / C-offen / C-modified — natural long play: getting around, places, people, dungeons“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious adventurer: likes to see new streets, buildings, roads and wild places, talks to the people he meets, takes up small jobs and leads that promise something interesting, goes back to places and people that were useful or friendly, keeps actions short and concrete
- **Züge:** 160 · **Dauer:** 57:47 min · **LLM-Aufrufe der Engine/des Erzählers:** 455
- **Beobachtete Abdeckung:** 21 unterschiedliche gebuchte Reiseziele · 6 Kämpfe · 1 Verkäufe (12 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 17
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | 61de352fc69b (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8123, Start 13.5 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8790/r/A2-s286/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8790/r/A2-s286/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 54 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261204-210524Z-travel_abc2“, Seed 286 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 160 | 320 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue. | Engine (Menü/Rückfrage) | creation_complete | Select base class through the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.8 s |
| 2 | I pick Razor Cut and Evasive Step. | Engine (Menü/Rückfrage) | creation_complete | Choose two starter skills to finish character creation | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk through the gates of Alderwatch and look around the town, curious about what's here. | Erzähler | open_run_duration | Enter town and explore | Alderwatch | 80/60 | 8.3 s |
| 4 | I wander into the market square and browse the stalls. | Erzähler | open_run_duration | Explore the market square | Market square | 80/60 | 8.3 s |
| 5 | I walk over to the Adventurers' Guild and go inside to look at the contract board. | Erzähler | open_run_duration | Visit Guild hall and check contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 24.0 s |
| 6 | I approach the clerk and ask if I can register with the Guild as a novice adventurer. | Erzähler | open_run_duration | Ask the clerk about Guild registration | Adventurers' Guild hall, Alderwatch | 80/60 | 8.6 s |
| 7 | "Yes, I'll pay the two silver and register," I say, counting out the coins and pushing them across the counter. | Erzähler | open_run_duration | Pay registration fee and sign the Guild sheet | Adventurers' Guild hall, Alderwatch | 80/60 | 9.8 s |
| 8 | I take my guild plate back upstairs and present it to the junior clerk, asking what contracts are open to a Novice. | Erzähler | open_run_duration | Use new membership to view contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 25.0 s |
| 9 | "I'll take the feral dog job," I tell the junior clerk and bring that slip to the counter. | Erzähler | open_run_duration | Accept the easiest Novice contract | Adventurers' Guild hall, Alderwatch | 80/60 | 10.3 s |
| 10 | I ask the clerk to confirm the contract is ACTIVE, then take the slip and head out the west drovers' gate toward the butchers' verge. | Erzähler | open_run_duration | Verify contract active and travel to the dog's verge | public roadside verge outside Alderwatch | 80/60 | 11.7 s |
| 11 | I approach the empty end of the verge where the buckets are churned and look around for the feral dog. | Erzähler | open_run_duration | Search the churned end for the feral dog | public roadside verge outside Alderwatch | 80/60 | 14.1 s |
| 12 | "I'll wait out of sight nearby until the yard empties," I tell the butcher, and move to watch the empty end from behind the shed's corner. | Erzähler | open_run_duration | Set up an ambush for the dog at the emptied end of the line | public roadside verge outside Alderwatch | 80/60 | 10.9 s |
| 13 | I creep out from behind the shed corner and strike at the dog's flank with my short blade while it is busy at the rack. | Erzähler | open_run_duration | Ambush attack the feral dog | public roadside verge outside Alderwatch | 80/60 | 10.9 s |
| 14 | I press the attack and slash again at the dog while it is still rearing at the rack. | Erzähler | open_run_duration | Keep striking the engaged dog | public roadside verge outside Alderwatch | 68/60 | 9.3 s |
| 15 | I finish it with Razor Cut before it can lunge again. | Erzähler | open_run_duration | Kill the wounded feral dog to complete the contract | public roadside verge outside Alderwatch | 68/60 | 28.4 s |
| 16 | I take the pelt and fangs, then head back through the west gate to the Guild hall to report the kill and turn in the contract. | Erzähler | open_run_duration | Turn in the completed dog-hunt contract at the Guild hall | Adventurers' Guild hall, Alderwatch | 68/60 | 13.6 s |
| 17 | "Where does the district warden usually log the kills? I'd like to find him so this closes today." | Erzähler | open_run_duration | Ask the clerk how to get the kill logged so the contract can be turned in | Adventurers' Guild hall, Alderwatch | 68/60 | 7.6 s |
| 18 | I leave the Guild hall and walk to the district house with the green door below the tollhouse by the west gate. | Erzähler | open_run_duration | Find the district warden to log the kill | District warden's house by the west gate | 68/60 | 18.7 s |
| 19 | "Split-eared feral dog, killed in the butchers' yard behind the racks this morning. I've the hide and fangs here to show for it. I'd like yo… | Erzähler | open_run_duration | Report the dog kill to the warden so he logs it | District warden's house by the west gate | 68/60 | 12.7 s |
| 20 | I take the pen and mark an X beside the entry in the verge book. | Erzähler | open_run_duration | Sign the warden's log so the kill is recorded | District warden's house by the west gate | 68/60 | 16.0 s |
| 21 | I thank the warden and head back to the Guild hall to turn in the completed contract. | Erzähler | open_run_duration | Turn in the dog-hunt contract at the Guild hall | Adventurers' Guild hall, Alderwatch | 68/60 | 10.3 s |
| 22 | "Nothing today, thank you. I'll come back after the courier runs. Have the feral dog returns been coming through regular lately?" | Erzähler | open_run_duration | Accept the delay and chat briefly with the clerk while at the counter | Adventurers' Guild hall, Alderwatch | 68/60 | 13.6 s |
| 23 | I have the afternoon free, so I look for a tanner's shop to ask the price for the dog hide. | Erzähler | open_run_duration | Sell the hide while waiting for the courier | tanner's shop front | 68/60 | 16.8 s |
| 24 | I take the twelve-copper offer for the hide and fangs together and hand them over. | Erzähler | open_run_duration | Sell hide and fangs to the tanner | tanner's shop front | 68/60 | 13.9 s |
| 25 | I head back to the butchers' yard and ask the butchers which end of the killing line is empty right now. | Erzähler | open_run_duration | Follow the lead about the killing line while waiting for the courier | Butchers' yard | 68/60 | 24.6 s |
| 26 | I ask Butcher B to unbar the gate for a moment so I can take a look at the churned grass by the drovers' gate. | Erzähler | open_run_duration | Investigate the second dog lead at the killing line | Butchers' yard | 68/60 | 15.7 s |
| 27 | I step through the gate onto the verge and follow the flattened swath toward the fence line, keeping the gate in sight. | Erzähler | open_run_duration | Track the second dog's trail from the churned patch | public roadside verge outside Alderwatch | 68/60 | 13.8 s |
| 28 | "Looked at, and then some — there's a drag line through the fence gap heading into that blackthorn. I'm going to follow it a little, keep wi… | Erzähler | open_run_duration | Investigate the den lead in the blackthorn | public roadside verge outside Alderwatch | 68/60 | 25.1 s |
| 29 | I follow the drag line the rest of the way into the blackthorn toward the feral dog den, moving quietly. | Erzähler | open_run_duration | Move to the den site on the common | public roadside verge outside Alderwatch | 68/60 | 16.6 s |
| 30 | I turn back through the fence gap and return to the butchers' yard to report the den and the fresh tracks to Berrin. | Erzähler | open_run_duration | Report the den find and regroup with Berrin and the drover | Butchers' yard | 68/60 | 18.2 s |
| 31 | "The den's not empty — something shifted at the back of it while I stood there. If the shy one's denned up, I could go back in and finish th… | Erzähler | open_run_duration | Report the occupied den and get Berrin's advice on closing the contract | Butchers' yard | 68/60 | 14.4 s |
| 32 | "I'll wait for light and watch the gap from outside the fence. Can one of your men stand with me at dusk, and is there a spot nearby I can b… | Erzähler | open_run_duration | Take Berrin's advice: plan a dusk watch on the gap with help, not go back into the thorn | Butchers' yard | 68/60 | 24.8 s |
| 33 | I keep still beside Odd Tom and watch the gap as the light dies. | Erzähler | open_run_duration | Hold the dusk watch on the fence gap | Butchers' yard | 68/60 | 24.9 s |
| 34 | I keep watching the notch and whisper, "Nothing yet — how long would you give her before we call it for the night?" | Erzähler | open_run_duration | Continue the dusk watch with Odd Tom on the gap | Butchers' yard | 68/60 | 20.2 s |
| 35 | I keep watching the notch, patient, and wait the two hours Tom named before calling it. | Erzähler | open_run_duration | Hold the watch through the deep dark per Tom's plan | Butchers' yard | 68/60 | 25.7 s |
| 36 | "We're minding the fence gap — one feral dog still denned out on the common. Two missing cattle, you say? Did they head toward the blackthor… | Erzähler | open_run_duration | Answer the drover and ask where his cattle were last seen — possible lead to the denned do… | Butchers' yard | 68/60 | 14.6 s |
| 37 | "Done — I'll walk out with you at first light to look for your bullocks while the dog's slow. Four silver each when they're found, agreed?" | Engine (Menü/Rückfrage) | open_run_duration | Take the drover's offer and set the first-light search | Butchers' yard | 68/60 | 5.5 s |
| 38 | "Agreed on terms: I'll walk out with you at first light to find your two bullocks, and you'll pay me four silver for coming out and four mor… | Erzähler | open_run_duration | State the search deal in plain terms so the System accepts it | Butchers' yard | 68/60 | 21.6 s |
| 39 | "Thanks, Tom — the bench suits me. I'll sleep there till first light, then meet Ellery at the gate." | Erzähler | open_run_duration | Accept the yard bench for the night and sleep until the first-light meeting | Butchers' yard | 80/60 | 29.3 s |
| 40 | I take a heel of bread if there's any left, then head to the gate with Tom to meet Ellery. | Erzähler | open_run_duration | Grab food and go to the first-light meeting | Butchers' yard gate | 80/60 | 25.8 s |
| 41 | I fall in beside Ellery and head out across the common toward the blackthorn, keeping an eye out for cattle sign on the wet grass. | Erzähler | open_run_duration | Start the bullock search with Ellery and Tom | Butchers' yard gate | 80/60 | 23.8 s |
| 42 | I set out across the common with Ellery and Tom toward the gap in the blackthorn hedge. | Erzähler | open_run_duration | Travel to the blackthorn on the common — engine said NOT ARRIVED | Butchers' yard gate | 80/60 | 18.8 s |
| 43 | I walk up the lane toward the blackthorn hedge on the common, staying with Ellery and Tom and watching the verge for sign as we go. | Erzähler | open_run_duration | Travel properly to the blackthorn hedge so the move is recorded | Butchers' yard gate | 80/60 | 42.8 s |
| 44 | I walk out of the Butchers' yard gate onto the common lane and follow it to the gap in the blackthorn hedge, staying with Ellery and Tom. | Erzähler | open_run_duration | Travel through the gate first so the move to the blackthorn records properly | Butchers' yard gate | 80/60 | 31.7 s |
| 45 | I step through the gate onto the common, then walk straight toward the notch in the blackthorn hedge. | Erzähler | open_run_duration | Get the location past the gate toward the hedge | Butchers' yard gate | 80/60 | 14.8 s |
| 46 | I walk to the notch in the blackthorn hedge. | Erzähler | open_run_duration | Plain single-step move so the engine records arrival | Butchers' yard gate | 80/60 | 16.7 s |
| 47 | I follow Ellery along the verge lane, a few paces past the last house wall. | Erzähler | open_run_duration | Make a short recorded move along the lane toward the hedge | Butchers' yard gate | 80/60 | 13.3 s |
| 48 | I walk on along the verge lane out onto the common, toward the fresh splintered sapling Ellery passed. | Erzähler | open_run_duration | Advance one recorded leg out onto the common toward the hedge | roadside verge outside Alderwatch | 80/60 | 17.6 s |
| 49 | I follow the flattened grass out toward the pond sheen, staying with Ellery and Tom and watching the mist ahead. | Erzähler | open_run_duration | Track the dog sign toward the pond | roadside verge outside Alderwatch | 80/60 | 16.2 s |
| 50 | I ask Ellery whether we follow the fresh prints around the pond toward the blackthorn hedge, or search the bank further first. | Erzähler | open_run_duration | Continue the hunt with Ellery toward the hedge | roadside verge outside Alderwatch | 80/60 | 13.8 s |
| 51 | I follow Ellery along the pond margin, keeping between him and the water and watching the rushes ahead. | Erzähler | open_run_duration | Help Ellery read the far margin while Tom watches the hedge | roadside verge outside Alderwatch | 80/60 | 22.1 s |
| 52 | I turn to Tom as he reaches us and ask what he saw along the hedge line. | Erzähler | open_run_duration | Get Tom's shout as an actionable lead | roadside verge outside Alderwatch | 80/60 | 23.8 s |
| 53 | I ready my weapon, stay downwind of it, and move with Ellery along the hedge line toward where Tom saw the dog, keeping low and quiet. | Erzähler | open_run_duration | Stalk the feral dog at the hedge with Ellery | roadside verge outside Alderwatch | 80/60 | 21.1 s |
| 54 | I wait for Ellery's signal, dagger low, ready to rush the dog the moment it dips its head toward the gap. | Erzähler | open_run_duration | Hold for Ellery's signal to strike | roadside verge outside Alderwatch | 80/60 | 10.5 s |
| 55 | I rush the dog at the gap as Ellery's fist drops, striking with my dagger. | Erzähler | open_run_duration | Attack the dog at Ellery's signal | roadside verge outside Alderwatch | 80/60 | 21.1 s |
| 56 | I move with Ellery across the thirty yards of grass toward the dog at the gap, closing to engage, and strike it with my dagger when we reach… | Erzähler | open_run_duration | Declare movement into ENGAGED range so the attack can resolve | roadside verge outside Alderwatch | 80/60 | 18.3 s |
| 57 | I declare movement: I cross the thirty yards of open grass toward Feral Dog B at the gap, closing to ENGAGED range, and attack it with my da… | Erzähler | open_run_duration | Declare movement toward the dog so the engine resolves range and attack | roadside verge outside Alderwatch | 80/60 | 14.7 s |
| 58 | I move toward Feral Dog B, crossing the grass to close to ENGAGED range. | Erzähler | open_run_duration | Make a pure movement declaration so the engine can resolve range before any attack | roadside verge outside Alderwatch | 80/60 | 16.0 s |
| 59 | I strike the dog with my dagger now, while its head is in the gap. | Erzähler | open_run_duration | Attack the unaware dog at dagger range | roadside verge outside Alderwatch | 80/60 | 19.7 s |
| 60 | I close the last stride with Feral Dog B, moving to ENGAGED range. | Erzähler | open_run_duration | Complete the final step of movement so the dagger attack can resolve | roadside verge outside Alderwatch | 80/60 | 10.7 s |
| 61 | I strike Feral Dog B with my dagger, aiming for its flank while its head is still in the gap. | Erzähler | open_run_duration | Attack the dog at ENGAGED range | roadside verge outside Alderwatch | 80/60 | 22.6 s |
| 62 | #assign VIT 2 DEX 3 | System (Befehl) | open_run_duration | Spend the five level-up stat points for a rogue | roadside verge outside Alderwatch | 80/60 | 3.4 s |
| 63 | #assign VIT 2 AGI 3 | System (Befehl) | open_run_duration | Spend the five stat points with corrected stat names | roadside verge outside Alderwatch | 80/60 | 3.4 s |
| 64 | "Let's follow the fresh cloven print — the young beast going out this way," I say, starting along the lane with Ellery. | Erzähler | open_run_duration | Follow the fresh cloven print to search for the stray bullocks | roadside verge outside Alderwatch | 80/60 | 18.0 s |
| 65 | "Then let's not lose him — I keep following the prints toward the alders with Ellery and Tom." | Erzähler | open_run_duration | Follow the bullock trail toward the alders with Ellery and Tom | roadside verge outside Alderwatch | 80/60 | 15.9 s |
| 66 | "Tom's idea, then — bullocks like wet grass. We go down into the lower common and look for prints in the sedge," I say, starting down the dr… | Erzähler | open_run_duration | Follow Tom's suggestion to search the wet lower common for the bullocks | lower common | 80/60 | 24.4 s |
| 67 | I draw my dagger and move quietly toward that rough breathing sound beyond the water, keeping low in the sedge with Ellery and Tom. | Erzähler | open_run_duration | Approach the unknown sound across the lower common | lower common | 80/60 | 25.8 s |
| 68 | With the dog distracted by the sound, I creep closer through the rushes toward it, dagger ready, and strike at it from behind if I can get n… | Erzähler | open_run_duration | Ambush the distracted feral dog | lower common | 80/60 | 16.2 s |
| 69 | I take the dry bank route round the margin to close in on the dog's blind side while it keeps feeding. | Erzähler | open_run_duration | Close in on the feral dog unseen via the dry bank | lower common | 80/60 | 13.6 s |
| 70 | I lunge and drive my dagger into the dog's throat from behind before it can turn. | Engine (Menü/Rückfrage) | open_run_duration | Ambush attack at close range | lower common | 80/60 | 4.4 s |
| 71 | Basic Attack — I lunge and drive my dagger into the dog's throat from behind. | Erzähler | open_run_duration | Resolve the clarified attack as a basic attack | lower common | 80/60 | 11.0 s |
| 72 | I wade the last few yards through the shallow water to close to ENGAGED with the dog, dagger ready. | Erzähler | open_run_duration | Close to ENGAGED range with the feral dog | lower common | 80/60 | 24.8 s |
| 73 | I strike with Razor Cut at the feral dog across the carcass. | Erzähler | open_run_duration | Attack the dog with Razor Cut | lower common | 80/60 | 13.6 s |
| 74 | I wipe my dagger clean and call across to Tom and Ellery: "That's the one dead — your stock should be safer now. Any more dogs been seen nea… | Erzähler | open_run_duration | Talk to Tom and Ellery after the fight, wrap up the encounter | lower common | 80/60 | 22.7 s |
| 75 | I help Ellery haul what's left of Duke back to the Butchers' yard so he can settle up on the spot. | Erzähler | open_run_duration | Help Ellery drag the carcass back to the yard and get paid | Butchers' yard | 80/60 | 37.0 s |
| 76 | I pocket the four silver and say to Ellery: "Man your way suits me — I'll walk out with you at first light as agreed. Meanwhile I'll stop by… | Erzähler | open_run_duration | Accept Ellery's first-light plan and head to the Guild office about the dog den lead | Butchers' yard | 80/60 | 31.3 s |
| 77 | I tell the clerk I'm the taker and hand her the contract slip to turn in the verge dog job. | Erzähler | open_run_duration | Turn in the completed feral dog contract at the Guild office | Butchers' yard | 80/60 | 15.9 s |
| 78 | I head up the hill to the Guild hall by the corn exchange, and on arrival I hand the clerk the contract slip to turn in the verge dog job. | Erzähler | open_run_duration | Travel to Guild hall and turn in the contract | Adventurers' Guild hall, Alderwatch | 80/60 | 16.7 s |
| 79 | I thank the clerk and walk over to the common room board to look at the posted contracts. | Erzähler | open_run_duration | Check the Guild board for new work | Adventurers' Guild hall, Alderwatch | 80/60 | 23.7 s |
| 80 | I take the feral dogs verge contract from the board — three kills for the warden at the west gate. | Erzähler | open_run_duration | Accept the novice dog cull contract | Adventurers' Guild hall, Alderwatch | 80/60 | 13.8 s |
| 81 | I take the stamped slip from the clerk and head down the hill toward the west gate to report to the warden's house. | Erzähler | open_run_duration | Report the fresh verge cull contract at the warden's house by the west gate | District warden's house by the west gate | 80/60 | 14.6 s |
| 82 | "Here on verge work, Warden — I hold the Guild slip for the dog cull. Where have the dogs been seen lately?" | Erzähler | open_run_duration | Report to the warden and ask where the feral dogs are | District warden's house by the west gate | 80/60 | 19.3 s |
| 83 | I show the warden the stamped slip, then head out the west gate and follow the west road to the hazel bend, keeping an eye on the soft ditch… | Erzähler | open_run_duration | Go hunting the feral dogs at the hazel bend | hazel bend on the west road | 80/60 | 17.0 s |
| 84 | I follow the fresh track set into the hazel stems, knife out, moving quietly. | Erzähler | open_run_duration | Hunt the feral dog by its fresh trail | hazel bend on the west road | 80/60 | 17.6 s |
| 85 | I follow the runway through the gap into the scrub along the tannery fence, heading for the rotted-board gap where one dog's prints went in … | Erzähler | open_run_duration | Move to the tannery fence scrub where the dog tracks lead | hazel bend on the west road | 80/60 | 12.6 s |
| 86 | I cross the open scrub slowly toward the pale patch in the tannery fence, knife out, watching for dogs. | Erzähler | open_run_duration | Approach the tannery fence rotted-board gap across the scrub | hazel bend on the west road | 80/60 | 13.6 s |
| 87 | I ease along the fence base toward the rotted-board gap and peer through it under the pine slab, keeping low and watching for the dog inside… | Erzähler | open_run_duration | Scout the dog through the fence gap before attacking | hazel bend on the west road | 80/60 | 15.7 s |
| 88 | I quietly pull the hide scrap at the gap out under the slab and back away from the fence, trying to lure the free feral dog out alone. | Erzähler | open_run_duration | Bait the feral dog out away from the chained one | hazel bend on the west road | 80/60 | 14.8 s |
| 89 | I throw the hide scrap aside and lunge at the feral dog with my knife as it steps out of the gap. | Engine (Menü/Rückfrage) | open_run_duration | Attack the free feral dog now isolated outside the fence | hazel bend on the west road | 80/60 | 5.5 s |
| 90 | Razor Cut — I use Razor Cut on the feral dog as it steps out of the gap, striking for a cut. | Erzähler | open_run_duration | Attack with Razor Cut per the System clarify | hazel bend on the west road | 80/60 | 13.8 s |
| 91 | I walk slowly toward the gap with my knife low, closing on the feral dog at the slab's edge. | Erzähler | open_run_duration | Close to engaged range with the feral dog | hazel bend on the west road | 80/60 | 11.5 s |
| 92 | I strike at the feral dog with Razor Cut, going for its exposed neck as it sets its forepaw down. | Erzähler | open_run_duration | Attack the feral dog now that it is at ENGAGED range | hazel bend on the west road | 80/60 | 12.0 s |
| 93 | I clean my knife on the dead dog's coat, then check whether the chain dog stays back before collecting the pelt and fangs. | Erzähler | open_run_duration | Loot the kill, watch the chain dog | hazel bend on the west road | 80/60 | 11.6 s |
| 94 | #assign VIT 2 WIL 2 DEX 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points from the level-up | hazel bend on the west road | 80/60 | 3.7 s |
| 95 | #assign VIT 2 WIL 2 AGI 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points with correct stat names | hazel bend on the west road | 80/60 | 3.8 s |
| 96 | I pull the grey pelt tighter under my arm and step back through the gap under the slab, out of the chain dog's reach, toward the tannery fen… | Erzähler | open_run_duration | Withdraw from the chain dog and move along the fence toward the far boards where the secon… | hazel bend on the west road | 80/60 | 14.9 s |
| 97 | I follow the broad heavy prints along the south-side ditch toward the tollhouse, knife ready. | Erzähler | open_run_duration | Track the heaviest feral dog toward the tollhouse | culvert before the tollhouse on the west road | 80/60 | 20.9 s |
| 98 | I wait until the big grey dog's head is turned down its own trail, then slip out from the gorse and sneak toward it through the stubble, aim… | Erzähler | open_run_duration | Ambush the big feral dog at the culvert from behind | culvert before the tollhouse on the west road | 80/60 | 16.0 s |
| 99 | I strike now at the big grey dog's exposed back with Razor Cut before it can stand. | Erzähler | open_run_duration | Ambush strike on the big dog | culvert before the tollhouse on the west road | 80/60 | 10.5 s |
| 100 | I sprint the last thirty paces to close on the big grey dog, then strike it with Razor Cut the moment I reach it. | Erzähler | open_run_duration | Close to ENGAGED and attack Dog G | culvert before the tollhouse on the west road | 80/60 | 14.6 s |
| 101 | I charge straight at the big grey dog G, closing to engaged range, and attack it with Razor Cut once in reach. | Erzähler | open_run_duration | Close with Dog G and strike | culvert before the tollhouse on the west road | 80/60 | 13.2 s |
| 102 | I hold still in the fold and let the big grey dog G close to engaged range, then strike it with Razor Cut. | Erzähler | open_run_duration | Wait for the dog to come into reach, then attack | culvert before the tollhouse on the west road | 80/60 | 12.6 s |
| 103 | I let the rust-brown dog E come to me and strike it with Razor Cut the moment it is at engaged range. | Erzähler | open_run_duration | Ambush the second dog as it approaches | culvert before the tollhouse on the west road | 80/60 | 12.4 s |
| 104 | I move the twenty paces toward the rust-brown dog E and strike it with Razor Cut once I reach engaged range. | Engine (Menü/Rückfrage) | open_run_duration | Close the distance myself and attack Dog E | culvert before the tollhouse on the west road | 80/60 | 5.9 s |
| 105 | I declare movement: I close the distance to the rust-brown dog E from SHORT to ENGAGED, and once I am engaged with it I strike it with Razor… | Engine (Menü/Rückfrage) | open_run_duration | Declare explicit movement to ENGAGED then attack dog E | culvert before the tollhouse on the west road | 80/60 | 5.2 s |
| 106 | I step back and retreat from the culvert mouth, keeping out of the dogs' reach — I withdraw toward the tollhouse road. | Erzähler | open_run_duration | Disengage rather than keep trying to close | culvert before the tollhouse on the west road | 80/60 | 12.9 s |
| 107 | I keep walking away from the culvert toward the tollhouse on the road, not stopping until the dogs are out of sight. | Erzähler | open_run_duration | Complete the withdrawal from the dogs | tollhouse on the west road | 80/60 | 13.4 s |
| 108 | I put the dagger away and tell the warden: two feral dogs are denning at the roadside culvert back east — I got one of three, and I'm done w… | Erzähler | open_run_duration | Report the culvert dogs to the tollhouse warden | tollhouse on the west road | 80/60 | 12.6 s |
| 109 | I tell the warden yes — it's Guild work, a cull contract on the verge dogs, and ask if he or his boy have seen anything else on the road wor… | Erzähler | open_run_duration | Talk with the warden, gather road information | tollhouse on the west road | 80/60 | 19.8 s |
| 110 | I thank the warden for the tip and head back toward the west gate yard to find Berrin the carter before his wagons roll. | Erzähler | open_run_duration | Follow up on Berrin's lead at the west gate | West gate yard | 80/64 | 15.3 s |
| 111 | I tell Berrin the truth: not done yet — I got one of the pack, two dogs are still at the culvert, and I'm heading back to the Guild office a… | Erzähler | open_run_duration | Give Berrin an honest status on the dog cull | Adventurers' Guild hall, Alderwatch | 80/65 | 15.2 s |
| 112 | I tell the clerk the verge job is still live — one of the three dogs is down at the culvert, two remain — and ask her to check the count on … | Erzähler | open_run_duration | Get the kill counted at the Guild counter | Adventurers' Guild hall, Alderwatch | 80/65 | 14.8 s |
| 113 | "Nothing else at the desk — thanks. I'll go empty that culvert," I say, and head back out toward the west gate and the culvert den to finish… | Erzähler | open_run_duration | Return to the culvert and hunt the two remaining dogs | culvert before the tollhouse on the west road | 80/68 | 13.5 s |
| 114 | I draw my daggers and cross the culvert toward the far bank, stalking quietly into the warren-scrub toward the sound. | Erzähler | open_run_duration | Hunt the remaining dogs in the warren-scrub | warren-scrub den under the root-plate | 80/68 | 16.1 s |
| 115 | I lunge in and strike at the watching dog at the den mouth with both daggers. | Engine (Menü/Rückfrage) | open_run_duration | Kill the verge dog at the den before it can flee or wake others | warren-scrub den under the root-plate | 80/68 | 5.8 s |
| 116 | Basic Attack — I strike at the watching dog at the den mouth with both daggers. | Engine (Menü/Rückfrage) | open_run_duration | Resolve the attack with Basic Attack as the System asked | warren-scrub den under the root-plate | 80/68 | 5.1 s |
| 117 | Basic Attack — I attack the grey grizzled feral dog lying at the den mouth. | Engine (Menü/Rückfrage) | open_run_duration | Engage the dog as a targetable actor and strike it down | warren-scrub den under the root-plate | 80/68 | 4.7 s |
| 118 | I step out of the scrub to the den mouth and wait at the entrance, daggers ready, to see what emerges from the den. | Erzähler | open_run_duration | Resolve the scene mismatch by re-entering the den approach and observing what is actually … | warren-scrub den under the root-plate | 80/68 | 18.7 s |
| 119 | This den is a losing gamble in the dark — I back away from the mouth, keep my eyes on the scrub, and return along the bank toward the west r… | Erzähler | open_run_duration | Disengage from the den at dusk and return in daylight tomorrow | West gate of Alderwatch | 80/68 | 17.2 s |
| 120 | "Alaric, coming in from the verge — Berrin sent me out after the feral dogs. I'll pay the toll if there is one." | Erzähler | open_run_duration | Talk past the gate warden and get inside for the night | West gate of Alderwatch | 80/68 | 15.4 s |
| 121 | "Grey, big, and more than two down the hole — I'll say it plain: I'll pay the one copper and come at the den in daylight. Thanks, warden." I… | Erzähler | open_run_duration | Enter town, report to Berrin, rest for the night | Butchers' yard gate | 80/68 | 17.0 s |
| 122 | "No good, Berrin — the den's alive. Grey big one and more than two down the hole, I count on coming back at it in daylight. Your wagons best… | Erzähler | open_run_duration | Report the den is not cleared to Berrin | Butchers' yard gate | 80/68 | 18.9 s |
| 123 | "Stew would land well, Berrin — thank you. And I'll take the boy's company at first light. So it's agreed: I meet your sweeper at the block … | Erzähler | open_run_duration | Accept stew and the dawn companion offer, then eat at the blockhouse | the blockhouse | 80/68 | 26.1 s |
| 124 | I answer Coll while I eat the stew: "True as Tom told it — bolt went in and the big grey just looked back at us. Quiet in the den now, more … | Erzähler | open_run_duration | Eat the stew and talk with Coll before sleeping | the blockhouse | 80/68 | 23.1 s |
| 125 | When the second bowl is down, I tell Coll and the butcher's man goodnight, step outside the blockhouse, and find a corner of the yard with t… | Erzähler | open_run_duration | Finish eating, then sleep until dawn in the blockhouse yard before meeting Coll at the hor… | the blockhouse | 110/68 | 22.8 s |
| 126 | I cross to Coll and say: "Horn heard — you're the punctual one. Fresh news says something hit culvert-side sheep in the night, so we walk yo… | Erzähler | open_run_duration | Set off with Coll toward the gap, folding the culvert sheep report into the morning route | the blockhouse | 110/68 | 17.5 s |
| 127 | I tell Ellery plain: "Same road, then — walk out with us, and when your bullocks turn up you'll pay the four and four as shook. Coll leads, … | Erzähler | open_run_duration | Accept Ellery's deal on the shared route and set off with Coll toward the culvert and the … | culvert before the tollhouse on the west road | 110/68 | 30.6 s |
| 128 | I look into the culvert mouth from the bank without going in, and ask Ellery: "Anything more the mud's telling you — which way did it head a… | Erzähler | open_run_duration | Read the culvert sign before pushing on toward the den | culvert before the tollhouse on the west road | 110/68 | 16.2 s |
| 129 | I say: "Then we don't waste the hour — Ellery, lead us along the water to the hedge gap and keep that track fresh." I follow toward the comm… | Erzähler | open_run_duration | Follow the fresh track toward the hedge gap with both companions | the hedge gap in the blackthorn | 110/68 | 17.0 s |
| 130 | I put a bolt into the dog standing in the gap — the one already looking at us — and stand ready with my knife if it closes. | Engine (Menü/Rückfrage) | open_run_duration | Open the fight at range on the dog watching us | the hedge gap in the blackthorn | 110/68 | 5.6 s |
| 131 | I target the nearer feral dog with a crossbow bolt — attack the feral dog standing in the gap. | Engine (Menü/Rückfrage) | open_run_duration | Start combat with a valid target name | the hedge gap in the blackthorn | 110/68 | 6.5 s |
| 132 | I shoot my crossbow at the feral dog — attack feral dog. | Engine (Menü/Rückfrage) | open_run_duration | Open the fight with the plain target name | the hedge gap in the blackthorn | 110/68 | 5.8 s |
| 133 | I attack the one standing square in the gap. | Engine (Menü/Rückfrage) | open_run_duration | Answer the System's clarify prompt and open the fight on the dog blocking the gap | the hedge gap in the blackthorn | 110/68 | 5.5 s |
| 134 | I nock another bolt and step toward the hedge gap, keeping Ellery and Coll behind me. | Erzähler | open_run_duration | Get the feral dogs into the active scene so combat can begin — three target attempts were … | the hedge gap in the blackthorn | 110/68 | 21.5 s |
| 135 | I shoot at Feral Dog I. | Erzähler | open_run_duration | Open the fight now that the dogs are valid scene targets | the hedge gap in the blackthorn | 110/68 | 14.1 s |
| 136 | I step forward to close to melee range with Feral Dog I, knife ready. | Erzähler | open_run_duration | Close the distance so my crossbow or knife can reach the dog | the hedge gap in the blackthorn | 110/68 | 16.8 s |
| 137 | I strike at Feral Dog I with Razor Cut. | Erzähler | open_run_duration | Attack the engaged dog with my stronger knife skill | the hedge gap in the blackthorn | 105/68 | 11.8 s |
| 138 | I strike at Feral Dog J with Razor Cut. | Erzähler | open_run_duration | Kill the second dog while it is engaged and before it can keep tearing at my leg | the hedge gap in the blackthorn | 105/68 | 15.3 s |
| 139 | I bind my bitten thigh with a strip of cloth, then ask Ellery what he thinks made that splashing sound across the water. | Erzähler | open_run_duration | Tend the wound and follow the new lead | the hedge gap in the blackthorn | 105/68 | 17.4 s |
| 140 | While Coll scans the water, I check the bound wound and watch the far bank through Ellery's eyes, then say: if nothing shows itself, I'll wa… | Erzähler | open_run_duration | Search the margin for signs of the third dog while Coll watches the water | the hedge gap in the blackthorn | 105/68 | 17.2 s |
| 141 | I walk the pond margin toward the far hedge, reading the soft ground for a third dog's prints, while Coll keeps watch on the water. | Erzähler | open_run_duration | Follow the track to the hedge and look for the third dog's exit prints | the hedge gap in the blackthorn | 105/68 | 18.6 s |
| 142 | "Nothing on this side — no third dog came out of the water here. My guess is it's gone off over the common. Shall we follow the tracks back … | Erzähler | open_run_duration | Report the failed search and propose following the trail back through the hedge gap | the hedge gap in the blackthorn | 105/68 | 17.7 s |
| 143 | I take the hedge side as Ellery says and move through the gap with him, watching the blackthorn for the third dog while Coll walks the wagon… | Erzähler | open_run_duration | Pass through the hedge gap toward the common, hunting the third dog | the hedge gap in the blackthorn | 105/68 | 19.3 s |
| 144 | I take the lead and set out left of the gorse, swinging out onto the common with Ellery, reading the wet heath for a heavy dog's line in the… | Erzähler | open_run_duration | Cast wide across the common hunting the third feral dog | the hedge gap in the blackthorn | 105/68 | 27.6 s |
| 145 | I follow the dog line into the edge of the warren-scrub with Ellery, watching and listening for movement as the rain closes in. | Erzähler | open_run_duration | Track the third dog into the scrub ahead of the rain | the hedge gap in the blackthorn | 105/68 | 27.6 s |
| 146 | I ask the old woman: which way through the scrub did the grey dog go, and does the hollow by the willow lie on that side or beyond it? | Erzähler | open_run_duration | Get directions before moving on the dog or the bullocks | the hedge gap in the blackthorn | 105/68 | 19.8 s |
| 147 | I thank her and lead the way west along the scrub's low end toward the hollow by the old willow, watching for the bullocks. | Erzähler | open_run_duration | Head for the hollow to find Ellery's bullocks | the old willow where the ground dips | 105/68 | 22.2 s |
| 148 | I tell Ellery I'll walk at their head as the lead beast if he'll take the stick behind them — steady now, no sudden moves. | Erzähler | open_run_duration | Answer Ellery's question and start leading the bullocks home | the old willow where the ground dips | 105/68 | 31.8 s |
| 149 | I keep walking slow and steady at the bullocks' heads, eyes forward, giving the dog the road. | Erzähler | open_run_duration | Walk the bullocks home past the dog without provoking it | the old willow where the ground dips | 105/68 | 21.9 s |
| 150 | I keep walking the bullocks along the lane toward Ellery's yard at this steady pace, the same beast at my hand. | Erzähler | open_run_duration | Walk the bullocks the last half hour home | the blockhouse | 105/68 | 31.0 s |
| 151 | I step into the blockhouse, order a bowl of stew from the cook, and ask the butcher's man whether it's true that Ellery's bullocks stray thr… | Erzähler | open_run_duration | Warm up, eat, and check the rumor at the blockhouse | the blockhouse | 105/68 | 21.6 s |
| 152 | I sit by the fire and tell the cook: yes to the bowl at three copper, and bread too if it's hot. | Erzähler | open_run_duration | Buy the stew properly at the agreed price | the blockhouse | 105/68 | 19.1 s |
| 153 | I tell the butcher's man: I'll go take a proper look at that culvert fence corner now, while the light holds. | Erzähler | open_run_duration | Head out to inspect the culvert fence corner | Valedorn Crown | 105/68 | 19.1 s |
| 154 | I step aside and let the horseman come up, then greet him and ask how bad the blockage is and whether he's seen anything strange at the culv… | Erzähler | open_run_duration | Talk to the horseman at the fallen beech | Valedorn Crown | 105/68 | 26.0 s |
| 155 | I tell the horseman: not Guild work, just a look in daylight, and thank him — then ask whether the warden at the tollhouse is a talkative so… | Erzähler | open_run_duration | Learn about the tollhouse warden before approaching | Valedorn Crown | 105/68 | 17.5 s |
| 156 | I climb the bole of the fallen beech and cross over toward the tollhouse stile. | Erzähler | open_run_duration | Get past the blockage toward the culvert corner | Valedorn Crown | 105/68 | 19.1 s |
| 157 | I call the farmhand over and ask how he crosses the beech so easy, and whether he'll show me the way over. | Erzähler | open_run_duration | Get past the blocked road by learning the farmhand's route | Valedorn Crown | 105/68 | 16.3 s |
| 158 | I follow the farmhand's route: foot in the elbow fork, hand over the fork, along the top, and drop off the crown onto the soft far grass. | Erzähler | open_run_duration | Cross the fallen beech using the farmhand's instructions | Valedorn Crown | 105/68 | 21.2 s |
| 159 | I accept the farmhand's offer: I get up the far end of the trunk while he stands at the top of the fork, and I take his hand to be hauled ov… | Erzähler | open_run_duration | Cross the beech with the farmhand's help | Valedorn Crown | 105/68 | 36.5 s |
| 160 | I go round by the root-plate with the farmhand — up over the dirt and root where it grips, taking his hand at the high lip if it's slick. | Erzähler | open_run_duration | Cross the beech block via the root-plate with the farmhand's help | Valedorn Crown | 105/68 | 48.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 5 (notiert vor Zug 6): The questboard result was empty (no new contracts confirmed); I previously had no wolf pelts confirmed, so I dropped that offer.
- zu Zug 7 (notiert vor Zug 8): Registered as Novice, Power Rank F; registration cost confirmed (-20 copper, 30 left).
- zu Zug 13 (notiert vor Zug 14): Engine shows dog HP 23/23 and ENGAGED — my ambush strike did not yet land damage.
- zu Zug 18 (notiert vor Zug 19): HUD still shows contract 0/1 defeated; waiting on the warden's log to settle the count.
- zu Zug 21 (notiert vor Zug 22): Turn-in refused again: engine still counts 0/1; the warden's mark travels by the evening courier, so payment must wait until after that. Clerk says return tomorrow or after the courier.
- zu Zug 22 (notiert vor Zug 23): Turn-in must wait for the evening courier or tomorrow morning; clerk confirmed returns come through before the morning bell.
- zu Zug 25 (notiert vor Zug 26): Butchers say there may be a second dog; the turn-in contract still shows 0/1 until the courier arrives.
- zu Zug 26 (notiert vor Zug 27): Engine confirmed I'm at the verge now, not inside the yard; turn-in still pending courier, 0/1.
- zu Zug 27 (notiert vor Zug 28): System earlier said I was on the verge while narration now describes me re-entering through the gate; HUD confirms verge. Contract still 0/1 pending courier.
- zu Zug 28 (notiert vor Zug 29): Engine says I'm still on the verge and did NOT reach the den, though narration described the den, skull and fresh tracks. Contract still 0/1. Yard man left to fetch a drover; I stayed within shouting distance but he's now gone.
- zu Zug 29 (notiert vor Zug 30): Engine still places me at the verge despite narration reaching the den twice; contract turn-in still 0/1 pending the courier.
- zu Zug 30 (notiert vor Zug 31): Engine again refused my two moves to the den (NOT ARRIVED at the verge), though narration described reaching it twice; contract still 0/1. Returning to the yard worked and the HUD now confirms the yard.
- zu Zug 31 (notiert vor Zug 32): Engine repeatedly refused my den moves earlier (NOT ARRIVED at the verge) while narration described reaching it twice; contract turn-in still 0/1 pending the courier.
- zu Zug 32 (notiert vor Zug 33): Engine cleared both open prices (supper, bench) as not bought, though narration gave the bread and bench freely — noted as contradiction; now set at the gap with Odd Tom at dusk.
- zu Zug 33 (notiert vor Zug 34): HUD still shows Butchers' yard while narration has me at the fence gap with Tom; drovers' tally argument heard from the yard, one man walked off toward the city gate.
- zu Zug 34 (notiert vor Zug 35): HUD still says Butchers' yard while narration puts me at the fence gap with Tom — location mismatch persists.
- zu Zug 35 (notiert vor Zug 36): HUD now shows the Drover present in the yard with us at the fence side; two lost cattle may tie into the dog hunt.
- zu Zug 36 (notiert vor Zug 37): HUD still says Butchers' yard though narration has us at the fence gap; drover's offer needs an answer tonight.
- zu Zug 37 (notiert vor Zug 38): HUD still shows Butchers' yard while narration has us at the fence gap; location mismatch persists.
- zu Zug 38 (notiert vor Zug 39): Deal with Ellery recorded as a promise in the HUD. Engine earlier cleared supper and bench as not bought — watch whether sleeping is treated as a purchase this time.
- zu Zug 41 (notiert vor Zug 42): HUD still says Butchers' yard gate while narration has us well onto the common; engine marked the move NOT ARRIVED, so I restate it.
- zu Zug 42 (notiert vor Zug 43): Engine twice marked the common move NOT ARRIVED with location stuck at Butchers' yard gate even though narration had us well out; restating the travel explicitly.
- zu Zug 43 (notiert vor Zug 44): Engine still says NOT ARRIVED with location pinned at Butchers' yard gate while narration has us at the hedge; trying an explicit exit through the gate as the first step.
- zu Zug 44 (notiert vor Zug 45): Engine has now three times refused the common move while narration plays it out; trying a plain two-step move in one message. HUD location still Butchers' yard gate.
- zu Zug 45 (notiert vor Zug 46): Fourth NOT ARRIVED for the same leg; narration and HUD location disagree every turn.
- zu Zug 46 (notiert vor Zug 47): Five consecutive NOT ARRIVED results while narration has us far out on the common; HUD pinned at Butchers' yard gate. Latest refusal named 'roadside verge outside Alderwatch' as the next unreachable node, so I try a minimal step toward it.
- zu Zug 47 (notiert vor Zug 48): Narrator twice played us out to the hedge but the engine only booked up to the verge lane mouth; moving in small recorded steps along the lane.
- zu Zug 49 (notiert vor Zug 50): HUD location still says 'roadside verge outside Alderwatch' while narration books us at the pond; same lag pattern as before.
- zu Zug 50 (notiert vor Zug 51): Engine result still booked the previous legs onto the verge lane despite narration at pond; HUD location lags behind the actual scene.
- zu Zug 52 (notiert vor Zug 53): HUD still pins 'roadside verge outside Alderwatch' while narration books us at the pond hedge; HUD location continues to lag.
- zu Zug 54 (notiert vor Zug 55): HUD location still says 'roadside verge outside Alderwatch' while the scene is at the blackthorn hedge; same lag. Quest shows 0/1 defeated, dog confirmed as target.
- zu Zug 55 (notiert vor Zug 56): Engine refused the rush because no movement was declared; also it now shows the dog as unaware while narration has it alert — noted.
- zu Zug 56 (notiert vor Zug 57): Engine twice refused attack because no declared movement; HUD location still says 'roadside verge outside Alderwatch' despite pond-hedge scene, same lag.
- zu Zug 57 (notiert vor Zug 58): Engine refused three declared attacks, last time even with explicit movement wording — possibly movement must be its own message. Ellery blocks rushing; his offered plan is to wait in the grass or trail it through the hedge.
- zu Zug 58 (notiert vor Zug 59): Movement finally resolved as its own message: dog moved MEDIUM→SHORT; HUD location still shows 'roadside verge outside Alderwatch' despite pond-hedge scene.
- zu Zug 59 (notiert vor Zug 60): Engine again refused the attack at SHORT; a pure movement message worked last time (MEDIUM→SHORT), so I declare the closing step alone.
- zu Zug 61 (notiert vor Zug 62): Combat resolved cleanly once movement was its own message; dog defeated, +60 XP, Level 2. HUD location still shows 'roadside verge outside Alderwaitch' lag noted earlier; Ellery and Tom now show awareness:unaware despite standing beside me.
- zu Zug 63 (notiert vor Zug 64): Stat points assigned (VIT 7, AGI 9). HUD location still shows 'roadside verge outside Alderwatch' while the scene reads as a common/pond area.
- zu Zug 64 (notiert vor Zug 65): HUD location still lags: 'roadside verge outside Alderwatch' while the scene is well along the lane; dead Feral Dog B still listed as present, which is fine for a corpse.
- zu Zug 65 (notiert vor Zug 66): Search at the alders failed cleanly on rain-washed ground; three search options offered. HUD location still shows 'roadside verge outside Alderwatch' with dead Feral Dog B still listed as present.
- zu Zug 70 (notiert vor Zug 71): System asked which skill the lunge used; answering Basic Attack.
- zu Zug 71 (notiert vor Zug 72): Combat range matters: engine distinguishes ENGAGED vs SHORT; basic attacks need ENGAGED.
- zu Zug 73 (notiert vor Zug 74): Combat ended cleanly: Razor Cut one-shot the dog (28 dmg), +60 XP, loot auto-accepted (pelt, 3 fangs). Contract Hunt the Feral Dog shows 2/1 kills — may be turn-in ready at the Guild.
- zu Zug 74 (notiert vor Zug 75): Contract shows 2/1 kills — I may have overfilled the goal; will confirm at the Guild office. Tom warns more dogs may use the same hedge gap.
- zu Zug 76 (notiert vor Zug 77): Location mismatch: HUD says Butchers' yard but narration has me at the Guild hall; clerk confirms the verge dog contract is ready for turn-in and no second dog contract is on the board.
- zu Zug 78 (notiert vor Zug 79): Turn-in succeeded at second attempt once I was actually at the Guild hall: +35 cp, +115 XP, quest completed.
- zu Zug 80 (notiert vor Zug 81): Contract accepted, 0/3; clerk mentioned forty copper on turn-in while the board said three silver ten — minor discrepancy to check at payout.
- zu Zug 81 (notiert vor Zug 82): Turn-in reward discrepancy noted earlier: board said 3s10, clerk said 40 cp — check at payout.
- zu Zug 84 (notiert vor Zug 85): Engine confirmed hazel bend as location; the track destination beyond it was not reached yet — moving there explicitly now.
- zu Zug 86 (notiert vor Zug 87): HUD still shows hazel bend while narration clearly has me at the tannery fence gap — location contradiction again; engine already refused that arrival once, acting from the newest narration carefully.
- zu Zug 87 (notiert vor Zug 88): HUD location still 'hazel bend' though I'm at the fence gap — location mismatch persists. Search confirmed two dogs inside.
- zu Zug 88 (notiert vor Zug 89): HUD location still 'hazel bend' though I'm at the tannery fence — persistent mismatch. Both dogs' awareness now shown unknown; the free one is LONG range.
- zu Zug 89 (notiert vor Zug 90): HUD still shows hazel bend though the scene is clearly at the tannery fence gap; System asks which skill to use.
- zu Zug 90 (notiert vor Zug 91): System confirmed Razor Cut can't reach LONG range; dog retreated into the gap with partial cover. HUD location still reads 'hazel bend' though the scene is the tannery fence gap.
- zu Zug 91 (notiert vor Zug 92): HUD location still reads 'hazel bend' while the scene is clearly at the tannery fence gap — persistent mismatch.
- zu Zug 92 (notiert vor Zug 93): Level-up happened but my #assign wasn't accepted as JSON; will spend the 5 free points in the next System command.
- zu Zug 94 (notiert vor Zug 95): DEX isn't a valid stat here; correct name is AGI. HUD still reads 'hazel bend' though the scene is the tannery yard.
- zu Zug 95 (notiert vor Zug 96): Narration says I already hold the pelt and fangs (2 kills total per HUD), though the take was refused. Chain dog watched without advancing; seems no immediate threat at its chain length.
- zu Zug 96 (notiert vor Zug 97): HUD still shows the quest counter as 0/3 defeated despite 3 kills total; location still reads 'hazel bend' while I have walked out onto the west road.
- zu Zug 98 (notiert vor Zug 99): HUD: Dog F awareness 'unknown', E and G unaware; quest still 0/3.
- zu Zug 100 (notiert vor Zug 101): Engine twice refused because it says no movement was declared despite the sprint wording; location panel now reads culvert before the tollhouse, G still 'unaware' while it advances.
- zu Zug 101 (notiert vor Zug 102): Engine keeps refusing charges because the closing move isn't accepted as declared movement; G is approaching on its own and will be ENGAGED soon.
- zu Zug 103 (notiert vor Zug 104): Dogs will not approach after their leader's death; the engine only accepts closing if I declare the movement myself.
- zu Zug 104 (notiert vor Zug 105): System again refused closing despite movement wording; trying fully explicit distance declaration.
- zu Zug 105 (notiert vor Zug 106): Closing to ENGAGED is refused repeatedly even with explicit SHORT→ENGAGED wording; dogs won't approach. Engine seems to block voluntary closing while enemies hold distance — treating as unapproachable this encounter.
- zu Zug 106 (notiert vor Zug 107): Engine accepted the retreat as in progress ('not a completed escape'); HUD still shows me at the culvert with both dogs aware — closing to ENGAGED seems systematically blocked while they hold ground.
- zu Zug 110 (notiert vor Zug 111): HUD quest still shows 0/3 defeated despite my culvert kill being narrated earlier — contradiction noted.
- zu Zug 111 (notiert vor Zug 112): Quest panel still reads 0/3 despite the narrated culvert kill; Berrin is holding his wagons until I return.
- zu Zug 112 (notiert vor Zug 113): Guild confirms the culvert kill went under yesterday's closed contract, so the 3-dog cull still shows 0/3 — the arithmetic is now clear, no contradiction left.
- zu Zug 116 (notiert vor Zug 117): System says active scene has no targetable actor although the narrator showed the dog at the den mouth — possible scene mismatch between narration and combat state.
- zu Zug 117 (notiert vor Zug 118): Second refusal: active scene has no targetable actor though narration and HUD show the dog at the den mouth — scene/narration desync persists.
- zu Zug 118 (notiert vor Zug 119): Scene desync resolved by stepping out: dog now targetable as Feral Dog H, but it retreated inside and two or more dogs breathe in the den at dusk — withdrawing rather than fighting in the dog's favored half-dark.
- zu Zug 120 (notiert vor Zug 121): Warden let me in on Guild-work terms but mentioned a one-copper after-bell toll with a plain-say option; unclear if payment is recorded — will check HUD after paying.
- zu Zug 122 (notiert vor Zug 123): Engine says Berrin's stew offer was priced as open — I'll see if eating it is recorded. Warden's toll explicitly waived.
- zu Zug 123 (notiert vor Zug 124): Stew arrived as narration only; engine flagged the price as open, so eating is unconfirmed — will watch for a confirmation of the bowl being taken. New lead: Ellery's first-light offer and Berrin's sweeper conflict at dawn; Coll is present at the blockhouse door.
- zu Zug 124 (notiert vor Zug 125): Stew is now confirmed as an item (bowl). New timing wrinkle: Coll says yard horn at grey light while Berrin said the block — and Ellery also wants first light. Will sort the meeting order at the horn.
- zu Zug 125 (notiert vor Zug 126): Woke at the blockhouse as planned; horn and Ellery both on time. HUD says 0/3 on the dog count contract — the den is not yet cleared.
- zu Zug 130 (notiert vor Zug 131): System refused the descriptive target; scene labels present people as SHORT and no feral dog as a scene target yet — retrying with the plain name from the HUD.
- zu Zug 131 (notiert vor Zug 132): System scene lists only Ellery and Coll; the dogs resist every descriptive target — trying the bare contract name.
- zu Zug 133 (notiert vor Zug 134): Combat refuses the dogs as targets while the active scene names only Ellery and Coll; the same failure twice on the same gap-dog — switching from target naming to movement to trigger the encounter.
- zu Zug 135 (notiert vor Zug 136): Combat refused again on range: Basic Attack reaches ENGAGED at most; must close before attacking.
- zu Zug 140 (notiert vor Zug 141): Contract shows 2/3 — one more dog still counts toward the cull.
- zu Zug 147 (notiert vor Zug 148): The earlier move failed only on 'watching for the bullocks' as pending activity; the HUD confirms we are at the willow hollow with the bullocks found.
- zu Zug 149 (notiert vor Zug 150): HUD still lists Feral Dog K as present/LONG though narration had it move off into the gorse — watching whether that clears on the next result.
- zu Zug 153 (notiert vor Zug 154): HUD lists the Feral Dog quest as 2/3 and confirms I'm on the road before the tollhouse; the fallen beech blocks the way to the culvert.
- zu Zug 154 (notiert vor Zug 155): Goals mention meeting Berrin's sweeper at the block at dawn — that dawn lead may already be past; also the old root-plate den goal. Feral dog quest now shows 2/3 defeated but 3 kills total, an odd counting mismatch.
- zu Zug 156 (notiert vor Zug 157): Climb attempt failed on a wet-boled check — dropped back to the near ditch, no damage. HUD confirms farmhand now present on the far verge.
- zu Zug 159 (notiert vor Zug 160): Three failed climb attempts on the wet bark; the game keeps telling me clearly I'm still on the near side. Big dog prints lead round the root-plate toward the blackthorn field.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t14 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t60 | 61 | 1 | – | ja | 1 | gewonnen, 60 XP |
| enc.t68r | 72 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t87 | 92 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t95 | 102 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t120r | 136 | 2 | – | nein | 2 | gewonnen, 120 XP |

## Quests

- **Hunt the Feral Dog on the Verge** — active (Zug 9) → completed (Zug 78)
  - Aufgabe: Kill 1 feral dog at roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dog killed at roadside verge outside Alderwatch.
- **Marsh Ants in the Wickhollow Reedbeds** — expired (Zug 79)
  - Aufgabe: Kill 4 marsh ant at Wickhollow reedbeds. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 marsh ant killed at Wickhollow reedbeds.
- **Orchard Boar Cull at Pommel Rise** — expired (Zug 79)
  - Aufgabe: Kill 2 wild boar at Pommel Rise orchard. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 wild boar killed at Pommel Rise orchard.
- **Clear the Old Crown Catacombs, Level 1** — expired (Zug 79), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **The Ferryman's Lucky Penny** — expired (Zug 79)
  - Aufgabe: Recover the widow Berta's lucky ferry penny lost at the Old Alder Ford and bring it back to the Guild hall.
  - Endzustand: The lucky ferry penny is recovered from the Old Alder Ford and returned to the Guild hall for the widow Berta.
- **Cull the feral dogs on the roadside verge** — active (Zug 80)
  - Aufgabe: Kill 3 feral dogs at roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 feral dogs killed at roadside verge outside Alderwatch.

## Auffälligkeiten

- Zug 5, Nachricht 9 (board_failed): the board generator failed
- Zug 28, Nachricht 55 (planner_repaired): the planner's first answer needed a repair
- Zug 32, Nachricht 63 (planner_repaired): the planner's first answer needed a repair
- Zug 47, Nachricht 94 (extraction_repaired): the extractor's first answer needed a repair
- Zug 72, Nachricht 143 (planner_repaired): the planner's first answer needed a repair
- Zug 72, Nachricht 144 (extraction_repaired): the extractor's first answer needed a repair
- Zug 104, Nachricht 207 (planner_repaired): the planner's first answer needed a repair
- Zug 119, Nachricht 237 (planner_repaired): the planner's first answer needed a repair
- Zug 127, Nachricht 253 (planner_repaired): the planner's first answer needed a repair
- Zug 127, Nachricht 253 (finish): plan ended with finish_reason "length"
- Zug 134, Nachricht 267 (planner_repaired): the planner's first answer needed a repair
- Zug 134, Nachricht 268 (extraction_repaired): the extractor's first answer needed a repair
- Zug 152, Nachricht 303 (planner_repaired): the planner's first answer needed a repair
- Zug 157, Nachricht 314 (extraction_repaired): the extractor's first answer needed a repair
- Zug 160, Nachricht 320 (extraction_repaired): the extractor's first answer needed a repair
- Zug 160, Nachricht 320 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 160, Nachricht 320 (finish): extract ended with finish_reason "length"
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 27× keine gültige JSON-Entscheidung (Züge 5, 12, 13, 16, 17, 21, 24, 30, 50, 52, 69, 72, 79, 86, 88, 93, 94, 98, 100, 110, 114, 126, 145, 146, 147, 149, 153)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 2 Aufruf(e) mit finish_reason "length" (Nr. 356 plan, Nr. 454 extract)

System-Panels: CLARIFY 5, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 3, schema 14, population 2, standpoint_evidence 13, world_rule 5, quest_count 3, regard_evidence 3, guild_canon 1, engine_booked 1, offer 4, thread_change 15, no_go 3, scene_context 43, passage 8, arrival_evidence 2, party_decision 6, plan_place 2, plan_evidence 2, anchor_first_contact 4, anchor_scope 2, anchor_value 2, regard_holder 2, coin_evidence 1, time_authority 4, attack_commitment 2, group_unclear 1, engine_owned_fact 1, creature_continuity 4, knowledge_source 1, regard_value 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 27/160 Erstantworten ungültig (16.9 %); 27 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 162 | 7 | 1.1 s | 2.3 s | 14789 | 12544 | 116 | 45 | stop 161, length 1 | 1 |
| narrator | 142 | 0 | 4.1 s | 6.0 s | 13179 | 9216 | 532 | 109 | stop 142 | 0 |
| extract | 147 | 4 | 5.3 s | 13.7 s | 16650 | 13696 | 584 | 317 | stop 146, length 1 | 1 |
| board | 4 | 1 | 9.1 s | 11.9 s | 3563 | 1664 | 1764 | 380 | stop 4 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 57:47 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.5 s) | 0:29 min |
| 160 Züge, Spiel (Senden bis HUD nach der Extraktion) | 44:57 min — Median 16.1 s, p90 25.8 s, max 48.2 s |
| 160 Züge, Spieler-Entscheidung | 3:31 min — Median 1.2 s, 27 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:03 min / 0:35 min / 11:47 min / 17:26 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:07 min, 80 Züge ≈ 24:14 min (ohne Einrichtung) |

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
