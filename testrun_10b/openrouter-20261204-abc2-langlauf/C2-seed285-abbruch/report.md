# Avereth Live-Test 20261204-195242Z-travel_abc2

## Kurzfassung

- **Ergebnis:** extractor_failed — turn 48: the World Extractor failed after story message 96; its world changes were not committed (report is not valid JSON)
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc2 („A / C-offen / C-modified — natural long play: getting around, places, people, dungeons“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious adventurer: likes to see new streets, buildings, roads and wild places, talks to the people he meets, takes up small jobs and leads that promise something interesting, goes back to places and people that were useful or friendly, keeps actions short and concrete
- **Züge:** 48 · **Dauer:** 13:36 min · **LLM-Aufrufe der Engine/des Erzählers:** 136
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 1 Verkäufe (15 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 9
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | caff68c496c1 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8124, Start 15.5 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8790/r/C2-s285/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8790/r/C2-s285/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261204-195242Z-travel_abc2“, Seed 285 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue in character creation | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I choose Razor Cut and Evasive Step as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two chosen Rogue skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I walk into Alderwatch and look for the Guild hall. | Erzähler | open_run_duration | Enter town and find the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 17.4 s |
| 4 | "Registration, please. What does it cost?" | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 10.8 s |
| 5 | I write my name, Alaric, and slide the sheet and two silver back to the clerk. | Erzähler | open_run_duration | Pay and register at the Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 11.6 s |
| 6 | "Since the board's empty — anything a fresh Novice could do around town till midday?" | Erzähler | open_run_duration | Ask the clerk for local leads while waiting for contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 12.7 s |
| 7 | I thank the clerk, pocket my plate, and head out to the Green Kettle inn to ask about caravan work. | Erzähler | open_run_duration | Follow the inn lead | Green Kettle inn | 80/60 | 16.4 s |
| 8 | I walk over to Hesse's table and say, "I hear you're one guard short for Crownheart. I'm new with the Guild, but I'm handy with a blade — wh… | Erzähler | open_run_duration | Ask the caravan master for guard work | Green Kettle inn | 80/60 | 14.4 s |
| 9 | "No — this would be my first real road. But I'm Guild-registered, I don't wander off my post, and I follow orders. Give me a trial spot on t… | Erzähler | open_run_duration | Answer Hesse's question honestly and push for the guard job | Green Kettle inn | 80/60 | 15.2 s |
| 10 | I shake Hesse's hand and say, "Thank you — I'll be at the granary yard at dawn the day after tomorrow." Then I order a plate of bacon and ea… | Erzähler | open_run_duration | Accept the job and eat breakfast | Green Kettle inn | 80/60 | 10.3 s |
| 11 | I head back to the Guild hall to check whether the contract board has filled since the clerk promised midday postings. | Erzähler | open_run_duration | Return to Guild to check the board | Adventurers' Guild hall, Alderwatch | 80/60 | 24.8 s |
| 12 | I take the 'Cull One Wolf at the Sedge Hollow' slip off the board and hand it to the clerk to accept the contract. | Erzähler | open_run_duration | Accept the novice wolf contract | Adventurers' Guild hall, Alderwatch | 80/60 | 10.9 s |
| 13 | I head out of the Guild hall and take the road south toward the Corro's Ford road, looking for the turnoff to Sedge Hollow. | Erzähler | open_run_duration | Travel toward the wolf contract | the Sedge Hollow, a reedy wet ground south of the Corro's Ford road | 80/60 | 14.4 s |
| 14 | I draw my blade and follow the overgrown track into the Sedge Hollow, watching for tracks or movement in the reeds. | Erzähler | open_run_duration | Hunt the contract wolf | the Sedge Hollow, a reedy wet ground south of the Corro's Ford road | 80/60 | 15.2 s |
| 15 | I circle wide through the reeds toward the hummock, keeping low and my blade ready, in case the wolf is lying in its bed. | Erzähler | open_run_duration | Approach the feeding bed cautiously to hunt the contract wolf | the Sedge Hollow, a reedy wet ground south of the Corro's Ford road | 80/60 | 14.1 s |
| 16 | I charge the wolf and stab with my dagger at its flank. | Erzähler | open_run_duration | Attack the contract wolf at SHORT range | the Sedge Hollow, a reedy wet ground south of the Corro's Ford road | 68/60 | 9.7 s |
| 17 | I finish it with a Basic Attack at the lunging wolf. | Erzähler | open_run_duration | Kill the contract wolf | the Sedge Hollow, a reedy wet ground south of the Corro's Ford road | 68/60 | 21.9 s |
| 18 | I wipe my blade clean and follow the track back out of the hollow, then take the road north to the Guild hall in Valedorn Crown to turn in t… | Erzähler | open_run_duration | Travel back and turn in the completed wolf contract | Adventurers' Guild hall, Alderwatch | 68/60 | 19.9 s |
| 19 | #assign AGI 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend level-2 stat points | Adventurers' Guild hall, Alderwatch | 68/60 | 2.8 s |
| 20 | "Just a few wolf teeth in the arm, nothing deep — is there a healer in town worth visiting, or do you buy the pelt and fang here at the Guil… | Erzähler | open_run_duration | Talk to the clerk about a healer and selling loot | Adventurers' Guild hall, Alderwatch | 68/60 | 16.5 s |
| 21 | I thank the clerk and head up the high street toward the temple of Aldaneth with the green door to get my arm looked at. | Erzähler | open_run_duration | Visit the healer for the wolf bite | Adventurers' Guild hall, Alderwatch | 68/60 | 20.9 s |
| 22 | I walk out of the Guild hall and up the high street toward the Market Square and the green door of the temple of Aldaneth, keeping an eye on… | Erzähler | open_run_duration | Re-attempt travel to the healer after NOT ARRIVED | temple of Aldaneth | 68/60 | 13.8 s |
| 23 | I ring the bell-pull by the green door and ask the healer for a cleansing and salve for the wolf bite on my arm. | Erzähler | open_run_duration | Get the arm treated at the temple | temple of Aldaneth | 68/60 | 14.5 s |
| 24 | "Four coppers, and I'll take the courage to sleep for the needle," I say, holding out the coins. | Erzähler | open_run_duration | Pay for the full treatment with numbing draught | temple of Aldaneth | 68/60 | 25.8 s |
| 25 | I sit back on the bench and drink the courage in the horn cup. | Erzähler | open_run_duration | Take the numbing draught before the needle | temple of Aldaneth | 68/60 | 16.8 s |
| 26 | I hand the needlewoman the four coppers she asked for. | Erzähler | open_run_duration | Pay for the healing treatment | temple of Aldaneth | 68/60 | 8.2 s |
| 27 | #pay dec.pay.t25.1 | System (Befehl) | open_run_duration | Pay the 4 cp healing fee | temple of Aldaneth | 68/60 | 3.0 s |
| 28 | I pick up the wax-sealed salve jar and thank the needlewoman. | Erzähler | open_run_duration | Take the offered salve and leave courteously | temple of Aldaneth | 68/60 | 15.1 s |
| 29 | I step out of the temple and head for the market with the wolf pelts, to sell them to a hide merchant. | Erzähler | open_run_duration | Leave the temple and sell the surplus wolf pelts | Market Square | 68/61 | 19.3 s |
| 30 | "Both together, then — the pelt and the fang. What's the full sum?" I ask the old hide merchant. | Erzähler | open_run_duration | Accept and finalize the pelt sale | Market Square | 68/61 | 11.8 s |
| 31 | "Fifteen and we're done," I say, and hand over the pelt and the fang for the coppers. | Erzähler | open_run_duration | Close the sale at the offered price | Market Square | 68/61 | 11.4 s |
| 32 | I accept the merchant's offer of fifteen coppers for the pelt and fang together. | Erzähler | open_run_duration | Confirm the sale at the stated total price | Market Square | 68/61 | 11.8 s |
| 33 | "Thanks, Tull. I'll try the Guild's counter next time," I say, and head for the Guild hall to see what contracts are posted. | Erzähler | open_run_duration | Visit the Guild hall for contracts | Adventurers' Guild hall, Alderwatch | 68/62 | 8.4 s |
| 34 | I take the Thin the Rabid Dogs slip off the board and bring it to the clerk's counter to accept the contract. | Erzähler | open_run_duration | Accept the dog-culling contract | Adventurers' Guild hall, Alderwatch | 68/62 | 8.6 s |
| 35 | I ask the clerk for directions to the north road verge where the dogs have been seen, then head out along the north road. | Erzähler | open_run_duration | Travel to the dogs' verge for the contract hunt | public roadside verge outside Alderwatch | 68/63 | 16.5 s |
| 36 | I draw my dagger and nock an arrow, then move toward the west hedge where the rustling is, staying ready. | Erzähler | open_run_duration | Hunt the feral dog on the verge | public roadside verge outside Alderwatch | 68/63 | 32.7 s |
| 37 | I loose my arrow at Feral Dog A. | Erzähler | open_run_duration | Attack the rabid dog at range | public roadside verge outside Alderwatch | 68/63 | 10.5 s |
| 38 | I close the ten paces and attack Feral Dog A with my dagger once I'm in range. | Engine (Menü/Rückfrage) | open_run_duration | Move into engaged range and strike | public roadside verge outside Alderwatch | 68/63 | 4.0 s |
| 39 | I move to ENGAGED range with Feral Dog A, then stab it with my dagger. | Engine (Menü/Rückfrage) | open_run_duration | Close to attack range and strike the feral dog | public roadside verge outside Alderwatch | 68/63 | 4.4 s |
| 40 | I approach Feral Dog A, closing from SHORT to ENGAGED, and stab it with my dagger. | Erzähler | open_run_duration | Close distance properly and strike the dog | public roadside verge outside Alderwatch | 68/63 | 12.1 s |
| 41 | I run straight at Feral Dog A to close the ten paces between us. | Erzähler | open_run_duration | Get movement accepted so I can attack in melee | public roadside verge outside Alderwatch | 68/63 | 9.2 s |
| 42 | I stab at Feral Dog A with my dagger now that it's in range. | Erzähler | open_run_duration | Attack the dog in melee at SHORT range | public roadside verge outside Alderwatch | 68/63 | 10.3 s |
| 43 | I step straight in to ENGAGED range on Feral Dog A and, if I'm within reach, stab it with my dagger. | Erzähler | open_run_duration | Close fully into dagger reach and strike the feral dog | public roadside verge outside Alderwatch | 52/63 | 11.4 s |
| 44 | I use Razor Cut on Feral Dog A to finish it. | Erzähler | open_run_duration | Kill the nearly dead dog with the stronger attack | public roadside verge outside Alderwatch | 52/63 | 11.9 s |
| 45 | I search along the southern hedge for the second dog, dagger ready. | Erzähler | open_run_duration | Continue the dog contract carefully after the first kill | public roadside verge outside Alderwatch | 52/63 | 12.2 s |
| 46 | I walk back out to the road and look down it toward where the fourth dog is waiting, then call out to try to draw it toward me. | Erzähler | open_run_duration | Lure the last nearby dog into a fight I can control | public roadside verge outside Alderwatch | 52/63 | 11.7 s |
| 47 | I advance down the road toward Feral Dog B, closing the distance until it's in dagger range. | Erzähler | open_run_duration | Close to melee with the fourth dog | public roadside verge outside Alderwatch | 52/63 | 9.6 s |
| 48 | I close the last distance to ENGAGED on Feral Dog B and stab at it with my dagger. |  | open_run_duration | Close to dagger reach and attack | public roadside verge outside Alderwatch | 52/63 | 14.7 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 6 (notiert vor Zug 7): Registered at Guild, F rank; contract board still empty, midday posting promised.
- zu Zug 10 (notiert vor Zug 11): Caravan job confirmed via promise, not a System panel; bought bacon for 1 copper, coin now 29 copper.
- zu Zug 12 (notiert vor Zug 13): Contract now ACTIVE on quest panel (0/1 kills).
- zu Zug 17 (notiert vor Zug 18): Wolf killed: +60 XP, pelt and fang looted, quest shows READY for turn-in. Contract goal recorded as 1/1 despite turn 16-17 fight starting from a feeder count of 0.
- zu Zug 18 (notiert vor Zug 19): Paid 30 cp, Level 2. Oddity: narrator says I filed the slip at the Guild hall, but the clerk only received it in this scene — turn-in location consistent in the end.
- zu Zug 19 (notiert vor Zug 20): HUD shows Hesse's caravan offer and the bow-woman re-reading the Old Crown Catacombs slip — new leads to follow next.
- zu Zug 21 (notiert vor Zug 22): Engine said NOT ARRIVED and HUD still shows me at the Guild hall even though the narrator ran a whole street-toll ambush scene; System location wins, so I re-state the move and will only treat the three men as real if the next result confirms it.
- zu Zug 22 (notiert vor Zug 23): Engine confirmed arrival at the temple this time; the toll ambush resolved without contact on the re-attempt, no fight.
- zu Zug 27 (notiert vor Zug 28): Payment resolved only via the payment card; the narrated coin handover did not count on its own.
- zu Zug 31 (notiert vor Zug 32): Merchant restated the fifteen-copper total plainly; sale not yet confirmed by a System result or payment card.
- zu Zug 32 (notiert vor Zug 33): Sale confirmed: 70 copper total. Merchant named Tull gave tips: Guild day-counter for pelts, apothecary row for parts.
- zu Zug 35 (notiert vor Zug 36): Contract confirmed ACTIVE and stamped: 0/3 kills, 55 coppers at turn-in. HUD threat line oddly mentions Sedge Hollow wolf — a leftover foreign lead, noting it.
- zu Zug 39 (notiert vor Zug 40): System refuses ranged and melee until movement is accepted; HUD shows dog as MEDIUM while System says SHORT — trusting System, noting mismatch.
- zu Zug 40 (notiert vor Zug 41): Engine result overrode HUD: dog is MEDIUM, not SHORT; earlier System replies also contradicted each other, noting.
- zu Zug 42 (notiert vor Zug 43): Engine now shows the dog SHORT but still refuses the attack; I declared movement to ENGAGED explicitly this time.
- zu Zug 44 (notiert vor Zug 45): Combat finally resolved after repeated range refusals; contract now 1/3. Two dogs remain, one holding position down the road.
- zu Zug 45 (notiert vor Zug 46): Search failed cleanly on the hedge run — sign only, no dog. Two dogs remain somewhere; the quiet one down the road may be easier to bait than to find.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t16 | 16 | 1 | – | ja | 1 | gewonnen, 60 XP |
| enc.t39 | 43 | 1 | – | nein | 1 | gewonnen, 75 XP |

## Quests

- **Thin the Rabid Dogs on the Roadside Verge** — active (Zug 34)
  - Aufgabe: Kill 3 feral dogs at the public roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 feral dogs killed at the public roadside verge outside Alderwatch.
- **Cull one wolf at the Sedge Hollow, a reedy wet ground south of the Corro's Ford ** — active (Zug 12) → completed (Zug 18), READY
  - Aufgabe: Kill 1 wolf at the Sedge Hollow, a reedy wet ground south of the Corro's Ford road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at the Sedge Hollow, a reedy wet ground south of the Corro's Ford road.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 16, Nachricht 31 (planner_repaired): the planner's first answer needed a repair
- Zug 36, Nachricht 71 (planner_repaired): the planner's first answer needed a repair
- Zug 36, Nachricht 72 (extraction_repaired): the extractor's first answer needed a repair
- Zug 36, Nachricht 72 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 36, Nachricht 72 (finish): extract ended with finish_reason "length"
- Zug 43, Nachricht 85 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 96 (extraction_failed): the extractor failed: report is not valid JSON
- Zug 48, Nachricht 96 (extraction_repaired): the extractor's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 4× keine gültige JSON-Entscheidung (Züge 10, 11, 16, 18)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 101 extract)

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_branch 1, plan_evidence 1, party_decision 1, anchor_first_contact 2, time_authority 2, thread_change 5, pc_inventory 1, engine_owned_fact 1, arrival_evidence 1, scene_context 12, travel_time 1, no_go 1, schema 3, offer 1, knowledge_source 1, world_rule 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 4/48 Erstantworten ungültig (8.3 %); 4 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 48 | 4 | 0.9 s | 1.5 s | 14475 | 12544 | 92 | 25 | stop 48 | 0 |
| narrator | 42 | 0 | 3.6 s | 5.0 s | 12782 | 9216 | 430 | 64 | stop 42 | 0 |
| extract | 44 | 1 | 4.1 s | 9.9 s | 16218 | 13696 | 441 | 171 | stop 43, length 1 | 1 |
| board | 2 | 1 | 7.0 s | 8.8 s | 4342 | 3328 | 1730 | 144 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 13:36 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.5 s) | 0:31 min |
| 48 Züge, Spiel (Senden bis HUD nach der Extraktion) | 10:26 min — Median 12.0 s, p90 20.9 s, max 32.7 s |
| 48 Züge, Spieler-Entscheidung | 0:47 min — Median 0.9 s, 4 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:48 min / 0:14 min / 2:51 min / 4:08 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:21 min, 80 Züge ≈ 18:42 min (ohne Einrichtung) |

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
