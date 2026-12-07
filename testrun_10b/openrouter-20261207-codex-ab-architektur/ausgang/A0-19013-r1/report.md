# Avereth Live-Test 20261207-135158Z-roadside_livelihood

## Kurzfassung

- **Ergebnis:** abgeschlossen: alle Pflicht-Etappen erreicht
- **Etappen:** 2/2 Pflicht erreicht
- **Charakter:** warrior (warrior.heavy_slash, warrior.guard) · Regelstand 2 (Warrior, Mage, Rogue)
- **Leitfaden:** roadside_livelihood („Making a living in Avereth“)
- **Spieler:** LLM z-ai/glm-5.3-flash (127.0.0.1:8792, Temperatur 0.8), Stil: Warrior: a practical traveller who likes dependable companions and wants to repay an early kindness.
- **Züge:** 80 · **Dauer:** 38:53 min · **LLM-Aufrufe der Engine/des Erzählers:** 212
- **Beobachtete Abdeckung:** 6 unterschiedliche gebuchte Reiseziele · 2 Kämpfe · 0 Verkäufe (0 cp Umsatz, ohne Questzahlungen/Geschenke) · 0 Ausrüstungswechsel · 0 Skill-Erwerbe/Evolutionen/Proficiency-Aufstiege. Keine zusätzlichen Erfolgsbedingungen.
- **Auffälligkeiten:** 4
- **Profil unverändert:** ja · **Geheimnis-Scan:** sauber

## Aufbau

