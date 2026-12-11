# Avereth Live-Test 20261211-063909Z-nu_free_w_v3

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** nu_free_w_v3 („Nutzertest freie Kampagne Warrior (Nutzerprofil)“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8794, Temperatur 0.8), Stil: Warrior: blunt and practical, likes clear jobs and a fair fight, friendly to people who are friendly to him.
- **Züge:** 82 · **Dauer:** 21:49 min · **LLM-Aufrufe der Engine/des Erzählers:** 219
- **Beobachtete Abdeckung:** 11 unterschiedliche gebuchte Reiseziele · 5 Kämpfe · 0 Verkäufe (0 gold Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 1 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 2
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | b7dc955981df (HEAD) — **nicht committete Änderungen:** avereth-engine/node_modules |
| SillyTavern | 1.19.1 (/tmp/avereth-st-sandbox/SillyTavern), isolierte Instanz auf Port 8161, Start 16.5 s |
| Browser | chromium 158.0.8127.88 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8794/r/P3-W-43001-N8/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8794/r/P3-W-43001-N8/api/v1/models: 438 Modell(e) (google/gemini-nano-banana-3, meta/muse-ember-1.1:free, qwen/qwen4-35b-a3b, qwen/qwen4-35b-a3b:tee, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, amazon/ergo-1.0:tee, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, thinkingmachines/inkling-2-mini:tee, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, inclusionai/ling-3.2-flash, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, google/gemini-nano-banana-2.1:batch, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, qwen/qwen3.8-27b:tee, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, google/gemini-3.1-flash-lite-image:batch, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, qwen/qwen3.6-27b:tee, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, z-ai/glm-5.1:tee, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-26b-a4b-it:tee, google/gemma-4-31b-it, google/gemma-4-31b-it:free, google/gemma-4-31b-it:tee, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-27b:tee, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261211-063909Z-nu_free_w_v3“, Seed 43001 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 82 | 164 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | *i pick warrior* | Engine (Menü/Rückfrage) | creation_complete | choose the warrior class | public roadside verge outside Alderwatch | 80/60 | 3.3 s |
| 2 | heavy slash and guard | Engine (Menü/Rückfrage) | creation_complete | pick starter skills | public roadside verge outside Alderwatch | 85/60 | 3.3 s |
| 3 | *i head into town to find the adventurers guild* | Erzähler | open_run_duration | go to the guild | Adventurers' Guild hall, Alderwatch | 85/60 | 16.7 s |
| 4 | *i walk up to the counter and say* good morning my name is alaric and im here to register | Erzähler | open_run_duration | register at the guild | Adventurers' Guild hall, Alderwatch | 85/60 | 7.1 s |
| 5 | *i pay the twenty gold* alaric, from here in alderwatch | Erzähler | open_run_duration | pay registration | Adventurers' Guild hall, Alderwatch | 85/60 | 7.7 s |
| 6 | thank you *i say and go look at the board* | Erzähler | open_run_duration | look at the questboard | Adventurers' Guild hall, Alderwatch | 85/60 | 8.2 s |
| 7 | *i take the marsh adder notice and bring it to the counter* ill start with this one | Erzähler | open_run_duration | accept the marsh adder quest | Adventurers' Guild hall, Alderwatch | 85/60 | 10.0 s |
| 8 | thanks beth, see you at the weir *i say and head out east along the towpath* | Erzähler | open_run_duration | head to the second weir | the reed beds at the Reed Court, Alderwatch countryside | 85/60 | 9.5 s |
| 9 | *i walk over to the poles and call out* beth? im here about your adder, point me at it | Erzähler | open_run_duration | find Beth at the weir | the reed beds at the Reed Court, Alderwatch countryside | 85/60 | 10.3 s |
| 10 | *i check my blade and say* sit and watch then beth, point me at the willow and ill go from there | Erzähler | open_run_duration | hunt the adder, Beth watching from bank | the reed beds at the Reed Court, Alderwatch countryside | 85/60 | 8.7 s |
| 11 | *i edge along the bank toward the willow, eyes on the slack water, sword hand loose* | Erzähler | open_run_duration | hunt the adder | the reed beds at the Reed Court, Alderwatch countryside | 85/60 | 8.7 s |
| 12 | heard that piping too beth, watch yourself *i say and ready my sword, moving along the willow roots toward where it sank* | Erzähler | open_run_duration | start the fight on the adder | the reed beds at the Reed Court, Alderwatch countryside | 85/60 | 9.7 s |
| 13 | *i plant my feet on the spit and wait for the head to strike first, sword ready* | Erzähler | open_run_duration | hold position and fight the adder defensively | the reed beds at the Reed Court, Alderwatch countryside | 85/60 | 7.9 s |
| 14 | *i stay planted, blade low and ready, waiting for the strike* | Erzähler | open_run_duration | let the adder strike first | the reed beds at the Reed Court, Alderwatch countryside | 85/60 | 6.9 s |
| 15 | now *i snap my blade up at the strike* | Erzähler | open_run_duration | meet the strike with my attack | the reed beds at the Reed Court, Alderwatch countryside | 79/60 | 11.4 s |
| 16 | one more cut *i say and press in with a heavy slash* | Erzähler | open_run_duration | finish the adder | the reed beds at the Reed Court, Alderwatch countryside | 79/60 | 9.1 s |
| 17 | good fight *i say, wiping my blade clean on the reeds* ill head back to the guild and turn this in *i nod to beth and head back toward town* | Erzähler | open_run_duration | turn in the quest | Adventurers' Guild hall, Alderwatch | 79/60 | 9.3 s |
| 18 | *i sign the ledger* thanks *i say and pocket the coin* | Erzähler | open_run_duration | collect payout | Adventurers' Guild hall, Alderwatch | 79/60 | 9.3 s |
| 19 | #assign str 2 vit 2 con 1 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Alderwatch | 79/60 | 3.4 s |
| 20 | #assign str 2 vit 2 agi 1 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Alderwatch | 79/60 | 3.3 s |
| 21 | *i thank her and head out to one of the temples to get the punctures seen to* | Erzähler | open_run_duration | get healed at the temple | Temple of the Shepherd of Waters | 79/60 | 10.8 s |
| 22 | the prayer and salve *i say and pay the one gold* | Erzähler | open_run_duration | get the wounds treated | Temple of the Shepherd of Waters | 79/60 | 8.7 s |
| 23 | the prayer and salve please | Erzähler | open_run_duration | pay the temple treatment | Temple of the Shepherd of Waters | 79/60 | 9.0 s |
| 24 | #pay dec.pay.t20.1 | System (Befehl) | open_run_duration | pay the temple treatment | Temple of the Shepherd of Waters | 79/60 | 3.3 s |
| 25 | *i thank the priests and head back to the guild to look at the board again* | Erzähler | open_run_duration | back to the guild board | Adventurers' Guild hall, Alderwatch | 79/60 | 10.0 s |
| 26 | *i point at the wolf cull slip* this one please | Erzähler | open_run_duration | accept the wolf cull job | Adventurers' Guild hall, Alderwatch | 79/60 | 9.6 s |
| 27 | nah im off *i say and head out west towards sheepcote downs* | Erzähler |  | head to sheepcote downs | Sheepcote Downs, Alderwatch countryside | 79/60 | 12.7 s |
| 28 | *i nod and walk over to Hulda* aye, im here about the wolves. where do you reckon i find them? | Erzähler | open_run_duration | talk to Hulda about the wolves | Sheepcote Downs, Alderwatch countryside | 79/60 | 10.1 s |
| 29 | *i nod* the carcass sounds best. ill take them coming back to it *i shoulder my sword and start up over the ridge* | Erzähler | open_run_duration | hunt the carcass site | Sheepcote Downs, Alderwatch countryside | 79/60 | 12.5 s |
| 30 | *i settle down behind the hawthorn near the carcass and wait for the light to go low* | Erzähler | open_run_duration | wait for wolves at the carcass | Sheepcote Downs, Alderwatch countryside | 79/60 | 8.5 s |
| 31 | *i stay still and wait to see what the fox does* | Erzähler | open_run_duration | wait it out | Sheepcote Downs, Alderwatch countryside | 79/60 | 12.4 s |
| 32 | *i slowly draw my sword and step out of the hawthorn, putting the carcass at my back* | Erzähler | open_run_duration | face the wolves | Sheepcote Downs, Alderwatch countryside | 79/60 | 12.0 s |
| 33 | *i close the gap toward the circling wolf, blade low, watching the drain for the third* | Erzähler | open_run_duration | close with the circling wolf | Sheepcote Downs, Alderwatch countryside | 78/60 | 11.3 s |
| 34 | *i swing the heavy slash at the big wolf* | Erzähler | open_run_duration | heavy slash the big wolf | Sheepcote Downs, Alderwatch countryside | 78/60 | 10.3 s |
| 35 | #assign str 3 vit 2 | System (Befehl) | open_run_duration | spend stat points | Sheepcote Downs, Alderwatch countryside | 78/60 | 3.3 s |
| 36 | *i lean on my sword a moment and listen for the other two wolves* | Erzähler |  | wait and listen | Sheepcote Downs, Alderwatch countryside | 78/60 | 7.3 s |
| 37 | *i go back to the ewe and stand guard over it, watching the dark below* | Erzähler | open_run_duration | guard the ewe for the other two wolves | Sheepcote Downs, Alderwatch countryside | 78/60 | 10.0 s |
| 38 | *i keep my sword ready and watch the slope by the drain for the third wolf* | Erzähler | open_run_duration | stand guard for the remaining wolf | Sheepcote Downs, Alderwatch countryside | 78/60 | 9.8 s |
| 39 | *i stay put at the drain and wait for first light, then track it* | Erzähler | open_run_duration | wait for dawn to track the third wolf | Sheepcote Downs, Alderwatch countryside | 78/60 | 12.8 s |
| 40 | *i meet the big one with a heavy slash* | Erzähler | open_run_duration | fight the wolves | Sheepcote Downs, Alderwatch countryside | 73/60 | 14.2 s |
| 41 |  | Erzähler | open_run_duration | finish the last wolf with heavy slash | Sheepcote Downs, Alderwatch countryside | 73/60 | 10.1 s |
| 42 | *i head back to the steading to return the ewe* | Erzähler |  | return the ewe | shepherd's fold on Sheepcote Downs | 73/60 | 16.5 s |
| 43 | *i sit at her table* thank you. and here *i hold out the pelts and fangs* earned them off your flock | Erzähler | open_run_duration | accept the meal and hand over the wolf loot | shepherd's fold on Sheepcote Downs | 73/60 | 14.4 s |
| 44 | *i eat the pottage while she watches* i tracked four dens by daylight, i found no fifth. if one shows up youll hear it from me *i say* | Erzähler | open_run_duration | take her coin and settle in | shepherd's fold on Sheepcote Downs | 73/60 | 11.4 s |
| 45 | #pay dec.pay.t39.r1 | System (Befehl) | open_run_duration | take Hulda's coin for the wolves | shepherd's fold on Sheepcote Downs | 73/60 | 3.6 s |
| 46 | *i reach for the coins on the table* your coin then, hulda. ill send word by the guild if a fifth shows | Erzähler | open_run_duration | settle the payment for the wolf loot | shepherd's fold on Sheepcote Downs | 73/60 | 15.2 s |
| 47 | *i stop at the gate* ill take the work. and i heard a third wolf below the combe last night — your fifth may be denned there | Erzähler | open_run_duration | accept the offer and report the howls | shepherd's fold on Sheepcote Downs | 73/60 | 14.3 s |
| 48 | *i nod and take the east road down* | Erzähler |  | head back toward town and rest | the east road down | 73/60 | 10.9 s |
| 49 | *i take the left track toward alderwatch* | Erzähler |  | head into town and collect the guild wage | Alderwatch | 73/60 | 15.4 s |
| 50 | *i walk to the counter and say* back with the four. hulda will vouch for the cull — wheres my wage? | Erzähler | open_run_duration | collect the wolf cull wage | Adventurers' Guild hall, Alderwatch | 73/60 | 21.3 s |
| 51 | *i turn to the board and read the notices* | Erzähler | open_run_duration | look at the questboard | Adventurers' Guild hall, Alderwatch | 73/60 | 10.2 s |
| 52 | *i take the paper for deadmans rise and bring it to the counter* this one *i say* | Erzähler | open_run_duration | take the easy walk job | Adventurers' Guild hall, Alderwatch | 73/60 | 12.5 s |
| 53 | #assign str 3 vit 2 | System (Befehl) | open_run_duration | spend stat points | Adventurers' Guild hall, Alderwatch | 73/60 | 3.7 s |
| 54 | *i take the slip and head out, then check the travel panel for the way west* | Erzähler | open_run_duration | head out to deadmans rise | shepherd's hut on Deadman's Rise | 73/60 | 12.8 s |
| 55 | *i take the fallen chimney stone and step inside the hut, looking around* | Erzähler | open_run_duration | set foot in the hut, grab the stone | shepherd's hut on Deadman's Rise | 73/60 | 10.4 s |
| 56 | *i set the stone down by the hearth and check the contract slip* | Erzähler | open_run_duration | check turn-in control for the walk the hut job | shepherd's hut on Deadman's Rise | 73/60 | 11.9 s |
| 57 | wolves can wait, thats not my job *i say and head back down the rise toward the guild* | Erzähler | open_run_duration | head back and turn in the contract | Adventurers' Guild hall, Alderwatch | 73/60 | 13.5 s |
| 58 | *i lay the slip on the worn oak and say* quick, and it stands. job done. | Erzähler | open_run_duration | turn in the hut job | Adventurers' Guild hall, Alderwatch | 73/60 | 13.7 s |
| 59 | ill mark it and take the stacks *i say, then nod to the cloaked man on my way out* quiet is fine by me | Erzähler | open_run_duration | take pay, go rest at low hp | Adventurers' Guild hall, Alderwatch | 73/60 | 14.7 s |
| 60 | #assign vit 5 | System (Befehl) | open_run_duration | spend stat points on vitality | Adventurers' Guild hall, Alderwatch | 73/60 | 3.6 s |
| 61 |  | System (Befehl) | open_run_duration | rest until morning to heal | Adventurers' Guild hall, Alderwatch | 160/60 | 4.1 s |
| 62 | *i stretch and roll my shoulders, then take a look at the board* | Erzähler | open_run_duration | take the wolf job | Adventurers' Guild hall, Alderwatch | 160/60 | 23.1 s |
| 63 | *i take the wolf drive notice* seventy for three grown wolves, thats more my size | Erzähler |  | accept the wolf cull | Adventurers' Guild hall, Alderwatch | 160/60 | 15.9 s |
| 64 | *i nod to the cloaked man and head out, making for the shepherd's trail on the north downs* | Erzähler | open_run_duration | head out after the wolves | the combe below the north-edge scree, Sheepcote Downs | 160/60 | 15.4 s |
| 65 | *i read the sign and follow the prints toward the drain, axe out* | Erzähler | open_run_duration | track the wolves at the drain | the two prints toward the drain | 160/60 | 15.8 s |
| 66 | *i set my feet and swing the axe as it closes* | Erzähler | open_run_duration | fight the wolf | the two prints toward the drain | 160/60 | 12.0 s |
| 67 | *i brace and meet its lunge* | Erzähler |  | start the fight properly | the two prints toward the drain | 160/60 | 11.4 s |
| 68 | *i wrench my hip free of its jaws and bring the axe down hard on its skull* | Erzähler | open_run_duration | start the fight and kill the first wolf | the two prints toward the drain | 157/60 | 17.0 s |
| 69 | *i wipe the axe on the grass and wait, listening at the drain with the blade ready* | Erzähler | open_run_duration | see if the third wolf shows itself | the two prints toward the drain | 157/60 | 12.6 s |
| 70 | *i give the drain one last look and back away, then make for the trail* | Erzähler | open_run_duration | leave the drain and head back | the trail | 157/60 | 11.8 s |
| 71 | *i keep along the trail toward the roofs and smoke* | Erzähler | open_run_duration | head for the shepherds fold | the trail | 157/60 | 15.4 s |
| 72 | two more pelts for the count *i say and heft the axe* | Erzähler | open_run_duration | start the fight with the two wolves | the trail | 157/60 | 14.4 s |
| 73 | *i shoulder the axe and walk on toward the fold* | Erzähler | open_run_duration | reach the shepherds fold | shepherd's fold on Sheepcote Downs | 157/60 | 14.7 s |
| 74 | the last two come round your fold at night? *i ask and sit by the water butt to clean up* show me where they get in | Erzähler |  | plan the night ambush with hulda | shepherd's fold on Sheepcote Downs | 157/60 | 19.3 s |
| 75 | *i take the bread and cheese off the table and eat a few bites* two of them left then. ill set for them here tonight at the gap | Erzähler | open_run_duration | eat and plan the night ambush at the broken rail | shepherd's fold on Sheepcote Downs | 157/60 | 15.3 s |
| 76 | *i check the byre pegs and pick out a strong cord and a spare hurdle, then rig them near the gap and settle in to wait for dusk* | Erzähler | open_run_duration | set up the ambush at the rail gap | shepherd's fold on Sheepcote Downs | 157/60 | 16.6 s |
| 77 | *i settle against the bank, hand on the cord, and wait for full dark* | Erzähler | open_run_duration | wait for the wolves at the ambush spot | shepherd's fold on Sheepcote Downs | 157/60 | 24.0 s |
| 78 | *i come up off the bank and take the male at the gap with a heavy slash* | Erzähler | open_run_duration | attack the male wolf at the gap | shepherd's fold on Sheepcote Downs | 157/60 | 16.9 s |
| 79 |  | Erzähler | open_run_duration | close on the male wolf and strike | shepherd's fold on Sheepcote Downs | 157/60 | 12.7 s |
| 80 |  | Erzähler | open_run_duration | step in and heavy slash the she-wolf | shepherd's fold on Sheepcote Downs | 157/60 | 12.4 s |
| 81 | *i lower my sword and let the last one run, then check on the ewes* | Erzähler | open_run_duration | let it go, check the sheep | shepherd's fold on Sheepcote Downs | 157/60 | 14.2 s |
| 82 | *i keep the blade up and wait, eyes on her through the dark* | Erzähler | open_run_duration | guard and let her decide | shepherd's fold on Sheepcote Downs | 157/60 | 11.9 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zum Start (notiert vor Zug 1): no class selection control is listed on the screen, so i typed it
- zu Zug 21 (notiert vor Zug 22): the earlier pay attempt was refused because the offer only becomes binding now, and there is no pay control on the screen yet
- zu Zug 24 (notiert vor Zug 25): the pay card lapsed so the treatment may still be unpaid, wallet still shows 70 gold
- zu Zug 29 (notiert vor Zug 30): search failed, scent carries downwind toward the tarn, could spook them
- zu Zug 32 (notiert vor Zug 33): HUD notes say heavy slash cannot reach a LONG target yet; my earlier strike never went through.
- zu Zug 45 (notiert vor Zug 46): the payment card lapsed before i could pay, so the 8 gold likely never changed hands
- zu Zug 46 (notiert vor Zug 47): the earlier payment card lapsed, so hulda's coin may not have actually changed hands despite her nod.
- zu Zug 60 (notiert vor Zug 61): rest pane is already open
- zu Zug 66 (notiert vor Zug 67): combat needed opening via the folded control after the failed swing
- zu Zug 67 (notiert vor Zug 68): combat keeps refusing free narration until i fold open the combat-start control first
- zu Zug 78 (notiert vor Zug 79): last turn my hud pick failed because no target was selected, so i aim at the male now
- zu Zug 79 (notiert vor Zug 80): the male pulled back to medium, seems to be leaving the fight
- zu Zug 80 (notiert vor Zug 81): the male wolf fled to long range and no end-turn control is shown, so i just passed with words

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t15 | 15 | 1 | – | nein | 1 | gewonnen, 75 XP |
| enc.t30 | 33 | 2 | – | nein | 2 | gewonnen, 120 XP |
| enc.t36 | 40 | 2 | – | nein | 2 | gewonnen, 180 XP |
| enc.t61 | 68 | 1 | – | nein | 1 | gewonnen, 180 XP |
| enc.t72 | 79 | 1 | 1 (1: aware) | nein | 1 | gewonnen, 145 XP |

## Quests

- **Marsh Adder in the Reed Court** — active (Zug 7) → completed (Zug 17), READY
  - Aufgabe: Kill 1 giant marsh adder at the reed beds at the Reed Court, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 giant marsh adder killed at the reed beds at the Reed Court, Alderwatch countryside.
- **Wolf Cull at Sheepcote Downs** — active (Zug 26) → completed (Zug 50)
  - Aufgabe: Kill 4 gray wolf at Sheepcote Downs, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 gray wolf killed at Sheepcote Downs, Alderwatch countryside.
- **Boars in the Cider Orchard** — expired (Zug 50)
  - Aufgabe: Kill 2 tusked wild boar at Bramwen's cider orchard, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 2 tusked wild boar killed at Bramwen's cider orchard, Alderwatch countryside.
- **Clear the Old Crown Catacombs, Level 1** — expired (Zug 50), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **The Verger's Silver Censer** — expired (Zug 50)
  - Aufgabe: Verger Odo lent his silver censer to the old shepherd's hut on Deadman's Rise for a blessing before winter and never went back for it. The Guild is asked to fetch the censer from the hut and return it to the Guild hall.
  - Endzustand: The silver censer is recovered from the shepherd's hut on Deadman's Rise and returned to the Adventurers' Guild hall.
- **Marsh Adder at the Reed Court** — expired (Zug 62)
  - Aufgabe: Kill 1 giant marsh adder at the reed beds at the Reed Court, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 giant marsh adder killed at the reed beds at the Reed Court, Alderwatch countryside.
- **Wolves Bolding Down on Sheepcote** — expired (Zug 62)
  - Aufgabe: Kill 4 gray wolves at Sheepcote Downs, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 gray wolves killed at Sheepcote Downs, Alderwatch countryside.
- **The Old Tusk of Bramwen's Orchard** — expired (Zug 62)
  - Aufgabe: Kill 1 tusked wild boar at Bramwen's cider orchard, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 tusked wild boar killed at Bramwen's cider orchard, Alderwatch countryside.
- **Secure the Upper Galleries of the Old Crown Catacombs** — expired (Zug 62), Dungeon loc.old_crown_catacombs Ebene 1
  - Aufgabe: Clear level 1 of Old Crown Catacombs. Risk: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.
  - Endzustand: Level 1 of Old Crown Catacombs is clear.
- **Walk the Hut on Deadman's Rise** — active (Zug 52) → completed (Zug 58), READY
  - Aufgabe: Since the last storm broke, old Fenwick has not dared the climb. Someone is to go up Deadman's Rise to the shepherd's hut there and set foot inside it, and return to the Guild hall to say they have been.
  - Endzustand: The shepherd's hut on Deadman's Rise has been visited by a Guild hand, who has returned to Alderwatch.
- **Drive Down the Sheepcote Wolves** — active (Zug 63)
  - Aufgabe: Kill 3 gray wolf at Sheepcote Downs, Alderwatch countryside. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 3 gray wolf killed at Sheepcote Downs, Alderwatch countryside.

## Auffälligkeiten

- Zug 76, Nachricht 151 (planner_repaired): the planner's first answer needed a repair
- Zug 79, Nachricht 157 (group_stayed_out): fight enc.t72: 1 member(s) of the fought group stayed out though he was not hidden (mon.monwolves_trail_pair_1)
- Spieler: 31× keine gültige JSON-Entscheidung (Züge 4, 6, 8, 10, 11, 17, 18, 19, 21, 22, 25, 28, 30, 36, 37, 38, 42, 43, 49, 50, 55, 60, 65, 70, 73, 74, 76, 77, 79)
- Spieler: 1× Nachricht zu lang (Erzählung statt Spielerzug), einmal nachgefragt (Züge 47)
- Einrichtung: reload restored test chat "Avereth Live 20261211-063909Z-nu_free_w_v3" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 0, NOT TAKEN 1, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: regard_evidence 7, offer 2, schema 2, thread_change 4, engine_owned_fact 2, group_unclear 1, world_rule 4, quest_count 4, attack_commitment 5, guild_payout 1, anchor_scope 1, time_authority 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 29/93 Erstantworten ungültig (31.2 %); 32 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 70 | 1 | 1.1 s | 2.7 s | 14941 | 12800 | 99 | 48 | stop 70 | 0 |
| board | 5 | 2 | 5.4 s | 7.7 s | 3610 | 1792 | 1532 | 286 | stop 5 | 0 |
| narrator | 72 | 0 | 3.3 s | 4.7 s | 13233 | 9216 | 447 | 65 | stop 72 | 0 |
| extract | 72 | 0 | 2.4 s | 4.9 s | 11785 | 8960 | 335 | 187 | stop 72 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 21:49 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 16.5 s) | 0:40 min |
| 82 Züge, Spiel (Senden bis HUD nach der Extraktion) | 15:29 min — Median 11.4 s, p90 16.5 s, max 24.0 s |
| 82 Züge, Spieler-Entscheidung | 1:39 min — Median 1.0 s, 31 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 1:43 min / 0:28 min / 4:47 min / 3:15 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 12.5 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 8:22 min, 80 Züge ≈ 16:44 min (ohne Einrichtung) |

## Schutz und Geheimnisse

- Aus dem Profil gelesen (nur lesend): 7 Dateien; danach alle unverändert.
- Profilordner insgesamt (387 Dateien, Größe und Zeit): unverändert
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
