# Avereth Live-Test 20261207-135158Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a resourceful scout who remembers names, keeps a budget and prefers to see the ground before committing.
- **Züge:** 80 · **Dauer:** 39:40 min · **LLM-Aufrufe der Engine/des Erzählers:** 233
- **Beobachtete Abdeckung:** 9 unterschiedliche gebuchte Reiseziele · 4 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 2 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 10
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | e195a1cf7307 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8134, Start 13.6 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/B0-19014-r1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/B0-19014-r1/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 100 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-135158Z-roadside_livelihood“, Seed 19014 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose the Rogue base class and continue to skill selection. | Engine (Menü/Rückfrage) | creation_complete | Pick Rogue as base class | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | I pick Razor Cut and Piercing Thrust as my two starter skills, then complete creation. | Engine (Menü/Rückfrage) | creation_complete | Finish skill selection | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 3 | I walk into Glassmere and head for the Adventurers' Guild to look for work and register. | Erzähler | open_run_duration | Get registered and find a first contract | Adventurers' Guild hall, Glassmere | 80/60 | 34.1 s |
| 4 | I sign the form and pay the two silver fee for registration. | Erzähler | open_run_duration | Register with the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 25.2 s |
| 5 | I thank the clerk and go to the notice board to read all five notices through. | Erzähler | open_run_duration | Read the Novice contracts before choosing one | Adventurers' Guild hall, Glassmere | 80/60 | 23.4 s |
| 6 | I accept the millpond weir contract and ask the clerk for directions to the miller Hallow's millpond. | Erzähler | open_run_duration | Take the level-1 arthropod cull as a first job | Adventurers' Guild hall, Glassmere | 80/60 | 14.9 s |
| 7 | I take the towpath downstream through the west fish gate and head for Hallow's millpond weir, keeping an eye on the water as I approach. | Erzähler | open_run_duration | Travel to the millpond weir for the arthropod cull | the millpond weir below Glassmere | 80/60 | 27.2 s |
| 8 | I pick up a stone and throw it into the water near the arthropod to lure it toward the shallows, then draw my weapon and set my stance. | Erzähler | open_run_duration | Lure the arthropod to the bank and prepare to fight | the millpond weir below Glassmere | 80/60 | 20.2 s |
| 9 | I brace at the waterline and stab my dagger at the arthropod's head wedge the moment it reaches the shallows. | Engine (Menü/Rückfrage) | open_run_duration | Fight the arthropod as it closes | the millpond weir below Glassmere | 80/60 | 4.7 s |
| 10 | I stab with Piercing Thrust at the arthropod's head wedge as it reaches the shallows. | Erzähler | open_run_duration | Fight the arthropod with the named skill | the millpond weir below Glassmere | 80/60 | 17.5 s |
| 11 | I wade in to close the gap to ENGAGED and stab with Piercing Thrust at the head wedge. | Erzähler | open_run_duration | Close to dagger range and attack the arthropod | the millpond weir below Glassmere | 80/60 | 25.7 s |
| 12 | I retrieve my dagger from the shell, dry off as best I can, and head back to the Guild hall in Caelreth to report the completed cull to the … | Erzähler | open_run_duration | Turn in the finished arthropod cull at the Guild hall | Adventurers' Guild hall, Glassmere | 80/60 | 19.9 s |
| 13 | #assign DEX 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend level-up points | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 14 | #assign AGI 2 WIL 2 INT 1 | System (Befehl) | open_run_duration | Spend the 5 level-up points using the correct stat names | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 15 | I gather the coins and ask the clerk what novice contracts are on the board — anything nearby or well-paying? | Erzähler | open_run_duration | Find the next job at the Guild board | Adventurers' Guild hall, Glassmere | 80/60 | 33.8 s |
| 16 | I take the Reedbed Wolves contract slip to the clerk and accept it, then check it's marked active before I leave. | Erzähler | open_run_duration | Take the wolf cull contract and verify it is ACTIVE | Adventurers' Guild hall, Glassmere | 80/60 | 16.7 s |
| 17 | I head south along the road to Hollowmere, keeping to the shepherds' cut paths once I reach the reedbeds. | Erzähler | open_run_duration | Travel to Hollowmere for the wolf cull | the Hollowmere reedbeds | 80/65 | 45.9 s |
| 18 | I ask the shepherd which path leads toward the third hummock and where the wolves last denned, then start out along it carefully. | Erzähler | open_run_duration | Get local guidance, then begin the wolf cull on the paths | the Hollowmere reedbeds | 80/65 | 24.2 s |
| 19 | I take the shallower water on the right, staying low toward the stand of cut reeds to find a way around the gap while watching the wolves. | Erzähler | open_run_duration | Cross the broken path via the shallows | the Hollowmere reedbeds | 80/65 | 22.4 s |
| 20 | I climb back onto the bank and take the dry tussocky ground to the left, making the longer walk around the gap in the open. | Erzähler | open_run_duration | Cross the washout via the dry left flank toward the third hummock | the Hollowmere reedbeds | 80/65 | 18.4 s |
| 21 | I circle wide to come at the third hummock from downwind, then scout the ewe's tracks and pick a hidden spot nearby to wait for the wolves t… | Erzähler | open_run_duration | Scout the carcass site and set up an ambush spot | the third hummock | 80/65 | 50.0 s |
| 22 | I stay hidden behind the tussock bank, weapon ready, and let the wolves come down their wallow route toward the carcass. | Erzähler | open_run_duration | Ambush the wolves at the carcass route | the third hummock | 80/65 | 37.3 s |
| 23 | I burst from cover behind the fallen bank and drive my dagger into the feeding older wolf (Reedbed Wolf A) before it can turn. | Erzähler | open_run_duration | Ambush attack on the distracted wolf | the third hummock | 80/65 | 24.9 s |
| 24 | I move low and quiet along the reeds toward the feeding older wolf, and if I get close without it noticing, I strike it with my dagger. |  | open_run_duration | Close to ENGAGED under stealth, then attack Wolf A | the third hummock | 80/65 | 9.6 s |
| 25 | I crawl low along the reed edge toward the hummock, closing the distance to Reedbed Wolf A at ENGAGED before it notices me. | Erzähler | open_run_duration | Close into ENGAGED range under stealth for a strike next turn | the third hummock | 80/65 | 18.4 s |
| 26 | I crawl out across the bare mudflat toward the hummock while the older wolf is busy feeding, closing the last stretch to ENGAGED without a s… | Erzähler | open_run_duration | Close the open mudflat to ENGAGED range of Reedbed Wolf A under the last light | the third hummock | 80/65 | 18.0 s |
| 27 | I ease back the way I came, crawling in reverse into the reed wall at the waterline, keeping my eyes on the wolves until cover closes around… | Erzähler | open_run_duration | Withdraw to cover before the ambush is spoiled entirely | the third hummock | 80/65 | 22.1 s |
| 28 | I hold still in the reed fold and wait through the dark for the wolves to settle back into feeding, watching for the older one to relax its … | Erzähler | open_run_duration | Wait out the wolves' suspicion from cover | the third hummock | 80/65 | 21.3 s |
| 29 | I rise out of the reeds while the older wolf has its head buried in the ribcage and drive my dagger into its flank before it can pull free. | Erzähler | open_run_duration | Ambush strike on the feeding older wolf | the third hummock | 80/65 | 21.9 s |
| 30 | I rush the last ten lengths at the older wolf with my dagger, striking at its flank before its head comes out of the ribcage. | Erzähler | open_run_duration | Attack Reedbed Wolf A, closing the open ground | the third hummock | 80/65 | 35.7 s |
| 31 | I close the last three lengths to ENGAGED with the older wolf and stab at its flank, then pivot to face the young one if it charges. | Erzähler | open_run_duration | Reach ENGAGED range and attack Reedbed Wolf A | the third hummock | 80/65 | 24.3 s |
| 32 | I move the last stretch to ENGAGED with the older wolf alone, dagger ready, no strike until I'm in range. | Erzähler | open_run_duration | Close to ENGAGED as its own action so the attack can be rolled | the third hummock | 80/65 | 14.2 s |
| 33 | I stab my dagger at the older wolf's exposed shoulder from ENGAGED range. | Erzähler | open_run_duration | Attack Reedbed Wolf A now that movement to ENGAGED is confirmed | the third hummock | 55/65 | 22.6 s |
| 34 | I use Piercing Thrust at Reedbed Wolf A through the gap over the ribs, staying on my side of the carcass. | Erzähler | open_run_duration | Finish the wounded older wolf with the highest-damage ENGAGED attack | the third hummock | 55/65 | 19.7 s |
| 35 | #assign WIL 3 VIT 2 | System (Befehl) | open_run_duration | Spend the level-up points on toughness for surviving bites | the third hummock | 55/65 | 3.0 s |
| 36 | I withdraw along the wallow route toward Hollowmere, watching and listening for the third wolf or any follow-up, and tend my bitten forearm … | Erzähler | open_run_duration | Leave the dark hollow wounded and pursue the last two kills another time | the third hummock | 55/65 | 27.8 s |
| 37 | I walk the final stretch of the wallow route into Hollowmere, keeping watch behind me. | Erzähler | open_run_duration | Complete the withdrawal to Hollowmere as its own action since the engine required it | the Hollowmere reedbeds | 55/67 | 29.5 s |
| 38 | I take the track toward the lit doors and look for whoever runs the tavern or inn there — I'll want a bed and a hot meal tonight. | Erzähler | open_run_duration | Find lodging in Hollowmere to recover before hunting the remaining wolves | the Hollowmere reedbeds | 55/67 | 25.2 s |
| 39 | I walk the final stretch from the reedbeds onto the village path and arrive at the lit inn with the bench out — Maren's place — to ask for a… | Erzähler | open_run_duration | Arrive at the inn as its own declared action, then lodge overnight before finishing the wo… | Maren's inn | 55/69 | 27.8 s |
| 40 | I'll take the bed and the hot meal — that's three copper. I put the coins on the counter. | Erzähler | open_run_duration | Pay for lodging and a hot meal, then sleep overnight to recover | Maren's inn | 55/69 | 20.1 s |
| 41 | I'll take the pottage and bread for one and a half — I put the coins on the counter. | Erzähler | open_run_duration | Buy the hot meal at Maren's named price | Maren's inn | 55/69 | 19.0 s |
| 42 | Two copper for the pottage and bread then — I put the two coins on the counter and name them before I let go. | Erzähler | open_run_duration | Buy the hot meal at Maren's corrected price of two copper | Maren's inn | 55/69 | 19.5 s |
| 43 | I finish the meal, then take the cot past the chimney and sleep until morning. | Erzähler | open_run_duration | Recover overnight before finishing the wolf cull | the loft past the chimney | 55/70 | 16.0 s |
| 44 | I settle into the cot in the loft and sleep there until morning. | Erzähler | open_run_duration | Complete the overnight rest that the engine has not yet confirmed | the loft past the chimney | 100/88 | 18.2 s |
| 45 | I come down, buy the copper porridge, then take the path north into the reedbeds toward the wolves' den to finish the last two kills. | Erzähler | open_run_duration | Finish the wolf cull contract | the loft past the chimney | 100/88 | 26.0 s |
| 46 | Porridge and bread for two copper, Maren — I put the coins on the counter before I eat. If the purchase books, I take the path north and fol… | Erzähler | open_run_duration | Buy breakfast at the named price, then finish the wolf cull | the wolf den under the hummock | 100/88 | 59.2 s |
| 47 | I check my grip and position at the den mouth, listening and watching for movement before I provoke the wolves — readying a torch flame or m… | Erzähler | open_run_duration | Scout the den mouth before attacking the last two wolves | the wolf den under the hummock | 100/88 | 21.2 s |
| 48 | I hurl the flame into the den mouth and step back off the hummock's lip, ready to meet the first wolf that comes out. | Erzähler | open_run_duration | Provoke the two wolves and kill them to finish the cull contract | the wolf den under the hummock | 100/88 | 41.6 s |
| 49 | I set my feet and throw a second flame at the big wolf's face, keeping the den mouth between me and the direction the young one fled. | Erzähler | open_run_duration | Fight the engaged big wolf C to keep the cull moving toward 3/3. | the wolf den under the hummock | 100/88 | 22.0 s |
| 50 | I draw my dagger and attack the big wolf C, stepping aside as it commits so its own momentum carries it past me into the mud. | Erzähler | open_run_duration | Fight the big wolf C with dagger to work toward the cull's 3/3. | the wolf den under the hummock | 84/88 | 25.9 s |
| 51 | I finish it — Piercing Thrust at the wounded wolf C's chest. | Erzähler | open_run_duration | Kill the big wolf C to reach 3/3 on the cull contract | the wolf den under the hummock | 84/88 | 16.8 s |
| 52 | I skin nothing else here — I follow the young wolf D's tracks north into the thick reed, moving slow and quiet, ready to withdraw if the tra… | Erzähler | open_run_duration | Track the lame young wolf to finish the cull at 3/3 | the wolf den under the hummock | 84/88 | 38.5 s |
| 53 | I wait at the lip of the dark reed, listening and watching for any movement inside before I commit — if the young wolf D shows itself, I tak… | Erzähler | open_run_duration | Scout the wolf D's cover before entering | the wolf den under the hummock | 84/88 | 22.3 s |
| 54 | I slip into the dark reed toward the keening, dagger ready, and finish the young lame wolf D where it lies. | Erzähler | open_run_duration | Kill the third wolf to complete the cull | the wolf den under the hummock | 84/88 | 17.3 s |
| 55 | I step the last stride and finish the young wolf D with my dagger, a quick cut while it lies pinned in the mud. | Erzähler | open_run_duration | Kill the third wolf to complete the cull | the wolf den under the hummock | 84/88 | 31.9 s |
| 56 | I wade through the hip-deep seep toward the young wolf, dagger ready, and attack it once I'm within reach. | Erzähler | open_run_duration | Cross the water seep to close with wolf D | the wolf den under the hummock | 84/88 | 26.7 s |
| 57 | I push through the last stretch of deep mud as fast as it lets me, closing the final arm's length to the young wolf, and strike with my dagg… | Erzähler | open_run_duration | Close to ENGAGED and finish wolf D for the cull at 3/3 | the wolf den under the hummock | 84/88 | 22.9 s |
| 58 | The cull is done and the slip says READY — I wade back to the near bank, then start south across the marsh for the Guild hall to turn in the… | Erzähler | open_run_duration | Return and turn in the cull contract at 3/3 | Adventurers' Guild hall, Glassmere | 84/88 | 24.8 s |
| 59 | The fangs and pelt are proof — I lay the third Reedbed Wolf's fangs and pelt on the counter for the clerk to count. | Erzähler | open_run_duration | Turn in the cull with physical proof of the third kill | Adventurers' Guild hall, Glassmere | 84/88 | 40.5 s |
| 60 | "Close it — I'll take the eighty copper." | Erzähler | open_run_duration | Close the cull contract with the clerk and collect the reward | Adventurers' Guild hall, Glassmere | 84/88 | 27.3 s |
| 61 | "There must be a way — the young one's dead by my hand and here's the hide to show it. Can the desk amend the contract, or is there a hunter… | Erzähler | open_run_duration | Find an accepted way to close the cull contract with the third wolf accounted for | Adventurers' Guild hall, Glassmere | 84/88 | 26.8 s |
| 62 | "I'll go to them myself — Anchor and Wool, before noon. My name is Alaric; the young cripple wolf with the bad foreleg is mine, killed in th… | Erzähler | open_run_duration | Chase the hunters' testimony before noon | Adventurers' Guild hall, Glassmere | 84/88 | 22.2 s |
| 63 | I head down Cordwainer Street toward the Anchor and Wool — past the wool-scales, left at the fork with the blue door — and once inside, I lo… | Erzähler | open_run_duration | Reach the inn and find the hunters before noon | Anchor and Wool | 84/88 | 21.7 s |
| 64 | I approach the hearth settle, bundle of sacking in hand. "Ormand? Tett? I'm Alaric — the clerk at the Guild sent me. I've a word to ask abou… | Erzähler | open_run_duration | Get the hunters' testimony for the cull turn-in | Anchor and Wool | 84/88 | 36.0 s |
| 65 | I unwrap the sacking on the table between us. "A third wolf — the young cripple with the bad foreleg, killed by my hand in the deep reeds th… | Erzähler | open_run_duration | Show the hunters the pelt and ask about the limping young wolf to close the cull turn-in | Anchor and Wool | 84/88 | 35.7 s |
| 66 | "I'm not pushing off. I'll wait and buy the round while you finish your beer — then we walk up to the desk together. | Erzähler | open_run_duration | Wait for the hunters and go to the Guild desk together | Anchor and Wool | 84/88 | 28.4 s |
| 67 | I lay the sacking on the counter and unwrap the pelt and the seven fangs. "The young limping wolf, killed this morning in the deep reeds — a… | Erzähler | open_run_duration | Close the cull contract turn-in with the hunters' testimony | Anchor and Wool | 84/88 | 14.9 s |
| 68 | With the beer finished and the market seen to, I walk up to the Guild hall with Ormand and Tett, pelt and fangs in the sacking, and wait my … | Erzähler | open_run_duration | Reach the Guild desk with the hunters and close the cull turn-in | Adventurers' Guild hall, Glassmere | 84/88 | 21.7 s |
| 69 | I wait at the counter while the clerk closes the cull contract against my slip. | Erzähler | open_run_duration | Close the cull turn-in | Adventurers' Guild hall, Glassmere | 84/88 | 25.4 s |
| 70 | I hand the contract slip across the counter. "There's the slip — close it and settle the reward." | Erzähler | open_run_duration | Close the cull contract turn-in and receive the 80 coppers reward | Adventurers' Guild hall, Glassmere | 84/88 | 29.7 s |
| 71 | I take back the slip. "So the third wolf I killed this morning in the deep reeds — pelt and seven fangs here on your counter — doesn't count… | Erzähler | open_run_duration | Resolve the third-wolf credit with the clerk | Adventurers' Guild hall, Glassmere | 84/88 | 25.8 s |
| 72 | "The beast under this hide is my kill, taken this morning at the Hollowmere reedbeds — on my name, that's the telling." | Erzähler | open_run_duration | Give the clerk the sworn telling to close the third kill and receive the 80 coppers | Adventurers' Guild hall, Glassmere | 84/88 | 22.3 s |
| 73 | I tuck the slip and pelt away and go after Ormand and Tett — first the beerhouse by the market, then the market itself — to bring them back … | Erzähler | open_run_duration | Fetch the witnesses back to the Guild desk | Anchor and Wool | 84/88 | 19.7 s |
| 74 | "Come finish it right, then. The clerk's waiting on your word before the slip closes — say the third beast existed and that it's my kill, an… | Erzähler | open_run_duration | Persuade Ormand and Tett to come back to the Guild desk and give their corroborating word … | Anchor and Wool | 84/88 | 19.2 s |
| 75 | "Your word as it stands may be enough — the clerk said he needs the hunters' word, not a debate. Walk back with us and say exactly that to h… | Erzähler | open_run_duration | Bring the hunters back to give their sworn word at the Guild desk | Anchor and Wool | 84/88 | 18.9 s |
| 76 | I walk ahead at Tett's pace back to the Guild, and at the clerk's window I say, "Here's Tett, to give his word as he'll frame it — let him s… | Erzähler | open_run_duration | Bring Tett's testimony to the clerk to close the third kill and the 80-copper reward | Adventurers' Guild hall, Glassmere | 84/88 | 20.6 s |
| 77 | "Yes — I turn it in now, against my name. Seal it and pay the eighty coppers." | Erzähler | open_run_duration | Accept the turn-in and close the wolf contract for the 80-copper payout | Adventurers' Guild hall, Glassmere | 84/88 | 25.1 s |
| 78 | I take back the sacking roll and ask the clerk, "You keep the two marked pelts for the closing — I'll go and take the third wolf under my na… | Erzähler | open_run_duration | Resume the hunt for the third wolf under my own name | Adventurers' Guild hall, Glassmere | 84/88 | 20.2 s |
| 79 | I head out to Hollowmere, up the dry side of the hummock spine, and scout the reeds for fresh-bent tracks before moving in. | Erzähler | open_run_duration | Hunt the third wolf | the Hollowmere reedbeds | 84/88 | 20.3 s |
| 80 | The wind is carrying my scent straight into that dark reed, so I back off the crest and circle wide toward the water side, downwind, to come… | Erzähler | open_run_duration | Approach the wolf rest downwind from the water side | the Hollowmere reedbeds | 84/88 | 25.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 2 (notiert vor Zug 3): Started with 5 Silver and only starter gear; will need income soon.
- zu Zug 5 (notiert vor Zug 6): Only starter gear and 30 copper; will need to check equipment before hunting.
- zu Zug 7 (notiert vor Zug 8): A mill dog (Dog A) is present and watching; unclear if it will interfere or help.
- zu Zug 10 (notiert vor Zug 11): Arthropod is at SHORT and won't close; must wade in myself. Dog A still chained, tense but not yet attacking.
- zu Zug 11 (notiert vor Zug 12): Contract shows 1/1 defeated; loot was one chitin plate, not the whole shell.
- zu Zug 13 (notiert vor Zug 14): Stat list is STR, VIT, AGI, INT, PER, WIL — no DEX; retrying with AGI.
- zu Zug 15 (notiert vor Zug 16): Clerk said board unchanged; guild hall is in Caelreth, Glassmere per HUD. Quest level 2 kettle is the safest alternative if wolves go badly.
- zu Zug 19 (notiert vor Zug 20): Wading the right shallows failed; the whole seam is soft per narration. Still wet to the thigh, no HP loss shown.
- zu Zug 21 (notiert vor Zug 22): Two howls at dusk confirm at least two wolves moving; the tracks showed a third, limping younger one.
- zu Zug 23 (notiert vor Zug 24): Range error corrected: wolves are LONG (~100 yd), not close. Both still unaware; heavy-footed third unaccounted for.
- zu Zug 25 (notiert vor Zug 26): HUD shows Wolf A now aware and B suspicious despite earlier stealth; the last ten yards have no cover either way.
- zu Zug 26 (notiert vor Zug 27): Wolf A is now fully aware and repositioned with the carcass between it and the water; the flat offers no cover either way. The limping third wolf remains unaccounted for.
- zu Zug 27 (notiert vor Zug 28): Both wolves left their waterline post only briefly; the young one now crowds the older one at the carcass.
- zu Zug 31 (notiert vor Zug 32): Engine repeatedly refuses the combined run-and-strike; likely movement must be a separate declared action before attacking.
- zu Zug 32 (notiert vor Zug 33): Movement alone worked as a separate declared action; wolf A is behind partial carcass cover.
- zu Zug 33 (notiert vor Zug 34): Wolf A at 17 HP with partial cover; B still hanging back at MEDIUM. My forearm is bleeding — 55 HP left.
- zu Zug 36 (notiert vor Zug 37): Engine again required arrival as a separate declared action from the third hummock; wolf A is confirmed dead, quest at 1/3.
- zu Zug 37 (notiert vor Zug 38): Wounded young wolf (wolf B) dragged off north — still counts toward the 3-kill contract, now 1/3. Arrived in Hollowmere at 20:46, evening.
- zu Zug 38 (notiert vor Zug 39): Engine required arrival separately again; the inn scene only counts once arrival is confirmed. Wolf B is wounded and tracked north — a likely next target.
- zu Zug 40 (notiert vor Zug 41): Engine only booked the bed (-2); meal still needs an explicit purchase at the named total.
- zu Zug 41 (notiert vor Zug 42): Maren's prices changed between replies (1.5 → 2 copper); engine requires me to name the total explicitly before coins count as an offer.
- zu Zug 42 (notiert vor Zug 43): Meal and bed bought; odd greenish light seen across the water, dogs silent — worth a look or asking about come morning.
- zu Zug 43 (notiert vor Zug 44): Narrator showed morning and waking, but the engine logged the sleep attempt as not possible ('arrival pending') and the HUD still reads Day 1, 21:16 night.
- zu Zug 45 (notiert vor Zug 46): Purchase failed before because no valid offer existed; Maren has now named the price explicitly, satisfying the condition.
- zu Zug 46 (notiert vor Zug 47): Breakfast bought (two copper named). Both last wolves seem inside the den — count 1/3 still stands; kill them to finish the contract.
- zu Zug 48 (notiert vor Zug 49): Wolf D is the lame young one; it fled north and is marked LONG, not engaged. C (28 HP) is barring my path.
- zu Zug 49 (notiert vor Zug 50): Flame spell is not a known ability — failed twice; will rely on dagger and footwork.
- zu Zug 51 (notiert vor Zug 52): Cull at 2/3; D is marked LONG and tracks were confirmed by the System. Damaged wolves may flee toward others — watching for a second animal per the earlier two-animal growl.
- zu Zug 52 (notiert vor Zug 53): HUD still shows the den under the hummock as location while narration places me in the reed; wolf D present, awareness unknown.
- zu Zug 54 (notiert vor Zug 55): HUD still shows 2/3 and wolf D alive despite the narrator's approach narration; no System confirmation of the kill yet.
- zu Zug 55 (notiert vor Zug 56): Engine blocked the attack for range despite the narrator placing me a stride away; declared movement should resolve it.
- zu Zug 56 (notiert vor Zug 57): Engine still shows D at MEDIUM despite wading narration; now told only the last arm's length of mud remains.
- zu Zug 57 (notiert vor Zug 58): Engine finally confirmed wolf D defeated; HUD quest panel still reads 2/3 while the contract slip is READY — trusting the newest System result.
- zu Zug 58 (notiert vor Zug 59): Turn-in refused because the engine roll counts 2/3 despite the slip reading READY and the kill being confirmed; offering loot as evidence.
- zu Zug 59 (notiert vor Zug 60): Clerk accepted the young lame wolf's pelt and fangs as the third animal after the roll refused 2/3.
- zu Zug 60 (notiert vor Zug 61): Engine roll stands at 2/3 even though the clerk accepted the young wolf's pelt and fangs as proof; a witness or hunter may be the desk's requirement.
- zu Zug 61 (notiert vor Zug 62): The turn-in failed again on the engine roll (2/3); clerk named hunters Ormand and Tett at the Anchor and Wool today as the path to closing it.
- zu Zug 65 (notiert vor Zug 66): The hunters confirm the third young limping wolf and will testify at the desk after market.
- zu Zug 67 (notiert vor Zug 68): Engine result said NOT ARRIVED at the Guild hall while narration already ran the counter scene; the pelt and testimony seem ready but the count is still 2/3 on the panel.
- zu Zug 68 (notiert vor Zug 69): Engine result said NOT ARRIVED at the Guild hall, but narration confirms all three are present at the counter and the clerk is closing the slip; prior turn already covered this scene.
- zu Zug 70 (notiert vor Zug 71): Turn-in refused twice: engine counts 2/3 despite narrated witnessed third wolf; the clerk says the kill must be paid to the contract — the pelt I took isn't credited. Pelt may be sellable at broker's instead.
- zu Zug 71 (notiert vor Zug 72): Clerk named the exact mechanism: my spoken claim, not the hunters' word, closes the third death. He left the pen in the groove waiting for it.
- zu Zug 72 (notiert vor Zug 73): Clerk requires the two hunters' corroborating word; they promised to return within the hour, so they should be findable nearby.
- zu Zug 74 (notiert vor Zug 75): Tett will confirm the beast existed but not whose kill it was; clerk earlier required their word that it is mine — may still fall short.
- zu Zug 75 (notiert vor Zug 76): Tett will testify only that the third wolf existed and wasn't in the count — not whose kill it was; clerk's earlier requirement may still block the turn-in.
- zu Zug 76 (notiert vor Zug 77): Clerk accepted Tett's partial testimony and confirmed the contract can close now on my name.
- zu Zug 77 (notiert vor Zug 78): Turn-in refused: engine counts 2/3 wolves; third requires a kill under my name, Tett won't swear to my hand on this hide.
- zu Zug 79 (notiert vor Zug 80): Engine blocked the scout as arrival pending, then confirmed I'm at the spine; a pack of four or five beasts may be sitting by the lame wolf — far above the 2/3 count.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 11 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t29 | 33 | 1 | – | ja | 1 | gewonnen, 220 XP |
| enc.t45 | 50 | 1 | – | nein | 1 | gewonnen, 120 XP |
| enc.t52 | 57 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Cull the Reedbed Wolves of Hollowmere** — active (Zug 16)
  - Aufgabe: Kill 3 reedbed wolves at the Hollowmere reedbeds. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 reedbed wolves killed at the Hollowmere reedbeds.