| | |
|---|---|
| Build (Erweiterung) | 4.3.0-c.6.6.287 |
| Git | 851f62782682 (HEAD) — **nicht committete Änderungen:** vereth-engine/tools/st_live/live/driver.mjs, avereth-engine/tools/st_live/live/run_live.mjs, avereth-engine/tools/st_live/live/blind_playability.mjs, avereth-engine/tools/st_live/live/guides/roadside_livelihood.json |
| SillyTavern | 1.19.1 (/workspace/av287-host/SillyTavern), isolierte Instanz auf Port 8133, Start 13.6 s |
| Browser | chromium 156.0.8078.79 (headless) |
| Verbindung deines SillyTavern | Quelle "custom" → custom_url http://127.0.0.1:5001/v1 · Modell mock-narrator · Schlüssel: secrets.json api_key_custom |
| Verbindung des Laufs | Quelle "custom" → custom_url http://127.0.0.1:8792/r/A0-19013-r1/api/v1 · Modell z-ai/glm-5.3-flash · Schlüssel: AVERETH_LIVE_API_KEY — **nicht dieselbe:** OpenRouter explicitly selected for this isolated runner; original ST profile is unchanged |
| Preflight (GET /models) | http://127.0.0.1:8792/r/A0-19013-r1/api/v1/models: 428 Modell(e) (stealth/tinsel-alpha, qwen/qwen4-35b-a3b, minimax/minimax-m4, ~recursive/flint-latest:free, recursive/flint-v1.1:free, z-ai/glm-5.4, amazon/ergo-1.0, scaledown/toolcall:free, ~google/gemini-hydrogen-latest, ~google/gemini-carbon-latest, ~google/gemini-neon-latest, ~moonshotai/kimi-pro-latest, stepfun/step-5, inclusionai/lingsante-3.1-air-vl, inclusionai/ling-3.2-air, upstage/solar-mini-4-5, upstage/solar-pro-4-contributor, xiaomi/mimo-v2.6-flash-mopd, thinkingmachines/inkling-2-mini, radixark/daisyrose-27b, mistralai/pixtral-large-2502, google/gemini-4-neon, google/gemini-4-neon:batch, openai/gpt-6.2-astra-pro, openai/gpt-6.2-astra-pro:batch, openai/gpt-6.2-astra, openai/gpt-6.2-astra:batch, openai/gpt-6.2-sol-pro, openai/gpt-6.2-sol-pro:batch, openai/gpt-6.2-sol, openai/gpt-6.2-sol:batch, tencent/hy4-flash, qwen/qwen4-max, google/gemini-4-hydrogen, google/gemini-4-hydrogen:batch, baidu/ernie-5.5-flash-preview, baidu/ernie-light-dt-1.0-intl, google/gemini-4-carbon, google/gemini-4-carbon:batch, thinkingmachines/inkling-2-small, anthropic/claude-fable-5.2, anthropic/claude-fable-5.2:batch, meta/muse-ember, liquid/lfm-3-1.7b, liquid/lfm-3-1.7b:free, google/gemini-omni-1.2-flash, kt/midm-k-3.0-pro, google/gemini-omni-1.1-flash, ricursiveai/ripple-65b-preview, tencent/hy4, motif-technologies/motif-3, z-ai/glm-5.3-flashx-legal, particle-ai/particle-1, particle-ai/particle-1:free, openai/gpt-6.1-terra-pro, openai/gpt-6.1-terra-pro:batch, openai/gpt-6.1-terra, openai/gpt-6.1-terra:batch, moonshotai/kimi-k3.1-pro, moonshotai/kimi-k3.1-pro:batch, minimax/minimax-m3.1-flash, deepseek/deepseek-v4.1-flash-1017, deepseek/deepseek-v4.1-flash-1017:batch, deepseek/deepseek-v4.1-flash-1017:tee, elorian/glimpse, reflection/beam-1.0-501b-a23b, prism-ml/ternary-bonsai-2-9b, meta/muse-spark-open, nvidia/nemotron-3.5-super-vl, nvidia/nemotron-3.5-super-vl:free, liquid/lfm-2.5-24b-a2b, google/gemini-4-argon, google/gemini-4-argon:batch, scaledown/summarize, scaledown/extract, meta/muse-wonder, anthropic/claude-haiku-5.5, anthropic/claude-haiku-5.5:batch, google/gemini-nano-banana-2.1, mistralai/mistral-large-4-0, inclusionai/ling-3.1-flash, openai/gpt-6.1-sol-pro, openai/gpt-6.1-sol-pro:batch, openai/gpt-6.1-sol, openai/gpt-6.1-sol:batch, anthropic/claude-sonnet-5.5, anthropic/claude-sonnet-5.5:batch, perceptron/perceptron-mk1.5, fireworks/ember-1, z-ai/glm-5.3-prime, qwen/qwen3.8-max-prime, aion-labs/aion-3.5-mini, aion-labs/aion-3.5, cohere/command-a-plus, openai/gpt-6-luna-pro, openai/gpt-6-luna-pro:batch, openai/gpt-6-luna, openai/gpt-6-luna:batch, openai/gpt-6-sol-pro, openai/gpt-6-sol-pro:batch, openai/gpt-6-sol, openai/gpt-6-sol:batch, anthropic/claude-opus-5.5, anthropic/claude-opus-5.5:batch, xiaomi/mimo-v2.6-pro-ultraspeed, xiaomi/mimo-v2.6-flash, xiaomi/mimo-v2.6-pro, x-ai/grok-4.7, x-ai/grok-4.7:batch, qwen/qwen3.8-omni-flash, prism-ml/ternary-bonsai-2-27b, z-ai/glm-5.3-flashx, ~deepseek/deepseek-pro-latest, ~deepseek/deepseek-flash-latest, ~deepseek/deepseek-flash-latest:tee, inference-net/schematron-v2-turbo, inference-net/schematron-v2-small, ~openai/gpt-astra-latest, ~openai/gpt-sol-latest, ~openai/gpt-terra-latest, ~openai/gpt-luna-latest, sakana/fugu-ultra-v2, sakana/fugu-max, inclusionai/ling-3.0-flash-vl, deepseek/deepseek-v4.1-flash, deepseek/deepseek-v4.1-flash:batch, openai/gpt-6-astra, openai/gpt-6-astra:batch, openai/gpt-6-astra-pro, openai/gpt-6-astra-pro:batch, qwen/qwen3.8-max-0902, qwen/qwen3.8-max-0902:batch, meta/muse-spark-1.3, google/gemini-3.8-flash, google/gemini-3.8-flash:batch, anthropic/claude-fable-5.1, anthropic/claude-fable-5.1:batch, ibm-granite/granite-4.2-8b, tencent/hy4-preview, ~z-ai/glm-flash-latest, ~z-ai/glm-flash-latest:tee, qwen/qwen3.8-flash, z-ai/glm-5.3-flash, z-ai/glm-5.3-flash:batch, z-ai/glm-5.3-flash:tee, deepseek/deepseek-v4-flash-vision-exp, tencent/hy-mt2-1.8b, tencent/hy-mt2-30b-a3b, ~z-ai/glm-latest, tencent/hy-mt2-7b, z-ai/glm-5.3, z-ai/glm-5.3:batch, qwen/qwen3.8-27b, qwen/qwen3.8-27b:batch, google/gemini-3.7-flash, google/gemini-3.7-flash:batch, bytedance-seed/seed-2-1-turbo, qwen/qwen3.8-2.4t-a95b, deepseek/deepseek-v4-pro-0813, x-ai/grok-4.6, x-ai/grok-4.6:batch, nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-lightning:free, upstage/solar-pro4, meta/muse-glimmer-30b, meta/muse-glimmer-30b:batch, meta/muse-spark-1.2, ~deepseek/deepseek-v4-flash-latest, deepseek/deepseek-v4-flash-0731, deepseek/deepseek-v4-flash-0731:batch, thinkingmachines/inkling-small, thinkingmachines/inkling-small:batch, qwen/qwen3.7-flash, anthropic/claude-opus-5, anthropic/claude-opus-5:batch, inclusionai/ling-3.0-flash, google/gemini-3.6-flash, google/gemini-3.6-flash:batch, google/gemini-3.5-flash-lite, google/gemini-3.5-flash-lite:batch, thinkingmachines/inkling, moonshotai/kimi-k3, moonshotai/kimi-k3:batch, meta/muse-spark-1.1, openai/gpt-5.6-luna-pro, openai/gpt-5.6-luna-pro:batch, openai/gpt-5.6-luna, openai/gpt-5.6-luna:batch, openai/gpt-5.6-terra-pro, openai/gpt-5.6-terra-pro:batch, openai/gpt-5.6-terra, openai/gpt-5.6-terra:batch, openai/gpt-5.6-sol-pro, openai/gpt-5.6-sol-pro:batch, openai/gpt-5.6-sol, openai/gpt-5.6-sol:batch, x-ai/grok-4.5, ~x-ai/grok-latest, aion-labs/aion-3.0-mini, aion-labs/aion-3.0, tencent/hy3, anthropic/claude-sonnet-5, google/gemini-3.1-flash-lite-image, sakana/fugu-ultra, google/gemini-3.1-flash-image, google/gemini-3-pro-image, z-ai/glm-5.2, moonshotai/kimi-k2.7-code, ~anthropic/claude-fable-latest, anthropic/claude-fable-5, nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-ultra-550b-a55b:free, qwen/qwen3.7-plus, qwen/qwen3.7-plus:batch, minimax/minimax-m3, minimax/minimax-m3:batch, stepfun/step-3.7-flash, anthropic/claude-opus-4.8, qwen/qwen3.7-max, google/gemini-3.5-flash, google/gemini-3.5-flash:batch, perceptron/perceptron-mk1, google/gemini-3.1-flash-lite, google/gemini-3.1-flash-lite:batch, openai/gpt-chat-latest, x-ai/grok-4.3, x-ai/grok-4.3:batch, mistralai/mistral-medium-3-5, mistralai/mistral-medium-3-5:batch, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, ~anthropic/claude-haiku-latest, ~openai/gpt-mini-latest, ~google/gemini-pro-latest, ~moonshotai/kimi-latest, ~google/gemini-flash-latest, ~anthropic/claude-sonnet-latest, qwen/qwen3.5-plus-20260420, qwen/qwen3.6-flash, qwen/qwen3.6-35b-a3b, qwen/qwen3.6-27b, openai/gpt-5.5-pro, openai/gpt-5.5, deepseek/deepseek-v4-pro, deepseek/deepseek-v4-flash, openai/gpt-5.4-image-2, ~anthropic/claude-opus-latest, moonshotai/kimi-k2.6, anthropic/claude-opus-4.7, z-ai/glm-5.1, google/gemma-4-26b-a4b-it, google/gemma-4-26b-a4b-it:free, google/gemma-4-31b-it, google/gemma-4-31b-it:free, qwen/qwen3.6-plus, z-ai/glm-5v-turbo, x-ai/grok-4.20-multi-agent, x-ai/grok-4.20, google/lyria-3-pro-preview, google/lyria-3-clip-preview, rekaai/reka-edge, minimax/minimax-m2.7, openai/gpt-5.4-nano, openai/gpt-5.4-mini, mistralai/mistral-small-2603, mistralai/mistral-small-2603:batch, z-ai/glm-5-turbo, nvidia/nemotron-3-super-120b-a12b, bytedance-seed/seed-2.0-lite, qwen/qwen3.5-9b, openai/gpt-5.4-pro, openai/gpt-5.4, google/gemini-3.1-flash-lite-preview, bytedance-seed/seed-2.0-mini, google/gemini-3.1-flash-image-preview, qwen/qwen3.5-35b-a3b, qwen/qwen3.5-27b, qwen/qwen3.5-122b-a10b, qwen/qwen3.5-flash-02-23, google/gemini-3.1-pro-preview-customtools, openai/gpt-5.3-codex, aion-labs/aion-2.0, google/gemini-3.1-pro-preview, google/gemini-3.1-pro-preview:batch, anthropic/claude-sonnet-4.6, qwen/qwen3.5-plus-02-15, qwen/qwen3.5-397b-a17b, minimax/minimax-m2.5, z-ai/glm-5, anthropic/claude-opus-4.6, qwen/qwen3-coder-next, moonshotai/kimi-k2.5, writer/palmyra-x5, openai/gpt-audio, openai/gpt-audio-mini, z-ai/glm-4.7-flash, openai/gpt-5.2-codex, z-ai/glm-4.7, google/gemini-3-flash-preview, google/gemini-3-flash-preview:batch, nvidia/nemotron-3-nano-30b-a3b, openai/gpt-5.2-pro, openai/gpt-5.2, relace/relace-search, z-ai/glm-4.6v, openai/gpt-5.1-codex-max, amazon/nova-2-lite-v1, mistralai/ministral-14b-2512, mistralai/ministral-8b-2512, mistralai/ministral-8b-2512:batch, mistralai/ministral-3b-2512, mistralai/mistral-large-2512, mistralai/mistral-large-2512:batch, deepseek/deepseek-v3.2, anthropic/claude-opus-4.5, google/gemini-3-pro-image-preview, openai/gpt-5.1, openai/gpt-5.1-codex, openai/gpt-5.1-codex-mini, amazon/nova-premier-v1, perplexity/sonar-pro-search, mistralai/voxtral-small-24b-2507, openai/gpt-oss-safeguard-20b, anthropic/claude-haiku-4.5, qwen/qwen3-vl-8b-instruct, openai/gpt-5-image, google/gemini-2.5-flash-image, qwen/qwen3-vl-30b-a3b-instruct, openai/gpt-5-pro, z-ai/glm-4.6, anthropic/claude-sonnet-4.5, deepseek/deepseek-v3.2-exp, thedrummer/cydonia-24b-v4.1, relace/relace-apply-3, qwen/qwen3-vl-235b-a22b-instruct, deepseek/deepseek-v3.1-terminus, qwen/qwen3-coder-flash, qwen/qwen3-next-80b-a3b-instruct, nousresearch/hermes-4-405b, deepseek/deepseek-chat-v3.1, z-ai/glm-4.5v, openai/gpt-5, openai/gpt-5-mini, openai/gpt-5-nano, openai/gpt-5-nano:batch, openai/gpt-oss-120b, openai/gpt-oss-120b:batch, openai/gpt-oss-20b, openai/gpt-oss-20b:batch, anthropic/claude-opus-4.1, mistralai/codestral-2508, mistralai/codestral-2508:batch, qwen/qwen3-coder-30b-a3b-instruct, qwen/qwen3-30b-a3b-instruct-2507, z-ai/glm-4.5, z-ai/glm-4.5-air, qwen/qwen3-coder, bytedance/ui-tars-1.5-7b, google/gemini-2.5-flash-lite, qwen/qwen3-235b-a22b-2507, cognitivecomputations/dolphin-mistral-24b-venice-edition, tngtech/deepseek-r1t2-chimera, morph/morph-v3-large, morph/morph-v3-large:batch, morph/morph-v3-fast, morph/morph-v3-fast:batch, mistralai/mistral-small-3.2-24b-instruct, openai/o3-pro, google/gemini-2.5-pro-preview, deepseek/deepseek-r1-0528, meta-llama/llama-guard-4-12b, qwen/qwen3-30b-a3b, qwen/qwen3-14b, qwen/qwen3-32b, openai/o3, openai/gpt-4.1, openai/gpt-4.1-mini, openai/gpt-4.1-nano, meta-llama/llama-4-maverick, meta-llama/llama-4-scout, deepseek/deepseek-chat-v3-0324, mistralai/mistral-small-3.1-24b-instruct, google/gemma-3-4b-it, google/gemma-3-12b-it, cohere/command-a, rekaai/reka-flash-3, google/gemma-3-27b-it, thedrummer/skyfall-36b-v2, perplexity/sonar-reasoning-pro, perplexity/sonar-pro, perplexity/sonar-deep-research, aion-labs/aion-rp-llama-3.1-8b, qwen/qwen2.5-vl-72b-instruct, qwen/qwen-plus, mistralai/mistral-small-24b-instruct-2501, perplexity/sonar, microsoft/phi-4, deepseek/deepseek-chat, cohere/command-r7b-12-2024, meta-llama/llama-3.3-70b-instruct, amazon/nova-lite-v1, amazon/nova-micro-v1, amazon/nova-pro-v1, openai/gpt-4o-2024-11-20, qwen/qwen-2.5-coder-32b-instruct, thedrummer/unslopnemo-12b, meta-llama/llama-3.2-3b-instruct, qwen/qwen-2.5-72b-instruct, cohere/command-r-08-2024, cohere/command-r-plus-08-2024, sao10k/l3-lunaris-8b, openai/gpt-4o-2024-08-06, meta-llama/llama-3.1-70b-instruct, meta-llama/llama-3.1-8b-instruct, mistralai/mistral-nemo, openai/gpt-4o-mini, openai/gpt-4o-mini-2024-07-18, google/gemma-2-27b-it, openai/gpt-4o, openai/gpt-4o-2024-05-13, gryphe/mythomax-l2-13b, openrouter/auto, openrouter/auto-code, typesafe/jev-router, nvidia/switchyard, openrouter/auto-beta, openrouter/fusion, openrouter/pareto-code, openrouter/free), Modell enthalten |
| Preset | Avereth Narrator V4 (aus diesem Build), gleich dem Build-Preset |
| Generierung | Temperatur 0.9, max. Tokens 4096, Kontext 131072, Reasoning low |
| Streaming | aus |
| Spieler-Reasoning (wirksam) | `reasoning_effort`="low" — as the game's own requests carry them (custom_include_body and the preset's reasoning_effort), same endpoint and model · Probe: angenommen (finish stop, Reasoning 0 Zeichen) · max. 3000 Tokens |
| Karte | Avereth V4: Begrüßung aus dem Profil, Beschreibung = Erzählervertrag dieses Builds (im Profil: 4.3.0-c.6.6.282) |
| Lorebook | Avereth World Lore v0.15 aus diesem Build (Profil verknüpft „Avereth World Lore v0.15“, inhaltsgleich) |
| Engine-Einstellungen | {"enabled":true,"compactHistory":true,"turnCards":true,"legacyHud":false,"sceneBackground":true,"backgroundMap":{},"compactOutput":false,"budget":1400,"contextPlan":true,"contextBudget":2400,"rulesBudget":800,"catalogCaps":true,"hintSlot":true,"boardVariable":true,"recentTurns":4,"depth":0,"showDebug":false,"loreSource":"auto","wordSwaps":"ledger=register","hud":"closed","historyTurns":4,"stripTrackers":true,"recoverReports":true,"runtime":"v4","planner":true,"settingsRev":2} |
| Hinweise zum Import | This run deliberately uses OpenRouter, not the connection currently selected in the personal ST profile. No personal profile settings or credentials are changed. |
| Kampagne | Chat „Avereth Live 20261207-135158Z-roadside_livelihood“, Seed 19013 |

