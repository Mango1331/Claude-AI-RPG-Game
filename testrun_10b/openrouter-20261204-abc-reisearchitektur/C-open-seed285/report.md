# Avereth Live-Test 20261204-180739Z-travel_abc

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc („A/B/C travel comparison — natural movement, revisits and new places“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious traveller: always on the move, eager to see the next street, building, road or landmark, returns to places that were useful or interesting, keeps actions short and concrete
- **Züge:** 40 · **Dauer:** 12:20 min · **LLM-Aufrufe der Engine/des Erzählers:** 112
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 1 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 6
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | a22d03a589cf (experiment/285c-open-arrival) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/openrouter.mjs |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8123, Start 14.0 s |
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
| Kampagne | Chat „Avereth Live 20261204-180739Z-travel_abc“, Seed 285 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 40 | 80 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Rogue base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue in the creation menu | public roadside verge outside Alderwatch | 80/60 | 2.8 s |
| 2 | I pick Razor Cut and Piercing Thrust. | Engine (Menü/Rückfrage) | creation_complete | Finish creation with two chosen Rogue skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I set off along the road toward Alderwatch's gate. | Erzähler | open_run_duration | Travel to town and explore | Alderwatch gate | 80/60 | 14.4 s |
| 4 | I pass through the gate and walk down the main street toward the market. | Erzähler | open_run_duration | Enter Alderwatch and head for the market | Alderwatch market square | 80/60 | 12.9 s |
| 5 | I pass the quarrelling pair and browse the stalls for a merchant who sells daggers or light armour. | Erzähler | open_run_duration | Look for gear merchants at the market | Tam Hesketh's smithy and armory | 80/60 | 19.2 s |
| 6 | #bag | System (Befehl) | open_run_duration | Check money before buying gear from Tam | Tam Hesketh's smithy and armory | 80/60 | 2.7 s |
| 7 | Tam, I like the fitted light armor, but I only carry 50 copper — can you let it go for that? | Erzähler | open_run_duration | Try to buy the fine light armor within my means | Tam Hesketh's smithy and armory | 80/60 | 13.6 s |
| 8 | Tam, I'll take the common leather armor at 48 copper — that I can pay now. | Erzähler | open_run_duration | Buy the affordable common leather armor and continue exploring | Tam Hesketh's smithy and armory | 80/60 | 9.1 s |
| 9 | I thank Tam, put on the jerkin, and head back down the lane toward the well and the market square. | Erzähler | open_run_duration | Leave the smithy and return to the square to keep exploring | Alderwatch market square | 80/60 | 8.8 s |
| 10 | I leave the square and walk to the Alderwatch Guild hall to ask about the north road escort work Tam mentioned. | Erzähler | open_run_duration | Find the Guild hall and ask about the escort offer | Adventurers' Guild hall, Alderwatch | 80/60 | 13.0 s |
| 11 | I ask the clerk about the north road escort work Tam mentioned, and say I'd like to register as well. | Erzähler | open_run_duration | Ask about escort work and register at the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 9.3 s |
| 12 | I tell the clerk I'll come back with the two silver, and ask if there's any paid work or a board slip a Novice can take that pays the same d… | Erzähler | open_run_duration | ExploreGuildDayWork | Adventurers' Guild hall, Alderwatch | 80/60 | 25.5 s |
| 13 | I take the wolf cull slip off the board — the one on the public roadside verge, 3 silver — and ask the clerk to read me the full wording on … | Erzähler | open_run_duration | Accept the level-1 wolf cull for same-day pay | Adventurers' Guild hall, Alderwatch | 80/60 | 10.3 s |
| 14 | Then I need the two silver first. I thank the clerk, leave the slip on the counter, and head out of the Guild hall toward the north gate and… | Erzähler | open_run_duration | Leave the Guild and scout the wolf verge east of the north gate | public roadside verge outside Alderwatch | 80/60 | 15.9 s |
| 15 | I walk over to the drover watching me and ask where the wolves have been seen along this verge, and whether the one with the rope round its … | Erzähler | open_run_duration | Ask the drover about wolf sightings on the verge | public roadside verge outside Alderwatch | 80/60 | 18.0 s |
| 16 | "Just me, I'm afraid. I'll go look at the culvert before anything else — I've no Guild paper yet, so I'm only scouting." I walk along the ve… | Erzähler | open_run_duration | Scout the culvert wolf from a distance before deciding | public roadside verge outside Alderwatch | 80/60 | 12.5 s |
| 17 | I back away from the culvert slowly and return to the drovers' yard, telling the drover the wolf is there now, and ask whether any of his me… | Erzähler | open_run_duration | Recruit help from the drovers before confronting the wolf | drovers' yard | 80/60 | 24.2 s |
| 18 | "One copper each is all my purse allows — two of your men stand at the hedge ends and make noise while I face it. Deal?" | Engine (Menü/Rückfrage) | open_run_duration | Hire the drovers' help at the reduced price | drovers' yard | 80/60 | 4.5 s |
| 19 | I quote the drover's own offer back to him: "You said — for two coppers each your men will walk at it with sticks; for one copper they'll st… | Erzähler | open_run_duration | Accept the drover's confirmed one-copper hedge-end offer | drovers' yard | 80/60 | 28.5 s |
| 20 | I walk out with Pi and Tommo to the culvert hedge break and face the rope-necked wolf while the two men make noise at the hedge ends. | Erzähler | open_run_duration | Confront the culvert wolf with hired noise-makers | culvert hedge break | 80/60 | 29.8 s |
| 21 | I draw my knife and circle toward the wolf along the hedge line, keeping the noise at my back, and strike when I'm in range. | Erzähler | open_run_duration | Attack the rope-necked wolf | culvert hedge break | 70/60 | 14.6 s |
| 22 | I finish it with a Piercing Thrust to the throat. | Erzähler | open_run_duration | Kill the wolf while it's at 1 HP | culvert hedge break | 70/60 | 13.2 s |
| 23 | I pay Pi and Tommo the two coppers owed, then walk back with them to Tam's yard to collect and have my arm seen to. | Engine (Menü/Rückfrage) | open_run_duration | Pay the debt and return to the drovers' yard | culvert hedge break | 70/60 | 6.4 s |
| 24 | One copper to each of them. I pay Pi one copper and Tommo one copper, then walk back with them to Tam's yard to collect and have my arm seen… | Erzähler | open_run_duration | Pay the hired helpers and return to Tam's yard | Tam Hesketh's smithy and armory | 70/60 | 15.6 s |
| 25 | I tell Tam the wolf is dead, hand him the pelt and two fangs, ask him to see to my arm, and settle the two coppers I owe for his men's noise… | Erzähler | open_run_duration | Report to Tam, get treated, pay the drover's debt | Tam Hesketh's smithy and armory | 70/60 | 21.4 s |
| 26 | #pay dec.pay.t22.3 | System (Befehl) | open_run_duration | Pay Tam the two coppers owed via the payment card | Tam Hesketh's smithy and armory | 70/60 | 3.0 s |
| 27 | Debt settled, I thank Tam for the bandage and step out of the smithy, then walk to the market square to see what's there. | Erzähler | open_run_duration | Continue exploring Alderwatch, head to the market | Alderwatch market square | 70/60 | 20.9 s |
| 28 | I walk over to the tinkler's cart and ask what he has for sale. | Erzähler | open_run_duration | Visit a merchant at the market | Alderwatch market square | 70/60 | 13.3 s |
| 29 | I ask the tinkler how much he wants for the good knife. | Erzähler | open_run_duration | Ask the knife price | Alderwatch market square | 70/60 | 11.7 s |
| 30 | Eight silver is beyond my purse just now — I thank the tinkler and step away, then cross toward the Guild hall to see what work is posted th… | Erzähler | open_run_duration | Decline the knife and head to the Guild hall | Adventurers' Guild hall, Alderwatch | 70/60 | 17.5 s |
| 31 | I take the wolf cull slip from the board and ask the clerk to accept the contract for the roadside verge outside the walls. | Erzähler | open_run_duration | Accept the novice wolf cull contract | Adventurers' Guild hall, Alderwatch | 70/60 | 8.5 s |
| 32 | Two silver is more than I have in hand — I thank the clerk and step back from the counter, then head out of the Guild hall and back toward T… | Erzähler | open_run_duration | Leave the Guild hall unpaid and seek work or debt resolution at Tam's smithy | Tam Hesketh's smithy and armory | 70/60 | 14.4 s |
| 33 | I tell Tam I've come back about that escort arrangement of his, and ask whether there's paid work I can do for him today — I need two silver… | Erzähler | open_run_duration | Seek paid work at the smithy to earn the registration fee | Tam Hesketh's smithy and armory | 70/60 | 15.1 s |
| 34 | Yes — I take the striker's day. First bell at one, and I'll work till the last quench for the two silver. | Erzähler | open_run_duration | Accept the day's striker work at Tam's smithy | Tam Hesketh's smithy and armory | 70/60 | 17.5 s |
| 35 | I wash my arms at the pump, thank Tam, and head to the Guild hall to pay the two silver registration fee. | Erzähler | open_run_duration | Return to the Guild hall and pay registration with the earned two silver | Adventurers' Guild hall, Alderwatch | 70/60 | 18.1 s |
| 36 | I lay the two silver on the counter and give the clerk my name to write as Alaric, asking him to complete the registration. | Erzähler | open_run_duration | Pay the Guild registration fee | Adventurers' Guild hall, Alderwatch | 70/60 | 15.3 s |
| 37 | I head back out of the Guild hall and return to Tam's smithy, telling Tam the two silver never made it into my pouch and asking whether I le… | Erzähler | open_run_duration | Return to Tam's smithy to recover the lost two silver or earn them again | Tam Hesketh's smithy and armory | 70/60 | 15.9 s |
| 38 | I take Tam up on the loan — stand me the two silver now against the escort work, and we settle it when the caravan comes through. | Erzähler | open_run_duration | Accept Tam's offer to stand the two silver Guild fee against future escort work | Tam Hesketh's smithy and armory | 70/60 | 13.6 s |
| 39 | I pocket the two silver high in the pouch like Tam said, hurry back to the Guild hall, and lay the two silver on the counter to complete my … | Erzähler | open_run_duration | Pay the Guild registration fee with Tam's loaned silver | Adventurers' Guild hall, Alderwatch | 70/60 | 12.5 s |
| 40 | Yes — here are the two silver. Pay the fee and write me in as Alaric, Novice. | Erzähler | open_run_duration | Pay the Guild registration fee with Tam's loaned silver | Adventurers' Guild hall, Alderwatch | 70/60 | 15.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): ENGINE RESULT said NOT ARRIVED while the HUD places me at Alderwatch gate; narrator's gate scene matched the HUD, so I continue from there.
- zu Zug 6 (notiert vor Zug 7): Bag shows only 5 silver (50 cp); fine light armor costs 56 cp, so I am 6 copper short.
- zu Zug 10 (notiert vor Zug 11): Bag shows 2 copper after the armor; registration costs two silver which I don't have — watch for a refusal on funds.
- zu Zug 11 (notiert vor Zug 12): Registration confirmed to cost two silver; I only have 2 copper, so I stay unregistered for now.
- zu Zug 13 (notiert vor Zug 14): Refusal clear: not a Guild member, quest.accept blocked until the two silver registration is paid. Wolf proof: head, marked ears, or a collar bell; one verge wolf wears a frayed rope.
- zu Zug 18 (notiert vor Zug 19): System asked me to quote the exact voluntary offer before party/payment resolves; the drover gave two tiers and I accepted the cheaper.
- zu Zug 25 (notiert vor Zug 26): Tam refused coins from Alaric's hand at the field per the deal terms; the engine produced a NOT PAID card to settle the debt.
- zu Zug 26 (notiert vor Zug 27): Debt card paid successfully (0 cp left). Note: Pi earlier refused coppers from my hand in the field but the engine recorded the deal as a debt to Tam — settled now.
- zu Zug 29 (notiert vor Zug 30): Good knife is 140 cp binding; I have no coppers left after paying Tam, so I moved on.
- zu Zug 30 (notiert vor Zug 31): HUD 'Here' still lists the old drover debt (two coppers) which I already settled via #pay — possible stale panel or a second component of the deal; will check #audit if it reappears.
- zu Zug 31 (notiert vor Zug 32): HUD still lists the drover debt (one copper per man) even though the engine confirmed payment via #pay last turn — stale panel or second component; will verify with #audit/#journal if it keeps appearing.
- zu Zug 34 (notiert vor Zug 35): Paid work completed and two silver received from Tam per his own offer; turn 35 of 40, continuing the run.
- zu Zug 35 (notiert vor Zug 36): Tam's day-work paid off as promised; narration shows the hall busy yet HUD says nobody present besides Alaric — minor panel mismatch.
- zu Zug 36 (notiert vor Zug 37): Narrator confirmed my pouch was empty though the engine last turn seemed to record the two silver as received — coin lost between smithy and Guild counter or a tracking mismatch.
- zu Zug 39 (notiert vor Zug 40): Engine first flagged 'arrival pending' last turn, but the newest System panel shows me at the Guild counter and the clerk now asks whether I want to pay — paying now.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t19 | 21 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

