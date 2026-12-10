# Avereth Live-Test 20261210-183420Z-nt_p2_rogue_hud

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: no usable decision after 3 attempts (invalid_json, invalid_json, invalid_json)
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_rogue_hud („Naturtest Phase 2: free campaign (Rogue) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 63 · **Dauer:** 28:56 min · **LLM-Aufrufe der Engine/des Erzählers:** 176
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 6 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 6
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b2b3acb7e689 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 12.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-R-32053/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-R-32053/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 330 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-183420Z-nt_p2_rogue_hud“, Seed 32053 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue class in the creation menu | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 2 | I choose Razor Cut and Piercing Thrust as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 80/60 | 3.2 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild. | Erzähler | open_run_duration | Enter town and register at the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 42.4 s |
| 4 | I approach the counter and say to the clerk, "I'm new in town — I'd like to register with the Guild as a novice adventurer." | Erzähler | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Glassmere | 80/60 | 8.1 s |
| 5 | I put twenty gold on the counter and sign the ledger as Alaric. | Erzähler | open_run_duration | Pay the registration fee and register with the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 45.3 s |
| 6 | I look over the bottom rows of the board for a novice contract that suits a careful scout. | Erzähler | open_run_duration | Find a first novice contract on the Guild board | Adventurers' Guild hall, Glassmere | 80/60 | 125.9 s |
| 7 | I take the serpent contract at the mill ford and the toll box key recovery, and check the quest panel to confirm they're active before headi… | Erzähler | open_run_duration | Accept two nearby novice contracts suitable for a careful level-1 rogue | Adventurers' Guild hall, Glassmere | 80/60 | 59.4 s |
| 8 | I head south out of the Guild toward the mill ford on the stream below Glassmere, keeping an eye out for the old toll stone by the south for… | Erzähler | open_run_duration | Travel to the mill ford and scout for the serpent | the mill ford on the stream below Glassmere | 80/60 | 26.2 s |
| 9 | I step closer and strike the serpent with my basic attack. | Erzähler |  |  | the mill ford on the stream below Glassmere | 75/60 | 68.2 s |
| 10 | I head back up the track to the old toll stone by the south ford and search under it and around its lichen-covered base for the iron toll bo… | Erzähler | open_run_duration | Recover the toll box key | Old Toll Stone by the South Ford | 75/60 | 12.5 s |
| 11 | I search the gravel bank below the ford for the iron toll box key, checking among the stones and the waterline. | Erzähler | open_run_duration | Search the gravel bank below the ford for the toll box key | Old Toll Stone by the South Ford | 75/60 | 36.3 s |
| 12 | I pick up the iron toll box key from the waterline. | Erzähler | open_run_duration | Take the recovered toll box key | Old Toll Stone by the South Ford | 75/60 | 8.7 s |
| 13 | I follow the track north back to Glassmere and head to the Adventurers' Guild hall to turn in the serpent contract and the toll box key. | Erzähler | open_run_duration | Return to Glassmere and turn in both completed contracts | Adventurers' Guild hall, Glassmere | 75/60 | 17.4 s |
| 14 | I take the reedbed wolves contract from the board. | Erzähler | open_run_duration | Accept a new novice-level hunt from the Guild board | Adventurers' Guild hall, Glassmere | 75/60 | 15.6 s |
| 15 | I set out south along the drove road past the tanner's yard toward the reed marshes, watching for anyone mending a fence who can point me at… | Erzähler | open_run_duration | Travel to the reed marshes for the wolf hunt | the reed marshes south of Glassmere countryside | 75/60 | 36.8 s |
| 16 | I thank the fence mender and move carefully toward the hollow by the third channel, keeping downwind and watching the reeds for the wolves b… | Erzähler | open_run_duration | Scout the wolf kill site first | the hollow by the third channel | 75/60 | 13.8 s |
| 17 | I scout the hollow from the rim first, checking the tracks and the tall reeds for how many wolves use each trail and where the best ambush s… | Erzähler | open_run_duration | Scout the kill site before ambushing the returning pack | the hollow by the third channel | 75/60 | 12.3 s |
| 18 | I take up position on the dry south-rim hummock, downwind with the tallest reeds at my back, and wait quiet and still for the pack to return… | Erzähler | open_run_duration | Ambush the returning wolf pack from the hummock | the hollow by the third channel | 75/60 | 13.3 s |
| 19 | I burst from the reeds before the wind turns fully and charge the big wolf at the gully's mouth, striking with my dagger. | Erzähler | open_run_duration | Close and strike the big wolf | the hollow by the third channel | 61/60 | 10.3 s |
| 20 | I finish the big wolf with another Piercing Thrust. | Erzähler | open_run_duration | Kill the wounded lead wolf with a Piercing Thrust | the hollow by the third channel | 61/60 | 9.0 s |
| 21 | #assign AGI 2 VIT 2 WIL 1 | System (Befehl) | open_run_duration | Spend the 5 free stat points as a Rogue | the hollow by the third channel | 61/60 | 3.3 s |
| 22 | I stay quiet at the hollow's edge, skin the big wolf for a second pelt if I can, and wait in cover for the night wolves or the two that fled… | Erzähler | open_run_duration | Continue the cull contract by hunting more wolves at the hollow | the hollow by the third channel | 61/60 | 13.0 s |
| 23 | They've found me — I start combat on the wolf looking at my cover (Wolf B). | Erzähler | open_run_duration | Open the fight against the two night wolves | the hollow by the third channel | 61/60 | 13.1 s |
| 24 | I move closer to the wolf watching my cover, then strike it with my dagger once engaged. | Erzähler | open_run_duration | Engage Wolf B and attack it | the hollow by the third channel | 55/60 | 14.1 s |
| 25 | I strike Wolf B with my Piercing Thrust. | Erzähler | open_run_duration | Attack Wolf B with Piercing Thrust at ENGAGED range | the hollow by the third channel | 49/60 | 12.1 s |
| 26 | I finish Wolf C with my Piercing Thrust. | Erzähler | open_run_duration | Kill the last wolf of the encounter | the hollow by the third channel | 49/60 | 8.3 s |
| 27 | I skin the third wolf for its pelt if I can, then settle back into cover at the hollow's edge and wait for a fourth wolf to come to the bloo… | Erzähler | open_run_duration | Take the last kill for the cull contract | the hollow by the third channel | 49/60 | 11.2 s |
| 28 | I open the fight before it charges — I move closer to the heavy wolf and strike it with my Piercing Thrust. | Erzähler | open_run_duration | Engage Wolf D to finish the cull contract | the hollow by the third channel | 40/60 | 9.8 s |
| 29 | I skin the heavy wolf for its fourth pelt, then start the walk back toward Glassmere to turn in the cull contract. | Erzähler | open_run_duration | Finish looting, return to Glassmere to report the completed cull | Glassmere | 40/63 | 12.9 s |
| 30 | I approach the clerk at the counter and report the completed cull: four reedbed wolves, the heaviest included, and turn in the contract. | Erzähler | open_run_duration | Turn in the cull contract at the Guild hall | Glassmere | 40/63 | 15.1 s |
| 31 | Before anything else, I check my quest record and purse — #quests and #audit. | Erzähler | open_run_duration | Verify whether the cull turn-in and 80 gold payout actually recorded | Glassmere | 40/63 | 7.7 s |
| 32 | I place the cull contract slip on the counter and tell the clerk I'm turning in Cull the Reedbed Wolves — four wolves defeated, here at the … | Erzähler | open_run_duration | Retry the cull turn-in, stating the Guild hall location explicitly after the earlier refus… | Glassmere | 40/63 | 9.7 s |
| 33 | I thank the clerk and head out into the streets to find a tavern with a cheap room for the night, asking a passerby or the first innkeeper I… | Erzähler | open_run_duration | Find lodging before sleeping until morning | Lens and Ladle | 40/64 | 20.0 s |
| 34 | I take the room for the night — the bed with breakfast and hot water too. What's the total? | Engine (Menü/Rückfrage) | open_run_duration | Secure lodging and a meal before sleeping | Lens and Ladle | 40/64 | 38.1 s |
| 35 | Buying from the innkeeper here at the Lens and Ladle: the back room for the night plus breakfast for one more, and hot water extra — three g… | Engine (Menü/Rückfrage) | open_run_duration | Clarify and confirm the lodging purchase | Lens and Ladle | 40/64 | 7.4 s |
| 36 | I accept offer t66.3 — the bed plus breakfast at four gold total, paid from my purse. | Erzähler | open_run_duration | Pay for lodging and breakfast | Lens and Ladle | 40/64 | 19.8 s |
| 37 | I put the dagger by my hand, blow out the lamp and sleep until the pottage is on the hearth at dawn. | Erzähler | open_run_duration | Sleep at the Lens and Ladle to rest overnight | Lens and Ladle | 105/64 | 23.8 s |
| 38 | I eat the pottage and toast with the breakfast I paid for, then ask the innkeeper if she's heard anything of the boars in the cider orchards… | Erzähler | open_run_duration | Have the paid breakfast, then gather local leads | Lens and Ladle | 105/64 | 11.2 s |
| 39 | I gather my gear and head to the Adventurers' Guild hall to report my four reedbed wolf kills and collect the payout. | Erzähler | open_run_duration | Turn in the wolf cull contract at the Guild hall | Adventurers' Guild hall, Glassmere | 105/64 | 43.9 s |
| 40 | I take the boar contract from the board for Holm's cider orchards. | Erzähler | open_run_duration | Accept the cider orchard boar contract | Adventurers' Guild hall, Glassmere | 105/64 | 12.5 s |
| 41 | I head out to Holm's cider orchards to scout for the boar sounder, keeping downwind and watching for tracks and rooted ditches before closin… | Erzähler | open_run_duration | Travel to the orchards and scout the boars | the cider orchards west of Glassmere countryside | 105/64 | 14.7 s |
| 42 | I step in close and open the fight on Orchard Boar A with a razor cut. | Erzähler | open_run_duration | Close to ENGAGED and strike the lead boar | the cider orchards west of Glassmere countryside | 105/64 | 9.3 s |
| 43 | One more step, then I cut at the lead boar. | Erzähler | open_run_duration | Close to ENGAGED and strike boar A | the cider orchards west of Glassmere countryside | 105/64 | 9.0 s |
| 44 | I close the last half-stride and open with a Razor Cut at the lead boar's flank. | Erzähler | open_run_duration | Get to ENGAGED and strike boar A | the cider orchards west of Glassmere countryside | 105/64 | 11.4 s |
| 45 | I press the attack on the wounded lead boar with another Razor Cut before its herdmates arrive. | Erzähler | open_run_duration | Kill Orchard Boar A quickly while it's wounded | the cider orchards west of Glassmere countryside | 88/64 | 10.1 s |
| 46 | I finish the wounded lead boar with a Piercing Thrust. | Erzähler | open_run_duration | Kill boar A before the other two maul me | the cider orchards west of Glassmere countryside | 49/64 | 9.4 s |
| 47 | I strike the bigger sow B with a Razor Cut, keeping my blade between me and the circling one. | Erzähler | open_run_duration | Continue the fight: damage Boar B | the cider orchards west of Glassmere countryside | 14/64 | 11.4 s |
| 48 | I take the fleeing option — I break away and sprint back down the orchard rows toward the farm, letting the wounded sows keep their turf. | Erzähler | open_run_duration | Flee at 14 HP; recover rather than die | the cider orchards west of Glassmere countryside | 14/64 | 9.5 s |
| 49 | #assign VIT 5 | System (Befehl) | open_run_duration | Spend level-up points on survivability | the cider orchards west of Glassmere countryside | 14/64 | 3.3 s |
| 50 | I assign the rest of my free points and then make for the farmhouse to rest and bind my wounds. | Erzähler | open_run_duration | Spend remaining stat points and reach the farm to recover | farmhouse near the cider orchards | 14/64 | 17.2 s |
| 51 | #assign VIT 5 STR 5 DEX 5 | System (Befehl) |  | Finish spending level-up points before resting | farmhouse near the cider orchards | 14/64 | 3.4 s |
| 52 | #assign STR 5 AGI 5 INT 5 | System (Befehl) | open_run_duration | Spend the 15 free stat points correctly | farmhouse near the cider orchards | 14/64 | 3.3 s |
| 53 | "Thank you, missus — I took a bad goring in the orchard. Could I rest here a while and let you bind this leg?" | Erzähler | open_run_duration | Get inside and recover with the farmwife's help | farmhouse near the cider orchards | 14/64 | 9.9 s |
| 54 | I settle onto the settle by the fire, eat the bread and broth she brings, and rest until I've recovered. | Erzähler | open_run_duration | Recover HP at the farmhouse | farmhouse near the cider orchards | 14/64 | 10.5 s |
| 55 | Just another hour, missus — the fire's doing me more good than the pot would. | Erzähler | open_run_duration | Rest one more hour to recover HP | farmhouse near the cider orchards | 14/64 | 8.5 s |
| 56 | "You've the right of it, missus — but if you'll have me, I'll sit till evening after all. Two sows with young is more than this stitch wants… | Erzähler | open_run_duration | Rest safely until evening before facing the two remaining sows | farmhouse near the cider orchards | 126/104 | 11.2 s |
| 57 | "I'll have that word with Holm first, missus — no sense tramping rows blind. Is there a bed under this roof till sunup, or do I sleep by you… | Erzähler | open_run_duration | Sleep at the farmhouse, then see Holm at first light | farmhouse near the cider orchards | 140/104 | 11.8 s |
| 58 | "Much obliged for the bed and the breakfast, missus. I'll have that word with Holm before his second cup, and mind the stitch." I take the b… | Erzähler | open_run_duration | Eat, take the broth skin, and go speak with Holm at his orchard field before hunting the r… | Holm's field | 140/104 | 12.7 s |
| 59 | "That I have, Master Holm — one sow, gored me fair before I dropped her. Your young and two more mothers are still walking these rows, by th… | Erzähler | open_run_duration | Talk with Holm about the boar sounder's habits and losses before hunting the remaining boa… | Holm's field | 140/104 | 9.1 s |
| 60 | "The wall-gap, Master Holm — let them come to me. I'll set myself downwind of the cart-gap this afternoon and take the young one first if th… | Erzähler | open_run_duration | Choose the wall-gap ambush and ask Holm about cover or odd work while waiting for the boar… | Holm's field | 140/104 | 13.3 s |
| 61 | "Depends how it falls, Master Holm — if the mothers are on me before I've bled the young one right, I'll give ground toward the wall, not st… | Erzähler | open_run_duration | Answer Holm's question honestly and do the staking job before the afternoon ambush | Holm's field | 140/104 | 11.9 s |
| 62 | I thank Holm for the tea and wait out the hours at his fire, then take my place downwind of the cart-gap before the light goes long, watchin… | Erzähler | open_run_duration | Wait for mid-afternoon, then set the ambush at the wall-gap | Holm's field | 140/104 | 22.9 s |
| 63 |  | Erzähler | open_run_duration | Strike the young boar at the pomace heap, stepping in with the attack | Holm's field | 134/104 | 10.4 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 6 (notiert vor Zug 7): Guild registration confirmed: paid 20 gold, band F, plate ALARIC — GLASSMERE — 4471; 30 gold remain.
- zu Zug 8 (notiert vor Zug 9): My free-text 'rogue.basic_attack' isn't a valid HUD action; combat must be started via open:combat-start.
- zu Zug 19 (notiert vor Zug 20): Last HUD turn failed because no action target was set; now selecting Wolf A explicitly before attacking.
- zu Zug 21 (notiert vor Zug 22): After spending 5 points the System still shows 10 free points left, as if the level-up gave 15 total or the spend didn't register.
- zu Zug 22 (notiert vor Zug 23): Contract shows 1/4 kills; Wolf A's carcass may lure the night pair.
- zu Zug 25 (notiert vor Zug 26): Only 1/4 contract kills counted so far; the two night wolves should raise that count.
- zu Zug 26 (notiert vor Zug 27): Contract counts 3/4; my bites took me to 49 HP — I'll watch the wound while waiting.
- zu Zug 27 (notiert vor Zug 28): Wolf D is aware and SHORT, so I act first. HP down to 49 — I will check wounds after the fight.
- zu Zug 30 (notiert vor Zug 31): Narrator shows the turn-in paid, but the HUD still reads 90 gold and the engine called my action not possible — worth one check before I spend or leave.
- zu Zug 31 (notiert vor Zug 32): Contradiction: narrator wrote the turn-in paid, but quests panel and audit show both contracts still open and purse unchanged at 90; engine refused turn-in citing 'not at a Guild hall' despite being there.
- zu Zug 32 (notiert vor Zug 33): Turn-in confirmed good but payouts closed at ninth bell; narrator twice wrote the cull as paid when it was not — both contracts still open, 90 gold unchanged.
- zu Zug 36 (notiert vor Zug 37): Purchase of bed and breakfast confirmed; purse at 86 gold.
- zu Zug 39 (notiert vor Zug 40): Wolf payout confirmed at +80 gold, purse 165. Serpent contract was already paid out elsewhere; clerk hinted it may be claimable here but I'll leave that.
- zu Zug 40 (notiert vor Zug 41): HUD quest text says the orchards are out the west road, earlier rumors said southeast — will trust the terrain as it unfolds.
- zu Zug 41 (notiert vor Zug 42): Boar D is a young one and won't count toward the contract; only A–C qualify.
- zu Zug 43 (notiert vor Zug 44): Penknife noted on the ground — may pick up later.
- zu Zug 49 (notiert vor Zug 50): 15 free points still unspent; HP 14/140 with two live sows engaged, so recovery is the priority.
- zu Zug 51 (notiert vor Zug 52): Stats are STR/VIT/AGI/INT/PER/WIL — no DEX; HP still 14/140 so resting at the farmhouse is next once points are spent.
- zu Zug 53 (notiert vor Zug 54): WORLD TAKEOVER INCOMPLETE warning on last result — stats were applied (STR 10, AGI 13, INT 10, 0 points left), but this turn's report may be incomplete; HUD confirms HP still 14/140, so resting now.
- zu Zug 55 (notiert vor Zug 56): HUD still shows HP 14/140 after the rest; the healing at the farmhouse has not registered yet.
- zu Zug 56 (notiert vor Zug 57): Recovery confirmed: HP 126/140, MP full, STA full, plus a broth skin. Odd unexplained sound with a hearthstone glimmer noted as a sign only Alaric perceives.
- zu Zug 62 (notiert vor Zug 63): HUD confirms Razor Cut needs a step closer at SHORT — sending both together.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t9 | 9 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t19 | 19 | 1 | – | ja | 1 | gewonnen, 220 XP |
| enc.t23 | 24 | 2 | – | ja | 2 | gewonnen, 120 XP |
| enc.t27 | 28 | 1 | – | ja | 1 | gewonnen, 75 XP |
| enc.t41 | 44 | 3 | – | nein | 1 | geflohen |
| enc.t57 | 63 | 1 | – | nein | – | offen |

## Quests

- **Cull the Reedbed Wolves** — active (Zug 14) → completed (Zug 39), READY
  - Aufgabe: Kill 4 the wolf pack running out of the reedbeds at the reed marshes south of Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 the wolf pack running out of the reedbeds killed at the reed marshes south of Glassmere countryside.
- **Boars in the Cider Orchards** — expired (Zug 39)
  - Aufgabe: Kill 2 the old tusked boars breaking into the orchard rows at the cider orchards west of Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 the old tusked boars breaking into the orchard rows killed at the cider orchards west of Glassmere countryside.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 39), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one serpent at the mill ford on the stream below Glassmere** — active (Zug 7) → completed (Zug 13)
  - Aufgabe: Kill 1 serpent at the mill ford on the stream below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 serpent killed at the mill ford on the stream below Glassmere.
