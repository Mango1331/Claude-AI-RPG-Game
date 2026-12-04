# Avereth Live-Test 20261204-195302Z-travel_abc2

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** travel_abc2 („A / C-offen / C-modified — natural long play: getting around, places, people, dungeons“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8790, Temperatur 0.8), Stil: curious adventurer: likes to see new streets, buildings, roads and wild places, talks to the people he meets, takes up small jobs and leads that promise something interesting, goes back to places and people that were useful or friendly, keeps actions short and concrete
- **Züge:** 160 · **Dauer:** 54:34 min · **LLM-Aufrufe der Engine/des Erzählers:** 473
- **Beobachtete Abdeckung:** 28 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 2 Verkäufe (27 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 36
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.285 |
| Git | bd870c47375f (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8125, Start 15.0 s |
| Browser | chrome 158.0.8127.36 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8790/r/CM-s285/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8790/r/CM-s285/api/v1/models: 438 Modell(e) (qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview:free, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, mistralai/devstral-2512, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, mistralai/mistral-saba, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, mistralai/mistral-large-2407, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, anthracite-org/magnum-v4-72b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, mistralai/mixtral-8x22b-instruct, mistralai/mistral-large, openai/gpt-3.5-turbo-0613, openai/gpt-3.5-turbo-16k, mancer/weaver, undi95/remm-slerp-l2-13b, gryphe/mythomax-l2-13b, openai/gpt-4, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 300 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.14 aus diesem Build (Profil verknüpft „Avereth World Lore v0.14“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261204-195302Z-travel_abc2“, Seed 285 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 | 8 |
| open_run_duration | ja | ✔ | 160 | 320 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Start character creation as a Rogue | public roadside verge outside Alderwatch | 80/60 | 2.8 s |
| 2 | I pick Razor Cut and Piercing Thrust. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two chosen starter skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I start walking along the road toward Alderwatch's gates, keeping an eye out for travelers or a handy notice board. | Erzähler | open_run_duration | Enter town and look for leads | Alderwatch | 80/60 | 27.4 s |
| 4 | I walk through the western gate and ask one of the wardens where the local Guild hall is. | Erzähler | open_run_duration | Enter Alderwatch and find the Guild hall | Alderwatch | 80/60 | 11.8 s |
| 5 | I walk into the Guild hall and look for the contract board. | Erzähler | open_run_duration | Check Guild contracts | Adventurers' Guild hall, Alderwatch | 80/60 | 34.6 s |
| 6 | I take the 'Cull the Adder at Thornwell Ford' sheet off the board and bring it to the counter to accept it. | Erzähler | open_run_duration | Accept a novice Guild contract | Adventurers' Guild hall, Alderwatch | 80/60 | 11.8 s |
| 7 | I put two silver on the counter and ask the clerk to register me with the Guild. | Erzähler | open_run_duration | Register as Guild member so the adder contract can be accepted | Adventurers' Guild hall, Alderwatch | 80/60 | 20.2 s |
| 8 | I take the Guild plate, thank the clerk, and hand her the adder sheet again to accept the contract. | Erzähler | open_run_duration | Now that I'm registered, accept the adder contract | Adventurers' Guild hall, Alderwatch | 80/60 | 8.1 s |
| 9 | I tuck the contract slip and plate away, then walk over to the hunter and ask if Thornwell Ford is the road west and whether he knows the wa… | Erzähler | open_run_duration | Ask the hunter for directions and maybe company | Adventurers' Guild hall, Alderwatch | 80/60 | 9.3 s |
| 10 | I ask the hunter whether he'd sell or lend me that stave for the reeds. | Erzähler | open_run_duration | Get the stave he mentioned before heading out | Adventurers' Guild hall, Alderwatch | 80/60 | 13.4 s |
| 11 | I shake my head at the woman: 'Came up the west road myself, but saw no tall man with a red scarf. Sorry.' Then I agree to the hunter's plan… | Erzähler | open_run_duration | Answer the villager and accept the hunter's company | Thornwell Ford | 80/60 | 9.6 s |
| 12 | I thank the hunter, take the stave, and start probing the sun-warmed rocks at the edge of the reedbeds, slowly and watching for the adder. | Erzähler | open_run_duration | Hunt the adder for the contract | Thornwell Ford | 80/60 | 9.8 s |
| 13 | I keep working the stave along the reedbed edge, probing the cracks and tufts more thoroughly this time. | Erzähler | open_run_duration | Continue the adder hunt | Thornwell Ford | 80/60 | 11.6 s |
| 14 | I strike the adder's head down onto the stones with the stave, keeping my distance from its strike range. | Erzähler | open_run_duration | Attack the engaged adder with the stave from range | Thornwell Ford | 75/60 | 13.9 s |
| 15 | I tell the hunter it's just a scratch, then carry the dead adder up to the ford so the ferry-men can see her. | Erzähler |  | Show the kill to the ferry-men | Thornwell Ford | 75/60 | 32.7 s |
| 16 | I ask the older ferry-man whether anyone from the Guild will want to see the body here, or whether they'd pay a crossing to take me and the … | Erzähler | open_run_duration | Turn the adder contract in and move on | Thornwell Ford | 75/60 | 10.1 s |
| 17 | I confirm it's Alderwatch, accept the one-and-a-half copper crossing for myself alone, and leave the adder on their bank for the crows. |  | open_run_duration | Cross the river and move on | Thornwell Ford | 75/60 | 6.3 s |
| 18 | I tell the big ferry-man I'll take the one-and-a-half copper crossing alone, and leave the adder on the bank for the crows. | Erzähler | open_run_duration | Cross the river, leaving the dead adder behind | Thornwell Ford, north bank | 75/60 | 33.2 s |
| 19 | I step off onto the gravel, thank the ferry-man, and head north along the road toward Alderwatch. | Erzähler | open_run_duration | Leave the ford and travel to Alderwatch to turn in the contract | Alderwatch | 75/60 | 9.7 s |
| 20 | I walk through the west gate and head for the Guild hall to turn in the adder contract. | Erzähler | open_run_duration | Turn in the completed contract at the Guild hall | Adventurers' Guild hall, Alderwatch | 75/60 | 18.7 s |
| 21 | #assign VIT 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend free stat points after leveling up | Adventurers' Guild hall, Alderwatch | 75/60 | 2.8 s |
| 22 | I ask the clerk to let me see the fresh work on the board. | Erzähler | open_run_duration | Look for a new contract at the Guild board | Adventurers' Guild hall, Alderwatch | 75/60 | 12.5 s |
| 23 | "The Riverside Weir sounds right for the light left today." I ask her to accept that contract for me. | Erzähler | open_run_duration | Take the weir contract, an easy walk | Adventurers' Guild hall, Alderwatch | 75/60 | 8.9 s |
| 24 | I take the slip and head out through the river gate, west along the towpath past the tanneries toward Riverside Weir. | Erzähler | open_run_duration | Travel to the weir to complete the contract | Riverside Weir | 75/60 | 12.2 s |
| 25 | "I walked it — the crossing's sound, dry-shod all the way across." I show Ostley the Guild slip, then turn back east along the towpath to th… | Erzähler | open_run_duration | Report to the warden and return to turn in the contract | Adventurers' Guild hall, Alderwatch | 75/63 | 18.9 s |
| 26 | #assign WIL 2 INT 2 VIT 1 | System (Befehl) | open_run_duration | Spend new level's free stat points | Adventurers' Guild hall, Alderwatch | 75/63 | 2.8 s |
| 27 | "Done honest for tonight. Any inn you'd recommend near here? I'll want a bed before dark. | Erzähler | open_run_duration | Find lodging for the night | Adventurers' Guild hall, Alderwatch | 75/63 | 12.2 s |
| 28 | I take the clerk's advice and head up the hill to the Sign of the Coopered Door to ask Maren for a bed for the night. | Erzähler | open_run_duration | Get lodging at the quieter inn | The Sign of the Coopered Door | 75/64 | 18.6 s |
| 29 | "The back room over the kitchen, and a plate of that ham — what's the total for the two?" | Erzähler | open_run_duration | Get room and supper, ask the combined price | The Sign of the Coopered Door | 75/64 | 11.8 s |
| 30 | "Four it is." I set four copper on the counter for the back room and the ham supper. | Erzähler | open_run_duration | Pay Maren the named total and take the room | The Sign of the Coopered Door | 75/64 | 10.4 s |
| 31 | "Four copper for the back room and the ham supper, Maren — sold." I count four copper onto the counter. | Erzähler | open_run_duration | Complete the purchase of room and supper | The Sign of the Coopered Door | 75/64 | 8.4 s |
| 32 | "Two copper, then," I say, pushing the two coins across the counter. "Sold — the back room and the ham supper for two copper." | Engine (Menü/Rückfrage) | open_run_duration | Book room and supper at the corrected price | The Sign of the Coopered Door | 75/64 | 4.3 s |
| 33 | Maren, I buy that from you — the back room for the night with the ham supper and morning bread — for two copper. | Erzähler | open_run_duration | Book room and supper explicitly as a purchase | The Sign of the Coopered Door | 75/64 | 8.1 s |
| 34 | I take the key and climb the little stair past the kitchen door to the back room, planning to wait there until the supper bell. | Erzähler | open_run_duration | Settle into the booked room | back room of the Coopered Door | 75/64 | 12.8 s |
| 35 | When the supper bell rings, I go back down to the common room and take my ham supper. | Erzähler | open_run_duration | Wait for the supper bell, then eat the booked supper downstairs | common room of the Coopered Door | 75/65 | 13.0 s |
| 36 | The supper fills me fine, Maren — but tell me, who's Harph, and where's this tannery yard with the eels? | Erzähler | open_run_duration | Ask Maren about the eel rumor and the tannery | common room of the Coopered Door | 75/65 | 10.7 s |
| 37 | Just the one helping, thank you, Maren. I'll go have a look at those eels from the sluice wall after dark — you'll have my room key safe til… | Erzähler | open_run_duration | Finish supper, plan the eel-watching trip after dark | common room of the Coopered Door | 75/65 | 12.0 s |
| 38 | Maren, I'll take the lantern — a candle of tallow for it. Then I head south out of town toward the reed beds and Harph's tannery yard. | Erzähler | open_run_duration | Rent the kitchen lantern and set out for the sluice wall before full dark | sluice wall by the reed beds | 75/67 | 16.3 s |
| 39 | I pay Maren the copper for the lantern and candle, then sit on the safe side of the sluice wall and wait for full dark, watching the tannery… | Engine (Menü/Rückfrage) | open_run_duration | Pay for lantern, then watch for eels from the safe side after dark | sluice wall by the reed beds | 75/67 | 5.2 s |
| 40 | I sit on the safe side of the sluice wall and wait for full dark, watching the tannery lamps and the channel. | Erzähler | open_run_duration | Wait for full dark to watch for eels | sluice wall by the reed beds | 75/67 | 17.5 s |
| 41 | I lean down over the wall and grab the nearest eel by the back of the neck as it noses at the lamplight. | Erzähler | open_run_duration | Try to catch an eel from the sluice wall at night | sluice wall by the reed beds | 61/67 | 12.7 s |
| 42 | I strike the wounded eel with Piercing Thrust to finish it, then back away from the wall edge. | Erzähler | open_run_duration | Finish the fight and disengage from the other eels | sluice wall by the reed beds | 61/67 | 11.5 s |
| 43 | I leave the carcass to the other two eels and slip away from the wall, quiet and low, heading back toward town. | Erzähler | open_run_duration | Disengage from the remaining eels and whoever is at the fence, return toward Alderwatch | Alderwatch | 61/70 | 11.5 s |
| 44 | I knock softly at the Coopered Door and ask Maren for my room key — I'm back for the night. | Erzähler | open_run_duration | Get the room key and turn in for the night | Alderwatch | 61/70 | 18.7 s |
| 45 | I head to the Sign of the Coopered Door, and once there I ask Maren for my room key and a bed for the night. | Erzähler | open_run_duration | Travel explicitly to the inn, then get the key and sleep | back room of the Coopered Door | 61/71 | 20.0 s |
| 46 | I climb the narrow stair to the back room, rinse my bitten hand in the jug, and sleep until morning. | Erzähler | open_run_duration | Actually sleep in the inn room to recover HP/MP | back room of the Coopered Door | 105/100 | 10.5 s |
| 47 | I head downstairs to the common room, order breakfast from Maren, and ask her the best place in town to sell eel hides and wolf pelts. | Erzähler | open_run_duration | Get breakfast and a lead on a buyer for my loot | common room of the Coopered Door | 105/100 | 11.1 s |
| 48 | I take the porridge and ham and pay for it, then ask Maren who buys eel hides and wolf pelts in town. | Erzähler | open_run_duration | Buy breakfast and get a lead on a buyer for loot | common room of the Coopered Door | 105/100 | 15.3 s |
| 49 | I eat my porridge, thank Maren, and head out to find the furrier off the market square with the red awning to sell my wolf pelts. | Erzähler | open_run_duration | Sell wolf pelts at the furrier | furrier off the market square | 105/100 | 14.2 s |
| 50 | I lay the two wolf pelts on the counter. "Two wolf pelts — what's your price?" | Erzähler | open_run_duration | Get an offer for the wolf pelts | furrier off the market square | 105/100 | 12.8 s |
| 51 | "Nine for the pair — done." I push the pelts across the counter and take the nine copper. | Engine (Menü/Rückfrage) | open_run_duration | Accept the furrier's offer for the wolf pelts | furrier off the market square | 105/100 | 5.3 s |
| 52 | The two eel scales — those are what I'm selling for nine copper. | Erzähler | open_run_duration | Answer the clarify prompt: sell the two eel scales | furrier off the market square | 105/100 | 14.1 s |
| 53 | "Then the wolf for nine — done." I push the two pelts across the counter and take the nine copper. |  | open_run_duration | Close the confirmed nine-copper wolf pelt sale | furrier off the market square | 105/100 | 5.2 s |
| 54 | I sell the two wolf pelts to the furrier for the nine copper he offered. | Erzähler | open_run_duration | Close the wolf pelt sale with clear phrasing | furrier off the market square | 105/100 | 15.2 s |
| 55 | #bag | System (Befehl) | open_run_duration | Check what I actually carry — the pelts may not exist | furrier off the market square | 105/100 | 3.0 s |
| 56 | "Fair enough — three eel scales it is. What's your piece-rate for those, then?" | Erzähler | open_run_duration | Ask the furrier for an offer on the eel scales actually in hand | furrier off the market square | 105/100 | 13.3 s |
| 57 | I take the three scales back off the counter and thank him, then head south past the last houses toward Harph's tannery yard on the reed fla… | Erzähler | open_run_duration | Travel to Harph's yard to sell the eel scales | furrier off the market square | 105/100 | 41.4 s |
| 58 | I toss the big man one copper for the toll and walk south past the alders toward the reed flats. | Erzähler | open_run_duration | Pay the demanded toll to get through the ambush point and continue toward Harph's yard | Harph's tannery yard | 105/100 | 13.5 s |
| 59 | "Business: selling eel scales. Three of them — what's your piece-rate, Harph?" | Erzähler | open_run_duration | Offer the three eel scales to Harph and ask his price | Harph's tannery yard | 105/100 | 13.0 s |
| 60 | "Leave my name with you then — Alaric. And which way is the weir? I could catch her there. | Erzähler | open_run_duration | Leave name with Josper and head for the weir where Harph works | Harph's tannery yard | 105/100 | 11.9 s |
| 61 | "The scales are this morning's, still damp — tell her that." Then I take the long way: back through the streets to the river gate, and follo… | Erzähler | open_run_duration | Leave word with Josper and travel the river-gate route to the weir to sell the eel scales … | Riverside Weir | 105/100 | 18.4 s |
| 62 | "Josper sent me — he's holding 'this morning's, still damp' with my name, Alaric. I've three eel scales to sell; what's your piece-rate?" | Erzähler | open_run_duration | Sell the three eel scales to the ledger keeper at the weir | Riverside Weir | 105/100 | 22.8 s |
| 63 | I hold out one of the damp eel scales for her to inspect. | Erzähler | open_run_duration | Show the ledger keeper a sample scale to confirm the three-copper price | Riverside Weir | 105/100 | 10.0 s |
| 64 | "Yes — they're yours." I hand over all three eel scales and take the nine copper. | Erzähler | open_run_duration | Sell the three eel scales at the agreed price | Riverside Weir | 105/100 | 12.9 s |
| 65 | "Nobody set that stone, hm? Mind if I take a look at it before I walk the spine?" | Erzähler | open_run_duration | Investigate the suspiciously firm middle stone with the ledger keeper | Riverside Weir | 105/100 | 14.2 s |
| 66 | "One more thing, then I'm gone — you said the night-walker theory is worse. Has anyone been seen on the spine at night lately, or is that ju… | Erzähler | open_run_duration | Ask the ledger keeper about night activity on the spine | Riverside Weir | 105/100 | 14.2 s |
| 67 | #bag | System (Befehl) | open_run_duration | Check whether I actually hold any wolf pelts before trying to sell | Riverside Weir | 105/100 | 3.6 s |
| 68 | Since I have no pelts to sell, I walk the middle of the spine as she told me, checking the crossing stones as I go. | Erzähler | open_run_duration | Inspect the weir crossing she offered me | far bank of the weir | 105/100 | 32.6 s |
| 69 | I glance at the fresh clay under the waymark stone. "Who packed that, and when?" | Erzähler | open_run_duration | Question the toll men about the fresh clay — it matches the weir mender's bedding | far bank of the weir | 105/100 | 14.0 s |
| 70 | I flick the copper over to the standing one. "Night mason, midnight clay — someone's marking a route. Enjoy the mystery." | Erzähler | open_run_duration | Pay the toll and pass, dropping a hint about the clay pattern | far bank of the weir | 105/100 | 12.2 s |
| 71 | I hand over the copper properly. "One head, one copper. Counted and done." | Erzähler | open_run_duration | Pay the toll | far bank of the weir | 105/100 | 12.3 s |
| 72 | I walk on past the tannery toward Harph's yard and ask at the gate about selling eel skins. | Erzähler | open_run_duration | Follow the lead to Harph's tannery yard for eel skin trade | Harph's tannery yard | 105/100 | 13.8 s |
| 73 | "Thanks. I'll wait in the yard for Harph, then." I stay by the gate, well clear of the frames and the dog, and watch the path for her return… | Erzähler | open_run_duration | Wait at Harph's yard for Harph to return and sell eel skins | Harph's tannery yard | 105/100 | 17.1 s |
| 74 | #bag | System (Befehl) | open_run_duration | Verify what eel skins or scales I actually hold before answering Harph | Harph's tannery yard | 105/100 | 3.5 s |
| 75 | I open my pouch for her. "No scales on me — but I have adder skin, two adder fangs and an eel tooth, all from last night's catch in the reed… | Erzähler | open_run_duration | Offer the tooth, fangs and adder skin to Harph and ask her price | Harph's tannery yard | 105/100 | 12.8 s |
| 76 | "Done — one silver two and seven for the lot, then." I let her take the skin, fangs and tooth and take the payment. | Erzähler | open_run_duration | Sell adder skin, fangs and eel tooth to Harph for 1 silver 2 and 7 | Harph's tannery yard | 105/100 | 34.2 s |
| 77 | "One silver and eight copper for the three pieces, all mine to you then." I let her take the skin, fangs and tooth and take the payment. | Erzähler | open_run_duration | Accept Harph's stated price and complete the sale | Harph's tannery yard | 105/100 | 18.8 s |
| 78 | "Thanks, Harph. I'll bring you the next catch." I pocket the coins, then turn to Bren. "That toll past the bend — a copper a head to go by t… | Erzähler | open_run_duration | Ask Bren what the weir toll actually means before heading that way | Harph's tannery yard | 105/100 | 13.1 s |
| 79 | "Then I'll walk by and pay my copper, or the hands, whichever they prefer. Good day, Bren." I leave the yard by the path toward the bend pas… | Erzähler | open_run_duration | Head toward the bend and confront the toll-takers | Bend Past the Tannery Fence | 105/100 | 15.8 s |
| 80 | "One copper for me, then." I pay the seated bandit and walk past the bend toward the weir, letting the carter behind make his own deal. | Erzähler | open_run_duration | Pay the toll and pass the bend | Bend Past the Tannery Fence | 105/100 | 18.1 s |
| 81 | #pay dec.pay.t70.1 | System (Befehl) | open_run_duration | Pay the confirmed 1 cp toll | Bend Past the Tannery Fence | 105/100 | 3.8 s |
| 82 | Toll paid, I walk on past the bend along the narrow path toward the weir, watching the reed cut as I go. | Erzähler | open_run_duration | Continue toward the weir after paying the toll | the weir | 105/100 | 28.2 s |
| 83 | "Mind if I ask what you're measuring there?" I call to the man on the weir spine, staying on the near bank for now. | Erzähler | open_run_duration | Talk to the surveyor at the weir | the weir | 105/100 | 15.5 s |
| 84 | I pick my way out along the crossing stones toward the old man, keeping to the dry ones, and crouch near him. "A hand lower — so the water's… | Erzähler | open_run_duration | Join the surveyor on the spine and hear what the stone is telling him | the weir | 105/100 | 16.5 s |
| 85 | I shake his dripping hand. "Alaric. I heard those stones at the middle crossing were moved — did the toll men on the bend talk to you about … | Erzähler | open_run_duration | Introduce myself and connect the toll-takers to Ostley's findings | the weir | 105/100 | 19.3 s |
| 86 | "I'm no mender — I just heard talk of moved stones in the village. But the toll men wanting the mender found, and wanting him fast? That sme… | Erzähler | open_run_duration | Deflect the suspicion honestly and push the lead with Ostley | the weir | 105/100 | 12.0 s |
| 87 | "A use for it, aye. Point me at that ferry-man — I'll cross and ask who's been poling strangers up this bend since the toll went up." | Erzähler | open_run_duration | Take Ostley's lead to the ferry-man at the crossing | the ferry crossing | 105/100 | 16.4 s |
| 88 | "Talk's about the weir — the mended stone, and who's been poling strangers up the bend since those two toll men sat down there. Ostley sent … | Erzähler | open_run_duration | Get the ferry-man talking about the toll men and the mender | the ferry crossing | 105/100 | 21.4 s |
| 89 | I place a copper in his flat palm and cross to the far side. | Erzähler | open_run_duration | Pay the ferry copper and cross, following up on the leads | far bank of the weir | 105/100 | 18.1 s |
| 90 | "Before I choose — what's this toll for? This is just a sheep path to the weir. Since when does it cost a copper to walk it?" | Erzähler | open_run_duration | Question the toll-taker on the far bank path before paying or skirting | far bank of the weir | 105/100 | 14.1 s |
| 91 | I pay the copper and take the path toward the weir. | Erzähler | open_run_duration | Pay the far-bank toll and continue toward the weir spine | the weir | 105/100 | 14.7 s |
| 92 | "Mind if I see what it's telling you, master surveyor?" — I walk out onto the spine to the kneeling surveyor. | Erzähler | open_run_duration | Talk to the surveyor about the settled stone | the weir | 105/100 | 16.9 s |
| 93 | "Master surveyor — look here, on the tail stone. Someone cut this fresh mark in the slime today, and the reeds are flattened where they knel… | Erzähler | open_run_duration | Show the surveyor the fresh scratched sign on the weir tail | the weir | 105/100 | 15.5 s |
| 94 | "Seen by whom — that's the question, and the toll men at the bend were posted soon after the sinking. Master surveyor, Ostley — what if whoe… | Erzähler | open_run_duration | Discuss the mark and the toll-men lead with the two men | the weir | 105/100 | 15.3 s |
| 95 | "Nobody sent me. I walked out from town this morning for a look at the weir, and I found the mark on the tail stone myself. Which side of th… | Erzähler | open_run_duration | Answer Ostley's question truthfully | the weir | 105/100 | 19.3 s |
| 96 | "A man would hide and watch the mark till dark — see who comes to read it. I'll take the mill road bank myself if one of you covers the tail… | Erzähler | open_run_duration | Propose staking out the mark and offer to help watch | the weir | 105/100 | 25.0 s |
| 97 | I climb down through the gorse to Ostley and say, "Nobody came to read it before dark — but the toll men lit a lantern at the bend and two o… | Erzähler | open_run_duration | Report the watch result and plan next step | the weir | 105/100 | 14.3 s |
| 98 | "Agreed — I'll meet the ferry at first light and ask him about the bandy-legged man's return trip. But the cold's driving me back to town to… | Erzähler | open_run_duration | Arrange to question the ferryman together in the morning, then head back to town | the weir | 105/100 | 20.6 s |
| 99 | I say goodnight to Ostley and the surveyor, then walk back into town along the mill road to find lodging for the night. | Erzähler | open_run_duration | Return to town and sleep | Alderwatch | 105/100 | 17.3 s |
| 100 | I ask the warden to open the wicket, then walk to the Inkwell and pay two coppers for a bed for the night. | Erzähler | open_run_duration | Get lodging and sleep overnight | The Inkwell | 105/100 | 16.7 s |
| 101 | I take the key, go up to the room, and sleep until morning. | Erzähler | open_run_duration | Sleep at the Inkwell | upstairs room at the Inkwell | 105/100 | 16.1 s |
| 102 | I get up from the cot and confirm I've slept through the night — if the screen still shows evening, I check my status with #status. | Erzähler | open_run_duration | Resolve the sleep block, HUD says still Day 2 evening | upstairs room at the Inkwell | 105/100 | 11.4 s |
| 103 | I go downstairs to the tap-room, order something warm, and ask the innkeeper whether the ferry runs at first light and where to find the fer… | Erzähler | open_run_duration | Gather ferry information before tomorrow's meeting | tap-room of the Inkwell | 105/100 | 32.4 s |
| 104 | I take the spiced ale for two coppers, then once I've drunk it I head out to the Coopered Door to look for Hallat this evening. | Erzähler | open_run_duration | Find ferryman Hallat at the Coopered Door tonight | The Sign of the Coopered Door | 105/100 | 32.9 s |
| 105 | I approach the old storyteller by the fire and ask if he's Hallat the ferryman. | Erzähler | open_run_duration | Find the ferryman at the Coopered Door | The Sign of the Coopered Door | 105/100 | 15.1 s |
| 106 | I buy Hallat a fresh cup from the tap and, setting it by his hand, ask what he'd charge to ferry me across the river at first light. | Erzähler | open_run_duration | Ask the ferryman about a morning crossing | The Sign of the Coopered Door | 105/100 | 12.5 s |
| 107 | I accept the tapman's price and pay four coppers for the brown cup for Hallat, then set it by his hand and ask what he'd charge to ferry me … | Erzähler | open_run_duration | Buy the drink and make the ferry offer | The Sign of the Coopered Door | 105/100 | 17.3 s |
| 108 | "Down to the bend, then — say the price once and I'll pay it at first light." | Erzähler | open_run_duration | Book the longer ferry trip to the bend for the morning | The Sign of the Coopered Door | 105/100 | 15.7 s |
| 109 | I grip Hallat's rope-hand. "Done — three coppers at first light, the bend, your word on it." | Erzähler | open_run_duration | Book the ferry trip at the named price | The Sign of the Coopered Door | 105/100 | 15.6 s |
| 110 | I'll ask a question instead: "Who's the bandy-legged man Ferro watched take the toll path up the bend — and is he back yet?" | Erzähler | open_run_duration | Use the free-question custom to press Hallat on the toll post mystery | The Sign of the Coopered Door | 105/100 | 15.9 s |
| 111 | "The other kind, likely — Ostley the toll-keeper sent me looking for him. He took the toll path up the bend and never came back down. You cr… | Erzähler | open_run_duration | Answer Hallat openly and press for what he knows about the bandy-legged man | The Sign of the Coopered Door | 105/100 | 15.7 s |
| 112 | "Ferro — that queer feel down the bend. When did the barge folk start moving their lines north, and what did they see?" | Erzähler | open_run_duration | Press Ferro for what he knows about the bend | The Sign of the Coopered Door | 105/100 | 13.5 s |
| 113 | I tell Hallat and Ferro I'll take my rest here and see them at first light, then ask the innkeeper for a bed and sleep until morning. | Erzähler | open_run_duration | Get lodging and sleep until the first-light ferry | The Sign of the Coopered Door | 105/100 | 12.9 s |
| 114 | I take the two-copper small room over the kitchen and pay the two coppers, then sleep until morning. | Erzähler | open_run_duration | Book the small room and sleep until morning | The Sign of the Coopered Door | 105/100 | 14.2 s |
| 115 | I hurry down to the water stairs, hoping to catch Hallat before he leaves without me. | Erzähler | open_run_duration | Catch the first-light ferry — late, but maybe not too late | the ferry crossing | 105/100 | 14.5 s |
| 116 | I pay Hallat the one copper and step aboard, taking the bow seat. "Take me down to the bend." | Erzähler | open_run_duration | Board the ferry with Hallat for the bend | the ferry crossing | 105/100 | 14.1 s |
| 117 | #pay dec.pay.t105.1 | System (Befehl) | open_run_duration | Pay the confirmed ferry fare card to Hallat | the ferry crossing | 105/100 | 4.2 s |
| 118 | I take the bow seat and hold on as Hallat pushes off. "Down to the bend, then." | Erzähler | open_run_duration | Board the ferry with the fare paid and ride down to the bend | Bend Past the Tannery Fence | 105/100 | 25.8 s |
| 119 | I climb out onto the shore and thank Hallat. "The barge folk lying up on the north bank before dark — you heard anything about why?" | Erzähler | open_run_duration | Ask Hallat about the bend mystery | Bend Past the Tannery Fence | 105/100 | 16.6 s |
| 120 | "Nobody sent me, Hallat — I'm just curious. Mind if I have a look at that toll men's hut while you keep the boat warm?" | Erzähler | open_run_duration | Head toward the toll men's hut and keep exploring the bend | Bend Past the Tannery Fence | 105/100 | 16.4 s |
| 121 | I walk up to the hut and look closely at the door and the empty lantern-hook with its charred wick, without touching anything. | Erzähler | open_run_duration | Investigate the toll hut quietly | toll men's hut at the bend | 105/100 | 14.9 s |
| 122 | I look closer at the pale streak down the doorpost and follow the line of bare heel prints toward the water. | Erzähler | open_run_duration | Investigate the hut's traces quietly | toll men's hut at the bend | 105/100 | 15.7 s |
| 123 | I walk back along the shore to Hallat and the boat. "Someone chalked a mark on that door, and someone else scrubbed it off. And there's a li… | Erzähler | open_run_duration | Share findings with Hallat and ask what he makes of them | toll men's hut at the bend | 105/100 | 23.0 s |
| 124 | "Let's be off, Hallat. I'll ride with you — best not to let that one study my face any longer." | Erzähler | open_run_duration | Leave the bend with Hallat before the watcher across the water takes more interest | the ferry crossing | 105/100 | 21.7 s |
| 125 | I pay Hallat the copper for the ride back and thank him. "If you hear more about Ostley or that hut, you know where to find me. |  | open_run_duration | Pay the fare and part ways with Hallat | the ferry crossing | 105/100 | 6.6 s |
| 126 | I hand Hallat one copper for the ride back. "If you hear more about Ostley or that hut, you know where to find me." | Erzähler | open_run_duration | Pay the fare and part ways with Hallat | the ferry crossing | 105/100 | 15.7 s |
| 127 | I walk up from the crossing into town, to the fire past the tannery where the free questions get asked. | Erzähler | open_run_duration | Head back to the morning fire spot to ask about Hallat and the hut | back room of the Coopered Door | 105/100 | 27.5 s |
| 128 | I take the folded paper addressed to me and read it. | Erzähler | open_run_duration | Read the letter left for Alaric in the Coopered Door back room | back room of the Coopered Door | 105/100 | 20.5 s |
| 129 | I tuck the letter away, take the room key from the table since it looks like mine, and head out to the Guild hall to see if there's a small … | Erzähler | open_run_duration | Kill hours before the dusk meeting with useful errands | Adventurers' Guild hall, Alderwatch | 105/100 | 19.1 s |
| 130 | "Anything else on the board, or around — a small errand, gate work, anything a Novice could take before evening?" | Erzähler | open_run_duration | Ask the clerk for any available low-rank work before dusk | Adventurers' Guild hall, Alderwatch | 105/100 | 17.5 s |
| 131 | "Keep an eye out for a slip in my band then — I'll come back before dusk to check. So long, clerk." | Erzähler | open_run_duration | Ask the clerk to watch for Novice work and leave the Guild hall | Adventurers' Guild hall, Alderwatch | 105/100 | 14.1 s |
| 132 | I head downhill to the water-front and see what talk is going there — the weir, the rope, anything about Ostley. | Erzähler | open_run_duration | Use the free hours before dusk gathering river-front talk | The Lampside | 105/100 | 22.9 s |
| 133 | I sit on the ferry shed bench near the net-mending woman and ask her why the south bank folk might be crossing early and lying up before dar… | Erzähler | open_run_duration | Gather water-front talk about the odd south bank crossings | The Lampside | 105/100 | 20.2 s |
| 134 | I wander over to the pipe-smokers by the rope-yard gate and say I'm told they give it straight — what's got the south bank folk lying up bef… | Erzähler | open_run_duration | Get the straight story from the barge men | The Lampside | 105/100 | 19.4 s |
| 135 | I show the rope-work man at the yard my letter's smudged bottom edge and ask if that gray grease is rope-hand's grime — and who here has it … | Erzähler | open_run_duration | Trace the letter to the rope-work man before dusk | The Lampside | 105/100 | 19.5 s |
| 136 | I ask the coil-hand where I'd find Toml this time of day, and whether he's been about lately. | Erzähler | open_run_duration | Follow the Toml lead on the letter's smudge | The Lampside | 105/100 | 17.0 s |
| 137 | I thank the coil-hand and head for the south landing to catch Toml when the eel boats come in around three. | Erzähler | open_run_duration | Follow up on the Toml lead at the south landing before the fair | south landing | 105/100 | 18.7 s |
| 138 | I wait for a quiet moment as the unloading winds down, then walk up to Toml at the jetty, keep my voice low, and ask him straight: did he fo… | Erzähler | open_run_duration | Question Toml about the letter smudge, plainly and without cornering him | south landing | 105/100 | 18.8 s |
| 139 | I tell Toml it's only the grime, no name — the letter's bottom edge is smeared with the gray rope-work grease — and ask whether he's seen an… | Erzähler | open_run_duration | Reassure Toml it's grime not name, then press for what he's seen | south landing | 105/100 | 20.5 s |
| 140 | "It says come alone," I tell Toml quietly. "So — who on this landing knows which barge or which man carries coils for them nameless buyers?" | Erzähler | open_run_duration | Answer Toml and press for who tracks the anonymous coil buyers | south landing | 105/100 | 19.1 s |
| 141 | I follow Toml into the shed, keeping well back from the two men on the path, and find Dunny quietly among the baskets to ask about the chalk… | Erzähler | open_run_duration | Trace the letter through the chalk-marked baskets via Dunny in the shed | coil shed at the south landing | 105/100 | 17.2 s |
| 142 | I slip out of the shed the quiet way I came and head for the fire rings past the net racks to find Dunny. | Erzähler | open_run_duration | Locate Dunny at the fire rings | fire rings past the net racks | 105/100 | 15.2 s |
| 143 | I sit down quietly near the near fire as if warming my hands, and watch the path to see whether the barrow and its boy are coming or going. | Erzähler | open_run_duration | Wait hidden at the fire rings to spot Dunny's barrow | fire rings past the net racks | 105/100 | 12.4 s |
| 144 | I ask the mending woman quietly: I'm looking for the boy Dunny with the squeaky barrow — did he come past here, or would he be at the toll h… | Erzähler | open_run_duration | Ask the mending woman where Dunny is | fire rings past the net racks | 105/100 | 14.3 s |
| 145 | I tell her the truth: no one sent me — the letter found me, and I'd rather return it to the boy it was meant for than leave it lying about. | Erzähler | open_run_duration | Answer the mending woman's challenge honestly | fire rings past the net racks | 105/100 | 15.8 s |
| 146 | I thank her softly, say she was never a woman at a fire, and head along the jetty road toward the coal stacks to look for Dunny. | Erzähler | open_run_duration | Go after Dunny past the coal stacks | coal stacks along the jetty road | 105/100 | 18.2 s |
| 147 | I leave the barrow and purse untouched and follow the bare heel marks through the fence gap behind the third stack, calling quietly: Dunny? … | Erzähler | open_run_duration | Track Dunny through the fence gap | mud flats past the fence gap behind the third coal stack | 105/100 | 15.2 s |
| 148 | I follow the steady barking along the shed side, keeping off the filling runnel, to see what the dog has found. | Erzähler | open_run_duration | Track the dog that smells where the boy went | mud flats past the fence gap behind the third coal stack | 105/100 | 18.0 s |
| 149 | I wade the last few paces to the tipped lantern at the waterline and pick it up, checking whether it will light. | Erzähler | open_run_duration | Retrieve and inspect the lantern by the yard gate | mud flats past the fence gap behind the third coal stack | 105/100 | 20.4 s |
| 150 | Lantern lit, I follow the bare heel marks with the drag line up the bank toward the bend of the towpath. | Erzähler | open_run_duration | Track the emerging heel marks toward the towpath bend by lantern light | mud flats past the fence gap behind the third coal stack | 105/100 | 14.5 s |
| 151 | I go back to the yard gate and call out to the two landing men, asking if they've seen Dunny this evening — the boy who works the coil-pots. | Erzähler | open_run_duration | Ask the landing men about Dunny after losing the trail | mud flats past the fence gap behind the third coal stack | 105/100 | 14.2 s |
| 152 | I push open the gate and walk toward their fire so they can see me, calling: hello there — have either of you seen Dunny this evening, the b… | Erzähler | open_run_duration | Reach the landing men visibly and ask about Dunny | mud flats past the fence gap behind the third coal stack | 105/100 | 21.6 s |
| 153 | I walk onto the jetty road past the shed and follow it toward the water, calling out for Dunny. | Erzähler | open_run_duration | Search the jetty road for Dunny | end of the jetty road at the water | 105/100 | 17.4 s |
| 154 | The barrow is tipped and empty, so I follow the road downstream toward the lit toll hut window, lantern in hand. | Erzähler | open_run_duration | Head for the toll hut light looking for Dunny | toll men's hut at the bend | 105/100 | 22.9 s |
| 155 | I follow the small boot mark past the hut along the downstream bank, lantern low over the mud. | Erzähler | open_run_duration | Track the working boy's print past the toll hut | toll men's hut at the bend | 105/100 | 21.2 s |
| 156 | I crouch at the punt and lift the small pale thing from the bilge with the lantern close, without stepping into the boat. | Erzähler | open_run_duration | Examine the pale object in the punt bilge | toll men's hut at the bend | 105/100 | 22.8 s |
| 157 | I hold up the chalk so he can see it and say: I'm looking for Dunny — the boy who works the coil-pots. Have you seen him, or were these your… | Erzähler | open_run_duration | Question the boy found at the willow | toll men's hut at the bend | 105/100 | 30.7 s |
| 158 | I pocket the chalk and say: then show me where the crossing puts you — stay on the bank, mind, and point with your hand if you have to. I wa… | Erzähler | open_run_duration | Get the boy to lead me to the crossing spot and investigate Dunny's disappearance | toll men's hut at the bend | 105/100 | 18.8 s |
| 159 | I tell the boy to stay back from the water and follow that carried light down the bank toward the landing steps, keeping to the hedge side. | Erzähler | open_run_duration | Track the mysterious carried light at the south landing | toll men's hut at the bend | 105/100 | 24.6 s |
| 160 | I keep low at the hedge gap and watch the figure on the bottom step, lantern raised to see whether what he handles is a sack or a body, with… | Erzähler |  | Identify what the figure is lifting at the landing steps | toll men's hut at the bend | 105/100 | 15.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation complete: Level 1 Rogue with Razor Cut and Piercing Thrust, 5 silver on hand.
- zu Zug 4 (notiert vor Zug 5): Engine result refused the gate move (already in Alderwatch) while narrator showed the walk to the square anyway; HUD location stayed consistent.
- zu Zug 5 (notiert vor Zug 6): Hunter (the greybeard) is at the board and aware; adder quest is level 1, 3s5c reward.
- zu Zug 6 (notiert vor Zug 7): Quest acceptance was refused because Alaric is not a Guild member; registration costs 2 silver and is done at the counter stone.
- zu Zug 14 (notiert vor Zug 15): Contract 1/1 READY; took a minor 5-damage bite — will check a healer in Alderwatch if it worsens.
- zu Zug 17 (notiert vor Zug 18): Last input wasn't executed; rephrasing the same decision more simply.
- zu Zug 18 (notiert vor Zug 19): HUD confirms north bank of Thornwell Ford; companion hunter parted ways at the south bank.
- zu Zug 26 (notiert vor Zug 27): Level 3, stats spent; HUD still says afternoon though the narration shows dusk — will check time after next move.
- zu Zug 27 (notiert vor Zug 28): HUD still says 15:55 afternoon though narration shows dusk — noted before, will recheck.
- zu Zug 28 (notiert vor Zug 29): PRICE OPEN confirms no total was named yet; HUD still shows 16:10 afternoon despite dusk narration — recurring mismatch.
- zu Zug 30 (notiert vor Zug 31): Engine twice refused the sale for wording: it requires the total with the coin word in the purchase message itself, though Maren said 'four copper'.
- zu Zug 31 (notiert vor Zug 32): Price keeps drifting: engine demanded the coin word in the message; Maren said 'two copper' only in narration. HUD still says 16:10 afternoon despite dusk narration.
- zu Zug 32 (notiert vor Zug 33): System needed the word 'buy' — my 'sold' phrasing read as selling; price of 2 cp is confirmed.
- zu Zug 33 (notiert vor Zug 34): Purchase finally completed: back room, ham supper and morning bread for 2 cp; HUD still shows 16:10 afternoon despite dusk narration — recurring mismatch.
- zu Zug 34 (notiert vor Zug 35): HUD time finally advanced to 17:10; location shows back room of the Coopered Door correctly.
- zu Zug 35 (notiert vor Zug 36): Time advanced properly to 17:25; location consistent now.
- zu Zug 36 (notiert vor Zug 37): Maren's account of Harph and the tannery matches the rumor lead; HUD time (17:25) still lags behind the evening scene slightly but no contradiction this turn.
- zu Zug 38 (notiert vor Zug 39): Travel succeeded: I'm at the sluice wall by the reed beds per the HUD; still daylight, so eel-watching needs waiting.
- zu Zug 39 (notiert vor Zug 40): The travel happened before payment, so I never picked up the lantern; I skipped it and will just watch from the wall without light for now.
- zu Zug 42 (notiert vor Zug 43): Eel A defeated, +60 XP and loot gained. Two more eels and someone near the fence make staying unwise; leaving quietly.
- zu Zug 44 (notiert vor Zug 45): Engine said NOT ARRIVED at the Coopered Door despite narrated knock; the narrator contradicted the System. Also HUD 'Present' still lists Eel B and Eel C while I'm in town.
- zu Zug 45 (notiert vor Zug 46): Engine now confirms arrival at the Coopered Door and room key in inventory; the earlier NOT ARRIVED contradiction was resolved by an explicit travel. Narrator's 'first knock' memory glitch noted (Maren claims first visit was a dream).
- zu Zug 47 (notiert vor Zug 48): Engine refused 'order breakfast' as arrival-pending buy despite being in the common room; retrying as a purchase.
- zu Zug 48 (notiert vor Zug 49): Breakfast purchase confirmed. Lead: Harph for eel hides, an unnamed furrier by the farrier's for wolf.
- zu Zug 51 (notiert vor Zug 52): System misread my sale — I offered wolf pelts; clarifying that the goods on the counter are eel scales.
- zu Zug 52 (notiert vor Zug 53): Clarify resolved: the nine was for wolf only; eel scales must go to Harph at the tannery yard.
- zu Zug 53 (notiert vor Zug 54): Sale refused earlier as unsafe to parse; rephrasing as a direct sale to the named merchant.
- zu Zug 54 (notiert vor Zug 55): Furrier says the counter holds only eel scales, no wolf pelt; my wolf sale may have been based on loot I don't hold. Need to verify inventory before selling anything.
- zu Zug 55 (notiert vor Zug 56): Confirmed: no wolf pelt in bag at all — my 'wolf loot' never existed; only eel/adder parts. Sale of wolf pelts abandoned.
- zu Zug 56 (notiert vor Zug 57): Furrier confirmed he buys no scales; Harph is the buyer. Sale of scales never happened.
- zu Zug 57 (notiert vor Zug 58): Furrier scene never happened — System still had me at the shop while narration moved me to the road bend; noted contradiction. HUD location lags again (furrier vs. road bend with four toll-takers).
- zu Zug 58 (notiert vor Zug 59): HUD says I'm at Harph's tannery yard; narration still had the toll man blocking the alder bend — System confirms arrival, continuing from the yard.
- zu Zug 60 (notiert vor Zug 61): Avoiding the toll men via the long route Josper described.
- zu Zug 61 (notiert vor Zug 62): HUD confirms arrival at Riverside Weir; the buyer at the yard is Josper, not Harph — the rumor note that 'Harph buys at the tannery' seems garbled (Harph is the daughter at the weir).
- zu Zug 64 (notiert vor Zug 65): Sale confirmed: +9 copper, now 112. New mystery: the loose middle crossing stone is bedded firm and no one claims it.
- zu Zug 67 (notiert vor Zug 68): #bag shows no wolf pelts — my earlier pelt-selling attempt was based on a wrong assumption; the HUD lead about furriers is moot for now. It also lists a room key and ash and horn stave, consistent with the inn.
- zu Zug 72 (notiert vor Zug 73): Josper (not Harph) turned me away; Harph buys at her own gate and is with the eel-men until midday. Ledger Keeper resents Josper telling people she's not here — he holds eels for her under my name.
- zu Zug 73 (notiert vor Zug 74): Harph finally arrived with live eels and asks to see my scales and their timing — HUD suggests the Ledger Keeper holds eels under my name, so I should check what I actually possess before claiming anything.
- zu Zug 76 (notiert vor Zug 77): Harph corrected the sum from 1s7 to 1s8 — she had not actually named a binding total before, and the ENGINE RESULT said nothing was sold yet.
- zu Zug 77 (notiert vor Zug 78): Sale confirmed at 1s8 (+18c, coin 129). HUD oddly says Harph still asks about eel scales I just sold — possibly stale journal entry.
- zu Zug 79 (notiert vor Zug 80): Engine result flagged the scene hostile with Bandit B before any exchange; paying should resolve it. HUD still carries a stale Harph request about eel scales already sold.
- zu Zug 82 (notiert vor Zug 83): Arrival at the weir is now confirmed by the engine; the paid toll resolved the bend scene. Stale Harph eel-scales request still lingers in the HUD.
- zu Zug 83 (notiert vor Zug 84): HUD confirms I'm at the weir with the surveyor; his stone lead corroborates the moved middle-crossing stones.
- zu Zug 84 (notiert vor Zug 85): HUD now lists two present: the surveyor and Ostley — but also a lead saying the seated toll-taker himself walked onto the weir spine to test stones; the surveyor scene may have merged into him.
- zu Zug 86 (notiert vor Zug 87): Lead: ferry-man and ledger keeper were never questioned by the toll men; Ostley is wary of going himself. Quest panel may need #quests if I want this tracked.
- zu Zug 87 (notiert vor Zug 88): Ferry-man is aware someone would be sent; he asks what the talk is about before offering it. Also a Warenangebot (1) panel appeared — possibly the copper crossing, worth checking.
- zu Zug 89 (notiert vor Zug 90): A second toll-taker now waits on the far bank path with a copper dish; HUD labels him 'Toll-Taker' aware. Possibly one of the two from the bend — worth watching whether he matches the ferryman's bandy-legged description.
- zu Zug 91 (notiert vor Zug 92): HUD confirms the weir as location with Ostley, surveyor (unaware) and a villager present. Ferry and toll both charged without comment on the mender lead.
- zu Zug 96 (notiert vor Zug 97): The stakeout ended with no reader arriving; night has fallen, it's around 18:00 Day 2 and cold.
- zu Zug 98 (notiert vor Zug 99): Engine result corrected me: my previous combined travel-and-sleep line didn't happen — I'm still at the weir, Day 2 18:05. Walking back now as an explicit separate move.
- zu Zug 101 (notiert vor Zug 102): Narrator described a full night passing, but HUD still reads Day 2 19:37 and engine said 'sleep until morning' not possible — arrival pending mismatch.
- zu Zug 102 (notiert vor Zug 103): Sleep block persists: narrator showed a full night passing but HUD still reads Day 2 19:37, so the ferry meeting is still pending tonight.
- zu Zug 103 (notiert vor Zug 104): The sleep block resolved on its own later in the same evening; HUD now reads Day 2 19:43 with no morning passed.
- zu Zug 108 (notiert vor Zug 109): Engine says the price stands at 1 cp for the bend despite Hallat naming three; will check at payment.
- zu Zug 111 (notiert vor Zug 112): HUD confirms the one-copper fare promise; location and company unchanged.
- zu Zug 112 (notiert vor Zug 113): Ferrous accounts: barge folk shifted north some three to four weeks back, herons left the south reeds, and the Salt-Harrow's master heard 'the water goes past and something makes it hurry.' Hallat hints the free-question custom is spent — no more questioning tonight.
- zu Zug 114 (notiert vor Zug 115): It's 08:00, past first light; slept overnight, purchase booked (-2 cp, 118 left). Ferry fare promised at one copper.
- zu Zug 116 (notiert vor Zug 117): Ferry payment is handled as an unpaid payment card — must be paid via #pay before boarding.
- zu Zug 117 (notiert vor Zug 118): Fare paid via #pay (117 cp left). HUD is stale on wallet; System is authoritative.
- zu Zug 118 (notiert vor Zug 119): The leads list shows an old fire-side choice (hear a story or ask one question free) that predates this trip — possibly a stale entry; HUD otherwise matches System: Bend Past the Tannery Fence, 10:00, fare paid (117 cp).
- zu Zug 119 (notiert vor Zug 120): Hallat hints someone used his name last night; he confirms the barge folk won't say why they lie up on the north bank.
- zu Zug 120 (notiert vor Zug 121): Lead list still shows the old fire-side promise/request entries; likely stale since the question was already asked.
- zu Zug 121 (notiert vor Zug 122): Leads list still shows the stale fire-side request entry; no new System panels so far this scene.
- zu Zug 122 (notiert vor Zug 123): Stale leads list still shows the old fire-side promise/request entries even though both were settled turns ago.
- zu Zug 124 (notiert vor Zug 125): Leads list still shows the rope-work man watching and the stale promise entry; HUD location now 'the ferry crossing' on the town side.
- zu Zug 125 (notiert vor Zug 126): Last turn's payment failed to book (planner error), so the copper for the ride back still needs to be paid.
- zu Zug 126 (notiert vor Zug 127): Hallat and the boat vanished between the bend and the landing — the payment failed because nobody was there to pay. HUD location is the ferry crossing on the town side; the fare debt remains unpaid.
- zu Zug 127 (notiert vor Zug 128): Hallat has vanished mid-morning, leaving his cup, key, and a letter addressed to me; the narrator's draft text visibly repeated and contradicted itself about the paper and key.
- zu Zug 128 (notiert vor Zug 129): Letter confirmed as a dusk summons to the weir landing, alone on foot; the narrator's draft visibly glitched last turn but the final state is coherent — the key and cup are Hallat's leavings, not necessarily mine, so I should not assume the key is mine.
- zu Zug 131 (notiert vor Zug 132): Engine flagged 'NOT ARRIVED' on my Guild farewell, but HUD confirms I'm at the Guild hall and the farewell seems to have landed; watching for location mismatches as I move.
- zu Zug 134 (notiert vor Zug 135): Barge men gave a grey-mare rider rumor and a missing man past the weir bend — matches the letter's sinister tone; the rope-yard is at hand for checking the grime lead.
- zu Zug 135 (notiert vor Zug 136): Barge man is now standing watch by the rope-yard fence — being noticed; HUD lead updated with Toml.
- zu Zug 136 (notiert vor Zug 137): Coil-hand gave a clear lead: Toml at south landing come eel boats about three o'clock, more nervous this fortnight and watching the south bank — same fortnight as the grey mare.
- zu Zug 138 (notiert vor Zug 139): The watcher from the rope-yard fence is now at the path mouth with a pipe, watching the jetty.
- zu Zug 140 (notiert vor Zug 141): Pipe-smoker and companion now walking up the path toward the shed, not hiding their watching anymore; Toml says watchers may also watch the path to the dusk meeting.
- zu Zug 143 (notiert vor Zug 144): Watch of the path failed; the barrow squeal stopped somewhere along the jetty road, direction unknowable. HUD shows the mending woman's awareness as 'suspicious'.
- zu Zug 146 (notiert vor Zug 147): Barrow abandoned with coin still in it — odd; heel marks only go in, never out.
- zu Zug 147 (notiert vor Zug 148): Bare heel prints end hard at the runnel — no prints back out; a dog on the shed side seems to have a scent.
- zu Zug 148 (notiert vor Zug 149): Lantern sits ten paces past the yard gate; the two landing men are inside the yard, unaware of the dog.
- zu Zug 149 (notiert vor Zug 150): Engine marked the lantern NOT ARRIVED though the narrator had him wade and pick it up — HUD still shows me behind the third coal stack. Narrator confirmed the lantern is lit and new heel marks come OUT of the water with a drag mark.
- zu Zug 150 (notiert vor Zug 151): Trail of heel marks lost on the towpath bank; the engine earlier flagged the lantern NOT ARRIVED even though narration confirmed I picked it up and lit it — HUD still shows me behind the third coal stack. Guild-hall check before dusk is still pending.
- zu Zug 151 (notiert vor Zug 152): From the gate my question went unanswered — the men did not know I was there; HUD still shows the mud flats behind the third coal stack as my location.
- zu Zug 152 (notiert vor Zug 153): Engine said NOT ARRIVED at the fire rings, yet the narrator had the men answer me there — HUD location still shows the mud flats. Journal goal: Guild hall slip before dusk; it is 18:07.
- zu Zug 153 (notiert vor Zug 154): Narrator contradicted the ENGINE NOT ARRIVED last turn by having the men answer me at their fire; HUD now accepts my position at the jetty road's end. Dunny not found; toll hut is the remaining lead.
- zu Zug 155 (notiert vor Zug 156): Engine placed me AT the bend past the hut, while the narration had the marks run two hundred paces on; HUD keeps me at the toll men's hut at the bend.
- zu Zug 156 (notiert vor Zug 157): The boy called me 'not Dunny' — he expected Dunny here. ENGINE placed me at the toll hut while narration ran me to the willow again; HUD now agrees with the willow.
- zu Zug 157 (notiert vor Zug 158): Boy confirms the chalk is Dunny's and fears Dunny is in the river; bare-foot man's prints stop at the waterline. Toll men asking after Dunny is a threat.
- zu Zug 158 (notiert vor Zug 159): The carried light suggests Dunny or another stranger moving on the far bank; engine places me at the toll hut while narration has me at the willow crossing.
- zu Zug 159 (notiert vor Zug 160): HUD still says toll men's hut at the bend while narration has me at the hedge gap watching the landing; boy marked 'Villager H'. Figure at the steps with a sack- or body-shaped bundle.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t14 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t36 | 41 | 1 | 2 (2: ?, 3: ?) | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Adder at Thornwell Ford** — active (Zug 8) → completed (Zug 20), READY
  - Aufgabe: Kill 1 adder at Thornwell Ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 adder killed at Thornwell Ford.
- **Walk the Riverside Weir** — active (Zug 23) → completed (Zug 25)
  - Aufgabe: Reach the Riverside Weir so the warden knows the crossing has been visited since the spring floods.
  - Endzustand: The Riverside Weir has been visited and the warden knows the crossing has been seen since the spring floods.

## Auffälligkeiten

- Zug 5, Nachricht 10 (extraction_repaired): the extractor's first answer needed a repair
- Zug 5, Nachricht 10 (finish): extract ended with finish_reason "length"
- Zug 7, Nachricht 13 (planner_repaired): the planner's first answer needed a repair
- Zug 14, Nachricht 27 (planner_repaired): the planner's first answer needed a repair
- Zug 17, Nachricht 33 (planner_failed): the planner failed: pay seq 1: the money "one-and-a-half copper" is no single amount in his message (no_action_anchor); quote his exact coin words, or null when he names none
- Zug 17, Nachricht 33 (planner_repaired): the planner's first answer needed a repair
- Zug 18, Nachricht 35 (planner_repaired): the planner's first answer needed a repair
- Zug 18, Nachricht 36 (extraction_repaired): the extractor's first answer needed a repair
- Zug 31, Nachricht 61 (planner_repaired): the planner's first answer needed a repair
- Zug 33, Nachricht 65 (planner_repaired): the planner's first answer needed a repair
- Zug 34, Nachricht 68 (extraction_repaired): the extractor's first answer needed a repair
- Zug 41, Nachricht 81 (group_stayed_out): fight enc.t36: 2 member(s) of the fought group stayed out though he was not hidden (mon.eellampseeker_2, mon.eellampseeker_3)
- Zug 45, Nachricht 90 (extraction_repaired): the extractor's first answer needed a repair
- Zug 47, Nachricht 93 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 96 (extraction_repaired): the extractor's first answer needed a repair
- Zug 53, Nachricht 105 (planner_failed): the planner failed: sell seq 1: the price words "nine" carry no single amount in his message (quote_not_found); quote exactly his one price, or set price_evidence to null
- Zug 53, Nachricht 105 (planner_repaired): the planner's first answer needed a repair
- Zug 54, Nachricht 107 (planner_repaired): the planner's first answer needed a repair
- Zug 64, Nachricht 127 (planner_repaired): the planner's first answer needed a repair
- Zug 68, Nachricht 136 (extraction_repaired): the extractor's first answer needed a repair
- Zug 71, Nachricht 141 (planner_repaired): the planner's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Zug 77, Nachricht 153 (planner_repaired): the planner's first answer needed a repair
- Zug 82, Nachricht 164 (extraction_repaired): the extractor's first answer needed a repair
- Zug 89, Nachricht 177 (planner_repaired): the planner's first answer needed a repair
- Zug 96, Nachricht 191 (planner_repaired): the planner's first answer needed a repair
- Zug 100, Nachricht 199 (planner_repaired): the planner's first answer needed a repair
- Zug 104, Nachricht 207 (planner_repaired): the planner's first answer needed a repair
- Zug 107, Nachricht 213 (planner_repaired): the planner's first answer needed a repair
- Zug 125, Nachricht 249 (planner_failed): the planner failed: pay seq 1: the money "the copper" continues in his words; quote the complete amount he hands over, or null when he names no complete amount
- Zug 125, Nachricht 249 (planner_repaired): the planner's first answer needed a repair
- Zug 148, Nachricht 296 (extraction_repaired): the extractor's first answer needed a repair
- Zug 149, Nachricht 298 (extraction_repaired): the extractor's first answer needed a repair
- Zug 153, Nachricht 306 (extraction_repaired): the extractor's first answer needed a repair
- Zug 155, Nachricht 310 (extraction_repaired): the extractor's first answer needed a repair
- Zug 159, Nachricht 317 (planner_repaired): the planner's first answer needed a repair
- Runner-Hinweis (dem Spieler nicht gezeigt): Rename ChatRenaming chat…
- Spieler: 18× keine gültige JSON-Entscheidung (Züge 4, 41, 43, 61, 63, 69, 75, 83, 88, 90, 98, 103, 105, 114, 131, 139, 143, 153)
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Aufruf(e) mit finish_reason "length" (Nr. 10 extract)

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 7, no_go 7, engine_owned_detail 1, work_not_purchase 1, schema 11, party_decision 4, standpoint_evidence 3, offer 12, population 1, regard_evidence 10, world_rule 11, anchor_first_contact 3, engine_owned_fact 2, time_authority 5, scene_context 25, engine_recovery 1, thread_change 25, road_halt 1, travel_time 1, knowledge_source 5, plan_people 1, coin_already_received 1, npc_continuity 9, arrival_evidence 2, plan_evidence 1, pc_inventory 3, recover 1, thread_source 4, regard_holder 1, anchor_absent 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 18/160 Erstantworten ungültig (11.3 %); 18 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 171 | 20 | 1.0 s | 1.9 s | 14136 | 12544 | 111 | 46 | stop 171 | 0 |
| narrator | 145 | 0 | 3.8 s | 5.3 s | 12871 | 9216 | 512 | 75 | stop 145 | 0 |
| extract | 156 | 11 | 4.8 s | 10.9 s | 16098 | 13696 | 725 | 350 | stop 155, length 1 | 0 |
| board | 1 | 0 | 9.3 s | 9.3 s | 3457 | 3328 | 2052 | 636 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 54:34 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.0 s) | 0:29 min |
| 160 Züge, Spiel (Senden bis HUD nach der Extraktion) | 42:02 min — Median 15.2 s, p90 23.0 s, max 41.4 s |
| 160 Züge, Spieler-Entscheidung | 3:05 min — Median 1.0 s, 18 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:32 min / 0:09 min / 11:20 min / 15:59 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 16.9 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 11:17 min, 80 Züge ≈ 22:34 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Provider extract | 57 | 161 | 33.6 s | 4.8 s |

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