## Etappen

| Etappe | Pflicht | erreicht | Zug | Nachricht | Budget |
|---|---|---|---:|---:|---:|
| creation_complete | ja | ✔ | 2 | 3 |  |
| open_run_duration | ja | ✔ | 80 | 160 |  |

## Spielereingaben

| Zug | Eingabe | Antwort | Etappe (Spieler) | Absicht | Ort danach | HP/MP | Zug-Zeit |
|---:|---|---|---|---|---|---|---:|
| 1 | I choose Warrior as my base class. | Engine (Menü/Rückfrage) | creation_complete | Pick Warrior in the creation menu | public roadside verge outside Glassmere | 80/60 | 2.8 s |
| 2 | I take Heavy Slash and Guard as my two starter skills. | Engine (Menü/Rückfrage) | creation_complete | Finish character creation | public roadside verge outside Glassmere | 85/60 | 2.7 s |
| 3 | I walk into Glassmere and look for the Adventurers' Guild hall. | Erzähler | open_run_duration | Enter town and find the Guild to look for work | Adventurers' Guild hall, Glassmere | 85/60 | 27.4 s |
| 4 | I step up to the counter and wait for the farmer to finish, then say, "Morning. I'm new in town and looking for work — what do I need to reg… | Erzähler | open_run_duration | Get Guild registration info and suitable novice contracts | Adventurers' Guild hall, Glassmere | 85/60 | 16.0 s |
| 5 | I slide two silver across the counter. "I'll register — name's Alaric." | Erzähler | open_run_duration | Register with the Guild for 2 silver | Adventurers' Guild hall, Glassmere | 85/60 | 16.2 s |
| 6 | "The serpent cull at the roadside verge south of town — I'll take that one." I point to the notice and ask the clerk to sign it over to me. | Erzähler | open_run_duration | Accept the novice serpent contract at the Guild desk | Adventurers' Guild hall, Glassmere | 85/60 | 26.8 s |
| 7 | I leave the Guild hall and head south through the canal quarter toward the gate, following the road along the water to the roadside verge. | Erzähler | open_run_duration | Travel to the serpent contract site | roadside verge just south of Glassmere | 85/60 | 15.2 s |
| 8 | I draw my sword and follow the flattened grass toward the ditch, keeping my eyes on where the grass stirs. | Erzähler | open_run_duration | Hunt the contracted serpent at the verge | roadside verge just south of Glassmere | 85/60 | 25.5 s |
| 9 | I keep my guard up and strike at the serpent's raised head with my sword, staying on the bank rather than stepping into the ditch. | Engine (Menü/Rückfrage) | open_run_duration | Attack the serpent from solid footing | roadside verge just south of Glassmere | 85/60 | 8.3 s |
| 10 | I use Basic Attack, striking at the serpent's raised head with my sword while staying on the bank. | Erzähler | open_run_duration | Attack the contracted serpent using Basic Attack | roadside verge just south of Glassmere | 85/60 | 9.8 s |
| 11 | I step down onto the reed-mat to close into ENGAGED range, then attack the serpent with Basic Attack. | Erzähler | open_run_duration | Close range and attack the contracted serpent | roadside verge just south of Glassmere | 84/60 | 17.3 s |
| 12 | I head back north along the road to the Glassmere Guild hall and turn in the completed serpent contract. | Erzähler | open_run_duration | Turn in the serpent contract at the Guild | Adventurers' Guild hall, Glassmere | 84/60 | 24.1 s |
| 13 | #assign STR 3 VIT 2 | System (Befehl) | open_run_duration | Spend level-up points on warrior stats | Adventurers' Guild hall, Glassmere | 84/60 | 2.7 s |
| 14 | "Thanks. What have you got on the board suitable for a novice fighter — something with a decent payout?" | Erzähler | open_run_duration | Find the next contract from the Guild board via the clerk | Adventurers' Guild hall, Glassmere | 84/60 | 15.6 s |
| 15 | "I'll take the Bracken Wolf cull." I accept the contract on the board and ask the clerk to confirm it as active, then ask for directions to … | Erzähler | open_run_duration | Accept the wolf pack cull contract | Adventurers' Guild hall, Glassmere | 84/60 | 34.0 s |
| 16 | I take the slip and head for the east gate, then onto the pastures road east toward the Fernway shepherds' wynd. | Erzähler | open_run_duration | Travel to the Fernway Hollows for the wolf cull | Fernway shepherds' wynd | 84/60 | 40.1 s |
| 17 | I hold out the Guild slip for Harsk to see. "Four of the pack, that's the mark. Show me where the ewes went down?" | Erzähler | open_run_duration | Show the contract and ask Harsk about the wolf attacks | Fernway shepherds' wynd | 84/60 | 31.8 s |
| 18 | I check my gear and shield, then walk the drystone fold wall to the wicker gate and scout along it for wolf sign before going further. | Erzähler | open_run_duration | Scout the fold wall as Harsk advised before hunting the wolves | Fernway shepherds' wynd | 84/60 | 31.5 s |
| 19 | I call back to Harsk: "Wolf run up the rise, straight past the wall — they've denned in the fern. Which side do they hunt from, and is the h… | Erzähler | open_run_duration | Ask Harsk about the wolf run and whether the hollow is clear before following it | Fernway shepherds' wynd | 84/60 | 20.9 s |
| 20 | "Going up now while there's light — listen for me with the dogs," I tell Harsk, then move up the wolf run toward the hawthorn hedge where th… | Erzähler | open_run_duration | Hunt the wolves using the run before dark, watching the east movement | Hawthorn hedge at the top of the bracken rise | 84/60 | 37.4 s |
| 21 | I ready shield and sword, then rush the moving fern at the second gap — driving through it with the shield leading before the wolf can slip … | Engine (Menü/Rückfrage) | open_run_duration | Attack the watching wolf at the hedge gap before it ambushes me | Hawthorn hedge at the top of the bracken rise | 84/60 | 8.9 s |
| 22 | I hold my ground at the gap, shield up, watching the fern without committing — waiting to see if the hidden watcher moves again or shows its… | Erzähler | open_run_duration | Scout instead of blind-rushing a non-targetable body | Hawthorn hedge at the top of the bracken rise | 84/60 | 33.3 s |
| 23 | I head back down the run to the steading before the light fails. "One big grey watched me from the hedge, then slipped down into the east ar… | Erzähler | open_run_duration | Report to Harsk and propose a plan for the wolf | Fernway shepherds' wynd | 84/60 | 38.9 s |
| 24 | "The gap, then — the young shepherd sits the rise with lamp and horn for the bank tops, I hold the second gap. Set it as you said." | Erzähler | open_run_duration | Set the ambush at the second gap with the young shepherd on watch above | Fernway shepherds' wynd | 84/60 | 36.7 s |
| 25 | I stay set in the shadow at the second gap, shield up, sword ready, listening for the horn — one blast means look to the bank tops, two mean… | Erzähler | open_run_duration | Hold the ambush through the dark and react to Tam's horn signals | Fernway shepherds' wynd | 84/60 | 24.1 s |
| 26 | I drive my sword thrust at the closing grey's throat as it enters the gap, keeping my shield between us and my back to the hawthorn — and if… | Engine (Menü/Rückfrage) | open_run_duration | Fight the wolf closing at the second gap | Fernway shepherds' wynd | 84/60 | 4.5 s |
| 27 | I thrust my sword at the grey wolf in the gap's mouth, shield between us. | Engine (Menü/Rückfrage) | open_run_duration | Fight the wolf at the second gap using a valid target | Fernway shepherds' wynd | 84/60 | 5.8 s |
| 28 | I attack the wolf. | Engine (Menü/Rückfrage) | open_run_duration | Fight the wolf at the second gap with a scene target | Fernway shepherds' wynd | 84/60 | 3.7 s |
| 29 | "We hold the gap as agreed — Tam up the rise with lamp and horn, me at the second gap. Set it now before the light goes." | Erzähler | open_run_duration | Get the ambush scene actually started with Tam, since the current scene is still the plann… | Fernway shepherds' wynd | 84/60 | 25.0 s |
| 30 | I stay set at the second gap, shield braced in the hawthorn, watching the dark run east for the wolf horns' signals and listening for anythi… | Erzähler | open_run_duration | Hold the ambush through the dark and react to the horn signals | Fernway shepherds' wynd | 84/60 | 28.1 s |
| 31 | I stay braced behind the shield at the second gap, sword ready, holding my ground and watching the seated wolf for any move toward the gap. | Erzähler | open_run_duration | Hold the gap against the waiting wolf | Fernway shepherds' wynd | 84/60 | 24.5 s |
| 32 | I keep my back to the hawthorn and angle the shield to cover both the gap and the hedge shadow on my left, sword ready, holding my ground. | Erzähler | open_run_duration | Hold the second gap against the unseen wolf in the hedge shadow | Fernway shepherds' wynd | 84/60 | 21.2 s |
| 33 | "Harsk! The tracked one crossed east to west inside the hedge — the dogs are screaming and there's a rising whine from the east. Tam, burn t… | Erzähler | open_run_duration | Alert the shepherds to the tracked wolf slipping past and the new sound, and coordinate th… | Fernway shepherds' wynd | 84/60 | 17.2 s |
| 34 | I hold my ground with shield out of the gap's mouth and sword ready, watching the hedge shadow on my left and the lit fern past the gap for … | Erzähler | open_run_duration | Hold the ambush position as Harsk instructed, waiting for the wolf to come through the lig… | Fernway shepherds' wynd | 84/60 | 23.6 s |
| 35 | "Harsk — I take the second gap as agreed, shield out of the mouth, sword hand free. I hold it through the dark unless you call me off. Say t… | Erzähler | open_run_duration | Confirm my choice of the hedge-gap ambush with Harsk so the scene can actually begin | Fernway shepherds' wynd | 84/60 | 36.9 s |
| 36 | I stay at the second gap, shield braced, and call softly up the run to Harsk: 'The bell rolled — something's on the ewe carcass in the hollo… | Erzähler | open_run_duration | Report the unseen feeding wolf at the carcass to Harsk while holding the gap | Fernway shepherds' wynd | 84/60 | 24.6 s |
| 37 | "Harsk — the big one's a sentry, sitting watch while the others feed. Your call: do we set on the carcass in the dark, or wait for them to m… | Erzähler | open_run_duration | Report the sentry reading to Harsk and ask him to choose the next move | Fernway shepherds' wynd | 84/60 | 48.0 s |
| 38 | I keep the shield braced in the gap's mouth and whisper to Harsk: 'One each side of the light. On your word — I hold the near one and your d… | Erzähler | open_run_duration | Coordinate the gap ambush with Harsk | Fernway shepherds' wynd | 84/60 | 37.7 s |
| 39 | I stay braced in the gap and whisper to Harsk: 'One left breathing at the gap — the other's gone east with it. Still holding as you said.' | Erzähler | open_run_duration | Report the changed count at the gap and hold position on Harsk's plan | Fernway shepherds' wynd | 84/60 | 35.1 s |
| 40 | I whisper to Harsk: 'The breathing at the gap's stopped — the thorn-wolf's gone or frozen. The run behind is clear, they're all drawing towa… | Erzähler | open_run_duration | Report the stopped breathing and hold the gap position | Fernway shepherds' wynd | 84/60 | 18.3 s |
| 41 | I keep my shield braced toward the gap and talk steady into the mist: 'Shield still stands at the gap, Harsk. I'll say so every few breaths … | Erzähler | open_run_duration | Hold position and keep voice contact with Harsk through the mist | Fernway shepherds' wynd | 84/60 | 20.4 s |
| 42 | I brace the shield low at the gap's bottom edge and whisper to Harsk: 'Feeding's stopped — they may be moving. I'm watching the low gap. Say… | Erzähler | open_run_duration | Hold the low gap as the feeding stops | Fernway shepherds' wynd | 84/60 | 20.6 s |
| 43 | I set my feet and drive my sword down at the lunging wolf's neck, shield angled to take its charge. | Engine (Menü/Rückfrage) | open_run_duration | Fight the thorn-wolf at the low gap | Fernway shepherds' wynd | 84/60 | 4.8 s |
| 44 | I strike at the wolf gathering to leap at the low gap — Heavy Slash at its neck as it lunges, shield angled to take the charge. | Engine (Menü/Rückfrage) | open_run_duration | Fight the thorn-wolf at the low gap with a valid target name | Fernway shepherds' wynd | 84/60 | 5.5 s |
| 45 | The System won't take my wolf target, so I attack Harsk's engaged enemy with Heavy Slash. | Engine (Menü/Rückfrage) | open_run_duration | Strike the valid engaged target the System lists | Fernway shepherds' wynd | 84/60 | 4.9 s |
| 46 | I hold my shield at the low gap and call to Harsk: "The pack's moved east past the second gap — do you want me holding here, or shifting to … | Erzähler | open_run_duration | Check with Harsk where to hold as the pack shifts east | Fernway shepherds' wynd | 84/60 | 29.1 s |
| 47 | I keep the shield set at the low gap and say low to Harsk: "The dogs are fixed on something above the rise, past the walker — do you see any… | Erzähler | open_run_duration | Hold the low gap and question Harsk about what the dogs sense on the rise | Fernway shepherds' wynd | 84/60 | 23.1 s |
| 48 | I keep the shield braced at the low gap and nod toward the pale wool at my feet, saying to Harsk: "Old kill sign here at the root — and a li… | Erzähler | open_run_duration | Hold the low gap and ask Harsk about the spikes and old wool | Fernway shepherds' wynd | 84/60 | 22.5 s |
| 49 | I settle my shield square and answer Harsk: "Put me on the old drove-road line — that's where it's headed, and the low gap's nothing but fog… | Erzähler | open_run_duration | Take position on the old drove-road where the beast is walking | Fernway shepherds' wynd | 84/60 | 22.0 s |
| 50 | I plant myself on the spike line at the blood-soaked ground beside the dead ewe, shield squared toward the tall fern on my right, and call b… | Erzähler | open_run_duration | Take position on the drove-road at the kill site and warn Harsk of movement in the fern | Fernway shepherds' wynd | 84/60 | 29.5 s |
| 51 | I stand fast on the spike line, shield braced toward the big one coming down the fence, and shout back: "Harsk — it's walking the road east … | Erzähler | open_run_duration | Hold the ewe position and warn Harsk of the converging threat | Fernway shepherds' wynd | 84/60 | 32.4 s |
| 52 | I plant my feet on the spike line, shield braced toward the fence post where the breathing came from, ready to strike the moment it shows it… | Erzähler | open_run_duration | Stand the ewe position and face the big wolf coming down the fence line | Fernway shepherds' wynd | 84/60 | 20.5 s |
| 53 | I hold my ground on the spike line, shield fixed on the wolf at the fence, blade ready — I give it nothing, standing square over the dead ew… | Erzähler | open_run_duration | Stand the ewe position and deny the big wolf its test of the shield line | Fernway shepherds' wynd | 84/60 | 19.3 s |
| 54 | I back off the spike line toward the lamp at the gap, shield up, watching the fern side as I go. | Erzähler | open_run_duration | Obey Harsk's call and fall back to the lamp | Fernway shepherds' wynd | 84/60 | 17.3 s |
| 55 | Behind the barred gate, I catch my breath and tell Harsk plainly: "That fog moved things I can't explain — I saw one big wolf that fell apar… | Erzähler | open_run_duration | Debrief with Harsk behind the gate and plan the next move on the pack | Fernway shepherds' wynd | 84/60 | 33.2 s |
| 56 | I tell Harsk: "Alaric, and aye — I'm Guild. Come first light I'll hunt the pack with you, and your meal tonight I'll take gladly." Then I he… | Erzähler | open_run_duration | Accept Harsk's hunt plan, share the night watch behind the gate, and await first light to … | Fernway shepherds' wynd | 84/60 | 23.9 s |
| 57 | I check my gear and blade, then tell Harsk: "I'm ready — let's go up the fern with the sun behind us and hunt the pack." | Erzähler | open_run_duration | Begin the first-light hunt with Harsk | the bracken fold and fern hollow beyond the sheepfold wall | 84/60 | 27.6 s |
| 58 | I take the lead down the west side, shield up and blade ready, while Harsk watches the fern above and beside us — and I keep an eye on the m… | Erzähler | open_run_duration | Hunt the pack, leading down the west slope with Harsk covering the fern | the bracken fold and fern hollow beyond the sheepfold wall | 84/60 | 23.9 s |
| 59 | I hold at the fern push ahead, shield square, and call down-slope loud: "Wolves of the fern — back off! This hollow's hunted today!" If the … | Erzähler | open_run_duration | Challenge the uphill fern movement first, then fight if it advances | the bracken fold and fern hollow beyond the sheepfold wall | 84/60 | 20.4 s |
| 60 | I meet the charging wolf head-on: shield angled to take its lunge, and drive my blade in a straight thrust at its open mouth and chest as it… | Engine (Menü/Rückfrage) | open_run_duration | Fight Bracken Wolf A with shield and blade | the bracken fold and fern hollow beyond the sheepfold wall | 84/60 | 5.1 s |
| 61 | Basic Attack — I meet the charging wolf head-on: shield angled to take its lunge, and drive my blade in a straight thrust at its open mouth … | Erzähler | open_run_duration | Answer the clarify prompt and attack Wolf A with a basic attack | the bracken fold and fern hollow beyond the sheepfold wall | 78/60 | 21.6 s |
| 62 | Basic Attack — I finish the wounded wolf: shield braced for its next lunge, blade driving straight into its chest as it closes. | Erzähler | open_run_duration | Kill Bracken Wolf A with a basic attack | the bracken fold and fern hollow beyond the sheepfold wall | 78/60 | 20.8 s |
| 63 | I tell Harsk: "Take the pelt and fang for me — and let's move. I'll carry the dogs' pace uphill with you, shield ready, eyes on the mist as … | Erzähler | open_run_duration | Take the loot and get off the hollow's bottom with Harsk | the bracken fold and fern hollow beyond the sheepfold wall | 78/60 | 28.1 s |
| 64 | "That's a big bed, Harsk — bigger than anything we've killed. Lead on to the lamp and the yard; I'll walk rear guard with the shield and kee… | Erzähler | open_run_duration | Follow Harsk's advice and retreat to the sheepfold, walking rear guard | the bracken fold and fern hollow beyond the sheepfold wall | 78/60 | 24.1 s |
| 65 | I step through the gate and let Harsk bar it behind me, then inside say: "Then it'll come looking for us eventually, Harsk. Best I'm here wi… | Erzähler | open_run_duration | Take shelter inside the sheepfold and plan with Harsk | the bracken fold and fern hollow beyond the sheepfold wall | 78/60 | 22.2 s |
| 66 | "I'll stay, Harsk — eat, mend the sleeve, and hunt it proper tomorrow at first light, with you, the dogs and the horn." I set to trimming th… | Erzähler | open_run_duration | Accept Harsk's plan: rest today, hunt the pack at first light tomorrow | the bracken fold and fern hollow beyond the sheepfold wall | 78/60 | 27.6 s |
| 67 | I set the mended sleeve aside, finish my porridge, and lie down on the cot to sleep while the light is quiet — waking only when Harsk rouses… | Erzähler | open_run_duration | Rest through the day as agreed, take the noon watch when woken | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 25.7 s |
| 68 | I take the noon watch as Harsk says: three circuits clockwise on the wall ladder, eyes on the fern and the burn track, with the limper dozin… | Erzähler | open_run_duration | Perform the noon watch until Harsk returns | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 56.8 s |
| 69 | When Harsk is back inside, I report what I saw from the wall: the fern north of the skyline pushing against the wind, patient and holding be… | Erzähler | open_run_duration | Report the watch sign to Harsk and plan the evening | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 28.8 s |
| 70 | I settle onto the bench to eat and keep the watch, eyes on the northern fern while the light lasts — and shout at once if it pushes against … | Erzähler | open_run_duration | Watch and eat as Harsk set, alert to the fern | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 54.2 s |
| 71 | I lie down to sleep by the wall with my sword to hand, trusting Harsk's watch — I rise only when he wakes me before first light, or if the h… | Erzähler | open_run_duration | Sleep through the night as agreed, ready for the first-light hunt | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 27.1 s |
| 72 | I crouch beside Harsk and whisper, "That bed's twice the dead one's size. Do we work round its line to find the pack, or climb for high grou… | Erzähler | open_run_duration | Hunt the bracken wolf pack with Harsk at first light | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 21.7 s |
| 73 | I whisper, "Up the eastern shoulder with the sun behind us — let's not be on this lip when it chooses. Lead the way and I'll keep the line o… | Erzähler | open_run_duration | Climb for high ground with Harsk before the big wolf commits | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 25.4 s |
| 74 | I whisper, "Then we take the spine north and look into the big bedded one — that's the beast worth a pelt and the one making the pack bold. … | Erzähler | open_run_duration | Track the big wolf on the crest with Harsk | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 25.2 s |
| 75 | I whisper, "Then we take it in its sleep's edge — you and the dogs make noise below its bed to turn it into the sun, and I take its flank wi… | Erzähler | open_run_duration | Ambush the big sleeping wolf with Harsk | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 21.0 s |
| 76 | I whisper, "You have the word — go, and I'll be ten paces east uphill when you get loud. Good hunting." And I move to my mark and ready my s… | Erzähler | open_run_duration | Ambush the big wolf as agreed | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 18.5 s |
| 77 | I strike at its left flank the moment it quarters toward me — my best stroke, aimed to cut deep — then back toward the rowan to put the trun… | Engine (Menü/Rückfrage) | open_run_duration | Deliver the best stroke at the big wolf's flank, then take cover at the rowan | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 5.1 s |
| 78 | I close the ten paces fast toward it and strike at its left flank as I come into range — my best cut, then back toward the rowan. | Engine (Menü/Rückfrage) | open_run_duration | Close to engaged range and land the stroke on the big wolf's flank | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 14.5 s |
| 79 | I charge the ten paces uphill-to-down and swing Heavy Slash at its left flank the moment I reach ENGAGED range — one stroke only, then I fal… | Engine (Menü/Rückfrage) | open_run_duration | Close to ENGAGED and land Heavy Slash as the declared major action | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 5.6 s |
| 80 | I use Heavy Slash on Bracken Wolf B's left flank. | Erzähler | open_run_duration | Engage the big wolf with the legal attack | the bracken fold and fern hollow beyond the sheepfold wall | 100/60 | 23.0 s |