Keine angenommen.


## Auffälligkeiten

- Zug 19, Nachricht 37 (planner_repaired): the planner's first answer needed a repair
- Zug 20, Nachricht 40 (extraction_repaired): the extractor's first answer needed a repair
- Zug 24, Nachricht 47 (planner_repaired): the planner's first answer needed a repair
- Zug 27, Nachricht 53 (planner_repaired): the planner's first answer needed a repair
- Zug 34, Nachricht 67 (planner_repaired): the planner's first answer needed a repair
- Zug 39, Nachricht 77 (planner_repaired): the planner's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 16× keine gültige JSON-Entscheidung (Züge 5, 6, 7, 8, 9, 10, 12, 17, 18, 20, 25, 28, 29, 33, 34, 37)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: scene_context 1, world_rule 8, guild_canon_price 2, knowledge_source 2, party_decision 1, population 1, quest 1, regard_evidence 3, schema 5, recover 1, coin_evidence 2, thread_change 2, time_authority 1, guild_canon 2, ambient 2, promise_evidence 1, pc_inventory 1, thread_source 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 16/40 Erstantworten ungültig (40.0 %); 16 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 41 | 5 | 1.2 s | 3.1 s | 13908 | 12608 | 132 | 52 | stop 41 | 0 |
| narrator | 34 | 0 | 4.5 s | 6.8 s | 13200 | 9216 | 546 | 82 | stop 34 | 0 |
| extract | 35 | 1 | 4.8 s | 9.5 s | 15926 | 13568 | 736 | 284 | stop 35 | 0 |
| board | 2 | 1 | 7.2 s | 7.4 s | 4313 | 2304 | 1523 | 11 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 12:20 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 14.0 s) | 0:29 min |
| 40 Züge, Spiel (Senden bis HUD nach der Extraktion) | 9:22 min — Median 14.0 s, p90 24.2 s, max 29.8 s |
| 40 Züge, Spieler-Entscheidung | 0:58 min — Median 1.4 s, 16 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:04 min / 0:14 min / 2:54 min / 3:10 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 15.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 10:20 min, 80 Züge ≈ 20:39 min (ohne Einrichtung) |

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