- **The Toll Box Key at the Old Toll Stone** — active (Zug 7) → completed (Zug 13)
  - Aufgabe: Ferrymaster Odo Wick mislaid the iron key of the old toll box and believes it was left at the old toll stone by the south ford. Bring the key back to the Guild.
  - Endzustand: The iron toll box key is recovered and returned to the Guild for Odo Wick.
- **Cull Boar in the Cider Orchards** — active (Zug 40)
  - Aufgabe: Kill 3 orchard boars at the cider orchards west of Glassmere countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 orchard boars killed at the cider orchards west of Glassmere countryside.

## Auffälligkeiten

- Zug 3, Nachricht 5 (board_failed): the board generator failed
- Zug 34, Nachricht 67 (planner_repaired): the planner's first answer needed a repair
- Zug 35, Nachricht 69 (planner_repaired): the planner's first answer needed a repair
- Zug 50, Nachricht 99 (stat_words): the player spent Stat Points in words, not with #assign; nothing was assigned (for review: did the story tell them as done?)
- Zug 50, Nachricht 99 (planner_repaired): the planner's first answer needed a repair
- Zug 58, Nachricht 115 (planner_repaired): the planner's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 10, 13, 14, 24, 29, 39, 49, 63, 64)
- Einrichtung: reload restored test chat "Avereth Live 20261210-183420Z-nt_p2_rogue_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: ambient 3, guild_canon 1, regard_evidence 4, quest_goal 2, pc_inventory 1, time_authority 2, world_rule 11, quest_count 1, guild_payout 1, engine_owned_fact 2, schema 6.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 9/77 Erstantworten ungültig (11.7 %); 12 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 61 | 4 | 1.2 s | 5.5 s | 14999 | 12800 | 137 | 33 | stop 61 | 0 |
| board | 4 | 1 | 12.5 s | 22.0 s | 3426 | 1536 | 1580 | 311 | stop 4 | 0 |
| narrator | 56 | 0 | 3.7 s | 13.1 s | 12937 | 8960 | 454 | 45 | stop 56 | 1 |
| extract | 55 | 0 | 2.2 s | 8.2 s | 11435 | 8960 | 351 | 185 | stop 55 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 28:56 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.0 s) | 0:33 min |
| 63 Züge, Spiel (Senden bis HUD nach der Extraktion) | 18:39 min — Median 11.9 s, p90 38.1 s, max 125.9 s |
| 63 Züge, Spieler-Entscheidung | 2:53 min — Median 1.2 s, 13 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:57 min / 0:52 min / 6:00 min / 3:57 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 20.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 13:40 min, 80 Züge ≈ 27:20 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 6 | – | 125.9 s | 11.9 s |
| Spiel | 9 | – | 68.2 s | 11.9 s |
| Spiel | 7 | – | 59.4 s | 11.9 s |
| Provider plan | 6 | 12 | 50.1 s | 1.2 s |
| Provider plan | 7 | 16 | 46.3 s | 1.2 s |
| Provider narrator | 9 | 23 | 56.5 s | 3.7 s |
| Provider extract | 6 | 15 | 30.2 s | 2.2 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (374 Dateien, Größe und Zeit): unverändert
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