**Beobachtungen des Spielers** (nur aus dem, was er auf dem Bildschirm sah; jeweils zum Ergebnis des Zugs davor):

- zu Zug 3 (notiert vor Zug 4): HUD says 'Present: nobody besides Alaric' though the narrator shows a clerk and farmer; noting the contradiction.
- zu Zug 5 (notiert vor Zug 6): Registration succeeded: Novice plate, 30 copper left. Goblin contract flagged above my rank.
- zu Zug 13 (notiert vor Zug 14): Level 2, STR 9 VIT 8 after assignment; wallet 6 Silver. Clerk pointed back to the full board.
- zu Zug 14 (notiert vor Zug 15): Wolf pack: 4 kills total, reported L1–3, reward 75 cp — largest novice payout; goblins flagged as above my standing.
- zu Zug 22 (notiert vor Zug 23): The wolf studied me and left unhurried — scouting behaviour, not hunger; it circled toward the lower gap before withdrawing.
- zu Zug 28 (notiert vor Zug 29): Repeated attack refusals: the active scene is still Harsk\|Tam planning — the gap ambush was never entered as a scene, so the fight hasn't begun.
- zu Zug 29 (notiert vor Zug 30): Ambush scene is now active with Tam on the rise; a strange bell-like note rang once from the east without echo.
- zu Zug 30 (notiert vor Zug 31): The wolf behaves unnaturally — studies the shield, sits out of reach and waits; a held stillness moves up the hollow from the east.
- zu Zug 33 (notiert vor Zug 34): The whine stopped abruptly; the shadow at the hedge's western end hasn't moved despite the lamp burning high.
- zu Zug 34 (notiert vor Zug 35): A NOT ARRIVED result clipped part of the prior reply; current confirmed state is the planning scene at Fernway with Harsk's choice still pending.
- zu Zug 38 (notiert vor Zug 39): The wolf that inspected the gap went east toward the carcass deliberately; the sentry still hasn't moved.
- zu Zug 43 (notiert vor Zug 44): System rejected 'the lunging wolf'; the low gap wolf is present in the narrator's scene though the panel lists only Harsk, dogs, Tam as present.
- zu Zug 44 (notiert vor Zug 45): Scene panel lists no wolf as targetable; Harsk is marked ENGAGED, suggesting the wolf may only be reachable through him.
- zu Zug 45 (notiert vor Zug 46): Repeated wolf-target attacks rejected; the scene panel lists no wolf as targetable, so attacking seems blocked until a wolf engages a listed target.
- zu Zug 50 (notiert vor Zug 51): Two wolves now visible at the hawthorn on the rise while the big one approaches along the drove-road — possible multi-direction pressure; contract counts 0/4 kills.
- zu Zug 51 (notiert vor Zug 52): Fern-side wolf may be about to spring; bell cord cut, dogs barking at the rise — multi-front pressure confirmed.
- zu Zug 52 (notiert vor Zug 53): The fern-side wolf has gone silent and settled on its haunches — likely about to spring; bell cord cut and bell fallen, killing the signal.
- zu Zug 53 (notiert vor Zug 54): The 'big wolf' may have been a false smell/sight imposed on my senses — fog shapes dissolved and the reek vanished.
- zu Zug 54 (notiert vor Zug 55): Contract still 0/4; false wolf/scent suggests possible non-animal deception; gate barred, safe for now.
- zu Zug 57 (notiert vor Zug 58): Contract still 0/4; hollow birds silent — wolves likely near; watch the pooled fog for the pack's illusion trick.
- zu Zug 59 (notiert vor Zug 60): Wolf A engaged; a second wake is heading for the dogs' flank — Harsk says don't chase the swimmer.
- zu Zug 61 (notiert vor Zug 62): Dog screamed downhill and something crossed the mist — the swimmer is in among the dogs; Harsk's crook is at the mist's edge.
- zu Zug 63 (notiert vor Zug 64): A haunch-spread twice the dead wolf's size beds near the rise — likely the pack's large individual the contract's L1–3 range covers. Contract still 1/4; dead dog unrecovered per Harsk's 'keep it.'
- zu Zug 64 (notiert vor Zug 65): Harsk has the pelt and fang held for me; contract still shows 1/4 kills.
- zu Zug 72 (notiert vor Zug 73): The mist-swell crossed west toward the fern; the two wide dogs answered with a held growl, not a bark.
- zu Zug 73 (notiert vor Zug 74): The mist-swell crossed west toward the fern; the two wide dogs answered with a held growl, not a bark.
- zu Zug 77 (notiert vor Zug 78): System refused the stroke at MEDIUM range; Heavy Slash reaches ENGAGED at most, so the approach must be declared.

