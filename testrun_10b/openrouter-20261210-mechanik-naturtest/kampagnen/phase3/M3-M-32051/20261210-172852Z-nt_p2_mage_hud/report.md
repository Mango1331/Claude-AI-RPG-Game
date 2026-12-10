# Avereth Live-Test 20261210-172852Z-nt_p2_mage_hud

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** mage (mage.arcane_bolt, mage.arcane_ward) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nt_p2_mage_hud („Naturtest Phase 2: free campaign (Mage) (Mechanik-Naturtest, HUD)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Mage: a curious scholar-adventurer who explores, asks questions and uses magic with care.
- **Züge:** 82 · **Dauer:** 49:26 min · **LLM-Aufrufe der Engine/des Erzählers:** 238
- **Beobachtete Abdeckung:** 16 unterschiedliche gebuchte Reiseziele · 1 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 13
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 407ccc8cd3b3 (HEAD) — sauber |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 22.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/M3-M-32051/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/M3-M-32051/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261210-172852Z-nt_p2_mage_hud“, Seed 32051 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Mage as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick class | public roadside verge outside Alderwatch | 80/60 | 2.9 s |
| 2 | I choose Arcane Bolt and Arcane Ward as my two starter skills. | Engine (Menü/Rückfrage) | open_run_duration | Complete character creation | public roadside verge outside Alderwatch | 80/72 | 2.7 s |
| 3 | I walk into Alderwatch and make my way to the Adventurers' Guild to register as a new adventurer. | Erzähler | open_run_duration | Enter town and register at the Guild | Adventurers' Guild hall, Alderwatch | 80/72 | 98.5 s |
| 4 | "Alaric. Twenty gold suits me — go ahead and register me." | Erzähler | open_run_duration | Register at the Guild | Adventurers' Guild hall, Alderwatch | 80/72 | 20.3 s |
| 5 | I look over the board by the door and read the five fresh notices. | Erzähler | open_run_duration | Browse available Novice contracts | Adventurers' Guild hall, Alderwatch | 80/72 | 17.2 s |
| 6 | I take the wolf cull notice to the clerk and ask her to mark it to me. | Erzähler | open_run_duration | Accept the Novice wolf contract | Adventurers' Guild hall, Alderwatch | 80/72 | 16.4 s |
| 7 | I follow the fresh-turned earth down the bank, looking for signs of the wolf — tracks, scat or a den. | Erzähler | open_run_duration | Track the wolf near the verge | Adventurers' Guild hall, Alderwatch | 80/72 | 14.2 s |
| 8 | I follow the trail through the gap under the hedge, keeping quiet and my staff ready, heading down the shallow fold toward the stream. | Erzähler | open_run_duration | Track the wolf into the wood | Adventurers' Guild hall, Alderwatch | 80/72 | 11.4 s |
| 9 | I move down toward the stream, keeping low and quiet, and follow the waterline looking for prints in the mud or a drinking spot. | Erzähler | open_run_duration | Search the streambank for the wolf's trail | Adventurers' Guild hall, Alderwatch | 80/72 | 8.2 s |
| 10 | I give up on the vanished trail and work my way back up the fold to the hedge gap, then back out to the road verge. | Erzähler | open_run_duration | Abandon the cold trail and reposition at the verge | public roadside verge outside Alderwatch | 80/72 | 8.3 s |
| 11 | I head back along the road toward Alderwatch, meaning to check the Guild board again for a likelier contract or ask the clerk whether the wo… | Erzähler | open_run_duration | Return to town after the failed tracking | Adventurers' Guild hall, Alderwatch | 80/72 | 13.7 s |
| 12 | I ask the clerk to release my wolf slip's READY seal so I can take the verge contract anyway, then ask which mile-stone hamlet is closest an… | Erzähler | open_run_duration | Ask the clerk about the wolf sighting source and consider taking the contract | Adventurers' Guild hall, Alderwatch | 80/72 | 17.1 s |
| 13 | I take the storm-notice paper from the board and ask the clerk to sign it out to me. | Erzähler | open_run_duration | Accept the wayside-stone contract | Adventurers' Guild hall, Alderwatch | 80/72 | 15.4 s |
| 14 | I tuck both slips into my satchel and head out the west gate, following the Vanner Road toward the stream crossing at Mile-stone hamlet. | Erzähler | open_run_duration | Travel to Mile-stone hamlet for the storm-notice contract | old mile-stone on the Vanner Road | 80/72 | 43.8 s |
| 15 | I cross the ford to the woman in the yard and greet her: "Good day — I came out from Alderwatch to look at the storm-damaged mile-stone. Do … | Erzähler | open_run_duration | Report on the stone and ask about the wolf sighting | old mile-stone on the Vanner Road | 80/72 | 28.0 s |
| 16 | I follow the strip along the stream past the bakehouse to the third gate, looking for Tammas in the far field. | Erzähler | open_run_duration | Find Tammas for the wolf report and local details | the third gate past the bakehouse, along the strip by the stream | 80/72 | 12.9 s |
| 17 | "Counting them, you said? I'd like to see that thin gap in the hedge where it stood. Will you walk me up there and show me the spot?" | Erzähler | open_run_duration | Follow up on the wolf sighting details with Tammas | the third gate past the bakehouse, along the strip by the stream | 80/72 | 12.2 s |
| 18 | "Two evenings running — then dusk it is. Show me where it comes out of the west wood; I'd rather know its path before I sit for it. And if i… | Erzähler | open_run_duration | Accept Tammas's offer to see the wolf's entry point and ask what outcome he wants before t… | the third gate past the bakehouse, along the strip by the stream | 80/72 | 14.5 s |
| 19 | Tammas, I've hours yet — I'll walk back and look at that mile-stone crooked into the stream before the next rain takes it proper. I'll be ba… | Erzähler | open_run_duration | Inspect the storm-damaged mile-stone while waiting for dusk | old mile-stone on the Vanner Road | 80/72 | 95.7 s |
| 20 | I hold still on the road side of the stream, watching the wolf without moving toward it, ready to drive it off if it crosses to the fence. | Erzähler | open_run_duration | Observe the wolf without provoking an early fight | old mile-stone on the Vanner Road | 80/72 | 20.9 s |
| 21 | "No one's been out since the storm, as far as I know — I'm the first from town to look at it properly. You said a second one crossed the for… | Erzähler | open_run_duration | Talk with the woman at the ford about the stone and the wolf | old mile-stone on the Vanner Road | 80/72 | 18.6 s |
| 22 | I thank the keeper and head back along the Vanner Road to Tammas's yard, arriving at the yard stile well before dusk to wait for the wolf's … | Erzähler | open_run_duration | Return to Tammas's yard stile and begin the dusk watch | the third gate past the bakehouse, along the strip by the stream | 80/72 | 15.7 s |
| 23 | The wolf is looking at the yard — that's my cull. I loose an Arcane Bolt at it. | Erzähler | open_run_duration | Fight the wolf for the cull contract | the third gate past the bakehouse, along the strip by the stream | 80/72 | 13.4 s |
| 24 | Tammas, I'll stand at the strip — say when it's inside bolt range. | Erzähler | open_run_duration | Open the combat section to fight the wolf | the third gate past the bakehouse, along the strip by the stream | 80/72 | 12.7 s |
| 25 | Now it's in range — I loose an Arcane Bolt at the wolf. | Erzähler | open_run_duration | Attack the wolf at MEDIUM range with Arcane Bolt | the third gate past the bakehouse, along the strip by the stream | 80/62 | 31.2 s |
| 26 | Thank you, Tammas — I'll sit your kitchen tonight, then take the road to the Guild in the morning with the slip. I'll take that jug and brea… | Erzähler | open_run_duration | Accept lodging and supper offer, take the offered food | the third gate past the bakehouse, along the strip by the stream | 80/72 | 12.9 s |
| 27 | I take the signed slip and walk with Tammas back to the road, then head for Alderwatch to turn in the wolf cull contract at the Guild. | Erzähler | open_run_duration | Turn in the READY wolf contract at the Guild | public roadside verge outside Alderwatch | 80/72 | 13.7 s |
| 28 | I pass through the west gate into Alderwatch and go to the Guild hall to turn in the wolf cull contract with Tammas's signed slip. | Erzähler | open_run_duration | Turn in the READY wolf contract at the Guild hall | Adventurers' Guild hall, Alderwatch | 80/72 | 84.6 s |
| 29 | "Settle the mile-stone job today — I'll take the forty gold," I say to the clerk. | Erzähler | open_run_duration | Turn in the completed mile-stone quest | Adventurers' Guild hall, Alderwatch | 80/72 | 14.8 s |
| 30 | I go to the board and read the five fresh papers, curious about the odd little job the clerk wouldn't characterize. | Erzähler | open_run_duration | Read the new contracts on the Guild board | Adventurers' Guild hall, Alderwatch | 80/72 | 10.7 s |
| 31 | "I'll take the tally-knife job," I say, taking the drover's paper down from the board and bringing it to the clerk to sign out. | Erzähler | open_run_duration | Sign out the drover's tally-knife contract | Adventurers' Guild hall, Alderwatch | 80/72 | 14.8 s |
| 32 | I take the slip. "I'm off, then — west road toward the hedge gap." I head out through the gate and travel to the hedge gap on the drove lane… | Erzähler | open_run_duration | Travel to the hedge gap and search for the tally-knife | the hedge gap | 80/72 | 23.4 s |
| 33 | "After the widow's knife," I say, stepping clear of the cattle. "No luck yet — the gap's been picked clean. That fellow poking in the grass … | Erzähler | open_run_duration | Question the drover about the knife and the stranger | the hedge gap | 80/72 | 84.7 s |
| 34 | "Thank you — I'll call on Widow Ansel herself, then," I say, and follow the drove lane toward Little Vanner to find her end house by the pin… | Erzähler | open_run_duration | Visit Widow Ansel to learn the knife's story and maybe recover it | Little Vanner | 80/72 | 15.7 s |
| 35 | "After the knife, widow. I came from the gap this morning — it's picked clean. Tell me what that knife means to you, and why a false Guild m… | Erzähler | open_run_duration | Ask Widow Ansel about the knife and the stranger | Little Vanner | 80/72 | 26.6 s |
| 36 | "Real enough," I say, drawing my Guild plate from my pack and holding it out for her to read. "Fresh-signed this week — you can judge for yo… | Erzähler | open_run_duration | Show Widow Ansel my Guild plate to prove I'm genuine | Little Vanner | 80/72 | 16.2 s |
| 37 | "I'll bring it, if I find it," I tell her. "But tell me — those night-carts and strangers Ned counted: did he ever cut any of that into the … | Erzähler | open_run_duration | Press Widow Ansel for what the tallies recorded and who knew | Little Vanner | 80/72 | 47.8 s |
| 38 | "Tell me again before I go, then — is there anything more of Ned's habits worth knowing? And where exactly did the two of you leave things w… | Erzähler | open_run_duration | Ask her final questions before heading south | Little Vanner | 80/72 | 12.9 s |
| 39 | I thank Widow Ansel and head to the general store, the third house past the smith, to buy bread and beer before setting out south. |  | open_run_duration | Buy supplies and follow the stranger south | Little Vanner | 80/72 | 7.2 s |
| 40 | I enter the general store and ask the merchant: "What do you charge for a loaf of bread and a bottle of beer?" | Erzähler | open_run_duration | Buy supplies after the failed input | general store in Little Vanner | 80/72 | 15.2 s |
| 41 | "The loaf, the jug of ale for the road, and the cheese — that's eight gold together, if I have it right?" I set the coins on the counter. | Erzähler | open_run_duration | Buy bread, jug ale and cheese for the road | general store in Little Vanner | 80/72 | 20.8 s |
| 42 | "Six gold it is — loaf, jug of ale, and the cheese," I say, leaving the six coins on the counter. | Engine (Menü/Rückfrage) | open_run_duration | Accept the merchant's confirmed binding total of 6 gold for all three goods | general store in Little Vanner | 80/72 | 10.0 s |
| 43 | "I'll take all three at six gold: the loaf, the jug of ale, and the cheese — six gold even," I say to the shopkeeper, leaving the six coins … | Erzähler | open_run_duration | Complete the supply purchase at the confirmed price | general store in Little Vanner | 80/72 | 18.9 s |
| 44 | That's the lot. I buy the loaf, the jug of ale and the wedge of cheese from you for six gold, as you named — and I'll ask after those travel… | Erzähler | open_run_duration | Close the six-gold supply purchase with the shopkeeper | general store in Little Vanner | 80/72 | 72.6 s |
| 45 | I thank the shopkeeper, take up my loaf, jug and cheese, and head out the door, taking the lane south toward the ford. | Erzähler | open_run_duration | Leave the store and follow the lead south toward the ford | Valedorn Crown | 80/72 | 19.2 s |
| 46 | I thank the farmer for the advice and take the footpath over the meadow stile toward the ford, half a mile down where the water's shallow. | Erzähler | open_run_duration | Follow the farmer's recommended footpath to the ford hamlet | the ford proper, half a mile down | 80/72 | 15.3 s |
| 47 | I wade across the shallow ford, following the boot prints toward the hamlet lane. | Erzähler | open_run_duration | Cross the ford and follow the fresh prints toward the hamlet | hamlet at the ford on the Vanner Road | 80/72 | 14.2 s |
| 48 | I knock at the door of the stone house with the walled yard, where the boot prints end. | Erzähler | open_run_duration | Follow the prints to their door and make contact | hamlet at the ford on the Vanner Road | 80/72 | 16.3 s |
| 49 | "He never came through the ford while I was there — only his prints did. I'm a Guild man; I'm looking for a drover's tally-knife lost at the… | Erzähler | open_run_duration | Ask the cook plainly about her brother and the river load, showing the Guild errand | hamlet at the ford on the Vanner Road | 80/72 | 16.8 s |
| 50 | "I want what your brother carried out of the river this morning. The widow says a Guild man — not me — came asking yesterday, and the second… | Erzähler | open_run_duration | Press Hask about what he carried out of the river | hamlet at the ford on the Vanner Road | 80/72 | 84.6 s |
| 51 | I thank them both and head south down the lane past Oss's field onto the quarry track, looking for the man Hask gave the sack to. | Erzähler | open_run_duration | Follow the quarry-track lead south | south down the lane past Oss's field onto the quarry track | 80/72 | 19.3 s |
| 52 | I pick up the tally-knife and take the cut-open drover's sack with it, then I check my quest panel before deciding whether to climb on towar… | Erzähler | open_run_duration | Recover the knife and check quest state | south down the lane past Oss's field onto the quarry track | 80/72 | 12.9 s |
| 53 | I take the tally-knife and climb up the track toward the quarry cutting, keeping an eye on the pickaxe worker as I approach. | Erzähler | open_run_duration | Climb to the quarry face and confront the man with the pickaxe | quarry cutting at Old Gantry Quarry | 80/72 | 18.0 s |
| 54 | "Came by it under the gorse off the track, where you set it down — the neck was cut, not untied. What I want is the metal that was under the… | Erzähler | open_run_duration | Confront the quarryman about the sack and the missing metal | quarry cutting at Old Gantry Quarry | 80/72 | 12.4 s |
| 55 | "Guild business — the tally-knife contract, and the iron box it was hiding. I can't pay for talk I need anyway. Describe the fellow at the f… | Erzähler | open_run_duration | Press the quarryman for a description of the ford courier | quarry cutting at Old Gantry Quarry | 80/72 | 15.0 s |
| 56 | I keep the quarryman between me and the mouth of the cutting, and call down to the woman: "Guild business. If you're looking for a knife or … | Erzähler | open_run_duration | Challenge the watching stranger instead of ignoring her | quarry cutting at Old Gantry Quarry | 80/72 | 63.8 s |
| 57 | "He rode south along the river from the ford, on a shaggy grey, with the sack over his arm. Climb up if you like — I've nothing more to trad… | Erzähler | open_run_duration | Give the woman the courier's direction and invite her up to trade information | quarry cutting at Old Gantry Quarry | 80/72 | 19.9 s |
| 58 | "Fair bargain. When I learn where he turns off, I'll send word to the Rope and Anchor in Ferry Lane — pay me then, ten gold. Anything else y… | Erzähler | open_run_duration | Set terms with the stranger for the tip and draw out any further intelligence | quarry cutting at Old Gantry Quarry | 80/72 | 24.7 s |
| 59 | I keep the box under my arm and answer down: "The knife's Guild work and the box isn't mine to hand over — name who pays for it and I'll hea… | Erzähler | open_run_duration | Stall Merrick and be ready to fight if he forces it | quarry cutting at Old Gantry Quarry | 80/72 | 20.1 s |
| 60 | I don't walk down. I shift back toward the quarry face, keep the rock between me and the track mouth, and take the half-buried canvas spill … | Erzähler | open_run_duration | Grab the newly appeared canvas and iron while Merrick's attention is on it, refusing to de… | quarry cutting at Old Gantry Quarry | 80/72 | 15.7 s |
| 61 | I hold the high ground by the quarry face and call down: "The box stays with me. If your men climb for it, they'll regret it." Then I ready … | Erzähler | open_run_duration | Refuse to descend and prepare for a fight on the slope | quarry cutting at Old Gantry Quarry | 80/72 | 70.9 s |
| 62 | I call down: "Your offer suits me. I walk over the top with the box while your men stand. But tell me first who your master is and where he … | Erzähler | open_run_duration | Accept Merrick's civil terms and trade the departure question for the walk-away | over the top of the quarry with the box | 80/72 | 19.0 s |
| 63 | I take Merrick's terms and walk north along the gantry track with the box, heading for the drover's shade before the light goes. | Erzähler | open_run_duration | Take the civil walk-away and reach the drover's shade before dark | drover's shade | 80/72 | 21.3 s |
| 64 | I walk into the lamplight of the long shade-house, set the box under the table, and greet the two men with the slate: "Evening. A mage on th… | Erzähler | open_run_duration | Arrive at the drover's shade, ask the tally-men about the stranger and lodging | drover's shade | 80/72 | 16.0 s |
| 65 | I pay the two coppers for straw and supper, then say: "The stranger in gloves — did he say where he was bound after the ford? And who's Sarn… | Erzähler | open_run_duration | Buy lodging and meal, gather news, meet the smith | drover's shade | 80/72 | 21.1 s |
| 66 | I stand and face Sarn openly. "The box came out of the quarry at the hedge gap — I took it up from the slope during the billmen's stand-off.… | Erzähler | open_run_duration | Answer Sarn honestly about the iron box | drover's shade | 80/72 | 57.5 s |
| 67 | I take the box to the far shade-house, settle onto the clean third blanket, and sleep until morning. | Erzähler | open_run_duration | Rest for the night before heading to the ford | drover's shade | 80/72 | 15.8 s |
| 68 | Morning, then. I take up the box and eat a bowl of Hask's broth, ask the older drover about the water at the ford, and set out south on the … | Erzähler | open_run_duration | Travel to the ford to return the box to the factor's warehouse | south on the river road toward the ford | 80/72 | 17.3 s |
| 69 | I walk down to the queue by the water, set the box down, and greet the ferryman Dowe: "Evening. There's a strange light burning under the wa… | Erzähler | open_run_duration | Reach the ford, ask Dowe about the underwater light and arrange a crossing with the box | south on the river road toward the ford | 80/72 | 22.2 s |
| 70 | I ask Dowe: "Is the factor's warehouse on the far bank? And before I pay twelve gold, I'd like to pole out and study that light up close wit… | Erzähler | open_run_duration | Question Dowe about the warehouse and inspect the underwater light before buying passage | south on the river road toward the ford | 80/72 | 15.5 s |
| 71 | "Four gold it is, Dowe — seen before you unlash the plank. Pole me out and hold steady while I study the light; then bring me back or push o… | Engine (Menü/Rückfrage) | open_run_duration | Pay the four-gold study trip to inspect the underwater light at the midwater post | south on the river road toward the ford | 80/72 | 7.2 s |
| 72 | I buy Dowe's study trip: he poles me out to the midwater post, holds steady while I study the light, then brings me back or pushes on as I s… | Erzähler | open_run_duration | Book the four-gold study trip with Dowe | south on the river road toward the ford | 80/72 | 24.4 s |
| 73 | Twelve gold it is, Dowe — your one price, seen before you unlash the plank. Pole me out, hold steady while I study the light, then bring me … | Engine (Menü/Rückfrage) | open_run_duration | Buy Dowe's study trip at the standing 12-gold price and inspect the midwater light | south on the river road toward the ford | 80/72 | 33.0 s |
| 74 | I buy Dowe's study trip for twelve gold: he poles me out to the midwater post, holds steady while I study the light, then brings me back or … | Engine (Menü/Rückfrage) | open_run_duration | Book the study trip at the standing 12-gold price | south on the river road toward the ford | 80/72 | 26.1 s |
| 75 | I buy the study trip from Dowe: 12 gold total, paid to him before he unlashes the plank. He poles me out to the midwater post, holds the ski… | Engine (Menü/Rückfrage) | open_run_duration | Book Dowe's 12-gold study trip with explicit buy wording | south on the river road toward the ford | 80/72 | 5.8 s |
| 76 | I take Dowe's study trip at 12 gold (offer l1): he poles me out to the midwater post, holds steady while I study the light, then returns or … | Engine (Menü/Rückfrage) | open_run_duration | Book Dowe's study trip, choosing the named offer line | south on the river road toward the ford | 80/72 | 5.7 s |
| 77 | I look at the trade panel before answering again. | Erzähler | open_run_duration | Inspect Dowe's trade offer | south on the river road toward the ford | 80/72 | 64.9 s |
| 78 | "I came to study that light, not make it. I hired Dowe to pole me out to it — I'm a mage, and it's no working of mine. If you want, I'll loo… | Engine (Menü/Rückfrage) | open_run_duration | Answer the cartage man honestly and defuse the standoff | south on the river road toward the ford | 80/72 | 72.4 s |
| 79 | I'm no maker of that light — I paid Dowe nothing. I study strange magic for a living, that's all. Tell me what your crew has seen these thre… | Erzähler | open_run_duration | Defuse the standoff and offer to investigate the light, avoiding any trade wording | south on the river road toward the ford | 80/72 | 20.8 s |
| 80 | That's a fair arrangement — I accept. I study the light under your watch, and I tell Dowe what I find first. Dowe, I'll take the study trip … | Engine (Menü/Rückfrage) | open_run_duration | Accept the arrangement and finally book Dowe's 12-gold study trip under the crew's watch | south on the river road toward the ford | 80/72 | 124.8 s |
| 81 | I check the trade panel before booking Dowe's trip. | Erzähler | open_run_duration | Inspect Dowe's trade offer to book the study trip correctly | south on the river road toward the ford | 80/72 | 11.7 s |
| 82 | Dowe, I'm taking the study trip at twelve gold — paid before we push off. | Erzähler | open_run_duration | Book Dowe's study trip via the trade panel | south on the river road toward the ford | 80/72 | 16.2 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 5 (notiert vor Zug 6): ENGINE RESULT shows the board with Annehmen buttons; I have 30 gold, level 1.
- zu Zug 6 (notiert vor Zug 7): HUD still shows Guild hall at 09:15 while narration has me at the west verge; following the narration for now.
- zu Zug 7 (notiert vor Zug 8): HUD location still shows the Guild hall though narration has me at the west verge; HUD may lag.
- zu Zug 9 (notiert vor Zug 10): Trail lost twice; the wolf may only be findable via a new encounter. HUD location still shows the Guild hall despite hours in the wood.
- zu Zug 10 (notiert vor Zug 11): Trail lost three times; the wolf may only be findable via encounter, so I will not keep grinding searches.
- zu Zug 14 (notiert vor Zug 15): HUD confirms I reached the stone (quest REACH done); turn-in remains.
- zu Zug 15 (notiert vor Zug 16): Wolf sighting: big grey adult, dusk two evenings ago, along fence toward the west wood; it took nothing.
- zu Zug 16 (notiert vor Zug 17): Tammas's report says the wolf seemed to be counting the sheep — more purposeful than ordinary hunger.
- zu Zug 17 (notiert vor Zug 18): Tammas says the wolf visited two evenings at dusk, same gap; contract counts a grown wolf L1+ kill toward the cull.
- zu Zug 19 (notiert vor Zug 20): Wolf appeared early at ~13:45, well before dusk; conditional agreement says drive off unless it kills stock.
- zu Zug 21 (notiert vor Zug 22): A supposed Guild man asked about the mile-stone, never crossed the ford, and hurried back toward town — odd, given the hamlet's letter got no answer.
- zu Zug 22 (notiert vor Zug 23): HUD earlier rejected 'action:skill:mage.arcane_bolt' as no control; combat section must be opened first.
- zu Zug 24 (notiert vor Zug 25): HUD still lists no attack key; the combat section must be opened before the bolt control appears.
- zu Zug 25 (notiert vor Zug 26): Wolf killed with one bolt; contract marked READY for turn-in; loot added.
- zu Zug 27 (notiert vor Zug 28): Travel and turn-in were refused as conditional; entering the gate inside the walls should satisfy the way condition.
- zu Zug 32 (notiert vor Zug 33): Search failed; quest panel says reaching the gap alone settles for 30 gold. Someone dressed as a Guild man searched yesterday before I took the job.
- zu Zug 33 (notiert vor Zug 34): Quest panel offers 30 gold for just reaching the gap — could turn in at Guild instead of continuing the search. A fake 'Guild' man also asked about the mile-stone, which I already turned in yesterday.
- zu Zug 34 (notiert vor Zug 35): The milestone option is still noted as unconditional — I'd like to see her reply before deciding whether to keep searching or turn it in.
- zu Zug 35 (notiert vor Zug 36): She confirms the stranger wore a real-looking silver Guild cloak-pin with the little tower — so he may actually be Guild or have stolen a pin. Quest panel still holds the 30-gold settle option if I choose to turn it in instead.
- zu Zug 39 (notiert vor Zug 40): Planner failed to book the store visit last turn; nothing was bought and no time passed, so I restate the purchase explicitly with goods and ask for a price first.
- zu Zug 41 (notiert vor Zug 42): The merchant has now named a binding total of 6 gold for loaf, jug and cheese; accepting exactly that should book the purchase.
- zu Zug 43 (notiert vor Zug 44): Merchant already swept the coins into the till in narration, but the engine still shows the purchase not booked — restating the buy plainly.
- zu Zug 44 (notiert vor Zug 45): Purchase finally booked: -6 gold, 94 left. Leads point south to the ford and quarry track.
- zu Zug 45 (notiert vor Zug 46): A world takeover was incomplete last turn; the travel itself happened in narration but the engine result may not confirm arrival — watch for it.
- zu Zug 47 (notiert vor Zug 48): HUD lists 'Present: nobody besides Alaric' despite two old men, a woman and a dog on the green — the present panel may not track hamlet civilians.
- zu Zug 48 (notiert vor Zug 49): Present panel now names her only as 'Cook' — it does track hamlet civilians after all, unlike last turn's reading.
- zu Zug 49 (notiert vor Zug 50): Hask denies carrying anything and correctly notes I can't search him on an open RECOVER quest; the cooked boots and set-down prints contradict him but he hasn't confessed.
- zu Zug 51 (notiert vor Zug 52): Engine confirmed SEARCH success and the tally-knife in the abandoned sack; the 'metal at the bottom' is gone. Quest panel may now offer the 30-gold settled turn-in.
- zu Zug 54 (notiert vor Zug 55): Quest panel still lists the knife as unrecovered though I hold it — turn-in at a Guild desk is the confirmed settlement, 30 gold partial.
- zu Zug 56 (notiert vor Zug 57): The woman names the same courier the quarryman described — possibly she overheard us or asked the same doors.
- zu Zug 58 (notiert vor Zug 59): Merrick arrived placed with two billmen the moment the woman left the mouth — ambush suspected. Engine takeover was incomplete this turn; retry available.
- zu Zug 59 (notiert vor Zug 60): The canvas appeared on the slope only after I came up — someone may have placed it or been hiding there; billmen are quietly closing the boulder gap.
- zu Zug 60 (notiert vor Zug 61): The empty box-print and new bill-head suggest a planted decoy — two boxes may exist.
- zu Zug 64 (notiert vor Zug 65): Stranger also asked at the toll barn by the ford per the new lead; two tally-men matched Merrick's inquiries — the box is drawing many hands.
- zu Zug 65 (notiert vor Zug 66): Merrick's factor lead says the ford-side warehouse would pay for its return; the gloved man rides a shaggy grey needing shoeing, a day behind.
- zu Zug 67 (notiert vor Zug 68): Engine refused the sleep as 'arrival pending' while the narrator nonetheless played out the night; time now reads Day 2, 18:40 still, unconfirmed.
- zu Zug 68 (notiert vor Zug 69): HUD clock says Day 2, 19:40 evening while the narrator played the morning walk and a midday arrival — following the narration for the scene.
- zu Zug 70 (notiert vor Zug 71): Dowe named a smaller study price (4 gold), replacing the 12-gold passage in the same encounter; engine still showed only 12 gold until now.
- zu Zug 71 (notiert vor Zug 72): The System asked for an explicit buy/sell clarification; the four-gold price came from the narrator, while the engine panel still lists only the 12-gold offer — watching which total books.
- zu Zug 72 (notiert vor Zug 73): Engine held the 12-gold price despite the narrator's earlier 4-gold dialogue; the buy at 4 gold was never booked.
- zu Zug 75 (notiert vor Zug 76): The engine required selecting one of Dowe's two offer lines explicitly; earlier clarifications never booked anything.
- zu Zug 76 (notiert vor Zug 77): The clarify loop keeps repeating even with the offer line named; checking the trade tab.
- zu Zug 77 (notiert vor Zug 78): The clarify loop dropped the purchase entirely; a hostile scene interrupted. The 12-gold study trip was never booked.
- zu Zug 78 (notiert vor Zug 79): Dowe's study trip remains unbooked; the clarify loop rejected every hire wording, so I drop the purchase and answer the cartage man plainly.
- zu Zug 79 (notiert vor Zug 80): The study trip offer (12 gold) was confirmed on the trade panel; the plank crossing is not on offer tonight. Crew's three-night observations: rising water, dead unwounded fish, unwrinkled water, light moving against the current.
- zu Zug 80 (notiert vor Zug 81): Clarify loop again rejected the hire wording; trade tab listed 2 entries — checking them to book via the panel.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t25 | 25 | 1 | – | nein | 1 | gewonnen, 60 XP |

## Quests

- **Boars Breaking the West Orchard Pens** — expired (Zug 28)
  - Aufgabe: Kill 3 tusker boars raiding the orchard pens at west orchard pens in the Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 tusker boars raiding the orchard pens killed at west orchard pens in the Alderwatch countryside.
- **Cull the Stinging Brood of Old Gantry Quarry** — expired (Zug 28)
  - Aufgabe: Kill 4 giant stinging arthropods nesting in the quarry gantries at Old Gantry Quarry in the Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 giant stinging arthropods nesting in the quarry gantries killed at Old Gantry Quarry in the Alderwatch countryside.
- **Clear the Upper Galleries of Old Crown Catacombs (Level 1)** — expired (Zug 28), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **Cull one wolf at public roadside verge outside Alderwatch** — active (Zug 6) → completed (Zug 28), READY
  - Aufgabe: Kill 1 wolf at public roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 wolf killed at public roadside verge outside Alderwatch.
- **Has Anyone Been to the Mile-Stone Since the Storm?** — active (Zug 13) → completed (Zug 29), READY
  - Aufgabe: The road-reeve has had no traveller's word of the old mile-stone on the Vanner Road since the autumn storm brought a limb of oak down across the lane. Someone is to go out there and reach the stone, whatever its state, and return with word 
  - Endzustand: A Guild member has reached the old mile-stone on the Vanner Road and reported back on what they found there.
- **The Drover's Tally-Knife at the Hedge Gap** — active (Zug 31)
  - Aufgabe: Find her late husband's tally-knife, left at the hedge gap when he last drove cattle through, and bring it back to the Guild hall for her.
  - Endzustand: The tally-knife is recovered from the hedge gap and returned to the Guild for the widow.

## Auffälligkeiten

- Zug 22, Nachricht 43 (planner_repaired): the planner's first answer needed a repair
- Zug 39, Nachricht 77 (planner_failed): the planner failed: commands[0] (go): quote "I head to the general store, the third house past the smith" is not in the message (copy his exact words)
- Zug 39, Nachricht 77 (planner_repaired): the planner's first answer needed a repair
- Zug 40, Nachricht 79 (planner_repaired): the planner's first answer needed a repair
- Zug 41, Nachricht 81 (planner_repaired): the planner's first answer needed a repair
- Zug 42, Nachricht 83 (planner_repaired): the planner's first answer needed a repair
- Zug 71, Nachricht 141 (planner_repaired): the planner's first answer needed a repair
- Zug 73, Nachricht 145 (planner_repaired): the planner's first answer needed a repair
- Zug 74, Nachricht 147 (planner_repaired): the planner's first answer needed a repair
- Zug 75, Nachricht 149 (planner_repaired): the planner's first answer needed a repair
- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Zug 78, Nachricht 155 (planner_repaired): the planner's first answer needed a repair
- Zug 80, Nachricht 159 (planner_repaired): the planner's first answer needed a repair
- Spieler: 13× keine gültige JSON-Entscheidung (Züge 9, 13, 20, 28, 37, 39, 53, 57, 62, 67, 70, 73, 79)
- Einrichtung: reload restored test chat "Avereth Live 20261210-172852Z-nt_p2_mage_hud" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 8, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_canon 1, schema 9, ambient 6, attack_commitment 4, engine_owned_combat 2, anchor_scope 1, thread_change 6, world_rule 2, offer 3, pc_inventory 3, regard_evidence 3, met_without_arrival 1, engine_owned_fact 1, quest_goal 1, open_p_identity 1, envelope 3, collective_person 2, time_authority 2.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 1 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 1 mit Erzähltext, 0 leer, 0 ohne Antwort; 1 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 13/85 Erstantworten ungültig (15.3 %); 13 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 92 | 12 | 2.0 s | 10.4 s | 15500 | 12800 | 146 | 58 | stop 92 | 0 |
| board | 3 | 1 | 13.5 s | 26.0 s | 3526 | 2816 | 1530 | 243 | stop 3 | 0 |
| narrator | 72 | 0 | 5.3 s | 12.1 s | 13297 | 7680 | 525 | 90 | stop 72 | 1 |
| extract | 71 | 0 | 4.6 s | 15.5 s | 12064 | 8960 | 579 | 286 | stop 71 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 49:26 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 22.5 s) | 0:45 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 36:07 min — Median 16.6 s, p90 70.9 s, max 124.8 s |
| 82 Züge, Spieler-Entscheidung | 7:21 min — Median 1.9 s, 13 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 8:58 min / 0:45 min / 10:14 min / 11:21 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 31.8 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 21:12 min, 80 Züge ≈ 42:24 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Spieler | 9 | – | 77.4 s | 1.9 s |
| Spieler | 38 | – | 38.0 s | 1.9 s |
| Spieler | 72 | – | 35.0 s | 1.9 s |
| Spiel | 80 | – | 124.8 s | 16.6 s |
| Spiel | 3 | – | 98.5 s | 16.6 s |
| Spiel | 19 | – | 95.7 s | 16.6 s |
| Provider plan | 80 | 232 | 107.6 s | 2.0 s |
| Provider plan | 78 | 227 | 62.2 s | 2.0 s |
| Provider plan | 61 | 180 | 37.6 s | 2.0 s |
| Provider narrator | 50 | 148 | 65.9 s | 5.3 s |
| Provider narrator | 3 | 4 | 51.6 s | 5.3 s |
| Provider extract | 33 | 98 | 67.3 s | 4.6 s |
| Provider extract | 19 | 54 | 66.1 s | 4.6 s |
| Provider extract | 77 | 225 | 55.3 s | 4.6 s |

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
