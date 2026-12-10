# Avereth Live-Test 20261210-040642Z-nt_p2_rogue

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Ziel-Dungeon:** Glimmerdeep Grotto, Ebene 1 (Vertrag quest.clear_glimmerdeep_grotto_level_1)
- **Leitfaden:** nt_p2_rogue („Naturtest Phase 2: free campaign (Rogue)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 82 · **Dauer:** 23:09 min · **LLM-Aufrufe der Engine/des Erzählers:** 234
- **Beobachtete Abdeckung:** 15 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 2 Verkäufe (20 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 7
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 2d7332eae05d (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8181, Start 12.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-K13-R-24061/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-K13-R-24061/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-040642Z-nt_p2_rogue“, Seed 24061 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my Base Class. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue class in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I pick Razor Cut and Evasive Step as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 80/60 | 2.7 s |
| 3 | I head into Glassmere and find the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 18.5 s |
| 4 | I pay the clerk twenty gold and ask him to register me as a Novice member. | Erzähler | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Glassmere | 80/60 | 9.9 s |
| 5 | I thank the clerk and go read the contract board to see what Novice contracts are posted. | Erzähler | open_run_duration | Browse the Guild board for a suitable first contract | Adventurers' Guild hall, Glassmere | 80/60 | 9.9 s |
| 6 | I take the Charcoal-Burner's Hut contract at the front desk and ask the clerk to make it mine. | Erzähler | open_run_duration | Accept the level-2 check-the-hut contract | Adventurers' Guild hall, Glassmere | 80/60 | 15.2 s |
| 7 | I pick up the slip and notice and leave the Guild, taking the downstream road toward the Wick Copse. | Erzähler | open_run_duration | Travel to the Charcoal-Burner's Hut contract site | Charcoal-Burner's Hut in the Wick Copse | 80/60 | 10.2 s |
| 8 | I scout the clearing first: I look closely at the strewn billets and the upended wheelbarrow for tracks or signs of what scattered them, wit… | Erzähler | open_run_duration | Scout the hut's yard before entering | Charcoal-Burner's Hut in the Wick Copse | 80/60 | 13.0 s |
| 9 | I back away slowly toward the track, keeping my eyes on both dogs and my dagger ready. | Erzähler | open_run_duration | Disengage from the two wild dogs without turning my back | Charcoal-Burner's Hut in the Wick Copse | 80/60 | 8.4 s |
| 10 | I keep backing down the track toward the hedge-gap and daylight, dagger ready, not turning my back on them. | Erzähler | open_run_duration | Disengage from the wild dogs and leave the clearing | Charcoal-Burner's Hut in the Wick Copse | 80/60 | 11.4 s |
| 11 | I leave the copse by the track toward the river road, since the dogs will not follow past the trees, and head back toward the Guild to repor… | Erzähler | open_run_duration | Return to the Guild hall to report the contract | Adventurers' Guild hall, Glassmere | 80/60 | 15.7 s |
| 12 | I thank the clerk and look over the board for another contract that suits a level-1 rogue. | Erzähler | open_run_duration | Find next contract | Adventurers' Guild hall, Glassmere | 80/60 | 8.4 s |
| 13 | I take the Adder in the Reed Beds contract and ask the clerk where exactly the ford path meets the reeds. | Erzähler | open_run_duration | Accept the level-1 adder contract | Adventurers' Guild hall, Glassmere | 80/60 | 10.2 s |
| 14 | I follow the river road south to Miller's Ford, and on arrival ask at the mill where the adder has been seen. | Erzähler | open_run_duration | Travel to Miller's Ford and locate the adder's spot | the mill at Miller's Ford | 80/60 | 13.1 s |
| 15 | I thank the miller, draw my dagger, and pick my way downstream toward the reed beds, watching the mud ahead of me for the adder. | Erzähler | open_run_duration | Hunt the adder | the mill at Miller's Ford | 80/60 | 11.9 s |
| 16 | I ease around upstream of the glinting patch, dagger low, and wait for the adder to show itself before striking. | Erzähler | open_run_duration | Hunt the adder carefully | the mill at Miller's Ford | 80/60 | 10.1 s |
| 17 | I rush across the eight paces of firm-looking mud and strike with my dagger at the adder's neck before it can coil. | Erzähler | open_run_duration | Attack the adder while it basks | the mill at Miller's Ford | 80/60 | 9.7 s |
| 18 | I cross the eight paces of mud toward the basking adder, closing the distance. | Erzähler | open_run_duration | Close to melee range of the adder | the mill at Miller's Ford | 80/60 | 9.7 s |
| 19 | I strike with my dagger at the adder's neck. | Erzähler | open_run_duration | Attack the engaged adder | the mill at Miller's Ford | 80/60 | 7.9 s |
| 20 | Quest's ready — I head back along the path to the mill, cleaning my dagger as I go, then make for the Adventurers' Guild hall in Millbrook t… | Erzähler |  | Turn in the completed adder contract at the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 10.1 s |
| 21 | I walk over to the board by the wall and look for a novice-suitable contract. | Erzähler | open_run_duration | Find the next contract on the Guild board | Adventurers' Guild hall, Glassmere | 80/60 | 7.9 s |
| 22 | I take the Glimmerdeep Grotto level 1 slip and accept it with the clerk. | Erzähler | open_run_duration | Take the F-rank grotto contract | Adventurers' Guild hall, Glassmere | 80/60 | 9.2 s |
| 23 | Before heading out, I ask the clerk what beetles and slimes in the outer grottos are dangerous about, and whether anything fresh has come ba… | Erzähler | open_run_duration | Gather information before traveling to Glimmerdeep | Adventurers' Guild hall, Glassmere | 80/60 | 13.2 s |
| 24 | I ask the clerk if there's lodging nearby worth a coin, since I'll want an early start for the cleft tomorrow. | Erzähler | open_run_duration | Get lodging recommendation before the afternoon runs out | Adventurers' Guild hall, Glassmere | 80/60 | 12.3 s |
| 25 | I thank the clerk and head to the Lens and Ladle, ask for Bram, and take the bed and supper for eight gold — with a cold breakfast packed fo… | Erzähler | open_run_duration | Get lodging at the recommended inn before dark | the Lens and Ladle | 80/60 | 14.3 s |
| 26 | I count out eight gold and pay Bram. | Erzähler | open_run_duration | Pay for the confirmed eight-gold bed, supper and packed breakfast | the Lens and Ladle | 80/60 | 9.9 s |
| 27 | "Hot water at first light suits me fine, Bram, thank you." I turn in for the night and sleep until morning. | Erzähler | open_run_duration | Sleep at the inn to rest before the cleft trek | the Lens and Ladle | 90/60 | 10.7 s |
| 28 | I drink the hot water, eat what I like of the packed breakfast, take the bundle, and set out for the Glimmerdeep Cleft up the high street to… | Erzähler | open_run_duration | Head north to the Glimmerdeep Cleft for the contract | Glimmerdeep Grotto | 90/60 | 11.7 s |
| 29 | I enter the Glimmerdeep Grotto, keeping to the ledges beside the watercourse and moving slowly, listening past the clicking. | Erzähler | open_run_duration | Enter the dungeon and scout carefully | part 1 of level 1 | 90/60 | 9.9 s |
| 30 | I stay still until their heads turn away, then move along the ledge to take the closest beetle from behind with my dagger before the others … | Erzähler | open_run_duration | Ambush one beetle while they're unaware | part 1 of level 1 | 90/60 | 10.4 s |
| 31 | I strike fast at the turning beetle's exposed neck joint, aiming to kill it before it can fully face me or alert the others. | Erzähler | open_run_duration | Attack the aware beetle with a dagger strike at a weak point before it fully turns or call… | part 1 of level 1 | 85/60 | 10.5 s |
| 32 | I finish the wounded beetle with a Basic Attack on its neck joint, staying on my guard for the other two. | Erzähler | open_run_duration | Kill the nearly dead Crystal Beetle A before the flankers close in | part 1 of level 1 | 63/60 | 9.0 s |
| 33 | I use Razor Cut on Crystal Beetle B's jaw-chipped head, then Evasive Step to pull back a band from the two of them. | Erzähler | open_run_duration | Fight the two remaining beetles, favoring mobility | part 1 of level 1 | 48/60 | 9.6 s |
| 34 | I finish Crystal Beetle B with a Basic Attack on its chipped jaw, then Evasive Step back away from the water to keep them from pinning me. | Erzähler | open_run_duration | Kill the wounded beetle and reposition | part 1 of level 1 | 31/60 | 8.3 s |
| 35 | I finish Crystal Beetle B with a Basic Attack on its ruined head, then Evasive Step to keep the last one at bay. | Erzähler | open_run_duration | Kill the nearly dead beetle B and stay mobile | part 1 of level 1 | 24/60 | 8.0 s |
| 36 | I use Razor Cut on Crystal Beetle C, aiming for its head joint. | Erzähler | open_run_duration | Keep pressuring the last beetle with the stronger attack | part 1 of level 1 | 13/60 | 10.0 s |
| 37 | I finish the beetle with a Razor Cut aimed at its cracked head joint, backing off if it still stands. | Erzähler | open_run_duration | Kill the last beetle at 16 HP with the strongest attack | part 1 of level 1 | 13/60 | 10.5 s |
| 38 | #assign VIT 5 WIL 5 | System (Befehl) | open_run_duration | Spend the 10 level-up points on survivability after the fight | part 1 of level 1 | 13/60 | 3.1 s |
| 39 | I gather my chitin plates and head for the exit out of the grotto, too hurt to push deeper — once out, I look for a place in town to rest an… | Erzähler | open_run_duration | Exit the dungeon badly wounded and seek recovery | Glassmere | 13/65 | 13.9 s |
| 40 | I walk to the Lens and Ladle and ask for a room for the night and a hot meal, then go up and sleep until morning. | Erzähler | open_run_duration | Rest and heal at the inn | the Lens and Ladle | 125/80 | 20.4 s |
| 41 | I hand Bram the eight gold for the bed and supper and thank him for the meal. | Erzähler | open_run_duration | Settle the inn bill explicitly | the Lens and Ladle | 125/80 | 7.7 s |
| 42 | #status | System (Befehl) | open_run_duration | Verify stats and the remaining free points before spending them | the Lens and Ladle | 125/80 | 3.0 s |
| 43 | #assign AGI 5 PER 5 | System (Befehl) | open_run_duration | Spend the confirmed 10 free stat points on AGI and PER for a rogue build | the Lens and Ladle | 125/80 | 3.2 s |
| 44 | I ask Bram to pack me a cold breakfast for the road, then head back out to Glimmerdeep Grotto to finish clearing it. | Erzähler | open_run_duration | Return to the grotto quest with full health | Glimmerdeep Grotto | 125/80 | 12.8 s |
| 45 | I enter the grotto and scout the first passage carefully before pushing deeper. | Erzähler | open_run_duration | Resume clearing the grotto, scouting ahead as a rogue | part 1 of level 1 | 125/80 | 10.2 s |
| 46 | I eat the breakfast parcel while the first chamber is clear, then move carefully past the bend toward the clicking. | Erzähler | open_run_duration | Scout the deeper passage after eating | part 2 of level 1 | 125/80 | 11.0 s |
| 47 | I examine the cracked floor and its slime-trails carefully before deciding how to deal with whatever is clicking below. | Erzähler | open_run_duration | Scout the crack and slime signs before acting | part 2 of level 1 | 125/80 | 11.9 s |
| 48 | I fetch the pry-bar and canvas from under the crystal shelf, then look for loose broken crystal shards I can toss into the crack to lure the… | Erzähler | open_run_duration | Deal with the slimes from above using the tools left here | part 2 of level 1 | 125/80 | 14.7 s |
| 49 | I lower one glowing shard on the canvas into the widest part of the crack, then pull it up slowly when the slimes climb toward it, ready to … | Erzähler | open_run_duration | Draw the slimes up with bait and kill them from above | part 2 of level 1 | 125/80 | 14.3 s |
| 50 | I tie off the shard and pry-bar, then move to the low gap in the far wall and peer carefully through it into the deeper chamber, scouting be… | Erzähler | open_run_duration | Scout the deeper chamber — the workcamp area — before entering | part 2 of level 1 | 125/80 | 12.6 s |
| 51 | I squeeze through the low gap into the gallery and scout along the wall toward the sledge and slab rampart, keeping clear of the dark sloped… | Erzähler |  | Scout the deeper gallery without engaging the far opening | part 2 of level 1 | 125/80 | 10.4 s |
| 52 | I take the shield-sized chitin plate from under the sledge, then examine the sledge and traces to see if it can be repaired or hauled — as a… | Erzähler | open_run_duration | Loot the plate and check the sledge | part 2 of level 1 | 125/80 | 15.2 s |
| 53 | I leave the sledge for now and edge toward the dark sloped opening, keeping to the channel's side and watching how the vein-light behaves as… | Erzähler | open_run_duration | Investigate the dark sloped opening — likely the remaining quest threat | part 2 of level 1 | 125/80 | 9.7 s |
| 54 | I copy the circle-crossed-by-three-strokes mark into my memory, then toss a pebble down the dark sloped opening and listen to its fall — how… | Erzähler | open_run_duration | Probe the dark sloped opening before entering | part 2 of level 1 | 125/80 | 8.8 s |
| 55 | With the shaft sounding empty, I draw my blade, keep my light forward, and start down the dark slope slowly, feeling each foothold before I … | Erzähler | open_run_duration | Descend the sloped opening carefully to find the remaining quest threat | part 3 of level 1 | 125/80 | 11.6 s |
| 56 | I take the coil of rope from the wall stub, then follow the boot-prints along the gallery toward the bend, keeping light and quiet. | Erzähler | open_run_duration | Loot the rope and track the prints to the bend | part 4 of level 1 | 125/80 | 13.8 s |
| 57 | I crouch at the scrape where the boot-prints end and examine what was left or taken there, keeping an eye on the mound's dark bulk and the f… | Erzähler | open_run_duration | Investigate the ended boot-prints at the scrape before approaching the mound | part 4 of level 1 | 125/80 | 16.3 s |
| 58 | I pick up the snapped pry-bar head, then withdraw quietly back up the gallery toward the slope — a warning meant for crews says WATCH, and t… | Erzähler | open_run_duration | Loot the pry-bar head and retreat from the approaching light-wave | part 3 of level 1 | 125/80 | 11.0 s |
| 59 | I climb back toward the daylight at the cleft and exit the grotto part 3, heading to part 2 of level 1 to regroup — the queen's hall is bigg… | Erzähler | open_run_duration | Withdraw safely from the queen's hall area and reassess the level-clearing approach | part 2 of level 1 | 125/80 | 11.5 s |
| 60 | I gather a few loose fist-sized shards of crystal from the outer grotto shelves as loot, then climb out through the cleft into the daylight … | Erzähler | open_run_duration | Exit the dungeon with loot and sell it | Glassmere | 125/80 | 18.1 s |
| 61 | I head to the market street and find a merchant dealing in crystal or salvage, then ask for an offer on three fist-sized glimmer crystal sha… | Erzähler | open_run_duration | Sell loot in town | Glassmere | 125/80 | 24.5 s |
| 62 | I take her twenty-gold offer — the lot came from the Glimmerdeep Grotto, and my mouth stays shut about it. | Engine (Menü/Rückfrage) | open_run_duration | Sell three glimmer crystal shards for 20 gold on her quality-price condition | Glassmere | 125/80 | 7.2 s |
| 63 | I accept eighteen gold for the three shards. | Erzähler | open_run_duration | Sell the crystal shards at the confirmed offer price | Glassmere | 125/80 | 21.1 s |
| 64 | "Nothing glimmer-shaped in my pouch, I'm afraid," I say, then lower my voice and ask her what Magister Corse would pay a man who could find … | Erzähler | open_run_duration | Probe the errand-runner about the ritual order opportunity without revealing the grotto so… | Glassmere | 125/80 | 12.0 s |
| 65 | "A yes, then — write down Alaric," I say, and once my name is set, ask how I reach the Third College annex to confirm the order in person. | Erzähler | open_run_duration | Sign on as a finder for Corse's glimmer order and learn the delivery point | Glassmere | 125/80 | 24.7 s |
| 66 | I pick up the boot knife in the wheel-rut and stow it, then make my way down the hill past the fishmongers' row toward the ferry landing and… | Erzähler | open_run_duration | Grab the discarded knife and scout the Third College annex before confirming the order | Third College, Glassmere annex | 125/80 | 8.7 s |
| 67 | I approach the clerk's desk and ask whether Tessaly's finder note for Magister Corse has arrived, and whether I can confirm the order in per… | Erzähler | open_run_duration | Confirm the glimmer order with the annex clerk | Third College, Glassmere annex | 125/80 | 11.3 s |
| 68 | I give my name as Alaric and ask her to put it against Corse's glimmer order, then ask whether the Magister is about this afternoon or bette… | Erzähler | open_run_duration | Leave name against the order and learn when to return for Corse's inspection | Third College, Glassmere annex | 125/80 | 19.1 s |
| 69 | "Finding them," I say. "I'll come back at the opening bell tomorrow." I thank her and head out, then make my way toward the harbor docks to … | Erzähler | open_run_duration | Confirm the morning visit and leave the annex | the harbor docks | 125/80 | 9.9 s |
| 70 | I climb to the woman with the rug and ask her price for a room by the night, and whether she's still got a free bunk for tonight. | Erzähler | open_run_duration | Get lodging at the harbor rooms before evening | the harbor docks | 125/80 | 10.5 s |
| 71 | "The eaves bunk with supper, then — three gold, if that's the total for the night and the stew." | Engine (Menü/Rückfrage) | open_run_duration | Accept lodging and supper at the confirmed total price of 3 gold | the harbor docks | 125/80 | 8.7 s |
| 72 | Buy the eaves bunk with supper for 3 gold total. | Erzähler |  | Book the lodging at the stated 3 gold total | the harbor docks | 125/80 | 19.2 s |
| 73 | I ask the innkeeper to sell the two wolf pelts I'm carrying, and hear her price. | Erzähler | open_run_duration | Sell surplus loot to a present buyer | the harbor docks | 125/80 | 17.8 s |
| 74 | "Four the pair works — I'd rather have the coin now than nurse hides till Friday." I take her offer and hand over the two pelts for four gol… | Erzähler | open_run_duration | Sell the two wolf pelts at her confirmed price of 4 gold | the harbor docks | 125/80 | 20.3 s |
| 75 | Since the engine shows I hold one adder skin and no wolf pelts, I let that sale drop and instead head past the net sheds to the beast-parts … | Erzähler | open_run_duration | Sell the adder skin to the beast-parts man | the beast-parts man's stall by the fish market | 125/80 | 19.6 s |
| 76 | "Two gold, then — I'd rather have it now than nurse a dying sac." I take his offer and hand over the adder skin for two gold. | Erzähler | open_run_duration | Sell the adder skin at his confirmed price | the beast-parts man's stall by the fish market | 125/80 | 12.0 s |
| 77 | "Just looking today — but if the Glimmerdeep Grotto renews its contract soon, you'll see me again. I head back toward the market to see abou… | Erzähler | open_run_duration | Wrap up the sale and move on | the beast-parts man's stall by the fish market | 125/80 | 13.2 s |
| 78 | I buy one of the griddled flatfish for lunch — "One, please. What do I owe you?" — and eat it there by the harbor awnings before deciding my… | Erzähler | open_run_duration | Buy lunch at the market | the beast-parts man's stall by the fish market | 125/80 | 23.4 s |
| 79 | "Five gold it is." I hand over five gold and take the flatfish, then eat it there by the awnings. | Erzähler | open_run_duration | Buy and eat lunch | the beast-parts man's stall by the fish market | 125/80 | 23.3 s |
| 80 | I finish lunch and head across town to the Guild hall to check the contract board for anything new — especially word on the Glimmerdeep Grot… | Erzähler | open_run_duration | Check the Guild board for a fresh novice-suitable contract and Glimmerdeep renewal news | Adventurers' Guild hall, Glassmere | 125/80 | 25.4 s |
| 81 | I point to the adder notice: "I'll take the Ford Crossing contract, clerk — mark it to me." | Erzähler | open_run_duration | Accept a novice contract from the Guild board | Adventurers' Guild hall, Glassmere | 125/80 | 22.0 s |
| 82 | "Nothing else, thanks. I'm off east to Miller's Ford for the adders." I take the slip and head out, making for the reed beds at Miller's For… | Erzähler | open_run_duration | Travel to Miller's Ford to hunt the adders under the active contract | Caelreth | 125/80 | 35.3 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): No wolf pelts exist; I own nothing but 50 gold and starter gear, so that offer was premature.
- zu Zug 7 (notiert vor Zug 8): Quest goal already marked done on arrival; the quiet yard suggests something recent frightened off the birds.
- zu Zug 14 (notiert vor Zug 15): Engine result reported WORLD TAKEOVER INCOMPLETE; HUD and narration otherwise consistent.
- zu Zug 19 (notiert vor Zug 20): Two odd 'sign' markers remain in the reed beds: a motionless patch of stems and a glinting patch that silenced the frogs — worth a look some other time.
- zu Zug 20 (notiert vor Zug 21): Turn-in completed automatically on the road: +30 gold, now 100 total. Coin pouch holds F-rank adder loot not yet sold.
- zu Zug 25 (notiert vor Zug 26): Previous refusal was for lack of a binding total; Bram now named eight gold and waits with an open palm.
- zu Zug 35 (notiert vor Zug 36): HP down to 24; both previous beetles defeated.
- zu Zug 37 (notiert vor Zug 38): Level 5, HP 13/90 and badly wounded; quest still active.
- zu Zug 38 (notiert vor Zug 39): #assign consumed only 10 points but 10 remain — levels may have granted 20 total; will re-check with #status later.
- zu Zug 39 (notiert vor Zug 40): MP shown 65/80 after travel; assigned points left 10 despite two level-ups — will re-check with #status later.
- zu Zug 40 (notiert vor Zug 41): System credited the overnight recovery (HP 125/125) but flagged the 8-gold payment as not booked; paying it explicitly now. 10 free stat points still unassigned — will check with #status later.
- zu Zug 41 (notiert vor Zug 42): Engine booked the 8-gold payment despite Bram still holding his hand out; coin now 84.
- zu Zug 44 (notiert vor Zug 45): Breakfast parcel shows as 'on the ground' — apparently never picked up; also previous runs killed all 3 beetles but quest not cleared, so more threats remain.
- zu Zug 45 (notiert vor Zug 46): HUD still says '1 of ? threats dealt with' though all 3 beetles are recorded dead; quest not cleared — something else remains.
- zu Zug 47 (notiert vor Zug 48): Engine takeover was incomplete last turn, so the narration detail stands but no engine result was read.
- zu Zug 48 (notiert vor Zug 49): A second trail leads through a low gap toward a deeper, unseen chamber — the workcamp may be the remaining threat.
- zu Zug 49 (notiert vor Zug 50): Lowering trick got one slime but not a kill; the dark half of the hollow still holds something. Second trail leads through a low gap toward an unseen deeper chamber — likely where the remaining threat is.
- zu Zug 50 (notiert vor Zug 51): Wave of light along the ceiling veins is new behavior — possibly a detection or resonance sign tied to the sloped opening.
- zu Zug 51 (notiert vor Zug 52): Vein-light wave only occurred before entry; might be a sign of something beyond the sloped opening. Quest still not cleared — likely the dark slope holds the remaining threat.
- zu Zug 53 (notiert vor Zug 54): Fresh chisel mark (an hour old) over older versions of the same sign — someone else visited today; sledge runner is chewed but repairable with tools.
- zu Zug 54 (notiert vor Zug 55): Slope runs at least six heartbeats deep; fresh mark an hour old and warm steady draught suggest someone or something uses this way recently.
- zu Zug 57 (notiert vor Zug 58): WATCH warning plus increasing light-wave suggests the queen is active and aware.
- zu Zug 58 (notiert vor Zug 59): Queen's hall in part 3 is beyond solo handling: WATCH chalk warning under an hour old, light-waves brightening and nearing, snapped pry-bar head of a crystal-mining crew.
- zu Zug 65 (notiert vor Zug 66): Tilda implied she wants first claim on future glimmer finds; Tessaly's finder note takes effect by tomorrow.
- zu Zug 68 (notiert vor Zug 69): Order confirmation set for tomorrow's opening bell; Corse inspects and pays himself.
- zu Zug 69 (notiert vor Zug 70): Order confirmed for tomorrow's opening bell; need lodging, food, and coin management before then.
- zu Zug 72 (notiert vor Zug 73): Lodging with supper bought for 3 gold, 99 gold left; day ends toward tomorrow's opening bell with Corse.
- zu Zug 73 (notiert vor Zug 74): The prior sell request hit an incomplete world takeover; this turn's result must confirm the sale.
- zu Zug 74 (notiert vor Zug 75): Engine rejected the pelt sale: Alaric has one adder skin, not two wolf pelts; the narrator's sale was not applied, so coin should still be 99 gold. Her directions to the beast-parts man noted.
- zu Zug 76 (notiert vor Zug 77): Sale confirmed: 101 gold. Glimmerdeep contract noted as cleared by another company; waiting on renewal.
- zu Zug 78 (notiert vor Zug 79): Also holding an unfulfilled pie-purchase booking; drop it. Evening bell with Corse tomorrow; glimmer bases pending.
- zu Zug 81 (notiert vor Zug 82): Ford Crossing contract was already active under my name; clerk confirmed it sealed and active at 0/3.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t19 | 19 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t31 | 31 | 3 | – | ja | 3 | gewonnen, 600 XP |

## Quests

- **Adder in the Reed Beds at Miller's Ford** — active (Zug 13) → completed (Zug 20), READY
  - Aufgabe: Kill 1 the adder living in the reed beds at Miller's Ford, where the ford path meets the stream at the reed beds at Miller's Ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 the adder living in the reed beds at Miller's Ford, where the ford path meets the stream killed at the reed beds at Miller's Ford.
- **Cull the Wolf Pack Prowling the Sheep Pastures** — expired (Zug 80)
  - Aufgabe: Kill 4 wolves of the pack denned in the Highfold woods, which have taken sheep from the commons two nights running at the Highfold woods. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves of the pack denned in the Highfold woods, which have taken sheep from the commons two nights running killed at the Highfold woods.
- **Clear the Quarry-Spider Nests in the Old Slate Workings** — expired (Zug 80)
  - Aufgabe: Kill 3 giant quarry spiders nesting in the abandoned slate workings, whose webs now bar the drainage adits at the old slate workings. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 giant quarry spiders nesting in the abandoned slate workings, whose webs now bar the drainage adits killed at the old slate workings.
- **Clear Glimmerdeep Grotto, Level 1** — active (Zug 22), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Check the Charcoal-Burner's Hut After the Storm** — active (Zug 6) → completed (Zug 11), READY
  - Aufgabe: Sorrel Wick has not been up to her charcoal-burner's hut in the Glassmere countryside since the storm; she needs someone to go there and see it with their own eyes.
  - Endzustand: The charcoal-burner's hut has been visited and Sorrel Wick can rely on the Guild's word that someone has been there.
- **Clear the Adders from the Ford Crossing** — active (Zug 81)
  - Aufgabe: Kill 3 adders at the reed beds at Miller's Ford. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 adders killed at the reed beds at Miller's Ford.

## Auffälligkeiten

- Zug 47, Nachricht 94 (dungeon_foe_refused): the narrator brought a foe the Dungeon's engine did not (mineral slime): refused, no fight (Patch 8.4.1 guard)
- Zug 49, Nachricht 98 (dungeon_foe_refused): the narrator brought a foe the Dungeon's engine did not (mineral slime): refused, no fight (Patch 8.4.1 guard)
- Zug 63, Nachricht 125 (planner_repaired): the planner's first answer needed a repair
- Zug 71, Nachricht 141 (planner_repaired): the planner's first answer needed a repair
- Zug 74, Nachricht 147 (planner_repaired): the planner's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Zug 69, Nachricht 138 (floor_cleared_by_others): level 1 of loc.glimmerdeep_grotto was cleared, not by him (credit: others)
- Spieler: 22× keine gültige JSON-Entscheidung (Züge 7, 9, 10, 11, 14, 16, 17, 18, 19, 34, 35, 36, 47, 51, 56, 57, 59, 61, 64, 67, 70, 81)
- Einrichtung: reload restored test chat "Avereth Live 20261210-040642Z-nt_p2_rogue" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 2, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon_price 1, engine_owned_fact 3, attack_commitment 1, pulse 2, schema 8, world_rule 11, engine_owned 1, time_authority 1, regard_evidence 1, dungeon_way 5, pc_inventory 2, knowledge_source 1, dungeon_foe 2, group_unclear 1, thread_change 3, ambient 1, offer 1, for_sale 1, collective_person 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 22/82 Erstantworten ungültig (26.8 %); 22 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 81 | 4 | 1.2 s | 2.9 s | 14601 | 12800 | 120 | 41 | stop 81 | 0 |
| board | 2 | 0 | 9.3 s | 11.6 s | 3435 | 0 | 1689 | 394 | stop 2 | 0 |
| narrator | 76 | 0 | 3.6 s | 5.2 s | 13021 | 6400 | 436 | 49 | stop 76 | 1 |
| extract | 75 | 0 | 2.6 s | 7.9 s | 11126 | 8960 | 309 | 116 | stop 75 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 23:09 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 12.0 s) | 0:33 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 17:19 min — Median 11.2 s, p90 20.4 s, max 35.3 s |
| 82 Züge, Spieler-Entscheidung | 1:50 min — Median 1.2 s, 22 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 2:31 min / 0:19 min / 5:16 min / 4:46 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 14.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 9:21 min, 80 Züge ≈ 18:41 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 82 | – | 35.3 s | 11.2 s |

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