## Kämpfe

| Kampf | Zug | Gegner im Kampf | Gruppe draußen | verborgen | besiegt | Ergebnis |
|---|---:|---:|---|---|---:|---|
| enc.t10 | 11 | 1 | – | nein | 1 | gewonnen, 60 XP |
| enc.t51 | 61 | 1 | – | nein | 1 | gewonnen, 75 XP |

## Quests

- **Cull the Bracken Wolf Pack of the Fernway Hollows** — active (Zug 15)
  - Aufgabe: Kill 4 wolves of the pack that has been pulling down ewes at the edge of the fern hollows at the Fernway Hollows, half a day's walk east of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 4 wolves of the pack that has been pulling down ewes at the edge of the fern hollows killed at the Fernway Hollows, half a day's walk east of Glassmere.
- **Cull one serpent at roadside verge just south of Glassmere** — active (Zug 6) → completed (Zug 12), READY
  - Aufgabe: Kill 1 serpent at roadside verge just south of Glassmere. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
  - Endzustand: 1 serpent killed at roadside verge just south of Glassmere.

## Auffälligkeiten

- Zug 5, Nachricht 9 (planner_repaired): the planner's first answer needed a repair
- Zug 46, Nachricht 92 (extraction_repaired): the extractor's first answer needed a repair
- Zug 73, Nachricht 146 (extraction_repaired): the extractor's first answer needed a repair
- Zug 78, Nachricht 155 (planner_repaired): the planner's first answer needed a repair
- Spieler: 18× keine gültige JSON-Entscheidung (Züge 5, 8, 17, 19, 20, 23, 32, 33, 36, 43, 45, 46, 47, 50, 52, 53, 56, 72)
- Einrichtung: reload restored test chat "Avereth Live 20261207-135158Z-roadside_livelihood" and its campaign; API connected
- Einrichtung: Final saved-state integrity: OK (0 fold errors, 0 validation problems).

