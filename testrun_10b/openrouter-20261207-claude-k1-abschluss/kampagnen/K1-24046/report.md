# Avereth Live-Test 20261207-225724Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** rogue (rogue.razor_cut, rogue.piercing_thrust) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Rogue: a resourceful scout who remembers names, keeps a budget and prefers to see the ground before committing.
- **Züge:** 80 · **Dauer:** 20:43 min · **LLM-Aufrufe der Engine/des Erzählers:** 175
- **Beobachtete Abdeckung:** 5 unterschiedliche gebuchte Reiseziele · 0 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 5
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 3eed710d039b (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8903, Start 15.1 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/K1-24046/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/K1-24046/api/v1/models: 434 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, z-ai/glm-5.2:tee, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 42 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-225724Z-roadside_livelihood“, Seed 24046 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 6 | 11 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | #class Rogue | System (Befehl) | creation_complete | Choose the Rogue base class. | public roadside verge outside Glassmere | 80/60 | 2.9 s |
| 2 | #choose Rogue | System (Befehl) | creation_complete | Select Rogue as base class | public roadside verge outside Glassmere | 80/60 | 2.4 s |
| 3 | #help | System (Befehl) | creation_complete | Find the correct command to select a base class | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 4 | #system How do I select a Base Class during character creation? | Erzähler | creation_complete | Learn the correct class selection mechanic | public roadside verge outside Glassmere | 80/60 | 6.0 s |
| 5 | I choose Rogue. | Engine (Menü/Rückfrage) | creation_complete | Select Rogue as base class | public roadside verge outside Glassmere | 80/60 | 2.7 s |
| 6 | Razor Cut and Piercing Thrust. | Engine (Menü/Rückfrage) | creation_complete | Finish step 2 of character creation by picking two starter skills | public roadside verge outside Glassmere | 80/60 | 2.5 s |
| 7 | I take stock of my pouch and coin, then set out to find the local Adventurers' Guild hall to look for a novice-friendly contract. | Erzähler | open_run_duration | Start earning a living as a Rogue via the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 30.6 s |
| 8 | I read the five fresh slips on the novice contracts board. | Erzähler | open_run_duration | Review posted novice contracts at the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 10.7 s |
| 9 | I take the feral dog slip to the clerk and ask to accept the contract. | Erzähler | open_run_duration | Accept a novice hunt contract at the Guild | Adventurers' Guild hall, Glassmere | 80/60 | 8.3 s |
| 10 | I pay the two silver and ask her to register me with the Guild. | Erzähler | open_run_duration | Register as Guild member to accept contracts | Adventurers' Guild hall, Glassmere | 80/60 | 13.2 s |
| 11 | #quests | System (Befehl) | open_run_duration | Verify the feral dog contract is active before heading out | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 12 | I thank Wren and ask her which of the novice contracts she'd suggest for a fresh Novice with a blade. | Erzähler | open_run_duration | Get Wren's advice on choosing a first contract | Adventurers' Guild hall, Glassmere | 80/60 | 14.8 s |
| 13 | I ask Wren to register me for the charcoal-burner's hut contract as well — the dog first, then the walk and a look. | Erzähler | open_run_duration | Take the second easy contract Wren suggested | Adventurers' Guild hall, Glassmere | 80/60 | 11.0 s |
| 14 | #quests | System (Befehl) | open_run_duration | Verify both contracts show as active before heading out | Adventurers' Guild hall, Glassmere | 80/60 | 2.7 s |
| 15 | Wren, the dog slip shows only listed on my sheet — please stamp it active like the hut one. | Erzähler | open_run_duration | Activate the feral dog contract before heading out | Adventurers' Guild hall, Glassmere | 80/60 | 9.6 s |
| 16 | With both slips in hand, I head out through the grain market gate onto the verge road to track the feral dog. | Erzähler | open_run_duration | Start the active feral dog contract | public roadside verge outside Glassmere | 80/60 | 17.5 s |
| 17 | I ask the traveller to point me toward the willow bend where he lost his basket, and whether the dog was alone. | Erzähler | open_run_duration | Scout the dog's hunting ground before committing | public roadside verge outside Glassmere | 80/60 | 11.3 s |
| 18 | I thank him and walk on to the willow bend, then cross to the far verge and find a spot with a clear view of the ditch-side trees. | Erzähler | open_run_duration | Scout the dog's ground from a safe vantage before mid-morning | the willow bend | 80/60 | 14.6 s |
| 19 | Past mid-morning, so no dog today. I note the prints near the milestone man's path, then walk on along the verge road toward the charcoal-bu… | Erzähler | open_run_duration | Move on to the second contract now the dog won't show | the charcoal-burner's kiln-hut | 80/60 | 17.8 s |
| 20 | I greet the old man and tell him I've come from the Guild to look in on him — asked after his health, his supplies, and whether anything has… | Erzähler | open_run_duration | Carry out the welfare check at the hut | the charcoal-burner's kiln-hut | 80/60 | 15.5 s |
| 21 | I accept the cup and tell him about the Guild dog contract on the verge road, asking whether the gray-brown dog he saw matches the traveller… | Erzähler | open_run_duration | Cross-reference the kiln sighting with the verge road contract | the charcoal-burner's kiln-hut | 80/60 | 12.8 s |
| 22 | I thank him for the water and head back down the ridge track toward the willow stretch, watching the cordwood rows for prints, to scout for … | Erzähler | open_run_duration | Scout the den area before dark | the willow bend | 80/60 | 14.8 s |
| 23 | I find a concealed spot downwind of the den mouth with a clear line to the culvert and a clear retreat to the road, then settle in to wait f… | Erzähler | open_run_duration | Ambush the dog at its den before dark | the willow bend | 80/60 | 23.8 s |
| 24 | I stay still until the dog's head is down at the bread, then loose my crossbow at it from cover. | Erzähler | open_run_duration | Ambush shot at the feral dog from concealment | the willow bend | 80/60 | 13.6 s |
| 25 | I nock a fresh bolt and hold still behind the hawthorn, watching the dog for any sign the shot told. | Erzähler | open_run_duration | Track the result of the ambush shot | the willow bend | 80/60 | 13.6 s |
| 26 | I keep the crossbow leveled on the dog and take the shot the moment it turns to bolt or charges, aiming at its chest. | Erzähler | open_run_duration | Kill the feral dog to complete the contract | the willow bend | 80/60 | 9.5 s |
| 27 | I ease back off the crossbow and withdraw slowly toward the verge road, leaving the bread, so the dog settles and I can re-set the ambush fr… | Erzähler | open_run_duration | Break the stalemate and re-set the ambush when the dog returns to feed | the willow bend | 80/60 | 14.2 s |
| 28 | I head back to the charcoal-burner's kiln and ask him about the dog's night visits — I mean to wait for it there after dark, when it comes b… | Erzähler | open_run_duration | Reposition to the kiln where the dog is bold at night | the charcoal-burner's kiln-hut | 80/60 | 13.9 s |
| 29 | I thank him, take the stool by the wall inside the hut, and settle in to wait through the dark hours for the dog, crossbow ready and bolt co… | Erzähler | open_run_duration | Ambush the dog from the hut after dark | the charcoal-burner's kiln-hut | 80/60 | 18.4 s |
| 30 | I hold dead still on the stool, crossbow leveled at the eyes at the light's edge, waiting for the dog to step into the firelight before I lo… | Erzähler | open_run_duration | Ambush the dog from the hut when it comes inside the light | the charcoal-burner's kiln-hut | 80/60 | 14.6 s |
| 31 | I loose the bolt at its chest now, while it stands broadside in the firelight an arm's length inside the light. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog with the ambush shot | the charcoal-burner's kiln-hut | 80/60 | 4.6 s |
| 32 | I fire my crossbow at the feral dog waiting at the light's edge outside the kiln-hut. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog to complete the contract | the charcoal-burner's kiln-hut | 80/60 | 4.1 s |
| 33 | I loose a bolt at the dog standing broadside in the firelight outside the window. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog with the ambush shot | the charcoal-burner's kiln-hut | 80/60 | 3.8 s |
| 34 | I attack the dog outside the window. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog to complete the contract | the charcoal-burner's kiln-hut | 80/60 | 4.1 s |
| 35 | I shoot at the dog at the light's edge. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog with the simplest possible target phrasing | the charcoal-burner's kiln-hut | 80/60 | 3.8 s |
| 36 | I attack the threat at the light's edge. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog using 'threat' as the target word | the charcoal-burner's kiln-hut | 80/60 | 3.8 s |
| 37 | I step back from the window and wait for the feral dog to come boldly into the light of the kiln before I shoot. | Erzähler | open_run_duration | Let the dog come inside attackable range instead of targeting it at the light's edge | the charcoal-burner's kiln-hut | 80/60 | 11.7 s |
| 38 | I shoot the feral dog standing at the threshold. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog now inside attackable range | the charcoal-burner's kiln-hut | 80/60 | 4.1 s |
| 39 | I fire my crossbow at the feral dog. | Erzähler | open_run_duration | Kill the feral dog at the threshold with the plainest target phrasing | the charcoal-burner's kiln-hut | 80/60 | 14.5 s |
| 40 | I stay at the hut and rest until morning, keeping the crossbow near, then plan to scout the dog's den at the willow bend when its owner is o… | Erzähler | open_run_duration | Recover overnight and set up a daylight hunt at the culvert den | the charcoal-burner's kiln-hut | 80/60 | 18.2 s |
| 41 | I pull the bolt from the door-post, pocket it, and walk to the willow bend to scout the culvert den while the dog is out. | Erzähler | open_run_duration | Scout the den in daylight to prepare an ambush | the willow bend | 80/60 | 15.5 s |
| 42 | I set an ambush at the culvert mouth, downwind, with my crossbow ready, and wait there for the feral dog to return to its den. | Erzähler | open_run_duration | Ambush the dog at its den since night approaches there too | the willow bend | 80/60 | 17.2 s |
| 43 | I fire my crossbow at the feral dog standing on the soft ground. | Engine (Menü/Rückfrage) | open_run_duration | Shoot the dog at the den ambush | the willow bend | 80/60 | 9.2 s |
| 44 | I hold my aim on the feral dog at the culvert mouth and step out from cover, calling it to draw it closer before I fire. | Erzähler | open_run_duration | Bait the dog into confirmed target range | the willow bend | 80/60 | 16.9 s |
| 45 | I fire my crossbow at the feral dog coiled in front of me. | Engine (Menü/Rückfrage) | open_run_duration | Take the shot while the dog is held in the open | the willow bend | 80/60 | 4.5 s |
| 46 | I fire my crossbow at the dog. | Engine (Menü/Rückfrage) | open_run_duration | Take the shot with a simpler target name | the willow bend | 80/60 | 3.8 s |
| 47 | I lower the crossbow slightly and stand still, waiting to see if it charges me — and if it leaps at me, I fire at it mid-charge. | Erzähler | open_run_duration | Provoking the dog into an attack may make it a targetable actor | the willow bend | 80/60 | 12.7 s |
| 48 | I shoulder my crossbow and head back to the charcoal-burner's kiln-hut, then settle in there and wait for nightfall when the dog comes bold … | Erzähler | open_run_duration | Reposition to the kiln and ambush the dog at night per the quest goal | the charcoal-burner's kiln-hut | 80/60 | 16.9 s |
| 49 | I keep still by the doorway with the crossbow across my knees and wait through the dark for the dog to step into the kiln's light. | Erzähler | open_run_duration | Night ambush of the feral dog at the kiln | the charcoal-burner's kiln-hut | 80/60 | 17.3 s |
| 50 | I fire my crossbow at the feral dog standing at the light's rim. | Engine (Menü/Rückfrage) | open_run_duration | Take the ambush shot at the dog | the charcoal-burner's kiln-hut | 80/60 | 4.6 s |
| 51 | I fire my crossbow at the dog. | Engine (Menü/Rückfrage) | open_run_duration | Take the ambush shot with the bare target name 'dog' | the charcoal-burner's kiln-hut | 80/60 | 4.4 s |
| 52 | #status | System (Befehl) | open_run_duration | Check current time, HP/MP and active scene state | the charcoal-burner's kiln-hut | 80/60 | 3.2 s |
| 53 | #help | System (Befehl) | open_run_duration | Find how to trigger or resolve the stalled night ambush scene | the charcoal-burner's kiln-hut | 80/60 | 3.8 s |
| 54 | #rest 8h | System (Befehl) | open_run_duration | Advance game time to night at the kiln to resolve the stalled wait | the charcoal-burner's kiln-hut | 80/60 | 3.1 s |
| 55 | I crossbow at the ready by the doorway and wait in the kiln light for the feral dog to come. | Erzähler | open_run_duration | Resume the night ambush now that it is actually 22:00 | the charcoal-burner's kiln-hut | 80/60 | 14.1 s |
| 56 | I fire my crossbow point-blank at the leaping feral dog. | Engine (Menü/Rückfrage) | open_run_duration | Take the shot at the dog mid-leap | the charcoal-burner's kiln-hut | 80/60 | 4.2 s |
| 57 | I lunge back through the doorway and bar the door, keeping the crossbow ready in case she claws her way in. | Erzähler | open_run_duration | Evade the leap and resume waiting for a targetable actor | the charcoal-burner's kiln-hut | 80/60 | 14.0 s |
| 58 | I wait behind the barred door, crossbow level, for her to force her way in — the instant she does, I shoot. | Erzähler | open_run_duration | Wait for a targetable actor at the door before shooting | the charcoal-burner's kiln-hut | 80/60 | 17.6 s |
| 59 | I unbar the door and slip out after her, following her tracks toward the culvert den at the willow bend, crossbow loaded. | Erzähler | open_run_duration | Track the feral dog toward its den | the willow bend | 80/60 | 15.2 s |
| 60 | I keep to the near wall and ease deeper into the culvert toward the heavy breathing, crossbow raised, straining to make out what waits past … | Erzähler | open_run_duration | Investigate the larger creature in the culvert before deciding to fight or withdraw | the willow bend | 80/60 | 18.6 s |
| 61 | I back slowly out of the culvert toward its mouth — this thing is far bigger than a Level 1 feral dog, and I'll not fight it in the dark in … | Erzähler | open_run_duration | Withdraw from the vast creature to reassess | public roadside verge outside Glassmere | 80/60 | 15.1 s |
| 62 | I head back along the verge road toward Glassmere's gate, keeping clear of the culvert, and plan to reassess the dog hunt in daylight. | Erzähler | open_run_duration | Withdraw to town and reassess the feral dog contract | Glassmere's gate | 80/60 | 15.5 s |
| 63 | "Just late, friend — and I've news: something big is denned in the culvert past the willow bend, bigger than any dog. I'll deal with it in d… | Erzähler | open_run_duration | Pass the night at the gatehouse and report the culvert creature | Glassmere's gate | 80/60 | 18.4 s |
| 64 | I take the offered stool by the fire in the gatehouse watch room and sleep until the watchman wakes me at first light. | Erzähler | open_run_duration | Rest in the gatehouse until the wall opens | Glassmere's gate | 80/60 | 15.5 s |
| 65 | I head out the gate down the verge road to the willow bend and scout the culvert mouth in daylight, crossbow loaded, staying at the entrance… | Erzähler | open_run_duration | Scout the culvert in daylight to reassess the feral dog and the larger creature | the willow bend | 80/60 | 17.4 s |
| 66 | I set myself at the culvert mouth in the daylight with crossbow aimed into the pipe, waiting quietly to get a clear look at the dog before f… | Erzähler | open_run_duration | Ambush the feral dog at the culvert mouth in daylight | the willow bend | 80/60 | 24.5 s |
| 67 | I fire the crossbow bolt at the feral dog standing in the culvert mouth, aiming for the chest. | Engine (Menü/Rückfrage) | open_run_duration | Shoot the feral dog to complete the 0/1 contract kill | the willow bend | 80/60 | 4.1 s |
| 68 | I aim at the feral dog and fire my crossbow at its chest. | Engine (Menü/Rückfrage) | open_run_duration | Complete the feral dog contract kill | the willow bend | 80/60 | 5.0 s |
| 69 | I loose the bolt from my crossbow at the grey dog standing in the culvert mouth, taking my shot now that it has come out into the light. | Engine (Menü/Rückfrage) | open_run_duration | Trigger the encounter and shoot the emerged feral dog | the willow bend | 80/60 | 4.7 s |
| 70 | I step up to the culvert mouth and wait quietly with my crossbow ready for the dog to emerge from the pipe before firing. | Erzähler | open_run_duration | Trigger the encounter at the culvert mouth, then shoot the feral dog | the willow bend | 80/60 | 16.3 s |
| 71 | I fire the crossbow bolt at the feral dog in the culvert mouth. | Engine (Menü/Rückfrage) | open_run_duration | Shoot the feral dog now that it stands in daylight | the willow bend | 80/60 | 4.6 s |
| 72 | I shoot the dog. | Erzähler | open_run_duration | Fire the basic attack at the simplest possible target name to satisfy the target requireme… | the willow bend | 80/60 | 11.5 s |
| 73 | I hold my aim on the dog and fire the bolt at its chest. | Engine (Menü/Rückfrage) | open_run_duration | Kill the feral dog for the 0/1 contract | the willow bend | 80/60 | 7.4 s |
| 74 | I lower my crossbow and back away from the culvert quietly, leaving the vast thing to its pipe, then make for the charcoal-burner's kiln-hut… | Erzähler | open_run_duration | Withdraw from the blocked scene and set up the contract's intended after-dark ambush at th… | the charcoal-burner's kiln-hut | 80/60 | 13.7 s |
| 75 | I slip inside the latchless hut and settle out of sight with my crossbow ready, waiting through the day for dark, when the dog comes bold to… | Erzähler | open_run_duration | Wait for the dog's after-dark visit at the kiln-hut | the charcoal-burner's kiln-hut | 80/60 | 15.0 s |
| 76 | I stay still at the window, crossbow aimed at the kiln's scorched ring, waiting for the dog to come bold to the light. | Erzähler | open_run_duration | Ambush the feral dog at the kiln after dark | the charcoal-burner's kiln-hut | 80/60 | 13.5 s |
| 77 | I shoot the bolt at the feral dog as she crosses the light's edge. | Erzähler | open_run_duration | Take the ambush shot at the dog now that she is targetable in the kiln light | the charcoal-burner's kiln-hut | 80/60 | 22.7 s |
| 78 | I aim at her chest and fire the bolt, then work the windlass to reload. | Engine (Menü/Rückfrage) | open_run_duration | Take the ambush shot at the dog standing square in the light | the charcoal-burner's kiln-hut | 80/60 | 4.8 s |
| 79 | I shoulder the crossbow, step out of the hut onto the scorched ring toward the dog standing in the light, and raise the crossbow at her. | Erzähler | open_run_duration | Make the dog a targetable actor by entering the active scene with her | the charcoal-burner's kiln-hut | 80/60 | 14.4 s |
| 80 | I raise the crossbow at the feral dog paused at the light's rim and fire. | Engine (Menü/Rückfrage) | open_run_duration | Take the shot at the dog while she hesitates in the open | the charcoal-burner's kiln-hut | 80/60 | 4.4 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 1 (notiert vor Zug 2): The #class command was not accepted; trying a different command format.
- zu Zug 2 (notiert vor Zug 3): #class was not accepted and #choose is unknown; checking command list.
- zu Zug 3 (notiert vor Zug 4): #help lists no explicit class-selection command, so the creation menu may be automatic or the System needs a mechanics question.
- zu Zug 4 (notiert vor Zug 5): Correct mechanic learned via #system: reply with the class name as a choice; selecting class advances creation to Step 2.
- zu Zug 6 (notiert vor Zug 7): Creation complete: Rogue with Razor Cut and Piercing Thrust, starter gear equipped, 5 silver on hand.
- zu Zug 11 (notiert vor Zug 12): Contract now active under my name; coin at 30 copper.
- zu Zug 12 (notiert vor Zug 13): Dog contract active, coin 30 copper; Wren says the hut job pays 40 and needs no fight.
- zu Zug 14 (notiert vor Zug 15): #quests shows only the hut contract active; the dog slip is not yet recorded as active.
- zu Zug 17 (notiert vor Zug 18): Travel time may push past mid-morning; dog comes from across the ditch, avoid the attack spot.
- zu Zug 18 (notiert vor Zug 19): Dog prints cluster near where the traveller was hit; watching spot is now scouted for tomorrow's early try.
- zu Zug 20 (notiert vor Zug 21): Contract is READY for turn-in at the Guild — just reaching the hut completed its goal. The burner's dog sightings (nights, bold, denned in the willow stretch) likely match my feral dog target; prints at the bend were an hour+ old.
- zu Zug 23 (notiert vor Zug 24): Narration says light is failing but HUD still shows 14:25 afternoon; the dog arrived from the road side carrying half a bakery loaf and looked straight along my gaze-line — it may sense me.
- zu Zug 24 (notiert vor Zug 25): Shot resolved narratively but not yet in the System; quest still shows 0/1 defeated.
- zu Zug 25 (notiert vor Zug 26): Time discrepancy: narration describes dusk while HUD still shows 14:25. My first bolt missed a dodging dog; quest still 0/1.
- zu Zug 26 (notiert vor Zug 27): Dog is alerted and won't present a shot; stalemate in failing light. HUD still says 14:25 while narration describes dusk.
- zu Zug 27 (notiert vor Zug 28): Dog eats only after I withdraw and returns to the culvert den; it is muzzle-shy of crossbow clicks and dodges aimed shots. Kiln is its bold night ground per the burner's sign.
- zu Zug 28 (notiert vor Zug 29): Time still says 15:40 afternoon while narration has dusk; waiting inside the hut per the burner's advice.
- zu Zug 29 (notiert vor Zug 30): Dog arrived silent at the shadow edge as the burner predicted; it is watching the window. HUD time still 17:40 afternoon despite narration of dark hours.
- zu Zug 31 (notiert vor Zug 32): System rejected 'the feral dog' as invalid target in the active scene 'Charcoal-Burner', though the HUD lists it as a present threat.
- zu Zug 32 (notiert vor Zug 33): System twice rejected 'feral dog' as invalid target in the active scene Charcoal-Burner, though narration shows the dog present; only HUD (older) lists it as a threat. Trying a plainer target name.
- zu Zug 33 (notiert vor Zug 34): Three target phrasings rejected as invalid in scene Charcoal-Burner though the dog is the only threat; trying the plainest name.
- zu Zug 34 (notiert vor Zug 35): Third rejected phrasing; maybe the System expects an attack skill name or a specific target word like 'threat' rather than any dog phrasing.
- zu Zug 36 (notiert vor Zug 37): All target phrasings for the dog are rejected as invalid in scene Charcoal-Burner, even plain ones; maybe it is not targetable while outside the hut, so I wait for it to come in.
- zu Zug 39 (notiert vor Zug 40): The shot missed — bolt in the door-post, dog fled unharmed. The den at the willow bend is empty in midday, so that is the opening.
- zu Zug 40 (notiert vor Zug 41): Note: every dog target phrasing failed in the night scene, though narrator says the dog was present; the shot at the glowing chest confirmed a miss, not an invalid target — retry with plain phrasing when ambushing.
- zu Zug 41 (notiert vor Zug 42): Search at the den failed (PER 6 vs 6) and found no cache; dog target phrasings keep failing at the hut — try a shot only once the dog is confirmed present at the culvert.
- zu Zug 42 (notiert vor Zug 43): The dog finally stands confirmed at the culvert with wind held — the target phrasing may work now.
- zu Zug 45 (notiert vor Zug 46): System still rejects any 'feral dog' target phrasing as no targetable actor in the active scene; trying the bare word 'dog'.
- zu Zug 46 (notiert vor Zug 47): System still reports no targetable actor while narration shows the dog right there — combat resolution seems gated on the dog acting first.
- zu Zug 47 (notiert vor Zug 48): The willow bend emptied during the wait; the den is confirmed empty at midday, so the night ambush at the kiln is now the active plan.
- zu Zug 48 (notiert vor Zug 49): Narration shows nightfall but the HUD still reads Day 2, 12:00 — the wait may not have been resolved in System time yet.
- zu Zug 50 (notiert vor Zug 51): Narration confirms the dog present at the light's rim at night, but the HUD is stuck at Day 2, 14:00 — the scene may still not be resolved as an active combat yet.
- zu Zug 52 (notiert vor Zug 53): HUD is stale at Day 2 14:00 while narration shows night at the kiln; the dog never becomes a targetable actor despite being described as present.
- zu Zug 53 (notiert vor Zug 54): Scene narration shows night but HUD is stuck at Day 2 14:00; the System confirms no targetable actor exists, so the ambush may require real time progression via #rest.
- zu Zug 56 (notiert vor Zug 57): The feral dog leaps but the engine reports no targetable actor — the scene may be waiting for narration to resolve before combat starts.
- zu Zug 57 (notiert vor Zug 58): Engine still reports no targetable actor while the narrator shows the dog outside; waiting for her to become one at the door.
- zu Zug 59 (notiert vor Zug 60): The feral dog's den is empty; something heavier breathes past the second bend — quest still needs 0/1 dog confirmed killed.
- zu Zug 61 (notiert vor Zug 62): Something vast blocks the culvert at water level and stops at its mouth; the den is empty, so the 0/1 dog kill still needs a new approach.
- zu Zug 63 (notiert vor Zug 64): Engine says I'm still at the gate, not inside — explicitly entering the watch room to sleep.
- zu Zug 65 (notiert vor Zug 66): The vast presence is gone from the second bend this morning; only the dog's fresh sign and a claw click inside.
- zu Zug 67 (notiert vor Zug 68): System refused the first attack as 'not a valid target in the active scene' — possibly needs a scene/encounter trigger; retiming the shot.
- zu Zug 68 (notiert vor Zug 69): System says the active scene has no targetable actor despite the narrator showing the dog at the mouth; the scene may need re-establishing before an attack can resolve.
- zu Zug 69 (notiert vor Zug 70): System says the active scene has no targetable actor three times despite the narrator showing the dog; trying to re-establish the scene by presence and waiting before attacking.
- zu Zug 70 (notiert vor Zug 71): Narrator now shows the dog clearly at the culvert mouth; scene may finally have a targetable actor.
- zu Zug 71 (notiert vor Zug 72): Narrator shows the dog clearly at the culvert mouth, yet the active scene still has no targetable actor after four attempts; a scene/encounter trigger seems missing despite visible presence.
- zu Zug 72 (notiert vor Zug 73): Vast thing answered from the second bend after the shot report; dog may be spooked or scene may now register the actor.
- zu Zug 73 (notiert vor Zug 74): Five attack attempts failed on 'no targetable actor' despite the narrator showing the dog; withdrawing to the kiln-hut ambush instead. The vast thing answered from the second bend — the culvert may be its den, not the dog's.
- zu Zug 74 (notiert vor Zug 75): Contract goal is 0/1 total kills; the vast thing in the culvert answered only after the shot, suggesting it may be encounter-triggered rather than the dog.
- zu Zug 75 (notiert vor Zug 76): Contract remains 0/1; the kiln-hut visit goal is done and it is now past dark, the ambush window is open.
- zu Zug 76 (notiert vor Zug 77): The dog finally appears as a concrete actor at the kiln after dark; she is walking toward the cord-wood shadow.
- zu Zug 78 (notiert vor Zug 79): Second failed shot on the dog despite the narrator showing her — the System keeps registering no targetable actor in the kiln-hut scene; trying to enter her scene directly now.

## Kämpfe

Kein Kampf.

## Quests

- **Feral Dog on the Verge Road** — active (Zug 15)
  - Aufgabe: Kill 1 one feral dog that has been snatching hand-baskets off travellers on the verge road at the roadside verge outside Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 one feral dog that has been snatching hand-baskets off travellers on the verge road killed at the roadside verge outside Glassmere.
- **Look In on the Charcoal-Burner's Hut** — active (Zug 13), READY
  - Aufgabe: Bren left his kiln-hut on the burning ground outside town before the last storm and has not dared go back for his round of charcoal; the Guild agrees to have someone walk out there and see the place. Whatever is found there, arriving and re
  - Endzustand: A Guild adventurer has reached the charcoal-burner's kiln-hut on the burning ground and returned.

## Auffälligkeiten

- Zug 23, Nachricht 46 (extraction_repaired): the extractor's first answer needed a repair
- Zug 29, Nachricht 57 (planner_repaired): the planner's first answer needed a repair
- Zug 44, Nachricht 87 (planner_repaired): the planner's first answer needed a repair
- Zug 66, Nachricht 131 (planner_repaired): the planner's first answer needed a repair
- Zug 75, Nachricht 149 (planner_repaired): the planner's first answer needed a repair
- Spieler: 25× keine gültige JSON-Entscheidung (Züge 9, 11, 14, 15, 17, 19, 22, 23, 25, 32, 36, 39, 44, 50, 52, 57, 59, 60, 61, 62, 69, 70, 73, 78)
- Einrichtung: reload restored test chat "Avereth Live 20261207-225724Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: schema 5, guild_canon_price 1, entity_fact 1, world_rule 1, anchor_first_contact 2, board_stable_player 1, engine_owned_detail 1, thread_change 3, population 16, standpoint_evidence 1, creature_continuity 23, pc_inventory 1, time_cap 1, scene_context 5, time_authority 6, npc_continuity 1, no_go 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 24/80 Erstantworten ungültig (30.0 %); 25 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| narrator | 50 | 0 | 4.9 s | 7.7 s | 12913 | 9216 | 524 | 124 | stop 50 | 0 |
| plan | 73 | 4 | 1.3 s | 3.1 s | 14389 | 12800 | 121 | 55 | stop 73 | 0 |
| board | 2 | 1 | 7.4 s | 10.2 s | 3862 | 2048 | 921 | 77 | stop 2 | 0 |
| extract | 50 | 1 | 4.3 s | 6.8 s | 16379 | 13568 | 600 | 289 | stop 50 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 20:43 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 15.1 s) | 0:37 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 14:47 min — Median 12.8 s, p90 18.2 s, max 30.6 s |
| 80 Züge, Spieler-Entscheidung | 2:10 min — Median 1.3 s, 25 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:58 min / 0:15 min / 4:35 min / 3:47 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 12.7 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 8:28 min, 80 Züge ≈ 16:57 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (428 Dateien, Größe und Zeit): unverändert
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
