# Avereth Live-Test 20261210-031219Z-nt_p2_rogue

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: remote completion unknown (HTTP 429: Provider returned error). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** rogue (rogue.razor_cut, rogue.evasive_step) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_rogue („Naturtest Phase 2: free campaign (Rogue)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a careful, practical adventurer who scouts first, haggles and watches every coin.
- **Züge:** 70 · **Dauer:** 25:06 min · **LLM-Aufrufe der Engine/des Erzählers:** 204
- **Beobachtete Abdeckung:** 10 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 7
- **Profil unverändert:** **nein** · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d75211cebfd5 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8163, Start 11.0 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-R-24046/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-R-24046/api/v1/models: 439 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-031219Z-nt_p2_rogue“, Seed 24046 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Rogue as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Rogue class in creation menu | public roadside verge outside Ashbridge | 80/60 | 2.8 s |
| 2 | I pick Razor Cut and Evasive Step as my two skills. | Engine (Menü/Rückfrage) | creation_complete | Complete character creation | public roadside verge outside Ashbridge | 80/60 | 2.7 s |
| 3 | I head into Ashbridge and make my way to the Adventurers' Guild hall to register as a new adventurer. | Erzähler | open_run_duration | Register at the Guild and start playing the campaign | Adventurers' Guild hall, Ashbridge | 80/60 | 42.5 s |
| 4 | I pay the twenty-gold fee and sign the form as Alaric. | Erzähler | open_run_duration | Register at the Adventurers' Guild | Adventurers' Guild hall, Ashbridge | 80/60 | 14.6 s |
| 5 | I go to the notice board and read the five slips of paper. | Erzähler | open_run_duration | Read the board to pick a novice contract | Adventurers' Guild hall, Ashbridge | 80/60 | 9.5 s |
| 6 | I take the Willow Ford slip to the clerk. "This one suits me — please make it active." | Erzähler | open_run_duration | Accept the novice retrieve quest at Willow Ford | Adventurers' Guild hall, Ashbridge | 80/60 | 14.4 s |
| 7 | I leave the Guild hall and head for the stepping-stone crossing at Willow Ford. | Erzähler | open_run_duration | Travel to Willow Ford to search for the washing knife | Willow Ford | 80/60 | 13.4 s |
| 8 | I scout the near stepping stones first, checking for tracks or anything glinting in the shallows before searching around the closest stones. | Erzähler | open_run_duration | Search Willow Ford for the washing knife | Willow Ford | 80/60 | 9.3 s |
| 9 | I take the bone-handled washing knife, gripping it firmly to pull it free from the seam between the stones. | Erzähler | open_run_duration | Retrieve the quest item from the stepping stones | Willow Ford | 80/60 | 8.5 s |
| 10 | I head back through the west gate to the Guild hall and turn in the bone-handled washing knife at the desk for the fifty-gold reward. | Erzähler | open_run_duration | Turn in the completed quest at the Guild hall | Adventurers' Guild hall, Ashbridge | 80/60 | 15.4 s |
| 11 | I go to the notice board and read the four remaining contract slips. | Erzähler | open_run_duration | Pick a next novice contract from the board | Adventurers' Guild hall, Ashbridge | 80/60 | 10.1 s |
| 12 | I take the Cowling Stag slip to the clerk. "This one suits me — please make it active." | Erzähler | open_run_duration | Accept the novice stag cull contract | Adventurers' Guild hall, Ashbridge | 80/60 | 10.3 s |
| 13 | I leave the Guild hall and follow the old quarry track toward the turnip farm to scout for the stag. | Erzähler | open_run_duration | Travel to the stag contract area | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 15.4 s |
| 14 | "Three nights running, aye. I'll scout the fence line and gorse edge before dark, then wait for it where the tracks are freshest." I ask the… | Erzähler | open_run_duration | Scout the stag's approach path and question the farmer | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 17.5 s |
| 15 | I find a spot with a clear view of the broken palings and downwind of the gap, then settle in to wait for dusk. | Erzähler | open_run_duration | Ambush the stag at the broken fence gap | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 10.4 s |
| 16 | I stay absolutely still behind the earth ridge with my dagger ready, waiting for it to step through the broken palings before I move. | Erzähler | open_run_duration | Ambush the stag at the gap | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 11.4 s |
| 17 | I rise from behind the earth ridge and rush the stag while it feeds, striking with my dagger at its flank from behind. | Erzähler | open_run_duration | Ambush attack on the feeding stag | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 18.8 s |
| 18 | I call back to the farmer: "It's me, Alaric from the Guild — the stag came through and bolted for the gorse. I'll keep after it. Those palin… | Erzähler | open_run_duration | Reassure the farmer and report the failed ambush | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 17.6 s |
| 19 | I pick up the broken paling from the gap, then ask the farmer: "If I sit out for first light, may I shelter by your barn and borrow a lanter… | Erzähler | open_run_duration | Take paling and arrange lodging and light | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 22.2 s |
| 20 | I take the lantern and thank him, then set out to circle the field side of the gorse, keeping well clear of the quarry workings, scanning fo… | Erzähler | open_run_duration | Scout the gorse edge with the loaned lantern before holing up at the barn | the turnip fields by the old quarry track outside Ashbridge | 80/60 | 17.1 s |
| 21 | I give up the dark search, return to the barn, shut the lower half-door against foxes, and sleep in the straw until first light. | Erzähler | open_run_duration | Rest at the barn and hunt the stag at dawn as the farmer advised | barn by the turnip fields | 80/60 | 14.1 s |
| 22 | I settle into the straw and sleep until first light. | Erzähler | open_run_duration | Sleep at the barn | barn by the turnip fields | 85/60 | 16.2 s |
| 23 | I take the gnawed sheep's head, then go to the farmer's house to return the lantern: "Your lantern back, with thanks — and fresh wolf sign i… | Erzähler | open_run_duration | Take wolf sign as proof and return the loaned lantern at sunup | barn by the turnip fields | 85/60 | 14.1 s |
| 24 | "Eight years gone, and now it eats at your gate. I'll carry this sign to the Guild — a wolf's worth a bounty, and worth more than my stag. W… | Erzähler | open_run_duration | Talk with the farmer about the wolf, plan to report it at the Guild | barn by the turnip fields | 85/60 | 17.2 s |
| 25 | I sling the sheep's head by its horns and walk the hour along the field edge to Ashbridge, heading for the Guild hall to report the wolf sig… | Erzähler | open_run_duration | Carry wolf proof to the Guild | Adventurers' Guild hall, Ashbridge | 85/60 | 12.8 s |
| 26 | "It's wolf sign from the farmer's gateway — jaw and teeth whole. Eight years since one was seen hereabouts. Is there a bounty on wolves, and… | Erzähler | open_run_duration | Ask the clerk about the wolf bounty | Adventurers' Guild hall, Ashbridge | 85/60 | 43.1 s |
| 27 | I go to the board and read the five new notices, looking for anything about a wolf — or anything else a novice can take. | Erzähler | open_run_duration | Read the Guild board | Adventurers' Guild hall, Ashbridge | 85/60 | 15.5 s |
| 28 | I take the wolf slip to the clerk: "I'll take Cull the Gorse-Pack Wolves — the sign's already mine. And while I'm out that way, the Willow F… | Erzähler | open_run_duration | Accept the wolf contract and possibly the Willow Ford errand | Adventurers' Guild hall, Ashbridge | 85/60 | 10.1 s |
| 29 | I tuck both slips away and set out along the roadside verge toward the gorse thickets, keeping my eyes on the ground for wolf tracks. | Erzähler | open_run_duration | Travel to the gorse verges to hunt the wolf contract | the gorse thickets along the public roadside verge outside Ashbridge | 85/60 | 17.0 s |
| 30 | I scout the thicket edge first, circling along the bank to look for side trails and whether the tracks come out anywhere else before going i… | Erzähler | open_run_duration | Scout the gorse thickets before entering | the gorse thickets along the public roadside verge outside Ashbridge | 85/60 | 13.4 s |
| 31 | I nock an arrow and slip into the run tunnel after the wolf, moving quietly, since going in low and narrow evens the odds for a small fighte… | Erzähler | open_run_duration | Enter the gorse run and hunt the wolves | run tunnel through the gorse down to the riverbank shingle | 85/60 | 13.2 s |
| 32 | I hold steady on my knee, breathe out slow, and loose the arrow at the wolf's chest. | Erzähler | open_run_duration | Shoot the wolf at thirty paces | run tunnel through the gorse down to the riverbank shingle | 85/60 | 13.5 s |
| 33 | I slip out onto the shingle and follow the wolf's tracks along the river's edge at a slow walk, keeping the wind in my face and my arrow noc… | Erzähler | open_run_duration | Track the wolf along the riverbank | run tunnel through the gorse down to the riverbank shingle | 85/60 | 17.3 s |
| 34 | I wait for the wind, nock a second arrow, and loose at the sentry wolf on the shingle before it can raise the alarm. | Erzähler | open_run_duration | Ambush the pack, starting with the sentry at long range | run tunnel through the gorse down to the riverbank shingle | 85/60 | 13.2 s |
| 35 | I back away from the gap and ghost through the gorse cover toward the hollow, closing on the feeding wolves from downwind, ready to loose on… | Erzähler | open_run_duration | Close to SHORT/ENGAGED range on the feeding wolves while they're distracted | run tunnel through the gorse down to the riverbank shingle | 85/60 | 10.8 s |
| 36 | I draw fully and put my arrow into the nearer feeding wolf's flank, downwind, before they can scatter. | Engine (Menü/Rückfrage) | open_run_duration | Shoot the closer feeding wolf from cover at bow range | run tunnel through the gorse down to the riverbank shingle | 85/60 | 5.3 s |
| 37 | I draw fully and put my arrow into Wolf B, the nearer feeding wolf. | Erzähler | open_run_duration | Shoot the closer feeding wolf from cover at bow range | run tunnel through the gorse down to the riverbank shingle | 85/60 | 10.5 s |
| 38 | I slip out of the gorse and move low across the bare ground, closing to ENGAGED range on Wolf C, the closer one at the carcass. | Erzähler | open_run_duration | Close to ENGAGED range before shooting | run tunnel through the gorse down to the riverbank shingle | 85/60 | 14.0 s |
| 39 | I put my arrow into Wolf C at short range before it can close the last of the gap. | Erzähler | open_run_duration | Attack the nearest wolf | run tunnel through the gorse down to the riverbank shingle | 85/60 | 13.0 s |
| 40 | I turn and put my arrow into Wolf A at engaged range. | Erzähler | open_run_duration | Attack the wolf now within Basic Attack range | run tunnel through the gorse down to the riverbank shingle | 47/60 | 15.0 s |
| 41 | I finish Wolf A with a Basic Attack before it can bite again. | Erzähler | open_run_duration | Drop the wounded wolf first | run tunnel through the gorse down to the riverbank shingle | 35/60 | 10.8 s |
| 42 | I drive my dagger in a Razor Cut at Wolf B, the one gripping my leg. | Erzähler | open_run_duration | Kill the closest wolf with the stronger attack | run tunnel through the gorse down to the riverbank shingle | 29/60 | 18.3 s |
| 43 | I finish Wolf C with a Razor Cut before it can bite again. | Erzähler | open_run_duration | Drop the last wolf | run tunnel through the gorse down to the riverbank shingle | 29/60 | 10.0 s |
| 44 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend level-up stat points on survivability | run tunnel through the gorse down to the riverbank shingle | 29/60 | 3.6 s |
| 45 | I collect the three pelts and seven fangs, take the gorse tunnel back up to the road, and head for the Adventurers' Guild hall in Duskreach … | Erzähler | open_run_duration | Turn in the completed wolf contract at the Guild | Adventurers' Guild hall, Ashbridge | 29/64 | 15.5 s |
| 46 | #assign VIT 3 WIL 2 | System (Befehl) | open_run_duration | Spend the new level's stat points on survivability | Adventurers' Guild hall, Ashbridge | 29/64 | 3.0 s |
| 47 | I tell the clerk the wolves are done and the Guild paid me, then ask about the wolf-sign rumor and what novice contracts are on the board. | Erzähler | open_run_duration | Find the next contract after turn-in | Adventurers' Guild hall, Ashbridge | 29/64 | 20.3 s |
| 48 | I tell the clerk I'll take the Millrace Pond Water Serpent contract and ask her to mark it active for me. | Erzähler | open_run_duration | Accept the next contract | Adventurers' Guild hall, Ashbridge | 29/64 | 16.5 s |
| 49 | I leave the Guild hall and head for Willow Ford to check the ford first, since the pond swim can wait until I'm in better shape. | Erzähler | open_run_duration | Complete the ford check on the way to the serpent pond | Willow Ford | 29/68 | 17.1 s |
| 50 | The ford check looks done — I cross on foot anyway to be sure, then head back to the Guild hall in Duskreach to turn in the Ford check contr… | Erzähler | open_run_duration | Confirm the ford and turn in the completed contract | Adventurers' Guild hall, Ashbridge | 29/71 | 16.6 s |
| 51 | I ask the clerk to mark the Cowling Stag contract active and tell her I'm off to deal with the stag before dark. | Erzähler | open_run_duration | Activate the stag contract next | the turnip fields by the old quarry track outside Ashbridge | 29/75 | 23.8 s |
| 52 | I follow the freshest cloven tracks toward the thickets on the near rise, keeping low and quiet, scouting for the stag before it spots me. | Erzähler | open_run_duration | Track the Cowling Stag in the turnip fields | the turnip fields by the old quarry track outside Ashbridge | 29/75 | 25.3 s |
| 53 | I creep closer downwind to striking range, then drive my dagger into the stag's neck. | Erzähler | open_run_duration | Ambush and kill the Cowling Stag | the turnip fields by the old quarry track outside Ashbridge | 29/75 | 13.5 s |
| 54 | I raise a hand to the farmer watching from the byre, then check the quest panel. | Erzähler | open_run_duration | Confirm the stag contract goal recorded | the turnip fields by the old quarry track outside Ashbridge | 29/75 | 18.1 s |
| 55 | "Pack, please — help me bleed and dress it, and I'll haul it back to Ashbridge before dark." | Erzähler | open_run_duration | Dress the kill and pack it out with the farmer's help | Ashbridge | 29/76 | 23.4 s |
| 56 | I drag the wrapped stag the last few streets to the Guild hall and ask the clerk to process the completed Cowling Stag contract. | Erzähler | open_run_duration | Turn in the stag contract at the Ashbridge Guild hall | Adventurers' Guild hall, Ashbridge | 29/76 | 18.4 s |
| 57 | "Then the right stag is still out there. Where do folk say it's been seen — the far rise, the millrace, anywhere but where I killed that one… | Erzähler | open_run_duration | Find where the real contract stag is | Adventurers' Guild hall, Ashbridge | 29/76 | 14.3 s |
| 58 | "Fair enough — before I chase a second beast, is there a buyer in town for a dressed stag like this, hide and meat? I'd rather not drag it h… | Erzähler | open_run_duration | Sell the non-contract stag carcass in Ashbridge | Adventurers' Guild hall, Ashbridge | 29/76 | 13.9 s |
| 59 | I shoulder the drag-rope again and head down the hill with the carcass to the shambles past the well, offering the dressed stag whole to whi… | Erzähler | open_run_duration | Sell the carcass whole at the shambles, then hunt the real stag before dusk | the shambles past the well, Ashbridge | 29/76 | 22.5 s |
| 60 | "We meet at eighteen — and your boy walks the barrow back with it, so it's off my rope before the lamplighter comes round." | Erzähler | open_run_duration | Haggle the whole-carcass sale to Speller | the shambles past the well, Ashbridge | 29/76 | 19.5 s |
| 61 | I shake Speller's wrist-to-wrist grip. "Done — eighteen, hide on, coin counted plain." I wait for the eighteen gold on the table before lett… | Erzähler | open_run_duration | Close the carcass sale with Speller for 18 gold with Tam hauling it on the barrow | the shambles past the well, Ashbridge | 29/76 | 17.4 s |
| 62 | "There's no slip — the Guild clerk wouldn't close the seal on it, says it's not the contract beast. It fell on the moor off the ford road; I… | Erzähler | open_run_duration | Answer Speller's question honestly so the eighteen-gold sale closes | the shambles past the well, Ashbridge | 29/76 | 21.3 s |
| 63 | I sweep the eighteen coins into my purse, then nod for Tam to walk the empty barrow back to the shambles for his father. "Deer's yours, Spel… | Erzähler | open_run_duration | Close the sale and head out for the real contract stag before dusk | west gate of Ashbridge | 29/76 | 33.8 s |
| 64 | I approach the guard at the arch. "Evening. Road west to the moor beyond the ford — open and safe to walk at this hour?" | Erzähler | open_run_duration | Head out the west gate toward the moor to hunt the real contract stag before dark | west gate of Ashbridge | 29/76 | 14.4 s |
| 65 | "Over the ford, and back tonight if the stag takes me quick — and if not, I'd sooner sleep out and come in at the horn in the morning than h… | Erzähler | open_run_duration | Ask the guard whether to hunt the moor before dark or wait for dawn | west gate of Ashbridge | 29/76 | 11.9 s |
| 66 | I take the guard's advice: I walk through the west gate and make my way to the ford side to sleep rough there until first light. | Erzähler | open_run_duration | Camp by the ford and hunt the stag at dawn | Willow Ford | 125/76 | 20.0 s |
| 67 | I cross the ford and start up the moor, working slowly and looking for fresh deer sign as the mist burns off. | Erzähler | open_run_duration | Hunt the contract stag at dawn | the moor beyond the ford at Willow Ford | 125/76 | 49.2 s |
| 68 | Using the dip's swell to break my outline, I stalk downwind to close inside sixty yards, then loose an arrow at the stag with the head (Red … |  | open_run_duration | Stalk close and shoot the contract stag | the moor beyond the ford at Willow Ford | 125/76 | 8.5 s |
| 69 | I stalk closer using the dip for cover, then shoot Red Deer C, the stag. | Erzähler | open_run_duration | Retry the refused stalking shot in simpler wording | the moor beyond the ford at Willow Ford | 125/76 | 18.1 s |
| 70 | I aim at the stag's chest and loose the arrow at Red Deer C. | Erzähler | open_run_duration | Shoot the contract stag at twenty yards | the moor beyond the ford at Willow Ford | 125/76 | 19.8 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 4 (notiert vor Zug 5): One ENGINE RESULT line was garbled ('Warenangebot (1)') but the registration purchase was confirmed; continuing.
- zu Zug 10 (notiert vor Zug 11): Payout confirmed: 80 gold. HUD lists Serra present in the hall, and the Warenangebot label appears again garbled/unexplained.
- zu Zug 17 (notiert vor Zug 18): Combat refused: stag was at MEDIUM distance out of Basic Attack range; needed movement declared into range first.
- zu Zug 19 (notiert vor Zug 20): Lantern confirmed as a loan on condition; stag currently unaware and at MEDIUM — a range issue last time, so scouting rather than attacking.
- zu Zug 20 (notiert vor Zug 21): Overreach note: my paling pickup last turn was not applied — it leaned at the head-fence post. Search for tracks failed; stag still unaware at MEDIUM.
- zu Zug 23 (notiert vor Zug 24): Lantern return accepted by the farmer; the earlier 'give' refusal seems resolved by his taking it.
- zu Zug 25 (notiert vor Zug 26): Lantern return was actually accepted by the farmer last turn; the give refusal was a narration glitch.
- zu Zug 28 (notiert vor Zug 29): Both contracts confirmed ACTIVE in HUD; Willow Ford is a separate half-morning walk, so I do wolves first.
- zu Zug 34 (notiert vor Zug 35): Basic Attack only reaches ENGAGED, so I must move close before shooting; sentry is aware but the two feeders are only suspicious.
- zu Zug 37 (notiert vor Zug 38): Narrator described the hollow as ~20 paces (LONG), matching the engine's refusal of the shot.
- zu Zug 38 (notiert vor Zug 39): HUD lists Wolf A as ENGAGED, but the engine only moved Wolf C MEDIUM→SHORT; trusting the engine result.
- zu Zug 39 (notiert vor Zug 40): HUD shows Wolf A as ENGAGED and aware, though narration placed the sentry behind the hollow; trusting the engine's ranges.
- zu Zug 41 (notiert vor Zug 42): Wolf C was defeated narratively last turn but HUD shows it still at 23 HP; trusting the engine panel.
- zu Zug 46 (notiert vor Zug 47): Narrator replayed the turn-in scene even though the engine already recorded payment and completion; trusting the engine result (150 gold). Level-up points remain unspent — free points show 5 both before and after.
- zu Zug 50 (notiert vor Zug 51): Guild hall is in Ashbridge (Duskreach seems to be the clerk's name or district), not as previously noted.
- zu Zug 53 (notiert vor Zug 54): Engine logged the kill and XP, but the quest still reads 0/1 defeated — checking the quest panel once before travelling back.
- zu Zug 56 (notiert vor Zug 57): The animal I killed and field-dressed was not the contract stag; the quest still reads 0/1 and the clerk cannot close the seal on it. The hide and carcass are mine.
- zu Zug 57 (notiert vor Zug 58): Traveler announced the ford road open while shaking off rain, though it isn't raining.
- zu Zug 58 (notiert vor Zug 59): Clerk confirms the killed stag is not the contract beast; hide+meat worth ~20-25 gold if haggled well.
- zu Zug 60 (notiert vor Zug 61): Two WORLD TAKEOVER INCOMPLETE warnings appeared; engine results of both turns still stand.
- zu Zug 61 (notiert vor Zug 62): Speller is holding the sale until he knows the stag's provenance; no payment yet.
- zu Zug 62 (notiert vor Zug 63): WORLD TAKEOVER INCOMPLETE warnings keep appearing but engine results still stand.
- zu Zug 63 (notiert vor Zug 64): Sale closed for eighteen gold; clerk's refusal to seal was plain caution, not provenance trouble.
- zu Zug 66 (notiert vor Zug 67): Fully rested: HP 125/125, STA 100/100. The turnip-field predator near the quarry is a separate open lead I've left unexplored.
- zu Zug 67 (notiert vor Zug 68): Three deer: two hinds plus the stag at the gorse edge; wind in my favour, open heather with the dip for cover.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t39 | 40 | 3 | – | nein | 3 | gewonnen, 300 XP |
| enc.t50 | 53 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cowling Stag Trampling the Turnip Rows** — active (Zug 12)
  - Aufgabe: Kill 1 one young stag that has been trampling the turnip rows at night at the turnip fields by the old quarry track outside Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 one young stag that has been trampling the turnip rows at night killed at the turnip fields by the old quarry track outside Ashbridge.
- **Cull the Verge Wolves** — expired (Zug 26)
  - Aufgabe: Kill 4 wolves from the pack denning in the gorse thickets that have pulled down two sheep at the gorse thickets along the public roadside verge outside Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves from the pack denning in the gorse thickets that have pulled down two sheep killed at the gorse thickets along the public roadside verge outside Ashbridge.
- **Water Serpents at the Millrace** — expired (Zug 26)
  - Aufgabe: Kill 2 water serpents coiled among the millrace stones, biting at the paddles and frightening the fishers at the millrace pond below the Ashbridge watermill. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 water serpents coiled among the millrace stones, biting at the paddles and frightening the fishers killed at the millrace pond below the Ashbridge watermill.
- **Clear Mossback Warrens, Level 1** — expired (Zug 26), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **Grandmother's Knife at Willow Ford** — active (Zug 6) → completed (Zug 10)
  - Aufgabe: Serra left her grandmother's bone-handled washing knife on the stepping stones at Willow Ford when a wolf howl sent her running home; she wants the knife found at the ford and brought back to the Guild hall for her.
  - Endzustand: Serra's bone-handled washing knife has been recovered from Willow Ford and returned to her at the Adventurers' Guild hall.
- **Cull the Gorse-Pack Wolves** — active (Zug 28) → completed (Zug 45)
  - Aufgabe: Kill 3 wolves at the gorse thickets along the public roadside verge outside Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 wolves killed at the gorse thickets along the public roadside verge outside Ashbridge.
- **Rid the Millrace Pond of the Water Serpent** — active (Zug 48)
  - Aufgabe: Kill 1 water serpent at the millrace pond below the Ashbridge watermill. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 water serpent killed at the millrace pond below the Ashbridge watermill.
- **Check the Ford at Willow Ford** — active (Zug 28) → completed (Zug 50), READY
  - Aufgabe: After the week's storms the ferry household has heard nothing from the crossing and no cart has come through. Someone is to go out to Willow Ford and see the crossing with their own eyes.
  - Endzustand: Willow Ford has been visited and the Guild has word of the crossing as it actually stands.

## Auffälligkeiten

- Zug 23, Nachricht 45 (planner_repaired): the planner's first answer needed a repair
- Zug 38, Nachricht 75 (planner_repaired): the planner's first answer needed a repair
- Zug 51, Nachricht 101 (planner_repaired): the planner's first answer needed a repair
- Zug 53, Nachricht 105 (planner_repaired): the planner's first answer needed a repair
- Zug 61, Nachricht 121 (planner_repaired): the planner's first answer needed a repair
- Zug 68, Nachricht 135 (planner_failed): the planner failed: commands[1] (use_skill): optional targets is a nonempty list of present actor ids intentionally attacked by one area skill; A quiet movement is not a free hide/move/attack or skill combination. Clarif
- Zug 68, Nachricht 135 (planner_repaired): the planner's first answer needed a repair
- Spieler: 31× keine gültige JSON-Entscheidung (Züge 4, 7, 8, 9, 10, 14, 16, 17, 19, 23, 25, 26, 27, 30, 33, 35, 36, 38, 45, 49, 50, 51, 52, 53, 55, 56, 57, 59, 60, 70, 71)
- Einrichtung: reload restored test chat "Avereth Live 20261210-031219Z-nt_p2_rogue" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 8, time_authority 1, engine_owned_fact 3, world_rule 5, regard_evidence 3, pc_inventory 5, thread_change 1, guild_canon 3, attack_commitment 2, ambient 2, quest_count 3, object 1, engine_booked 1, anchor_first_contact 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 31/71 Erstantworten ungültig (43.7 %); 31 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 72 | 6 | 1.6 s | 4.2 s | 15224 | 12800 | 124 | 49 | stop 72 | 0 |
| board | 3 | 1 | 18.5 s | 23.8 s | 3524 | 2944 | 1493 | 233 | stop 3 | 0 |
| narrator | 65 | 0 | 4.8 s | 8.5 s | 13340 | 6400 | 485 | 89 | stop 65 | 1 |
| extract | 64 | 0 | 3.9 s | 8.1 s | 11730 | 8960 | 305 | 149 | stop 64 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 25:06 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.0 s) | 0:29 min |
| 70 Züge, Spiel (Senden bis HUD nach der Extraktion) | 18:42 min — Median 14.8 s, p90 23.4 s, max 49.2 s |
| 70 Züge, Spieler-Entscheidung | 2:18 min — Median 1.6 s, 32 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:10 min / 0:53 min / 6:07 min / 4:47 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 18.0 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 12:00 min, 80 Züge ≈ 24:01 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spiel | 67 | – | 49.2 s | 14.8 s |
| Provider plan | 67 | 194 | 34.0 s | 1.6 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach **verändert: /tmp/avereth-st-sandbox/SillyTavern/data/default-user/settings.json (time changed), /tmp/avereth-st-sandbox/SillyTavern/data/default-user/OpenAI Settings/Avereth Narrator V4.json (time changed), /tmp/avereth-st-sandbox/SillyTavern/data/default-user/characters/Avereth V4.png (content changed), /tmp/avereth-st-sandbox/SillyTavern/data/default-user/worlds/Avereth World Lore v0.15.json (time changed)**.
- Profilordner insgesamt (386 Dateien, Größe und Zeit): **Unterschiede**: 59 neu, 23 entfernt, 164 geändert (/tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032615.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032626.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032636.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032646.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032656.jsonl, /tmp/avereth-st-sandbox/SillyTavern/data/default-user/backups/chat_avereth_v4_20261210-032708.j…). Lief dein eigenes SillyTavern parallel? Der Runner schreibt dort nie.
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