System-Panels: CLARIFY 4, NOT TAKEN 0, REFUSED 0, BLOCKED 0, FAILED 0. Zurückgewiesene Deltas: guild_branch 1, schema 9, engine_owned_fact 2, thread_change 27, population 14, creature_continuity 15, time_authority 4, scene_context 1, world_rule 2, plan_evidence 1, anchor_first_contact 1, standpoint_evidence 3, regard_evidence 1, attack_commitment 2, party_decision 2, pc_inventory 1, anchor_scope 1, attitude_social 1.
Soft-Extractor-Fehler mit Fortsetzung: 0. Ein Dialogzug kann trotz leerer Planner-Commands neue NPCs, Gaben oder Ereignisse enthalten; der fortgesetzte Test beweist **keine** vollständige Weltübernahme.
Recovery-Beobachtung: Planner leer 0, Transport 0, davon erfolgreich mit 0 Commands 0; Extractor leer 0, Transport 0, davon angewendet mit 0 Deltas 0. Null-Ergebnisse sind Prüfhinweise, keine bewiesenen Spielweltfehler.

Narrator-Recovery: 0 gespeicherte Versuchsmarkierungen (kein Nachweis gestarteter Provideraufrufe); danach 0 mit Erzähltext, 0 leer, 0 ohne Antwort; 0 mit Erzähltext und angewendeter Extraktion.

