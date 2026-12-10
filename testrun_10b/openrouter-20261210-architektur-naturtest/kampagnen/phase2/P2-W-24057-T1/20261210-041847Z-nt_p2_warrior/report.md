# Avereth Live-Test 20261210-041847Z-nt_p2_warrior

## Kurzfassung

- **Ergebnis:** abgebrochen: Fehler im Runner — player failure: provider rejected the request (HTTP 402: budget guard refused the call (turn boundary: 0.0302 USD left for run P2-W-24057-T1 (experiment or share), below the turn reserve 0.03: no new turn)). No retry sent.
- **Etappen:** 1/2 Pflicht erreicht
- **Offen:** open_run_duration (nicht erreicht)
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_warrior („Naturtest Phase 2: free campaign (Warrior)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a straightforward fighter who likes clear jobs, fair pay and good gear.
- **Züge:** 80 · **Dauer:** 34:19 min · **LLM-Aufrufe der Engine/des Erzählers:** 220
- **Beobachtete Abdeckung:** 7 unterschiedliche gebuchte Reiseziele · 8 Kämpfe · 1 Verkäufe (3 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 2 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 4
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | d75211cebfd5 (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8171, Start 11.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/P2-W-24057-T1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/P2-W-24057-T1/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-041847Z-nt_p2_warrior“, Seed 24057 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 4 | 7 |  |
| open_run_duration | ja | – |  |  |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | #create Warrior | System (Befehl) | creation_complete | Choose Warrior class | public roadside verge outside Ashbridge | 80/60 | 2.8 s |
| 2 | #help | System (Befehl) | creation_complete | Find the correct creation command | public roadside verge outside Ashbridge | 80/60 | 2.7 s |
| 3 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Select the Warrior class in the creation menu | public roadside verge outside Ashbridge | 80/60 | 2.7 s |
| 4 | I choose Heavy Slash and Guard. | Engine (Menü/Rückfrage) | creation_complete | Complete Warrior creation with two starter skills | public roadside verge outside Ashbridge | 85/60 | 2.4 s |
| 5 | I head to the Adventurers' Guild in town to register as a new adventurer. | Erzähler | open_run_duration | Travel to the Guild and register | Adventurers' Guild hall, Ashbridge | 85/60 | 24.5 s |
| 6 | I pay the clerk twenty gold, touch the measuring stone, and register as a new adventurer. | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Ashbridge | 85/60 | 18.2 s |
| 7 | I pick up my Novice plate and walk over to the board, reading all five notices to see what contracts are available. | Erzähler | open_run_duration | Read the Novice contract board | Adventurers' Guild hall, Ashbridge | 85/60 | 15.2 s |
| 8 | I take the Miller's Slough serpent contract off the board and accept it with the clerk, asking him for directions to the reed beds. | Erzähler | open_run_duration | Take the easiest Novice contract and get directions | Adventurers' Guild hall, Ashbridge | 85/60 | 10.2 s |
| 9 | I answer the broom-boy on my way out: "Yes, solo — that's the point of the job." Then I head out the south gate and follow the river road to… | Erzähler | open_run_duration | Travel to Miller's Slough for the serpent contract | Adventurers' Guild hall, Ashbridge | 85/60 | 11.7 s |
| 10 | I cross the second ford and follow the cart track along the old mill race until I reach the reed beds, then ask for Renn. | Erzähler | open_run_duration | Reach Miller's Slough and find Renn | the reed beds of Miller's Slough, where the dye workers cut reeds | 85/60 | 10.6 s |
| 11 | "I'm the Guild serpent contract," I tell Renn. "Where have the serpents been seen lately?" | Erzähler | open_run_duration | Get serpent sighting details from Renn | the reed beds of Miller's Slough, where the dye workers cut reeds | 85/60 | 11.6 s |
| 12 | I thank Renn and head out along the cut squares toward the third cut, watching for the sunken punt and keeping my ears open if the reeds go … | Erzähler |  | Hunt the big serpent at the third cut | the reed beds of Miller's Slough, where the dye workers cut reeds | 85/60 | 12.9 s |
| 13 | I draw my sword at the edge of the firm ground and wait quietly at the drag-mark, letting the wheel-less silence do the trick — if the reeds… | Erzähler | open_run_duration | Ambush the big serpent at the third cut | the reed beds of Miller's Slough, where the dye workers cut reeds | 85/60 | 12.4 s |
| 14 | I cut down hard at the serpent's head as it strikes. | Erzähler | open_run_duration | Fight the serpent at the third cut | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 9.8 s |
| 15 | I wipe my blade on the reeds and gather the skin and fangs, then head back along the cut squares toward Renn to tell her the big serpent is … | Erzähler | open_run_duration | Report the serpent kill to Renn | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 14.0 s |
| 16 | "Aye, a scrape — the beast got the worse end," I say. "Tretch can salt the skin, thank you." | Erzähler | open_run_duration | Report success and have the skin salted | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 10.9 s |
| 17 | "Blackgate Guild, aye — I'll head back and get the paper marked proper," I say. "I'll come back for the skin in two days, Tretch. Renn, good… | Erzähler | open_run_duration | Return to Blackgate to turn in the serpent contract at the Guild | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 22.2 s |
| 18 | I walk the road to Blackgate and head to the Adventurers' Guild hall to turn in the serpent contract. | Erzähler | open_run_duration | Turn in the serpent contract at the Guild | Adventurers' Guild hall, Ashbridge | 84/60 | 11.4 s |
| 19 | "How does the seal get marked, then?" I ask. "The serpent's dead — who sets the outcome?" | Erzähler | open_run_duration | Learn how to mark the contract as READY for turn-in | Adventurers' Guild hall, Ashbridge | 84/60 | 10.1 s |
| 20 | I take the road back to Miller's Slough to find Renn and ask her to send word of the serpent kill up to the Guild. | Erzähler | open_run_duration | Get an independent report so the seal marks the contract READY | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 25.4 s |
| 21 | "Only thanks, Renn. I'll be back for the skin when Tretch has it cured," I say, and leave the cutters to their reeds. | Erzähler | open_run_duration | Let the report travel; wait for the seal to mark, meanwhile use the time in the slough or … | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 17.4 s |
| 22 | "Small, is it? Keep back — I'll see what's in the basket before my sword comes out," I say, and peer into her cutting basket, ready to flick… | Erzähler | open_run_duration | Help the cutter by fishing the small creature out of her basket | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 12.9 s |
| 23 | "Stay back — I'll take it now it's out in the open." I keep my eyes on the young serpent's circle under the planks and ready my blade to str… | Erzähler | open_run_duration | Fight the young reed serpent at the walkway | the reed beds of Miller's Slough, where the dye workers cut reeds | 84/60 | 8.5 s |
| 24 | I bring the blade down on the basking serpent while it is within reach. | Erzähler | open_run_duration | Kill the young reed serpent at the walkway | the reed beds of Miller's Slough, where the dye workers cut reeds | 83/60 | 14.0 s |
| 25 | I take the young reed serpent's body, then follow her up the walkway and ask her plain: "Name your price for ridding your baskets of that th… | Erzähler | open_run_duration | Collect loot and ask the reed cutter plainly for payment | the reed beds of Miller's Slough, where the dye workers cut reeds | 83/60 | 23.5 s |
| 26 | "Two gold it is — after we settle her," I say, drawing my blade as the mother serpent holds at the planks. "Get inside and keep low." | Erzähler | open_run_duration | Accept her price conditionally and ready for the mother serpent's attack | the reed beds of Miller's Slough, where the dye workers cut reeds | 83/60 | 13.2 s |
| 27 | I step inside and hold out my hand: "Two gold, as agreed — and thank you for the use of your rack." | Erzähler | open_run_duration | Collect the two gold payment from the reed cutter | the old reed cutter's low hut on stilts at the walkway's end | 83/60 | 13.7 s |
| 28 | I carry the young serpent to the rack past the dye vats and skin it, salting the hide dry in the crock as she said. | Erzähler | open_run_duration | Skin and salt the young serpent pelt at her rack | the old reed cutter's low hut on stilts at the walkway's end | 83/60 | 15.8 s |
| 29 | I come back in, wiping my hands: "The great one's worth a hide too — may I lay her on the rack and skin her before the light goes?" | Erzähler | open_run_duration | Harvest the mother serpent's pelt and fangs | the old reed cutter's low hut on stilts at the walkway's end | 83/60 | 11.5 s |
| 30 | I grab the hauling rope and rig the block to haul the mother serpent up off the gate onto the rack, then skin her and salt the hide before t… | Erzähler | open_run_duration | Harvest the mother serpent's hide and fangs | the old reed cutter's low hut on stilts at the walkway's end | 83/60 | 13.6 s |
| 31 | I thank the old woman and head back toward Ashbridge to turn in the serpent contract at the Guild before dark. | Erzähler | open_run_duration | Travel back to the Guild and turn in the serpent cull contract | Adventurers' Guild hall, Ashbridge | 83/60 | 14.2 s |
| 32 | "Dag's report and the cutters themselves saw her laid out — she was killed right at the dye workers' cutting beds. But if your ledger wants … | Erzähler | open_run_duration | Challenge the count and promise a bed-bed serpent, but wrap up for the evening | Adventurers' Guild hall, Ashbridge | 83/60 | 12.7 s |
| 33 | I ask the clerk where a walker can get a hot meal and a bed for the night in Ashbridge. | Erzähler | open_run_duration | Find lodging and food for the evening | Adventurers' Guild hall, Ashbridge | 83/60 | 12.4 s |
| 34 | I tell the boy, "Dag's telling is near enough — the big one's head was nearer a punt than a gate-post, and I've her hide slung here. But the… | Erzähler | open_run_duration | Lodging, food and rest at the Broken Spear before hunting a beds serpent tomorrow | Broken Spear inn | 83/60 | 15.6 s |
| 35 | I tell Wenna, "Eight the lot, bath and all — Guild's paying me square soon enough." I hand her the eight gold for the room, bath, stew and b… | Erzähler | open_run_duration | Accept Wenna's confirmed 8-gold offer for room, bath, stew and breakfast | Broken Spear inn | 83/60 | 12.6 s |
| 36 | I eat the last of the bread, take the bath, and sleep until morning in my room at the Broken Spear. | Erzähler | open_run_duration | Rest overnight before returning to the Guild with the serpent contract | Broken Spear inn | 90/60 | 16.1 s |
| 37 | I eat the breakfast Wenna set out, then head to the Guild hall to settle the serpent contract — if the clerk still balks at the count, I'll … | Erzähler | open_run_duration | Turn in the serpent cull contract at the Guild | Adventurers' Guild hall, Ashbridge | 90/60 | 29.4 s |
| 38 | I walk back to the reed beds of Miller's Slough and, on arrival, go to the walkway over the brown channel where the cutter asked me to get t… | Erzähler | open_run_duration | Return to the reed beds and answer the cutter's request, aiming for a beds serpent kill to… | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 18.2 s |
| 39 | I tip the cutter's basket carefully over the walkway planks and deal with the small slippery thing when it shows itself — if it's a serpent … | Erzähler | open_run_duration | Empty the basket and cull the small serpent to satisfy the contract count | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 24.1 s |
| 40 | I leave the walkway and work out toward the dead snags along the bank, keeping out of the serpents' line of sight — I want to reach the flat… | Engine (Menü/Rückfrage) | open_run_duration | Hunt the basking beds serpents at the flat stones | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 13.3 s |
| 41 | I strike the closest basking serpent with my sword. | Engine (Menü/Rückfrage) | open_run_duration | Ambush attack on the basking serpent | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 5.8 s |
| 42 | I creep closer along the bank toward the basking serpents on the flat stones and strike the nearest one lying still with my sword. | Engine (Menü/Rückfrage) | open_run_duration | Attack the basking serpent with a clearer target naming | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 11.9 s |
| 43 | I strike now from here at the basking serpent by the dead snags, then chase it down if it dives. | Engine (Menü/Rückfrage) | open_run_duration | Attack the basking serpent from current position | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 5.5 s |
| 44 | I attack the Small Slippery Thing under the walkway with my sword. | Erzähler | open_run_duration | Kill the small serpent — the only valid target present — to fill the 0/1 contract count | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 12.6 s |
| 45 | I move to engage the nearest basking serpent on the flat stones past the dead snags, then attack it with my sword. | Erzähler | open_run_duration | Close to range and attack a basking serpent to fill the 0/1 cull count | the reed beds of Miller's Slough, where the dye workers cut reeds | 90/60 | 13.6 s |
| 46 | I strike Reed Serpent L with my sword as it closes on me. | Erzähler | open_run_duration | Fight the engaged serpents, starting with the nearest, to fill the 0/1 cull contract | the reed beds of Miller's Slough, where the dye workers cut reeds | 80/60 | 9.2 s |
| 47 | I finish Reed Serpent L with my sword before it can bite again. | Erzähler | open_run_duration | Kill the wounded serpent to fill the cull contract | the reed beds of Miller's Slough, where the dye workers cut reeds | 78/60 | 12.0 s |
| 48 | I strike Reed Serpent M with my sword, keeping both serpents in view. | Erzähler | open_run_duration | Kill the next serpent to fill the cull contract | the reed beds of Miller's Slough, where the dye workers cut reeds | 76/60 | 9.1 s |
| 49 | I finish the crippled Reed Serpent M with my sword. | Erzähler | open_run_duration | Kill the wounded serpent, then deal with N | the reed beds of Miller's Slough, where the dye workers cut reeds | 75/60 | 10.3 s |
| 50 | I strike Reed Serpent N with my sword. | Erzähler | open_run_duration | Kill the last serpent to fill the cull contract | the reed beds of Miller's Slough, where the dye workers cut reeds | 75/60 | 10.8 s |
| 51 | I climb her walkway and ask her plain: "Your three serpents are dead. What will you pay me for the trouble?" | Erzähler | open_run_duration | Ask the reed cutter plainly for the promised coin | the reed beds of Miller's Slough, where the dye workers cut reeds | 75/60 | 18.7 s |
| 52 | I draw my sword and step between the small slippery thing and the reed cutter. "I'll take this one too — stand back." | Erzähler |  | Kill the slippery thing to secure the cull contract | the reed beds of Miller's Slough, where the dye workers cut reeds | 75/60 | 14.3 s |
| 53 | I strike the small slippery thing with my sword. | Erzähler | open_run_duration | Kill the basket-snake to complete the cull | the reed beds of Miller's Slough, where the dye workers cut reeds | 75/60 | 10.5 s |
| 54 | I move into sword's reach of the small slippery thing and strike it with my sword. | Erzähler | open_run_duration | Close to ENGAGED and kill the basket-snake for the cull | the reed beds of Miller's Slough, where the dye workers cut reeds | 74/60 | 16.3 s |
| 55 | I check the contract status with #quests. | Erzähler | open_run_duration | Verify the cull count before selling or leaving | the reed beds of Miller's Slough, where the dye workers cut reeds | 74/60 | 9.3 s |
| 56 | I ask Renn plainly: "The slip won't wake — is it the big one past the snags that counts, or is something still out there?" | Erzähler | open_run_duration | Learn why the cull seal stays dull | the reed beds of Miller's Slough, where the dye workers cut reeds | 74/60 | 18.1 s |
| 57 | I push out toward the middle channel where the heavy push of water came from, sword drawn, and watch the tall reeds for the hidden serpent. | Erzähler | open_run_duration | Hunt the unseen serpent that the cull seal wants | the reed beds of Miller's Slough, where the dye workers cut reeds | 74/60 | 17.0 s |
| 58 | I hold my ground in the channel and strike the serpent the moment it comes fully out of the reeds. | Engine (Menü/Rückfrage) | open_run_duration | Engage and kill the hidden Reed Serpent O to satisfy the cull contract | the reed beds of Miller's Slough, where the dye workers cut reeds | 74/60 | 4.6 s |
| 59 | I use Basic Attack: I hold my ground in the channel and strike the serpent with my sword the moment it comes fully out of the reeds. | Erzähler | open_run_duration | Kill Reed Serpent O with a basic attack to complete the cull | the reed beds of Miller's Slough, where the dye workers cut reeds | 64/60 | 17.4 s |
| 60 | I finish the wounded serpent with a Heavy Slash. | Erzähler |  | Kill Reed Serpent O for the cull | the reed beds of Miller's Slough, where the dye workers cut reeds | 64/60 | 12.1 s |
| 61 | I climb up onto the walkway to the old cutter, bleeding knee and all, and check the seal with #quests. | Erzähler | open_run_duration | Confirm the cull count and join the cutter | the reed beds of Miller's Slough, where the dye workers cut reeds | 64/60 | 16.9 s |
| 62 | I settle on the walkway, pull the boot off my bleeding knee, and ask the old cutter what she knows about how the Guild's seal counts its cul… | Erzähler | open_run_duration | Investigate why the seal stays grey and tend the knee | the reed beds of Miller's Slough, where the dye workers cut reeds | 64/60 | 15.6 s |
| 63 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend the 5 free stat points from Level 4 as a warrior | the reed beds of Miller's Slough, where the dye workers cut reeds | 64/60 | 3.6 s |
| 64 | I tell the old cutter I'll take the young serpent under her walkway myself, and ask her to point me to where it lurks. | Erzähler | open_run_duration | Hunt the F-rank young serpent to light the seal | the reed beds of Miller's Slough, where the dye workers cut reeds | 64/60 | 17.2 s |
| 65 | I follow Renn's advice along the firm north bank to the mudflat by the warm seep, keeping clear of the deep cut by the sunken punt, and look… | Erzähler | open_run_duration | Hunt the F-rank young serpent at the mudflat | the yearling mudflat past the dead snags | 64/60 | 12.4 s |
| 66 | I find a good hiding spot near the pressed reeds overlooking the flat, settle in with my blade ready, and wait to see if the yearlings come … | Erzähler | open_run_duration | Ambush the yearling serpents at the mudflat | the yearling mudflat past the dead snags | 64/60 | 17.9 s |
| 67 | I burst from the reeds and strike at the coiled yearling A with my longsword before it can reach the water. | Erzähler | open_run_duration | Attack yearling A to complete the cull | the yearling mudflat past the dead snags | 64/60 | 15.1 s |
| 68 | I charge across the soft mud after yearling A, closing to ENGAGED, and strike at it with my longsword before it reaches deep water. | Erzähler | open_run_duration | Close range and kill yearling A for the cull | the yearling mudflat past the dead snags | 64/60 | 17.3 s |
| 69 | I wade step by careful step through the soft mud toward yearling A, closing to ENGAGED, and strike at it with my longsword once I am in reac… | Engine (Menü/Rückfrage) | open_run_duration | Close to ENGAGED through the mud and kill yearling A | the yearling mudflat past the dead snags | 64/60 | 5.5 s |
| 70 | I back off to the firm bank edge, keep still with my sword ready, and wait to see if the yearling comes back out of the seep within reach. | Erzähler | open_run_duration | Wait for the yearling to close rather than fight the mud | the yearling mudflat past the dead snags | 64/60 | 18.0 s |
| 71 | I circle along the firm bank around the seep, looking for a dry crossing point so I can approach yearling B on the far mud within sword reac… | Erzähler | open_run_duration | Reach dry ground to engage yearling B | the yearling mudflat past the dead snags | 64/60 | 16.7 s |
| 72 | I strike down at the sleeping yearling B with my longsword, aiming for its head. | Erzähler | open_run_duration | Kill yearling B to complete the cull contract | the yearling mudflat past the dead snags | 64/60 | 13.0 s |
| 73 | I use Heavy Slash on yearling A before it can strike. | Erzähler | open_run_duration | Kill the last yearling with a Heavy Slash | the yearling mudflat past the dead snags | 64/60 | 47.3 s |
| 74 | I head up the slough toward the reed beds where the dye workers cut, looking for a full-grown serpent to fill the cull contract. | Erzähler | open_run_duration | Continue the serpent cull quest | the reed beds of Miller's Slough, where the dye workers cut reeds | 64/60 | 22.4 s |
| 75 | I follow the cutting sounds to the old reed cutter's shed and walkway, looking for her and that young reed serpent she mentioned. | Erzähler | open_run_duration | Find the old reed cutter; handle the serpent under her walkway | the old reed cutter's low hut on stilts at the walkway's end | 64/60 | 45.1 s |
| 76 | I show her the two yearling skins and three fangs. "You tell me what they're owed — and where that young serpent under your walkway is, I'll… | Erzähler | open_run_duration | Ask her price for loot and offer to take the serpent under her walkway | the old reed cutter's low hut on stilts at the walkway's end | 64/60 | 30.1 s |
| 77 | "Then it's yours at your price," I say, and hand her the two yearling skins and three fangs for the low offer she named. "The big one's alre… | Erzähler | open_run_duration | Sell the yearling loot to the reed cutter at her named price | the old reed cutter's low hut on stilts at the walkway's end | 64/60 | 234.8 s |
| 78 | "Three gold, said and yours," I agree, handing over the sale at her named price. | Erzähler | open_run_duration | Complete the loot sale to the reed cutter | the old reed cutter's low hut on stilts at the walkway's end | 64/60 | 34.2 s |
| 79 | I take a grip on my spear and tell her I'll deal with the yearlings from her boards where they show, watching the mud under the walkway for … | Erzähler | open_run_duration | Hunt the yearlings from her platform | the old reed cutter's low hut on stilts at the walkway's end | 64/60 | 74.7 s |
| 80 | I thrust my spear down through the gap between the planks, striking at the first yearling's head. | Erzähler | open_run_duration | Attack the yearling under the walkway | the old reed cutter's low hut on stilts at the walkway's end | 62/60 | 86.7 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 1 (notiert vor Zug 2): #create is not a valid command; need the actual menu syntax.
- zu Zug 2 (notiert vor Zug 3): #help lists no #create command; class choice seems to be made by plain declaration.
- zu Zug 3 (notiert vor Zug 4): Class selected; starter gear equips once step 2 completes.
- zu Zug 4 (notiert vor Zug 5): Creation complete: Warrior with Heavy Slash and Guard, 50 gold, level 1.
- zu Zug 6 (notiert vor Zug 7): Registration confirmed; coin now 30 gold.
- zu Zug 9 (notiert vor Zug 10): HUD still shows Guild hall at 09:20 despite the travel narration; newest result is authoritative so I treat travel as pending until confirmed.
- zu Zug 11 (notiert vor Zug 12): HUD confirms location as the reed beds; Renn warns big serpent frequents the sunken punt past the third cut.
- zu Zug 15 (notiert vor Zug 16): Quest panel still shows serpent contract 0/1 defeated despite the engine-confirmed kill; may only tick on Guild turn-in.
- zu Zug 17 (notiert vor Zug 18): Refusal confirmed the turn-in must happen at a Guild hall itself; travel now in progress.
- zu Zug 21 (notiert vor Zug 22): Quest still shows 0/1; Dag's report promised but seal not yet marked. New side request at the channel walkway.
- zu Zug 24 (notiert vor Zug 25): Level 2 reached with 5 free stat points to assign; contract still shows 0/1 until Dag's report marks it.
- zu Zug 25 (notiert vor Zug 26): Threat panel lists Serpents C, D, E active; only C is ENGAGED — the two smaller wakes may or may not join.
- zu Zug 28 (notiert vor Zug 29): Contract still 0/1 despite three serpents defeated — likely needs Dag's report or a Guild turn-in.
- zu Zug 29 (notiert vor Zug 30): Odd blue-green shimmer by the dead snags — noted as a possible future lead.
- zu Zug 31 (notiert vor Zug 32): Contract counts 0/1 despite three serpents killed; clerk refuses to accept the report alone.
- zu Zug 38 (notiert vor Zug 39): Engine still counts 0/1 serpent; the great one died in the far slough and doesn't count.
- zu Zug 41 (notiert vor Zug 42): System says the serpent target is not in the scene — the flat stones and serpents were not actually rendered as reached yet.
- zu Zug 43 (notiert vor Zug 44): System repeatedly rejects the basking serpents at the snags as targets; only 'Small Slippery Thing A' under the cutter's walkway is in the active scene.
- zu Zug 44 (notiert vor Zug 45): Only Small Slippery Thing A is in the active scene; the three basking serpents at the flat stones may need explicit travel/scene arrival first.
- zu Zug 51 (notiert vor Zug 52): Cull contract still shows 0/1 despite three defeated serpents; the small slippery thing may count as the reported L1–1.
- zu Zug 54 (notiert vor Zug 55): Two buyers now seek the serpent skins: Renn (price check before dye-house) and Tretch the curer — worth comparing prices.
- zu Zug 56 (notiert vor Zug 57): Renn confirms the big one was dead before the job; the seal wants its own kill. A single heavy push of water in the middle channel suggests a live serpent there.
- zu Zug 59 (notiert vor Zug 60): Renn and the old cutter watch from the walkway; a stranger stands at LONG range, not yet in the fight.
- zu Zug 61 (notiert vor Zug 62): Seal still grey after Serpent O died on my blade; contract reads 0/1 despite four dead serpents. Renn arrived at the bank with a hook and missed the fight.
- zu Zug 62 (notiert vor Zug 63): The cutter explains the seal only counts the F-rank job: a small young serpent. A young one is reported living under her walkway.
- zu Zug 65 (notiert vor Zug 66): Search failed to find any yearlings; sign is old, they may return later.
- zu Zug 69 (notiert vor Zug 70): Serpent A moved from MEDIUM to SHORT while I waded, but still out of Basic Attack reach; charging across the mud failed and soft ground blocks approach.
- zu Zug 76 (notiert vor Zug 77): She claims the walkway serpent was already killed by Alaric yesterday and salted at her shed; her cured rack hide is that grand-dame, so the cull contract (0/1) may need a different serpent or a Guild check.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t12 | 14 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t22 | 24 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t24 | 26 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t40 | 46 | 3 | – | nein | 3 | gewonnen, 240 XP |
| enc.t48 | 54 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t52 | 59 | 1 | – | nein | 1 | gewonnen, 145 XP |
| enc.t63 | 72 | 2 | – | nein | 2 | gewonnen, 180 XP |
| enc.t71 | 80 | 1 | – | nein | 1 | gewonnen, 120 XP |

## Quests

- **Cull the Kemp's Downs Wolf Pack** — expired (Zug 37)
  - Aufgabe: Kill 4 wolves of the downs pack at the sheep walks of Kemp's Downs, north of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves of the downs pack killed at the sheep walks of Kemp's Downs, north of Ashbridge.
- **Clear the Old Barley Barn of the Hornet Nest** — expired (Zug 37)
  - Aufgabe: Kill 3 hornets of the great nest at the derelict Barley Barn on the verge south of Ashbridge. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 hornets of the great nest killed at the derelict Barley Barn on the verge south of Ashbridge.
- **Clear Mossback Warrens, Level 1** — expired (Zug 37), Dungeon loc.mossback_warrens Ebene 1
  - Aufgabe: Clear level 1 of Mossback Warrens. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Mossback Warrens is clear.
- **Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut ** — active (Zug 8)
  - Aufgabe: Kill 1 serpent at the reed beds of Miller's Slough, where the dye workers cut reeds. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 serpent killed at the reed beds of Miller's Slough, where the dye workers cut reeds.
- **The Lantern Left at Fenlow Cairn** — expired (Zug 37)
  - Aufgabe: Widow Haldis's late husband took the family's tin lantern up to Fenlow Cairn last autumn and it was never brought back down. Bring it to the Guild hall in Ashbridge.
  - Endzustand: The tin lantern is found at Fenlow Cairn and returned to the Guild hall in Ashbridge for the widow.

## Auffälligkeiten

- Zug 6, Nachricht 11 (planner_repaired): the planner's first answer needed a repair
- Zug 35, Nachricht 69 (planner_repaired): the planner's first answer needed a repair
- Zug 40, Nachricht 79 (planner_repaired): the planner's first answer needed a repair
- Zug 42, Nachricht 83 (planner_repaired): the planner's first answer needed a repair
- Spieler: 28× keine gültige JSON-Entscheidung (Züge 11, 13, 14, 19, 24, 28, 31, 32, 33, 34, 37, 38, 45, 50, 51, 56, 58, 61, 64, 65, 66, 67, 68, 69, 72, 74, 75, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261210-041847Z-nt_p2_warrior" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 3, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, anchor_first_contact 1, ambient 1, time_authority 2, quest_count 9, pc_inventory 2, world_rule 6, regard_evidence 5, attack_commitment 2, pulse 5, guild_payout 1, engine_owned_fact 2, schema 3, thread_change 4, object 1, engine_recovery 1, anchor_scope 2, anchor_value 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 28/81 Erstantworten ungültig (34.6 %); 28 Zusatzanfragen; 1 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 79 | 4 | 1.4 s | 6.0 s | 14984 | 12800 | 116 | 46 | stop 79 | 0 |
| board | 2 | 0 | 9.9 s | 10.8 s | 3498 | 2560 | 1890 | 624 | stop 2 | 0 |
| narrator | 70 | 0 | 4.5 s | 7.7 s | 13500 | 9216 | 481 | 89 | stop 70 | 1 |
| extract | 69 | 0 | 3.9 s | 9.9 s | 11814 | 8960 | 435 | 238 | stop 69 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 34:19 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 11.5 s) | 0:31 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 25:38 min — Median 13.6 s, p90 29.4 s, max 234.8 s |
| 80 Züge, Spieler-Entscheidung | 4:42 min — Median 1.5 s, 29 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 6:08 min / 0:20 min / 8:02 min / 6:33 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 22.8 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 15:10 min, 80 Züge ≈ 30:20 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 77 | – | 75.3 s | 1.5 s |
| Spieler | 80 | – | 44.1 s | 1.5 s |
| Spiel | 77 | – | 234.8 s | 13.6 s |
| Spiel | 80 | – | 86.7 s | 13.6 s |
| Spiel | 79 | – | 74.7 s | 13.6 s |
| Provider plan | 77 | 209 | 132.6 s | 1.4 s |
| Provider plan | 80 | 218 | 66.6 s | 1.4 s |
| Provider narrator | 77 | 210 | 89.4 s | 4.5 s |
| Provider narrator | 73 | 198 | 30.3 s | 4.5 s |
| Provider extract | 79 | 217 | 38.8 s | 3.9 s |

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
