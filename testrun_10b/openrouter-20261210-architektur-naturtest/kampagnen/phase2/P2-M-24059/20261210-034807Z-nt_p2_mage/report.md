# Avereth Live-Test 20261210-034807Z-nt_p2_mage

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_mage („Naturtest Phase 2: free campaign (Mage)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Mage: a curious scholar-adventurer who explores, asks questions and uses magic with care.
- **Züge:** 82 · **Dauer:** 27:46 min · **LLM-Aufrufe der Engine/des Erzählers:** 235
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d75211cebfd5 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8171, Start 12.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-M-24059/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-M-24059/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 75 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-034807Z-nt_p2_mage“, Seed 24059 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage. | Engine (Menü/Rückfrage) | creation_complete | Pick the Mage base class | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I choose Arcane Bolt and Arcane Ward. | Engine (Menü/Rückfrage) | creation_complete | Pick two legal starter skills | public roadside verge outside Alderwatch | 80/72 | 2.7 s |
| 3 | I walk to the Adventurers' Guild in Alderwatch and enter the hall to register as a new adventurer. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Alderwatch | 80/72 | 71.9 s |
| 4 | "It's Alaric," I say, and hand over twenty gold. "Please register me as a new adventurer." | Erzähler | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Alderwatch | 80/72 | 27.3 s |
| 5 | I walk over to the notice board and read the five notices for Novice hands. | Erzähler | open_run_duration | Browse the Novice contracts on the Guild board | Adventurers' Guild hall, Alderwatch | 80/72 | 15.5 s |
| 6 | I take the Adder by the Verge slip to the clerk and ask her to make it active for me. | Erzähler | open_run_duration | Accept the level-1 Adder contract | Adventurers' Guild hall, Alderwatch | 80/72 | 18.2 s |
| 7 | I take the slip and head out through the west gate to the roadside ditch along the verge, keeping an eye out for the adder. | Erzähler | open_run_duration | Travel to the adder's ground and hunt it | the roadside verge outside Alderwatch | 80/72 | 25.3 s |
| 8 | I ready my staff and move quietly down the bank toward the shaded bend where the splash came from, watching the reeds for the adder. | Erzähler | open_run_duration | Hunt the adder at its reeds | the roadside verge outside Alderwatch | 80/72 | 23.0 s |
| 9 | I aim my staff at the still patch under the big reed clump and cast Arcane Bolt at it. | Engine (Menü/Rückfrage) | open_run_duration | Attack the adder's hiding spot with magic | the roadside verge outside Alderwatch | 80/72 | 5.8 s |
| 10 | I aim my staff at the adder and cast Arcane Bolt at it. | Engine (Menü/Rückfrage) | open_run_duration | Attack the adder with a valid target name | the roadside verge outside Alderwatch | 80/72 | 4.0 s |
| 11 | I cast Arcane Bolt at the adder. | Engine (Menü/Rückfrage) | open_run_duration | Attack the contract target with its confirmed name | the roadside verge outside Alderwatch | 80/72 | 4.0 s |
| 12 | I lower my staff, turn to the herdsman standing nearby, and greet him, asking whether he has seen the adder or knows why the scene is called… | Erzähler | open_run_duration | Interact with the present Herdsman to understand the active scene and find the adder | the roadside verge outside Alderwatch | 80/72 | 18.5 s |
| 13 | I follow the goat's stare, scan the reeds where Wat is looking, and ask him to point out exactly where the adder lies. | Erzähler | open_run_duration | Get a valid target location for the adder from the scene | the roadside verge outside Alderwatch | 80/72 | 10.5 s |
| 14 | I tell Wat I'll take it from here, then step carefully along the flattened reed-path at the bend, watching the ground for the adder. | Erzähler | open_run_duration | Search the adder's reed-path on foot where Wat pointed | the roadside verge outside Alderwatch | 80/72 | 12.5 s |
| 15 | I follow the ditch downstream past the dead duck, where the reeds stand thick and the shadow doesn't reach, and search the bank and waterlin… | Erzähler | open_run_duration | Hunt the adder along the lower ditch where it may lie | the roadside verge outside Alderwatch | 80/72 | 12.4 s |
| 16 | I cast Arcane Bolt at the adder on the mud hump. | Erzähler | open_run_duration | Attack the found adder from five paces | the roadside verge outside Alderwatch | 75/62 | 9.1 s |
| 17 | "Had it indeed — its skin and fangs are in my pouch. I'll head back to Alderwatch to report the kill at the Guild hall, after telling Wat th… | Erzähler | open_run_duration | Confirm the kill with Wat, then return to Alderwatch to turn in the contract | Adventurers' Guild hall, Alderwatch | 75/65 | 10.7 s |
| 18 | "Thank you — I'll have a look at the board." I walk over to the contract board and read what's posted. | Erzähler | open_run_duration | Browse the Guild board for a next novice contract | Adventurers' Guild hall, Alderwatch | 75/65 | 8.1 s |
| 19 | I take Marla Tetch's 'Boars in the Barley' contract slip from the board and bring it to the counter to accept it. | Erzähler | open_run_duration | Accept a novice contract suited to level 2 | Adventurers' Guild hall, Alderwatch | 75/65 | 8.4 s |
| 20 | I leave the Guild hall and head east toward the millpond to find Marla Tetch's barley fields. | Erzähler | open_run_duration | Travel to the boar contract area | Alderwatch | 75/66 | 9.9 s |
| 21 | "Boars — from the Guild! Stand back away from the grain!" I cast Arcane Bolt at the nearer boar emerging from the barley. | Engine (Menü/Rückfrage) | open_run_duration | Fight the boars, start with the closest one | Alderwatch | 75/66 | 4.8 s |
| 22 | I cast Arcane Bolt at Wild Boar A, the nearer one. | Erzähler | open_run_duration | Fight the boars, starting with the closer one | Alderwatch | 67/56 | 14.4 s |
| 23 | I cast Arcane Bolt at Wild Boar A to finish it. | Erzähler | open_run_duration | Kill the wounded boar before its next turn | Alderwatch | 59/46 | 10.7 s |
| 24 | I cast Arcane Bolt at Wild Boar B before it charges again. | Erzähler | open_run_duration | Finish the last boar while my MP lasts | Alderwatch | 52/36 | 10.0 s |
| 25 | I cast Arcane Bolt at Wild Boar B to bring it down. | Erzähler | open_run_duration | Finish the wounded boar before it gores me again | Alderwatch | 52/26 | 8.4 s |
| 26 | I hurry to the wall corner to help the hurt servant and call out, "The boars are down — I'm coming! Where is Marla?" | Erzähler | open_run_duration | Help the wounded servants behind the wall | Alderwatch | 52/26 | 15.6 s |
| 27 | "You did well staying put — don't move, that rib needs looking at." I call down to the woman with the handcart: "Two down here! The third we… | Erzähler | open_run_duration | Chase the third boar down the millpond track toward Marla | Alderwatch | 52/26 | 19.4 s |
| 28 | I follow the boar trail quietly down the reed-path toward the trembling reeds, staff ready, and cast Arcane Bolt at the reeds where the rust… | Erzähler | open_run_duration | Hunt the third boar near the millpond | Alderwatch | 52/26 | 14.3 s |
| 29 | I cast Arcane Bolt at Wild Boar E. | Erzähler | open_run_duration | Attack the big boar before it charges | Alderwatch | 31/16 | 10.9 s |
| 30 | I cast Arcane Bolt at Wild Boar E to finish it. | Erzähler | open_run_duration | Kill the big boar before it gores me again | Alderwatch | 31/6 | 10.3 s |
| 31 | I wade out of the shallows and follow the voices upslope to check on Marla and the servants. | Erzähler | open_run_duration | Return to the injured servants after the third kill | Alderwatch | 31/6 | 17.8 s |
| 32 | "All three are down — the big one was the last." I turn and hurry after the elder servant toward the pond, calling "Marla! Where are you?" | Erzähler | open_run_duration | Help find Marla at the pond | Alderwatch | 31/6 | 14.7 s |
| 33 | I follow the group up the path toward the house to make sure Marla gets warm and Wat is told the boars are dead. | Erzähler | open_run_duration | Follow to the farmhouse and help settle Marla | Alderwatch | 31/6 | 33.4 s |
| 34 | I sit down by the fire and drink the hot cup. "Alaric. I came up from the Guild board for the boars — all three are down, big one included. … | Erzähler | open_run_duration | Give my name and report the boars done at the farmhouse | Alderwatch | 31/6 | 14.1 s |
| 35 | "Thank you — I'll wait for Wat with the hides, then see the temple healers in town. Marla, you read that pond better than I ever could." | Erzähler | open_run_duration | Rest by the fire and wait for Wat to haul the hides | Alderwatch | 31/6 | 12.5 s |
| 36 | "Wat — yes, please haul the hides and tusks up to Tom's yard. I'll meet them there before heading back to town." | Erzähler | open_run_duration | Accept Wat's offer to haul the hides to the yard | Tom Tetch's sister's house | 31/7 | 13.1 s |
| 37 | I thank Wat and Tom, take stock of my hides and tusks left in the yard's care, and walk back to town to report the three boar kills at the A… | Erzähler | open_run_duration | Return to Alderwatch and report the finished boar contract at the Guild hall | Adventurers' Guild hall, Alderwatch | 31/8 | 20.9 s |
| 38 | "They fell at the pond on Tom Tetch's land — Marla's pond, where she was attacked, not in the barley fields themselves. Is there any way to … | Erzähler | open_run_duration | Explain to the clerk where the boars actually fell and ask how to get the contract closed | Adventurers' Guild hall, Alderwatch | 31/8 | 22.9 s |
| 39 | "Then the pond boars are my own to sell — good to know. Tell me about that wolf contract: what does it ask, and what does it pay?" | Erzähler | open_run_duration | Ask the clerk about the wolf contract | Adventurers' Guild hall, Alderwatch | 31/8 | 16.7 s |
| 40 | "I'll take it — make the wolf contract active for me. I'll rest and see the temple healers first, and go to the pens in the morning." | Erzähler | open_run_duration | Accept the wolf contract and plan to heal before starting it | Adventurers' Guild hall, Alderwatch | 31/8 | 13.0 s |
| 41 | "Nothing else — thank you." I leave the Guild hall and head for the temple, the round house off the market square, to ask the house wardens … | Erzähler | open_run_duration | Get legs healed at the temple before wolf hunt | the temple house wardens | 31/9 | 11.8 s |
| 42 | "Another healer stitched them — I'd rather have your honest judgement than flattery. If the work is bad, take it off and start again." | Erzähler | open_run_duration | Have the warden assess and properly treat the gored legs | the temple house wardens | 31/9 | 14.9 s |
| 43 | "I'll have the full work — open it, wash it, and close it proper. The 5 gold for the Guild plate." | Erzähler | open_run_duration | Accept the healer's 5 gold full treatment for the infected leg | the temple house wardens | 31/9 | 10.4 s |
| 44 | I find an inn on the market square and ask the price of a room for the night. | Erzähler | open_run_duration | Get lodging before resting overnight | the temple house wardens | 31/9 | 10.4 s |
| 45 | "The three gold, please — room, supper and breakfast. I'll have that basin of hot water brought up too." | Erzähler | open_run_duration | Take the inn's 3-gold room with meals and stay the night | the temple house wardens | 31/9 | 17.6 s |
| 46 | I go up to the room and sleep through until morning. | Erzähler | open_run_duration | Rest overnight before the wolf hunt | the temple house wardens | 90/72 | 27.3 s |
| 47 | I stop by the round house on my way to the pastures and ask the healer to check my stitched leg — is it fit for a day of hunting boars in th… | Erzähler | open_run_duration | Have the healer confirm the leg is ready before hunting | the temple house wardens | 90/72 | 19.2 s |
| 48 | I thank the healer and head for the barley pastures south of the walls to start on the boars while the ground is still dry. | Erzähler | open_run_duration | Hunt boars in the barley during the dry morning | the barley fields of the Alderwatch countryside | 90/72 | 10.6 s |
| 49 | I follow the fresh prints through the hedgerow gap, staying on dry ground, with Flame Lance ready if boar show. | Erzähler | open_run_duration | Track boars toward the treeline | the barley fields of the Alderwatch countryside | 90/72 | 10.6 s |
| 50 | The boar trail can wait an hour — I move up-slope for a cautious look at the pale strip in the hazel thicket, keeping my distance at first a… | Erzähler | open_run_duration | Investigate the hung pale cloth before hunting | the barley fields of the Alderwatch countryside | 90/72 | 13.6 s |
| 51 | I cast Flame Lance at the sow between me and the trail out. | Erzähler | open_run_duration | Fight the charging boars with Flame Lance | the barley fields of the Alderwatch countryside | 90/72 | 11.5 s |
| 52 | I cast Arcane Bolt at the sow between me and the trail out. | Erzähler | open_run_duration | Fight the boars with the magic I actually know | the barley fields of the Alderwatch countryside | 76/63 | 10.1 s |
| 53 | I finish her with Arcane Bolt at point-blank. | Erzähler | open_run_duration | Kill the wounded sow before she charges again | the barley fields of the Alderwatch countryside | 76/54 | 11.4 s |
| 54 | Keeping my staff leveled on the young boar, I back away down the trail out of the wood, leave it to its dead mother, and once clear I take t… | Erzähler | open_run_duration | Disengage from the young boar and collect the snare marker | the barley fields of the Alderwatch countryside | 76/54 | 13.7 s |
| 55 | With the cloth marker and snare line wound up, I limp out through the hedge gap toward the road and town, looking for Wat to have him haul t… | Erzähler | open_run_duration | Leave the fields with the marker and reach Wat and town | Alderwatch | 76/57 | 12.7 s |
| 56 | "Aye, I do. Bring the barrow and haul the two hides and tusks from the wood-edge trail to Tom's yard while I see to this leg. My thanks, Wat… | Erzähler | open_run_duration | Have Wat haul the kills and seek the temple healer for my gored leg | the temple house wardens | 76/58 | 17.1 s |
| 57 | I sit on the bench and roll up my trouser leg. "A sow gored me this morning when I went after the third boar for the Guild contract — two de… | Erzähler | open_run_duration | Get the gored leg treated at the temple house | the temple house wardens | 76/58 | 14.5 s |
| 58 | "Out of my own hand, if you'd take the coin." I pay the one gold. | Erzähler | open_run_duration | Pay the healer's one-gold fee | the temple house wardens | 76/58 | 14.8 s |
| 59 | With the leg dressed, I head for Tom Tetch's yard to check on the hides Wat is hauling there and settle the boar contract with Tom. | Erzähler | open_run_duration | Return to Tom's yard after treatment | Tom Tetch's yard | 76/59 | 25.2 s |
| 60 | I accept Tom's offer of a seat and bread, then ask him, "What's this talk about the pens? The temple heard it too this morning — wolves at t… | Erzähler | open_run_duration | Hear Tom's account of the pens trouble over bread and ale | Tom Tetch's yard | 76/59 | 13.7 s |
| 61 | I finish the bread and answer him: "Cooper's fold is where I'd stand, but my paper says wolves and says four of them — harder work than boar… | Erzähler | open_run_duration | Ask Tom about Wat's pay and whether the farmers will pay for a watch | Tom Tetch's yard | 76/59 | 16.3 s |
| 62 | I fish out two gold and press them on Wat. "For the barrow and the tusks — Tom named the figure, take it." Then, if he'll still walk me, I a… | Erzähler | open_run_duration | Pay Wat the hauling debt and go with him to Cooper's fold to offer a paid watch | the Cooper holding | 76/63 | 19.6 s |
| 63 | I greet Mistress Cooper and say plainly, "I'm a Guild hand, a mage, and I'd stand your fold watch tonight for three gold — for that I'd want… | Erzähler | open_run_duration | Offer Cooper a paid watch | the Cooper holding | 76/63 | 21.2 s |
| 64 | "I'm Alaric, of Valedorn Crown itself — my letters were earned at the Guild hall here, and the temple healer dressed this leg not an hour pa… | Erzähler | open_run_duration | Give Cooper the name and standing she asked for | the Cooper holding | 76/63 | 14.9 s |
| 65 | I ask Wat to walk the wood-edge with me while there's light, and pause at the tracks to see which set belongs to the bigger wolf. | Erzähler | open_run_duration | Scout the wood-edge and study the tracks | the Cooper holding | 76/63 | 12.9 s |
| 66 | I tell Wat to hold back a pace while I approach the lay-up slowly and look it over — the bones, the hide, anything left in or around the pre… | Erzähler | open_run_duration | Search the wolf lay-up before the light fails | the Cooper holding | 76/63 | 11.0 s |
| 67 | I tell Wat: "Old bones and bleached hide — a watching-place, nothing more. We go back up to the fold; I'll keep her watch from inside till d… | Erzähler | open_run_duration | Report the lay-up's findings and return to the fold to prepare the watch | the Cooper holding | 76/63 | 18.0 s |
| 68 | I settle into the night watch from inside the fold, keeping my eyes on the gorse corner and the treeline, and quietly ready a spell if anyth… | Erzähler | open_run_duration | Hold the dusk-to-dark watch at the fold | the Cooper holding | 76/63 | 13.0 s |
| 69 | I hold the spell ready and stay still against the hurdles, watching whether the wolf moves on us or drifts away. | Erzähler | open_run_duration | Wait out the wolf without provoking it | the Cooper holding | 76/63 | 12.1 s |
| 70 | I stay motionless against the hurdles, holding the spell and watching, and let the wolf sit itself out till dawn. | Erzähler | open_run_duration | Avoid provoking the scouting wolf and finish the watch | the Cooper holding | 76/63 | 14.0 s |
| 71 | I say to Mistress Cooper: "The watch was for the night — kept it whole, and no sheep are lost while that beast sat learning our fences. Thre… | Erzähler | open_run_duration | Claim the agreed payment for the completed watch | the Cooper holding | 76/63 | 15.3 s |
| 72 | #audit | System (Befehl) | open_run_duration | Find the payment card id for Cooper's three gold so I can record the debt as paid | the Cooper holding | 76/63 | 3.5 s |
| 73 | I take the three coins from Mistress Cooper's palm across the gate rail: "Good coin for a kept watch. Thank you, missus." | Erzähler | open_run_duration | Complete the exact handover of Cooper's three gold so the payment records | the Cooper holding | 76/63 | 13.7 s |
| 74 | I knock at the door and accept the porridge Cooper offered, warming up before I head out. | Erzähler | open_run_duration | Eat and warm up before leaving the Cooper holding | the Cooper holding | 76/63 | 14.4 s |
| 75 | I take the bread and heel of cheese from the table, thank Cooper, and follow the wolf's track toward the wood, examining the fur snag on the… | Erzähler | open_run_duration | Take provisions and follow the wolf's track toward the wood, checking the snagged fur | the wood-edge pastures of the Alderwatch countryside | 76/63 | 14.5 s |
| 76 | "The wood first, Wat — we follow the wolf's road in, quiet and careful. If it's a pack, we fall back to the folds. And I'll be back for the … | Erzähler | open_run_duration | Hunt the wolf in the wood with Wat, guarding against a pack | the alder-and-hazel wolf wood | 76/64 | 13.6 s |
| 77 | "We work back along the fold side, Wat — I'll not fight a pack above my weight in the dark of the trees. Keep the gorse banks between us and… | Erzähler | open_run_duration | Scout the wood's edge toward the folds rather than push into the deep wood against an L4–7… | the alder-and-hazel wolf wood | 76/64 | 14.5 s |
| 78 | I stay with Wat under cover of the gorse banks and scout the pens up the slope from a distance, watching for fresh wolf sign or any of the p… | Erzähler | open_run_duration | Scout the fold pens carefully from cover instead of engaging the L4–7 pack | the alder-and-hazel wolf wood | 76/64 | 14.2 s |
| 79 | "Wat — we've their numbers and their door; that's worth reporting before we spend blood on it. We head back down: I'll tell Cooper her groun… | Erzähler | open_run_duration | Withdraw from the pack and report findings, return the hides | the Cooper holding | 76/65 | 17.5 s |
| 80 | "A bowl of porridge would be welcome, Mistress Cooper — what do I owe you for it?" | Erzähler | open_run_duration | Accept Cooper's porridge offer by confirming its price first | the Cooper holding | 76/65 | 18.6 s |
| 81 | "Go on to your dad's downed shorthorn, Wat — I'll see the hides to Tom Tetch myself. Mistress Cooper, I'll take that bread wrapped for the r… | Erzähler | open_run_duration | Release Wat to his father's errand, take bread, pay the watch debt at the door, then head … | the Cooper holding | 76/65 | 24.0 s |
| 82 | #pay dec.pay.t76.2 | System (Befehl) | open_run_duration | Pay the three gold watch wages at the door as agreed | the Cooper holding | 76/65 | 3.5 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Creation complete: Mage with Arcane Bolt and Arcane Ward, 50 gold, at roadside verge outside Alderwatch.
- zu Zug 4 (notiert vor Zug 5): There was a garbled engine takeover warning earlier, but the purchase and registration resolved correctly.
- zu Zug 10 (notiert vor Zug 11): The System insists the active scene is Herdsman, not the ditch — the adder may need a scene change or different approach.
- zu Zug 11 (notiert vor Zug 12): The System blocks any attack because the active scene is Herdsman, not the ditch; the herdsman is the only present character.
- zu Zug 14 (notiert vor Zug 15): Two failed searches at the bend; HUD hints the adder may have moved along the ditch toward the culvert or millpond.
- zu Zug 16 (notiert vor Zug 17): Quest marked READY FOR TURN-IN; loot acquired, HP 75/80, MP 62/72.
- zu Zug 17 (notiert vor Zug 18): Turn-in confirmed: +35 gold, coin 65; quest Adder by the Verge closed. Clerk mentions a busy morning on the board.
- zu Zug 24 (notiert vor Zug 25): A servant's voice calling 'Marla' has gone silent — possibly a second person hurt near the wall.
- zu Zug 25 (notiert vor Zug 26): Combat ended with 2 boar kills; contract shows 0/3, so one more boar is needed. I am at 52 HP and low on MP.
- zu Zug 26 (notiert vor Zug 27): Contract still 0/3 despite 2 confirmed kills — the count may update on report, not on the spot. I'm at 52 HP with both legs gored.
- zu Zug 30 (notiert vor Zug 31): Boar E defeated with loot gained; contract still shows 0/3 — likely updates on report at the Guild. Leveled to 3 with 5 free stat points to assign.
- zu Zug 31 (notiert vor Zug 32): Contract still shows 0/3 kills — likely updates on Guild report. Leveled to 3; 5 free stat points not yet assigned.
- zu Zug 33 (notiert vor Zug 34): Still no engine confirmation of the turn; Quest panel still shows 0/3 — will report at the Guild hall next.
- zu Zug 34 (notiert vor Zug 35): Engine result again shows WORLD TAKEOVER INCOMPLETE twice running; quest still 0/3 despite READY slip — will report at the Guild hall. Stat points still unassigned.
- zu Zug 35 (notiert vor Zug 36): Quest still 0/3 in HUD; will need Guild report for the count.
- zu Zug 36 (notiert vor Zug 37): Hides and tusks are now physically at Tom's yard; quest panel still shows 0/3 despite three kills — reporting at the Guild should update the count.
- zu Zug 37 (notiert vor Zug 38): Clerk confirms the slip's seal shows nothing, not READY — the kills being off-site is the cause of the 0/3.
- zu Zug 38 (notiert vor Zug 39): Pond kills cannot count toward the barley contract; hides/tusks are mine to sell at the broker's window.
- zu Zug 40 (notiert vor Zug 41): Wolf contract confirmed ACTIVE; boar contract stays open for field kills. Temple heals cheaply for Guild plate.
- zu Zug 43 (notiert vor Zug 44): Healer advises dry travel to the pens and a bandage change the day after tomorrow; wolf contract min level exceeds mine (3).
- zu Zug 44 (notiert vor Zug 45): HUD still lists the temple as location though the scene is the inn; trusting the newest engine panel showing the inn's offer.
- zu Zug 46 (notiert vor Zug 47): Woke at the inn; HUD location says temple house wardens, but I have not travelled there yet this morning.
- zu Zug 47 (notiert vor Zug 48): Woke with HP 90/90, MP 72/72 after rest; healer cleared the leg for dry ground only.
- zu Zug 51 (notiert vor Zug 52): I don't know Flame Lance; my offensive spell is Arcane Bolt.
- zu Zug 52 (notiert vor Zug 53): Combat is turn-based; Arcane Bolt deals 28–34 to her 24 HP. The young boar F is still at MEDIUM and aware.
- zu Zug 54 (notiert vor Zug 55): Wound is throbbing; a temple rumor offers cheap healer's care for the boar-gored leg — worth seeking once in town.
- zu Zug 55 (notiert vor Zug 56): The third boar hide from yesterday should already be laid by at Tom's yard per Wat.
- zu Zug 59 (notiert vor Zug 60): Engine flagged a world takeover incomplete — one line unread; turns otherwise stand.
- zu Zug 60 (notiert vor Zug 61): Wolves contract is reported at L4–7 while I am level 3; the takeover-incomplete line is still unresolved.
- zu Zug 63 (notiert vor Zug 64): Engine again flags the world takeover incomplete; prior turns stand.
- zu Zug 69 (notiert vor Zug 70): Wolf is a contract target (L4–7) but scouting, not attacking; engaging at night at level 3 looks risky.
- zu Zug 70 (notiert vor Zug 71): Cooper balks at paying the three gold because the wolf was still present at sunup; the debt is flagged as NOT PAID.
- zu Zug 72 (notiert vor Zug 73): #audit rejected an earlier coin report because the gift needs the exact words of a current handover with its full amount; performing the actual handover now.
- zu Zug 74 (notiert vor Zug 75): Payment of Cooper's three gold appears accepted in narration, but the engine flagged WORLD TAKEOVER INCOMPLETE on the porridge turn; the debt's recorded state is uncertain and should be verified with #audit or #bag before relying on it.
- zu Zug 75 (notiert vor Zug 76): Overreach noted: the fur curl was narrated as pocketed but the engine did not apply it — I did not decide to take it.
- zu Zug 77 (notiert vor Zug 78): Track search succeeded: fresh cross of the big drag plus at least three smaller wolves and a lay-up facing Cooper's pens — the pack is likely near, but active quest Wolves at the Flock Pens still 0/4.
- zu Zug 78 (notiert vor Zug 79): Pack numbers answered: 4 total, 3 fresh using a worn gap by the pens; the old big drag is two days stale. Boars-in-barley contract still 1/3; wolf contract reported individuals exceed my level.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t13 | 16 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t18 | 22 | 2 | – | nein | 2 | gewonnen, 120 XP |
| enc.t25 | 29 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t48 | 52 | 1 | – | nein | 1 | gewonnen, 185 XP |

## Quests

- **Adder by the Verge** — active (Zug 6) → completed (Zug 17), READY
  - Aufgabe: Kill 1 adder at the roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 adder killed at the roadside verge outside Alderwatch.
- **Boars in the Barley** — active (Zug 19)
  - Aufgabe: Kill 3 wild boar at the barley fields of the Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 wild boar killed at the barley fields of the Alderwatch countryside.
- **Wolves at the Flock Pens** — active (Zug 40)
  - Aufgabe: Kill 4 wolf at the wood-edge pastures of the Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolf killed at the wood-edge pastures of the Alderwatch countryside.

## Auffälligkeiten

- Zug 28, Nachricht 55 (planner_repaired): the planner's first answer needed a repair
- Zug 33, Nachricht 66 (extractor_recovery): the extractor required empty recovery (status applied)
- Zug 33, Nachricht 66 (finish): extract ended with finish_reason "length"
- Zug 45, Nachricht 89 (planner_repaired): the planner's first answer needed a repair
- Zug 67, Nachricht 133 (planner_repaired): the planner's first answer needed a repair
- Spieler: 32× keine gültige JSON-Entscheidung (Züge 4, 8, 9, 13, 14, 23, 26, 33, 34, 35, 38, 40, 42, 43, 46, 48, 49, 57, 59, 60, 61, 63, 66, 67, 69, 71, 73, 74, 76, 81, 82)
- Einrichtung: reload restored test chat "Avereth Live 20261210-034807Z-nt_p2_mage" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).
- 1 Chat-Completion-Aufruf(e) ohne Engine-Block und ohne Engine-Rolle (Nr. 187): hat SillyTavern den Engine-Block weggekürzt (Kontextgröße) oder lief eine fremde Generierung?
- 1 Aufruf(e) mit finish_reason "length" (Nr. 88 extract)

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, schema 6, ambient 10, thread_change 4, world_rule 12, quest_count 1, pc_inventory 4, engine_owned_fact 1, engine_booked 1, regard_evidence 5, attack_commitment 2, recover 1, plan_people 1, anchor_scope 4, anchor_value 2, regard_holder 1, plan_evidence 1, coin_evidence 1, time_authority 1, offer 1, object 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 1, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 2 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 2 mit Erzähltext, 0 leer, 0 ohne Antwort; 2 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 31/82 Erstantworten ungültig (37.8 %); 32 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 3 | 1.3 s | 2.6 s | 14686 | 12800 | 101 | 35 | stop 81 | 0 |
| board | 2 | 1 | 20.8 s | 25.1 s | 3890 | 0 | 1030 | 247 | stop 2 | 0 |
| narrator | 76 | 0 | 4.1 s | 8.0 s | 13550 | 6400 | 508 | 92 | stop 76 | 2 |
| extract | 75 | 0 | 3.9 s | 9.0 s | 11518 | 8960 | 412 | 215 | stop 74, length 1 | 1 |
| other | 1 | 0 | 0.6 s | 0.6 s | 322 | 0 | 43 | 5 | stop 1 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 27:46 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.0 s) | 0:36 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 20:10 min — Median 13.7 s, p90 22.9 s, max 71.9 s |
| 82 Züge, Spieler-Entscheidung | 3:31 min — Median 1.6 s, 32 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:09 min / 0:42 min / 6:32 min / 6:07 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 17.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 11:33 min, 80 Züge ≈ 23:07 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 38 | – | 63.7 s | 1.6 s |
| Spiel | 3 | – | 71.9 s | 13.7 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (422 Dateien, Größe und Zeit): unverändert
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
