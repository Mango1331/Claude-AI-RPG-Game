# Avereth Live-Test 20261210-031119Z-nt_p2_warrior

## Kurzfassung

- **Ergebnis:** Niederlage — turn 29: he died
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Old Crown Catacombs, Ebene 1 (Vertrag quest.secure_the_old_crown_catacombs_level_1)
- **Leitfaden:** nt_p2_warrior („Naturtest Phase 2: free campaign (Warrior)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 29 · **Dauer:** 8:22 min · **LLM-Aufrufe der Engine/des Erzählers:** 82
- **Beobachtete Abdeckung:** 4 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 1 · **Niederlage** in Zug 29: he died
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d75211cebfd5 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 12.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-W-24041/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-W-24041/api/v1/models: 439 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 83 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-031119Z-nt_p2_warrior“, Seed 24041 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior. | Engine (Menü/Rückfrage) | creation_complete | Start character creation as Warrior | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I pick Heavy Slash and Guard. | Engine (Menü/Rückfrage) | creation_complete | Complete Warrior creation with two legal starter skills | public roadside verge outside Alderwatch | 85/60 | 2.7 s |
| 3 | I set off along the road toward Alderwatch's gate, planning to find the Adventurers' Guild once inside. | Erzähler | open_run_duration | Enter Alderwatch and locate the Adventurers' Guild | public roadside verge outside Alderwatch | 85/60 | 15.4 s |
| 4 | I approach a passerby and ask, "Which way is the Adventurers' Guild hall from here?" | Erzähler | open_run_duration | Get directions to the Adventurers' Guild | public roadside verge outside Alderwatch | 85/60 | 15.7 s |
| 5 | I walk straight down the main street as she said, looking for the hall with crossed spears over the door. | Erzähler | open_run_duration | Reach the Adventurers' Guild hall in Alderwatch | Adventurers' Guild hall, Alderwatch | 85/60 | 11.3 s |
| 6 | I walk through the doors to the counter and tell the clerk, "I'm a new fighter looking to register with the Guild. What do I need to do?" | Erzähler | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Alderwatch | 85/60 | 35.2 s |
| 7 | "Yes, I'm paying." I count out twenty gold and sign my name in the ledger. | Erzähler | open_run_duration | Pay the twenty gold registration fee and register at the Guild | Adventurers' Guild hall, Alderwatch | 85/60 | 10.0 s |
| 8 | "Just the board for now. Thanks." I take my plate and walk over to the contract board to look at what Novice work is posted. | Erzähler | open_run_duration | Read the contract board | Adventurers' Guild hall, Alderwatch | 85/60 | 16.4 s |
| 9 | The banded adder looks like my kind of work — I take that paper off the board and bring it to the counter to accept the contract. | Erzähler | open_run_duration | Accept the A Banded Adder by the Verge contract (level 1, 35 gold) | Adventurers' Guild hall, Alderwatch | 85/60 | 14.1 s |
| 10 | I pocket the slip and say to Master Hobb, "Good luck with your barn notice — maybe I'll have a look at it after this snake." Then I head out… | Erzähler | open_run_duration | Leave for the adder contract via the west gate | public roadside verge outside Alderwatch | 85/60 | 13.4 s |
| 11 | I follow the smooth run down toward the water, keeping to firmer ground and watching the flattened grass for the adder. | Erzähler | open_run_duration | Track the banded adder toward the water | public roadside verge outside Alderwatch | 85/60 | 15.4 s |
| 12 | I take the horn-handled clasp-knife, then search the ditch bank and reed clumps along the water for the adder's hiding spot. | Erzähler | open_run_duration | Pick up found knife and keep hunting the adder | public roadside verge outside Alderwatch | 85/60 | 10.6 s |
| 13 | I follow the broad fresh run up-slope into the longer grass of the near field, watching for the adder as I go. | Erzähler | open_run_duration | Track the adder via the fresh run | public roadside verge outside Alderwatch | 85/60 | 13.6 s |
| 14 | I come up the bank quietly and strike at the adder with my blade before it can mark me. | Erzähler | open_run_duration | Ambush the banded adder | public roadside verge outside Alderwatch | 85/60 | 10.4 s |
| 15 | I return to the Adventurers' Guild hall in Alderwatch and turn in 'A Banded Adder by the Verge' at the counter, presenting the slip and the … | Erzähler | open_run_duration | Turn in the completed adder contract at the Guild | Adventurers' Guild hall, Alderwatch | 85/60 | 16.2 s |
| 16 | I pocket the coins and ask the clerk, "What's on the board that suits a new F-rank? Anything with decent pay?" | Erzähler | open_run_duration | Look for the next contract at the Guild board | Adventurers' Guild hall, Alderwatch | 85/60 | 13.0 s |
| 17 | "The catacombs sound like my kind of work. Put me down for 'Secure the Old Crown Catacombs, Level 1', please." | Erzähler | open_run_duration | Accept the catacombs contract at the Guild | Adventurers' Guild hall, Alderwatch | 85/60 | 10.9 s |
| 18 | I head out the west gate and follow the carters' road an hour west to the ruined chapel, keeping an eye out for the wardens' grey-coats on t… | Erzähler | open_run_duration | Travel to the Old Crown Catacombs | Old Crown Catacombs | 85/60 | 19.4 s |
| 19 | "Guild paper, 'Secure the Old Crown Catacombs, Level 1' for the wardens' account — here's the slip. I'm the one the Guild sent to cull the t… | Erzähler | open_run_duration | Show the warden the contract slip and announce my business | Old Crown Catacombs | 85/60 | 12.8 s |
| 20 | I follow the warden into the hut and sign the burial roll, noting the sound of the bell as instructed. | Erzähler | open_run_duration | Sign the warden's burial roll before entering | Old Crown Catacombs | 85/60 | 12.0 s |
| 21 | I thank the warden, draw my sword, and descend the stair into the gallery, checking the corners as I go. | Erzähler | open_run_duration | Enter the catacombs and clear level 1 | part 1 of level 1 | 85/60 | 11.4 s |
| 22 | I charge the nearer skeleton and cut it down before it can turn. | Engine (Menü/Rückfrage) | open_run_duration | Attack the unaware skeleton first for an opening strike | part 1 of level 1 | 85/60 | 4.8 s |
| 23 | I use Heavy Slash on the nearer skeleton before it can turn. | Erzähler | open_run_duration | Attack the unaware skeleton with Heavy Slash | part 1 of level 1 | 85/60 | 9.7 s |
| 24 | I charge down the aisle toward the nearer skeleton, and if I reach it before it turns, I cut it down. | Erzähler | open_run_duration | Close distance and strike the unaware skeleton | part 1 of level 1 | 85/60 | 10.2 s |
| 25 | I close the last few strides and use Basic Attack on Risen Bones A as it steps toward me. | Erzähler | open_run_duration | Engage the nearer skeleton now that it is in range | part 1 of level 1 | 51/60 | 12.4 s |
| 26 | I use Heavy Slash on Risen Bones A to finish the wounded one before it strikes again. | Erzähler | open_run_duration | Kill the damaged skeleton first | part 1 of level 1 | 30/60 | 17.2 s |
| 27 | I use Heavy Slash on Risen Bones A again to finish it before it can strike. | Erzähler | open_run_duration | Kill the nearly destroyed skeleton | part 1 of level 1 | 19/60 | 11.4 s |
| 28 | I use Heavy Slash on Risen Bones B, staying on the attack. | Erzähler | open_run_duration | Finish the last skeleton before it kills me at 19 HP | part 1 of level 1 | 7/60 | 10.6 s |
| 29 | I Heavy Slash Risen Bones B again — it's within reach and one clean hit will end this. | Erzähler | open_run_duration | Finish the last skeleton with a final Heavy Slash | part 1 of level 1 | 0/60 | 11.6 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 7 (notiert vor Zug 8): Registered as F-rank Novice for 20 gold; 30 gold left.
- zu Zug 8 (notiert vor Zug 9): Master Hobb is arguing about an unclaimed posting; his eye caught me at the board. Wolf pelts in my bag may be sellable later.
- zu Zug 9 (notiert vor Zug 10): Contract confirmed ACTIVE on slip; wolf pelts still unverified as sellable — no merchant present yet.
- zu Zug 15 (notiert vor Zug 16): Payout confirmed: 35g for the adder, now 65 gold total.
- zu Zug 17 (notiert vor Zug 18): Contract board listed the catacombs at 90 gold but the clerk's slip says 140 on turn-in; noted.
- zu Zug 18 (notiert vor Zug 19): A grey-coated woman passed me on the road reading my Guild plate — wardens watch this route. Takeover warning last turn: engine result may have missed a line, but the dungeon gate panel looks intact.
- zu Zug 20 (notiert vor Zug 21): Warden listed three rules; Gallery Warden at far end of main aisle — pass if it allows.
- zu Zug 28 (notiert vor Zug 29): Alaric is at 7/90 HP — lethal range; if this fails he may need to flee.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t14 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t24 | 25 | 2 | – | nein | 1 | **tot** |

## Quests

- **A Banded Adder by the Verge** — active (Zug 9) → completed (Zug 15), READY
  - Aufgabe: Kill 1 banded adder at the public roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 banded adder killed at the public roadside verge outside Alderwatch.
- **Secure the Old Crown Catacombs, Level 1** — active (Zug 17), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.

## Auffälligkeiten

- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Spieler: 5× keine gültige JSON-Entscheidung (Züge 3, 5, 14, 22, 24)
- Einrichtung: reload restored test chat "Avereth Live 20261210-031119Z-nt_p2_warrior" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 5, schema 2, dungeon_way 2, world_rule 5.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 5/29 Erstantworten ungültig (17.2 %); 5 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 28 | 1 | 1.0 s | 2.2 s | 14344 | 12800 | 113 | 31 | stop 28 | 0 |
| narrator | 26 | 0 | 4.1 s | 6.2 s | 12985 | 384 | 433 | 47 | stop 26 | 0 |
| extract | 26 | 0 | 3.2 s | 7.5 s | 11073 | 8960 | 204 | 96 | stop 26 | 0 |
| board | 2 | 1 | 12.1 s | 15.6 s | 4019 | 1472 | 1345 | 120 | stop 2 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 8:22 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.5 s) | 0:32 min |
| 29 Züge, Spiel (Senden bis HUD nach der Extraktion) | 6:11 min — Median 12.0 s, p90 17.2 s, max 35.2 s |
| 29 Züge, Spieler-Entscheidung | 0:35 min — Median 1.2 s, 5 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 0:36 min / 0:24 min / 2:04 min / 1:45 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:20 min, 80 Züge ≈ 18:41 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (386 Dateien, Größe und Zeit): unverändert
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