Spieler-JSON: 18/80 Erstantworten ungültig (22.5 %); 18 Zusatzanfragen; 0 Entscheidungen ohne brauchbare Antwort.

## Performance

| Rolle | Aufrufe | Reparaturen | Median | p90 | Prompt-Tokens (Median) | davon Cache | Antwort-Tokens (Median) | Reasoning (Median) | finish_reason | leer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| plan | 79 | 2 | 2.2 s | 6.3 s | 14786 | 12800 | 95 | 36 | stop 79 | 0 |
| board | 1 | 0 | 11.2 s | 11.2 s | 3307 | 3072 | 1773 | 322 | stop 1 | 0 |
| narrator | 65 | 0 | 7.0 s | 11.8 s | 13858 | 9216 | 541 | 80 | stop 65 | 0 |
| extract | 67 | 2 | 10.7 s | 21.1 s | 16732 | 13696 | 811 | 364 | stop 67 | 0 |

## Laufzeit (gemessen)

| | Zeit |
|---|---:|
| Gesamt (Start bis Ende des Spiels) | 38:53 min |
| Einrichtung bis zum ersten Zug (davon SillyTavern-Start 13.6 s) | 0:43 min |
| 80 Züge, Spiel (Senden bis HUD nach der Extraktion) | 30:05 min — Median 23.1 s, p90 36.9 s, max 56.8 s |
| 80 Züge, Spieler-Entscheidung | 4:51 min — Median 2.3 s, 18 unbrauchbare Antworten |
| davon laut Records: Planner / Board / Erzähler / Extraktor / Warten | 3:52 min / 0:11 min / 9:05 min / 12:47 min / 0:00 min |
| Ø je Zug (Spiel + Spieler) | 26.2 s |
| Hochrechnung bei diesem Tempo | 40 Züge ≈ 17:28 min, 80 Züge ≈ 34:56 min (ohne Einrichtung) |

### Auffällige Einzelzeiten

Je Phase/Providerrolle: über 30 Sekunden und über dem Dreifachen ihres Medians; höchstens drei Einträge. Providerzeiten liegen innerhalb der Spielzeiten, sie werden nicht zusätzlich summiert.

| Phase | Zug | API-Aufruf | Zeit | Median |
|---|---:|---:|---:|---:|
| Provider extract | 37 | 94 | 32.3 s | 10.7 s |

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