- **Drive Out the Bramble-Bank Goblin Foragers** — expired (Zug 59)
  - Aufgabe: Kill 3 bramble-bank goblin foragers at the bramble banks south of the orchard road. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 bramble-bank goblin foragers killed at the bramble banks south of the orchard road.
- **Clear Glimmerdeep Grotto, Level 1** — expired (Zug 59), Dungeon loc.glimmerdeep_grotto Ebene 1
  - Aufgabe: Clear level 1 of Glimmerdeep Grotto. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Glimmerdeep Grotto is clear.
- **Cull one arthropod at the millpond weir below Glassmere** — active (Zug 6) → completed (Zug 12)
  - Aufgabe: Kill 1 arthropod at the millpond weir below Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 arthropod killed at the millpond weir below Glassmere.
- **Fetch the Hedgewitch's Copper Kettle from the Charcoal-Burner's Hut** — expired (Zug 59)
  - Aufgabe: Maren lent her hammered copper kettle, wide-mouthed with a dented rim and old soot-black on the belly, to the charcoal-burner who works the hut in the hills; he has not brought it back and she wants it returned to the Guild hall.
  - Endzustand: The copper kettle is recovered at the charcoal-burner's hut and brought back to the Guild hall.

## Auffälligkeiten

- Zug 4, Nachricht 7 (planner_repaired): the planner's first answer needed a repair
- Zug 11, Nachricht 21 (planner_repaired): the planner's first answer needed a repair
- Zug 15, Nachricht 29 (planner_repaired): the planner's first answer needed a repair
- Zug 24, Nachricht 47 (planner_failed): the planner failed: commands[1] (use_skill): skill must be an id from KNOWN SKILLS, {"new": "<the name he used>"} or null; A quiet movement is not a free hide/move/attack or skill combination. Clarify the separate main a
- Zug 24, Nachricht 47 (planner_repaired): the planner's first answer needed a repair
- Zug 40, Nachricht 79 (planner_repaired): the planner's first answer needed a repair
- Zug 41, Nachricht 81 (planner_repaired): the planner's first answer needed a repair
- Zug 48, Nachricht 95 (planner_repaired): the planner's first answer needed a repair
- Zug 52, Nachricht 104 (extraction_repaired): the extractor's first answer needed a repair
- Zug 68, Nachricht 136 (extraction_repaired): the extractor's first answer needed a repair
- Spieler: 16× keine gültige JSON-Entscheidung (Züge 8, 9, 11, 17, 20, 21, 26, 28, 30, 31, 40, 50, 63, 65, 70, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261207-135158Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 1, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, schema 3, engine_owned_fact 3, attack_commitment 2, anchor_first_contact 3, population 1, time_authority 4, thread_change 5, world_rule 6, ambient 1, scene_context 6, npc_continuity 1, standpoint_evidence 2, offer 6, travel_time 2, quest_count 4, quest_dependency 3, regard_evidence 3, no_go 1, knowledge_source 1, passage 1, arrival_evidence 1, party_decision 1, pc_inventory 4, anchor_absent 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 16/80 Erstantworten ungültig (20.0 %); 16 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 82 | 7 | 2.5 s | 6.1 s | 14439 | 12736 | 122 | 57 | stop 82 | 0 |
| board | 2 | 0 | 15.4 s | 19.3 s | 3404 | 1536 | 1736 | 486 | stop 2 | 0 |
| narrator | 74 | 0 | 7.2 s | 12.6 s | 13180 | 9216 | 533 | 112 | stop 74 | 1 |
| extract | 75 | 2 | 8.1 s | 14.3 s | 16105 | 13696 | 511 | 209 | stop 75 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 39:40 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.6 s) | 0:43 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 31:16 min — Median 22.3 s, p90 36.0 s, max 59.2 s |
| 80 Züge, Spieler-Entscheidung | 4:24 min — Median 2.1 s, 16 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 4:35 min / 0:31 min / 10:39 min / 11:14 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 26.8 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 17:50 min, 80 Züge ≈ 35:40 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Provider extract | 21 | 53 | 36.7 s | 8.1 s |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (420 Dateien, Größe und Zeit): unverändert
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
