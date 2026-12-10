# Avereth Live-Test 20261210-034907Z-nt_p2_rogue

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_rogue („Naturtest Phase 2: free campaign (Rogue)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 82 · **Dauer:** 29:01 min · **LLM-Aufrufe der Engine/des Erzählers:** 237
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d75211cebfd5 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8172, Start 11.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-R-24053-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-R-24053-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-034907Z-nt_p2_rogue“, Seed 24053 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Rogue class. | Engine (Menü/Rückfrage) | creation_complete | Pick Rogue as base class | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I pick Razor Cut and Piercing Thrust. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation with two legal starter skills | public roadside verge outside Alderwatch | 80/60 | 2.7 s |
| 3 | I travel into Alderwatch and head to the Adventurers' Guild hall to register as a new adventurer. | Erzähler | open_run_duration | Reach Alderwatch and register at the Adventurers' Guild | Adventurers' Guild hall, Alderwatch | 80/60 | 59.1 s |
| 4 | I put twenty gold into the tray and push it back to the clerk. "I'll sign the roll." | Erzähler | open_run_duration | Register at the Adventurers' Guild for 20 gold | Adventurers' Guild hall, Alderwatch | 80/60 | 18.2 s |
| 5 | I step over to the great notice board and read the Novice contracts. | Erzähler | open_run_duration | Browse the Novice board for a suitable first contract | Adventurers' Guild hall, Alderwatch | 80/60 | 27.3 s |
| 6 | I take the feral dog notice to the desk and accept the contract. | Erzähler | open_run_duration | Take the Feral Dog Novice contract (level 1, 30 gold) | Adventurers' Guild hall, Alderwatch | 80/60 | 15.0 s |
| 7 | I take my contract slip, tuck it safely away, and head out the west gate to the roadside verge to scout for the feral dog. | Erzähler | open_run_duration | Travel to the verge and hunt the feral dog | public roadside verge outside Alderwatch | 80/60 | 21.3 s |
| 8 | I draw my blade, circle to keep my eyes on the dog, and strike with Piercing Thrust as soon as it commits. | Erzähler | open_run_duration | Fight the feral dog | public roadside verge outside Alderwatch | 80/60 | 16.5 s |
| 9 | I step in quickly to close to ENGAGED and thrust with Piercing Thrust the moment it commits to an attack. | Erzähler | open_run_duration | Close with the feral dog and strike | public roadside verge outside Alderwatch | 74/60 | 13.7 s |
| 10 | I head back into Alderwatch and turn the completed contract in at the Guild desk. | Erzähler | open_run_duration | Turn in the ready feral dog contract | Adventurers' Guild hall, Alderwatch | 74/60 | 11.2 s |
| 11 | I ask the clerk what the other two listings on the board are, and whether the wolf pack cull allows a smaller share for scouting help — a do… | Erzähler | open_run_duration | Ask about remaining contracts before choosing | Adventurers' Guild hall, Alderwatch | 74/60 | 10.4 s |
| 12 | I take the Warden's Land Ledger notice to the desk and accept that contract. | Erzähler | open_run_duration | Accept the level-1 ledger retrieval contract | Adventurers' Guild hall, Alderwatch | 74/60 | 22.1 s |
| 13 | "The chapel's my road anyway, miss. You can ride with me as far as the ruined chapel — I've a ledger to fetch from its altar. And if we find… | Engine (Menü/Rückfrage) | open_run_duration | Accept the wife's offer and travel together toward the ruined chapel | Adventurers' Guild hall, Alderwatch | 74/60 | 5.3 s |
| 14 | "The offer stands, then: ride with me to the ruined chapel road, and you pay me ten gold when we find where your husband Maric has got to. A… | Engine (Menü/Rückfrage) | open_run_duration | Confirm her ten-gold offer explicitly so the party forms | Adventurers' Guild hall, Alderwatch | 74/60 | 4.5 s |
| 15 | "The work is guiding you west to the ruined chapel road to find where your husband Maric has got to, and the pay is ten gold when we find hi… | Engine (Menü/Rückfrage) | open_run_duration | Quote matching work and compensation so the party records | Adventurers' Guild hall, Alderwatch | 74/60 | 4.8 s |
| 16 | I turn to the surveyor's wife. "Seems the clerk needs it in your own words, miss — state the offer yourself: what work you're hiring for, an… | Erzähler | open_run_duration | Get her to state the offer herself so the System records it | Adventurers' Guild hall, Alderwatch | 74/60 | 16.9 s |
| 17 | I nod to her. "Agreed, miss — company west to the ruined chapel road, ten gold when we've found where Maric is. That's the bargain." I look … | Erzähler | open_run_duration | Match her exact quoted offer so the party records | Adventurers' Guild hall, Alderwatch | 74/60 | 20.9 s |
| 18 | "Ready, Sel. We walk — I'll save the livery coin." I head out with Selna toward the west gate and the Crown road, watching the roadside as w… | Erzähler | open_run_duration | Set out with Selna toward the ruined chapel | public roadside verge outside Alderwatch | 74/60 | 16.9 s |
| 19 | "We ask at the farm — he'd have stopped, and a surveyor talks." I walk up the branch track toward the farmhouse, keeping clear of the chaine… | Erzähler | open_run_duration | Question the farm about Maric's passing | farm by the milestone on the Crown road | 74/60 | 20.6 s |
| 20 | "We press on toward the chapel track — watch for those feral dogs." I follow the track past the trees toward the culvert, watching the groun… | Erzähler | open_run_duration | Follow Maric's trail toward the chapel track past the trees | culvert under the old chapel track | 74/60 | 11.0 s |
| 21 | "Then we try the chapel itself," I say, and walk up the rise toward the ruined chapel, crossbow ready, watching the grass for the feral dogs… | Erzähler | open_run_duration | Head up to the ruined chapel where Maric vanished | ruined chapel west of Alderwatch | 74/60 | 16.8 s |
| 22 | I wait for her signal, then move to the broken east wall and read the dog tracks — how fresh, how many, which way they went last — before we… | Erzähler | open_run_duration | Scout the tracks before approaching the den | ruined chapel west of Alderwatch | 74/60 | 13.7 s |
| 23 | "We go slow — I check the tower's stair-hollow first while you cover the yard. If the dogs flush, we fall back to the east wall." | Erzähler | open_run_duration | Approach the tower den carefully, covering each other | ruined chapel west of Alderwatch | 74/60 | 15.6 s |
| 24 | "An instrument roll — his oilcloth, snagged at the rubble. I'm taking it, then I search the stair-hollow low down without climbing yet." I t… | Erzähler | open_run_duration | Recover the surveyor's clue and search the stair-hollow | ruined chapel west of Alderwatch | 74/60 | 14.2 s |
| 25 | "Going up. I climb the rubble tumble slow, testing each stone, dagger between my teeth's too theatrical — dagger in hand, crossbow slung. If… |  | open_run_duration | Climb the stair-hollow rubble to find Maric or the ledger | ruined chapel west of Alderwatch | 74/60 | 4.6 s |
| 26 | I climb the rubble tumble slowly, testing each stone before I put my weight on it, dagger in hand, crossbow slung. If anything dens above, I… | Erzähler | open_run_duration | Climb into the stair-hollow to search for Maric or the ledger | ruined chapel west of Alderwatch | 74/60 | 16.9 s |
| 27 | I take the red sealing wax stub from the scoured mud at the rubble base, then hold it up so Selna can see. "Wax stub — surveyor's seal wax, … | Erzähler | open_run_duration | Take the wax stub, answer Selna, and retry the climb quietly | ruined chapel west of Alderwatch | 74/60 | 10.6 s |
| 28 | I answer Selna low: "In the stair-hollow, clean past the tumble — the dogs don't come up this far. Something's denned higher, I heard it shi… | Erzähler | open_run_duration | Scout up the tower stair toward the dog den, quiet | ruined chapel west of Alderwatch | 74/60 | 16.8 s |
| 29 | "Tell him the truth — I'm Alaric, hired to look for Maric, and the tower's clear of anything dangerous below. Have him wait at the road, don… | Erzähler | open_run_duration | Handle the rider via Selna and search the watch room for Maric's trace | ruined chapel west of Alderwatch | 74/60 | 13.8 s |
| 30 | I lean out the slit window and hail the boy: "The word first, from the road — Maric isn't up here, only sign of him. Who sent you, and what'… | Erzähler | open_run_duration | Get the boy's message for Maric without letting him in loud | ruined chapel west of Alderwatch | 74/60 | 12.2 s |
| 31 | I hail the boy: "Alaric — hired by Selna Ferren. Tell your warden Master Ferren's tracks end here; I'll bring word myself." Then, once he ri… | Erzähler | open_run_duration | Give the boy my name, then collect the oilcloth roll lead | ruined chapel west of Alderwatch | 74/60 | 24.3 s |
| 32 | I take the square-cornered leather-bound thing from the nettles. | Erzähler | open_run_duration | Collect the ledger-like item lashed by the wall | ruined chapel west of Alderwatch | 74/60 | 10.6 s |
| 33 | I carry the ledger out to Selna. "Maric's warden land ledger, warden's seal on it — no Maric, but I know where he was. Let's get out of this… | Erzähler | open_run_duration | Show Selna the recovered ledger and regroup out of the rain | ruined chapel west of Alderwatch | 74/60 | 28.1 s |
| 34 | "No way down I saw — the print drives out from under the rubble, not down into it. But the ledger is due at Hollow Bridge by tomorrow evenin… | Erzähler | open_run_duration | Answer Selna and propose delivering the ledger to Hollow Bridge | ruined chapel west of Alderwatch | 74/60 | 27.0 s |
| 35 | "Then it's the Guild hall first — the contract paper is the one I answer for. Saddle your horse and we ride for Alderwatch; the clerk can se… | Erzähler | open_run_duration | Choose Alderwatch delivery and ride back with Selna | Adventurers' Guild hall, Alderwatch | 74/60 | 18.6 s |
| 36 | I set the warden's land ledger on the clerk's counter. "The contract's done — recovered from the ruined chapel west of town. Maric Ferren hi… | Erzähler | open_run_duration | Turn in the ledger contract at the Alderwatch Guild hall | Adventurers' Guild hall, Alderwatch | 74/60 | 22.3 s |
| 37 | "Then I'll carry it to Hollow Bridge myself and bring back the warden's own written word. Write me nothing here — I'll take the book with me… | Erzähler | open_run_duration | Take the ledger and head for Hollow Bridge with Selna, planning to return with the warden'… | Adventurers' Guild hall, Alderwatch | 74/60 | 14.2 s |
| 38 | Ledger in hand, I go out to Selna. "Hollow Bridge, straight east — we ride now and I carry the book myself." | Erzähler | open_run_duration | Head for Hollow Bridge with the ledger | warden's office at Hollow Bridge | 74/60 | 23.6 s |
| 39 | I set the ledger on the counter before the clerk. "This book is Maric Ferren's warden's land ledger, recovered west of Alderwatch. I need th… | Erzähler | open_run_duration | Get sealed confirmation from the warden's office at Hollow Bridge | warden's office at Hollow Bridge | 74/60 | 25.8 s |
| 40 | I wait at the counter for Master Hessler, and while the boy is gone I ask the clerk: "That bell east of the bridge — does this office know o… | Erzähler | open_run_duration | Get the sealed confirmation from Hessler and ask about the bell | warden's office at Hollow Bridge | 74/60 | 19.2 s |
| 41 | "Under a fall of roof stone, the book with a crooked but whole wax seal. Beside it, a deep splayed boot print turned outward, like a man ste… | Erzähler | open_run_duration | Answer Hessler fully with what was found at the chapel | warden's office at Hollow Bridge | 74/60 | 25.4 s |
| 42 | While the ink dries I take the bench by the mill and share bread at the miller's door, then come back for the sealed writ. "Master Hessler —… | Erzähler | open_run_duration | Wait out the hour, collect the sealed confirmation, and ask what the writ covers and wheth… | warden's office at Hollow Bridge | 74/60 | 20.7 s |
| 43 | I pick up the sealed writ and tuck it safely away. "I've a mind for it, Selna. Show me this thing you'll not say indoors — I'm riding east w… | Erzähler | open_run_duration | Take the writ and join Selna's ride east over the meadows | warden's office at Hollow Bridge | 74/60 | 16.0 s |
| 44 | I ride at Selna's side toward the northern fork, keeping to the trodden path, and say low: "This drowned chapel — how far east does the old … | Erzähler | open_run_duration | Ride east with Selna along the old channel and learn the lay of the land | warden's office at Hollow Bridge | 74/60 | 13.2 s |
| 45 | I scan the thinned osiers and the grey drowned ground as the light fails. "Selna — it's near dark. Do we make for the ferry-path marker befo… | Erzähler | open_run_duration | Ask Selna about pressing on to the ferry path or camping for the night | warden's office at Hollow Bridge | 74/60 | 15.7 s |
| 46 | I don't answer at once — I hold still and listen for that faint something over the water. "We camp. But first tell me what you just heard." | Engine (Menü/Rückfrage) | open_run_duration | Agree to camp, but press Selna about the faint sound | warden's office at Hollow Bridge | 74/60 | 5.6 s |
| 47 | "Until first light, then — we camp on the rise. Now tell me, Selna: what was that sound you just lifted your head at?" | Erzähler | open_run_duration | Book the camp until dawn and press Selna about the faint sound | warden's office at Hollow Bridge | 85/60 | 11.8 s |
| 48 | I set out with Selna into the osiers at first light, watching the dew-soft ground for Maric's tracks as we search eastward along the old cha… | Erzähler | open_run_duration | Search the osiers with Selna for traces of Maric | warden's office at Hollow Bridge | 85/60 | 12.0 s |
| 49 | I take the river-weed and wrap it in a scrap of cloth. "Laid, not flung — and no print under it. Selna, this smells of deep water and the ba… | Erzähler | open_run_duration | Collect the weed as evidence and press Selna on the link to Maric's condition | warden's office at Hollow Bridge | 85/60 | 14.1 s |
| 50 | "We follow the channel east first — I'll not take to the water before we've seen what the banks can tell us. Keep to dry ground until the gr… | Erzähler | open_run_duration | Choose to follow the channel east on foot with Selna | the drowned ground bank | 85/60 | 18.3 s |
| 51 | I study the tower top through the morning light for any sign of movement, then ask Selna: "Is there a rise or old drover's path anywhere alo… | Erzähler | open_run_duration | Find the closest dry-ground vantage over the drowned ground and watch the tower | the drowned ground bank | 85/60 | 10.3 s |
| 52 | "Then to Gill's Point — this weed gives me little comfort standing open-banked like this. Lead the way, and keep that crossbow loose in its … | Erzähler | open_run_duration | Move with Selna to Gill's Point, the closest dry-ground vantage over the drowned chapel | Gill's Point | 85/60 | 12.4 s |
| 53 | "Watch the water, Selna — and the marks. I want a long look before anything moves on that face. If we cross, it's by that track and no other… | Erzähler | open_run_duration | Study the hand-holds on the tower's west face and weigh a crossing to the drowned chapel | Gill's Point | 85/60 | 16.7 s |
| 54 | I back slowly to the thorn beside Selna, knife out, keeping my eyes on the middle dog. "Loose it when the middle one steps — and don't let t… | Erzähler | open_run_duration | Hold position with Selna against the three feral dogs at the waist of Gill's Point | Gill's Point | 85/60 | 11.6 s |
| 55 | I scrape loose a fist-sized stone from the track and hurl it hard at the eastern flanker by the bog hole — "Let them spend the ground first,… | Erzähler | open_run_duration | Test the dogs' resolve without closing to knife range | Gill's Point | 85/60 | 14.6 s |
| 56 | The moment every dog's head is turned to the water, I touch Selna's arm and we back away quiet up the west drove track, letting the sound co… | Erzähler | open_run_duration | Slip away west while the dogs are distracted | Gill's Point | 85/60 | 13.3 s |
| 57 | I keep pace with Selna, walking easy up the west drove track like we've every right to it — "Right, then. Gill's Point behind us, and no dog… | Erzähler | open_run_duration | Withdraw clean up the west track, leaving the dogs behind | Gill's Point | 85/60 | 9.9 s |
| 58 | "Dry ground for me — the channel road. I'd sooner read that tower from solid turf than trust a boat with whatever's knocking oars out there.… | Erzähler | open_run_duration | Choose the dry vantage over the drowned chapel instead of the boat crossing | Gill's Point | 85/60 | 13.3 s |
| 59 | "Selna — a burn mark fresh enough to show, or old scorch? Either way it tells us someone's been working that tower since Maric rowed out. Le… | Erzähler | open_run_duration | Read the new burn mark on the tower from dry ground, watching for any movement or change | Gill's Point | 85/60 | 14.9 s |
| 60 | "We watch, Selna. If whoever tends that fire shows at the waterline, we'll see them plain from here — but if the smoke thickens or someone s… | Erzähler | open_run_duration | Keep watching the tower for movement before committing to the crossing | Gill's Point | 85/60 | 14.7 s |
| 61 | "Then we watch on, Selna — but I'll try a hail first, plain and honest across the water. If it's Maric under that hat, let him answer for hi… | Erzähler | open_run_duration | Try an open hail instead of stealth, testing whether the man in the tower is Maric | Gill's Point | 85/60 | 10.3 s |
| 62 | I keep my hands open and call back: "The man we're asking after is Maric of Alderwatch — that name given plain, as you asked. Now pay your s… | Erzähler | open_run_duration | Trade the name honestly and press the stranger for answers | Gill's Point | 85/60 | 13.9 s |
| 63 | I keep my hands open and call across the water: "Not Maric's voice — but his hat, and his watch. Aye, that's Selna Ferren herself. So answer… | Erzähler | open_run_duration | Press the tower man for what Maric left with him and what he knows of Maric's disappearanc… | Gill's Point | 85/60 | 14.5 s |
| 64 | I answer the man plainly: "Fair words across water, friend — but Selna's right that you watched west closer than a fire needs. Before we cro… | Erzähler | open_run_duration | Press the tower man on the gaps before committing to a crossing | Gill's Point | 85/60 | 17.3 s |
| 65 | I answer Selna: "A half-day round the channel edge is a long walk with the trail cooling — but the toll stone road is the one thing both our… | Erzähler | open_run_duration | Commit to the route Maric named, with Selna as bog-reader | Gill's Point | 85/60 | 26.1 s |
| 66 | I scan the osier screen, the reeds and the stone's shadow alongside Selna before touching the boat, then ask her to hold watch while I exami… | Erzähler | open_run_duration | Scout the toll stone landing for tracks before committing | Gill's Point | 85/60 | 13.3 s |
| 67 | "Plain, then: he walked south off this mud steady and unhurried — and something big on four paws fell in behind him, print for print, and we… | Erzähler | open_run_duration | Report the tracks and follow the ferry path south with Selna | Gill's Point | 85/60 | 19.0 s |
| 68 | I take the torn oilcloth strip, then follow Selna along the drove west toward the ruined chapel, keeping to her reading of the ground. | Erzähler | open_run_duration | Follow the trail to the ruined chapel | ruined chapel west of Alderwatch | 85/60 | 16.3 s |
| 69 | I stop at the gate gap beside Selna and scan the chapel floor for tracks and any sign of where Maric or the beast went after the gate — a di… | Erzähler | open_run_duration | Scout the chapel interior before entering | ruined chapel west of Alderwatch | 85/60 | 10.0 s |
| 70 | I answer Selna: "The stair-hollow, then — a man doesn't stop being on the floor unless the floor isn't the floor." I go to the rubble and lo… | Erzähler | open_run_duration | Investigate the stair-hollow as the likely way down | ruined chapel west of Alderwatch | 85/60 | 11.2 s |
| 71 | I follow Selna's eyes to the gable end. "Under the standing stone, then — burials under the thickest floor." I go to the gable and search it… | Erzähler | open_run_duration | Search the gable-end floor Selna pointed to for the hidden way down | ruined chapel west of Alderwatch | 85/60 | 15.0 s |
| 72 | I dig out Maric's sketch roll and look for the chapel drawing — the window arch drawn twice, and the mark on the stone beneath the lying arc… | Erzähler | open_run_duration | Check Maric's roll for the arch sketch Selna mentioned | ruined chapel west of Alderwatch | 85/60 | 15.0 s |
| 73 | I answer the carter: "Nothing worse than questions. A light on the drowned tower two nights running, you say — was anyone out on the marsh t… | Erzähler | open_run_duration | Question the carter about the tower light | ruined chapel west of Alderwatch | 85/60 | 11.4 s |
| 74 | I take the warden's land ledger from the chapel floor and check what it holds. | Erzähler | open_run_duration | Pick up the quest item and inspect it | ruined chapel west of Alderwatch | 85/60 | 17.8 s |
| 75 | I answer Selna: "Let me look." I turn to the warden's last full entry in his own hand and check it closely for a date — and for any sign of … | Erzähler | open_run_duration | Check the warden's last entry for a date | ruined chapel west of Alderwatch | 85/60 | 12.6 s |
| 76 | I examine the blotted-out line under the last entry, trying whether rubbing the page with the side of a charred stick or holding it to the l… | Erzähler | open_run_duration | Recover the effaced line in the warden's ledger | ruined chapel west of Alderwatch | 85/60 | 25.1 s |
| 77 | I answer Selna: "The signal note said 'oil and pitch delivered quarterly' — that means a supplier, and Hobb watches from the flood bank. Let… | Erzähler | open_run_duration | Follow the H. lead to dike-watcher Hobb | ruined chapel west of Alderwatch | 85/60 | 27.0 s |
| 78 | I call after the cart: "Hobb — did Halden ever say why Maric went east, or where the coracle puts ashore?" | Erzähler | open_run_duration | Question Hobb about Halden and Maric before he goes | ruined chapel west of Alderwatch | 85/60 | 16.8 s |
| 79 | I answer Selna: "Halden first — but my ledger's worth coin at the Guild. Let's cross to Alderwatch, I'll turn the ledger in, then we come ba… | Erzähler | open_run_duration | Turn in the ledger quest at the Guild, then return for the flood bank | Valedorn Crown | 85/60 | 19.0 s |
| 80 | I sit a moment out of the wind, then ask the traveler, "That flood a fortnight back — brown like this? Did the coracle man Halden cross abou… | Erzähler | open_run_duration | Wait out the flood crest and gather information | Valedorn Crown | 85/60 | 15.2 s |
| 81 | I ford the creek while it's at mid-thigh, keeping the ledger dry inside my coat, and set out with Selna along the east bank road toward Alde… | Erzähler | open_run_duration | Cross the ford and travel toward Alderwatch to turn in the ledger | Alderwatch west gate | 85/60 | 15.6 s |
| 82 | "Guild business — I've a warden's ledger to turn in, and we'll want a bed if any's to be had. We're leaving the feast behind us." | Erzähler | open_run_duration | Talk our way through the west gate for the Guild turn-in and lodging | Alderwatch west gate | 85/60 | 14.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): Engine flagged an incomplete world takeover line; no effect on mechanics seen yet.
- zu Zug 10 (notiert vor Zug 11): Payout confirmed: 60 gold total. Clerk mentioned temple healers can treat the arm bite for a small donation.
- zu Zug 13 (notiert vor Zug 14): System demanded I quote the specific voluntary offer before it will record the party/joining.
- zu Zug 15 (notiert vor Zug 16): The System keeps rejecting my paraphrases of the offer, even when they match the terms; it may require her to quote it.
- zu Zug 17 (notiert vor Zug 18): Party offer finally recorded as a promise after she stated the terms herself; clerk noted it but Guild is not party.
- zu Zug 18 (notiert vor Zug 19): The contract board shows the Millbrook wolf cull (70g) and catacombs clearing (140g) as plausible follow-ups; no acceptance recorded yet.
- zu Zug 21 (notiert vor Zug 22): Engine note: 'WORLD TAKEOVER INCOMPLETE — 1 line could not be read'; narration went through, chapel search confirmed quest done and dog tracks found.
- zu Zug 22 (notiert vor Zug 23): Track-reading rolls keep failing on weathered ground; the den nest with chicken remains is the next lead.
- zu Zug 23 (notiert vor Zug 24): Active quest confirms ledger at this chapel; the oilcloth is a takeable lead.
- zu Zug 24 (notiert vor Zug 25): Search at stair-hollow bottom failed; nothing found low, only the empty oilcloth recovered as a lead.
- zu Zug 26 (notiert vor Zug 27): Climb roll failed with a loud slide; the wax stub was shown but not taken (overreach), so a TAKE is needed.
- zu Zug 27 (notiert vor Zug 28): The dogs' road ends at the tumble; the den is higher up the spiral stair.
- zu Zug 28 (notiert vor Zug 29): Den is on the landing watch floor; a small human boot-print under fresh mortar dust suggests someone was above after the den — maybe an upper level.
- zu Zug 29 (notiert vor Zug 30): Watch-room search failed cleanly: nothing there but one small braced boot-print; Maric left no instruments. Oilcloth roll lead still unconfirmed as taken.
- zu Zug 32 (notiert vor Zug 33): Ledger recovered; quest may be complete pending check. Boy's deadline message: ledger due at Hollow Bridge by tomorrow evening.
- zu Zug 33 (notiert vor Zug 34): Engine takeover of the previous report was incomplete — quest status may lag; ledger recovery shown open in HUD.
- zu Zug 35 (notiert vor Zug 36): Engine flagged earlier quest.turn_in as way conditional — check whether the clerk accepts the hand-in.
- zu Zug 36 (notiert vor Zug 37): Clerk requires written confirmation from Hollow Bridge's warden's office; the engine still tracks the ledger as unfound, so quest turn-in will need that proof before payment.
- zu Zug 37 (notiert vor Zug 38): Engine flagged go: needs step 1 and added the ledger as an inventory item; quest still shows recovery open despite the clerk handing the book back.
- zu Zug 38 (notiert vor Zug 39): Reached Hollow Bridge before the 17:00-ish bell; engine flagged previous go as overreach, now properly at the office.
- zu Zug 39 (notiert vor Zug 40): The ledger is now behind the counter with Clerk B; Hessler must come from the mill court. The lone bell from the meadows is an unexplained sign.
- zu Zug 41 (notiert vor Zug 42): Engine flagged my last message as overreach — retelling decided the roll was surrendered before I chose it; the actual turn did not apply that.
- zu Zug 42 (notiert vor Zug 43): Hessler confirmed the writ covers the cut pages and the missing man, not just the book's return.
- zu Zug 43 (notiert vor Zug 44): HUD still shows location as the warden's office despite the ride out; quest's ledger recovery still shows open even though Hessler's sealed writ now covers it.
- zu Zug 44 (notiert vor Zug 45): HUD still shows the warden's office as location despite riding east.
- zu Zug 46 (notiert vor Zug 47): System requires a named rest duration; combining it with the question.
- zu Zug 48 (notiert vor Zug 49): HUD location still reads 'warden's office at Hollow Bridge' despite being in the eastern osiers; population shows 'feral dog · L1–1' as a known entry.
- zu Zug 51 (notiert vor Zug 52): HUD quest panel oddly shows 'REACH ruined chapel west of Alderwatch: done' and a recovery quest naming a ruined chapel — but present narrative places the drowned ground east with a chapel a mile out; possible location mismatch in the HUD.
- zu Zug 55 (notiert vor Zug 56): Engine refused the stone throw as out of range — nothing spent. The oar-lock distraction may be our clean exit.
- zu Zug 65 (notiert vor Zug 66): The location tag says Gill's Point though we walked half a day to the toll stone; the dogs followed, so '3 visible' likely matches them.
- zu Zug 75 (notiert vor Zug 76): WORLD TAKEOVER INCOMPLETE noted; the quest Recover the Warden's Land Ledger is READY for turn-in but not yet turned in.
- zu Zug 79 (notiert vor Zug 80): Ford washed out blocks the Alderwatch turn-in; waiting for the water to fall or the ferryman is the practical route.
- zu Zug 80 (notiert vor Zug 81): Ford dropped to mid-thigh after two hours; Alderwatch is half a day's walk and dusk is coming, so overnight may be needed en route.
- zu Zug 81 (notiert vor Zug 82): A WORLD TAKEOVER line was unreadable last turn; the fording and travel did reach the gate per the newest narration. Bells and shut gate suggest something unusual happening in Alderwatch.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t9 | 9 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Feral Dog on the Roadside Verge** — active (Zug 6) → completed (Zug 10), READY
  - Aufgabe: Kill 1 feral dog at public roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 feral dog killed at public roadside verge outside Alderwatch.
- **Recover the Warden's Land Ledger** — active (Zug 12)
  - Aufgabe: The temple wardens of Alderwatch left a leather-bound land ledger with a wax seal on the altar of their ruined chapel an hour's ride west of the city and have not been able to send for it since the road grew rough. Whoever retrieves it is t
  - Endzustand: The warden's land ledger is recovered from the ruined chapel and returned to the Adventurers' Guild hall in Alderwatch.

## Auffälligkeiten

- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 25, Nachricht 49 (planner_failed): the planner failed: commands[0] (attempt): quote must be his exact words from the message
- Zug 25, Nachricht 49 (planner_repaired): the planner's first answer needed a repair
- Zug 36, Nachricht 71 (planner_repaired): the planner's first answer needed a repair
- Zug 54, Nachricht 107 (planner_repaired): the planner's first answer needed a repair
- Spieler: 27× keine gültige JSON-Entscheidung (Züge 5, 8, 9, 10, 15, 16, 20, 31, 32, 35, 36, 41, 45, 46, 48, 50, 53, 61, 63, 68, 70, 71, 73, 74, 75, 77, 78)
- Einrichtung: reload restored test chat "Avereth Live 20261210-034907Z-nt_p2_rogue" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 4, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, schema 11, ambient 2, attack_commitment 3, thread_change 8, regard_evidence 4, pc_inventory 5, knowledge_source 2, world_rule 3, promise_evidence 1, quest_goal 6, object 1, anchor_first_contact 1, plan_evidence 1, pulse 1, anchor_value 5, anchor_scope 4, time_authority 1, thread_source 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 2 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 2 mit Erzähltext, 0 leer, 0 ohne Antwort; 2 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 27/82 Erstantworten ungültig (32.9 %); 27 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 84 | 4 | 1.2 s | 2.6 s | 14735 | 12800 | 155 | 68 | stop 84 | 0 |
| board | 1 | 0 | 36.7 s | 36.7 s | 3328 | 0 | 1430 | 294 | stop 1 | 0 |
| narrator | 77 | 0 | 4.6 s | 8.7 s | 13689 | 8960 | 588 | 125 | stop 77 | 2 |
| extract | 75 | 0 | 5.0 s | 11.4 s | 11558 | 8960 | 613 | 286 | stop 75 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 29:01 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.5 s) | 0:31 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 21:51 min — Median 15.0 s, p90 25.1 s, max 59.1 s |
| 82 Züge, Spieler-Entscheidung | 3:09 min — Median 1.5 s, 27 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:19 min / 0:37 min / 7:12 min / 6:58 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.3 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:12 min, 80 Züge ≈ 24:23 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 34 | – | 42.2 s | 1.5 s |
| Spiel | 3 | – | 59.1 s | 15.0 s |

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
